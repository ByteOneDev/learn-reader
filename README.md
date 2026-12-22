# Learn

**Lire, surligner, réfléchir.** Learn réunit tes flux RSS, Reddit, Mastodon, Bluesky, forums, articles web, livres EPUB et PDF dans un lecteur pensé pour la recherche : surlignages, notes en Markdown, export vers Obsidian.

**[⬇ Télécharger la dernière version](https://github.com/ByteOneDev/learn-reader/releases/latest)** (Mac, Windows, Linux)

Direction graphique inspirée de [Reeder](https://reederapp.com) (2024), avec sa propre identité.

![Lecture, surlignages et notes](docs/screenshots/lecture-sombre.png)

| Thème clair | Hémicycle des médias au premier lancement |
|---|---|
| ![](docs/screenshots/lecture-clair.png) | ![](docs/screenshots/hemicycle.png) |
| Livre EPUB | PDF surligné |
| ![](docs/screenshots/livre-epub.png) | ![](docs/screenshots/livre-pdf.png) |

## Nouveautés de la v0.16

- **Beaucoup plus rapide** : nouveau moteur de base de données (SQLite intégré). Marquer un article ne fige plus l'app (~650 ms → ~1 ms), la mémoire utilisée passe d'environ 480 à 70 Mo, la recherche est quatre fois plus rapide, et l'écoute d'un podcast ne provoque plus de micro-gels. Chaque modification est enregistrée aussitôt : rien n'est perdu en cas de plantage. La bibliothèque existante est reprise telle quelle (copie de sécurité `learn.sqlite.avant-v0.16.bak` au premier lancement).
- **Lecture hors ligne plus légère** : les images des articles prêts hors ligne sont rangées dans des fichiers à part ; la base fond (273 → 99 Mo dans nos essais).
- **Sources conseillées** dans le bouton **+** (prévue pour la v0.15.2, jamais publiée) : d'après les catégories que tu suis déjà, abonnement en un clic sans fermer la fenêtre ; en Politique et Géopolitique, les orientations que tu lis le moins passent devant. Taper un nom (« histoire », « micode ») cherche aussi dans le catalogue.
- **Sécurité** (audit complet, détail dans `docs/AUDIT-2026-12.md`) : une mise à jour sans empreinte SHA-256 ou venue d'ailleurs que la page des releases est refusée ; une page ou un flux piégé ne peut plus faire lire un fichier de l'ordinateur ; les liens `javascript:` ou `file:` des flux sont ignorés ; noms de fichiers Obsidian valides sur Windows. Dépendances à jour, dont Electron 45.8 et le nettoyeur HTML des articles.
- **Corrections** : une image d'aperçu mal formée n'empêche plus d'extraire le texte complet d'une page ; un épisode n'est plus annoncé « audio » sans fichier valide.

## Nouveautés de la v0.15

- **v0.15.1** : au premier lancement (et dans le catalogue), choisir un thème coche toutes ses sources, les plus pointues comprises (Micode avec Tech…) ; on décoche ce qui n'intéresse pas.
- **Rechercher partout** : touche **/** ou loupe en haut de la barre latérale. Articles, livres, vidéos, podcasts, surlignages et notes, texte complet compris, sans tenir compte des accents ni des majuscules ; les mots trouvés sont surlignés dans l'extrait ; ↑ ↓ et Entrée pour ouvrir. La recherche de la liste utilise le même index.
- **Lecture hors ligne** : les articles Plus tard, Signets et Favoris sont préparés en arrière-plan (texte complet et images, jusqu'à 6 Mo par article) ; un nuage coché sur la carte indique qu'ils sont prêts. Sans connexion, un bandeau le signale et ces articles restent lisibles. *Réglages → Lecture hors ligne*.
- **Relecture complète du code**, corrections :
  - la bibliothèque (livres importés) n'est plus traitée comme un flux à chaque actualisation (« 1 source en erreur » à tort) ;
  - macOS : plus d'erreur quand une actualisation de fond arrive fenêtre fermée ; un lien learn:// rouvre la fenêtre ;
  - Windows, Linux : boutons de fenêtre lisibles après un changement de thème ;
  - mise à jour : la base est enregistrée avant de redémarrer, une version prête n'est plus retéléchargée, l'AppImage se remplace aussi quand /tmp est sur un autre disque, un double clic n'installe qu'une fois ;
  - un même flux ajouté deux fois en même temps (import) ne provoque plus d'erreur SQL ;
  - l'export OPML n'inclut plus la bibliothèque ; les podcasts du catalogue anglais sont cherchés dans l'annuaire américain ;
  - liste : plus de doublons quand des articles arrivent pendant le défilement ; une marque qui échoue est annulée avec un message ;
  - glisser une image dans un schéma Excalidraw n'est plus intercepté par l'import de livres ;
  - synchronisation Obsidian : un fichier momentanément illisible (iCloud) ne provoque plus d'erreur ;
  - une mise à jour de la base qui échoue laisse la base intacte.

## Nouveautés de la v0.14

- **Mise à jour automatique** : Learn vérifie les nouvelles versions au démarrage puis toutes les 6 heures, les télécharge en arrière-plan (empreinte SHA-256 vérifiée) et propose « Redémarrer » en bas de la barre latérale. Sur Mac, la nouvelle Learn.app remplace l'ancienne (il faut que Learn soit dans le dossier Applications) ; sur Windows, l'installeur se lance en silencieux ; sur Linux, l'AppImage est remplacée (paquet .deb : l'installeur du système s'ouvre). *Réglages → Mises à jour* pour vérifier à la main ou désactiver.
- **Filtres** : clic droit sur une source → *Filtres…*. Masquer ce qui contient certains mots, ou garder seulement ce qui en contient, dans le titre, les catégories du flux, l'auteur ou le résumé ; les catégories annoncées par le flux s'ajoutent d'un clic ; *Masquer les Shorts* pour YouTube ; aperçu en direct. Les articles filtrés sont masqués, pas supprimés (*Afficher les articles filtrés* dans la liste). *Réglages → Masquer partout* pour des mots masqués dans toutes les sources.
- **YouTube plus fiable** : les pages de chaîne passent le consentement aux cookies (cause d'échecs depuis l'Europe), les requêtes sont espacées, un flux qui répond mal est réessayé, et avec une clé d'API YouTube Learn passe par l'API quand le flux RSS ne répond pas.
- **Médias de chercheurs** : The Conversation, CNRS Le Journal, Hypothèses, La Vie des idées, Pour la Science, Collège de France, Nature, Science, eLife, Knowable, Aeon, Retraction Watch… (296 sources au catalogue, toutes vérifiées par l'app).
- **Fluidité** : la liste ne se redessine plus en entier, les cartes hors de l'écran ne sont plus dessinées, et les rafales de rechargements pendant une actualisation ou un import sont regroupées.
- **Effet verre** : le reflet des boutons est aligné sur leur bord (il paraissait décalé, surtout au premier lancement).

## Nouveautés de la v0.13 : gestes

- **Tirer pour actualiser** : tout en haut de la liste, deux doigts vers le bas ; « Relâche pour actualiser » s'affiche au bon moment.
- **Balayer une carte** à deux doigts : vers la gauche « Plus tard », vers la droite « Lu / non lu » (comme dans Mail ou Reeder).
- **Balayer dans le lecteur** : vers la gauche l'article suivant, vers la droite le précédent (pas dans les livres, ni sur un bloc de code qui défile).
- **Pincer** dans le lecteur pour changer la taille du texte (retenue).
- **Double-clic sur une image** : plein écran (clic ou Échap pour fermer).
- **« N nouveaux »** : après une actualisation, si tu lis plus bas, une pastille te ramène en haut.
- **Trois doigts** (déjà là) : replient les volets un à un jusqu'au lecteur seul, et les rouvrent. Sur Mac, *Réglages Système → Trackpad → Autres gestes → Balayer entre les pages → Balayer avec trois doigts*.
- Chaque geste se désactive dans *Réglages → Gestes*.

## Nouveautés de la v0.12

- **Importer ses abonnements** : *Ajouter une source → Importer*. Abonnements YouTube depuis Google Takeout (fichier `subscriptions.csv`), fichier OPML (Reeder, Feedly, NetNewsWire…), ou une liste collée, une source par ligne (`r/linux`, une adresse, `@compte@instance`). Learn devine une catégorie pour chacune (catalogue, puis mots-clés), modifiable avant de valider, et signale celles déjà suivies.

## Nouveautés de la v0.11

- **v0.11.2 — bilan d'abonnement** : après l'accueil ou le catalogue, Learn affiche les sources ajoutées et, pour chaque échec, le motif en clair (site injoignable, proxy, DNS, certificat, pare-feu…), avec un bouton pour réessayer. Catalogue vérifié par l'app réelle sur macOS (FR 115/116, EN 157/157 après corrections).
- **v0.11.1** : corrige l'écran blanc au démarrage des versions 0.10.0 à 0.11.0.
- **Ranger les sources par type ou par catégorie** : sélecteur *Ranger par : Type | Catégorie* dans la barre latérale (touche **g**). Par catégorie, chaque thème (Tech, Sciences, Sport & échecs…) regroupe articles, Reddit, vidéos et podcasts, avec un pictogramme pour le type ; le titre du thème ouvre une timeline de tous ses médias. Au-delà de 10 sources, elles se rangent en sous-dossiers par type.
- **Raccourcis clavier modifiables** : *Réglages → Raccourcis clavier → Personnaliser…*. Clique sur une touche, appuie sur la nouvelle (combinaisons ⌘/Ctrl/⌥/⇧ acceptées) ; une touche déjà prise est échangée, Retour arrière désactive, un bouton remet les valeurs par défaut. Les touches qui servent à taper un symbole sur un clavier AZERTY (« [ » = ⌥⇧( sur Mac) fonctionnent désormais.
- **Effet verre** : liste et lecteur deviennent des volets flottants aux coins arrondis, menus, notifications, lecteur audio et dialogues sont en verre dépoli avec reflet. Sur Mac (vibrancy) et Windows 11 (Mica), la fenêtre elle-même est translucide ; sur Linux et Windows 10, l'effet est dessiné par l'interface. *Réglages → Effet verre : Réduit / Subtil / Marqué* ; « Réduire la transparence » du système est respecté.

## Nouveautés de la v0.10

- **Schémas Excalidraw** : *Nouveau board → Schéma (Excalidraw)* ouvre une feuille de dessin libre (formes, flèches, croquis, images collées). **Surlignages** et **Lier un document** y posent des cartes qui gardent un lien vers leur source : un article, une vidéo, un podcast, un livre, un passage précis ou un surlignage. Clic sur l'icône 🔗 d'une carte : Learn ouvre le passage. Le bouton **Board** du lecteur fonctionne aussi vers un schéma : le passage y apparaît à l'ouverture. Export **PNG** ou fichier **.excalidraw** (rouvrable sur excalidraw.com).
- **Liens dans les deux sens** : en haut du lecteur, **Dans les boards** liste les mind maps, canvas et schémas qui citent le document ouvert ; un clic y mène. *Partager → Lier à un board…* ajoute le document entier à un board.
- **Mind maps vers MindNode et PDF** : menu ⋯ d'un board → *Ouvrir dans MindNode* (macOS), *PDF*, *OPML*, *FreeMind (.mm)* ou *SVG*.
- **Catégories** : dans la barre latérale, flux, Reddit, podcasts, YouTube… sont rangés par thème (tech, politique, sciences, sport & échecs…), en dossiers repliables ; un clic sur le dossier affiche tous ses articles. Clic droit sur une source → *Changer de catégorie…* (ou en créer une).
- **Tags** : une section *Tags* dans la barre latérale ; touche **t** pour taguer le document ouvert.
- **YouTube, l'année en cours** : seules les vidéos publiées depuis le 1er janvier restent, les nouvelles arrivent au fil de l'eau, et tout repart à zéro au changement d'année (sauf ce que tu as gardé : favoris, signets, surlignages, à lire plus tard). Le flux public d'une chaîne ne donne que ses 15 dernières vidéos ; pour avoir **toute l'année**, ajoute une clé *YouTube Data API* (gratuite) dans *Réglages → Vidéos YouTube*.
- **Geste à trois doigts** (macOS) : balayer vers la gauche replie les volets un par un (barre latérale, puis liste : mode concentration), vers la droite les rouvre. Il faut activer *Réglages Système → Trackpad → Autres gestes → Balayer entre les pages* (deux ou trois doigts). Au clavier : **[** et **z**.
- **Plus d'animations** : cartes de la timeline en cascade, article qui glisse à l'ouverture, compteurs qui rebondissent, retours au clic.
- **Newsletters** : *Ajouter une source → Newsletter*. Substack, Buttondown, Medium, Ghost… se lisent par leur flux ; pour une newsletter sans flux, Learn explique comment passer par Kill the Newsletter.
- **Catalogue : 288 sources** (65 chaînes YouTube, 25 podcasts) : échecs (Chess.com, New in Chess, The Week in Chess, Europe Échecs, Kevin Bordi, Hikaru, Eric Rosen, Perpetual Chess…), Kurzgesagt en français (*Tout Simplement*) et en allemand (*Dinge Erklärt*), maths (Micmaths, El Jj, Mathologer, Images des maths…), histoire (Fondation Napoléon, Fondation Charles de Gaulle, Gallica, Musée de l'Armée…) et newsletters.
- **Reddit** : Learn espace ses requêtes et réessaie quand Reddit répond « trop de requêtes » (HTTP 429) ; l'abonnement est créé quand même et se remplit au rafraîchissement suivant.

## Nouveautés de la v0.9

- **Vidéos YouTube dans ton navigateur** : par défaut, cliquer sur la vidéo l'ouvre dans ton navigateur habituel (celui choisi dans ton système), là où tu t'étais arrêté, et la marque comme vue. Le bouton **Lire ici** utilise ponctuellement le lecteur intégré. *Réglages → Vidéos YouTube → Lecteur intégré* le rend permanent (avec les moments notés et la reprise automatique).

## Nouveautés de la v0.8 : extension Obsidian

**Installer** : sur la page de la release, télécharge `learn-obsidian-vX.Y.Z.zip`. Décompresse-le dans `<ton coffre>/.obsidian/plugins/` (tu obtiens un dossier `learn-reader`), puis active **Learn** dans *Réglages → Modules complémentaires de la communauté*.

- **Panneau Learn** (icône surligneur, ou commande *Learn : afficher le panneau des surlignages*). Pour la note ouverte, il montre le type, l'auteur et les surlignages, regroupés par chapitre, page ou instant, avec leur couleur et ta note. Un clic t'emmène au passage dans la note ; le bouton ↗ l'ouvre **dans Learn, au bon endroit** (bon chapitre, bonne page, bon instant).
- Sans document Learn ouvert, le panneau liste ta **bibliothèque Learn** (dossier `Learn/`), du plus récent au plus ancien, avec le nombre de surlignages.
- **Commandes** : *Ouvrir ce document dans Learn*, *Ouvrir le passage sous le curseur dans Learn*.
- Chaque note exportée contient aussi un lien **Ouvrir dans Learn**, qui marche même sans l'extension. Learn gère désormais les liens `learn://`, et une seule fenêtre de l'app est ouverte à la fois.

**Recommandations** : les sources de tes abonnements Reeder et d'autres du même genre ont rejoint le catalogue (BDM, PhonAndroid, Choses à Savoir TECH, Waveform, Léo Duff, V2F, Nightech, La Folle Histoire…). Ça fait 256 sources, dont 23 podcasts et 54 chaînes YouTube. Les podcasts peuvent maintenant être ajoutés **par leur nom** : tape « Choses à Savoir TECH » dans *Ajouter une source*, Learn le trouve dans l'annuaire Apple Podcasts.

## Nouveautés de la v0.7

- **Images réparées** : les sites qui chargent leurs images en différé (WordPress et bien d'autres) n'affichent plus de cadres blancs. Learn récupère la vraie image, que ce soit dans le texte du flux ou dans le texte complet. Une image introuvable est masquée, et les petites images ne sont plus agrandies.
- **Recommandations élargies** : 225 sources au premier lancement (et dans *Réglages → Parcourir le catalogue*), dont des sources **pointues** (Bortzmeyer, CERT-FR, APNIC, Cloudflare, ipSpace pour les réseaux ; Astral Codex Ten, ACOUP, Lichess…), **12 podcasts** et **38 chaînes YouTube**, en français et en anglais.
- **Boards** : tire le point d'une carte et relâche-le dans le vide pour créer une nouvelle carte à cet endroit, déjà reliée et prête à écrire. Relâché sur une autre carte, il la relie.

## Nouveautés de la v0.6 : podcasts et vidéos YouTube

- **Audio** et **Vidéo** dans la barre latérale. Abonne-toi à un podcast avec son flux RSS, ou à une chaîne YouTube en collant simplement son adresse (`youtube.com/@chaine`, `/channel/…`, une playlist). Learn reconnaît tout seul les podcasts et les chaînes, et tes abonnements Reeder importés en OPML suivent.
- **Lecteur audio** avec pochette, ±15 s / 30 s, vitesse (0,8× à 2×) et reprise là où tu t'étais arrêté. Le **mini-lecteur** reste en bas de la barre latérale pendant que tu lis autre chose.
- **Vidéos YouTube** dans le lecteur intégré (version sans cookies de YouTube), avec reprise de la position.
- **Noter ce moment** : un clic crée une note horodatée (avec la phrase prononcée à cet instant si une transcription existe). Les moments notés ramènent à l'instant exact. Dans Obsidian et Notion, ils apparaissent sous leur horodatage, avec un lien direct `youtu.be/…?t=…` pour les vidéos.
- **Transcriptions** des podcasts qui en publient (balise Podcasting 2.0 `podcast:transcript`, aux formats WebVTT, SRT, JSON ou HTML). Elles sont horodatées, cliquables et **surlignables** comme un article.
- Les vidéos jointes aux flux (podcasts vidéo) se lisent aussi.

**Signature macOS** : le workflow signe désormais avec un certificat Developer ID et fait notariser l'app par Apple, dès que les secrets sont déposés dans le dépôt. Voir **[docs/SIGNATURE-MAC.md](docs/SIGNATURE-MAC.md)**. Sans eux, la signature reste ad hoc.

## Nouveautés de la v0.5 : Notion

**Mise en route** (une fois) :
1. Sur [notion.so/my-integrations](https://www.notion.so/my-integrations), crée une intégration **interne** et copie son jeton secret.
2. Dans Notion, ouvre la page qui accueillera tes lectures, menu **⋯ → Connexions**, et ajoute ton intégration.
3. Dans Learn, **Réglages → Notion** : colle le jeton, puis le lien de cette page, et clique sur **Créer la base « Learn »**.

Ensuite :
- **Une page par document** dans la base Learn (titre, auteur, type, source, URL, tags), **une citation par surlignage**, colorée comme dans Learn, avec ta note en dessous. Les liens, le gras et l'italique sont conservés.
- **Envoyer vers Notion** depuis le menu de partage d'un document, ou **Tout envoyer** depuis les Réglages.
- **Synchronisation automatique dans les deux sens** (à activer) : chaque modification dans Learn est envoyée quelques secondes après. Toutes les 5 minutes, Learn récupère ce que tu as changé dans Notion : notes, couleurs, citations supprimées, tags. Même fusion qu'avec Obsidian : en cas de conflit, les deux versions sont gardées.
- Seul ce qui a changé est envoyé (Notion limite à environ 3 requêtes par seconde). Une page supprimée dans Notion est recréée au prochain envoi.
- Le jeton est chiffré par le trousseau de ton système (Keychain, DPAPI, libsecret) et ne quitte jamais le processus principal de l'app.

## Nouveautés de la v0.4 : Boards (mind maps et canvas)

![Un board](docs/screenshots/board.png)

- **Boards** dans la barre latérale : mode **mind map** (arbre rangé automatiquement) ou **canvas** (placement libre), on passe de l'un à l'autre.
- **Nœuds** : idées libres (double-clic pour écrire), **surlignages**, et **extraits**, des passages que tu n'as pas surlignés (liseré en pointillés).
- **Depuis le lecteur** : sélectionne un passage ou clique sur un surlignage, bouton **Board**, choisis le board (ou crée-le). Le passage s'y ajoute, relié à la racine.
- **Liens nommés** pour l'analyse : clique sur un lien pour lui donner un sens (*soutient, contredit, cause, conséquence, exemple de, précise, question*).
- **Retour à la source** : le bouton ↗ d'un nœud ouvre le document au bon chapitre, à la bonne page, sur le passage.
- **Export** : **Obsidian Canvas** (format JSON Canvas). Chaque surlignage y pointe vers son bloc exact (`^h-…`) dans le fichier du document. Ou **plan Markdown** dans le presse-papiers.
- Un surlignage supprimé reste lisible dans le board, marqué « source supprimée ».

## Nouveautés de la v0.3 : synchronisation avec Obsidian

Active **Réglages → Obsidian → Synchroniser automatiquement**. Ensuite :

- **Learn → Obsidian** : chaque surlignage, note, couleur ou tag modifié dans Learn met à jour le fichier du document dans ton coffre, quelques secondes après.
- **Obsidian → Learn** : Learn surveille le dossier `Learn/` du coffre. Modifie une note sous un passage, change `color=yellow` en `color=pink`, supprime un passage ou change les tags du frontmatter : Learn applique le changement.
- **Rien ne se perd** : si une même note a été modifiée des deux côtés, les deux versions sont gardées. Un passage modifié dans Learn n'est jamais supprimé parce qu'il a disparu du fichier. Supprimer ou renommer le fichier ne supprime rien dans Learn, et un fichier renommé reste suivi.
- Au démarrage, Learn rattrape ce que tu as changé dans Obsidian pendant qu'il était fermé.
- Ce que tu écris sous la ligne `learn:end` reste à toi : Learn n'y touche jamais.

Le texte cité d'un passage ne se modifie pas depuis Obsidian, puisqu'il reproduit le livre ou l'article d'origine.

## Nouveautés de la v0.2

- **Bibliothèque EPUB et PDF** : import par le bouton « + », par glisser-déposer n'importe où dans la fenêtre, ou depuis la vue Bibliothèque. Couverture, titre et auteur détectés automatiquement (première page pour les PDF).
- **Lecteur EPUB** dans la typographie de Learn : table des matières, chapitres précédent/suivant (← →), renvois internes, reprise exacte de la lecture.
- **Lecteur PDF** (pdf.js) : pages rendues à la demande, zoom (⌘/Ctrl +/−), plan du document, texte sélectionnable.
- **Surlignages et notes dans les livres**, par chapitre ou par page, avec saut direct depuis le panneau. L'export Obsidian les regroupe par chapitre ou par page.
- **Progression de lecture** sur chaque livre, **mode lecture** (`z`) qui masque les colonnes.
- **Mon équilibre** : l'hémicycle rempli par ce que tu as réellement lu sur 7, 30 ou 90 jours (gauche / centre / droite), et le **propriétaire** des médias quand il est connu.

## Ce que fait la v0.1

- **Toutes tes sources dans une timeline** : RSS, Atom, JSON Feed, Reddit (`r/linux`), Mastodon (`@compte@instance`), Bluesky (`@pseudo.bsky.social`), forums (Hacker News, Lobsters, Lemmy, Discourse, LinuxFr…), YouTube (flux de chaîne). X/Twitter via une passerelle RSS que tu fournis (RSSHub, rss.app…), à régler dans les Réglages.
- **Premier lancement guidé** : langue (FR/EN), thèmes d'intérêt, puis un catalogue de ~140 médias, subreddits et comptes, pré-cochés. Import OPML pour récupérer tes abonnements Reeder.
- **Hémicycle politique** : les médias politiques sont placés sur un demi-cercle, de la gauche radicale à la droite radicale, pour voir d'un coup d'œil si ta sélection penche d'un côté. Le placement est **indicatif** et le dit.
- **Mode lecture** : bascule « Texte du flux / Texte complet » (extraction avec Mozilla Readability).
- **Surlignages en 5 couleurs, notes en Markdown**, panneau récapitulatif, réancrage automatique si le texte bouge.
- **Plus tard, Signets, Favoris, Tags, Liens à lire** (n'importe quelle page web).
- **Export Obsidian** : un fichier Markdown par document, avec frontmatter, identifiants de bloc `^h-…` et métadonnées cachées. Ce que tu écris sous le repère de fin est conservé à chaque réexport.
- **Clavier** : `j`/`k` naviguer, `l` plus tard, `b` signet, `f` favori, `m` lu/non lu, `o` navigateur, `h` surlignages, `r` actualiser, `/` rechercher, `[` barre latérale, `Échap` fermer.
- **Thèmes** sombre / clair / système, police avec ou sans empattement, taille réglable. Compteurs de non-lus désactivés par défaut (comme le nouveau Reeder), activables.

## Installer

Télécharge l'installeur de ton système sur la page **[Releases](https://github.com/ByteOneDev/learn-reader/releases/latest)** :

| Système | Fichier |
|---|---|
| macOS (Apple Silicon et Intel) | `Learn-x.y.z-arm64.dmg` / `Learn-x.y.z.dmg` |
| Windows | `Learn Setup x.y.z.exe` |
| Linux | `Learn-x.y.z.AppImage` ou `.deb` |

Les builds ne sont **pas encore signés** par un certificat officiel. Sur macOS, si l'app est dite « endommagée », lance une fois `xattr -cr /Applications/Learn.app` dans le Terminal. Sur Windows : *Informations complémentaires → Exécuter quand même*.

## Développer

Prérequis : Node.js 22.

```bash
npm install
```

```bash
npm run dev        # l'app Electron avec rechargement à chaud
```

```bash
npm run web        # l'interface seule dans un navigateur, sur une API simulée (http://localhost:5199)
```

```bash
npm test           # tests unitaires et d'intégration (Vitest)
```

```bash
npm run typecheck && npm run build
```

```bash
npm run dist       # installeur pour le système courant, dans release/
```

Pour publier une version : incrémenter `version` dans `package.json` et pousser sur `main`. Le workflow **Build desktop apps** construit les installeurs Mac, Windows et Linux et publie la release `vX.Y.Z` correspondante.

## Architecture

```
src/
  shared/      Modèle de données, ancrage des surlignages, catalogue de médias (JSON)
  main/        Processus principal : base SQLite, flux, extraction, export, IPC
    core.ts    Logique métier sans dépendance à Electron (testée avec Node seul)
    db.ts      SQLite en WebAssembly (sql.js) : aucun module natif à recompiler
    feeds/     Résolution des adresses, téléchargement, analyse RSS/Atom/RDF/JSON Feed
    books/     Lecture des EPUB (zip, OPF, table des matières, chapitres)
    export/    Génération du Markdown Obsidian
    sync/      Synchronisation bidirectionnelle avec Obsidian, fusion à trois voies commune
    notion/    Client de l'API Notion et synchronisation
    media/     Transcriptions de podcasts (WebVTT, SRT, JSON, HTML)
  preload/     Pont minimal et typé entre l'interface et le système
  renderer/    Interface React (Zustand, Framer Motion, Lucide, pdf.js, React Flow)
obsidian-plugin/ Extension Obsidian (panneau des surlignages, liens learn://)
tests/         Vitest : analyse, résolution, OPML, Markdown, ancrage, catalogue, intégration HTTP
```

Le modèle (SQLite, surlignages façon W3C Web Annotation, Markdown Obsidian) ne dépend pas d'Electron : la future app native pourra rouvrir la même bibliothèque.

### Sécurité

Le contenu des flux vient d'Internet et doit être traité comme hostile :

- fenêtre en `sandbox`, `contextIsolation`, sans `nodeIntegration` ; l'interface ne parle au système que par une liste fermée de méthodes IPC, et seule la fenêtre de l'app peut les appeler ;
- HTML des articles nettoyé par DOMPurify (pas de scripts, iframes, formulaires, styles ni SVG) ;
- Content-Security-Policy stricte en production (aucun script distant ou inline) ;
- liens ouverts dans le navigateur, navigation interne bloquée, permissions (caméra, micro…) refusées ;
- icônes des sites mises en cache localement (pas de service tiers), SVG refusés.

## Le catalogue de médias

[`scripts/gen-catalog.mjs`](scripts/gen-catalog.mjs) génère [`src/shared/catalog.json`](src/shared/catalog.json). Pour ajouter un média : une ligne dans le script, puis `node scripts/gen-catalog.mjs`.

Les adresses de flux changent souvent : le workflow **Feeds health** les vérifie chaque lundi (et `npm run check-feeds` en local) et liste celles qui ne répondent plus.

L'orientation politique (−3 à +3) est une estimation de Learn à partir des lignes éditoriales publiques. C'est un repère pour diversifier ses lectures, pas un verdict. Pour l'anglais, compare avec [AllSides](https://www.allsides.com/media-bias/ratings) ou [Ad Fontes Media](https://adfontesmedia.com).

## Feuille de route

- ~~**v0.2** : EPUB et PDF avec surlignage ; bilan de lecture dans l'hémicycle ; propriétaires des médias~~ ✓
- ~~**v0.3** : synchronisation bidirectionnelle avec Obsidian (surveillance du coffre)~~ ✓
- ~~**v0.4** : Boards, des mind maps et canvas où glisser surlignages et extraits, export JSON Canvas (Obsidian Canvas)~~ ✓
- ~~**v0.5** : Notion (export puis synchro)~~ ✓
- ~~**v0.6** : podcasts, vidéos YouTube, signature macOS~~ ✓
- ~~**v0.8** : extension Obsidian~~ ✓
- ~~**v0.10** : schémas Excalidraw liés aux documents, catégories, tags, export MindNode/PDF~~ ✓
- ~~**v0.11** : tri par type ou catégorie, raccourcis modifiables, effet verre~~ ✓
- ~~**v0.12** : import des abonnements (YouTube Takeout, OPML, liste)~~ ✓
- ~~**v0.13** : gestes (tirer pour actualiser, balayer cartes et articles, pincer, images plein écran)~~ ✓
- ~~**v0.14** : mise à jour automatique, filtres, YouTube fiable, médias de chercheurs~~ ✓
- ~~**v0.15** : recherche plein texte, lecture hors ligne, relecture complète du code~~ ✓
- **Ensuite** : synchronisation entre ordinateurs, puis l'app native une fois qu'il n'y aura plus de bug connu

## Licence

MIT
