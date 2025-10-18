# AI Setup - Prava AI Verifikacija Slika

Ova aplikacija podržava pravu AI verifikaciju slika koristeći OpenAI GPT-4V i Google Vision API.

## 🚀 Brza instalacija

### 1. Instaliraj potrebne pakete

```bash
npm install openai
```

### 2. Kreiraj .env.local fajl

Kopiraj `env.example` u `.env.local` i dodaj svoje API ključeve:

```bash
cp env.example .env.local
```

### 3. Dodaj API ključeve

Edituj `.env.local` fajl:

```env
# OpenAI API Key za GPT-4V
OPENAI_API_KEY=sk-your-openai-api-key-here

# Google Vision API Key
GOOGLE_VISION_API_KEY=your-google-vision-api-key-here
```

## 🔑 Kako dobiti API ključeve

### OpenAI API Key

1. Idite na [OpenAI Platform](https://platform.openai.com/)
2. Kreirajte nalog ili se ulogujte
3. Idite na [API Keys](https://platform.openai.com/api-keys)
4. Kliknite "Create new secret key"
5. Kopirajte ključ i dodajte u `.env.local`

**Cena:** ~$0.01-0.02 po slici za GPT-4V

### Google Vision API Key

1. Idite na [Google Cloud Console](https://console.cloud.google.com/)
2. Kreirajte novi projekat ili odaberite postojeći
3. Omogućite Vision API:
   - Idite na "APIs & Services" > "Library"
   - Pretražite "Vision API"
   - Kliknite "Enable"
4. Kreirajte API ključ:
   - Idite na "APIs & Services" > "Credentials"
   - Kliknite "Create Credentials" > "API Key"
   - Kopirajte ključ i dodajte u `.env.local`

**Cena:** ~$1.50 per 1000 slika za Google Vision

## 🎯 Kako koristiti

1. **Uključite pravi AI:**
   - Na stranici "Nova Prijava"
   - Prebacite toggle "AI režim" na "Pravi AI"

2. **Upload slika:**
   - AI će automatski analizirati slike
   - GPT-4V će analizirati sadržaj
   - Google Vision će detektovati objekte i sigurnosni sadržaj

3. **Rezultati:**
   - Kombinuje rezultate oba AI servisa
   - Prikazuje pouzdanost i objašnjenja
   - Detektuje neprikladan sadržaj, screenshot-ove, selfie-je, itd.

## 🔧 Funkcionalnosti

### GPT-4V (OpenAI)
- Analizira sadržaj slike
- Detektuje screenshot-ove, meme-ove, selfie-je
- Procenjuje relevantnost za tip problema
- Daje objašnjenja na srpskom

### Google Vision API
- Detektuje objekte na slici
- Proverava sigurnosni sadržaj (adult, violence, racy)
- Detektuje tekst (za screenshot detekciju)
- Detektuje lica (za selfie detekciju)

### Kombinovana analiza
- Koristi oba AI servisa paralelno
- Kombinuje rezultate (većina glasova)
- Daje najprecizniju analizu

## 💰 Troškovi

**Po slici (približno):**
- GPT-4V: $0.01-0.02
- Google Vision: $0.0015
- **Ukupno: ~$0.02 po slici**

**Za 100 slika: ~$2**
**Za 1000 slika: ~$20**

## 🛠️ Troubleshooting

### "API Key not found"
- Proverite da li je `.env.local` fajl kreiran
- Proverite da li su API ključevi ispravno dodati
- Restartujte Next.js server

### "Rate limit exceeded"
- OpenAI ima limite po minutu/satu
- Google Vision ima limite po danu
- Sačekajte ili upgrade-ujte plan

### "Insufficient credits"
- OpenAI: dodajte kredit na nalog
- Google Cloud: omogućite billing

## 🔒 Bezbednost

- API ključevi se čuvaju samo lokalno u `.env.local`
- Nikada ne commit-ujte API ključeve u git
- `.env.local` je već u `.gitignore`

## 📚 Alternativni AI servisi

Možete dodati i druge AI servise:

- **AWS Rekognition** - za detekciju sadržaja
- **Azure Computer Vision** - Microsoft-ov servis
- **Clarifai** - specijalizovano za sadržaj
- **Cloudinary** - AI za slike

## 🎉 Testiranje

1. Uključite "Pravi AI" režim
2. Upload-ujte test slike:
   - Screenshot (trebalo bi da bude odbačen)
   - Selfie (trebalo bi da bude odbačen)
   - Slika problema (trebalo bi da bude prihvaćena)
   - Neprikladna slika (trebalo bi da bude odbačena)

AI će dati detaljnu analizu za svaku sliku!
