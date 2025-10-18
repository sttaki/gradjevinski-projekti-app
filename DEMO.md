# Demo i primeri korišćenja

## 🎯 Pregled aplikacije

Aplikacija "Građevinski Projekti" je kompletan sistem za praćenje građevinskih projekata i prijavu komunalnih problema. Evo kako možete koristiti sve funkcionalnosti:

## 🏠 Početna stranica

### Funkcionalnosti:
- **Hero sekcija** sa glavnim pozivom na akciju
- **Statistike** - broj aktivnih projekata, prijava, rešenih problema
- **Najnoviji projekti** - pregled poslednjih dodanih projekata
- **Najnovije prijave** - pregled poslednjih prijava problema
- **CTA sekcija** - poziv za pridruživanje zajednici

### Kako koristiti:
1. Otvorite http://localhost:3000
2. Pregledajte statistike na vrhu stranice
3. Kliknite na "Pogledaj mapu" za interaktivnu mapu
4. Kliknite na "Prijavi problem" za novu prijavu

## 🗺️ Interaktivna mapa

### Funkcionalnosti:
- **Prikaz projekata** - različiti markeri za različite statuse
- **Prikaz prijava** - markeri po prioritetu problema
- **Filtri** - pretraga po tipu, statusu, lokaciji
- **Legenda** - objašnjenje svih markera
- **Zoom i pan** - navigacija po mapi

### Kako koristiti:
1. Idite na `/mapa`
2. Koristite filtere za pretragu specifičnih projekata/prijava
3. Kliknite na markere za detalje
4. Koristite toggle dugmad za prikaz/sakrivanje projekata/prijava

### Primeri markera:
- 🔵 **Plavi marker (P)** - Planiran projekat
- 🟡 **Žuti marker (P)** - Projekat u toku
- 🟢 **Zeleni marker (P)** - Završen projekat
- 🔴 **Crveni marker (!)** - Hitna prijava problema
- 🟡 **Žuti marker (!)** - Srednji prioritet prijave

## 🏗️ Stranica projekata

### Funkcionalnosti:
- **Grid prikaz** svih projekata
- **Detaljne informacije** - investitor, tip, napredak, datumi
- **Filtri** - po statusu, tipu, pretrazi
- **Sortiranje** - po datumu, nazivu, napretku
- **Statistike** - ukupno, aktivni, završeni, planirani

### Kako koristiti:
1. Idite na `/projekti`
2. Koristite filtere za pretragu specifičnih projekata
3. Kliknite na projekat za detalje
4. Pregledajte napredak na progress bar-u

### Primeri projekata:
- **Stambeni kompleks "Zeleni Park"** - 45% završeno
- **Rekonstrukcija Bulevara** - 30% završeno
- **Poslovni centar "Novi Beograd"** - Planiran

## 🚨 Stranica prijava

### Funkcionalnosti:
- **Lista prijava** sa detaljnim informacijama
- **Status tracking** - od prijave do rešavanja
- **AI verifikacija** - označene verifikovane prijave
- **Filtri** - po statusu, tipu, prioritetu
- **Statistike** - ukupno, verifikovano, rešeno, hitno

### Kako koristiti:
1. Idite na `/prijave`
2. Pregledajte sve prijave problema
3. Koristite filtere za specifične tipove problema
4. Kliknite na "Detalji" za više informacija

### Primeri prijava:
- **Nepropisno odloženo smeće** - Verifikovano, srednji prioritet
- **Rupa na putu** - U rešavanju, visok prioritet
- **Oštećena ulična rasveta** - Prijavljeno, nizak prioritet

## 📝 Nova prijava problema

### Funkcionalnosti:
- **Forma za prijavu** sa svim potrebnim poljima
- **Geografsko označavanje** - klik na mapu za lokaciju
- **Upload slika** sa AI verifikacijom
- **Validacija** - provera obaveznih polja
- **AI analiza** - automatska verifikacija slika

### Kako koristiti:
1. Idite na `/nova-prijava`
2. Popunite osnovne informacije (naslov, opis, tip, prioritet)
3. Dodajte vaše podatke (ime, email)
4. Kliknite na mapu da označite lokaciju
5. Upload-ujte fotografije problema
6. Sačekajte AI verifikaciju
7. Kliknite "Pošaljite prijavu"

### Tipovi problema:
- **Smeće** - nepropisno odloženo smeće
- **Oštećenje puta** - rupe, pukotine
- **Infrastruktura** - oštećena rasveta, semafori
- **Sigurnost** - opasne situacije
- **Ekologija** - zagađenje, oštećenje prirode
- **Ostalo** - svi ostali problemi

## 🤖 AI Verifikacija

### Funkcionalnosti:
- **Analiza slika** - detekcija relevantnih objekata
- **Verifikacija autentičnosti** - sprečavanje zloupotrebe
- **Preporuke** - saveti za poboljšanje prijave
- **Statistike** - procenat verifikovanih slika

### Kako funkcioniše:
1. Upload-ujte slike u formi za prijavu
2. AI analizira svaku sliku
3. Detektuje objekte relevantne za tip problema
4. Verifikuje autentičnost sadržaja
5. Daje preporuke za poboljšanje

### Primeri AI analize:
- **Smeće**: Detektuje "garbage", "trash", "container"
- **Oštećenje puta**: Detektuje "road", "pothole", "asphalt"
- **Infrastruktura**: Detektuje "streetlight", "pole", "cable"

## 📊 API Endpoints

### Projekti
```bash
# Dohvatanje svih projekata
GET /api/projects

# Dohvatanje projekata po statusu
GET /api/projects?status=in-progress

# Dohvatanje projekata po tipu
GET /api/projects?type=residential

# Pretraga projekata
GET /api/projects?search=Zeleni Park

# Dohvatanje pojedinačnog projekta
GET /api/projects/1
```

### Prijave
```bash
# Dohvatanje svih prijava
GET /api/issues

# Dohvatanje prijava po statusu
GET /api/issues?status=verified

# Dohvatanje prijava po tipu
GET /api/issues?type=waste

# Dohvatanje prijava po prioritetu
GET /api/issues?priority=urgent

# Verifikovane prijave
GET /api/issues?verified=true
```

### Statistike
```bash
# Ukupne statistike
GET /api/stats

# Statistike projekata
GET /api/stats?type=projects

# Statistike prijava
GET /api/stats?type=issues
```

## 🎨 UI/UX Features

### Responsive Design
- **Desktop** - puna funkcionalnost sa sidebar-om
- **Tablet** - prilagođeni layout
- **Mobile** - optimizovano za touch

### Animacije
- **Fade in** - glatko pojavljivanje elemenata
- **Slide up** - animacija za forme
- **Hover effects** - interaktivni elementi
- **Loading states** - spinner-i i skeleton loaders

### Accessibility
- **Keyboard navigation** - potpuna podrška za tastaturu
- **Screen reader** - ARIA labele i opisni tekst
- **Color contrast** - dovoljni kontrasti za čitljivost
- **Focus indicators** - jasni indikatori fokusa

## 🔧 Customization

### Boje
Aplikacija koristi custom Tailwind paletu:
- **Primary** - plava paleta za glavne elemente
- **Secondary** - siva paleta za sekundarne elemente
- **Status colors** - različite boje za statuse

### Fontovi
- **Inter** - glavni font za čitljivost
- **Lucide Icons** - konzistentne ikone

### Spacing
- **Consistent spacing** - 4px grid sistem
- **Responsive spacing** - prilagođeno za različite ekrane

## 🚀 Performance

### Optimizacije
- **Code splitting** - automatsko deljenje koda
- **Image optimization** - optimizovane slike
- **Lazy loading** - učitavanje po potrebi
- **Caching** - keširanje API poziva

### Metrics
- **First Contentful Paint** - < 1.5s
- **Largest Contentful Paint** - < 2.5s
- **Cumulative Layout Shift** - < 0.1

## 📱 Mobile Experience

### Touch Optimized
- **Large touch targets** - minimum 44px
- **Swipe gestures** - navigacija po mapi
- **Pull to refresh** - osvežavanje podataka

### Mobile Features
- **Geolocation** - automatska lokacija
- **Camera access** - direktno slikanje
- **Offline support** - osnovna funkcionalnost

## 🔒 Security

### Data Protection
- **Input validation** - validacija svih input-a
- **XSS protection** - sprečavanje cross-site scripting
- **CSRF protection** - zaštita od CSRF napada

### Privacy
- **No tracking** - bez praćenja korisnika
- **Data minimization** - minimalno prikupljanje podataka
- **Transparent processing** - jasno objašnjenje obrade

## 🎯 Best Practices

### Code Quality
- **TypeScript** - tipizovani kod
- **ESLint** - linting pravila
- **Prettier** - formatiranje koda
- **Husky** - git hooks

### Testing
- **Unit tests** - testiranje komponenti
- **Integration tests** - testiranje API-ja
- **E2E tests** - testiranje user flow-a

### Documentation
- **README** - osnovne instrukcije
- **API docs** - dokumentacija API-ja
- **Component docs** - dokumentacija komponenti
