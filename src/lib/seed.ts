import type { HeritageObjective } from "@/lib/types";

const now = new Date("2026-01-01T00:00:00.000Z").toISOString();

export const seedObjectives: HeritageObjective[] = [
  {
    id: "atheneum-roman",
    title: "Ateneul Roman",
    description:
      "Sala de concerte emblematica a Bucurestiului, construita in stil neoclasic si asociata vietii culturale romanesti moderne.",
    recommendations:
      "Viziteaza zona pietonala din jur, verifica programul de concerte si evita fotografierea cu blitz in interior.",
    category: "Monument istoric",
    address: "Strada Benjamin Franklin 1-3",
    latitude: 44.4413,
    longitude: 26.0972,
    status: "approved",
    created_by: null,
    created_at: now,
    updated_at: now,
    objective_media: [
      {
        id: "atheneum-roman-img",
        objective_id: "atheneum-roman",
        type: "image",
        url: "https://images.unsplash.com/photo-1574539987420-111a36a90d90?auto=format&fit=crop&w=1200&q=80",
        caption: "Fatada Ateneului Roman",
        created_by: null
      }
    ]
  },
  {
    id: "palatul-cec",
    title: "Palatul CEC",
    description:
      "Cladire reprezentativa de patrimoniu de pe Calea Victoriei, cu arhitectura eclectica si cupole spectaculoase.",
    recommendations:
      "Este recomandata observarea fatadei dinspre Calea Victoriei si corelarea vizitei cu traseul Centrului Vechi.",
    category: "Arhitectura urbana",
    address: "Calea Victoriei 13",
    latitude: 44.4324,
    longitude: 26.0979,
    status: "approved",
    created_by: null,
    created_at: now,
    updated_at: now
  },
  {
    id: "manastirea-stavropoleos",
    title: "Manastirea Stavropoleos",
    description:
      "Ansamblu religios din secolul al XVIII-lea, cunoscut pentru sculptura in piatra, pictura murala si atmosfera sa de patrimoniu viu.",
    recommendations:
      "Pastreaza linistea in curte si in biserica; observa detaliile coloanelor si ale pridvorului.",
    category: "Patrimoniu religios",
    address: "Strada Stavropoleos 4",
    latitude: 44.4318,
    longitude: 26.0985,
    status: "approved",
    created_by: null,
    created_at: now,
    updated_at: now
  },
  {
    id: "curtea-veche",
    title: "Curtea Veche",
    description:
      "Situl arheologic al fostei curti domnesti, unul dintre reperele istorice fundamentale ale Bucurestiului medieval.",
    recommendations:
      "Consulta programul santierului muzeal si parcurge zona impreuna cu Strada Franceza si Hanul lui Manuc.",
    category: "Situr arheologic",
    address: "Strada Franceza 25-31",
    latitude: 44.4304,
    longitude: 26.1013,
    status: "approved",
    created_by: null,
    created_at: now,
    updated_at: now
  },
  {
    id: "muzeul-national-istorie",
    title: "Muzeul National de Istorie a Romaniei",
    description:
      "Institutie muzeala majora gazduita in fostul Palat al Postelor, cu colectii istorice si arheologice de interes national.",
    recommendations:
      "Verifica expozitiile temporare si include in traseu zona Postei Vechi si Calea Victoriei.",
    category: "Muzeu",
    address: "Calea Victoriei 12",
    latitude: 44.4316,
    longitude: 26.0973,
    status: "approved",
    created_by: null,
    created_at: now,
    updated_at: now
  },
  {
    id: "piata-universitatii",
    title: "Piata Universitatii",
    description:
      "Nod urban cu valoare istorica si civica, inconjurat de cladiri reprezentative pentru modernizarea Bucurestiului.",
    recommendations:
      "Priveste ansamblul urban ca spatiu public, nu doar obiectivele izolate; zona este potrivita pentru trasee tematice.",
    category: "Zona istorica",
    address: "Piata Universitatii",
    latitude: 44.4355,
    longitude: 26.1024,
    status: "approved",
    created_by: null,
    created_at: now,
    updated_at: now
  }
];

export const bucharestCenter = {
  lat: 44.4338,
  lng: 26.0999
};
