# 🎨 Art District — Site Web Officiel

> Projet de stage NanoLab · Stack : Next.js 14 + Express + MySQL (WAMP)

---

## Structure du projet

```
art-district-painting-club/
├── artdistrict/          ← Frontend Next.js (App Router)
├── backend/              ← API Express.js
├── art_district_db.sql   ← Schéma + données de démo MySQL
└── README.md
```

---

## 🚀 Lancement en local (WAMP)

### 1. Base de données MySQL (WAMP)
1. Démarrez WAMP Server
2. Ouvrez phpMyAdmin (`http://localhost/phpmyadmin`)
3. Créez une nouvelle base de données : **art_district_db**
4. Importez le fichier `art_district_db.sql`

### 2. Backend Express
```bash
cd backend
# Configurez .env si besoin (par défaut : root sans mot de passe)
npm install
npm run dev       # Démarre sur http://localhost:5000
```

### 3. Frontend Next.js
```bash
cd artdistrict
npm install
npm run dev       # Démarre sur http://localhost:3000
```

---

## Pages disponibles

| Page | URL | Description |
|------|-----|-------------|
| Accueil | `/` | Hero, concept, ateliers, galerie aperçu, formules, témoignages |
| Ateliers | `/ateliers` | Catalogue complet avec filtres |
| Détail atelier | `/ateliers/[id]` | Fiche atelier + calendrier de réservation |
| Galerie | `/galerie` | Masonry grid des œuvres avec filtres |
| Agenda | `/agenda` | Événements & vernissages à venir |
| Formules | `/formules` | 3 plans d'abonnement + FAQ |
| Notre Histoire | `/notre-histoire` | Mission, timeline, équipe |
| Contact | `/contact` | Formulaire + WhatsApp + Horaires |
| Espace Membre | `/membre` | Dashboard : réservations, profil, formule active |
| Admin | `/admin` | Panel : ateliers, membres, galerie, événements |

## API Routes (Next.js)

| Méthode | Route | Description |
|---------|-------|-------------|
| GET/POST | `/api/ateliers` | Liste & création ateliers |
| GET/POST | `/api/sessions` | Créneaux disponibles |
| GET/POST | `/api/reservations` | Réservations membres |
| GET/POST | `/api/membres` | Inscription membres |
| POST | `/api/auth` | Connexion membre |
| GET/POST | `/api/galerie` | Œuvres galerie |
| GET/POST | `/api/evenements` | Événements |

---

## Variables d'environnement

### `artdistrict/.env.local`
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=art_district_db
```

### `backend/.env`
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=art_district_db
```

---

## Design System

- **Couleurs** : Bordeaux `#722F37` · Or `#C9A227` · Crème `#FBF8F4`
- **Typographie** : Cormorant Garamond (titres) + DM Sans (corps)
- **Framework CSS** : Tailwind CSS v4
