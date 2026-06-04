export interface Partner {
  name: string
  type: string
  description: string
  category: 'Financement' | 'Paiement' | 'Institution' | 'Collectivité'
}

export const PARTNERS: Partner[] = [
  {
    name: 'DER/FJ',
    type: 'Délégation à l’Entrepreneuriat Rapide',
    description:
      'Financement et accompagnement des jeunes et des femmes entrepreneurs du secteur de l’économie circulaire.',
    category: 'Financement',
  },
  {
    name: 'ADEPME',
    type: 'Agence de Développement des PME',
    description:
      'Appui à la structuration et à la mise à l’échelle des micro-entreprises de collecte et de valorisation.',
    category: 'Institution',
  },
  {
    name: 'FONGIP',
    type: 'Fonds de Garantie des Investissements Prioritaires',
    description:
      'Garantie des investissements dans les infrastructures de tri et de recyclage.',
    category: 'Financement',
  },
  {
    name: 'Wave',
    type: 'Mobile Money',
    description:
      'Versement instantané et sans frais des récompenses aux citoyens recycleurs.',
    category: 'Paiement',
  },
  {
    name: 'Orange Money',
    type: 'Mobile Money',
    description:
      'Paiement mobile largement répandu, y compris via USSD pour les citoyens sans smartphone.',
    category: 'Paiement',
  },
  {
    name: 'Ville de Dakar',
    type: 'Collectivité territoriale',
    description:
      'Mise à disposition des points de collecte et sensibilisation des quartiers.',
    category: 'Collectivité',
  },
  {
    name: 'Ville de Pikine',
    type: 'Collectivité territoriale',
    description:
      'Déploiement des points de collecte dans la commune la plus peuplée de l’agglomération.',
    category: 'Collectivité',
  },
  {
    name: 'Ville de Guédiawaye',
    type: 'Collectivité territoriale',
    description:
      'Partenariat pour la propreté urbaine et la valorisation des déchets plastiques.',
    category: 'Collectivité',
  },
  {
    name: 'Ville de Rufisque',
    type: 'Collectivité territoriale',
    description:
      'Extension du réseau de collecte vers l’est de l’agglomération dakaroise.',
    category: 'Collectivité',
  },
]
