# HeritageMap Bucuresti - Document de proiectare

## Problema si utilizatori

HeritageMap Bucuresti este o aplicatie e-heritage pentru promovarea si administrarea obiectivelor istorice din centrul Bucurestiului. Sistemul sprijina informarea publicului, colectarea de contributii georeferentiate si moderarea lor de catre administratori.

Utilizatori tinta:

- vizitator public: consulta harta si informatii despre obiective aprobate;
- contributor autentificat: propune puncte noi de interes si ataseaza media;
- administrator: modereaza contributii, editeaza obiective si gestioneaza rolurile utilizatorilor.

## Cerinte functionale

- Harta Google Maps cu pinuri pentru obiective aprobate.
- Pagini de detaliu cu descriere, adresa, coordonate, recomandari si media.
- Autentificare cu email si parola prin Supabase.
- Formular pentru adaugarea obiectivelor noi in status `pending`.
- Upload de imagini/video in Supabase Storage.
- Dashboard utilizator pentru istoricul contributiilor proprii.
- Panou admin pentru aprobare, respingere, editare, stergere si schimbarea rolurilor.
- Pagina de awareness despre istorie, arhitectura, arheologie, legislatie si conservare.
- Modul de donatii pentru intentii de sprijin financiar al proiectelor de patrimoniu.

## Cerinte nefunctionale

- Interfata responsive pentru desktop si mobil.
- Variabile de mediu pentru Supabase si Google Maps.
- RLS in Supabase pentru separarea accesului public, utilizator si admin.
- Date seed pentru demo-ul Bucuresti central.
- Fisiere media validate ca tip si dimensiune inainte de upload.

## Use cases

```text
Vizitator
  -> Vizualizeaza harta
  -> Deschide detalii obiectiv
  -> Citeste pagina de patrimoniu
  -> Completeaza o donatie

Contributor autentificat
  -> Isi creeaza cont
  -> Se autentifica
  -> Completeaza formular pin nou
  -> Ataseaza imagini/video
  -> Urmareste statusul contributiei

Administrator
  -> Acceseaza panoul admin
  -> Aproba sau respinge obiective pending
  -> Editeaza datele obiectivelor
  -> Sterge obiective invalide
  -> Schimba roluri de utilizatori
  -> Consulta istoricul donatiilor
```

## ERD

```text
auth.users 1 --- 1 profiles
profiles 1 --- * heritage_objectives
profiles 1 --- * objective_media
heritage_objectives 1 --- * objective_media
heritage_objectives 1 --- * objective_contributions
profiles 1 --- * objective_contributions
profiles 1 --- * donations
```

Tabele principale:

- `profiles(id, email, full_name, role, created_at)`
- `heritage_objectives(id, title, description, recommendations, category, address, latitude, longitude, status, created_by, created_at, updated_at)`
- `objective_media(id, objective_id, type, url, caption, created_by, created_at)`
- `objective_contributions(id, objective_id, user_id, action, note, created_at)`
- `donations(id, donor_name, donor_email, amount, currency, purpose, message, status, created_by, created_at)`

## Decizie de scope redus

MVP-ul exclude forum, chat, petitii si autentificarea prin Facebook. Modulul de donatii pastreaza o evidenta administrativa a sprijinului declarat pentru proiecte de patrimoniu.

Aceasta decizie reduce timpul de implementare, insa trebuie mentionata la prezentare deoarece tema originala include explicit exemple de comunicare online.

## Testare acceptanta

- Publicul vede doar obiective cu `status = approved`.
- Un utilizator neautentificat nu poate crea obiective.
- Un utilizator autentificat poate trimite un obiectiv pending cu media valida.
- Un administrator poate aproba, respinge, edita si sterge obiective.
- Un non-admin nu poate accesa actiuni de administrare.
- O donatie este salvata cu suma, scop si mesaj.
- Adminul vede istoricul si totalul donatiilor.
- Pinurile de pe harta deschid detalii si lista ramane utilizabila fara cheia Google Maps.
- Layout-ul ramane lizibil pe ecrane mobile.
