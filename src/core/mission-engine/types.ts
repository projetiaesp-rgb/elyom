export type MissionStatus =
  | "pending"
  | "assigned"
  | "running"
  | "completed"
  | "failed";

export type MissionPriority =
  | "low"
  | "normal"
  | "high"
  | "urgent";

export interface Mission {
  id: string;

  title: string;

  description: string;

  employee: string;

  priority: MissionPriority;

  status: MissionStatus;

  createdAt: Date;

  assignedAt?: Date;

  startedAt?: Date;

  completedAt?: Date;

  result?: string;

  error?: string;

  metadata?: Record<string, any>;
}