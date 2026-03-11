import type { JSX } from "react/jsx-dev-runtime";


export interface GoalsOverview {
  id: number;
  icon: JSX.Element;
  title: string;
  subTitle: string;
  color: string;
}

type Status = "completed" | "pending" | "failed";

export interface Goal {
  id: number;
  title: string;
  status: Status;
  tasks: Task[];
  targetDate: Date;
  completedDate: Date | null;
}

export interface Task {
  id: number;
  title: string;
  status: Status;
  completedDate: Date | null;
}