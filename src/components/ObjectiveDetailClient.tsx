"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, MapPin } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { fetchApprovedObjectives } from "@/lib/objective-actions";
import type { HeritageObjective } from "@/lib/types";

export function ObjectiveDetailClient({ id }: { id: string | null }) {
  const [objective, setObjective] = useState<HeritageObjective | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      const objectives = await fetchApprovedObjectives();
      setObjective(objectives.find((item) => item.id === id) ?? null);
      setLoading(false);
    };

    void load();
  }, [id]);

  if (loading) {
    return (
      <section className="page">
        <div className="empty">Se incarca obiectivul...</div>
      </section>
    );
  }

  if (!objective) {
    return (
      <section className="page">
        <div className="empty">
          <div>
            <h1>Obiectiv negasit</h1>
            <p>Obiectivul poate fi neaprobat, sters sau indisponibil.</p>
            <div className="actions center">
              <Link className="button" href="/">
                Inapoi la harta
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const media = objective.objective_media ?? [];

  return (
    <section className="page">
      <Link className="button secondary small" href="/">
        <ArrowLeft size={16} /> Harta
      </Link>

      <div className="section">
        <div className="two-col">
          <div className="hero-copy">
            <p className="eyebrow">{objective.category}</p>
            <h1>{objective.title}</h1>
            <p className="lead">{objective.description}</p>
            <div className="actions">
              <StatusBadge status={objective.status} />
              <span className="badge">
                <MapPin size={15} /> {objective.latitude.toFixed(5)}, {objective.longitude.toFixed(5)}
              </span>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h2>Localizare</h2>
              <p>{objective.address}</p>
              <p className="meta">Coordonatele pot fi folosite pentru verificare in Google Maps.</p>
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="grid">
          <div className="card">
            <div className="card-body">
              <h3>Recomandari</h3>
              <p>{objective.recommendations || "Nu exista recomandari suplimentare pentru acest obiectiv."}</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h3>Conservare</h3>
              <p>
                Interventiile trebuie documentate, reversibile unde este posibil si corelate cu legislatia privind
                monumentele istorice.
              </p>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h3>Awareness</h3>
              <p>
                Distribuirea informatiilor corecte despre obiective ajuta la protejarea patrimoniului si la turism
                responsabil.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Media</h2>
          <p className="meta">{media.length} fisiere</p>
        </div>
        {media.length ? (
          <div className="grid">
            {media.map((item) => (
              <div className="detail-media" key={item.id}>
                {item.type === "video" ? (
                  <video src={item.url} controls />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.url} alt={item.caption ?? objective.title} />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty">Nu exista media pentru acest obiectiv.</div>
        )}
      </section>
    </section>
  );
}
