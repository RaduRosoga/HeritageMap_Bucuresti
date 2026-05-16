import { AlertTriangle, BookOpen, Building2, Hammer, Landmark, Scale } from "lucide-react";

const sections = [
  {
    title: "Particularitati istorice",
    icon: BookOpen,
    text:
      "Centrul Bucurestiului reuneste straturi medievale, moderne si contemporane: curti domnesti, lacasuri religioase, palate administrative, artere comerciale si spatii civice."
  },
  {
    title: "Valoare arhitecturala",
    icon: Building2,
    text:
      "Cladirile istorice includ stiluri neoclasice, eclectice, neoromanesti si moderniste. Documentarea trebuie sa urmareasca volumetria, fatadele, materialele si relatia cu tesutul urban."
  },
  {
    title: "Arheologie urbana",
    icon: Landmark,
    text:
      "Interventiile in zone cu potential arheologic trebuie corelate cu cercetari de teren si cu avizele institutiilor competente."
  },
  {
    title: "Legislatie incidenta",
    icon: Scale,
    text:
      "Pentru monumente istorice se aplica reglementari privind clasarea, autorizarea lucrarilor, zonele de protectie si obligatiile proprietarilor."
  },
  {
    title: "Conservare si restaurare",
    icon: Hammer,
    text:
      "Masurile recomandate includ intretinere periodica, reparatii compatibile cu materialele originale, documentare foto si evitarea interventiilor ireversibile."
  },
  {
    title: "Awareness public",
    icon: AlertTriangle,
    text:
      "Informarea comunitatii reduce vandalismul, incurajeaza raportarea degradarilor si sustine folosirea responsabila a spatiilor istorice."
  }
];

export default function HeritageInfoPage() {
  return (
    <section className="page">
      <div className="hero-copy narrow-copy">
        <p className="eyebrow">Campanie de informare</p>
        <h1>Patrimoniu, legislatie si conservare</h1>
        <p className="lead">
          Centrul Bucurestiului, oaza de istorie si cultura. Respecta, protejeaza, valorifica!
        </p>
      </div>

      <section className="section">
        <div className="grid">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <article className="card" key={section.title}>
                <div className="card-body">
                  <Icon size={30} />
                  <h3>{section.title}</h3>
                  <p>{section.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="notice warning">
          Disclaimer: Pentru o implementare institutionala reala, textele juridice trebuie validate de specialisti si actualizate
          dupa legislatia in vigoare.
        </div>
      </section>
    </section>
  );
}
