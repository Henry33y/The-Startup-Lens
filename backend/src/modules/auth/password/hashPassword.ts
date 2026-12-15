import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";

const SCRYPT_KEY_LENGTH = 64;
const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const SALT_BYTES = 16;

type ScryptParams = {
  N: number;
  r: number;
  p: number;
  keyLength: number;
};

const runScrypt = (password: string, salt: Buffer, params: ScryptParams): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    scryptCallback(password, salt, params.keyLength, { N: params.N, r: params.r, p: params.p }, (error, derivedKey) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(derivedKey as Buffer);
    });
  });
};

export const PASSWORD_HASH_PREFIX = "scrypt";

// scrypt is built into Node so we avoid a native bcrypt dependency while still
// using a memory-hard password hash. The encoded format carries parameters so
// future cost increases can verify old hashes without a migration.
export const hashPassword = async (password: string): Promise<string> => {
  const salt = randomBytes(SALT_BYTES);
  const derivedKey = await runScrypt(password, salt, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
    keyLength: SCRYPT_KEY_LENGTH,
  });

  return [
    PASSWORD_HASH_PREFIX,
    String(SCRYPT_N),
    String(SCRYPT_R),
    String(SCRYPT_P),
    salt.toString("base64"),
    derivedKey.toString("base64"),
  ].join("$");
};

export const verifyPasswordHash = async (password: string, storedHash: string): Promise<boolean> => {
  const parts = storedHash.split("$");
  if (parts.length !== 6) {
    return false;
  }

  const [prefix, nValue, rValue, pValue, saltValue, hashValue] = parts;
  if (prefix !== PASSWORD_HASH_PREFIX) {
    return false;
  }

  const N = Number(nValue);
  const r = Number(rValue);
  const p = Number(pValue);
  const salt = Buffer.from(saltValue, "base64");
  const expected = Buffer.from(hashValue, "base64");

  if (!Number.isFinite(N) || !Number.isFinite(r) || !Number.isFinite(p) || expected.length === 0 || salt.length === 0) {
    return false;
  }

  const actual = await runScrypt(password, salt, { N, r, p, keyLength: expected.length });

  // Timing-safe compare prevents leaking how many bytes matched when an attacker
  // can observe response timing. Length mismatch must return false before compare.
  if (actual.length !== expected.length) {
    return false;
  }

  return timingSafeEqual(actual, expected);
};
