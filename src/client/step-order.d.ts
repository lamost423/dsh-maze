/**
 * Hand-written types for step-order.js (the implementation stays plain JS: the
 * build splices it into maze-upload.html's inline script, same as verdict.js).
 * Keep this file in sync when the module's exports change.
 */

/** One node/tool as far as the step-order transform is concerned. */
export interface StepOrderNode {
  s: number
  e: number
  tools?: StepOrderTool[]
  _s?: number
  _e?: number
  [key: string]: unknown
}

export interface StepOrderTool {
  s: number | null
  e: number | null
  _s?: number | null
  _e?: number | null
  [key: string]: unknown
}

export interface StepOrderLane {
  main: StepOrderNode[]
  detours: StepOrderNode[]
  [key: string]: unknown
}

export interface StepSlot {
  kind: 'main' | 'detour'
  obj: StepOrderNode
  index: number
  s: number
  e: number
}

export interface StepOrderPlan {
  unit: number
  total: number
  slots: StepSlot[]
}

export const STEP_UNIT: number
export function stepSlotSequence(lane: StepOrderLane): { kind: 'main' | 'detour'; obj: StepOrderNode }[]
export function layoutStepOrder(lane: StepOrderLane, unit?: number): StepOrderPlan
export function restoreStepOrder(lane: StepOrderLane): void
export function stepOrdinalAt(plan: StepOrderPlan, t: number): number
