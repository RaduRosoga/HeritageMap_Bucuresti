# Deployment si predare

## URL aplicatie

URL productie:

```text
DE_COMPLETAT_DUPA_HOSTING
```

La sustinere, acest URL trebuie deschis in browser si verificat inainte de intrarea in Teams.

## Prerequisites

- Node.js 20 sau mai nou.
- Cont Supabase cu proiect activ.
- Google Cloud project cu Maps JavaScript API activat.
- Variabile de mediu configurate in platforma de hosting:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
- Schema din `supabase/schema.sql` rulata in Supabase SQL Editor.
- Cel putin un utilizator promovat la rolul `admin` in tabela `profiles`.

## Verificare locala inainte de publicare

```powershell
npm.cmd install
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
npm.cmd run dev
```

Aplicatia locala trebuie sa fie disponibila la:

```text
http://localhost:3000
```

## Hosting ales: GitHub Pages

Aplicatia este configurata pentru export static Next.js si deployment automat prin GitHub Actions.

### 1. Creeaza repository pe GitHub

1. Intra pe GitHub si creeaza un repository, de exemplu:

```text
heritagemap-bucuresti
```

2. Initializeaza Git in proiect, daca nu exista deja:

```powershell
git init
git add .
git commit -m "Initial HeritageMap Bucuresti"
git branch -M main
git remote add origin https://github.com/USERNAME/heritagemap-bucuresti.git
git push -u origin main
```

Inlocuieste `USERNAME` cu userul tau GitHub.

### 2. Activeaza GitHub Pages

In repository:

```text
Settings -> Pages -> Build and deployment -> Source -> GitHub Actions
```

### 3. Adauga variabilele de mediu ca secrets

In repository:

```text
Settings -> Secrets and variables -> Actions -> New repository secret
```

Adauga:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
```

Nu trebuie adaugat `NEXT_PUBLIC_BASE_PATH`; workflow-ul il seteaza automat pentru GitHub Pages.

### 4. Ruleaza deployment-ul

La fiecare push pe branch-ul `main`, workflow-ul `.github/workflows/deploy.yml` ruleaza:

```bash
npm ci
npm run typecheck
npm run lint
npm run build
```

Site-ul static este publicat din folderul `out`.

### 5. URL-ul final

Daca repository-ul se numeste `heritagemap-bucuresti`, URL-ul va fi de forma:

```text
https://USERNAME.github.io/heritagemap-bucuresti/
```

Acesta este URL-ul care trebuie trecut in PowerPoint si verificat inainte de sustinere.

## Alternativa: Azure App Service

1. Intra in portalul Azure cu contul disponibil prin Azure for Education.
2. Creeaza un resource de tip `App Service`.
3. Alege runtime `Node 20 LTS`.
4. Alege sistem de operare Linux sau Windows.
5. Configureaza deployment din GitHub sau incarcare manuala a proiectului.
6. In sectiunea `Configuration -> Application settings`, adauga cele trei variabile de mediu.
7. Seteaza comenzi de build/start:

```bash
npm install
npm run build
npm run start
```

8. Dupa deploy, deschide URL-ul public generat de Azure.
9. Testeaza login, harta, adaugare obiectiv, aprobare admin si donatii.

## Alternativa: Vercel

1. Creeaza cont pe Vercel.
2. Importa repository-ul proiectului.
3. Framework preset: `Next.js`.
4. Adauga variabilele de mediu din `.env.local` in `Project Settings -> Environment Variables`.
5. Ruleaza deploy.
6. Copiaza domeniul generat, de forma:

```text
https://heritagemap-bucuresti.vercel.app
```

Vercel ramane o varianta rapida pentru demo, dar proiectul este pregatit acum pentru GitHub Pages.

## Checklist predare

- Aplicatia are URL public valid.
- URL-ul public este trecut in prezentare.
- GitHub Pages foloseste sursa `GitHub Actions`.
- Secrets sunt configurate in repository.
- Supabase este populat cu schema si seed data.
- Contul admin functioneaza.
- Google Maps se incarca in pagina principala.
- Un obiectiv nou poate fi trimis si aprobat.
- O donatie poate fi inregistrata si vazuta in admin.
- README contine conditiile de instalare si rulare.
