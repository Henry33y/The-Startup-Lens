"use client";

import type { FormEvent } from "react";
import BuildLogForm from "@/components/dashboard/logs/form/components/BuildLogForm";
import BuildLogList from "@/components/dashboard/logs/list/components/BuildLogList";
import type { BuildLogType } from "@/components/dashboard/logs/model/buildLog";
import type { JourneyEntry } from "@/types";

interface BuildLogsTabProps {
  logs: JourneyEntry[];
  logType: BuildLogType;
  logTitle: string;
  logDescription: string;
  saving: boolean;
  onLogTypeChange: (type: BuildLogType) => void;
  onLogTitleChange: (value: string) => void;
  onLogDescriptionChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
}

const BuildLogsTab = ({
  logs,
  logType,
  logTitle,
  logDescription,
  saving,
  onLogTypeChange,
  onLogTitleChange,
  onLogDescriptionChange,
  onSubmit,
}: BuildLogsTabProps) => {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <BuildLogForm
        type={logType}
        title={logTitle}
        description={logDescription}
        saving={saving}
        onTypeChange={onLogTypeChange}
        onTitleChange={onLogTitleChange}
        onDescriptionChange={onLogDescriptionChange}
        onSubmit={onSubmit}
      />
      <BuildLogList logs={logs} />
    </div>
  );
};

export default BuildLogsTab;
