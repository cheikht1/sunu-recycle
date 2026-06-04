# ♻️ SUNU RECYCLE

> **Vos déchets plastiques deviennent des revenus.**
> Plateforme digitale sénégalaise qui récompense le recyclage du plastique par
> mobile money (Wave & Orange Money).

![Statut](https://img.shields.io/badge/statut-POC%20d%C3%A9mo-1B5E20)
![Licence](https://img.shields.io/badge/licence-MIT-FFC107)
![Stack](https://img.shields.io/badge/React%20%2B%20Vite%20%2B%20TypeScript-1B5E20)

---

## 🌍 Le projet

**SUNU RECYCLE** est une plateforme d'économie circulaire pour l'agglomération
de Dakar (Dakar, Pikine, Guédiawaye, Rufisque). Chaque citoyen apporte ses
déchets plastiques à un point de collecte, et reçoit une récompense en **FCFA**
versée instantanément sur **Wave** ou **Orange Money**.

> **Taux de conversion (mock) : 1 kg de plastique = 100 FCFA.**

Les citoyens sans smartphone peuvent participer via **USSD** (`#SUNU#`), tandis
que l'interface web/mobile cible les citoyens urbains équipés.

⚠️ **Ceci est un Proof of Concept** destiné à une démonstration (pitch
académique UMEF / investisseurs). Il est **100 % statique** : aucune donnée
n'est envoyée à un serveur, tout est persisté localement dans le navigateur via
`localStorage`. L'authentification, les paiements et les partenaires sont des
mocks.

---

## ✨ Fonctionnalités

| Écran | Route | Contenu |
|-------|-------|---------|
| **Landing** | `/` | Hero, problème (4 villes, chiffres), solution en 4 étapes, triple impact, CTA |
| **Espace citoyen** | `/app` | Login mock, carte interactive de Dakar (10 points), formulaire de dépôt, calcul FCFA, choix Wave/Orange Money, solde cumulé, historique |
| **Tableau de bord** | `/dashboard` | 4 KPI cards, courbe d'évolution 30 jours, top 5 des points, donut par type de plastique |
| **Partenaires** | `/partenaires` | DER/FJ, ADEPME, FONGIP, Wave, Orange Money, municipalités + formulaire « devenir partenaire » |

- 🗺️ **Carte** : Leaflet + OpenStreetMap (sans clé API), 10 points de collecte
  avec **coordonnées GPS réelles** de quartiers de Dakar.
- 💾 **Données de démo** pré-chargées : 5 utilisateurs sénégalais et ~52 dépôts
  étalés sur 30 jours (seed déterministe au premier lancement).
- 📱 **Mobile-first** et responsive, optimisé pour les **connexions lentes**
  (code splitting : premier chargement ≈ 192 kB au lieu de 782 kB).
- 🌐 **i18n** : structure prête pour ajouter le **Wolof** (voir `src/i18n/`).

---

## 🖼️ Captures d'écran

> _À ajouter après le déploiement._ Placez vos captures dans `docs/screenshots/`
> et mettez à jour les liens ci-dessous. Astuce : utilisez la vue mobile des
> DevTools (375 px de large) pour les captures « mobile ».

| Landing | Espace citoyen | Tableau de bord | Partenaires |
|---------|----------------|-----------------|-------------|
| ![Landing](docs/screenshots/landing.png) | ![App](docs/screenshots/app.png) | ![Dashboard](docs/screenshots/dashboard.png) | ![Partenaires](docs/screenshots/partenaires.png) |

---

## 🛠️ Stack technique

- **React 18** + **Vite** + **TypeScript**
- **TailwindCSS** (thème : vert `#1B5E20`, or `#FFC107`, fond blanc cassé)
- **React Router** (`HashRouter`, fiable sur GitHub Pages)
- **Leaflet** + **react-leaflet** + **OpenStreetMap** (carte gratuite)
- **Recharts** (graphiques du tableau de bord)
- **lucide-react** (icônes)
- Persistance : **localStorage** (mock complet, pas de backend)

---

## 🚀 Installation & développement

Prérequis : **Node.js 18+** et npm.

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
# → http://localhost:5173

# 3. Build de production
npm run build

# 4. Prévisualiser le build
npm run preview
```

---

## 🌐 Déploiement sur GitHub Pages

Le déploiement est **automatique** via GitHub Actions à chaque push sur `main`
(voir `.github/workflows/deploy.yml`).

### Activer GitHub Pages (à faire une seule fois)

1. Pousser le code sur GitHub dans un repo nommé **`sunu-recycle`**.
2. Aller dans **Settings → Pages**.
3. Sous **Build and deployment → Source**, sélectionner **GitHub Actions**.
4. Pousser sur `main` (ou lancer le workflow manuellement depuis l'onglet
   **Actions**). Le site se déploie tout seul.

> **URL de démo :** `https://<votre-username>.github.io/sunu-recycle/`

### ⚙️ Adapter le nom du repo

Le `base` path doit correspondre au nom du repo. Si votre repo ne s'appelle pas
`sunu-recycle`, modifiez `vite.config.ts` :

```ts
export default defineConfig({
  plugins: [react()],
  base: '/NOM-DE-VOTRE-REPO/',
})
```

---

## 📂 Structure du projet

```
sunu-recycle/
├── .github/workflows/deploy.yml   # CI/CD vers GitHub Pages
├── public/                        # favicon, assets statiques
├── src/
│   ├── components/                # Navbar, Footer, Logo, CollectionMap, PaymentBadge
│   ├── pages/                     # Landing, CitizenApp, Dashboard, Partners
│   ├── data/                      # points de collecte (GPS réels), partenaires
│   ├── lib/                       # types, storage (localStorage + seed), format FCFA
│   ├── i18n/                      # dictionnaire FR (prêt pour le Wolof)
│   ├── App.tsx                    # routing
│   └── main.tsx                   # entrée + seed initial
├── vite.config.ts                 # base path GitHub Pages
├── tailwind.config.js             # thème SUNU RECYCLE
├── LICENSE                        # MIT
└── README.md
```

---

## 🧪 Notes sur la démo

- **Réinitialiser les données** : un bouton « Réinitialiser la démo » sur le
  tableau de bord recharge le seed (utile avant un pitch).
- **Connexion** : utilisez n'importe quel nom + un numéro à 9 chiffres
  (ex : `770000000`). Aucune vérification réelle.
- Toutes les données restent sur **votre appareil** (localStorage).

---

## 👥 Équipe

Projet présenté dans le cadre du pitch **UMEF**.

| Rôle | Nom |
|------|-----|
| Porteur de projet | _à compléter_ |
| Développement | _à compléter_ |

---

## 📄 Licence

Distribué sous licence **MIT**. Voir [`LICENSE`](./LICENSE).
