import { settingsDefaultValues } from "../schemas/settingsSchema";

const localized = (value) => ({
  ar: value?.ar ?? "",
  en: value?.en ?? "",
});

/** Keeps the form controlled even if older settings documents omit a field. */
export function getSettingsFormValues(settings) {
  return {
    ...settingsDefaultValues,
    ...settings,
    address: localized(settings?.address),
    social: { ...settingsDefaultValues.social, ...settings?.social },
    footer: {
      ...settingsDefaultValues.footer,
      ...settings?.footer,
      copyright: localized(settings?.footer?.copyright),
      about: localized(settings?.footer?.about),
    },
  };
}

/** Builds a minimal PATCH body from React Hook Form's nested dirty map. */
export function getChangedSettings(values, dirtyFields) {
  const collect = (value, dirty) => {
    if (dirty === true) return value;
    if (!dirty || typeof dirty !== "object") return undefined;

    const changed = Object.entries(dirty).reduce((result, [key, childDirty]) => {
      const child = collect(value?.[key], childDirty);
      if (child !== undefined) result[key] = child;
      return result;
    }, {});

    return Object.keys(changed).length ? changed : undefined;
  };

  return collect(values, dirtyFields) ?? {};
}
