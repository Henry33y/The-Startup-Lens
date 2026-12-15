export const readParam = (value: string | string[] | undefined): string => {
  // Express types allow arrays for wildcard params; named route params are strings.
  // Coercing here keeps controllers free of unsafe casts and gives a stable value.
  if (Array.isArray(value)) {
    return value.join("/");
  }

  return value ?? "";
};
