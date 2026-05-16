"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { Check, Edit3, HeartHandshake, Save, ShieldAlert, Trash2, UserCog, X } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { objectiveCategories } from "@/lib/constants";
import {
  deleteObjective,
  fetchAllObjectives,
  fetchDonations,
  fetchProfiles,
  getCurrentProfile,
  updateObjectiveDetails,
  updateObjectiveStatus,
  updateUserRole
} from "@/lib/objective-actions";
import type { Donation, HeritageObjective, ObjectiveFormValues, Profile, UserRole } from "@/lib/types";

export function AdminClient() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [objectives, setObjectives] = useState<HeritageObjective[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [editing, setEditing] = useState<HeritageObjective | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  const reload = async () => {
    setLoading(true);
    const currentProfile = await getCurrentProfile();
    setProfile(currentProfile);

    if (currentProfile?.role === "admin") {
      const [nextObjectives, nextProfiles, nextDonations] = await Promise.all([
        fetchAllObjectives(),
        fetchProfiles(),
        fetchDonations()
      ]);
      setObjectives(nextObjectives);
      setProfiles(nextProfiles);
      setDonations(nextDonations);
    }

    setLoading(false);
  };

  useEffect(() => {
    void reload();
  }, []);

  const runAdminAction = async (action: () => Promise<void>, success: string) => {
    try {
      await action();
      setMessage(success);
      await reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Actiunea nu a putut fi finalizata.");
    }
  };

  const saveEdit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing) {
      return;
    }

    const values: ObjectiveFormValues = {
      title: editing.title,
      description: editing.description,
      recommendations: editing.recommendations ?? "",
      category: editing.category,
      address: editing.address,
      latitude: editing.latitude,
      longitude: editing.longitude
    };

    await runAdminAction(() => updateObjectiveDetails(editing.id, values), "Obiectiv actualizat.");
    setEditing(null);
  };

  if (loading) {
    return (
      <section className="page">
        <div className="empty">Se incarca panoul admin...</div>
      </section>
    );
  }

  if (profile?.role !== "admin") {
    return (
      <section className="page">
        <div className="empty">
          <div>
            <ShieldAlert size={38} />
            <h2>Acces restrictionat</h2>
            <p>Doar administratorii pot accesa moderarea si gestiunea utilizatorilor.</p>
            <div className="actions center">
              <Link className="button" href="/dashboard">
                Dashboard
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
          <p className="eyebrow">Administrare</p>
          <h1>Moderare patrimoniu</h1>
          <p className="lead">Aproba contributii, respinge date invalide si ajusteaza roluri de utilizatori.</p>
        </div>
      </div>

      {message ? <div className="notice">{message}</div> : null}

      {editing ? (
        <section className="section">
          <div className="card">
            <div className="card-body">
              <div className="section-head">
                <div>
                  <h2>Editare obiectiv</h2>
                  <p className="meta">{editing.id}</p>
                </div>
                <button className="button secondary small" type="button" onClick={() => setEditing(null)}>
                  <X size={15} /> Inchide
                </button>
              </div>
              <form className="form" onSubmit={(event) => void saveEdit(event)}>
                <div className="field-grid">
                  <div className="field">
                    <label htmlFor="edit-title">Titlu</label>
                    <input
                      id="edit-title"
                      value={editing.title}
                      onChange={(event) => setEditing({ ...editing, title: event.target.value })}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="edit-category">Categorie</label>
                    <select
                      id="edit-category"
                      value={editing.category}
                      onChange={(event) => setEditing({ ...editing, category: event.target.value })}
                    >
                      {objectiveCategories.map((category) => (
                        <option key={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="edit-address">Adresa</label>
                  <input
                    id="edit-address"
                    value={editing.address}
                    onChange={(event) => setEditing({ ...editing, address: event.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="edit-description">Descriere</label>
                  <textarea
                    id="edit-description"
                    value={editing.description}
                    onChange={(event) => setEditing({ ...editing, description: event.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="edit-recommendations">Recomandari</label>
                  <textarea
                    id="edit-recommendations"
                    value={editing.recommendations ?? ""}
                    onChange={(event) => setEditing({ ...editing, recommendations: event.target.value })}
                  />
                </div>
                <div className="field-grid">
                  <div className="field">
                    <label htmlFor="edit-latitude">Latitudine</label>
                    <input
                      id="edit-latitude"
                      type="number"
                      step="0.000001"
                      value={editing.latitude}
                      onChange={(event) => setEditing({ ...editing, latitude: Number(event.target.value) })}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="edit-longitude">Longitudine</label>
                    <input
                      id="edit-longitude"
                      type="number"
                      step="0.000001"
                      value={editing.longitude}
                      onChange={(event) => setEditing({ ...editing, longitude: Number(event.target.value) })}
                      required
                    />
                  </div>
                </div>
                <button className="button" type="submit">
                  <Save size={18} /> Salveaza modificarile
                </button>
              </form>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="section-head">
          <h2>Obiective</h2>
          <p className="meta">{objectives.length} inregistrari</p>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Titlu</th>
                <th>Categorie</th>
                <th>Status</th>
                <th>Coordonate</th>
                <th>Actiuni</th>
              </tr>
            </thead>
            <tbody>
              {objectives.map((objective) => (
                <tr key={objective.id}>
                  <td>
                    <strong>{objective.title}</strong>
                    <br />
                    <span className="meta">{objective.address}</span>
                  </td>
                  <td>{objective.category}</td>
                  <td>
                    <StatusBadge status={objective.status} />
                  </td>
                  <td>
                    {objective.latitude.toFixed(5)}, {objective.longitude.toFixed(5)}
                  </td>
                  <td>
                    <div className="actions">
                      <button
                        className="button secondary small"
                        type="button"
                        onClick={() => setEditing(objective)}
                      >
                        <Edit3 size={15} /> Editeaza
                      </button>
                      <button
                        className="button small"
                        type="button"
                        onClick={() =>
                          void runAdminAction(
                            () => updateObjectiveStatus(objective.id, "approved"),
                            "Obiectiv aprobat."
                          )
                        }
                      >
                        <Check size={15} /> Aproba
                      </button>
                      <button
                        className="button secondary small"
                        type="button"
                        onClick={() =>
                          void runAdminAction(
                            () => updateObjectiveStatus(objective.id, "rejected"),
                            "Obiectiv respins."
                          )
                        }
                      >
                        <X size={15} /> Respinge
                      </button>
                      <button
                        className="button danger small"
                        type="button"
                        onClick={() => void runAdminAction(() => deleteObjective(objective.id), "Obiectiv sters.")}
                      >
                        <Trash2 size={15} /> Sterge
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Donatii</h2>
          <p className="meta">
            {donations.length} inregistrari | total{" "}
            {donations.reduce((total, donation) => total + donation.amount, 0).toLocaleString("ro-RO")} RON
          </p>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Donator</th>
                <th>Suma</th>
                <th>Scop</th>
                <th>Mesaj</th>
                <th>Data</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((donation) => (
                <tr key={donation.id}>
                  <td>
                    <HeartHandshake size={16} /> {donation.donor_name}
                    <br />
                    <span className="meta">{donation.donor_email ?? "-"}</span>
                  </td>
                  <td>
                    <strong>
                      {donation.amount.toLocaleString("ro-RO")} {donation.currency}
                    </strong>
                    <br />
                    <span className="meta">inregistrata</span>
                  </td>
                  <td>{donation.purpose}</td>
                  <td>{donation.message ?? "-"}</td>
                  <td>{new Date(donation.created_at).toLocaleDateString("ro-RO")}</td>
                </tr>
              ))}
              {donations.length === 0 ? (
                <tr>
                  <td colSpan={5}>Nu exista donatii inregistrate.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Utilizatori</h2>
          <p className="meta">{profiles.length} conturi</p>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Email</th>
                <th>Nume</th>
                <th>Rol</th>
                <th>Schimba rol</th>
              </tr>
            </thead>
            <tbody>
              {profiles.map((user) => (
                <tr key={user.id}>
                  <td>{user.email}</td>
                  <td>{user.full_name ?? "-"}</td>
                  <td>
                    <UserCog size={16} /> {user.role}
                  </td>
                  <td>
                    <select
                      value={user.role}
                      onChange={(event) =>
                        void runAdminAction(
                          () => updateUserRole(user.id, event.target.value as UserRole),
                          "Rol actualizat."
                        )
                      }
                    >
                      <option value="user">user</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
