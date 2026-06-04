// Dictionnaire français. Pour ajouter le Wolof plus tard :
// 1. créer src/i18n/wo.ts avec les mêmes clés
// 2. l'enregistrer dans src/i18n/index.ts
// 3. ajouter un sélecteur de langue dans la Navbar
export const fr = {
  nav: {
    home: 'Accueil',
    app: 'Espace citoyen',
    dashboard: 'Tableau de bord',
    partners: 'Partenaires',
    start: 'Démarrer',
  },
  common: {
    fcfa: 'FCFA',
    kg: 'kg',
  },
} as const

export type Dictionary = typeof fr
