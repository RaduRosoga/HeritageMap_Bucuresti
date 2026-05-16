"use client";

import { FormEvent, useState } from "react";
import { ImagePlus, MapPin, Send } from "lucide-react";
import { acceptedMediaTypes, maxMediaSizeMb, objectiveCategories } from "@/lib/constants";
import type { ObjectiveFormValues } from "@/lib/types";

type ObjectiveFormProps = {
  initialCoordinates?: { latitude: number; longitude: number };
  onSubmit: (values: ObjectiveFormValues, files: File[]) => Promise<void>;
};

export function ObjectiveForm({ initialCoordinates, onSubmit }: ObjectiveFormProps) {
  const [values, setValues] = useState<ObjectiveFormValues>({
    title: "",
    description: "",
    recommendations: "",
    category: "Contributie comunitara",
    address: "",
    latitude: initialCoordinates?.latitude ?? 44.4338,
    longitude: initialCoordinates?.longitude ?? 26.0999
  });
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const setField = (field: keyof ObjectiveFormValues, value: string | number) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleFiles = (nextFiles: FileList | null) => {
    if (!nextFiles) {
      setFiles([]);
      return;
    }

    const selected = Array.from(nextFiles);
    const invalidFile = selected.find(
      (file) => !acceptedMediaTypes.includes(file.type) || file.size > maxMediaSizeMb * 1024 * 1024
    );

    if (invalidFile) {
      setMessage(`Fisier invalid: ${invalidFile.name}. Sunt permise imagini si video pana la ${maxMediaSizeMb} MB.`);
      setFiles([]);
      return;
    }

    setFiles(selected);
    setMessage(null);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await onSubmit(values, files);
      setMessage("Contributia a fost trimisa pentru moderare.");
      setValues((current) => ({
        ...current,
        title: "",
        description: "",
        recommendations: "",
        address: ""
      }));
      setFiles([]);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Nu s-a putut salva contributia.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="title">Denumire obiectiv</label>
        <input
          id="title"
          value={values.title}
          onChange={(event) => setField("title", event.target.value)}
          required
          maxLength={140}
        />
      </div>
      <div className="field-grid">
        <div className="field">
          <label htmlFor="category">Categorie</label>
          <select id="category" value={values.category} onChange={(event) => setField("category", event.target.value)}>
            {objectiveCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="address">Adresa</label>
          <input
            id="address"
            value={values.address}
            onChange={(event) => setField("address", event.target.value)}
            required
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="description">Descriere istorica/arhitecturala</label>
        <textarea
          id="description"
          value={values.description}
          onChange={(event) => setField("description", event.target.value)}
          required
          maxLength={1600}
        />
      </div>
      <div className="field">
        <label htmlFor="recommendations">Recomandari si masuri de conservare</label>
        <textarea
          id="recommendations"
          value={values.recommendations}
          onChange={(event) => setField("recommendations", event.target.value)}
          maxLength={1200}
        />
      </div>
      <div className="field-grid">
        <div className="field">
          <label htmlFor="latitude">Latitudine</label>
          <input
            id="latitude"
            type="number"
            step="0.000001"
            value={values.latitude}
            onChange={(event) => setField("latitude", Number(event.target.value))}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="longitude">Longitudine</label>
          <input
            id="longitude"
            type="number"
            step="0.000001"
            value={values.longitude}
            onChange={(event) => setField("longitude", Number(event.target.value))}
            required
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="media">Imagini sau video</label>
        <input
          id="media"
          type="file"
          multiple
          accept={acceptedMediaTypes.join(",")}
          onChange={(event) => handleFiles(event.target.files)}
        />
        <p className="meta">
          <ImagePlus size={15} /> {files.length ? `${files.length} fisiere selectate` : `maxim ${maxMediaSizeMb} MB`}
        </p>
      </div>
      {message ? <div className="notice">{message}</div> : null}
      <button className="button" type="submit" disabled={loading}>
        {loading ? <MapPin size={18} /> : <Send size={18} />}
        {loading ? "Se salveaza..." : "Trimite spre moderare"}
      </button>
    </form>
  );
}
