export const buildFormData = ({ data, imageFieldName = "image" }: { data: Record<string, any>, imageFieldName?: string }) => {
  const formData = new FormData();
  if (data[imageFieldName]) {
    formData.append(imageFieldName, data[imageFieldName]);
  }
  Object.entries(data).forEach(([key, value]) => {
    if (key !== imageFieldName) {
      formData.append(key, value as string);
    }
  });
  return formData;
};
