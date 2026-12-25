// Ce qui attend encore d'être enregistré (sauvegardes différées des boards, position de lecture ou d'écoute).
// Avant de fermer la fenêtre, le moteur demande de tout enregistrer : voir « flush-request ».

type Flush = () => void | Promise<unknown>

const pending = new Set<Flush>()

/** Inscrit une sauvegarde à faire avant la fermeture ; renvoie de quoi la désinscrire. */
export function onBeforeClose(flush: Flush): () => void {
  pending.add(flush)
  return () => pending.delete(flush)
}

/** Lance toutes les sauvegardes en attente et attend qu'elles soient faites (une erreur n'arrête pas les autres). */
export async function flushBeforeClose(): Promise<void> {
  await Promise.allSettled([...pending].map((f) => Promise.resolve().then(f)))
}
