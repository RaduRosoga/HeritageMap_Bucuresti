# HeritageMap Bucuresti

MVP web pentru administrarea si promovarea obiectivelor istorice din centrul Bucurestiului. Aplicatia foloseste Next.js, Supabase si Google Maps API.

## URL productie

```text
DE_COMPLETAT_DUPA_HOSTING
```

## Functionalitati

- harta publica georeferentiata cu obiective aprobate;
- autentificare cu email si parola prin Supabase;
- adaugare de pinuri noi de catre utilizatori autentificati;
- incarcare de imagini/video in Supabase Storage;
- panou de utilizator pentru contributii proprii;
- panou admin pentru moderare, CRUD obiective si roluri utilizatori;
- donatii pentru sprijinirea proiectelor de patrimoniu;
- pagini informative despre patrimoniu, legislatie si conservare.

Forum, chat, petitii si login social sunt excluse intentionat din acest MVP.

## Pornire locala

### Pre-requisites

- Node.js 20 sau mai nou;
- cont Supabase si proiect configurat;
- cheie Google Maps API cu Maps JavaScript API activat;
- schema `supabase/schema.sql` rulata in Supabase SQL Editor.

1. Instaleaza dependintele:

```bash
npm install
```

2. Creeaza `.env.local` pornind de la `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...
```

3. Ruleaza schema din `supabase/schema.sql` in Supabase SQL Editor.

4. Porneste aplicatia:

```bash
npm run dev
```

Pe PowerShell, daca `npm` este blocat de politica de executie, foloseste:

```powershell
npm.cmd run dev
```

## Cont admin

In Supabase, seteaza manual `profiles.role = 'admin'` pentru utilizatorul care trebuie sa aiba acces la `/admin`.

## Predare si hosting

Proiectul este configurat pentru GitHub Pages prin GitHub Actions. Conditiile de publicare, deployment si checklist-ul de predare sunt documentate in `docs/deployment.md`.
Structura recomandata pentru PowerPoint este in `docs/presentation.md`.
