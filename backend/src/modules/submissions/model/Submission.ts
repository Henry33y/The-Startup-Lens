import type { IsoDateTimeString, Uuid } from "../../shared/model/Identity.js";

export const SUBMISSION_TYPES = ["startup", "story"] as const;
export type SubmissionType = (typeof SUBMISSION_TYPES)[number];

export const SUBMISSION_STATUSES = ["pending", "reviewed", "approved"] as const;
export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];

export type Submission = {
  id: Uuid;
  type: SubmissionType;
  title: string;
  submitterName: string;
  contactEmail: string;
  category: string;
  description: string;
  status: SubmissionStatus;
  createdAt: IsoDateTimeString;
};
