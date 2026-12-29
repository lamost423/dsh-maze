/**
 * Step-order view ("步序视图") — pure, deterministic layout helpers.
 *
 * The timeline x axis is wall-clock time (idle gaps over IDLE_MIN are folded
 * into thin seams, but real activity still spans its real duration, so a
 * multi-hour wait or a handful of very slow steps squeezes the actual work
 * into a sliver). Step-order view gives every main step — and every detour
 * attached to it — one equal-width slot in execution order, so the layout no
 * longer depends on how long the agent waited between steps.
 *
 * The page renders from node/tool `s`/`e`, so the transform mutates them in
 * place into slot coordinates and keeps the previous (compressed) coordinates
 * on `_s`/`_e`: restoring the timeline view is lossless, and details/analysis
 * can keep reading real time.
 *
 * This file is imported by tests and spliced into maze-upload.html at build
 * time (tsdown strips the `export ` prefixes), same as verdict.js. Types in
 * step-order.d.ts.
 */

/** Width of one step slot in step-order coordinates. */
export const STEP_UNIT = 1

/**
 * Deterministic slot sequence for one lane: each main step in execution order,
 * followed by the detours attached to it (matched by `attach === main.step`,
 * in their original order). Detours whose attach step is unknown (e.g. a
 * failure before the first successful step) come first; anything left over is
 * appended at the end so no node is ever dropped.
 * @returns {{kind: 'main' | 'detour', obj: object}[]}
 */
export function stepSlotSequence(lane){
  const main = lane.main ?? []
  const dets = lane.detours ?? []
  const mainSteps = new Set(main.map(n => n.step))
  const out = []
  const used = new Set()
  for (const d of dets){
    if (!mainSteps.has(d.attach)){ out.push({ kind: 'detour', obj: d }); used.add(d) }
  }
  for (const n of main){
    out.push({ kind: 'main', obj: n })
    for (const d of dets){
      if (!used.has(d) && d.attach === n.step){ out.push({ kind: 'detour', obj: d }); used.add(d) }
    }
  }
  for (const d of dets) if (!used.has(d)){ out.push({ kind: 'detour', obj: d }); used.add(d) }
  return out
}

/**
 * Lay out one lane in step order. Mutates `n.s/n.e` and `tl.s/tl.e` into slot
 * coordinates; the first call keeps the incoming coordinates on `_s`/`_e`, so
 * calling it again on an already-transformed lane is idempotent.
 *
 * Every slot is [j * unit, (j + 1) * unit]. Inside a node, tools keep their
 * relative position within the node's real span (clamped to [0, 1]), so the
 * parallel-call waterfall still reads left to right in the original order.
 * A tool that is still running (`e == null`) stays running.
 *
 * @returns {{unit: number, total: number, slots: {kind: string, obj: object, index: number, s: number, e: number}[]}}
 */
export function layoutStepOrder(lane, unit = STEP_UNIT){
  const seq = stepSlotSequence(lane)
  const slots = []
  seq.forEach((item, j) => {
    const o = item.obj
    if (o._s === undefined){ o._s = o.s; o._e = o.e }
    const rs = o._s, re = o._e
    const a = j * unit, b = (j + 1) * unit
    const span = re - rs
    const frac = t => span > 0 ? Math.max(0, Math.min(1, (t - rs) / span)) : 0
    for (const tl of o.tools ?? []){
      if (tl.s == null) continue
      if (tl._s === undefined){ tl._s = tl.s; tl._e = tl.e }
      tl.s = a + (b - a) * frac(tl._s)
      tl.e = tl._e == null ? null : a + (b - a) * frac(tl._e)
    }
    o.s = a
    o.e = b
    slots.push({ kind: item.kind, obj: o, index: j, s: a, e: b })
  })
  return { unit, total: seq.length, slots }
}

/**
 * Undo layoutStepOrder for one lane: put the saved compressed coordinates back
 * on every node/tool and drop the `_s`/`_e` copies. Safe on an untransformed
 * lane (no-op).
 */
export function restoreStepOrder(lane){
  const seen = new Set()
  const restore = o => {
    if (seen.has(o)) return
    seen.add(o)
    if (o._s !== undefined){ o.s = o._s; o.e = o._e; delete o._s; delete o._e }
    for (const tl of o.tools ?? []) restore(tl)
  }
  for (const n of lane.main ?? []) restore(n)
  for (const n of lane.detours ?? []) restore(n)
}

/** 1-based ordinal of the slot under step-order coordinate t (clamped to [1, total]). */
export function stepOrdinalAt(plan, t){
  const total = plan.total ?? 0
  if (total <= 0) return 0
  return Math.max(1, Math.min(total, Math.floor(t / plan.unit) + 1))
}
