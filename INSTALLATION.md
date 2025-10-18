# Instalacija i pokretanje aplikacije

## Preduslovi

Pre pokretanja aplikacije, potrebno je instalirati sledeće:

### 1. Node.js i npm

#### macOS (Homebrew)
```bash
# Instalirajte Homebrew ako nije instaliran
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Instalirajte Node.js
brew install node
```

#### macOS (Direktno sa sajta)
1. Idite na https://nodejs.org/
2. Preuzmite LTS verziju za macOS
3. Pokrenite installer
4. Pratite instrukcije

#### Windows
1. Idite na https://nodejs.org/
2. Preuzmite LTS verziju za Windows
3. Pokrenite installer
4. Pratite instrukcije

#### Linux (Ubuntu/Debian)
```bash
# Ažurirajte package list
sudo apt update

# Instalirajte Node.js i npm
sudo apt install nodejs npm
```

### 2. Verifikacija instalacije

Nakon instalacije, proverite da li su Node.js i npm uspešno instalirani:

```bash
node --version
npm --version
```

Trebalo bi da vidite verzije, na primer:
```
v18.17.0
9.6.7
```

## Pokretanje aplikacije

### 1. Navigirajte u direktorijum projekta
```bash
cd gradjevinski-projekti-app
```

### 2. Instalirajte dependencies
```bash
npm install
```

### 3. Pokrenite development server
```bash
npm run dev
```

### 4. Otvorite aplikaciju
Idite na http://localhost:3000 u vašem web browser-u

## Alternativni načini pokretanja

### Yarn (ako preferirate Yarn umesto npm)
```bash
# Instalirajte Yarn
npm install -g yarn

# Instalirajte dependencies
yarn install

# Pokrenite aplikaciju
yarn dev
```

### pnpm (brži package manager)
```bash
# Instalirajte pnpm
npm install -g pnpm

# Instalirajte dependencies
pnpm install

# Pokrenite aplikaciju
pnpm dev
```

## Troubleshooting

### Problem: "command not found: npm"
**Rešenje**: Node.js nije instaliran ili nije u PATH-u. Instalirajte Node.js prema instrukcijama iznad.

### Problem: "Permission denied" greške
**Rešenje**: 
```bash
# Na macOS/Linux
sudo npm install

# Ili koristite npx
npx create-next-app@latest
```

### Problem: Port 3000 je zauzet
**Rešenje**: 
```bash
# Pokrenite na drugom portu
npm run dev -- -p 3001
```

### Problem: "Module not found" greške
**Rešenje**: 
```bash
# Obrišite node_modules i reinstalirajte
rm -rf node_modules package-lock.json
npm install
```

## Produkcija

### Build za produkciju
```bash
npm run build
```

### Pokretanje produkcije
```bash
npm start
```

## Docker (opciono)

Ako imate Docker instaliran:

```bash
# Kreirajte Dockerfile
cat > Dockerfile << EOF
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
EOF

# Build Docker image
docker build -t gradjevinski-projekti .

# Pokrenite container
docker run -p 3000:3000 gradjevinski-projekti
```

## Korisni linkovi

- [Node.js Download](https://nodejs.org/)
- [npm Documentation](https://docs.npmjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Podrška

Ako imate problema sa instalacijom ili pokretanjem, molimo vas da:

1. Proverite da li su svi preduslovi ispunjeni
2. Pokušajte sa reinstalacijom Node.js
3. Proverite da li koristite najnoviju verziju Node.js (LTS)
4. Kontaktirajte nas na info@gradjevinski-projekti.rs
