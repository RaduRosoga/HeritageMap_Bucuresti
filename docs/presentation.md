# Structura prezentare PowerPoint

## Slide 1 - Titlu

HeritageMap Bucuresti

Aplicatie e-heritage pentru administrarea si promovarea obiectivelor istorice din centrul Bucurestiului.

## Slide 2 - Problema

- Obiectivele istorice au nevoie de vizibilitate, documentare si administrare.
- Comunitatea poate contribui cu puncte de interes si materiale media.
- Administratorii trebuie sa valideze informatia inainte de publicare.

## Slide 3 - Utilizatori

- Vizitator: consulta harta si detaliile obiectivelor.
- Contributor: creeaza cont si propune obiective noi.
- Administrator: modereaza obiective, utilizatori si donatii.

## Slide 4 - Functionalitati

- Harta Google Maps cu pinuri georeferentiate.
- Autentificare email/parola.
- Formular de obiectiv nou cu descriere, recomandari si media.
- Dashboard contributor.
- Panou admin.
- Pagini awareness despre patrimoniu si conservare.
- Modul donatii.

## Slide 5 - Arhitectura

- Frontend: Next.js si React.
- Backend as a Service: Supabase.
- Baza de date: PostgreSQL cu RLS.
- Storage: Supabase Storage pentru imagini/video.
- Harta: Google Maps API.
- Hosting: GitHub Pages prin GitHub Actions.

## Slide 6 - Model date

Tabele principale:

- `profiles`
- `heritage_objectives`
- `objective_media`
- `objective_contributions`
- `donations`

## Slide 7 - Securitate

- Publicul vede doar obiective aprobate.
- Utilizatorii autentificati trimit contributii in status pending.
- Administratorii pot aproba, respinge, edita si sterge.
- Rolurile sunt gestionate prin tabela `profiles`.

## Slide 8 - Demo live

URL aplicatie:

```text
DE_COMPLETAT_DUPA_HOSTING
```

Format asteptat:

```text
https://USERNAME.github.io/heritagemap-bucuresti/
```

Flux demo:

1. Deschidere harta publica.
2. Detalii obiectiv.
3. Login contributor.
4. Adaugare pin nou.
5. Login/admin si aprobare.
6. Inregistrare donatie.

## Slide 9 - Conditii rulare

- Node.js 20+.
- Supabase configurat cu schema proiectului.
- Google Maps API key.
- Variabile de mediu configurate.
- Hosting public disponibil prin GitHub Pages.

## Slide 10 - Concluzii

- Aplicatia acopera fluxul e-heritage: informare, harta, contributii, moderare si sprijin.
- Solutia poate fi extinsa ulterior cu forum, petitii, chat si autentificare sociala.
