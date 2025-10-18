# Građevinski Projekti - Aplikacija za praćenje i prijave

Inovativno rešenje za praćenje građevinskih projekata i prijavu komunalnih problema u urbanim sredinama. Aplikacija povezuje građane, investitore i gradske službe u jedinstven ekosistem koji doprinosi transparentnosti, efikasnosti i unapređenju kvaliteta urbanog života.

## 🚀 Funkcionalnosti

### 📍 Interaktivna mapa
- Pregled svih aktivnih i planiranih građevinskih projekata
- Geografsko označavanje prijava problema
- Filtri i pretraga po lokaciji
- Legenda sa objašnjenjem markera

### 🏗️ Upravljanje projektima
- Detaljne informacije o projektima (investitor, tip, status, napredak)
- Praćenje napretka u realnom vremenu
- Filtri po statusu, tipu i lokaciji
- Statistike i analitika

### 🚨 Sistem prijave problema
- Jednostavna prijava komunalnih problema
- Geografsko označavanje lokacije
- Upload fotografija sa AI verifikacijom
- Kategorizacija po tipu i prioritetu

### 🤖 AI Verifikacija
- Automatska verifikacija autentičnosti fotografija
- Detekcija relevantnih objekata na slikama
- Prevencija zloupotrebe sistema
- Preporuke za poboljšanje prijava

### 📊 Dashboard i statistike
- Pregled aktivnih projekata
- Statistike prijava problema
- Napredak rešavanja
- Analitika korišćenja

## 🛠️ Tehnologije

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Mapa**: Leaflet, React-Leaflet
- **Form handling**: React Hook Form
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Backend**: Next.js API Routes
- **Database**: In-memory storage (demo)

## 📦 Instalacija

1. **Klonirajte repozitorijum**
   ```bash
   git clone <repository-url>
   cd gradjevinski-projekti-app
   ```

2. **Instalirajte dependencies**
   ```bash
   npm install
   ```

3. **Pokrenite development server**
   ```bash
   npm run dev
   ```

4. **Otvorite aplikaciju**
   ```
   http://localhost:3000
   ```

## 🏃‍♂️ Pokretanje

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## 📁 Struktura projekta

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API endpoints
│   │   ├── projects/      # Projekti API
│   │   ├── issues/        # Prijave API
│   │   └── stats/         # Statistike API
│   ├── mapa/              # Stranica mape
│   ├── projekti/          # Stranica projekata
│   ├── prijave/           # Stranica prijava
│   ├── nova-prijava/      # Forma za novu prijavu
│   └── layout.tsx         # Glavni layout
├── components/            # React komponente
│   ├── Header.tsx         # Navigacija
│   ├── Footer.tsx         # Footer
│   ├── Map.tsx            # Interaktivna mapa
│   └── AIVerification.tsx # AI verifikacija
├── lib/                   # Utility funkcije
│   ├── database.ts        # Simulacija baze
│   ├── ai-verification.ts # AI logika
│   └── utils.ts           # Pomoćne funkcije
└── types/                 # TypeScript tipovi
    └── index.ts           # Definicije tipova
```

## 🎯 API Endpoints

### Projekti
- `GET /api/projects` - Dohvatanje svih projekata
- `GET /api/projects/[id]` - Dohvatanje pojedinačnog projekta
- `POST /api/projects` - Kreiranje novog projekta
- `PUT /api/projects/[id]` - Ažuriranje projekta
- `DELETE /api/projects/[id]` - Brisanje projekta

### Prijave
- `GET /api/issues` - Dohvatanje svih prijava
- `GET /api/issues/[id]` - Dohvatanje pojedinačne prijave
- `POST /api/issues` - Kreiranje nove prijave
- `PUT /api/issues/[id]` - Ažuriranje prijave
- `DELETE /api/issues/[id]` - Brisanje prijave

### Statistike
- `GET /api/stats` - Ukupne statistike
- `GET /api/stats?type=projects` - Statistike projekata
- `GET /api/stats?type=issues` - Statistike prijava

## 🗺️ Korišćenje mape

Aplikacija koristi Leaflet mapu sa OpenStreetMap tile-ovima. Markeri se prikazuju na osnovu:

### Projekti
- 🔵 Plavi marker - Planiran
- 🟡 Žuti marker - U toku
- 🟢 Zeleni marker - Završen
- ⚫ Sivi marker - Na čekanju
- 🔴 Crveni marker - Otkazan

### Prijave problema
- 🟢 Zeleni marker - Nizak prioritet
- 🟡 Žuti marker - Srednji prioritet
- 🟠 Narandžasti marker - Visok prioritet
- 🔴 Crveni marker - Hitno

## 🤖 AI Verifikacija

AI sistem analizira upload-ovane slike i:
- Verifikuje autentičnost sadržaja
- Detektuje relevantne objekte
- Procenjuje kvalitet slike
- Daje preporuke za poboljšanje
- Sprečava zloupotrebu sistema

## 📱 Responsive Design

Aplikacija je potpuno responsive i optimizovana za:
- Desktop računare
- Tablete
- Mobilne telefone
- Različite rezolucije ekrana

## 🔧 Konfiguracija

### Environment Variables
Kreirajte `.env.local` fajl sa sledećim varijablama:

```env
NEXT_PUBLIC_MAP_CENTER_LAT=44.7866
NEXT_PUBLIC_MAP_CENTER_LNG=20.4489
NEXT_PUBLIC_MAP_ZOOM=12
```

### Tailwind CSS
Aplikacija koristi custom Tailwind konfiguraciju sa:
- Custom boje (primary, secondary)
- Custom animacije
- Responsive breakpoints

## 🚀 Deployment

### Vercel (Preporučeno)
1. Push kod na GitHub
2. Povezujte sa Vercel
3. Deploy automatski

### Docker
```bash
docker build -t gradjevinski-projekti .
docker run -p 3000:3000 gradjevinski-projekti
```

## 🤝 Doprinos

1. Fork repozitorijum
2. Kreirajte feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit promene (`git commit -m 'Add some AmazingFeature'`)
4. Push na branch (`git push origin feature/AmazingFeature`)
5. Otvorite Pull Request

## 📄 Licenca

Ovaj projekat je licenciran pod MIT licencom - pogledajte [LICENSE](LICENSE) fajl za detalje.

## 📞 Kontakt

- Email: info@gradjevinski-projekti.rs
- Website: https://gradjevinski-projekti.rs
- GitHub: https://github.com/gradjevinski-projekti

## 🙏 Zahvalnice

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Leaflet](https://leafletjs.com/) - Interactive maps
- [Lucide](https://lucide.dev/) - Beautiful icons
- [OpenStreetMap](https://www.openstreetmap.org/) - Map data

---

**Napomena**: Ova aplikacija je demonstrativna verzija. Za produkciju je potrebno implementirati pravu bazu podataka, autentifikaciju, i integraciju sa pravim AI servisima.
