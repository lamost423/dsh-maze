/**
 * 步序视图（issue #9）：纯布局函数的确定性测试 + 页面里视图切换胶水的集成测试。
 *
 * 背景：时间轴的 x 是（折叠后的）墙钟时间，一次很长的等待或几个超慢步骤仍会把真正的工作
 * 挤成一条缝。步序视图给每个步骤（主干一步 + 挂在它后面的每条支路各一步）一个等宽槽位，
 * 按执行顺序排列——布局与等待时长无关；真实时间仍保留在 `_s`/`_e` 上供详情/分析使用。
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  STEP_UNIT, layoutStepOrder, restoreStepOrder, stepOrdinalAt, stepSlotSequence,
} from '../src/client/step-order.js'

interface Tool { name: string; s: number | null; e: number | null; dur?: number; _s?: number | null; _e?: number | null }
interface Node { step: number; s: number; e: number; tools: Tool[]; attach?: number; _s?: number; _e?: number; [k: string]: unknown }
interface Lane { main: Node[]; detours: Node[]; [k: string]: unknown }

const tool = (name: string, s: number | null, e: number | null): Tool =>
  s != null && e != null ? { name, s, e, dur: e - s } : { name, s, e }
const node = (step: number, s: number, e: number, tools: Tool[] = [], attach?: number): Node =>
  attach === undefined ? { step, s, e, tools } : { step, s, e, tools, attach }
const lane = (main: Node[], detours: Node[] = []): Lane => ({ main, detours })
const steps = (seq: { kind: string; obj: Node }[]) => seq.map(x => `${x.kind}:${x.obj.step}`)

const html = readFileSync(new URL('../src/client/maze-upload.html', import.meta.url), 'utf8')
const verdictJs = readFileSync(new URL('../src/client/verdict.js', import.meta.url), 'utf8').replace(/^export /gm, '')
const stepOrderJs = readFileSync(new URL('../src/client/step-order.js', import.meta.url), 'utf8').replace(/^export /gm, '')

describe('step-order: slot sequence', () => {
  it('lists main steps in execution order, each followed by the detours attached to it', () => {
    const l = lane(
      [node(1, 0, 10), node(4, 100, 110), node(7, 200, 210)],
      [node(2, 10, 50, [], 1), node(3, 50, 60, [], 1), node(5, 110, 120, [], 4), node(6, 120, 150, [], 4), node(8, 210, 220, [], 7)],
    )
    expect(steps(stepSlotSequence(l))).toEqual([
      'main:1', 'detour:2', 'detour:3', 'main:4', 'detour:5', 'detour:6', 'main:7', 'detour:8',
    ])
  })

  it('puts detours with an unknown attach step first and never drops a node', () => {
    const l = lane([node(2, 10, 20), node(3, 30, 40)], [node(1, 0, 10, [], 0), node(9, 40, 50, [], 99)])
    expect(steps(stepSlotSequence(l))).toEqual(['detour:1', 'detour:9', 'main:2', 'main:3'])
  })

  it('keeps detour order inside one attach group and is deterministic', () => {
    const l = lane([node(1, 0, 10)], [node(3, 30, 40, [], 1), node(2, 10, 30, [], 1)])
    const a = stepSlotSequence(l)
    const b = stepSlotSequence(l)
    expect(steps(a)).toEqual(['main:1', 'detour:3', 'detour:2'])   // original order kept, no sorting by time
    expect(steps(b)).toEqual(steps(a))
    expect(a.map(x => x.obj)).toEqual(b.map(x => x.obj))
  })

  it('handles an empty lane', () => {
    expect(stepSlotSequence(lane([]))).toEqual([])
    const plan = layoutStepOrder(lane([]))
    expect(plan.total).toBe(0)
    expect(plan.slots).toEqual([])
  })
})

describe('step-order: layout', () => {
  it('uses equal-width slots that do not depend on wall-clock gaps or step length', () => {
    // 同一组步骤：A 没有等待、步骤都很短；B 中间隔了 10 小时、最后一步本身跑了 1 小时
    const a = lane([node(1, 0, 10), node(2, 10, 20), node(3, 20, 30)])
    const b = lane([node(1, 0, 10), node(2, 36_010, 36_020), node(3, 36_020, 39_620)])
    const pa = layoutStepOrder(a)
    const pb = layoutStepOrder(b)
    expect(STEP_UNIT).toBe(1)
    expect(pa.total).toBe(3)
    expect(pb.total).toBe(3)
    expect(pa.slots.map(s => [s.s, s.e])).toEqual([[0, 1], [1, 2], [2, 3]])
    expect(pb.slots.map(s => [s.s, s.e])).toEqual([[0, 1], [1, 2], [2, 3]])
    // 槽位宽度恒定：等待与超慢步骤都不占额外宽度
    for (const s of pb.slots) expect(s.e - s.s).toBe(1)
    // 真实时间仍在 _s/_e 上：10h 的等待与 1h 的步骤都原样保留
    expect(b.main[1]!._s).toBe(36_010)
    expect(b.main[1]!._e! - b.main[1]!._s!).toBe(10)
    expect(b.main[2]!._e! - b.main[2]!._s!).toBe(3600)
    expect(b.main[1]!._s! - b.main[0]!._e!).toBe(36_000)
  })

  it('gives every detour its own slot right after its main step and keeps its real span', () => {
    const l = lane(
      [node(1, 0, 10), node(4, 100, 110)],
      [node(2, 10, 50, [], 1), node(3, 50, 60, [], 1), node(5, 110, 120, [], 4)],
    )
    const plan = layoutStepOrder(l)
    expect(plan.total).toBe(5)
    expect(plan.slots.map(s => `${s.index}:${s.kind}:${s.obj.step}`)).toEqual([
      '0:main:1', '1:detour:2', '2:detour:3', '3:main:4', '4:detour:5',
    ])
    expect(plan.slots.map(s => [s.s, s.e])).toEqual([[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]])
    expect([l.detours[0]!._s, l.detours[0]!._e]).toEqual([10, 50])
    expect([l.detours[1]!._s, l.detours[1]!._e]).toEqual([50, 60])
    expect([l.detours[2]!._s, l.detours[2]!._e]).toEqual([110, 120])
  })

  it('keeps tool positions relative to the step\'s real span', () => {
    const n = node(1, 100, 200, [tool('a', 100, 110), tool('b', 150, 200), tool('c', 110, 150)])
    layoutStepOrder(lane([n]))
    expect(n.s).toBe(0)
    expect(n.e).toBe(1)
    const [a, b, c] = n.tools
    expect(a!.s).toBeCloseTo(0, 12)
    expect(a!.e).toBeCloseTo(0.1, 12)
    expect(b!.s).toBeCloseTo(0.5, 12)
    expect(b!.e).toBeCloseTo(1, 12)
    expect(c!.s).toBeCloseTo(0.1, 12)
    expect(c!.e).toBeCloseTo(0.5, 12)
    expect([a!._s, a!._e]).toEqual([100, 110])
  })

  it('clamps out-of-span tools, keeps running tools running, and survives a zero-length step', () => {
    const n1 = node(1, 10, 20, [tool('wide', 0, 30), tool('running', 10, null)])
    const n2 = node(2, 5, 5, [tool('instant', 5, 5)])
    layoutStepOrder(lane([n1, n2]))
    const [wide, running] = n1.tools
    expect([wide!.s, wide!.e]).toEqual([0, 1])
    expect(running!.s).toBe(0)
    expect(running!.e).toBeNull()
    expect(n2.s).toBe(1)
    expect(n2.e).toBe(2)
    const [instant] = n2.tools
    expect(instant!.s).toBe(1)
    expect(instant!.e).toBe(1)
    for (const v of [wide!.s, wide!.e, running!.s, instant!.s, instant!.e]) expect(Number.isNaN(v)).toBe(false)
  })

  it('is idempotent and leaves the original coordinates on _s/_e', () => {
    const l = lane([node(1, 5, 15, [tool('t', 5, 10)]), node(2, 25, 30, [], undefined)], [node(3, 15, 25, [], 1)])
    const first = layoutStepOrder(l)
    const snapshot = l.main.map(n => [n.s, n.e, n._s, n._e]).concat(l.detours.map(n => [n.s, n.e, n._s, n._e]))
    const second = layoutStepOrder(l)
    expect(second.slots.map(s => [s.s, s.e])).toEqual(first.slots.map(s => [s.s, s.e]))
    expect(l.main.map(n => [n.s, n.e, n._s, n._e]).concat(l.detours.map(n => [n.s, n.e, n._s, n._e]))).toEqual(snapshot)
    expect(l.main[0]!._s).toBe(5)
    expect(l.main[0]!.tools[0]!._s).toBe(5)
  })
})

describe('step-order: restore', () => {
  it('restores every node and tool exactly and drops the _s/_e copies', () => {
    const l = lane(
      [node(1, 5, 15, [tool('t', 5, 10), tool('r', 10, null)]), node(2, 36_000, 36_030)],
      [node(3, 15, 25, [], 1)],
    )
    layoutStepOrder(l)
    restoreStepOrder(l)
    expect(l.main.map(n => [n.s, n.e])).toEqual([[5, 15], [36_000, 36_030]])
    expect(l.main[0]!.tools.map(t => [t.s, t.e])).toEqual([[5, 10], [10, null]])
    expect(l.detours.map(n => [n.s, n.e])).toEqual([[15, 25]])
    for (const n of [...l.main, ...l.detours]){
      expect(n._s).toBeUndefined()
      expect(n._e).toBeUndefined()
      for (const t of n.tools){ expect(t._s).toBeUndefined(); expect(t._e).toBeUndefined() }
    }
    // 还原后再切步序：结果与第一次完全一致（切换无损、可反复）
    const again = layoutStepOrder(l)
    expect(again.slots.map(s => [s.s, s.e])).toEqual([[0, 1], [1, 2], [2, 3]])
    expect(l.main[0]!._s).toBe(5)
  })

  it('is a no-op on an untransformed lane and tolerates a second call', () => {
    const l = lane([node(1, 5, 15, [tool('t', 5, 10)])])
    expect(() => restoreStepOrder(l)).not.toThrow()
    expect(() => restoreStepOrder(l)).not.toThrow()
    expect(l.main[0]!.s).toBe(5)
    expect(l.main[0]!.tools[0]!.s).toBe(5)
  })
})

describe('step-order: playback mapping', () => {
  const plan = () => layoutStepOrder(lane(
    [node(1, 0, 10), node(3, 200, 400)],
    [node(2, 100, 110, [], 1)],
  ))

  it('reports the 1-based slot ordinal for the clock label', () => {
    const p = plan()
    expect(p.total).toBe(3)
    expect(stepOrdinalAt(p, 0)).toBe(1)
    expect(stepOrdinalAt(p, 0.99)).toBe(1)
    expect(stepOrdinalAt(p, 1)).toBe(2)
    expect(stepOrdinalAt(p, 2.5)).toBe(3)
    expect(stepOrdinalAt(p, 3)).toBe(3)
    expect(stepOrdinalAt(p, -1)).toBe(1)
    expect(stepOrdinalAt(layoutStepOrder(lane([])), 0)).toBe(0)
  })
})

describe('page: step-order view wiring', () => {
  it('exposes the view toggle with labels and an accessible selected state', () => {
    expect(html).toContain('/*__STEPORDER__*/')
    expect(html).toMatch(/role="group"[^>]*id="modeGrp"/)
    expect(html).toMatch(/id="btnModeTime"[^>]*aria-pressed="true"/)
    expect(html).toMatch(/id="btnModeStep"[^>]*aria-pressed="false"/)
  })

  it('compiles the inline page script with the spliced modules', () => {
    // 第一个 <script> 是 fzstd 的占位标签，主页面脚本是第二个
    const open = html.indexOf('<script>', html.indexOf('</script>')) + '<script>'.length
    const close = html.lastIndexOf('</script>')
    const script = html.slice(open, close)
      .replace('/*__VERDICT__*/', () => verdictJs)
      .replace('/*__STEPORDER__*/', () => stepOrderJs)
    expect(script).not.toContain('/*__STEPORDER__*/')
    expect(() => new Function(script)).not.toThrow()
  })

  it('toggles coordinates, TMAX, legend and aria-pressed, and restores the timeline losslessly', () => {
    const a = html.indexOf('/* ============================ 视图模式：时间轴 / 步序')
    const b = html.indexOf("document.getElementById('btnModeTime').addEventListener")
    expect(a).toBeGreaterThan(0)
    expect(b).toBeGreaterThan(a)
    const modeSection = html.slice(a, b)
    const mkEl = () => {
      const el = { attrs: {} as Record<string, string>, title: '', disabled: false, setAttribute(k: string, v: string) { el.attrs[k] = v } }
      return el
    }
    const els: Record<string, ReturnType<typeof mkEl>> = { btnModeTime: mkEl(), btnModeStep: mkEl() }
    const data = {
      Tmax: 500,
      lanes: [lane([node(1, 0, 10, [tool('t', 0, 4)]), node(2, 400, 410)], [node(3, 10, 20, [], 1)])],
    }
    const ctx = { DATA: data as unknown, TMAX: 500, els, legendCalls: 0, buildCalls: 0, renderCalls: 0, scrollCalls: 0 }
    // 页面里 DATA/TMAX/VIEW/... 是外层 let；这里用同名局部变量 + 桩函数拼出同样的环境
    const page = new Function('tr', 'ctx', `
      ${stepOrderJs}
      let DATA = ctx.DATA, TMAX = ctx.TMAX, VIEW = null, playing = false, playEnded = true, timer = 0, t = 0
      const document = { getElementById: id => ctx.els[id] }
      function liveHeadroom(){ return 0 }
      function updatePlayBtn(){}
      function renderLegend(){ ctx.legendCalls++ }
      function build(){ ctx.buildCalls++ }
      function render(){ ctx.renderCalls++ }
      function scrollToMain(){ ctx.scrollCalls++ }
      ${modeSection}
      return { setViewMode, applyStepLayout, updateModeButtons, stepModeOn, rawS, rawE, rawDur, state: () => ({ VIEW_MODE, TMAX, DATA, VIEW, t, STEP_PLAN }) }
    `)((k: string) => k, ctx) as {
      setViewMode: (m: string) => void
      applyStepLayout: (on: boolean) => void
      updateModeButtons: () => void
      stepModeOn: () => boolean
      rawS: (o: { s: number; _s?: number }) => number
      rawE: (o: { e: number; _e?: number }) => number
      rawDur: (o: { s: number; e: number; _s?: number; _e?: number }) => number
      state: () => { VIEW_MODE: string; TMAX: number; DATA: { Tmax: number; lanes: { main: Node[]; detours: Node[] }[] }; VIEW: unknown; t: number; STEP_PLAN: { total: number } | null }
    }
    const st = () => page.state()
    const main = () => st().DATA.lanes[0]!.main
    page.updateModeButtons()   // 页面里由 applyStatic / renderData 调用

    expect(st().VIEW_MODE).toBe('time')
    expect(els.btnModeTime!.attrs['aria-pressed']).toBe('true')
    expect(els.btnModeStep!.attrs['aria-pressed']).toBe('false')
    expect(els.btnModeStep!.disabled).toBe(false)
    expect(st().TMAX).toBe(500)

    page.setViewMode('step')
    expect(st().VIEW_MODE).toBe('step')
    expect(page.stepModeOn()).toBe(true)
    expect(st().TMAX).toBe(3)                          // 3 slots: S1, detour S3, S2
    expect(st().t).toBe(3)
    expect(st().STEP_PLAN!.total).toBe(3)
    expect(main().map(n => [n.s, n.e])).toEqual([[0, 1], [2, 3]])
    expect(st().DATA.lanes[0]!.detours.map(n => [n.s, n.e])).toEqual([[1, 2]])
    expect(els.btnModeStep!.attrs['aria-pressed']).toBe('true')
    expect(els.btnModeTime!.attrs['aria-pressed']).toBe('false')
    expect(ctx.buildCalls).toBe(1)
    expect(ctx.renderCalls).toBe(1)
    expect(ctx.legendCalls).toBe(1)
    // 真实时间仍在：详情/分析读 rawS/rawE/rawDur
    expect(page.rawDur(main()[1]!)).toBe(10)
    expect(page.rawS(main()[1]!)).toBe(400)
    expect(page.rawE(main()[1]!)).toBe(410)

    // 再点一次步序：无变化，不重建
    page.setViewMode('step')
    expect(ctx.buildCalls).toBe(1)

    page.setViewMode('time')
    expect(st().VIEW_MODE).toBe('time')
    expect(page.stepModeOn()).toBe(false)
    expect(st().TMAX).toBe(500)
    expect(st().DATA.Tmax).toBe(500)
    expect(main().map(n => [n.s, n.e])).toEqual([[0, 10], [400, 410]])
    expect(main()[0]!.tools.map(t => [t.s, t.e])).toEqual([[0, 4]])
    expect(main()[0]!._s).toBeUndefined()
    expect(st().DATA.lanes[0]!.detours.map(n => [n.s, n.e])).toEqual([[10, 20]])
    expect(page.rawDur(main()[1]!)).toBe(10)
    expect(els.btnModeTime!.attrs['aria-pressed']).toBe('true')
    expect(els.btnModeStep!.attrs['aria-pressed']).toBe('false')
    expect(ctx.buildCalls).toBe(2)
  })

  it('keeps the timeline and disables step order for multi-lane comparison', () => {
    const a = html.indexOf('/* ============================ 视图模式：时间轴 / 步序')
    const b = html.indexOf("document.getElementById('btnModeTime').addEventListener")
    const modeSection = html.slice(a, b)
    const mk = () => {
      const el = { attrs: {} as Record<string, string>, title: '', disabled: false, setAttribute(k: string, v: string) { el.attrs[k] = v } }
      return el
    }
    const els = { btnModeTime: mk(), btnModeStep: mk() }
    const ctx = { DATA: { Tmax: 100, lanes: [{ main: [], detours: [] }, { main: [], detours: [] }] }, TMAX: 100, els, legendCalls: 0, buildCalls: 0, renderCalls: 0, scrollCalls: 0 }
    const page = new Function('tr', 'ctx', `
      ${stepOrderJs}
      let DATA = ctx.DATA, TMAX = ctx.TMAX, VIEW = null, playing = false, playEnded = true, timer = 0, t = 0
      const document = { getElementById: id => ctx.els[id] }
      function liveHeadroom(){ return 0 }
      function updatePlayBtn(){}
      function renderLegend(){ ctx.legendCalls++ }
      function build(){ ctx.buildCalls++ }
      function render(){ ctx.renderCalls++ }
      function scrollToMain(){ ctx.scrollCalls++ }
      ${modeSection}
      return { setViewMode, updateModeButtons, stepModeOn, state: () => ({ VIEW_MODE, TMAX }) }
    `)((k: string) => k, ctx) as { setViewMode: (m: string) => void; updateModeButtons: () => void; stepModeOn: () => boolean; state: () => { VIEW_MODE: string; TMAX: number } }
    page.updateModeButtons()
    page.setViewMode('step')
    expect(page.state().VIEW_MODE).toBe('time')
    expect(page.stepModeOn()).toBe(false)
    expect(page.state().TMAX).toBe(100)
    expect(els.btnModeStep.disabled).toBe(true)
    expect(els.btnModeStep!.attrs['aria-pressed']).toBe('false')
    expect(els.btnModeTime!.attrs['aria-pressed']).toBe('true')
  })
})
