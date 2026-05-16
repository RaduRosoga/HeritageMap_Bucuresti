"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Lock, MapPinned, RefreshCw } from "lucide-react";
import { ObjectiveForm } from "@/components/ObjectiveForm";
import { StatusBadge } from "@/components/StatusBadge";
import { createPendingObjective, fetchMyObjectives, getCurrentProfile } from "@/lib/objective-actions";
import type { HeritageObjective, ObjectiveFormValues, Profile } from "@/lib/types";

export function DashboardClient() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [objectives, setObjectives] = useState<HeritageObjective[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  const reload = async () => {
    setLoading(true);
    const currentProfile = await getCurrentProfile();
    setProfile(currentProfile);
    if (currentProfile) {
      setObjectives(await fetchMyObjectives());
    }
    setLoading(false);
  };

  useEffect(() => {
    void reload();
  }, []);

  const submitObjective = async (values: ObjectiveFormValues, files: File[]) => {
    await createPendingObjective(values, files);
    setMessage("Contributia a fost trimisa spre moderare.");
    await reload();
  };

  if (loading) {
    return (
      <section className="page">
        <div className="empty">Se incarca dashboard-ul...</div>
      </section>
    );
  }

  if (!profile) {
    return (
      <section className="page">
        <div className="empty">
          <div>
            <Lock size={34} />
            <h2>Autentificare necesara</h2>
            <p>Trebuie sa intri in cont pentru a trimite obiective noi.</p>
            <div className="actions center">
              <Link className="button" href="/autentificare">
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="section-head">
        <div>
          <p className="eyebrow">Dashboard contributor</p>
          <h1>Contributiile mele</h1>
          <p className="lead">Adauga obiective istorice, imagini si recomandari pentru moderare.</p>
        </div>
        <button className="button secondary" type="button" onClick={() => void reload()}>
          <RefreshCw size={18} /> Actualizeaza
        </button>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-body">
            <h2>Pin nou</h2>
            <p className="meta">Coordonatele pot fi copiate din Google Maps sau completate manual.</p>
            {message ? <div className="notice">{message}</div> : null}
            <ObjectiveForm onSubmit={submitObjective} />
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h2>Istoric</h2>
            {objectives.length === 0 ? (
              <div className="empty">
                <div>
                  <MapPinned size={34} />
                  <p>Nu ai trimis inca obiective.</p>
                </div>
              </div>
            ) : (
              <div className="objective-list">
                {objectives.map((objective) => (
                  <div className="objective-row" key={objective.id}>
                    <div>
                      <h3>{objective.title}</h3>
                      <p className="meta">
                        {objective.category} | {objective.address}
                      </p>
                    </div>
                    <StatusBadge status={objective.status} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
