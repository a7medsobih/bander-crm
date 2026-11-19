# دليل ربط الفرونت إند — Auth فقط

> هذا الدليل يشرح ما هو منفّذ حاليًا في الـ API: المصادقة وإدارة الجلسة فقط. لا تعتمد على أي endpoints أو شاشات أخرى قبل توثيقها هنا.

## 1. إعداد الاتصال

- Base URL محليًا: `http://localhost:5001/api/v1`.
- في Vite: `VITE_API_URL=http://localhost:5001/api/v1`.
- الجلسة تعتمد على cookie باسم `bander_access_token`، لذلك يجب إرسال الطلبات مع `withCredentials: true`.
- الـ JWT موجود داخل cookie من نوع `httpOnly`؛ لا تحاول قراءته أو تخزينه في Redux أو `localStorage` أو `js-cookie`.

```js
// src/lib/api.js
import axios from "axios";
import { store } from "../store";
import { clearSession } from "../features/auth/authSlice";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api/v1",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const path = error.config?.url || "";
    const isAuthBootstrap =
      path.endsWith("/auth/login") || path.endsWith("/auth/me");

    if (error.response?.status === 401 && !isAuthBootstrap) {
      store.dispatch(clearSession());
      window.location.assign("/login");
    }

    return Promise.reject(error);
  },
);
```

شكل الاستجابة الناجحة عادةً:

```json
{ "success": true, "message": "...", "data": {} }
```

وشكل الخطأ:

```json
{ "success": false, "message": "..." }
```

## 2. دورة الجلسة

1. أرسل `POST /auth/login` بالبريد وكلمة المرور.
2. عند النجاح، المتصفح يحفظ الـ cookie تلقائيًا.
3. نفّذ `GET /auth/me` عند تشغيل التطبيق لتحديد المستخدم والجلسة.
4. خزّن بيانات `user` فقط في حالة الواجهة الحالية، ولا تعمل لها persist؛ أعد طلب `/auth/me` عند فتح التطبيق.
5. عند تسجيل الخروج، نفّذ `POST /auth/logout` ثم امسح حالة الجلسة وانتقل إلى `/login`.
6. أي `401` من endpoint محمي يعني أن الجلسة غير صالحة: امسح الحالة واطلب تسجيل الدخول مجددًا.

## 3. Endpoints المتاحة

### تسجيل الدخول

`POST /auth/login`

```json
{
  "email": "admin@example.com",
  "password": "Password123"
}
```

- `email`: بريد صالح، وتتم معالجته كحروف صغيرة.
- `password`: من 1 إلى 128 حرفًا.
- النجاح: `200` مع `data.user` وcookie للجلسة.
- الأخطاء: `400` للبيانات غير الصالحة، `401` لبيانات دخول غير صحيحة أو مستخدم/شركة غير مفعّلة، و`429` عند تجاوز الحد.
- الحد: 10 محاولات فاشلة خلال 15 دقيقة لكل عميل. المحاولات الناجحة لا تُحتسب.

### المستخدم الحالي

`GET /auth/me`

- يتطلب cookie جلسة صالحة.
- النجاح: `200` مع `data.user`.
- الخطأ: `401` عند عدم وجود الجلسة أو انتهائها أو تعطيل المستخدم/الشركة.

### تغيير كلمة المرور

`PATCH /auth/password`

```json
{
  "currentPassword": "Password123",
  "newPassword": "NewPassword123"
}
```

- يتطلب cookie جلسة صالحة.
- `currentPassword`: من 1 إلى 128 حرفًا.
- `newPassword`: من 8 إلى 128 حرفًا.
- النجاح: `200` ورسالة نجاح مع cookie جديدة للجلسة.
- الأخطاء: `400` للبيانات غير الصالحة أو كلمة المرور الحالية الخاطئة، و`401` لجلسة غير صالحة.
- بعد التغيير تُرفض الجلسات الأقدم لهذا المستخدم.

### تسجيل الخروج

`POST /auth/logout`

- لا يحتاج إلى جلسة صالحة.
- النجاح: `200` ورسالة نجاح؛ يمسح الـ cookie من المتصفح.

## 4. شكل المستخدم

تُرجع endpoints الخاصة بالمصادقة المستخدم بالشكل التالي:

```ts
type AuthUser = {
  id: string;
  fullName: string;
  email: string;
  company: { _id: string; name: string; isActive: boolean } | null;
  roles: string[];
  permissions: string[];
  dataScope: "assigned" | "company";
  isActive: boolean;
};
```

لا تُرجع الـ API كلمة المرور أو الـ token.

## 5. مثال جاهز للاستخدام

```js
// src/features/auth/authApi.js
import { api } from "../../lib/api";

export const authApi = {
  login: (body) =>
    api.post("/auth/login", body).then((response) => response.data),
  me: () => api.get("/auth/me").then((response) => response.data),
  changePassword: (body) =>
    api.patch("/auth/password", body).then((response) => response.data),
  logout: () => api.post("/auth/logout").then((response) => response.data),
};
```

```js
// عند بدء التطبيق
try {
  const response = await authApi.me();
  dispatch(setSession(response.data.user));
} catch (error) {
  if (error.response?.status === 401) dispatch(clearSession());
  else throw error;
} finally {
  dispatch(setAuthChecked(true));
}
```

## 6. CORS وبيئة التطوير

- Origins المسموح بها في التطوير: `http://localhost:3000` و`http://localhost:5173`، بالإضافة إلى `CLIENT_URL` إن وُجد.
- في الإنتاج، اضبط `CLIENT_URL` على رابط الفرونت إند الكامل واستخدم HTTPS.
- لا تستخدم `*` مع credentials.
- الحد العام للـ API هو 100 طلب خلال 15 دقيقة.
