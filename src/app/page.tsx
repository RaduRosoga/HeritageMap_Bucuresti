import Link from "next/link";
import { BookOpen, HeartHandshake, MapPinned, ShieldCheck } from "lucide-react";
import { HeritageMap } from "@/components/HeritageMap";

export default function HomePage() {
  return (
    <section className="page">
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">e-heritage pentru centrul Bucurestiului</p>
          <h1>HeritageMap Bucuresti</h1>
          <p className="lead">
            Platforma web pentru inventarierea, promovarea si administrarea obiectivelor istorice, arhitecturale si
            arheologice din zona centrala.
          </p>
          <div className="actions">
            <Link className="button" href="/dashboard">
              <MapPinned size={18} /> Adauga obiectiv
            </Link>
            <Link className="button secondary" href="/patrimoniu">
              <BookOpen size={18} /> Ghid patrimoniu
            </Link>
            <Link className="button secondary" href="/donatii">
              <HeartHandshake size={18} /> Donatii
            </Link>
          </div>
          <div className="notice warning">
            Istoria nu se afla doar in muzee, ci pe strazile pe care calci in fiecare zi. Pune-o pe harta!
          </div>
        </div>
        <HeritageMap />
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Flux operational</p>
            <h2>Cum functioneaza</h2>
          </div>
        </div>
        <div className="grid">
          <div className="card">
            <div className="card-body">
              <MapPinned size={28} />
              <h3>Vizualizare publica</h3>
              <p>Vizitatorii consulta obiective aprobate pe harta si in pagini de detaliu.</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <BookOpen size={28} />
              <h3>Contributii</h3>
              <p>Utilizatorii autentificati propun pinuri noi cu descrieri, recomandari si media.</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <ShieldCheck size={28} />
              <h3>Moderare</h3>
              <p>Administratorii aproba, editeaza sau resping contributii inainte de publicare.</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <HeartHandshake size={28} />
              <h3>Donatii</h3>
              <p>Vizitatorii pot sustine proiecte de conservare si promovare a patrimoniului.</p>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
