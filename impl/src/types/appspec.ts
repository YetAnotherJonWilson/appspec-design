/**
 * AppSpec document types — transcribed from `schema/v0.md` (v0), 2026-07-08.
 *
 * `schema/v0.md` is CANONICAL. This file follows it and never forks from it: a mismatch is a
 * defect here or a queued decision there, never a silent divergence. Spots where the prose
 * says more than the type system can carry — or where transcription found a seam between the
 * schema and the emitted examples — are marked `NOTE(transcription)` and logged in
 * `impl/transcription-notes.md`.
 *
 * Constraints the types cannot express (the future validator's checklist):
 *  - `mergeIdentity` is required iff `topology === "multi-writer-merge"`, absent otherwise (DQ-9).
 *  - A component carries EXACTLY ONE realization: `componentType` | `inlayComponentRef` |
 *    `contentNodes` (DQ-7, affirmed DQ-46).
 *  - On a chrome nav component, `componentType` must equal `bindings.nav.navControlType` (DQ-45).
 *  - Views named in `nav.items`/`pageOrder`/`links` must be drawn from `bindings.viewIds` (DQ-37).
 *  - `union.renderBy` must name a compatibly-typed field present on every member type (DQ-31).
 *  - An enum's `tombstoneValue` must equal one of its `values` (DQ-10/DQ-11).
 *  - Reserved fields are auto-added, never user-authored: `id` (mergeIdentity system-id),
 *    `provenance`/`_source` (origin.provenance per-record), `_userEdited` (origin.onConflict set).
 *  - `origin` is meaningful only on owned types (`source: "new"`) (DQ-30).
 *  - At the generation gate every requirement is bound, removed, or marked
 *    `realization:"implicit"`; every component is placed on a view or filled into a slot (DQ-47/48/49).
 *  - Composite slot fills are validated against the referenced definition's contract via the
 *    three-rung ladder (DQ-49).
 *
 * Emitted documents may carry `"//"`-prefixed annotation keys (rationale comments) at any level;
 * they are commentary, not data — loaders strip them before validation.
 * NOTE(transcription): undocumented in schema/v0.md; logged.
 */

export interface AppSpec {
  /** Schema version. */
  appspec: "0";
  /** Set by T1 (DQ-48): name required, description optional, author derived from the signed-in identity. */
  app: AppMeta;
  /** A2 — sets the onboarding fork (T1). */
  archetype: Archetype;
  /** Verbatim user free text; never machine-parsed. One answer → many requirements; zero is legal. */
  answers: Answer[];
  requirements: Requirement[];
  /**
   * NOTE(transcription): optional here although the schema block presents it as always present —
   * dataless emitted docs (#11/#12/#13) omit it, extending the stated absent-=-empty convention
   * (which names only `methods`/`widgets`). Logged.
   */
  dataTypes?: DataType[];
  /** Absent = empty (emission convention, 2026-07-03). */
  methods?: Method[];
  /** Absent = empty. Inherited NonDataElement; no producing template yet (dormant). */
  widgets?: Widget[];
  components: Component[];
  views: View[];
}

export interface AppMeta {
  name: string;
  description?: string;
  author?: string;
}

export type Archetype = "do-led" | "know-led" | "mixed";

export interface Answer {
  id: string;
  text: string;
}

// ---------------------------------------------------------------------------
// Requirements
// ---------------------------------------------------------------------------

/**
 * Closed set (four-category refactor, 2026-05-31): actor × substrate.
 * show = app/non-data · do-ui = user/non-data · do-data = user/data · read = app/data.
 * Complete for in-session, on-screen needs (DQ-44 boundary); navigation is view-level (DQ-6).
 */
export type RequirementType = "show" | "do-ui" | "do-data" | "read";

export interface Requirement {
  id: string;
  type: RequirementType;
  /** Provenance edge → answers (one-to-many). */
  answerIds: string[];
  /** The plan, in the user's words (A′). */
  description: string;
  /**
   * Generation gate (DQ-47): explicit sign-off that this requirement is met by the app as a
   * whole rather than by a dedicated component. Legal working state is simply unbound; the
   * mark is only demanded at generation (T19).
   */
  realization?: "implicit";
}

// ---------------------------------------------------------------------------
// Data types
// ---------------------------------------------------------------------------

export interface DataType {
  id: string;
  name: string;
  /** T7 "a thing you keep several of?" — canonical singleton: per-user Settings (DQ-32). */
  cardinality: "collection" | "singleton";
  /** A4. `new` routes into T7–T9; `existing-lexicon` captures the NSID and defers fields to binding (DQ-19/DQ-48). */
  source: "new" | "existing-lexicon";
  /** When source = existing-lexicon. NSID-only — no content version exists to pin (DQ-19). */
  lexicon?: { nsid: string };
  /**
   * Required & explicit (DQ-8/DQ-12); no silent default. Owned appview aggregation is NOT a
   * topology — it lives on methods[].served (DQ-21).
   */
  topology: "single-writer" | "multi-writer-merge" | "read-appview";
  /** Required iff topology = multi-writer-merge (DQ-9). system-id auto-adds the reserved `id` field. */
  mergeIdentity?: "per-record" | "system-id";
  /** Absent ⇒ manual/authored (the unmarked default). Set by T17. */
  origin?: Origin;
  /**
   * Two authoring paths (DQ-19): source "new" ⇒ authored at T9; source "existing-lexicon" ⇒ a
   * declared projection accreted by component binding (union of bound fields, snapshotted).
   */
  fields: Field[];
}

/** Record origin — where an OWNED type's records come from (DQ-30/38/40/41/42). */
export interface Origin {
  /**
   * Materialized-into-owned siblings of the read-side constructs: seeded (of read-appview, #8) ·
   * generated (of served:"computed", #14) · community (of served:"appview", #15). Closed as of DQ-38.
   */
  kind: "seeded" | "generated" | "community";
  /**
   * ref is an opaque pointer read per kind: feed/URI (seeded) · engine DID (generated; absent ⇒
   * first-party built-in) · published lexicon NSID (community).
   */
  source: { name: string; ref?: string };
  /**
   * Corpus — owned dataType ids this origin's ingestion reads to produce its records (DQ-40).
   * Write-side analog of methods[].derivesFrom; static, type-level, no parameterizes edge.
   */
  derivesFrom?: string[];
  /**
   * Per-record attribution (DQ-41). "per-record" auto-adds a reserved provenance-kind field
   * (required:false — mixed origin). Also the re-sync dedup key (DQ-42).
   */
  provenance?: "per-record";
  /** Re-sync recurrence (DQ-42). Absent/once ⇒ one-time. Cadence is implementation. */
  refresh?: "once" | "recurring";
  /**
   * Edit-precedence on a recurring re-pull (DQ-42). Absent ⇒ keep-user-edit. Enforced per-record
   * (auto-adds reserved `_userEdited`); `ask-user` bridges into the T18 conflict-review flow (DQ-43).
   */
  onConflict?: "keep-user-edit" | "prefer-source" | "ask-user";
}

// ---------------------------------------------------------------------------
// Fields — discriminated by `type` (closed set; additively grown)
// ---------------------------------------------------------------------------

export type Field =
  | TextField
  | NumberField
  | YesNoField
  | DateField
  | ReferenceField
  | EnumField
  | IdField
  | BlobField
  | ObjectListField
  | ExternalIdField
  | ProvenanceField
  | RecordSnapshotField;

/**
 * Sub-object fields of an object-list: nesting is capped at one level in v0 — never a further
 * object-list (DQ-15). NOTE(transcription): the prose names "scalar / reference / enum / blob";
 * whether the later-added kinds (external-id, provenance, record-snapshot, id) are legal in a
 * sub-object is unstated — transcribed permissively (everything but object-list). Logged.
 */
export type SubField = Exclude<Field, ObjectListField>;

interface FieldBase {
  name: string;
  required: boolean;
}

export interface TextField extends FieldBase {
  type: "text";
}

export interface NumberField extends FieldBase {
  type: "number";
}

export interface YesNoField extends FieldBase {
  type: "yes-no";
}

export interface DateField extends FieldBase {
  type: "date";
}

export interface ReferenceField extends FieldBase {
  type: "reference";
  /** Target dataType id. The referenced record may live in another user's repo (AT-URI, DQ-22). */
  refTarget: string;
}

export interface EnumField extends FieldBase {
  type: "enum";
  /** Closed user-supplied set — the kind is closed-top, the values open-bottom (DQ-10). */
  values: string[];
  /** Optional; must equal one of `values`. Merge-winning value on multi-writer-merge types (DQ-11). */
  tombstoneValue?: string;
}

/**
 * Reserved framework identity field (subtractive identity, 2026-05-30): auto-added on
 * mergeIdentity:"system-id" types; not T9-selectable. Always required when present.
 */
export interface IdField extends FieldBase {
  type: "id";
  required: true;
}

export interface BlobField extends FieldBase {
  type: "blob";
  /** MIME-glob constraints, e.g. ["audio/*"] (DQ-16). */
  accept?: string[];
  /** Size ceiling in bytes. */
  maxSize?: number;
}

export interface ObjectListField extends FieldBase {
  type: "object-list";
  /** The embedded ordered sub-object's field set; ordering positional (DQ-15). */
  fields: SubField[];
}

export interface ExternalIdField extends FieldBase {
  type: "external-id";
  /** Permitted authority namespaces, e.g. ["tmdb","isbn"]. Omitted ⇒ any (authority-agnostic, DQ-25). */
  authorities?: string[];
}

/**
 * Reserved per-record source/attribution composite {sourceUri: at-uri, author: did} (DQ-41):
 * auto-added when origin.provenance = "per-record"; not T9-selectable; required:false (mixed origin).
 */
export interface ProvenanceField extends FieldBase {
  type: "provenance";
}

/**
 * Embedded derived partial of another owned type (DQ-43): a subset of snapshotOf's editable
 * fields, each optional, populated at re-pull with the values that differ.
 */
export interface RecordSnapshotField extends FieldBase {
  type: "record-snapshot";
  snapshotOf: string;
}

// ---------------------------------------------------------------------------
// Methods — discriminated by `kind`
// ---------------------------------------------------------------------------

export type Method = QueryMethod | ProcedureMethod;

interface MethodBase {
  id: string;
  name: string;
  description?: string;
  /**
   * How the method is fulfilled: "appview" = cross-repo aggregation (DQ-21; the only value that
   * ticks topology:appview) · "computed" = server-side derivation of values in no source record
   * (DQ-26). A local display derivation over a component's own bound data carries no method at all.
   */
  served?: "appview" | "computed";
  /** Data corpus a computed derivation reads over — static declaration, not a parameter (DQ-28). */
  derivesFrom?: string[];
  /**
   * Engine location: DID of an external ATProto service serving this method (DQ-26 re-resolved
   * 2026-06-22). Absent ⇒ the app's own appview/engine. DID-only — a bare URL is deploy config.
   */
  servedBy?: string;
}

export interface QueryMethod extends MethodBase {
  kind: "query";
  /** Output shape — the read component's render derives from this (DQ-23). */
  returns?: { dataTypeId: string; list: boolean };
  /** The query's parameter (DQ-23). The runtime value rides the `parameterizes` edge. */
  input?: { dataTypeId: string };
}

/**
 * NOTE(transcription): no example has ever authored a procedure (queue.md's open door) — this
 * branch is transcribed from the schema prose on faith. `input` is required per "procedures
 * (always)"; `output` optional. Expect this shape to be pressure-tested by a forcing example.
 */
export interface ProcedureMethod extends MethodBase {
  kind: "procedure";
  input: { dataTypeId: string };
  output?: "success" | { dataTypeId: string };
}

// ---------------------------------------------------------------------------
// Widgets
// ---------------------------------------------------------------------------

/** Inherited NonDataElement — a named, reusable non-data interactive element (timer, canvas, …). */
export interface Widget {
  id: string;
  name: string;
}

// ---------------------------------------------------------------------------
// Components
// ---------------------------------------------------------------------------

/** Closed-top framework primitives (DQ-7); additively grown, fed by the promotion pathway. */
export type ComponentType =
  | "list"
  | "detail"
  | "form"
  | "table"
  | "card"
  | "menu"
  | "text"
  | "checklist"
  | "forward-back"
  | "direct"
  | "open";

export interface Component {
  id: string;
  name: string;
  bindings: Bindings;
  /**
   * Parameter edge (DQ-6, generalized 2026-06-07): this component's output supplies a parameter
   * to the target — a VIEW id means drill-down (navigates); a read COMPONENT id means an
   * in-place parameterized read. Drawn only when input and consumer are separate components.
   */
  parameterizes?: string;
  // Realization — exactly one of the following three (DQ-7/DQ-46); render derived, never stored.
  /** Framework primitive. "open" = accepted-as-terminal, render not derivable (2026-06-01). */
  componentType?: ComponentType;
  /** Small field→role map some primitives need (inherited checklistConfig; reconcile mode DQ-43). */
  componentConfig?: ComponentConfig;
  /**
   * Open-bottom realization — AT-URI of an Inlay component; opaque, render not derived. When the
   * referenced definition declares a slot contract, this component is a COMPOSITE and
   * bindings.slots records the fills (DQ-49).
   */
  inlayComponentRef?: string;
  /** Static-content realization (DQ-5); closed kind set. */
  contentNodes?: ContentNode[];
  /**
   * Derived from the realization (DQ-7/DQ-35): closed componentType or contentNodes ⇒
   * first-party; inlayComponentRef ⇒ inlay; componentType:"open" ⇒ unset. Stored for the A3 axis.
   */
  origin?: "inlay" | "first-party";
}

export interface Bindings {
  /** One component may fulfill several requirements (consumer-cardinality criterion, T15). May be empty (e.g. chrome nav). */
  requirementIds: string[];
  /**
   * NOTE(transcription): optional here although the schema block presents it unmarked — the
   * schema's own inline example omits it on content components while #11 emits `[]`. Logged
   * (pick one convention).
   */
  dataTypeIds?: string[];
  /** Method binding (DQ-23): a read served by a declared method binds it here; render derives from `returns`. */
  methodIds?: string[];
  /** NonDataElement binding (max one), e.g. a Timer. */
  widgetId?: string;
  /** View-graph binding for a chrome nav component (DQ-6) — the views the nav connects. */
  viewIds?: string[];
  /** Chrome nav config (DQ-37) — per-subtype, discriminated by navControlType. */
  nav?: NavConfig;
  /** Heterogeneous-union render (DQ-31): several owned types merged into one shared-facet list. */
  union?: UnionRender;
  /**
   * Composite slot fills (DQ-49): keys = the slot names the referenced definition declares.
   * Slotted children stay first-class in components[] and leave the view's componentIds.
   */
  slots?: Record<string, SlotFill>;
}

export type ComponentConfig = {
  /** Reconcile mode (DQ-43): a `form` realizing a per-field conflict resolver. */
  mode?: "reconcile";
  /** The record-snapshot field read as the per-field "source value" candidate. */
  snapshotField?: string;
} & Record<string, unknown>;

// Chrome nav — discriminated by navControlType (DQ-37). Closed set (inherited navType).
export type NavConfig = MenuNav | ForwardBackNav | DirectNav;

interface NavBase {
  /** Which view is shown first (default: first item / pageOrder[0]). */
  landingViewId?: string;
}

export interface MenuNav extends NavBase {
  navControlType: "menu";
  /** Ordered destinations; array order = render order. Label derived from the view's name when omitted. */
  items: Array<{ viewId: string; label?: string }>;
  /** Which views show the menu (default: all). */
  menuVisibleOn?: string[];
}

export interface ForwardBackNav extends NavBase {
  navControlType: "forward-back";
  /** The view sequence; landing = pageOrder[0] unless landingViewId. */
  pageOrder: string[];
  prevLabel?: string;
  nextLabel?: string;
}

export interface DirectNav extends NavBase {
  navControlType: "direct";
  /** Fixed view→view links — no parameter (chrome), distinct from `parameterizes` (drill-down). */
  links: Array<{ fromViewId: string; toViewId: string; label?: string }>;
}

export interface UnionRender {
  /** The closed member set merged into the surface (open-endedness lives in a generic catch-all member). */
  memberTypeIds: string[];
  /** The shared facet every member exposes (e.g. "date") the merged list is ordered/keyed on. */
  renderBy: string;
}

/**
 * A slot fill (DQ-49): component-shaped (ordered ids from components[] — the definition decides
 * arity; the carrier is uniformly a list) or value-shaped (a contract fill the definition
 * demands — distinct from DQ-46 freestanding content).
 */
export type SlotFill = { componentIds: string[] } | { value: string | number | boolean };

// Content nodes — discriminated by `type` (DQ-5; closed kind set).
export type ContentNode = TextContentNode | ImageContentNode | ExternalMediaContentNode;

export interface TextContentNode {
  type: "heading" | "paragraph" | "caption" | "infoBox" | "banner";
  text: string;
}

export interface ImageContentNode {
  type: "image";
  /** Asset reference. */
  src: string;
  alt?: string;
}

/**
 * Static / fixed-literal embedded third-party media (DQ-17) — a baked-in embed. Saved/data-bound
 * external media is NOT this node (it is a text url field + a data-bound player, DQ-18).
 */
export interface ExternalMediaContentNode {
  type: "external-media";
  /** External URL — an inert literal. */
  src: string;
  /** Drives the embed/player. */
  mediaKind: "video" | "audio";
  title?: string;
}

// ---------------------------------------------------------------------------
// Views
// ---------------------------------------------------------------------------

/** Logical units, not pages/routes. Formed by T20; T11 may create detail views directly. */
export interface View {
  id: string;
  name: string;
  /**
   * Ordered — array order = render order. The view's TOP LEVEL only (DQ-49): a component filled
   * into a composite's slot leaves this list; the composite represents it here.
   */
  componentIds: string[];
}
