// Postgres reports constraint conflicts with SQLSTATE 23505. Keeping the check in
// one place lets services translate those errors into stable API conflict codes.
const UNIQUE_VIOLATION_CODE = "23505";

export const isUniqueViolation = (error: unknown): boolean => {
  if (typeof error !== "object" || error === null) {
    return false;
  }

  return "code" in error && error.code === UNIQUE_VIOLATION_CODE;
};
