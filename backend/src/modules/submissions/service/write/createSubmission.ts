import type pg from "pg";
import { createSubmission as createSubmissionRepo } from "../../repo/write/createSubmission.js";
import type { Submission } from "../../model/Submission.js";

export type CreateSubmissionInput = {
  type: "startup" | "story";
  title: string;
  submitterName: string;
  contactEmail: string;
  category: string;
  description: string;
};

export const createSubmission = async (
  pool: pg.Pool,
  input: CreateSubmissionInput,
): Promise<Submission> => {
  return createSubmissionRepo(pool, { ...input, status: "pending" });
};
