# Khairan pour CadencR

[English version](README.md)

Un onglet [CadencR](https://github.com/merkr-software/CadencR) qui place vos réunions [Khairan](https://github.com/khairan-app/khairan) (anciennement Sténo) à côté de votre conversation avec l'agent.

## Ce que fait l'onglet

- **Consulter vos réunions.** Parcourez les plus récentes, cherchez dans toutes, et ouvrez-en une pour voir ses participants, ses décisions, ses actions, son compte rendu et sa transcription.
- **Démarrer et arrêter l'écoute.** Donnez un titre à la réunion et choisissez un projet Khairan, puis cliquez sur « Démarrer ». Cliquez sur « Arrêter » quand c'est fini.
- **Aller plus loin avec l'agent.** Chaque réunion propose une demande prête à copier. Collez-la dans la conversation : l'agent lit la réunion grâce au serveur MCP de Khairan.

## Prérequis

- Khairan 2.0.0 ou plus récent. Voir les [instructions d'installation](https://github.com/khairan-app/khairan/blob/main/README.fr.md#installation). Encore sous Sténo 1.x ? Passez à Khairan, ou gardez l'ancien onglet Sténo (0.1.1).
- La commande `khairan` dans le PATH de votre shell de connexion (par exemple `~/.local/bin`), car c'est là que CadencR cherche les programmes. Khairan installé depuis son `.dmg` ? Cliquez sur « Rendre disponible » dans Réglages → Agent IA de Khairan.
- macOS ou Linux, sur une machine où Khairan et CadencR fonctionnent tous les deux.
- Pour « Démarrer » et « Arrêter », l'application Khairan doit être ouverte : l'onglet ne la lance pas.

Cet onglet remplace l'ancien onglet **Sténo**, que CadencR considère comme une autre extension : une fois celui-ci installé, retirez l'onglet Sténo.

## Confiance et confidentialité

CadencR vous demande de confirmer « Je fais confiance à ce code » quand vous installez un onglet qui peut lancer des commandes. Cet onglet déclare un seul programme local, `khairan`, et n'en lance aucun autre. Il n'a ni accès réseau, ni serveur, ni autre permission.

- Il n'affiche que ce que `khairan mcp call` et `khairan listen status` renvoient. Les réunions confidentielles ne sont jamais listées ni affichées : c'est Khairan lui-même qui les écarte.
- Il se contente de lire. La seule action qui a un effet est l'écoute, et seulement quand vous cliquez sur « Démarrer » ou « Arrêter ». Rien ne démarre ni ne s'arrête tout seul, ni au chargement, ni quand vous changez de conversation.
- Il ne lit jamais la base de données ni les fichiers de Khairan.
- L'audio ne passe jamais par l'onglet.

### Quel texte de réunion peut parvenir à un agent IA

L'onglet n'appelle jamais lui-même d'agent IA et ne met jamais le texte d'une réunion dans une conversation. Deux autres chemins peuvent envoyer ce texte à l'éditeur d'un agent. Chacun a son propre agent, et ce peuvent être deux éditeurs différents.

**1. L'agent choisi dans Khairan** (Réglages → Agent IA : Claude Code, Codex…). Khairan transcrit sur votre ordinateur et n'envoie que du texte, jamais d'audio. L'éditeur traite ce texte selon ses propres conditions. Khairan envoie du texte quand :

- **Le compte rendu est rédigé.** Khairan envoie la transcription (avec le nom des intervenants, sans les apartés), le titre et la date, le nom des participants, vos notes et moments marqués, le contexte et les documents ajoutés à la réunion, et votre profil (nom, rôle, équipe). Si la réunion appartient à un projet, il envoie aussi le nom du projet, son contexte et ses documents, ses actions ouvertes, les décisions toujours en vigueur et les questions ouvertes du compte rendu précédent. Quand vous cliquez sur « Arrêter » dans l'onglet, la réunion se termine exactement comme avec le bouton « Arrêter » de Khairan. Qu'un compte rendu suive ou non dépend de Réglages → Comptes rendus → « Délai avant la rédaction » :
  - « Me demander à chaque fois » (le réglage par défaut) : rien n'est envoyé tant que vous ne demandez pas le compte rendu à Khairan. Sa fenêtre après l'arrêt propose de le rédiger maintenant ou plus tard.
  - Tout de suite ou après un délai (choisi aussi avec « Toujours rédiger le compte rendu » dans cette fenêtre) : Khairan rédige alors le compte rendu tout seul et envoie le texte ci-dessus. Cliquer sur « Arrêter » dans l'onglet suffit à le déclencher.
- **Un compte rendu a été rédigé.** Certaines fonctions envoient alors du texte d'elles-mêmes :
  - La vérification avec le code et les outils, si elle est en automatique dans les réglages de Khairan ou du projet (par défaut, elle se fait à la demande). Elle envoie les points techniques, les questions ouvertes et les décisions du compte rendu, et laisse l'agent lire en lecture seule les dépôts et connecteurs cochés.
  - L'état du projet, une fois que vous l'avez demandé dans un projet. Il est réécrit après chaque nouveau compte rendu, à partir des comptes rendus récents, des actions et des décisions du projet.
- **Vous demandez quelque chose pendant une réunion.** C'est-à-dire dire votre mot d'appel suivi d'une commande, ou taper une question. Khairan envoie votre question, les deux dernières minutes de la transcription (toute la transcription jusque-là pour un récapitulatif), vos notes, et les actions ouvertes, décisions et état du projet.
- **Vous demandez autre chose**, comme une question sur des réunions passées, la vérification des actions d'un projet, ou la traduction d'un compte rendu ou d'une transcription.

Si vous avez choisi un « Agent de secours si le quota est épuisé » (Réglages → Agent IA, désactivé par défaut), le compte rendu, sa traduction, celle de la transcription, la vérification avec le code et les outils, l'état du projet et la vérification des actions partent vers cet agent, donc vers son éditeur, tant que le quota du vôtre est épuisé.

**2. L'agent de votre conversation CadencR**, quand vous utilisez la demande préparée par l'onglet.

- **Copier** ne met que le titre et l'identifiant de la réunion dans votre presse-papiers. Rien n'est envoyé tant que vous n'avez pas collé la demande dans une conversation et ne l'avez pas envoyée vous-même.
- Une fois envoyée, votre agent CadencR peut lire cette réunion grâce au serveur MCP de Khairan, si vous avez ajouté ce serveur à l'agent (`khairan skill install`, ou Réglages → Agent IA de Khairan ; voir [son guide](https://github.com/khairan-app/khairan/blob/v2.0.0/docs/guide/usage.fr.md#khairan-dans-votre-agent)). Il lit en général le compte rendu, la transcription, les décisions et les actions. Le même serveur lui donne aussi, s'il les demande, vos autres réunions non confidentielles, vos projets, vos extraits et vos notes hors réunion. Il envoie ce qu'il lit à son propre éditeur, selon les conditions de cet éditeur. Khairan ne choisit pas cet agent et ne voit pas ce qu'il en fait.
- `khairan mcp` (et le `khairan mcp call` de l'onglet) se contente de lire la base de données et n'appelle jamais d'agent lui-même.

**Réglages de protection, et quand ils s'appliquent**

- **Réunion ou projet confidentiel.** Vous cochez « Confidentiel » dans Khairan, démarrez la réunion dans un projet confidentiel, ou lui donnez un titre qui contient un mot de Réglages → Confidentialité → « Titres exclus ». Une telle réunion ne fait aucun appel IA qui quitte votre ordinateur : pas de compte rendu par un agent en ligne, pas de vérification avec le code et les outils, pas de question. Si un modèle local est téléchargé, son compte rendu est rédigé sur votre ordinateur par l'IA locale de Khairan. Il faut pour cela « Compte rendu local pour les réunions confidentielles » (Réglages → Confidentialité, activé par défaut) ; sinon, aucun compte rendu n'est rédigé. Une réunion confidentielle est aussi écartée de `khairan mcp` : ni l'onglet ni votre agent CadencR ne peuvent la lire par Khairan. Si vous choisissez un projet confidentiel en cliquant sur « Démarrer » dans l'onglet, la réunion est confidentielle dès le départ.
- **IA locale** (Réglages → Agent IA → IA locale). Comme agent par défaut, elle rédige et traduit sur votre ordinateur et rien n'est envoyé ; les questions, la vérification avec le code et les outils, la vérification des actions et l'état du projet sont alors indisponibles. Si l'IA locale ne rédige que les comptes rendus, ces autres fonctions passent toujours par votre agent en ligne, et certaines lui envoient ces comptes rendus.
- **Les apartés** (un raccourci maintenu pendant l'écoute) sont écartés du compte rendu et de `khairan mcp` : ni l'onglet ni votre agent CadencR ne les reçoivent.
- **Ce que ces réglages ne couvrent pas.** Ils couvrent ce que Khairan envoie et ce que son serveur MCP renvoie. Ils ne couvrent pas ce qu'un agent peut lire de lui-même : un agent autorisé à lire les fichiers de votre ordinateur, dans CadencR ou ailleurs, pourrait ouvrir directement la base de données de Khairan. Voir le [`SECURITY.md`](https://github.com/khairan-app/khairan/blob/main/SECURITY.md) de Khairan.

Khairan peut aussi synchroniser vos notes, vos projets et vos réunions terminées entre vos propres appareils (désactivé tant que vous ne l'activez pas dans Réglages → Synchronisation ; jamais l'audio, les apartés ni ce qui est confidentiel). Cela n'envoie rien à un agent IA et ne passe pas par l'onglet.

Cette section décrit **Khairan 2.0.0**, avec les réglages nommés ci-dessus. Elle suit sa [page de confidentialité](https://github.com/khairan-app/khairan/blob/b0f7974f32eff457632f67fe8f979196b150248e/docs/guide/privacy.fr.md) et son [`SECURITY.md`](https://github.com/khairan-app/khairan/blob/b0f7974f32eff457632f67fe8f979196b150248e/SECURITY.md) (commit `b0f7974`, tag `v2.0.0`). Un Khairan plus récent peut ajouter des fonctions : sa propre documentation fait foi pour ce qu'il envoie.

## Installation locale

```bash
npm ci
npm run build
mkdir -p ~/.cadencr/plugins/tabs/khairan
cp -r tab.json icon.svg dist ~/.cadencr/plugins/tabs/khairan/
```

Redémarrez CadencR, puis ouvrez l'onglet Khairan dans une conversation.

## Développement

```bash
npm ci
npm run typecheck   # TypeScript
npm test            # Vitest
npm run build       # construit dist/
npm run validate    # nécessite la CLI cadencr dans votre PATH
```

Voir `docs/manual-check.md` pour la vérification manuelle dans CadencR. La CI épingle la CLI CadencR, puis valide et empaquette l'onglet. Le paquet contient aussi `LICENSE`, les deux README et les licences des bibliothèques intégrées à l'onglet (`licenses/`), dans son dossier `dist/`. Pousser un tag `v*` construit le paquet et le publie dans une release GitHub immuable (créée en brouillon, complétée de ses fichiers, puis publiée ; une release publiée n'est jamais modifiée, une correction passe par une nouvelle version) ; les modèles de soumission au registre sont dans `registry/`.

## Licence

MIT, voir `LICENSE`.
