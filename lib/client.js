window.__ModuleLoader__.load({
	id: "dsh-maze",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		_deepseek_ai_dsh_client_ui_primitives = __toESM(_deepseek_ai_dsh_client_ui_primitives, 1);
		let _deepseek_ai_dsh_client_store = require("@deepseek-ai/dsh-client-store");
		//#region src/client/settings.ts
		const STORAGE_KEY = "dsh-maze:v1:settings";
		const DEFAULTS = { sidebarEntry: true };
		let current;
		const listeners = /* @__PURE__ */ new Set();
		let watchingStorage = false;
		/**
		* Coerce a stored payload: known fields to their types, unknown keys kept so
		* an older build touching the switch never erases a newer build's preference
		* under the shared key.
		*/
		function coerce(raw) {
			if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return { ...DEFAULTS };
			const record = raw;
			return {
				...record,
				sidebarEntry: typeof record.sidebarEntry === "boolean" ? record.sidebarEntry : DEFAULTS.sidebarEntry
			};
		}
		function load() {
			try {
				const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
				return raw === null || raw === void 0 ? { ...DEFAULTS } : coerce(JSON.parse(raw));
			} catch {
				return { ...DEFAULTS };
			}
		}
		function shallowEqual(a, b) {
			const left = a;
			const right = b;
			const keys = Object.keys(left);
			return keys.length === Object.keys(right).length && keys.every((key) => left[key] === right[key]);
		}
		/** One failing subscriber must not starve the rest (host broadcast paths do the same). */
		function notify() {
			for (const listener of [...listeners]) try {
				listener();
			} catch (error) {
				console.error("[dsh-maze] settings listener failed", error);
			}
		}
		/** Another tab's write invalidates this tab's cache and re-notifies. */
		function watchStorage() {
			if (watchingStorage) return;
			watchingStorage = true;
			try {
				globalThis.addEventListener?.("storage", (event) => {
					if (event.key !== null && event.key !== STORAGE_KEY) return;
					current = load();
					notify();
				});
			} catch {}
		}
		/** Current preferences (stable reference until a value actually changes — uSES-safe). */
		function getMazeSettings() {
			current ??= load();
			return current;
		}
		/** Merge a patch; persist and notify only when a value actually changed. */
		function updateMazeSettings(patch) {
			const prev = getMazeSettings();
			const next = {
				...prev,
				...patch
			};
			if (shallowEqual(prev, next)) return;
			current = next;
			try {
				globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(next));
			} catch (error) {
				console.warn("[dsh-maze] settings not persisted", error);
			}
			notify();
		}
		/** Subscribe to preference changes (this tab's writes and other tabs'); returns the unsubscriber. */
		function subscribeMazeSettings(listener) {
			watchStorage();
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}
		//#endregion
		//#region \0dsh-css:C:\Users\xmw19\Documents\DSH\_work\repos\dsh-maze\src\client\MazeSettingsSection.module.css.mjs
		const css$3 = ".zcJS0G_section{color:var(--dsw-alias-label-primary,#23304a);flex-direction:column;gap:16px;display:flex}.zcJS0G_heading{margin:0;font-size:15px;font-weight:600}.zcJS0G_row{cursor:pointer;justify-content:space-between;align-items:flex-start;gap:24px;display:flex}.zcJS0G_copy{flex-direction:column;gap:4px;display:flex}.zcJS0G_label{font-size:13px}.zcJS0G_hint{color:var(--dsw-alias-label-tertiary,#7a869c);max-width:48em;font-size:12px}.zcJS0G_toggle{cursor:pointer;accent-color:#2d6a8f;flex:none;width:16px;height:16px;margin-top:2px}body[data-ds-dark-theme] .zcJS0G_toggle{accent-color:#5b9bc4}";
		const tagId$3 = "dsh-maze/MazeSettingsSection.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-maze";
			tag.dataset.pluginCss = tagId$3;
			tag.textContent = css$3;
			document.head.appendChild(tag);
		}
		var MazeSettingsSection_module_css_default = {
			"row": "zcJS0G_row",
			"section": "zcJS0G_section",
			"copy": "zcJS0G_copy",
			"label": "zcJS0G_label",
			"hint": "zcJS0G_hint",
			"toggle": "zcJS0G_toggle",
			"heading": "zcJS0G_heading"
		};
		//#endregion
		//#region src/client/MazeSettingsSection.tsx
		/** Settings page ("设置 → 执行迷宫"): per-browser preferences for the maze surfaces. */
		function MazeSettingsSection({ t }) {
			const settings = (0, react.useSyncExternalStore)(subscribeMazeSettings, getMazeSettings, getMazeSettings);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: MazeSettingsSection_module_css_default.section,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
					className: MazeSettingsSection_module_css_default.heading,
					children: t("title")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					className: MazeSettingsSection_module_css_default.row,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: MazeSettingsSection_module_css_default.copy,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: MazeSettingsSection_module_css_default.label,
							children: t("settings.sidebarEntry")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: MazeSettingsSection_module_css_default.hint,
							children: t("settings.sidebarEntry.hint")
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						className: MazeSettingsSection_module_css_default.toggle,
						type: "checkbox",
						checked: settings.sidebarEntry,
						onChange: (event) => {
							updateMazeSettings({ sidebarEntry: event.currentTarget.checked });
						}
					})]
				})]
			});
		}
		//#endregion
		//#region node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
		function r(e) {
			var t, f, n = "";
			if ("string" == typeof e || "number" == typeof e) n += e;
			else if ("object" == typeof e) if (Array.isArray(e)) {
				var o = e.length;
				for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
			} else for (f in e) e[f] && (n && (n += " "), n += f);
			return n;
		}
		function clsx() {
			for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
			return n;
		}
		//#endregion
		//#region \0dsh-css:C:\Users\xmw19\Documents\DSH\_work\repos\dsh-maze\src\client\TraceCompareTrigger.module.css.mjs
		const css$2 = ".eaD5DG_trigger{width:100%;color:var(--dsw-alias-label-primary,#46536a);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:8px;align-items:center;gap:8px;padding:7px 10px;font-size:13px;transition:background .15s;display:flex}.eaD5DG_trigger:hover{background:var(--dsw-alias-interactive-bg-hover,#2d6a8f14)}.eaD5DG_trigger[aria-pressed=true]{color:var(--dsw-alias-label-primary,#245c7e);background:var(--dsw-alias-interactive-bg-hover,#2d6a8f1f)}.eaD5DG_rail{justify-content:center;width:auto;padding:7px 0}.eaD5DG_rail:hover{background:var(--dsw-alias-interactive-bg-hover,#2d6a8f14)}.eaD5DG_label{white-space:nowrap}";
		const tagId$2 = "dsh-maze/TraceCompareTrigger.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-maze";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		var TraceCompareTrigger_module_css_default = {
			"label": "eaD5DG_label",
			"trigger": "eaD5DG_trigger",
			"rail": "eaD5DG_rail"
		};
		//#endregion
		//#region src/client/TraceCompareTrigger.tsx
		/** Host 0.1.7 renamed the 16px icon set (IconBranchOutline16 → IconBranchOutlineRegular); read either at runtime. */
		const iconTable = _deepseek_ai_dsh_client_ui_primitives;
		const BranchIcon = iconTable.IconBranchOutline16 ?? iconTable.IconBranchOutlineRegular ?? (() => null);
		/** Sidebar entry that toggles the root-scoped Trace Compare surface. */
		function TraceCompareTrigger({ wide, useStore, actions, t }) {
			const open = useStore((state) => state.open);
			const label = t(open ? "trigger.close" : "trigger.open");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
				label,
				delayMs: 500,
				disabled: wide,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: clsx(TraceCompareTrigger_module_css_default.trigger, !wide && TraceCompareTrigger_module_css_default.rail),
					"aria-label": label,
					"aria-pressed": open,
					onClick: () => {
						actions.toggle();
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BranchIcon, { size: wide ? 16 : 18 }), wide && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: TraceCompareTrigger_module_css_default.label,
						children: t("trigger")
					})]
				})
			});
		}
		//#endregion
		//#region src/client/current-session.ts
		/**
		* Which Session the host's main view is showing, read off the Session list.
		*
		* Host ≤0.1.6-alpha.1 publishes it as `list.current`. 0.1.6-alpha.2 dropped that
		* field — the selection moved into ui-workspace — and the public trace left on the list is
		* each row's retain counts: the main view retains its Session under the
		* `mainView` source. ui-session derives the selected Session from that same
		* count, so this follows the host's own rule rather than a private detail.
		* Typed structurally so one build reads both list shapes.
		* @param state - the Session list snapshot (`useSessions` selector input).
		* @returns the selected Session id, or undefined while none is selected.
		*/
		function currentSessionOf(state) {
			const legacy = state.current;
			if (legacy !== void 0) return legacy;
			const byId = state.byId;
			if (byId === void 0) return void 0;
			for (const row of Object.values(byId)) if ((row.retainedBy?.mainView ?? 0) > 0 && typeof row.id === "string") return row.id;
		}
		//#endregion
		//#region src/client/locale-sync.ts
		/**
		* 把当前宿主界面语言推给迷宫页面。
		* @param frame - 迷宫 iframe；null（未挂载）时不做事。
		* @param locale - 宿主 locale 服务。
		*/
		function postLocaleTo(frame, locale) {
			frame?.contentWindow?.postMessage({
				kind: "trace-locale",
				lang: locale.getLocale().active
			}, "*");
		}
		//#endregion
		//#region src/client/maze-html.ts
		/**
		* The self-contained maze upload page as a string for <iframe srcDoc>.
		* Inlined by the virtual module plugin in tsdown.config.ts.
		*/
		/** Complete HTML document of the upload-and-visualize maze page. */
		const MAZE_PAGE_HTML = "<!DOCTYPE html>\r\n<html lang=\"zh-CN\">\r\n<head>\r\n<meta charset=\"utf-8\">\r\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\r\n<title>DSH Maze 执行迷宫</title>\r\n<style>\r\n  :root{\r\n    --bg:#f2f4f8; --bg-grad:linear-gradient(180deg,#f7f8fb 0%,#eef1f6 100%);\r\n    --panel:#ffffff; --panel2:#f6f8fb; --line:#e6e9f0; --txt:#1b2434; --dim:#5f6b85;\r\n    --llm:#2563eb; --bash:#0f9488; --grep:#7c3aed; --read:#059669; --web:#d97706; --other:#0891b2;\r\n    --tok-cache:#a9c6e8; --tok-in:#2563eb; --tok-rz:#d97706; --tok-out:#2f7d5f;\r\n    --ctx-line:#2d6a8f; --ctx-fill:rgba(45,106,143,.12); --ctx-warn:#d97706; --ctx-crit:#c0453f;\r\n    --turnband:rgba(100,116,139,.055);\r\n    --err:#c0453f; --dead:#98a1ad; --retry:#88919f; --ans:#3f7d55; --main-f:#2d6a8f; --main-p:#a06a35;\r\n    --milestone:#7d8896; --mslabel-txt:#5f6b7a; --anchor:#2f8a99;\r\n    --hover:#eef1f6; --sel:#dfeaf1; --border:#d9dee8; --codebg:#f9fafd; --code:#3a4354;\r\n    --grid:#e9edf3; --seam:#eef1f6; --seam-edge:#c7cedb; --seam-txt:#b45309;\r\n    --turnsep:#94a3b8; --turnsep-txt:#64748b; --backarc:#9aa4b8;\r\n    --nlabel:#46536a; --tick:#6b7689; --tick-big:#4a5a75; --nodeline:#ffffff; --hl:#1f2937;\r\n    --lane1-main:#2d6a8f; --lane1-title:#245c7e; --lane1-bg:rgba(45,106,143,.045); --lane1-edge:rgba(45,106,143,.15); --lane1-head:rgba(45,106,143,.07);\r\n    --lane2-main:#a06a35; --lane2-title:#8b5a2b; --lane2-bg:rgba(160,106,53,.045); --lane2-edge:rgba(160,106,53,.15); --lane2-head:rgba(160,106,53,.07);\r\n    --lane3-main:#6d55a3; --lane3-title:#5d4693; --lane3-bg:rgba(109,85,163,.045); --lane3-edge:rgba(109,85,163,.15); --lane3-head:rgba(109,85,163,.07);\r\n    --lane4-main:#2f7d5f; --lane4-title:#266a50; --lane4-bg:rgba(47,125,95,.045); --lane4-edge:rgba(47,125,95,.15); --lane4-head:rgba(47,125,95,.07);\r\n    --lane5-main:#a04b62; --lane5-title:#8c3e54; --lane5-bg:rgba(160,75,98,.045); --lane5-edge:rgba(160,75,98,.15); --lane5-head:rgba(160,75,98,.07);\r\n    --glass:rgba(255,255,255,.86); --glass-brd:rgba(23,32,48,.08);\r\n    --shadow-sm:0 1px 2px rgba(15,23,42,.05);\r\n    --shadow-md:0 2px 6px rgba(15,23,42,.05),0 12px 32px -12px rgba(15,23,42,.10);\r\n    --shadow-lg:0 4px 16px rgba(15,23,42,.08),0 24px 64px -24px rgba(15,23,42,.22);\r\n    --panel-shadow-l:-12px 0 40px rgba(15,23,42,.12); --panel-shadow-r:12px 0 40px rgba(15,23,42,.12);\r\n    --ring:rgba(45,106,143,.20);\r\n    --btn-primary:#2d6a8f; --btn-primary-h:#245c7e;\r\n    --chev:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6'><path d='M1 1l4 4 4-4' stroke='%236e7a91' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>\");\r\n  }\r\n  /* 暗色主题：宿主经 postMessage {kind:'trace-theme'} 切换（iframe srcDoc 读不到宿主 DOM）。\r\n     导出的 SVG/PNG 固定浅色底：导出前临时切回浅色重建（分享场景）。 */\r\n  :root[data-theme=\"dark\"]{\r\n    --bg:#0d1219; --bg-grad:linear-gradient(180deg,#111825 0%,#0b1017 100%);\r\n    --panel:#151c27; --panel2:#1a2330; --line:#273041; --txt:#dde4f0; --dim:#8e9bb3;\r\n    --err:#e0645e; --dead:#7e879c; --retry:#97a1ba; --ans:#5fae7c; --main-f:#6aa8cc; --main-p:#cf9a5e;\r\n    --llm:#60a5fa; --bash:#2dd4bf; --grep:#a78bfa; --read:#34d399; --web:#fbbf24; --other:#22d3ee;\r\n    --tok-cache:#48627f; --tok-in:#60a5fa; --tok-rz:#e0a35c; --tok-out:#6fbf9a;\r\n    --ctx-line:#6aa8cc; --ctx-fill:rgba(106,168,204,.16); --ctx-warn:#e0a35c; --ctx-crit:#e0645e;\r\n    --turnband:rgba(148,163,184,.06);\r\n    --milestone:#93a0b0; --mslabel-txt:#a9b5c4; --anchor:#4fb0c0;\r\n    --hover:#212c3d; --sel:#22384a; --border:#333f54; --codebg:#111823; --code:#c3cddd;\r\n    --grid:#1e2735; --seam:#182130; --seam-edge:#39455a; --seam-txt:#e0a35c;\r\n    --turnsep:#5d6b82; --turnsep-txt:#8b99b0; --backarc:#7f8ca3;\r\n    --nlabel:#aab6ca; --tick:#77839a; --tick-big:#93a0b6; --nodeline:#0d1219; --hl:#f2f6ff;\r\n    --lane1-main:#6aa8cc; --lane1-title:#8cc0dd; --lane1-bg:rgba(106,168,204,.06); --lane1-edge:rgba(106,168,204,.22); --lane1-head:rgba(106,168,204,.09);\r\n    --lane2-main:#cf9a5e; --lane2-title:#e0b077; --lane2-bg:rgba(207,154,94,.06); --lane2-edge:rgba(207,154,94,.22); --lane2-head:rgba(207,154,94,.09);\r\n    --lane3-main:#a68fd8; --lane3-title:#c3b1ec; --lane3-bg:rgba(166,143,216,.06); --lane3-edge:rgba(166,143,216,.22); --lane3-head:rgba(166,143,216,.09);\r\n    --lane4-main:#6fbf9a; --lane4-title:#8ed4b2; --lane4-bg:rgba(111,191,154,.06); --lane4-edge:rgba(111,191,154,.22); --lane4-head:rgba(111,191,154,.09);\r\n    --lane5-main:#d98aa0; --lane5-title:#e8aebf; --lane5-bg:rgba(217,138,160,.06); --lane5-edge:rgba(217,138,160,.22); --lane5-head:rgba(217,138,160,.09);\r\n    --glass:rgba(21,28,39,.85); --glass-brd:rgba(255,255,255,.07);\r\n    --shadow-sm:0 1px 2px rgba(0,0,0,.28);\r\n    --shadow-md:0 2px 8px rgba(0,0,0,.32),0 12px 32px -12px rgba(0,0,0,.5);\r\n    --shadow-lg:0 4px 16px rgba(0,0,0,.4),0 24px 64px -24px rgba(0,0,0,.65);\r\n    --panel-shadow-l:-12px 0 40px rgba(0,0,0,.5); --panel-shadow-r:12px 0 40px rgba(0,0,0,.5);\r\n    --ring:rgba(106,168,204,.28);\r\n    --btn-primary:#3b7fa6; --btn-primary-h:#4a92ba;\r\n    --chev:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6'><path d='M1 1l4 4 4-4' stroke='%238e9bb3' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>\");\r\n  }\r\n  *{box-sizing:border-box; margin:0; padding:0}\r\n  html,body{height:100%}\r\n  body{background-color:var(--bg); background-image:var(--bg-grad); color:var(--txt); font:12.5px/1.55 -apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Segoe UI\",Roboto,\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",sans-serif; font-variant-numeric:tabular-nums; -webkit-font-smoothing:antialiased; padding:20px 24px 16px; display:flex; flex-direction:column; overflow:hidden}\r\n  body > :not(#svgwrap){flex-shrink:0}\r\n  /* v0.7 分析区进主界面：出数据后整页可纵向滚动，迷宫占视口约六成高度，\r\n     分析卡/散点/矩阵/恢复链/Agent 图谱在其下方的常规文档流里，整页一眼读完。 */\r\n  body.hasdata{overflow-y:auto}\r\n  body.hasdata #svgwrap{flex:0 0 auto; height:clamp(320px, 58vh, 860px)}\r\n  ::-webkit-scrollbar{width:9px; height:9px}\r\n  ::-webkit-scrollbar-track{background:transparent}\r\n  ::-webkit-scrollbar-thumb{background:var(--border); border-radius:5px; border:2px solid transparent; background-clip:padding-box}\r\n  ::-webkit-scrollbar-thumb:hover{background:var(--dim); border:2px solid transparent; background-clip:padding-box}\r\n  input[type=checkbox]{accent-color:var(--main-f)}\r\n  button:focus-visible, select:focus-visible, input:focus-visible{outline:none; box-shadow:0 0 0 3px var(--ring)}\r\n  h1{font-size:15px; font-weight:700; letter-spacing:-.01em; color:var(--txt)}\r\n  .sub{color:var(--dim); font-size:11.5px; margin:3px 0 12px}\r\n  #drop{background:var(--panel); border:1.5px dashed var(--seam-edge); border-radius:14px; padding:26px 18px; text-align:center; color:var(--dim); cursor:pointer; box-shadow:var(--shadow-sm); transition:border-color .15s, background .15s, box-shadow .15s}\r\n  #drop.hover{border-color:var(--main-f); background:var(--hover); box-shadow:0 0 0 3px var(--ring)}\r\n  #drop b{color:var(--main-f)}\r\n  /* 出数据后页头收紧：说明隐藏、上传区收成细条、统计卡隐藏（同信息已画在泳道带内）、图例压缩 */\r\n  /* 页头并行化：标题、上传入口、文件名收进同一行，全宽横带条数减半，迷宫多拿约 70px 高度 */\r\n  body.hasdata .topbar{display:flex; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:8px}\r\n  body.hasdata .topbar h1{flex:0 0 auto}\r\n  body.hasdata .topbar #drop{flex:0 1 auto}\r\n  body.hasdata .topbar .files{flex:1 1 auto; margin-top:0}\r\n  body.hasdata{padding:10px 24px 12px}\r\n  body.hasdata h1{font-size:13px}\r\n  body.hasdata .sub{display:none}\r\n  body.hasdata #drop{padding:5px 12px; font-size:11.5px; border-width:1.5px}\r\n  body.hasdata #drop .drop-hint, body.hasdata #drop br{display:none}\r\n  body.hasdata #stats{display:none}\r\n  body.hasdata .legend{margin:4px 0 6px; font-size:10.5px; gap:10px}\r\n  body.hasdata .files{margin-top:6px}\r\n  .files{display:flex; gap:10px; flex-wrap:wrap; margin-top:10px}\r\n  .fchip{background:var(--panel); border:1px solid var(--line); border-radius:999px; padding:4.5px 8px 4.5px 12px; font-size:11.5px; display:flex; align-items:center; gap:7px; box-shadow:var(--shadow-sm)}\r\n  .fchip .x{cursor:pointer; color:var(--dim); font-weight:700; width:20px; height:20px; display:inline-flex; align-items:center; justify-content:center; border-radius:50%; transition:background .15s, color .15s}\r\n  .fchip .x:hover{color:var(--err); background:rgba(192,69,63,.10)}\r\n  .fchip.err{border-color:rgba(192,69,63,.35); color:var(--err); background:rgba(192,69,63,.07)}\r\n  .stats{display:flex; gap:10px; flex-wrap:wrap; margin:12px 0}\r\n  .card{background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:10px 15px; min-width:210px; box-shadow:var(--shadow-sm)}\r\n  .card b{font-size:13.5px; letter-spacing:-.01em}\r\n  .card .m{color:var(--dim); font-size:10.5px}\r\n  .card .key{color:var(--dim); margin-left:8px; font-size:10.5px}\r\n  /* 图例压成单行横滚：换行时桌面吃 44px、375px 下吃 152px，全是常看不常点的参照信息 */\r\n  .legend{display:flex; gap:14px; flex-wrap:nowrap; overflow-x:auto; scrollbar-width:none; margin:8px 0; color:var(--dim); font-size:11px}\r\n  .legend::-webkit-scrollbar{display:none}\r\n  .lg{display:inline-flex; align-items:center; gap:5px; flex:0 0 auto}\r\n  .ln{width:20px; height:0; border-top:2px solid #fff; display:inline-block; border-radius:1px}\r\n  .ln.mf{border-color:var(--main-f)} .ln.mp{border-color:var(--main-p)}\r\n  .ln.dt{border-color:var(--dead); border-top-style:dashed}\r\n  .ln.bk{border-color:var(--backarc); border-top-style:dotted}\r\n  .sw{width:13px; height:9px; border-radius:3px; display:inline-block}\r\n  .sw.er{background:var(--err)} .sw.de{background:var(--dead)} .sw.rt{background:var(--retry)} .sw.an{background:var(--ans)} .sw.ms{background:var(--milestone)}\r\n  .flt-dim{opacity:.15 !important}\r\n  #fltbar .fltlab{display:flex; align-items:center; gap:5px; white-space:nowrap}\r\n  #fltbar input[type=\"search\"]{flex:1 1 220px; min-width:120px; max-width:320px; padding:4px 11px; border:1px solid var(--border); border-radius:9px; font:inherit; font-size:12px; background:var(--panel); color:var(--txt); transition:border-color .15s, box-shadow .15s}\r\n  #fltbar input[type=\"search\"]:focus{outline:none; border-color:var(--main-f); box-shadow:0 0 0 3px var(--ring)}\r\n  #fltbar #fltCount{color:var(--dim); white-space:nowrap}\r\n  /* 工具条：ghost 控件（默认无框，悬停浮起），只有主操作「播放」是实心主色。\r\n     flex-wrap 必开：body overflow:hidden 下溢出的控件不是\"要横滚\"而是彻底够不着（375px 实测 2.06× 溢出）。 */\r\n  .controls{display:flex; align-items:center; flex-wrap:wrap; gap:6px 7px; min-width:0; background:var(--panel); border:1px solid var(--line); border-radius:11px; padding:4px 10px; margin-bottom:8px; position:sticky; top:0; z-index:50; box-shadow:var(--shadow-sm)}\r\n  .controls button{background:transparent; color:var(--txt); border:1px solid transparent; border-radius:8px; padding:3px 10px; font-size:12px; font-weight:500; cursor:pointer; transition:background .15s, color .15s, transform .06s}\r\n  .controls button:hover{background:var(--hover)}\r\n  .controls button:active{transform:translateY(1px)}\r\n  #btnPlay{background:var(--btn-primary); color:#fff; font-weight:600; min-width:76px; padding:3px 12px; box-shadow:var(--shadow-sm)}\r\n  #btnPlay:hover{background:var(--btn-primary-h)}\r\n  #btnReset{width:26px; padding:3px 0; text-align:center; color:var(--dim)}\r\n  #btnReset:hover{color:var(--txt)}\r\n  .controls select{appearance:none; -webkit-appearance:none; background:transparent var(--chev) no-repeat right 6px center; color:var(--txt); border:1px solid transparent; border-radius:8px; padding:3px 20px 3px 8px; font:inherit; font-size:12px; cursor:pointer; transition:background .15s}\r\n  .controls select:hover{background-color:var(--hover)}\r\n  #curTime{font-variant-numeric:tabular-nums; min-width:58px; text-align:center; color:var(--main-f); font-weight:600; font-size:11.5px; background:var(--panel2); border-radius:7px; padding:2px 8px}\r\n  /* 进度条热力化：canvas 画活动密度与失败刻线垫底，透明轨道的原生 range 叠在上面负责交互 */\r\n  #seekwrap{position:relative; flex:1 1 180px; min-width:120px; height:22px; display:inline-flex; align-items:center}\r\n  #seekheat{position:absolute; left:0; top:3px; width:100%; height:16px; border-radius:8px; pointer-events:none}\r\n  #seek{position:relative; width:100%; height:22px; margin:0; background:transparent; -webkit-appearance:none; appearance:none; cursor:pointer}\r\n  #seek::-webkit-slider-runnable-track{background:transparent; height:16px}\r\n  #seek::-webkit-slider-thumb{-webkit-appearance:none; appearance:none; width:7px; height:20px; border-radius:3.5px; background:var(--main-f); margin-top:-2px; box-shadow:0 0 0 1.5px var(--panel)}\r\n  /* 过滤条：去面板底，退成安静的一行；页面可滚后不再 sticky（否则与控件条叠在同一 top） */\r\n  #fltbar{background:transparent; border-color:transparent; box-shadow:none; padding:0 6px; margin-bottom:6px; font-size:12px; position:static}\r\n  #fltbar input[type=\"search\"]{border-color:var(--line)}\r\n  /* The maze scales to whatever space is left: viewBox + meet fit（内容不高时）。 */\r\n  .svgwrap{overflow:hidden; flex:1 1 0; min-height:120px; border:1px solid var(--line); border-radius:14px; background:var(--panel); box-shadow:var(--shadow-md); position:relative}\r\n  /* 内层滚动容器：整图 meet fit 在内容偏高时会把迷宫压到十几个百分点（实测 1560×1889\r\n     塞进 1230×450 = 0.24×，文字全糊、七成画布空白）。低于可读下限时改按宽度铺满、\r\n     纵向滚动——时间轴是语义主轴必须占满宽度，泳道方向本就是可滚的列表。\r\n     详情/盘点面板留在 .svgwrap 上不进滚动层，否则会跟着内容滚走。 */\r\n  .svgscroll{position:absolute; inset:0; overflow:hidden}\r\n  /* 滚动模式下轴头会随内容滚走，时间参照就没了。把刻度文字复制到一条钉住的轴条上，\r\n     不透明底盖住底下同位置的那份；主 SVG 里仍保留刻度，导出的 SVG/PNG 不受影响。 */\r\n  .axisbar{position:absolute; left:0; right:0; top:0; display:none; background:var(--panel); border-bottom:1px solid var(--line); pointer-events:none; z-index:5}\r\n  .svgwrap.scroll .axisbar{display:block}\r\n  .svgwrap.scroll .svgscroll{overflow-y:auto; overflow-x:hidden}\r\n  #svg{width:100%; height:100%; display:block; cursor:grab}\r\n  .svgwrap.scroll #svg{height:auto}\r\n  #svg.panning{cursor:grabbing}\r\n  /* 固定详情面板：盖在 svgwrap 右侧，点节点/支路打开（毛玻璃，迷宫在底下隐约可见） */\r\n  #panel{position:absolute; top:0; right:0; bottom:0; width:410px; max-width:78%; background:var(--glass); backdrop-filter:blur(16px) saturate(1.5); -webkit-backdrop-filter:blur(16px) saturate(1.5); border-left:1px solid var(--glass-brd); box-shadow:var(--panel-shadow-l); display:none; flex-direction:column; z-index:60}\r\n  #panel.show{display:flex}\r\n  #panel .ph{display:flex; align-items:center; gap:8px; padding:11px 13px; border-bottom:1px solid var(--line); flex-shrink:0}\r\n  #panel .ph b{font-size:12.5px; color:var(--txt); letter-spacing:-.01em}\r\n  #panel .vchip{font-size:10.5px; font-weight:700; border-radius:999px; padding:1.5px 9px; color:#fff}\r\n  #panel .pclose{margin-left:auto; cursor:pointer; border:none; background:none; color:var(--dim); font-size:15px; font-weight:700; width:24px; height:24px; display:flex; align-items:center; justify-content:center; border-radius:7px; line-height:1; transition:background .15s, color .15s}\r\n  #panel .pclose:hover{color:var(--err); background:var(--hover)}\r\n  #panel .pbody{overflow:auto; padding:10px 13px 14px; font-size:11.5px; flex:1}\r\n  #panel .prow{color:var(--dim); margin-bottom:6px}\r\n  #panel .psec{margin-top:10px; border:1px solid var(--line); border-radius:10px; overflow:hidden; background:var(--panel); box-shadow:var(--shadow-sm)}\r\n  #panel .psec .pt{display:flex; align-items:center; gap:8px; background:var(--panel2); padding:5px 10px; font-weight:600; color:var(--txt)}\r\n  #panel .psec .pt .cp{margin-left:auto}\r\n  #panel pre{white-space:pre-wrap; word-break:break-all; font-family:ui-monospace,\"SF Mono\",Menlo,Consolas,monospace; font-size:10.5px; color:var(--code); padding:8px 10px; margin:0; max-height:230px; overflow:auto; user-select:text}\r\n  #panel pre.args{background:var(--codebg); border-bottom:1px solid var(--line); max-height:120px}\r\n  #panel .pwhy{padding:4px 10px; color:var(--dim); font-size:10.5px; border-bottom:1px solid var(--line)}\r\n  #panel .cp{border:1px solid var(--border); background:var(--panel); border-radius:7px; font-size:10.5px; color:var(--txt); cursor:pointer; padding:1.5px 9px; transition:background .15s, border-color .15s}\r\n  #panel .cp:hover{background:var(--hover); border-color:var(--dim)}\r\n  #panel .jump{display:inline-block; margin:8px 0 0; border:1px solid var(--main-f); background:var(--sel); color:var(--lane1-title); border-radius:9px; font-size:11.5px; font-weight:600; cursor:pointer; padding:3.5px 12px; transition:background .15s}\r\n  #panel .jump:hover{background:var(--hover)}\r\n  #panel .rzfull{color:var(--dim); background:var(--codebg); border:1px solid var(--line); border-radius:10px; padding:8px 10px; margin-top:10px; max-height:160px; overflow:auto; user-select:text}\r\n  .zoomhint{color:var(--dim); font-size:10.5px}\r\n  svg text{font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Segoe UI\",Roboto,\"PingFang SC\",\"Hiragino Sans GB\",sans-serif}\r\n  .node{cursor:pointer}\r\n  .node .nbar{stroke:var(--nodeline); stroke-width:1.2}\r\n  .node .subbar{stroke-width:.8}\r\n  /* 密集图内的文字标签垫一圈画布底色描边（paint-order 晕圈），压线也可读 */\r\n  .nlabel,.seg-label,.mslabel,.anclabel,.trk-label,.trk-cap{paint-order:stroke fill; stroke:var(--panel); stroke-width:2.5px; stroke-linejoin:round}\r\n  .nlabel{font-size:10.5px; fill:var(--nlabel); pointer-events:none; font-weight:600}\r\n  .dur-label{font-size:9px; fill:var(--tick); pointer-events:none}\r\n  .node-icon{pointer-events:none}\r\n  .back-label{font-size:11px; fill:var(--backarc); pointer-events:none}\r\n  .seg-label{font-size:10px; font-weight:700; pointer-events:none}\r\n  .hl-path{stroke-width:4.5!important; filter:drop-shadow(0 0 3px rgba(16,24,40,.18))}\r\n  .hl-node .nbar{stroke:var(--hl)!important; stroke-width:2.5!important}\r\n  .hl-node .nlabel{fill:var(--hl)!important}\r\n  .lane-name{font-size:12.5px; font-weight:700; letter-spacing:-.01em}\r\n  .lane-info{font-size:10.5px; fill:var(--dim); font-weight:500}\r\n  .tick{font-size:9.5px; fill:var(--tick)}\r\n  .tick.big{fill:var(--tick-big)}\r\n  .mk-flag{font-size:11px}\r\n  .msline{stroke:var(--milestone); stroke-dasharray:4 4; stroke-width:1.5}\r\n  .mslabel{font-size:10px; fill:var(--mslabel-txt)}\r\n  .ancline{stroke:var(--anchor); stroke-dasharray:2 3; stroke-width:1.6; cursor:pointer}\r\n  .anclabel{font-size:10px; fill:var(--anchor); font-weight:600; cursor:pointer}\r\n  .sw.anc{background:var(--anchor)}\r\n  /* 支路盘点面板：盖在 svgwrap 左侧（与右侧详情面板对称），列每轮各泳道支路差额 */\r\n  #invpanel{position:absolute; top:0; left:0; bottom:0; width:470px; max-width:80%; background:var(--glass); backdrop-filter:blur(16px) saturate(1.5); -webkit-backdrop-filter:blur(16px) saturate(1.5); border-right:1px solid var(--glass-brd); box-shadow:var(--panel-shadow-r); display:none; flex-direction:column; z-index:60}\r\n  #invpanel.show{display:flex}\r\n  #invpanel .ph{display:flex; align-items:center; gap:8px; padding:11px 13px; border-bottom:1px solid var(--line); flex-shrink:0}\r\n  #invpanel .ph b{font-size:13.5px; color:var(--txt); letter-spacing:-.01em}\r\n  #invpanel .pclose{margin-left:auto; cursor:pointer; border:none; background:none; color:var(--dim); font-size:15px; font-weight:700; width:24px; height:24px; display:flex; align-items:center; justify-content:center; border-radius:7px; line-height:1; transition:background .15s, color .15s}\r\n  #invpanel .pclose:hover{color:var(--err); background:var(--hover)}\r\n  #invpanel .pbody{overflow:auto; padding:8px 10px 12px; font-size:12px; flex:1}\r\n  #invpanel table{width:100%; border-collapse:collapse}\r\n  #invpanel th{color:var(--dim); font-weight:600; text-align:left; font-size:11px; letter-spacing:.02em}\r\n  #invpanel th,#invpanel td{padding:5.5px 7px; border-bottom:1px solid var(--line); vertical-align:top}\r\n  #invpanel tbody tr[data-turn]{cursor:pointer; transition:background .12s}\r\n  #invpanel tbody tr[data-turn]:hover{background:var(--hover)}\r\n  #invpanel tr.sel{background:var(--sel)}\r\n  #invpanel tr.total td{color:var(--txt); font-weight:600; background:var(--panel2)}\r\n  #invpanel .hint{color:var(--dim); font-size:11px; margin:6px 2px 0}\r\n  .controls button.on{background:var(--sel); color:var(--lane1-title)}\r\n  /* 视图模式切换（时间轴 / 步序）：分段按钮，选中态同时写在 aria-pressed 上 */\r\n  .modegrp{display:inline-flex; align-items:center; gap:1px; border:1px solid var(--line); border-radius:9px; padding:1px; background:transparent; flex:none}\r\n  .modegrp .modelab{font-size:11px; color:var(--dim); padding:0 5px 0 6px; user-select:none; white-space:nowrap}\r\n  .modegrp button{border-radius:7px; padding:2px 9px; font-size:12px; white-space:nowrap}\r\n  .modegrp button[aria-pressed=\"true\"]{background:var(--sel); color:var(--lane1-title); font-weight:600}\r\n  .modegrp button:disabled{opacity:.45; cursor:not-allowed}\r\n  .modegrp button:focus-visible{outline:2px solid var(--main-f); outline-offset:1px}\r\n  /* ==================== 主界面分析区（v0.7.0）：迷宫下方的常规文档流 ==================== */\r\n  #anasec{display:none; margin-top:12px}\r\n  body.hasdata #anasec{display:block}\r\n  .analane{margin:14px 2px 4px; font-weight:700; font-size:13.5px; color:var(--txt)}\r\n  .analane .m{color:var(--dim); font-weight:500; font-size:11px; margin-left:8px}\r\n  /* 摘要三卡：编号徽标 + 标题行 + 关键数字行（对齐参照稿的 01/02/03 卡片） */\r\n  .anacards{display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:10px; margin:8px 0 12px}\r\n  .anacard{display:flex; gap:10px; background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:11px 13px; box-shadow:var(--shadow-sm)}\r\n  .anacard .num{flex:0 0 auto; width:26px; height:26px; border-radius:50%; border:1.5px solid var(--main-f); color:var(--main-f); font-size:11px; font-weight:700; display:flex; align-items:center; justify-content:center; margin-top:1px}\r\n  .anacard .t{color:var(--txt); font-size:12px; font-weight:700; margin-bottom:3px}\r\n  .anacard .v{font-size:11.5px; line-height:1.6; color:var(--dim)}\r\n  .anacard .warn{color:var(--err); font-weight:700}\r\n  .anacard .good{color:var(--ans); font-weight:600}\r\n  /* 双列块网格：耗时散点 | 工具矩阵；失败恢复链 | Agent 图谱 */\r\n  .anagrid{display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px; align-items:start}\r\n  @media (max-width:980px){ .anagrid{grid-template-columns:1fr} }\r\n  .anablock{background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:10px 13px 12px; box-shadow:var(--shadow-sm); min-width:0}\r\n  .anablock > .bt{font-size:12px; font-weight:700; color:var(--txt); margin-bottom:6px; letter-spacing:.01em}\r\n  .anatbl{width:100%; border-collapse:collapse; font-size:11px}\r\n  .anatbl th{color:var(--dim); font-weight:600; text-align:right; font-size:10px; padding:4px 6px; border-bottom:1px solid var(--line); letter-spacing:.02em}\r\n  .anatbl td{padding:4px 6px; border-bottom:1px solid var(--line); text-align:right; font-variant-numeric:tabular-nums}\r\n  .anatbl th:first-child,.anatbl td:first-child{text-align:left}\r\n  .anatbl td.err{color:var(--err)} .anatbl td.dead{color:var(--dead)} .anatbl td.rt{color:var(--retry)}\r\n  .okbar{display:inline-block; width:46px; height:5px; border-radius:3px; background:var(--line); vertical-align:1.5px; margin-left:6px; overflow:hidden}\r\n  .okbar i{display:block; height:100%; background:var(--ans); border-radius:3px}\r\n  .chain{display:flex; align-items:center; gap:8px; padding:4.5px 6px; border-bottom:1px solid var(--line); cursor:pointer; border-radius:7px; transition:background .12s}\r\n  .chain:hover{background:var(--hover)}\r\n  .chain .cid{font-weight:700; color:var(--txt); flex:0 0 auto}\r\n  .chain .cmeta{color:var(--dim); flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap}\r\n  .chainwrap{max-height:320px; overflow-y:auto}\r\n  .chaintag{font-size:10px; font-weight:700; border-radius:999px; padding:1px 8px; flex:0 0 auto}\r\n  .chaintag.strategy{color:var(--ans); background:rgba(63,125,85,.13)}\r\n  .chaintag.switch{color:var(--lane1-title); background:var(--sel)}\r\n  .chaintag.identical{color:var(--retry); background:rgba(136,145,159,.16)}\r\n  .chaintag.none{color:var(--err); background:rgba(192,69,63,.11)}\r\n  .anahint{color:var(--dim); font-size:10.5px; margin:6px 2px 2px}\r\n  /* 结果与证据（诊断层第 1 项）：六格 + 综合徽标；颜色全走 CSS 变量，明暗同步 */\r\n  .ochead{display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:8px}\r\n  .ochead > .bt{margin-bottom:0}\r\n  .ocverdict{font-size:11px; font-weight:700; border-radius:999px; padding:2px 10px; flex:0 0 auto}\r\n  .ocverdict.done{color:var(--ans); background:rgba(63,125,85,.13)}\r\n  .ocverdict.partial{color:var(--ctx-warn); background:rgba(217,119,6,.13)}\r\n  .ocverdict.unverified{color:var(--dim); background:var(--sel)}\r\n  .ocsum{color:var(--dim); font-size:11px; flex:1 1 200px; min-width:0}\r\n  .ocgrid{display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:8px}\r\n  .occell{background:var(--panel2); border:1px solid var(--line); border-radius:9px; padding:8px 10px; min-width:0}\r\n  .occell[data-ai]{cursor:pointer; transition:background .12s}\r\n  .occell[data-ai]:hover{background:var(--hover)}\r\n  .occell .ol{font-size:10.5px; color:var(--dim); font-weight:600; letter-spacing:.02em}\r\n  .occell .os{font-size:12.5px; font-weight:700; margin-top:2px; color:var(--txt)}\r\n  .occell .os.pass{color:var(--ans)} .occell .os.fail{color:var(--err)} .occell .os.warn{color:var(--ctx-warn)}\r\n  .occell .os.none{color:var(--dim); font-weight:600}\r\n  .occell .om{font-size:10.5px; color:var(--dim); margin-top:2px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap}\r\n  .occell .om.cmd{font-family:ui-monospace,\"SF Mono\",Menlo,Consolas,monospace; color:var(--code)}\r\n  .occell details{margin-top:3px}\r\n  .occell summary{font-size:10.5px; color:var(--main-f); cursor:pointer; list-style:none}\r\n  .occell summary::-webkit-details-marker{display:none}\r\n  .ocpaths{margin:4px 0 0; padding:0; list-style:none; max-height:160px; overflow:auto; font-family:ui-monospace,\"SF Mono\",Menlo,Consolas,monospace; font-size:10.5px; color:var(--code)}\r\n  .ocpaths li{padding:1px 0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}\r\n  .ocnote{color:var(--seam-txt); font-size:10.5px; margin:6px 2px 0}\r\n  /* 行为信号（诊断层第 2 项）：一行一条，严重度徽标 + 依据 + 涉及调用数；选中行高亮 */\r\n  .sigwrap{max-height:340px; overflow-y:auto}\r\n  .sig{display:flex; align-items:flex-start; gap:8px; padding:5px 6px; border-bottom:1px solid var(--line); border-radius:7px; transition:background .12s}\r\n  .sig[data-sig]{cursor:pointer}\r\n  .sig[data-sig]:hover{background:var(--hover)}\r\n  .sig.sel{background:var(--sel)}\r\n  .sigsev{font-size:10px; font-weight:700; border-radius:999px; padding:1px 8px; flex:0 0 auto; margin-top:1px; min-width:34px; text-align:center}\r\n  .sigsev.high{color:#fff; background:var(--err)}\r\n  .sigsev.medium{color:#fff; background:var(--ctx-warn)}\r\n  .sigsev.low{color:var(--main-f); background:var(--sel)}\r\n  .sigsev.info{color:var(--dim); background:var(--panel2); border:1px solid var(--line)}\r\n  .sig .sname{font-weight:700; color:var(--txt); flex:0 0 auto}\r\n  .sig .swhy{color:var(--dim); flex:1 1 auto; min-width:0}\r\n  .sig .scnt{color:var(--dim); flex:0 0 auto; font-size:10.5px}\r\n  /* 耗时分布散点图（分析区 SVG）：颜色走 CSS 变量，主题切换零重绘 */\r\n  .dsc-row{font-size:10.5px; font-weight:600; fill:var(--txt)}\r\n  .dsc-cnt{font-size:9.5px; fill:var(--dim)}\r\n  .dsc-tick{font-size:9px; fill:var(--tick)}\r\n  .dsc-pline{stroke:var(--dim); stroke-dasharray:4 4; stroke-width:1}\r\n  .dsc-plab{font-size:9px; fill:var(--dim); font-weight:600}\r\n  .dsc-grid{stroke:var(--grid); stroke-width:1}\r\n  /* Agent 关系图谱（分析区 SVG） */\r\n  .agname{font-size:11px; font-weight:700; fill:var(--txt)}\r\n  .agmeta{font-size:9.5px; fill:var(--dim)}\r\n  .agnode{cursor:pointer}\r\n  .agnode:hover circle{filter:brightness(1.06)}\r\n  /* 会话头部指标条：模型/时长/步数/Token/峰值上下文收拢成一行（多泳道逐行） */\r\n  #metastrip{display:none; flex-wrap:wrap; gap:4px 16px; align-items:center; background:var(--panel); border:1px solid var(--line); border-radius:11px; padding:5px 13px; margin-bottom:8px; font-size:11.5px; color:var(--dim); box-shadow:var(--shadow-sm)}\r\n  body.hasdata #metastrip{display:flex}\r\n  #metastrip b{color:var(--txt); font-weight:600}\r\n  #metastrip .mdot{width:8px; height:8px; border-radius:50%; display:inline-block; margin-right:5px; vertical-align:0}\r\n  #metastrip .mlane{display:inline-flex; align-items:center; gap:14px; flex-wrap:wrap}\r\n  #metastrip .warn{color:var(--err); font-weight:700}\r\n  /* 密集会话的支路聚合徽标 */\r\n  .clusterbadge{cursor:pointer}\r\n  .clusterbadge:hover rect{filter:brightness(.96)}\r\n  /* 数据轨道（迷宫内，泳道带底部）：标签同密集图文字加画布底色晕圈 */\r\n  .trk-label{font-size:9.5px; fill:var(--dim); font-weight:600}\r\n  .trk-cap{font-size:9px; fill:var(--tick)}\r\n  .trk-cap.warn{fill:var(--err); font-weight:700}\r\n  .deadX{font-size:12px; font-weight:700}\r\n  #tip{position:fixed; z-index:100; max-width:600px; max-height:360px; overflow:auto; background:var(--glass); backdrop-filter:blur(14px) saturate(1.5); -webkit-backdrop-filter:blur(14px) saturate(1.5); border:1px solid var(--glass-brd); border-radius:12px; padding:10px 13px; font-size:11.5px; display:none; box-shadow:var(--shadow-lg)}\r\n  #tip .th{color:var(--main-f); font-weight:600; margin-bottom:4px}\r\n  #tip pre{white-space:pre-wrap; word-break:break-all; color:var(--code); font-family:ui-monospace,\"SF Mono\",Menlo,Consolas,monospace; font-size:11px}\r\n  #tip .rs{margin-top:5px; color:var(--dim)}\r\n  #tip .back{margin-top:4px; color:var(--dim)}\r\n  .errbar{background:rgba(192,69,63,.07); border:1px solid rgba(192,69,63,.35); color:var(--err); border-radius:12px; padding:10px 14px; margin:10px 0; font-size:12.5px; display:none}\r\n  @media (max-width:720px){\r\n    body{padding:12px 12px 10px}\r\n    body.hasdata{padding:8px 12px 10px}\r\n    .controls{padding:5px 8px; gap:6px}\r\n    #fltbar input[type=\"search\"]{max-width:none}\r\n    .zoomhint{display:none}\r\n  }\r\n  /* 触屏设备把控件抬到 44px 触控下限；指针设备保持紧凑，垂直空间留给迷宫 */\r\n  @media (pointer:coarse){\r\n    .controls button, .controls select{min-height:44px; padding-top:10px; padding-bottom:10px}\r\n    #fltbar input[type=\"search\"]{min-height:44px}\r\n    #seek{height:44px}\r\n    .fchip .x{width:32px; height:32px}\r\n    #fltbar input[type=checkbox]{width:22px; height:22px}\r\n  }\r\n  /* Live (embedded tab) mode: page chrome off, everything tight — the lane band already carries the stats. */\r\n  body.live{padding:4px 8px 8px}\r\n  body.live h1, body.live .sub, body.live #stats{display:none}\r\n  /* live 下 topbar 里的东西全被藏了（h1/sub 靠 CSS，drop/files 靠 JS），把空容器连 margin 一起收掉 */\r\n  body.live .topbar{display:none}\r\n  body.live .legend{margin:2px 0 4px; font-size:11px; gap:10px}\r\n  body.live .controls{margin-bottom:4px; padding:4px 10px}\r\n</style>\r\n</head>\r\n<body>\r\n<div class=\"topbar\">\r\n<h1>DSH Maze 执行迷宫</h1>\r\n<div class=\"sub\">上传 1 个 session log（.jsonl / .jsonl.zstd）单独展示，或 2~5 个进行同时间轴对比。识别为同一任务的多次跑（首条用户消息一致）时启用对比件：按轮次自动对齐 + 手动锚点 + 支路盘点；任务不同则仅同轴并排。实线 = 主干路径，虚线 = 探索支路，✗/· 后折返；节点长度 = 步骤耗时。悬停快速预览，点击打开详情面板；滚轮缩放、拖拽平移、双击复位。</div>\r\n\r\n<div id=\"drop\">\r\n  <b>点击选择或拖拽</b> 1~5 个 session log（.jsonl / .json / .jsonl.zstd）<br>\r\n  <span class=\"drop-hint\">上传 1 个文件 → 单会话展示；2~5 个文件 → 同时间轴对比；.zstd 压缩文件由浏览器直接解压；按内容识别格式，文件名任意（如 macOS 副本「xxx.jsonl 2」）</span>\r\n</div>\r\n<!-- No accept filter: names like \"xxx.jsonl 2\" (macOS duplicates) must stay selectable; format is detected from content. -->\r\n<input type=\"file\" id=\"file\" multiple hidden>\r\n<div class=\"files\" id=\"files\"></div>\r\n</div>\r\n<div class=\"errbar\" id=\"errbar\"></div>\r\n\r\n<div class=\"stats\" id=\"stats\"></div>\r\n<!-- Populated per render: entries reflect the actual lane count, models, and compare-mode extras. -->\r\n<div class=\"legend\" id=\"legend\" style=\"display:none\"></div>\r\n\r\n<div class=\"controls\" id=\"controls\" style=\"display:none\">\r\n  <div class=\"modegrp\" role=\"group\" aria-label=\"视图模式\" id=\"modeGrp\">\r\n    <span class=\"modelab\" id=\"modeLab\">视图</span>\r\n    <button id=\"btnModeTime\" type=\"button\" aria-pressed=\"true\" title=\"时间轴视图：按墙钟时间排布（超过 1 分钟的空闲已折叠）\">时间轴</button>\r\n    <button id=\"btnModeStep\" type=\"button\" aria-pressed=\"false\" title=\"步序视图：每个步骤占一个等宽槽位，按执行顺序排列，长时间等待不再挤压工作流（仅单会话）\">步序</button>\r\n  </div>\r\n  <button id=\"btnPlay\">▶ 播放</button>\r\n  <button id=\"btnReset\">⟲</button>\r\n  <select id=\"speed\">\r\n    <option value=\"1\">1×</option><option value=\"5\">5×</option>\r\n    <option value=\"10\">10×</option><option value=\"25\" selected>25×</option>\r\n    <option value=\"50\">50×</option><option value=\"100\">100×</option>\r\n    <option value=\"300\">300×</option>\r\n  </select>\r\n  <span id=\"curTime\">0.0s</span>\r\n  <span id=\"seekwrap\"><canvas id=\"seekheat\"></canvas><input type=\"range\" id=\"seek\" min=\"0\" max=\"1000\" value=\"0\"></span>\r\n  <button id=\"btnFit\" title=\"复位缩放（双击空白处同效）\">⤢ 整图</button>\r\n  <span class=\"zoomhint\">滚轮缩放 · 拖拽平移</span>\r\n</div>\r\n\r\n<div id=\"metastrip\"></div>\r\n\r\n<div class=\"controls\" id=\"fltbar\" style=\"display:none\">\r\n  <label class=\"fltlab\"><input type=\"checkbox\" id=\"fltFail\"> <span id=\"fltFailTxt\">只看失败/重试</span></label>\r\n  <select id=\"fltToolSel\"><option value=\"\">全部工具</option></select>\r\n  <input type=\"search\" id=\"fltQIn\" placeholder=\"搜索命令与返回内容…\">\r\n  <span id=\"fltCount\"></span>\r\n  <span style=\"flex:1\"></span>\r\n  <button id=\"btnAnchor\" style=\"display:none\" title=\"两条泳道各点一个节点，钉一条对比锚线；点已钉的锚线可删除\">🔗 加锚点</button>\r\n  <button id=\"btnInv\" style=\"display:none\" title=\"按轮次盘点两条泳道的支路差额\">📋 支路盘点</button>\r\n  <button id=\"btnTracks\" class=\"on\" title=\"显示/隐藏泳道下方的数据轨道\">📊 轨道</button>\r\n  <button id=\"btnExpSvg\" title=\"导出当前视图为 SVG\">⬇ SVG</button>\r\n  <button id=\"btnExpPng\" title=\"导出当前视图为 PNG（2x）\">⬇ PNG</button>\r\n</div>\r\n\r\n<div class=\"svgwrap\" id=\"svgwrap\" style=\"display:none\">\r\n<div class=\"svgscroll\" id=\"svgscroll\">\r\n<svg id=\"svg\" viewBox=\"0 0 1560 1150\" preserveAspectRatio=\"xMidYMin meet\"></svg>\r\n</div>\r\n<svg class=\"axisbar\" id=\"axisbar\" viewBox=\"0 0 1560 20\" preserveAspectRatio=\"xMidYMin meet\"></svg>\r\n<div id=\"panel\">\r\n  <div class=\"ph\"><b id=\"panelTitle\"></b><span class=\"vchip\" id=\"panelChip\"></span><button class=\"pclose\" id=\"panelClose\" title=\"关闭（Esc）\">×</button></div>\r\n  <div class=\"pbody\" id=\"panelBody\"></div>\r\n</div>\r\n<div id=\"invpanel\">\r\n  <div class=\"ph\"><b id=\"invTitle\">支路盘点（按轮次）</b><button class=\"pclose\" id=\"invClose\" title=\"关闭\">×</button></div>\r\n  <div class=\"pbody\" id=\"invBody\"></div>\r\n</div>\r\n</div>\r\n<div id=\"anasec\"></div>\r\n<div id=\"tip\"></div>\r\n\r\n<script>!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(['fzstd',f]):(typeof self!='undefined'?self:this).fzstd=f()}(function(){var _e={};\"use strict\";var r=ArrayBuffer,t=Uint8Array,e=Uint16Array,n=Int16Array,a=Uint32Array,s=Int32Array,i=function(r,e,n){if(t.prototype.slice)return t.prototype.slice.call(r,e,n);(null==e||e<0)&&(e=0),(null==n||n>r.length)&&(n=r.length);var a=new t(n-e);return a.set(r.subarray(e,n)),a},o=function(r,e,n,a){if(t.prototype.fill)return t.prototype.fill.call(r,e,n,a);for((null==n||n<0)&&(n=0),(null==a||a>r.length)&&(a=r.length);n<a;++n)r[n]=e;return r},u=function(r,e,n,a){if(t.prototype.copyWithin)return t.prototype.copyWithin.call(r,e,n,a);for((null==n||n<0)&&(n=0),(null==a||a>r.length)&&(a=r.length);n<a;)r[e++]=r[n++]};_e.ZstdErrorCode={InvalidData:0,WindowSizeTooLarge:1,InvalidBlockType:2,FSEAccuracyTooHigh:3,DistanceTooFarBack:4,UnexpectedEOF:5};var h=[\"invalid zstd data\",\"window size too large (>2046MB)\",\"invalid block type\",\"FSE accuracy too high\",\"match distance too far back\",\"unexpected EOF\"],f=function(r,t,e){var n=Error(t||h[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,f),!e)throw n;return n},l=function(r,t,e){for(var n=0,a=0;n<e;++n)a|=r[t++]<<(n<<3);return a},v=function(r,t){return(r[t]|r[t+1]<<8|r[t+2]<<16|r[t+3]<<24)>>>0},c=function(r,e){var n=r[0]|r[1]<<8|r[2]<<16;if(3126568==n&&253==r[3]){var a=r[4],i=a>>5&1,o=a>>2&1,u=3&a,h=a>>6;8&a&&f(0);var c=6-i,b=3==u?4:u,y=l(r,c,b),p=h?1<<h:i,w=l(r,c+=b,p)+(1==h&&256),g=w;if(!i){var d=1<<10+(r[5]>>3);g=d+(d>>3)*(7&r[5])}g>2145386496&&f(1);var m=new t((1==e?w||g:e?0:g)+12);return m[0]=1,m[4]=4,m[8]=8,{b:c+p,y:0,l:0,d:y,w:e&&1!=e?e:m.subarray(12),e:g,o:new s(m.buffer,0,3),u:w,c:o,m:Math.min(131072,g)}}if(25481893==(n>>4|r[3]<<20))return v(r,4)+8;f(0)},b=function(r){for(var t=0;1<<t<=r;++t);return t-1},y=function(a,s,i){var o=4+(s<<3),u=5+(15&a[s]);u>i&&f(3);for(var h=1<<u,l=h,v=-1,c=-1,y=-1,p=h,w=new r(512+(h<<2)),g=new n(w,0,256),d=new e(w,0,256),m=new e(w,512,h),z=512+(h<<1),E=new t(w,z,h),k=new t(w,z+h);v<255&&l>0;){var A=b(l+1),T=o>>3,x=(1<<A+1)-1,F=(a[T]|a[T+1]<<8|a[T+2]<<16)>>(7&o)&x,S=(1<<A)-1,B=x-l-1,I=F&S;if(I<B?(o+=A,F=I):(o+=A+1,F>S&&(F-=B)),g[++v]=--F,-1==F?(l+=F,E[--p]=v):l-=F,!F)do{var U=o>>3;c=(a[U]|a[U+1]<<8)>>(7&o)&3,o+=2,v+=c}while(3==c)}(v>255||l)&&f(0);for(var D=0,M=(h>>1)+(h>>3)+3,W=h-1,O=0;O<=v;++O){var j=g[O];if(j<1)d[O]=-j;else for(y=0;y<j;++y){E[D]=O;do{D=D+M&W}while(D>=p)}}for(D&&f(0),y=0;y<h;++y){var C=d[E[y]]++,H=k[y]=u-b(C);m[y]=(C<<H)-h}return[o+7>>3,{b:u,s:E,n:k,t:m}]},p=function(r,n){var a=0,s=-1,i=new t(292),u=r[n],h=i.subarray(0,256),l=i.subarray(256,268),v=new e(i.buffer,268);if(u<128){var c=y(r,n+1,6),p=c[1],w=c[0]<<3,g=r[n+=u];g||f(0);for(var d=0,m=0,z=p.b,E=z,k=(++n<<3)-8+b(g);!((k-=z)<w);){var A=k>>3;if(h[++s]=p.s[d+=(r[A]|r[A+1]<<8)>>(7&k)&(1<<z)-1],(k-=E)<w)break;h[++s]=p.s[m+=(r[A=k>>3]|r[A+1]<<8)>>(7&k)&(1<<E)-1],z=p.n[d],d=p.t[d],E=p.n[m],m=p.t[m]}++s>255&&f(0)}else{for(s=u-127;a<s;a+=2){var T=r[++n];h[a]=T>>4,h[a+1]=15&T}++n}var x=0;for(a=0;a<s;++a)(I=h[a])>11&&f(0),x+=I&&1<<I-1;var F=b(x)+1,S=1<<F,B=S-x;for(B&B-1&&f(0),h[s++]=b(B)+1,a=0;a<s;++a){var I;++l[h[a]=(I=h[a])&&F+1-I]}var U=new t(S<<1),D=U.subarray(0,S),M=U.subarray(S);for(v[F]=0,a=F;a>0;--a){var W=v[a];o(M,a,W,v[a-1]=W+l[a]*(1<<F-a))}for(v[0]!=S&&f(0),a=0;a<s;++a){var O=h[a];if(O){var j=v[O];o(D,a,j,v[O]=j+(1<<F-O))}}return[n,{n:M,b:F,s:D}]},w=y(new t([81,16,99,140,49,198,24,99,12,33,196,24,99,102,102,134,70,146,4]),0,6)[1],g=y(new t([33,20,196,24,99,140,33,132,16,66,8,33,132,16,66,8,33,68,68,68,68,68,68,68,68,36,9]),0,6)[1],d=y(new t([32,132,16,66,102,70,68,68,68,68,36,73,2]),0,5)[1],m=function(r,t){for(var e=r.length,n=new s(e),a=0;a<e;++a)n[a]=t,t+=1<<r[a];return n},z=new t(new s([0,0,0,0,16843009,50528770,134678020,202050057,269422093]).buffer,0,36),E=m(z,0),k=new t(new s([0,0,0,0,0,0,0,0,16843009,50528770,117769220,185207048,252579084,16]).buffer,0,53),A=m(k,3),T=function(r,t,e){var n=r.length,a=t.length,s=r[n-1],i=(1<<e.b)-1,o=-e.b;s||f(0);for(var u=0,h=e.b,l=(n<<3)-8+b(s)-h,v=-1;l>o&&v<a;){var c=l>>3;t[++v]=e.s[u=(u<<h|(r[c]|r[c+1]<<8|r[c+2]<<16)>>(7&l))&i],l-=h=e.n[u]}l==o&&v+1==a||f(0)},x=function(r,t,e){var n=6,a=t.length+3>>2,s=a<<1,i=a+s;T(r.subarray(n,n+=r[0]|r[1]<<8),t.subarray(0,a),e),T(r.subarray(n,n+=r[2]|r[3]<<8),t.subarray(a,s),e),T(r.subarray(n,n+=r[4]|r[5]<<8),t.subarray(s,i),e),T(r.subarray(n),t.subarray(i),e)},F=function(r,n,a){var s,u=n.b,h=r[u],l=h>>1&3;n.l=1&h;var v=h>>3|r[u+1]<<5|r[u+2]<<13,c=(u+=3)+v;if(1==l){if(u>=r.length)return;return n.b=u+1,a?(o(a,r[u],n.y,n.y+=v),a):o(new t(v),r[u])}if(!(c>r.length)){if(0==l)return n.b=c,a?(a.set(r.subarray(u,c),n.y),n.y+=v,a):i(r,u,c);if(2==l){var m=r[u],F=3&m,S=m>>2&3,B=m>>4,I=0,U=0;F<2?1&S?B|=r[++u]<<4|(2&S&&r[++u]<<12):B=m>>3:(U=S,S<2?(B|=(63&r[++u])<<4,I=r[u]>>6|r[++u]<<2):2==S?(B|=r[++u]<<4|(3&r[++u])<<12,I=r[u]>>2|r[++u]<<6):(B|=r[++u]<<4|(63&r[++u])<<12,I=r[u]>>6|r[++u]<<2|r[++u]<<10)),++u;var D=a?a.subarray(n.y,n.y+n.m):new t(n.m),M=D.length-B;if(0==F)D.set(r.subarray(u,u+=B),M);else if(1==F)o(D,r[u++],M);else{var W=n.h;if(2==F){var O=p(r,u);I+=u-(u=O[0]),n.h=W=O[1]}else W||f(0);(U?x:T)(r.subarray(u,u+=I),D.subarray(M),W)}var j=r[u++];if(j){255==j?j=32512+(r[u++]|r[u++]<<8):j>127&&(j=j-128<<8|r[u++]);var C=r[u++];3&C&&f(0);for(var H=[g,d,w],L=2;L>-1;--L){var Z=C>>2+(L<<1)&3;if(1==Z){var q=new t([0,0,r[u++]]);H[L]={s:q.subarray(2,3),n:q.subarray(0,1),t:new e(q.buffer,0,1),b:0}}else 2==Z?(u=(s=y(r,u,9-(1&L)))[0],H[L]=s[1]):3==Z&&(n.t||f(0),H[L]=n.t[L])}var G=n.t=H,J=G[0],K=G[1],N=G[2],P=r[c-1];P||f(0);var Q=(c<<3)-8+b(P)-N.b,R=Q>>3,V=0,X=(r[R]|r[R+1]<<8)>>(7&Q)&(1<<N.b)-1,Y=(r[R=(Q-=K.b)>>3]|r[R+1]<<8)>>(7&Q)&(1<<K.b)-1,$=(r[R=(Q-=J.b)>>3]|r[R+1]<<8)>>(7&Q)&(1<<J.b)-1;for(++j;--j;){var _=N.s[X],rr=N.n[X],tr=J.s[$],er=J.n[$],nr=K.s[Y],ar=K.n[Y],sr=1<<nr,ir=sr+((r[R=(Q-=nr)>>3]|r[R+1]<<8|r[R+2]<<16|r[R+3]<<24)>>>(7&Q)&sr-1);R=(Q-=k[tr])>>3;var or=A[tr]+((r[R]|r[R+1]<<8|r[R+2]<<16)>>(7&Q)&(1<<k[tr])-1);R=(Q-=z[_])>>3;var ur=E[_]+((r[R]|r[R+1]<<8|r[R+2]<<16)>>(7&Q)&(1<<z[_])-1);if(R=(Q-=rr)>>3,X=N.t[X]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<rr)-1),R=(Q-=er)>>3,$=J.t[$]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<er)-1),R=(Q-=ar)>>3,Y=K.t[Y]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<ar)-1),ir>3)n.o[2]=n.o[1],n.o[1]=n.o[0],n.o[0]=ir-=3;else{var hr=ir-(0!=ur);hr?(ir=3==hr?n.o[0]-1:n.o[hr],hr>1&&(n.o[2]=n.o[1]),n.o[1]=n.o[0],n.o[0]=ir):ir=n.o[0]}for(L=0;L<ur;++L)D[V+L]=D[M+L];M+=ur;var fr=(V+=ur)-ir;if(fr<0){var lr=-fr,vr=n.e+fr;for(lr>or&&(lr=or),L=0;L<lr;++L)D[V+L]=n.w[vr+L];V+=lr,or-=lr,fr=0}for(L=0;L<or;++L)D[V+L]=D[fr+L];V+=or}if(V!=M)for(;M<D.length;)D[V++]=D[M++];else V=D.length;a?n.y+=V:D=i(D,0,V)}else if(a){if(n.y+=B,M)for(L=0;L<B;++L)D[L]=D[M+L]}else M&&(D=i(D,M));return n.b=c,D}f(2)}},S=function(r,e){if(1==r.length)return r[0];for(var n=new t(e),a=0,s=0;a<r.length;++a){var i=r[a];n.set(i,s),s+=i.length}return n};function B(r,t){for(var e=[],n=+!t,a=0,s=0;r.length;){var i=c(r,n||t);if(\"object\"==typeof i){for(n?(t=null,i.w.length==i.u&&(e.push(t=i.w),s+=i.u)):(e.push(t),i.e=0);!i.l;){var o=F(r,i,t);o||f(5),t?i.e=i.y:(e.push(o),s+=o.length,u(i.w,0,o.length),i.w.set(o,i.w.length-o.length))}a=i.b+4*i.c}else a=i;r=r.subarray(a)}return S(e,s)}_e.decompress=B;var I=function(){function r(r){this.ondata=r,this.c=[],this.l=0,this.z=0}return r.prototype.push=function(r,e){if(\"number\"==typeof this.s){var n=Math.min(r.length,this.s);r=r.subarray(n),this.s-=n}var a=r.length+this.l;if(!this.s){if(e){if(!a)return void this.ondata(new t(0),!0);a<5&&f(5)}else if(a<18)return this.c.push(r),void(this.l=a);if(this.l&&(this.c.push(r),r=S(this.c,a),this.c=[],this.l=0),\"number\"==typeof(this.s=c(r)))return this.push(r,e)}if(\"number\"!=typeof this.s){if(a<(this.z||3))return e&&f(5),this.c.push(r),void(this.l=a);if(this.l&&(this.c.push(r),r=S(this.c,a),this.c=[],this.l=0),!this.z&&a<(this.z=2&r[this.s.b]?4:3+(r[this.s.b]>>3|r[this.s.b+1]<<5|r[this.s.b+2]<<13)))return e&&f(5),this.c.push(r),void(this.l=a);for(this.z=0;;){var s=F(r,this.s);if(!s){e&&f(5);var i=r.subarray(this.s.b);return this.s.b=0,this.c.push(i),void(this.l+=i.length)}if(this.ondata(s,!1),u(this.s.w,0,s.length),this.s.w.set(s,this.s.w.length-s.length),this.s.l){var o=r.subarray(this.s.b);return this.s=4*this.s.c,void this.push(o,e)}}}else e&&f(5)},r}();_e.Decompress=I;return _e})<\/script>\r\n<script>\r\n'use strict'\r\n/**\n * Step-order view (\"步序视图\") — pure, deterministic layout helpers.\n *\n * The timeline x axis is wall-clock time (idle gaps over IDLE_MIN are folded\n * into thin seams, but real activity still spans its real duration, so a\n * multi-hour wait or a handful of very slow steps squeezes the actual work\n * into a sliver). Step-order view gives every main step — and every detour\n * attached to it — one equal-width slot in execution order, so the layout no\n * longer depends on how long the agent waited between steps.\n *\n * The page renders from node/tool `s`/`e`, so the transform mutates them in\n * place into slot coordinates and keeps the previous (compressed) coordinates\n * on `_s`/`_e`: restoring the timeline view is lossless, and details/analysis\n * can keep reading real time.\n *\n * This file is imported by tests and spliced into maze-upload.html at build\n * time (tsdown strips the `export ` prefixes), same as verdict.js. Types in\n * step-order.d.ts.\n */\n\n/** Width of one step slot in step-order coordinates. */\nconst STEP_UNIT = 1\n\n/**\n * Deterministic slot sequence for one lane: each main step in execution order,\n * followed by the detours attached to it (matched by `attach === main.step`,\n * in their original order). Detours whose attach step is unknown (e.g. a\n * failure before the first successful step) come first; anything left over is\n * appended at the end so no node is ever dropped.\n * @returns {{kind: 'main' | 'detour', obj: object}[]}\n */\nfunction stepSlotSequence(lane){\n  const main = lane.main ?? []\n  const dets = lane.detours ?? []\n  const mainSteps = new Set(main.map(n => n.step))\n  const out = []\n  const used = new Set()\n  for (const d of dets){\n    if (!mainSteps.has(d.attach)){ out.push({ kind: 'detour', obj: d }); used.add(d) }\n  }\n  for (const n of main){\n    out.push({ kind: 'main', obj: n })\n    for (const d of dets){\n      if (!used.has(d) && d.attach === n.step){ out.push({ kind: 'detour', obj: d }); used.add(d) }\n    }\n  }\n  for (const d of dets) if (!used.has(d)){ out.push({ kind: 'detour', obj: d }); used.add(d) }\n  return out\n}\n\n/**\n * Lay out one lane in step order. Mutates `n.s/n.e` and `tl.s/tl.e` into slot\n * coordinates; the first call keeps the incoming coordinates on `_s`/`_e`, so\n * calling it again on an already-transformed lane is idempotent.\n *\n * Every slot is [j * unit, (j + 1) * unit]. Inside a node, tools keep their\n * relative position within the node's real span (clamped to [0, 1]), so the\n * parallel-call waterfall still reads left to right in the original order.\n * A tool that is still running (`e == null`) stays running.\n *\n * @returns {{unit: number, total: number, slots: {kind: string, obj: object, index: number, s: number, e: number}[]}}\n */\nfunction layoutStepOrder(lane, unit = STEP_UNIT){\n  const seq = stepSlotSequence(lane)\n  const slots = []\n  seq.forEach((item, j) => {\n    const o = item.obj\n    if (o._s === undefined){ o._s = o.s; o._e = o.e }\n    const rs = o._s, re = o._e\n    const a = j * unit, b = (j + 1) * unit\n    const span = re - rs\n    const frac = t => span > 0 ? Math.max(0, Math.min(1, (t - rs) / span)) : 0\n    for (const tl of o.tools ?? []){\n      if (tl.s == null) continue\n      if (tl._s === undefined){ tl._s = tl.s; tl._e = tl.e }\n      tl.s = a + (b - a) * frac(tl._s)\n      tl.e = tl._e == null ? null : a + (b - a) * frac(tl._e)\n    }\n    o.s = a\n    o.e = b\n    slots.push({ kind: item.kind, obj: o, index: j, s: a, e: b })\n  })\n  return { unit, total: seq.length, slots }\n}\n\n/**\n * Undo layoutStepOrder for one lane: put the saved compressed coordinates back\n * on every node/tool and drop the `_s`/`_e` copies. Safe on an untransformed\n * lane (no-op).\n */\nfunction restoreStepOrder(lane){\n  const seen = new Set()\n  const restore = o => {\n    if (seen.has(o)) return\n    seen.add(o)\n    if (o._s !== undefined){ o.s = o._s; o.e = o._e; delete o._s; delete o._e }\n    for (const tl of o.tools ?? []) restore(tl)\n  }\n  for (const n of lane.main ?? []) restore(n)\n  for (const n of lane.detours ?? []) restore(n)\n}\n\n/** 1-based ordinal of the slot under step-order coordinate t (clamped to [1, total]). */\nfunction stepOrdinalAt(plan, t){\n  const total = plan.total ?? 0\n  if (total <= 0) return 0\n  return Math.max(1, Math.min(total, Math.floor(t / plan.unit) + 1))\n}\n\r\n/* ==================== 界面语言：zh/en 双字典 + 结构化判定依据渲染 ====================\r\n   独立打开时按浏览器语言兜底；嵌入宿主时由宿主 postMessage {kind:'trace-locale', lang}\r\n   跟随 dsh 的语言设置（同主题跟随的通道模式）。切语言即时生效：静态文案重写 +\r\n   数据视图全量重建（判定依据是 {k,p} 结构化键值，本函数集中渲染成当前语言文案）。 */\r\nconst I18N = {\r\n  zh: {\r\n    title: 'DSH Maze 执行迷宫',\r\n    sub: '上传 1 个 session log（.jsonl / .jsonl.zstd）单独展示，或 2~5 个进行同时间轴对比。识别为同一任务的多次跑（首条用户消息一致）时启用对比件：按轮次自动对齐 + 手动锚点 + 支路盘点；任务不同则仅同轴并排。实线 = 主干路径，虚线 = 探索支路，✗/· 后折返；节点长度 = 步骤耗时。悬停快速预览，点击打开详情面板；滚轮缩放、拖拽平移、双击复位。',\r\n    dropHtml: '<b>点击选择或拖拽</b> 1~5 个 session log（.jsonl / .json / .jsonl.zstd）<br><span class=\"drop-hint\">上传 1 个文件 → 单会话展示；2~5 个文件 → 同时间轴对比；.zstd 压缩文件由浏览器直接解压；按内容识别格式，文件名任意（如 macOS 副本「xxx.jsonl 2」）</span>',\r\n    dropCompact: '<b>＋ 添加或替换文件</b>',\r\n    play: '▶ 播放', pause: '⏸ 暂停', replay: '▶ 重播',\r\n    fit: '⤢ 整图', fitTitle: '复位缩放（双击空白处同效）', zoomhint: '滚轮缩放 · 拖拽平移',\r\n    zoomhintScroll: '滚轮上下 · ⌘/Ctrl+滚轮缩放 · 拖拽平移',\r\n    modeLab: '视图', modeTime: '时间轴', modeTimeTitle: '时间轴视图：按墙钟时间排布（超过 1 分钟的空闲已折叠）',\r\n    modeStep: '步序', modeStepTitle: '步序视图：每个步骤占一个等宽槽位，按执行顺序排列，长时间等待不再挤压工作流（仅单会话）',\r\n    modeStepOnly: '步序视图仅用于单会话；对比视图保持时间轴',\r\n    lgStep: '步序：每步等宽 · 等待不占宽度',\r\n    stepClock: (i, n) => `步序 ${i}/${n}`,\r\n    fltFail: '只看失败/重试', allTools: '全部工具', searchPh: '搜索命令与返回内容…',\r\n    fltCount: (hit, total) => `命中 ${hit} / ${total} 步`,\r\n    anchorBtn: '🔗 加锚点', anchorTitle: '在任意两条泳道各点一个节点，钉一条对比锚线；点已钉的锚线可删除',\r\n    anchorFirst: '点第一个节点…（再按取消）', anchorSecond: '再点另一会话的节点…',\r\n    anchorDel: '点击删除此锚点',\r\n    invBtn: '📋 支路盘点', invTitle: '按轮次盘点各泳道的支路差额', invHeader: '支路盘点（按轮次）',\r\n    expSvgTitle: '导出当前视图为 SVG', expPngTitle: '导出当前视图为 PNG（2x）',\r\n    closeEsc: '关闭（Esc）', close: '关闭',\r\n    laneCur: '当前会话', laneN: i => `第 ${i} 会话`,\r\n    vError: '失败 ✗', vDead: '扑空 ·', vRetry: '无效重试 ↻', vOk: '成功', vAnswer: '回答',\r\n    lgMain: m => `主干路径${m ? '（' + m + '）' : ''}`,\r\n    lgMainN: (i, m) => `第 ${i} 会话主干${m ? '（' + m + '）' : ''}`,\r\n    lgOut: '出程探索', lgOutTitle: '从分支点出发的探索',\r\n    lgBack: '回程折返', lgBackTitle: '失败后折返分支点',\r\n    lgAnswer: '最终回答', lgIdle: '⏸ 空闲已折叠',\r\n    lgAlign: '轮次对齐线', lgAlignTitle: '每轮回答互连；标注为本轮耗时（不含轮间等待）',\r\n    lgAnchor: '手动锚点', lgAnchorTitle: '🔗 添加 · 点线删除',\r\n    lgSameTask: n => `⛓ 已识别为同一任务 ×${n}，对比功能启用`,\r\n    lgSameTaskTitle: '各文件首条用户消息一致，判定为同一任务的多次跑',\r\n    lgDiffTask: '≠ 任务不同，仅同轴并排（对齐线/盘点已停用）',\r\n    lgDiffTaskTitle: '各文件首条用户消息不一致；轮次对齐在不同任务间没有意义',\r\n    lgNoFirstUser: '≠ 无法判定是否同一任务（有文件缺首条用户消息），仅同轴并排',\r\n    lgNoFirstUserTitle: '同任务识别依赖各文件的首条用户消息；缺失时对比件（对齐线/锚点/盘点）停用',\r\n    modelUnknown: '未知模型', modelNoHeader: '(模型未知：会话早期记录未加载)', modelNone: '(未知模型)',\r\n    laneInfo: (turns, st) => `${turns > 1 ? turns + ' 轮 · ' : ''}${st.steps} 步（主干 ${st.main} / 支路 ${st.detours}）· ${st.tools} 次工具调用 · ${laneTokLabel(st)} · 总耗时 ${fmtT(st.T)}`,\r\n    preWindow: n => ` · ⏮ 另有 ${n} 步更早历史未加载`,\r\n    turnLabel: n => `第 ${n} 轮`,\r\n    alignLabel: (turn, a, b, d) => `第 ${turn} 轮耗时：1st ${a} ↔ 2nd ${b}（Δ${d}）`,\r\n    alignDet: (a, b) => ` · 支路 ${a}↔${b}`,\r\n    alignLabelN: (turn, list) => `第 ${turn} 轮耗时：${list}`,\r\n    rzTok: n => '推理 ' + n.toLocaleString() + ' tok', rzSeg: n => '推理 ' + n.toLocaleString() + ' 段（日志未报 token 用量）',\r\n    outTok: n => '输出 ' + n.toLocaleString() + ' tok',\r\n    statsCard: st => `主干 ${st.main} 步 + 支路 ${st.detours} 步 = ${st.steps} 步 · ${st.tools} 次工具调用 · ${laneTokLabel(st)} · 总耗时 <b>${fmtT(st.T)}</b>`,\r\n    invTurnCol: '轮次', invLaneCol: i => `第 ${i} 会话支路`, invDiffCol: '差额', invTotal: '合计',\r\n    invSteps: n => `${n} 步`, invNone: '两边都无支路', invEven: '≈持平',\r\n    invMore: (i, d) => `第 ${i} 会话多耗 ${d}`,\r\n    invHint: '点一行：缩放到该轮并只保留该轮支路（其余淡化），再点同一行取消。支路耗时为墙钟时间；✗ 失败 · ↻ 无效重试 · · 扑空。',\r\n    tracksBtn: '📊 轨道', tracksTitle: '显示/隐藏泳道下方的数据轨道（工具调用 · Token 脉冲 · 上下文压力）', agHeader: 'Agent 关系图谱',\r\n    trkTools: '工具调用', trkTok: 'Token 脉冲', trkCtx: '上下文压力',\r\n    catNames: { read: '读', search: '搜', shell: '命令', edit: '编辑', other: '其他' },\r\n    trkToolsCap: n => `共 ${n} 次`,\r\n    trkTokCap: (i, o, c) => `输入峰值 ${fmtTok(i)} · 输出峰值 ${fmtTok(o)}${c > 0 ? '（缓存背景峰值 ' + fmtTok(c) + '）' : ''}`,\r\n    trkCtxCapPct: (p, w) => `峰值 ${p}%（窗口 ${fmtTok(w)}）`,\r\n    trkCtxCapAbs: n => `峰值 ${fmtTok(n)} tok（模型窗口未知或过时，示绝对值）`,\r\n    trkCtxWinSwitch: ws => `，会话中途切过窗口：${ws.map(fmtTok).join(' → ')}`,\r\n    trkCtxStale: n => `；${n} 个样本的窗口值不可信（请求超过了它声称的窗口），已略过`,\r\n    ctxDropTip: (a, b, p) => `上下文压缩：${a.toLocaleString()} → ${b.toLocaleString()} tok（−${p}%）`,\r\n    msDur: '总时长', msCalls: (s, t) => `${s} 步 · ${t} 次调用`, msSubCalls: n => ` · 子代理另有 ${n} 次`, msPeak: '峰值上下文',\r\n    subHidden: n => ` · 另有 ${n} 个子代理未展开`,\r\n    msTok: (i, o) => [i ? `输入 ${i}` : '', o ? `输出 ${o}` : ''].filter(Boolean).join(' · '),\r\n    clusterTip: n => `此处 ${n} 条支路，点击放大`,\r\n    tokCache: '缓存输入', tokIn: '未缓存输入', tokRz: '推理', tokOutVis: '可见输出', tokTotal: '合计',\r\n    ctxTipPct: (v, p) => `上下文 ${v.toLocaleString()} tok · 占窗口 ${p}%`,\r\n    ctxTipAbs: v => `上下文 ${v.toLocaleString()} tok（模型窗口未知）`,\r\n    cardFail: '工具失败与恢复', cardTime: '时间消耗', cardCtx: '上下文压力',\r\n    cardFailBody: (f, tot, tool, k) => `${f} 次失败 / ${tot} 次调用${tool ? `，失败最多 ${tool}（${k} 次）` : ''}`,\r\n    cardFailRec: (rec, f, w) => `${rec}/${f} 次在 ${w} 秒内恢复`,\r\n    cardFailNone: '没有失败调用',\r\n    cardFailRate: p => `失败率 ${p}%`,\r\n    cardFailEvt: n => `请求级失败 ${n} 次（模型请求重试/终局失败，不计入工具统计）`,\r\n    cardTimeBody: (tool, d) => `最长调用 ${tool} · ${d}`,\r\n    cardTimeShare: p => `工具累计耗时占活动时间 ${p}%（空闲已剔除）`,\r\n    cardCtxPct: (v, p) => `最大上下文 ${v.toLocaleString()} tok · 峰值占用 ${p}%`,\r\n    cardCtxOver: th => `已越过 ${th}% 阈值`,\r\n    cardCtxUnder: '在安全区',\r\n    cardCtxAbs: v => `最大上下文 ${v.toLocaleString()} tok（模型窗口未知）`,\r\n    cardCtxNone: '日志未报 token 用量',\r\n    mtTool: '工具', mtCalls: '次数', mtOk: '成功', mtErr: '失败', mtDead: '扑空', mtRetry: '盲重试', mtRate: '成功率',\r\n    mtP50: 'P50', mtP95: 'P95', mtMax: '最长', mtSum: '累计',\r\n    anaMatrix: '工具结果矩阵', anaDur: '耗时分位（按工具）', anaChains: '失败恢复链',\r\n    chainsNone: '本会话没有失败调用',\r\n    chainTag: { identical: '原样重试', strategy: '换参数', switch: '换工具', none: '未恢复' },\r\n    chainRec: s => `${fmtT(s)} 后回到成功`, chainRecSlow: s => `${fmtT(s)} 后才回到成功`, chainNoRec: '此后再无成功调用',\r\n    anaChainHint: '恢复 = 失败后任意工具再次成功；标签看失败后的下一次调用是否换了做法（120 秒窗口判「已恢复」）。链只统计失败（✗）；扑空（·）与盲重试（↻）计入矩阵各自列、不单独进链，盲重试也不算恢复证据。点一条缩放到该失败并打开详情。',\r\n    agMain: '主 Agent', agSubNone: '本会话没有子代理任务',\r\n    agTok: n => `${fmtTok(n)} tok`, agTokNone: '（日志未报 token）',\r\n    agCalls: n => `${n} 次工具调用`, agRunningTag: '运行中',\r\n    agHint: '节点大小 = 该 Agent 消耗的 token（输入+缓存+输出）；连线粗细 = 工具调用数。点子代理节点跳到它在时间轴上的位置。',\r\n    ocHeader: '结果与证据',\r\n    ocOverall: { done: '已完成', partial: '部分成功', unverified: '未验证' },\r\n    ocCell: { task: '任务完成', test: '测试', build: '构建', lint: 'Lint', artifacts: '产物', human: '人工确认' },\r\n    ocTaskS: { done: '已结束', failed: '未正常结束', noAnswer: '没有最终回答', unfinished: '未收尾', running: '进行中' },\r\n    ocTask: {\r\n      done: (turn, reason) => `第 ${turn} 轮正常结束` + (reason !== 'completed' ? `（结束原因：${reason}）` : ''),\r\n      failed: (turn, reason) => `第 ${turn} 轮以 ${reason} 收尾`,\r\n      noAnswer: turn => `第 ${turn} 轮结束了，但最后一步不是回答`,\r\n      unfinished: turn => turn != null ? `第 ${turn} 轮没有结束事件（会话没收尾，或日志没加载完）` : '没有任何轮次',\r\n      running: turn => `第 ${turn} 轮仍在进行`,\r\n    },\r\n    ocPass: '通过', ocFail: '最后一次失败', ocNotRun: '没有跑',\r\n    ocRuns: (runs, cmds) => `${runs} 次运行 · ${cmds} 条命令`,\r\n    ocFailedCmds: n => `，此前 ${n} 条命令的最后一次失败`,\r\n    ocExit: code => `退出码 ${code}`,\r\n    ocBgUnresolved: n => `后台任务未取到退出码 ×${n}`,\r\n    ocArtifactsN: n => `${n} 个文件`, ocArtifactsNone: '没有写入/编辑文件',\r\n    ocWrites: (w, f) => `${w} 次成功写入${f > 0 ? ` · ${f} 次写入失败` : ''}`,\r\n    ocPathsToggle: '文件列表',\r\n    ocHumanYes: '用户已回应', ocHumanNo: '回答后没有用户消息', ocHumanNA: '没有最终回答可回应',\r\n    ocSummary: {\r\n      done: (ran, missing) => `最后一轮正常结束，${ran}通过` + (missing ? `；没有跑${missing}` : ''),\r\n      partial: reasons => reasons.join('；'),\r\n      unverified: '本场没有跑测试/构建/Lint，结果未经验证',\r\n    },\r\n    ocReason: { task: '任务没有正常结束', test: '测试最后一次失败', build: '构建最后一次失败', lint: 'Lint 最后一次失败' },\r\n    ocHint: '口径：测试/构建/Lint 按命令正则在命令位置识别（初版覆盖 JS/TS、Python、Rust、Go、Swift；npm/pnpm/yarn 的 check 脚本按测试计），一条命令命中多类分别记；通过 = 该调用没有错误标志、返回末行没有非零退出码；后台任务按之后 job_output 末行的退出码计，取不到就不计并标注；每个类别以最后一次运行的结果为准，此前别的命令最后一次失败的条数小字注明。产物 = 写入/编辑类调用成功触及的文件（去重）。任务完成 = 最后一轮的 turn/end 不是 error/aborted/interrupted/blocked，且最后一步是回答。人工确认只看最终回答之后有没有真人消息，不解读内容。「未验证」是中性的，不当失败。点测试/构建/Lint 格定位到最后一次运行所在的那一步并打开该步详情。',\r\n    ocCode: n => `code 模式会话（run_code ×${n}）：脚本内部派发的真实工具调用暂不识别，以上各格只统计直接调用。`,\r\n    anaSignals: '行为信号',\r\n    sigNone: '本场没有触发任何信号',\r\n    sigSev: { high: '高', medium: '中', low: '低', info: '信息' },\r\n    sigName: { mechanicalRetry: '失败后原样重试', repeat: '同轮重复调用', loop: '循环', toolFail: '工具失败', slowCall: '慢调用', concentration: '工具集中度', ctxJump: '上下文骤升', ctxDrop: '上下文骤降', ctxPeak: '上下文峰值', compaction: '压缩发生', todoStale: '待办陈旧', adaptiveRecovery: '换策略恢复' },\r\n    sigCalls: n => `${n} 次调用`,\r\n    sigHint: '阈值按本机 202 份会话校准（2026-09-06 定，2026-09-07 修正校准脚本后重跑；「中」落在最差的 15%~20% 会话，「高」落在最差的 3%~5%），常量在 verdict.js 的 ANALYSIS_RULES.SIGNALS。各信号独立计数：循环与同轮重复、原样重试与工具失败可能指向同一段调用，各说各的事实；工具失败与换策略恢复沿用迷宫的判定（错误标志 + 输出失败特征），比只看错误标志宽。参数签名截到 300 字，更长的命令只比前 300 字。code 模式本版只统计外层 run_code 调用，内部派发未展开，与校准集的 code 模式数字不可直接对照。上下文占用按每次请求当时的模型换算窗口（上传日志读 request/context 真值；实时页签只缺窗口真值，按逐请求模型查表）。点一条淡化其他节点并定位到该段第一个调用，再点同一条或按 Esc 取消；与「只看失败/重试」等过滤是同时生效的叠加。',\r\n\r\n    subPrefix: '子代理 ', subBranch: '子代理支路', detBranch: '探索支路',\r\n    evtRetry: '请求失败重试', evtTurnError: '请求终局失败',\r\n    mainStep: '主干推进', finalAnswer: '最终回答', rejected: '（被打回）',\r\n    whyLabel: '判定依据：', whyShort: '判定：',\r\n    spanTo: (a, b) => `时段 ${a} → ${b}`, durP: d => `（${d}s）`,\r\n    subSpawn: (n, live) => `⤴ 由主干 S${n} 派生的子代理任务${live ? '，仍在运行' : '，完成后结果汇回主干'}`,\r\n    outCurve: (n, a, b) => `出程曲线自分支点 S${n} 分叉（x 位置），于 ${a} → ${b} 生长完成`,\r\n    deadReturn: n => `↩ 此路不通，折返回分支点（S${n}）`,\r\n    deadReturnPanel: n => `↩ 此路不通，自分支点 S${n} 出发并折返`,\r\n    branchOrigin: n => `⦿ 分支原点：${n} 条探索支路从这里出发并折返`,\r\n    resultLabel: '返回：', rzExcerpt: '思考摘要：', rzExcerptTitle: '思考摘要',\r\n    parallelCall: '并行调用', running: '进行中', noArgs: '(无参数)',\r\n    took: d => `耗时 ${d}s`, turnSuffix: n => ` · 第 ${n} 轮`,\r\n    jumpBtn: '↗ 在对话中定位此步骤', copyCmd: '复制命令', copyRes: '复制返回',\r\n    copied: '已复制', copyFail: '复制失败', resultHead: '返回内容',\r\n    chars5000: '前 5000 字', charsN: n => `${n} 字`,\r\n    ptFail: ' · ✗ 失败', ptRetry: ' · ↻ 无效重试',\r\n    errParse: m => '解析失败：' + m,\r\n    errNotJsonl: '文件不是有效的 JSONL（每行一个 JSON 对象）',\r\n    errNoSteps: '没有可解析的有效步骤（step/start 事件缺失？）',\r\n    errMax: '最多上传 5 个 session log',\r\n    errReadFile: (name, m) => `读取文件失败：${name}（${m}）`,\r\n    errZstd: '此浏览器不支持 zstd 解压，请先在终端执行 zstd -d 解压后上传 .jsonl',\r\n    errUrl: (p, m) => `URL 加载失败：${p}（${m}）`,\r\n    errPngCanvas: 'PNG 导出失败：canvas 编码为空', errPngRaster: 'PNG 导出失败：SVG 栅格化未成功',\r\n    why: {\r\n      errFlag: () => '工具返回错误标志（isError）',\r\n      errStrong: p => `输出命中失败特征「${p[0]}」`,\r\n      errWeak: p => `输出开头命中失败特征「${p[0]}」`,\r\n      writeOk: () => '写入类工具，无错误即成功',\r\n      searchEmpty: () => '检索返回为空，判为扑空',\r\n      searchNoHit: () => '检索开头命中无结果特征，判为扑空',\r\n      searchOk: () => '检索有返回',\r\n      exitNoOut: () => '退出正常但无输出，判为扑空',\r\n      exitOk: () => '退出正常且有输出',\r\n      retryCtx: p => `处于连续重试簇（同一操作共 ${p[0]} 次）`,\r\n      retryCluster: p => `同一操作连续重试 ${p[0]} 次（其中 ${p[1]} 次失败），判为盲目重试`,\r\n      noTools: () => '无工具调用，输出回答',\r\n      pendingTools: () => '工具结果未返回，暂留主干',\r\n      child: p => `子代理「${p[0]}」· ${p[1]} 步 · ${p[2]} 次工具调用${p[3] === 1 ? ' · 运行中' : p[3] === 2 ? ' · 以错误收尾' : ''}`,\r\n      llmRetry: p => `请求失败，安排第 ${p[0]}/${p[1]} 次重试${p[4] ? '（该重试已被取消，不再等待）' : `，退避等待 ${p[2]}s`}；失败原因：${p[3]}`,\r\n      turnError: p => `请求终局失败，不再重试${p[1] ? `（${p[1]}）` : ''}：${p[0]}`,\r\n      sigMechanical: p => `上一次失败后同工具同参数原样重试 ${p[0]} 次`,\r\n      sigRepeat: p => `同一轮里同工具同参数再次出现 ${p[0]} 次，占本场调用 ${p[1]}%${p[2] ? `（其中重复读取 ${p[2]} 次）` : ''}`,\r\n      sigLoop: p => `长度 1~3 的调用序列连续重复 3 次，共 ${p[0]} 段、占用 ${p[1]} 步`,\r\n      sigFail: p => `${p[0]} 次失败 / ${p[1]} 次调用，失败率 ${p[2]}%`,\r\n      sigSlow: p => `${p[0]} 次调用超过 120 秒，最长 ${p[1]} 秒（${p[2]}）`,\r\n      sigHhi: p => `赫芬达尔指数 ${p[0]}，${p[1]} 占 ${p[2]}%`,\r\n      sigCtxUp: p => `相邻两次请求占用上升 ≥20 个百分点 ${p[0]} 次，首次 ${p[1]}% → ${p[2]}%`,\r\n      sigCtxDown: p => `相邻两次请求占用下降 ≥20 个百分点 ${p[0]} 次，首次 ${p[1]}% → ${p[2]}%${p[3] ? `，其中 ${p[3]} 次对应压缩事件` : ''}`,\r\n      sigCtxPeak: p => `上下文峰值占窗口 ${p[0]}%（窗口 ${fmtTok(p[1])}）`,\r\n      sigCompaction: p => `发生上下文压缩 ${p[0]} 次${p[1] ? `，工具结果被裁剪（prune）${p[1]} 次` : ''}`,\r\n      sigTodo: p => `todo-freshness-guard 提醒 ${p[0]} 次`,\r\n      sigAdaptive: p => `失败后同目标换参数或换工具成功 ${p[0]} 次`,\r\n    },\r\n  },\r\n  en: {\r\n    title: 'DSH Maze',\r\n    sub: 'Upload 1 session log (.jsonl / .jsonl.zstd) for a single run, or 2–5 for a same-axis comparison. Runs of the same task (identical first user message) get the full compare kit: per-turn auto alignment + manual anchors + detour inventory; different tasks render side-by-side only. Solid = main path, dashed = exploration detours with ✗/· and backtracks; bar length = step duration. Hover for a quick preview, click for the detail panel; wheel to zoom, drag to pan, double-click to reset.',\r\n    dropHtml: '<b>Click to choose or drag in</b> 1–5 session logs (.jsonl / .json / .jsonl.zstd)<br><span class=\"drop-hint\">1 file → single-session view; 2–5 files → same-axis comparison; .zstd decompresses in the browser; format is detected from content, any filename works (e.g. macOS copies like “xxx.jsonl 2”)</span>',\r\n    dropCompact: '<b>＋ Add or replace files</b>',\r\n    play: '▶ Play', pause: '⏸ Pause', replay: '▶ Replay',\r\n    fit: '⤢ Fit', fitTitle: 'Reset zoom (double-click empty space does the same)', zoomhint: 'wheel to zoom · drag to pan',\r\n    zoomhintScroll: 'wheel to scroll · ⌘/Ctrl+wheel to zoom · drag to pan',\r\n    modeLab: 'View', modeTime: 'Timeline', modeTimeTitle: 'Timeline view: positioned by wall-clock time (idle gaps over 1 min are folded)',\r\n    modeStep: 'Step order', modeStepTitle: 'Step-order view: one equal-width slot per step in execution order — long waits no longer squeeze the workflow (single session only)',\r\n    modeStepOnly: 'Step order is available for a single session only; comparison stays on the timeline',\r\n    lgStep: 'Step order: equal slots · waits take no width',\r\n    stepClock: (i, n) => `Step ${i}/${n}`,\r\n    fltFail: 'Failures/retries only', allTools: 'All tools', searchPh: 'Search commands & results…',\r\n    fltCount: (hit, total) => `${hit} / ${total} steps match`,\r\n    anchorBtn: '🔗 Add anchor', anchorTitle: 'Click one node in each of any two lanes to pin a comparison line; click a pinned line to delete it',\r\n    anchorFirst: 'Click the first node… (press again to cancel)', anchorSecond: 'Now click a node in another session…',\r\n    anchorDel: 'Click to delete this anchor',\r\n    invBtn: '📋 Detour inventory', invTitle: 'Per-turn tally of each lane’s detours', invHeader: 'Detour inventory (by turn)',\r\n    expSvgTitle: 'Export the current view as SVG', expPngTitle: 'Export the current view as PNG (2x)',\r\n    closeEsc: 'Close (Esc)', close: 'Close',\r\n    laneCur: 'Current session', laneN: i => `Session ${i}`,\r\n    vError: 'Failed ✗', vDead: 'No result ·', vRetry: 'Blind retry ↻', vOk: 'OK', vAnswer: 'Answer',\r\n    lgMain: m => `Main path${m ? ' (' + m + ')' : ''}`,\r\n    lgMainN: (i, m) => `Session ${i} main path${m ? ' (' + m + ')' : ''}`,\r\n    lgOut: 'Outbound exploration', lgOutTitle: 'Exploration leaving a branch point',\r\n    lgBack: 'Return backtrack', lgBackTitle: 'Backtrack to the branch point after a failure',\r\n    lgAnswer: 'Final answer', lgIdle: '⏸ idle collapsed',\r\n    lgAlign: 'Turn alignment', lgAlignTitle: 'Answer nodes connected per turn; labels show per-turn time (inter-turn waits excluded)',\r\n    lgAnchor: 'Manual anchor', lgAnchorTitle: '🔗 add · click a line to delete',\r\n    lgSameTask: n => `⛓ Same task ×${n} — compare kit enabled`,\r\n    lgSameTaskTitle: 'Every file opens with the same first user message: treated as runs of one task',\r\n    lgDiffTask: '≠ Different tasks — side-by-side only (alignment/inventory off)',\r\n    lgDiffTaskTitle: 'First user messages differ; per-turn alignment is meaningless across different tasks',\r\n    lgNoFirstUser: '≠ Same-task check impossible (a file has no first user message) — side-by-side only',\r\n    lgNoFirstUserTitle: 'Same-task detection needs each file\\'s first user message; without it the compare kit (alignment/anchors/inventory) stays off',\r\n    modelUnknown: 'unknown model', modelNoHeader: '(model unknown: earlier history not loaded)', modelNone: '(unknown model)',\r\n    laneInfo: (turns, st) => `${turns > 1 ? turns + ' turns · ' : ''}${st.steps} steps (main ${st.main} / detours ${st.detours}) · ${st.tools} tool calls · ${laneTokLabel(st)} · total ${fmtT(st.T)}`,\r\n    preWindow: n => ` · ⏮ ${n} earlier steps not loaded`,\r\n    turnLabel: n => `Turn ${n}`,\r\n    alignLabel: (turn, a, b, d) => `Turn ${turn} time: 1st ${a} ↔ 2nd ${b} (Δ${d})`,\r\n    alignDet: (a, b) => ` · detours ${a}↔${b}`,\r\n    alignLabelN: (turn, list) => `Turn ${turn} time: ${list}`,\r\n    rzTok: n => 'reasoning ' + n.toLocaleString() + ' tok', rzSeg: n => 'reasoning ' + n.toLocaleString() + ' chunks (no token usage in log)',\r\n    outTok: n => 'output ' + n.toLocaleString() + ' tok',\r\n    statsCard: st => `main ${st.main} + detours ${st.detours} = ${st.steps} steps · ${st.tools} tool calls · ${laneTokLabel(st)} · total <b>${fmtT(st.T)}</b>`,\r\n    invTurnCol: 'Turn', invLaneCol: i => `Session ${i} detours`, invDiffCol: 'Delta', invTotal: 'Total',\r\n    invSteps: n => `${n} steps`, invNone: 'No detours on either side', invEven: '≈ even',\r\n    invMore: (i, d) => `Session ${i} spent ${d} more`,\r\n    invHint: 'Click a row: zoom to that turn and keep only its detours (everything else dims); click the same row again to cancel. Detour times are wall-clock; ✗ failed · ↻ blind retry · · no result.',\r\n    tracksBtn: '📊 Tracks', tracksTitle: 'Show/hide the data tracks under each lane (tool calls · token pulse · context pressure)', agHeader: 'Agent graph',\r\n    trkTools: 'Tool calls', trkTok: 'Token pulse', trkCtx: 'Context pressure',\r\n    catNames: { read: 'read', search: 'search', shell: 'shell', edit: 'edit', other: 'other' },\r\n    trkToolsCap: n => `${n} total`,\r\n    trkTokCap: (i, o, c) => `in peak ${fmtTok(i)} · out peak ${fmtTok(o)}${c > 0 ? ' (cache backdrop peak ' + fmtTok(c) + ')' : ''}`,\r\n    trkCtxCapPct: (p, w) => `peak ${p}% (window ${fmtTok(w)})`,\r\n    trkCtxCapAbs: n => `peak ${fmtTok(n)} tok (model window unknown or stale, absolute)`,\r\n    trkCtxWinSwitch: ws => `, window switched mid-session: ${ws.map(fmtTok).join(' → ')}`,\r\n    trkCtxStale: n => `; ${n} sample${n > 1 ? 's' : ''} skipped (the request exceeded the window its provider declared)`,\r\n    ctxDropTip: (a, b, p) => `Context compaction: ${a.toLocaleString()} → ${b.toLocaleString()} tok (−${p}%)`,\r\n    msDur: 'Total', msCalls: (s, t) => `${s} steps · ${t} calls`, msSubCalls: n => ` · ${n} more in subagents`, msPeak: 'Peak context',\r\n    subHidden: n => ` · ${n} more subagent${n > 1 ? 's' : ''} not expanded`,\r\n    msTok: (i, o) => [i ? `in ${i}` : '', o ? `out ${o}` : ''].filter(Boolean).join(' · '),\r\n    clusterTip: n => `${n} detours here — click to zoom in`,\r\n    tokCache: 'cached input', tokIn: 'uncached input', tokRz: 'reasoning', tokOutVis: 'visible output', tokTotal: 'total',\r\n    ctxTipPct: (v, p) => `context ${v.toLocaleString()} tok · ${p}% of window`,\r\n    ctxTipAbs: v => `context ${v.toLocaleString()} tok (window unknown)`,\r\n    cardFail: 'Tool failures & recovery', cardTime: 'Time spent', cardCtx: 'Context pressure',\r\n    cardFailBody: (f, tot, tool, k) => `${f} failed / ${tot} calls${tool ? `; most-failed ${tool} (×${k})` : ''}`,\r\n    cardFailRec: (rec, f, w) => `${rec}/${f} recovered within ${w}s`,\r\n    cardFailNone: 'No failed calls',\r\n    cardFailRate: p => `failure rate ${p}%`,\r\n    cardFailEvt: n => `${n} request-level failures (model retries / terminal errors, outside tool stats)`,\r\n    cardTimeBody: (tool, d) => `longest call ${tool} · ${d}`,\r\n    cardTimeShare: p => `tools took ${p}% of active time (idle excluded)`,\r\n    cardCtxPct: (v, p) => `max context ${v.toLocaleString()} tok · peak ${p}%`,\r\n    cardCtxOver: th => `crossed the ${th}% threshold`,\r\n    cardCtxUnder: 'within the safe zone',\r\n    cardCtxAbs: v => `max context ${v.toLocaleString()} tok (model window unknown)`,\r\n    cardCtxNone: 'No token usage in this log',\r\n    mtTool: 'Tool', mtCalls: 'Calls', mtOk: 'OK', mtErr: 'Failed', mtDead: 'No result', mtRetry: 'Blind retry', mtRate: 'Success',\r\n    mtP50: 'P50', mtP95: 'P95', mtMax: 'Max', mtSum: 'Total',\r\n    anaMatrix: 'Tool result matrix', anaDur: 'Duration percentiles (per tool)', anaChains: 'Failure recovery chains',\r\n    chainsNone: 'No failed calls in this session',\r\n    chainTag: { identical: 'identical retry', strategy: 'changed args', switch: 'switched tool', none: 'not recovered' },\r\n    chainRec: s => `back to success after ${fmtT(s)}`, chainRecSlow: s => `back to success only after ${fmtT(s)}`, chainNoRec: 'no successful call afterwards',\r\n    anaChainHint: 'Recovered = any tool succeeds again after the failure; the tag reflects what the very next call did (120s window counts as \"recovered\"). Chains cover failures (✗) only; no-result (·) and blind-retry (↻) calls count in their own matrix columns, not here — a blind retry is never recovery evidence either. Click a row to zoom to that failure and open its details.',\r\n    agMain: 'Main agent', agSubNone: 'No subagent tasks in this session',\r\n    agTok: n => `${fmtTok(n)} tok`, agTokNone: '(no token usage in log)',\r\n    agCalls: n => `${n} tool calls`, agRunningTag: 'running',\r\n    agHint: 'Node size = tokens consumed by that agent (input+cache+output); edge width = tool call count. Click a subagent node to jump to its span on the timeline.',\r\n    ocHeader: 'Outcome & evidence',\r\n    ocOverall: { done: 'Completed', partial: 'Partial', unverified: 'Unverified' },\r\n    ocCell: { task: 'Task', test: 'Tests', build: 'Build', lint: 'Lint', artifacts: 'Artifacts', human: 'Human check' },\r\n    ocTaskS: { done: 'finished', failed: 'not finished', noAnswer: 'no final answer', unfinished: 'unfinished', running: 'running' },\r\n    ocTask: {\r\n      done: (turn, reason) => `turn ${turn} ended normally` + (reason !== 'completed' ? ` (end reason: ${reason})` : ''),\r\n      failed: (turn, reason) => `turn ${turn} ended with ${reason}`,\r\n      noAnswer: turn => `turn ${turn} ended, but its last step is not an answer`,\r\n      unfinished: turn => turn != null ? `turn ${turn} has no end event (session not wrapped up, or log not fully loaded)` : 'no turns at all',\r\n      running: turn => `turn ${turn} still running`,\r\n    },\r\n    ocPass: 'passed', ocFail: 'last run failed', ocNotRun: 'not run',\r\n    ocRuns: (runs, cmds) => `${runs} runs · ${cmds} commands`,\r\n    ocFailedCmds: n => `, ${n} earlier command${n > 1 ? 's' : ''} failed on their last run`,\r\n    ocExit: code => `exit code ${code}`,\r\n    ocBgUnresolved: n => `background job without an exit code ×${n}`,\r\n    ocArtifactsN: n => `${n} files`, ocArtifactsNone: 'no files written or edited',\r\n    ocWrites: (w, f) => `${w} successful writes${f > 0 ? ` · ${f} failed` : ''}`,\r\n    ocPathsToggle: 'file list',\r\n    ocHumanYes: 'user responded', ocHumanNo: 'no user message after the answer', ocHumanNA: 'no final answer to respond to',\r\n    ocSummary: {\r\n      done: (ran, missing) => `last turn ended normally; ${ran} passed` + (missing ? `; ${missing} not run` : ''),\r\n      partial: reasons => reasons.join('; '),\r\n      unverified: 'no tests, build or lint were run — the result is unverified',\r\n    },\r\n    ocReason: { task: 'the task did not finish normally', test: 'tests failed on their last run', build: 'the build failed on its last run', lint: 'lint failed on its last run' },\r\n    ocHint: 'Method: tests/build/lint are recognized by command-position regexes (JS/TS, Python, Rust, Go, Swift in this first cut; an npm/pnpm/yarn `check` script counts as tests); one command can count for several kinds. Passed = the call carried no error flag and the last line of its output has no non-zero exit code; a background job counts by the exit code on its later job_output last line, and is left out (and noted) when none arrives; each category is judged by its last run, with earlier commands that failed on their last run noted in small print. Artifacts = files touched by successful write/edit calls, deduplicated. Task done = the last turn/end is not error/aborted/interrupted/blocked and the last step is an answer. Human check only asks whether a human message followed the final answer — content is never interpreted. \"Unverified\" is neutral, not a failure. Click the tests/build/lint cell to locate the step of the last run and open that step\\'s details.',\r\n    ocCode: n => `Code-mode session (run_code ×${n}): the real tool calls dispatched inside the script are not recognized yet; the cells above count direct calls only.`,\r\n    anaSignals: 'Behavior signals',\r\n    sigNone: 'No signal fired in this session',\r\n    sigSev: { high: 'high', medium: 'medium', low: 'low', info: 'info' },\r\n    sigName: { mechanicalRetry: 'identical retry after failure', repeat: 'same-turn repeats', loop: 'loop', toolFail: 'tool failures', slowCall: 'slow calls', concentration: 'tool concentration', ctxJump: 'context jump', ctxDrop: 'context drop', ctxPeak: 'context peak', compaction: 'compaction', todoStale: 'stale todo', adaptiveRecovery: 'adaptive recovery' },\r\n    sigCalls: n => `${n} calls`,\r\n    sigHint: 'Thresholds calibrated on 202 local sessions (set 2026-09-06, re-run 2026-09-07 after fixing the calibration script; \"medium\" lands in the worst 15–20% of sessions, \"high\" in the worst 3–5%), constants in ANALYSIS_RULES.SIGNALS in verdict.js. Signals count independently: a loop and same-turn repeats, or identical retries and tool failures, may point at the same calls — each states its own fact; tool failures and adaptive recovery use the maze verdict (error flag plus failure signatures in the output), wider than the error flag alone. Argument signatures are cut at 300 characters, so longer commands compare on their first 300. In this version code-mode sessions count only the outer run_code calls; inner dispatches are not expanded, so their numbers are not directly comparable with the calibration set\\'s code-mode figures. Context use is converted with the window of the model in use at each request (uploaded logs read the request/context value; the live tab only lacks the host-reported value and looks the per-request model up in the table). Click a row to dim everything else and locate the first call of that stretch; click it again or press Esc to clear — this stacks with the failures-only and other filters.',\r\n\r\n    subPrefix: 'Subagent ', subBranch: 'Subagent branch', detBranch: 'Exploration detour',\r\n    evtRetry: 'Request retry', evtTurnError: 'Request failed for good',\r\n    mainStep: 'Main-path step', finalAnswer: 'Final answer', rejected: ' (rejected)',\r\n    whyLabel: 'Rationale: ', whyShort: 'Verdict: ',\r\n    spanTo: (a, b) => `Span ${a} → ${b}`, durP: d => ` (${d}s)`,\r\n    subSpawn: (n, live) => `⤴ Subagent task spawned from main-path S${n}${live ? ', still running' : '; result merges back on completion'}`,\r\n    outCurve: (n, a, b) => `Outbound curve forks from branch point S${n} (x position), grew ${a} → ${b}`,\r\n    deadReturn: n => `↩ Dead end — backtracked to branch point (S${n})`,\r\n    deadReturnPanel: n => `↩ Dead end — left branch point S${n} and backtracked`,\r\n    branchOrigin: n => `⦿ Branch origin: ${n} detours left and returned here`,\r\n    resultLabel: 'Result: ', rzExcerpt: 'Reasoning excerpt: ', rzExcerptTitle: 'Reasoning excerpt',\r\n    parallelCall: 'parallel call', running: 'running', noArgs: '(no arguments)',\r\n    took: d => `took ${d}s`, turnSuffix: n => ` · turn ${n}`,\r\n    jumpBtn: '↗ Locate this step in the chat', copyCmd: 'Copy command', copyRes: 'Copy result',\r\n    copied: 'Copied', copyFail: 'Copy failed', resultHead: 'Result',\r\n    chars5000: 'first 5000 chars', charsN: n => `${n} chars`,\r\n    ptFail: ' · ✗ failed', ptRetry: ' · ↻ blind retry',\r\n    errParse: m => 'Parse failed: ' + m,\r\n    errNotJsonl: 'Not valid JSONL (one JSON object per line)',\r\n    errNoSteps: 'No parseable steps (missing step/start events?)',\r\n    errMax: 'At most 5 session logs',\r\n    errReadFile: (name, m) => `Failed to read ${name} (${m})`,\r\n    errZstd: 'This browser cannot decompress zstd; run `zstd -d` in a terminal first, then upload the .jsonl',\r\n    errUrl: (p, m) => `URL load failed: ${p} (${m})`,\r\n    errPngCanvas: 'PNG export failed: canvas produced no data', errPngRaster: 'PNG export failed: SVG rasterization failed',\r\n    why: {\r\n      errFlag: () => 'Tool returned an error flag (isError)',\r\n      errStrong: p => `Output matches failure signature “${p[0]}”`,\r\n      errWeak: p => `Output head matches failure signature “${p[0]}”`,\r\n      writeOk: () => 'Write-class tool: success unless an error is flagged',\r\n      searchEmpty: () => 'Search returned nothing — no result',\r\n      searchNoHit: () => 'Search output starts with a no-match marker — no result',\r\n      searchOk: () => 'Search returned content',\r\n      exitNoOut: () => 'Exited cleanly with no output — no result',\r\n      exitOk: () => 'Exited cleanly with output',\r\n      retryCtx: p => `Inside a consecutive retry cluster (same operation ×${p[0]})`,\r\n      retryCluster: p => `Same operation retried ${p[0]} times in a row (${p[1]} failed) — blind retry`,\r\n      noTools: () => 'No tool calls; produced the answer',\r\n      pendingTools: () => 'Tool results pending; kept on the main path for now',\r\n      child: p => `Subagent “${p[0]}” · ${p[1]} steps · ${p[2]} tool calls${p[3] === 1 ? ' · running' : p[3] === 2 ? ' · ended with an error' : ''}`,\r\n      llmRetry: p => `Request failed — retry ${p[0]}/${p[1]} ${p[4] ? 'was cancelled (no more waiting)' : `scheduled after a ${p[2]}s backoff`}; cause: ${p[3]}`,\r\n      turnError: p => `Request failed for good, no more retries${p[1] ? ` (${p[1]})` : ''}: ${p[0]}`,\r\n      sigMechanical: p => `same tool with the same arguments retried ${p[0]} times right after a failure`,\r\n      sigRepeat: p => `same tool with the same arguments repeated ${p[0]} times within a turn, ${p[1]}% of all calls${p[2] ? ` (${p[2]} of them repeated reads)` : ''}`,\r\n      sigLoop: p => `a 1–3 call sequence repeated 3 times in a row: ${p[0]} loops, ${p[1]} steps`,\r\n      sigFail: p => `${p[0]} failed / ${p[1]} calls, failure rate ${p[2]}%`,\r\n      sigSlow: p => `${p[0]} calls over 120 s, longest ${p[1]} s (${p[2]})`,\r\n      sigHhi: p => `Herfindahl index ${p[0]}, ${p[1]} takes ${p[2]}%`,\r\n      sigCtxUp: p => `context use rose ≥20 points between consecutive requests ${p[0]} times, first ${p[1]}% → ${p[2]}%`,\r\n      sigCtxDown: p => `context use fell ≥20 points between consecutive requests ${p[0]} times, first ${p[1]}% → ${p[2]}%${p[3] ? `, ${p[3]} of them at a compaction event` : ''}`,\r\n      sigCtxPeak: p => `peak context ${p[0]}% of the window (${fmtTok(p[1])})`,\r\n      sigCompaction: p => `context compacted ${p[0]} times${p[1] ? `, tool results pruned ${p[1]} times` : ''}`,\r\n      sigTodo: p => `todo-freshness-guard reminded ${p[0]} times`,\r\n      sigAdaptive: p => `after a failure, same target with changed arguments or another tool succeeded ${p[0]} times`,\r\n    },\r\n  },\r\n}\r\nlet LANG = typeof navigator !== 'undefined' && /^zh\\b/i.test(navigator.language ?? '') ? 'zh' : 'en'\r\nconst tr = k => I18N[LANG][k] ?? I18N.zh[k] ?? k\r\n\r\n/** 结构化判定依据 {k,p}（可带 why2 附加簇上下文）→ 当前语言文案；老字符串原样透传。 */\r\nfunction whyText(why, why2){\r\n  const one = w => {\r\n    if (w == null) return ''\r\n    if (typeof w === 'string') return w\r\n    const f = I18N[LANG].why[w.k] ?? I18N.zh.why[w.k]\r\n    return f ? f(w.p ?? []) : w.k\r\n  }\r\n  const a = one(why), b = one(why2)\r\n  return b ? a + (LANG === 'zh' ? '；' : '; ') + b : a\r\n}\r\n\r\n/** 节点显示标签：子代理节点合成前缀，其余用自带标签或 S<step>。 */\r\nfunction nodeLabel(n){\r\n  if (n.sub) return tr('subPrefix') + (n.label ?? '')\r\n  return n.label ?? ('S' + n.step)\r\n}\r\n\r\n/** 节点类别文案：请求级失败标记有专属类别，其余按主干/子代理/支路。 */\r\nfunction nodeKindLabel(n, isMain){\r\n  if (n.evt) return tr(n.evt === 'retry' ? 'evtRetry' : 'evtTurnError')\r\n  if (isMain) return n.v === 'answer' ? tr('finalAnswer') : tr('mainStep')\r\n  return n.sub ? tr('subBranch') : tr('detBranch')\r\n}\r\n\r\n/** 静态界面文案重写：boot 与每次语言切换时调用（动态 SVG/面板由重建覆盖）。 */\r\nfunction applyStatic(){\r\n  document.documentElement.lang = LANG === 'zh' ? 'zh-CN' : 'en'\r\n  document.title = tr('title')\r\n  document.querySelector('h1').textContent = tr('title')\r\n  document.querySelector('.sub').textContent = tr('sub')\r\n  renderDrop()\r\n  updatePlayBtn()\r\n  const fit = document.getElementById('btnFit')\r\n  fit.textContent = tr('fit'); fit.title = tr('fitTitle')\r\n  updateZoomHint()\r\n  document.getElementById('modeLab').textContent = tr('modeLab')\r\n  document.getElementById('btnModeTime').textContent = tr('modeTime')\r\n  document.getElementById('btnModeStep').textContent = tr('modeStep')\r\n  updateModeButtons()\r\n  document.getElementById('fltFailTxt').textContent = tr('fltFail')\r\n  const sel0 = document.getElementById('fltToolSel').options[0]\r\n  if (sel0) sel0.textContent = tr('allTools')\r\n  document.getElementById('fltQIn').placeholder = tr('searchPh')\r\n  const ba = document.getElementById('btnAnchor')\r\n  ba.title = tr('anchorTitle')\r\n  ba.textContent = anchorPick ? (anchorPick.first ? tr('anchorSecond') : tr('anchorFirst')) : tr('anchorBtn')\r\n  const bi = document.getElementById('btnInv')\r\n  bi.textContent = tr('invBtn'); bi.title = tr('invTitle')\r\n  const bt = document.getElementById('btnTracks')\r\n  bt.textContent = tr('tracksBtn'); bt.title = tr('tracksTitle')\r\n  document.getElementById('btnExpSvg').title = tr('expSvgTitle')\r\n  document.getElementById('btnExpPng').title = tr('expPngTitle')\r\n  document.getElementById('panelClose').title = tr('closeEsc')\r\n  document.getElementById('invClose').title = tr('close')\r\n  document.getElementById('invTitle').textContent = tr('invHeader')\r\n}\r\n\r\n/** 上传入口文案随状态走：出数据后收成一颗添加按钮，不再重复整句上传指引。 */\r\nfunction renderDrop(){\r\n  document.getElementById('drop').innerHTML =\r\n    document.body.classList.contains('hasdata') ? tr('dropCompact') : tr('dropHtml')\r\n}\r\n\r\n/** 播放按钮按当前播放状态取文案（切语言与各处状态翻转共用）。 */\r\nfunction updatePlayBtn(){\r\n  const b = document.getElementById('btnPlay')\r\n  b.textContent = playing ? tr('pause') : (playEnded ? tr('replay') : tr('play'))\r\n}\r\n\r\n/** 语言切换入口：宿主消息或独立场景调用；重写静态文案并全量重建数据视图。 */\r\nfunction setLang(lang){\r\n  lang = lang === 'zh' ? 'zh' : 'en'\r\n  if (lang === LANG) return\r\n  LANG = lang\r\n  applyStatic()\r\n  if (DATA){\r\n    renderLegend()\r\n    renderStats()\r\n    renderMetaStrip()\r\n    refreshFltTools()\r\n    if (invPanelEl.classList.contains('show')) renderInventory()\r\n    renderAnalysis()\r\n    applyFilter()\r\n    queueBuild()\r\n  }\r\n}\r\n\r\n/* ============================ 解析：JSONL → lanes ============================ */\r\nfunction tOf(e){ return e.time ?? e.time0 ?? e.createdAt }\r\n\r\n/** Format seconds for axis/stat labels: 49252 → \"13.7h\", 340 → \"6m\", 42.5 → \"42.5s\". */\r\nfunction fmtT(t){\r\n  if (t >= 3600) return (t / 3600).toFixed(t >= 36000 ? 0 : 1) + 'h'\r\n  if (t >= 120) return Math.round(t / 60) + 'm'\r\n  return (Math.round(t * 10) / 10) + 's'\r\n}\r\n\r\n/** Token 量的紧凑格式：236793 → \"237K\"，2958682 → \"3.0M\"。 */\r\nfunction fmtTok(n){\r\n  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M'\r\n  if (n >= 1000) return Math.round(n / 1000) + 'K'\r\n  return String(n)\r\n}\r\n\r\n/** 步级推理量标签：有 usage 真值用 token，否则诚实按流式段数计（旧标签把段数冒充 token）。 */\r\nfunction rzLabel(n){\r\n  return n.rzTok != null ? tr('rzTok')(n.rzTok) : tr('rzSeg')(n.rz)\r\n}\r\n\r\n/** 泳道级推理/输出量标签，同上口径。 */\r\nfunction laneTokLabel(st){\r\n  if (st.rzTok == null && st.outTok == null) return tr('rzSeg')(st.rz)\r\n  const parts = []\r\n  if (st.outTok != null) parts.push(tr('outTok')(st.outTok))\r\n  if (st.rzTok != null) parts.push(tr('rzTok')(st.rzTok))\r\n  return parts.join(' · ')\r\n}\r\n\r\n/** Axis tick interval keeping ≤50 gridlines for any span (sub-minute steps serve zoomed-in windows). */\r\nfunction tickStep(T){\r\n  for (const s of [1, 2, 5, 10, 30, 60, 120, 300, 600, 1800, 3600, 7200, 14400, 43200]){\r\n    if (T / s <= 50) return s\r\n  }\r\n  return 86400\r\n}\r\n\r\n/** True if any nested tool-result block carries isError (session log v2 nests it per block). */\r\nfunction hasErrorFlag(x){\r\n  if (Array.isArray(x)) return x.some(hasErrorFlag)\r\n  if (x && typeof x === 'object'){\r\n    if (x.isError === true) return true\r\n    return Object.values(x).some(hasErrorFlag)\r\n  }\r\n  return false\r\n}\r\n\r\nfunction resultText(d){\r\n  const out = []\r\n  const walk = x => {\r\n    if (Array.isArray(x)){ x.forEach(walk); return }\r\n    if (x && typeof x === 'object'){\r\n      if (x.type === 'text') out.push(x.text ?? '')\r\n      else Object.values(x).forEach(walk)\r\n    }\r\n  }\r\n  walk(d.message ?? d)\r\n  return out.join('')\r\n}\r\n\r\nfunction argSummary(argumentsRaw){\r\n  let a\r\n  try { a = JSON.parse(argumentsRaw) } catch { return String(argumentsRaw ?? '') }\r\n  if (a && typeof a === 'object'){\r\n    if (typeof a.command === 'string') return a.command\r\n    if (typeof a.file_path === 'string') return a.file_path\r\n    if (typeof a.pattern === 'string'){\r\n      let s = 'pattern=' + a.pattern\r\n      if (a.path) s += ' path=' + a.path\r\n      return s\r\n    }\r\n    if (typeof a.query === 'string') return a.query\r\n    return JSON.stringify(a)\r\n  }\r\n  return JSON.stringify(a)\r\n}\r\n\r\n/** One session log → rows of steps with tool events, verdicts, reasoning stats. */\r\nfunction buildLane(text){\r\n  const evs = []\r\n  for (const line of text.split(/\\r?\\n/)){\r\n    const l = line.trim()\r\n    if (!l) continue\r\n    try { evs.push(JSON.parse(l)) } catch { /* skip malformed lines */ }\r\n  }\r\n  if (evs.length === 0) throw new Error(tr('errNotJsonl'))\r\n  const first = evs.find(e => e.type === 'user/message')\r\n  const t0 = first !== undefined ? tOf(first) : tOf(evs[0])\r\n  const rows = []\r\n  const rowByStep = new Map()\r\n  const turnEnds = []   // 结果与证据块：每轮以什么原因收尾（turn/end 的 reason.kind）\r\n  const userMsgs = []   // 结果与证据块：真人消息的时刻（source.kind = user；指令文件/插件注入/子代理回报不算）\r\n  // 行为信号块的原料：压缩事件（start 的时刻 + prune/summary 次数）、待办陈旧提醒次数、上下文窗口真值\r\n  const compaction = { starts: [], prunes: 0, summaries: 0, ends: 0 }\r\n  let todoReminders = 0\r\n  let ctxWindow = null\r\n  let curWin = null   // 当前生效的上下文窗口（最近一条 request/context）\r\n  let firstWin = null // 第一条 request/context 的窗口：更早的样本用它兜底（评审 P2-6）\r\n  let cur = null\r\n  const pending = []\r\n  for (const e of evs){\r\n    const t = e.type\r\n    const d = e.data ?? {}\r\n    const tm = (tOf(e) - t0) / 1000\r\n    if (t === 'user/message'){\r\n      const sk = d.source?.kind\r\n      if (sk === undefined || sk === 'user') userMsgs.push({ s: Math.round(tm * 10) / 10 })\r\n      else if (isTodoReminderSource(d.source)) todoReminders += 1\r\n    } else if (t === 'compaction/start'){\r\n      compaction.starts.push(Math.round(tm * 10) / 10)\r\n    } else if (t === 'compaction/prune'){\r\n      compaction.prunes += 1\r\n    } else if (t === 'compaction/summary'){\r\n      compaction.summaries += 1\r\n    } else if (t === 'compaction/end'){\r\n      compaction.ends += 1\r\n    } else if (t === 'request/context'){\r\n      // 一场会话可能切模型出现多条：宿主报的真值优先，没有再查模型表；之后每步的 usage 按「当时」的窗口换算\r\n      //（吴昊 2026-09-07 拍板）。lane.ctxWindow 留最后一条作没有逐步窗口时的退路。\r\n      const w = typeof d.contextWindow === 'number' && d.contextWindow > 0 ? d.contextWindow : contextWindowFor(d.model)\r\n      if (w != null){ ctxWindow = w; curWin = w; if (firstWin == null) firstWin = w }\r\n    } else if (t === 'step/start'){\r\n      // step numbers restart every turn; qualify with the turn so identity stays unique\r\n      cur = { step: d.turn != null ? d.turn + '·' + d.step : d.step, turn: d.turn, s: tm, e: tm, events: [], rz: 0, rzTxt: '', rzTok: null, outTok: null, inTok: null, cacheTok: null }\r\n      rows.push(cur)\r\n      rowByStep.set(cur.step, cur)\r\n    } else if (t === 'assistant/message' && d.usage && typeof d.usage === 'object'){\r\n      // 真实 token 用量：assistant/message 自带 turn/step 归属（每步一条，产出量防御性累加）。\r\n      // inputTokens 是未命中缓存的输入，cacheReadTokens 是缓存命中——上下文总量 = 两者之和\r\n      //（2026-08-25 用真实日志验证：cacheReadTokens 随会话单调增长，inputTokens 只有增量波动）。\r\n      // 口径分两类：推理/输出是「流量」，一步多条请求时累加；输入/缓存是「每次请求的上下文\r\n      // 快照」，累加会虚增上下文压力——取最后一条（与实时链路的覆盖语义一致）。\r\n      const row = rowByStep.get(d.turn != null ? d.turn + '·' + d.step : d.step)\r\n      if (row){\r\n        if (typeof d.usage.reasoningTokens === 'number') row.rzTok = (row.rzTok ?? 0) + d.usage.reasoningTokens\r\n        if (typeof d.usage.outputTokens === 'number') row.outTok = (row.outTok ?? 0) + d.usage.outputTokens\r\n        if (typeof d.usage.inputTokens === 'number') row.inTok = d.usage.inputTokens\r\n        if (typeof d.usage.cacheReadTokens === 'number') row.cacheTok = d.usage.cacheReadTokens\r\n        if (curWin != null) row.ctxWin = curWin\r\n      }\r\n    } else if (t === 'step/end' && cur !== null){\r\n      cur.e = tm\r\n    } else if (t === 'reasoning-chunks' && cur !== null){\r\n      const texts = d.texts ?? []\r\n      cur.rz += texts.length\r\n      cur.rzTxt += texts.join('')\r\n    } else if (t === 'tool/call' && cur !== null){\r\n      const ev = { k: 't', name: d.name ?? '?', s: tm, e: tm, args: argSummary(d.arguments), callId: d.callId }\r\n      cur.events.push(ev)\r\n      pending.push(ev)\r\n    } else if (t === 'tool/result' && pending.length > 0){\r\n      const ev = pending.shift()\r\n      ev.e = tm\r\n      const raw = resultText(d)\r\n      // 退出码在压空白前从原文**末行**读（dsh 把 [exit code: N] 追加在末尾）；结果与证据块据此判验证命令通过与否\r\n      ev.exit = exitCodeOf(raw)\r\n      ev.res = raw.replace(/\\s+/g, ' ').trim()\r\n      ev.err = d.isError === true || hasErrorFlag(d)\r\n    } else if (t === 'llm/retry'){\r\n      // 请求失败后的重试排期：失败的那次请求没有 assistant 输出，不画就是纯空白。\r\n      // 伪行进 rows（时间序保持），条长 = 退避等待；判定在 buildData 里定死为 error。\r\n      // 用户中途按停止会取消重试（retryState='cancelled'）——退避没真等完，画成时间点不虚报等待。\r\n      const cancelled = d.retryState === 'cancelled'\r\n      const delay = cancelled ? 0 : (d.delayMs ?? 0) / 1000\r\n      rows.push({ step: 'r' + rows.length, turn: d.turn, s: tm, e: tm + delay, events: [], rz: 0, rzTxt: '', rzTok: null, outTok: null,\r\n        evt: 'retry', label: '↻' + (d.retry ?? ''),\r\n        why: { k: 'llmRetry', p: [d.retry ?? '?', d.mode === 'always' ? '∞' : (d.maxRetries ?? '?'), Math.round((d.delayMs ?? 0) / 100) / 10, (d.failure?.message ?? '') + (d.failure?.code ? ' [' + d.failure.code + ']' : ''), cancelled ? 1 : 0] } })\r\n    } else if (t === 'turn/end'){\r\n      turnEnds.push({ turn: d.turn, kind: d.reason?.kind ?? 'unknown', s: Math.round(tm * 10) / 10 })\r\n      if (d.reason?.kind === 'error'){\r\n        // 终局失败（无再重试）：同样没有输出承载，画成时间点标记。\r\n        rows.push({ step: 'e' + rows.length, turn: d.turn, s: tm, e: tm, events: [], rz: 0, rzTxt: '', rzTok: null, outTok: null,\r\n          evt: 'turnError', label: '✗',\r\n          why: { k: 'turnError', p: [d.reason.error?.message ?? '', d.reason.error?.code ?? ''] } })\r\n      }\r\n    }\r\n  }\r\n  const modelHeader = evs.find(e => e.type === 'request/header')\r\n  const model = modelHeader?.data?.header?.config?.model ?? null\r\n  // 同任务识别的指纹：首条用户消息的文本（空白归一）。\r\n  const firstUserText = first !== undefined ? resultText(first.data ?? {}).replace(/\\s+/g, ' ').trim() : ''\r\n  for (const r of rows){\r\n    if (r.ctxWin == null && firstWin != null && (r.inTok != null || r.cacheTok != null)) r.ctxWin = firstWin\r\n    const rz = r.rzTxt.replace(/\\s+/g, ' ').trim()\r\n    r.rzTxt = rz.slice(0, 240)\r\n    r.rzTxtFull = rz.slice(0, 2000)\r\n    for (const ev of r.events){\r\n      ev.dur = Math.round((ev.e - ev.s) * 10) / 10\r\n      ev.s = Math.round(ev.s * 10) / 10\r\n      ev.e = Math.round(ev.e * 10) / 10\r\n      const full = ev.res ?? ''\r\n      // 判定在截断前的全文上做（与实时链路同口径，见 verdict.js 的契约）\r\n      const tv = toolVerdict({ name: ev.name, res: full, err: ev.err })\r\n      ev.v = tv.v\r\n      ev.why = tv.why\r\n      // 380 chars feed the hover tooltip; the pinned detail panel reads the ~5KB full text.\r\n      ev.resFull = full.slice(0, 5000)\r\n      ev.res = full.slice(0, 380)\r\n    }\r\n    r.s = Math.round(r.s * 10) / 10\r\n    r.e = Math.round(r.e * 10) / 10\r\n  }\r\n  return { rows, model, firstUser: firstUserText, turnEnds, userMsgs, compaction, todoReminders, ctxWindow, title: model ?? (rows.length ? 'Session' : '?') }\r\n}\r\n\r\n/* 判定逻辑（toolVerdict/stepVerdict/markRetryClusters/VERDICT_RULES/SEV）构建期\r\n   自 verdict.js 注入——与 live-data.ts 共用同一份真相源，改判定请改 verdict.js。 */\r\n/**\r\n * 迷宫判定的唯一真相源：单步判定（成功/失败/扑空）+ 行为学盲目重试簇标注。\r\n * live-data.ts 正常 import 本模块；maze-upload.html 在构建期由 tsdown 把本文件\r\n * 剥掉 export 前缀后注入页面脚本的 VERDICT 占位符——改这里即同时改两条链路。\r\n * 类型声明在 verdict.d.ts（手写，改导出时同步）。\r\n *\r\n * 判定依据（why/why2）是结构化键值 { k, p }，不含任何语言的成品文案——展示端\r\n * （maze-upload.html 的 whyText）按当前界面语言渲染，切语言即时生效。\r\n *\r\n * 阈值与分类按 2026-08-19 三个真实会话（338 次工具调用）校准拍定，依据见工作区\r\n * PROPOSAL-trace-compare-verdict.md；VERDICT_RULES 各参数可调，改后重跑校准脚本核对。\r\n */\r\n\r\nconst VERDICT_RULES = {\r\n  /**\r\n   * 强失败特征（扫开头 + 末尾两个窗口）：包装器/运行时的硬标记。真失败的标记要么在\r\n   * 短输出里（命令直接死掉），要么贴着末尾（stderr 段是包装器追加在最后的）；而转储/\r\n   * 引用别的日志时（如会话分析会话），这些标记悬在长文本中部，两个窗口都够不着。\r\n   * 刻意不含项目特定话术（如 \"No such container\"），那类失败靠 [status=Failed] / __EXIT__ 兜住。\r\n   */\r\n  ERROR_PATTERNS_STRONG: /\\[stderr\\].*(Error|Traceback|File \")|\\[status=Failed\\]|__EXIT__=[1-9]/i,\r\n  /**\r\n   * 弱失败特征（只扫开头窗口）：真实报错从开头开始说，而 git log / grep / 文档类输出\r\n   * 在正文深处**引用**别人的报错（如提交信息里写 \"upstream returns HTTP 400\"）不该算\r\n   * 这条命令失败——2026-08-19 实测误报案例。\r\n   */\r\n  ERROR_PATTERNS_WEAK: /Traceback \\(most recent|command not found|Permission denied|No such file|HTTP 40\\d|HTTP 50\\d|^Error:/i,\r\n  /** 开头扫描窗口（字符）：弱特征仅此窗口；强特征此窗口 + 末尾窗口。 */\r\n  ERROR_HEAD_SCAN: 300,\r\n  /** 末尾扫描窗口（字符）：覆盖「长输出后崩溃」的 stderr 追加段。 */\r\n  ERROR_TAIL_SCAN: 1000,\r\n  /** 写入类工具：成功确认天然很短，无错误即成功，永不按输出判扑空。 */\r\n  WRITE_TOOLS: ['write', 'edit', 'todo_write'],\r\n  /** 检索类工具：空结果=扑空；有返回（哪怕一行命中）即成功。 */\r\n  SEARCH_TOOLS: ['grep', 'read', 'web_search', 'read_image'],\r\n  /**\r\n   * 空结果/无命中特征（只扫开头窗口）：真正的空结果提示本来就是整段短消息；\r\n   * 读到的文件内容/命中的代码里出现 \"not found in\" 字样不算扑空——2026-08-19 实测误报案例。\r\n   */\r\n  NO_RESULT_PATTERNS: /^(---)?$|no matches|no results|not found in/i,\r\n  /** 盲目重试：相邻同工具调用的参数 token Jaccard 相似度门槛。 */\r\n  RETRY_SIMILARITY: 0.6,\r\n  /** 盲目重试：最小连续调用数。 */\r\n  RETRY_MIN_CLUSTER: 2,\r\n}\r\n\r\n/** 步级聚合的严重度序：取最坏工具判定作为步判定。 */\r\nconst SEV = { error: 4, retry: 3, deadend: 2, ok: 0, answer: 0 }\r\n\r\n/**\r\n * 单工具判定：错误标志 → 失败特征 → 按工具分类；返回判定值和结构化依据 { k, p }。\r\n * ev.res 必须传**未截断**的返回全文——上传与实时两条链路统一在同一份文本上判定，\r\n * 否则同一步会在两种模式下判出不同结果（2026-08-19 实测踩过）。\r\n */\r\nfunction toolVerdict(ev){\r\n  if (ev.err) return { v: 'error', why: { k: 'errFlag' } }\r\n  const txt = (ev.res ?? '').trim()\r\n  const head = txt.slice(0, VERDICT_RULES.ERROR_HEAD_SCAN)\r\n  const tail = txt.slice(-VERDICT_RULES.ERROR_TAIL_SCAN)\r\n  const strong = VERDICT_RULES.ERROR_PATTERNS_STRONG.exec(head) ?? VERDICT_RULES.ERROR_PATTERNS_STRONG.exec(tail)\r\n  if (strong !== null) return { v: 'error', why: { k: 'errStrong', p: [strong[0].slice(0, 48)] } }\r\n  const weak = VERDICT_RULES.ERROR_PATTERNS_WEAK.exec(head)\r\n  if (weak !== null) return { v: 'error', why: { k: 'errWeak', p: [weak[0].slice(0, 48)] } }\r\n  if (VERDICT_RULES.WRITE_TOOLS.includes(ev.name)) return { v: 'ok', why: { k: 'writeOk' } }\r\n  if (VERDICT_RULES.SEARCH_TOOLS.includes(ev.name)){\r\n    if (VERDICT_RULES.NO_RESULT_PATTERNS.test(head)) return { v: 'deadend', why: { k: txt === '' ? 'searchEmpty' : 'searchNoHit' } }\r\n    return { v: 'ok', why: { k: 'searchOk' } }\r\n  }\r\n  if (VERDICT_RULES.NO_RESULT_PATTERNS.test(head)) return { v: 'deadend', why: { k: 'exitNoOut' } }\r\n  return { v: 'ok', why: { k: 'exitOk' } }\r\n}\r\n\r\n/** 步级判定：返回该步最坏判定的工具（其 v/why 即步判定与依据）；无参与投票的工具时返回 null。 */\r\nfunction stepVerdict(tools){\r\n  let worst = null\r\n  for (const t of tools){\r\n    if (worst === null || (SEV[t.v] ?? 0) > (SEV[worst.v] ?? 0)) worst = t\r\n  }\r\n  return worst\r\n}\r\n\r\nfunction argTokens(s){\r\n  const out = new Set()\r\n  for (const w of String(s).split(/[^\\w一-鿿./-]+/)) if (w.length > 2) out.add(w)\r\n  return out\r\n}\r\n\r\n/** 参数相似度：token 集 Jaccard，用于识别「几乎相同的重复调用」。 */\r\nfunction argSimilarity(a, b){\r\n  const ta = argTokens(a), tb = argTokens(b)\r\n  if (ta.size === 0 || tb.size === 0) return 0\r\n  let inter = 0\r\n  for (const w of ta) if (tb.has(w)) inter += 1\r\n  return inter / (ta.size + tb.size - inter)\r\n}\r\n\r\n/* ==================== 分析层（v0.7）：失败恢复链 + 模型上下文窗口 ==================== */\r\n\r\n/** 包管理器脚本调用的前缀：`pnpm -r test` / `npm --prefix x run build` / `yarn -s lint` 这类带旗标的写法。 */\r\nconst PM = '^(?:npm|pnpm|yarn|bun)\\\\s+(?:(?:-{1,2}[\\\\w-]+(?:=\\\\S+)?|(?:-F|--filter|-C|--dir|--prefix|-w|--workspace|--cwd)\\\\s+\\\\S+)\\\\s+)*(?:run\\\\s+|run-script\\\\s+)?'\r\n/** 直接执行二进制的启动器：npx / pnpm exec / yarn / bun x / node_modules/.bin/……，可无。 */\r\nconst RUNNER = '^(?:(?:npx|bunx|pnpx|pnpm(?:\\\\s+exec|\\\\s+dlx|\\\\s+run)?|npm\\\\s+exec|yarn(?:\\\\s+exec|\\\\s+run)?|bun(?:\\\\s+x|\\\\s+run)?)\\\\s+(?:-{1,2}[\\\\w-]+(?:=\\\\S+)?\\\\s+)*(?:--\\\\s+)?|\\\\.?\\\\/?(?:\\\\S*\\\\/)?node_modules\\\\/\\\\.bin\\\\/)?'\r\n/** `python -m xxx`（含 python3.12 / py / pypy）。 */\r\nconst PY_M = '^(?:python[0-9.]*|py|pypy[0-9]*)\\\\s+(?:-[\\\\w-]+\\\\s+)*-m\\\\s+'\r\n/** 命令词之后必须是空白、行尾或 shell 边界，`vitest.config.ts`、`pytest.ini` 这类文件名不算命令。 */\r\nconst END = '(?=\\\\s|$|[;&|)])'\r\n\r\nconst ANALYSIS_RULES = {\r\n  /** 失败恢复窗口（秒）：失败后任意工具在此窗口内出现成功调用即算「已恢复」。 */\r\n  RECOVERY_WINDOW: 120,\r\n  /** 恢复方式分类：失败后下一次同工具调用的参数相似度 ≥ 此值判「原样重试」，否则「换参数」。 */\r\n  IDENTICAL_SIMILARITY: 0.6,\r\n\r\n  /* ---- 结果与证据（诊断层第 1 项，2026-09-06）---- */\r\n  /** 只在这些工具的命令文本里识别验证类命令；code 模式的 run_code 另计（脚本内部派发的真实工具日志未展开）。 */\r\n  SHELL_TOOLS: ['bash', 'shell', 'sh', 'zsh', 'exec', 'shell_command', 'run_command', 'terminal', 'local_shell'],\r\n  /** code 模式的外层调用名：命中即在结果块里如实标注「内部派发暂不识别」。 */\r\n  CODE_TOOLS: ['run_code'],\r\n  /** 产物 = 这些写入/编辑类调用成功触及的文件路径（去重）；todo_write 不是产物。 */\r\n  ARTIFACT_TOOLS: ['write', 'edit', 'multi_edit', 'apply_patch', 'write_file', 'edit_file', 'create_file', 'str_replace_editor', 'str_replace_based_edit_tool', 'notebook_edit'],\r\n  /** 最后一轮以这些原因收尾即「任务未完成」：error（终局失败）/ interrupted（崩溃遗留）/ aborted（用户或父会话取消）/ blocked。\r\n   *  max-tokens 不在其中——轮次仍算结束，但结果块会写明原因。 */\r\n  TURN_END_INCOMPLETE: ['error', 'interrupted', 'aborted', 'blocked'],\r\n  /**\r\n   * 验证类命令识别：命令按 shell 边界（换行、&&、||、;、|、$(、反引号）拆成片段，每个片段\r\n   * 剥掉命令位置前的包装（环境变量赋值、time/sudo/env、timeout N、poetry/uv run、do/then/if\r\n   * 等关键字）后，在**命令位置**匹配下面的正则——`cat vitest.config.ts`、`grep pytest`、\r\n   * `wc -l build-all.sh` 都不算跑了验证。一条命令命中多类分别记（`pnpm lint && pnpm test`）。\r\n   * 初版覆盖 JS/TS、Python、Rust、Go、Swift 与 make/ctest/docker build；项目自定义的测试\r\n   * 包装脚本（如 `deploy/x.sh test_y.py`）识别不到，块里会如实显示「没有跑」。\r\n   */\r\n  VALIDATION: {\r\n    test: [\r\n      // 项目自定义的 `check` 脚本（如本仓库的 pnpm check = 类型检查 + 测试 + 构建）按测试计——2026-09-06 吴昊拍板\r\n      new RegExp(PM + '(?:test|t|tests|check)(?::[\\\\w:.-]+)?' + END),\r\n      new RegExp(RUNNER + '(?:vitest|jest|mocha|ava|tap|tape|uvu|karma|jasmine|cypress\\\\s+run|playwright\\\\s+test|bun\\\\s+test|deno\\\\s+test)' + END),\r\n      /^node\\s+(?:-[\\w-]+\\s+)*--test(?=\\s|$|[;&|)])/,\r\n      /^(?:pytest|py\\.test|nose2|nosetests|tox)(?=\\s|$|[;&|)])/,\r\n      new RegExp(PY_M + '(?:pytest|unittest|nose2)' + END),\r\n      /^cargo\\s+(?:\\+\\S+\\s+)?(?:test|nextest)(?=\\s|$|[;&|)])/,\r\n      /^go\\s+test(?=\\s|$|[;&|)])/,\r\n      /^swift\\s+test(?=\\s|$|[;&|)])/,\r\n      /^xcodebuild\\b(?=.*\\s(?:test|test-without-building)(?=\\s|$|[;&|)]))/,\r\n      /^(?:make\\s+(?:-[\\w-]+\\s+)*(?:test|check)|ctest)(?=\\s|$|[;&|)])/,\r\n      // 直接执行测试文件：sh x_test.sh / python3 test_x.py / node x.test.js / ./x_test.sh（`sh -n` 只查语法，不算跑）\r\n      /^(?:sh|bash|zsh|dash|python[0-9.]*|py|node|bun|tsx|ts-node)\\s+(?:-(?!n(?:\\s|$))[\\w-]+\\s+)*(?:\\S*\\/)?(?:test_[\\w.-]*\\.py|[\\w.-]*_test\\.(?:sh|py|js|mjs|cjs|ts|mts)|[\\w.-]*\\.(?:test|spec)\\.(?:js|mjs|cjs|ts|mts|tsx|jsx))(?=\\s|$|[;&|)])/,\r\n      /^(?:\\.\\/|\\S*\\/)?[\\w.-]*_test\\.sh(?=\\s|$|[;&|)])/,\r\n    ],\r\n    build: [\r\n      new RegExp(PM + '(?:build|typecheck|type-check|tsc|compile|bundle)(?::[\\\\w:.-]+)?' + END),\r\n      new RegExp(RUNNER + '(?:tsc|vite\\\\s+build|next\\\\s+build|nuxt\\\\s+build|tsup|tsdown|esbuild|rollup|webpack|turbo\\\\s+(?:run\\\\s+)?build|nx\\\\s+build|ng\\\\s+build|vue-cli-service\\\\s+build)' + END),\r\n      /^cargo\\s+(?:\\+\\S+\\s+)?(?:build|check)(?=\\s|$|[;&|)])/,\r\n      /^go\\s+build(?=\\s|$|[;&|)])/,\r\n      /^swift\\s+build(?=\\s|$|[;&|)])/,\r\n      /^xcodebuild\\b(?!.*\\s(?:test|test-without-building)(?=\\s|$|[;&|)]))/,\r\n      /^make(?:\\s+-[\\w=-]+)*(?:\\s+(?:all|build))?\\s*$/,\r\n      /^cmake\\s+--build(?=\\s|$|[;&|)])/,\r\n      /^docker\\s+(?:buildx\\s+)?build(?=\\s|$|[;&|)])/,\r\n      /^docker\\s+compose\\s+(?:-[\\w-]+(?:=\\S+)?\\s+)*build(?=\\s|$|[;&|)])/,\r\n    ],\r\n    lint: [\r\n      new RegExp(PM + '(?:lint|eslint|stylelint|format:check|prettier:check|fmt:check)(?::[\\\\w:.-]+)?' + END),\r\n      new RegExp(RUNNER + '(?:eslint|oxlint|biome\\\\s+(?:lint|check|ci)|stylelint|prettier\\\\s+(?:-c|--check)|tslint|standard|xo)' + END),\r\n      /^(?:ruff\\s+check|ruff\\s+format\\s+--check|flake8|pylint|mypy|pyright|black\\s+--check|isort\\s+(?:--check|--check-only|-c)|bandit|pyflakes|pycodestyle)(?=\\s|$|[;&|)])/,\r\n      new RegExp(PY_M + '(?:ruff|flake8|pylint|mypy|pyright|pyflakes|pycodestyle|bandit)' + END),\r\n      /^cargo\\s+(?:\\+\\S+\\s+)?(?:clippy|fmt\\s+(?:--all\\s+)?--check)(?=\\s|$|[;&|)])/,\r\n      /^(?:go\\s+vet|golangci-lint|staticcheck|gofmt\\s+-l|goimports\\s+-l)(?=\\s|$|[;&|)])/,\r\n      /^(?:swiftlint|swift-format\\s+lint)(?=\\s|$|[;&|)])/,\r\n      /^make\\s+(?:-[\\w-]+\\s+)*lint(?=\\s|$|[;&|)])/,\r\n      /^(?:shellcheck|hadolint|yamllint|markdownlint(?:-cli2?)?|actionlint)(?=\\s|$|[;&|)])/,\r\n    ],\r\n  },\r\n  /** shell 片段边界。 */\r\n  VALIDATION_SPLIT: /\\r?\\n|&&|\\|\\||;|\\||\\$\\(|`/,\r\n  /**\r\n   * 拆片段前先抹掉 heredoc 正文（`<<'PY' … PY`）：2026-09-06 真实日志里大量 `python3 - <<'PY'` 脚本在\r\n   * **编辑**测试文件，脚本正文里的 `sh x_test.sh` 字样和正则串里的 `…|docker build|…` 都会被当成命令。\r\n   * 只留 `<<TAG` 这一行本身。\r\n   */\r\n  HEREDOC: /<<-?\\s*(['\"]?)([A-Za-z_][\\w-]*)\\1[^\\n]*\\n[\\s\\S]*?\\n[ \\t]*\\2[ \\t]*(?=\\n|$)/g,\r\n  /**\r\n   * 拆片段前再抹掉引号串的内容（`git commit -m \"…多行… sh x_test.sh…\"`、`echo \"npm test\"`），\r\n   * 但 `-c` / `-lc` 之后的那段是要执行的脚本，保留内容（`bash -lc \"go test ./...\"`）。\r\n   */\r\n  QUOTED: /(-[A-Za-z]*c\\s+)?(?:\"((?:[^\"\\\\]|\\\\[\\s\\S])*)\"|'([^']*)')/g,\r\n  /** 命令位置前可剥掉的包装（循环剥到不变为止）；`bash -lc` 这类壳也在内，Codex 的数组形式命令走它。\r\n   *  `command` 刻意不在内：`command -v pytest` 是探测有没有装，不是跑测试（评审 P2-2）。 */\r\n  VALIDATION_WRAP: /^(?:[A-Za-z_]\\w*=(?:\"[^\"]*\"|'[^']*'|\\S*)\\s+|(?:time|sudo|nice|nohup|env|exec|builtin|do|then|else|if|elif|while|until|timeout\\s+\\S+|poetry\\s+run|uv\\s+run|pipenv\\s+run|hatch\\s+run|pdm\\s+run|conda\\s+run|(?:bash|sh|zsh|dash)\\s+-[A-Za-z]*c)\\s+(?:-{1,2}[\\w-]+(?:=\\S+)?\\s+)*)/,\r\n  /** 命中片段的参数只剩这些旗标时是探测（`pytest --version`、`go test -h`、`cargo test --help`），不算跑了验证。 */\r\n  PROBE_FLAGS: /^(?:--version|-V|--help|-h)$/,\r\n  /** bash 带 run_in_background 时结果只有这一句；真正的退出码在后面 job_output 的末行，按 job id 关联（评审 P2-1）。 */\r\n  BACKGROUND_JOB: /^started background job (\\S+)/i,\r\n  /** 后台任务读取工具：参数里的 job_id 关联回起任务的那次 shell 调用。 */\r\n  JOB_TOOLS: ['job_output'],\r\n  /** 退出码只认返回文本的**末行**，且必须在行首、`[` 之后或逗号之后：dsh 的 bash 工具在末尾追加\r\n   *  `[exit code: N]`（仅非零），后台任务 job_output 末行是 `[status: completed, exit code: N]`；\r\n   *  正文中间引用别的日志里的 \"exit code: 1\"（如 docker 构建输出被 head 出来）、末行的\r\n   *  \"expected exit code: 1\"（评审 P3-7）都不算本次命令的退出码——2026-09-06 真实日志核对。 */\r\n  EXIT_CODE: /(?:^|\\[|,\\s*)exit[ _]code[:=]?\\s*(\\d+)\\)?\\]?\\.?\\s*$/i,\r\n}\r\n\r\n/**\r\n * 失败恢复链分析（纯读取，不改任何判定）：对时间序已结算调用，给每个失败调用\r\n * 定出「失败之后发生了什么」。mode 看失败后的下一次调用：\r\n *   'identical' = 同工具且参数相似度 ≥ 阈值（原样重试）\r\n *   'strategy'  = 同工具但参数明显变了（换参数）\r\n *   'switch'    = 换了别的工具\r\n *   'none'      = 之后再无任何调用（失败收尾）\r\n * recover 取失败后第一次成功调用（任意工具）：恢复 = 执行回到成功推进，\r\n * recoverSec 为失败起点到该次成功开始的墙钟秒数，超出 RECOVERY_WINDOW 也如实给出。\r\n * calls 须按时间序传入 {name, args, v, s, e}；返回数组与失败调用一一对应（带原下标 i）。\r\n */\r\nfunction analyzeFailureChains(calls){\r\n  const chains = []\r\n  for (let i = 0; i < calls.length; i++){\r\n    if (calls[i].v !== 'error') continue\r\n    const next = calls[i + 1] ?? null\r\n    let mode = 'none'\r\n    if (next !== null){\r\n      if (next.name !== calls[i].name) mode = 'switch'\r\n      else mode = argSimilarity(calls[i].args, next.args) >= ANALYSIS_RULES.IDENTICAL_SIMILARITY ? 'identical' : 'strategy'\r\n    }\r\n    let recoverSec = null\r\n    for (let j = i + 1; j < calls.length; j++){\r\n      if (calls[j].v === 'ok'){ recoverSec = Math.max(0, Math.round((calls[j].s - calls[i].s) * 10) / 10); break }\r\n    }\r\n    chains.push({ i, name: calls[i].name, s: calls[i].s, mode, recoverSec,\r\n      recovered: recoverSec !== null && recoverSec <= ANALYSIS_RULES.RECOVERY_WINDOW })\r\n  }\r\n  return chains\r\n}\r\n\r\n/**\r\n * 区间合并求和：gap 秒内视为连续（与页面空闲折叠同口径），返回合并后的总时长。\r\n * 「工具占比」的分母用它——27 小时挂机的会话不该把密集的工具活动稀释成 1%。\r\n * @param iv [[s,e],...] 任意序；e < s 的脏区间按点处理\r\n * @param gap 视为连续的最大间隔（秒）\r\n */\r\nfunction mergeIntervalsTotal(iv, gap){\r\n  if (iv.length === 0) return 0\r\n  const v = [...iv].sort((a, b) => a[0] - b[0])\r\n  let total = 0, cs = v[0][0], ce = Math.max(v[0][1], v[0][0])\r\n  for (const [s, e0] of v){\r\n    const e = Math.max(e0, s)\r\n    if (s <= ce + gap) ce = Math.max(ce, e)\r\n    else { total += ce - cs; cs = s; ce = e }\r\n  }\r\n  return total + (ce - cs)\r\n}\r\n\r\n/** 最近邻分位数（P50/P95 用）：空数组为 0，单样本即该样本。刻意用最近邻不用线性插值——\r\n * 可视化「看个大概」的场景里，样本少时宁可取真实观测值也不造一个不存在的中间数。 */\r\nfunction percentile(arr, p){\r\n  if (arr.length === 0) return 0\r\n  const v = [...arr].sort((a, b) => a - b)\r\n  return v[Math.min(v.length - 1, Math.max(0, Math.ceil(p / 100 * v.length) - 1))]\r\n}\r\n\r\n/**\r\n * 该泳道时间序的已结算工具调用（带节点引用，供点击定位）。三类不进统计：\r\n * 子代理聚合节点（独立上下文）、请求级失败标记（无工具）、在途调用——判据只能是\r\n * e == null（实时链路在途工具创建时 dur 就是 0，拿 dur 当判据守卫会永不生效，踩过）。\r\n */\r\nfunction settledLaneCalls(lane){\r\n  const out = []\r\n  for (const n of [...lane.main, ...lane.detours]){\r\n    if (n.sub || n.evt) continue\r\n    for (const tl of n.tools ?? []){\r\n      if (tl.e == null) continue\r\n      out.push({ tl, n })\r\n    }\r\n  }\r\n  out.sort((a, b) => (a.tl.s ?? 0) - (b.tl.s ?? 0))\r\n  return out\r\n}\r\n\r\n/** 请求级失败计数（llm/retry / turn/end error 标记节点）：不属于工具统计，\r\n * 但全程失败的会话不能在分析卡上亮绿灯——单独计数列在卡内。 */\r\nfunction countRequestFailures(lane){\r\n  return [...lane.main, ...lane.detours].filter(n => n.evt).length\r\n}\r\n\r\n/** 工具结果矩阵聚合：Map(name → { calls, ok, error, deadend, retry, durs })。 */\r\nfunction toolMatrix(calls){\r\n  const m = new Map()\r\n  for (const tl of calls){\r\n    const g = m.get(tl.name) ?? { calls: 0, ok: 0, error: 0, deadend: 0, retry: 0, durs: [] }\r\n    g.calls += 1\r\n    g[tl.v] = (g[tl.v] ?? 0) + 1\r\n    g.durs.push(tl.dur ?? 0)\r\n    m.set(tl.name, g)\r\n  }\r\n  return m\r\n}\r\n\r\n/**\r\n * 同任务可比性：对比件（对齐线/锚点/盘点）的开关判定 + 图例要说的原因。\r\n * 图例要说真话：缺首条用户消息不是「任务不同」，是「没法判定」——两种原因分开。\r\n * @param firstUsers 各泳道首条用户消息文本（空串 = 该文件没有用户消息）\r\n * @returns { sameTask, reason: 'same' | 'diff' | 'no-first-user' | 'single' }\r\n */\r\nfunction taskComparability(firstUsers){\r\n  if (firstUsers.length < 2) return { sameTask: false, reason: 'single' }\r\n  if (firstUsers.some(f => !f)) return { sameTask: false, reason: 'no-first-user' }\r\n  const sameTask = firstUsers.every(f => f === firstUsers[0])\r\n  return { sameTask, reason: sameTask ? 'same' : 'diff' }\r\n}\r\n\r\n/**\r\n * 模型 → 上下文窗口（token）。上下文压力轨道用它把绝对输入量换算成占用百分比；\r\n * 匹配不到时返回 null，轨道诚实回退为绝对 token 数（不猜窗口）。\r\n * 数值取各家公开文档口径（2026-08），新模型按需补行——只加确定的，不加猜的。\r\n */\r\nconst CONTEXT_WINDOWS = [\r\n  [/deepseek-v4/i, 1_000_000],   // V4 系列（pro/flash）官方 1M：https://huggingface.co/blog/deepseekv4\r\n  [/deepseek-flash/i, 1_000_000], // 宿主 0.1.5 起的默认模型 deepseek-flash（DeepSeek-V41-Flash），宿主模型目录写 1M\r\n  [/deepseek/i, 128_000],        // V3 线与 deepseek-chat/reasoner\r\n  [/kimi|moonshot/i, 256_000],\r\n  [/qwen/i, 128_000],\r\n  [/glm/i, 128_000],\r\n  [/gpt-5/i, 400_000],\r\n  [/gpt-4\\.1/i, 1_000_000],\r\n  [/gpt-4o|o[34]-mini|o3\\b/i, 128_000],\r\n  [/claude/i, 200_000],\r\n  [/gemini/i, 1_000_000],\r\n]\r\n\r\n/** todo-freshness-guard 插件名（行为信号「待办陈旧」数它的提醒）。 */\r\nconst TODO_GUARD = 'todo-freshness-guard'\r\n\r\n/**\r\n * 这条注入上下文是不是 todo-freshness-guard 的提醒。日志格式 v0–v3（宿主 ≤0.1.6）写\r\n * `{kind:'plugin', plugin:'todo-freshness-guard'}`；v4（宿主 0.1.7 起）拒收 kind 'plugin'，迁移把旧来源\r\n * 改写成 `{kind:'plugin:todo-freshness-guard'}`，插件改用自有 kind 时也可能直接写 'todo-freshness-guard'——三种都认。\r\n * 实时链路（Chat 的 context 节点）与上传链路（user/message 事件）共用这一个判定。\r\n * @param {unknown} source 消息的 source 字段\r\n * @returns {boolean}\r\n */\r\nfunction isTodoReminderSource(source){\r\n  if (source === null || typeof source !== 'object') return false\r\n  const kind = /** @type {{ kind?: unknown }} */ (source).kind\r\n  if (kind === 'plugin') return /** @type {{ plugin?: unknown }} */ (source).plugin === TODO_GUARD\r\n  return kind === 'plugin:' + TODO_GUARD || kind === TODO_GUARD\r\n}\r\n\r\n/**\r\n * 按模型名解析上下文窗口。\r\n * @param model 模型名（可空）\r\n * @returns 窗口 token 数；未知模型返回 null\r\n */\r\nfunction contextWindowFor(model){\r\n  if (!model) return null\r\n  for (const [re, win] of CONTEXT_WINDOWS) if (re.test(model)) return win\r\n  return null\r\n}\r\n\r\n/**\r\n * 盲目重试簇标注（借 AgentLens 的确定性检测）：时间序上连续的「同工具 + 参数相似」\r\n * 调用簇，且簇内至少一次失败，才算盲目重试——不加失败约束会把「连续编辑同一文件」\r\n * 这类正常工作方式冤枉进去（edit 参数只有文件路径）。就地把簇内非失败调用改判\r\n * v='retry' 并写结构化依据；失败调用保持 error，簇上下文追加在 why2。返回命中簇数。\r\n * calls 必须按时间序传入，且只传已有结果的调用（实时模式排除 in-flight）。\r\n */\r\nfunction markRetryClusters(calls){\r\n  let clusters = 0\r\n  let start = 0\r\n  for (let i = 1; i <= calls.length; i++){\r\n    const brk = i === calls.length\r\n      || calls[i].name !== calls[i - 1].name\r\n      || argSimilarity(calls[i].args, calls[i - 1].args) < VERDICT_RULES.RETRY_SIMILARITY\r\n    if (!brk) continue\r\n    const len = i - start\r\n    if (len >= VERDICT_RULES.RETRY_MIN_CLUSTER){\r\n      const cluster = calls.slice(start, i)\r\n      const fails = cluster.filter(c => c.v === 'error').length\r\n      if (fails > 0){\r\n        clusters += 1\r\n        for (const c of cluster){\r\n          if (c.v === 'error') c.why2 = { k: 'retryCtx', p: [len] }\r\n          else { c.v = 'retry'; c.why = { k: 'retryCluster', p: [len, fails] } }\r\n        }\r\n      }\r\n    }\r\n    start = i\r\n  }\r\n  return clusters\r\n}\r\n\r\n/* ==================== 诊断层第 1 项（2026-09-06）：结果与证据 ==================== */\r\n\r\n/** 工具参数：实时链路给的是原始 JSON 字符串，上传链路给的是 argSummary 摘要（命令 / 路径）；两种都收。 */\r\nfunction parseArgs(args){\r\n  if (args != null && typeof args === 'object') return args\r\n  const s = String(args ?? '')\r\n  try {\r\n    const v = JSON.parse(s)\r\n    return v != null && typeof v === 'object' ? v : s\r\n  } catch { return s }\r\n}\r\n\r\n/** 一次 shell 类调用的命令文本；参数里没有命令时 null。Codex 风格的 `command: [...]` 数组也收。 */\r\nfunction commandOf(args){\r\n  const a = parseArgs(args)\r\n  if (typeof a === 'string') return a\r\n  if (typeof a.command === 'string') return a.command\r\n  if (Array.isArray(a.command)) return a.command.map(String).join(' ')\r\n  if (typeof a.cmd === 'string') return a.cmd\r\n  return null\r\n}\r\n\r\n/**\r\n * 命令拆成 shell 片段并剥掉命令位置前的包装（见 VALIDATION_WRAP）。每个片段给两份：\r\n *   m   = 抹掉 heredoc 正文、引号串内容换成等长下划线（`-c \"…\"` 的脚本体保留）——只用于正则匹配；\r\n *   raw = 同一片段的原文（heredoc 正文同样抹掉）——归一 key 用它，`pytest -k \"a\"` 和 `pytest -k \"b\"`\r\n *         不会碰成一条（评审 P2-3）。等长替换保证两份文本的切分位置一致。\r\n */\r\nfunction commandSegments(command){\r\n  const out = []\r\n  const raw = String(command ?? '').replace(ANALYSIS_RULES.HEREDOC, (m, q, tag) => '<<' + tag)\r\n  const blank = raw.replace(ANALYSIS_RULES.QUOTED, (m, c) => c !== undefined ? m : m[0] + '_'.repeat(m.length - 2) + m[m.length - 1])\r\n  const split = new RegExp(ANALYSIS_RULES.VALIDATION_SPLIT.source, 'g')\r\n  const spans = []\r\n  let pos = 0, mm\r\n  while ((mm = split.exec(blank)) !== null){\r\n    spans.push([pos, mm.index])\r\n    pos = mm.index + mm[0].length\r\n    if (mm[0] === '') split.lastIndex += 1\r\n  }\r\n  spans.push([pos, blank.length])\r\n  for (const [a, b] of spans){\r\n    const m0 = blank.slice(a, b).trimEnd()\r\n    let m = m0\r\n    let prev\r\n    do {\r\n      prev = m\r\n      m = m.replace(/^[\\s({!\"']+/, '').replace(ANALYSIS_RULES.VALIDATION_WRAP, '')\r\n    } while (m !== prev)\r\n    const r = raw.slice(a, b).slice(m0.length - m.length, m0.length)\r\n    // 匹配副本再去掉尾引号（`sh -c 'cargo clippy'` 的脚本体收尾）；原文副本保留引号，归一时只去不成对的那个\r\n    m = m.replace(/[\"']+$/, '')\r\n    if (m !== '') out.push({ m, raw: r })\r\n  }\r\n  return out\r\n}\r\n\r\n/** 探测命令：命令词之外只剩 --version / -V / --help / -h（评审 P2-2）。 */\r\nfunction isProbe(seg){\r\n  const rest = seg.split(/\\s+/).slice(1)\r\n    .filter(t => !/^(?:run|run-script|exec|dlx|x|test|t|tests|check|build|lint|typecheck|type-check|compile|bundle|eslint|stylelint|nextest|clippy|vet)(?::[\\w:.-]+)?$/.test(t))\r\n  return rest.length > 0 && rest.every(t => ANALYSIS_RULES.PROBE_FLAGS.test(t))\r\n}\r\n\r\n/** 片段归一：去掉重定向、`$(…)` 留下的尾括号（评审 P3-8）与多余空白——`sh x_test.sh >/dev/null 2>&1` 和 `sh x_test.sh` 是同一条命令。 */\r\nfunction normalizeSegment(seg){\r\n  let s = seg.replace(/\\s*(?:\\d*>>?\\s*\\S+|\\d*>&\\d+|<\\s*\\S+)/g, '').replace(/[\\s)]+$/, '').replace(/\\s+/g, ' ').trim()\r\n  // `bash -lc \"go test\"` 剥壳后原文只剩收尾的那个引号：不成对才去掉，`pytest -k \"a\"` 的成对引号保留\r\n  for (const q of ['\"', \"'\"]) if (s.endsWith(q) && (s.split(q).length - 1) % 2 === 1) s = s.slice(0, -1).trimEnd()\r\n  return s\r\n}\r\n\r\n/**\r\n * 一条命令里命中验证类别的片段：{ test: [...], build: [...], lint: [...] }，片段已归一去重。\r\n * 只看命令位置（`cat vitest.config.ts`、`grep -n pytest` 不算），规则见 ANALYSIS_RULES.VALIDATION。\r\n * 「同一条命令多次执行取最后一次」按这里的片段算，而不是整行 bash——`cd x && sh a_test.sh` 与\r\n * `sh a_test.sh 2>&1 | tail -3` 跑的是同一个测试。\r\n */\r\nfunction validationHits(command){\r\n  const segs = commandSegments(command)\r\n  const hits = { test: [], build: [], lint: [] }\r\n  for (const kind of ['test', 'build', 'lint']){\r\n    const pats = ANALYSIS_RULES.VALIDATION[kind]\r\n    for (const seg of segs){\r\n      if (!pats.some(re => re.test(seg.m)) || isProbe(seg.m)) continue\r\n      const key = normalizeSegment(seg.raw)\r\n      if (key !== '' && !hits[kind].includes(key)) hits[kind].push(key)\r\n    }\r\n  }\r\n  return hits\r\n}\r\n\r\n/** job_output 类调用的 job id（原始 JSON 或摘要串）；没有则 null。 */\r\nfunction jobIdOf(args){\r\n  const a = parseArgs(args)\r\n  if (typeof a === 'string') return a.trim() === '' ? null : a.trim()\r\n  for (const k of ['job_id', 'jobId', 'id']) if (typeof a[k] === 'string' && a[k] !== '') return a[k]\r\n  return null\r\n}\r\n\r\n/** 一条命令命中的验证类别，固定序 ['test','build','lint'] 的子集；一条命令命中多类分别记。 */\r\nfunction detectValidationKinds(command){\r\n  const hits = validationHits(command)\r\n  return ['test', 'build', 'lint'].filter(k => hits[k].length > 0)\r\n}\r\n\r\n/**\r\n * 返回文本末行里的退出码；没有则 null。要传**未压空白**的原文（两条链路都在截断/压空白前算好\r\n * 存到 tl.exit）；压过空白的文本整段算一行，dsh 追加在末尾的 `[exit code: N]` 仍能命中。\r\n */\r\nfunction exitCodeOf(text){\r\n  const t = String(text ?? '').trimEnd()\r\n  if (t === '') return null\r\n  const line = t.slice(t.lastIndexOf('\\n') + 1)\r\n  const m = ANALYSIS_RULES.EXIT_CODE.exec(line)\r\n  return m ? Number(m[1]) : null\r\n}\r\n\r\n/** 验证类调用是否通过：isError 为假且末行没有非零退出码。judged v 刻意不参与——退出码才是命令的裁判。 */\r\nfunction validationPassed(tl){\r\n  if (tl.err) return false\r\n  const code = tl.exit !== undefined ? tl.exit : exitCodeOf(tl.resFull ?? tl.res ?? '')\r\n  return !(typeof code === 'number' && code !== 0)\r\n}\r\n\r\n/** apply_patch 补丁文本里触及的文件（Add/Update/Delete File 头）。 */\r\nfunction patchPaths(text){\r\n  const out = []\r\n  const re = /\\*\\*\\* (?:Add|Update|Delete) File: ([^\\n\\r\"]+)/g\r\n  let m\r\n  while ((m = re.exec(String(text ?? ''))) !== null) out.push(m[1].trim())\r\n  return out\r\n}\r\n\r\n/** 写入/编辑类调用触及的文件路径（可能多条：补丁）；识别不出路径时空数组。 */\r\nfunction artifactPaths(name, args){\r\n  const a = parseArgs(args)\r\n  if (typeof a !== 'string'){\r\n    for (const k of ['file_path', 'path', 'filePath', 'filename', 'target_file', 'notebook_path']){\r\n      if (typeof a[k] === 'string' && a[k].trim() !== '') return [a[k].trim()]\r\n    }\r\n    return patchPaths(typeof a.patch === 'string' ? a.patch : typeof a.input === 'string' ? a.input : '')\r\n  }\r\n  const s = a.trim()\r\n  if (s === '') return []\r\n  if (s.includes('*** ') && /\\*\\*\\* (?:Add|Update|Delete) File:/.test(s)) return patchPaths(s)\r\n  return [s]   // 上传链路的参数摘要就是文件路径\r\n}\r\n\r\n/**\r\n * 结果与证据：六格 + 综合。全部是对已判定数据的确定性聚合，不信 Agent 自述。\r\n *   任务完成 = 最后一轮 turn/end 的原因不在 TURN_END_INCOMPLETE 里且该轮最后一步是回答节点；\r\n *   测试/构建/Lint = shell 类调用命令按 validationHits 归类，类别通过 = 该类别最后一次运行通过\r\n *     （anchor 指向它）；此前别的命令最后一次失败的条数记在 failedCommands，展示端小字注明；\r\n *   产物 = 写入/编辑类调用成功触及的文件去重；\r\n *   人工确认 = 最终回答之后有没有用户消息（只给布尔，不解读内容）；\r\n *   综合：任务没正常结束 → partial；有验证类命令且某类最后一次失败 → partial；一条验证命令都没有 → unverified；其余 done。\r\n * @param lane { main, detours, turnEnds?: [{turn, kind, s}], userMsgs?: [{s}] }（s 为墙钟秒，不随空闲折叠变）\r\n * @param wall 节点坐标 → 墙钟秒（页面折叠过时间轴时传 wallClock；否则恒等）\r\n */\r\nfunction outcomeEvidence(lane, wall){\r\n  const toWall = typeof wall === 'function' ? wall : (t => t)\r\n  const calls = settledLaneCalls(lane)\r\n  const R = ANALYSIS_RULES\r\n  const mk = () => ({ runs: 0, byCmd: new Map(), last: null, unresolved: 0 })\r\n  const kinds = { test: mk(), build: mk(), lint: mk() }\r\n  let codeCalls = 0\r\n  const paths = new Map()\r\n  let writes = 0, failedWrites = 0\r\n  /** 后台任务：起任务的那次 shell 调用先挂着，等 job_output 末行给出退出码再计入（评审 P2-1）。 */\r\n  const bgPending = new Map()\r\n  const record = (call, hits, passed, exit) => {\r\n    for (const k of ['test', 'build', 'lint']){\r\n      if (hits[k].length === 0) continue\r\n      const g = kinds[k]\r\n      g.runs += 1\r\n      // 同一条命令（归一后的片段）多次执行：后者覆盖前者；退出码是整次调用的，片段共享它\r\n      for (const key of hits[k]) g.byCmd.set(key, { call, passed, cmd: key, exit })\r\n      g.last = { call, passed, cmd: hits[k][hits[k].length - 1], exit }\r\n    }\r\n  }\r\n  for (const c of calls){\r\n    const name = c.tl.name\r\n    if (R.CODE_TOOLS.includes(name)) codeCalls += 1\r\n    if (R.JOB_TOOLS.includes(name)){\r\n      const pend = bgPending.get(jobIdOf(c.tl.args))\r\n      if (pend === undefined) continue\r\n      const code = c.tl.exit !== undefined ? c.tl.exit : exitCodeOf(c.tl.resFull ?? c.tl.res ?? '')\r\n      if (code === null && !c.tl.err) continue   // 还在跑（[status: running]），继续挂着\r\n      bgPending.delete(jobIdOf(c.tl.args))\r\n      record(pend.call, pend.hits, !c.tl.err && code !== null && code === 0, code)\r\n      continue\r\n    }\r\n    if (R.ARTIFACT_TOOLS.includes(name)){\r\n      const ps = artifactPaths(name, c.tl.args)\r\n      if (ps.length > 0){\r\n        if (c.tl.err || c.tl.v === 'error') failedWrites += 1\r\n        else { writes += 1; for (const p of ps) paths.set(p, (paths.get(p) ?? 0) + 1) }\r\n      }\r\n      continue\r\n    }\r\n    if (!R.SHELL_TOOLS.includes(name)) continue\r\n    const cmd = commandOf(c.tl.args)\r\n    if (cmd === null || cmd.trim() === '') continue\r\n    const hits = validationHits(cmd)\r\n    if (hits.test.length + hits.build.length + hits.lint.length === 0) continue\r\n    const bg = R.BACKGROUND_JOB.exec(String(c.tl.res ?? c.tl.resFull ?? '').trimStart())\r\n    if (bg !== null){ bgPending.set(bg[1], { call: c, hits }); continue }\r\n    record(c, hits, validationPassed(c.tl), c.tl.exit ?? null)\r\n  }\r\n  // 起了后台任务却始终没拿到退出码的：不计入运行，格里如实标注\r\n  for (const pend of bgPending.values()) for (const k of ['test', 'build', 'lint']) if (pend.hits[k].length > 0) kinds[k].unresolved += 1\r\n  const out = {}\r\n  for (const k of ['test', 'build', 'lint']){\r\n    const g = kinds[k]\r\n    // 类别通过与否以该类别**最后一次运行**为准（吴昊 2026-09-06 拍板的 B 方案）：单文件 pytest 失败后\r\n    // 整套 pytest 通过就是通过；此前别的命令最后一次失败的条数另给出，格里小字注明。决定性的那次 = 最后一次运行。\r\n    const failed = [...g.byCmd.values()].filter(x => !x.passed)\r\n    const decisive = g.last\r\n    out[k] = {\r\n      runs: g.runs, commands: g.byCmd.size, failedCommands: failed.length, unresolved: g.unresolved,\r\n      passed: decisive === null ? null : decisive.passed,\r\n      anchor: decisive ? decisive.call : null,\r\n      anchorCmd: decisive ? decisive.cmd : null,\r\n      anchorExit: decisive ? decisive.exit : null,\r\n    }\r\n  }\r\n\r\n  // 任务完成：最后一轮（步骤与 turn/end 里最大的轮次）怎么收的尾\r\n  const steps = [...lane.main, ...lane.detours].filter(n => !n.sub && !n.evt)\r\n  const turnEnds = lane.turnEnds ?? []\r\n  let lastTurn = 0\r\n  for (const n of steps) lastTurn = Math.max(lastTurn, n.turn ?? 1)\r\n  for (const t of turnEnds) lastTurn = Math.max(lastTurn, t.turn ?? 1)\r\n  const running = steps.some(n => n.live && (n.turn ?? 1) === lastTurn)\r\n  // 时间打平时按步序裁决：实时链路把时间取整到 0.1 秒，失败的一步和紧跟的回答可能落在同一刻度，\r\n  // 只按时间排时支路（排在主干之后拼接）会被当成最后一步，误判「没有最终回答」\r\n  const inTurn = steps.filter(n => !n.live && (n.turn ?? 1) === lastTurn).sort((a, b) => a.s - b.s || a.e - b.e || (a.step ?? 0) - (b.step ?? 0))\r\n  const lastNode = inTurn.length > 0 ? inTurn[inTurn.length - 1] : null\r\n  const answer = lastNode !== null && lastNode.v === 'answer' ? lastNode : null\r\n  const end = turnEnds.filter(t => (t.turn ?? 1) === lastTurn).pop() ?? null\r\n  let state\r\n  if (running) state = 'running'\r\n  else if (end !== null && R.TURN_END_INCOMPLETE.includes(end.kind)) state = 'failed'\r\n  else if (end === null) state = 'unfinished'\r\n  else if (answer === null) state = 'noAnswer'\r\n  else state = 'done'\r\n  const task = { state, turn: lastTurn > 0 ? lastTurn : null, reason: end ? end.kind : null, answer }\r\n\r\n  // 人工确认：最终回答之后有没有真人消息（source.kind = user）\r\n  const responded = answer === null ? null\r\n    : (lane.userMsgs ?? []).some(u => u.s > toWall(answer.e))\r\n\r\n  const anyValidation = out.test.runs + out.build.runs + out.lint.runs > 0\r\n  const failedKinds = ['test', 'build', 'lint'].filter(k => out[k].passed === false)\r\n  const missing = ['test', 'build', 'lint'].filter(k => out[k].runs === 0)\r\n  const overall = state !== 'done' ? 'partial'\r\n    : !anyValidation ? 'unverified'\r\n    : failedKinds.length > 0 ? 'partial'\r\n    : 'done'\r\n  return {\r\n    task, test: out.test, build: out.build, lint: out.lint,\r\n    artifacts: { paths: [...paths.keys()], writes, failedWrites },\r\n    human: { responded, answerAt: answer !== null ? toWall(answer.e) : null },\r\n    overall, failedKinds, missing, anyValidation, codeCalls,\r\n  }\r\n}\r\n\r\n/* ==================== 诊断层第 2 项（2026-09-07）：行为信号清单 ==================== */\r\n\r\n/**\r\n * 阈值全部按 2026-09-06 本机 202 份会话（149 场有效）校准，脚本\r\n * trace-compare-verdict-calibration/behavior-signals-calib.mjs（2026-09-07 独立评审后修正三处——循环去重、签名同规则、\r\n * 失败改用 toolVerdict——并重跑，各条命中占比见下）；定阈值的原则：「中」落在最差的 15%~20% 会话，「高」落在最差的\r\n * 3%~5%。改这里必须重跑校准脚本，把命中占比记进 CHANGELOG。\r\n */\r\nANALYSIS_RULES.SIGNALS = {\r\n  /** 轮询 / 记账类工具：不参与重复与循环计数（它们本来就要反复调）。 */\r\n  POLL_TOOLS: ['job_output', 'todo_write', 'list_agents', 'send_message', 'wait', 'sleep'],\r\n  /** 读取类工具（重复读取子标签用）。 */\r\n  READ_TOOLS: ['read', 'grep', 'glob', 'ls', 'list_files', 'search'],\r\n  /** shell 里的读取类命令（作用于命令文本开头）。 */\r\n  READ_SHELL: /^(?:cat|sed|head|tail|rg|grep|ls|find|wc|git (?:log|status|diff|show)) /,\r\n  /** 参数签名截断长度（与校准脚本一致）。 */\r\n  SIG_MAX: 300,\r\n  /** 失败后原样重试：上一次失败、这一次同工具同参数。中 ≥1，高 ≥3（按 toolVerdict 口径重跑 15% / 4%；换策略恢复 32%，信息级不设阈值）。 */\r\n  MECHANICAL: { medium: 1, high: 3 },\r\n  /** 同轮重复调用：占本场调用的比例且次数（低 ≥10% 且 ≥5；中 ≥15% 且 ≥8）。2026-09-07 签名与页面同规则后重跑，旧「中」（≥20% 且 ≥10）只命中 8%，\r\n   *  低于 15%~20% 的目标区间，2026-09-24 吴昊拍板放宽到 ≥15% 且 ≥8。 */\r\n  REPEAT: { low: { rate: 0.10, min: 5 }, medium: { rate: 0.15, min: 8 } },\r\n  /** 重复读取子标签：同轮重复里读取类 ≥5（重跑校准 26%，只作子标签）。 */\r\n  REPEAT_READ: 5,\r\n  /** 循环：排除轮询类后长度 1~3 的序列连续 3 次，长窗口先扫、已覆盖的下标不再数；占用步数 中 ≥9，高 ≥30（去重后重跑校准 16% / 4%，落在目标区间）。 */\r\n  LOOP: { medium: 9, high: 30 },\r\n  /** 工具失败（判定 = toolVerdict，错误标志 + 输出特征）：中 = 失败率 ≥8%（且本场调用 ≥10 次，与校准集口径一致）或失败 ≥10 次；\r\n   *  高 = 失败率 ≥15% 且 ≥10 次（2026-09-07 第二轮：校准脚本真正接上 toolVerdict 后旧阈值命中 38% / 5%，按目标区间重定；\r\n   *  第三轮喂 toolVerdict 的文本先压空白后重跑 19% / 3%，普通模式单看 23% / 3%，code 模式几乎不失败把整体拉低）。 */\r\n  FAIL: { medium: { count: 10, rate: 0.08, minCalls: 10 }, high: { count: 10, rate: 0.15 } },\r\n  /** 慢调用：单次 ≥120 秒；低 ≥1 次，中 ≥3 次（校准 14% / 3%，2026-09-07 去掉压缩重发的 tool/result 后重算）。相对均值的口径在 72% 会话触发，没有区分度，已弃。 */\r\n  SLOW_SEC: 120,\r\n  SLOW: { low: 1, medium: 3 },\r\n  /** 工具集中度：调用 ≥20 次且赫芬达尔指数 ≥0.85（低，校准 10%）。 */\r\n  HHI: { minCalls: 20, min: 0.85 },\r\n  /** 上下文骤升 / 骤降：相邻两次请求占用变化 ≥20 个百分点，只在同一窗口内比（升为中，降为信息；按逐请求窗口重跑 1% / 4%）。 */\r\n  CTX_JUMP: 0.20,\r\n  /** 上下文峰值占窗口：低 ≥50%，中 ≥70%，高 ≥90%（校准 11% / 5% / 0%，1M 窗口下几乎不亮）。 */\r\n  CTX_PEAK: { low: 0.5, medium: 0.7, high: 0.9 },\r\n  /** 压缩发生：compaction/start ≥1 为信息；prune ≥10 另加一句（校准 5%）。 */\r\n  PRUNE_NOTE: 10,\r\n  /** 待办陈旧：todo-freshness-guard 提醒次数 低 ≥10，中 ≥30（校准 11% / 3%）。 */\r\n  TODO: { low: 10, medium: 30 },\r\n}\r\n\r\n/** 参数签名（与校准脚本同规则）：bash 取整条命令压空白，读写类取文件路径，其余取参数 JSON；截到 SIG_MAX。 */\r\nfunction callSignature(name, args){\r\n  const a = parseArgs(args)\r\n  let body\r\n  if (typeof a === 'string') body = a\r\n  else if (typeof a.command === 'string') body = a.command\r\n  else if (Array.isArray(a.command)) body = a.command.map(String).join(' ')\r\n  else if (typeof a.file_path === 'string') body = a.file_path\r\n  // grep/glob 这类带 pattern 的工具与 query 类工具：和页面 argSummary 同一形态（评审 P1-2，两条链路签名一致）\r\n  else if (typeof a.pattern === 'string') body = 'pattern=' + a.pattern + (a.path ? ' path=' + a.path : '')\r\n  else if (typeof a.query === 'string') body = a.query\r\n  else body = JSON.stringify(a)\r\n  return name + '|' + String(body).replace(/\\s+/g, ' ').trim().slice(0, ANALYSIS_RULES.SIGNALS.SIG_MAX)\r\n}\r\n\r\n/** 调用目标（换策略恢复用）：文件路径，或 shell 命令的第一个词。 */\r\nfunction callTarget(name, args){\r\n  const a = parseArgs(args)\r\n  if (typeof a !== 'string'){\r\n    if (typeof a.file_path === 'string') return a.file_path\r\n    if (typeof a.path === 'string') return a.path\r\n    if (typeof a.command === 'string' && ANALYSIS_RULES.SHELL_TOOLS.includes(name)) return (a.command.trim().match(/^([\\w./-]+)/) ?? ['', ''])[1]\r\n    return ''\r\n  }\r\n  if (ANALYSIS_RULES.SHELL_TOOLS.includes(name)) return (a.trim().match(/^([\\w./-]+)/) ?? ['', ''])[1]\r\n  if (['read', 'write', 'edit'].includes(name)) return a.trim()\r\n  return ''\r\n}\r\n\r\n/** 严重度序，块内排序用。 */\r\nconst SIGNAL_SEV = { high: 3, medium: 2, low: 1, info: 0 }\r\n\r\n/**\r\n * 行为信号清单：对已结算调用与轮次/上下文原料的确定性聚合，每条 { type, severity, count, callIds,\r\n * refs（涉及的 {tl,n}，首个即点击定位目标）, why {k,p} }。各信号独立计数、口径与校准脚本逐条对应\r\n * （见 ANALYSIS_RULES.SIGNALS）；循环与同轮重复、原样重试与工具失败可能指向同一段调用——各自说各自\r\n * 的事实，展示端在方法说明里写明，不在这里互相扣减（扣减会让计数对不上校准）。\r\n * @param lane { main, detours, model?, ctxWindow?, compaction?: {starts:[s], prunes, summaries}, todoReminders? }\r\n * @param wall 节点坐标 → 墙钟秒（页面折叠过时间轴时传 wallClock）\r\n */\r\nfunction behaviorSignals(lane, wall){\r\n  const R = ANALYSIS_RULES.SIGNALS\r\n  const toWall = typeof wall === 'function' ? wall : (t => t)\r\n  const calls = settledLaneCalls(lane).map(c => ({\r\n    ref: c, name: c.tl.name, sig: callSignature(c.tl.name, c.tl.args), tgt: callTarget(c.tl.name, c.tl.args),\r\n    turn: c.n.turn ?? 1, failed: c.tl.v === 'error', dur: c.tl.dur ?? 0, id: c.tl.callId ?? null,\r\n  }))\r\n  const out = []\r\n  const push = (type, severity, refs, why) => out.push({\r\n    type, severity, count: refs.length, callIds: refs.map(r => r.tl?.callId ?? null).filter(x => x !== null),\r\n    refs, why,\r\n  })\r\n  const isRead = c => R.READ_TOOLS.includes(c.name)\r\n    || (ANALYSIS_RULES.SHELL_TOOLS.includes(c.name) && R.READ_SHELL.test(c.sig.slice(c.name.length + 1)))\r\n\r\n  // 失败后原样重试 / 换策略恢复 / 同轮重复（含读取子标签）——一趟扫描，与校准脚本同序\r\n  const mech = [], adaptive = [], repeats = [], readRepeats = []\r\n  const lastIdx = new Map()\r\n  for (let i = 0; i < calls.length; i++){\r\n    const c = calls[i], p = calls[i - 1]\r\n    if (p && p.failed && p.sig === c.sig){ mech.push(c.ref); lastIdx.set(c.sig, i); continue }\r\n    if (p && p.failed && p.name === c.name && p.tgt !== '' && p.tgt === c.tgt && p.sig !== c.sig && !c.failed) adaptive.push(c.ref)\r\n    if (R.POLL_TOOLS.includes(c.name)){ lastIdx.set(c.sig, i); continue }\r\n    if (lastIdx.has(c.sig) && calls[lastIdx.get(c.sig)].turn === c.turn){\r\n      repeats.push(c.ref)\r\n      if (isRead(c)) readRepeats.push(c.ref)\r\n    }\r\n    lastIdx.set(c.sig, i)\r\n  }\r\n  if (mech.length >= R.MECHANICAL.medium) push('mechanicalRetry', mech.length >= R.MECHANICAL.high ? 'high' : 'medium', mech, { k: 'sigMechanical', p: [mech.length] })\r\n  const total = calls.length\r\n  const repRate = total > 0 ? repeats.length / total : 0\r\n  if (repeats.length >= R.REPEAT.low.min && repRate >= R.REPEAT.low.rate){\r\n    const sev = repeats.length >= R.REPEAT.medium.min && repRate >= R.REPEAT.medium.rate ? 'medium' : 'low'\r\n    push('repeat', sev, repeats, { k: 'sigRepeat', p: [repeats.length, Math.round(repRate * 100), readRepeats.length >= R.REPEAT_READ ? readRepeats.length : 0] })\r\n  }\r\n\r\n  // 循环：排除轮询类后，长度 1~3 的序列连续 3 次\r\n  const seq = calls.filter(c => !R.POLL_TOOLS.includes(c.name))\r\n  const sigs = seq.map(c => c.sig)\r\n  // 长窗口先扫：一段被长窗口命中后短窗口不再数（评审 P1-1：9 次相同调用是 1 段 9 步，不是 24 步）\r\n  const covered = new Set()\r\n  let loops = 0\r\n  for (const w of [3, 2, 1]){\r\n    for (let at = 0; at + w * 3 <= sigs.length; at++){\r\n      let clash = false\r\n      for (let j = at; j < at + w * 3; j++) if (covered.has(j)){ clash = true; break }\r\n      if (clash) continue\r\n      const pat = sigs.slice(at, at + w).join('||')\r\n      if ([1, 2].every(k => sigs.slice(at + k * w, at + (k + 1) * w).join('||') === pat)){\r\n        loops += 1\r\n        for (let j = at; j < at + w * 3; j++) covered.add(j)\r\n        at += w * 3 - 1\r\n      }\r\n    }\r\n  }\r\n  const loopSteps = covered.size\r\n  const loopRefs = [...covered].sort((x, y) => x - y).map(j => seq[j].ref)\r\n  if (loopSteps >= R.LOOP.medium) push('loop', loopSteps >= R.LOOP.high ? 'high' : 'medium', loopRefs, { k: 'sigLoop', p: [loops, loopSteps] })\r\n\r\n  // 工具失败（沿用现有判定 v = error）\r\n  const fails = calls.filter(c => c.failed)\r\n  const failRate = total > 0 ? fails.length / total : 0\r\n  if (fails.length >= R.FAIL.medium.count || (total >= R.FAIL.medium.minCalls && failRate >= R.FAIL.medium.rate)){\r\n    const sev = failRate >= R.FAIL.high.rate && fails.length >= R.FAIL.high.count ? 'high' : 'medium'\r\n    push('toolFail', sev, fails.map(c => c.ref), { k: 'sigFail', p: [fails.length, total, Math.round(failRate * 100)] })\r\n  }\r\n\r\n  // 慢调用：绝对 120 秒\r\n  const slow = calls.filter(c => c.dur >= R.SLOW_SEC).sort((a, b) => b.dur - a.dur)\r\n  if (slow.length >= R.SLOW.low) push('slowCall', slow.length >= R.SLOW.medium ? 'medium' : 'low', slow.map(c => c.ref), { k: 'sigSlow', p: [slow.length, Math.round(slow[0].dur), slow[0].name] })\r\n\r\n  // 工具集中度：赫芬达尔指数\r\n  if (total >= R.HHI.minCalls){\r\n    const cnt = new Map()\r\n    for (const c of calls) cnt.set(c.name, (cnt.get(c.name) ?? 0) + 1)\r\n    let hhi = 0, top = null, topN = 0\r\n    for (const [name, n] of cnt){ hhi += (n / total) ** 2; if (n > topN){ topN = n; top = name } }\r\n    // code 模式外层全是 run_code，集中度必然 100%、说明不了任何事——真实工具在脚本里，本版未展开，跳过\r\n    if (hhi >= R.HHI.min && !ANALYSIS_RULES.CODE_TOOLS.includes(top)) push('concentration', 'low', calls.filter(c => c.name === top).map(c => c.ref), { k: 'sigHhi', p: [Math.round(hhi * 1000) / 1000, top, Math.round(topN / total * 100)] })\r\n  }\r\n\r\n  // 上下文占用：每次请求按当时的模型换算窗口（contextOccupancy）；窗口表过时（有样本超窗）时不出任何上下文信号\r\n  const occ = contextOccupancy(lane)\r\n  const compStarts = (lane.compaction?.starts ?? [])\r\n  if (occ.valid && occ.samples.length > 0){\r\n    // 窗口值不可信而被略过的样本没有占用：不参与比较，而且把比较链在它这里断开——它两侧不跨着比（评审 P2-3）\r\n    let peak = 0, peakNode = null\r\n    const ups = [], downs = []\r\n    let compacted = 0\r\n    let prev = null\r\n    for (const sm of occ.samples){\r\n      if (sm.ratio == null){ prev = null; continue }\r\n      const r = sm.ratio\r\n      if (r > peak){ peak = r; peakNode = sm.n }\r\n      // 窗口切换处也断开：300K@1M（30%）切到 128K 模型跑 100K（78%）不是骤升，只是换了尺子（第二轮评审 A）\r\n      if (prev !== null && prev.win === sm.win){\r\n        const d = r - prev.ratio\r\n        if (d >= R.CTX_JUMP) ups.push({ n: sm.n, from: prev.ratio, to: r })\r\n        if (d <= -R.CTX_JUMP){\r\n          const a = toWall(prev.n.s), b = toWall(sm.n.e)\r\n          const near = compStarts.some(t => t >= a && t <= b)\r\n          if (near) compacted += 1\r\n          downs.push({ n: sm.n, from: prev.ratio, to: r, near })\r\n        }\r\n      }\r\n      prev = sm\r\n    }\r\n    const nodeRef = n => ({ tl: (n.tools ?? [])[0] ?? null, n })\r\n    if (ups.length > 0) push('ctxJump', 'medium', ups.map(x => nodeRef(x.n)), { k: 'sigCtxUp', p: [ups.length, Math.round(ups[0].from * 100), Math.round(ups[0].to * 100)] })\r\n    if (downs.length > 0) push('ctxDrop', 'info', downs.map(x => nodeRef(x.n)), { k: 'sigCtxDown', p: [downs.length, Math.round(downs[0].from * 100), Math.round(downs[0].to * 100), compacted] })\r\n    if (peak >= R.CTX_PEAK.low) push('ctxPeak', peak >= R.CTX_PEAK.high ? 'high' : peak >= R.CTX_PEAK.medium ? 'medium' : 'low', [nodeRef(peakNode)], { k: 'sigCtxPeak', p: [Math.round(peak * 1000) / 10, occ.peakWin] })\r\n  }\r\n\r\n  // 压缩发生 / 待办陈旧 / 换策略恢复\r\n  const comp = lane.compaction\r\n  if (comp && comp.starts.length >= 1) push('compaction', 'info', [], { k: 'sigCompaction', p: [comp.starts.length, (comp.prunes ?? 0) >= R.PRUNE_NOTE ? comp.prunes : 0] })\r\n  const todo = lane.todoReminders ?? 0\r\n  if (todo >= R.TODO.low) push('todoStale', todo >= R.TODO.medium ? 'medium' : 'low', [], { k: 'sigTodo', p: [todo] })\r\n  if (adaptive.length > 0) push('adaptiveRecovery', 'info', adaptive, { k: 'sigAdaptive', p: [adaptive.length] })\r\n\r\n  out.sort((a, b) => SIGNAL_SEV[b.severity] - SIGNAL_SEV[a.severity] || b.count - a.count)\r\n  return out\r\n}\r\n\r\n/**\r\n * 上下文占用（吴昊 2026-09-07 拍板）：每次请求按**当时的模型**换算窗口——节点自带 ctxWin（上传链路\r\n * 解析时取该 assistant/message 之前最近一条 request/context 的 contextWindow，宿主报了真值优先，\r\n * 没有再查模型表），缺席时退回泳道级窗口（最后一条 request/context）或会话模型的表值。\r\n * 健全性守卫沿用：任何一个样本的 token 超过它的窗口，就视为窗口表过时，valid=false，\r\n * 展示端退回绝对 token（绝不显示超过 100% 的占用）；守卫按窗口分别算，见函数内注释。\r\n * @returns { samples:[{n,tok,win,ratio}] 按结束时间序, valid, peakTok, peakRatio, peakWin, peakNode, windows:[去重后的窗口] }\r\n */\r\nfunction contextOccupancy(lane){\r\n  const fallback = lane.ctxWindow ?? contextWindowFor(lane.model)\r\n  const own = [...lane.main, ...lane.detours].filter(n => !n.sub && !n.evt && !n.live && (n.inTok != null || n.cacheTok != null)).sort((a, b) => a.e - b.e || a.s - b.s)\r\n  const tokOf = n => (n.inTok ?? 0) + (n.cacheTok ?? 0)\r\n  // 守卫按窗口算：某个窗口下有样本超过它，这个窗口值就不可信（big2 里中转站给的 262144 窗口跑了 595K 的请求），\r\n  // 只把该窗口下的样本作废（ratio = null），别的窗口照常——一条中转站的错报不该让整场退回绝对值。\r\n  const stale = new Set()\r\n  for (const n of own){ const win = n.ctxWin ?? fallback; if (win != null && tokOf(n) > win) stale.add(win) }\r\n  const samples = []\r\n  let peakTok = 0, peakRatio = 0, peakNode = null, peakWin = null, skipped = 0\r\n  const windows = []\r\n  for (const n of own){\r\n    const tok = tokOf(n)\r\n    const win = n.ctxWin ?? fallback\r\n    const ok = win != null && !stale.has(win)\r\n    if (ok && !windows.includes(win)) windows.push(win)\r\n    if (!ok) skipped += 1\r\n    const ratio = ok ? tok / win : null\r\n    samples.push({ n, tok, win: win ?? null, ratio })\r\n    if (tok > peakTok) peakTok = tok\r\n    if (ratio != null && ratio > peakRatio){ peakRatio = ratio; peakNode = n; peakWin = win }\r\n  }\r\n  const valid = own.length > 0 && skipped < own.length\r\n  if (!valid){ peakRatio = 0; peakWin = null; peakNode = own.reduce((b, n) => (b === null || tokOf(n) > tokOf(b)) ? n : b, null) }\r\n  return { samples, valid, peakTok, peakRatio, peakWin, peakNode, windows, skipped }\r\n}\r\n\r\n\r\nfunction buildData(fileTexts, fileNames){\r\n  const lanes = fileTexts.map((text, i) => {\r\n    const { rows, model, firstUser, turnEnds, userMsgs, compaction, todoReminders, ctxWindow } = buildLane(text)\r\n    const fname = fileNames?.[i] ?? null\r\n    // 工具级判定已在 buildLane 的全文上完成；这里做跨步骤盲目重试簇标注（会改工具判定），再步级聚合\r\n    const allEvs = []\r\n    for (const r of rows) for (const ev of r.events) allEvs.push(ev)\r\n    markRetryClusters(allEvs)\r\n    const main = []\r\n    const detours = []\r\n    let lastMain = null\r\n    for (const r of rows){\r\n      // 请求级失败标记（llm/retry / turn/end error）：判定在解析时定死，直接落支路\r\n      if (r.evt){\r\n        detours.push({ step: r.step, turn: r.turn, s: r.s, e: r.e, tools: [], rz: 0, rzTxt: '', v: 'error', evt: r.evt, label: r.label, why: r.why, attach: lastMain ? lastMain.step : 0 })\r\n        continue\r\n      }\r\n      const sv = stepVerdict(r.events)\r\n      const v = sv === null ? 'answer' : sv.v\r\n      const node = { step: r.step, turn: r.turn, s: r.s, e: r.e, tools: r.events, rz: r.rz, rzTxt: r.rzTxt, rzTxtFull: r.rzTxtFull, rzTok: r.rzTok, outTok: r.outTok, inTok: r.inTok, cacheTok: r.cacheTok, ctxWin: r.ctxWin, v, why: sv === null ? { k: 'noTools' } : sv.why, why2: sv === null ? undefined : sv.why2 }\r\n      if (v === 'ok' || v === 'answer'){\r\n        main.push(node); lastMain = node\r\n      } else {\r\n        detours.push({ ...node, attach: lastMain ? lastMain.step : 0 })\r\n      }\r\n    }\r\n    // 全程失败的会话（只有失败标记、没有一步成型）也照画——空白比失败更误导\r\n    if (rows.length === 0) throw new Error(tr('errNoSteps'))\r\n    const tools = rows.reduce((n, r) => n + r.events.length, 0)\r\n    const rz = rows.reduce((n, r) => n + r.rz, 0)\r\n    const rzTok = rows.some(r => r.rzTok != null) ? rows.reduce((n, r) => n + (r.rzTok ?? 0), 0) : null\r\n    const outTok = rows.some(r => r.outTok != null) ? rows.reduce((n, r) => n + (r.outTok ?? 0), 0) : null\r\n    const T = Math.round(Math.max(...rows.map(r => r.e)) * 10) / 10\r\n    return { key: 'l' + (i + 1), model, fname, firstUser, rows, main, detours, turnEnds, userMsgs, compaction, todoReminders, ctxWindow, preWindow: 0, stats: { steps: rows.length, tools, rz, rzTok, outTok, T, main: main.length, detours: detours.length } }\r\n  })\r\n  // 轴跨度贴合内容：短会话不再被 460s 固定下限压扁在左侧（×1.04 给右缘旗标留呼吸位）。\r\n  const Tmax = Math.round(Math.max(...lanes.map(l => l.stats.T), 10) * 1.04 * 10) / 10\r\n  // 同任务识别：全部文件首条用户消息一致 → 同一任务的多次跑，对比件（对齐线/锚点/盘点）启用。\r\n  // 判定与原因在 verdict.js 的 taskComparability（图例按 reason 说明为什么没启用）。\r\n  const sameTask = taskComparability(lanes.map(l => l.firstUser)).sameTask\r\n  return { Tmax, lanes, sameTask }\r\n}\r\n\r\n/* 轮次聚合（纯数据，对比模式的对齐线与支路盘点共用）。turn 缺失的旧日志统一记第 1 轮。 */\r\n\r\n/** 每轮支路聚合：Map(turn → { n, T, by:{error,retry,deadend} })。T 为墙钟秒——wall 把（可能折叠过的）坐标反查回墙钟，未折叠时传恒等函数。 */\r\nfunction turnDetourStats(lane, wall){\r\n  const m = new Map()\r\n  for (const d of lane.detours){\r\n    const t = d.turn ?? 1\r\n    const g = m.get(t) ?? { n: 0, T: 0, by: { error: 0, retry: 0, deadend: 0 } }\r\n    g.n += 1\r\n    g.T += Math.max(0, wall(d.e) - wall(d.s))\r\n    g.by[d.v] = (g.by[d.v] ?? 0) + 1\r\n    m.set(t, g)\r\n  }\r\n  return m\r\n}\r\n\r\n/** 每轮的收尾主干节点（该轮最后一个主干节点，即回答）：Map(turn → node)。main 按时间序，后者覆盖前者。 */\r\nfunction turnEndNodes(lane){\r\n  const m = new Map()\r\n  for (const n of lane.main) m.set(n.turn ?? 1, n)\r\n  return m\r\n}\r\n\r\n/** 每轮的起点时刻（主干与支路里该轮最早的节点开始）：Map(turn → s)。对齐线用它算\"本轮耗时\"。 */\r\nfunction turnStartTimes(lane){\r\n  const m = new Map()\r\n  for (const n of [...lane.main, ...lane.detours]){\r\n    const t = n.turn ?? 1\r\n    if (!m.has(t) || n.s < m.get(t)) m.set(t, n.s)\r\n  }\r\n  return m\r\n}\r\n\r\n/** 各泳道出现过的轮次并集，升序。 */\r\nfunction unionTurns(lanes){\r\n  const s = new Set()\r\n  for (const l of lanes) for (const n of [...l.main, ...l.detours]) s.add(n.turn ?? 1)\r\n  return [...s].sort((a, b) => a - b)\r\n}\r\n\r\n/* ==================== 空闲折叠：对话间等待压成细缝 ==================== */\r\nconst IDLE_MIN = 60   // 无活动超过此秒数的区间视为等待，折叠显示\r\n\r\n/* 稀疏模式与轨道标注的观感阈值（按 703 调用/686 步的真实会话校准；换语料不顺眼先调这里）。 */\r\nconst SPARSE_RULES = {\r\n  /** 当前窗口可见步数超过此值进入稀疏模式（标签分级 / 细弧线 / 聚合徽标）。 */\r\n  VISIBLE_STEPS: 90,\r\n  /** 聚合徽标：支路中心点像素间距 ≤ 此值归为同一密集段。 */\r\n  CLUSTER_GAP_PX: 26,\r\n  /** 聚合徽标：一段至少这么多条支路才出徽标。 */\r\n  CLUSTER_MIN: 4,\r\n  /** 稀疏模式保留标签：失败/扑空/重试步的条宽 ≥ 此值（px）。 */\r\n  KEEP_FAIL_W: 14,\r\n  /** 稀疏模式保留标签：任意步的条宽 ≥ 此值（px，长步本身就是信号）。 */\r\n  KEEP_LONG_W: 70,\r\n  /** 上下文压缩标注：相邻样本降幅 ≥ 此比例才标「⌄−N%」（0.2 = 掉两成）。 */\r\n  CTX_DROP: 0.2,\r\n}\r\n\r\n/**\r\n * Collapse idle stretches (no step/tool activity in any lane) into thin seams.\r\n * Mutates node/tool times into compressed coordinates, sets data.Tmax to the\r\n * compressed span, and attaches data.timeMap { segments, gaps, seam } for the\r\n * axis and for wall-clock display. Durations and stats stay wall-clock.\r\n */\r\n/** 折叠映射：原始秒 → 折叠坐标。compressTimeline 建图时用，实时轻量延长（extendLive）也用它。 */\r\nfunction timeMapFn({ segments, seam }){\r\n  return t => {\r\n    if (t <= segments[0].rs) return segments[0].cs - (segments[0].rs - t)\r\n    for (let i = segments.length - 1; i >= 0; i--){\r\n      const g = segments[i]\r\n      if (t < g.rs) continue\r\n      if (t <= g.re) return g.cs + (t - g.rs)\r\n      const next = segments[i + 1]\r\n      const gapLen = next ? next.rs - g.re : 1\r\n      return g.cs + (g.re - g.rs) + Math.min(1, (t - g.re) / gapLen) * seam\r\n    }\r\n    return t\r\n  }\r\n}\r\n\r\n/** 有运行中节点时给时间轴留的余量（秒）：轻量延长在余量内只改节点，不动轴；用完再整图重画。 */\r\nfunction liveHeadroom(data){\r\n  const anyLive = data.lanes.some(l => l.main.some(n => n.live) || l.detours.some(n => n.live))\r\n  return anyLive ? Math.max(30, Math.round(data.Tmax * 0.08)) : 0\r\n}\r\n\r\nfunction compressTimeline(data){\r\n  const iv = []\r\n  for (const l of data.lanes){\r\n    for (const arr of [l.main, l.detours]){\r\n      for (const n of arr){\r\n        iv.push([n.s, Math.max(n.e, n.s)])\r\n        for (const tl of n.tools ?? []){\r\n          if (tl.s != null) iv.push([tl.s, Math.max(tl.e ?? tl.s, tl.s)])\r\n        }\r\n      }\r\n    }\r\n  }\r\n  data.timeMap = null\r\n  if (iv.length === 0) return\r\n  iv.sort((a, b) => a[0] - b[0])\r\n  const act = []\r\n  for (const [s, e] of iv){\r\n    const last = act[act.length - 1]\r\n    if (last && s <= last[1] + IDLE_MIN) last[1] = Math.max(last[1], e)\r\n    else act.push([s, e])\r\n  }\r\n  if (act.length <= 1) return\r\n  const active = act.reduce((n, [s, e]) => n + (e - s), 0)\r\n  const seam = Math.min(30, Math.max(1, Math.round(active * 0.015 * 10) / 10))\r\n  const segments = []\r\n  const gaps = []\r\n  let c = Math.min(act[0][0], IDLE_MIN)\r\n  for (let i = 0; i < act.length; i++){\r\n    const [rs, re] = act[i]\r\n    segments.push({ rs, re, cs: c })\r\n    c += re - rs\r\n    if (i < act.length - 1){\r\n      gaps.push({ c, skipped: act[i + 1][0] - re })\r\n      c += seam\r\n    }\r\n  }\r\n  const map = timeMapFn({ segments, seam })\r\n  const seen = new Set()\r\n  const remap = n => {\r\n    if (seen.has(n)) return\r\n    seen.add(n)\r\n    n.s = map(n.s)\r\n    n.e = map(n.e)\r\n    for (const tl of n.tools ?? []){\r\n      if (seen.has(tl)) continue\r\n      seen.add(tl)\r\n      if (tl.s != null) tl.s = map(tl.s)\r\n      if (tl.e != null) tl.e = map(tl.e)\r\n    }\r\n  }\r\n  for (const l of data.lanes){\r\n    l.main.forEach(remap)\r\n    l.detours.forEach(remap)\r\n  }\r\n  data.Tmax = Math.max(c, 60)\r\n  data.timeMap = { segments, gaps, seam }\r\n}\r\n\r\n/** Compressed time → wall-clock seconds (for the playback clock). */\r\nfunction wallClock(t){\r\n  if (!DATA || !DATA.timeMap) return t\r\n  const segs = DATA.timeMap.segments\r\n  for (let i = segs.length - 1; i >= 0; i--){\r\n    const g = segs[i]\r\n    if (t >= g.cs) return Math.min(g.re, g.rs + (t - g.cs))\r\n  }\r\n  return t\r\n}\r\n\r\n/* ============================ 布局 ============================ */\r\nconst X0 = 56, AXIS_W = 1500\r\n// 缩放窗口：VIEW=null 显示整图；否则 [t0,t1]（折叠后坐标）。x() 把时间映射进当前窗口。\r\nlet VIEW = null\r\nconst viewT0 = () => VIEW ? VIEW.t0 : 0\r\nconst viewSpan = () => VIEW ? VIEW.t1 - VIEW.t0 : TMAX\r\nconst x = t => X0 + (t - viewT0()) / viewSpan() * AXIS_W\r\nlet TMAX = 460\r\nlet LAYOUT = {}\r\nlet LANE_GAP = 40\r\nlet tracksOn = true   // 数据轨道开关（📊 轨道按钮），关掉即回到纯迷宫布局\r\n\r\n/* ============================ 视图模式：时间轴 / 步序 ============================\r\n   时间轴（默认）：x = 折叠后的墙钟时间，节点宽度 = 步骤耗时。\r\n   步序（issue #9）：每个步骤（主干一步，以及挂在它后面的支路各一步）占一个等宽槽位，\r\n   按执行顺序排开——长时间等待（哪怕不到 IDLE_MIN 没被折叠）不再把工作流挤成一条缝。\r\n   步序只用于单会话；对比视图（≥2 泳道）保持时间轴。\r\n   两种模式共用同一份 DATA：步序把 s/e 改写成槽位坐标、原折叠坐标存到 _s/_e，\r\n   切回时间轴原样还原（无损）。详情、提示、分析一律按真实时间显示，与当前模式无关。 */\r\nlet VIEW_MODE = 'time'\r\nlet STEP_PLAN = null\r\nconst stepModeOn = () => VIEW_MODE === 'step' && STEP_PLAN != null\r\n/** 节点/工具的真实（折叠后）坐标：步序视图存在 _s/_e，时间视图就是 s/e。 */\r\nconst rawS = o => o._s !== undefined ? o._s : o.s\r\nconst rawE = o => o._e !== undefined ? o._e : o.e\r\nconst rawDur = o => Math.max(rawE(o) - rawS(o), 0)\r\n\r\n/** 视图模式按钮的可访问状态：aria-pressed 表达选中；对比视图下禁用步序并说明原因。 */\r\nfunction updateModeButtons(){\r\n  const mt = document.getElementById('btnModeTime'), ms = document.getElementById('btnModeStep')\r\n  if (!mt || !ms) return\r\n  const single = !DATA || DATA.lanes.length <= 1\r\n  mt.setAttribute('aria-pressed', String(VIEW_MODE !== 'step'))\r\n  ms.setAttribute('aria-pressed', String(VIEW_MODE === 'step'))\r\n  mt.title = tr('modeTimeTitle')\r\n  ms.title = single ? tr('modeStepTitle') : tr('modeStepOnly')\r\n  mt.disabled = false\r\n  ms.disabled = !single\r\n}\r\n\r\n/** 把 DATA 切到步序坐标（on=true）或还原回折叠时间坐标（on=false）。幂等。 */\r\nfunction applyStepLayout(on){\r\n  if (!DATA) return\r\n  if (on && DATA.lanes.length === 1){\r\n    if (DATA._timeTmax === undefined) DATA._timeTmax = DATA.Tmax\r\n    STEP_PLAN = layoutStepOrder(DATA.lanes[0])\r\n    DATA.Tmax = STEP_PLAN.total\r\n    TMAX = STEP_PLAN.total\r\n    return\r\n  }\r\n  for (const l of DATA.lanes) restoreStepOrder(l)\r\n  STEP_PLAN = null\r\n  if (DATA._timeTmax !== undefined){ DATA.Tmax = DATA._timeTmax; delete DATA._timeTmax }\r\n  TMAX = DATA.Tmax + liveHeadroom(DATA)\r\n}\r\n\r\n/** 切视图模式：重建几何、复位缩放与游标；详情面板按真实时间渲染，无需关闭。 */\r\nfunction setViewMode(mode){\r\n  mode = mode === 'step' && DATA && DATA.lanes.length === 1 ? 'step' : 'time'\r\n  if (mode === VIEW_MODE){ updateModeButtons(); return }\r\n  VIEW_MODE = mode\r\n  applyStepLayout(mode === 'step')\r\n  VIEW = null\r\n  playing = false\r\n  playEnded = true\r\n  if (timer){ clearInterval(timer); timer = 0 }\r\n  updatePlayBtn()\r\n  updateModeButtons()\r\n  renderLegend()\r\n  t = TMAX\r\n  build()\r\n  render()\r\n  scrollToMain()\r\n}\r\ndocument.getElementById('btnModeTime').addEventListener('click', () => setViewMode('time'))\r\ndocument.getElementById('btnModeStep').addEventListener('click', () => setViewMode('step'))\r\n\r\n/**\r\n * 该泳道的数据轨道规格：工具调用密度恒在；Token 脉冲与上下文压力只在日志真有\r\n * usage 数据时出现（没有就不画，不占高度——诚实规则：不画没有数据支撑的轨道）。\r\n * 子代理聚合节点的 token 不进父泳道轨道（那是子代理自己上下文窗口里的量）。\r\n */\r\nfunction laneTrackSpec(l){\r\n  if (!tracksOn) return { h: 0, dens: 0, tok: 0, ctx: 0 }\r\n  const own = [...l.main, ...l.detours].filter(n => !n.sub)\r\n  const hasTok = own.some(n => n.inTok != null || n.outTok != null || n.rzTok != null)\r\n  const hasCtx = own.some(n => n.inTok != null || n.cacheTok != null)\r\n  // 高度按数据密度给足：轨道是数据主角，不是脚注（空间来自泳道内空转区的收紧）。\r\n  // 每条轨道自带 16px 标题行（名称 + 行内图例 + 峰值标注），内容区在其下。\r\n  const dens = 40, tok = hasTok ? 92 : 0, ctx = hasCtx ? 100 : 0\r\n  return { h: dens + tok + ctx + 8, dens, tok, ctx }\r\n}\r\n\r\nfunction computeLayout(lanes){\r\n  // Lane geometry grows with the packed slot count from assignLanes (not the\r\n  // raw detour count) so no curve can leave the canvas: mainY sits below the\r\n  // band header plus all up-detour slots, regionBottom clears all down-detour\r\n  // slots plus the data-track zone, and the next lane starts below that.\r\n  // parH reserves the parallel-tool sub-bar zone directly under the main path\r\n  // (one 9px row per concurrent call); down-detour slots and below-row labels\r\n  // shift past it.\r\n  const layout = {}\r\n  let regionTop = 30\r\n  lanes.forEach(l => {\r\n    const up = l._slotsUp ?? 0\r\n    const down = l._slotsDown ?? 0\r\n    const maxPar = Math.max(0, ...l.main.map(n => n.tools.length >= 2 ? n.tools.length : 0))\r\n    const parH = maxPar > 0 ? maxPar * 9 + 8 : 0\r\n    const trk = laneTrackSpec(l)\r\n    // 空间收紧（2026-08-26 对照实测）：没有上方支路时泳道头到主干曾固定空转 82px，\r\n    // 收到 58（节点上方标签仍让过 30px 带头）；主干到轨道 44→36（正好放下下方标签行）；\r\n    // 轨道底垫 12→8。省出的高度全部给了加高后的轨道。\r\n    const mainY = regionTop + (up > 0 ? 34 + up * LANE_GAP + 48 : 58)\r\n    const trackTop = mainY + parH + down * LANE_GAP + 36\r\n    const regionBottom = trackTop + trk.h + (trk.h > 0 ? 8 : 14)\r\n    layout[l.key] = { top: regionTop + 24, mainY, up, down, parH, regionTop, regionBottom, trk, trackTop }\r\n    regionTop = regionBottom + 66\r\n  })\r\n  return layout\r\n}\r\n\r\n/* ============================ 渲染 ============================ */\r\nconst svg = document.getElementById('svg')\r\nconst svgScrollEl = document.getElementById('svgscroll')\r\nconst svgWrapEl = document.getElementById('svgwrap')\r\nconst NS = 'http://www.w3.org/2000/svg'\r\n\r\n/* ==================== 画布适配：整图 fit ↔ 宽度铺满 + 纵向滚动 ====================\r\n   viewBox + meet fit 在内容偏高时被高度卡死：1560×1889 塞进 1230×450 只有 0.24×，\r\n   节点文字糊成一片、七成画布留白。缩放跌破可读下限时改为按宽度铺满（时间轴是语义\r\n   主轴，必须占满宽度），泳道方向交给纵向滚动。 */\r\nconst FIT_FLOOR = 0.5   // 整图 fit 缩放低于此值时 11px 标签实际不足 5.5px\r\nconst axisBarEl = document.getElementById('axisbar')\r\nconst tickLabels = []   // build 期记下的刻度文字，供钉住的轴条复用\r\n\r\nfunction applyFit(){\r\n  if (!DATA) return\r\n  const w = svgScrollEl.clientWidth\r\n  let h = svgScrollEl.clientHeight\r\n  if (w === 0 || h === 0) return\r\n  // 信箱留白收编：内容缩放后比容器矮时，容器高度贴内容（页面纵向可滚，矮下来把\r\n  // 分析区顶上来，不再上下各空一条）。dataset.fullH 记住 CSS 期望高度供放大时恢复。\r\n  if (!svgWrapEl.style.height) svgWrapEl.dataset.fullH = String(h)\r\n  const fullH = Number(svgWrapEl.dataset.fullH || h)\r\n  const natural = Math.ceil(DATA.viewH * (w / 1560)) + 6\r\n  const target = Math.min(fullH, Math.max(280, natural))\r\n  if (Math.abs(svgWrapEl.clientHeight - target) > 4){\r\n    svgWrapEl.style.height = target + 'px'\r\n    h = target\r\n  }\r\n  const scroll = Math.min(w / 1560, h / DATA.viewH) < FIT_FLOOR\r\n  svgWrapEl.classList.toggle('scroll', scroll)\r\n  svg.style.height = scroll ? Math.round(DATA.viewH * w / 1560) + 'px' : '100%'\r\n  // 整图模式纵向居中；滚动模式必须顶对齐，否则滚动内容会被挤出容器\r\n  svg.setAttribute('preserveAspectRatio', scroll ? 'xMidYMin meet' : 'xMidYMid meet')\r\n  axisBarEl.style.height = Math.round(20 * w / 1560) + 'px'\r\n  if (scroll) renderAxisBar()\r\n  updateZoomHint()\r\n}\r\n\r\n/** 钉住轴条：按 build 记下的刻度重画一份（与主 SVG 同一 x 映射，宽度比例一致）。 */\r\nfunction renderAxisBar(){\r\n  while (axisBarEl.firstChild) axisBarEl.removeChild(axisBarEl.firstChild)\r\n  for (const t of tickLabels){\r\n    const tx = el('text', { x: t.x, y: 14, 'text-anchor': 'middle', class: t.cls })\r\n    if (t.fill) tx.setAttribute('fill', t.fill)\r\n    tx.textContent = t.text\r\n    axisBarEl.appendChild(tx)\r\n  }\r\n}\r\n\r\n/** 操作提示随适配模式走：滚动模式下普通滚轮归纵向滚动，缩放让给 ⌘/Ctrl+滚轮。 */\r\nfunction updateZoomHint(){\r\n  const el = document.querySelector('.zoomhint')\r\n  if (el) el.textContent = svgWrapEl.classList.contains('scroll') ? tr('zoomhintScroll') : tr('zoomhint')\r\n}\r\n\r\n// 容器尺寸变化只需重算适配（支路装箱走 viewBox 单位，与像素宽度无关）\r\nif (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => applyFit()).observe(svgScrollEl)\r\nconst MAX_LANES = 5\r\nconst MAIN_COLOR = { l1: '#2d6a8f', l2: '#a06a35', l3: '#6d55a3', l4: '#2f7d5f', l5: '#a04b62' }\r\nconst LANEC = []   // 每条泳道的成套颜色 {main,title,bg,edge,head}，readPalette 按主题填充\r\nconst VCOLOR = { error: '#c0453f', deadend: '#98a1ad', retry: '#88919f', ok: '#3f7d55', answer: '#3f7d55' }\r\nconst laneIdx = key => Number(key.slice(1)) - 1\r\n\r\n/* ==================== 主题：CSS 变量单真相源，SVG 属性色经 readPalette 取值 ==================== */\r\nlet THEME = 'light'\r\nconst SVGC = {}   // build 期使用的 SVG 属性色（文本 fill 走 CSS 类，不经此处）\r\n\r\n/** 从当前主题的 CSS 变量读入全部 SVG 属性色（含 MAIN_COLOR/LANEC/VCOLOR），build 前调用。 */\r\nfunction readPalette(){\r\n  const cs = getComputedStyle(document.documentElement)\r\n  const v = n => cs.getPropertyValue(n).trim()\r\n  LANEC.length = 0\r\n  for (let i = 1; i <= MAX_LANES; i++){\r\n    LANEC.push({ main: v(`--lane${i}-main`), title: v(`--lane${i}-title`), bg: v(`--lane${i}-bg`), edge: v(`--lane${i}-edge`), head: v(`--lane${i}-head`) })\r\n    MAIN_COLOR['l' + i] = LANEC[i - 1].main\r\n  }\r\n  VCOLOR.error = v('--err'); VCOLOR.deadend = v('--dead'); VCOLOR.retry = v('--retry')\r\n  VCOLOR.ok = v('--ans'); VCOLOR.answer = v('--ans')\r\n  SVGC.nodeline = v('--nodeline')\r\n  SVGC.grid = v('--grid'); SVGC.seam = v('--seam'); SVGC.seamEdge = v('--seam-edge'); SVGC.seamTxt = v('--seam-txt')\r\n  SVGC.turnSep = v('--turnsep'); SVGC.turnSepTxt = v('--turnsep-txt'); SVGC.back = v('--backarc')\r\n  SVGC.milestone = v('--milestone')\r\n  // 数据轨道用色：工具类别 5 色 + Token 脉冲堆叠 4 色 + 上下文压力曲线/阈值\r\n  SVGC.cat = { read: v('--read'), search: v('--grep'), shell: v('--bash'), edit: v('--web'), other: v('--other') }\r\n  SVGC.tokCache = v('--tok-cache'); SVGC.tokIn = v('--tok-in'); SVGC.tokRz = v('--tok-rz'); SVGC.tokOut = v('--tok-out')\r\n  SVGC.ctxLine = v('--ctx-line'); SVGC.ctxFill = v('--ctx-fill'); SVGC.ctxWarn = v('--ctx-warn'); SVGC.ctxCrit = v('--ctx-crit')\r\n  SVGC.turnBand = v('--turnband'); SVGC.panel = v('--panel')\r\n}\r\n\r\n/**\r\n * 泳道的上下文窗口（带健全性守卫）：CONTEXT_WINDOWS 表匹配之上，若观测到的\r\n * 上下文峰值超过表值，说明表对该模型已过时——此时退回 null（绝对值显示），\r\n * 绝不显示超过 100% 的占用（诚实规则：表可能错，观测不会）。\r\n */\r\nfunction laneWindow(model, peak){\r\n  const w = contextWindowFor(model)\r\n  return w != null && peak > w ? null : w\r\n}\r\n\r\n/** 轨道用的工具类别：读取 / 检索 / 命令 / 编辑 / 其他（决定密度轨道刻线颜色）。 */\r\nfunction toolCat(name){\r\n  if (name === 'read' || name === 'read_image') return 'read'\r\n  if (name === 'grep' || name === 'web_search' || name === 'glob' || name === 'find') return 'search'\r\n  if (name === 'bash' || name === 'python3' || name === 'curl' || name === 'run_code' || name === 'node') return 'shell'\r\n  if (name === 'write' || name === 'edit' || name === 'todo_write') return 'edit'\r\n  return 'other'\r\n}\r\n\r\n/**\r\n * 切换主题：置根元素 data-theme + colorScheme（原生控件跟随），重读调色板并全量重建。\r\n * mode 非 'dark' 一律按 'light'；force 用于导出时的临时切换（同值也重建）。\r\n */\r\nfunction setTheme(mode, force){\r\n  mode = mode === 'dark' ? 'dark' : 'light'\r\n  if (mode === THEME && !force) return\r\n  THEME = mode\r\n  if (mode === 'dark') document.documentElement.setAttribute('data-theme', 'dark')\r\n  else document.documentElement.removeAttribute('data-theme')\r\n  document.documentElement.style.colorScheme = mode\r\n  readPalette()\r\n  if (DATA){ build(); render() }\r\n}\r\nconst TOOL_LABEL = { bash: 'bash', grep: 'grep', read: 'read', web_search: 'web', python3: 'python', curl: 'curl' }\r\nconst tlabel = n => TOOL_LABEL[n] ?? n\r\nconst vlabel = v => ({ error: tr('vError'), deadend: tr('vDead'), retry: tr('vRetry'), ok: tr('vOk'), answer: tr('vAnswer') }[v] ?? v)\r\nconst laneName = lane => DATA.lanes.length === 1 ? tr('laneCur') : tr('laneN')(laneIdx(lane.key) + 1)\r\n\r\n/** 对比件开关：≥2 条泳道且识别为同一任务的多次跑（buildData 的 sameTask）。 */\r\nconst cmpOn = () => DATA != null && DATA.lanes.length >= 2 && DATA.sameTask === true\r\n\r\n/** Rebuild the legend from the rendered data: lane entries, then verdict swatches. */\r\nfunction renderLegend(){\r\n  const lg = []\r\n  if (DATA.lanes.length === 1){\r\n    const m = DATA.lanes[0].model\r\n    lg.push(`<span class=\"lg\"><span class=\"ln\" style=\"border-color:${LANEC[0].main}\"></span>${tr('lgMain')(esc(m ?? ''))}</span>`)\r\n  } else {\r\n    DATA.lanes.forEach((l, i) => {\r\n      lg.push(`<span class=\"lg\"><span class=\"ln\" style=\"border-color:${LANEC[i]?.main ?? LANEC[0].main}\"></span>${tr('lgMainN')(i + 1, esc(l.model ?? ''))}</span>`)\r\n    })\r\n  }\r\n  lg.push(`<span class=\"lg\" title=\"${tr('lgOutTitle')}\"><span class=\"ln dt\"></span>${tr('lgOut')}</span>`)\r\n  lg.push(`<span class=\"lg\" title=\"${tr('lgBackTitle')}\"><span class=\"ln bk\"></span>${tr('lgBack')}</span>`)\r\n  lg.push(`<span class=\"lg\"><span class=\"sw er\"></span>${tr('vError')}</span>`)\r\n  lg.push(`<span class=\"lg\"><span class=\"sw de\"></span>${tr('vDead')}</span>`)\r\n  lg.push(`<span class=\"lg\"><span class=\"sw rt\"></span>${tr('vRetry')}</span>`)\r\n  lg.push(`<span class=\"lg\"><span class=\"sw an\"></span>${tr('lgAnswer')}</span>`)\r\n  if (stepModeOn()) lg.push(`<span class=\"lg\">${tr('lgStep')}</span>`)\r\n  else if (DATA.timeMap) lg.push(`<span class=\"lg\">${tr('lgIdle')}</span>`)\r\n  if (cmpOn()){\r\n    lg.push(`<span class=\"lg\" title=\"${tr('lgSameTaskTitle')}\">${tr('lgSameTask')(DATA.lanes.length)}</span>`)\r\n    lg.push(`<span class=\"lg\" title=\"${tr('lgAlignTitle')}\"><span class=\"sw ms\"></span>${tr('lgAlign')}</span>`)\r\n    lg.push(`<span class=\"lg\" title=\"${tr('lgAnchorTitle')}\"><span class=\"sw anc\"></span>${tr('lgAnchor')}</span>`)\r\n  } else if (DATA.lanes.length >= 2){\r\n    // 图例要说真话：缺首条用户消息时不是「任务不同」，是「没法判定」——原因由 taskComparability 给出\r\n    const noFu = taskComparability(DATA.lanes.map(l => l.firstUser ?? '')).reason === 'no-first-user'\r\n    lg.push(`<span class=\"lg\" title=\"${tr(noFu ? 'lgNoFirstUserTitle' : 'lgDiffTaskTitle')}\">${tr(noFu ? 'lgNoFirstUser' : 'lgDiffTask')}</span>`)\r\n  }\r\n  document.getElementById('legend').innerHTML = lg.join('')\r\n}\r\n\r\nfunction el(name, attrs){\r\n  const n = document.createElementNS(NS, name)\r\n  for (const k in attrs) n.setAttribute(k, attrs[k])\r\n  return n\r\n}\r\n\r\nconst pathEls = []\r\nconst nodeEls = []\r\nconst markEls = []\r\nconst msEls = []\r\nconst labRows = {}\r\nconst wEst = s => s.length * 5.9 + 6\r\n\r\n/**\r\n * Greedy interval packing of detours into vertical slots: a slot is reusable\r\n * once its previous occupant's full horizontal footprint — out-arc from the\r\n * attach point, bar, back-arc bulge, below-bar label — has cleared a safety\r\n * gap, in current-window pixel coordinates. Long sessions collapse from\r\n * one-slot-per-detour to max-concurrent-overlap, so viewH stays flat instead\r\n * of shrinking the whole maze into a sliver. First-choice side still\r\n * alternates below/above by detour index to keep the familiar look when\r\n * slots are free. Runs per build (footprints depend on the zoom window);\r\n * computeLayout then sizes the band from _slotsUp/_slotsDown, and _y is\r\n * assigned afterwards by assignDetourY.\r\n */\r\nfunction assignLanes(lane){\r\n  const downEnd = [], upEnd = []   // per-slot rightmost occupied x\r\n  const GAPX = 26\r\n  lane.detours.forEach((d, i) => {\r\n    const attach = lane.main.find(n => n.step === d.attach)\r\n    const ax = x(attach ? attach.e : d.s)\r\n    const left = Math.min(ax, x(d.s)) - 8\r\n    // 右边界盖住三样：回程弧右鼓包(x(e)+~30)、出程弧控制点(ax+90 的贝塞尔实际最右\r\n    // 不超 ax+~70)、条形中点下方的标签(可能带工具后缀,多留 30)。\r\n    const labelHalf = wEst(nodeLabel(d)) / 2 + 30\r\n    const right = Math.max(x(d.e) + 34, ax + 70, (x(d.s) + x(d.e)) / 2 + labelHalf)\r\n    for (let k = 0; ; k++){\r\n      const useDown = (k + i) % 2 === 0\r\n      const arr = useDown ? downEnd : upEnd\r\n      const s = Math.floor(k / 2)\r\n      if (arr[s] === undefined || arr[s] + GAPX <= left){\r\n        arr[s] = right\r\n        d._lane = useDown ? s + 1 : -(s + 1)\r\n        break\r\n      }\r\n    }\r\n  })\r\n  lane._slotsDown = downEnd.length\r\n  lane._slotsUp = upEnd.length\r\n}\r\n\r\n/** 支路 y 定位：槽位 × 槽距；主干下方槽让过并行分行区。须在 computeLayout 之后调用。 */\r\nfunction assignDetourY(lane){\r\n  const lay = LAYOUT[lane.key]\r\n  lane.detours.forEach(d => {\r\n    d._y = lay.mainY + d._lane * LANE_GAP + (d._lane > 0 ? lay.parH : 0)\r\n  })\r\n}\r\n\r\n/** Element horizontal-visibility cull for the zoom window (generous margin keeps arcs whole). */\r\nconst xVisible = (s, e) => x(Math.max(e, s)) >= X0 - 60 && x(Math.min(s, e)) <= X0 + AXIS_W + 60\r\n\r\nfunction build(){\r\n  // 全量重建会移除悬停中的节点，mouseleave 永远不会来——悬停卡随重建一并收掉，\r\n  // 否则锚点第二击、缩放等触发重建后 tooltip 残留在画面上直到下次悬停。\r\n  document.getElementById('tip').style.display = 'none'\r\n  hoverDet = null\r\n  while (svg.firstChild) svg.removeChild(svg.firstChild)\r\n  pathEls.length = 0; nodeEls.length = 0; markEls.length = 0; msEls.length = 0\r\n  for (const k of Object.keys(labRows)) delete labRows[k]\r\n  // 装箱 → 布局 → 画布高度全按当前缩放窗口重算：整图态支路密集共用少数槽位,\r\n  // 放大到局部后同批支路自动重新摊开。\r\n  DATA.lanes.forEach(assignLanes)\r\n  LAYOUT = computeLayout(DATA.lanes)\r\n  DATA.viewH = Math.max(...DATA.lanes.map(l => LAYOUT[l.key].regionBottom)) + 30\r\n  DATA.lanes.forEach(assignDetourY)\r\n  svg.setAttribute('viewBox', `0 0 1560 ${DATA.viewH}`)\r\n\r\n  const defs = el('defs', {})\r\n  defs.appendChild(el('marker', { id: 'arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }))\r\n      .appendChild(el('path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: SVGC.back }))\r\n  defs.appendChild(el('clipPath', { id: 'clipTime' }))\r\n      .appendChild(el('rect', { x: X0 - 14, y: 0, width: AXIS_W + 28, height: DATA.viewH }))\r\n  svg.appendChild(defs)\r\n\r\n  // Paint order: clipped tick layer under the static lane chrome, clipped time\r\n  // content above it — zoomed-out-of-window geometry can never smear the page.\r\n  const gTicks = svg.appendChild(el('g', { 'clip-path': 'url(#clipTime)' }))\r\n  const gStatic = svg.appendChild(el('g', {}))\r\n  const gTime = svg.appendChild(el('g', { 'clip-path': 'url(#clipTime)' }))\r\n\r\n  const TS = tickStep(viewSpan())\r\n  // Sub-minute tick steps need second precision: fmtT alone renders every\r\n  // deep-zoom label as the same \"3m\".\r\n  // 轴标签精度跟着刻度步长走：fmtT 对 ≥10h 只留整数，14h 跨度里连着六枚刻度都写成\r\n  // \"13h\"，等于没标。步长小于 1h 时保留一位小数。\r\n  const axisLab = rt => {\r\n    if (rt >= 3600) return (rt / 3600).toFixed(TS >= 3600 ? 0 : 1) + 'h'\r\n    if (rt >= 120) return Math.round(rt / 60) + 'm'\r\n    return (Math.round(rt * 10) / 10) + 's'\r\n  }\r\n  const tickLab = TS < 60\r\n    ? rt => rt >= 120 ? Math.floor(rt / 60) + 'm' + String(Math.round(rt % 60)).padStart(2, '0') + 's' : fmtT(rt)\r\n    : axisLab\r\n  // 折叠时间轴上刻度按活动段分别铺，段与段的标签会撞在一起（实测轴头糊成\r\n  // \"59m1.6m 2m 110s\"）。逐个记录上一枚标签的右缘，装不下就只画栅格线不画字。\r\n  let tickLabRight = -1e9\r\n  tickLabels.length = 0\r\n  const drawTick = (cx, label, big) => {\r\n    if (cx < X0 - 20 || cx > X0 + AXIS_W + 20) return\r\n    const g = el('g', {})\r\n    g.appendChild(el('line', { x1: cx, y1: 0, x2: cx, y2: DATA.viewH, stroke: SVGC.grid, 'stroke-width': big ? 1 : 0.5 }))\r\n    // Fine steps label only the big ticks: \"12m14s\"-wide labels on every tick overlap.\r\n    const half = label.length * 3 + 3\r\n    if (label && (TS >= 60 || big) && cx - half >= tickLabRight + 6){\r\n      const tx = el('text', { x: cx, y: 14, 'text-anchor': 'middle', class: big ? 'tick big' : 'tick' })\r\n      tx.textContent = label\r\n      g.appendChild(tx)\r\n      tickLabels.push({ x: cx, text: label, cls: big ? 'tick big' : 'tick' })\r\n      tickLabRight = cx + half\r\n    }\r\n    gTicks.appendChild(g)\r\n  }\r\n  if (stepModeOn()){\r\n    // 步序视图：刻度是槽位编号（步序），不是秒——每个槽位起点标一个序号\r\n    for (let j = 0; j < STEP_PLAN.total; j++) drawTick(x(j), String(j + 1), true)\r\n    drawTick(x(STEP_PLAN.total), '', true)\r\n  } else if (DATA.timeMap){\r\n    // Ticks live inside activity segments and carry wall-clock labels; each\r\n    // collapsed idle gap renders as a hatched seam labeled with the skipped time.\r\n    for (const seg of DATA.timeMap.segments){\r\n      for (let rt = Math.ceil(seg.rs / TS) * TS; rt <= seg.re + 0.001; rt += TS){\r\n        drawTick(x(seg.cs + (rt - seg.rs)), tickLab(rt), (rt / TS) % 2 === 0)\r\n      }\r\n    }\r\n    for (const gp of DATA.timeMap.gaps){\r\n      if (!xVisible(gp.c, gp.c + DATA.timeMap.seam)) continue\r\n      const x0 = x(gp.c), x1 = x(gp.c + DATA.timeMap.seam)\r\n      gTicks.appendChild(el('rect', { x: x0, y: 0, width: Math.max(x1 - x0, 3), height: DATA.viewH, fill: SVGC.seam, opacity: 0.85 }))\r\n      gTicks.appendChild(el('line', { x1: x0, y1: 0, x2: x0, y2: DATA.viewH, stroke: SVGC.seamEdge, 'stroke-dasharray': '3 4' }))\r\n      gTicks.appendChild(el('line', { x1: x1, y1: 0, x2: x1, y2: DATA.viewH, stroke: SVGC.seamEdge, 'stroke-dasharray': '3 4' }))\r\n      const lbTxt = '⏸ ' + fmtT(gp.skipped)\r\n      const lbHalf = lbTxt.length * 3 + 3\r\n      const lbX = (x0 + x1) / 2\r\n      if (lbX - lbHalf >= tickLabRight + 6){\r\n        const lb = el('text', { x: lbX, y: 14, 'text-anchor': 'middle', class: 'tick big', fill: SVGC.seamTxt })\r\n        lb.textContent = lbTxt\r\n        gTicks.appendChild(lb)\r\n        tickLabels.push({ x: lbX, text: lbTxt, cls: 'tick big', fill: SVGC.seamTxt })\r\n        tickLabRight = lbX + lbHalf\r\n      }\r\n    }\r\n  } else {\r\n    for (let t = 0; t <= TMAX + 0.001; t += TS){\r\n      drawTick(x(t), tickLab(t), (t / TS) % 2 === 0)\r\n    }\r\n  }\r\n\r\n  // 轮次对齐线（同任务对比）：每一轮取各泳道的回答节点，相邻泳道两两连线成跨泳道链，\r\n  // 标注各自\"本轮耗时\"（该轮起点 → 回答完成，墙钟计；轮与轮之间等用户输入的空闲不计入）。\r\n  // 只连该轮出现在 ≥2 条泳道的轮次；缺席的泳道交给支路盘点面板呈现（缺席本身就是信号）。\r\n  if (cmpOn()){\r\n    const ends = DATA.lanes.map(turnEndNodes)\r\n    const starts = DATA.lanes.map(turnStartTimes)\r\n    const dets = DATA.lanes.map(l => turnDetourStats(l, wallClock))\r\n    for (const turn of unionTurns(DATA.lanes)){\r\n      const pts = []\r\n      DATA.lanes.forEach((l, i) => {\r\n        const n = ends[i].get(turn)\r\n        if (n) pts.push({ i, key: l.key, n, y: LAYOUT[l.key].mainY })\r\n      })\r\n      if (pts.length < 2) continue\r\n      const es = pts.map(p => p.n.e)\r\n      if (!xVisible(Math.min(...es), Math.max(...es))) continue\r\n      const g = el('g', {})\r\n      for (let k = 0; k + 1 < pts.length; k++){\r\n        g.appendChild(el('line', { x1: x(pts[k].n.e), y1: pts[k].y, x2: x(pts[k + 1].n.e), y2: pts[k + 1].y, class: 'msline' }))\r\n      }\r\n      for (const p of pts){\r\n        const f = el('text', { x: x(p.n.e) + 6, y: p.y - 6, class: 'mk-flag', fill: MAIN_COLOR[p.key] }); f.textContent = '⚑'\r\n        g.appendChild(f)\r\n        g.appendChild(el('circle', { cx: x(p.n.e), cy: p.y, r: 12, fill: 'none', stroke: SVGC.milestone, 'stroke-width': 2 }))\r\n      }\r\n      const per = pts.map(p => fmtT(wallClock(p.n.e) - wallClock(starts[p.i].get(turn) ?? p.n.s)))\r\n      const lab = el('text', { x: (x(pts[0].n.e) + x(pts[1].n.e)) / 2, y: (pts[0].y + pts[1].y) / 2 - 8, 'text-anchor': 'middle', class: 'mslabel' })\r\n      if (pts.length === 2){\r\n        const [wa, wb] = [wallClock(pts[0].n.e) - wallClock(starts[pts[0].i].get(turn) ?? pts[0].n.s), wallClock(pts[1].n.e) - wallClock(starts[pts[1].i].get(turn) ?? pts[1].n.s)]\r\n        const dA = dets[pts[0].i].get(turn), dB = dets[pts[1].i].get(turn)\r\n        lab.textContent = tr('alignLabel')(turn, per[0], per[1], fmtT(Math.abs(wb - wa)))\r\n          + ((dA?.n ?? 0) + (dB?.n ?? 0) > 0 ? tr('alignDet')(dA?.n ?? 0, dB?.n ?? 0) : '')\r\n      } else {\r\n        lab.textContent = tr('alignLabelN')(turn, per.join(' | '))\r\n      }\r\n      g.appendChild(lab)\r\n      msEls.push({ el: g, s: Math.max(...es) })\r\n      gTime.appendChild(g)\r\n    }\r\n  }\r\n\r\n  DATA.lanes.forEach((lane, li) => {\r\n    const lay = LAYOUT[lane.key]\r\n    const mainC = MAIN_COLOR[lane.key]\r\n    // 泳道带底色随主题走调色板（readPalette 填 LANEC 成套色），按泳道索引取\r\n    const lc = LANEC[li] ?? LANEC[0]\r\n    // 稀疏模式：当前窗口内可见步数超过阈值时启用——标签只留要紧的（失败/回答/长步/子代理）、\r\n    // 支路弧线变细、密集支路收聚合徽标。放大后自动退出，标签逐级补齐。阈值在 SPARSE_RULES。\r\n    lane._sparse = lane.main.filter(n => xVisible(n.s, n.e)).length\r\n      + lane.detours.filter(d => xVisible(d.s, d.e)).length > SPARSE_RULES.VISIBLE_STEPS\r\n    // 轮次交替底色：偶数轮着 subtle 色带，多轮会话的分轮结构一眼可辨（画在最底层）\r\n    {\r\n      const mainNodes = lane.main\r\n      let segStart = null, segTurn = null, prevE = null\r\n      const flushBand = end => {\r\n        if (segTurn != null && segTurn % 2 === 0 && xVisible(segStart, end)){\r\n          gTime.appendChild(el('rect', { x: x(segStart), y: lay.regionTop + 30, width: Math.max(0, x(end) - x(segStart)), height: lay.regionBottom - lay.regionTop - 34, fill: SVGC.turnBand }))\r\n        }\r\n      }\r\n      for (const n of mainNodes){\r\n        if (n.turn == null) continue\r\n        if (segTurn === null){ segTurn = n.turn; segStart = n.s }\r\n        else if (n.turn !== segTurn){\r\n          const bx = Math.max(prevE, (prevE + n.s) / 2)\r\n          flushBand(bx)\r\n          segTurn = n.turn; segStart = bx\r\n        }\r\n        prevE = n.e\r\n      }\r\n      if (segTurn != null && prevE != null) flushBand(prevE + 1)\r\n    }\r\n    let lastTurnLabX = -1e9   // 轮次标签逐个避让：装不下只画分隔线不画字\r\n    gStatic.appendChild(el('rect', { x: X0 - 14, y: lay.regionTop, width: AXIS_W + 28, height: lay.regionBottom - lay.regionTop, rx: 10, fill: lc.bg, stroke: lc.edge, 'stroke-width': 1.2 }))\r\n    gStatic.appendChild(el('rect', { x: X0 - 14, y: lay.regionTop, width: AXIS_W + 28, height: 30, rx: 10, fill: lc.head }))\r\n    gStatic.appendChild(el('rect', { x: X0 - 14, y: lay.regionTop + 15, width: AXIS_W + 28, height: 15, fill: lc.head }))\r\n    const title = el('text', { x: X0 + 4, y: lay.regionTop + 20, class: 'lane-name', fill: lc.title })\r\n    // 上传模式带文件名（对比两份日志时「第 N 会话」不足以指认是哪个文件）；实时模式无文件名\r\n    const src = lane.fname ? lane.fname + ' · ' : ''\r\n    title.textContent = `${laneName(lane)}   ${src}${lane.model ?? (lane.preWindow ? tr('modelNoHeader') : tr('modelNone'))}`\r\n    const info = el('text', { x: X0 + AXIS_W - 4, y: lay.regionTop + 20, 'text-anchor': 'end', class: 'lane-info' })\r\n    const laneTurns = new Set([...lane.main, ...lane.detours].map(n => n.turn).filter(v => v != null)).size\r\n    info.textContent = tr('laneInfo')(laneTurns, lane.stats) + (lane.preWindow ? tr('preWindow')(lane.preWindow) : '') + (lane.subHidden ? tr('subHidden')(lane.subHidden) : '')\r\n    gStatic.appendChild(title); gStatic.appendChild(info)\r\n\r\n    const main = lane.main\r\n    main.forEach((n, i) => {\r\n      if (i > 0){\r\n        const prev = main[i - 1]\r\n        // A new conversation turn is a fresh journey: break the main line and\r\n        // mark the boundary instead of pretending one continuous task.\r\n        if (prev.turn != null && n.turn != null && prev.turn !== n.turn){\r\n          if (xVisible(prev.e, n.s)){\r\n            const bx = x(Math.max(prev.e, (prev.e + n.s) / 2))\r\n            const sep = el('line', { x1: bx, y1: lay.regionTop + 34, x2: bx, y2: lay.regionBottom - 12, stroke: SVGC.turnSep, 'stroke-dasharray': '5 5', 'stroke-width': 1.3 })\r\n            gTime.appendChild(sep)\r\n            pathEls.push({ el: sep, s: prev.e, e: prev.e + 0.5, base: '5 5' })\r\n            // 挤不下的轮次标签不画（分隔线保留）——多轮长会话曾出现「Turn 5 Turn 6 Turn 7」叠字\r\n            if (bx + 6 >= lastTurnLabX + 46){\r\n              const tl = el('text', { x: bx + 6, y: lay.regionTop + 48, class: 'tick big', fill: SVGC.turnSepTxt })\r\n              tl.textContent = tr('turnLabel')(n.turn)\r\n              gTime.appendChild(tl)\r\n              markEls.push({ el: tl, s: prev.e, e: prev.e + 1 })\r\n              lastTurnLabX = bx + 6 + tr('turnLabel')(n.turn).length * 6.5\r\n            }\r\n          }\r\n        } else if (xVisible(prev.e, n.s)){\r\n          // Bars own [s,e]; the connector covers only the gap between bars.\r\n          const p = el('path', { d: `M ${x(prev.e)} ${lay.mainY} L ${Math.max(x(n.s), x(prev.e))} ${lay.mainY}`, fill: 'none', stroke: mainC, 'stroke-width': 3, 'stroke-linecap': 'round' })\r\n          gTime.appendChild(p)\r\n          pathEls.push({ el: p, s: prev.e, e: n.s, base: '' })\r\n        }\r\n      }\r\n      if (xVisible(n.s, n.e)){\r\n        const node = drawNode(gTime, lane, n, lay.mainY, true, i)\r\n        nodeEls.push({ el: node.g, s: n.s, e: n.e })\r\n      }\r\n    })\r\n\r\n    lane.detours.forEach((d, di) => {\r\n      d._id = lane.key + '-d' + di\r\n      d._laneKey = lane.key\r\n      const attach = main.find(n => n.step === d.attach)\r\n      const at = attach ? attach.e : d.s\r\n      if (!xVisible(Math.min(at, d.s), d.e + 1.5)) return\r\n      const ax = x(at)\r\n      const ay = lay.mainY\r\n      const ex = x(d.s), bx0 = x(d.e), ey = d._y\r\n      const mx = (ax + ex) / 2\r\n      const vc = VCOLOR[d.v] ?? '#b6c0d2'\r\n      const c1x = ax + 90, c1y = ay + (ey - ay) * 0.38\r\n      const c2x = mx, c2y = ey\r\n      const out = el('path', { d: `M ${ax} ${ay} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`, fill: 'none', stroke: vc, 'stroke-width': lane._sparse ? 1.7 : 2.6, 'stroke-dasharray': '6 5' })\r\n      out._det = d\r\n      out.addEventListener('mouseenter', onArcHover)\r\n      out.addEventListener('mouseleave', offArcHover)\r\n      out.addEventListener('click', onArcClick)\r\n      gTime.appendChild(out)\r\n      pathEls.push({ el: out, s: d.s, e: Math.min(d.s + 0.6, d.e), det: d, base: '6 5' })\r\n      const bx = 0.125 * ax + 0.375 * c1x + 0.375 * c2x + 0.125 * ex\r\n      const by = 0.125 * ay + 0.375 * c1y + 0.375 * c2y + 0.125 * ey\r\n      const sl = el('text', { x: bx, y: by - 5, 'text-anchor': 'middle', class: 'seg-label', fill: vc })\r\n      sl.textContent = nodeLabel(d)\r\n      sl.style.opacity = 0\r\n      gTime.appendChild(sl)\r\n      pathEls.push({ el: sl, s: d.s, e: d.e, det: d, base: '', kind: 'lab' })\r\n      const mx2 = (ax + bx0) / 2\r\n      const back = el('path', { d: `M ${bx0} ${ey} C ${mx2 + 30} ${ey}, ${mx2 + 30} ${ay}, ${ax} ${ay}`, fill: 'none', stroke: SVGC.back, 'stroke-width': lane._sparse ? 1.1 : 1.6, 'stroke-dasharray': '2 4', 'marker-end': 'url(#arr)' })\r\n      back._det = d\r\n      back.addEventListener('mouseenter', onArcHover)\r\n      back.addEventListener('mouseleave', offArcHover)\r\n      back.addEventListener('click', onArcClick)\r\n      gTime.appendChild(back)\r\n      pathEls.push({ el: back, s: d.e, e: d.e + 1.5, det: d, base: '2 4' })\r\n      const btl = el('text', { x: mx2 + 24, y: (ey + ay) / 2 + 4, 'text-anchor': 'end', class: 'back-label' })\r\n      btl.textContent = '↩'\r\n      btl.style.opacity = 0\r\n      gTime.appendChild(btl)\r\n      pathEls.push({ el: btl, s: d.e, e: d.e + 1.5, det: d, base: '', kind: 'lab' })\r\n      const node = drawNode(gTime, lane, d, ey, false, -1)\r\n      nodeEls.push({ el: node.g, s: d.s, e: d.e })\r\n    })\r\n\r\n    const lastN = main[main.length - 1]\r\n    if (lastN && xVisible(lastN.e, lastN.e)){\r\n      const f = el('text', { x: x(lastN.e), y: lay.mainY - 12, 'text-anchor': 'middle', class: 'mk-flag', fill: VCOLOR.answer })\r\n      f.textContent = '🏁 ' + fmtT(lane.stats.T)\r\n      gTime.appendChild(f)\r\n      markEls.push({ el: f, s: lastN.e, e: lastN.e + 1 })\r\n    }\r\n\r\n    // 稀疏模式的支路聚合徽标：同一小段时间轴上 ≥4 条支路收一个「×N」，点击放大到该段。\r\n    // 弧线仍在（密度本身是信号），徽标给出计数与放大入口——毛线球有了出口。\r\n    if (lane._sparse){\r\n      const ds = lane.detours.filter(d => !d.sub && xVisible(d.s, d.e)).sort((a, b) => a.s - b.s)\r\n      const groups = []\r\n      let cur = null\r\n      for (const d of ds){\r\n        const cxp = (x(d.s) + x(d.e)) / 2\r\n        if (cur !== null && cxp - cur.x1 <= SPARSE_RULES.CLUSTER_GAP_PX){\r\n          cur.x1 = Math.max(cur.x1, cxp); cur.n += 1\r\n          cur.s = Math.min(cur.s, d.s); cur.e = Math.max(cur.e, d.e)\r\n        } else {\r\n          cur = { x0: cxp, x1: cxp, n: 1, s: d.s, e: d.e }\r\n          groups.push(cur)\r\n        }\r\n      }\r\n      for (const grp of groups){\r\n        if (grp.n < SPARSE_RULES.CLUSTER_MIN) continue\r\n        const gx = (grp.x0 + grp.x1) / 2\r\n        const label = '×' + grp.n\r\n        const bw = label.length * 7 + 12\r\n        const g = el('g', { class: 'clusterbadge' })\r\n        g.appendChild(el('rect', { x: gx - bw / 2, y: lay.regionTop + 36, width: bw, height: 16, rx: 8, fill: SVGC.panel, stroke: VCOLOR.error, 'stroke-width': 1.2 }))\r\n        const t = el('text', { x: gx, y: lay.regionTop + 48, 'text-anchor': 'middle', class: 'seg-label' })\r\n        t.setAttribute('fill', VCOLOR.error)\r\n        t.textContent = label\r\n        g.appendChild(t)\r\n        const tt = el('title', {})\r\n        tt.textContent = tr('clusterTip')(grp.n)\r\n        g.appendChild(tt)\r\n        g.addEventListener('click', ev => {\r\n          const pad = Math.max((grp.e - grp.s) * 0.25, 5)\r\n          setViewWindow(grp.s - pad, grp.e + pad)\r\n          ev.stopPropagation()\r\n        })\r\n        gTime.appendChild(g)\r\n        markEls.push({ el: g, s: grp.s, e: grp.s })\r\n      }\r\n    }\r\n\r\n    drawTracks(gTime, gStatic, lane, lay)\r\n  })\r\n\r\n  drawAnchors(gTime)   // 锚点端点可挂在支路上，须等 assignDetourY 给出 _y 后再画\r\n\r\n  const cur = el('line', { x1: X0, y1: 0, x2: X0, y2: DATA.viewH, stroke: SVGC.milestone, 'stroke-width': 2 })\r\n  gTime.appendChild(cur)\r\n  window._cursor = cur\r\n  applyFit()      // viewH 每次重建都会变，适配模式跟着重算\r\n  applyFilter()   // 缩放/实时都走 build 全量重建，过滤淡化必须每次重建后重放\r\n  drawSeekHeat()  // 进度条热力随数据/主题重画\r\n}\r\n\r\n/* ==================== 数据轨道（v0.7）：工具调用密度 / Token 脉冲 / 上下文压力 ====================\r\n   泳道带底部的横向轨道，与迷宫共享同一 x 时间映射——缩放、平移、空闲折叠、播放全部联动。\r\n   诚实规则：Token 脉冲与上下文压力只在日志真报了 usage 时出现（没有数据就不画，不占高度）；\r\n   上下文占用百分比只在模型窗口已知时显示（CONTEXT_WINDOWS 匹配），未知回退绝对 token 数。 */\r\n\r\n/** 悬停卡跟随鼠标定位（右/下边缘翻转），新轨道处理器共用。 */\r\nfunction placeTip(e){\r\n  const tip = document.getElementById('tip')\r\n  let px = e.clientX + 14, py = e.clientY + 14\r\n  if (px + 640 > window.innerWidth) px = e.clientX - 640\r\n  if (py + 400 > window.innerHeight) py = e.clientY - 400\r\n  tip.style.left = px + 'px'; tip.style.top = py + 'px'\r\n}\r\n\r\nfunction onTokHover(e){\r\n  const g = e.currentTarget\r\n  const n = g._tokNode, lane = g._tokLane\r\n  const parts = []\r\n  if (n.cacheTok != null) parts.push(tr('tokCache') + ' ' + n.cacheTok.toLocaleString())\r\n  if (n.inTok != null) parts.push(tr('tokIn') + ' ' + n.inTok.toLocaleString())\r\n  if (n.rzTok != null) parts.push(tr('tokRz') + ' ' + n.rzTok.toLocaleString())\r\n  if (n.outTok != null) parts.push(tr('tokOutVis') + ' ' + Math.max(0, n.outTok - (n.rzTok ?? 0)).toLocaleString())\r\n  const total = (n.cacheTok ?? 0) + (n.inTok ?? 0) + (n.outTok ?? 0)\r\n  const tip = document.getElementById('tip')\r\n  tip.innerHTML = `<div class=\"th\">${laneName(lane)} ${nodeLabel(n)} · ${tr('trkTok')}</div>`\r\n    + `<div class=\"rs\">${parts.map(esc).join(' · ')} · ${esc(tr('tokTotal'))} ${total.toLocaleString()}</div>`\r\n  tip.style.display = 'block'\r\n  placeTip(e)\r\n}\r\n\r\nfunction onCtxHover(e){\r\n  const dot = e.currentTarget\r\n  const n = dot._ctxNode, lane = dot._ctxLane, win = dot._ctxWin\r\n  const v = (n.inTok ?? 0) + (n.cacheTok ?? 0)\r\n  const tip = document.getElementById('tip')\r\n  tip.innerHTML = `<div class=\"th\">${laneName(lane)} ${nodeLabel(n)} · ${tr('trkCtx')}</div>`\r\n    + `<div class=\"rs\">${esc(win ? tr('ctxTipPct')(v, Math.round(v / win * 1000) / 10) : tr('ctxTipAbs')(v))}</div>`\r\n  tip.style.display = 'block'\r\n  placeTip(e)\r\n}\r\n\r\nfunction offTrackHover(){\r\n  document.getElementById('tip').style.display = 'none'\r\n}\r\n\r\n/**\r\n * 画一条泳道的数据轨道。子代理聚合节点不进 Token/上下文轨道（那是子代理自己\r\n * 上下文窗口里的量），但其工具调用照进密度轨道——它们真实占用了时间轴。\r\n */\r\nfunction drawTracks(gTime, gStatic, lane, lay){\r\n  const trk = lay.trk\r\n  if (!trk || trk.h === 0) return\r\n  const own = [...lane.main, ...lane.detours].filter(n => !n.sub && !n.evt)\r\n  const all = [...lane.main, ...lane.detours].filter(n => !n.evt)\r\n  let y0 = lay.trackTop\r\n\r\n  const sep = y => gStatic.appendChild(el('line', { x1: X0 - 14, y1: y, x2: X0 + AXIS_W + 14, y2: y, stroke: SVGC.grid, 'stroke-width': 1 }))\r\n  const nameText = (text, y) => {\r\n    const t = el('text', { x: X0 + 2, y, class: 'trk-label' })\r\n    t.textContent = text\r\n    gStatic.appendChild(t)\r\n  }\r\n  const capText = (text, y, warn) => {\r\n    const t = el('text', { x: X0 + AXIS_W - 8, y, 'text-anchor': 'end', class: warn ? 'trk-cap warn' : 'trk-cap' })\r\n    t.textContent = text\r\n    gStatic.appendChild(t)\r\n  }\r\n\r\n  // 行内图例（轨道标题行右延）：彩点 + 标签 + 计数——信息对齐参照稿的左侧图例列，\r\n  // 但不吃画布宽度。画进 gStatic，随 build 重建自动跟语言/主题。\r\n  const legend = (items, y) => {\r\n    let lx = X0 + 74\r\n    for (const it of items){\r\n      if (it.swatch === 'rect') gStatic.appendChild(el('rect', { x: lx, y: y - 8, width: 9, height: 7, rx: 1.5, fill: it.color, opacity: it.op ?? 1 }))\r\n      else gStatic.appendChild(el('circle', { cx: lx + 4, cy: y - 4, r: 3.4, fill: it.color }))\r\n      const t = el('text', { x: lx + 13, y, class: 'trk-cap' })\r\n      t.textContent = it.label\r\n      gStatic.appendChild(t)\r\n      lx += 13 + it.label.length * 6.4 + 14\r\n    }\r\n  }\r\n\r\n  // 1) 工具调用密度：每次调用一根刻线，颜色 = 工具类别，宽 = 真实时长；悬停即工具详情。\r\n  //    行内图例带各类别计数，扫一眼知道调用构成。\r\n  sep(y0)\r\n  nameText(tr('trkTools'), y0 + 13)\r\n  {\r\n    const catCounts = {}\r\n    let total = 0\r\n    for (const n of all) for (const tl of n.tools){ catCounts[toolCat(tl.name)] = (catCounts[toolCat(tl.name)] ?? 0) + 1; total += 1 }\r\n    legend(['read', 'search', 'shell', 'edit', 'other'].filter(c => catCounts[c] > 0)\r\n      .map(c => ({ color: SVGC.cat[c], label: `${tr('catNames')[c]} ${catCounts[c]}` })), y0 + 13)\r\n    capText(tr('trkToolsCap')(total), y0 + 13)\r\n  }\r\n  for (const n of all){\r\n    for (const tl of n.tools){\r\n      if (tl.s == null) continue\r\n      const te = tl.e ?? tl.s\r\n      if (!xVisible(tl.s, te)) continue\r\n      const bx = x(tl.s)\r\n      // 右侧让缝：相邻调用的色条不再连成一条带（太窄时放弃留缝保可见）\r\n      const bar = el('rect', { x: bx, y: y0 + 20, width: Math.max(1.6, x(te) - bx - 1), height: 16, rx: 1.5, fill: SVGC.cat[toolCat(tl.name)], opacity: .85 })\r\n      bar._tool = tl; bar._toolNode = n; bar._toolLane = lane\r\n      bar.addEventListener('mouseenter', onToolHover)\r\n      bar.addEventListener('mouseleave', offToolHover)\r\n      gTime.appendChild(bar)\r\n      markEls.push({ el: bar, s: tl.s, e: tl.s })\r\n    }\r\n  }\r\n  y0 += trk.dens\r\n\r\n  // 2) Token 脉冲：双向布局——基线之上是未缓存输入（缓存命中作上半区半透明背景，\r\n  //    自有刻度），基线之下是推理 + 可见输出走独立刻度。输入动辄上万、输出常只有几百，\r\n  //    同向堆叠时输出永远被压扁；上下分开后两边各自撑满，产出一眼可见。\r\n  if (trk.tok > 0){\r\n    sep(y0)\r\n    const zoneTop = y0 + 18, zoneH = trk.tok - 24\r\n    const upH = Math.round(zoneH * 0.55), dnH = zoneH - upH\r\n    const zeroY = zoneTop + upH\r\n    const samples = own.filter(n => n.inTok != null || n.outTok != null || n.rzTok != null || n.cacheTok != null)\r\n    const outOf = n => (n.rzTok ?? 0) + Math.max(0, (n.outTok ?? 0) - (n.rzTok ?? 0))\r\n    const mxIn = Math.max(1, ...samples.map(n => n.inTok ?? 0))\r\n    const mxOut = Math.max(1, ...samples.map(outOf))\r\n    const mxCache = Math.max(0, ...samples.map(n => n.cacheTok ?? 0))\r\n    nameText(tr('trkTok'), y0 + 13)\r\n    legend([\r\n      { color: SVGC.tokIn, label: tr('tokIn') },\r\n      { color: SVGC.tokRz, label: tr('tokRz') },\r\n      { color: SVGC.tokOut, label: tr('tokOutVis') },\r\n      ...(mxCache > 0 ? [{ color: SVGC.tokCache, label: tr('tokCache'), swatch: 'rect', op: .45 }] : []),\r\n    ], y0 + 13)\r\n    capText(tr('trkTokCap')(mxIn, mxOut, mxCache), y0 + 13)\r\n    gStatic.appendChild(el('line', { x1: X0, y1: zeroY, x2: X0 + AXIS_W, y2: zeroY, stroke: SVGC.grid, 'stroke-width': 1 }))\r\n    for (const n of samples){\r\n      if (!xVisible(n.s, n.e)) continue\r\n      const bx0 = x(n.s)\r\n      const raw = x(n.e) - bx0\r\n      // 读数柱宽 = min(步长-缝, 10px)，钉在步中点（吴昊定版的折中方案）：\r\n      // 密集会话里柱被步距压细、自动呈参照稿式的细尖峰，稀疏会话保底 10px 不至于空；\r\n      // 时长语义由迷宫胶囊条承担，这里不重复编码。缓存背景仍按步时长铺底当参照带。\r\n      const bw = Math.min(Math.max(2, raw - 1.5), 10)\r\n      const bxc = bx0 + raw / 2 - bw / 2\r\n      const g = el('g', {})\r\n      if (mxCache > 0 && (n.cacheTok ?? 0) > 0){\r\n        const ch = Math.max(1, (n.cacheTok ?? 0) / mxCache * upH)\r\n        g.appendChild(el('rect', { x: bx0, y: zeroY - ch, width: Math.max(2, raw), height: ch, fill: SVGC.tokCache, opacity: .4 }))\r\n      }\r\n      if ((n.inTok ?? 0) > 0){\r\n        const hh = Math.max(1.5, (n.inTok ?? 0) / mxIn * upH)\r\n        g.appendChild(el('rect', { x: bxc, y: zeroY - hh, width: bw, height: hh, fill: SVGC.tokIn }))\r\n      }\r\n      let yy = zeroY\r\n      for (const [v, c] of [\r\n        [n.rzTok ?? 0, SVGC.tokRz],\r\n        [Math.max(0, (n.outTok ?? 0) - (n.rzTok ?? 0)), SVGC.tokOut],\r\n      ]){\r\n        if (v <= 0) continue\r\n        const hh = Math.max(1.5, v / mxOut * dnH)\r\n        g.appendChild(el('rect', { x: bxc, y: yy, width: bw, height: hh, fill: c }))\r\n        yy += hh\r\n      }\r\n      g._tokNode = n; g._tokLane = lane\r\n      g.addEventListener('mouseenter', onTokHover)\r\n      g.addEventListener('mouseleave', offTrackHover)\r\n      gTime.appendChild(g)\r\n      markEls.push({ el: g, s: n.e, e: n.e })\r\n    }\r\n    y0 += trk.tok\r\n  }\r\n\r\n  // 3) 上下文压力：折线 + 面积，纵轴 = 未缓存输入 + 缓存命中（即每次请求的真实上下文\r\n  //    总量）。纵轴随数据自适应：顶 = 峰值上方留 25% 余量——按整窗满刻度画的话，\r\n  //    一个只用到窗口 8% 的会话曲线全贴在底边，什么变化都看不出（实测教训）。\r\n  //    百分比与 70%/90% 阈值线仍按真实窗口换算，只在落进可视范围时画；压缩呈现为锯齿下落。\r\n  if (trk.ctx > 0){\r\n    sep(y0)\r\n    const H = trk.ctx - 20, yB = y0 + trk.ctx - 6\r\n    // 每次请求按当时的模型换算窗口（verdict.js 的 contextOccupancy）：窗口可用时纵轴是占用百分比\r\n    //（一场会话中途切模型时窗口会变，按 token 画阈值线就对不齐）；窗口表过时（有样本超窗）退回绝对 token。\r\n    const occ = contextOccupancy(lane)\r\n    const pctMode = occ.valid && occ.samples.length > 0\r\n    // 百分比模式下，窗口值不可信（超窗）的样本没有占用可画，略过并在标题里说明\r\n    const samples = occ.samples.filter(sm => !pctMode || sm.ratio != null).map(sm => ({ ...sm, e: sm.n.e }))\r\n    const val = sm => pctMode ? sm.ratio * 100 : sm.tok\r\n    const peak = Math.max(1, ...samples.map(val))\r\n    const win = pctMode ? 100 : null\r\n    const scaleMax = win != null ? Math.min(win, peak * 1.25) : peak * 1.15\r\n    const yOf = v => yB - Math.min(1, v / scaleMax) * H\r\n    nameText(tr('trkCtx'), y0 + 13)\r\n    const peakPct = pctMode ? Math.round(occ.peakRatio * 1000) / 10 : null\r\n    capText(pctMode ? tr('trkCtxCapPct')(peakPct, occ.peakWin) + (occ.windows.length > 1 ? tr('trkCtxWinSwitch')(occ.windows) : '') + (occ.skipped > 0 ? tr('trkCtxStale')(occ.skipped) : '') : tr('trkCtxCapAbs')(occ.peakTok), y0 + 13, pctMode && peakPct >= 90)\r\n    // 纵轴参照：中线 + 顶值刻度（自适应刻度下没有标尺，曲线高低要有锚）。\r\n    // 有阈值线落进可视范围时阈值标签就是锚，顶值标签不再画（曾与其在左缘撞字）。\r\n    const thresholdVisible = win != null && win * 0.7 <= scaleMax\r\n    if (!thresholdVisible){\r\n      const topLab = el('text', { x: X0 + 2, y: yOf(scaleMax) + 9, class: 'trk-cap' })\r\n      topLab.textContent = pctMode ? Math.round(scaleMax) + '%' : fmtTok(Math.round(scaleMax))\r\n      gStatic.appendChild(topLab)\r\n    }\r\n    gStatic.appendChild(el('line', { x1: X0, y1: yOf(scaleMax / 2), x2: X0 + AXIS_W, y2: yOf(scaleMax / 2), stroke: SVGC.grid, 'stroke-width': 1, 'stroke-dasharray': '2 5' }))\r\n    if (win){\r\n      // 阈值线只在落进可视范围时画（低占用会话里 70%/90% 在图外，画了也是贴顶的假线）\r\n      for (const [frac, color] of [[0.7, SVGC.ctxWarn], [0.9, SVGC.ctxCrit]]){\r\n        if (win * frac > scaleMax) continue\r\n        const ly = yOf(win * frac)\r\n        gTime.appendChild(el('line', { x1: X0, y1: ly, x2: X0 + AXIS_W, y2: ly, stroke: color, 'stroke-dasharray': '5 4', 'stroke-width': 1, opacity: .7 }))\r\n        const lt = el('text', { x: X0 + 2, y: ly - 2, class: 'trk-cap' })\r\n        lt.setAttribute('fill', color)\r\n        lt.textContent = Math.round(frac * 100) + '%'\r\n        gTime.appendChild(lt)\r\n      }\r\n    }\r\n    if (samples.length > 0){\r\n      const pts = samples.map(sm => x(sm.e).toFixed(1) + ' ' + yOf(val(sm)).toFixed(1))\r\n      const area = el('path', { d: `M ${x(samples[0].e).toFixed(1)} ${yB} L ` + pts.join(' L ') + ` L ${x(samples[samples.length - 1].e).toFixed(1)} ${yB} Z`, fill: SVGC.ctxFill, stroke: 'none' })\r\n      gTime.appendChild(area)\r\n      markEls.push({ el: area, s: samples[0].e, e: samples[0].e })\r\n      const line = el('path', { d: 'M ' + pts.join(' L '), fill: 'none', stroke: SVGC.ctxLine, 'stroke-width': 2 })\r\n      gTime.appendChild(line)\r\n      pathEls.push({ el: line, s: samples[0].e, e: samples[samples.length - 1].e, base: '' })\r\n      for (const sm of samples){\r\n        const n = sm.n\r\n        if (!xVisible(n.e, n.e)) continue\r\n        const dot = el('circle', { cx: x(n.e), cy: yOf(val(sm)), r: 2.6, fill: SVGC.ctxLine })\r\n        dot._ctxNode = n; dot._ctxLane = lane; dot._ctxWin = pctMode ? sm.win : null\r\n        dot.addEventListener('mouseenter', onCtxHover)\r\n        dot.addEventListener('mouseleave', offTrackHover)\r\n        gTime.appendChild(dot)\r\n        markEls.push({ el: dot, s: n.e, e: n.e })\r\n      }\r\n      // 上下文压缩事件标注：相邻样本降幅达 SPARSE_RULES.CTX_DROP 即视为一次压缩，\r\n      // 锯齿下落点标「⌄−N%」——排查「模型为什么忘了前面的事」的关键时刻；悬停看前后真值。\r\n      for (let i = 1; i < samples.length; i++){\r\n        // 降幅按 token 真值判（切模型只改窗口不改 token，不该冒充压缩）；标注位置按当前纵轴\r\n        const a = samples[i - 1].tok, b = samples[i].tok\r\n        if (a <= 0 || b >= a * (1 - SPARSE_RULES.CTX_DROP)) continue\r\n        if (!xVisible(samples[i].e, samples[i].e)) continue\r\n        const p = Math.round((1 - b / a) * 100)\r\n        const mk = el('text', { x: x(samples[i].e) + 5, y: yOf(val(samples[i])) - 7, class: 'trk-cap' })\r\n        mk.setAttribute('fill', SVGC.ctxWarn)\r\n        mk.style.fontWeight = '700'\r\n        mk.textContent = '⌄−' + p + '%'\r\n        mk._ctxDrop = { a, b, p }; mk._ctxLane = lane\r\n        mk.addEventListener('mouseenter', onCtxDropHover)\r\n        mk.addEventListener('mouseleave', offTrackHover)\r\n        gTime.appendChild(mk)\r\n        markEls.push({ el: mk, s: samples[i].e, e: samples[i].e })\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\nfunction onCtxDropHover(e){\r\n  const d = e.currentTarget._ctxDrop\r\n  const tip = document.getElementById('tip')\r\n  tip.innerHTML = `<div class=\"th\">${laneName(e.currentTarget._ctxLane)} · ${tr('trkCtx')}</div>`\r\n    + `<div class=\"rs\">${esc(tr('ctxDropTip')(d.a, d.b, d.p))}</div>`\r\n  tip.style.display = 'block'\r\n  placeTip(e)\r\n}\r\n\r\n/**\r\n * 播放进度条热力化：活动密度铺蓝色深浅、失败位置画红色刻线——\r\n * 长会话不用先放大就知道「坎坷在哪段」，拖过去即达。build() 每次重建后重画（跟主题）。\r\n */\r\nfunction drawSeekHeat(){\r\n  const cv = document.getElementById('seekheat')\r\n  if (!cv || !DATA) return\r\n  const W = Math.max(60, cv.clientWidth || 200), H = 16\r\n  cv.width = Math.round(W * 2); cv.height = H * 2\r\n  const c = cv.getContext('2d')\r\n  c.setTransform(2, 0, 0, 2, 0, 0)\r\n  c.clearRect(0, 0, W, H)\r\n  const cs = getComputedStyle(document.documentElement)\r\n  const lineC = cs.getPropertyValue('--line').trim()\r\n  const actC = cs.getPropertyValue('--main-f').trim()\r\n  const errC = cs.getPropertyValue('--err').trim()\r\n  const B = Math.max(60, Math.min(240, Math.floor(W / 3)))\r\n  const dens = new Float32Array(B)\r\n  const fail = new Uint8Array(B)\r\n  const bAt = t => Math.max(0, Math.min(B - 1, Math.floor(t / TMAX * B)))\r\n  for (const l of DATA.lanes){\r\n    for (const arr of [l.main, l.detours]){\r\n      for (const n of arr){\r\n        const b0 = bAt(n.s), b1 = bAt(n.e)\r\n        for (let b = b0; b <= b1; b++) dens[b] += 1\r\n        if (n.v === 'error') fail[bAt((n.s + n.e) / 2)] = 1\r\n      }\r\n    }\r\n  }\r\n  const dmax = Math.max(1, ...dens)\r\n  c.globalAlpha = .55\r\n  c.fillStyle = lineC\r\n  if (c.roundRect){ c.beginPath(); c.roundRect(0, 5, W, 6, 3); c.fill() } else c.fillRect(0, 5, W, 6)\r\n  const bw = W / B\r\n  c.fillStyle = actC\r\n  for (let b = 0; b < B; b++){\r\n    if (dens[b] <= 0) continue\r\n    c.globalAlpha = .18 + .68 * (dens[b] / dmax)\r\n    c.fillRect(b * bw, 5, bw + .5, 6)\r\n  }\r\n  c.globalAlpha = .95\r\n  c.fillStyle = errC\r\n  for (let b = 0; b < B; b++){\r\n    if (fail[b]) c.fillRect(b * bw, 2, Math.max(2, bw), 12)\r\n  }\r\n  c.globalAlpha = 1\r\n}\r\nif (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => drawSeekHeat()).observe(document.getElementById('seekwrap'))\r\n\r\n/* ==================== 手动锚点：页内状态（DATA 之外），build() 尾部重画 ==================== */\r\nlet ANCHORS = []       // [{a:{lane,step}, b:{lane,step}}]，a 恒为泳道序号小的一侧\r\nlet anchorPick = null  // 选点中：{first: {lane,step}|null}；null = 未在选点\r\n\r\n/** 按 {lane,step} 找回节点与其当前绘制 y（主干=mainY，支路=_y）；数据刷新后找不到返回 null。 */\r\nfunction findAnchorNode(ref){\r\n  const lane = DATA.lanes.find(l => l.key === ref.lane)\r\n  if (!lane) return null\r\n  const n = lane.main.find(nn => nn.step === ref.step)\r\n  if (n) return { n, y: LAYOUT[lane.key].mainY }\r\n  const d = lane.detours.find(nn => nn.step === ref.step)\r\n  return d ? { n: d, y: d._y } : null\r\n}\r\n\r\nfunction drawAnchors(gTime){\r\n  if (!cmpOn()) return\r\n  ANCHORS = ANCHORS.filter(a => findAnchorNode(a.a) && findAnchorNode(a.b))   // 节点随数据刷新消失时静默放弃\r\n  ANCHORS.forEach((a, i) => {\r\n    const pa = findAnchorNode(a.a), pb = findAnchorNode(a.b)\r\n    const ax = x((pa.n.s + pa.n.e) / 2), bx = x((pb.n.s + pb.n.e) / 2)\r\n    if (!xVisible(Math.min(pa.n.s, pb.n.s), Math.max(pa.n.e, pb.n.e))) return\r\n    const g = el('g', {})\r\n    g.appendChild(el('line', { x1: ax, y1: pa.y, x2: bx, y2: pb.y, class: 'ancline' }))\r\n    const lab = el('text', { x: (ax + bx) / 2 + 8, y: (pa.y + pb.y) / 2 + 4, class: 'anclabel' })\r\n    lab.textContent = `⚓ ${nodeLabel(pa.n)} ↔ ${nodeLabel(pb.n)}（Δ${fmtT(Math.abs(wallClock(pb.n.e) - wallClock(pa.n.e)))}）✕`\r\n    g.appendChild(lab)\r\n    const tt = el('title', {}); tt.textContent = tr('anchorDel'); g.appendChild(tt)\r\n    g.addEventListener('click', ev => { ANCHORS.splice(i, 1); queueBuild(); ev.stopPropagation() })\r\n    gTime.appendChild(g)\r\n  })\r\n}\r\n\r\nconst btnAnchor = document.getElementById('btnAnchor')\r\nfunction startAnchorPick(){ anchorPick = { first: null }; btnAnchor.classList.add('on'); btnAnchor.textContent = tr('anchorFirst') }\r\nfunction stopAnchorPick(){ anchorPick = null; btnAnchor.classList.remove('on'); btnAnchor.textContent = tr('anchorBtn') }\r\nbtnAnchor.addEventListener('click', () => { anchorPick ? stopAnchorPick() : startAnchorPick() })\r\n\r\n/** 选点模式下的节点点击：同泳道重选，异泳道成锚（任意两条泳道之间都可钉）。 */\r\nfunction pickAnchorNode(n, laneKey){\r\n  const ref = { lane: laneKey, step: n.step }\r\n  if (!anchorPick.first || anchorPick.first.lane === laneKey){\r\n    anchorPick.first = ref\r\n    btnAnchor.textContent = tr('anchorSecond')\r\n    return\r\n  }\r\n  ANCHORS.push(laneIdx(anchorPick.first.lane) <= laneIdx(laneKey) ? { a: anchorPick.first, b: ref } : { a: ref, b: anchorPick.first })\r\n  stopAnchorPick()\r\n  queueBuild()\r\n}\r\n\r\n/* ==================== 过滤与搜索：状态在 DATA 之外，重建后还原 ==================== */\r\nlet fltFail = false, fltTool = '', fltQ = ''\r\n\r\nfunction nodeMatches(n){\r\n  if (fltFail && (n.v === 'ok' || n.v === 'answer')) return false\r\n  if (fltTool !== '' && !(n.tools ?? []).some(tl => tl.name === fltTool)) return false\r\n  if (fltQ !== ''){\r\n    const q = fltQ.toLowerCase()\r\n    const inTools = (n.tools ?? []).some(tl =>\r\n      String(tl.args ?? '').toLowerCase().includes(q) || String(tl.resFull ?? tl.res ?? '').toLowerCase().includes(q))\r\n    if (!inTools && !String(n.rzTxtFull ?? n.rzTxt ?? '').toLowerCase().includes(q)) return false\r\n  }\r\n  return true\r\n}\r\n\r\nfunction applyFilter(){\r\n  const sigNodes = sigSelRow()?.nodes ?? null\r\n  const active = fltFail || fltTool !== '' || fltQ !== '' || invSel != null || sigNodes != null\r\n  // 盘点选轮叠加在常规过滤上：选中某轮后只保留该轮的支路，其余（含主干）淡化；行为信号选中同理只保留涉及的节点\r\n  const pass = (n, isDet) => nodeMatches(n) && (invSel == null || (isDet && (n.turn ?? 1) === invSel)) && (sigNodes == null || sigNodes.has(n))\r\n  nodeEls.forEach(({ el }) => el.classList.toggle('flt-dim', active && el._node != null && !pass(el._node, el._det != null)))\r\n  pathEls.forEach(({ el, det }) => { if (det) el.classList.toggle('flt-dim', active && !pass(det, true)) })\r\n  let hit = 0, total = 0\r\n  if (active && DATA){\r\n    for (const l of DATA.lanes){\r\n      for (const n of l.main){ total += 1; if (pass(n, false)) hit += 1 }\r\n      for (const n of l.detours){ total += 1; if (pass(n, true)) hit += 1 }\r\n    }\r\n  }\r\n  document.getElementById('fltCount').textContent = active ? tr('fltCount')(hit, total) : ''\r\n}\r\n\r\n/** 工具类型下拉从当前数据取集合，保留选中项；选中的工具从数据消失时清空过滤。 */\r\nfunction refreshFltTools(){\r\n  const sel = document.getElementById('fltToolSel')\r\n  const names = new Set()\r\n  for (const l of DATA.lanes) for (const n of [...l.main, ...l.detours]) for (const tl of n.tools ?? []) names.add(tl.name)\r\n  if (fltTool !== '' && !names.has(fltTool)) fltTool = ''\r\n  sel.innerHTML = '<option value=\"\">' + esc(tr('allTools')) + '</option>'\r\n    + [...names].sort().map(x => `<option value=\"${esc(x)}\"${x === fltTool ? ' selected' : ''}>${esc(tlabel(x))}</option>`).join('')\r\n}\r\n\r\ndocument.getElementById('fltFail').addEventListener('change', e => { fltFail = e.target.checked; applyFilter() })\r\ndocument.getElementById('fltToolSel').addEventListener('change', e => { fltTool = e.target.value; applyFilter() })\r\ndocument.getElementById('fltQIn').addEventListener('input', e => { fltQ = e.target.value.trim(); applyFilter() })\r\n\r\n/* ==================== 支路盘点（双泳道按轮次）：状态在 DATA 之外 ==================== */\r\nconst invPanelEl = document.getElementById('invpanel')\r\nconst invBody = document.getElementById('invBody')\r\nlet invSel = null   // 盘点面板选中的轮次；非空时 applyFilter 只保留该轮支路\r\n\r\nfunction fmtDetCell(g){\r\n  if (!g) return '<td style=\"color:#b6c0d2\">—</td>'\r\n  const by = []\r\n  if (g.by.error) by.push(`<span style=\"color:var(--err)\">✗${g.by.error}</span>`)\r\n  if (g.by.retry) by.push(`<span style=\"color:var(--retry)\">↻${g.by.retry}</span>`)\r\n  if (g.by.deadend) by.push(`<span style=\"color:var(--dead)\">·${g.by.deadend}</span>`)\r\n  return `<td>${tr('invSteps')(g.n)} · ${fmtT(g.T)}${by.length ? '　' + by.join(' ') : ''}</td>`\r\n}\r\n\r\n/** 差额文案：正=第 2 会话多耗，负=第 1 会话多耗；1 秒内视为持平。 */\r\nfunction fmtDetDiff(dT, any){\r\n  if (!any) return ''\r\n  return Math.abs(dT) < 1 ? tr('invEven') : tr('invMore')(dT > 0 ? 2 : 1, fmtT(Math.abs(dT)))\r\n}\r\n\r\nfunction renderInventory(){\r\n  if (!cmpOn()) return\r\n  const stats = DATA.lanes.map(l => turnDetourStats(l, wallClock))\r\n  const totals = DATA.lanes.map(() => ({ n: 0, T: 0 }))\r\n  const two = DATA.lanes.length === 2   // 差额列只对两条泳道有意义；N 泳道各列并排即为盘点\r\n  let rows = ''\r\n  for (const turn of unionTurns(DATA.lanes)){\r\n    const gs = stats.map(m => m.get(turn))\r\n    gs.forEach((g, i) => { if (g){ totals[i].n += g.n; totals[i].T += g.T } })\r\n    rows += `<tr data-turn=\"${turn}\"${turn === invSel ? ' class=\"sel\"' : ''}><td>${tr('turnLabel')(turn)}</td>${gs.map(fmtDetCell).join('')}`\r\n      + (two ? `<td>${fmtDetDiff((gs[1]?.T ?? 0) - (gs[0]?.T ?? 0), gs[0] || gs[1])}</td>` : '') + `</tr>`\r\n  }\r\n  const anyN = totals.reduce((n, t) => n + t.n, 0)\r\n  invBody.innerHTML = `<table><thead><tr><th>${tr('invTurnCol')}</th>${DATA.lanes.map((_, i) => `<th>${tr('invLaneCol')(i + 1)}</th>`).join('')}${two ? `<th>${tr('invDiffCol')}</th>` : ''}</tr></thead><tbody>${rows}`\r\n    + `<tr class=\"total\"><td>${tr('invTotal')}</td>${totals.map(t => `<td>${tr('invSteps')(t.n)} · ${fmtT(t.T)}</td>`).join('')}`\r\n    + (two ? `<td>${anyN > 0 ? fmtDetDiff(totals[1].T - totals[0].T, true) : tr('invNone')}</td>` : '') + `</tr></tbody></table>`\r\n    + `<div class=\"hint\">${tr('invHint')}</div>`\r\n}\r\n\r\ninvBody.addEventListener('click', ev => {\r\n  const tr = ev.target.closest('tr[data-turn]')\r\n  if (!tr) return\r\n  const turn = Number(tr.dataset.turn)\r\n  if (invSel === turn){\r\n    invSel = null\r\n    renderInventory(); applyFilter()\r\n    return\r\n  }\r\n  invSel = turn\r\n  // 缩放到该轮：两条泳道该轮全部节点的时间范围（压缩坐标，setViewWindow 同一坐标系）\r\n  let s = Infinity, e = -Infinity\r\n  for (const l of DATA.lanes) for (const n of [...l.main, ...l.detours]){\r\n    if ((n.turn ?? 1) !== turn) continue\r\n    s = Math.min(s, n.s); e = Math.max(e, n.e)\r\n  }\r\n  if (s < e){ const pad = Math.max((e - s) * 0.06, 2); setViewWindow(s - pad, e + pad) }\r\n  renderInventory(); applyFilter()\r\n})\r\n\r\nfunction closeInv(){\r\n  invPanelEl.classList.remove('show')\r\n  if (invSel != null){ invSel = null; applyFilter() }\r\n}\r\ndocument.getElementById('invClose').addEventListener('click', closeInv)\r\ndocument.getElementById('btnInv').addEventListener('click', () => {\r\n  if (invPanelEl.classList.contains('show')) closeInv()\r\n  else { renderInventory(); invPanelEl.classList.add('show') }\r\n})\r\n\r\n/* ==================== 主界面分析区（v0.7）：摘要卡 / 耗时散点 / 工具矩阵 / 失败恢复链 / Agent 图谱 ====================\r\n   迷宫下方的常规文档流，数据一到即渲染、无需按钮。\r\n   全部数字都是对已解析判定数据的确定性聚合，不调 LLM；失败恢复链的分类\r\n   （原样重试/换参数/换工具/未恢复）来自 verdict.js 的 analyzeFailureChains。 */\r\nconst anaSecEl = document.getElementById('anasec')\r\nlet anaRefs = []   // 失败链行 / Agent 节点 → { node, laneKey }，点击缩放定位用\r\nlet sigRows = []   // 行为信号行 → { laneKey, type, nodes: Set, first: {tl,n}|null }，点击淡化其他节点并定位\r\nlet sigSel = null  // 选中的信号 { laneKey, type }：用键不用下标，实时重渲染信号顺序变了高亮不漂移（评审 P2-5）\r\nlet sigPanelNode = null  // 选中信号时顺带打开的详情面板对应的节点：这时按一次 Esc 同时关面板、撤选中（实机冒烟：原来要按两次，提示只写了按 Esc）\r\nconst sigSelRow = () => sigSel === null ? null : (sigRows.find(r => r.laneKey === sigSel.laneKey && r.type === sigSel.type) ?? null)\r\n/** 取消信号选中（再点同一条 / Esc）：去高亮并撤淡化。 */\r\nfunction clearSigSel(){\r\n  sigSel = null\r\n  sigPanelNode = null\r\n  anaSecEl.querySelectorAll('.sig.sel').forEach(el => el.classList.remove('sel'))\r\n  applyFilter()\r\n}\r\n\r\n/* 已结算调用过滤（settledLaneCalls）、分位数（percentile）、区间合并（mergeIntervalsTotal）、\r\n   工具矩阵（toolMatrix）、请求级失败计数（countRequestFailures）、同任务可比性\r\n   （taskComparability）都在 verdict.js 可测模块里（构建期注入）——评审抽测点由单元测试固化。 */\r\n\r\n/**\r\n * 该泳道的活动时长（墙钟秒）：节点/工具区间按空闲折叠同口径（IDLE_MIN 内视为连续）\r\n * 合并后求和。「工具占比」的分母用它而不用总时长——27 小时挂机的会话不该把密集的\r\n * 工具活动稀释成 1%（对齐线 v0.5.1 起就剔除轮间等待，这里同口径）。\r\n * 墙钟折算在此完成（compressTimeline 后节点时间是折叠坐标），合并规则在可测模块。\r\n */\r\nfunction laneActiveTime(lane){\r\n  const iv = []\r\n  for (const n of [...lane.main, ...lane.detours]){\r\n    iv.push([wallClock(n.s), wallClock(Math.max(n.e, n.s))])\r\n    for (const tl of n.tools ?? []){\r\n      if (tl.s != null) iv.push([wallClock(tl.s), wallClock(Math.max(tl.e ?? tl.s, tl.s))])\r\n    }\r\n  }\r\n  return mergeIntervalsTotal(iv, IDLE_MIN)\r\n}\r\n\r\n/** 耗时分布散点图 SVG（字符串构建）：每工具一行，x 轴 sqrt 刻度铺开长尾，\r\n    点色 = 判定（成功按工具类别色），全局 P50/P95 虚线。颜色全走 CSS 变量，主题切换零重绘。 */\r\nfunction durScatterSvg(m, calls){\r\n  const names = [...m.keys()].sort((a, b) => m.get(b).calls - m.get(a).calls)\r\n  if (names.length === 0 || calls.length === 0) return ''\r\n  const W = 620, LX = 96, RX = W - 14, ROW = 26, TOP = 18\r\n  const H = TOP + names.length * ROW + 26\r\n  const allDurs = calls.map(c => c.tl.dur ?? 0)\r\n  const dmax = Math.max(0.1, ...allDurs)\r\n  const xOf = d => LX + Math.sqrt(Math.max(0, d) / dmax) * (RX - LX)\r\n  const catVar = { read: '--read', search: '--grep', shell: '--bash', edit: '--web', other: '--other' }\r\n  const vVar = { error: '--err', deadend: '--dead', retry: '--retry' }\r\n  let s = `<svg viewBox=\"0 0 ${W} ${H}\" width=\"100%\" style=\"display:block\">`\r\n  // 轴刻度（sqrt 域上挑不挤的档位）\r\n  const cand = [0.5, 1, 2, 5, 10, 30, 60, 120, 300, 600, 1800, 3600, 14400].filter(t => t < dmax * 0.85)\r\n  const ticks = cand.filter((_, i) => cand.length <= 5 || i % Math.ceil(cand.length / 5) === 0).concat([dmax])\r\n  let lastTx = -1e9\r\n  for (const t of ticks){\r\n    const x0 = xOf(t)\r\n    s += `<line x1=\"${x0.toFixed(1)}\" y1=\"${TOP - 6}\" x2=\"${x0.toFixed(1)}\" y2=\"${H - 22}\" class=\"dsc-grid\"/>`\r\n    if (x0 - lastTx > 34){\r\n      s += `<text x=\"${x0.toFixed(1)}\" y=\"${H - 9}\" text-anchor=\"middle\" class=\"dsc-tick\">${fmtT(t)}</text>`\r\n      lastTx = x0\r\n    }\r\n  }\r\n  // 全局 P50/P95 参考线\r\n  for (const [p, lab] of [[50, 'P50'], [95, 'P95']]){\r\n    const v = percentile(allDurs, p)\r\n    const x0 = xOf(v)\r\n    s += `<line x1=\"${x0.toFixed(1)}\" y1=\"${TOP - 6}\" x2=\"${x0.toFixed(1)}\" y2=\"${H - 22}\" class=\"dsc-pline\"/>`\r\n    s += `<text x=\"${x0.toFixed(1)}\" y=\"${TOP - 9}\" text-anchor=\"middle\" class=\"dsc-plab\">${lab}</text>`\r\n  }\r\n  names.forEach((name, ri) => {\r\n    const cy = TOP + ri * ROW + ROW / 2\r\n    s += `<text x=\"4\" y=\"${cy + 1}\" class=\"dsc-row\">${esc(tlabel(name)).slice(0, 10)}</text>`\r\n    s += `<text x=\"4\" y=\"${cy + 12}\" class=\"dsc-cnt\">×${m.get(name).calls}</text>`\r\n    s += `<line x1=\"${LX}\" y1=\"${cy}\" x2=\"${RX}\" y2=\"${cy}\" class=\"dsc-grid\" opacity=\".55\"/>`\r\n    // 每行自己的 P50（实线小刻度）/P95（虚线小刻度）——工具间快慢直接可比\r\n    const rd = m.get(name).durs\r\n    for (const [pp, dash] of [[50, ''], [95, '2 2']]){\r\n      const xv = xOf(percentile(rd, pp))\r\n      s += `<line x1=\"${xv.toFixed(1)}\" y1=\"${cy - 7}\" x2=\"${xv.toFixed(1)}\" y2=\"${cy + 7}\" style=\"stroke:var(--dim)\" stroke-width=\"1.4\"${dash === '' ? '' : ` stroke-dasharray=\"${dash}\"`} opacity=\".85\"/>`\r\n    }\r\n  })\r\n  calls.forEach((c, i) => {\r\n    const ri = names.indexOf(c.tl.name)\r\n    if (ri < 0) return\r\n    const d = c.tl.dur ?? 0\r\n    // 确定性抖动（纵 ±7 / 横 ±3），密集同值不叠成一个点；失败点画大一号压在上层\r\n    const cy = TOP + ri * ROW + ROW / 2 + ((i * 137) % 15) - 7\r\n    const cx0 = xOf(d) + ((i * 61) % 7) - 3\r\n    const bad = c.tl.v !== 'ok'\r\n    const varName = bad ? (vVar[c.tl.v] ?? '--retry') : catVar[toolCat(c.tl.name)]\r\n    const tip = `${tlabel(c.tl.name)} · ${fmtT(d)} · ${vlabel(c.tl.v)} · ${String(c.tl.args ?? '').slice(0, 70)}`\r\n    s += `<circle cx=\"${cx0.toFixed(1)}\" cy=\"${cy.toFixed(1)}\" r=\"${bad ? 3.4 : 2.6}\" style=\"fill:var(${varName})\" opacity=\"${bad ? '.85' : '.45'}\" class=\"dsc-dot\" data-tip=\"${esc(tip)}\"/>`\r\n  })\r\n  return s + '</svg>'\r\n}\r\n\r\n/** 一个节点消耗的总 token（输入+缓存+输出）；日志未报任何一项时 null。 */\r\nfunction agTokOf(n){\r\n  if (n.inTok == null && n.cacheTok == null && n.outTok == null) return null\r\n  return (n.inTok ?? 0) + (n.cacheTok ?? 0) + (n.outTok ?? 0)\r\n}\r\n\r\n/** Agent 关系图谱 SVG（字符串构建）：星形总览，节点大小 = token、连线粗细 = 调用数。 */\r\nfunction agentGraphSvg(lane, li){\r\n  const subs = lane.detours.filter(d => d.sub)\r\n  if (subs.length === 0) return ''\r\n  const own = [...lane.main, ...lane.detours].filter(n => !n.sub && !n.evt)\r\n  const mainTok = own.some(n => agTokOf(n) != null) ? own.reduce((sum, n) => sum + (agTokOf(n) ?? 0), 0) : null\r\n  const W = 520, CY = 183, R = 118\r\n  const cx = W / 2\r\n  const maxTok = Math.max(1, ...subs.map(x => agTokOf(x) ?? 0))\r\n  const maxCalls = Math.max(1, ...subs.map(x => x.tools.length))\r\n  const mainVar = `--lane${li + 1}-main`, headVar = `--lane${li + 1}-head`, bgVar = `--lane${li + 1}-bg`\r\n  let s = `<svg viewBox=\"0 0 ${W} 372\" width=\"100%\" style=\"display:block;max-width:560px;margin:0 auto\">`\r\n  const pos = subs.map((x, i) => {\r\n    const ang = -Math.PI / 2 + i * 2 * Math.PI / subs.length\r\n    return { x: cx + Math.cos(ang) * R, y: CY + Math.sin(ang) * R }\r\n  })\r\n  subs.forEach((x, i) => {\r\n    const w = 1.2 + 4.5 * (x.tools.length / maxCalls)\r\n    s += `<line x1=\"${cx}\" y1=\"${CY}\" x2=\"${pos[i].x.toFixed(1)}\" y2=\"${pos[i].y.toFixed(1)}\" style=\"stroke:var(--backarc)\" stroke-width=\"${w.toFixed(1)}\" opacity=\".75\"${x.live ? ' stroke-dasharray=\"5 4\"' : ''}/>`\r\n  })\r\n  s += `<circle cx=\"${cx}\" cy=\"${CY}\" r=\"34\" style=\"fill:var(${headVar});stroke:var(${mainVar})\" stroke-width=\"2\"/>`\r\n  s += `<text x=\"${cx}\" y=\"${CY - 3}\" text-anchor=\"middle\" class=\"agname\">${esc(tr('agMain'))}</text>`\r\n  s += `<text x=\"${cx}\" y=\"${CY + 11}\" text-anchor=\"middle\" class=\"agmeta\">${esc(mainTok != null ? tr('agTok')(mainTok) : tr('agTokNone'))}</text>`\r\n  subs.forEach((x, i) => {\r\n    const tok = agTokOf(x)\r\n    const frac = tok != null ? tok / maxTok : Math.min(1, x.tools.length / maxCalls) * 0.5\r\n    const r = 15 + 17 * Math.sqrt(Math.min(1, frac))\r\n    const ai = anaRefs.push({ node: x, laneKey: lane.key }) - 1\r\n    const above = pos[i].y <= CY\r\n    s += `<g class=\"agnode\" data-ai=\"${ai}\">`\r\n      + `<circle cx=\"${pos[i].x.toFixed(1)}\" cy=\"${pos[i].y.toFixed(1)}\" r=\"${r.toFixed(1)}\" style=\"fill:var(${bgVar});stroke:var(${x.live ? '--backarc' : mainVar})\" stroke-width=\"1.6\"${x.live ? ' stroke-dasharray=\"5 4\"' : ''}/>`\r\n      + `<text x=\"${pos[i].x.toFixed(1)}\" y=\"${(above ? pos[i].y - r - 17 : pos[i].y + r + 13).toFixed(1)}\" text-anchor=\"middle\" class=\"agname\">${esc(nodeLabel(x))}</text>`\r\n      + `<text x=\"${pos[i].x.toFixed(1)}\" y=\"${(above ? pos[i].y - r - 5 : pos[i].y + r + 25).toFixed(1)}\" text-anchor=\"middle\" class=\"agmeta\">${esc((tok != null ? tr('agTok')(tok) + ' · ' : '') + tr('agCalls')(x.tools.length) + (x.live ? ' · ' + tr('agRunningTag') : ''))}</text>`\r\n      + `</g>`\r\n  })\r\n  return s + '</svg>'\r\n}\r\n\r\n/**\r\n * 结果与证据块（诊断层第 1 项）：六格（任务完成 / 测试 / 构建 / Lint / 产物 / 人工确认）+ 综合徽标。\r\n * 聚合全在 verdict.js 的 outcomeEvidence（可测），这里只排版；时间轴折叠后节点坐标不是墙钟，\r\n * 人工确认的先后比较经 wallClock 还原。测试/构建/Lint 格点击复用失败恢复链的 data-ai 定位。\r\n */\r\nfunction outcomeBlockHtml(lane){\r\n  const oc = outcomeEvidence(lane, wallClock)\r\n  const names = tr('ocCell')\r\n  const cell = (key, cls, status, meta, extra, ai) =>\r\n    `<div class=\"occell\"${ai != null ? ` data-ai=\"${ai}\"` : ''}><div class=\"ol\">${esc(names[key])}</div><div class=\"os ${cls}\">${status}</div>`\r\n    + (meta ? `<div class=\"om\">${meta}</div>` : '') + (extra ?? '') + `</div>`\r\n  const tk = oc.task\r\n  const taskCls = tk.state === 'done' ? 'pass' : tk.state === 'failed' || tk.state === 'noAnswer' ? 'fail' : tk.state === 'running' ? 'warn' : 'none'\r\n  let cells = cell('task', taskCls, esc(tr('ocTaskS')[tk.state]), esc(tr('ocTask')[tk.state](tk.turn, tk.reason ?? '')))\r\n  for (const k of ['test', 'build', 'lint']){\r\n    const g = oc[k]\r\n    const ai = g.anchor ? anaRefs.push({ node: g.anchor.n, laneKey: lane.key }) - 1 : null\r\n    const status = g.passed === null ? tr('ocNotRun') : g.passed ? '✓ ' + tr('ocPass') : '✗ ' + tr('ocFail')\r\n    const cls = g.passed === null ? 'none' : g.passed ? 'pass' : 'fail'\r\n    // 类别以最后一次运行为准；此前别的命令最后一次失败的条数小字注明（最后一次失败时它本身也在其中，减掉）\r\n    const prior = g.passed === false ? g.failedCommands - 1 : g.failedCommands\r\n    const meta = esc((g.runs === 0 ? '' : tr('ocRuns')(g.runs, g.commands) + (prior > 0 ? tr('ocFailedCmds')(prior) : ''))\r\n      + (g.unresolved > 0 ? (g.runs === 0 ? '' : ' · ') + tr('ocBgUnresolved')(g.unresolved) : ''))\r\n    const cmdTxt = g.anchorCmd ? g.anchorCmd.replace(/\\s+/g, ' ').trim() : ''\r\n    const cmd = cmdTxt ? `<div class=\"om cmd\" title=\"${esc(cmdTxt.slice(0, 400))}\">${esc(cmdTxt.slice(0, 80))}${g.anchorExit != null && g.anchorExit !== 0 ? ` · ${esc(tr('ocExit')(g.anchorExit))}` : ''}</div>` : ''\r\n    cells += cell(k, cls, status, meta, cmd, ai)\r\n  }\r\n  const ar = oc.artifacts\r\n  const list = ar.paths.length > 0\r\n    ? `<details><summary>${esc(tr('ocPathsToggle'))} ▾</summary><ul class=\"ocpaths\">${ar.paths.map(p => `<li title=\"${esc(p)}\">${esc(p)}</li>`).join('')}</ul></details>` : ''\r\n  cells += cell('artifacts', ar.paths.length > 0 ? '' : 'none', esc(ar.paths.length > 0 ? tr('ocArtifactsN')(ar.paths.length) : tr('ocArtifactsNone')),\r\n    ar.writes + ar.failedWrites > 0 ? esc(tr('ocWrites')(ar.writes, ar.failedWrites)) : '', list)\r\n  const hm = oc.human\r\n  cells += cell('human', hm.responded === true ? 'pass' : 'none', esc(hm.responded === null ? tr('ocHumanNA') : hm.responded ? tr('ocHumanYes') : tr('ocHumanNo')), '')\r\n  let sum\r\n  if (oc.overall === 'unverified') sum = tr('ocSummary').unverified\r\n  else if (oc.overall === 'done') sum = tr('ocSummary').done(\r\n    ['test', 'build', 'lint'].filter(k => oc[k].runs > 0).map(k => names[k]).join(' / '),\r\n    oc.missing.map(k => names[k]).join(' / '))\r\n  else {\r\n    const reasons = []\r\n    if (oc.task.state !== 'done') reasons.push(tr('ocReason').task)\r\n    for (const k of oc.failedKinds) reasons.push(tr('ocReason')[k])\r\n    sum = tr('ocSummary').partial(reasons)\r\n  }\r\n  return `<div class=\"anablock\" style=\"margin-bottom:10px\"><div class=\"ochead\"><div class=\"bt\">${esc(tr('ocHeader'))}</div>`\r\n    + `<span class=\"ocverdict ${oc.overall}\">${esc(tr('ocOverall')[oc.overall])}</span><span class=\"ocsum\">${esc(sum)}</span></div>`\r\n    + `<div class=\"ocgrid\">${cells}</div>`\r\n    + (oc.codeCalls > 0 ? `<div class=\"ocnote\">${esc(tr('ocCode')(oc.codeCalls))}</div>` : '')\r\n    + `<div class=\"anahint\">${esc(tr('ocHint'))}</div></div>`\r\n}\r\n\r\n/** 行为信号块（诊断层第 2 项）：聚合在 verdict.js 的 behaviorSignals（可测），这里只排版；点击走 sigSel 淡化 + 定位。 */\r\nfunction signalsBlockHtml(lane){\r\n  const sigs = behaviorSignals(lane, wallClock)\r\n  if (sigs.length === 0) return `<div class=\"anahint\">${esc(tr('sigNone'))}</div><div class=\"anahint\">${esc(tr('sigHint'))}</div>`\r\n  let h = '<div class=\"sigwrap\">'\r\n  for (const s of sigs){\r\n    const nodes = new Set(s.refs.map(r => r.n))\r\n    const first = s.refs[0] ?? null\r\n    const idx = sigRows.push({ laneKey: lane.key, type: s.type, nodes, first }) - 1\r\n    const clickable = nodes.size > 0\r\n    const selected = sigSel !== null && sigSel.laneKey === lane.key && sigSel.type === s.type\r\n    h += `<div class=\"sig${selected ? ' sel' : ''}\"${clickable ? ` data-sig=\"${idx}\"` : ''}>`\r\n      + `<span class=\"sigsev ${s.severity}\">${esc(tr('sigSev')[s.severity])}</span>`\r\n      + `<span class=\"sname\">${esc(tr('sigName')[s.type] ?? s.type)}</span>`\r\n      + `<span class=\"swhy\">${esc(whyText(s.why))}</span>`\r\n      + (s.count > 0 ? `<span class=\"scnt\">${esc(tr('sigCalls')(s.count))}</span>` : '')\r\n      + `</div>`\r\n  }\r\n  return h + `</div><div class=\"anahint\">${esc(tr('sigHint'))}</div>`\r\n}\r\n\r\n/**\r\n * 分析区一律按真实（折叠后）时间计算：步序视图下先把节点/工具的 s/e 临时换回折叠坐标，\r\n * 算完再换回槽位坐标。对象身份不变，anaRefs / sigRows 记的节点引用照常工作。\r\n */\r\nfunction renderAnalysis(){\r\n  if (!stepModeOn() || !DATA){ renderAnalysisCore(); return }\r\n  const saved = []\r\n  for (const l of DATA.lanes) for (const arr of [l.main, l.detours]) for (const n of arr){\r\n    for (const o of [n, ...(n.tools ?? [])]){\r\n      if (o._s === undefined) continue\r\n      saved.push([o, o.s, o.e])\r\n      o.s = o._s; o.e = o._e\r\n    }\r\n  }\r\n  try { renderAnalysisCore() } finally {\r\n    for (const [o, s, e] of saved){ o.s = s; o.e = e }\r\n  }\r\n}\r\n\r\nfunction renderAnalysisCore(){\r\n  if (!DATA) return\r\n  anaRefs = []\r\n  sigRows = []\r\n  let h = ''\r\n  DATA.lanes.forEach((lane, li) => {\r\n    const calls = settledLaneCalls(lane)\r\n    // 恢复链在墙钟坐标上算（compressTimeline 把节点时间改成了折叠坐标，恢复耗时必须是真实秒数）\r\n    const chains = analyzeFailureChains(calls.map(c => ({\r\n      name: c.tl.name, args: c.tl.args ?? '', v: c.tl.v,\r\n      s: wallClock(c.tl.s), e: c.tl.e != null ? wallClock(c.tl.e) : null,\r\n    })))\r\n    const m = toolMatrix(calls.map(c => c.tl))\r\n    const fails = chains.length\r\n    const rec = chains.filter(c => c.recovered).length\r\n    let mostTool = null, mostN = 0\r\n    for (const [name, g] of m) if (g.error > mostN){ mostN = g.error; mostTool = name }\r\n    let longTool = null, longD = 0, sumD = 0\r\n    for (const { tl } of calls){\r\n      const d = tl.dur ?? 0\r\n      sumD += d\r\n      if (d > longD){ longD = d; longTool = tl.name }\r\n    }\r\n    // 分母 = 活动时长（挂机空闲剔除）；并行调用的时长求和可超墙钟，钳到 100%\r\n    const active = laneActiveTime(lane)\r\n    const share = active > 0 ? Math.min(100, Math.round(sumD / active * 100)) : 0\r\n    const own = [...lane.main, ...lane.detours].filter(n => !n.sub && !n.evt)\r\n    // 上下文占用按每次请求当时的模型换算窗口（contextOccupancy）；窗口表过时退回绝对 token\r\n    const occ = contextOccupancy(lane)\r\n    const ctxPeak = occ.samples.length > 0 ? occ.peakTok : null\r\n    const win = occ.valid && ctxPeak != null ? occ.peakWin : null\r\n    const ctxPct = win != null ? Math.round(occ.peakRatio * 1000) / 10 : null\r\n    // 请求级失败（llm/retry / turn/end error）不属于工具统计，但一个全程失败的会话\r\n    // 不能在这张卡上亮绿灯——单独计数列在卡内。\r\n    const evtFails = countRequestFailures(lane)\r\n\r\n    if (DATA.lanes.length > 1) h += `<div class=\"analane\">${laneName(lane)}<span class=\"m\">${esc(lane.fname ?? lane.model ?? '')}</span></div>`\r\n    // 结果与证据先于三卡：先回答「做成没有、凭什么说做成」，再看过程指标\r\n    h += outcomeBlockHtml(lane)\r\n    h += `<div class=\"anacards\">`\r\n    h += `<div class=\"anacard\"><div class=\"num\">01</div><div><div class=\"t\">${tr('cardFail')}</div><div class=\"v\">`\r\n      + (fails === 0 && evtFails === 0 ? `<span class=\"good\">${tr('cardFailNone')}</span>`\r\n        : (fails === 0 ? ''\r\n          : `${tr('cardFailBody')(fails, calls.length, mostTool ? esc(tlabel(mostTool)) : '', mostN)}<br>`\r\n            + `${tr('cardFailRec')(rec, fails, ANALYSIS_RULES.RECOVERY_WINDOW)} · `\r\n            + `<span class=\"${fails / Math.max(1, calls.length) > 0.1 ? 'warn' : ''}\">${tr('cardFailRate')(Math.round(fails / Math.max(1, calls.length) * 100))}</span>`)\r\n          + (evtFails > 0 ? `${fails > 0 ? '<br>' : ''}<span class=\"warn\">${tr('cardFailEvt')(evtFails)}</span>` : ''))\r\n      + `</div></div></div>`\r\n    h += `<div class=\"anacard\"><div class=\"num\">02</div><div><div class=\"t\">${tr('cardTime')}</div><div class=\"v\">`\r\n      + (longTool ? tr('cardTimeBody')(esc(tlabel(longTool)), fmtT(longD)) + '<br>' : '')\r\n      + tr('cardTimeShare')(share) + `</div></div></div>`\r\n    h += `<div class=\"anacard\"><div class=\"num\">03</div><div><div class=\"t\">${tr('cardCtx')}</div><div class=\"v\">`\r\n      + (ctxPeak == null ? tr('cardCtxNone')\r\n        : win != null\r\n          ? (() => {\r\n              const p = ctxPct\r\n              return tr('cardCtxPct')(occ.peakNode ? (occ.peakNode.inTok ?? 0) + (occ.peakNode.cacheTok ?? 0) : ctxPeak, p) + '<br>'\r\n                + (p >= 90 ? `<span class=\"warn\">${tr('cardCtxOver')(90)}</span>`\r\n                  : p >= 70 ? `<span class=\"warn\">${tr('cardCtxOver')(70)}</span>`\r\n                  : `<span class=\"good\">${tr('cardCtxUnder')}</span>`)\r\n            })()\r\n          : tr('cardCtxAbs')(ctxPeak))\r\n      + `</div></div></div>`\r\n    h += `</div>`\r\n\r\n    // 双列：耗时散点 | 工具结果矩阵\r\n    const names = [...m.keys()].sort((a, b) => m.get(b).calls - m.get(a).calls)\r\n    let tbl = `<table class=\"anatbl\"><thead><tr>`\r\n      + `<th>${tr('mtTool')}</th><th>${tr('mtCalls')}</th><th>${tr('mtOk')}</th><th>${tr('mtErr')}</th><th>${tr('mtDead')}</th><th>${tr('mtRetry')}</th><th>${tr('mtRate')}</th>`\r\n      + `<th>${tr('mtP50')}</th><th>${tr('mtP95')}</th><th>${tr('mtMax')}</th></tr></thead><tbody>`\r\n    for (const name of names){\r\n      const g = m.get(name)\r\n      const rate = Math.round(g.ok / g.calls * 100)\r\n      tbl += `<tr><td>${esc(tlabel(name))}</td><td>${g.calls}</td><td>${g.ok}</td>`\r\n        + `<td class=\"err\">${g.error > 0 ? g.error : ''}</td><td class=\"dead\">${g.deadend > 0 ? g.deadend : ''}</td><td class=\"rt\">${g.retry > 0 ? g.retry : ''}</td>`\r\n        + `<td>${rate}%<span class=\"okbar\"><i style=\"width:${rate}%\"></i></span></td>`\r\n        + `<td>${fmtT(percentile(g.durs, 50))}</td><td>${fmtT(percentile(g.durs, 95))}</td><td>${fmtT(Math.max(0, ...g.durs))}</td></tr>`\r\n    }\r\n    tbl += `</tbody></table>`\r\n    h += `<div class=\"anagrid\">`\r\n      + `<div class=\"anablock\"><div class=\"bt\">${tr('anaDur')}</div>${durScatterSvg(m, calls)}</div>`\r\n      + `<div class=\"anablock\"><div class=\"bt\">${tr('anaMatrix')}</div>${tbl}</div>`\r\n      + `</div>`\r\n\r\n    // 双列：失败恢复链 | Agent 图谱（有子代理才有）\r\n    let chainsHtml = ''\r\n    if (chains.length === 0) chainsHtml = `<div class=\"anahint\">${tr('chainsNone')}</div>`\r\n    else {\r\n      // 未恢复的排最前，其余按恢复耗时降序——最该看的失败在最上面\r\n      const order = [...chains].sort((a, b) =>\r\n        a.recovered !== b.recovered ? (a.recovered ? 1 : -1) : (b.recoverSec ?? Infinity) - (a.recoverSec ?? Infinity))\r\n      chainsHtml = '<div class=\"chainwrap\">'\r\n      for (const c of order){\r\n        const ref = calls[c.i]\r\n        const ai = anaRefs.push({ node: ref.n, laneKey: lane.key }) - 1\r\n        const recTxt = c.recoverSec == null ? tr('chainNoRec') : c.recovered ? tr('chainRec')(c.recoverSec) : tr('chainRecSlow')(c.recoverSec)\r\n        chainsHtml += `<div class=\"chain\" data-ai=\"${ai}\"><span class=\"cid\">${esc(nodeLabel(ref.n))}</span>`\r\n          + `<span class=\"cmeta\">${esc(tlabel(c.name))} · ${esc(String(ref.tl.args ?? '').slice(0, 60))} · ${esc(recTxt)}</span>`\r\n          + `<span class=\"chaintag ${c.mode}\">${esc(tr('chainTag')[c.mode])}</span></div>`\r\n      }\r\n      chainsHtml += `</div><div class=\"anahint\">${tr('anaChainHint')}</div>`\r\n    }\r\n    // 双列：失败恢复链 | 行为信号（无信号时也显示，说明「本场没有触发」）；Agent 图谱（有子代理才有）独占一行\r\n    h += `<div class=\"anagrid\">`\r\n      + `<div class=\"anablock\"><div class=\"bt\">${tr('anaChains')}</div>${chainsHtml}</div>`\r\n      + `<div class=\"anablock\"><div class=\"bt\">${tr('anaSignals')}</div>${signalsBlockHtml(lane)}</div>`\r\n      + `</div>`\r\n    const agSvg = agentGraphSvg(lane, li)\r\n    if (agSvg) h += `<div class=\"anablock\" style=\"margin-bottom:10px\"><div class=\"bt\">${tr('agHeader')}</div>${agSvg}<div class=\"anahint\">${tr('agHint')}</div></div>`\r\n  })\r\n  anaSecEl.innerHTML = h\r\n}\r\n\r\n/** 分析/图谱面板共用的「缩放到节点并打开详情」。 */\r\nfunction zoomToNode(ref){\r\n  const lane = DATA.lanes.find(l => l.key === ref.laneKey)\r\n  if (!lane) return\r\n  const n = ref.node\r\n  const span = Math.max((n.e - n.s) * 4, 20)\r\n  const mid = (n.s + n.e) / 2\r\n  setViewWindow(mid - span / 2, mid + span / 2)\r\n  openPanel(n, lane, lane.main.includes(n))\r\n}\r\n\r\nanaSecEl.addEventListener('click', ev => {\r\n  const sigRow = ev.target.closest('[data-sig]')\r\n  if (sigRow){\r\n    // 行为信号：再点同一条取消；否则淡化其他节点、缩放到该段第一个调用并打开详情\r\n    const r = sigRows[+sigRow.getAttribute('data-sig')]\r\n    if (!r) return\r\n    const wasSel = sigSel !== null && sigSel.laneKey === r.laneKey && sigSel.type === r.type\r\n    sigSel = wasSel ? null : { laneKey: r.laneKey, type: r.type }\r\n    anaSecEl.querySelectorAll('.sig.sel').forEach(el => el.classList.remove('sel'))\r\n    if (!wasSel) sigRow.classList.add('sel')\r\n    applyFilter()\r\n    if (!wasSel){\r\n      if (r.first){ zoomToNode({ node: r.first.n, laneKey: r.laneKey }); sigPanelNode = r.first.n }\r\n      svgWrapEl.scrollIntoView({ behavior: 'smooth', block: 'start' })\r\n    }\r\n    return\r\n  }\r\n  const row = ev.target.closest('[data-ai]')\r\n  if (!row) return\r\n  const ref = anaRefs[+row.getAttribute('data-ai')]\r\n  if (!ref) return\r\n  zoomToNode(ref)\r\n  // 分析区在迷宫下方——定位后把迷宫滚回视口，否则缩放发生在屏幕外看不见\r\n  svgWrapEl.scrollIntoView({ behavior: 'smooth', block: 'start' })\r\n})\r\n\r\n// 散点图点位悬停：data-tip 直出（事件委托，重渲染零残留）\r\nanaSecEl.addEventListener('mouseover', ev => {\r\n  const dot = ev.target.closest('.dsc-dot')\r\n  if (!dot) return\r\n  const tip = document.getElementById('tip')\r\n  tip.innerHTML = `<div class=\"th\">${esc(dot.getAttribute('data-tip') ?? '')}</div>`\r\n  tip.style.display = 'block'\r\n  placeTip(ev)\r\n})\r\nanaSecEl.addEventListener('mouseout', ev => {\r\n  if (ev.target.closest('.dsc-dot')) document.getElementById('tip').style.display = 'none'\r\n})\r\n\r\ndocument.getElementById('btnTracks').addEventListener('click', () => {\r\n  tracksOn = !tracksOn\r\n  document.getElementById('btnTracks').classList.toggle('on', tracksOn)\r\n  queueBuild()\r\n})\r\n\r\n/* ==================== 导出：当前视图 SVG / PNG（2x），固定浅色底 ==================== */\r\nfunction serializeSvg(){\r\n  // 导出面向分享，固定浅色：暗色下临时切浅色全量重建，序列化完立即切回。\r\n  // 内联进 SVG 的 CSS 含暗色覆盖块，但导出的 svg 根没有 data-theme，浅色变量恒生效。\r\n  const wasDark = THEME === 'dark'\r\n  if (wasDark) setTheme('light', true)\r\n  try {\r\n    const vb = svg.getAttribute('viewBox').split(/\\s+/).map(Number)\r\n    const clone = svg.cloneNode(true)\r\n    clone.setAttribute('xmlns', NS)\r\n    // 滚动模式给 #svg 设了内联 style.height，克隆里它会盖过下面的 height 属性，导出就变形\r\n    clone.removeAttribute('style')\r\n    clone.setAttribute('width', vb[2])\r\n    clone.setAttribute('height', vb[3])\r\n    // 页面样式是 <style> 类 + 属性混合，序列化时把全部 CSS 内联进 SVG（body 级选择器在 SVG 内不命中，无害）\r\n    const css = []\r\n    for (const sh of document.styleSheets){\r\n      try { for (const r of sh.cssRules) css.push(r.cssText) } catch { /* 同源内联样式表，正常可读 */ }\r\n    }\r\n    const st = el('style', {})\r\n    st.textContent = css.join('\\n')\r\n    clone.insertBefore(st, clone.firstChild)\r\n    const bg = el('rect', { x: vb[0], y: vb[1], width: vb[2], height: vb[3], fill: getComputedStyle(document.body).backgroundColor || '#ffffff' })\r\n    clone.insertBefore(bg, st.nextSibling)\r\n    return new XMLSerializer().serializeToString(clone)\r\n  } finally {\r\n    if (wasDark) setTheme('dark', true)\r\n  }\r\n}\r\n\r\nfunction dlBlob(blob, name){\r\n  const a = document.createElement('a')\r\n  a.href = URL.createObjectURL(blob)\r\n  a.download = name\r\n  document.body.appendChild(a)\r\n  a.click()\r\n  a.remove()\r\n  setTimeout(() => URL.revokeObjectURL(a.href), 4000)\r\n}\r\n\r\nconst expName = () => 'dsh-maze-' + new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)\r\n\r\ndocument.getElementById('btnExpSvg').addEventListener('click', () => {\r\n  dlBlob(new Blob([serializeSvg()], { type: 'image/svg+xml' }), expName() + '.svg')\r\n})\r\n\r\ndocument.getElementById('btnExpPng').addEventListener('click', () => {\r\n  const vb = svg.getAttribute('viewBox').split(/\\s+/).map(Number)\r\n  const url = URL.createObjectURL(new Blob([serializeSvg()], { type: 'image/svg+xml' }))\r\n  const img = new Image()\r\n  img.onload = () => {\r\n    const cv = document.createElement('canvas')\r\n    cv.width = Math.round(vb[2] * 2)\r\n    cv.height = Math.round(vb[3] * 2)\r\n    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height)\r\n    URL.revokeObjectURL(url)\r\n    cv.toBlob(b => { if (b) dlBlob(b, expName() + '.png'); else showErr(tr('errPngCanvas')) }, 'image/png')\r\n  }\r\n  img.onerror = () => { URL.revokeObjectURL(url); showErr(tr('errPngRaster')) }\r\n  img.src = url\r\n})\r\n\r\n/**\r\n * One step as a duration capsule: a rounded bar spanning x(s)→x(e) (minimum\r\n * width for sub-pixel steps), verdict-colored, so a 3-minute bash and a 0.2s\r\n * read no longer look identical. The icon sits at the bar center, or at the\r\n * left cap when the bar is wide enough to carry an inline duration label.\r\n */\r\nfunction drawNode(parent, lane, n, y, isMain, idx){\r\n  const g = el('g', { class: 'node' })\r\n  // 主干推进节点用泳道主色（与主干线一体），绿色只留给「最终回答」——\r\n  // 图例语义本就是绿 = 最终回答，成功步骤染绿会把主干糊成一条绿带。\r\n  const c = isMain && n.v === 'ok' ? MAIN_COLOR[lane.key] : (VCOLOR[n.v] ?? '#b6c0d2')\r\n  const h = isMain ? 16 : 12\r\n  const bx0 = x(n.s), bx1 = x(n.e)\r\n  const w = Math.max(bx1 - bx0, 8)\r\n  const rx0 = bx1 - bx0 >= 8 ? bx0 : (bx0 + bx1) / 2 - w / 2\r\n  const cx = rx0 + w / 2\r\n  g.appendChild(el('rect', { class: 'nbar', x: rx0, y: y - h / 2, width: w, height: h, rx: h / 2, fill: c, opacity: '0' }))\r\n  const wide = w >= 64\r\n  // 条内文字用画布底色反压（写死白色在暗色主题的浅色条上只有 2.6:1 对比度）\r\n  const icon = el('text', { x: wide ? rx0 + 10 : cx, y: y + 3.5, 'text-anchor': 'middle', class: 'node-icon', fill: SVGC.nodeline })\r\n  if (isMain){\r\n    icon.textContent = n.v === 'answer' ? '' : '✓'\r\n    icon.style.fontSize = n.v === 'answer' ? '0' : '10px'\r\n  } else {\r\n    // 请求重试标记（evt='retry'）判定虽是 error，图标用 ↻ 表达「失败后在等重试」\r\n    icon.textContent = n.evt === 'retry' ? '↻' : n.v === 'error' ? '✗' : (n.v === 'retry' ? '↻' : (n.v === 'deadend' ? '·' : '○'))\r\n    icon.style.fontSize = n.v === 'error' && n.evt !== 'retry' ? '11px' : '12px'\r\n    icon.style.fontWeight = '700'\r\n  }\r\n  g.appendChild(icon)\r\n  if (wide){\r\n    const dur = el('text', { x: cx, y: y + 3, 'text-anchor': 'middle', class: 'node-icon', fill: SVGC.nodeline })\r\n    dur.style.fontSize = '9px'\r\n    dur.textContent = fmtT(rawDur(n))\r\n    g.appendChild(dur)\r\n  }\r\n  // 并行工具分行（瀑布惯例）：一步 ≥2 次调用时，每次调用画成胶囊条下方的细小条，\r\n  // 按各自起止摆位、按各自判定上色；悬停显示该调用详情，点击仍开整步面板。\r\n  // 仅主干步分行：支路节点的纵向空间是固定泳道格，保持「+N」标签（详情面板已列全）。\r\n  const parH = isMain ? (LAYOUT[lane.key].parH ?? 0) : 0\r\n  if (isMain && n.tools.length >= 2){\r\n    n.tools.forEach((tl, ti) => {\r\n      const ty = y + 12 + ti * 9\r\n      const tx0 = x(tl.s), tx1 = x(tl.e ?? tl.s)\r\n      const tw = Math.max(tx1 - tx0, 5)\r\n      const bar = el('rect', { class: 'nbar subbar', x: tx1 - tx0 >= 5 ? tx0 : (tx0 + tx1) / 2 - tw / 2, y: ty, width: tw, height: 7, rx: 3.5, fill: tl.e == null ? SVGC.back : (tl.v === 'ok' ? MAIN_COLOR[lane.key] : VCOLOR[tl.v] ?? VCOLOR.retry), opacity: '0' })\r\n      bar._tool = tl\r\n      bar._toolNode = n\r\n      bar._toolLane = lane\r\n      bar.addEventListener('mouseenter', onToolHover)\r\n      bar.addEventListener('mouseleave', offToolHover)\r\n      g.appendChild(bar)\r\n    })\r\n  }\r\n  // 支路标签按槽位共行：复用同一槽的相邻支路靠 labRows 抑制标签重叠。\r\n  const rowKey = isMain ? (idx % 2 ? 'u' : 'd') : ('det' + (n._lane ?? idx))\r\n  const labY = isMain ? y + (idx % 2 ? -17 : 28 + parH) : y + 24\r\n  const lab = el('text', { x: cx, y: labY, 'text-anchor': 'middle', class: 'nlabel' })\r\n  let toolTxt = ''\r\n  // 实时模式的 in-flight 步在「推理中、尚无工具调用」阶段 tools 为空且 v='ok'——\r\n  // 无保护取 tools[0] 会抛错打断 build()，整图停在初始透明度（实测：每个新步骤开始时全图消失）。\r\n  if (n.v !== 'answer' && n.tools.length > 0){\r\n    const t0 = n.tools[0]\r\n    toolTxt = tlabel(t0.name) + (n.tools.length > 1 ? ' +' + (n.tools.length - 1) : '')\r\n  }\r\n  // 子代理等携带 label 的节点用自己的标签，不暴露内部 step 编号。\r\n  // 稀疏模式（当前窗口可见步数超阈值）只标要紧的：回答/请求级失败/子代理/够宽的失败步/长步——\r\n  // 密集会话整图态不再满屏叠字，放大后可见步数下降、标签自动逐级补齐。\r\n  const short = nodeLabel(n)\r\n  const full = short + (toolTxt ? ' ' + toolTxt : '')\r\n  const keepInSparse = n.v === 'answer' || n.evt != null || n.sub === true\r\n    || (n.v !== 'ok' && w >= SPARSE_RULES.KEEP_FAIL_W) || w >= SPARSE_RULES.KEEP_LONG_W\r\n  if (lane._sparse && !keepInSparse){\r\n    lab.textContent = ''\r\n  } else {\r\n    const key = lane.key + '-' + rowKey\r\n    const prevEnd = labRows[key] !== undefined ? labRows[key] : -1e9\r\n    if (cx - prevEnd >= wEst(full) + 12){\r\n      lab.textContent = full\r\n      labRows[key] = cx + wEst(full) / 2\r\n    } else if (cx - prevEnd >= 26){\r\n      lab.textContent = short\r\n      labRows[key] = cx + 10\r\n    } else {\r\n      lab.textContent = ''\r\n    }\r\n  }\r\n  g.appendChild(lab)\r\n  g._node = n; g._lane = lane; g._isMain = isMain; g._y = y; g._det = isMain ? null : n\r\n  g.addEventListener('mouseenter', onHover)\r\n  g.addEventListener('mouseleave', offHover)\r\n  g.addEventListener('click', onNodeClick)\r\n  parent.appendChild(g)\r\n  return { g }\r\n}\r\n\r\nlet hoverDet = null\r\nlet pinnedDet = null   // detour pinned by the open detail panel; keeps its highlight while hovering elsewhere\r\nfunction onArcHover(e){\r\n  hoverDet = e.currentTarget._det\r\n  showTipFor(hoverDet)\r\n  render()\r\n}\r\nfunction offArcHover(){\r\n  hoverDet = null\r\n  document.getElementById('tip').style.display = 'none'\r\n  render()\r\n}\r\nfunction showTipFor(d){\r\n  const lane = DATA.lanes.find(l => l.key === d._laneKey) ?? DATA.lanes[0]\r\n  const tip = document.getElementById('tip')\r\n  const sub = d.sub === true\r\n  let inner = `<div class=\"th\">${laneName(lane)} ${nodeLabel(d)} · ${nodeKindLabel(d, false)} · ${vlabel(d.v)}${d.v === 'error' && !d.evt ? tr('rejected') : ''}</div>`\r\n  if (d.why) inner += `<div class=\"rs\">${tr('whyLabel')}${esc(whyText(d.why, d.why2))}</div>`\r\n  inner += `<div class=\"rs\">${tr('spanTo')(fmtT(wallClock(rawS(d))), fmtT(wallClock(rawE(d))))}${tr('durP')(rawDur(d).toFixed(1))}${d.evt ? '' : ' · ' + rzLabel(d)}</div>`\r\n  inner += d.evt ? ''\r\n    : sub\r\n    ? `<div class=\"back\">${tr('subSpawn')(d.attach, d.live === true)}</div>`\r\n    : `<div class=\"back\">${tr('outCurve')(d.attach, fmtT(wallClock(rawS(d))), fmtT(wallClock(rawE(d))))}</div>`\r\n      + `<div class=\"back\">${tr('deadReturn')(d.attach)}</div>`\r\n  d.tools.forEach(t => {\r\n    inner += `<pre><b>${tlabel(t.name)}</b> (${t.dur}s) ${t.v === 'error' ? '✗' : (t.v === 'retry' ? '↻' : '')}\\n${esc(t.args)}</pre>`\r\n    if (t.res) inner += `<div class=\"rs\">${tr('resultLabel')}<pre>${esc(t.res)}</pre></div>`\r\n  })\r\n  if (d.rzTxt) inner += `<div class=\"rs\">${tr('rzExcerpt')}${esc(d.rzTxt)}</div>`\r\n  tip.innerHTML = inner\r\n  tip.style.display = 'block'\r\n}\r\nfunction onHover(e){\r\n  const g = e.currentTarget, n = g._node\r\n  hoverDet = n._id ? n : null\r\n  render()\r\n  const lane = g._lane\r\n  let inner = `<div class=\"th\">${laneName(lane)} ${nodeLabel(n)} · ${nodeKindLabel(n, g._isMain)} · ${vlabel(n.v)}${n.v === 'error' && !n.evt ? tr('rejected') : ''}</div>`\r\n  if (n.v !== 'answer'){\r\n    if (n.why) inner += `<div class=\"rs\">${tr('whyLabel')}${esc(whyText(n.why, n.why2))}</div>`\r\n    inner += `<div class=\"rs\">${tr('spanTo')(fmtT(wallClock(rawS(n))), fmtT(wallClock(rawE(n))))}${tr('durP')(rawDur(n).toFixed(1))}${n.evt ? '' : ' · ' + rzLabel(n)}</div>`\r\n    if (!g._isMain && !n.evt){\r\n      inner += n.sub\r\n        ? `<div class=\"back\">${tr('subSpawn')(n.attach, n.live === true)}</div>`\r\n        : `<div class=\"back\">${tr('deadReturn')(n.attach)}</div>`\r\n    }\r\n    if (g._nAtt) inner += `<div class=\"back\">${tr('branchOrigin')(g._nAtt)}</div>`\r\n    n.tools.forEach(t => {\r\n      inner += `<pre><b>${tlabel(t.name)}</b> (${t.dur}s) ${t.v === 'error' ? '✗' : (t.v === 'retry' ? '↻' : '')}\\n${esc(t.args)}</pre>`\r\n      if (t.res) inner += `<div class=\"rs\">${tr('resultLabel')}<pre>${esc(t.res)}</pre></div>`\r\n    })\r\n    if (n.rzTxt) inner += `<div class=\"rs\">${tr('rzExcerpt')}${esc(n.rzTxt)}</div>`\r\n  }\r\n  const tip = document.getElementById('tip')\r\n  tip.innerHTML = inner\r\n  tip.style.display = 'block'\r\n  let px = e.clientX + 14, py = e.clientY + 14\r\n  if (px + 640 > window.innerWidth) px = e.clientX - 640\r\n  if (py + 400 > window.innerHeight) py = e.clientY - 400\r\n  tip.style.left = px + 'px'; tip.style.top = py + 'px'\r\n}\r\nfunction offHover(){\r\n  hoverDet = null\r\n  document.getElementById('tip').style.display = 'none'\r\n  render()\r\n}\r\n/* 并行分行小条的悬停：只讲这一次调用；离开即收（回到胶囊条重新悬停可看整步）。 */\r\nfunction onToolHover(e){\r\n  const bar = e.currentTarget\r\n  const tl = bar._tool, lane = bar._toolLane, n = bar._toolNode\r\n  const tip = document.getElementById('tip')\r\n  let inner = `<div class=\"th\">${laneName(lane)} S${n.step} · ${tr('parallelCall')} ${esc(tlabel(tl.name))} · ${vlabel(tl.v)}</div>`\r\n  inner += `<div class=\"rs\">${tr('spanTo')(fmtT(wallClock(rawS(tl))), tl.e != null ? fmtT(wallClock(rawE(tl))) : tr('running'))}${tl.dur != null ? tr('durP')(tl.dur) : ''}</div>`\r\n  if (tl.why) inner += `<div class=\"rs\">${tr('whyLabel')}${esc(whyText(tl.why, tl.why2))}</div>`\r\n  inner += `<pre>${esc(tl.args || tr('noArgs'))}</pre>`\r\n  if (tl.res) inner += `<div class=\"rs\">${tr('resultLabel')}<pre>${esc(tl.res)}</pre></div>`\r\n  tip.innerHTML = inner\r\n  tip.style.display = 'block'\r\n  let px = e.clientX + 14, py = e.clientY + 14\r\n  if (px + 640 > window.innerWidth) px = e.clientX - 640\r\n  if (py + 400 > window.innerHeight) py = e.clientY - 400\r\n  tip.style.left = px + 'px'; tip.style.top = py + 'px'\r\n}\r\nfunction offToolHover(){\r\n  document.getElementById('tip').style.display = 'none'\r\n}\r\nfunction esc(s){\r\n  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')\r\n}\r\n\r\n/* ==================== 固定详情面板：点节点/支路弧线打开 ==================== */\r\nconst panelEl = document.getElementById('panel')\r\nconst panelBody = document.getElementById('panelBody')\r\nlet panelTexts = []   // copy-button sources, indexed by data-ci\r\nlet panelJump = null  // trace-jump payload for the locate button (live mode only)\r\nlet suppressClick = false   // a drag-pan swallows the click it ends on\r\n\r\nfunction openPanel(n, lane, isMain){\r\n  if (n !== sigPanelNode) sigPanelNode = null   // 用户自己点开了别的节点：面板不再算信号选中的一部分\r\n  pinnedDet = n._id ? n : null\r\n  panelTexts = []\r\n  panelJump = null\r\n  document.getElementById('panelTitle').textContent = `${laneName(lane)} ${nodeLabel(n)}`\r\n  const chip = document.getElementById('panelChip')\r\n  chip.textContent = nodeKindLabel(n, isMain) + ' · ' + vlabel(n.v)\r\n  chip.style.background = isMain && n.v === 'ok' ? MAIN_COLOR[lane.key] : (VCOLOR[n.v] ?? '#9aa4b8')\r\n  let inner = `<div class=\"prow\">${tr('spanTo')(fmtT(wallClock(rawS(n))), fmtT(wallClock(rawE(n))))} · ${tr('took')(rawDur(n).toFixed(1))}${n.evt ? '' : ' · ' + rzLabel(n)}${n.turn != null ? tr('turnSuffix')(n.turn) : ''}</div>`\r\n  if (n.why) inner += `<div class=\"prow\">${tr('whyLabel')}${esc(whyText(n.why, n.why2))}</div>`\r\n  if (!isMain && !n.evt){\r\n    inner += n.sub\r\n      ? `<div class=\"prow\">${tr('subSpawn')(n.attach, n.live === true)}</div>`\r\n      : `<div class=\"prow\" style=\"color:var(--dim)\">${tr('deadReturnPanel')(n.attach)}</div>`\r\n  }\r\n  if (liveMode){\r\n    const jumpTool = (n.tools ?? []).find(tl => tl.callId)\r\n    if (jumpTool !== undefined || n.seq != null){\r\n      panelJump = { kind: 'trace-jump', callId: jumpTool ? jumpTool.callId : undefined, seq: n.seq, step: n.step, turn: n.turn }\r\n      inner += `<button class=\"jump\" id=\"panelJumpBtn\">${tr('jumpBtn')}</button>`\r\n    }\r\n  }\r\n  for (const tl of n.tools ?? []){\r\n    const args = String(tl.args ?? '')\r\n    const res = String(tl.resFull ?? tl.res ?? '')\r\n    const ai = panelTexts.push(args) - 1\r\n    const ri = panelTexts.push(res) - 1\r\n    inner += `<div class=\"psec\"><div class=\"pt\"><b>${esc(tlabel(tl.name))}</b><span style=\"color:var(--dim);font-weight:500\">${tl.dur != null && tl.e != null ? tl.dur + 's' : tr('running')}${(tl.v === 'error' || tl.err) ? tr('ptFail') : (tl.v === 'retry' ? tr('ptRetry') : '')}</span><button class=\"cp\" data-ci=\"${ai}\">${tr('copyCmd')}</button></div>`\r\n    inner += `<pre class=\"args\">${args ? esc(args) : tr('noArgs')}</pre>`\r\n    if (tl.why) inner += `<div class=\"pwhy\">${tr('whyShort')}${esc(whyText(tl.why, tl.why2))}</div>`\r\n    if (res) inner += `<div class=\"pt\" style=\"border-top:1px solid var(--line)\">${tr('resultHead')}<span style=\"color:var(--dim);font-weight:500\">${res.length >= 5000 ? tr('chars5000') : tr('charsN')(res.length)}</span><button class=\"cp\" data-ci=\"${ri}\">${tr('copyRes')}</button></div><pre>${esc(res)}</pre>`\r\n    inner += `</div>`\r\n  }\r\n  const rz = n.rzTxtFull ?? n.rzTxt\r\n  if (rz) inner += `<div class=\"rzfull\"><b>${tr('rzExcerptTitle')}</b><br>${esc(rz)}</div>`\r\n  panelBody.innerHTML = inner\r\n  panelBody.scrollTop = 0\r\n  panelEl.classList.add('show')\r\n  render()\r\n}\r\nfunction closePanel(){\r\n  pinnedDet = null\r\n  panelEl.classList.remove('show')\r\n  render()\r\n}\r\ndocument.getElementById('panelClose').addEventListener('click', closePanel)\r\npanelBody.addEventListener('click', ev => {\r\n  const btn = ev.target.closest('button')\r\n  if (!btn) return\r\n  if (btn.id === 'panelJumpBtn'){\r\n    if (panelJump) parent.postMessage(panelJump, '*')\r\n    return\r\n  }\r\n  if (btn.dataset.ci !== undefined) copyText(panelTexts[+btn.dataset.ci] ?? '', btn)\r\n})\r\n/** Clipboard write with the sandboxed-iframe fallback (execCommand still works there). */\r\nfunction copyText(text, btn){\r\n  const done = ok => {\r\n    const old = btn.textContent\r\n    btn.textContent = ok ? tr('copied') : tr('copyFail')\r\n    setTimeout(() => { btn.textContent = old }, 1200)\r\n  }\r\n  if (navigator.clipboard && navigator.clipboard.writeText){\r\n    navigator.clipboard.writeText(text).then(() => done(true), () => done(legacyCopy(text)))\r\n  } else done(legacyCopy(text))\r\n}\r\nfunction legacyCopy(text){\r\n  const ta = document.createElement('textarea')\r\n  ta.value = text\r\n  ta.style.position = 'fixed'\r\n  ta.style.opacity = '0'\r\n  document.body.appendChild(ta)\r\n  ta.select()\r\n  let ok = false\r\n  try { ok = document.execCommand('copy') } catch { ok = false }\r\n  ta.remove()\r\n  return ok\r\n}\r\nfunction onNodeClick(e){\r\n  if (suppressClick) return\r\n  const g = e.currentTarget\r\n  if (anchorPick){ pickAnchorNode(g._node, g._lane.key); e.stopPropagation(); return }\r\n  openPanel(g._node, g._lane, g._isMain)\r\n  e.stopPropagation()\r\n}\r\nfunction onArcClick(e){\r\n  if (suppressClick) return\r\n  const d = e.currentTarget._det\r\n  if (anchorPick){ pickAnchorNode(d, d._laneKey); e.stopPropagation(); return }\r\n  openPanel(d, DATA.lanes.find(l => l.key === d._laneKey) ?? DATA.lanes[0], false)\r\n  e.stopPropagation()\r\n}\r\n\r\n/* ==================== 缩放导航：滚轮缩放 + 拖拽平移 + 双击/按钮复位 ==================== */\r\nlet buildQueued = false\r\n/** Coalesce zoom/pan rebuilds to one full SVG rebuild per animation frame. */\r\nfunction queueBuild(){\r\n  if (buildQueued) return\r\n  buildQueued = true\r\n  requestAnimationFrame(() => {\r\n    buildQueued = false\r\n    if (DATA){ build(); render() }\r\n  })\r\n}\r\nfunction setViewWindow(t0, t1){\r\n  const minSpan = Math.max(TMAX / 4000, 0.5)\r\n  const span = Math.max(minSpan, Math.min(t1 - t0, TMAX))\r\n  const s = Math.max(0, Math.min(t0, TMAX - span))\r\n  VIEW = span >= TMAX - 1e-9 ? null : { t0: s, t1: s + span }\r\n  queueBuild()\r\n}\r\n/** clientX → compressed-timeline time, via the SVG's live screen matrix. */\r\nfunction tAtClientX(cx){\r\n  const m = svg.getScreenCTM()\r\n  if (!m) return viewT0()\r\n  return viewT0() + (((cx - m.e) / m.a) - X0) / AXIS_W * viewSpan()\r\n}\r\nsvg.addEventListener('wheel', e => {\r\n  if (!DATA) return\r\n  // 滚动模式下普通滚轮归纵向滚动，缩放让给 ⌘/Ctrl+滚轮（画布类应用通行约定）\r\n  if (svgWrapEl.classList.contains('scroll') && !e.ctrlKey && !e.metaKey) return\r\n  e.preventDefault()\r\n  const span = viewSpan()\r\n  const ns = span * Math.exp(e.deltaY * 0.0018)\r\n  const tc = tAtClientX(e.clientX)\r\n  const t0 = tc - (tc - viewT0()) * (ns / span)\r\n  setViewWindow(t0, t0 + ns)\r\n}, { passive: false })\r\nlet panState = null\r\nsvg.addEventListener('mousedown', e => {\r\n  if (!DATA || e.button !== 0) return\r\n  e.preventDefault()\r\n  panState = { x0: e.clientX, t0: viewT0(), span: viewSpan() }\r\n})\r\nwindow.addEventListener('mousemove', e => {\r\n  if (!panState) return\r\n  const dx = e.clientX - panState.x0\r\n  if (!suppressClick && Math.abs(dx) < 4) return\r\n  suppressClick = true\r\n  svg.classList.add('panning')\r\n  const m = svg.getScreenCTM()\r\n  const dt = m ? (dx / m.a) / AXIS_W * panState.span : 0\r\n  setViewWindow(panState.t0 - dt, panState.t0 - dt + panState.span)\r\n})\r\nwindow.addEventListener('mouseup', () => {\r\n  if (!panState) return\r\n  panState = null\r\n  svg.classList.remove('panning')\r\n  setTimeout(() => { suppressClick = false }, 0)\r\n})\r\nsvg.addEventListener('dblclick', e => {\r\n  if (e.target.closest && e.target.closest('.node')) return\r\n  VIEW = null\r\n  queueBuild()\r\n})\r\ndocument.getElementById('btnFit').addEventListener('click', () => { VIEW = null; queueBuild() })\r\n// Esc 逐层退出：选锚点中先取消选点，再关详情面板，再关盘点面板；都没有才透传给宿主\r\n//（上传面板的宿主级 Esc 收不到 iframe 焦点内的按键）。\r\nwindow.addEventListener('keydown', e => {\r\n  if (e.key !== 'Escape') return\r\n  if (anchorPick){ stopAnchorPick(); return }\r\n  if (panelEl.classList.contains('show')){\r\n    const bySig = sigSel !== null && sigPanelNode !== null\r\n    closePanel()\r\n    if (bySig) clearSigSel()\r\n    return\r\n  }\r\n  if (invPanelEl.classList.contains('show')){ closeInv(); return }\r\n  if (sigSel !== null){ clearSigSel(); return }\r\n  parent.postMessage({ kind: 'trace-esc' }, '*')\r\n})\r\n\r\n/* ============================ 动画 ============================ */\r\nlet t = 0, playing = false, playEnded = false, timer = 0, lastTs = 0\r\nconst speedSel = document.getElementById('speed')\r\nconst curTimeEl = document.getElementById('curTime')\r\nconst seekEl = document.getElementById('seek')\r\nfunction prog(s, e){ return e - s <= 0 ? (t >= e ? 1 : 0) : (t - s) / (e - s) }\r\n\r\nfunction render(){\r\n  // 还没成功画过一次图（例如第一次上传就解析失败）时没有游标与坐标轴可更新；resetView → closePanel 会调到这里\r\n  if (!window._cursor) return\r\n  const focus = hoverDet ?? pinnedDet\r\n  pathEls.forEach(({ el, s, e, det, base, kind }) => {\r\n    const p = prog(s, e)\r\n    const len = el.getTotalLength ? el.getTotalLength() : 100\r\n    if (p >= 1){\r\n      el.setAttribute('stroke-dasharray', base || '')\r\n      el.setAttribute('stroke-dashoffset', '0')\r\n    } else {\r\n      el.setAttribute('stroke-dasharray', len)\r\n      el.setAttribute('stroke-dashoffset', len * (1 - Math.max(0, p)))\r\n    }\r\n    if (det){\r\n      const hit = focus && det._id === focus._id\r\n      if (kind === 'lab'){\r\n        el.style.opacity = hit ? 1 : 0\r\n      } else if (focus){\r\n        el.style.opacity = hit ? 1 : 0.12\r\n        el.classList.toggle('hl-path', hit)\r\n      } else {\r\n        el.style.opacity = t >= s ? 1 : 0.25\r\n        el.classList.remove('hl-path')\r\n      }\r\n    } else {\r\n      el.style.opacity = t >= s ? 1 : 0.25\r\n    }\r\n  })\r\n  nodeEls.forEach(({ el, s, e }) => {\r\n    const p = prog(s, e)\r\n    const cs = el.querySelectorAll('.nbar')\r\n    const op = t < s ? 0 : (t < e ? 0.3 + 0.7 * p : 1)\r\n    cs.forEach(c => c.setAttribute('opacity', op))\r\n    if (el._det && focus){\r\n      el.style.opacity = el._det._id === focus._id ? 1 : 0.18\r\n      el.classList.toggle('hl-node', el._det._id === focus._id)\r\n    } else {\r\n      el.style.opacity = t >= s ? 1 : 0.3\r\n      el.classList.remove('hl-node')\r\n    }\r\n  })\r\n  markEls.forEach(({ el, s, e }) => {\r\n    el.style.opacity = t >= s ? 1 : 0\r\n    if (t >= s && t < e) el.style.opacity = (t * 30) % 2 < 1 ? 1 : 0.15\r\n  })\r\n  msEls.forEach(({ el, s }) => { el.style.opacity = t >= s ? 1 : 0 })\r\n  window._cursor.setAttribute('x1', x(t))\r\n  window._cursor.setAttribute('x2', x(t))\r\n  curTimeEl.textContent = stepModeOn() ? tr('stepClock')(stepOrdinalAt(STEP_PLAN, t), STEP_PLAN.total) : fmtT(wallClock(t))\r\n  seekEl.value = Math.round(t / TMAX * 1000)\r\n}\r\nfunction tick(){\r\n  if (!playing) return\r\n  const now = Date.now()\r\n  if (!lastTs) lastTs = now\r\n  const dt = (now - lastTs) / 1000 * parseFloat(speedSel.value)\r\n  lastTs = now\r\n  t = Math.min(t + dt, TMAX)\r\n  render()\r\n  if (t >= TMAX){ playing = false; playEnded = true; updatePlayBtn() }\r\n}\r\nconst btnPlay = document.getElementById('btnPlay')\r\nbtnPlay.addEventListener('click', () => {\r\n  if (t >= TMAX) t = 0\r\n  playing = !playing\r\n  playEnded = false\r\n  updatePlayBtn()\r\n  lastTs = 0\r\n  if (playing && !timer) timer = setInterval(tick, 16)\r\n  else if (!playing && timer){ clearInterval(timer); timer = 0 }\r\n})\r\ndocument.getElementById('btnReset').addEventListener('click', () => {\r\n  playing = false\r\n  playEnded = false\r\n  if (timer){ clearInterval(timer); timer = 0 }\r\n  updatePlayBtn()\r\n  t = 0; render()\r\n})\r\nseekEl.addEventListener('input', () => {\r\n  t = parseFloat(seekEl.value) / 1000 * TMAX\r\n  render()\r\n})\r\n\r\n/* ============================ 上传 ============================ */\r\nlet DATA = null\r\nconst drop = document.getElementById('drop')\r\nconst fileInput = document.getElementById('file')\r\nconst filesBox = document.getElementById('files')\r\nconst errbar = document.getElementById('errbar')\r\nconst loaded = []   // {name, text}\r\n\r\nfunction showErr(msg){\r\n  errbar.textContent = msg\r\n  errbar.style.display = 'block'\r\n}\r\nfunction clearErr(){ errbar.style.display = 'none' }\r\n\r\nfunction renderFiles(){\r\n  filesBox.innerHTML = ''\r\n  loaded.forEach((f, i) => {\r\n    const chip = document.createElement('span')\r\n    chip.className = 'fchip'\r\n    chip.innerHTML = `<span>${esc(f.name)}</span><span class=\"x\" data-i=\"${i}\">×</span>`\r\n    chip.querySelector('.x').addEventListener('click', () => {\r\n      loaded.splice(i, 1)\r\n      renderFiles()\r\n      if (loaded.length === 0) resetView()\r\n      else apply()\r\n    })\r\n    filesBox.appendChild(chip)\r\n  })\r\n}\r\n\r\nfunction resetView(){\r\n  document.body.classList.remove('hasdata')\r\n  renderDrop()\r\n  document.getElementById('legend').style.display = 'none'\r\n  document.getElementById('controls').style.display = 'none'\r\n  document.getElementById('fltbar').style.display = 'none'\r\n  document.getElementById('svgwrap').style.display = 'none'\r\n  document.getElementById('stats').innerHTML = ''\r\n  VIEW = null\r\n  if (DATA && VIEW_MODE === 'step'){ applyStepLayout(false); VIEW_MODE = 'time' }\r\n  updateModeButtons()\r\n  closePanel()\r\n  closeInv()\r\n  anaSecEl.innerHTML = ''\r\n  ANCHORS = []\r\n  if (anchorPick) stopAnchorPick()\r\n  while (svg.firstChild) svg.removeChild(svg.firstChild)\r\n}\r\n\r\nfunction apply(){\r\n  clearErr()\r\n  let data\r\n  try {\r\n    data = buildData(loaded.map(f => f.text), loaded.map(f => f.name))\r\n  } catch (e){\r\n    showErr(tr('errParse')(e.message ?? e))\r\n    resetView()\r\n    return\r\n  }\r\n  renderData(data, { follow: false })\r\n}\r\n\r\n/**\r\n * 滚动模式下把视口落到第 1 泳道的主干线：默认 scrollTop=0 停在支路槽区顶端，\r\n * 最该先看到的主干反而在屏外。上方留一段让泳道带标题仍可见。\r\n */\r\nfunction scrollToMain(){\r\n  if (!DATA || !svgWrapEl.classList.contains('scroll')) return\r\n  const lay = LAYOUT[DATA.lanes[0].key]\r\n  if (!lay) return\r\n  const scale = svgScrollEl.clientWidth / 1560\r\n  svgScrollEl.scrollTop = Math.max(0, Math.round(lay.mainY * scale - svgScrollEl.clientHeight * 0.42))\r\n}\r\n\r\n/** Render a fully-built maze data payload (upload mode or live mode). */\r\nfunction renderData(data, opts){\r\n  opts = opts ?? {}\r\n  DATA = data\r\n  compressTimeline(DATA)\r\n  // 对比视图（≥2 泳道）只用时间轴；单会话可停留在用户选定的视图模式\r\n  if (VIEW_MODE === 'step' && DATA.lanes.length > 1) VIEW_MODE = 'time'\r\n  applyStepLayout(VIEW_MODE === 'step')   // 同时设定 TMAX（步序 = 槽位总数，时间 = Tmax + 运行余量）\r\n  updateModeButtons()\r\n  // Fresh uploads reset the zoom (and compare-mode user state: anchors, inventory\r\n  // selection); live refreshes keep the user's window, re-clamped to the new\r\n  // (compressed) span. Coordinates can drift slightly when a refresh adds\r\n  // activity segments — the window stays approximate.\r\n  if (!opts.follow){\r\n    VIEW = null\r\n    ANCHORS = []\r\n    if (anchorPick) stopAnchorPick()\r\n    invSel = null\r\n    sigSel = null\r\n    sigPanelNode = null\r\n  }\r\n  else if (VIEW){\r\n    const span = Math.min(VIEW.t1 - VIEW.t0, TMAX)\r\n    const s = Math.max(0, Math.min(VIEW.t0, TMAX - span))\r\n    VIEW = span >= TMAX - 1e-9 ? null : { t0: s, t1: s + span }\r\n  }\r\n  renderLegend()\r\n  renderStats()\r\n  renderMetaStrip()\r\n  document.body.classList.add('hasdata')   // 页头收紧：说明/大上传区/统计卡让位给迷宫\r\n  renderDrop()\r\n  document.getElementById('legend').style.display = 'flex'\r\n  document.getElementById('controls').style.display = 'flex'\r\n  document.getElementById('fltbar').style.display = 'flex'\r\n  refreshFltTools()\r\n  // 对比专属控件只在「同任务多次跑」时出现（cmpOn）；盘点面板开着时随数据刷新重算\r\n  const cmp = cmpOn()\r\n  btnAnchor.style.display = cmp ? '' : 'none'\r\n  document.getElementById('btnInv').style.display = cmp ? '' : 'none'\r\n  if (!cmp) closeInv()\r\n  else if (invPanelEl.classList.contains('show')) renderInventory()\r\n  // 分析区随数据直接渲染（主界面文档流；Agent 图谱块只在真有子代理数据时出现）\r\n  renderAnalysis()\r\n  document.getElementById('svgwrap').style.display = 'block'\r\n  playing = false\r\n  // 默认直接呈现完整迷宫：t=0 时节点条 opacity 为 0、连线只有 25%，\r\n  // 上传后满屏近乎空白，非得先找到并按下播放才看得见自己的数据。\r\n  // 播放是可选回放，不是看图的前置条件——按钮相应显示为「重播」。\r\n  playEnded = true\r\n  if (timer){ clearInterval(timer); timer = 0 }\r\n  updatePlayBtn()\r\n  t = TMAX\r\n  build()\r\n  render()\r\n  if (!opts.follow) scrollToMain()\r\n}\r\n\r\n/** 会话头部指标条：每泳道一行——模型 · 总时长 · 步数/调用 · 总 Token · 峰值上下文。 */\r\nfunction renderMetaStrip(){\r\n  const box = document.getElementById('metastrip')\r\n  if (!DATA){ box.innerHTML = ''; return }\r\n  box.innerHTML = DATA.lanes.map((lane, li) => {\r\n    const own = [...lane.main, ...lane.detours].filter(n => !n.sub && !n.evt)\r\n    // Token 指标刻意不含缓存重读：每次请求都全量重读缓存，累计会得出「335.9M」这类\r\n    // 吓人且无操作意义的数——输入（未命中缓存的新读入）与输出（含推理）才是真实用量。\r\n    // 泳道统计里若已有轮级精确账就用它，不再自己按行累加：新宿主里「只发工具调用」\r\n    // 的那一步不产生 assistant 节点，它的 token 落不到任何一行上，按行加会漏掉——\r\n    // 这类步骤在写代码的会话里占比很高，漏的量不小，而且会和泳道标签自相矛盾。\r\n    const rowSum = (key) => own.some(n => n[key] != null) ? own.reduce((s, n) => s + (n[key] ?? 0), 0) : null\r\n    const inTot = lane.stats.inTok ?? rowSum('inTok')\r\n    const outTot = lane.stats.outTok ?? rowSum('outTok')\r\n    const occ = contextOccupancy(lane)\r\n    const peak = occ.samples.length > 0 ? occ.peakTok : null\r\n    const win = occ.valid && peak != null ? occ.peakWin : null\r\n    const pct = win != null ? Math.round(occ.peakRatio * 1000) / 10 : null\r\n    const tokTxt = tr('msTok')(inTot != null ? fmtTok(inTot) : '', outTot != null ? fmtTok(outTot) : '')\r\n    // 头部写父会话自己的调用数；子代理支路里的调用另计一句，与工具轨道的「共 N 次」（含子代理）对得上\r\n    const subCalls = lane.detours.filter(d => d.sub).reduce((n, d) => n + (d.tools?.length ?? 0), 0)\r\n    return `<span class=\"mlane\">`\r\n      + `<span><span class=\"mdot\" style=\"background:${(LANEC[li] ?? LANEC[0]).main}\"></span><b>${laneName(lane)}</b> ${esc(lane.model ?? tr('modelUnknown'))}</span>`\r\n      + `<span>${tr('msDur')} <b>${fmtT(lane.stats.T)}</b></span>`\r\n      + `<span>${tr('msCalls')(lane.stats.steps, lane.stats.tools)}${subCalls > 0 ? tr('msSubCalls')(subCalls) : ''}</span>`\r\n      + (tokTxt !== '' ? `<span>Token <b>${tokTxt}</b></span>` : '')\r\n      + (peak != null ? `<span>${tr('msPeak')} <b class=\"${pct != null && pct >= 90 ? 'warn' : ''}\">${pct != null ? pct + '%' : fmtTok(peak)}</b></span>` : '')\r\n      + `</span>`\r\n  }).join('')\r\n}\r\n\r\n/** 泳道统计卡（语言切换与数据刷新共用）。 */\r\nfunction renderStats(){\r\n  let h = ''\r\n  DATA.lanes.forEach(l => {\r\n    h += `<div class=\"card\"><div><b>${laneName(l)}</b> <span class=\"key\">${l.fname ? esc(l.fname) + ' · ' : ''}${esc(l.model ?? tr('modelUnknown'))}</span></div>\r\n      <div class=\"m\">${tr('statsCard')(l.stats)}</div></div>`\r\n  })\r\n  document.getElementById('stats').innerHTML = h\r\n}\r\n\r\ndrop.addEventListener('click', () => fileInput.click())\r\ndrop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('hover') })\r\ndrop.addEventListener('dragleave', () => drop.classList.remove('hover'))\r\ndrop.addEventListener('drop', e => {\r\n  e.preventDefault()\r\n  drop.classList.remove('hover')\r\n  handleFiles([...e.dataTransfer.files])\r\n})\r\nfileInput.addEventListener('change', () => {\r\n  handleFiles([...fileInput.files])\r\n  fileInput.value = ''\r\n})\r\n\r\nconst ZSTD_MAGIC = [0x28, 0xb5, 0x2f, 0xfd]\r\n\r\n/** Whether this browser's DecompressionStream understands 'zstd', probed once at load. */\r\nconst NATIVE_ZSTD = (() => {\r\n  try { new DecompressionStream('zstd'); return true } catch { return false }\r\n})()\r\n\r\n/** zstd bytes → text: native DecompressionStream where available, bundled fzstd otherwise. */\r\nasync function unzstd(buf){\r\n  if (NATIVE_ZSTD) return await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('zstd'))).text()\r\n  if (typeof fzstd !== 'undefined') return new TextDecoder().decode(fzstd.decompress(buf))\r\n  throw new Error(tr('errZstd'))\r\n}\r\n\r\n/** File → decoded text; zstd frames (session.jsonl.zstd) are detected by magic bytes and decompressed. */\r\nasync function decodeFile(f){\r\n  const buf = new Uint8Array(await f.arrayBuffer())\r\n  const isZstd = buf.length >= 4 && ZSTD_MAGIC.every((b, i) => buf[i] === b)\r\n  return isZstd ? await unzstd(buf) : new TextDecoder().decode(buf)\r\n}\r\n\r\nasync function handleFiles(files){\r\n  if (files.length === 0) return\r\n  if (loaded.length + files.length > MAX_LANES){\r\n    showErr(tr('errMax'))\r\n    return\r\n  }\r\n  clearErr()\r\n  let failed = false\r\n  for (const f of files){\r\n    try {\r\n      loaded.push({ name: f.name, text: await decodeFile(f) })\r\n    } catch (e){\r\n      failed = true\r\n      showErr(tr('errReadFile')(f.name, e.message ?? e))\r\n    }\r\n  }\r\n  renderFiles()\r\n  if (loaded.length > 0 && !failed) apply()\r\n}\r\n\r\n/* ===== Live mode: parent frame pushes rendered maze data via postMessage ===== */\r\nlet liveMode = false\r\nlet liveSig = null\r\nlet liveRawE = new Map()   // 上一帧里运行中节点的原始时间（未折叠），轻量延长按增量推进\r\n\r\n/** 运行中节点的原始时间，按「泳道:类型:step」记。 */\r\nfunction liveRawTimes(data){\r\n  const m = new Map()\r\n  for (const l of data.lanes) for (const arr of [l.main, l.detours]) for (const n of arr){\r\n    if (n.live) m.set(l.key + (n.sub ? ':S' : ':M') + n.step, { s: n.s, e: n.e })\r\n  }\r\n  return m\r\n}\r\n\r\n/**\r\n * 轻量延长（吴昊 2026-10-01 拍板）：结构签名没变、只是宿主的一秒时钟走了，不重跑 renderData——\r\n * 把运行中的步骤和子代理支路按原始时间的增量向右推，只重画迷宫 SVG（与缩放同一条路径 queueBuild），\r\n * 图例、头部指标条、分析区都不动。轴的余量（liveHeadroom）用完才整图重画。\r\n */\r\nfunction extendLive(payload, rawLive){\r\n  // 步序视图按步骤等宽排布：运行中步骤的延长不改槽位位置与宽度，只刷新头部总时长；\r\n  // 结构变化（新步骤/新结果）仍走 renderData 整图重排。\r\n  if (stepModeOn()){\r\n    DATA.lanes.forEach((lane, li) => {\r\n      const fresh = payload.lanes[li]\r\n      if (fresh) lane.stats.T = fresh.stats.T\r\n    })\r\n    renderMetaStrip()\r\n    return\r\n  }\r\n  let maxE = 0, grew = false\r\n  const segs = DATA.timeMap ? DATA.timeMap.segments : null\r\n  const last = segs ? segs[segs.length - 1] : null\r\n  DATA.lanes.forEach((lane, li) => {\r\n    const fresh = payload.lanes[li]\r\n    if (fresh) lane.stats.T = fresh.stats.T\r\n    for (const arr of [lane.main, lane.detours]) for (const n of arr){\r\n      if (!n.live) continue\r\n      const key = lane.key + (n.sub ? ':S' : ':M') + n.step\r\n      const was = liveRawE.get(key), now = rawLive.get(key)\r\n      if (!was || !now) continue\r\n      const d = now.e - was.e\r\n      if (d <= 0) continue\r\n      // 运行中的区间本身没有空闲缝，延长量在同一活动段内：折叠坐标等量推进，最后一段的原始终点同步外推\r\n      if (last && was.e >= last.re - 1e-6) last.re = Math.max(last.re, now.e)\r\n      if (!n.sub) n.s += d   // 父会话的在途步是钉在「现在」的短标记，整体右移\r\n      n.e += d\r\n      grew = true\r\n      maxE = Math.max(maxE, n.e)\r\n    }\r\n  })\r\n  if (!grew) return\r\n  // 余量用完：扩大时间轴（再留一段余量），仍走同一条只重画迷宫的路径\r\n  if (maxE + 2 > TMAX){ DATA.Tmax = Math.max(DATA.Tmax, maxE); TMAX = DATA.Tmax + liveHeadroom(DATA) }\r\n  if (!playing) t = TMAX\r\n  renderMetaStrip()   // 头部的总时长跟着走（只是一小段 innerHTML）\r\n  queueBuild()\r\n}\r\n\r\n/**\r\n * Structural signature of a live payload: settled nodes' identity/verdict and\r\n * arrived tool-result counts. Deliberately excludes the in-flight step's\r\n * timings and reasoning volume so streaming chunks don't force a full SVG\r\n * rebuild — the maze only redraws when something structural actually changed.\r\n */\r\nfunction mazeSignature(data){\r\n  const parts = []\r\n  for (const l of data.lanes){\r\n    // 轮次收尾与真人消息只改结果与证据块，但它们到达时未必伴随节点变化，得单独进签名\r\n    parts.push('m' + l.main.length, 'd' + l.detours.length, 't' + (l.turnEnds?.length ?? 0), 'u' + (l.userMsgs?.length ?? 0),\r\n      'k' + (l.compaction?.starts.length ?? 0), 'o' + (l.todoReminders ?? 0))\r\n    for (const arr of [l.main, l.detours]){\r\n      for (const n of arr){\r\n        if (n.live){ parts.push('L' + n.tools.length + '.' + n.tools.filter(tl => tl.e != null).length); continue }\r\n        // rzTok/inTok 在 assistant/message 终结时一次性到位（流式期间恒空），进签名不会引发重画风暴；\r\n        // inTok 单独进签名：非推理模型 rzTok 恒空，token 轨道要等 usage 到位后重画一次\r\n        parts.push(n.step + ':' + n.v + ':' + n.tools.length + ':' + n.tools.filter(tl => tl.e != null).length + ':' + (n.rzTok != null ? 1 : 0) + (n.inTok != null ? 1 : 0))\r\n      }\r\n    }\r\n  }\r\n  return parts.join('|')\r\n}\r\n\r\nwindow.addEventListener('message', e => {\r\n  if (!e.data || e.data.kind !== 'trace-maze') return\r\n  const firstLive = !liveMode\r\n  liveMode = true\r\n  drop.style.display = 'none'\r\n  filesBox.style.display = 'none'\r\n  document.body.classList.add('live')\r\n  const payload = e.data.data\r\n  const sig = mazeSignature(payload)\r\n  const rawLive = liveRawTimes(payload)\r\n  if (sig === liveSig && DATA){\r\n    extendLive(payload, rawLive)\r\n    liveRawE = rawLive\r\n    return\r\n  }\r\n  liveSig = sig\r\n  liveRawE = rawLive\r\n  renderData(payload, { follow: true })\r\n  // 首帧进滚动模式时同样要落到主干线（follow 路径不重定位，避免打断用户正在看的位置）\r\n  if (firstLive) scrollToMain()\r\n})\r\n\r\n// 主题跟随：宿主读取自身主题后推 {kind:'trace-theme', mode}（照 trace-maze 的 postMessage 模式）\r\nwindow.addEventListener('message', e => {\r\n  if (!e.data || e.data.kind !== 'trace-theme') return\r\n  setTheme(e.data.mode)\r\n})\r\n\r\n// 语言跟随：宿主读取 dsh 语言设置后推 {kind:'trace-locale', lang}（同主题通道模式）；\r\n// 到达前按浏览器语言兜底（独立打开/分享场景）\r\nwindow.addEventListener('message', e => {\r\n  if (!e.data || e.data.kind !== 'trace-locale') return\r\n  setLang(e.data.lang)\r\n})\r\n\r\n// 初始主题：宿主经 srcDoc 预置的 data-theme 优先（首帧防闪，themedMazeHtml 注入）；\r\n// 没有预置（独立打开/分享场景）按系统偏好兜底；宿主消息一到以宿主为准\r\napplyStatic()\r\nreadPalette()\r\nsetTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark'\r\n  : typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')\r\n\r\n/* URL-direct load hook: ?load1=<path>…&load5=<path> (dev/embed convenience). */\r\n;(async () => {\r\n  const params = new URLSearchParams(location.search)\r\n  const paths = Array.from({ length: MAX_LANES }, (_, i) => params.get('load' + (i + 1))).filter(Boolean)\r\n  for (const p of paths){\r\n    try {\r\n      const r = await fetch(p)\r\n      const text = await r.text()\r\n      loaded.push({ name: p.split('/').pop() ?? p, text })\r\n    } catch (e){\r\n      showErr(tr('errUrl')(p, e.message ?? e))\r\n    }\r\n  }\r\n  if (loaded.length > 0){\r\n    renderFiles()\r\n    apply()\r\n  }\r\n})()\r\n<\/script>\r\n</body>\r\n</html>\r\n";
		//#endregion
		//#region src/client/theme-sync.ts
		/**
		* 宿主主题 → 迷宫 iframe 的同步。dsh 把暗色表达为 body[data-ds-dark-theme]
		* （ui-layout 的 ThemePresenter 所写，rc.6 与源码一致）；iframe 是 srcDoc 沙箱
		* 读不到宿主 DOM，所以宿主组件在 iframe 加载与主题变化时 postMessage
		* {kind:'trace-theme', mode} 进页面（照 trace-maze 的消息模式）。
		*/
		/** dsh 暗色主题的 body 布尔属性。 */
		const DARK_ATTRIBUTE = "data-ds-dark-theme";
		/**
		* 当前宿主主题。
		* @returns 'dark' 当 body 带暗色属性，否则 'light'。
		*/
		function hostThemeMode() {
			return document.body.hasAttribute(DARK_ATTRIBUTE) ? "dark" : "light";
		}
		/**
		* 把当前宿主主题推给迷宫页面。
		* @param frame - 迷宫 iframe；null（未挂载）时不做事。
		*/
		function postThemeTo(frame) {
			frame?.contentWindow?.postMessage({
				kind: "trace-theme",
				mode: hostThemeMode()
			}, "*");
		}
		/**
		* 监听宿主主题属性变化。
		* @param onChange - 主题属性翻转时的回调。
		* @returns 停止监听的函数。
		*/
		function watchHostTheme(onChange) {
			const observer = new MutationObserver(() => {
				onChange();
			});
			observer.observe(document.body, {
				attributes: true,
				attributeFilter: [DARK_ATTRIBUTE]
			});
			return () => {
				observer.disconnect();
			};
		}
		/** 迷宫页 `<html>` 起始标签——data-theme 预置的锚点（页面自持文件，标签稳定）。 */
		const MAZE_HTML_TAG = "<html lang=\"zh-CN\">";
		/**
		* 按宿主主题给迷宫页 HTML 预置 `data-theme`，让 srcDoc 首帧就按暗色着色。
		* postMessage 通道要等 onLoad 才生效，暗色宿主下 iframe 重挂载（切 tab /
		* 重开面板）会先按页面默认的浅色变量画一帧再翻转——桌面端（issue #4）
		* 整块内容区闪白。浅色是页面默认态，原样返回。
		* @param html - 迷宫页完整 HTML。
		* @param mode - 目标主题；默认取当前宿主主题。
		* @returns 预置好主题属性的 HTML。
		*/
		function themedMazeHtml(html, mode = hostThemeMode()) {
			if (mode !== "dark") return html;
			return html.replace(MAZE_HTML_TAG, "<html lang=\"zh-CN\" data-theme=\"dark\">");
		}
		//#endregion
		//#region \0dsh-css:C:\Users\xmw19\Documents\DSH\_work\repos\dsh-maze\src\client\TraceCompareSurface.module.css.mjs
		const css$1 = "._QlvLW_frame{z-index:30;background:#f2f4f8;display:flex;position:absolute;inset:0}._QlvLW_iframe{background:#f2f4f8;border:0;flex:1}._QlvLW_close{top:calc(env(_QlvLW_titlebar-area-y,0px) + env(_QlvLW_titlebar-area-height,0px) + 10px);z-index:2;color:#3a4354;cursor:pointer;background:#fff;border:1px solid #d9dee8;border-radius:9px;width:30px;height:30px;font-size:14px;line-height:1;transition:background .15s,border-color .15s;position:absolute;right:12px;box-shadow:0 1px 2px #0f172a0f,0 4px 12px #0f172a14}._QlvLW_close:hover{background:#eef1f6;border-color:#6e7a91}body[data-ds-dark-theme] ._QlvLW_frame,body[data-ds-dark-theme] ._QlvLW_iframe{background:#0d1219}body[data-ds-dark-theme] ._QlvLW_close{color:#c3cddd;background:#151c27;border-color:#333f54;box-shadow:0 1px 2px #00000047,0 4px 12px #00000052}body[data-ds-dark-theme] ._QlvLW_close:hover{background:#212c3d;border-color:#5d6b82}";
		const tagId$1 = "dsh-maze/TraceCompareSurface.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-maze";
			tag.dataset.pluginCss = tagId$1;
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		var TraceCompareSurface_module_css_default = {
			"titlebar-area-y": "_QlvLW_titlebar-area-y",
			"frame": "_QlvLW_frame",
			"titlebar-area-height": "_QlvLW_titlebar-area-height",
			"iframe": "_QlvLW_iframe",
			"close": "_QlvLW_close"
		};
		//#endregion
		//#region src/client/TraceCompareSurface.tsx
		/**
		* Root-scoped center surface: the self-contained maze upload page inside an
		* isolated iframe. The page parses uploaded session logs and renders the
		* exploration maze on a shared timeline; nothing here reaches the host.
		*/
		function TraceCompareSurface({ useStore, actions, useSessions, locale, t }) {
			const open = useStore((state) => state.open);
			const srcDoc = (0, react.useMemo)(() => themedMazeHtml(MAZE_PAGE_HTML), [open]);
			const iframeRef = (0, react.useRef)(null);
			const currentSession = useSessions(currentSessionOf);
			const lastSession = (0, react.useRef)(currentSession);
			(0, react.useEffect)(() => {
				const changed = lastSession.current !== currentSession;
				lastSession.current = currentSession;
				if (open && changed) actions.close();
			}, [
				actions,
				currentSession,
				open
			]);
			(0, react.useEffect)(() => {
				if (!open) return;
				const onKeyDown = (event) => {
					if (event.key === "Escape") actions.close();
				};
				const onMessage = (event) => {
					if (event.source !== iframeRef.current?.contentWindow) return;
					const msg = event.data;
					if (msg !== null && msg.kind === "trace-esc") actions.close();
				};
				window.addEventListener("keydown", onKeyDown);
				window.addEventListener("message", onMessage);
				return () => {
					window.removeEventListener("keydown", onKeyDown);
					window.removeEventListener("message", onMessage);
				};
			}, [actions, open]);
			(0, react.useEffect)(() => {
				if (!open) return;
				return watchHostTheme(() => {
					postThemeTo(iframeRef.current);
				});
			}, [open]);
			(0, react.useEffect)(() => {
				if (!open) return;
				postLocaleTo(iframeRef.current, locale);
				return locale.subscribe(() => {
					postLocaleTo(iframeRef.current, locale);
				});
			}, [locale, open]);
			if (!open) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TraceCompareSurface_module_css_default.frame,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: TraceCompareSurface_module_css_default.close,
					title: t("surface.close"),
					"aria-label": t("surface.close"),
					onClick: () => {
						actions.close();
					},
					children: "✕"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("iframe", {
					ref: iframeRef,
					title: "trace-compare",
					className: TraceCompareSurface_module_css_default.iframe,
					srcDoc,
					sandbox: "allow-scripts allow-modals allow-downloads",
					onLoad: () => {
						postThemeTo(iframeRef.current);
						postLocaleTo(iframeRef.current, locale);
					}
				})]
			});
		}
		//#endregion
		//#region src/client/verdict.js
		/**
		* 迷宫判定的唯一真相源：单步判定（成功/失败/扑空）+ 行为学盲目重试簇标注。
		* live-data.ts 正常 import 本模块；maze-upload.html 在构建期由 tsdown 把本文件
		* 剥掉 export 前缀后注入页面脚本的 VERDICT 占位符——改这里即同时改两条链路。
		* 类型声明在 verdict.d.ts（手写，改导出时同步）。
		*
		* 判定依据（why/why2）是结构化键值 { k, p }，不含任何语言的成品文案——展示端
		* （maze-upload.html 的 whyText）按当前界面语言渲染，切语言即时生效。
		*
		* 阈值与分类按 2026-08-19 三个真实会话（338 次工具调用）校准拍定，依据见工作区
		* PROPOSAL-trace-compare-verdict.md；VERDICT_RULES 各参数可调，改后重跑校准脚本核对。
		*/
		const VERDICT_RULES = {
			/**
			* 强失败特征（扫开头 + 末尾两个窗口）：包装器/运行时的硬标记。真失败的标记要么在
			* 短输出里（命令直接死掉），要么贴着末尾（stderr 段是包装器追加在最后的）；而转储/
			* 引用别的日志时（如会话分析会话），这些标记悬在长文本中部，两个窗口都够不着。
			* 刻意不含项目特定话术（如 "No such container"），那类失败靠 [status=Failed] / __EXIT__ 兜住。
			*/
			ERROR_PATTERNS_STRONG: /\[stderr\].*(Error|Traceback|File ")|\[status=Failed\]|__EXIT__=[1-9]/i,
			/**
			* 弱失败特征（只扫开头窗口）：真实报错从开头开始说，而 git log / grep / 文档类输出
			* 在正文深处**引用**别人的报错（如提交信息里写 "upstream returns HTTP 400"）不该算
			* 这条命令失败——2026-08-19 实测误报案例。
			*/
			ERROR_PATTERNS_WEAK: /Traceback \(most recent|command not found|Permission denied|No such file|HTTP 40\d|HTTP 50\d|^Error:/i,
			/** 开头扫描窗口（字符）：弱特征仅此窗口；强特征此窗口 + 末尾窗口。 */
			ERROR_HEAD_SCAN: 300,
			/** 末尾扫描窗口（字符）：覆盖「长输出后崩溃」的 stderr 追加段。 */
			ERROR_TAIL_SCAN: 1e3,
			/** 写入类工具：成功确认天然很短，无错误即成功，永不按输出判扑空。 */
			WRITE_TOOLS: [
				"write",
				"edit",
				"todo_write"
			],
			/** 检索类工具：空结果=扑空；有返回（哪怕一行命中）即成功。 */
			SEARCH_TOOLS: [
				"grep",
				"read",
				"web_search",
				"read_image"
			],
			/**
			* 空结果/无命中特征（只扫开头窗口）：真正的空结果提示本来就是整段短消息；
			* 读到的文件内容/命中的代码里出现 "not found in" 字样不算扑空——2026-08-19 实测误报案例。
			*/
			NO_RESULT_PATTERNS: /^(---)?$|no matches|no results|not found in/i,
			/** 盲目重试：相邻同工具调用的参数 token Jaccard 相似度门槛。 */
			RETRY_SIMILARITY: .6,
			/** 盲目重试：最小连续调用数。 */
			RETRY_MIN_CLUSTER: 2
		};
		/** 步级聚合的严重度序：取最坏工具判定作为步判定。 */
		const SEV = {
			error: 4,
			retry: 3,
			deadend: 2,
			ok: 0,
			answer: 0
		};
		/**
		* 单工具判定：错误标志 → 失败特征 → 按工具分类；返回判定值和结构化依据 { k, p }。
		* ev.res 必须传**未截断**的返回全文——上传与实时两条链路统一在同一份文本上判定，
		* 否则同一步会在两种模式下判出不同结果（2026-08-19 实测踩过）。
		*/
		function toolVerdict(ev) {
			if (ev.err) return {
				v: "error",
				why: { k: "errFlag" }
			};
			const txt = (ev.res ?? "").trim();
			const head = txt.slice(0, VERDICT_RULES.ERROR_HEAD_SCAN);
			const tail = txt.slice(-VERDICT_RULES.ERROR_TAIL_SCAN);
			const strong = VERDICT_RULES.ERROR_PATTERNS_STRONG.exec(head) ?? VERDICT_RULES.ERROR_PATTERNS_STRONG.exec(tail);
			if (strong !== null) return {
				v: "error",
				why: {
					k: "errStrong",
					p: [strong[0].slice(0, 48)]
				}
			};
			const weak = VERDICT_RULES.ERROR_PATTERNS_WEAK.exec(head);
			if (weak !== null) return {
				v: "error",
				why: {
					k: "errWeak",
					p: [weak[0].slice(0, 48)]
				}
			};
			if (VERDICT_RULES.WRITE_TOOLS.includes(ev.name)) return {
				v: "ok",
				why: { k: "writeOk" }
			};
			if (VERDICT_RULES.SEARCH_TOOLS.includes(ev.name)) {
				if (VERDICT_RULES.NO_RESULT_PATTERNS.test(head)) return {
					v: "deadend",
					why: { k: txt === "" ? "searchEmpty" : "searchNoHit" }
				};
				return {
					v: "ok",
					why: { k: "searchOk" }
				};
			}
			if (VERDICT_RULES.NO_RESULT_PATTERNS.test(head)) return {
				v: "deadend",
				why: { k: "exitNoOut" }
			};
			return {
				v: "ok",
				why: { k: "exitOk" }
			};
		}
		/** 步级判定：返回该步最坏判定的工具（其 v/why 即步判定与依据）；无参与投票的工具时返回 null。 */
		function stepVerdict(tools) {
			let worst = null;
			for (const t of tools) if (worst === null || (SEV[t.v] ?? 0) > (SEV[worst.v] ?? 0)) worst = t;
			return worst;
		}
		function argTokens(s) {
			const out = /* @__PURE__ */ new Set();
			for (const w of String(s).split(/[^\w一-鿿./-]+/)) if (w.length > 2) out.add(w);
			return out;
		}
		/** 参数相似度：token 集 Jaccard，用于识别「几乎相同的重复调用」。 */
		function argSimilarity(a, b) {
			const ta = argTokens(a), tb = argTokens(b);
			if (ta.size === 0 || tb.size === 0) return 0;
			let inter = 0;
			for (const w of ta) if (tb.has(w)) inter += 1;
			return inter / (ta.size + tb.size - inter);
		}
		const ANALYSIS_RULES = {
			/** 失败恢复窗口（秒）：失败后任意工具在此窗口内出现成功调用即算「已恢复」。 */
			RECOVERY_WINDOW: 120,
			/** 恢复方式分类：失败后下一次同工具调用的参数相似度 ≥ 此值判「原样重试」，否则「换参数」。 */
			IDENTICAL_SIMILARITY: .6,
			/** 只在这些工具的命令文本里识别验证类命令；code 模式的 run_code 另计（脚本内部派发的真实工具日志未展开）。 */
			SHELL_TOOLS: [
				"bash",
				"shell",
				"sh",
				"zsh",
				"exec",
				"shell_command",
				"run_command",
				"terminal",
				"local_shell"
			],
			/** code 模式的外层调用名：命中即在结果块里如实标注「内部派发暂不识别」。 */
			CODE_TOOLS: ["run_code"],
			/** 产物 = 这些写入/编辑类调用成功触及的文件路径（去重）；todo_write 不是产物。 */
			ARTIFACT_TOOLS: [
				"write",
				"edit",
				"multi_edit",
				"apply_patch",
				"write_file",
				"edit_file",
				"create_file",
				"str_replace_editor",
				"str_replace_based_edit_tool",
				"notebook_edit"
			],
			/** 最后一轮以这些原因收尾即「任务未完成」：error（终局失败）/ interrupted（崩溃遗留）/ aborted（用户或父会话取消）/ blocked。
			*  max-tokens 不在其中——轮次仍算结束，但结果块会写明原因。 */
			TURN_END_INCOMPLETE: [
				"error",
				"interrupted",
				"aborted",
				"blocked"
			],
			/**
			* 验证类命令识别：命令按 shell 边界（换行、&&、||、;、|、$(、反引号）拆成片段，每个片段
			* 剥掉命令位置前的包装（环境变量赋值、time/sudo/env、timeout N、poetry/uv run、do/then/if
			* 等关键字）后，在**命令位置**匹配下面的正则——`cat vitest.config.ts`、`grep pytest`、
			* `wc -l build-all.sh` 都不算跑了验证。一条命令命中多类分别记（`pnpm lint && pnpm test`）。
			* 初版覆盖 JS/TS、Python、Rust、Go、Swift 与 make/ctest/docker build；项目自定义的测试
			* 包装脚本（如 `deploy/x.sh test_y.py`）识别不到，块里会如实显示「没有跑」。
			*/
			VALIDATION: {
				test: [
					/* @__PURE__ */ new RegExp("^(?:npm|pnpm|yarn|bun)\\s+(?:(?:-{1,2}[\\w-]+(?:=\\S+)?|(?:-F|--filter|-C|--dir|--prefix|-w|--workspace|--cwd)\\s+\\S+)\\s+)*(?:run\\s+|run-script\\s+)?(?:test|t|tests|check)(?::[\\w:.-]+)?(?=\\s|$|[;&|)])"),
					/* @__PURE__ */ new RegExp("^(?:(?:npx|bunx|pnpx|pnpm(?:\\s+exec|\\s+dlx|\\s+run)?|npm\\s+exec|yarn(?:\\s+exec|\\s+run)?|bun(?:\\s+x|\\s+run)?)\\s+(?:-{1,2}[\\w-]+(?:=\\S+)?\\s+)*(?:--\\s+)?|\\.?\\/?(?:\\S*\\/)?node_modules\\/\\.bin\\/)?(?:vitest|jest|mocha|ava|tap|tape|uvu|karma|jasmine|cypress\\s+run|playwright\\s+test|bun\\s+test|deno\\s+test)(?=\\s|$|[;&|)])"),
					/^node\s+(?:-[\w-]+\s+)*--test(?=\s|$|[;&|)])/,
					/^(?:pytest|py\.test|nose2|nosetests|tox)(?=\s|$|[;&|)])/,
					/* @__PURE__ */ new RegExp("^(?:python[0-9.]*|py|pypy[0-9]*)\\s+(?:-[\\w-]+\\s+)*-m\\s+(?:pytest|unittest|nose2)(?=\\s|$|[;&|)])"),
					/^cargo\s+(?:\+\S+\s+)?(?:test|nextest)(?=\s|$|[;&|)])/,
					/^go\s+test(?=\s|$|[;&|)])/,
					/^swift\s+test(?=\s|$|[;&|)])/,
					/^xcodebuild\b(?=.*\s(?:test|test-without-building)(?=\s|$|[;&|)]))/,
					/^(?:make\s+(?:-[\w-]+\s+)*(?:test|check)|ctest)(?=\s|$|[;&|)])/,
					/^(?:sh|bash|zsh|dash|python[0-9.]*|py|node|bun|tsx|ts-node)\s+(?:-(?!n(?:\s|$))[\w-]+\s+)*(?:\S*\/)?(?:test_[\w.-]*\.py|[\w.-]*_test\.(?:sh|py|js|mjs|cjs|ts|mts)|[\w.-]*\.(?:test|spec)\.(?:js|mjs|cjs|ts|mts|tsx|jsx))(?=\s|$|[;&|)])/,
					/^(?:\.\/|\S*\/)?[\w.-]*_test\.sh(?=\s|$|[;&|)])/
				],
				build: [
					/* @__PURE__ */ new RegExp("^(?:npm|pnpm|yarn|bun)\\s+(?:(?:-{1,2}[\\w-]+(?:=\\S+)?|(?:-F|--filter|-C|--dir|--prefix|-w|--workspace|--cwd)\\s+\\S+)\\s+)*(?:run\\s+|run-script\\s+)?(?:build|typecheck|type-check|tsc|compile|bundle)(?::[\\w:.-]+)?(?=\\s|$|[;&|)])"),
					/* @__PURE__ */ new RegExp("^(?:(?:npx|bunx|pnpx|pnpm(?:\\s+exec|\\s+dlx|\\s+run)?|npm\\s+exec|yarn(?:\\s+exec|\\s+run)?|bun(?:\\s+x|\\s+run)?)\\s+(?:-{1,2}[\\w-]+(?:=\\S+)?\\s+)*(?:--\\s+)?|\\.?\\/?(?:\\S*\\/)?node_modules\\/\\.bin\\/)?(?:tsc|vite\\s+build|next\\s+build|nuxt\\s+build|tsup|tsdown|esbuild|rollup|webpack|turbo\\s+(?:run\\s+)?build|nx\\s+build|ng\\s+build|vue-cli-service\\s+build)(?=\\s|$|[;&|)])"),
					/^cargo\s+(?:\+\S+\s+)?(?:build|check)(?=\s|$|[;&|)])/,
					/^go\s+build(?=\s|$|[;&|)])/,
					/^swift\s+build(?=\s|$|[;&|)])/,
					/^xcodebuild\b(?!.*\s(?:test|test-without-building)(?=\s|$|[;&|)]))/,
					/^make(?:\s+-[\w=-]+)*(?:\s+(?:all|build))?\s*$/,
					/^cmake\s+--build(?=\s|$|[;&|)])/,
					/^docker\s+(?:buildx\s+)?build(?=\s|$|[;&|)])/,
					/^docker\s+compose\s+(?:-[\w-]+(?:=\S+)?\s+)*build(?=\s|$|[;&|)])/
				],
				lint: [
					/* @__PURE__ */ new RegExp("^(?:npm|pnpm|yarn|bun)\\s+(?:(?:-{1,2}[\\w-]+(?:=\\S+)?|(?:-F|--filter|-C|--dir|--prefix|-w|--workspace|--cwd)\\s+\\S+)\\s+)*(?:run\\s+|run-script\\s+)?(?:lint|eslint|stylelint|format:check|prettier:check|fmt:check)(?::[\\w:.-]+)?(?=\\s|$|[;&|)])"),
					/* @__PURE__ */ new RegExp("^(?:(?:npx|bunx|pnpx|pnpm(?:\\s+exec|\\s+dlx|\\s+run)?|npm\\s+exec|yarn(?:\\s+exec|\\s+run)?|bun(?:\\s+x|\\s+run)?)\\s+(?:-{1,2}[\\w-]+(?:=\\S+)?\\s+)*(?:--\\s+)?|\\.?\\/?(?:\\S*\\/)?node_modules\\/\\.bin\\/)?(?:eslint|oxlint|biome\\s+(?:lint|check|ci)|stylelint|prettier\\s+(?:-c|--check)|tslint|standard|xo)(?=\\s|$|[;&|)])"),
					/^(?:ruff\s+check|ruff\s+format\s+--check|flake8|pylint|mypy|pyright|black\s+--check|isort\s+(?:--check|--check-only|-c)|bandit|pyflakes|pycodestyle)(?=\s|$|[;&|)])/,
					/* @__PURE__ */ new RegExp("^(?:python[0-9.]*|py|pypy[0-9]*)\\s+(?:-[\\w-]+\\s+)*-m\\s+(?:ruff|flake8|pylint|mypy|pyright|pyflakes|pycodestyle|bandit)(?=\\s|$|[;&|)])"),
					/^cargo\s+(?:\+\S+\s+)?(?:clippy|fmt\s+(?:--all\s+)?--check)(?=\s|$|[;&|)])/,
					/^(?:go\s+vet|golangci-lint|staticcheck|gofmt\s+-l|goimports\s+-l)(?=\s|$|[;&|)])/,
					/^(?:swiftlint|swift-format\s+lint)(?=\s|$|[;&|)])/,
					/^make\s+(?:-[\w-]+\s+)*lint(?=\s|$|[;&|)])/,
					/^(?:shellcheck|hadolint|yamllint|markdownlint(?:-cli2?)?|actionlint)(?=\s|$|[;&|)])/
				]
			},
			/** shell 片段边界。 */
			VALIDATION_SPLIT: /\r?\n|&&|\|\||;|\||\$\(|`/,
			/**
			* 拆片段前先抹掉 heredoc 正文（`<<'PY' … PY`）：2026-09-06 真实日志里大量 `python3 - <<'PY'` 脚本在
			* **编辑**测试文件，脚本正文里的 `sh x_test.sh` 字样和正则串里的 `…|docker build|…` 都会被当成命令。
			* 只留 `<<TAG` 这一行本身。
			*/
			HEREDOC: /<<-?\s*(['"]?)([A-Za-z_][\w-]*)\1[^\n]*\n[\s\S]*?\n[ \t]*\2[ \t]*(?=\n|$)/g,
			/**
			* 拆片段前再抹掉引号串的内容（`git commit -m "…多行… sh x_test.sh…"`、`echo "npm test"`），
			* 但 `-c` / `-lc` 之后的那段是要执行的脚本，保留内容（`bash -lc "go test ./..."`）。
			*/
			QUOTED: /(-[A-Za-z]*c\s+)?(?:"((?:[^"\\]|\\[\s\S])*)"|'([^']*)')/g,
			/** 命令位置前可剥掉的包装（循环剥到不变为止）；`bash -lc` 这类壳也在内，Codex 的数组形式命令走它。
			*  `command` 刻意不在内：`command -v pytest` 是探测有没有装，不是跑测试（评审 P2-2）。 */
			VALIDATION_WRAP: /^(?:[A-Za-z_]\w*=(?:"[^"]*"|'[^']*'|\S*)\s+|(?:time|sudo|nice|nohup|env|exec|builtin|do|then|else|if|elif|while|until|timeout\s+\S+|poetry\s+run|uv\s+run|pipenv\s+run|hatch\s+run|pdm\s+run|conda\s+run|(?:bash|sh|zsh|dash)\s+-[A-Za-z]*c)\s+(?:-{1,2}[\w-]+(?:=\S+)?\s+)*)/,
			/** 命中片段的参数只剩这些旗标时是探测（`pytest --version`、`go test -h`、`cargo test --help`），不算跑了验证。 */
			PROBE_FLAGS: /^(?:--version|-V|--help|-h)$/,
			/** bash 带 run_in_background 时结果只有这一句；真正的退出码在后面 job_output 的末行，按 job id 关联（评审 P2-1）。 */
			BACKGROUND_JOB: /^started background job (\S+)/i,
			/** 后台任务读取工具：参数里的 job_id 关联回起任务的那次 shell 调用。 */
			JOB_TOOLS: ["job_output"],
			/** 退出码只认返回文本的**末行**，且必须在行首、`[` 之后或逗号之后：dsh 的 bash 工具在末尾追加
			*  `[exit code: N]`（仅非零），后台任务 job_output 末行是 `[status: completed, exit code: N]`；
			*  正文中间引用别的日志里的 "exit code: 1"（如 docker 构建输出被 head 出来）、末行的
			*  "expected exit code: 1"（评审 P3-7）都不算本次命令的退出码——2026-09-06 真实日志核对。 */
			EXIT_CODE: /(?:^|\[|,\s*)exit[ _]code[:=]?\s*(\d+)\)?\]?\.?\s*$/i
		};
		/**
		* 模型 → 上下文窗口（token）。上下文压力轨道用它把绝对输入量换算成占用百分比；
		* 匹配不到时返回 null，轨道诚实回退为绝对 token 数（不猜窗口）。
		* 数值取各家公开文档口径（2026-08），新模型按需补行——只加确定的，不加猜的。
		*/
		const CONTEXT_WINDOWS = [
			[/deepseek-v4/i, 1e6],
			[/deepseek-flash/i, 1e6],
			[/deepseek/i, 128e3],
			[/kimi|moonshot/i, 256e3],
			[/qwen/i, 128e3],
			[/glm/i, 128e3],
			[/gpt-5/i, 4e5],
			[/gpt-4\.1/i, 1e6],
			[/gpt-4o|o[34]-mini|o3\b/i, 128e3],
			[/claude/i, 2e5],
			[/gemini/i, 1e6]
		];
		/** todo-freshness-guard 插件名（行为信号「待办陈旧」数它的提醒）。 */
		const TODO_GUARD = "todo-freshness-guard";
		/**
		* 这条注入上下文是不是 todo-freshness-guard 的提醒。日志格式 v0–v3（宿主 ≤0.1.6）写
		* `{kind:'plugin', plugin:'todo-freshness-guard'}`；v4（宿主 0.1.7 起）拒收 kind 'plugin'，迁移把旧来源
		* 改写成 `{kind:'plugin:todo-freshness-guard'}`，插件改用自有 kind 时也可能直接写 'todo-freshness-guard'——三种都认。
		* 实时链路（Chat 的 context 节点）与上传链路（user/message 事件）共用这一个判定。
		* @param {unknown} source 消息的 source 字段
		* @returns {boolean}
		*/
		function isTodoReminderSource(source) {
			if (source === null || typeof source !== "object") return false;
			const kind = source.kind;
			if (kind === "plugin") return source.plugin === TODO_GUARD;
			return kind === "plugin:todo-freshness-guard" || kind === TODO_GUARD;
		}
		/**
		* 按模型名解析上下文窗口。
		* @param model 模型名（可空）
		* @returns 窗口 token 数；未知模型返回 null
		*/
		function contextWindowFor(model) {
			if (!model) return null;
			for (const [re, win] of CONTEXT_WINDOWS) if (re.test(model)) return win;
			return null;
		}
		/**
		* 盲目重试簇标注（借 AgentLens 的确定性检测）：时间序上连续的「同工具 + 参数相似」
		* 调用簇，且簇内至少一次失败，才算盲目重试——不加失败约束会把「连续编辑同一文件」
		* 这类正常工作方式冤枉进去（edit 参数只有文件路径）。就地把簇内非失败调用改判
		* v='retry' 并写结构化依据；失败调用保持 error，簇上下文追加在 why2。返回命中簇数。
		* calls 必须按时间序传入，且只传已有结果的调用（实时模式排除 in-flight）。
		*/
		function markRetryClusters(calls) {
			let clusters = 0;
			let start = 0;
			for (let i = 1; i <= calls.length; i++) {
				if (!(i === calls.length || calls[i].name !== calls[i - 1].name || argSimilarity(calls[i].args, calls[i - 1].args) < VERDICT_RULES.RETRY_SIMILARITY)) continue;
				const len = i - start;
				if (len >= VERDICT_RULES.RETRY_MIN_CLUSTER) {
					const cluster = calls.slice(start, i);
					const fails = cluster.filter((c) => c.v === "error").length;
					if (fails > 0) {
						clusters += 1;
						for (const c of cluster) if (c.v === "error") c.why2 = {
							k: "retryCtx",
							p: [len]
						};
						else {
							c.v = "retry";
							c.why = {
								k: "retryCluster",
								p: [len, fails]
							};
						}
					}
				}
				start = i;
			}
			return clusters;
		}
		/**
		* 返回文本末行里的退出码；没有则 null。要传**未压空白**的原文（两条链路都在截断/压空白前算好
		* 存到 tl.exit）；压过空白的文本整段算一行，dsh 追加在末尾的 `[exit code: N]` 仍能命中。
		*/
		function exitCodeOf(text) {
			const t = String(text ?? "").trimEnd();
			if (t === "") return null;
			const line = t.slice(t.lastIndexOf("\n") + 1);
			const m = ANALYSIS_RULES.EXIT_CODE.exec(line);
			return m ? Number(m[1]) : null;
		}
		/**
		* 阈值全部按 2026-09-06 本机 202 份会话（149 场有效）校准，脚本
		* trace-compare-verdict-calibration/behavior-signals-calib.mjs（2026-09-07 独立评审后修正三处——循环去重、签名同规则、
		* 失败改用 toolVerdict——并重跑，各条命中占比见下）；定阈值的原则：「中」落在最差的 15%~20% 会话，「高」落在最差的
		* 3%~5%。改这里必须重跑校准脚本，把命中占比记进 CHANGELOG。
		*/
		ANALYSIS_RULES.SIGNALS = {
			/** 轮询 / 记账类工具：不参与重复与循环计数（它们本来就要反复调）。 */
			POLL_TOOLS: [
				"job_output",
				"todo_write",
				"list_agents",
				"send_message",
				"wait",
				"sleep"
			],
			/** 读取类工具（重复读取子标签用）。 */
			READ_TOOLS: [
				"read",
				"grep",
				"glob",
				"ls",
				"list_files",
				"search"
			],
			/** shell 里的读取类命令（作用于命令文本开头）。 */
			READ_SHELL: /^(?:cat|sed|head|tail|rg|grep|ls|find|wc|git (?:log|status|diff|show)) /,
			/** 参数签名截断长度（与校准脚本一致）。 */
			SIG_MAX: 300,
			/** 失败后原样重试：上一次失败、这一次同工具同参数。中 ≥1，高 ≥3（按 toolVerdict 口径重跑 15% / 4%；换策略恢复 32%，信息级不设阈值）。 */
			MECHANICAL: {
				medium: 1,
				high: 3
			},
			/** 同轮重复调用：占本场调用的比例且次数（低 ≥10% 且 ≥5；中 ≥15% 且 ≥8）。2026-09-07 签名与页面同规则后重跑，旧「中」（≥20% 且 ≥10）只命中 8%，
			*  低于 15%~20% 的目标区间，2026-09-24 吴昊拍板放宽到 ≥15% 且 ≥8。 */
			REPEAT: {
				low: {
					rate: .1,
					min: 5
				},
				medium: {
					rate: .15,
					min: 8
				}
			},
			/** 重复读取子标签：同轮重复里读取类 ≥5（重跑校准 26%，只作子标签）。 */
			REPEAT_READ: 5,
			/** 循环：排除轮询类后长度 1~3 的序列连续 3 次，长窗口先扫、已覆盖的下标不再数；占用步数 中 ≥9，高 ≥30（去重后重跑校准 16% / 4%，落在目标区间）。 */
			LOOP: {
				medium: 9,
				high: 30
			},
			/** 工具失败（判定 = toolVerdict，错误标志 + 输出特征）：中 = 失败率 ≥8%（且本场调用 ≥10 次，与校准集口径一致）或失败 ≥10 次；
			*  高 = 失败率 ≥15% 且 ≥10 次（2026-09-07 第二轮：校准脚本真正接上 toolVerdict 后旧阈值命中 38% / 5%，按目标区间重定；
			*  第三轮喂 toolVerdict 的文本先压空白后重跑 19% / 3%，普通模式单看 23% / 3%，code 模式几乎不失败把整体拉低）。 */
			FAIL: {
				medium: {
					count: 10,
					rate: .08,
					minCalls: 10
				},
				high: {
					count: 10,
					rate: .15
				}
			},
			/** 慢调用：单次 ≥120 秒；低 ≥1 次，中 ≥3 次（校准 14% / 3%，2026-09-07 去掉压缩重发的 tool/result 后重算）。相对均值的口径在 72% 会话触发，没有区分度，已弃。 */
			SLOW_SEC: 120,
			SLOW: {
				low: 1,
				medium: 3
			},
			/** 工具集中度：调用 ≥20 次且赫芬达尔指数 ≥0.85（低，校准 10%）。 */
			HHI: {
				minCalls: 20,
				min: .85
			},
			/** 上下文骤升 / 骤降：相邻两次请求占用变化 ≥20 个百分点，只在同一窗口内比（升为中，降为信息；按逐请求窗口重跑 1% / 4%）。 */
			CTX_JUMP: .2,
			/** 上下文峰值占窗口：低 ≥50%，中 ≥70%，高 ≥90%（校准 11% / 5% / 0%，1M 窗口下几乎不亮）。 */
			CTX_PEAK: {
				low: .5,
				medium: .7,
				high: .9
			},
			/** 压缩发生：compaction/start ≥1 为信息；prune ≥10 另加一句（校准 5%）。 */
			PRUNE_NOTE: 10,
			/** 待办陈旧：todo-freshness-guard 提醒次数 低 ≥10，中 ≥30（校准 11% / 3%）。 */
			TODO: {
				low: 10,
				medium: 30
			}
		};
		//#endregion
		//#region src/client/live-data.ts
		/** Narrow one ordered Chat node to a registered renderer kind. */
		function isKind(node, kind) {
			return node.kind === kind;
		}
		/**
		* A Tool root carries `kind: 'tool-result'` once settled; a running call has no
		* `kind` field at all. Narrowed inline so ui-chat stays a type-only dependency
		* (importing its `isSettledTool` would put ui-chat in the bundle's externals,
		* and it is not one of the host's platform seed modules).
		*/
		function isSettled(block) {
			return "kind" in block;
		}
		/** Ordered materialized nodes of the Chat target, in render order. */
		function orderedNodes(snap) {
			const out = [];
			for (const key of snap.order) {
				const node = snap.nodes.get(key);
				if (node !== void 0) out.push(node);
			}
			return out;
		}
		/** Owning turn of one Chat node from its engine-resolved location, when placed. */
		function locationTurn(node) {
			const loc = node.location;
			return loc.kind === "turn" || loc.kind === "step" ? loc.turn.turn : null;
		}
		/** Wall-clock time of one Chat node, or null for kinds that carry none. */
		function nodeTime(node) {
			if (isKind(node, "assistant-step")) return node.data.time;
			if (isKind(node, "tool-call")) {
				const root = node.data.root;
				return isSettled(root) ? root.callTime ?? root.time : root.time;
			}
			if (isKind(node, "model-retry")) return node.data.current.time;
			if (isKind(node, "turn-error")) return node.data.time;
			if (isKind(node, "turn-tail")) return node.data.time;
			return null;
		}
		/** Child detour steps start here so they never collide with parent step ids. */
		const CHILD_STEP_BASE = 1e5;
		/** Request-failure marker steps start here (offset by node seq — unique and replay-stable). */
		const EVT_STEP_BASE = 2e5;
		/**
		* Lane token totals, taking each turn from its most exact source.
		*
		* A completed turn reports provider-exact totals on its tail row, covering
		* every billed attempt — including requests that failed and were retried, whose
		* tokens no assistant node ever carried. A turn still running has no tail yet,
		* so its steps are summed as before. Each turn is counted once, from one source.
		* Input counts uncached prompt tokens only, matching what the lane header
		* reports: cache re-reads repeat the whole context on every request, so summing
		* them yields a huge number that says nothing about real usage.
		* @param rows - scanned maze rows.
		* @param turnTokens - exact per-turn totals published by completed turns.
		* @returns lane input, reasoning and output totals, or null when nothing reported.
		*/
		function laneTokens(rows, turnTokens) {
			let rzTok = null;
			let outTok = null;
			let inTok = null;
			const add = (into, value) => (into ?? 0) + value;
			for (const [, exact] of turnTokens) {
				inTok = add(inTok, exact.in);
				outTok = add(outTok, exact.out);
				if (exact.rz !== null) rzTok = add(rzTok, exact.rz);
			}
			for (const r of rows) {
				if (r.turn !== void 0 && turnTokens.has(r.turn)) continue;
				if (r.inTok != null) inTok = add(inTok, r.inTok);
				if (r.outTok != null) outTok = add(outTok, r.outTok);
				if (r.rzTok != null) rzTok = add(rzTok, r.rzTok);
			}
			return {
				rzTok,
				outTok,
				inTok
			};
		}
		/** Fix a settled tool's duration and verdict once its span is final. */
		function settleToolSpan(tool) {
			if (tool.e === null) return;
			tool.dur = Math.round((tool.e - tool.s) * 10) / 10;
			const tv = toolVerdict(tool);
			tool.v = tv.v;
			tool.why = tv.why;
		}
		/** Concatenated text blocks with whitespace untouched — the exit-code reader wants the real last line. */
		function rawText(blocks) {
			if (!blocks) return "";
			const out = [];
			for (const b of blocks) if (b.type === "text" && b.text !== void 0) out.push(b.text);
			return out.join("");
		}
		/** Latest wall-clock event time in a conversation, or null while empty. */
		function lastActivityTime(snap) {
			let last = null;
			for (const n of orderedNodes(snap)) {
				const t = nodeTime(n);
				if (t !== null) last = last === null ? t : Math.max(last, t);
			}
			return last;
		}
		/**
		* Wall-clock start of the earliest loaded turn. Replaces the old "first user
		* message" probe: turn boundaries are now resolved by the engine and published
		* on the timeline, so the anchor no longer depends on a user node being inside
		* the event window.
		*/
		function firstTurnStart(snap) {
			for (const turn of snap.timeline.turnOrder) {
				const start = snap.timeline.turns.get(turn)?.start;
				if (start !== void 0) return start.time;
			}
			return null;
		}
		/**
		* Scan one conversation snapshot into verdict-settled maze rows.
		* @param snap - the conversation to scan.
		* @param rel - wall-clock ms → maze seconds, chosen by the caller so a child
		* session can share its parent's axis.
		* @returns rows in step order with settled verdicts.
		*/
		function scanRows(snap, rel, nowMs = Date.now()) {
			const nodes = orderedNodes(snap);
			const anchor = firstTurnStart(snap);
			const byStep = /* @__PURE__ */ new Map();
			const rows = [];
			let nextStep = 0;
			let turn = 0;
			const rowFor = (loc, s, seq) => {
				const key = `${String(loc[0])}:${String(loc[1])}`;
				const found = byStep.get(key);
				if (found !== void 0) {
					found.s = Math.min(found.s, s);
					if (seq !== void 0 && found.seq === void 0) found.seq = seq;
					return found;
				}
				nextStep += 1;
				const node = {
					step: nextStep,
					turn: Math.max(loc[0], 1),
					s,
					e: s,
					tools: [],
					rz: 0,
					rzTxt: "",
					v: "ok",
					...seq === void 0 ? {} : { seq }
				};
				byStep.set(key, node);
				rows.push(node);
				return node;
			};
			/** Engine-resolved (turn, step) of one node, or null when it is not step-placed. */
			const stepOf = (node) => {
				const loc = node.location;
				return loc.kind === "step" ? [loc.turn.turn, loc.step.step] : null;
			};
			/**
			* Settled calls whose own start is unknown — window truncation left the
			* tool/call event outside the loaded range, so the root reports no
			* `callTime`. Their bars are anchored to the owning step's start once every
			* node has contributed to it, which is the honest floor: the call cannot
			* have been issued before its step began.
			*/
			const unanchored = [];
			/** Every settled bar, so result excerpts are cut after the verdicts settle. */
			const settledTools = [];
			const turnTokens = /* @__PURE__ */ new Map();
			const userMsgs = [];
			const compaction = {
				starts: [],
				prunes: 0,
				summaries: 0,
				ends: 0
			};
			let todoReminders = 0;
			/** Turn endings read off the nodes themselves — the fallback when the timeline carries no turn/end event. */
			const endByNode = /* @__PURE__ */ new Map();
			let preWindow = 0;
			let liveRow = null;
			for (const n of nodes) {
				const t = locationTurn(n);
				if (t !== null) turn = t;
				if (isKind(n, "assistant-step")) {
					const d = n.data;
					if (anchor !== null && d.time < anchor) {
						preWindow += 1;
						continue;
					}
					const loc = stepOf(n) ?? [d.turn, d.step];
					const running = d.status === "running";
					const now = rel(nowMs);
					const cur = rowFor(loc, running ? now : rel(d.finalNode?.timing?.stepStartTime ?? d.time), n.anchorSeq);
					cur.e = Math.max(cur.e, running ? now + .1 : rel(d.time));
					let rzTxt = cur.rzTxt;
					for (const b of d.blocks) if (b.kind === "reasoning") {
						cur.rz += 1;
						rzTxt += b.text;
					}
					const rzClean = rzTxt.replace(/\s+/g, " ").trim();
					cur.rzTxt = rzClean.slice(0, 240);
					cur.rzTxtFull = rzClean.slice(0, 2e3);
					if (running) {
						cur.live = true;
						liveRow = cur;
					}
					const u = d.usage ?? d.finalNode?.usage;
					if (u !== null && u !== void 0 && typeof u === "object") {
						if (typeof u.reasoningTokens === "number") cur.rzTok = u.reasoningTokens;
						if (typeof u.outputTokens === "number") cur.outTok = u.outputTokens;
						if (typeof u.inputTokens === "number") cur.inTok = u.inputTokens;
						if (typeof u.cacheReadTokens === "number") cur.cacheTok = u.cacheReadTokens;
					}
				} else if (isKind(n, "tool-call")) {
					const root = n.data.root;
					const settled = isSettled(root);
					const callAt = settled ? root.callTime ?? root.time : root.time;
					if (anchor !== null && callAt < anchor) continue;
					const loc = stepOf(n) ?? (settled ? null : [root.turn, root.step]);
					if (loc === null) continue;
					const s = rel(callAt);
					const cur = rowFor(loc, s);
					const tool = {
						k: "t",
						name: settled ? root.call?.name ?? "?" : root.name,
						s,
						e: null,
						args: settled ? root.call?.argsRaw ?? "" : root.argsRaw ?? "",
						res: "",
						err: false,
						dur: 0,
						v: "ok",
						callId: root.callId
					};
					cur.tools.push(tool);
					if (settled) {
						tool.e = rel(root.time);
						const raw = rawText(root.content);
						tool.exit = exitCodeOf(raw);
						tool.res = raw.replace(/\s+/g, " ").trim();
						tool.err = root.isError;
						cur.e = Math.max(cur.e, tool.e);
						settledTools.push(tool);
						if (root.callTime === null) unanchored.push({
							tool,
							row: cur
						});
						else settleToolSpan(tool);
					}
				} else if (isKind(n, "model-retry")) for (const attempt of n.data.attempts) {
					if (anchor !== null && attempt.time < anchor) continue;
					const s = rel(attempt.time);
					const cancelled = attempt.retryState === "cancelled";
					const fail = `${attempt.failure.message}${attempt.failure.code === "" ? "" : ` [${attempt.failure.code}]`}`;
					rows.push({
						step: EVT_STEP_BASE + attempt.seq,
						turn: Math.max(turn, 1),
						seq: attempt.seq,
						s,
						e: cancelled ? s : Math.max(rel(attempt.time + attempt.delayMs), s),
						tools: [],
						rz: 0,
						rzTxt: "",
						v: "error",
						evt: "retry",
						label: `↻${attempt.retry}`,
						why: {
							k: "llmRetry",
							p: [
								attempt.retry,
								attempt.mode === "always" ? "∞" : attempt.maxRetries,
								Math.round(attempt.delayMs / 100) / 10,
								fail,
								cancelled ? 1 : 0
							]
						}
					});
				}
				else if (isKind(n, "turn-error")) {
					const d = n.data;
					if (anchor !== null && d.time < anchor) continue;
					const s = rel(d.time);
					rows.push({
						step: EVT_STEP_BASE + d.seq,
						turn: Math.max(turn, 1),
						seq: d.seq,
						s,
						e: s,
						tools: [],
						rz: 0,
						rzTxt: "",
						v: "error",
						evt: "turnError",
						label: "✗",
						why: {
							k: "turnError",
							p: [d.message, d.code ?? ""]
						}
					});
					endByNode.set(Math.max(turn, 1), {
						kind: "error",
						s
					});
				} else if (isKind(n, "turn-max-tokens")) {
					const d = n.data;
					if (anchor !== null && d.time < anchor) continue;
					if (endByNode.get(d.turn)?.kind !== "error") endByNode.set(d.turn, {
						kind: "max-tokens",
						s: rel(d.time)
					});
				} else if (isKind(n, "turn-tail")) {
					const usage = n.data.tokenUsage;
					if (usage !== void 0) turnTokens.set(n.data.turn, {
						in: usage.uncachedInputTokens,
						out: usage.outputTokens,
						rz: usage.reasoningTokens ?? null
					});
					if (!endByNode.has(n.data.turn)) endByNode.set(n.data.turn, {
						kind: "completed",
						s: rel(n.data.time)
					});
				} else if (isKind(n, "user") || isKind(n, "steering")) {
					if (anchor !== null && n.data.time < anchor) continue;
					userMsgs.push({ s: rel(n.data.time) });
				} else if (isKind(n, "compaction")) {
					if (anchor !== null && n.data.time < anchor) continue;
					compaction.starts.push(rel(n.data.time));
					compaction.ends += 1;
					if (n.data.summary !== null) compaction.summaries += 1;
				} else if (isKind(n, "context")) {
					if (isTodoReminderSource(n.data.source)) todoReminders += 1;
				}
			}
			const turnEnds = [];
			const fromTimeline = /* @__PURE__ */ new Set();
			for (const t of snap.timeline.turnOrder) {
				const endEv = snap.timeline.turns.get(t)?.end;
				if (endEv === void 0) continue;
				turnEnds.push({
					turn: t,
					kind: endEv.data.reason.kind,
					s: rel(endEv.time)
				});
				fromTimeline.add(t);
			}
			for (const [t, e] of endByNode) if (!fromTimeline.has(t)) turnEnds.push({
				turn: t,
				...e
			});
			turnEnds.sort((a, b) => a.turn - b.turn);
			for (const { tool, row } of unanchored) {
				tool.s = Math.min(row.s, tool.e ?? row.s);
				settleToolSpan(tool);
			}
			for (const tool of settledTools) {
				tool.resFull = tool.res.slice(0, 5e3);
				tool.res = tool.res.slice(0, 380);
			}
			rows.sort((a, b) => a.s - b.s);
			const settled = [];
			for (const r of rows) {
				if (r === liveRow) continue;
				for (const t of r.tools) if (t.e !== null) settled.push(t);
			}
			markRetryClusters(settled);
			for (const r of rows) {
				if (r === liveRow) continue;
				if (r.evt !== void 0) continue;
				if (r.tools.length === 0) {
					r.v = "answer";
					r.why = { k: "noTools" };
					continue;
				}
				const sv = stepVerdict(r.tools.filter((t) => t.e !== null));
				if (sv !== null) {
					r.v = sv.v;
					if (sv.why !== void 0) r.why = sv.why;
					if (sv.why2 !== void 0) r.why2 = sv.why2;
				} else r.why = { k: "pendingTools" };
			}
			return {
				rows,
				liveRow,
				preWindow,
				turnTokens,
				turnEnds,
				userMsgs,
				compaction,
				todoReminders,
				byStep
			};
		}
		/**
		* Fold one child session into a single aggregated detour node: the node's
		* span is the child's activity span, its sub-bars are the child's judged
		* tool calls, and the verdict line names the child.
		* @param child - child roster row plus its conversation on the parent clock.
		* @param index - roster position, offset into the reserved child step range.
		* @returns the detour node, or null while the child has no usable rows.
		*/
		function childDetourNode(child, index, rel, nowMs) {
			if (child.conversation === null) return null;
			const { rows, liveRow } = scanRows(child.conversation, rel, nowMs);
			if (rows.length === 0) return null;
			const tools = rows.flatMap((r) => r.tools);
			const s = Math.min(...rows.map((r) => r.s));
			const e = Math.max(...rows.map((r) => r.e), child.running ? rel(nowMs) : 0);
			const rz = rows.reduce((n, r) => n + r.rz, 0);
			const rzTxt = rows.map((r) => r.rzTxt).filter((t) => t !== "").join(" ");
			const rzTok = rows.some((r) => r.rzTok != null) ? rows.reduce((n, r) => n + (r.rzTok ?? 0), 0) : null;
			const outTok = rows.some((r) => r.outTok != null) ? rows.reduce((n, r) => n + (r.outTok ?? 0), 0) : null;
			const inTok = rows.some((r) => r.inTok != null) ? rows.reduce((n, r) => n + (r.inTok ?? 0), 0) : null;
			const cacheTok = rows.some((r) => r.cacheTok != null) ? rows.reduce((n, r) => n + (r.cacheTok ?? 0), 0) : null;
			const settledRows = rows.filter((r) => r !== liveRow);
			const lastSettled = settledRows[settledRows.length - 1];
			const v = child.running ? "ok" : lastSettled?.v === "error" ? "error" : "ok";
			const state = child.running ? 1 : lastSettled?.v === "error" ? 2 : 0;
			const short = child.label.length > 12 ? `${child.label.slice(0, 12)}…` : child.label;
			return {
				step: CHILD_STEP_BASE + index,
				label: short,
				sub: true,
				s,
				e,
				tools,
				rz,
				rzTxt: rzTxt.slice(0, 240),
				rzTxtFull: rzTxt.slice(0, 2e3),
				...rzTok === null ? {} : { rzTok },
				...outTok === null ? {} : { outTok },
				...inTok === null ? {} : { inTok },
				...cacheTok === null ? {} : { cacheTok },
				v,
				why: {
					k: "child",
					p: [
						child.label,
						rows.length,
						tools.length,
						state
					]
				},
				...child.running ? { live: true } : {}
			};
		}
		/**
		* Convert the live session snapshot into maze data. Returns null while the
		* session has no usable conversation nodes yet.
		* @param snap - the current session's Chat target snapshot.
		* @param children - dsh subagent child sessions to fold in as detour nodes.
		* @param requests - the Trajectory target's assembled requests, the only
		* browser-side carrier of provider/model identity; omit and no model is reported.
		* @param opts - `now` (epoch ms; the view's one-second clock, so running branches
		* grow without a new snapshot) and `hostWindow` (the host's contextPressure
		* window for the current model — the same value as the host's own indicator).
		*/
		function snapshotToMazeData(snap, children = [], requests = [], opts = {}) {
			const nowMs = opts.now ?? Date.now();
			const nodes = orderedNodes(snap);
			const firstNode = nodes.length === 0 ? null : nodeTime(nodes[0]);
			const anchor = firstTurnStart(snap) ?? firstNode ?? Date.now();
			const rel = (t) => Math.max(0, Math.round((t - anchor) / 100) / 10);
			const { rows, preWindow, turnTokens, turnEnds, userMsgs, compaction, todoReminders, byStep } = scanRows(snap, rel, nowMs);
			if (rows.length === 0) return null;
			const main = [];
			const detours = [];
			let lastMain = null;
			for (const r of rows) if (r.v === "ok" || r.v === "answer") {
				main.push(r);
				lastMain = r;
			} else detours.push({
				...r,
				attach: lastMain?.step ?? 0
			});
			let childEnd = 0;
			let subHidden = 0;
			children.forEach((child, i) => {
				if (child.conversation === null) {
					subHidden += 1;
					return;
				}
				const lastT = lastActivityTime(child.conversation);
				if (!child.running && (lastT === null || lastT < anchor)) return;
				const node = childDetourNode(child, i, rel, nowMs);
				if (node === null) return;
				let attach = 0;
				let turn;
				for (const m of main) if (m.s <= node.s) {
					attach = m.step;
					turn = m.turn;
				} else break;
				let spawnSeq;
				let spawnS = -1;
				for (const r of rows) for (const t of r.tools) if (t.name.startsWith("subagent") && t.s <= node.s + 1 && t.s > spawnS) {
					spawnS = t.s;
					spawnSeq = r.seq;
					turn = r.turn;
				}
				detours.push({
					...node,
					attach,
					...turn === void 0 ? {} : { turn },
					...spawnSeq === void 0 ? {} : { seq: spawnSeq }
				});
				childEnd = Math.max(childEnd, node.e);
			});
			const toolsCount = rows.reduce((n, r) => n + r.tools.length, 0);
			const rzCount = rows.reduce((n, r) => n + r.rz, 0);
			const { rzTok, outTok, inTok } = laneTokens(rows, turnTokens);
			const T = Math.max(...rows.map((r) => r.e), childEnd, .1);
			let model = null;
			const perRequest = [];
			for (const request of requests) {
				const served = request;
				const named = served.providerMetadata?.model ?? served.provenance?.model ?? request.requestConfig?.model;
				if (named !== void 0 && named !== "") model = named;
				const loc = request;
				if (named !== void 0 && named !== "" && typeof loc.turn === "number" && typeof loc.step === "number" && loc.step > 0) {
					const row = byStep.get(`${String(loc.turn)}:${String(loc.step)}`);
					if (row !== void 0) perRequest.push({
						named,
						row
					});
				}
			}
			const hostWindow = typeof opts.hostWindow === "number" && Number.isFinite(opts.hostWindow) && opts.hostWindow > 0 ? opts.hostWindow : null;
			for (const { named, row } of perRequest) {
				const win = hostWindow !== null && named === model ? hostWindow : contextWindowFor(named);
				if (win !== null) row.ctxWin = win;
			}
			const lane = {
				key: "l1",
				model,
				preWindow,
				main,
				detours,
				turnEnds,
				userMsgs,
				compaction,
				todoReminders,
				...hostWindow === null ? {} : { ctxWindow: hostWindow },
				...subHidden > 0 ? { subHidden } : {},
				stats: {
					steps: rows.length,
					tools: toolsCount,
					rz: rzCount,
					rzTok,
					outTok,
					inTok,
					T,
					main: main.length,
					detours: detours.length
				}
			};
			return {
				Tmax: Math.max(T, 60),
				lanes: [lane]
			};
		}
		//#endregion
		//#region src/client/subagent-lanes.ts
		/**
		* Shallow equality of roster snapshots. An unchanged roster must not re-publish:
		* host 0.2.0 notifies the session list on ANY session's projection change, and a
		* fresh array there would make the maze recompute on every notification.
		*/
		function sameRoster(a, b) {
			if (a.length !== b.length) return false;
			for (let i = 0; i < a.length; i++) {
				const x = a[i], y = b[i];
				if (x.id !== y.id || x.label !== y.label || x.running !== y.running || x.conversation !== y.conversation) return false;
			}
			return true;
		}
		/** Catalog name first: on 0.1.5 an untitled child's displayTitle falls back to the workspace folder name. */
		function childLabel(id, entry, row) {
			return entry?.label ?? row?.displayTitle ?? id;
		}
		/** Observable child roster consumed by TraceLiveView via useSyncExternalStore. */
		var SubagentMazeSource = class {
			sessions;
			conversations;
			sessionId;
			#children = /* @__PURE__ */ new Map();
			#catalog = /* @__PURE__ */ new Map();
			#snapshot = [];
			#listeners = /* @__PURE__ */ new Set();
			#offList;
			#disposed = false;
			constructor(sessions, conversations, sessionId) {
				this.sessions = sessions;
				this.conversations = conversations;
				this.sessionId = sessionId;
				this.#offList = sessions.list.subscribe(() => {
					this.#sync();
				});
				const legacy = sessions;
				legacy.setSubagentCatalogOpen?.(sessionId, true);
				Promise.resolve(legacy.refreshSubagents?.(sessionId)).then(() => {
					this.#sync();
				}).catch(() => {});
				this.#sync();
			}
			getSnapshot = () => this.#snapshot;
			subscribe = (listener) => {
				this.#listeners.add(listener);
				return () => {
					this.#listeners.delete(listener);
				};
			};
			/** Passive roster: the catalog only supplies names (membership stays the session list). */
			setCatalog(entries) {
				this.#catalog = new Map((entries ?? []).map((entry) => [entry.id, entry]));
				this.#publish();
			}
			/** Idempotent: unsubscribes the list and every child projection. */
			dispose() {
				if (this.#disposed) return;
				this.#disposed = true;
				this.#offList();
				this.sessions.setSubagentCatalogOpen?.(this.sessionId, false);
				for (const child of this.#children.values()) this.#release(child);
				this.#children.clear();
				this.#listeners.clear();
				this.#snapshot = [];
			}
			#release(child) {
				child.released = true;
				child.off?.();
				child.off = null;
				child.offChat?.();
				child.offChat = null;
				child.chat = null;
			}
			#sync() {
				if (this.#disposed) return;
				const { byId } = this.sessions.list.getSnapshot();
				const wanted = /* @__PURE__ */ new Set();
				for (const row of Object.values(byId)) {
					const ephemeral = row.ephemeral;
					if (row.parentId === this.sessionId && row.origin === "subagent" && ephemeral !== true) wanted.add(row.id);
				}
				for (const [id, child] of this.#children) if (!wanted.has(id) || this.sessions.binding(id)?.session !== child.face) {
					this.#release(child);
					this.#children.delete(id);
				}
				for (const id of wanted) if (!this.#children.has(id)) this.#track(id);
				this.#publish();
			}
			/**
			* Follow one child passively.
			*
			* Deliberately does NOT open the child. Host 0.1.2 rejects a bare open() on a
			* subagent child ("subagent Sessions require their durable parent address"),
			* and the only supported way in — `sessions.openSubagent()` / the catalog
			* menu — is a NAVIGATION action: it sets the selected session, which would
			* yank the user out of the conversation they are watching the maze for. A
			* background roster must never do that.
			*
			* What remains is passive observation: the Conversation binding feeds off the
			* child's event window, so a child that is running streams into the maze
			* live. A child that finished before this view mounted has nothing in its
			* window and stays absent until the host offers a background history read.
			* @param id - child session id.
			*/
			#track(id) {
				const face = this.sessions.binding(id)?.session;
				if (face === void 0) return;
				const child = {
					face,
					off: null,
					chat: null,
					offChat: null,
					released: false
				};
				this.#children.set(id, child);
				child.off = face.subscribe(() => {
					this.#publish();
				});
				const chat = this.conversations.binding(id).target("chat");
				child.chat = chat;
				child.offChat = chat.subscribe(() => {
					this.#publish();
				});
				this.#publish();
			}
			#publish() {
				if (this.#disposed) return;
				const { byId } = this.sessions.list.getSnapshot();
				const next = [];
				for (const [id, child] of this.#children) {
					if (child.off === null) continue;
					const conversation = child.chat?.getSnapshot();
					if (conversation === void 0 || conversation.order.length === 0) continue;
					const row = byId[id];
					next.push({
						id,
						label: childLabel(id, this.#catalog.get(id), row),
						running: row?.running ?? false,
						conversation
					});
				}
				if (sameRoster(this.#snapshot, next)) return;
				this.#snapshot = next;
				for (const listener of [...this.#listeners]) try {
					listener();
				} catch (error) {
					console.error("[ui-trace-compare] subagent roster subscriber threw:", error);
				}
			}
		};
		/** Our reference source name, as the host's own views use `mainView` / `sidebarChat`. */
		const MAZE_RETAIN_SOURCE = "maze";
		/** True when the host can hold a child session for us (0.1.6-alpha.2+). */
		function hostCanRetain(sessions) {
			return typeof sessions?.retain === "function";
		}
		/** Module-level cache of settled children: survives tab switches, keyed by child session id. */
		const settledCache = /* @__PURE__ */ new Map();
		/** Whether the conversation's latest turn has a recorded end (its turn/end reached the window). */
		function lastTurnClosed(snap) {
			const order = snap.timeline.turnOrder;
			const lastTurn = order[order.length - 1];
			if (lastTurn === void 0) return false;
			const last = snap.timeline.turns.get(lastTurn);
			return last !== void 0 && last.end !== void 0;
		}
		/** Host contract: `binding.session.getSnapshot().openState`; 'error' means the open attempt failed (ready resolves anyway). */
		function openStateOf(binding) {
			const state = (binding?.session)?.getSnapshot?.()?.openState;
			return typeof state === "string" ? state : void 0;
		}
		/**
		* Roster that holds children itself (`sessions.retain`, source `maze`).
		* Rules (吴昊 2026-10-01 拍板): a running child is held until it settles; a
		* settled child is read once, released, and cached; at most MAX_LIVE_CHILDREN
		* children are expanded at once, the rest are counted as hidden; everything
		* is released on dispose (tab switch / session switch).
		*
		* Re-entrancy: the host publishes the new retention count to `sessions.list`
		* synchronously inside retain() and release(), and that list is what this
		* roster subscribes to — so every hold claims its slot before calling the
		* host, and #sync defers nested calls instead of running them.
		*/
		var RetainedSubagentRoster = class {
			sessions;
			conversations;
			sessionId;
			#held = /* @__PURE__ */ new Map();
			#settled = /* @__PURE__ */ new Map();
			/**
			* Children the host refused (retain threw, open failed, no mode) → whether the child was running
			* at the time. Not retried until the catalog changes — or, for a refusal seen while the child was
			* not running (possibly transient: descriptor not there yet), until it starts running.
			*/
			#failed = /* @__PURE__ */ new Map();
			#catalog = [];
			#catalogKey = "";
			#snapshot = [];
			#listeners = /* @__PURE__ */ new Set();
			#offList;
			#disposed = false;
			#syncing = false;
			#syncPending = false;
			#publishTimer = null;
			#cache;
			#settleGraceMs;
			#publishDelayMs;
			constructor(sessions, conversations, sessionId, options = {}) {
				this.sessions = sessions;
				this.conversations = conversations;
				this.sessionId = sessionId;
				this.#cache = options.cache ?? settledCache;
				this.#settleGraceMs = options.settleGraceMs ?? 3e3;
				this.#publishDelayMs = options.publishDelayMs ?? 250;
				this.#offList = sessions.list.subscribe(() => {
					this.#sync();
				});
			}
			getSnapshot = () => this.#snapshot;
			subscribe = (listener) => {
				this.#listeners.add(listener);
				return () => {
					this.#listeners.delete(listener);
				};
			};
			setCatalog(entries) {
				const list = [...entries ?? []];
				const key = list.map((e) => e.id).join("\n");
				if (key !== this.#catalogKey) {
					this.#catalogKey = key;
					this.#failed.clear();
				}
				this.#catalog = list;
				this.#sync();
			}
			dispose() {
				if (this.#disposed) return;
				this.#disposed = true;
				this.#offList();
				if (this.#publishTimer !== null) {
					clearTimeout(this.#publishTimer);
					this.#publishTimer = null;
				}
				const held = [...this.#held.values()];
				this.#held.clear();
				for (const child of held) this.#release(child);
				this.#listeners.clear();
				this.#snapshot = [];
			}
			#release(child) {
				if (child.released) return;
				child.released = true;
				if (child.graceTimer !== null) {
					clearTimeout(child.graceTimer);
					child.graceTimer = null;
				}
				child.offChat?.();
				child.offChat = null;
				child.chat = null;
				try {
					child.ref?.release();
				} catch (error) {
					console.error("[dsh-maze] releasing a child session threw:", error);
				}
			}
			#isRunning(id) {
				return this.sessions.list.getSnapshot().byId[id]?.running === true;
			}
			/** Re-entrancy guard around #syncOnce: nested notifications (from retain/release) run once afterwards. */
			#sync() {
				if (this.#disposed) return;
				if (this.#syncing) {
					this.#syncPending = true;
					return;
				}
				this.#syncing = true;
				try {
					this.#syncOnce();
				} finally {
					this.#syncing = false;
				}
				if (this.#syncPending) {
					this.#syncPending = false;
					this.#sync();
				}
			}
			/** Decide which catalog children to hold, hold/release accordingly, settle what finished, then publish. */
			#syncOnce() {
				const wanted = /* @__PURE__ */ new Set();
				let expanded = 0;
				for (const entry of this.#catalog) {
					const id = entry.id;
					const running = this.#isRunning(id);
					const failedWhileRunning = this.#failed.get(id);
					if (failedWhileRunning !== void 0) if (running && !failedWhileRunning) this.#failed.delete(id);
					else continue;
					if (!running && !this.#held.has(id) && (this.#settled.has(id) || this.#cache.has(id))) {
						if (!this.#settled.has(id)) this.#settled.set(id, this.#cache.get(id));
						continue;
					}
					if (expanded >= 8) continue;
					expanded += 1;
					wanted.add(id);
				}
				for (const [id, child] of [...this.#held]) if (!wanted.has(id)) {
					this.#held.delete(id);
					this.#release(child);
				}
				for (const entry of this.#catalog) if (wanted.has(entry.id) && !this.#held.has(entry.id)) this.#hold(entry);
				for (const id of [...this.#held.keys()]) this.#settleIfDone(id);
				this.#publish();
			}
			#hold(entry) {
				const api = this.sessions;
				if (typeof api.retain !== "function") return;
				if (typeof entry.mode !== "string") {
					this.#failed.set(entry.id, this.#isRunning(entry.id));
					return;
				}
				const child = {
					ref: null,
					chat: null,
					offChat: null,
					released: false,
					stoppedAt: null,
					graceTimer: null
				};
				this.#held.set(entry.id, child);
				let ref;
				try {
					ref = api.retain({
						parentSessionId: this.sessionId,
						childSessionId: entry.id,
						mode: entry.mode
					}, { source: MAZE_RETAIN_SOURCE });
				} catch (error) {
					console.error("[dsh-maze] could not hold child session", entry.id, error);
					this.#held.delete(entry.id);
					this.#failed.set(entry.id, this.#isRunning(entry.id));
					return;
				}
				if (child.released || this.#disposed) {
					try {
						ref.release();
					} catch (error) {
						console.error("[dsh-maze] releasing a child session threw:", error);
					}
					return;
				}
				child.ref = ref;
				ref.ready.then(() => {
					if (child.released || this.#disposed) return;
					if (openStateOf(ref.binding) === "error") {
						this.#drop(entry.id, child);
						return;
					}
					try {
						const chat = this.conversations.binding(ref.binding).target("chat");
						child.chat = chat;
						const off = chat.subscribe(() => {
							this.#onChildChange(entry.id);
						});
						child.offChat = off;
						if (child.released) {
							off();
							child.offChat = null;
						}
					} catch (error) {
						console.error("[dsh-maze] could not follow child conversation", entry.id, error);
						this.#drop(entry.id, child);
						return;
					}
					this.#onChildChange(entry.id);
				}).catch(() => {
					if (!child.released && !this.#disposed) this.#drop(entry.id, child);
				});
			}
			/** Give up on a child the host refused: release it, remember the refusal, publish. */
			#drop(id, child) {
				this.#failed.set(id, this.#isRunning(id));
				this.#held.delete(id);
				this.#release(child);
				this.#publish();
			}
			/**
			* A held child that is no longer running: cache it and release the hold — but only once its
			* conversation shows the last turn closed. The list's running flag flips synchronously on the
			* host while the follow stream delivers the last events later; settling on the flip alone would
			* cache a truncated conversation for good. A grace period bounds the wait.
			*/
			#settleIfDone(id, now = Date.now()) {
				const child = this.#held.get(id);
				if (child === void 0 || child.released) return;
				if (this.#isRunning(id)) {
					child.stoppedAt = null;
					if (child.graceTimer !== null) {
						clearTimeout(child.graceTimer);
						child.graceTimer = null;
					}
					return;
				}
				const conversation = child.chat?.getSnapshot();
				if (conversation === void 0 || conversation.order.length === 0) return;
				if (!lastTurnClosed(conversation)) {
					if (child.stoppedAt === null) child.stoppedAt = now;
					const waited = now - child.stoppedAt;
					if (waited < this.#settleGraceMs) {
						if (child.graceTimer === null) child.graceTimer = setTimeout(() => {
							child.graceTimer = null;
							this.#onChildChange(id);
						}, this.#settleGraceMs - waited);
						return;
					}
				}
				const entry = this.#catalog.find((e) => e.id === id);
				const row = this.sessions.list.getSnapshot().byId[id];
				const settled = {
					label: childLabel(id, entry, row),
					conversation
				};
				this.#settled.set(id, settled);
				this.#cache.set(id, settled);
				this.#held.delete(id);
				this.#release(child);
			}
			/** A held child's conversation changed (or its hold just became ready, or its grace period ended). */
			#onChildChange(id) {
				if (this.#disposed) return;
				this.#settleIfDone(id);
				this.#schedulePublish();
			}
			/** Streaming children change their conversation per chunk: coalesce those publishes. */
			#schedulePublish() {
				if (this.#publishDelayMs <= 0) {
					this.#publish();
					return;
				}
				if (this.#publishTimer !== null) return;
				this.#publishTimer = setTimeout(() => {
					this.#publishTimer = null;
					this.#publish();
				}, this.#publishDelayMs);
			}
			#publish() {
				if (this.#disposed) return;
				const { byId } = this.sessions.list.getSnapshot();
				const next = [];
				let expanded = 0;
				for (const entry of this.#catalog) {
					const id = entry.id;
					if (this.#failed.has(id)) continue;
					const running = this.#isRunning(id);
					const row = byId[id];
					const label = childLabel(id, entry, row);
					const held = this.#held.get(id);
					const cached = this.#settled.get(id);
					if (held !== void 0) {
						expanded += 1;
						const live = held.chat?.getSnapshot();
						const shown = live !== void 0 && live.order.length > 0 ? live : cached?.conversation;
						if (shown === void 0) continue;
						next.push({
							id,
							label,
							running,
							conversation: shown
						});
						continue;
					}
					if (cached !== void 0 && !running) {
						next.push({
							id,
							label: cached.label,
							running: false,
							conversation: cached.conversation
						});
						continue;
					}
					if (expanded >= 8) next.push({
						id,
						label,
						running,
						conversation: null
					});
				}
				if (sameRoster(this.#snapshot, next)) return;
				this.#snapshot = next;
				for (const listener of [...this.#listeners]) try {
					listener();
				} catch (error) {
					console.error("[dsh-maze] subagent roster subscriber threw:", error);
				}
			}
		};
		/** Pick the roster implementation the host supports. */
		function createSubagentRoster(sessions, conversations, sessionId) {
			return hostCanRetain(sessions) ? new RetainedSubagentRoster(sessions, conversations, sessionId) : new SubagentMazeSource(sessions, conversations, sessionId);
		}
		//#endregion
		//#region \0dsh-css:C:\Users\xmw19\Documents\DSH\_work\repos\dsh-maze\src\client\TraceLiveView.module.css.mjs
		const css = "._3u-M_G_frame{flex-direction:column;height:100%;display:flex}._3u-M_G_iframe{background:#f2f4f8;border:0;flex:1}body[data-ds-dark-theme] ._3u-M_G_iframe{background:#0d1219}._3u-M_G_empty{color:#7a869e;justify-content:center;align-items:center;height:100%;font-size:13px;display:flex}";
		const tagId = "dsh-maze/TraceLiveView.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-maze";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var TraceLiveView_module_css_default = {
			"frame": "_3u-M_G_frame",
			"iframe": "_3u-M_G_iframe",
			"empty": "_3u-M_G_empty"
		};
		//#endregion
		//#region src/client/TraceLiveView.tsx
		/** How long the jump keeps polling for the target chat row before giving up (chat may still be rendering). */
		const JUMP_SEEK_TRIES = 40;
		const JUMP_SEEK_INTERVAL_MS = 100;
		/**
		* Switch this conversation column to the Chat view and reveal the step's row.
		* DOM-routed on purpose: the per-session chat store (view/inspect) is private
		* to ui-conversation's apply scope, so the plugin drives the visible controls
		* instead — the first `role=tab` button is the Chat tab (order 0), tool rows
		* carry `data-chat-call-id`, and a turn's closing assistant message carries
		* `id="dsh-message-<seq>"`. Works unchanged against stock dsh (rc.6). Rows
		* older than the chat's loaded window are not found; the jump then degrades
		* to the view switch alone.
		*/
		function jumpToChat(frame, msg) {
			const scrollport = frame.closest("[data-conversation-scroll]");
			if (scrollport === null) return;
			const column = scrollport.parentElement;
			if (column === null) return;
			const chatTab = column.querySelector("[role=\"tablist\"] [role=\"tab\"]");
			if (chatTab instanceof HTMLElement) chatTab.click();
			const selector = msg.callId !== void 0 ? `[data-chat-call-id="${CSS.escape(msg.callId)}"]` : msg.seq !== void 0 ? `[id="dsh-message-${String(msg.seq)}"]` : null;
			if (selector === null) return;
			let tries = 0;
			const seek = () => {
				const target = scrollport.querySelector(selector);
				if (target instanceof HTMLElement) {
					target.scrollIntoView({
						block: "center",
						behavior: "smooth"
					});
					target.animate([{ boxShadow: "0 0 0 3px rgba(45, 106, 143, 0.75)" }, { boxShadow: "0 0 0 3px rgba(45, 106, 143, 0)" }], {
						duration: 1800,
						easing: "ease-out"
					});
					return;
				}
				tries += 1;
				if (tries < JUMP_SEEK_TRIES) setTimeout(seek, JUMP_SEEK_INTERVAL_MS);
			};
			seek();
		}
		/** Stable stand-ins while the roster is not built yet (first render, or between session switches). */
		const NO_CHILDREN = [];
		const noRosterSubscribe = () => () => {};
		const noChildren = () => NO_CHILDREN;
		/**
		* Live maze view: a per-session conversation tab that mirrors the current
		* session's execution as a growing exploration maze. Subscribes to the
		* conversation snapshot (real-time) and pushes converted payloads into the
		* shared maze page inside an isolated iframe. The page's detail panel posts
		* trace-jump messages back; this component answers them by switching the
		* column to the Chat view and revealing the step's row.
		*/
		function TraceLiveView({ useChat, useTrajectory, sessionId, sessions, conversations, locale, t, useProjection }) {
			const snapshot = useChat((s) => s);
			const requests = useTrajectory((s) => s.requests);
			const [source, setSource] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				const roster = createSubagentRoster(sessions, conversations, sessionId);
				setSource(roster);
				return () => {
					roster.dispose();
				};
			}, [
				sessions,
				conversations,
				sessionId
			]);
			const children = (0, react.useSyncExternalStore)(source?.subscribe ?? noRosterSubscribe, source?.getSnapshot ?? noChildren);
			const catalogRaw = useProjection("subagentCatalog");
			const catalog = (0, react.useMemo)(() => {
				if (!Array.isArray(catalogRaw)) return void 0;
				const out = [];
				for (const item of catalogRaw) {
					if (item === null || typeof item !== "object") continue;
					const e = item;
					if (typeof e.id !== "string") continue;
					out.push({
						id: e.id,
						...typeof e.createdAt === "number" ? { createdAt: e.createdAt } : {},
						...typeof e.mode === "string" ? { mode: e.mode } : {},
						...typeof e.label === "string" ? { label: e.label } : {}
					});
				}
				return out;
			}, [catalogRaw]);
			(0, react.useEffect)(() => {
				source?.setCatalog(catalog);
			}, [source, catalog]);
			const hostWindow = ((v) => {
				if (v === null || typeof v !== "object") return void 0;
				const w = v.contextWindow;
				return typeof w === "number" && Number.isFinite(w) && w > 0 ? w : void 0;
			})(useProjection("contextPressure"));
			const hostModel = ((v) => {
				if (v === null || typeof v !== "object") return null;
				const m = v.model;
				return typeof m === "string" && m !== "" ? m : null;
			})(useProjection("modelIdentity"));
			const [now, setNow] = (0, react.useState)(() => Date.now());
			const data = (0, react.useMemo)(() => {
				const d = snapshotToMazeData(snapshot, children, requests, {
					now,
					...hostWindow === void 0 ? {} : { hostWindow }
				});
				const lane = d?.lanes[0];
				if (lane !== void 0 && lane.model === null && hostModel !== null) lane.model = hostModel;
				return d;
			}, [
				snapshot,
				children,
				requests,
				hostModel,
				now,
				hostWindow
			]);
			const anyLive = data !== null && data.lanes.some((l) => l.main.some((n) => n.live) || l.detours.some((n) => n.live));
			(0, react.useEffect)(() => {
				if (!anyLive) return;
				setNow(Date.now());
				const tick = () => {
					if (typeof document === "undefined" || !document.hidden) setNow(Date.now());
				};
				const id = setInterval(tick, 1e3);
				return () => {
					clearInterval(id);
				};
			}, [anyLive]);
			const iframeRef = (0, react.useRef)(null);
			const dataRef = (0, react.useRef)(null);
			dataRef.current = data;
			const srcDoc = (0, react.useMemo)(() => themedMazeHtml(MAZE_PAGE_HTML), []);
			(0, react.useEffect)(() => {
				const frame = iframeRef.current;
				if (frame !== null && data !== null) frame.contentWindow?.postMessage({
					kind: "trace-maze",
					data
				}, "*");
			}, [data]);
			const onLoad = () => {
				const frame = iframeRef.current;
				postThemeTo(frame);
				postLocaleTo(frame, locale);
				const payload = dataRef.current;
				if (frame !== null && payload !== null) frame.contentWindow?.postMessage({
					kind: "trace-maze",
					data: payload
				}, "*");
			};
			(0, react.useEffect)(() => watchHostTheme(() => {
				postThemeTo(iframeRef.current);
			}), []);
			(0, react.useEffect)(() => {
				postLocaleTo(iframeRef.current, locale);
				return locale.subscribe(() => {
					postLocaleTo(iframeRef.current, locale);
				});
			}, [locale]);
			(0, react.useEffect)(() => {
				const onMessage = (event) => {
					const frame = iframeRef.current;
					if (frame === null || event.source !== frame.contentWindow) return;
					const msg = event.data;
					if (msg === null || msg.kind !== "trace-jump") return;
					jumpToChat(frame, msg);
				};
				window.addEventListener("message", onMessage);
				return () => {
					window.removeEventListener("message", onMessage);
				};
			}, []);
			if (data === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: TraceLiveView_module_css_default.empty,
				children: t("live.empty")
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: TraceLiveView_module_css_default.frame,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("iframe", {
					ref: iframeRef,
					title: "trace-live",
					className: TraceLiveView_module_css_default.iframe,
					srcDoc,
					sandbox: "allow-scripts allow-modals allow-downloads",
					onLoad
				})
			});
		}
		//#endregion
		//#region src/client/locales.ts
		/** `traceCompare` namespace dictionaries. */
		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"trigger": "执行迷宫",
			"trigger.open": "打开执行迷宫",
			"trigger.close": "关闭执行迷宫",
			"title": "执行迷宫",
			"subtitle": "上传 session log，看模型真实的执行路径与分析",
			"view.live": "实时迷宫",
			"surface.close": "关闭（Esc）",
			"live.empty": "会话还没有可可视化的执行轨迹",
			"settings.sidebarEntry": "侧边栏入口",
			"settings.sidebarEntry.hint": "在侧边栏底部显示「执行迷宫」入口。关闭后「实时迷宫」页签不受影响。此开关按浏览器保存。"
		};
		/** English dictionary, checked complete against the zh key set. */
		const en = {
			"trigger": "Maze",
			"trigger.open": "Open Maze",
			"trigger.close": "Close Maze",
			"title": "Maze",
			"subtitle": "Upload session logs to see how the agent really worked, with analysis",
			"view.live": "Live Maze",
			"surface.close": "Close (Esc)",
			"live.empty": "No execution trace to visualize in this session yet",
			"settings.sidebarEntry": "Sidebar entry",
			"settings.sidebarEntry.hint": "Show the Maze entry at the bottom of the sidebar. The Live Maze tab is not affected. Saved per browser."
		};
		//#endregion
		//#region src/client/store.ts
		/** Shared transient visibility state for the trigger and center surface. */
		/**
		* Create one Trace Compare viewing-store handle for an apply lifetime.
		* @returns the root-scoped handle shared by both slot entries.
		*/
		function createTraceCompareViewStore() {
			return (0, _deepseek_ai_dsh_client_store.defineStore)({
				init: () => ({ open: false }),
				actions: {
					toggle: (draft) => {
						draft.open = !draft.open;
					},
					close: (draft) => {
						draft.open = false;
					}
				}
			});
		}
		//#endregion
		//#region src/client/index.ts
		/**
		* Trace Compare browser plugin: sidebar footer trigger plus center-column
		* surface hosting the self-contained maze upload page.
		*/
		const NS = "traceCompare";
		/** Required services for slot composition, the subagent child roster, per-session Conversation assembly, and localized copy. */
		const inject = [
			"slots",
			"locale",
			"sessions",
			"uiConversation"
		];
		/** Mount the trigger, center surface, and live per-session view with one apply-scoped viewing store. */
		async function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "ui-trace-compare: dictionaries");
			const t = ctx.locale.bind(NS);
			const viewStore = createTraceCompareViewStore();
			const mountSidebarEntry = () => ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
				name: "sidebar.footer.action",
				id: "trace-compare",
				order: 10,
				locale: NS,
				store: viewStore
			}, TraceCompareTrigger));
			let disposeSidebarEntry = getMazeSettings().sidebarEntry ? mountSidebarEntry() : void 0;
			ctx.effect(() => subscribeMazeSettings(() => {
				const wanted = getMazeSettings().sidebarEntry;
				if (wanted && disposeSidebarEntry === void 0) disposeSidebarEntry = mountSidebarEntry();
				else if (!wanted && disposeSidebarEntry !== void 0) {
					const dispose = disposeSidebarEntry;
					disposeSidebarEntry = void 0;
					dispose();
				}
			}), "ui-trace-compare: sidebar entry switch");
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "dsh-maze",
				order: 50,
				locale: NS,
				label: () => t("title")
			}, MazeSettingsSection));
			const BoundTraceCompareSurface = (props) => (0, react.createElement)(TraceCompareSurface, {
				...props,
				locale: ctx.locale
			});
			ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: "trace-compare",
				order: 10,
				locale: NS,
				store: viewStore
			}, BoundTraceCompareSurface));
			const BoundTraceLiveView = (props) => (0, react.createElement)(TraceLiveView, {
				...props,
				sessions: ctx.sessions,
				conversations: ctx.uiConversation,
				locale: ctx.locale
			});
			ctx.slots.inject("conversation.view", () => ctx.slots.register({
				name: "conversation.view",
				id: "trace-live",
				order: 20,
				locale: NS,
				label: () => t("view.live")
			}, BoundTraceLiveView));
			return async () => {};
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map