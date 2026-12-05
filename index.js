// dsh-session-click-delay — host half.
//
// Nothing to serve. The gate is entirely a browser concern: it holds the first click
// on a sidebar session row so the product's own double-click rename can open, and
// every decision it makes is about DOM events.
//
// There is deliberately no HTTP route here. The rename dialog this plugin makes
// room for belongs to DSH; serving a rename endpoint would be the other plugin's
// job (dsh-session-inline-rename), and having two would mean two truths about the
// same title.
export const name = 'dsh-session-click-delay'

export function apply() {
  // The row exists so the profile roster can enable and disable the client half.
}
