import type pg from "pg";
import type { Submission, SubmissionStatus, SubmissionType } from "../../model/Submission.js";

type SubmissionRow = {
  id: string;
  type: SubmissionType;
  title: string;
  submitter_name: string;
  contact_email: string;
  category: string;
  description: string;
  status: SubmissionStatus;
  created_at: Date;
};

export type CreateSubmissionRowInput = {
  type: SubmissionType;
  title: string;
  submitterName: string;
  contactEmail: string;
  category: string;
  description: string;
  status: SubmissionStatus;
};

const mapSubmissionRow = (row: SubmissionRow): Submission => ({
  id: row.id,
  type: row.type,
  title: row.title,
  submitterName: row.submitter_name,
  contactEmail: row.contact_email,
  category: row.category,
  description: row.description,
  status: row.status,
  createdAt: row.created_at.toISOString(),
});

export const createSubmission = async (
  pool: pg.Pool,
  input: CreateSubmissionRowInput,
): Promise<Submission> => {
  const result = await pool.query<SubmissionRow>(
    `INSERT INTO submissions
       (type, title, submitter_name, contact_email, category, description, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, type, title, submitter_name, contact_email, category,
               description, status, created_at`,
    [
      input.type,
      input.title,
      input.submitterName,
      input.contactEmail,
      input.category,
      input.description,
      input.status,
    ],
  );

  const row = result.rows[0];
  if (!row) {
    throw new Error("Submission insert returned no row");
  }

  return mapSubmissionRow(row);
};
