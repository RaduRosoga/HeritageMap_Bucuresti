import type { ObjectiveStatus } from "@/lib/types";

const labels: Record<ObjectiveStatus, string> = {
  approved: "Aprobat",
  pending: "In asteptare",
  rejected: "Respins"
};

export function StatusBadge({ status }: { status: ObjectiveStatus }) {
  return <span className={`badge ${status}`}>{labels[status]}</span>;
}
