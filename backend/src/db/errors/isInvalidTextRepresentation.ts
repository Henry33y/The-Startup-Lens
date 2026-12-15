// Postgres raises 22P02 when a string cannot be cast to uuid/enum. Controllers
// validate user input first; this is the defensive fallback for any path that
// still reaches the database with a malformed value.
const INVALID_TEXT_REPRESENTATION_CODE = "22P02";

export const isInvalidTextRepresentation = (error: unknown): boolean => {
  if (typeof error !== "object" || error === null) {
    return false;
  }

  return "code" in error && error.code === INVALID_TEXT_REPRESENTATION_CODE;
};
