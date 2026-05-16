"use client";

import { useSearchParams } from "next/navigation";
import { ObjectiveDetailClient } from "@/components/ObjectiveDetailClient";

export function ObjectiveDetailFromQuery() {
  const searchParams = useSearchParams();
  return <ObjectiveDetailClient id={searchParams.get("id")} />;
}
