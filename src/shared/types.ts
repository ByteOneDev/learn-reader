// Modèle de données partagé entre le processus principal, le preload et l'interface.
// Ce modèle est volontairement indépendant d'Electron : la future app native réutilisera la même base.

import type { SourceFilter } from './filters'

export type Lang = 'fr' | 'en'

export type SourceKind =
  | 'rss' // RSS / Atom / JSON Feed classique
  | 'reddit'
  | 'mastodon'
  | 'bluesky'
  | 'forum' // Discourse, Lemmy, phpBB, Hacker News…
  | 'x' // via une passerelle RSS fournie par l'utilisateur
  | 'youtube' // emplacement prévu
  | 'podcast' // emplacement prévu
  | 'links' // articles enregistrés à la main
  | 'book' // bibliothèque : EPUB et PDF importés

export interface Source {
  id: string
  kind: SourceKind
  title: string
  /** Adresse du flux (ou pseudo-adresse `learn:links` pour les liens enregistrés). */
  url: string
  siteUrl?: string
  /** Icône mise en cache sous forme de data URL, pour ne pas dépendre d'un service tiers. */
  icon?: string
  category?: string
  lang?: Lang
  createdAt: number
  lastFetchedAt?: number
  error?: string
  /** Orientation politique indicative héritée du catalogue (−3 … +3). */
  leaning?: number
  /** Propriétaire du média, tel que connu lors de la constitution du catalogue. */
  owner?: string
  /** YouTube : année déjà récupérée en entier grâce à la clé d'API. */
  backfilledYear?: number
  /** Filtre d'articles propre à cette source. */
  filter?: SourceFilter
}

export type BookFormat = 'epub' | 'pdf'

export interface TocEntry {
  title: string
  /** Index du chapitre (EPUB) ou numéro de page à partir de 0 (PDF). */
  chapter: number
  anchor?: string
  depth: number
}

export interface Item {
  id: string
  sourceId: string
  guid: string
  url?: string
  title: string
  author?: string
  /** Texte brut court, pour la carte de la liste. */
  summary?: string
  /** HTML du flux (non nettoyé : l'interface le passe dans DOMPurify avant affichage). */
  contentHtml?: string
  /** HTML extrait de la page complète (mode lecture). */
  fullHtml?: string
  imageUrl?: string
  publishedAt: number
  fetchedAt: number
  read: boolean
  later: boolean
  bookmarked: boolean
  favorite: boolean
  tags: string[]
  highlightCount?: number
  /** Livres uniquement. */
  format?: BookFormat
  /** Position de lecture, ex. `{"chapter":3,"scroll":0.42}` (EPUB) ou `{"page":12}` (PDF). */
  position?: string
  /** Avancement de 0 à 1. */
  progress?: number
  readAt?: number
  /** Épisodes et vidéos : fichier audio/vidéo, ou identifiant YouTube pour `youtube`. */
  mediaUrl?: string
  mediaType?: MediaType
  /** Durée en secondes. */
  duration?: number
  /** Transcription annoncée par le flux (balise podcast:transcript). */
  transcriptUrl?: string
  /** Catégories annoncées par le flux (pour les filtres). */
  categories?: string[]
  /** Short YouTube. */
  short?: boolean
  /** Masqué par un filtre (jamais supprimé). */
  hidden?: boolean
  /** Prêt pour la lecture hors ligne (texte complet et images enregistrés). */
  offlineAt?: number
}

export type MediaType = 'audio' | 'video' | 'youtube'

/** Un segment de transcription, horodaté. */
export interface Cue {
  start: number
  end?: number
  text: string
  speaker?: string
}

export type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink' | 'purple'

/**
 * Surlignage ancré sur le texte de l'article.
 * Deux repères, comme dans le modèle W3C Web Annotation :
 * - position (start/end) dans le texte brut du contenu affiché ;
 * - citation exacte avec contexte (prefix/suffix), pour se réancrer si le contenu bouge.
 */
export interface Highlight {
  id: string
  itemId: string
  color: HighlightColor
  quote: string
  prefix: string
  suffix: string
  start: number
  end: number
  /** Note en Markdown. */
  note: string
  /**
   * Contenu sur lequel le surlignage a été posé : `feed` (texte du flux), `full` (texte complet),
   * `ch:<n>` (chapitre d'un EPUB), `p:<n>` (page d'un PDF, à partir de 0), `transcript` (transcription)
   * ou `t:<secondes>` (note horodatée dans un épisode ou une vidéo).
   */
  layer: string
  createdAt: number
  updatedAt: number
}

// ── Boards : mind maps et canvas ──────────────────────────────────────────

/** mindmap et canvas : nœuds React Flow ; sketch : schéma libre Excalidraw. */
export type BoardMode = 'mindmap' | 'canvas' | 'sketch'
/** note : idée libre ; highlight : surlignage ; excerpt : passage non surligné ; source : document entier. */
export type BoardNodeKind = 'note' | 'highlight' | 'excerpt' | 'source'

export interface BoardNode {
  id: string
  kind: BoardNodeKind
  x: number
  y: number
  text?: string
  itemId?: string
  highlightId?: string
  layer?: string
  start?: number
  /** Copie prise à l'ajout : le nœud reste lisible même si la source disparaît. */
  quote?: string
  itemTitle?: string
  color?: HighlightColor
  root?: boolean
}

export interface BoardEdge {
  id: string
  from: string
  to: string
  label?: string
}

export interface BoardData {
  nodes: BoardNode[]
  edges: BoardEdge[]
  /** Schéma Excalidraw (mode sketch) : éléments, état d'affichage utile, images. */
  sketch?: { elements: unknown[]; appState?: Record<string, unknown>; files?: Record<string, unknown> }
  /** Ajouts venus du lecteur pour un schéma : transformés en éléments Excalidraw à l'ouverture. */
  pending?: NewBoardNode[]
}

/** Résultat de recherche plein texte. */
export interface SearchResults {
  items: { item: Item; snippet: string }[]
  highlights: { highlight: Highlight; itemTitle: string; snippet: string }[]
}

/** État de la synchronisation entre appareils. */
export interface CloudStatus {
  connected: boolean
  email?: string
  url?: string
  lastSync?: number
  /** Modifications locales pas encore envoyées. */
  pending: number
  error?: string
}

/** État de la mise à jour automatique. */
export interface UpdateStatus {
  state: 'idle' | 'checking' | 'none' | 'available' | 'downloading' | 'ready' | 'error'
  current: string
  version?: string
  notesUrl?: string
  /** Avancement du téléchargement, de 0 à 1. */
  progress?: number
  size?: number
  checkedAt?: number
  error?: string
}

/** Aperçu d'un filtre de source. */
export interface FilterPreview {
  total: number
  hidden: number
  hiddenTitles: string[]
  keptTitles: string[]
  /** Catégories trouvées dans les articles récents, les plus fréquentes d'abord. */
  categories: { name: string; count: number }[]
  shorts: number
}

/** Board qui fait référence à un document (surlignage, extrait, document entier). */
export interface LinkedBoard {
  id: string
  title: string
  mode: BoardMode
}

export interface Board {
  id: string
  title: string
  mode: BoardMode
  data: BoardData
  createdAt: number
  updatedAt: number
}

export interface BoardSummary {
  id: string
  title: string
  mode: BoardMode
  nodeCount: number
  updatedAt: number
}

export type BoardExportFormat = 'opml' | 'mm' | 'pdf' | 'svg' | 'mindnode'

export type NewBoardNode = Omit<BoardNode, 'id' | 'x' | 'y'>

export interface HighlightWithItem extends Highlight {
  itemTitle: string
  format?: BookFormat
}

export type View =
  | { type: 'home' }
  | { type: 'later' }
  | { type: 'bookmarks' }
  | { type: 'favorites' }
  | { type: 'links' }
  | { type: 'library' }
  | { type: 'highlights' }
  | { type: 'tag'; tag: string }
  | { type: 'kind'; kind: SourceKind }
  | { type: 'source'; sourceId: string }
  | { type: 'board'; boardId: string }
  /** Catégorie au sein d'une section de la barre latérale (flux, Reddit, YouTube…) : `kinds` la délimite. */
  | { type: 'category'; category: string; kinds: SourceKind[]; section: 'all' | 'feeds' | 'podcasts' | 'youtube' | 'social' | 'reddit' | 'forums' }

export interface ItemQuery {
  view: View
  /** Inclure les articles masqués par un filtre. */
  showHidden?: boolean
  search?: string
  unreadOnly?: boolean
  limit?: number
  offset?: number
}

export interface Counts {
  later: number
  bookmarks: number
  favorites: number
  links: number
  library: number
  highlights: number
  tags: Record<string, number>
  unreadBySource: Record<string, number>
  unreadTotal: number
}

export type Theme = 'system' | 'dark' | 'light'

export interface Settings {
  onboarded: boolean
  language: Lang
  theme: Theme
  /** Le nouveau Reeder n'affiche pas de compteurs de non-lus : désactivé par défaut. */
  showUnread: boolean
  refreshMinutes: number
  readerFont: 'sans' | 'serif'
  readerSize: number
  obsidianVault?: string
  obsidianFolder: string
  /** Synchronisation automatique dans les deux sens avec le coffre Obsidian. */
  obsidianSync?: boolean
  /** Vidéos YouTube : dans le navigateur par défaut du système, ou dans le lecteur intégré. */
  videoPlayer: 'browser' | 'app'
  /** Clé d'API YouTube (facultative) : récupère toutes les vidéos de l'année, pas seulement les 15 dernières. */
  youtubeApiKey?: string
  notionWorkspace?: string
  notionDatabaseId?: string
  notionDatabaseUrl?: string
  /** Synchronisation automatique avec Notion (relève toutes les 5 minutes, envoi après chaque modification). */
  notionSync?: boolean
  notionLastPull?: number
  /** Synchronisation (bêta) : projet Supabase, compte, appareil, dernière relève. */
  cloudUrl?: string
  cloudAnonKey?: string
  cloudEmail?: string
  cloudDevice?: string
  cloudLastPull?: string
  cloudLastSync?: number
  /** Mise à jour automatique (vérifiée au démarrage et toutes les 6 h). Absent : activée. */
  autoUpdate?: boolean
  /** Lecture hors ligne : préparer Plus tard, Signets et Favoris (absent : activée), avec les images. */
  offline?: boolean
  offlineImages?: boolean
  /** Mots masqués partout (titre et résumé), en plus des filtres par source. */
  hiddenTerms?: string[]
  /** Barre latérale : sources rangées par type de média (défaut) ou par catégorie. */
  sidebarGroup?: 'type' | 'category'
  /** Raccourcis personnalisés : action → combinaison (« k », « Cmd+Shift+j »…). Absents : valeurs par défaut. */
  shortcuts?: Record<string, string>
  /** Gestes au trackpad désactivés (absents ou true : activés). */
  gestures?: Partial<Record<'pullRefresh' | 'cardSwipe' | 'readerSwipe' | 'pinchZoom' | 'imageZoom', boolean>>
  /** Effet verre : réduit (opaque), subtil (défaut) ou marqué. */
  glass?: 'off' | 'subtle' | 'strong'
  /** Modèle d'adresse pour X, ex. `https://rsshub.mondomaine.fr/twitter/user/{user}`. */
  xBridge?: string
}

export const DEFAULT_SETTINGS: Settings = {
  onboarded: false,
  language: 'fr',
  theme: 'system',
  showUnread: false,
  refreshMinutes: 30,
  readerFont: 'sans',
  readerSize: 18,
  obsidianFolder: 'Learn',
  videoPlayer: 'browser'
}

export interface NewSource {
  input: string
  kind?: SourceKind
  title?: string
  category?: string
  lang?: Lang
  leaning?: number
  owner?: string
}

export interface BalanceEntry {
  sourceId: string
  title: string
  leaning: number
  owner?: string
  reads: number
}

export interface ReadingBalance {
  days: number
  entries: BalanceEntry[]
  /** Articles lus dans des sources sans orientation (hors politique). */
  otherReads: number
}

export interface ResolvedInput {
  kind: SourceKind
  url: string
  title?: string
  siteUrl?: string
}

export interface RefreshResult {
  sources: number
  newItems: number
  errors: { sourceId: string; title: string; error: string }[]
}

export interface NotionStatus {
  connected: boolean
  workspace?: string
  databaseUrl?: string
  lastPull?: number
}

export interface ExportResult {
  path: string
}

export type LearnEvent =
  | { type: 'refresh-started' }
  /** Fermeture imminente : l'interface enregistre ce qui attend encore, puis répond par flushDone(id). */
  | { type: 'flush-request'; id: number }
  /** Thème système ou réglage « Réduire la transparence » modifié : l'effet verre natif a pu changer. */
  | { type: 'glass-changed' }
  | { type: 'update-status'; status: UpdateStatus }
  | { type: 'cloud-status'; status: CloudStatus }
  | { type: 'refresh-finished'; result: RefreshResult }
  | { type: 'items-changed' }
  | { type: 'highlights-changed'; itemId: string; message?: string }
  | { type: 'boards-changed' }
  | { type: 'open-link'; itemId: string; highlightId?: string }
  | { type: 'swipe'; direction: 'left' | 'right' }
  | { type: 'menu'; action: 'add-source' | 'settings' | 'refresh' }

/** API exposée à l'interface par le preload (window.learn). Toutes les méthodes passent par IPC. */
export interface LearnAPI {
  platform: string
  getSettings(): Promise<Settings>
  updateSettings(patch: Partial<Settings>): Promise<Settings>

  listSources(): Promise<Source[]>
  resolveInput(input: string): Promise<ResolvedInput>
  addSource(source: NewSource): Promise<Source>
  addSources(sources: NewSource[]): Promise<{ added: Source[]; failed: { input: string; error: string }[] }>
  updateSource(id: string, patch: Partial<Pick<Source, 'title' | 'category'>>): Promise<Source>
  removeSource(id: string): Promise<void>

  listItems(query: ItemQuery): Promise<Item[]>
  getItem(id: string): Promise<Item | null>
  updateItem(id: string, patch: Partial<Pick<Item, 'read' | 'later' | 'bookmarked' | 'favorite' | 'tags'>>): Promise<Item>
  markAllRead(view: View): Promise<void>
  extractFullText(id: string): Promise<Item>
  saveLink(url: string): Promise<Item>
  counts(): Promise<Counts>
  allTags(): Promise<string[]>

  listHighlights(itemId?: string): Promise<Highlight[]>
  addHighlight(h: Omit<Highlight, 'id' | 'createdAt' | 'updatedAt'>): Promise<Highlight>
  updateHighlight(id: string, patch: Partial<Pick<Highlight, 'color' | 'note'>>): Promise<Highlight>
  removeHighlight(id: string): Promise<void>

  refresh(sourceId?: string): Promise<RefreshResult>

  /** Ouvre le sélecteur de fichiers (paths absent) ou importe les fichiers donnés. */
  importBooks(paths?: string[]): Promise<{ added: Item[]; failed: { file: string; error: string }[] }>
  /** Chemin d'un fichier déposé par glisser-déposer (Electron uniquement). */
  pathForFile?(file: File): string
  bookToc(itemId: string): Promise<TocEntry[]>
  bookChapter(itemId: string, index: number): Promise<{ html: string; title?: string; count: number }>
  readBookFile(itemId: string): Promise<Uint8Array>
  savePosition(itemId: string, position: string, progress: number): Promise<void>
  /** Réponse à « flush-request » : tout ce qui attendait a été enregistré. */
  flushDone(id: number): Promise<void>
  updateBook(itemId: string, patch: Partial<Pick<Item, 'title' | 'author' | 'imageUrl'>>): Promise<Item>
  readingBalance(days: number): Promise<ReadingBalance>
  /** Recherche de podcasts par nom (annuaire Apple Podcasts). */
  searchPodcasts(term: string): Promise<{ title: string; author?: string; feedUrl: string; artwork?: string }[]>
  /** Transcription d'un épisode (téléchargée puis mise en cache), ou null s'il n'y en a pas. */
  transcript(itemId: string): Promise<Cue[] | null>

  listBoards(): Promise<BoardSummary[]>
  createBoard(title: string, mode: BoardMode): Promise<Board>
  getBoard(id: string): Promise<Board | null>
  saveBoard(id: string, patch: Partial<Pick<Board, 'title' | 'mode' | 'data'>>): Promise<Board>
  deleteBoard(id: string): Promise<void>
  /** Ajoute un nœud (surlignage, extrait, note…) au board, placé automatiquement. */
  addToBoard(boardId: string, node: NewBoardNode): Promise<Board>
  allHighlights(): Promise<HighlightWithItem[]>
  /** Boards qui citent ce document (dans un nœud, un élément de schéma ou en attente d'insertion). */
  boardsForItem(itemId: string): Promise<LinkedBoard[]>
  /** Recherche plein texte dans tous les articles, livres, surlignages et notes. */
  search(text: string): Promise<SearchResults>
  /** Synchronisation (bêta, Supabase) : état, connexion ou création de compte, déconnexion, synchro immédiate. */
  cloudStatus(): Promise<CloudStatus>
  cloudConnect(opts: { url: string; anonKey: string; email: string; password: string; create?: boolean }): Promise<CloudStatus>
  cloudDisconnect(): Promise<CloudStatus>
  cloudSyncNow(): Promise<CloudStatus>
  /** Mise à jour automatique : état, vérification (et téléchargement), installation puis redémarrage. */
  updateStatus(): Promise<UpdateStatus>
  checkForUpdates(): Promise<UpdateStatus>
  downloadUpdate(): Promise<UpdateStatus>
  installUpdate(): Promise<void>
  /** Filtre d'une source : aperçu sans enregistrer, puis application. */
  previewSourceFilter(sourceId: string, filter: SourceFilter | null): Promise<FilterPreview>
  setSourceFilter(sourceId: string, filter: SourceFilter | null): Promise<{ total: number; hidden: number }>
  /** La fenêtre est-elle translucide (vibrancy macOS, Mica Windows 11) ? Sinon l'effet verre est dessiné par l'interface. */
  nativeGlass(): Promise<boolean>
  /** Enregistre un fichier choisi par l'utilisateur (export de schéma, etc.). */
  saveFile(defaultName: string, data: string | Uint8Array): Promise<string | null>
  exportBoardToObsidian(id: string): Promise<{ path: string }>
  /** Exporte un board : OPML (MindNode), FreeMind, PDF, SVG ; « mindnode » l'ouvre directement dans MindNode (Mac). */
  exportBoardFile(id: string, format: BoardExportFormat): Promise<string | null>
  boardMarkdown(id: string): Promise<string>

  notionStatus(): Promise<NotionStatus>
  notionConnect(token: string): Promise<NotionStatus>
  notionDisconnect(): Promise<void>
  notionCreateDatabase(parentPageUrl: string): Promise<NotionStatus>
  notionPush(itemId: string): Promise<{ url: string }>
  notionPushAll(): Promise<number>
  notionSyncNow(): Promise<{ pushed: number; updated: number }>

  chooseFolder(): Promise<string | null>
  exportToObsidian(itemId: string): Promise<ExportResult>
  exportAllToObsidian(): Promise<{ count: number; folder: string }>
  markdownFor(itemId: string): Promise<string>
  importOpml(): Promise<{ added: number; failed: number } | null>
  exportOpml(): Promise<string | null>
  openExternal(url: string): Promise<void>

  onEvent(cb: (e: LearnEvent) => void): () => void
}

/** Liste des méthodes invoquables, partagée par le preload et le processus principal. */
export const API_METHODS = [
  'getSettings',
  'flushDone',
  'updateSettings',
  'listSources',
  'resolveInput',
  'addSource',
  'addSources',
  'updateSource',
  'removeSource',
  'listItems',
  'getItem',
  'updateItem',
  'markAllRead',
  'extractFullText',
  'saveLink',
  'counts',
  'allTags',
  'listHighlights',
  'addHighlight',
  'updateHighlight',
  'removeHighlight',
  'refresh',
  'importBooks',
  'bookToc',
  'bookChapter',
  'readBookFile',
  'savePosition',
  'updateBook',
  'readingBalance',
  'transcript',
  'searchPodcasts',
  'listBoards',
  'createBoard',
  'getBoard',
  'saveBoard',
  'deleteBoard',
  'addToBoard',
  'allHighlights',
  'boardsForItem',
  'nativeGlass',
  'previewSourceFilter',
  'updateStatus',
  'cloudStatus',
  'cloudConnect',
  'cloudDisconnect',
  'cloudSyncNow',
  'search',
  'checkForUpdates',
  'downloadUpdate',
  'installUpdate',
  'setSourceFilter',
  'saveFile',
  'exportBoardToObsidian',
  'exportBoardFile',
  'boardMarkdown',
  'notionStatus',
  'notionConnect',
  'notionDisconnect',
  'notionCreateDatabase',
  'notionPush',
  'notionPushAll',
  'notionSyncNow',
  'chooseFolder',
  'exportToObsidian',
  'exportAllToObsidian',
  'markdownFor',
  'importOpml',
  'exportOpml',
  'openExternal'
] as const satisfies readonly Exclude<keyof LearnAPI, 'platform' | 'onEvent' | 'pathForFile'>[]

export type ApiMethod = (typeof API_METHODS)[number]
