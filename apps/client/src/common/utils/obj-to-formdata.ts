export const objectToFormData = (
  obj: Record<string, unknown>,
  formData: FormData = new FormData(),
  parentKey: string = ""
) => {
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const fullKey = parentKey ? `${parentKey}[${key}]` : key;
      const value = obj[key];

      if (value instanceof File || value instanceof Blob) {
        // Handle File or Blob objects
        formData.append(fullKey, value);
      } else if (Array.isArray(value)) {
        // Handle arrays (convert to multiple FormData entries)
        value.forEach((item, index) => {
          objectToFormData({ [`${key}[${index}]`]: item }, formData, parentKey);
        });
      } else if (typeof value === "object" && value !== null) {
        // Recursively process nested objects
        objectToFormData(value, formData, fullKey);
      } else {
        // Append primitive values
        formData.append(fullKey, String(value));
      }
    }
  }
  return formData;
};
