# نظام Bander Management: مرجع الـ Models

> المرجع الوحيد للـ Models في الباك والفرونت. **أي تعديل على model يتعمل هنا الأول**، وبعدها في الكود.
> التقنيات: Node + Express 5 + Mongoose 9 + Zod | React + Tailwind

## قواعد التسمية والتنظيم

- أسماء الحقول بالإنجليزي camelCase. الحقول المرجعية بتنتهي بـ `Id` (مثل `companyId`, `customerId`).
- كل model فيه `createdAt` و `updatedAt` (Mongoose timestamps).
- **الحذف الناعم (Soft delete)** للعملاء والفرص والأنشطة: الحقول `isDeleted` و `deletedAt` و `deletedBy`. ممنوع الحذف النهائي للبيانات التشغيلية.
- الشركات والمستخدمين ما بيتحذفوش، بيتعطلوا بـ `isActive = false`.
- الأدوار (Roles) عبارة عن **strings** من `shared/roles.js`، والصلاحيات بتتحسب من الأدوار في الكود (مفيش collection للأدوار).
- كل سجل في الـ CRM ليه `companyId` (عزل بيانات الشركات بيتطبق في الباك).
- شكل الـ response: `{ success, message?, data }`. والقوائم: `data: { items, page, limit, total }`.

---

## 1. Company (الشركة)

| الحقل       | النوع   | مطلوب | ملاحظات                 |
| ----------- | ------- | ----- | ----------------------- |
| name        | String  | نعم   | فريد، بدون مسافات زيادة |
| description | String  | لا    |                         |
| isActive    | Boolean | نعم   | الافتراضي `true`        |

القواعد: لا يمكن حذفها. عدد الموظفين والعملاء بيتحسب (aggregation) ومش متخزن.

## 2. User (المستخدم)

| الحقل             | النوع              | مطلوب | ملاحظات                                                         |
| ----------------- | ------------------ | ----- | --------------------------------------------------------------- |
| fullName          | String             | نعم   |                                                                 |
| email             | String             | نعم   | فريد، lowercase                                                 |
| password          | String             | نعم   | bcrypt hash، `select: false`. التشفير في `auth.service.js` فقط  |
| companyId         | ObjectId ← Company | نعم\* | \*اختياري لـ System Admin فقط                                   |
| roles             | [String]           | نعم   | واحد على الأقل: `system_admin` \| `sales` \| `customer_service` |
| dataScope         | String             | نعم   | `assigned_only` \| `all_company`. الافتراضي `assigned_only`     |
| isActive          | Boolean            | نعم   | الافتراضي `true`                                                |
| passwordChangedAt | Date               | لا    | أي توكن اتصدر قبل التاريخ ده بيترفض                             |
| lastLoginAt       | Date               | لا    |                                                                 |

القواعد:

- كل موظف يتبع شركة واحدة، ولا يقدر يغيّرها بنفسه، الـ Admin بس.
- الصلاحيات = مجموع صلاحيات كل أدواره. `system_admin` بياخد كل الصلاحيات.
- System Admin يشوف كل الشركات. باقي المستخدمين محصورين في `companyId` + `dataScope`.

## 3. Customer (العميل)

| الحقل               | النوع              | مطلوب | ملاحظات                                                      |
| ------------------- | ------------------ | ----- | ------------------------------------------------------------ |
| fullName            | String             | نعم   |                                                              |
| phone               | String             | لا    |                                                              |
| email               | String             | لا    | lowercase                                                    |
| companyId           | ObjectId ← Company | نعم   | تلقائي من شركة الموظف، والـ Admin بيختار                     |
| customerType        | String             | نعم   | `prospect` (محتمل) \| `current` (حالي). الافتراضي `prospect` |
| source              | String             | لا    | مصدر العميل                                                  |
| assignedTo          | ObjectId ← User    | لا    | الموظف المسؤول (من نفس الشركة)                               |
| notes               | String             | لا    |                                                              |
| createdBy           | ObjectId ← User    | نعم   |                                                              |
| + حقول الحذف الناعم |                    |       |                                                              |

الـ Indexes: `{companyId, assignedTo}`، و text index على `fullName, phone, email`.

## 4. Opportunity (فرصة البيع)

| الحقل               | النوع               | مطلوب | ملاحظات                                                                                   |
| ------------------- | ------------------- | ----- | ----------------------------------------------------------------------------------------- |
| name                | String              | نعم   |                                                                                           |
| customerId          | ObjectId ← Customer | نعم   | العميل الواحد ممكن يكون له عدة فرص                                                        |
| companyId           | ObjectId ← Company  | نعم   | **بتتاخد دايمًا من العميل**                                                               |
| description         | String              | لا    |                                                                                           |
| expectedValue       | Number              | نعم   | >= 0                                                                                      |
| stage               | String              | نعم   | `new` \| `contacted` \| `interested` \| `negotiation` \| `won` \| `lost`. الافتراضي `new` |
| assignedTo          | ObjectId ← User     | نعم   |                                                                                           |
| createdBy           | ObjectId ← User     | نعم   |                                                                                           |
| closedAt            | Date                | لا    | تلقائي لما المرحلة تبقى `won` أو `lost`                                                   |
| + حقول الحذف الناعم |                     |       |                                                                                           |

الـ Indexes: `{companyId, stage}`، و `customerId`، و `assignedTo`.

## 5. Activity (النشاط: مكالمة / اجتماع / ملاحظة / متابعة)

| الحقل               | النوع                  | مطلوب          | ملاحظات                                                      |
| ------------------- | ---------------------- | -------------- | ------------------------------------------------------------ |
| type                | String                 | نعم            | `call` \| `meeting` \| `note` \| `follow_up`                 |
| title               | String                 | نعم            |                                                              |
| description         | String                 | لا             |                                                              |
| customerId          | ObjectId ← Customer    | نعم            |                                                              |
| opportunityId       | ObjectId ← Opportunity | لا             | لازم تكون تابعة لنفس العميل                                  |
| companyId           | ObjectId ← Company     | نعم            | بتتاخد من العميل                                             |
| assignedTo          | ObjectId ← User        | نعم            |                                                              |
| createdBy           | ObjectId ← User        | نعم            |                                                              |
| dueDate             | Date                   | لو `follow_up` | موعد المتابعة                                                |
| status              | String                 | نعم            | `pending` \| `completed` \| `cancelled`. الافتراضي `pending` |
| completedAt         | Date                   | لا             | تلقائي لما تتحول لـ completed                                |
| + حقول الحذف الناعم |                        |                |                                                              |

حقل افتراضي (Virtual): `isOverdue` = متابعة + pending + `dueDate` أقدم من دلوقتي.
الـ Indexes: `{assignedTo, status, dueDate}`، و `customerId`، و `opportunityId`.
ده مش نظام مهام عام (ده في المرحلة الثانية).

---

## العلاقات

```
Company 1 ─── * User
Company 1 ─── * Customer
Customer 1 ─── * Opportunity
Customer 1 ─── * Activity
Opportunity 1 ─── * Activity (اختياري)
User 1 ─── * Customer / Opportunity / Activity (assignedTo)
```

## مفاتيح الصلاحيات (Permission Keys)

| الموديول   | المفاتيح                                                                                  |
| ---------- | ----------------------------------------------------------------------------------------- |
| المستخدمين | `users.view` `users.create` `users.update`                                                |
| الشركات    | `companies.view` `companies.create` `companies.update`                                    |
| العملاء    | `customers.view` `customers.create` `customers.update` `customers.delete`                 |
| الفرص      | `opportunities.view` `opportunities.create` `opportunities.update` `opportunities.delete` |
| الأنشطة    | `activities.view` `activities.create` `activities.update` `activities.delete`             |

## الصلاحيات الافتراضية للأدوار

| الدور            | الصلاحيات                                                                  |
| ---------------- | -------------------------------------------------------------------------- |
| system_admin     | الكل                                                                       |
| sales            | العملاء: عرض/إضافة/تعديل، الفرص: عرض/إضافة/تعديل، الأنشطة: عرض/إضافة/تعديل |
| customer_service | العملاء: عرض/إضافة/تعديل، الفرص: عرض فقط، الأنشطة: عرض/إضافة/تعديل         |

## نطاق الوصول للبيانات (يتطبق في كل query في الباك)

| من              | الفلتر                                                |
| --------------- | ----------------------------------------------------- |
| system_admin    | بدون فلتر (كل الشركات)                                |
| `all_company`   | `{ companyId: user.companyId }`                       |
| `assigned_only` | `{ companyId: user.companyId, assignedTo: user._id }` |

## قواعد العمل

1. الفرصة لازم تتبع عميل، و`companyId` بتاعها بيجي من العميل ده.
2. فرصة النشاط لازم تكون تابعة لنفس عميل النشاط.
3. الموظف ما يقدرش يشوف بيانات شركة تانية (فلتر في الباك، مش مجرد إخفاء في الواجهة).
4. الموظف ما يقدرش ينشئ مستخدمين ولا يغيّر الأدوار أو الشركة أو نطاق الوصول.
5. المستخدم أو الشركة المعطلة ما يقدروش يسجلوا دخول، والجلسات الشغالة بتترفض.
6. البيانات التشغيلية بتتحذف حذف ناعم فقط.

## سجل التعديلات

| التاريخ    | التعديل       | بواسطة |
| ---------- | ------------- | ------ |
| 2026-11-19 | النسخة الأولى |        |
