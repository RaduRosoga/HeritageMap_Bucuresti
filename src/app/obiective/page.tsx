import { Suspense } from "react";
import { ObjectiveDetailFromQuery } from "@/components/ObjectiveDetailFromQuery";

export default function ObjectiveDetailPage() {
  return (
    <Suspense
      fallback={
        <section className="page">
          <div className="empty">Se incarca obiectivul...</div>
        </section>
      }
    >
      <ObjectiveDetailFromQuery />
    </Suspense>
  );
}
