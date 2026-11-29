# Experiment log: design calls made without the user

Each entry gives the call, why I made it, and what I passed over. All of them are open to
review. Newest last.

## 1. The view layout tree (roadmap C9 and C10), 2026-11-28

The call: a view keeps `componentIds` as it is, the components on the view in stacking
order. It gains an optional `layout` with three trees, `desktop`, `tablet` and `mobile`, one
per screen mode, stored whole. A tree is a list of rows. A row is a list of columns. A column
has an optional `width`, a relative weight that defaults to 1, and holds either one
`componentId`, more rows, or nothing (an empty slot). When `layout` is absent, all three modes
are the stack in `componentIds` order. The validator checks that each tree's components are
exactly the view's `componentIds`, each one once.

Why:
- The dialog path never asks about layout (C9 point 3, ruled), so it leaves `layout` absent
  and no fixture, replay or engine template changes. The manual workflow (stage 2) is the
  first writer.
- Three whole trees, not one plus differences, because the three start identical (§ 6 item
  14) and are edited separately. Whole trees are simpler to read, check and generate from.
- Width as a weight stays neutral about CSS grid or flexbox, as C9 point 1 asks.

Passed over: replacing `componentIds` with the tree (it breaks every fixture and replay);
one tree plus per-mode differences (smaller, but harder to read and generate from).

Default breakpoints, for the preview toggle and the generated apps alike so the preview is
honest: mobile below 640px, tablet 640 to 1023px, desktop 1024px and up. 1024 matches the
wizard's own line (§ 7 item 19). 640 keeps every personal-page pane (220 to 460px) in mobile.
