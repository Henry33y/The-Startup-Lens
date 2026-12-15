-- Two rapid introduction requests can both pass the application-level pending
-- check. A partial unique index makes "one pending intro per sender/target" a
-- database invariant while still allowing a new request after a decline.
CREATE UNIQUE INDEX IF NOT EXISTS connections_pending_unique
  ON connections (from_uid, to_username)
  WHERE status = 'pending';
