import { Landmark, ReceiptText, ShieldCheck } from "lucide-react";
import { DonationForm } from "@/components/DonationForm";

export default function DonationsPage() {
  return (
    <section className="page">
      <div className="two-col">
        <div className="hero-copy">
          <p className="eyebrow">Sprijin pentru patrimoniu</p>
          <h1>Donatii</h1>
          <p className="lead">
            Sustine conservarea, documentarea si promovarea obiectivelor istorice din centrul Bucurestiului.
          </p>
        </div>

        <div className="card">
          <div className="card-body">
            <h2>Formular donatie</h2>
            <p className="meta">Alege o suma si un scop pentru conservarea patrimoniului urban.</p>
            <DonationForm />
          </div>
        </div>
      </div>

      <section className="section">
        <div className="grid">
          <article className="card">
            <div className="card-body">
              <Landmark size={30} />
              <h3>Restaurare</h3>
              <p>Fondurile pot fi asociate lucrarilor de consolidare, fatade si elemente decorative.</p>
            </div>
          </article>
          <article className="card">
            <div className="card-body">
              <ReceiptText size={30} />
              <h3>Transparenta</h3>
              <p>Fiecare intentie este inregistrata cu suma, scop, mesaj si data pentru raportare administrativa.</p>
            </div>
          </article>
          <article className="card">
            <div className="card-body">
              <ShieldCheck size={30} />
              <h3>Administrare responsabila</h3>
              <p>Administratorii pot consulta contributiile si pot urmari scopurile pentru care au fost alocate.</p>
            </div>
          </article>
        </div>
      </section>
    </section>
  );
}
