// Contient contentIndex, decorateContent et decorateDetail, ainsi que les constantes propres à la transformation des contenus : CONTENT_PRESETS, MODULE_PRESETS et ATTACHMENT_LABELS.


import type {
  RawContentItem,
  DisplayContentItem,
  RawContentDetail,
  DisplayContentDetail
} from '../types/content.types';

const CONTENT_PRESETS = [
  {
    title: 'Onboarding des relais terrain',
    teaser:
      'Une base de reference pour accueillir un nouveau partenaire, clarifier le cadre et transmettre les bons supports.',
    body:
      'Ce parcours rassemble le cadrage initial, les modules essentiels et les ressources a partager au demarrage afin de rendre les relais rapidement autonomes.',
    track: 'Coordination'
  },
  {
    title: 'Guide de moderation des ateliers',
    teaser:
      'Des reperes pour animer une session, cadrer les temps collectifs et capitaliser les decisions prises en atelier.',
    body:
      'Le contenu structure la moderation avant, pendant et apres la session avec un fil clair pour l animation, la documentation et la restitution.',
    track: 'Animation'
  },
  {
    title: 'Playbook de pilotage local',
    teaser:
      'Un support transverse pour orchestrer les sujets de terrain, les arbitrages et les points de contact regionaux.',
    body:
      'Cette ressource aide a suivre les jalons, preparer les arbitrages et centraliser les signaux remontes par les equipes locales.',
    track: 'Pilotage'
  },
  {
    title: 'Sequence de lancement de parcours',
    teaser:
      'Une trame de lancement avec messages, supports et checklist pour mettre en route un nouveau cycle.',
    body:
      'Le detail du parcours met en avant les livrables de cadrage, les rendez-vous de lancement et les pieces utiles a diffuser au bon moment.',
    track: 'Activation'
  },
  {
    title: 'Trame de suivi des cohortes',
    teaser:
      'Un point d appui pour suivre l avancement d un groupe, prioriser les relances et partager la bonne lecture des progressions.',
    body:
      'Cette ressource donne un cadre simple pour suivre les cohortes, qualifier les risques et relayer les demandes d aide sans perte de contexte.',
    track: 'Suivi'
  },
  {
    title: 'Atelier d arbitrage editorial',
    teaser:
      'Un format d atelier pour relire les arbitrages, statuer sur les priorites et preparer la diffusion des decisions.',
    body:
      'Le contenu organise la sequence d arbitrage, les points de validation et les documents a partager apres la session.',
    track: 'Editorial'
  },
  {
    title: 'Capsule de restitution equipe',
    teaser:
      'Une ressource courte pour diffuser les points saillants d un cycle, les resultats observes et les suites a donner.',
    body:
      'La capsule facilite la mise en commun des resultats, la synthese des enseignements et le transfert des messages clefs vers les equipes.',
    track: 'Restitution'
  },
  {
    title: 'Fiche reflexe coordination terrain',
    teaser:
      'Un format concis pour retrouver rapidement les gestes a appliquer lors d une remontée de terrain ou d une bascule urgente.',
    body:
      'La fiche s appuie sur des reperes courts, des contacts utiles et des pieces deja pretes a transmettre selon la situation.',
    track: 'Support'
  },
  {
    title: 'Kit d accompagnement des relais',
    teaser:
      'Une boite a outils pour outiller les referents, harmoniser les pratiques et diffuser les versions a jour des supports.',
    body:
      'Le kit centralise les documents, les checklists et les supports recurrents pour garantir une base commune a l ensemble du reseau.',
    track: 'Ressources'
  }
] as const;

const MODULE_PRESETS: Record<string, string[]> = {
  video: [
    'Introduction',
    'Visionnage guide',
    'Temps d analyse',
    'Synthese',
    'Plan d action'
  ],
  fiche: [
    'Vue d ensemble',
    'Checklist',
    'Points de vigilance',
    'Cas terrain',
    'A retenir'
  ],
  atelier: [
    'Preparation',
    'Animation',
    'Simulation',
    'Debrief',
    'Capitalisation'
  ]
};

const ATTACHMENT_LABELS = [
  'Brief de session',
  'Support d animation',
  'Modele de cadrage',
  'Replay',
  'Trame de restitution'
];

function contentIndex(id: string): number {
  const value = Number(id.split('-')[1]);

  return Number.isFinite(value)
    ? Math.max(value - 1, 0)
    : 0;
}

export function decorateContent(
  item: RawContentItem
): DisplayContentItem {
  const preset =
    CONTENT_PRESETS[
      contentIndex(item.id) % CONTENT_PRESETS.length
    ];

  const moduleLabels =
    MODULE_PRESETS[item.format] ?? MODULE_PRESETS.fiche;

  return {
    ...item,
    title: preset.title,
    teaser: preset.teaser,
    body: preset.body,
    track: preset.track,
    modules: item.modules.map((module, index) => ({
      ...module,
      title: moduleLabels[index] ?? module.title
    })),
    attachments: item.attachments.map((attachment, index) => ({
      ...attachment,
      name: ATTACHMENT_LABELS[index] ?? attachment.name
    }))
  };
}

export function decorateDetail(
  item: RawContentDetail
): DisplayContentDetail {
  const current = decorateContent(item);

  return {
    ...current,
    related: item.related.map(decorateContent)
  };
}
