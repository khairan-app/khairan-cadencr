export type Lang = "fr" | "en";

/** French is the source text; each key maps to its English translation. */
export const STRINGS = {
  "Écoute en cours": "Listening",
  "Pas d'écoute": "Not listening",
  "Titre de la réunion": "Meeting title",
  "Projet Khairan": "Khairan project",
  "Aucun projet": "No project",
  "Démarrer": "Start",
  "Arrêter": "Stop",
  "Ouvrez Khairan pour démarrer l'écoute": "Open Khairan to start listening",
  "Rechercher…": "Search…",
  "compte rendu": "summary",
  "Aucune réunion": "No meetings",
  "Afficher plus": "Show more",
  "Retour": "Back",
  "Participants": "Participants",
  "Décisions": "Decisions",
  "Actions": "Actions",
  "Compte rendu": "Summary",
  "Pas encore de compte rendu": "No summary yet",
  "Transcription": "Transcript",
  "Afficher la suite": "Show more of the transcript",
  "Aller plus loin avec l'agent": "Go further with the agent",
  "Copiez cette demande (⌘C ou Ctrl+C) et collez-la dans la conversation.":
    "Copy this request (⌘C or Ctrl+C) and paste it in the conversation.",
  "Si l'agent ne connaît pas Khairan : `khairan skill install` dans un terminal.":
    "If the agent does not know Khairan: `khairan skill install` in a terminal.",
  "Khairan est introuvable": "Khairan was not found",
  "Installez Khairan 2.0 ou plus récent. S'il est déjà installé, cliquez sur « Rendre disponible » dans ses Réglages → Agent IA et vérifiez que `~/.local/bin` est dans votre PATH. Redémarrez ensuite CadencR.":
    "Install Khairan 2.0 or later. If it is already installed, click “Make available” in its Settings → AI agent and check that `~/.local/bin` is in your PATH. Then restart CadencR.",
  "Mettez Khairan à jour": "Update Khairan",
  "Cet onglet a besoin d'une version plus récente de Khairan.":
    "This tab needs a newer version of Khairan.",
  "Réessayer": "Retry",
  "Instructions d'installation": "Installation instructions",
  "Chargement…": "Loading…",
  "Une erreur inattendue est survenue.": "Something unexpected happened.",
} as const;

export function lang(navigatorLanguage?: string): Lang {
  return navigatorLanguage?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export function t(l: Lang, fr: keyof typeof STRINGS): string {
  return l === "fr" ? fr : STRINGS[fr];
}
