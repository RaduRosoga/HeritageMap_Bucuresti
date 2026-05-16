"use client";

import { FormEvent, useState } from "react";
import { HeartHandshake, ReceiptText } from "lucide-react";
import { createSimulatedDonation } from "@/lib/objective-actions";
import type { DonationFormValues } from "@/lib/types";

const purposes = [
  "Restaurare fatade istorice",
  "Documentare foto si arhiva digitala",
  "Semnalistica pentru trasee culturale",
  "Educatie si awareness pentru patrimoniu"
];

export function DonationForm() {
  const [values, setValues] = useState<DonationFormValues>({
    donor_name: "",
    donor_email: "",
    amount: 50,
    purpose: purposes[0],
    message: ""
  });
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const setField = (field: keyof DonationFormValues, value: string | number) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await createSimulatedDonation(values);
      setMessage("Donatia a fost inregistrata. Iti multumim pentru sprijin.");
      setValues((current) => ({
        ...current,
        donor_name: "",
        donor_email: "",
        amount: 50,
        message: ""
      }));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Donatia nu a putut fi inregistrata.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="field-grid">
        <div className="field">
          <label htmlFor="donor_name">Nume donator</label>
          <input
            id="donor_name"
            value={values.donor_name}
            onChange={(event) => setField("donor_name", event.target.value)}
            required
            maxLength={120}
          />
        </div>
        <div className="field">
          <label htmlFor="donor_email">Email</label>
          <input
            id="donor_email"
            type="email"
            value={values.donor_email}
            onChange={(event) => setField("donor_email", event.target.value)}
            placeholder="optional daca esti logat"
          />
        </div>
      </div>
      <div className="field-grid">
        <div className="field">
          <label htmlFor="amount">Suma RON</label>
          <input
            id="amount"
            type="number"
            min={5}
            step={5}
            value={values.amount}
            onChange={(event) => setField("amount", Number(event.target.value))}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="purpose">Scop</label>
          <select id="purpose" value={values.purpose} onChange={(event) => setField("purpose", event.target.value)}>
            {purposes.map((purpose) => (
              <option key={purpose}>{purpose}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="donation_message">Mesaj</label>
        <textarea
          id="donation_message"
          value={values.message}
          onChange={(event) => setField("message", event.target.value)}
          maxLength={500}
          placeholder="optional"
        />
      </div>
      {message ? <div className="notice">{message}</div> : null}
      <button className="button" type="submit" disabled={loading}>
        {loading ? <ReceiptText size={18} /> : <HeartHandshake size={18} />}
        {loading ? "Se inregistreaza..." : "Inregistreaza donatia"}
      </button>
    </form>
  );
}
