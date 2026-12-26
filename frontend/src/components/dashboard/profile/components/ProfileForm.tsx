"use client";

import type { FormEvent } from "react";
import { cn } from "@/lib/utils";
import {
  LOOKING_FOR_OPTIONS,
  type BackendBuilder,
} from "@/lib/api/builders";
import AvatarUpload from "@/components/shared/avatar/AvatarUpload";
import {
  FIELD_INPUT_CLASS,
  FIELD_LABEL_CLASS,
  PRIMARY_BUTTON_CLASS,
} from "@/components/dashboard/form/model/fieldStyles";

interface ProfileFormProps {
  profile: BackendBuilder;
  saving: boolean;
  onProfileChange: (profile: BackendBuilder) => void;
  onSubmit: (event: FormEvent) => void;
}

type EditableProfileField =
  | "displayName"
  | "role"
  | "city"
  | "country"
  | "bio";

// Controlled edits go back through the page's profile state so the dashboard
// header reflects a saved name or location without another API round trip.
const ProfileForm = ({
  profile,
  saving,
  onProfileChange,
  onSubmit,
}: ProfileFormProps) => {
  const handleFieldChange = (field: EditableProfileField, value: string) => {
    onProfileChange({ ...profile, [field]: value });
  };

  const handleToggleLookingFor = (tag: string) => {
    // Rebuild the array instead of mutating the current profile so React sees
    // a new reference and the save handler sends the full tag list.
    const selected = profile.lookingFor.includes(tag);
    const nextTags = selected
      ? profile.lookingFor.filter((item) => item !== tag)
      : [...profile.lookingFor, tag];

    onProfileChange({ ...profile, lookingFor: nextTags });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-4xl space-y-6 rounded-[28px] border border-tsl-surface-border bg-tsl-surface p-6 sm:p-8 lg:p-10"
    >
      <div className="border-b border-tsl-surface-border pb-5">
        <p className="text-xs font-semibold tracking-[-0.01em] text-tsl-blue">
          Public profile
        </p>
        <h2 className="mt-2 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white sm:text-3xl">
          Update builder profile
        </h2>
      </div>

      <AvatarUpload
        name={profile.displayName}
        value={profile.avatarUrl || ""}
        onChange={(avatarUrl) => onProfileChange({ ...profile, avatarUrl })}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={FIELD_LABEL_CLASS} htmlFor="display-name">
            Display Name
          </label>
          <input
            id="display-name"
            type="text"
            value={profile.displayName}
            onChange={(event) =>
              handleFieldChange("displayName", event.target.value)
            }
            className={FIELD_INPUT_CLASS}
          />
        </div>
        <div className="space-y-2">
          <label className={FIELD_LABEL_CLASS} htmlFor="role">
            Role
          </label>
          <input
            id="role"
            type="text"
            value={profile.role}
            onChange={(event) => handleFieldChange("role", event.target.value)}
            className={FIELD_INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={FIELD_LABEL_CLASS} htmlFor="city">
            City
          </label>
          <input
            id="city"
            type="text"
            value={profile.city || ""}
            onChange={(event) => handleFieldChange("city", event.target.value)}
            className={FIELD_INPUT_CLASS}
          />
        </div>
        <div className="space-y-2">
          <label className={FIELD_LABEL_CLASS} htmlFor="country">
            Country
          </label>
          <input
            id="country"
            type="text"
            value={profile.country}
            onChange={(event) =>
              handleFieldChange("country", event.target.value)
            }
            className={FIELD_INPUT_CLASS}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className={FIELD_LABEL_CLASS} htmlFor="bio">
          Bio
        </label>
        <textarea
          id="bio"
          rows={3}
          value={profile.bio}
          onChange={(event) => handleFieldChange("bio", event.target.value)}
          className={FIELD_INPUT_CLASS}
        />
      </div>

      <div className="space-y-3">
        <span className={FIELD_LABEL_CLASS}>Looking For</span>
        <div className="flex flex-wrap gap-2">
          {LOOKING_FOR_OPTIONS.map((tag) => {
            const selected = profile.lookingFor.includes(tag);

            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleToggleLookingFor(tag)}
                className={cn(
                  "min-h-11 rounded-full px-3.5 py-2 text-xs font-medium tracking-[-0.01em] transition-colors",
                  selected
                    ? "bg-tsl-blue font-semibold text-white"
                    : "border border-tsl-surface-border bg-tsl-surface-elevated text-tsl-grey hover:border-tsl-blue"
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <button type="submit" disabled={saving} className={PRIMARY_BUTTON_CLASS}>
        {saving ? "Saving..." : "Save Profile"}
      </button>
    </form>
  );
};

export default ProfileForm;
