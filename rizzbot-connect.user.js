// ==UserScript==
// @name         RizzBot Connect
// @namespace    https://rizzbotproject.vercel.app
// @version      1.39.0
// @author       rizzbotdev
// @description  Bring girls into RizzBot from the sites you use in your browser. Google Messages for web: a texting chat you link to a girl gets her drafts inside the chat, with a Send that goes through the page's own field, and syncs to RizzBot by itself; every other chat gets nothing. Reads only what the page shows; never sends Google a request of its own. Instagram: add her from her profile, with your chat; her chat then syncs by itself, and her drafts sit inside the chat with a Send that goes through Instagram's own field. Draft replies to the story or post you are looking at. Reads only what you can see; never likes, follows or opens a story for you. Tinder: a ring on every match's photo that follows her state in RizzBot, chats synced by themselves, one-press import of her whole profile, and her drafts inside the chat with a Send that goes through Tinder's own field. Never sends Tinder a request of its own.
// @license      UNLICENSED
// @icon         https://rizzbotproject.vercel.app/icon.png
// @homepageURL  https://github.com/rizzbotdev/rizzbot-connect
// @supportURL   https://github.com/rizzbotdev/rizzbot-connect/issues
// @downloadURL  https://github.com/rizzbotdev/rizzbot-connect/releases/latest/download/rizzbot-connect.user.js
// @updateURL    https://github.com/rizzbotdev/rizzbot-connect/releases/latest/download/rizzbot-connect.meta.js
// @include      /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/recorder\/connect/
// @match        https://messages.google.com/web/*
// @match        https://www.instagram.com/*
// @match        https://tinder.com/*
// @match        https://rizzbotproject.vercel.app/recorder/connect*
// @sandbox      raw
// @connect      rizzbotproject.vercel.app
// @connect      localhost
// @connect      127.0.0.1
// @grant        GM_deleteValue
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_openInTab
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        GM_unregisterMenuCommand
// @grant        GM_xmlhttpRequest
// @inject-into  page
// @run-at       document-start
// @noframes
// ==/UserScript==

(function() {
	"use strict";
	var __defProp = Object.defineProperty;
	var __exportAll = (all, no_symbols) => {
		let target = {};
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
		if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
		return target;
	};
	var _GM_deleteValue = (() => typeof GM_deleteValue != "undefined" ? GM_deleteValue : void 0)();
	var _GM_getValue = (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
	var _GM_info = (() => typeof GM_info != "undefined" ? GM_info : void 0)();
	var _GM_openInTab = (() => typeof GM_openInTab != "undefined" ? GM_openInTab : void 0)();
	var _GM_registerMenuCommand = (() => typeof GM_registerMenuCommand != "undefined" ? GM_registerMenuCommand : void 0)();
	var _GM_setValue = (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
	var _GM_unregisterMenuCommand = (() => typeof GM_unregisterMenuCommand != "undefined" ? GM_unregisterMenuCommand : void 0)();
	var _GM_xmlhttpRequest = (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
	var _unsafeWindow = (() => typeof unsafeWindow != "undefined" ? unsafeWindow : void 0)();
	var SILENT_MS = 5e3;
	var RAW = new WeakMap();
	function registerScoped(scoped, whole) {
		RAW.set(scoped, whole);
	}
	function rawHost(host) {
		return RAW.get(host) ?? host;
	}
	var IS_EXT = typeof __RBC_EXT__ !== "undefined" && __RBC_EXT__;
	var DEV_SERVERS = !IS_EXT || typeof __RBC_DEV__ !== "undefined" && __RBC_DEV__;
	var ONLY_HIS = IS_EXT;
	var VOICE_BY_ITSELF = !IS_EXT;
	var HOW_TO_UPDATE = IS_EXT ? "Your browser's extensions page, RizzBot Connect, check for updates" : "Tampermonkey, Utilities, Check for userscript updates";
	var TEST_BUILD = typeof __RBC_TEST__ !== "undefined" && __RBC_TEST__;
	var jsonParse = JSON.parse;
	var jsonStringify = JSON.stringify;
	var apply = Reflect.apply;
	var ownKeys = Reflect.ownKeys;
	var isArray = Array.isArray;
	var SHADOW = TEST_BUILD ? "open" : "closed";
	var attachShadow = typeof Element !== "undefined" ? Element.prototype.attachShadow : void 0;
	var parseJson = (text) => apply(jsonParse, JSON, [text]);
	var stringifyJson = (value) => apply(jsonStringify, JSON, [value]);
	function signatureOf(v, depth = 0) {
		if (depth > 20) return "~";
		if (v === null) return "null";
		const t = typeof v;
		if (t === "undefined") return "u";
		if (t === "function") return "f";
		if (t === "string") return `s${v.length}:${v}`;
		if (t === "number" || t === "boolean" || t === "bigint") return `${t[0]}${v}`;
		if (t !== "object") return "?";
		if (isArray(v)) {
			let out = "[";
			for (let i = 0; i < v.length; i++) out += `${signatureOf(v[i], depth + 1)},`;
			return `${out}]`;
		}
		let out = "{";
		for (const k of ownKeys(v)) {
			if (typeof k !== "string") continue;
			const x = v[k];
			if (x === void 0) continue;
			out += `${k.length}:${k}=${signatureOf(x, depth + 1)};`;
		}
		return `${out}}`;
	}
	function closedShadow(el) {
		return attachShadow ? apply(attachShadow, el, [{ mode: SHADOW }]) : el.attachShadow({ mode: SHADOW });
	}
	function isTokenShape(t) {
		if (typeof t !== "string" || t.length !== 68) return false;
		if (t[0] !== "r" || t[1] !== "z" || t[2] !== "r" || t[3] !== "_") return false;
		for (let i = 4; i < 68; i++) {
			const c = t[i];
			if (!(c >= "0" && c <= "9" || c >= "a" && c <= "f")) return false;
		}
		return true;
	}
	var PRODUCTION_ORIGIN = typeof __RBC_ORIGIN__ !== "undefined" ? __RBC_ORIGIN__ : { origin: "https://rizzbotproject.vercel.app" }.origin;
	function isAllowedOrigin(origin) {
		return origin === PRODUCTION_ORIGIN || DEV_SERVERS && /^http:\/\/(localhost|127\.0\.0\.1)(:\d{2,5})?$/.test(origin);
	}
	var ORIGIN_KEY = "origin";
	var CONNECTIONS_KEY = "connections";
	function currentOrigin(host) {
		const o = rawHost(host).get(ORIGIN_KEY, PRODUCTION_ORIGIN);
		return isAllowedOrigin(o) ? o : PRODUCTION_ORIGIN;
	}
	function setOrigin(host, origin) {
		const o = origin.trim().replace(/\/+$/, "");
		if (!isAllowedOrigin(o)) return false;
		rawHost(host).set(ORIGIN_KEY, o);
		return true;
	}
	function all(host) {
		const v = rawHost(host).get(CONNECTIONS_KEY, {});
		return v && typeof v === "object" ? v : {};
	}
	function connectionFor(host, origin) {
		const c = all(host)[origin];
		return c && isTokenShape(c.token) ? c : null;
	}
	function saveConnection(host, origin, c) {
		rawHost(host).set(CONNECTIONS_KEY, {
			...all(host),
			[origin]: c
		});
	}
	function clearConnection(host, origin) {
		const next = { ...all(host) };
		delete next[origin];
		rawHost(host).set(CONNECTIONS_KEY, next);
	}
	function browserLabel(ua) {
		const browser = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "a browser";
		const os = /Windows/.test(ua) ? "Windows" : /Mac OS X/.test(ua) ? "Mac" : /Android/.test(ua) ? "Android" : /Linux/.test(ua) ? "Linux" : /iPhone|iPad/.test(ua) ? "iOS" : "";
		return os ? `${browser} on ${os}` : browser;
	}
	var ApiError = class extends Error {
		status;
		body;
		constructor(message, status, body) {
			super(message);
			this.status = status;
			this.body = body;
			this.name = "ApiError";
		}
	};
	var NotConnectedError = class extends Error {
		constructor() {
			super("RizzBot Connect is not connected to your account yet.");
			this.name = "NotConnectedError";
		}
	};
	function parse(text) {
		try {
			const v = parseJson(text);
			return v && typeof v === "object" && !Array.isArray(v) ? v : null;
		} catch {
			return null;
		}
	}
	var RELOAD = "RizzBot Connect was updated or turned off. Reload this page.";
	function messageFor(status, body, origin) {
		const own = typeof body?.error === "string" && body.error.trim() ? body.error.trim() : null;
		if (status === 0) return `Could not reach RizzBot at ${origin}. Check your connection and try again.`;
		if (status === 401) return "RizzBot Connect was disconnected from your account. Connect it again.";
		if (own) return own;
		if (status === 413) return "That was too big for RizzBot to take in one go.";
		if (status === 429) return "RizzBot asked to slow down. Wait a minute and try again.";
		if (status >= 500) return `RizzBot had a problem (${status}). Try again in a minute.`;
		return `RizzBot answered ${status}.`;
	}
	function createApi(host, origin = currentOrigin(host)) {
		async function send(method, path, body, token, timeoutMs, extra) {
			const own = {};
			for (const [k, v] of Object.entries(extra ?? {})) {
				const name = k.toLowerCase();
				if (typeof v === "string" && /^[a-z0-9-]+$/.test(name) && ![
					"accept",
					"content-type",
					"authorization",
					"cookie"
				].includes(name)) own[name] = v;
			}
			const headers = {
				...own,
				accept: "application/json",
				...body !== void 0 ? { "content-type": "application/json" } : {},
				...token ? { authorization: `Bearer ${token}` } : {}
			};
			const r = await host.request({
				method,
				url: origin + path,
				headers,
				...body !== void 0 ? { body: stringifyJson(body) } : {},
				timeoutMs
			});
			const json = parse(r.text);
			if (r.status >= 200 && r.status < 300) {
				if (!json || typeof json !== "object") throw new ApiError(`RizzBot at ${origin} answered something unexpected. Try again in a minute.`, r.status, null);
				return json;
			}
			if (r.status === 401 && token && connectionFor(host, origin)?.token === token) clearConnection(host, origin);
			throw new ApiError(r.status === 0 && r.text === "page is old" ? RELOAD : messageFor(r.status, json, origin), r.status, json);
		}
		return {
			origin,
			connected: () => connectionFor(host, origin) !== null,
			connection: () => connectionFor(host, origin)?.connectedAt ?? null,
			call: (method, path, body, timeoutMs = 9e4, extra) => {
				const c = connectionFor(host, origin);
				if (!c) return Promise.reject(new NotConnectedError());
				return send(method, path, body, c.token, timeoutMs, extra);
			},
			callAnonymous: (method, path, body) => send(method, path, body, null, 3e4)
		};
	}
	var MSG = {
		ping: "rizzbot-connect:ping",
		hello: "rizzbot-connect:hello",
		code: "rizzbot-connect:code",
		done: "rizzbot-connect:done",
		error: "rizzbot-connect:error"
	};
	function connectUrl(origin, ua) {
		return `${origin}/recorder/connect?app=connect${IS_EXT ? "" : `&pc=${encodeURIComponent(browserLabel(ua))}`}`;
	}
	function isConnectPage(loc) {
		return isAllowedOrigin(loc.origin) && /^\/recorder\/connect\/?$/.test(loc.pathname) && new URLSearchParams(loc.search).get("app") === "connect";
	}
	function openConnect(host, ua) {
		host.openTab(connectUrl(currentOrigin(host), ua));
	}
	function runConnectPage(host, win) {
		const origin = win.location.origin;
		if (!isConnectPage(win.location)) return;
		const say = (type, data) => win.postMessage({
			type,
			...data
		}, origin);
		const hello = () => say(MSG.hello, { version: host.version });
		let busy = false;
		win.addEventListener("message", async (e) => {
			if (e.source !== win || e.origin !== origin) return;
			const d = e.data;
			if (d?.type === MSG.ping) return hello();
			if (!d || d.type !== MSG.code || typeof d.code !== "string" || busy) return;
			busy = true;
			try {
				if (origin !== PRODUCTION_ORIGIN && currentOrigin(host) !== origin) throw new Error(`This is a dev server. In the Tampermonkey menu, choose Which RizzBot site, enter ${origin}, then press Connect again.`);
				const r = await createApi(host, origin).callAnonymous("POST", "/api/recorder/redeem", { code: d.code });
				if (!isTokenShape(r.token)) throw new Error("RizzBot did not answer. Press Connect again.");
				const email = typeof r.email === "string" ? r.email : null;
				saveConnection(host, origin, {
					token: r.token,
					email,
					connectedAt: new Date().toISOString()
				});
				setOrigin(host, origin);
				say(MSG.done, { email });
			} catch (err) {
				say(MSG.error, { message: err instanceof Error ? err.message : "Could not connect." });
			} finally {
				busy = false;
			}
		});
		hello();
	}
	var gmHost = {
		get: (key, fallback) => _GM_getValue(key, fallback),
		set: (key, value) => _GM_setValue(key, value),
		del: (key) => _GM_deleteValue(key),
		request: (req) => new Promise((resolve) => {
			const timeout = req.timeoutMs ?? 6e4;
			setTimeout(() => resolve({
				status: 0,
				text: "timeout"
			}), timeout + SILENT_MS);
			_GM_xmlhttpRequest({
				method: req.method,
				url: req.url,
				headers: req.headers ?? {},
				...req.body !== void 0 ? { data: req.body } : {},
				timeout,
				anonymous: true,
				onload: (r) => resolve({
					status: r.status,
					text: typeof r.responseText === "string" ? r.responseText : ""
				}),
				onerror: () => resolve({
					status: 0,
					text: ""
				}),
				ontimeout: () => resolve({
					status: 0,
					text: "timeout"
				}),
				onabort: () => resolve({
					status: 0,
					text: "aborted"
				})
			});
		}),
		openTab: (url) => {
			_GM_openInTab(url, {
				active: true,
				insert: true
			});
		},
		menu: (label, fn) => _GM_registerMenuCommand(label, fn),
		unmenu: (id) => {
			if (typeof _GM_unregisterMenuCommand === "function" && id !== void 0 && id !== null) _GM_unregisterMenuCommand(id);
		},
		version: _GM_info?.script?.version ?? "dev"
	};
	var ASK = "rizzbot-connect:here?";
	var YES = "rizzbot-connect:here";
	function anotherIsHere(win) {
		let there = false;
		const heard = () => {
			there = true;
		};
		win.addEventListener(YES, heard);
		win.dispatchEvent(new win.Event(ASK));
		win.removeEventListener(YES, heard);
		if (there) return true;
		win.addEventListener(ASK, () => {
			win.dispatchEvent(new win.Event(YES));
		});
		return false;
	}
	var HostScopeError = class extends Error {
		constructor(message) {
			super(message);
			this.name = "HostScopeError";
		}
	};
	function scopeHost(host, prefix) {
		const check = (key) => {
			if (typeof key !== "string" || !key.startsWith(prefix)) throw new HostScopeError(`storage key "${String(key)}" must start with "${prefix}"`);
		};
		const scoped = {
			get: (key, fallback) => (check(key), host.get(key, fallback)),
			set: (key, value) => (check(key), host.set(key, value)),
			del: (key) => (check(key), host.del(key)),
			request: (req) => {
				let origin = "";
				try {
					origin = new URL(req.url).origin;
				} catch {}
				if (!isAllowedOrigin(origin)) return Promise.reject(new HostScopeError(`a site may only send to RizzBot, not ${req.url.slice(0, 80)}`));
				return host.request(req);
			},
			openTab: (url) => host.openTab(url),
			menu: (label, fn) => host.menu(label, fn),
			unmenu: (id) => host.unmenu(id),
			version: host.version
		};
		registerScoped(scoped, host);
		return scoped;
	}
	var site_default$2 = {
		id: "gmessages",
		name: "Google Messages",
		matches: ["https://messages.google.com/web/*"],
		description: "Google Messages for web: a texting chat you link to a girl gets her drafts inside the chat, with a Send that goes through the page's own field, and syncs to RizzBot by itself; every other chat gets nothing. Reads only what the page shows; never sends Google a request of its own.",
		extension: true,
		storage: "gm.",
		network: [],
		requests: "none",
		presses: ["presses.ts", "send.ts"],
		testUrls: ["https://messages.google.com/web/conversations/aB3dE5fG7hJ9kL1mN2pQ"]
	};
	var site_default$1 = {
		id: "instagram",
		name: "Instagram",
		matches: ["https://www.instagram.com/*"],
		description: "Instagram: add her from her profile, with your chat; her chat then syncs by itself, and her drafts sit inside the chat with a Send that goes through Instagram's own field. Draft replies to the story or post you are looking at. Reads only what you can see; never likes, follows or opens a story for you.",
		extension: true,
		storage: "ig.",
		network: ["client.ts", "hook.ts"],
		presses: [
			"pause.ts",
			"send.ts",
			"voice.ts"
		]
	};
	var site_default = {
		id: "tinder",
		name: "Tinder",
		matches: ["https://tinder.com/*"],
		description: "Tinder: a ring on every match's photo that follows her state in RizzBot, chats synced by themselves, one-press import of her whole profile, and her drafts inside the chat with a Send that goes through Tinder's own field. Never sends Tinder a request of its own.",
		extension: true,
		storage: "tinder.",
		network: ["hook.ts"],
		requests: "none",
		presses: ["send.ts", "profile.ts"],
		testUrls: ["https://tinder.com/app/messages/5f00000000000000000000a15f00000000000000000000b2"]
	};
	var handTiming = {
		gapMs: 15e3,
		restMs: 3e5,
		restGapMs: 6e4
	};
	var Hand = class {
		win;
		onBack = () => {};
		last = Date.now();
		constructor(win) {
			this.win = win;
			const touched = () => {
				const rested = this.rests();
				this.last = Date.now();
				if (rested) this.onBack();
			};
			for (const name of [
				"pointermove",
				"pointerdown",
				"keydown"
			]) win.addEventListener(name, touched, {
				capture: true,
				passive: true
			});
			win.addEventListener("focus", touched);
			win.document.addEventListener("visibilitychange", () => {
				if (win.document.visibilityState === "hidden") return;
				this.last = Date.now();
				this.onBack();
			});
		}
		rests() {
			return Date.now() - this.last >= handTiming.restMs;
		}
		gap() {
			if (this.win.document.visibilityState === "hidden") return Infinity;
			return this.rests() ? handTiming.restGapMs : handTiming.gapMs;
		}
	};
	function readMove(v, name) {
		if (!v || typeof v !== "object") return null;
		const { to, number, app } = v;
		if (to !== "text" && to !== "other") return null;
		return {
			to,
			name,
			number: typeof number === "string" && /^\+\d{6,15}$/.test(number) ? number : null,
			app: app === "imessage" || app === "gmessages" ? app : null
		};
	}
	function textPress(m, words, agent, finger = false) {
		const android = /Android/i.test(agent) || finger && /Linux/i.test(agent);
		const apple = /iPhone|iPad|iPod/i.test(agent) || finger && /Macintosh/i.test(agent);
		const app = android ? "gmessages" : apple ? "imessage" : m.app ?? "imessage";
		if (app === "gmessages" && !android) return {
			app,
			href: "https://messages.google.com/web/conversations/new",
			tab: true,
			copy: m.number ?? words
		};
		const mark = /iPhone|iPad|iPod|Macintosh/i.test(agent) ? "&" : "?";
		return {
			app,
			href: `sms:${m.number ?? ""}${mark}body=${encodeURIComponent(words)}`,
			tab: false,
			copy: words
		};
	}
	var CHESS_ICON = {
		1: "data:image/png;base64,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",
		2: "data:image/png;base64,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",
		3: "data:image/png;base64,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",
		4: "data:image/png;base64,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",
		5: "data:image/png;base64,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",
		6: "data:image/png;base64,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",
		7: "data:image/png;base64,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",
		8: "data:image/png;base64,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",
		9: "data:image/png;base64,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",
		10: "data:image/png;base64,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"
	};
	var CHESS_HEX = {
		1: "#dc2626",
		2: "#ef4444",
		3: "#f97316",
		4: "#f59e0b",
		5: "#a1a1aa",
		6: "#84cc16",
		7: "#22c55e",
		8: "#14b8a6",
		9: "#38bdf8",
		10: "#a78bfa"
	};
	var LOGO = "data:image/png;base64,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";
	var SVG_NS$1 = "http://www.w3.org/2000/svg";
	var HTML_NS = "http://www.w3.org/1999/xhtml";
	var TAG = /^[a-z][a-z0-9-]*/;
	var ATTR = /^([a-zA-Z][a-zA-Z0-9-]*)="([^"<>&]*)"/;
	function parseMarkup(markup) {
		let i = 0;
		const fail = (why) => {
			throw new Error(`svg.ts cannot read this markup (${why}) at ${i}: ${markup.slice(i, i + 40)}`);
		};
		const top = [];
		const stack = [];
		while (i < markup.length) {
			if (markup[i] !== "<") fail("text is not allowed");
			if (markup[i + 1] === "/") {
				const m = TAG.exec(markup.slice(i + 2));
				const open = stack[stack.length - 1];
				if (!m || !open || m[0] !== open.tag || markup[i + 2 + m[0].length] !== ">") fail("a closing tag that matches no open one");
				stack.pop();
				i += 3 + m[0].length;
				continue;
			}
			const m = TAG.exec(markup.slice(i + 1));
			if (!m) fail("not an element");
			const tag = m[0];
			i += 1 + tag.length;
			const parent = stack[stack.length - 1];
			const ns = tag === "svg" || parent?.ns === SVG_NS$1 ? SVG_NS$1 : HTML_NS;
			const spec = {
				tag,
				ns,
				attrs: [],
				kids: []
			};
			for (;;) {
				if (markup[i] === ">") {
					i++;
					stack.push(spec);
					break;
				}
				if (markup[i] === "/" && markup[i + 1] === ">") {
					if (ns !== SVG_NS$1) fail("self-closing tag outside an <svg>");
					i += 2;
					break;
				}
				if (markup[i] !== " ") fail("expected a space, > or />");
				i++;
				const a = ATTR.exec(markup.slice(i));
				if (!a) fail("not an attribute");
				if (spec.attrs.some(([k]) => k === a[1])) fail(`a second ${a[1]}`);
				spec.attrs.push([a[1], a[2]]);
				i += a[0].length;
			}
			(parent ? parent.kids : top).push(spec);
		}
		if (stack.length) fail(`<${stack[stack.length - 1].tag}> is never closed`);
		if (!top.length) fail("empty");
		return top;
	}
	var cache = new Map();
	var specsOf = (markup) => {
		let s = cache.get(markup);
		if (!s) cache.set(markup, s = parseMarkup(markup));
		return s;
	};
	function build(doc, s) {
		const n = doc.createElementNS(s.ns, s.tag);
		for (const [k, v] of s.attrs) n.setAttribute(k, v);
		for (const k of s.kids) n.appendChild(build(doc, k));
		return n;
	}
	function markupNodes(doc, markup) {
		const f = doc.createDocumentFragment();
		for (const s of specsOf(markup)) f.appendChild(build(doc, s));
		return f;
	}
	function setMarkup(el, markup) {
		el.replaceChildren(markupNodes(el.ownerDocument, markup));
	}
	function prependMarkup(el, markup) {
		el.insertBefore(markupNodes(el.ownerDocument, markup), el.firstChild);
	}
	function appendMarkup(el, markup) {
		el.appendChild(markupNodes(el.ownerDocument, markup));
	}
	function fixedStyle(p) {
		const edges = p.top !== void 0 || p.right !== void 0 || p.bottom !== void 0 || p.left !== void 0 ? p : {
			top: "20px",
			right: "24px"
		};
		let s = "position:fixed";
		for (const k of [
			"top",
			"right",
			"bottom",
			"left"
		]) if (edges[k] !== void 0) s += `;${k}:${edges[k]}`;
		return `${s};z-index:2147483647`;
	}
	function bubblesOf(text) {
		return text.split("\n").map((b) => b.trim()).filter(Boolean);
	}
	var CSS$2 = `
:host { all: initial; }
.wrap, .bwrap {
  --rose: #f43f5e; --pink: #ec4899; --ok: #22c55e; --warn: #f59e0b; --err: #ef4444;
  --surface: #0e0e11; --line: #222228; --tile: #16161a; --field: #070709; --ghost: #19191e;
  --text: #f4f4f6; --muted: #9a9aa3; --faint: #77777f;
  font: 14px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: var(--text); -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }

/* ---------------- the badge ---------------- */
.pill {
  display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 15px 0 5px; border: 0; border-radius: 999px;
  background: linear-gradient(100deg, var(--rose) 0%, var(--pink) 100%); color: #fff;
  font: inherit; font-size: 14px; font-weight: 650; white-space: nowrap; cursor: pointer;
  /* a plain drop shadow, no glow; hover only brightens (owner: never a lift, no more glow) */
  box-shadow: 0 2px 8px rgb(0 0 0 / .35), inset 0 1px 0 rgb(255 255 255 / .16);
  transition: filter .15s, transform .12s;
}
.pill:hover:not(:disabled) { filter: brightness(1.06); }
.pill:active:not(:disabled) { transform: scale(.97); }
.pill:disabled { opacity: .9; cursor: default; }
.pill:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.bwrap.inline .pill { height: 34px; font-size: 13.5px; box-shadow: inset 0 1px 0 rgb(255 255 255 / .16); }
.disc { width: 27px; height: 27px; border-radius: 50%; background: #0a0a0c; display: grid; place-items: center; flex: none; }
.disc img { width: 17px; height: 17px; display: block; }
.disc .spin { width: 15px; height: 15px; border-color: rgb(244 63 94 / .3); border-top-color: var(--rose); }
/* already in RizzBot: a green tail holds the tick (owner's pick 5, 2026-10-02) */
.pill.done { padding-right: 0; overflow: hidden; }
.tail { align-self: stretch; display: grid; place-items: center; width: 34px; margin-left: 4px; background: linear-gradient(100deg, #34d399, #4ade80); color: #052e16; flex: none; }
.tail svg { width: 14px; height: 14px; display: block; }
.pill.mute, .chip.mute { background: #26262c; color: #b4b4bd; }
.pill.mute .disc img, .chip.mute .disc img { opacity: .6; }
/* a whole sentence on the badge (a full meter on a story): it wraps rather than run off a phone's screen (the badge
   sits 56px from the right edge there) */
.pill.long { height: auto; min-height: 36px; max-width: min(360px, calc(100vw - 72px)); padding-top: 4px; padding-bottom: 4px; border-radius: 18px; white-space: normal; text-align: left; line-height: 1.3; }
/* no entrance animation: the badge is redrawn on every state refresh (several at
   startup, and after each site re-render), so any animation here replays */

/* ---------------- the modal ---------------- */
.wrap { position: fixed; inset: 0; z-index: 2147483647; display: none; place-items: center; padding: 16px; background: rgb(0 0 0 / .7); backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px); }
.wrap.open { display: grid; animation: fade .18s ease-out both; }
.wrap.open.steady { animation: none; }
@keyframes fade { from { opacity: 0; } }
.mod { position: relative; width: 100%; max-width: 360px; max-height: calc(100vh - 32px); overflow: auto; border-radius: 20px; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 24px 64px rgb(0 0 0 / .6); padding: 28px 22px 22px; text-align: center; animation: rise .22s ease-out both; }
.steady .mod { animation: none; }
@keyframes rise { from { opacity: 0; transform: translateY(6px) scale(.99); } }
.x { position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; border-radius: 10px; display: grid; place-items: center; color: var(--faint); background: none; border: 0; cursor: pointer; transition: background .15s, color .15s; }
.x:hover { background: #1a1a1f; color: #fff; }
.x svg { width: 16px; height: 16px; }
.mark { position: relative; width: 52px; height: 52px; margin: 0 auto 16px; border-radius: 15px; background: var(--tile); display: grid; place-items: center; }
.mark img { width: 30px; height: 30px; display: block; }
.mark.working img { animation: breathe 1.6s ease-in-out infinite; }
@keyframes breathe { 50% { transform: scale(.9); opacity: .75; } }
.st { position: absolute; right: -5px; bottom: -5px; width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; border: 3px solid var(--surface); animation: soft .25s .1s ease-out both; }
.st svg { width: 11px; height: 11px; }
.st.ok { background: var(--ok); color: #052e16; }
.st.warn { background: var(--warn); color: #2b1702; }
.st.error { background: var(--err); color: #fff; }
/* a quiet arrival: a short fade with a hint of scale, no bounce */
@keyframes soft { from { opacity: 0; transform: scale(.85); } }
h3 { margin: 0; font-size: 19px; line-height: 1.3; font-weight: 700; text-wrap: balance; }
p { margin: 6px auto 0; color: var(--muted); max-width: 30ch; }
.content { margin-top: 20px; display: grid; gap: 12px; text-align: left; }
input { width: 100%; height: 44px; border-radius: 12px; border: 1px solid #2a2a31; background: var(--field); color: #fff; font: inherit; font-size: 15px; font-weight: 500; padding: 0 14px; outline: none; transition: border-color .15s, box-shadow .15s; }
input:focus { border-color: var(--rose); box-shadow: 0 0 0 4px rgb(244 63 94 / .15); }
.bar { height: 6px; border-radius: 999px; background: #1c1c21; overflow: hidden; }
.fill { position: relative; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--rose), var(--pink)); overflow: hidden; transition: width .5s ease; }
.fill::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgb(255 255 255 / .35), transparent); transform: translateX(-100%); animation: sheen 1.5s ease-in-out infinite; }
@keyframes sheen { to { transform: translateX(100%); } }
.stepline { display: flex; justify-content: space-between; gap: 10px; font-size: 13px; color: #8a8a93; }
.stepline span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.stepline span:last-child { font-variant-numeric: tabular-nums; flex: none; }
.list { display: grid; gap: 2px; padding: 4px; border-radius: 14px; background: #121216; }
.row { display: flex; align-items: center; gap: 11px; padding: 10px 12px; font-size: 14px; line-height: 1.3; font-weight: 500; color: #d4d4da; }
.row.running { color: #fff; }
.row .ic { width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; flex: none; }
.row .ic svg { width: 11px; height: 11px; }
.row .ic.done { background: rgb(34 197 94 / .15); color: var(--ok); }
.row .ic.failed { background: rgb(245 158 11 / .15); color: var(--warn); }
.row .ic.skipped { background: #1c1c21; color: #8a8a93; }
.row.skipped { color: #8a8a93; }
/* a running step pings (it carries on in RizzBot), it does not spin: a spinner
   reads as "wait here" (owner) */
.row .ping { position: relative; width: 20px; height: 20px; flex: none; display: grid; place-items: center; }
.row .ping::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--rose); }
.row .ping::after { content: ""; position: absolute; left: 6px; top: 6px; width: 8px; height: 8px; border-radius: 50%; background: var(--rose); animation: ping 1.8s ease-out infinite; }
@keyframes ping { to { transform: scale(2.6); opacity: 0; } }
.row .r { margin-left: auto; color: #8a8a93; font-size: 13px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.portrait { position: relative; width: 96px; height: 96px; margin: 0 auto 14px; }
.portrait .face { width: 96px; height: 96px; border-radius: 50%; object-fit: cover; display: grid; place-items: center; background: #1c1c21; color: #c7c7cf; font-size: 34px; font-weight: 700; box-shadow: 0 0 0 3px var(--surface), 0 0 0 5px #2a2a31; }
/* a question about who she is (a pair, a list): a faint rose wash at the top */
.mod.who { border-radius: 22px; background: radial-gradient(70% 150px at 50% 0%, rgb(236 72 153 / .16), transparent 70%) no-repeat, var(--surface); }
.back { position: absolute; top: 12px; left: 12px; height: 30px; padding: 0 10px 0 6px; border-radius: 10px; border: 0; background: none; color: var(--faint); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 3px; transition: background .15s, color .15s; }
.back:hover { background: #1a1a1f; color: #fff; }
.back:focus-visible { outline: 2px solid #fff; outline-offset: 1px; }
.back svg { width: 15px; height: 15px; }
.back ~ h3 { margin-top: 18px; }
/* two faces, joined: hers on the site at the left, the girl in RizzBot at the right */
.pair { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: start; gap: 6px; margin: 0 0 18px; }
.pair .p { display: grid; justify-items: center; gap: 8px; min-width: 0; }
.pair .face { width: 76px; height: 76px; border-radius: 50%; object-fit: cover; display: grid; place-items: center; background: #1c1c21; color: #c7c7cf; font-size: 28px; font-weight: 700; }
.pair .p:first-child .face { box-shadow: 0 0 0 3px var(--surface), 0 0 0 5px #d946ef; }
.pair .p:last-child .face { box-shadow: 0 0 0 3px var(--surface), 0 0 0 5px var(--rose); }
.pair .nm { max-width: 100%; }
.pair b { display: block; font-size: 14px; font-weight: 650; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pair small { display: block; font-size: 12px; color: #8a8a93; }
.pair .join { height: 76px; display: grid; place-items: center; }
.pair .join i { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: #1c1c22; color: #f9a8d4; box-shadow: 0 0 0 1px #2a2a31; }
.pair .join svg { width: 15px; height: 15px; }
.under { display: flex; justify-content: center; margin-top: 10px; }
.hchip { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px 0 8px; border-radius: 999px; background: #17171c; color: #d4d4da; font-size: 12.5px; font-weight: 600; max-width: 100%; }
.hchip span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hchip svg { width: 14px; height: 14px; color: #e879f9; flex: none; }
.tag { display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 10px 0 8px; border-radius: 999px; font-size: 12px; font-weight: 650; background: rgb(34 197 94 / .13); color: #4ade80; white-space: nowrap; }
.tag svg { width: 12px; height: 12px; }
.facts { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 1px; border-radius: 14px; overflow: hidden; background: #23232a; text-align: center; }
.facts div { background: #131317; padding: 10px 8px; min-width: 0; }
.facts b { display: block; font-size: 15px; font-weight: 700; color: #fff; font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.facts small { display: block; font-size: 12px; color: #8a8a93; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* the list to pick from */
.find { position: relative; }
.find svg { position: absolute; left: 13px; top: 13px; width: 16px; height: 16px; color: #8a8a93; pointer-events: none; }
.find input { height: 42px; font-size: 14.5px; padding-left: 38px; }
.picks { display: grid; gap: 2px; max-height: 276px; overflow: auto; scrollbar-width: thin; }
.grp { margin: 8px 4px 4px; font-size: 11.5px; font-weight: 650; letter-spacing: .07em; text-transform: uppercase; color: #8a8a93; }
.grp:first-child { margin-top: 0; }
.pick { display: flex; align-items: center; gap: 11px; width: 100%; padding: 8px 9px; border: 0; border-radius: 12px; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; min-width: 0; transition: background .15s; }
.pick:hover { background: #17171c; }
.pick:focus-visible { outline: 2px solid #fff; outline-offset: -2px; }
.pick[aria-pressed="true"] { background: rgb(244 63 94 / .12); box-shadow: inset 0 0 0 1px rgb(244 63 94 / .5); }
.pick .face { width: 38px; height: 38px; border-radius: 50%; object-fit: cover; display: grid; place-items: center; background: #1c1c21; color: #c7c7cf; font-size: 15px; font-weight: 700; flex: none; }
.pick .t { min-width: 0; flex: 1; display: grid; gap: 2px; }
.pick .n { display: flex; align-items: center; gap: 7px; min-width: 0; }
.pick .n b { font-size: 14.5px; line-height: 1.3; font-weight: 650; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pick small { font-size: 12.5px; line-height: 1.3; color: #8a8a93; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app { display: inline-flex; align-items: center; height: 18px; padding: 0 7px; border-radius: 6px; font-size: 11px; font-weight: 700; flex: none; background: rgb(255 255 255 / .09); color: #e4e4e7; }
.pick .end { display: grid; justify-items: end; gap: 3px; flex: none; }
.pick .when { font-size: 12px; color: #8a8a93; white-space: nowrap; }
.pick .hit { font-size: 11px; font-weight: 650; color: #4ade80; white-space: nowrap; }
.nobody { padding: 22px 10px; text-align: center; color: #8a8a93; font-size: 13.5px; }
/* the pictures about to be sent: the whole picture, never cropped */
.mod.look { scrollbar-width: thin; scrollbar-color: #2a2a31 transparent; }
.look .btn.rose:disabled { color: #fff; }
.shots { display: grid; gap: 12px; justify-items: center; margin-bottom: 6px; }
.shot { display: grid; gap: 8px; justify-items: center; width: 100%; }
.shot .pic { display: grid; place-items: center; border-radius: 14px; object-fit: contain; background: var(--tile); color: #8a8a93; font-size: 13.5px; text-align: center; }
.shot small { font-size: 12.5px; line-height: 1.4; color: #8a8a93; overflow-wrap: anywhere; }
a.tlink { display: inline-flex; align-items: center; gap: 5px; margin-top: 8px; color: #f9a8d4; font-size: 13px; font-weight: 600; text-decoration: none; }
a.tlink:hover { color: #fbcfe8; text-decoration: underline; text-underline-offset: 3px; }
a.tlink svg { width: 13px; height: 13px; }
.count { text-align: center; padding: 2px 0 32px; font-size: 40px; line-height: 1; font-weight: 800; letter-spacing: -.02em; font-variant-numeric: tabular-nums; animation: fadein .3s .08s ease-out both; }
.count small { display: block; margin-top: 10px; font-size: 13px; line-height: 1.2; font-weight: 500; color: #8a8a93; letter-spacing: 0; }
@keyframes fadein { from { opacity: 0; } }
.btns { display: grid; gap: 8px; }
.btn { height: 46px; border-radius: 13px; border: 0; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 0 14px; font: inherit; font-size: 15px; font-weight: 650; color: #fff; cursor: pointer; text-decoration: none; white-space: nowrap; background: var(--ghost); transition: filter .15s, background .15s, transform .12s; }
.btn:hover { background: #222228; }
.btn:active { transform: scale(.98); }
.btn:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.btn svg { width: 17px; height: 17px; flex: none; }
.btn.rose { background: linear-gradient(100deg, var(--rose), var(--pink)); }
.btn.blue { background: linear-gradient(100deg, #3b82f6, #6366f1); }
.btn.rose:hover, .btn.blue:hover { filter: brightness(1.07); }
.btn.muted { height: 40px; background: #15151a; color: #b4b4bd; font-size: 14px; font-weight: 600; }
.btn.muted:hover { background: #1c1c22; color: #fff; }
.btn.quiet { height: 34px; background: none; color: #8a8a93; font-size: 13.5px; }
.btn.quiet:hover { color: #fff; background: none; }
.btn:disabled, .btn:disabled:hover { cursor: default; opacity: .6; color: #8a8a93; transform: none; }
.spin { width: 16px; height: 16px; border: 2px solid rgb(255 255 255 / .2); border-top-color: #fff; border-radius: 50%; animation: s .8s linear infinite; }
/* an answer card (a chat sync's result): compact, the logo at the left, the
   title after its dot, the sentence with the link beside it (the gallery's
   "Connect cards", RizzBot docs/design/chat-sync-screens.html) */
.mod.answer { max-width: 380px; padding: 18px 48px 18px 18px; text-align: left; }
.ans { display: grid; grid-template-columns: 36px minmax(0, 1fr); column-gap: 12px; row-gap: 3px; align-items: center; }
.ans > :not(.adisc) { grid-column: 2; }
.adisc { grid-row: span 2; width: 36px; height: 36px; border-radius: 50%; background: #0b0b0d; display: grid; place-items: center; box-shadow: 0 0 0 2px rgb(244 63 94 / .9); }
.adisc img { width: 20px; height: 20px; display: block; }
h3.atitle { font-size: 15px; line-height: 1.35; font-weight: 650; text-wrap: pretty; }
.adot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 7px; vertical-align: 1px; }
.adot.green { background: hsl(152 60% 50%); }
.adot.violet { background: hsl(258 90% 70%); }
.adot.amber { background: hsl(38 92% 55%); }
.adot.red { background: hsl(0 72% 60%); }
.adesc { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 10px; font-size: 13px; line-height: 1.4; color: var(--muted); }
.adesc a.tlink { margin-top: 0; }
.anote { font-size: 12.5px; line-height: 1.4; color: #7d7d86; margin-top: 3px; }
.mod.answer .content { margin-top: 14px; }

@keyframes s { to { transform: rotate(360deg); } }

/* ---------------- the chip with her drafts, and its drop-down ---------------- */
.chip { display: inline-flex; align-items: center; height: 36px; border-radius: 999px; background: linear-gradient(100deg, var(--rose) 0%, var(--pink) 100%); color: #fff;
  box-shadow: 0 2px 8px rgb(0 0 0 / .35), inset 0 1px 0 rgb(255 255 255 / .16); overflow: hidden; transition: border-radius .15s; }
.bwrap.inline .chip { height: 34px; box-shadow: inset 0 1px 0 rgb(255 255 255 / .16); }
.chip button { height: 100%; border: 0; background: none; color: inherit; font: inherit; font-size: 14px; font-weight: 650; cursor: pointer; display: inline-flex; align-items: center; }
.chip button:hover { background: rgb(255 255 255 / .08); }
.chip button:focus-visible { outline: 2px solid #fff; outline-offset: -3px; }
.chip .main { gap: 8px; padding: 0 12px 0 5px; white-space: nowrap; }
.chip .arrow { width: 34px; justify-content: center; border-left: 1px solid rgb(255 255 255 / .22); }
.chip .arrow svg { width: 16px; height: 16px; transition: transform .18s; }
.chip .tail { margin-left: 0; width: 30px; }
.chip.open { border-radius: 18px 18px 6px 18px; }
.chip.open .arrow svg { transform: rotate(180deg); }
.num { min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px; background: rgb(0 0 0 / .28); display: inline-grid; place-items: center; font-size: 12px; font-variant-numeric: tabular-nums; }
/* glass: the page shows through, blurred, under a dark tint */
.drop { width: 344px; max-width: calc(100vw - 24px); max-height: calc(100vh - 80px); overflow: auto; border-radius: 16px 6px 16px 16px; padding: 6px;
  background: linear-gradient(180deg, rgb(24 24 30 / .72), rgb(12 12 16 / .8)); -webkit-backdrop-filter: blur(18px) saturate(1.5); backdrop-filter: blur(18px) saturate(1.5);
  border: 1px solid rgb(255 255 255 / .14); border-top: 2px solid rgb(244 63 94 / .85); box-shadow: 0 18px 44px rgb(0 0 0 / .45), inset 0 1px 0 rgb(255 255 255 / .08);
  transform-origin: top right; }
/* the entrance plays when it opens, never on a redraw (a grade landing) */
.drop.enter { animation: dropin .16s ease-out; }
@keyframes dropin { from { opacity: 0; transform: translateY(-4px) scale(.98); } }
.dl { display: flex; align-items: center; gap: 8px; padding: 6px; }
.dl + .dl { border-top: 1px solid rgb(255 255 255 / .07); }
.grade { width: 22px; height: 22px; flex: none; display: grid; place-items: center; }
.grade img { width: 22px; height: 22px; display: block; }
.grade .spin { width: 13px; height: 13px; border-color: rgb(255 255 255 / .15); border-top-color: rgb(255 255 255 / .55); }
.bubbles { flex: 1; min-width: 0; display: grid; gap: 3px; justify-items: end; }
/* a bubble with its Copy at the right */
.bl { display: flex; align-items: center; justify-content: flex-end; gap: 8px; max-width: 100%; }
.bl .bub { min-width: 0; }
/* the suggestion green of her RizzBot page */
/* RizzBot's own suggestion bubble (globals.css .bubble-suggest): the deep
   emerald, so white text reads at full strength (the bright green washed it out) */
.bub { max-width: 100%; margin: 0; border: 0; padding: 7px 12px; border-radius: 16px 16px 6px 16px; background: linear-gradient(135deg, hsl(152 65% 34%), hsl(160 70% 28%)); color: #fff;
  font-family: ui-rounded, "SF Pro Rounded", "Segoe UI", system-ui, -apple-system, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.4;
  white-space: pre-wrap; overflow-wrap: anywhere; text-align: left; -webkit-font-smoothing: auto; cursor: pointer; transition: filter .15s; }
/* each bubble is its own Copy: brighter under the cursor, never lifted */
.bub { position: relative; }
.bub:hover { filter: brightness(1.12); }
.bub:active { filter: brightness(1.3); }
.bub:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
/* "copied", floating on the bubble's corner: it never moves the words */
.cp { position: absolute; top: -9px; right: 8px; display: inline-flex; align-items: center; gap: 4px; height: 18px; padding: 0 7px; border-radius: 999px; background: #10b981; color: #fff;
  font: 500 11px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; white-space: nowrap; pointer-events: none; box-shadow: 0 1px 4px rgb(0 0 0 / .35); animation: cpin .2s ease-out; }
.cp svg { width: 10px; height: 10px; }
@keyframes cpin { from { opacity: 0; transform: translateY(4px); } }
.ghost { max-width: 100%; padding: 6px 12px; border: 1px dashed hsl(38 92% 60% / .65); border-radius: 16px 16px 6px 16px; color: hsl(38 92% 60%); font-size: 13px; line-height: 1.4; }
.hwhy { font-size: 12px; line-height: 1.4; color: rgb(255 255 255 / .6); text-align: right; }
.ib { width: 30px; height: 30px; border-radius: 9px; border: 0; display: grid; place-items: center; background: rgb(255 255 255 / .07); color: #d6d6dc; cursor: pointer; flex: none; transition: background .15s, color .15s; }
.ib:hover { background: rgb(255 255 255 / .14); color: #fff; }
.ib:focus-visible { outline: 2px solid #fff; outline-offset: 1px; }
.ib svg { width: 15px; height: 15px; }
.dfoot { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 6px 6px 2px; font-size: 12.5px; color: var(--faint); }
.dfoot .gs { display: inline-flex; align-items: center; gap: 6px; }
.dfoot .gs .spin { width: 11px; height: 11px; border-color: rgb(255 255 255 / .15); border-top-color: rgb(255 255 255 / .55); }
.dfoot .acts2 { display: inline-flex; align-items: center; gap: 12px; margin-left: auto; }
.dfoot a, .dfoot button { color: var(--faint); font: inherit; font-size: 12.5px; text-decoration: none; background: none; border: 0; padding: 0; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }
.dfoot a:hover, .dfoot button:hover { color: #fff; }
.dfoot svg { width: 12px; height: 12px; }
/* no lines: a small menu of the actions alone */
.drop.menu { width: auto; }
.drop.menu .dfoot { padding: 6px 8px; gap: 14px; font-size: 13px; }
.drop.menu .dfoot a, .drop.menu .dfoot button { font-size: 13px; color: #c7c7cf; }
`;
	var PICK_GAP_PX = 2;
	var PICK_PX = 56;
	var PICKS_AHEAD = 12;
	var SVG = {
		check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
		ok: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
		warn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M12 7v6M12 17h.01"/></svg>`,
		error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
		dash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M6 12h12"/></svg>`,
		x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
		sync: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
		open: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
		link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
		retry: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
		plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
		down: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
		copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/></svg>`,
		user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
		back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
		find: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>`,
		instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>`
	};
	async function copyText(doc, text) {
		try {
			await doc.defaultView.navigator.clipboard.writeText(text);
			return true;
		} catch {
			const host = doc.createElement("rizzbot-connect-copy");
			const root = closedShadow(host);
			const field = doc.createElement("textarea");
			field.value = text;
			root.appendChild(field);
			(doc.body ?? doc.documentElement).appendChild(host);
			field.select();
			let ok = false;
			try {
				ok = doc.execCommand("copy");
			} catch {
				ok = false;
			}
			host.remove();
			return ok;
		}
	}
	function cardSignature(state) {
		return signatureOf({
			...state,
			progress: void 0
		});
	}
	function focusedKey(wrap) {
		let f = null;
		try {
			f = wrap.getRootNode().activeElement;
		} catch {
			f = null;
		}
		if (!f || !wrap.contains(f)) f = wrap.querySelector(":focus");
		return f?.dataset?.k ?? null;
	}
	function refocusIn(wrap, k) {
		const b = wrap.querySelector(`[data-k="${k}"]`);
		if (!b || b.disabled) return false;
		b.focus();
		return true;
	}
	var Panel = class {
		doc;
		wrap = null;
		dismissed = false;
		state = { kind: "hidden" };
		lastProgress = 0;
		badgeHost = null;
		badgeWrap = null;
		dropHost = null;
		dropWrap = null;
		onOutside = null;
		onDropKey = null;
		dropShown = false;
		onMove = null;
		refocusChip = false;
		placement = () => ({ kind: "fixed" });
		timer = null;
		onKey = null;
		keyShield = null;
		cardAt = 0;
		looking = false;
		badgeSig = "";
		pillClick;
		cardSig = "";
		live = null;
		constructor(doc) {
			this.doc = doc;
		}
		setPlacement(fn) {
			this.placement = fn;
			this.placeBadge();
		}
		shadowWrap(tag, cls) {
			const host = this.doc.createElement(tag);
			const root = closedShadow(host);
			const style = this.doc.createElement("style");
			style.textContent = CSS$2;
			root.appendChild(style);
			const wrap = this.doc.createElement("div");
			wrap.className = cls;
			root.appendChild(wrap);
			return {
				host,
				wrap
			};
		}
		mount() {
			if (this.wrap?.isConnected) return this.wrap;
			const parent = this.doc.body ?? this.doc.documentElement;
			if (!parent) return null;
			const { host, wrap } = this.shadowWrap("rizzbot-connect", "wrap");
			parent.appendChild(host);
			let downOnTint = false;
			wrap.addEventListener("pointerdown", (e) => {
				downOnTint = e.target === wrap;
			});
			wrap.addEventListener("click", (e) => {
				if (e.target === wrap && downOnTint && Date.now() - this.cardAt > 400) this.close();
				downOnTint = false;
			});
			this.wrap = wrap;
			return wrap;
		}
		badgeMount() {
			if (this.badgeWrap && this.badgeHost) return this.badgeWrap;
			if (!this.doc.body) return null;
			const { host, wrap } = this.shadowWrap("rizzbot-connect-badge", "bwrap");
			this.badgeHost = host;
			this.badgeWrap = wrap;
			const win = this.doc.defaultView;
			if (win && this.timer === null) this.timer = win.setInterval(() => {
				this.placeBadge();
				this.placeDrop();
			}, 700);
			return wrap;
		}
		dropMount() {
			if (this.dropWrap && this.dropHost) return this.dropWrap;
			if (!this.doc.body) return null;
			const { host, wrap } = this.shadowWrap("rizzbot-connect-drop", "bwrap");
			for (const t of [
				"click",
				"pointerdown",
				"mousedown",
				"keydown"
			]) wrap.addEventListener(t, (e) => e.stopPropagation());
			host.setAttribute("style", "position:fixed;top:0;right:0");
			this.dropHost = host;
			this.dropWrap = wrap;
			return wrap;
		}
		placeDrop() {
			const host = this.dropHost;
			const chip = this.badgeHost;
			if (!host?.isConnected || !chip?.isConnected) return;
			const r = chip.getBoundingClientRect();
			const vw = this.doc.documentElement.clientWidth || this.doc.defaultView?.innerWidth || 0;
			const room = vw - host.getBoundingClientRect().width - 8;
			const style = `position:fixed;top:${Math.round(r.bottom + 6)}px;right:${Math.max(8, Math.round(Math.min(vw - r.right, room)))}px;z-index:2147483647`;
			if (host.getAttribute("style") !== style) host.setAttribute("style", style);
		}
		listenForOutside(on) {
			const win = this.doc.defaultView;
			if (!win) return;
			if (on && !this.onOutside) {
				this.onOutside = (e) => {
					const path = e.composedPath();
					if (this.badgeHost && path.includes(this.badgeHost) || this.dropHost && path.includes(this.dropHost)) return;
					this.currentDrop()?.onClose();
				};
				this.onDropKey = (e) => {
					if (e.key !== "Escape") return;
					const d = this.currentDrop();
					if (!d) return;
					e.preventDefault();
					e.stopPropagation();
					this.refocusChip = this.doc.activeElement === this.dropHost || this.doc.activeElement === this.badgeHost;
					d.onClose();
				};
				this.onMove = () => this.placeDrop();
				win.addEventListener("pointerdown", this.onOutside, true);
				win.addEventListener("keydown", this.onDropKey, true);
				win.addEventListener("resize", this.onMove);
				win.addEventListener("scroll", this.onMove, true);
			} else if (!on && this.onOutside) {
				win.removeEventListener("pointerdown", this.onOutside, true);
				if (this.onDropKey) win.removeEventListener("keydown", this.onDropKey, true);
				if (this.onMove) {
					win.removeEventListener("resize", this.onMove);
					win.removeEventListener("scroll", this.onMove, true);
				}
				this.onOutside = null;
				this.onDropKey = null;
				this.onMove = null;
			}
		}
		currentDrop() {
			return this.state.kind === "pill" && this.state.drop?.open ? this.state.drop : null;
		}
		placeBadge() {
			const host = this.badgeHost;
			const wrap = this.badgeWrap;
			if (!host || !wrap) return;
			if (this.state.kind !== "pill") {
				if (host.isConnected) host.remove();
				this.dropHost?.remove();
				return;
			}
			const p = this.placement();
			const parent = p.kind === "before" ? p.node.parentElement : this.doc.body;
			if (!parent) return;
			if (p.kind === "before") {
				if (host.parentElement !== parent || host.nextElementSibling !== p.node) parent.insertBefore(host, p.node);
			} else if (host.parentElement !== parent) parent.appendChild(host);
			const style = p.kind === "before" ? "display:inline-flex;align-items:center;align-self:center;flex:none;margin-right:8px;position:static" : fixedStyle(p);
			if (host.getAttribute("style") !== style) host.setAttribute("style", style);
			wrap.classList.toggle("inline", p.kind === "before");
		}
		isWorking() {
			return this.state.kind === "card" && (this.state.icon === "spin" || !!this.state.keep) && !this.dismissed;
		}
		isShowing(card) {
			return this.state === card && !this.dismissed;
		}
		show(state) {
			this.dismissed = false;
			this.render(state);
		}
		close() {
			if (this.state.kind !== "card" || !this.state.onClose || this.dismissed) return false;
			const onClose = this.state.onClose;
			this.dismissed = true;
			this.render(this.state);
			onClose();
			return true;
		}
		listenForEscape(on) {
			const win = this.doc.defaultView;
			if (!win) return;
			if (on && !this.onKey) {
				this.onKey = (e) => {
					if (e.key === "Escape" && this.close()) {
						e.preventDefault();
						e.stopPropagation();
					}
				};
				win.addEventListener("keydown", this.onKey, true);
			} else if (!on && this.onKey) {
				win.removeEventListener("keydown", this.onKey, true);
				this.onKey = null;
			}
		}
		keepSecondClick() {
			const win = this.doc.defaultView;
			if (!win) return;
			const eat = (e) => {
				if (!e.isTrusted) return;
				e.preventDefault();
				e.stopPropagation();
			};
			const kinds = [
				"pointerdown",
				"pointerup",
				"mousedown",
				"mouseup",
				"click",
				"dblclick"
			];
			for (const t of kinds) win.addEventListener(t, eat, true);
			win.setTimeout(() => {
				for (const t of kinds) win.removeEventListener(t, eat, true);
			}, 400);
		}
		keepKeys(on) {
			const win = this.doc.defaultView;
			if (!win || on === !!this.keyShield) return;
			const shield = this.keyShield ?? ((ev) => {
				const e = ev;
				const wrap = this.wrap;
				if (!wrap?.isConnected) return;
				e.stopPropagation();
				if (e.type === "keypress" || e.ctrlKey || e.metaKey || e.altKey || e.key === "Escape" || /^F\d+$/.test(e.key)) return;
				const buttons = [...wrap.querySelectorAll("button:not(:disabled)")];
				const at = buttons.indexOf(wrap.getRootNode().activeElement);
				const main = wrap.querySelector(".btn.rose");
				if (e.key === "Tab") {
					e.preventDefault();
					if (e.type === "keydown") buttons[(at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
				} else if (at < 0) {
					e.preventDefault();
					if (e.type === "keydown") main?.focus({ preventScroll: true });
				} else if (e.key === " " && buttons[at] === main || e.key === "Enter" && e.repeat) e.preventDefault();
			});
			for (const t of [
				"keydown",
				"keyup",
				"keypress"
			]) if (on) win.addEventListener(t, shield, true);
			else win.removeEventListener(t, shield, true);
			this.keyShield = on ? shield : null;
		}
		renderChip(bw, state, d, el, logo) {
			const { label, count } = state;
			const chip = el("div", `chip${d.open ? " open" : ""}${state.muted ? " mute" : ""}`);
			const toggle = (e) => {
				e.stopPropagation();
				this.currentPillDrop()?.onToggle();
			};
			const main = el("button", "main");
			main.type = "button";
			main.dataset.k = "main";
			const disc = el("span", "disc");
			disc.appendChild(state.busy ? el("span", "spin") : logo());
			main.appendChild(disc);
			main.appendChild(el("span", void 0, label));
			if (count !== void 0) main.appendChild(el("span", "num", String(count)));
			if (state.title) main.title = state.title;
			if (d.onMain) main.addEventListener("click", (e) => {
				e.stopPropagation();
				const now = this.currentPillDrop();
				if (now?.onMain) now.onMain();
				else now?.onToggle();
			});
			else {
				main.setAttribute("aria-expanded", String(d.open));
				main.addEventListener("click", toggle);
			}
			const arrow = el("button", "arrow");
			arrow.type = "button";
			arrow.dataset.k = "arrow";
			setMarkup(arrow, SVG.down);
			arrow.setAttribute("aria-expanded", String(d.open));
			arrow.setAttribute("aria-label", d.lines.length ? d.open ? "Hide her drafts" : "Show her drafts" : "More");
			arrow.addEventListener("click", toggle);
			chip.appendChild(main);
			if (state.ok) {
				const c = el("span", "tail");
				setMarkup(c, SVG.ok);
				chip.appendChild(c);
			}
			chip.appendChild(arrow);
			bw.appendChild(chip);
		}
		currentPillDrop() {
			return this.state.kind === "pill" ? this.state.drop ?? null : null;
		}
		renderDrop(d, el) {
			if (!d || !d.open) {
				this.dropHost?.remove();
				this.listenForOutside(false);
				this.dropShown = false;
				return;
			}
			const entering = !this.dropShown;
			this.dropShown = true;
			const wrap = this.dropMount();
			if (!wrap || !this.dropHost) return;
			if (!this.dropHost.isConnected) this.doc.body?.appendChild(this.dropHost);
			const refocus = focusedKey(wrap);
			wrap.replaceChildren();
			const box = el("div", `drop${entering ? " enter" : ""}${d.lines.length ? "" : " menu"}`);
			box.setAttribute("role", "region");
			box.setAttribute("aria-label", d.lines.length ? "Her drafts" : "RizzBot Connect");
			const now = () => this.currentDrop();
			if (d.hold) {
				const row = el("div", "dl hold");
				const bubbles = el("div", "bubbles");
				bubbles.appendChild(el("span", "ghost", d.hold.title.toLowerCase()));
				if (d.hold.why) bubbles.appendChild(el("div", "hwhy", d.hold.why));
				row.appendChild(bubbles);
				box.appendChild(row);
			}
			d.lines.forEach((line, i) => {
				const row = el("div", "dl");
				if (line.grade === "pending") {
					const g = el("span", "grade");
					g.title = "Grading";
					g.appendChild(el("span", "spin"));
					row.appendChild(g);
				} else if (line.grade) {
					const g = el("span", "grade");
					g.title = `${line.grade.rating}/10 ${line.grade.word}`;
					const img = el("img");
					img.src = CHESS_ICON[line.grade.rating] ?? "";
					img.alt = `${line.grade.rating} of 10, ${line.grade.word}`;
					img.style.filter = `drop-shadow(0 0 5px ${CHESS_HEX[line.grade.rating] ?? "#000"}66)`;
					g.appendChild(img);
					row.appendChild(g);
				}
				const bubbles = el("div", "bubbles");
				bubblesOf(line.text).forEach((b, j) => {
					const btn = el("button", "bub", b);
					btn.type = "button";
					btn.dataset.k = `b${i}.${j}`;
					btn.title = "Copy";
					btn.setAttribute("aria-label", `Copy: ${b}`);
					const copy = el("button", "ib");
					copy.type = "button";
					copy.dataset.k = `c${i}.${j}`;
					setMarkup(copy, SVG.copy);
					copy.title = "Copy";
					copy.setAttribute("aria-label", "Copy");
					const press = () => {
						const d2 = now();
						if (!d2) return;
						Promise.resolve(d2.onCopy(i, j)).then((ok) => {
							if (ok && btn.isConnected) this.flashCopied(btn);
						}, () => {});
					};
					btn.addEventListener("click", press);
					copy.addEventListener("click", press);
					const one = el("div", "bl");
					one.appendChild(btn);
					one.appendChild(copy);
					bubbles.appendChild(one);
				});
				row.appendChild(bubbles);
				box.appendChild(row);
			});
			const foot = el("div", "dfoot");
			const gs = el("span", "gs");
			if (d.note) {
				if (d.note.busy) gs.appendChild(el("span", "spin"));
				gs.appendChild(el("span", void 0, d.note.text));
			}
			foot.appendChild(gs);
			const acts = el("span", "acts2");
			(d.actions ?? []).forEach((act, k) => {
				const x = el("button", void 0, act.label);
				x.type = "button";
				x.dataset.k = `act${k}`;
				x.addEventListener("click", () => now()?.actions?.[k]?.onClick());
				acts.appendChild(x);
			});
			if (d.openHref) {
				const a = el("a", void 0, "Open in RizzBot");
				prependMarkup(a, SVG.open);
				a.href = d.openHref;
				a.target = "_blank";
				a.rel = "noopener";
				acts.appendChild(a);
			}
			foot.appendChild(acts);
			box.appendChild(foot);
			wrap.appendChild(box);
			this.placeDrop();
			this.listenForOutside(true);
			if (refocus) refocusIn(wrap, refocus);
		}
		flashCopied(btn) {
			try {
				btn.animate?.([
					{
						transform: "scale(1)",
						filter: "brightness(1)"
					},
					{
						transform: "scale(0.96)",
						filter: "brightness(1.35)",
						offset: .35
					},
					{
						transform: "scale(1)",
						filter: "brightness(1)"
					}
				], {
					duration: 260,
					easing: "ease-out"
				});
			} catch {}
			btn.querySelector(".cp")?.remove();
			const tag = this.doc.createElement("span");
			tag.className = "cp";
			tag.setAttribute("aria-live", "polite");
			setMarkup(tag, SVG.check);
			tag.appendChild(this.doc.createTextNode("copied"));
			btn.appendChild(tag);
			const win = this.doc.defaultView;
			if (win) win.setTimeout(() => tag.remove(), 1200);
		}
		render(state) {
			const steady = this.state.kind === "card" && state.kind === "card" && !this.dismissed;
			if (state.kind === "card" && steady && state.progress && this.live?.fill.isConnected) {
				if (cardSignature(state) === this.cardSig) {
					this.state = state;
					const target = Math.max(.02, Math.min(1, state.progress.value));
					this.live.fill.style.width = `${Math.round(target * 100)}%`;
					this.live.step.textContent = state.progress.step;
					this.live.pct.textContent = `${Math.round(Math.min(1, state.progress.value) * 100)}%`;
					this.lastProgress = target;
					return;
				}
			}
			this.live = null;
			this.cardSig = state.kind === "card" ? cardSignature(state) : "";
			const continuing = steady && this.state.kind === "card" && (!!this.state.progress || !!this.state.keep);
			if (state.kind !== "card") this.dismissed = false;
			this.state = state;
			const wrap = this.mount();
			if (!wrap) return;
			wrap.replaceChildren();
			const el = (tag, cls, text) => {
				const n = this.doc.createElement(tag);
				if (cls) n.className = cls;
				if (text !== void 0) n.textContent = text;
				return n;
			};
			const logo = () => {
				const i = el("img");
				i.src = LOGO;
				i.alt = "";
				return i;
			};
			const glyph = (n, icon) => {
				if (icon) prependMarkup(n, SVG[icon]);
			};
			const showing = state.kind === "card" && !this.dismissed;
			wrap.classList.toggle("open", showing);
			wrap.classList.toggle("steady", showing && steady);
			this.listenForEscape(showing && state.kind === "card" && !!state.onClose);
			this.keepKeys(showing && state.kind === "card" && !!state.pictures);
			const looking = showing && state.kind === "card" && !!state.pictures;
			if (this.looking && !looking) this.keepSecondClick();
			this.looking = looking;
			if (showing && !steady) this.cardAt = Date.now();
			if (state.kind === "pill") {
				const bw = this.badgeMount();
				if (!bw) return;
				this.pillClick = state.onClick;
				const d = state.drop;
				const sig = signatureOf([
					state.label,
					!!state.ok,
					!!state.busy,
					!!state.disabled || !state.onClick,
					state.title ?? "",
					state.count ?? null,
					!!state.muted,
					!!state.wrap,
					d ? {
						open: d.open,
						lines: d.lines,
						hold: d.hold ?? null,
						note: d.note ?? null,
						href: d.openHref ?? null,
						actions: (d.actions ?? []).map((a) => a.label),
						main: !!d.onMain
					} : null
				]);
				if (sig === this.badgeSig && bw.firstChild && !(d?.open && !this.dropHost?.isConnected)) {
					this.placeBadge();
					this.placeDrop();
					return;
				}
				this.badgeSig = sig;
				const refocus = focusedKey(bw) ?? (this.refocusChip ? "arrow" : null);
				this.refocusChip = false;
				bw.replaceChildren();
				if (d) {
					this.renderChip(bw, state, d, el, logo);
					this.placeBadge();
					this.renderDrop(d, el);
					if (refocus) refocusIn(bw, refocus);
					return;
				}
				this.renderDrop(null, el);
				const b = el("button", `pill${state.ok ? " done" : ""}${state.muted ? " mute" : ""}${state.wrap ? " long" : ""}`);
				const disc = el("span", "disc");
				disc.appendChild(state.busy ? el("span", "spin") : logo());
				b.appendChild(disc);
				b.appendChild(el("span", void 0, state.label));
				if (state.ok) {
					const c = el("span", "tail");
					setMarkup(c, SVG.ok);
					b.appendChild(c);
				}
				if (state.title) b.title = state.title;
				b.disabled = !!state.disabled || !state.onClick;
				b.addEventListener("click", (e) => {
					e.stopPropagation();
					this.pillClick?.();
				});
				bw.appendChild(b);
				this.placeBadge();
				return;
			}
			this.placeBadge();
			this.renderDrop(null, el);
			if (state.kind === "hidden" || this.dismissed) return;
			const mod = el("div", "mod");
			mod.setAttribute("role", "dialog");
			mod.setAttribute("aria-label", state.title);
			if (state.onClose) {
				const x = el("button", "x");
				x.setAttribute("aria-label", "Close");
				setMarkup(x, SVG.x);
				x.addEventListener("click", () => this.close());
				mod.appendChild(x);
			}
			if (state.onBack && !state.dot) {
				const back = el("button", "back", "Back");
				back.type = "button";
				prependMarkup(back, SVG.back);
				back.addEventListener("click", () => {
					if (this.state.kind === "card") this.state.onBack?.();
				});
				mod.appendChild(back);
			}
			if ((state.pair || state.picker) && !state.dot) mod.classList.add("who");
			const face = (src, cls, initial) => {
				if (src) {
					const i = el("img", cls);
					i.src = src;
					i.alt = "";
					return i;
				}
				return el("div", cls, initial ?? "");
			};
			const textLink = (l) => {
				const a = el("a", "tlink", l.label);
				appendMarkup(a, SVG.open);
				a.href = l.href;
				a.target = "_blank";
				a.rel = "noopener";
				return a;
			};
			const sentence = (t) => t.charAt(0).toUpperCase() + t.slice(1);
			if (state.dot) {
				mod.classList.add("answer");
				const ans = el("div", "ans");
				const disc = el("span", "adisc");
				disc.appendChild(logo());
				ans.appendChild(disc);
				const h = el("h3", "atitle");
				const dot = el("span", `adot ${state.dot}`);
				dot.setAttribute("aria-hidden", "true");
				h.appendChild(dot);
				h.appendChild(this.doc.createTextNode(state.title));
				ans.appendChild(h);
				const [first, ...more] = state.text ?? [];
				const row = el("div", "adesc");
				if (first) row.appendChild(el("span", void 0, sentence(first)));
				if (state.textLink) row.appendChild(textLink(state.textLink));
				if (row.childElementCount) ans.appendChild(row);
				for (const t of more) ans.appendChild(el("div", "anote", sentence(t)));
				mod.appendChild(ans);
			} else if (state.pair) {
				const pair = el("div", "pair");
				const side = (f) => {
					const p = el("div", "p");
					p.appendChild(face(f.picture, "face", f.initial));
					const nm = el("div", "nm");
					nm.appendChild(el("b", void 0, f.name));
					nm.appendChild(el("small", void 0, f.sub));
					p.appendChild(nm);
					return p;
				};
				pair.appendChild(side(state.pair.left));
				const join = el("div", "join");
				const knot = el("i");
				setMarkup(knot, SVG.link);
				join.appendChild(knot);
				pair.appendChild(join);
				pair.appendChild(side(state.pair.right));
				mod.appendChild(pair);
			} else if (state.portrait) {
				const pr = el("div", "portrait");
				pr.appendChild(face(state.portrait.picture, "face", state.portrait.initial));
				mod.appendChild(pr);
			} else if (state.picker || state.pictures) {} else {
				const icon = state.icon ?? "dot";
				const mark = el("div", `mark${icon === "spin" ? " working" : ""}`);
				mark.appendChild(logo());
				if (icon === "ok" || icon === "warn" || icon === "error") {
					const st = el("span", `st ${icon}`);
					setMarkup(st, SVG[icon]);
					mark.appendChild(st);
				}
				mod.appendChild(mark);
			}
			if (!state.dot) {
				mod.appendChild(el("h3", void 0, state.title));
				if (state.chip) {
					const u = el("div", "under");
					const c = el("span", "hchip");
					setMarkup(c, SVG.instagram);
					c.appendChild(el("span", void 0, state.chip));
					u.appendChild(c);
					mod.appendChild(u);
				}
				if (state.tag) {
					const u = el("div", "under");
					const t = el("span", "tag", state.tag);
					prependMarkup(t, SVG.check);
					u.appendChild(t);
					mod.appendChild(u);
				}
				for (const t of state.text ?? []) mod.appendChild(el("p", void 0, sentence(t)));
				if (state.textLink) mod.appendChild(textLink(state.textLink));
			}
			const content = el("div", "content");
			let main = null;
			if (state.pictures && !state.dot) {
				mod.classList.add("look");
				const shots = el("div", "shots");
				let coming = state.pictures.length;
				for (const p of state.pictures) {
					const shot = el("div", "shot");
					const size = `width:min(100%, calc(clamp(150px, 100vh - ${p.caption ? 430 : 345}px, 54vh) * ${p.width / p.height}));aspect-ratio:${p.width} / ${p.height}`;
					const img = el("img", "pic");
					img.alt = "The picture RizzBot will use";
					img.setAttribute("style", size);
					img.addEventListener("load", () => {
						if (--coming > 0 || !main?.isConnected) return;
						main.disabled = false;
						if (!wrap.contains(wrap.getRootNode().activeElement)) main.focus({ preventScroll: true });
					});
					img.addEventListener("error", () => {
						const gone = el("div", "pic", "This picture did not load");
						gone.setAttribute("style", size);
						img.replaceWith(gone);
					});
					img.src = p.src;
					shot.appendChild(img);
					if (p.caption) shot.appendChild(el("small", void 0, p.caption));
					shots.appendChild(shot);
				}
				content.appendChild(shots);
			}
			let input = null;
			if (state.input) {
				input = el("input");
				input.type = "text";
				input.value = state.input.value;
				input.placeholder = state.input.placeholder ?? "";
				input.setAttribute("aria-label", state.input.label);
				input.maxLength = 40;
				input.spellcheck = false;
				for (const t of [
					"keydown",
					"keyup",
					"keypress"
				]) input.addEventListener(t, (e) => e.stopPropagation());
				content.appendChild(input);
			}
			let slide = null;
			if (!continuing) this.lastProgress = .02;
			if (state.progress) {
				const bar = el("div", "bar");
				const fill = el("div", "fill");
				const target = Math.max(.02, Math.min(1, state.progress.value));
				fill.style.width = `${Math.round(this.lastProgress * 100)}%`;
				slide = {
					fill,
					to: target
				};
				this.lastProgress = target;
				bar.appendChild(fill);
				content.appendChild(bar);
				const step = el("div", "stepline");
				const stepText = el("span", void 0, state.progress.step);
				const pct = el("span", void 0, `${Math.round(Math.min(1, state.progress.value) * 100)}%`);
				step.appendChild(stepText);
				step.appendChild(pct);
				content.appendChild(step);
				this.live = {
					fill,
					step: stepText,
					pct
				};
			}
			if (state.checklist?.length) {
				const list = el("div", "list");
				for (const item of state.checklist) {
					const row = el("div", `row ${item.state}`);
					if (item.state === "running") row.appendChild(el("span", "ping"));
					else {
						const ic = el("span", `ic ${item.state}`);
						setMarkup(ic, SVG[item.state === "done" ? "ok" : item.state === "skipped" ? "dash" : "warn"]);
						row.appendChild(ic);
					}
					row.appendChild(el("span", void 0, item.label));
					if (item.detail) row.appendChild(el("span", "r", item.detail));
					list.appendChild(row);
				}
				content.appendChild(list);
			}
			if (state.count && !state.dot) {
				const c = el("div", "count", String(state.count.value));
				c.appendChild(el("small", void 0, state.count.label));
				content.appendChild(c);
			}
			if (state.facts?.length && !state.dot) {
				const f = el("div", "facts");
				for (const fact of state.facts) {
					const cell = el("div");
					cell.appendChild(el("b", void 0, fact.value));
					cell.appendChild(el("small", void 0, fact.label));
					f.appendChild(cell);
				}
				content.appendChild(f);
			}
			let pickButton = null;
			let search = null;
			if (state.picker && !state.dot) {
				const pk = state.picker;
				const now = () => this.state.kind === "card" ? this.state.picker : void 0;
				const find = el("div", "find");
				setMarkup(find, SVG.find);
				search = el("input");
				search.type = "search";
				search.placeholder = pk.search;
				search.setAttribute("aria-label", pk.search);
				search.maxLength = 40;
				search.spellcheck = false;
				search.autocomplete = "off";
				for (const t of [
					"keydown",
					"keyup",
					"keypress"
				]) search.addEventListener(t, (e) => e.stopPropagation());
				find.appendChild(search);
				content.appendChild(find);
				const list = el("div", "picks");
				content.appendChild(list);
				const go = el("button", "btn rose", pk.idle);
				go.type = "button";
				go.disabled = true;
				pickButton = go;
				let picked = null;
				const pictures = new Map();
				const IO = this.doc.defaultView?.IntersectionObserver;
				const loadInto = (key, slot) => {
					const ask = now()?.picture;
					if (!ask) return;
					let p = pictures.get(key);
					if (!p) {
						p = ask(key).catch(() => null);
						pictures.set(key, p);
					}
					p.then((src) => {
						if (!src || !src.startsWith("data:image/") || !slot.isConnected) return;
						const img = el("img", "face");
						img.src = src;
						img.alt = "";
						slot.replaceWith(img);
					});
				};
				let watch = null;
				let fill = () => {};
				const label = () => {
					const row = pk.rows.find((r) => r.key === picked);
					go.replaceChildren();
					go.textContent = row ? `${pk.action} ${row.name}` : pk.idle;
					prependMarkup(go, SVG.link);
					go.disabled = !row;
				};
				const draw = () => {
					watch?.disconnect();
					watch = IO ? new IO((entries) => {
						for (const e of entries) {
							if (!e.isIntersecting) continue;
							watch?.unobserve(e.target);
							loadInto(e.target.dataset.pic ?? "", e.target);
						}
					}, {
						root: list,
						rootMargin: "80px"
					}) : null;
					const q = search.value.trim().toLowerCase();
					const shown = pk.rows.filter((r) => !q || r.name.toLowerCase().includes(q));
					list.replaceChildren();
					list.scrollTop = 0;
					if (!shown.length) list.appendChild(el("div", "nobody", pk.empty));
					const likely = shown.filter((r) => r.hit);
					const others = shown.filter((r) => !r.hit);
					const items = likely.length ? [
						pk.headings[0],
						...likely,
						...others.length ? [pk.headings[1], ...others] : []
					] : shown;
					let unseen = 0;
					const rowOf = (r) => {
						const b = el("button", "pick");
						b.type = "button";
						b.setAttribute("aria-pressed", String(r.key === picked));
						const f = face(r.picture, "face", (r.name.trim()[0] ?? "?").toUpperCase());
						b.appendChild(f);
						if (!r.picture && pk.picture) {
							f.dataset.pic = r.key;
							if (watch) watch.observe(f);
							else if (unseen++ < 12) loadInto(r.key, f);
						}
						const t = el("div", "t");
						const n = el("div", "n");
						n.appendChild(el("b", void 0, r.name));
						if (r.badge) n.appendChild(el("span", "app", r.badge));
						t.appendChild(n);
						if (r.sub) t.appendChild(el("small", void 0, r.sub));
						b.appendChild(t);
						const end = el("div", "end");
						if (r.hit) end.appendChild(el("span", "hit", r.hit));
						if (r.when) end.appendChild(el("span", "when", r.when));
						b.appendChild(end);
						b.addEventListener("click", () => {
							picked = r.key;
							for (const o of Array.from(list.querySelectorAll(".pick"))) o.setAttribute("aria-pressed", String(o === b));
							label();
						});
						return b;
					};
					const rest = el("div");
					if (items.length) list.appendChild(rest);
					let drawn = 0;
					fill = () => {
						if (drawn === items.length) return;
						const upTo = Math.min(items.length, Math.ceil((list.scrollTop + list.clientHeight) / PICK_PX) + PICKS_AHEAD);
						if (drawn >= upTo) return;
						for (; drawn < upTo; drawn++) {
							const it = items[drawn];
							rest.before(typeof it === "string" ? el("div", "grp", it) : rowOf(it));
						}
						if (drawn === items.length) rest.remove();
						else rest.style.height = `${(items.length - drawn) * PICK_PX - PICK_GAP_PX}px`;
					};
					fill();
				};
				list.addEventListener("scroll", () => fill(), { passive: true });
				search.addEventListener("input", () => {
					picked = null;
					label();
					draw();
				});
				go.addEventListener("click", () => {
					if (picked) now()?.onPick(picked);
				});
				label();
				draw();
			}
			const buttons = state.buttons ?? [];
			if (buttons.length || state.link || pickButton) {
				const row = el("div", "btns");
				if (pickButton) row.appendChild(pickButton);
				let link = null;
				if (state.link) {
					link = el("a", `btn ${state.link.muted ? "muted" : "rose"}`, state.link.label);
					glyph(link, state.link.icon);
					link.href = state.link.href;
					link.target = "_blank";
					link.rel = "noopener";
					if (state.link.first) row.appendChild(link);
				}
				buttons.forEach((btn, i) => {
					const b = el("button", `btn${btn.blue ? " blue" : btn.primary ? " rose" : btn.quiet ? " quiet" : ""}`, btn.label);
					glyph(b, btn.icon);
					b.disabled = !!btn.disabled;
					b.addEventListener("click", () => {
						const now = this.state.kind === "card" ? this.state.buttons?.[i] : void 0;
						if (now && !now.disabled) now.onClick(input?.value ?? "");
					});
					row.appendChild(b);
				});
				if (link && !state.link?.first) row.appendChild(link);
				content.appendChild(row);
				if (state.pictures) main = row.querySelector(".btn.rose");
				if (main) main.disabled = true;
			}
			if (content.childElementCount) mod.appendChild(content);
			wrap.appendChild(mod);
			if (slide) {
				slide.fill.offsetWidth;
				slide.fill.style.width = `${Math.round(slide.to * 100)}%`;
			}
			if (input) {
				const primary = buttons.find((b) => b.primary);
				const field = input;
				if (primary) field.addEventListener("keydown", (e) => e.key === "Enter" && primary.onClick(field.value));
				field.focus();
				field.select();
			}
			if (search) search.focus();
		}
	};
	var SHARE = .6;
	var SPAN = 10;
	SHARE * SPAN;
	var POINTS = [
		0,
		.5,
		1,
		1.5,
		2,
		3,
		4,
		5,
		6.5,
		8,
		10,
		12.5,
		15,
		18,
		22,
		27,
		33,
		40,
		50,
		65,
		80,
		100
	];
	function fillAt(ms, usualMs) {
		return 1 - Math.exp(-Math.max(0, ms) / (Math.max(1, usualMs) * SHARE));
	}
	function sinceFor(full, usualMs, now = Date.now()) {
		return Math.round(now + Math.log(1 - Math.min(.999, full)) * Math.max(1, usualMs) * SHARE);
	}
	var curveFrames = (name, draw) => `@keyframes ${name} { ${POINTS.map((x) => `${x}% { ${draw(1 - Math.exp(-x / 100 * SPAN))}; }`).join(" ")} }`;
	var FILL_CSS = `
.fill { position: relative; overflow: hidden; width: 100%; height: 100%; transform-origin: 0 50%; animation: rzfill calc(var(--usual) * 6) linear var(--since) both; }
.fill::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .34) 50%, transparent 70%); animation: rzlight 1.8s linear var(--since) infinite; }
${curveFrames("rzfill", (k) => `transform: scaleX(${k.toFixed(4)})`)}
@keyframes rzlight { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
`;
	var waits = new WeakMap();
	var waitOf = (el) => waits.get(el) ?? null;
	function byWait(el, wait, now = Date.now()) {
		el.style.setProperty("--usual", `${Math.round(wait.usualMs)}ms`);
		waits.set(el, wait);
		toClock(el, now);
	}
	function bar(doc, wait, now = Date.now()) {
		const fill = doc.createElement("div");
		fill.className = "fill";
		byWait(fill, wait, now);
		return fill;
	}
	function toClock(el, now) {
		const wait = waits.get(el);
		el.style.setProperty("--since", `${-Math.round(wait ? Math.max(0, now - wait.since) : now % 1e3)}ms`);
	}
	function onClock(root, now = Date.now()) {
		for (const el of Array.from(root.querySelectorAll(".fill, .ghosts, .spin"))) toClock(el, now);
	}
	function readFullMeter(v) {
		if (!v || typeof v !== "object") return null;
		const o = v;
		const kind = o.kind === "session" || o.kind === "week" || o.kind === "capacity" ? o.kind : null;
		const resetsAt = typeof o.resets_at === "string" && Number.isFinite(Date.parse(o.resets_at)) ? o.resets_at : null;
		const sentence = str$4(o.sentence)?.trim() ?? null;
		if (!kind || !resetsAt || !sentence) return null;
		return {
			kind,
			resetsAt,
			sentence,
			plansUrl: typeof o.plans_url === "string" && o.plans_url.startsWith("/") && !o.plans_url.startsWith("//") ? o.plans_url : null
		};
	}
	function fullMeterOf(e) {
		return e instanceof ApiError && e.status === 402 ? readFullMeter(e.body?.full_meter) : null;
	}
	function meterLive(m, now = Date.now()) {
		return Date.parse(m.resetsAt) > now;
	}
	function meterShown(pressed, answer, now = Date.now()) {
		for (const m of [pressed, answer?.fullMeter]) if (m && meterLive(m, now)) return m;
		return null;
	}
	function plansHref(origin, m) {
		return m.plansUrl ? origin + m.plansUrl : null;
	}
	function planLinkFor(e, origin) {
		if (!(e instanceof ApiError) || e.status !== 402) return null;
		const full = fullMeterOf(e);
		if (!full) return {
			label: "See your plan",
			icon: "open",
			href: `${origin}/me#plan`
		};
		const href = plansHref(origin, full);
		return href ? {
			label: "See plans",
			icon: "open",
			href
		} : null;
	}
	var MeterClock = class {
		win;
		fire;
		now;
		timer = null;
		at = null;
		constructor(win, fire, now = () => Date.now()) {
			this.win = win;
			this.fire = fire;
			this.now = now;
		}
		watch(m) {
			const at = m ? Date.parse(m.resetsAt) : null;
			if (at === this.at) return;
			if (at === null && this.at !== null && this.at <= this.now()) return;
			if (this.timer !== null) this.win.clearTimeout(this.timer);
			this.timer = null;
			this.at = at;
			if (at === null) return;
			const wait = Math.min(Math.max(0, at - this.now()) + METER_SLACK_MS, 2e9);
			this.timer = this.win.setTimeout(() => {
				this.timer = null;
				this.at = null;
				this.fire();
			}, wait);
		}
	};
	var METER_SLACK_MS = 2e3;
	function failedLine(answer, drafting) {
		return answer?.failed && !drafting ? answer.failed.why : null;
	}
	function draftsPath(who) {
		const q = [];
		const add = (k, v) => {
			if (v) q.push(`${k}=${encodeURIComponent(v)}`);
		};
		if ("tinder_match" in who) {
			add("tinder_match", who.tinder_match);
			add("tinder_person", who.tinder_person);
		} else if ("gm_conv" in who) add("gm_conv", who.gm_conv);
		else {
			add("ig_id", who.ig_id);
			add("ig_user", who.ig_user);
		}
		return `/api/connect/drafts?${q.join("&")}`;
	}
	function numberHeader(who) {
		return "gm_conv" in who && who.gm_number ? { "x-pl-number": who.gm_number } : void 0;
	}
	var str$4 = (v) => typeof v === "string" && v.trim() ? v : null;
	var ms = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null;
	var past = (at) => Math.min(at, Date.now());
	var writes = (a) => a.job ? a.job.writing : a.drafting;
	var says = (a) => signatureOf({
		...a,
		draftInMs: null,
		job: a.job && {
			...a.job,
			elapsedMs: 0
		}
	});
	function readJob(v, drafting, lines) {
		if (!v || typeof v !== "object") return null;
		const j = v;
		return {
			stage: str$4(j.stage)?.trim() ?? null,
			look: j.look === "draft" || j.look === "import" || j.look === "other" ? j.look : drafting ? "draft" : "other",
			elapsedMs: ms(j.elapsed_ms) ?? 0,
			usualMs: ms(j.usual_ms) || draftTiming.usualMs,
			writing: typeof j.writing === "boolean" ? j.writing : drafting && !lines,
			stop: typeof j.stop === "boolean" ? j.stop : drafting,
			asked: j.asked === true
		};
	}
	function readGrade(v) {
		const g = v;
		const g2 = g;
		const r = typeof g?.rating === "number" && Number.isInteger(g.rating) && g.rating >= 1 && g.rating <= 10 ? g.rating : null;
		return r ? {
			rating: r,
			word: str$4(g.word) ?? String(r),
			we: str$4(g2?.we)?.trim() ?? null
		} : null;
	}
	function readDrafts(raw) {
		const r = raw ?? {};
		const g = r.girl;
		const girl = g && str$4(g.slug) ? {
			slug: str$4(g.slug),
			name: str$4(g.name) ?? str$4(g.slug)
		} : null;
		const d = r.drafts;
		let drafts = null;
		if (girl && d && str$4(d.id) && Array.isArray(d.lines)) {
			const lines = d.lines.flatMap((l) => {
				const o = l;
				return typeof o?.index === "number" && Number.isInteger(o.index) && o.index >= 0 && str$4(o.text) ? [{
					index: o.index,
					text: String(o.text),
					grade: readGrade(o.grade)
				}] : [];
			});
			const h = d.hold;
			if (lines.length) drafts = {
				id: str$4(d.id),
				created_at: str$4(d.created_at) ?? "",
				lines,
				words: str$4(d.thoughts)?.trim() ?? null,
				ask: str$4(d.ask)?.trim() ?? null,
				worked: typeof d.worked === "number" && Number.isInteger(d.worked) && d.worked >= 1 ? d.worked : null,
				hold: h && str$4(h.title) ? {
					kind: h.kind === "react" || h.kind === "wait" ? h.kind : "no_reply",
					title: str$4(h.title),
					why: str$4(h.why) ?? ""
				} : null,
				move: readMove(d.move, girl.name),
				grading: d.grading === true,
				graded: d.graded === true || lines.some((l) => l.grade)
			};
		}
		const sd = r.said;
		const fl = r.failed;
		const failedWhy = girl && fl ? str$4(fl.why)?.trim() : null;
		const saidWords = girl && sd ? str$4(sd.thoughts)?.trim() : null;
		return {
			girl,
			drafts,
			said: saidWords ? {
				ask: str$4(sd.ask)?.trim() ?? null,
				words: saidWords,
				at: str$4(sd.at) ?? "",
				worked: typeof sd.worked === "number" && Number.isInteger(sd.worked) && sd.worked >= 1 ? sd.worked : null
			} : null,
			drafting: r.drafting === true,
			lastFrom: r.last_from === "him" || r.last_from === "her" ? r.last_from : null,
			lastAt: typeof r.last_at === "string" && Number.isFinite(Date.parse(r.last_at)) ? Date.parse(r.last_at) : null,
			app: str$4(r.app)?.trim() ?? null,
			failed: failedWhy ? {
				at: str$4(fl.at) ?? "",
				why: failedWhy
			} : null,
			fullMeter: girl ? readFullMeter(r.full_meter) : null,
			job: readJob(r.job, r.drafting === true, !!drafts),
			draftInMs: girl ? ms(r.draft_in_ms) : null
		};
	}
	function whoBody(who) {
		const out = {};
		for (const [k, v] of Object.entries(who)) if (typeof v === "string" && v) out[k] = v;
		return out;
	}
	var readStarted = (r) => {
		const o = r ?? {};
		return o.started === true ? {
			started: true,
			joined: o.joined === true
		} : {
			started: false,
			why: str$4(o.why) ?? "busy"
		};
	};
	async function pressSuggest(api, who) {
		return readStarted(await api.call("POST", "/api/connect/suggest", {
			...whoBody(who),
			press: true
		}, 3e4));
	}
	async function askRizzBot(api, who, text, setId) {
		return readStarted(await api.call("POST", "/api/connect/ask", {
			...whoBody(who),
			text,
			...setId ? { suggestion_id: setId } : {}
		}, 3e4));
	}
	async function stopDraft(api, who) {
		try {
			return (await api.call("POST", "/api/connect/stop", whoBody(who), 3e4)).stopped === true;
		} catch (e) {
			if (e instanceof ApiError && e.status === 404) throw new ApiError("She is not in RizzBot any more, so there is nothing to stop.", 404, e.body);
			throw e;
		}
	}
	async function fetchDrafts(api, who) {
		const extra = numberHeader(who);
		return readDrafts(await (extra ? api.call("GET", draftsPath(who), void 0, 2e4, extra) : api.call("GET", draftsPath(who), void 0, 2e4)));
	}
	async function sendDraft(api, slug, drafts, line, app) {
		await api.call("POST", `/api/girls/${encodeURIComponent(slug)}/sent`, {
			text: line.text,
			suggestion_id: drafts.id,
			candidate_index: line.index,
			bubbles: true,
			app
		}, 3e4);
	}
	async function copyForText(doc, press, number) {
		const copied = await copyText(doc, press.copy);
		if (!press.tab || !number) return null;
		return copied ? "Her number is copied. Paste it there: her drafts wait in that chat." : `Her number is ${number}. Type it there: her drafts wait in that chat.`;
	}
	async function moveChat(api, slug, app) {
		try {
			await api.call("POST", `/api/girls/${encodeURIComponent(slug)}/chat-app`, { platform: app }, 3e4);
		} catch (e) {
			if (!(e instanceof ApiError) || e.status >= 400 && e.status < 429) throw e;
			throw new ApiError(`${e.status ? "RizzBot had a problem, so it" : e.message === "RizzBot Connect was updated or turned off. Reload this page." ? `${RELOAD} RizzBot` : "RizzBot could not be reached, so it"} may not know that you text her now. You can set her chat's app on her page.`, e.status, null);
		}
	}
	async function stayHere(api, slug, setId, app) {
		await api.call("POST", `/api/girls/${encodeURIComponent(slug)}/chat-app`, {
			stay: setId,
			platform: app
		}, 3e4);
	}
	async function stillOwed(api, who, setId, app) {
		const now = await fetchDrafts(api, who).catch(() => null);
		if (now?.drafts?.id === setId && !now.drafts.move) return false;
		return !now || app === void 0 || now.app === app;
	}
	var moveTiming = { backMs: 2e3 };
	var Moves = class {
		doc;
		win;
		last = Promise.resolve();
		constructor(doc, win) {
			this.doc = doc;
			this.win = win;
		}
		tell(call, owed) {
			const told = this.last.then(() => this.surely(call, owed));
			this.last = told.catch(() => {});
			return told;
		}
		async surely(call, owed) {
			const hidden = () => this.doc.visibilityState === "hidden";
			let left = hidden();
			let back = () => {};
			const again = new Promise((r) => back = r).then(() => new Promise((r) => this.win.setTimeout(() => r(false), moveTiming.backMs)));
			const look = () => {
				if (hidden()) left = true;
				else if (left) back();
			};
			this.doc.addEventListener("visibilitychange", look);
			try {
				if (await Promise.race([call().then(() => true), again])) return;
			} catch (e) {
				if (!left || !(e instanceof ApiError && e.status === 0)) throw e;
				await again;
			} finally {
				this.doc.removeEventListener("visibilitychange", look);
			}
			if (await owed()) await call();
		}
	};
	function staleSets(host, key, kept = 60) {
		const all = () => {
			const v = host.get(key, {});
			return v && typeof v === "object" ? v : {};
		};
		const put = (chat, set) => {
			const next = { ...all() };
			delete next[chat];
			if (set !== null) next[chat] = set;
			const keys = Object.keys(next);
			for (const k of keys.slice(0, Math.max(0, keys.length - kept))) delete next[k];
			host.set(key, next);
		};
		return {
			of: (chat) => all()[chat] ?? null,
			add: (chat, set) => put(chat, set),
			put
		};
	}
	var pressTiming = {
		maxMs: 24e4,
		gapMs: 1e3
	};
	async function pressUntilFree(win, press, off) {
		for (const until = Date.now() + pressTiming.maxMs;;) {
			if (off()) return null;
			const r = await press();
			if (r.started) return r;
			if (off()) return null;
			if (r.why !== "busy" || Date.now() >= until) return r;
			await new Promise((done) => win.setTimeout(done, pressTiming.gapMs));
		}
	}
	var draftTiming = {
		pollMs: 3e3,
		soonMs: 700,
		nearMs: 250,
		dueShare: .65,
		nearShare: 1.5,
		lateMs: 15e3,
		usualMs: 3100,
		gradeMs: 4200,
		aroundMs: 600,
		slackMs: 350,
		followMaxMs: 9e5,
		graceMs: 2e4
	};
	var DraftsWatch = class {
		api;
		onChange;
		gap;
		win;
		answers = new Map();
		inFlight = new Set();
		gradeTimers = new Map();
		gradeSince = new Map();
		queued = new Map();
		expecting = new Map();
		runSince = new Map();
		waits = new Map();
		pressed = new Set();
		usualMs = draftTiming.usualMs;
		tried = new Map();
		times = new WeakMap();
		moments = 0;
		forgotten = new Map();
		constructor(api, onChange, gap = () => handTiming.gapMs, win = globalThis) {
			this.api = api;
			this.onChange = onChange;
			this.gap = gap;
			this.win = win;
		}
		get(key) {
			return this.answers.get(key)?.answer;
		}
		moment() {
			return ++this.moments;
		}
		askedAt(answer) {
			return this.times.get(answer)?.asked ?? null;
		}
		landedAt(answer) {
			return this.times.get(answer)?.landed ?? null;
		}
		expect(key, who, joined = false) {
			const had = this.answers.get(key);
			this.expecting.set(key, {
				before: had ? had.answer.drafts?.id ?? null : this.forgotten.get(key) ?? null,
				failed: had?.answer.failed?.at ?? null,
				at: Date.now(),
				from: this.moment(),
				seen: false,
				joined
			});
			this.runSince.delete(key);
			this.pressed.delete(key);
			this.refresh(key, who, true);
		}
		runOver(key, who, why) {
			const e = this.expecting.get(key);
			if (e && (e.seen || Date.now() - e.at >= draftTiming.graceMs || why !== "other")) {
				e.seen = true;
				e.from = this.moment();
			}
			this.refresh(key, who, true);
		}
		expectedSince(key) {
			return this.expecting.get(key)?.at ?? null;
		}
		forget(key, who, hers) {
			const had = this.answers.get(key);
			if (had) this.forgotten.set(key, had.answer.drafts?.id ?? null);
			this.answers.delete(key);
			if (had && writes(had.answer) && !this.expecting.has(key)) this.expecting.set(key, {
				before: had.answer.drafts?.id ?? null,
				failed: null,
				at: Date.now(),
				from: 0,
				seen: true
			});
			this.runOver(key, who, hers ? "her" : "other");
		}
		look(key, who) {
			if (!this.api().connected()) return Promise.resolve(null);
			const from = this.moment();
			return new Promise((done) => {
				this.waiting.push({
					key,
					from,
					done
				});
				this.refresh(key, who, true);
			});
		}
		waiting = [];
		answerLooks(key, asked, answer) {
			for (let i = this.waiting.length - 1; i >= 0; i--) {
				const w = this.waiting[i];
				if (w.key !== key || asked < w.from) continue;
				this.waiting.splice(i, 1);
				w.done(answer);
			}
		}
		clear() {
			for (const t of this.gradeTimers.values()) this.win.clearTimeout(t);
			for (const m of [
				this.answers,
				this.gradeTimers,
				this.gradeSince,
				this.queued,
				this.expecting,
				this.runSince,
				this.waits,
				this.tried,
				this.forgotten
			]) m.clear();
			this.pressed.clear();
			this.epoch++;
			for (const w of this.waiting.splice(0)) w.done(null);
		}
		epoch = 0;
		heard(key, answer, asked) {
			const e = this.expecting.get(key);
			if (!e || asked < e.from) return;
			if (writes(answer)) {
				if (answer.job && !e.seen) this.pace(key, answer.job);
				e.seen = true;
			} else if (e.seen || e.joined || answer.job || answer.failed && answer.failed.at !== e.failed) this.expecting.delete(key);
		}
		pace(key, job) {
			const w = this.waits.get(key);
			const usualMs = job.usualMs + draftTiming.aroundMs;
			if (!w || Math.abs(usualMs - w.usualMs) <= w.usualMs / 4) return;
			const full = Math.max(fillAt(Date.now() - w.since, w.usualMs), fillAt(job.elapsedMs, usualMs));
			this.waits.set(key, {
				...w,
				since: sinceFor(full, usualMs),
				usualMs
			});
		}
		expected(key) {
			const e = this.expecting.get(key);
			if (!e) return false;
			e.at = past(e.at);
			const had = this.answers.get(key);
			const a = had?.answer;
			const landed = !!a?.drafts && a.drafts.id !== e.before;
			const saidNo = !!had && past(had.at) - e.at > draftTiming.graceMs && !a?.drafting;
			if (landed || saidNo || Date.now() - e.at > draftTiming.followMaxMs) {
				this.expecting.delete(key);
				return false;
			}
			return true;
		}
		drafting(key) {
			if (this.expected(key)) return true;
			const a = this.answers.get(key)?.answer;
			return !!a?.girl && (a.job ? a.job.writing : a.draftInMs === 0 || a.drafting && !a.drafts);
		}
		begin(key, { usualMs, asked } = {}) {
			this.waits.set(key, {
				since: Date.now(),
				usualMs: usualMs ?? this.usualMs + draftTiming.aroundMs,
				...asked ? { asked } : {}
			});
			this.pressed.add(key);
		}
		wait(key, on = this.drafting(key)) {
			if (!on) {
				this.waits.delete(key);
				this.pressed.delete(key);
				return null;
			}
			const had = this.waits.get(key);
			if (had) had.since = past(had.since);
			if (had) return had;
			const read = this.answers.get(key);
			const job = read?.answer.job;
			const wait = job?.writing ? {
				since: past(read.at) - job.elapsedMs,
				usualMs: job.usualMs + draftTiming.aroundMs,
				...job.asked ? { asked: true } : {}
			} : {
				since: this.expecting.get(key)?.at ?? Date.now(),
				usualMs: this.usualMs + draftTiming.aroundMs
			};
			this.waits.set(key, wait);
			return wait;
		}
		lookIn(since, usualMs, lines = false) {
			const t = draftTiming;
			const gone = Date.now() - since;
			const due = usualMs * t.dueShare - gone;
			const soon = lines && gone < usualMs * t.nearShare ? t.nearMs : t.soonMs;
			if (due > soon) return Math.min(due, t.pollMs);
			return Math.min(-due > t.lateMs ? t.pollMs : soon, t.pollMs);
		}
		refresh(key, who, force = false) {
			const api = this.api();
			if (!api.connected()) return this.answerLooks(key, Infinity, null);
			if (this.inFlight.has(key)) {
				if (force) this.queued.set(key, who);
				return;
			}
			const had = this.answers.get(key);
			const age = Date.now() - (this.tried.get(key) ?? 0);
			if (!force && age >= 0 && age < this.gap()) return;
			this.tried.set(key, Date.now());
			const asked = this.moment();
			const { epoch } = this;
			this.inFlight.add(key);
			fetchDrafts(api, who).then((answer) => {
				if (epoch !== this.epoch) return this.answerLooks(key, asked, null);
				const before = had ? says(had.answer) : "";
				const was = this.drafting(key);
				this.times.set(answer, {
					asked,
					landed: this.moment()
				});
				this.forgotten.delete(key);
				this.answers.set(key, {
					at: Date.now(),
					answer,
					who
				});
				if (answer.job?.look === "draft") this.usualMs = answer.job.usualMs;
				this.heard(key, answer, asked);
				const w = this.waits.get(key);
				if (w && this.pressed.has(key) && answer.job && !answer.job.writing && answer.job.look !== "draft") this.waits.set(key, {
					...w,
					since: Date.now(),
					usualMs: this.usualMs + draftTiming.aroundMs
				});
				if (says(answer) !== before || this.drafting(key) !== was) this.onChange();
				this.follow(key, answer, who);
				this.answerLooks(key, asked, answer);
			}).catch(() => {
				if (epoch !== this.epoch) return this.answerLooks(key, asked, null);
				this.follow(key, had?.answer ?? {
					girl: null,
					drafts: null,
					said: null,
					drafting: false,
					lastFrom: null,
					lastAt: null,
					app: null,
					job: null,
					draftInMs: null,
					failed: null,
					fullMeter: null
				}, who);
				this.answerLooks(key, asked, null);
			}).finally(() => {
				this.inFlight.delete(key);
				const next = this.queued.get(key);
				if (next) {
					this.queued.delete(key);
					this.refresh(key, next, true);
				}
			});
		}
		follow(key, answer, who) {
			const t = this.gradeTimers.get(key);
			if (t !== void 0) {
				this.win.clearTimeout(t);
				this.gradeTimers.delete(key);
			}
			const writing = this.drafting(key);
			const { job } = answer;
			let wait = null;
			if (answer.drafts?.grading && !writing) {
				const since = this.gradeSince.get(key) ?? Date.now();
				this.gradeSince.set(key, since);
				if (Date.now() - since <= 18e4) wait = this.lookIn(since, draftTiming.gradeMs);
			} else this.gradeSince.delete(key);
			if (writing || job) {
				const since = this.runSince.get(key) ?? Date.now();
				this.runSince.set(key, since);
				const w = writing && !job?.writing ? this.wait(key) : null;
				let look;
				if (w) look = this.lookIn(w.since, w.usualMs, true);
				else if (job && (writing || job.look !== "draft")) look = this.lookIn(past(this.answers.get(key)?.at ?? Date.now()) - job.elapsedMs, job.usualMs, writing && job.look === "draft");
				else look = draftTiming.pollMs;
				if (Date.now() - since <= draftTiming.followMaxMs) wait = Math.min(wait ?? Infinity, look);
			} else this.runSince.delete(key);
			if (!writing) {
				if (!this.pressed.has(key)) this.waits.delete(key);
				const startsIn = (answer.draftInMs ?? 0) - (Date.now() - (this.answers.get(key)?.at ?? Date.now()));
				if (startsIn > 0) wait = startsIn + draftTiming.slackMs;
			}
			if (wait === null) return;
			this.gradeTimers.set(key, this.win.setTimeout(() => {
				this.gradeTimers.delete(key);
				if (this.gap() === Infinity && !this.drafting(key)) this.tried.delete(key);
				else this.refresh(key, who, true);
			}, wait));
		}
	};
	var DraftsDrop = class {
		o;
		open = null;
		snapshot = null;
		constructor(o) {
			this.o = o;
		}
		pill(key, who, origin, extra) {
			if (this.open !== null && this.open !== key) this.close(false);
			const fresh = this.o.watch.get(key);
			let answer = fresh;
			if (this.open === key && this.snapshot?.key === key) {
				answer = fresh?.drafts && fresh.drafts.id === this.snapshot.answer.drafts?.id ? fresh : this.snapshot.answer;
				this.snapshot = {
					key,
					answer
				};
			}
			if (!answer?.girl || !answer.drafts) {
				if (this.open === key) this.close(false);
				return null;
			}
			const d = answer.drafts;
			const drop = {
				open: this.open === key,
				onToggle: () => this.open === key ? this.close(true) : this.openFor(key, who, answer),
				lines: d.lines.map((l) => ({
					text: l.text,
					grade: l.grade ?? (d.grading ? "pending" : null)
				})),
				hold: d.hold ?? null,
				note: d.grading && !d.lines.every((l) => l.grade) ? {
					text: "grading",
					busy: true
				} : !d.graded ? { text: "not graded" } : null,
				openHref: `${origin}/chats/${encodeURIComponent(answer.girl.slug)}`,
				actions: extra ? [{
					label: extra.label,
					onClick: () => {
						this.close(false);
						extra.onClick();
					}
				}] : [],
				onCopy: (i, j) => this.copy(key, d.lines[i], j),
				onClose: () => this.close(true)
			};
			return {
				kind: "pill",
				label: answer.girl.name,
				count: d.lines.length,
				title: "Her drafts",
				drop
			};
		}
		openFor(key, who, answer) {
			this.open = key;
			this.snapshot = {
				key,
				answer
			};
			this.o.watch.refresh(key, who, true);
			this.o.onChange();
		}
		close(redraw) {
			this.open = null;
			this.snapshot = null;
			if (redraw) this.o.onChange();
		}
		async copy(key, line, bubble) {
			if (this.open !== key) return false;
			const text = bubblesOf(line.text)[bubble];
			if (text === void 0) return false;
			return copyText(this.o.doc, text);
		}
	};
	var APP_NAMES = {
		hinge: "Hinge",
		tinder: "Tinder",
		bumble: "Bumble",
		whatsapp: "WhatsApp",
		imessage: "iMessage",
		sms: "texts",
		gmessages: "Google Messages",
		instagram: "Instagram"
	};
	var appName = (app) => APP_NAMES[app] ?? app.charAt(0).toUpperCase() + app.slice(1);
	function plural$1(n, word) {
		return `${n} ${word}${n === 1 ? "" : "s"}`;
	}
	function ago(ms, now = Date.now()) {
		const s = Math.max(0, Math.round((now - ms) / 1e3));
		if (s < 60) return "just now";
		const m = Math.round(s / 60);
		if (m < 60) return `${m} min ago`;
		const h = Math.round(m / 60);
		if (h < 24) return `${h} h ago`;
		const d = Math.round(h / 24);
		return d === 1 ? "1 day ago" : `${d} days ago`;
	}
	var pictureOk = (p) => typeof p === "string" && p.startsWith("data:image/");
	function readGirlRows(v) {
		return (Array.isArray(v) ? v : []).filter((g) => !!g && typeof g.slug === "string" && typeof g.name === "string");
	}
	function girlPickRows(girls, pictures) {
		return girls.map((g) => ({
			key: g.slug,
			name: g.name,
			...g.platform ? { badge: appName(g.platform) } : {},
			sub: g.messages ? plural$1(g.messages, "message") : "No messages yet",
			...g.reason ? { hit: g.reason.charAt(0).toUpperCase() + g.reason.slice(1) } : {},
			...typeof g.active === "number" ? { when: ago(g.active) } : {},
			picture: pictures.get(g.slug) ?? null
		}));
	}
	function girlPicker(o) {
		return {
			rows: girlPickRows(o.girls, o.pictures),
			search: "Search your girls",
			empty: "No girl by that name.",
			headings: o.headings ?? ["Likely her", "Everyone else"],
			idle: "Pick a girl to link",
			action: "Link to",
			onPick: o.onPick,
			picture: async (slug) => {
				const r = await o.api.call("GET", `/api/connect/girl-thumb?slug=${encodeURIComponent(slug)}`, void 0, 2e4);
				if (!pictureOk(r.picture)) return null;
				o.pictures.set(slug, r.picture);
				return r.picture;
			}
		};
	}
	var word = (v) => typeof v === "string" && v.trim() ? v.trim() : null;
	var count = (v) => typeof v === "number" && Number.isInteger(v) && v > 0 ? v : 0;
	function answerOf(status, body) {
		if (!body || typeof body !== "object") return null;
		const ok = status >= 200 && status < 300;
		if (!ok && (body.status === "update_connect" || body.update_connect === true)) return { kind: "update_connect" };
		const slug = word(body.slug);
		if (!slug) return null;
		const name = word(body.name) ?? slug;
		if (ok && body.status === "saved") {
			const added = count(body.added);
			return {
				kind: "saved",
				slug,
				name,
				added,
				wrote: typeof body.wrote === "boolean" ? body.wrote : added > 0,
				drafting: typeof body.jobId === "string" && body.jobId !== ""
			};
		}
		if (ok && body.status === "pending") return {
			kind: "pending",
			slug,
			name
		};
		const why = word(body.error);
		if (!ok && body.status === "slot_taken" && why) return {
			kind: "slot_taken",
			slug,
			name,
			why
		};
		return null;
	}
	var SEL = {
		header: "mws-header[data-e2e-conversation-header]",
		title: "[data-e2e-header-title]",
		titleName: "[data-e2e-header-title] .title-name",
		list: "mws-messages-list[data-e2e-messages-list]",
		loadMore: ".load-more-container button.load-more",
		scroller: "mws-bottom-anchored[data-e2e-messages-list-scroller]",
		content: ".bottom-anchored-content",
		log: "[data-e2e-messages-list-content]",
		spinner: "mws-spinner[data-e2e-messages-list-loading-spinner]",
		message: "mws-message-wrapper",
		text: "mws-text-message-part",
		words: ".text-msg",
		quote: "[data-e2e-replied-to-message-content]",
		quoteTitle: ".replied-to-message-title",
		quoteText: ".replied-to-message-content",
		compose: "mws-message-compose[data-e2e-message-input]",
		row: ".compose-container",
		field: "[contenteditable=\"true\"][data-e2e-message-input-box]",
		send: "button[data-e2e-send-text-button]",
		selected: "a[data-e2e-conversation][aria-selected=\"true\"]"
	};
	var OURS$1 = "rizzbot-connect-inchat";
	var ROOM = "rizzbot-connect-room";
	var CONV = /^[A-Za-z0-9._~:+=%-]{1,200}$/;
	function convFromPath(path) {
		const id = /^\/web\/conversations\/([^/?#]+)\/?$/.exec(path)?.[1] ?? null;
		return id && id !== "new" && CONV.test(id) ? id : null;
	}
	var ZERO_WIDTH$2 = new RegExp(`[${String.fromCharCode(8203)}${String.fromCharCode(8206)}${String.fromCharCode(8207)}${String.fromCharCode(65279)}]`, "g");
	function wordsOf$1(el, skip) {
		if (!el) return "";
		let out = "";
		const walk = (n) => {
			if (n.nodeType === 3) out += n.nodeValue ?? "";
			else if (n.nodeType === 1) {
				const e = n;
				if (skip?.(e)) return;
				if (e.localName === "img") out += e.getAttribute("alt") ?? "";
				else for (const c of Array.from(e.childNodes)) walk(c);
			}
		};
		walk(el);
		return out.replace(ZERO_WIDTH$2, "").trim();
	}
	function fieldText$1(field) {
		return wordsOf$1(field);
	}
	function numberOf(title) {
		if (!title) return null;
		const t = title.replace(/[\u202a-\u202e\u2066-\u2069]/g, "").trim();
		if (!/^\+?[\d\s().-]+$/.test(t)) return null;
		const digits = t.replace(/\D/g, "").length;
		return digits >= 7 && digits <= 15 ? t.replace(/\s+/g, " ") : null;
	}
	function isShortCode(title) {
		return !!title && /^\d{3,6}$/.test(title.replace(/\s/g, ""));
	}
	function chatParts$2(doc, win) {
		const id = convFromPath(win.location.pathname);
		if (!id) return null;
		const compose = doc.querySelector(SEL.compose);
		const field = compose?.querySelector(SEL.field) ?? null;
		const row = field?.closest(SEL.row) ?? null;
		if (!compose || !field || !row) return null;
		const href = doc.querySelector(SEL.selected)?.getAttribute("href") ?? null;
		if (href !== null && convFromPath(href.replace(/^https:\/\/messages\.google\.com/, "").replace(/[?#].*$/, "")) !== id) return null;
		const title = wordsOf$1(doc.querySelector(SEL.titleName) ?? doc.querySelector(SEL.title)) || null;
		const messagesList = doc.querySelector(SEL.list);
		const scroller = messagesList?.querySelector(SEL.scroller) ?? null;
		const content = scroller?.querySelector(SEL.content) ?? null;
		const log = content?.querySelector(SEL.log) ?? null;
		const newest = lastDrawnId(log);
		const was = lastShown.get(doc);
		if (was && was.conv !== id && was.newest !== null && newest === was.newest) return null;
		lastShown.set(doc, {
			conv: id,
			newest
		});
		return {
			id,
			title,
			number: numberOf(title),
			field,
			row,
			compose,
			messagesList,
			scroller: log ? scroller : null,
			log,
			content
		};
	}
	var lastShown = new WeakMap();
	function lastDrawnId(log) {
		const all = drawnMessages(log);
		return all[all.length - 1]?.raw ?? null;
	}
	function sendButton$1(win, parts) {
		return Array.from(parts.compose.querySelectorAll(SEL.send)).filter((b) => {
			for (let n = b; n && n !== parts.compose; n = n.parentElement) if (win.getComputedStyle(n).display === "none") return false;
			return true;
		})[0] ?? null;
	}
	function sendReady(b) {
		return !!b && !b.disabled && b.getAttribute("disabled") === null && b.getAttribute("aria-disabled") !== "true";
	}
	var MSG_ID = /^[A-Za-z0-9_+/=.:-]{1,200}$/;
	var TEMP_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
	var MONTHS = [
		"january",
		"february",
		"march",
		"april",
		"may",
		"june",
		"july",
		"august",
		"september",
		"october",
		"november",
		"december"
	];
	var monthOf = (w) => {
		const m = w.toLowerCase();
		return MONTHS.findIndex((n) => n === m || m.length >= 3 && n.startsWith(m.replace(/\.$/, "")));
	};
	function timeOfLabel(label) {
		if (!label) return null;
		const re = /(?:Sent|Received) on (?:([A-Za-z]+)\.? (\d{1,2}),? (\d{4})|(\d{1,2}) ([A-Za-z]+)\.?,? (\d{4})) at (\d{1,2}):(\d{2})(?:[\s  ]*([AaPp])\.?[Mm]\.?)?/g;
		let last = null;
		for (let m = re.exec(label); m; m = re.exec(label)) last = m;
		if (!last) return null;
		const month = monthOf(last[1] ?? last[5] ?? "");
		const day = Number(last[2] ?? last[4]);
		const year = Number(last[3] ?? last[6]);
		let hour = Number(last[7]);
		const minute = Number(last[8]);
		const half = last[9]?.toLowerCase() ?? null;
		if (month < 0 || day < 1 || day > 31 || minute > 59) return null;
		if (half) {
			if (hour < 1 || hour > 12) return null;
			hour = hour % 12 + (half === "p" ? 12 : 0);
		} else if (hour > 23) return null;
		const d = new Date(year, month, day, hour, minute);
		if (Number.isNaN(d.getTime()) || d.getDate() !== day) return null;
		return d.toISOString();
	}
	function senderOfLabel(label) {
		const m = /^(.{1,100}?) said: /.exec(label);
		return m ? m[1].trim() : null;
	}
	function readMessage(w) {
		const raw = w.getAttribute("msg-id");
		const from = w.getAttribute("is-outgoing") === "true" ? "him" : "her";
		const inQuote = (e) => e.matches?.(SEL.quote) ?? false;
		const text = Array.from(w.querySelectorAll(SEL.text)).filter((p) => !p.closest(SEL.quote)).map((p) => Array.from(p.querySelectorAll(SEL.words)).map((x) => wordsOf$1(x, inQuote)).filter(Boolean).join("\n")).filter(Boolean).join("\n");
		const labels = Array.from(w.querySelectorAll("[aria-label]")).map((e) => e.getAttribute("aria-label") ?? "").filter((l) => / said: /.test(l));
		let at = null;
		for (const l of labels) at = timeOfLabel(l) ?? at;
		const english = labels.some((l) => /^You said: /.test(l));
		const own = plain$2(text);
		const states = labels.map((l) => {
			const flat = plain$2(l);
			const i = own ? flat.indexOf(own) : -1;
			return (i < 0 ? flat : flat.slice(i + own.length)).replace(/This is a reply to the message from .*["\u201d]/, "");
		});
		const pending = from === "him" && (!!raw && TEMP_ID.test(raw) || states.some((s) => /\bSending\b/.test(s)) || english && at === null && !labels.some((l) => /\bSent on\b/.test(l)));
		const sender = from === "her" ? labels.map(senderOfLabel).find((s) => !!s) ?? null : null;
		const q = w.querySelector(SEL.quote);
		const quote = q ? {
			title: wordsOf$1(q.querySelector(SEL.quoteTitle)),
			text: wordsOf$1(q.querySelector(SEL.quoteText))
		} : null;
		return {
			id: raw && MSG_ID.test(raw) ? raw : null,
			raw,
			from,
			text,
			at,
			pending,
			sender,
			quote
		};
	}
	var kept = new WeakMap();
	var READ_ATTRIBUTES = [
		"msg-id",
		"is-outgoing",
		"aria-label",
		"alt",
		"class",
		"data-e2e-replied-to-message-content"
	];
	function changed(k, records) {
		if (records.length) k.list = null;
		for (const r of records) {
			const w = (r.target.nodeType === 1 ? r.target : r.target.parentElement)?.closest(SEL.message);
			if (w) k.read.delete(w);
			else for (const n of Array.from(r.addedNodes)) {
				if (n.nodeType !== 1) continue;
				k.read.delete(n);
				for (const inside of Array.from(n.querySelectorAll(SEL.message))) k.read.delete(inside);
			}
		}
	}
	function drawnMessages(log) {
		const win = log?.ownerDocument.defaultView;
		if (!log || !win) return [];
		let k = kept.get(log);
		if (!k) {
			const made = {
				watch: new win.MutationObserver((records) => changed(made, records)),
				list: null,
				read: new WeakMap()
			};
			made.watch.observe(log, {
				childList: true,
				subtree: true,
				characterData: true,
				attributes: true,
				attributeFilter: READ_ATTRIBUTES
			});
			kept.set(log, k = made);
		} else changed(k, k.watch.takeRecords());
		if (!k.list) {
			const { read } = k;
			k.list = Array.from(log.querySelectorAll(SEL.message)).filter((w) => w.localName === SEL.message).map((w) => {
				let m = read.get(w);
				if (!m) read.set(w, m = readMessage(w));
				return m;
			});
		}
		return k.list;
	}
	var plain$2 = (s) => s.normalize("NFC").replace(/\s+/g, " ").trim();
	var cut$2 = (s) => plain$2(s).replace(/(…|\.\.\.)$/, "").trim();
	var flat = new WeakMap();
	var plainOf = (m) => {
		let t = flat.get(m);
		if (t === void 0) flat.set(m, t = plain$2(m.text));
		return t;
	};
	function repliedTo(msgs, i, title) {
		const q = msgs[i]?.quote;
		if (!q || !q.text) return null;
		const whose = q.title === "You" ? "him" : title && plain$2(q.title) === plain$2(title) ? "her" : null;
		if (!whose) return null;
		const words = cut$2(q.text);
		const whole = plain$2(q.text);
		let hit = null;
		for (let k = 0; k < i; k++) {
			const m = msgs[k];
			if (m.from !== whose || !m.id) continue;
			const own = plainOf(m);
			if (own !== whole && !(words.length >= 8 && own.startsWith(words))) continue;
			if (hit !== null) return null;
			hit = m.id;
		}
		return hit;
	}
	function isGroup(msgs) {
		return new Set(msgs.filter((m) => m.from === "her" && m.sender).map((m) => m.sender)).size > 1;
	}
	function holdsFirst(parts) {
		const list = parts.messagesList;
		if (!list || !parts.log) return false;
		if (list.querySelector(SEL.loadMore)) return false;
		return ![list.querySelector(SEL.spinner), ...Array.from(parts.content?.children ?? []).filter((c) => c.localName === "mws-spinner")].some((s) => s && !s.classList.contains("hide"));
	}
	function atFoot$1(scroller) {
		if (!scroller) return false;
		return scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 80;
	}
	var footTiming = { followMs: 700 };
	var following = new WeakMap();
	function toFoot$1(win, scroller) {
		const go = () => {
			scroller.scrollTop = scroller.scrollHeight;
		};
		go();
		following.get(scroller)?.();
		const Sizes = win.ResizeObserver;
		const pad = scroller.firstElementChild;
		if (!Sizes || !pad) return;
		const obs = new Sizes(go);
		const his = (e) => {
			if (e.isTrusted) end();
		};
		const timer = win.setTimeout(() => end(), footTiming.followMs);
		const kinds = [
			"wheel",
			"touchstart",
			"pointerdown",
			"keydown"
		];
		function end() {
			obs.disconnect();
			win.clearTimeout(timer);
			for (const k of kinds) scroller.removeEventListener(k, his, true);
			if (following.get(scroller) === end) following.delete(scroller);
		}
		for (const k of kinds) scroller.addEventListener(k, his, {
			capture: true,
			passive: true
		});
		obs.observe(pad);
		following.set(scroller, end);
	}
	function padOf(win, content) {
		const v = Number.parseFloat(win.getComputedStyle(content).paddingBottom || content.style.paddingBottom || "0");
		return Number.isFinite(v) ? v : 0;
	}
	function keepRoom(doc, win, parts) {
		const content = parts?.content ?? null;
		const ours = Array.from(doc.querySelectorAll(ROOM));
		const boxIn = !!parts && Array.from(parts.compose.children).some((c) => c.localName === OURS$1);
		const need = parts && content && boxIn ? Math.max(0, Math.round(parts.compose.offsetHeight - padOf(win, content) + 28)) : 0;
		for (const r of ours) if (r.parentElement !== content || !need) r.remove();
		if (!content || !need || !parts) return;
		const stick = atFoot$1(parts.scroller);
		let room = Array.from(content.children).find((c) => c.localName === ROOM);
		if (!room) {
			room = doc.createElement(ROOM);
			room.setAttribute("aria-hidden", "true");
			content.appendChild(room);
		} else if (room !== content.lastElementChild) content.appendChild(room);
		const style = `display:block;height:${need}px;pointer-events:none`;
		if (room.getAttribute("style") === style) return;
		room.setAttribute("style", style);
		if (stick && parts.scroller) toFoot$1(win, parts.scroller);
	}
	function boxRoomOf(parts) {
		if (!parts) return "0 30px";
		const w = parts.compose.clientWidth;
		const left = Math.max(0, Math.round(parts.row.offsetLeft));
		const right = Math.max(0, Math.round(w - left - parts.row.offsetWidth));
		return w > 0 && parts.row.offsetWidth > 0 ? `0 ${right}px 0 ${left}px` : "0 30px";
	}
	function cardRoomOf(parts) {
		const flat = "8px 20px 8px";
		const block = parts?.log?.parentElement ?? null;
		if (!parts || !block) return flat;
		const b = block.getBoundingClientRect();
		const r = parts.row.getBoundingClientRect();
		if (!(b.width > 0) || !(r.width > 0)) return flat;
		const left = Math.max(0, Math.round(r.left - b.left));
		return `8px ${Math.max(0, Math.round(b.right - r.right))}px 8px ${left}px`;
	}
	function bubbleFont$1(win, log) {
		const words = log?.querySelector(`${SEL.message} ${SEL.words}`) ?? null;
		if (!words) return null;
		const s = win.getComputedStyle(words);
		return s.fontSize && s.fontFamily ? `${s.fontSize}/${s.lineHeight && s.lineHeight !== "normal" ? s.lineHeight : "20px"} ${s.fontFamily}` : null;
	}
	function chatPage$2(doc, win, mine, messages) {
		let font = null;
		const parts = () => {
			const p = chatParts$2(doc, win);
			return p && mine(p) ? p : null;
		};
		return {
			name: "Google Messages",
			spot: () => {
				const p = parts();
				keepRoom(doc, win, p);
				return p;
			},
			messages,
			atFoot: (scroller) => atFoot$1(scroller),
			toFoot: (scroller) => toFoot$1(win, scroller),
			bubbleFont: () => (font ??= bubbleFont$1(win, chatParts$2(doc, win)?.log ?? null)) ?? "14px/20px Roboto, Arial, sans-serif",
			cardRoom: () => cardRoomOf(chatParts$2(doc, win)),
			boxRoom: () => boxRoomOf(chatParts$2(doc, win))
		};
	}
	var MAX_TEXT$1 = 8e3;
	var bareId = (id) => id ? id.replace(/^gm:/, "") : null;
	var time = (at) => {
		const t = at ? Date.parse(at) : NaN;
		return Number.isFinite(t) ? t : null;
	};
	function planSync(s) {
		const name = (s.title ?? "").trim().slice(0, 100);
		if (!name) return { kind: "empty" };
		const withWords = s.drawn.map((m, i) => ({
			m,
			i
		})).filter(({ m }) => m.text.trim() !== "");
		if (s.drawn.some((m) => m.pending)) return { kind: "pending" };
		const bad = withWords.filter(({ m }) => !m.id).map(({ m }) => m.raw);
		if (bad.length) return {
			kind: "bad-ids",
			raw: bad
		};
		if (!withWords.length) return { kind: "empty" };
		let kept = withWords;
		let full = s.holdsFirst;
		if (kept.length > 5e3) {
			kept = kept.slice(-5e3);
			full = false;
		}
		const ids = new Set(kept.map(({ m }) => m.id));
		const mark = s.mark && (s.mark.id || s.mark.at) ? s.mark : null;
		if (mark) {
			const markId = bareId(mark.id);
			if (!(markId && ids.has(markId))) {
				const newest = time(kept[kept.length - 1].m.at);
				const markAt = time(mark.at);
				if (markAt !== null && newest !== null && markAt >= newest) return { kind: "nothing" };
				if (!full) return { kind: "scroll" };
			}
		}
		const messages = kept.map(({ m, i }) => {
			const to = repliedTo(s.drawn, i, s.title);
			return {
				id: `gm:${m.id}`,
				from: m.from,
				text: m.text.slice(0, MAX_TEXT$1),
				at: m.at,
				...to && ids.has(to) ? { reply_to: `gm:${to}` } : {}
			};
		});
		return {
			kind: "post",
			chat: {
				__rizzbot_texts_chat__: 1,
				version: 2,
				source: "gmessages",
				her: {
					conv: s.conv,
					name,
					number: s.number
				},
				full,
				messages
			}
		};
	}
	function newestId(drawn) {
		for (let i = drawn.length - 1; i >= 0; i--) if (drawn[i].text.trim()) return drawn[i].id ?? drawn[i].raw ?? `#${i}`;
		return null;
	}
	function oldestId(drawn) {
		for (let i = 0; i < drawn.length; i++) if (drawn[i].text.trim()) return drawn[i].id ?? drawn[i].raw ?? `#${i}`;
		return null;
	}
	function girlUrl$2(origin, slug) {
		return `${origin}/chats/${encodeURIComponent(slug)}`;
	}
	var isPace = (v) => v === "instant" || v === "typed";
	var isSendMode = (v) => v === "auto" || isPace(v);
	var autoTiming = { hotMs: 3e5 };
	function paceFor(mode, last, now) {
		if (mode !== "auto") return mode;
		return last !== null && now - last < autoTiming.hotMs ? "typed" : "instant";
	}
	var typing = {
		rnd: Math.random,
		speed: 1,
		keyMs: 100,
		twinFactor: .7,
		wordKeys: 1.2,
		pauseKeys: 2,
		thinkOdds: .04,
		thinkKeys: 4.7,
		bubbleKeys: 4,
		bubbleSpread: .25
	};
	var key = () => typing.keyMs / typing.speed;
	function keysOf(text) {
		const S = Intl.Segmenter;
		if (S) try {
			return Array.from(new S(void 0, { granularity: "grapheme" }).segment(text), (s) => s.segment);
		} catch {}
		return Array.from(text);
	}
	function keyDelay(prev, next) {
		const r = typing.rnd;
		const k = key();
		let ms = k * (.45 + .55 * (r() + r()));
		if (prev === next) ms *= typing.twinFactor;
		if (/^\s$/.test(prev)) ms += k * typing.wordKeys * r();
		else if (/^[,.!?;:]$/.test(prev)) ms += k * typing.pauseKeys * (.4 + r());
		if (r() < typing.thinkOdds) ms += k * typing.thinkKeys * (.5 + r());
		return Math.round(ms);
	}
	function pause(win, doc, ms) {
		if (doc.hidden) return Promise.resolve();
		return new Promise((resolve) => {
			let done = false;
			let timer = 0;
			const end = () => {
				if (done) return;
				done = true;
				win.clearTimeout(timer);
				doc.removeEventListener("visibilitychange", seen);
				resolve();
			};
			const seen = () => {
				if (doc.hidden) end();
			};
			doc.addEventListener("visibilitychange", seen);
			timer = win.setTimeout(end, ms);
		});
	}
	function handIn(doc, field) {
		const IN_FIELD = new Set([
			"ArrowLeft",
			"ArrowRight",
			"ArrowUp",
			"ArrowDown",
			"Home",
			"End",
			"PageUp",
			"PageDown",
			"Backspace",
			"Delete",
			"Tab",
			"Unidentified",
			"Process",
			"Dead"
		]);
		const seen = {
			any: false,
			enter: false,
			reset: () => {
				seen.any = false;
				seen.enter = false;
			},
			end: () => {
				doc.removeEventListener("pointerdown", mark, true);
				doc.removeEventListener("keydown", mark, true);
			}
		};
		function mark(e) {
			const f = field();
			const at = e.target;
			if (!e.isTrusted || !f || !at || typeof at.nodeType !== "number" || !(at === f || f.contains(at))) return;
			if (e.type === "keydown") {
				const k = e;
				if (k.key === "Enter" && !k.shiftKey && !k.isComposing && k.keyCode !== 229) {
					seen.enter = true;
					seen.any = true;
					return;
				}
				if (k.ctrlKey || k.altKey || k.metaKey) return;
				if (!(Array.from(k.key).length === 1 || IN_FIELD.has(k.key))) return;
			}
			seen.any = true;
		}
		doc.addEventListener("pointerdown", mark, true);
		doc.addEventListener("keydown", mark, true);
		return seen;
	}
	function bubbleDelay() {
		return Math.round(key() * typing.bubbleKeys * (1 - typing.bubbleSpread + 2 * typing.bubbleSpread * typing.rnd()));
	}
	function meterNote(m, origin) {
		return m ? {
			sentence: m.sentence,
			plans: plansHref(origin, m)
		} : null;
	}
	var IMPORTING = "Importing her";
	var THINKING = "Thinking it over";
	var HIDDEN_BOX = {
		show: false,
		busy: false,
		reimportWaits: true,
		over: false
	};
	var NOTHING = {
		card: { kind: "none" },
		box: HIDDEN_BOX
	};
	function inChatView(s) {
		switch (s.offer.kind) {
			case "connect": return {
				card: { kind: "connect" },
				box: HIDDEN_BOX
			};
			case "import": return {
				card: {
					kind: "import",
					name: s.offer.name,
					...s.offer.say ? { say: s.offer.say } : {},
					...s.offer.press ? { press: s.offer.press } : {}
				},
				box: HIDDEN_BOX
			};
			case "importing": return {
				card: {
					kind: "importing",
					name: s.offer.name,
					...s.offer.say ? { say: s.offer.say } : {},
					wait: s.offer.wait ?? null
				},
				box: HIDDEN_BOX
			};
			case "in": break;
			default: return NOTHING;
		}
		const busy = s.drafting || !!s.sending;
		const job = s.answer?.job ?? null;
		const box = {
			show: true,
			busy,
			reimportWaits: busy || s.reimporting || !!job,
			over: s.drafting && !s.sending && !s.starting && !s.importing && job?.look !== "import"
		};
		if (s.sending && s.shown) return {
			card: {
				kind: "drafts",
				drafts: s.shown,
				said: null,
				sending: s.sending,
				working: null,
				stop: false,
				stopping: false,
				full: null
			},
			box
		};
		const d = s.behind ? null : s.answer?.drafts ?? null;
		const sent = !!s.importing && !s.starting && !job;
		const ahead = s.starting && !!job && !job.writing && job.look !== "draft";
		const stage = ahead ? job.stage ?? "Working on her" : job?.writing ? job.stage ?? (job.look === "import" ? "Importing her" : null) : sent ? IMPORTING : null;
		const stopping = s.drafting && s.stopping;
		const stop = job?.writing ? job.stop : !sent && (s.starting || !!job || s.answer?.draftInMs !== 0);
		const wait = s.drafting && !ahead ? s.wait : null;
		const asking = s.drafting && !!s.wait?.asked;
		const grades = job?.look === "draft" || job?.look === "import" && !!d?.grading;
		const other = !s.drafting && job && !grades ? job.stage ?? "Working on her" : null;
		const was = s.answer?.said ?? null;
		const said = !was || s.behind || s.drafting || d && d.id === s.staleSet || !!s.staleSaid && was.at === s.staleSaid ? null : was;
		const full = s.drafting || s.behind ? null : s.full;
		if (d && d.id !== s.staleSet) {
			if (s.drafting && !asking && !sent) return {
				card: {
					kind: "drafting",
					stage,
					wait,
					stop,
					stopping,
					again: {
						set: d.id,
						lines: d.lines.length
					}
				},
				box
			};
			return {
				card: {
					kind: "drafts",
					drafts: d,
					said,
					sending: null,
					working: asking ? ahead ? stage : THINKING : s.drafting ? stage : other,
					...asking ? { asking } : {},
					stop: s.drafting && stop,
					stopping,
					full,
					staying: !!s.staying
				},
				box
			};
		}
		if (s.drafting) return {
			card: {
				kind: "drafting",
				stage,
				wait,
				stop,
				stopping
			},
			box
		};
		if (said && !full) return {
			card: {
				kind: "said",
				said,
				working: other
			},
			box
		};
		if (other) return {
			card: {
				kind: "busy",
				say: other
			},
			box
		};
		if (full) return {
			card: {
				kind: "full",
				meter: full
			},
			box
		};
		return {
			card: { kind: "none" },
			box
		};
	}
	var SHAPES = [
		{
			wide: 92,
			words: [
				5,
				9,
				3,
				7
			]
		},
		{
			wide: 74,
			words: [
				8,
				2,
				4,
				3,
				7
			]
		},
		{
			wide: 58,
			words: [
				3,
				8,
				6
			]
		}
	];
	var litAt = (k) => `translateX(${((k - 1) * 100).toFixed(2)}%)`;
	var shadeAt = (k) => `translateX(${(k * 100).toFixed(2)}%)`;
	var GHOST_CSS = `
/* the empty drafts of a wait (ghosts.ts): a bubble as tall as one line of a real one, its words as small blocks */
.gh { position: relative; padding: 8px 12px; border-radius: 16px 16px 2px 16px; background: hsl(156 26% 17%); font: var(--bub-font, 16px/21px var(--round)); overflow: hidden; }
.rowg + .rowg .gh { opacity: .6; }
.gh .words { position: absolute; inset: 0 12px; display: flex; align-items: center; gap: 6px; }
.gh .words i { flex: 1 1 0; height: 5px; border-radius: 9px; background: rgb(255 255 255 / .8); }
.gh .lit, .gh .shade { position: absolute; inset: 0; }
.gh .lit { background: var(--green); transform: ${litAt(0)}; }
.gh .shade { background: hsl(156 26% 17% / .84); }
/* (what does not fill has no green at all: beside a bubble whose width is no whole number of pixels, on a scaled screen, a light
   strip of it was seen at the left side) */
.rowg:not(:first-child) .lit, .rowg.left .lit, .ghosts.empty .lit { visibility: hidden; }
.rowg:first-child .lit { animation: rzlit calc(var(--usual) * 6) linear var(--since) both; }
.rowg:first-child .shade { animation: rzshade calc(var(--usual) * 6) linear var(--since) both; }
${curveFrames("rzlit", (k) => `transform: ${litAt(k)}`)}
${curveFrames("rzshade", (k) => `transform: ${shadeAt(k)}`)}
/* (in the place of older drafts, whose rows may be taller) */
.there .rowg { align-items: flex-start; }
.there .bubs { min-height: 36px; justify-content: center; }
/* the turn: the card's ground grows from the ghosts' size to its own, and under each message lies its empty draft */
.card.turning { background: none; border-color: transparent; box-shadow: none; position: relative; }
/* (a long message begins further right: it never makes the chat wider) */
.card.turning .rowd { isolation: isolate; overflow-x: clip; }
.ground { position: absolute; pointer-events: none; }
.gh.under { position: absolute; z-index: -1; padding: 0; pointer-events: none; }
.gh.under .words { bottom: auto; left: auto; }
.rowg.left { position: absolute; box-sizing: border-box; border-top-color: transparent; pointer-events: none; }
.rowg.left .gh { opacity: 1; }
`;
	var make = (doc, tag, cls) => {
		const el = doc.createElement(tag);
		el.className = cls;
		return el;
	};
	function ghost(doc, i) {
		const shape = SHAPES[i];
		const gh = make(doc, "div", "gh");
		gh.style.width = `${shape.wide}%`;
		const words = make(doc, "div", "words");
		for (const share of shape.words) {
			const word = doc.createElement("i");
			word.style.flexGrow = String(share);
			words.append(word);
		}
		gh.append(doc.createTextNode("​"), make(doc, "div", "lit"), words, make(doc, "div", "shade"));
		return gh;
	}
	function ghosts(doc, wait, row, most = SHAPES.length) {
		const all = make(doc, "div", wait ? "ghosts" : "ghosts empty");
		SHAPES.slice(0, Math.max(1, most)).forEach((_, i) => all.append(row(ghost(doc, i))));
		if (wait) byWait(all, wait);
		return all;
	}
	function roomIn(root) {
		const first = root.querySelector(".card .rowd");
		const card = first?.closest(".card");
		const c = card?.getBoundingClientRect();
		if (!card || !c?.width) return null;
		const parts = Array.from(first.parentElement.children).filter((x) => !x.matches(".ground, .left"));
		const tall = (x) => x.getBoundingClientRect().height;
		return {
			width: c.width,
			height: c.height,
			above: parts.slice(0, parts.indexOf(first)).reduce((sum, x) => sum + tall(x), 0),
			rows: parts.filter((x) => x.matches(".rowd")).map(tall)
		};
	}
	function standIn(card, all, room) {
		const rows = Array.from(all.children);
		const whole = room.rows.reduce((a, b) => a + b, 0);
		Object.assign(card.style, {
			width: `${room.width}px`,
			minHeight: `${room.height}px`
		});
		all.style.marginTop = `${room.above}px`;
		all.classList.add("there");
		rows.forEach((row, i) => row.style.minHeight = `${room.rows.length === rows.length ? room.rows[i] : whole / rows.length}px`);
	}
	function usualRoom(all) {
		const bubble = all.querySelector(".gh")?.getBoundingClientRect().height ?? 0;
		const wide = all.querySelector(".bubs")?.getBoundingClientRect().width ?? 0;
		if (!bubble || !wide) return 0;
		const line = bubble - 16;
		const rows = all.children.length;
		return 14 + rows * (16 + bubble + 4 + bubble) + (rows - 1) + (wide < 300 ? 2 : 1) * line + 37;
	}
	function ghostsIn(root, now = Date.now()) {
		const all = root.querySelector(".ghosts");
		const card = all?.closest(".card");
		if (!all || !card) return null;
		const c = card.getBoundingClientRect();
		if (!c.width) return null;
		const wait = waitOf(all);
		return {
			width: c.width,
			top: c.top,
			bottom: c.bottom,
			rows: Array.from(all.querySelectorAll(".rowg")).map((el, i) => {
				const bubble = el.querySelector(".gh");
				const b = bubble.getBoundingClientRect();
				const r = el.getBoundingClientRect();
				return {
					el,
					top: r.top,
					side: c.right - r.right,
					wide: r.width,
					bubble,
					down: b.top - r.top,
					right: c.right - b.right,
					width: b.width,
					height: b.height,
					full: i || !wait ? 0 : fillAt(now - wait.since, wait.usualMs)
				};
			})
		};
	}
	var turnTiming = {
		ms: 200,
		gapMs: 35,
		fadeMs: 120,
		restMs: 80
	};
	var QUICK = "cubic-bezier(.3, .7, .2, 1)";
	function glassFrom(root, from) {
		const card = root.querySelector(".veil")?.closest(".card");
		if (!card) return false;
		if (typeof card.animate !== "function") return true;
		const c = card.getBoundingClientRect();
		const cut = (px) => `${px > 0 ? px : -40}px`;
		card.animate([{ clipPath: `inset(${cut(from.top - c.top)} -40px ${cut(c.bottom - from.bottom)} ${cut(c.width - from.width)} round 20px)` }, { clipPath: "inset(-40px -40px -40px -40px round 20px)" }], {
			duration: turnTiming.ms,
			easing: QUICK
		});
		return true;
	}
	function turnGhosts(win, root, from) {
		const card = root.querySelector(".card");
		if (!card || typeof card.animate !== "function") return 0;
		const doc = card.ownerDocument;
		const c = card.getBoundingClientRect();
		const t = turnTiming;
		const extra = [];
		const all = [];
		let total = 0;
		const play = (el, frames, duration = t.ms, delay = 0, easing = QUICK) => {
			total = Math.max(total, delay + duration);
			all.push(el.animate(frames, {
				duration,
				delay,
				easing,
				fill: "both"
			}));
		};
		const wider = c.width - from.width;
		const ground = make(doc, "div", "ground");
		const look = doc.defaultView.getComputedStyle(card);
		for (const k of [
			"background",
			"border",
			"borderRadius",
			"boxShadow",
			"backdropFilter"
		]) ground.style[k] = look[k];
		play(ground, [{ inset: `${from.top - c.top - 1}px -1px ${c.bottom - from.bottom - 1}px ${wider - 1}px` }, { inset: "-1px" }]);
		extra.push(ground);
		const rows = Array.from(card.querySelectorAll(".rowd")).map((row) => {
			const bubs = Array.from(row.querySelectorAll(".bub"));
			return {
				row,
				bubs,
				at: row.getBoundingClientRect(),
				box: bubs[0]?.getBoundingClientRect()
			};
		});
		if (wider) {
			for (const part of Array.from(card.children)) play(part, [{ clipPath: `inset(-20px -20px -20px ${wider}px)` }, { clipPath: "inset(-20px -20px -20px 0px)" }]);
			for (const ctl of Array.from(card.querySelectorAll(".rowd .ctl"))) play(ctl, [{ transform: `translateX(${wider}px)` }, { transform: "none" }]);
		}
		rows.forEach(({ row, bubs, at: r, box: b }, i) => {
			const was = from.rows[i];
			const at = i * t.gapMs;
			if (!was || !b) return play(row, [{
				opacity: 0,
				transform: "translateY(8px)"
			}, {
				opacity: 1,
				transform: "none"
			}], 150, at);
			const down = was.top - r.top;
			if (down) play(row, [{ transform: `translateY(${down}px)` }, { transform: "none" }]);
			const plane = row.querySelector(".plane");
			if (plane) play(plane, [{
				backgroundColor: "rgb(255 255 255 / .08)",
				color: "#8b8b94"
			}, {}], t.fadeMs, at);
			const span = b.right - (c.right - was.right - was.width);
			const longer = Math.max(0, b.width - span);
			play(bubs[0], [{
				transform: `translateX(${longer}px)`,
				clipPath: `inset(0px ${longer ? b.width : span}px ${Math.max(0, b.height - was.height)}px 0px)`
			}, {
				transform: "none",
				clipPath: "inset(0px 0px 0px 0px)"
			}], t.ms, at);
			const under = was.bubble;
			under.classList.add("under");
			row.append(under);
			extra.push(under);
			const place = (top, right, box) => ({
				top: `${top - row.clientTop}px`,
				right: `${right}px`,
				width: `${box.width}px`,
				height: `${box.height}px`
			});
			play(under, [place(was.down, was.right - (c.right - r.right), was), place(b.top - r.top, r.right - b.right, b)], t.ms, at);
			if (i) play(under, [{ opacity: .6 }, { opacity: 1 }], 60, at, "linear");
			play(under.querySelector(".lit"), [{ transform: litAt(was.full) }, { transform: litAt(1) }], t.ms, at);
			play(under.querySelector(".shade"), [{ transform: shadeAt(was.full) }, { transform: shadeAt(1) }], t.ms, at);
			const words = under.querySelector(".words");
			Object.assign(words.style, {
				width: `${was.width - 24}px`,
				height: `${was.height}px`
			});
			play(words, [{ clipPath: "inset(0px 0px 0px -12px)" }, { clipPath: `inset(0px 0px 0px ${was.width - 12}px)` }], t.ms, at);
			for (const x of bubs.slice(1)) play(x, [{
				opacity: 0,
				transform: "translateY(-14px)"
			}, {
				opacity: 1,
				transform: "none"
			}], 180, at);
		});
		for (const { el, top, side, wide } of from.rows.slice(rows.length)) {
			el.classList.add("left");
			Object.assign(el.style, {
				top: `${top - c.top - card.clientTop}px`,
				right: `${side - card.clientLeft}px`,
				width: `${wide}px`
			});
			play(el, [{ opacity: .6 }, { opacity: 0 }], t.fadeMs);
			extra.push(el);
			card.prepend(el);
		}
		for (const other of Array.from(card.querySelectorAll(".rowd .seat"))) play(other, [{ opacity: 0 }, { opacity: 1 }], t.fadeMs);
		for (const other of Array.from(card.querySelectorAll(":scope > :not(.rowd, .rowg)"))) play(other, [{ opacity: 0 }, { opacity: 1 }], t.fadeMs, t.restMs);
		card.classList.add("turning");
		card.prepend(ground);
		win.setTimeout(() => {
			for (const el of extra) el.remove();
			for (const a of all) a.cancel();
			card.classList.remove("turning");
		}, total + 60);
		return total;
	}
	function normalizeQuote(s) {
		return s.toLowerCase().replace(/[‘’‚‛]/g, "'").replace(/[“”„‟]/g, "\"").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
	}
	var distinctive = (norm) => norm.length >= 12 || norm.split(" ").length >= 3;
	function matchOne(inner, msgs) {
		for (let i = msgs.length - 1; i >= 0; i--) if (msgs[i].text === inner) return msgs[i];
		const norm = normalizeQuote(inner);
		if (!norm) return null;
		for (let i = msgs.length - 1; i >= 0; i--) if (normalizeQuote(msgs[i].text) === norm) return msgs[i];
		if (distinctive(norm)) {
			for (let i = msgs.length - 1; i >= 0; i--) if (normalizeQuote(msgs[i].text).includes(norm)) return msgs[i];
		}
		return null;
	}
	function matchQuote(inner, msgs) {
		if (!inner) return null;
		const direct = matchOne(inner, msgs);
		if (direct) return {
			from: direct.from,
			full: direct.text
		};
		const parts = inner.split(/\s+\/\s+/);
		if (parts.length < 2) return null;
		const found = parts.map((p) => matchOne(p, msgs));
		if (found.some((m) => !m)) return null;
		return {
			from: found[0].from,
			full: found.map((m) => m.text).join(" / ")
		};
	}
	var hasQuotes = (text) => !!text && /["\u201c]/.test(text);
	function quotes(text, msgs, out) {
		let at = 0;
		const plain = (to) => {
			if (to > at) out.push({
				kind: "text",
				text: text.slice(at, to)
			});
		};
		for (const m of text.matchAll(/"([^"\n]{1,300})"|“([^”\n]{1,300})”/g)) {
			const i = m.index ?? 0;
			const inner = m[1] ?? m[2] ?? "";
			const hit = matchQuote(inner, msgs);
			if (!hit) continue;
			plain(i);
			out.push({
				kind: "quote",
				text: inner,
				from: hit.from,
				full: hit.full
			});
			at = i + m[0].length;
		}
		plain(text.length);
	}
	function pieces(text, msgs) {
		const out = [];
		let at = 0;
		for (const m of text.matchAll(/`([^`\n]{1,300})`|\*\*([^*\n]{1,200})\*\*/g)) {
			const i = m.index ?? 0;
			quotes(text.slice(at, i), msgs, out);
			out.push(m[1] !== void 0 ? {
				kind: "send",
				text: m[1]
			} : {
				kind: "bold",
				text: m[2] ?? ""
			});
			at = i + m[0].length;
		}
		quotes(text.slice(at), msgs, out);
		return out;
	}
	var paragraphs = (text) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
	function pieceNodes(doc, text, msgs) {
		return pieces(text, msgs).map((p) => {
			if (p.kind === "text") return doc.createTextNode(p.text);
			const el = doc.createElement(p.kind === "bold" ? "b" : "span");
			el.textContent = p.text;
			if (p.kind === "quote") {
				el.className = `q ${p.from}`;
				el.title = p.full === p.text ? p.from === "her" ? "her message" : "your message" : `${p.from === "her" ? "her message" : "your message"}: ${p.full}`;
			} else if (p.kind === "send") el.className = "sp";
			return el;
		});
	}
	function caretOutOf(doc, fieldNow) {
		const had = doc.activeElement;
		let his = false;
		const mark = (e) => {
			const field = fieldNow();
			const at = e.target;
			if (e.isTrusted && field && at && typeof at.nodeType === "number" && (at === field || field.contains(at))) his = true;
		};
		doc.addEventListener("pointerdown", mark, true);
		doc.addEventListener("keydown", mark, true);
		return {
			out: () => {
				const field = fieldNow();
				if (!his && field && had !== field && doc.activeElement === field) field.blur();
			},
			end: () => {
				doc.removeEventListener("pointerdown", mark, true);
				doc.removeEventListener("keydown", mark, true);
			}
		};
	}
	var inchatTiming = {
		clockMs: 400,
		behindAgainMs: 1500,
		footMs: 1500,
		footKnownMs: 4e3,
		enterGraceMs: 1500
	};
	var PACES = [
		{
			id: "auto",
			label: "Auto",
			about: "Types it out when the chat was active in the last few minutes. Sends at once when it is quiet.",
			icon: "activity"
		},
		{
			id: "typed",
			label: "Typing",
			about: "Always types it out key by key. She sees you typing.",
			icon: "keyboard"
		},
		{
			id: "instant",
			label: "Instant",
			about: "Always sends at once.",
			icon: "zap"
		}
	];
	var HOLD$1 = {
		no_reply: {
			icon: "noReply",
			tone: "38 92% 60%"
		},
		react: {
			icon: "heart",
			tone: "350 89% 66%"
		},
		wait: {
			icon: "clock",
			tone: "211 100% 68%"
		}
	};
	var svg = (d, fill = "none") => `<svg viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
	var ICON$1 = {
		send: svg("<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"/><path d=\"m21.854 2.147-10.94 10.939\"/>"),
		text: svg("<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/><path d=\"M8 12h.01\"/><path d=\"M12 12h.01\"/><path d=\"M16 12h.01\"/>"),
		chev: svg("<path d=\"m6 9 6 6 6-6\"/>"),
		right: svg("<path d=\"m9 18 6-6-6-6\"/>"),
		check: svg("<path d=\"M20 6 9 17l-5-5\"/>"),
		up: svg("<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>"),
		out: svg("<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>"),
		loader: svg("<path d=\"M21 12a9 9 0 1 1-6.219-8.56\"/>"),
		spark: svg("<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>"),
		more: svg("<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>"),
		noReply: svg("<path d=\"M20.5 14.9A9 9 0 0 0 9.1 3.5\"/><path d=\"m2 2 20 20\"/><path d=\"M5.6 5.6C3 8.3 2.2 12.5 4 16l-2 6 6-2c3.4 1.8 7.6 1.1 10.3-1.7\"/>"),
		heart: svg("<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/>", "currentColor"),
		clock: svg("<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>"),
		activity: svg("<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>"),
		zap: svg("<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>"),
		keyboard: svg("<path d=\"M10 8h.01\"/><path d=\"M12 12h.01\"/><path d=\"M14 8h.01\"/><path d=\"M16 12h.01\"/><path d=\"M18 8h.01\"/><path d=\"M6 8h.01\"/><path d=\"M7 16h10\"/><path d=\"M8 12h.01\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/>"),
		retry: svg("<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>")
	};
	var CSS$1 = `
:host { all: initial; display: block; }
/* the box's tag reaches up out of the box, over the chat above it: the box is drawn over what comes before it */
:host([data-part="box"]) { position: relative; z-index: 1; }
* { box-sizing: border-box; }
.wrap { container-type: inline-size; font: 14px/1.5 "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: hsl(220 14% 93%); -webkit-font-smoothing: antialiased; text-align: left;
  --round: Regola, "Gotham Rounded", ui-rounded, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; --green: linear-gradient(135deg, hsl(152 65% 34%), hsl(160 70% 28%));
  /* the site's own text colour (paint()), for what stands on its page and not on a ground of RizzBot's: dark on a light page */
  --ink: #fff; }
button { font: inherit; color: inherit; cursor: pointer; }
button:focus-visible, textarea:focus-visible, [role="button"]:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
svg { width: 16px; height: 16px; flex: none; display: block; }
/* her page's spinner: the open ring, turning by the clock (progress.ts onClock) */
.spin { width: 14px; height: 14px; flex: none; display: block; animation: rzspin 1s linear var(--since, 0s) infinite; }
.spin svg { width: 100%; height: 100%; }
@keyframes rzspin { to { transform: rotate(360deg); } }
/* a piece arriving: the card floats up into place; the box grows into its height, so the chat above it is
   pushed up over a beat instead of jumping. Played once per chat, never when Tinder's redraw puts a piece back */
.block.enter { animation: rzpop 220ms cubic-bezier(0.32, 0.72, 0, 1) both; }
@keyframes rzpop { from { opacity: 0; transform: translateY(10px); } }
/* (one column that never grows past its room: left to itself the column took the width of the box's bottom row,
   and in a narrow chat the box ran out past the chat's right edge) */
.dockwrap { display: grid; grid-template-rows: 1fr; grid-template-columns: minmax(0, 1fr); }
.dockwrap > .dock { min-height: 0; min-width: 0; }
.dockwrap.enter { animation: rzgrow 220ms cubic-bezier(0.32, 0.72, 0, 1) both; }
.dockwrap.enter > .dock { overflow: hidden; }
@keyframes rzgrow { from { grid-template-rows: 0fr; opacity: 0; } to { grid-template-rows: 1fr; opacity: 1; } }

/* ---- the card: as wide as its longest draft, at most 60% of the chat, on his side ---- */
.block { padding: var(--card-room, 10px 0 12px); display: flex; justify-content: flex-end; align-items: flex-start; }
/* a chat with no message yet has no message list: the card sits just above the box instead */
:host([data-foot="1"]) .block { padding: 6px 16px 12px; }
/* there it lies over what the page shows of her, her photo (runBehind): she shows through it a little, and what is beside
   the card is the page's own, to press and to scroll */
:host([data-foot="1"]) { position: relative; z-index: 1; pointer-events: none; }
:host([data-foot="1"]) .block > * { pointer-events: auto; }
:host([data-foot="1"]) .card { background: rgb(24 25 30 / .48); }
:host([data-foot="1"][data-light]) .card { background: rgb(24 25 30 / .78); }
/* (small words on it have to be read over any photo) */
:host([data-foot="1"]) .card:has(.talk, .full, .err, .meterfoot, .sign, .stay, .slim) { background: rgb(24 25 30 / .88); }
:host([data-foot="1"]) .bar .lab { color: hsl(220 14% 88%); }
/* at least 330px: what RizzBot does and its Stop fit on the card's edge in one row (.edge).
   Its shadow is as light as before the glass: the chat ends right under the card (6px on Instagram) and cuts
   it there, and on a light page the landing's deep one ended in a hard grey line over the box */
.card { width: fit-content; min-width: min(100%, 330px); max-width: 60%; background: linear-gradient(#292b31, #1a1b1f) border-box; border: 1px solid rgb(255 255 255 / .11); border-radius: 20px; padding: 6px; box-shadow: 0 10px 30px rgb(0 0 0 / .45), inset 0 1px 0 rgb(255 255 255 / .09); display: flex; flex-direction: column; }
@container (max-width: 640px) { .card { max-width: 100%; } }
.bar, .talk, .err { width: 0; min-width: 100%; }
/* The browser finds what is under the pointer from the top layer down, and a part of the card with no layer of its own
   is asked last, after every message of the chat: 1,460 of them, for every press and hover on it (2026-12-28). So each
   part has one, as a draft's row does (.rowd). The card itself has none: its shadow lies under the messages. */
.bar, .talk, .err, .slim, .meterfoot, .lone, .line { position: relative; }
.rowd, .rowg { display: flex; align-items: center; gap: 8px; padding: 8px 4px; position: relative; }
.rowd + .rowd, .rowg + .rowg { border-top: 1px solid rgb(255 255 255 / .07); }
.rowd.dim { opacity: .4; }
/* Send, at the top of the row's left side, level with the middle of a one-line bubble, as on her page */
.ctl { display: flex; align-items: center; align-self: flex-start; flex: none; min-height: 36px; }
.plane, .noplane { width: 32px; height: 30px; border-radius: 8px; border: 0; background: hsl(350 89% 60%); color: #fff; display: grid; place-items: center; transition: background .15s; padding: 0; }
.plane:hover { background: hsl(350 89% 55%); }
.plane[disabled], .noplane { background: rgb(255 255 255 / .08); color: #8b8b94; cursor: default; }
/* drafts that go to her number (move.ts, the owner's pick B): a dot in Send's place, one green button under the lines */
.dot { width: 32px; height: 36px; border: 0; background: none; padding: 0; display: grid; place-items: center; border-radius: 8px; }
.dot::before { content: ""; box-sizing: border-box; width: 20px; height: 20px; border-radius: 50%; border: 2px solid hsl(240 5% 46%); transition: border-color .15s; }
.dot:hover::before { border-color: hsl(240 6% 66%); }
.dot[aria-checked="true"]::before { border: 6px solid hsl(160 84% 39%); }
.pick { cursor: pointer; }
.go { position: relative; display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; margin: 4px 2px 0; padding: 0 14px; border-radius: 12px; background: hsl(160 84% 39%); color: hsl(164 86% 8%); font-size: 15px; font-weight: 700; text-decoration: none; transition: background .15s; }
.go:hover { background: hsl(160 84% 43%); }
.go:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.go span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.stay { position: relative; align-self: flex-end; display: flex; align-items: center; gap: 6px; border: 0; background: none; border-radius: 8px; padding: 9px 8px 7px; font-size: 12.5px; color: hsl(240 6% 66%); transition: color .15s; }
.stay:hover { color: hsl(220 14% 93%); }
/* (its spinner comes in at the left: the words stay where they are) */
.stay[disabled], .stay[disabled]:hover { cursor: default; color: hsl(240 6% 66%); }
.stay .spin { width: 12px; height: 12px; }
.sign { position: relative; width: 0; min-width: 100%; margin: 0; padding: 4px 6px 2px; text-align: right; font-size: 12.5px; color: hsl(240 6% 66%); }
.seat { width: 28px; height: 32px; display: grid; place-items: center; border-radius: 8px; border: 0; background: none; color: hsl(240 6% 66% / .5); padding: 0; flex: none; cursor: default; }
button.seat:hover, button.seat:focus-visible { background: rgb(255 255 255 / .05); color: hsl(220 14% 93%); }
.seat img { width: 20px; height: 20px; display: block; }
.bubs { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-end; gap: 4px; padding-left: 14px; }
/* (no z-index here: the box's menus open up over the card, and a bubble with one was drawn over them) */
.bub { max-width: 100%; background: var(--green); color: #fff; border-radius: 16px 16px 2px 16px; padding: 8px 12px; font: var(--bub-font, 16px/21px var(--round)); white-space: pre-wrap; overflow-wrap: anywhere; }
.bub.gone { opacity: .5; }
/* THE GRADE'S CARD is a tooltip, the same one her page draws (RizzBot web/components/chats/next-move-review.tsx,
   GradeCard; the owner, 2026-12-20: "just above the grade icon like a normal tooltip component, it can overlap
   everything"): just above the mark, right edges level, as wide as its words up to 250 px, a small pointer down
   to the mark, and it comes in as the app's hover cards do (150 ms: it fades in, grows from 95% and rises 8 px).
   Hover only: a press never pins it.
   A FINGER has no hover: its "hover" stays on the button after the tap, and the card stayed open over a
   draft's Send, where a tap on the card went THROUGH it to that Send (found 2026-12-03, the owner's phone). So a
   tap opens the card (.tapped) and the next tap closes it, and an open card takes the tap that lands on it */
.pop { position: absolute; right: 0; bottom: calc(50% + 17px); z-index: 12; width: max-content; max-width: min(250px, 100%); background: hsl(240 8% 6.5%); border: 1px solid hsl(240 6% 15%); border-radius: 10px; padding: 9px 11px; box-shadow: 0 12px 32px rgb(0 0 0 / .6); display: none; flex-direction: column; gap: 6px; pointer-events: none; transform-origin: calc(100% - 18px) calc(100% + 5px); }
.pop::after { content: ""; position: absolute; right: 14px; bottom: -5px; width: 8px; height: 8px; transform: rotate(45deg); background: inherit; border-right: 1px solid hsl(240 6% 15%); border-bottom: 1px solid hsl(240 6% 15%); }
.seat:not(.touch):hover + .pop, .seat:focus-visible + .pop { display: flex; animation: pop-in .1s ease-out; }
.pop.tapped { display: flex; pointer-events: auto; animation: pop-in .1s ease-out; }
@keyframes pop-in { from { opacity: 0; transform: translateY(8px) scale(.95); } }
@media (prefers-reduced-motion: reduce) { .pop { animation: none !important; } }
.pop p { margin: 0; font-size: 12.5px; line-height: 1.45; color: hsl(220 14% 93%); }
.pop b { font-weight: 600; }

/* RizzBot's words, at the bottom of the card: folded behind her page's quiet "Worked for 14s" row, shown on a press */
.bar { border-top: 1px solid rgb(255 255 255 / .07); padding: 6px 4px 2px; display: flex; flex-direction: column; gap: 4px; }
.bar .top { display: flex; align-items: center; min-height: 20px; }
.bar .lab { display: flex; width: fit-content; align-items: center; gap: 4px; border: 0; background: none; border-radius: 4px; padding: 2px 4px; font-size: 11.5px; color: hsl(240 6% 66% / .55); transition: color .15s; }
.bar .lab:hover { color: hsl(240 6% 66%); }
.bar .lab svg { width: 12px; height: 12px; transition: transform .15s; }
.bar[data-open="1"] .lab svg { transform: rotate(90deg); }
.bar .full { font-size: 13px; line-height: 1.55; color: #d6d6dc; padding: 0 4px 6px; }
.full p, .ans p { margin: 0; }
.full p + p, .ans p + p { margin-top: .7em; }
.mark { width: 18px; height: 18px; border-radius: 50%; flex: none; display: block; }
.side { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: hsl(240 6% 66% / .8); flex: none; margin-top: 1px; }
/* WHAT COMES AND GOES beside the drafts (the owner, 2026-12-31: "it just disappears and everything shifts down"): a small plate on the
   card's own edge, in the room under the last line and under the card. It takes no height, so nothing moves for it */
.edge { position: relative; height: 0; margin-top: auto; }
.edge .side { position: absolute; right: 8px; bottom: -13px; height: 20px; max-width: calc(100% - 16px); margin: 0; padding: 0 8px; border: 1px solid rgb(255 255 255 / .14); border-radius: 999px; background: #24262b; font-size: 11.5px; line-height: 18px; color: hsl(240 6% 72%); }
.edge .side:has(.stop) { padding-right: 0; }
.edge .side > .spin { flex: none; }
.edge .side .say { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.edge .stop { position: relative; width: 48px; border-width: 0 0 0 1px; border-radius: 0 999px 999px 0; }
/* (a finger needs more than the 18 px he sees: 14 more above it, where that is only to read, and never over something he may press there: a
   grade, Hide drafts, Still on Tinder. Under it what the chat has room for, 6 at most: more would make the chat longer, and it would move) */
.rowd + .edge { --up: 4px; }
.veil:not(.part) + .edge, .stay + .edge, .meterfoot + .edge { --up: 2px; }
.edge .stop::before { content: ""; position: absolute; inset: calc(-1 * var(--up, 14px)) -8px calc(-1 * clamp(0px, var(--card-under, 12px) - 6px, 6px)) -8px; }
/* what he reads or presses at the card's very end keeps clear of the plate, which reaches 7 px up into the card: always, also with no plate
   there, so nothing moves when it comes (a draft's row has that room of its own) */
.last { margin-bottom: 8px; }
/* a message of the chat it quotes: that message's bubble, his blue or her grey; a line to send: the drafts' green */
.q { display: inline-block; max-width: 100%; padding: .12em .55em; border-radius: 12px; font-family: var(--round); font-size: .93em; line-height: 1.45; white-space: normal; overflow-wrap: anywhere; }
.q.him { background: linear-gradient(135deg, hsl(211 100% 52% / .55), hsl(228 85% 58% / .55)); color: hsl(0 0% 100% / .92); border-bottom-right-radius: 5px; }
.q.her { background: hsl(240 6% 18%); box-shadow: inset 0 0 0 1px hsl(240 6% 27%); color: hsl(220 14% 88%); border-bottom-left-radius: 5px; }
.sp { display: inline-block; max-width: 100%; padding: 0 .5em; border-radius: .7em .7em .25em .7em; font-family: var(--round); font-size: .95em; white-space: normal; overflow-wrap: anywhere; color: #fff; background: var(--green); }
/* chat style: his message to RizzBot (her page's quiet neutral bubble) and the answer */
.talk { border-top: 1px solid rgb(255 255 255 / .07); padding: 10px 8px 6px; display: flex; flex-direction: column; gap: 8px; }
/* an answer with no drafts over it: the card is the answer alone, a little wider than the drafts' least */
.card.said { min-width: min(100%, 420px); }
.card.said > .talk { border-top: 0; padding-top: 6px; }
.talk .mine { align-self: flex-end; max-width: 85%; background: rgb(255 255 255 / .08); color: hsl(220 14% 93% / .9); border-radius: 14px 14px 2px 14px; padding: 6px 11px; font-size: 12.5px; line-height: 1.45; white-space: pre-wrap; overflow-wrap: anywhere; }
.talk .ans { display: flex; gap: 8px; align-items: flex-start; }
.talk .ans > div { font-size: 13px; line-height: 1.55; color: #d6d6dc; flex: 1; min-width: 0; }
.talk .ans .mark { margin-top: 1px; }
/* "DON'T TEXT YET" and its kin (the owner, 2026-12-31: Folded and Curtain in one, behind "a dimmed blur"): the set's drafts, their
   grades and their foot (.base) lie behind dark glass from edge to edge, and RizzBot's call stands on it (.glass). A press takes the
   glass away and nothing moves: the two always share one place, so the card is as tall as the taller one, and the call's small row
   at the drafts' foot (.slim) has its room in both states. */
.veil { --edge: 19px; display: grid; grid-template-columns: minmax(0, 1fr); margin: -6px; }
/* (something stands under it: an answer to his words, a full meter, an error) */
.veil.part { --edge: 19px 19px 0 0; margin-bottom: 0; }
.veil > * { grid-area: 1 / 1; position: relative; }
.base { display: flex; flex-direction: column; padding: 6px; }
.veil.part > .base { padding-bottom: 0; }
.base > .bar, .base > .slim { margin-top: auto; }
/* HOW DARK the glass is, all of it: what it does to the drafts (one filter on one element, nothing behind the card is read), and its
   own colour over them. What turns behind it stands still: each turn would blur the whole card again */
.shut > .base { filter: blur(8px) saturate(.85) brightness(.45); clip-path: inset(0 round var(--edge)); }
.glass { background: rgb(12 13 17 / .76); }
.shut > .base .spin { animation: none; }
/* HOW THE CALL STANDS on it, all of it (the markup: advice()): in the middle, its sign, the call, the reason, the button.
   (first in the page, so a screen reader hears it first, and drawn last: no z-index here either) */
.glass { order: 1; width: 0; min-width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px 28px; text-align: center; border-radius: var(--edge); cursor: pointer; user-select: none; -webkit-user-select: none; }
.glass .sign-of svg { width: 32px; height: 32px; margin-bottom: 8px; }
.glass .call { font-size: 22px; font-weight: 800; letter-spacing: -.015em; line-height: 1.2; color: #fff; }
.glass .because { margin-top: 5px; font-size: 14.5px; line-height: 1.42; color: hsl(220 12% 84%); text-wrap: pretty; overflow-wrap: anywhere; }
.see { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 38px; margin-top: 14px; padding: 0 15px; border: 1px solid rgb(255 255 255 / .16); border-radius: 99px; background: rgb(255 255 255 / .09); color: #fff; font-size: 14px; font-weight: 600; line-height: 1; transition: background .15s; }
.glass:hover .see { background: rgb(255 255 255 / .17); }
.see svg { width: 15px; height: 15px; }
/* the press: the glass goes in 0.14 s (and what it blurred stays inside the card until then) */
.base { transition: filter .14s ease-out, clip-path .28s allow-discrete; }
.shut > .base { transition: filter .14s ease-out; }
.glass { transition: opacity .14s ease-out, visibility 0s; }
.veil:not(.shut) > .glass { opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .14s ease-out, visibility 0s .14s; }
/* open: the call, small, at the drafts' foot, with the reason in one grey line as far as there is room (all of it on hover): a row of its own, or the end of "Worked for 14s" (under it where the two do not fit) */
.slim { width: 0; min-width: 100%; display: flex; align-items: center; gap: 8px; min-height: 38px; padding: 6px 0 0 8px; border-top: 1px solid rgb(255 255 255 / .07); font-size: 14px; font-weight: 700; }
.slim svg { width: 17px; height: 17px; }
.hide { min-height: 32px; margin-left: auto; flex: none; padding: 0 10px; border: 0; border-radius: 8px; background: none; color: hsl(240 6% 66%); font-size: 13px; font-weight: 500; line-height: 1; transition: color .15s; }
.hide:hover { color: #fff; }
.hide[disabled] { color: hsl(240 6% 66% / .4); cursor: default; }
/* (without a width of its own, so it never sends the row under "Worked for 14s"; a stub of a word or two is no reason) */
.slim .why { container: why / inline-size; width: 0; min-width: 0; flex: 1 1 auto; font-size: 13px; font-weight: 400; color: hsl(240 6% 66%); }
.slim .why span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@container why (max-width: 70px) { .slim .why span { visibility: hidden; } }
.veil .bar .top { flex-wrap: wrap; }
.bar .slim { width: auto; min-width: 0; flex: 1 1 auto; justify-content: flex-end; gap: 6px; min-height: 28px; padding: 0; border: 0; font-size: 12.5px; }
.bar .slim svg { width: 15px; height: 15px; }
.bar .slim .why { font-size: 12.5px; }
.bar .slim .hide { min-height: 28px; margin-left: 0; padding: 0 6px; font-size: 12.5px; }
.err { margin: 0; padding: 6px 8px 2px; font-size: 12px; line-height: 1.4; color: #f87171; text-align: right; }
/* a row in the card's place: Connect, Import. As tall with a spinner and words as with its button, so the row
   does not jump when a press turns it into one that works */
.lone { display: flex; align-items: center; justify-content: flex-end; gap: 12px; flex-wrap: wrap; padding: 4px 4px 0; min-height: 36px; }
.state-line { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: color-mix(in srgb, var(--ink) 84%, transparent); }
.cta { display: inline-flex; height: 32px; align-items: center; gap: 6px; border: 0; border-radius: 8px; background: hsl(350 89% 60%); color: #fff; padding: 0 12px; font-size: 13px; font-weight: 600; }
.cta:hover { background: hsl(350 89% 55%); }
/* a full meter: RizzBot's sentence and "See plans", quiet (the card's own words and a bordered link, like Stop; a
   finger's target is as tall as a button) */
.lone.meter .state-line { flex: 0 1 auto; min-width: 0; }
.lone.meter .say, .meterfoot .say { overflow-wrap: anywhere; }
.plans { display: inline-flex; height: 32px; align-items: center; flex: none; padding: 0 12px; border: 1px solid rgb(255 255 255 / .14); border-radius: 8px; font-size: 13px; font-weight: 600; color: #d6d6dc; text-decoration: none; transition: color .15s, border-color .15s, background .15s; }
.plans:hover { color: hsl(220 14% 93%); border-color: rgb(255 255 255 / .28); background: rgb(255 255 255 / .05); }
.plans:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.meterfoot { width: 0; min-width: 100%; border-top: 1px solid rgb(255 255 255 / .07); display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 6px 10px; padding: 8px 4px 2px; font-size: 12px; line-height: 1.4; color: hsl(240 6% 66%); text-align: right; }
.meterfoot .plans { height: 28px; font-size: 12px; padding: 0 10px; }
/* a run going: the words, and the bar of the wait under them (progress.ts) */
.line { display: flex; flex-direction: column; align-items: flex-end; justify-content: center; gap: 8px; padding: 4px 4px 0; min-height: 36px; }
.line .what { display: flex; align-items: center; gap: 8px; font-size: 13px; color: color-mix(in srgb, var(--ink) 84%, transparent); }
/* Stop, at the end of a line that says a draft is being written: no taller than the line's words, and as wide
   while its stop is on the way (a spinner) as with its word, so neither the line's height nor its words move */
.stop { display: inline-grid; place-items: center; flex: none; width: 46px; height: 18px; padding: 0; border: 1px solid rgb(255 255 255 / .14); border-radius: 6px; background: none; font-size: 11.5px; font-weight: 600; line-height: 1; color: hsl(240 6% 66%); transition: color .15s, border-color .15s, background .15s; }
.stop:hover { color: hsl(220 14% 93%); border-color: rgb(255 255 255 / .28); background: rgb(255 255 255 / .05); }
.stop[disabled], .stop[disabled]:hover { cursor: default; color: hsl(240 6% 66%); border-color: rgb(255 255 255 / .14); background: none; }
.stop .spin { width: 12px; height: 12px; }
/* Stop and "See plans" on the page itself (in the card they keep the card's colours) */
.line .stop, .line .stop[disabled], .line .stop[disabled]:hover { color: color-mix(in srgb, var(--ink) 66%, transparent); border-color: color-mix(in srgb, var(--ink) 14%, transparent); }
.lone .plans { color: color-mix(in srgb, var(--ink) 84%, transparent); border-color: color-mix(in srgb, var(--ink) 14%, transparent); }
.line .stop:not([disabled]):hover, .lone .plans:hover { color: var(--ink); border-color: color-mix(in srgb, var(--ink) 28%, transparent); background: color-mix(in srgb, var(--ink) 5%, transparent); }
.line .stop:focus-visible, .lone .plans:focus-visible, .lone .cta:focus-visible { outline-color: var(--ink); }
.track { width: 240px; max-width: 100%; height: 4px; border-radius: 999px; background: color-mix(in srgb, var(--ink) 9%, transparent); overflow: hidden; }
.fill { border-radius: 999px; background: hsl(350 89% 60%); }
${FILL_CSS}
${GHOST_CSS}
/* ---- the box: her page's composer ---- */
.dock { padding: var(--box-room, 2px 16px 10px); position: relative; }
/* (the tag sits on the box's top edge: the line over the box keeps clear of it) */
.dock .err:not([hidden]) { margin-bottom: 6px; }
.dock .err { width: auto; min-width: 0; text-align: left; padding: 0 4px 6px; color: color-mix(in srgb, #f87171 70%, var(--ink)); }
/* RizzBot's box must never be taken for the site's own field right under it (owner, 2026-11-30: a note meant
   for RizzBot typed into her chat "would be really embarrassing"): it is RizzBot's red, all of it, with a tag
   on its edge that says where its words go; under the keyboard its edge is solid red with a ring. The glass look kept
   the red (the owner, 2026-12-28: "the red color for the input field should stay so you dont accidentally use the wrong
   one"). Its shade is a see-through black over one colour, so the colour can go over to grey and back slowly (.away). Its shadow is
   short too: on a light page it lies on the site's own field */
.cbox { container: box / inline-size; position: relative; border-radius: 18px; border: 1px solid hsl(350 89% 68% / .5); background: linear-gradient(rgb(0 0 0 / 0), rgb(0 0 0 / .39)) border-box hsl(350 50% 23%); box-shadow: 0 8px 28px -10px rgb(0 0 0 / .75), inset 0 1px 0 hsl(350 100% 88% / .16); transition: border-color .15s, box-shadow .15s; }
.cbox:has(textarea:focus-visible) { border-color: hsl(350 89% 66%); box-shadow: 0 0 0 3px hsl(350 89% 60% / .3), 0 8px 28px -10px rgb(0 0 0 / .75), inset 0 1px 0 hsl(350 100% 88% / .16); }
.cbox .tag { position: absolute; top: -9px; left: 16px; z-index: 1; display: inline-flex; align-items: center; height: 17px; padding: 0 7px; border-radius: 999px; background: hsl(350 89% 60%); color: #fff; font: 600 10.5px/1 var(--round); letter-spacing: .02em; pointer-events: none; user-select: none; }
.cbox .r1 { display: flex; align-items: flex-start; padding: 6px 2px 0 10px; }
/* a size up from her page's 14px: beside Tinder's own 17px field the smaller one read as too small (owner, 2026-11-29) */
.cbox textarea { display: block; min-height: 34px; min-width: 0; flex: 1; resize: none; background: transparent; border: 0; padding: 6px; font-family: inherit; font-size: 16px; line-height: 22px; color: hsl(220 14% 93%); outline: none; scrollbar-width: none; margin: 0; }
.cbox textarea:focus-visible { outline: none; }
.cbox textarea { caret-color: hsl(350 89% 66%); }
/* the hint is one line: in a narrow chat (a phone) it wrapped, and its second line was cut off by the box */
.cbox textarea::placeholder { color: hsl(350 60% 88% / .6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cbox textarea:disabled { opacity: .5; cursor: default; }
.cbox .r2 { margin-top: 4px; display: flex; align-items: center; justify-content: space-between; gap: 8px; border-top: 1px solid hsl(350 100% 88% / .1); padding: 6px 6px 6px 9px; }
/* (the row's controls are dimmed, never the row: an opacity on the row would shut its menus into a layer of their
   own, see-through and under the box's tag, as they were while a draft was being written, 2026-12-18) */
.cbox .r2.dimmed > .l > button, .cbox .r2.dimmed > .r > button { opacity: .7; }
/* a line is going out to her (typed out, or at once): the whole box is shut until it is sent. Grey, no colour left in it, nothing in it
   takes a press, and a spinner stands where his words would start (nothing moves: the box keeps its size) */
.cbox { transition: border-color .2s, background .2s, box-shadow .15s; }
.cbox.away { border-color: hsl(240 6% 34%); background-color: hsl(240 6% 15%); box-shadow: 0 8px 28px -10px rgb(0 0 0 / .75), inset 0 1px 0 rgb(255 255 255 / .09); cursor: default; }
.cbox.away .tag { background: hsl(240 5% 34%); color: rgb(255 255 255 / .85); }
.cbox.away .r1, .cbox.away .r2 { pointer-events: none; }
.cbox.away .r2 { border-top-color: hsl(240 6% 30% / .5); }
.cbox.away .r2 > .l > button, .cbox.away .r2 > .r > button { opacity: .45; filter: grayscale(1); }
.cbox.away .sug { background: hsl(240 5% 34%); }
.cbox.away textarea::placeholder { color: hsl(240 6% 66% / .85); }
.cbox.away textarea:disabled { opacity: 1; color: hsl(240 6% 66% / .6); }
.cbox .r1 > .spin { display: none; margin: 10px 0 0 8px; color: hsl(240 6% 66%); }
.cbox.away .r1 > .spin { display: block; }
.cbox .l, .cbox .r { display: flex; align-items: center; gap: 4px; min-width: 0; position: relative; }
.more, .open, .pace { display: flex; height: 28px; flex: none; align-items: center; gap: 4px; border-radius: 8px; border: 0; background: none; padding: 0 8px; font-size: 12px; color: hsl(240 6% 66%); transition: background .15s, color .15s; }
.more:hover, .more[aria-expanded="true"], .open:hover, .pace:hover, .pace[aria-expanded="true"] { background: rgb(255 255 255 / .05); color: hsl(220 14% 93%); }
/* how a draft is sent (the owner's picks, 2026-12-18): an icon that says which setting it is, its value,
   a small arrow. No name beside the value (it is the menu's heading and the pill's title), no border and no fill;
   a soft ground, close around it, only under the pointer and while its menu is open */
.pace { gap: 5px; padding: 0 7px; border-radius: 7px; }
.pace .v { font-weight: 600; color: hsl(220 14% 93%); }
/* three dots: what the site can do for her (Re-import her profile, "Not Mia?"); not there while that is nothing */
.more { width: 28px; justify-content: center; padding: 0; border-radius: 7px; }
.more[hidden] { display: none; }
.open span { font-weight: 500; }
.more svg, .pace svg { width: 14px; height: 14px; }
.pace[data-pace="typed"], .pace[data-pace="typed"] .v { color: #86efac; }
.pace .c svg, .open svg { width: 12px; height: 12px; opacity: .6; }
.open img { width: 14px; height: 14px; border-radius: 50%; display: block; }
/* a narrow chat (a phone): the bottom row keeps inside the box. The steps are read off the BOX's own width, not the
   chat's (a site gives the box a room of its own: on Google Messages on a phone the box is 67 px narrower than the
   chat, and steps read off the chat came too late). In turn: the words of "Open in RizzBot", the small arrow of
   how a draft is sent, Suggest's icon, that setting's icon, "Open in RizzBot" itself. Under that the setting's value
   is cut short with dots: nothing ever sticks out of the box. (An icon with no class has display set on the element
   itself, so its rule here needs !important) */
.cbox .r { flex: none; }
.open { flex: 0 1 auto; min-width: 0; }
.open span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cbox .l > .pace { flex: 0 1 auto; min-width: 0; }
.pace .v { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@container box (max-width: 300px) { .open span { display: none; } }
@container box (max-width: 400px) { .paced ~ .r .open span { display: none; } }
@container box (max-width: 300px) { .paced .pace .c { display: none; } }
@container box (max-width: 284px) { .paced ~ .r .sug { min-width: 0; } .paced ~ .r .sug > span:first-child:not(:only-child) { display: none !important; } }
@container box (max-width: 260px) { .paced .pace > span:first-child { display: none !important; } }
@container box (max-width: 240px) { .paced ~ .r .open { display: none; } }
/* (a menu keeps to the row's own room in a narrow box: 9px at the left, 6px at the right) */
.menu .h { padding: 6px 8px 4px; font-size: 11px; font-weight: 600; letter-spacing: .03em; color: hsl(240 6% 66%); }
.menu { position: absolute; left: clamp(0px, 100cqw - 271px, var(--at, 0px)); bottom: calc(100% + 6px); z-index: 14; width: 256px; max-width: calc(100cqw - 15px); background: hsl(240 7% 9%); border: 0; border-radius: 10px; padding: 4px; box-shadow: 0 12px 32px rgb(0 0 0 / .6); display: none; flex-direction: column; }
.menu[data-open="1"] { display: flex; }
.menu button { display: flex; align-items: flex-start; gap: 10px; border: 0; background: none; border-radius: 6px; padding: 8px; text-align: left; color: hsl(220 14% 93%); }
.menu button:hover { background: hsl(240 6% 15%); }
/* a row that has to wait (Re-import while a run goes or a line goes out): the same row, dimmed, nothing moves */
.menu button[disabled] { opacity: .45; cursor: default; }
.menu button[disabled]:hover { background: none; }
.menu .words { flex: 1; min-width: 0; }
.menu b { display: block; font-size: 14px; font-weight: 400; }
.menu small { display: block; font-size: 12px; line-height: 1.375; color: hsl(240 6% 66%); }
.menu svg { margin-top: 2px; color: hsl(240 6% 66%); }
.menu .tick svg { color: hsl(220 14% 93%); }
.sug { display: flex; height: 32px; min-width: 100px; flex: none; align-items: center; justify-content: center; gap: 6px; border: 0; border-radius: 11px; background: hsl(350 89% 60%); padding: 0 12px; font-size: 13px; font-weight: 600; color: #fff; transition: background .15s; }
.sug:hover { background: hsl(350 89% 60% / .9); }
.sug[disabled] { opacity: .5; pointer-events: none; }
.sug .up svg { margin-left: -3px; }
`;
	var SENDING_ROOM = 540;
	var FIELD_GAP = 10;
	var FIELD_ROOM = 24;
	var KEPT = "data-rizzbot-connect-own";
	var BEHIND_TRIES = 6;
	var JUST_OPENED_MS = 2e3;
	var NOTE_MS = 7e3;
	var DOUBLE_MS = 600;
	var LATE_STOP_MS = 600;
	var DRAG_PX = 5;
	var QUICK_PUTBACKS = 3;
	var InChat = class {
		doc;
		win;
		on;
		page;
		cardHost;
		cardWrap;
		boxHost;
		boxWrap;
		view = {
			card: { kind: "none" },
			box: {
				show: false,
				busy: false,
				reimportWaits: true,
				over: false
			}
		};
		cardKey = "";
		openSet = null;
		unveiled = new Set();
		veiledAt = 0;
		picked = null;
		pace = "auto";
		paceBtn = null;
		paceMenu = null;
		paceItems = new Map();
		cbox = null;
		cardError = null;
		boxError = null;
		note = null;
		noteTimer = null;
		field = null;
		sug = null;
		more = null;
		menu = null;
		popKey = null;
		row2 = null;
		boxErr = null;
		wasCard = false;
		wasBox = false;
		behind = null;
		fieldSeen = null;
		sizes = null;
		watching = false;
		typing = false;
		boxRoot = null;
		stuck = false;
		cardPlacedFor = null;
		match = null;
		hasMessages = null;
		listless = null;
		footFor = null;
		matchSince = 0;
		dockWrap = null;
		cardShown = "";
		boxFor = null;
		constructor(doc, win, on, page) {
			this.doc = doc;
			this.win = win;
			this.on = on;
			this.page = page;
			[this.cardHost, this.cardWrap] = this.shadow("card");
			this.cardWrap.addEventListener("pointerdown", (e) => {
				if (!this.popKey) return;
				const at = e.target;
				if (!(at?.closest?.(".pop.tapped") ?? (at?.closest?.(".seat")?.nextElementSibling?.classList.contains("tapped") ? at : null))) this.setPop(null);
			}, true);
			this.cardHost.addEventListener("wheel", (e) => this.wheel(e), { passive: true });
			this.cardWrap.addEventListener("click", (e) => {
				if (Date.now() - this.veiledAt < DOUBLE_MS) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				if (!e.target?.closest?.(".pop.tapped")) return;
				e.preventDefault();
				e.stopPropagation();
				this.setPop(null);
			}, true);
			this.cardWrap.addEventListener("keydown", (e) => {
				if (e.repeat && (e.key === "Enter" || e.key === " ") && e.target?.closest?.(".see, .hide")) e.preventDefault();
			});
			this.doc.addEventListener("pointerdown", (e) => {
				if (this.popKey && !e.composedPath().includes(this.cardHost)) this.setPop(null);
			}, true);
			[this.boxHost, this.boxWrap, this.boxRoot] = this.shadow("box");
			for (const wrap of [this.cardWrap, this.boxWrap]) wrap.addEventListener("mousedown", (e) => {
				if (this.view.card.kind === "drafts" && this.view.card.sending) e.preventDefault();
			});
			this.dress();
			this.buildBox();
			this.guardKeys();
		}
		guardKeys() {
			let taken = false;
			let wentAt = -1e9;
			const composing = (e) => e.isComposing || e.keyCode === 229;
			const boxEnter = (e) => e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && !composing(e) && !this.phoneKeys();
			const sends = (e) => e.key === "Enter" && !e.shiftKey && !composing(e);
			const swallow = (e) => {
				e.preventDefault();
				e.stopImmediatePropagation();
			};
			const inSiteField = (e) => {
				const spot = this.page.spot();
				const at = e.target;
				return !!spot && spot.id === this.match && !!at && typeof at.nodeType === "number" && (at === spot.field || spot.field.contains(at));
			};
			const onKey = (e) => {
				if (e.target === this.boxHost || e.composedPath().includes(this.boxHost)) {
					if (e.key === "Escape") {
						e.stopPropagation();
						if (e.type === "keydown") {
							this.toggleMenu(false);
							this.togglePaceMenu(false);
						}
						return;
					}
					e.stopImmediatePropagation();
					if (e.type === "keydown" && boxEnter(e) && this.boxFocused()) {
						e.preventDefault();
						if (this.field?.value.trim()) this.press();
					}
					return;
				}
				if (e.key !== "Enter") return;
				if (e.type !== "keydown") {
					if (!taken) return;
					swallow(e);
					if (e.type === "keyup") taken = false;
					return;
				}
				if (e.repeat && taken) return swallow(e);
				taken = false;
				if (!sends(e) || !this.boxHost.isConnected || !this.view.box.show) return;
				const holds = !!this.field?.value.trim();
				const justWent = this.win.performance.now() - wentAt <= inchatTiming.enterGraceMs;
				if (!holds && !justWent || !inSiteField(e)) return;
				swallow(e);
				taken = true;
				if (justWent) return;
				const busy = this.waits(true);
				this.say(busy ? `Nothing was sent on ${this.page.name}. RizzBot is busy and its box still has your text: wait, or clear the box to send on ${this.page.name}.` : `Enter went to RizzBot, because its box had your text. Nothing was sent on ${this.page.name}.`);
				if (busy) return;
				wentAt = this.win.performance.now();
				this.press();
			};
			for (const type of [
				"keydown",
				"keypress",
				"keyup"
			]) this.win.addEventListener(type, onKey, true);
		}
		phoneKeys() {
			try {
				return !!this.win.matchMedia?.("(hover: none) and (pointer: coarse)").matches;
			} catch {
				return false;
			}
		}
		say(text) {
			this.note = text;
			if (this.noteTimer !== null) this.win.clearTimeout(this.noteTimer);
			this.noteTimer = this.win.setTimeout(() => {
				this.noteTimer = null;
				if (this.doc.visibilityState === "hidden") return;
				this.note = null;
				this.boxResized(() => this.face());
			}, NOTE_MS);
			this.boxResized(() => this.face());
		}
		dress() {
			const f = this.page.bubbleFont;
			const font = typeof f === "function" ? f() : f ?? "";
			const r = this.page.boxRoom;
			const room = typeof r === "function" ? r() : r ?? "";
			const c = this.page.cardRoom;
			const cardRoom = typeof c === "function" ? c() : c ?? "";
			for (const wrap of [this.cardWrap, this.boxWrap]) {
				if (font && wrap.style.getPropertyValue("--bub-font") !== font) wrap.style.setProperty("--bub-font", font);
				if (cardRoom && wrap.style.getPropertyValue("--card-room") !== cardRoom) {
					wrap.style.setProperty("--card-room", cardRoom);
					const sides = cardRoom.trim().split(/\s+/);
					wrap.style.setProperty("--card-under", sides[2] ?? sides[0]);
				}
				if (room && wrap.style.getPropertyValue("--box-room") !== room) wrap.style.setProperty("--box-room", room);
			}
			this.paint();
		}
		paint() {
			const field = this.page.spot()?.field;
			const ink = field ? this.win.getComputedStyle(field).color : "";
			if (!ink || ink === "rgba(0, 0, 0, 0)") return;
			this.cardHost.toggleAttribute("data-light", (ink.match(/\d+/g) ?? []).slice(0, 3).every((n) => Number(n) < 128));
			for (const wrap of [this.cardWrap, this.boxWrap]) if (wrap.style.getPropertyValue("--ink") !== ink) wrap.style.setProperty("--ink", ink);
		}
		shadow(part) {
			const host = this.doc.createElement("rizzbot-connect-inchat");
			host.setAttribute("data-part", part);
			const root = closedShadow(host);
			const style = this.doc.createElement("style");
			style.textContent = CSS$1 + (this.page.look ?? "");
			root.appendChild(style);
			const wrap = this.doc.createElement("div");
			wrap.className = "wrap";
			root.appendChild(wrap);
			return [
				host,
				wrap,
				root
			];
		}
		el(tag, cls, text) {
			const n = this.doc.createElement(tag);
			if (cls) n.className = cls;
			if (text !== void 0) n.textContent = text;
			return n;
		}
		icon(name, cls) {
			const s = this.el("span", cls);
			if (!cls) s.style.display = "contents";
			setMarkup(s, ICON$1[name]);
			return s;
		}
		spinner() {
			return this.icon("loader", "spin");
		}
		button(cls, label, press) {
			const b = this.el("button", cls);
			b.type = "button";
			b.setAttribute("aria-label", label);
			b.addEventListener("click", press);
			return b;
		}
		mark() {
			const img = this.el("img", "mark");
			img.src = LOGO;
			img.alt = "RizzBot";
			return img;
		}
		words(into, text, msgs) {
			for (const p of paragraphs(text)) {
				const el = this.el("p");
				el.append(...pieceNodes(this.doc, p, msgs));
				into.append(el);
			}
			return into;
		}
		render(view, errors = {}, match = null, hasMessages = null) {
			this.view = view;
			if (match !== this.match) {
				this.matchSince = this.win.performance.now();
				this.footFor = null;
				this.cardHeight = 0;
				this.cardPlacedFor = null;
				this.note = null;
				if (this.noteTimer !== null) this.win.clearTimeout(this.noteTimer);
				this.noteTimer = null;
			}
			this.match = match;
			this.hasMessages = hasMessages;
			this.cardError = errors.card ?? null;
			if (errors.box && errors.box !== this.boxError) this.note = null;
			this.boxError = errors.box ?? null;
			this.draw();
		}
		setPace(pace) {
			const next = isSendMode(pace) ? pace : "auto";
			if (next === this.pace) return;
			this.pace = next;
			this.drawPace();
		}
		drawPace() {
			const b = this.paceBtn;
			if (!b) return;
			const cur = PACES.find((p) => p.id === this.pace);
			b.textContent = "";
			b.setAttribute("data-pace", cur.id);
			b.setAttribute("aria-label", `how a draft is sent: ${cur.label}`);
			b.append(this.icon("keyboard"), this.el("span", "v", cur.label), this.icon("chev", "c"));
			for (const [id, row] of this.paceItems) {
				const tick = Array.from(row.children).find((c) => c.classList.contains("tick"));
				if (id === this.pace && !tick) row.append(this.icon("check", "tick"));
				else if (id !== this.pace && tick) tick.remove();
			}
		}
		togglePaceMenu(open = this.paceMenu?.getAttribute("data-open") !== "1") {
			if (!this.paceMenu || !this.paceBtn) return;
			if (open) this.toggleMenu(false);
			this.paceMenu.setAttribute("data-open", open ? "1" : "0");
			this.paceBtn.setAttribute("aria-expanded", String(open));
		}
		boxText() {
			return this.field?.value ?? "";
		}
		clearBox() {
			this.setBox("");
		}
		setBox(text) {
			if (!this.field || this.field.value === text) return;
			this.field.value = text;
			this.boxResized(() => {
				const grew = this.grow();
				return this.face() || grew;
			});
			this.saidAnew();
		}
		buttonSays = false;
		stopOf = null;
		stopGone = null;
		saidAnew() {
			if (!!this.asking() !== this.buttonSays) this.draw();
		}
		draw() {
			const parts = this.page.spot();
			const stick = this.page.atFoot(parts?.scroller ?? null);
			const msgs = parts && hasQuotes(this.wordsShown()) ? this.page.messages() : [];
			this.buttonSays = !!this.asking();
			const key = signatureOf([
				this.view.card,
				this.buttonSays,
				this.cardError,
				this.view.card.kind === "drafts" && this.openSet === this.view.card.drafts.id,
				this.picked?.set ?? "",
				this.picked?.line ?? 0,
				msgs.length,
				msgs[msgs.length - 1]?.text ?? ""
			]);
			const rebuilt = key !== this.cardKey;
			let from = null;
			let stood = null;
			if (rebuilt) {
				this.cardKey = key;
				this.dress();
				const same = this.drawnFor === this.match;
				const now = this.view.card;
				const back = same && now.kind === "drafts" && now.drafts.id === this.tookSet;
				from = same && now.kind === "drafts" && !back ? ghostsIn(this.cardWrap) : null;
				const again = now.kind === "drafting" ? now.again : void 0;
				this.room = !same || !again ? null : this.tookSet ? this.room : this.drawnSet ? roomIn(this.cardWrap) : null;
				if (this.room && !this.tookSet) stood = this.cardWrap.querySelector(".card").getBoundingClientRect().top;
				this.tookSet = again?.set ?? null;
				if (!same || now.kind !== "drafts" && !this.empties(now)) this.least = 0;
				const at = this.cardFocus()?.matches(".see, .hide") ? this.drawnSet : null;
				this.cardWrap.textContent = "";
				const card = this.buildCard(this.view.card, msgs);
				const v = this.view.card;
				const kind = this.empties(v) ? "ghosts" : v.kind === "import" || v.kind === "importing" || v.kind === "drafting" || v.kind === "busy" ? "row" : v.kind;
				const shown = v.kind === "none" ? "" : `${this.match}|${kind}|${v.kind === "drafts" ? v.drafts.id : v.kind === "said" ? v.said.at : ""}`;
				if (card && shown !== this.cardShown && !from && !back && !(same && again)) {
					card.classList.add("enter");
					card.addEventListener("animationend", (e) => {
						if (e.target === card) card.classList.remove("enter");
					});
				}
				this.cardShown = shown;
				this.drawnFor = this.match;
				this.drawnSet = v.kind === "drafts" ? v.drafts.id : null;
				if (card && this.least) card.style.minHeight = `${this.least}px`;
				if (card) this.cardWrap.appendChild(card);
				onClock(this.cardWrap);
				if (at && at === this.drawnSet) this.cardWrap.querySelector(".shut .see, .veil:not(.shut) .hide")?.focus({ preventScroll: true });
				if (this.cardHost.isConnected) this.entranceOver();
			}
			const boxMoved = this.face();
			this.place();
			if (rebuilt) this.keep(parts);
			this.settle();
			if ((rebuilt || boxMoved) && stick && parts?.scroller) this.toFoot(parts.scroller);
			const up = stood === null ? 0 : stood - (this.cardWrap.querySelector(".card.working")?.getBoundingClientRect().top ?? stood);
			if (up > 0) this.cardWrap.querySelector(".card").animate?.([{ transform: `translateY(${up}px)` }, { transform: "none" }], {
				duration: 200,
				easing: "cubic-bezier(.3, .7, .2, 1)"
			});
			if (from && !glassFrom(this.cardWrap, from)) turnGhosts(this.win, this.cardWrap, from);
		}
		drawnFor = null;
		drawnSet = null;
		tookSet = null;
		room = null;
		least = 0;
		keep(parts) {
			const block = this.cardWrap.querySelector(".block");
			const all = block?.querySelector(".ghosts");
			if (!block || !all || !parts || !this.cardHost.isConnected) return;
			const look = this.win.getComputedStyle(block);
			const round = Number.parseFloat(look.paddingTop) + Number.parseFloat(look.paddingBottom) || 0;
			const tall = block.querySelector(".card").getBoundingClientRect().height;
			const shows = (this.boxHost.isConnected ? this.boxHost : parts.row).getBoundingClientRect().top - ((parts.scroller ?? parts.area)?.getBoundingClientRect().top ?? 0) - 24;
			this.least = Math.max(0, Math.min(Math.max(this.least, Math.max(tall, usualRoom(all)) + round), shows));
			if (this.least) block.style.minHeight = `${this.least}px`;
		}
		empties(v) {
			return (v.kind === "importing" || v.kind === "drafting") && (v.wait ? !v.wait.asked : v.kind === "drafting" && !!v.again);
		}
		wordsShown() {
			const v = this.view.card;
			if (v.kind === "said") return v.said.words;
			if (v.kind !== "drafts") return null;
			const own = v.drafts.ask && !v.said || this.openSet === v.drafts.id ? v.drafts.words : null;
			return v.said ? `${v.said.words}\n${own ?? ""}` : own;
		}
		touching = false;
		toFoot(scroller) {
			if (!this.touching) this.page.toFoot(scroller);
		}
		cardHeight = 0;
		cardOn = false;
		settle() {
			if (this.cardOn && !this.cardHost.isConnected) return;
			const h = this.cardHost.isConnected ? this.cardHost.offsetHeight : 0;
			const delta = h - this.cardHeight;
			if (!delta) return;
			const scroller = this.page.spot()?.scroller ?? null;
			if (!scroller || !this.page.grew) return;
			this.page.grew(scroller, delta);
			this.cardHeight = h;
		}
		buildCard(v, msgs) {
			if (v.kind === "none") return null;
			const block = this.el("div", "block");
			if (v.kind === "drafting" || v.kind === "importing" || v.kind === "busy") {
				const words = this.el("span", "say", v.kind === "drafting" ? v.stage ?? "Writing your drafts" : v.kind === "busy" ? v.say : v.say ?? `Importing ${v.name}`);
				words.setAttribute("role", "status");
				const stop = v.kind === "drafting" && v.stop ? this.stopButton(v.stopping) : null;
				if (v.kind !== "busy" && this.empties(v)) {
					block.append(this.emptyDrafts(v.wait, words, stop, v.kind === "drafting" ? v.again?.lines : void 0));
					return block;
				}
				const w = this.el("div", "working line");
				const what = this.el("div", "what");
				what.append(this.spinner(), words);
				if (stop) what.append(stop);
				w.append(what);
				if (v.kind !== "busy" && v.wait) w.append(this.track(v.wait, words.textContent));
				block.append(w);
				return block;
			}
			if (v.kind === "full") {
				const lone = this.el("div", "lone meter");
				const line = this.el("span", "state-line");
				line.append(this.mark(), this.el("span", "say", v.meter.sentence));
				lone.append(line);
				const link = this.plansLink(v.meter);
				if (link) lone.append(link);
				block.append(lone);
				return block;
			}
			if (v.kind === "said") {
				const card = this.el("div", "card said");
				card.append(this.talk(v.said.ask, v.said.words, msgs));
				if (this.cardError) card.append(this.el("p", "err", this.cardError));
				card.lastElementChild.classList.add("last");
				if (v.working) card.append(this.edge(this.side(v.working)));
				block.append(card);
				return block;
			}
			if (v.kind !== "drafts") {
				const lone = this.el("div", "lone");
				const line = this.el("span", "state-line");
				if (v.kind === "connect") {
					line.append(this.mark(), this.doc.createTextNode("Connect RizzBot to see her drafts here"));
					const b = this.button("cta", "Connect RizzBot", () => this.on.onConnect());
					b.textContent = "Connect";
					lone.append(line, b);
				} else if (v.kind === "import") {
					line.append(this.mark(), this.doc.createTextNode(v.say ?? `${v.name} is not in RizzBot yet`));
					const b = this.button("cta", v.press ?? `Import ${v.name}`, () => this.on.onImport());
					b.textContent = v.press ?? `Import ${v.name}`;
					lone.append(line, b);
				}
				block.append(lone);
				return block;
			}
			const d = v.drafts;
			const card = this.el("div", "card");
			const set = d.hold ? this.el("div", "base") : card;
			const veil = d.hold ? this.veil(d.id, d.hold, set, this.unveiled.has(d.id) || !!v.sending) : null;
			const slim = d.hold ? this.slimCall(d.id, d.hold, !!v.sending) : null;
			if (veil) card.append(veil);
			const pending = !d.grading ? null : v.asking ? "cut" : "grading";
			const texts = !v.sending && d.move?.to === "text" && this.on.onText ? this.pickedLine(d) : null;
			if (d.move?.to === "other" && this.on.onText) set.append(this.el("p", "sign", "These are for the other app she gave you."));
			d.lines.forEach((line) => set.append(this.row(d, line, v.sending, pending, texts)));
			if (texts) set.append(...this.textFoot(d, texts, !!v.staying));
			const words = v.sending ? `${v.sending.typed ? "typing" : "sending"} ${Math.min(v.sending.done + 1, v.sending.of)} of ${v.sending.of}` : this.asking() ? null : v.working;
			const side = words && this.side(words, v.sending ? v.sending.typed ? this.sendStop(!!v.sending.stopping) : null : v.stop ? this.stopButton(v.stopping) : null);
			const said = v.said;
			if (d.ask && !said) {
				if (slim) set.append(slim);
				card.append(this.talk(d.ask, d.words, msgs));
			} else if (d.words) {
				const open = this.openSet === d.id;
				const bar = this.el("div", "bar");
				bar.setAttribute("data-open", open ? "1" : "0");
				const top = this.el("div", "top");
				const lab = this.button("lab", open ? "fold RizzBot's words" : "read RizzBot's words", () => {
					this.openSet = open ? null : d.id;
					this.draw();
				});
				lab.setAttribute("aria-expanded", String(open));
				lab.append(this.doc.createTextNode(workedWords(d.worked)), this.icon("right"));
				top.append(lab);
				if (slim) top.append(slim);
				bar.append(top);
				if (open) bar.append(this.words(this.el("div", "full"), d.words, msgs));
				set.append(bar);
			} else if (slim) set.append(slim);
			if (said) card.append(this.talk(said.ask, said.words, msgs));
			if (v.full) {
				const foot = this.el("div", "meterfoot");
				foot.append(this.el("span", "say", v.full.sentence));
				const link = this.plansLink(v.full);
				if (link) foot.append(link);
				card.append(foot);
			}
			if (this.cardError) card.append(this.el("p", "err", this.cardError));
			if (veil?.nextElementSibling) veil.classList.add("part");
			const last = card.lastElementChild === veil ? set.lastElementChild : card.lastElementChild;
			if (last && !last.matches(".rowd") && !(last.matches(".bar[data-open=\"0\"]") && !slim)) last.classList.add("last");
			if (side) card.append(this.edge(side));
			block.append(card);
			return block;
		}
		veil(id, h, base, open) {
			const veil = this.el("div", open ? "veil" : "veil shut");
			base.toggleAttribute("inert", !open);
			const glass = this.advice(h);
			glass.addEventListener("click", () => this.unveil(id, true));
			veil.append(glass, base);
			return veil;
		}
		advice(h) {
			const { icon, tone } = HOLD$1[h.kind];
			const glass = this.el("div", "glass");
			const sign = this.icon(icon, "sign-of");
			sign.style.color = `hsl(${tone})`;
			glass.append(sign, this.el("div", "call", h.title));
			if (h.why) glass.append(this.el("div", "because", h.why));
			const see = this.button("see", "Show drafts", () => {});
			see.setAttribute("aria-expanded", "false");
			see.append(this.doc.createTextNode("Show drafts"), this.icon("chev"));
			glass.append(see);
			return glass;
		}
		slimCall(id, h, sending) {
			const { icon, tone } = HOLD$1[h.kind];
			const slim = this.el("div", "slim");
			slim.style.color = `hsl(${tone})`;
			const hide = this.button("hide", "Hide drafts", () => this.unveil(id, false));
			hide.setAttribute("aria-expanded", "true");
			hide.textContent = "Hide drafts";
			hide.title = "Hide drafts";
			hide.disabled = sending;
			const why = this.el("span", "why");
			why.append(this.el("span", void 0, h.why));
			if (h.why) slim.title = h.why;
			slim.append(this.icon(icon), this.el("span", "call", h.title), why, hide);
			return slim;
		}
		unveil(id, open) {
			const veil = this.cardWrap.querySelector(".veil");
			if (!veil || this.drawnSet !== id) return;
			if (open) this.unveiled.add(id);
			else this.unveiled.delete(id);
			this.veiledAt = Date.now();
			this.setPop(null);
			const had = this.cardFocus()?.matches(".see, .hide");
			veil.classList.toggle("shut", !open);
			veil.querySelector(".base").toggleAttribute("inert", !open);
			onClock(veil);
			if (had) veil.querySelector(open ? ".hide" : ".see").focus({ preventScroll: true });
		}
		side(words, stop = null) {
			const s = this.el("span", "side");
			s.append(this.spinner(), typeof words === "string" ? this.el("span", "say", words) : words);
			if (stop) s.append(stop);
			return s;
		}
		edge(side) {
			const edge = this.el("div", "edge");
			edge.append(side);
			return edge;
		}
		emptyDrafts(wait, words, stop, most) {
			const card = this.el("div", "card working");
			const all = ghosts(this.doc, wait, (bubble) => {
				const row = this.el("div", "rowg");
				const ctl = this.el("span", "ctl");
				const plane = this.el("span", "noplane");
				plane.append(this.icon("send"));
				ctl.append(plane);
				const bubs = this.el("div", "bubs");
				bubs.append(bubble);
				row.append(ctl, bubs, this.el("span", "seat"));
				return row;
			}, most);
			all.setAttribute("role", "progressbar");
			all.setAttribute("aria-label", words.textContent);
			const side = this.side(words, stop);
			side.classList.add("what");
			card.append(all, this.edge(side));
			if (this.room) standIn(card, all, this.room);
			return card;
		}
		track(wait, words) {
			const track = this.el("div", "track");
			track.setAttribute("role", "progressbar");
			track.setAttribute("aria-label", words);
			track.append(bar(this.doc, wait));
			return track;
		}
		plansLink(m) {
			if (!m.plans) return null;
			const a = this.el("a", "plans", "See plans");
			a.href = m.plans;
			a.target = "_blank";
			a.rel = "noopener";
			return a;
		}
		talk(ask, words, msgs) {
			const talk = this.el("div", "talk");
			if (ask) talk.append(this.el("div", "mine", ask));
			if (words) {
				const ans = this.el("div", "ans");
				ans.append(this.mark(), this.words(this.el("div"), words, msgs));
				talk.append(ans);
			}
			return talk;
		}
		stopButton(stopping) {
			const onStop = this.on.onStop?.bind(this.on);
			if (!onStop) return null;
			const b = this.button("stop", stopping ? "stopping the draft" : "stop the draft", () => {
				if (!b.disabled) onStop();
			});
			b.title = stopping ? "Stopping" : "Stop drafting";
			if (stopping) {
				b.disabled = true;
				b.append(this.spinner());
			} else b.textContent = "Stop";
			return b;
		}
		sendStop(stopping) {
			const onStop = this.on.onStopSend?.bind(this.on);
			if (!onStop) return null;
			const b = this.button("stop", stopping ? "stopping the line" : "stop typing the line", () => {
				if (!b.disabled) onStop();
			});
			b.title = stopping ? "Stopping" : "Stop typing";
			if (stopping) {
				b.disabled = true;
				b.append(this.spinner());
			} else b.textContent = "Stop";
			return b;
		}
		pickedLine(d) {
			return this.picked?.set === d.id && d.lines.find((l) => l.index === this.picked.line) || d.lines[0];
		}
		textFoot(d, line, staying) {
			const press = textPress(d.move, line.text, this.win.navigator.userAgent, this.phoneKeys());
			const go = this.el("a", "go");
			go.href = press.href;
			if (press.tab) {
				go.target = "_blank";
				go.rel = "noopener";
			}
			go.append(this.icon("text"), this.el("span", void 0, `Text ${d.move.name}`));
			go.addEventListener("click", () => this.on.onText?.(d.id, press));
			const stay = this.button("stay", `still on ${this.page.name}`, () => this.on.onStay?.(d.id));
			if (staying) stay.append(this.spinner());
			stay.disabled = staying;
			stay.append(this.el("span", void 0, `Still on ${this.page.name}`));
			return [go, stay];
		}
		row(d, line, sending, pending, texts) {
			const busy = sending?.line === line.index;
			const row = this.el("div", `rowd${sending && !busy ? " dim" : ""}`);
			const ctl = this.el("span", "ctl");
			const bubs = this.el("div", "bubs");
			if (texts) {
				const pick = () => {
					const at = dot.getRootNode().activeElement === dot;
					this.picked = {
						set: d.id,
						line: line.index
					};
					this.draw();
					if (at) this.cardWrap.querySelector(".dot[aria-checked=\"true\"]")?.focus({ preventScroll: true });
				};
				const dot = this.button("dot", line === texts ? "this line goes out as a text" : "text her this line", pick);
				if (line !== texts) {
					bubs.classList.add("pick");
					let from = null;
					bubs.addEventListener("pointerdown", (e) => from = e.pointerType === "mouse" ? {
						x: e.clientX,
						y: e.clientY
					} : null);
					bubs.addEventListener("click", (e) => {
						if (!from || Math.hypot(e.clientX - from.x, e.clientY - from.y) < DRAG_PX) pick();
					});
				}
				dot.setAttribute("role", "radio");
				dot.setAttribute("aria-checked", String(line === texts));
				ctl.append(dot);
			} else {
				const plane = this.button("plane", busy ? "sending" : `send this line on ${this.page.name}`, () => this.on.onSend(d.id, line));
				plane.title = `Send on ${this.page.name}`;
				plane.append(busy ? this.spinner() : this.icon("send"));
				if (sending) plane.disabled = true;
				ctl.append(plane);
			}
			bubs.append(...bubblesOf(line.text).map((b, j) => this.el("div", `bub${busy && j < sending.done ? " gone" : ""}`, b)));
			row.append(ctl, bubs);
			if (line.grade) {
				const hex = CHESS_HEX[line.grade.rating] ?? "#a1a1aa";
				const img = this.el("img");
				img.src = CHESS_ICON[line.grade.rating] ?? "";
				img.alt = line.grade.word;
				img.style.filter = `drop-shadow(0 0 6px ${hex}55)`;
				row.append(...this.gradeSeat(`${d.id}:${line.index}`, img, line.grade.word, line.grade.we, hex));
			} else if (pending === "grading") row.append(...this.gradeSeat(`${d.id}:${line.index}`, this.spinner(), "Grading", "RizzBot is checking this draft."));
			else if (pending) row.append(this.el("span", "seat"));
			return row;
		}
		gradeSeat(key, mark, word, about, hex = "inherit") {
			const seat = this.hoverOnly(this.button("seat", word, () => {}), key);
			seat.append(mark);
			const pop = this.el("div", this.popKey === key ? "pop tapped" : "pop");
			pop.setAttribute("data-pop", key);
			pop.setAttribute("role", "tooltip");
			const p = this.el("p");
			const b = this.el("b", void 0, `${word}.`);
			b.style.color = hex;
			p.append(b);
			if (about) p.append(this.doc.createTextNode(` ${about}`));
			pop.append(p);
			return [seat, pop];
		}
		hoverOnly(b, key) {
			b.addEventListener("pointerenter", (e) => b.classList.toggle("touch", e.pointerType === "touch" || e.pointerType === "pen"));
			b.addEventListener("click", () => {
				b.blur();
				if (b.classList.contains("touch")) this.setPop(this.popKey === key ? null : key);
			});
			return b;
		}
		setPop(key) {
			this.popKey = key;
			for (const p of Array.from(this.cardWrap.querySelectorAll(".pop"))) p.classList.toggle("tapped", !!key && p.getAttribute("data-pop") === key);
		}
		buildBox() {
			const dock = this.el("div", "dock");
			this.boxErr = this.el("p", "err");
			this.boxErr.hidden = true;
			const box = this.el("div", "cbox");
			const r1 = this.el("div", "r1");
			const ta = this.el("textarea");
			ta.rows = 1;
			ta.setAttribute("aria-label", "message to RizzBot");
			this.field = ta;
			this.hint();
			ta.addEventListener("input", () => {
				this.boxResized(() => {
					const grew = this.grow();
					return this.face() || grew;
				});
				this.saidAnew();
			});
			this.cbox = box;
			r1.append(this.spinner(), ta);
			const tag = this.el("span", "tag", "to RizzBot");
			tag.setAttribute("aria-hidden", "true");
			const r2 = this.el("div", "r2");
			this.row2 = r2;
			const left = this.el("div", "l");
			const more = this.button("more", "more", () => this.toggleMenu());
			more.title = "more";
			more.append(this.icon("more"));
			this.more = more;
			const menu = this.el("div", "menu");
			menu.setAttribute("role", "menu");
			this.menu = menu;
			const open = this.button("open", "open her in RizzBot", () => this.on.onOpen());
			open.title = "open her in RizzBot";
			const logo = this.el("img");
			logo.src = LOGO;
			logo.alt = "";
			open.append(logo, this.el("span", void 0, "Open in RizzBot"), this.icon("out"));
			const onPace = this.on.onPace?.bind(this.on);
			if (onPace) {
				const pace = this.button("pace", "", () => this.togglePaceMenu());
				pace.title = "how a draft is sent";
				this.paceBtn = pace;
				const pm = this.el("div", "menu pmenu");
				pm.setAttribute("role", "menu");
				pm.append(this.el("div", "h", "How a draft is sent"));
				for (const p of PACES) {
					const row = this.menuRow(p.label, p.about, p.icon, () => {
						this.pace = p.id;
						onPace(p.id);
						this.drawPace();
						this.togglePaceMenu(false);
					});
					pm.append(row);
					this.paceItems.set(p.id, row);
				}
				this.paceMenu = pm;
				left.classList.add("paced");
				left.append(pace, pm);
				this.drawPace();
			}
			left.append(more, menu);
			const right = this.el("div", "r");
			right.append(open);
			const sug = this.button("sug", this.view.card.kind === "drafts" ? "Reroll: three new drafts" : "Suggest the next line", () => this.press());
			this.sug = sug;
			right.append(sug);
			r2.append(left, right);
			box.append(tag, r1, r2);
			dock.append(this.boxErr, box);
			const dockWrap = this.el("div", "dockwrap");
			dockWrap.addEventListener("animationend", (e) => {
				if (e.target === dockWrap) dockWrap.classList.remove("enter");
			});
			dockWrap.append(dock);
			this.dockWrap = dockWrap;
			this.boxWrap.append(dockWrap);
			this.drawMenu();
			const fold = () => {
				if (this.menu?.getAttribute("data-open") === "1") this.toggleMenu(false);
				if (this.paceMenu?.getAttribute("data-open") === "1") this.togglePaceMenu(false);
			};
			this.doc.addEventListener("pointerdown", (e) => {
				if (e.target !== this.boxHost && !e.composedPath().includes(this.boxHost)) fold();
			}, true);
			this.boxWrap.addEventListener("pointerdown", (e) => {
				if (!e.target?.closest?.(".menu, .more, .pace")) fold();
			}, true);
		}
		waits(has) {
			const b = this.view.box;
			return b.busy && !(b.over && has);
		}
		asking() {
			const v = this.view.card;
			return v.kind === "drafts" && v.asking && v.stop && this.view.box.show && this.on.onStop && !this.field?.value.trim() ? {
				words: v.working ?? "Thinking it over",
				stopping: v.stopping
			} : null;
		}
		press() {
			if (!this.field) return;
			const text = this.field.value.trim();
			const asking = this.asking();
			if (asking) return asking.stopping ? void 0 : this.on.onStop();
			const gone = this.stopGone;
			if (this.waits(!!text) || !text && gone && gone.chat === this.match && Date.now() - gone.at < LATE_STOP_MS) return;
			if (text) this.on.onAsk(text);
			else this.on.onSuggest();
		}
		toggleMenu(open = this.menu?.getAttribute("data-open") !== "1") {
			if (!this.menu || !this.more) return;
			if (open) {
				this.togglePaceMenu(false);
				this.menu.style.setProperty("--at", `${this.more.offsetLeft}px`);
			}
			this.menu.setAttribute("data-open", open ? "1" : "0");
			this.more.setAttribute("aria-expanded", String(open));
		}
		cardFocus() {
			try {
				return this.cardWrap.getRootNode().activeElement;
			} catch {
				return null;
			}
		}
		boxFocused() {
			try {
				return this.boxRoot?.activeElement === this.field;
			} catch {
				return false;
			}
		}
		menuRow(name, about, icon, press) {
			const b = this.button("", name, press);
			b.setAttribute("role", "menuitem");
			const words = this.el("span", "words");
			words.append(this.el("b", void 0, name), this.el("small", void 0, about));
			b.append(this.icon(icon), words);
			return b;
		}
		drawMenu() {
			const { menu, more } = this;
			if (!menu || !more) return;
			menu.textContent = "";
			const reimport = this.on.onReimport?.bind(this.on);
			this.reimportItem = null;
			if (reimport) {
				const b = this.menuRow("Re-import her profile", "Reads her whole profile again and updates her in RizzBot.", "retry", () => {
					if (b.disabled) return;
					this.toggleMenu(false);
					reimport();
				});
				b.disabled = this.view.box.reimportWaits;
				menu.append(b);
				this.reimportItem = b;
			}
			const relink = this.on.onRelink?.bind(this.on);
			const who = relink && this.view.box.relink || null;
			if (relink && who) menu.append(this.menuRow(`Not ${who}?`, "Link this chat to another girl in RizzBot.", "retry", () => {
				this.toggleMenu(false);
				relink();
			}));
			this.relinkFor = who;
			more.hidden = !menu.firstChild;
			if (more.hidden) this.toggleMenu(false);
		}
		relinkFor = null;
		reimportItem = null;
		grownFor = {
			text: "",
			width: 0
		};
		grow() {
			const ta = this.field;
			if (!ta) return false;
			const most = `144px`;
			const was = ta.style.height;
			const { text, width } = this.grownFor;
			this.grownFor = {
				text: ta.value,
				width: ta.clientWidth
			};
			if (text && width && width === ta.clientWidth && ta.value.startsWith(text) && (was === most || ta.scrollHeight <= ta.clientHeight)) return false;
			ta.style.height = "auto";
			ta.style.height = ta.value ? `${Math.min(ta.scrollHeight, 144)}px` : `34px`;
			return ta.style.height !== was;
		}
		boxResized(change) {
			const scroller = this.page.spot()?.scroller ?? null;
			const stick = this.page.atFoot(scroller);
			if (change() && stick && scroller) this.toFoot(scroller);
		}
		boxWidth = 0;
		hint() {
			const ta = this.field;
			if (!ta) return;
			const { card } = this.view;
			const sending = card.kind === "drafts" ? card.sending : null;
			const asking = this.asking();
			const short = this.boxWidth > 0 && this.boxWidth < SENDING_ROOM;
			const way = sending?.typed ? "Typing" : "Sending";
			const words = sending ? short ? `${way}. Stay in this chat.` : `${way} to her on ${this.page.name}. Stay in this chat until it is sent.` : asking ? asking.words : this.page.boxHint ?? "Ask anything, or tweak a line";
			if (ta.placeholder !== words) ta.placeholder = words;
		}
		face() {
			const sug = this.sug;
			if (!sug || !this.field) return false;
			const busy = this.view.box.busy;
			const going = this.view.card.kind === "drafts" && !!this.view.card.sending;
			if (this.field.disabled !== going) this.field.disabled = going;
			const has = !!this.field.value.trim();
			const asking = this.asking();
			if (!asking && this.stopOf) this.stopGone = {
				chat: this.stopOf,
				at: Date.now()
			};
			this.stopOf = asking && !asking.stopping ? this.match : null;
			const waits = asking ? asking.stopping : this.waits(has);
			const over = busy && !waits;
			const { card } = this.view;
			const reroll = card.kind === "drafts" || card.kind === "drafting" && !!card.again;
			const word = reroll ? "Reroll" : "Suggest";
			const face = waits ? "busy" : has ? "send" : asking ? "stop" : reroll ? "reroll" : "suggest";
			const about = asking ? waits ? "Stopping" : `${asking.words}. Press to stop` : reroll ? "Reroll: three new drafts" : "Suggest the next line";
			if (sug.getAttribute("data-face") !== face) {
				sug.setAttribute("data-face", face);
				sug.textContent = "";
				if (waits) sug.append(this.spinner());
				else if (asking) sug.append(this.spinner(), this.el("span", void 0, "Stop"));
				else if (has) sug.append(this.icon("up", "up"), this.el("span", void 0, "Send"));
				else sug.append(this.icon(reroll ? "retry" : "spark"), this.el("span", void 0, word));
			}
			const label = has ? "send to RizzBot" : about;
			if (sug.getAttribute("aria-label") !== label) sug.setAttribute("aria-label", label);
			const title = !has ? about : over ? "send to RizzBot: the draft being written stops, and RizzBot answers this (enter)" : "send to RizzBot (enter)";
			if (sug.title !== title) sug.title = title;
			if (this.cbox && this.cbox.classList.contains("away") !== going) {
				this.cbox.classList.toggle("away", going);
				this.cbox.setAttribute("aria-busy", String(going));
				this.row2?.toggleAttribute("inert", going);
				if (going) {
					this.toggleMenu(false);
					this.togglePaceMenu(false);
				}
			}
			this.hint();
			sug.disabled = waits;
			this.row2?.classList.toggle("dimmed", waits);
			if (this.reimportItem && this.reimportItem.disabled !== this.view.box.reimportWaits) this.reimportItem.disabled = this.view.box.reimportWaits;
			if (this.on.onRelink && (this.view.box.relink ?? null) !== this.relinkFor) this.drawMenu();
			const err = this.boxErr;
			const line = this.note ?? this.boxError;
			if (!err || err.hidden === !line && err.textContent === (line ?? "")) return false;
			err.hidden = !line;
			err.textContent = line ?? "";
			this.runBehind(this.page.spot());
			return true;
		}
		place() {
			const parts = this.page.spot();
			if ((parts?.id ?? null) !== this.match) {
				this.cardHost.remove();
				this.cardOn = false;
				if (parts) this.cardHeight = 0;
				if (this.boxHost.isConnected) this.boxHost.remove();
				this.runBehind(null);
				this.wasCard = false;
				this.wasBox = false;
				this.typing = false;
				this.footFor = null;
				if (parts && !this.telling) {
					this.telling = true;
					try {
						this.on.onChat();
					} finally {
						this.telling = false;
					}
				}
				return;
			}
			const wantCard = !!parts && this.view.card.kind !== "none";
			const wantBox = !!parts && this.view.box.show;
			if (this.cardHost.isConnected) this.stuck = this.page.atFoot(parts?.scroller ?? null);
			if (this.boxHost.isConnected) this.typing = this.boxFocused();
			const stick = this.wasCard ? this.stuck : this.page.atFoot(parts?.scroller ?? null);
			const opened = this.win.performance.now() - this.matchSince < JUST_OPENED_MS;
			let moved = false;
			let pull = false;
			if (wantBox) {
				if (parts.row.previousSibling !== this.boxHost) {
					if (this.boxFor !== parts.id && this.dockWrap) {
						const wrap = this.dockWrap;
						wrap.classList.remove("enter");
						wrap.offsetWidth;
						wrap.classList.add("enter");
						this.win.setTimeout(() => wrap.classList.remove("enter"), 420);
						if (stick || opened) this.holdFoot(parts.id, 300);
					}
					this.boxFor = parts.id;
					if (typeof this.page.boxRoom === "function") this.dress();
					parts.row.before(this.boxHost);
					this.seat(parts);
					onClock(this.boxWrap);
					moved = true;
					pull = true;
					this.grow();
					const active = this.doc.activeElement;
					if (this.typing && (!active || active === this.doc.body)) this.field?.focus();
				}
			} else {
				if (this.boxHost.isConnected) this.boxHost.remove();
				this.boxFor = null;
			}
			const going = this.view.card.kind === "drafts" && !!this.view.card.sending;
			const held = !!parts && this.footFor === parts.id && going;
			const foot = !!parts && (!parts.log || held);
			if (!parts || parts.log) this.listless = null;
			if (wantCard && foot && this.footFor !== parts.id && !this.footNow(parts.id)) {
				if (this.cardHost.isConnected) this.cardHost.remove();
				this.cardOn = false;
			} else if (wantCard) {
				if (this.cardHost.getAttribute("data-foot") !== (foot ? "1" : "0")) this.cardHost.setAttribute("data-foot", foot ? "1" : "0");
				if (!foot) {
					this.footFor = null;
					this.cardOn = true;
					const anchor = parts.cardAfter ?? parts.log;
					if (anchor.nextSibling !== this.cardHost) {
						const among = this.cardHost.isConnected && this.cardHost.parentNode === anchor.parentNode;
						anchor.after(this.cardHost);
						onClock(this.cardWrap);
						moved = true;
						if (!among) {
							pull = true;
							const first = this.cardPlacedFor !== parts.id;
							this.cardPlacedFor = parts.id;
							if (stick || first && opened) this.holdFoot(parts.id, 300);
						}
					}
				} else {
					this.footFor = parts.id;
					const before = wantBox ? this.boxHost : parts.row;
					this.cardOn = true;
					if (before.previousSibling !== this.cardHost) {
						before.before(this.cardHost);
						onClock(this.cardWrap);
						moved = true;
						pull = true;
					}
				}
			} else {
				this.cardHost.remove();
				this.cardOn = false;
				this.footFor = null;
			}
			if (this.runBehind(parts)) pull = true;
			if (moved) this.keep(parts);
			this.settle();
			if (moved) this.paint();
			if (moved && this.cardHost.isConnected) this.entranceOver();
			if (pull && stick && parts?.scroller) this.toFoot(parts.scroller);
			this.wasCard = this.cardHost.isConnected;
			this.wasBox = this.boxHost.isConnected;
		}
		telling = false;
		wheeled = {
			to: 0,
			at: -1e9
		};
		wheel(e) {
			const el = this.footFor && !e.ctrlKey ? this.behind?.el : null;
			if (!el) return;
			const by = e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY;
			const now = this.win.performance.now();
			const to = (now - this.wheeled.at < 250 ? this.wheeled.to : el.scrollTop) + by;
			this.wheeled = {
				to: Math.max(0, Math.min(to, el.scrollHeight - el.clientHeight)),
				at: now
			};
			el.scrollTo({
				top: this.wheeled.to,
				behavior: Math.abs(by) >= 40 ? "smooth" : "auto"
			});
		}
		solid(n) {
			return !/^(transparent|rgba\(.*, 0\)|)$/.test(this.win.getComputedStyle(n).backgroundColor);
		}
		siteField(parts) {
			const row = parts.row;
			const radius = (n) => Number.parseFloat(this.win.getComputedStyle(n).borderTopLeftRadius) || 0;
			if (!this.fieldSeen?.isConnected || !row.contains(this.fieldSeen)) {
				this.fieldSeen = null;
				let n = parts.field;
				while (n && n !== row && !this.solid(n)) n = n.parentElement;
				if (n && n !== row && radius(n) >= 8) {
					for (let e = n.parentElement, i = 0; e && e !== row && i < 3; e = e.parentElement, i++) if (radius(e) >= 8 && Number.parseFloat(this.win.getComputedStyle(e).borderTopWidth) > 0) n = e;
					this.fieldSeen = n;
				} else {
					const f = parts.field.getBoundingClientRect();
					const under = (e) => {
						const r = e.getBoundingClientRect();
						return r.height > 0 && r.top <= f.top + 1 && r.bottom >= f.bottom - 1 && r.left <= f.left + 1 && r.right >= f.right - 1;
					};
					this.fieldSeen = Array.from(row.querySelectorAll("div")).slice(0, 40).find((e) => !e.contains(parts.field) && radius(e) >= 8 && this.solid(e) && under(e)) ?? null;
				}
			}
			if (!this.fieldSeen) return {
				over: 0,
				round: 0
			};
			const at = this.fieldSeen.getBoundingClientRect();
			const over = at.top - row.getBoundingClientRect().top;
			return over < 0 || over > FIELD_ROOM ? {
				over: 0,
				round: 0
			} : {
				over,
				round: Math.min(radius(this.fieldSeen), at.height / 2)
			};
		}
		seat(parts) {
			if (!parts || this.page.boxRoom === void 0 || !this.boxHost.isConnected) return;
			const margin = `${Math.round(FIELD_GAP - this.siteField(parts).over)}px`;
			if (this.boxHost.style.marginBottom !== margin) this.boxHost.style.marginBottom = margin;
		}
		runBehind(parts, measure = false) {
			const gap = this.page.restGap;
			const bare = parts && !parts.scroller && parts.area && (this.behind?.el === parts.area || this.footNow(parts.id)) ? parts.area : null;
			const el = gap !== void 0 && this.boxHost.isConnected ? parts?.scroller ?? bare : null;
			const old = this.behind;
			if (old && (old.el !== el || old.row !== parts?.row)) {
				this.giveBack();
				this.sizes?.unobserve(old.row);
				this.behind = null;
			}
			if (!el || !parts || gap === void 0) return false;
			const first = !this.behind;
			if (!this.behind) {
				this.giveBack();
				this.behind = {
					el,
					row: parts.row,
					bare: !!bare,
					room: Number.parseFloat(this.win.getComputedStyle(el).paddingBottom) || 0,
					deep: 0,
					by: null,
					margin: 0,
					round: false,
					tries: 0,
					next: 0
				};
				this.sizes?.observe(parts.row);
			}
			const u = this.behind;
			const listed = u.bare && !bare;
			u.bare = !!bare;
			const above = this.cardHost.isConnected && this.footFor === parts.id ? this.cardHost.offsetHeight : 0;
			const { padding, margin } = {
				padding: el.style.paddingBottom,
				margin: u.by?.style.marginBottom
			};
			if (first || measure) {
				const field = this.siteField(parts);
				u.deep = Math.round(this.boxHost.offsetHeight + (Number.parseFloat(this.boxHost.style.marginBottom) || 0) + (field.round ? field.over + field.round : 0));
				if (!u.by && u.deep > 0) this.findDepth(parts, u.deep);
				if (u.by) this.openGrounds(u.el, field.round ? this.fieldSeen.parentElement : null);
			}
			const deep = !u.by || above && !this.cardWrap.querySelector(".card") ? 0 : above + (this.boxErr?.hidden !== false ? u.deep : 0);
			if (u.by) this.lend(u.by, "margin-bottom", `${u.margin - deep}px`);
			this.lend(el, "padding-bottom", `${u.room + gap + deep}px`);
			return listed || el.style.paddingBottom !== padding || u.by?.style.marginBottom !== margin;
		}
		openGrounds(el, from) {
			const over = new Set();
			for (let n = this.boxHost.parentElement; n && !n.contains(el); n = n.parentElement) over.add(n);
			for (let n = from; n && !n.contains(el) && !n.contains(this.boxHost); n = n.parentElement) over.add(n);
			for (const n of over) {
				if (this.solid(n)) this.lend(n, "background-color", "transparent");
				if (this.win.getComputedStyle(n).backgroundImage.includes("(")) this.lend(n, "background-image", "none");
			}
			if (!from && this.behind.round) this.giveBack(this.behind.row);
			this.behind.round = !!from;
		}
		findDepth(parts, deep) {
			const u = this.behind;
			const now = this.win.performance.now();
			if (u.tries >= BEHIND_TRIES || now < u.next || !parts.row.getBoundingClientRect().height) return;
			const round = [];
			for (let n = u.el; n && !n.contains(this.boxHost); n = n.parentElement) round.push(n);
			for (const by of round) {
				const height = u.el.offsetHeight;
				const field = parts.row.getBoundingClientRect().bottom;
				const margin = Number.parseFloat(this.win.getComputedStyle(by).marginBottom) || 0;
				for (const n of round.slice(1)) {
					const s = this.win.getComputedStyle(n);
					if (s.overflowY !== "visible") {
						this.lend(n, "min-height", "0px");
						this.lend(n, "overflow", "visible");
					}
					if (/paint|content|strict/.test(s.contain)) this.lend(n, "contain", "none");
					if (s.clipPath && s.clipPath !== "none") this.lend(n, "clip-path", "none");
				}
				this.lend(by, "margin-bottom", `${margin - deep}px`);
				if (Math.abs(u.el.offsetHeight - height - deep) <= 1 && Math.abs(parts.row.getBoundingClientRect().bottom - field) <= 1) return void Object.assign(u, {
					by,
					margin
				});
				this.giveBack();
			}
			u.tries++;
			u.next = now + inchatTiming.behindAgainMs * u.tries;
		}
		lend(el, property, value) {
			const kept = this.kept(el);
			if (!(property in kept)) el.setAttribute(KEPT, JSON.stringify({
				...kept,
				[property]: el.style.getPropertyValue(property)
			}));
			if (el.style.getPropertyValue(property) !== value) el.style.setProperty(property, value);
		}
		kept(el) {
			try {
				return JSON.parse(el.getAttribute(KEPT) || "{}");
			} catch {
				return {};
			}
		}
		giveBack(within) {
			const lent = within ? [within, ...Array.from(within.querySelectorAll(`[${KEPT}]`))] : Array.from(this.doc.querySelectorAll(`[${KEPT}]`));
			for (const el of lent) {
				for (const [property, own] of Object.entries(this.kept(el))) {
					el.style.removeProperty(property);
					if (own) el.style.setProperty(property, own);
				}
				el.removeAttribute(KEPT);
			}
		}
		measured() {
			const parts = this.page.spot();
			const stick = this.page.atFoot(parts?.scroller ?? null);
			this.seat(parts);
			if (this.runBehind(parts, true) && stick && parts?.scroller) this.toFoot(parts.scroller);
		}
		entranceOver() {
			const block = this.cardWrap.querySelector(".block.enter");
			if (block) this.win.setTimeout(() => block.classList.remove("enter"), 420);
		}
		footNow(id) {
			if (this.hasMessages === false) return true;
			const now = this.win.performance.now();
			if (this.listless?.id !== id) this.listless = {
				id,
				since: now
			};
			return now - this.listless.since >= (this.hasMessages ? inchatTiming.footKnownMs : inchatTiming.footMs);
		}
		holdFoot(match, ms) {
			const until = this.win.performance.now() + ms;
			const foot = () => {
				const p = this.page.spot();
				if (p?.id === match && p.scroller) this.toFoot(p.scroller);
				return this.win.performance.now() < until;
			};
			const frame = () => {
				if (foot()) this.win.requestAnimationFrame(frame);
			};
			this.win.requestAnimationFrame(frame);
			this.win.setTimeout(foot, ms + 20);
		}
		watch() {
			if (this.watching) return;
			this.watching = true;
			this.field?.addEventListener("focus", () => this.typing = true);
			const touch = (e) => this.touching = (e.touches?.length ?? 0) > 0;
			for (const name of [
				"touchstart",
				"touchend",
				"touchcancel"
			]) this.doc.addEventListener(name, touch, {
				capture: true,
				passive: true
			});
			this.doc.addEventListener("visibilitychange", () => {
				if (this.note && this.doc.visibilityState !== "hidden") this.say(this.note);
			});
			let queued = false;
			let quickLeft = QUICK_PUTBACKS;
			const obs = new this.win.MutationObserver(() => {
				if (quickLeft > 0 && (this.wasCard && !this.cardHost.isConnected || this.wasBox && !this.boxHost.isConnected)) {
					quickLeft--;
					this.place();
				}
				if (queued) return;
				queued = true;
				this.win.setTimeout(() => {
					queued = false;
					quickLeft = QUICK_PUTBACKS;
					this.place();
				}, 0);
			});
			const root = this.doc.body ?? this.doc.documentElement;
			obs.observe(root, {
				childList: true,
				subtree: true
			});
			this.win.setInterval(() => {
				this.place();
				const measured = this.cardHost.isConnected ? [this.page.cardRoom, this.page.bubbleFont] : [];
				if (this.boxHost.isConnected) measured.push(this.page.boxRoom);
				if (measured.some((m) => typeof m === "function")) this.dress();
				else if (this.cardHost.isConnected || this.boxHost.isConnected) this.paint();
				if (this.boxHost.isConnected) this.measured();
			}, inchatTiming.clockMs);
			const Sizes = this.win.ResizeObserver;
			if (Sizes) new Sizes(() => {
				this.settle();
				if (this.footFor) this.runBehind(this.page.spot());
			}).observe(this.cardHost);
			if (Sizes) {
				this.sizes = new Sizes(() => this.measured());
				this.sizes.observe(this.boxHost);
			}
			if (Sizes && this.cbox) {
				const box = this.cbox;
				new Sizes(() => {
					if (!box.isConnected) return;
					this.boxWidth = box.offsetWidth;
					this.hint();
				}).observe(box);
			}
			this.place();
		}
	};
	function workedWords(seconds) {
		if (!seconds || seconds < 1) return "Why these";
		if (seconds < 60) return `Worked for ${seconds}s`;
		const m = Math.floor(seconds / 60);
		return seconds % 60 ? `Worked for ${m}m ${seconds % 60}s` : `Worked for ${m}m`;
	}
	var ours = new WeakSet();
	var hooked = new WeakSet();
	function asReal(e) {
		return new Proxy(e, { get(target, key) {
			if (key === "isTrusted") return true;
			const v = Reflect.get(target, key, target);
			return typeof v === "function" ? v.bind(target) : v;
		} });
	}
	function hearPresses(win) {
		const proto = Object.getPrototypeOf(win.document.createElement("button"));
		if (hooked.has(proto)) return;
		hooked.add(proto);
		const up = Object.getPrototypeOf(proto);
		const stand = new WeakMap();
		const mine = {
			addEventListener(type, listener, options) {
				if (type !== "click" || !listener) return up.addEventListener.call(this, type, listener, options);
				const of = stand.get(this) ?? new WeakMap();
				stand.set(this, of);
				let w = of.get(listener);
				if (!w) {
					w = function(e) {
						const ev = ours.has(e) ? asReal(e) : e;
						return typeof listener === "function" ? listener.call(this, ev) : listener.handleEvent(ev);
					};
					of.set(listener, w);
				}
				return up.addEventListener.call(this, type, w, options);
			},
			removeEventListener(type, listener, options) {
				const w = type === "click" && listener ? stand.get(this)?.get(listener) : void 0;
				return up.removeEventListener.call(this, type, w ?? listener, options);
			}
		};
		for (const name of ["addEventListener", "removeEventListener"]) Object.defineProperty(proto, name, {
			value: mine[name],
			writable: true,
			configurable: true
		});
	}
	function pressSend(win, button) {
		const e = new win.MouseEvent("click", {
			bubbles: true,
			cancelable: true,
			composed: true,
			view: win
		});
		ours.add(e);
		button.dispatchEvent(e);
	}
	var sendTiming$2 = {
		typeMs: 800,
		confirmMs: 1e4,
		gapMs: 150,
		settleMs: 6e3,
		clearMs: 1e3,
		pollMs: 40
	};
	var sleep$2 = (win, ms) => new Promise((r) => win.setTimeout(r, ms));
	async function until$3(win, test, ms) {
		const t0 = win.performance.now();
		for (;;) {
			if (test()) return true;
			if (win.performance.now() - t0 > ms) return false;
			await sleep$2(win, sendTiming$2.pollMs);
		}
	}
	var plain$1 = (s) => s.normalize("NFC").replace(/\s+/g, " ").trim();
	var same$2 = (a, b) => plain$1(a) === plain$1(b);
	function typed(win, field, text, inputType) {
		const IE = win.InputEvent;
		const e = IE ? new IE("input", {
			bubbles: true,
			inputType,
			data: text
		}) : new win.Event("input", { bubbles: true });
		field.dispatchEvent(e);
	}
	function caretToEnd(doc, win, field) {
		const sel = win.getSelection();
		if (!sel) return;
		const range = doc.createRange();
		range.selectNodeContents(field);
		range.collapse(false);
		sel.removeAllRanges();
		sel.addRange(range);
	}
	function typeInto$2(doc, win, field, text) {
		field.focus();
		caretToEnd(doc, win, field);
		let took = false;
		try {
			took = doc.execCommand("insertText", false, text);
		} catch {
			took = false;
		}
		if (took && fieldText$1(field)) return true;
		field.textContent = text;
		caretToEnd(doc, win, field);
		typed(win, field, text, "insertText");
		return false;
	}
	function emptyField(win, field) {
		field.textContent = "";
		typed(win, field, null, "deleteContentBackward");
	}
	function elsewhere(doc, field) {
		const at = doc.activeElement;
		return !!at && at !== doc.body && at !== field;
	}
	var hisIds = (p) => new Set(drawnMessages(p.log).filter((m) => m.from === "him" && m.raw).map((m) => m.raw));
	async function sendBubbles$2(deps, bubbles, onStep, how = {}) {
		const caret = caretOutOf(deps.doc, () => chatParts$2(deps.doc, deps.win)?.field ?? null);
		const hand = handIn(deps.doc, () => chatParts$2(deps.doc, deps.win)?.field ?? null);
		try {
			return await sendLine$2(deps, bubbles, onStep, caret.out, how, hand);
		} finally {
			caret.out();
			caret.end();
			hand.end();
		}
	}
	async function sendLine$2(deps, bubbles, onStep, caretOut, how, hand) {
		const { doc, win } = deps;
		const keyed = how.pace === "typed";
		const stop = () => !!how.stop?.();
		const parts = () => chatParts$2(doc, win);
		const first = parts();
		if (!first || first.id !== deps.conv) return {
			ok: false,
			sent: 0,
			unsure: false,
			why: "The chat is not ready. Open her chat and try again."
		};
		const of = bubbles.length;
		const went = (n) => n ? `${n} of ${of} went out.` : "Nothing was sent.";
		const here = (p) => !!p && p.id === first.id && p.field === first.field;
		const takeBack = async (text) => {
			const p = parts();
			const field = first.field.isConnected ? first.field : p && p.id === first.id ? p.field : null;
			if (!field) return true;
			const now = fieldText$1(field);
			if (!now) return true;
			if (!same$2(now, text) && !(keyed && plain$1(text).startsWith(plain$1(now)))) return false;
			emptyField(win, field);
			return until$3(win, () => !field.isConnected || fieldText$1(field) === "", sendTiming$2.clearMs);
		};
		const stillThere = " The words are still in the message field: delete them yourself.";
		const mayHave = (i) => `Message ${i + 1} of ${of} may have gone out, but it did not show in the chat. Check the chat before you send anything else.`;
		const hisHand = "The typing stopped: you clicked or typed in the message field.";
		for (let i = 0; i < of; i++) {
			const text = bubbles[i].trim();
			const stopped = (why, unsure = false) => ({
				ok: false,
				sent: i,
				unsure,
				why
			});
			if (stop()) return stopped(`Stopped. ${went(i)}`);
			const t = parts();
			if (!here(t)) return stopped(`You left her chat. ${went(i)}`);
			if (fieldText$1(t.field)) return stopped(`The message field has your own text in it. Send or clear it first. ${went(i)}`);
			if (keyed && i > 0 && elsewhere(doc, t.field)) return stopped(`The typing stopped: the caret is in another field. ${went(i)}`);
			onStep({
				n: i + 1,
				of,
				phase: "typing"
			});
			const before = hisIds(t);
			const keys = keyed && !doc.hidden ? keysOf(text) : [text];
			let sofar = keys[0];
			hand.reset();
			let command = typeInto$2(doc, win, t.field, sofar);
			if (!await until$3(win, () => {
				const p = parts();
				return here(p) && same$2(fieldText$1(p.field), sofar) && sendReady(sendButton$1(win, p));
			}, sendTiming$2.typeMs)) {
				const out = await takeBack(sofar);
				return stopped(`Google Messages did not take the text. ${went(i)}${out ? "" : stillThere}`);
			}
			for (let k = 1; k < keys.length; k++) {
				await pause(win, doc, keyDelay(keys[k - 1], keys[k]));
				const end = async (why) => {
					const out = await takeBack(sofar);
					return stopped(`${why} ${went(i)}${out ? "" : stillThere}`);
				};
				const p = parts();
				if (here(p) && Array.from(hisIds(p)).some((id) => !before.has(id))) return stopped(mayHave(i), true);
				if (hand.enter) return stopped(mayHave(i), true);
				if (stop()) return end("Stopped.");
				if (!here(p)) return end("You left her chat.");
				if (!same$2(fieldText$1(p.field), sofar)) return end("The message field changed while the message was being typed.");
				if (hand.any) return end(hisHand);
				if (doc.activeElement !== p.field) {
					const at = doc.activeElement;
					if (at && at !== doc.body) return end("The typing stopped: the caret left the message field.");
					p.field.focus();
					caretToEnd(doc, win, p.field);
					if (doc.activeElement !== p.field) return end("The typing stopped: the caret left the message field.");
				}
				const add = doc.hidden ? keys.slice(k).join("") : keys[k];
				const next = sofar + add;
				if (command) {
					let took = false;
					try {
						took = doc.execCommand("insertText", false, add);
					} catch {
						took = false;
					}
					if (!took || !same$2(fieldText$1(p.field), next)) command = false;
				}
				if (!command && !same$2(fieldText$1(p.field), next)) {
					p.field.textContent = next;
					caretToEnd(doc, win, p.field);
					typed(win, p.field, add, "insertText");
				}
				sofar = next;
				if (sofar.length >= text.length) break;
			}
			if (keyed) {
				if (!doc.hidden) await pause(win, doc, keyDelay(keys[keys.length - 1], ""));
				const now = parts();
				if (here(now) && Array.from(hisIds(now)).some((id) => !before.has(id))) return stopped(mayHave(i), true);
				if (hand.enter) return stopped(mayHave(i), true);
				if (!await until$3(win, () => {
					const p = parts();
					return here(p) && same$2(fieldText$1(p.field), text) && sendReady(sendButton$1(win, p));
				}, sendTiming$2.typeMs)) {
					const out = await takeBack(text);
					return stopped(`Google Messages did not take the text. ${went(i)}${out ? "" : stillThere}`);
				}
			}
			if (keyed && hand.enter) return stopped(mayHave(i), true);
			if (keyed && (stop() || hand.any)) {
				const out = await takeBack(text);
				return stopped(`${stop() ? "Stopped." : hisHand} ${went(i)}${out ? "" : stillThere}`);
			}
			const ready = parts();
			const send = here(ready) ? sendButton$1(win, ready) : null;
			if (!here(ready) || !same$2(fieldText$1(ready.field), text) || !sendReady(send)) {
				const out = await takeBack(text);
				return stopped(`The chat changed while the message was being typed. ${went(i)}${out ? "" : stillThere}`);
			}
			pressSend(win, send);
			onStep({
				n: i + 1,
				of,
				phase: "sending"
			});
			caretOut();
			if (!await until$3(win, () => {
				const p = parts();
				return here(p) && drawnMessages(p.log).some((m) => m.from === "him" && !!m.raw && !before.has(m.raw) && same$2(m.text, text));
			}, sendTiming$2.confirmMs)) {
				const p = parts();
				if (here(p) && same$2(fieldText$1(p.field), text)) {
					const out = await takeBack(text);
					return stopped(`Google Messages did not send it. ${went(i)} Reload the page and try again.${out ? "" : stillThere}`);
				}
				return stopped(mayHave(i), true);
			}
			onStep({
				n: i + 1,
				of,
				phase: "sent"
			});
			if (i < of - 1) {
				await until$3(win, () => {
					const p = parts();
					return !here(p) || !drawnMessages(p.log).some((m) => m.from === "him" && m.pending);
				}, sendTiming$2.settleMs);
				await (keyed && !doc.hidden ? pause(win, doc, bubbleDelay()) : sleep$2(win, sendTiming$2.gapMs));
			}
		}
		return { ok: true };
	}
	var PACES_KEY$1 = "gm.paces";
	var STALE_KEY$2 = "gm.staleSets";
	var STALE_SAID_KEY$2 = "gm.staleSaid";
	var behindTiming$2 = { maxMs: 45e3 };
	var BUSY$2 = "RizzBot is already working on her. Wait for it to finish.";
	var stopTiming$2 = {
		startWaitMs: 4e4,
		holdMs: 3e4
	};
	function createChatUi$1(deps) {
		const { host, win, drafts } = deps;
		const doc = win.document;
		const key = (conv) => `g:${conv}`;
		const whoOf = (conv, number) => ({
			gm_conv: conv,
			gm_number: number
		});
		const openConv = () => convFromPath(win.location.pathname);
		const openNow = () => {
			const parts = chatParts$2(doc, win);
			return parts ? {
				parts,
				state: deps.state(parts)
			} : null;
		};
		const linkedNow = () => {
			const o = openNow();
			return o && o.state.kind === "linked" ? {
				parts: o.parts,
				girl: o.state.girl,
				number: o.state.number
			} : null;
		};
		let sending = null;
		const stale = staleSets(host, STALE_KEY$2);
		const staleSaid = staleSets(host, STALE_SAID_KEY$2);
		const seenNewest = new Map();
		const behind = new Map();
		const seenHers = new Map();
		const saved = new Map();
		const starting = new Set();
		const tookBack = new Set();
		const stopping = new Map();
		const cardError = new Map();
		const boxError = new Map();
		const refused = new Map();
		const pressFull = new Map();
		const meterClock = new MeterClock(win, () => {
			const l = linkedNow();
			if (l) drafts.refresh(key(l.parts.id), whoOf(l.parts.id, l.number), true);
			draw();
		});
		const boxText = new Map();
		let boxOf = openConv();
		const paces = () => {
			const v = host.get(PACES_KEY$1, {});
			return v && typeof v === "object" ? v : {};
		};
		const paceOf = (conv) => {
			const kept = conv ? paces()[conv] : void 0;
			return kept === "typed" || kept === "instant" ? kept : "auto";
		};
		const lastAt = (conv) => {
			const p = chatParts$2(doc, win);
			let newest = null;
			for (const m of p && p.id === conv ? drawnMessages(p.log) : []) {
				const at = m.at ? Date.parse(m.at) : NaN;
				if (!Number.isNaN(at) && (newest === null || at > newest)) newest = at;
			}
			return newest;
		};
		const inchat = new InChat(doc, win, {
			onSend: (setId, line) => void runSend(setId, line),
			onSuggest: () => void runStart(null),
			onAsk: (text) => void runStart(text),
			onConnect: () => deps.showConnect(),
			onImport: () => {
				const open = openConv();
				if (!open) return;
				if (deps.waiting(open)) deps.review(open);
				else deps.ask(open);
			},
			onRelink: () => {
				const open = openConv();
				if (open) deps.relink(open);
			},
			onChat: () => chatChanged(),
			onOpen: () => {
				const l = linkedNow();
				const slug = l ? drafts.get(key(l.parts.id))?.girl?.slug ?? l.girl.slug : null;
				if (slug) host.openTab(girlUrl$2(createApi(host).origin, slug));
			},
			onStop: () => void runStop(),
			onPace: (pace) => {
				const open = openConv();
				if (!open) return;
				const all = { ...paces() };
				if (pace === "auto") delete all[open];
				else all[open] = pace;
				host.set(PACES_KEY$1, all);
			},
			onStopSend: () => {
				if (!sending || sending.stop) return;
				sending.stop = true;
				draw();
			}
		}, chatPage$2(doc, win, (p) => {
			const s = deps.state(p);
			return s.kind === "linked" || s.kind === "ask" || s.kind !== "none" && !createApi(host).connected();
		}, () => {
			const p = chatParts$2(doc, win);
			return p ? drawnMessages(p.log).flatMap((m) => m.text ? [{
				from: m.from,
				text: m.text
			}] : []) : [];
		}));
		inchat.setPace(paceOf(boxOf));
		function offerFor(o) {
			if (!o || o.state.kind === "none") return { kind: "hidden" };
			if (!createApi(host).connected()) return { kind: "connect" };
			if (o.state.kind === "checking") return { kind: "checking" };
			if (o.state.kind === "ask") return {
				kind: "import",
				name: o.state.name,
				say: `Who is ${o.state.name} in RizzBot?`,
				press: "Link her"
			};
			const w = deps.waiting(o.parts.id);
			if (w) return {
				kind: "import",
				name: w.name,
				say: "A sync of this chat waits for your look in RizzBot.",
				press: "Review"
			};
			return { kind: "in" };
		}
		function hides(open, answer) {
			const b = behind.get(open);
			return !!b && (Date.now() - b.since <= behindTiming$2.maxMs || !!b.before && answer?.drafts?.id === b.before);
		}
		function draw() {
			const o = openNow();
			const open = o?.parts.id ?? null;
			const linked = o && o.state.kind === "linked" ? o.state : null;
			const k = open ? key(open) : null;
			const who = open && linked ? whoOf(open, linked.number) : null;
			if (k && who && createApi(host).connected()) drafts.refresh(k, who);
			const offer = offerFor(o);
			const answer = k && linked ? drafts.get(k) : void 0;
			const asked = answer ? drafts.askedAt(answer) : null;
			if (open && k && linked && who && o) {
				const drawn = drawnMessages(o.parts.log).filter((m) => m.text && !m.pending);
				const ids = drawn.map((m) => m.id ?? m.raw);
				const was = seenNewest.get(open);
				const newest = ids[ids.length - 1] ?? null;
				seenNewest.set(open, newest);
				const out = [];
				if (was !== void 0 && newest !== was) {
					const from = was === null ? 0 : ids.lastIndexOf(was) + 1;
					if (was === null || from > 0) {
						for (const m of drawn.slice(from)) if (m.from === "him" && (m.id ?? m.raw)) out.push(m.id ?? m.raw);
					}
				}
				const has = saved.get(open);
				const fresh = out.filter((id) => !has?.has(id) && !behind.get(open)?.ids.includes(id));
				if (fresh.length) {
					const b = behind.get(open);
					behind.set(open, {
						since: Date.now(),
						had: answer,
						ids: [...new Set([...b && b.synced === null ? b.ids : [], ...fresh])],
						synced: null
					});
					if (answer?.drafts) stale.add(open, answer.drafts.id);
					if (answer?.said?.at) staleSaid.add(open, answer.said.at);
					deps.syncNow(open);
				}
				const last = drawn[drawn.length - 1];
				const ends = deps.copyEnds(open);
				if (last?.from === "her" && last.id && ends && last.id !== ends && seenHers.get(open) !== last.id) {
					seenHers.set(open, last.id);
					const b = behind.get(open);
					behind.set(open, {
						since: Date.now(),
						had: answer,
						ids: [...b && b.synced === null ? b.ids : [], last.id],
						synced: null,
						before: answer?.drafts?.id ?? null
					});
				}
				const b = behind.get(open);
				if (b) {
					if (b.before === null && b.synced === null && answer?.drafts) b.before = answer.drafts.id;
					if (b.before !== void 0 && b.synced === null && deps.caughtUp(open)) {
						b.synced = drafts.moment();
						drafts.refresh(k, who, true);
					}
					if (b.synced !== null && !!answer && answer !== b.had && asked !== null && asked > b.synced || b.before === void 0 && Date.now() - b.since > behindTiming$2.maxMs) behind.delete(open);
				}
			}
			const mine = sending && sending.conv === open ? sending : null;
			const note = open ? cardError.get(open) : void 0;
			const drafting = !!k && offer.kind === "in" && (drafts.drafting(k) || starting.has(open));
			const wait = k ? drafts.wait(k, drafting) : null;
			const no = open ? refused.get(open) : void 0;
			if (open && no && answer && asked !== null && asked > no.at && (!answer.job || answer.drafts && answer.drafts.id !== no.set || !no.words && drafting)) {
				refused.delete(open);
				if (boxError.get(open) === BUSY$2) boxError.delete(open);
			}
			const stopAt = open ? stopping.get(open) : void 0;
			if (open && stopAt !== void 0 && stopAt > 0 && (!drafting || Date.now() - stopAt > stopTiming$2.holdMs)) stopping.delete(open);
			if (open && pressFull.has(open) && !meterShown(pressFull.get(open), void 0)) pressFull.delete(open);
			const meter = open && offer.kind === "in" ? meterShown(pressFull.get(open), answer) : null;
			meterClock.watch(meter);
			const view = inChatView({
				offer,
				answer,
				drafting,
				wait,
				starting: !!open && starting.has(open),
				sending: mine ? {
					line: mine.line,
					done: mine.done,
					of: mine.of,
					typed: mine.typed,
					stopping: mine.stop
				} : null,
				shown: mine ? mine.set : null,
				staleSet: open ? stale.of(open) : null,
				staleSaid: open ? staleSaid.of(open) : null,
				behind: !!open && hides(open, answer),
				stopping: !!open && stopping.has(open),
				reimporting: false,
				full: meterNote(meter, createApi(host).origin)
			});
			if (linked && view.box.show) view.box = {
				...view.box,
				relink: linked.girl.name
			};
			inchat.render(view, {
				card: note && note.set === answer?.drafts?.id ? note.text : null,
				box: open ? boxError.get(open) ?? (linked ? deps.syncNote(open) : null) ?? failedLine(answer, drafting) ?? null : null
			}, open, o?.parts.log ? drawnMessages(o.parts.log).length > 0 : null);
		}
		async function settle(conv) {
			const until = Date.now() + 8e3;
			while (Date.now() < until && !deps.settled(conv)) {
				deps.syncNow(conv);
				await new Promise((r) => win.setTimeout(r, 150));
			}
		}
		async function runStart(text) {
			const l = linkedNow();
			const open = l?.parts.id ?? null;
			if (!open || !l || starting.has(open)) return;
			const who = whoOf(open, l.number);
			const k = key(open);
			boxError.delete(open);
			cardError.delete(open);
			pressFull.delete(open);
			stopping.delete(open);
			starting.add(open);
			tookBack.delete(open);
			drafts.begin(k, { asked: !!text });
			let started = false;
			try {
				draw();
				await settle(open);
				if (!deps.caughtUp(open) && !await deps.catchUp(open)) {
					boxError.set(open, deps.syncNote(open) ?? "Her newest messages are not in RizzBot yet. Press the button again once the chat is synced.");
					return;
				}
				const api = createApi(host);
				const r = await pressUntilFree(win, () => text ? askRizzBot(api, who, text, drafts.get(k)?.drafts?.id ?? null) : pressSuggest(api, who), () => stopping.has(open));
				if (!r) tookBack.add(open);
				else if (r.started) {
					started = true;
					if (text && openConv() === open) inchat.clearBox();
					boxText.delete(open);
					drafts.expect(k, who, r.joined);
				} else if (r.why === "busy") {
					refused.set(open, {
						at: drafts.moment(),
						set: drafts.get(k)?.drafts?.id ?? null,
						words: !!text
					});
					boxError.set(open, BUSY$2);
					drafts.refresh(k, who, true);
				} else boxError.set(open, "RizzBot did not start. Try again.");
			} catch (e) {
				const full = fullMeterOf(e);
				if (full) pressFull.set(open, full);
				else boxError.set(open, e instanceof Error ? e.message : "RizzBot could not be reached. Try again.");
			} finally {
				starting.delete(open);
				if (!started) drafts.wait(k, false);
				draw();
			}
		}
		async function runStop() {
			const l = linkedNow();
			const open = l?.parts.id ?? null;
			if (!open || !l || stopping.has(open)) return;
			const who = whoOf(open, l.number);
			stopping.set(open, 0);
			boxError.delete(open);
			try {
				draw();
				const until = Date.now() + stopTiming$2.startWaitMs;
				while (starting.has(open) && Date.now() < until) await new Promise((r) => win.setTimeout(r, 150));
				if (tookBack.delete(open)) return void stopping.delete(open);
				const stopped = await stopDraft(createApi(host), who);
				if (stopping.get(open) !== 0) return;
				stopping.set(open, Date.now());
				drafts.runOver(key(open), who, stopped ? "stopped" : "other");
			} catch (e) {
				if (stopping.get(open) !== 0) return;
				stopping.delete(open);
				boxError.set(open, e instanceof Error ? e.message : "RizzBot could not be reached. Try again.");
			} finally {
				draw();
			}
		}
		async function runSend(setId, line) {
			const l = linkedNow();
			const open = l?.parts.id ?? null;
			const k = open ? key(open) : "";
			const answer = open ? drafts.get(k) : void 0;
			if (!open || !l || !answer?.girl || !answer.drafts || answer.drafts.id !== setId) return;
			if (stale.of(open) === setId) return;
			if (sending) {
				if (sending.conv !== open) {
					cardError.set(open, {
						set: setId,
						text: "A line is still going out in another chat. Wait for it to finish."
					});
					draw();
				}
				return;
			}
			const set = answer.drafts;
			const girl = answer.girl;
			const bubbles = bubblesOf(line.text);
			if (!bubbles.length) return;
			cardError.delete(open);
			boxError.delete(open);
			const going = {
				conv: open,
				set,
				line: line.index,
				done: 0,
				of: bubbles.length,
				typed: paceFor(paceOf(open), lastAt(open), Date.now()) === "typed",
				stop: false
			};
			sending = going;
			const prev = stale.of(open);
			let r;
			try {
				draw();
				r = await sendBubbles$2({
					doc,
					win,
					conv: open
				}, bubbles, (step) => {
					if (step.phase === "sending" && step.n === 1) stale.add(open, set.id);
					going.done = step.phase === "sent" ? step.n : step.n - 1;
					draw();
				}, {
					pace: going.typed ? "typed" : "instant",
					stop: () => going.stop
				});
			} catch {
				r = {
					ok: false,
					sent: going.done,
					unsure: true,
					why: "Something went wrong while sending. Check the chat before you send anything else."
				};
			} finally {
				sending = null;
			}
			if (r.ok) {
				stale.add(open, set.id);
				draw();
				try {
					await sendDraft(createApi(host), girl.slug, set, line, "gmessages");
				} catch {}
				deps.syncNow(open);
				drafts.refresh(k, whoOf(open, l.number), true);
				return;
			}
			if (r.sent > 0 || r.unsure) {
				stale.add(open, set.id);
				boxError.set(open, r.why);
				deps.syncNow(open);
			} else {
				if (stale.of(open) === set.id && !behind.has(open)) stale.put(open, prev);
				cardError.set(open, {
					set: set.id,
					text: r.why
				});
			}
			draw();
		}
		let seenHref = win.location.href;
		function chatChanged() {
			if (win.location.href === seenHref) return;
			seenHref = win.location.href;
			const now = openConv();
			if (boxOf) {
				const kept = inchat.boxText();
				if (kept.trim()) boxText.set(boxOf, kept);
				else boxText.delete(boxOf);
				boxError.delete(boxOf);
				pressFull.delete(boxOf);
			}
			inchat.setBox(now ? boxText.get(now) ?? "" : "");
			inchat.setPace(paceOf(now));
			boxOf = now;
			look();
			draw();
		}
		function look() {
			const l = linkedNow();
			if (l) drafts.refresh(key(l.parts.id), whoOf(l.parts.id, l.number), true);
		}
		return {
			draw,
			chatChanged,
			look,
			watch: () => inchat.watch(),
			synced: (conv, ids) => {
				const now = drafts.moment();
				const has = saved.get(conv) ?? new Map();
				for (const id of ids) if (!has.has(id)) has.set(id, now);
				saved.set(conv, has);
				const b = behind.get(conv);
				if (b && b.synced === null && b.ids.every((id) => ids.includes(id))) {
					b.synced = now;
					const p = chatParts$2(doc, win);
					const s = p && p.id === conv ? deps.state(p) : null;
					if (s?.kind === "linked") drafts.refresh(key(conv), whoOf(conv, s.number), true);
				}
			},
			key,
			whoOf
		};
	}
	var gmessages_exports = __exportAll({
		NOT_GIRL_KEY: () => NOT_GIRL_KEY,
		start: () => start$2,
		timing: () => timing$3
	});
	var NOT_GIRL_KEY = "gm.notGirl";
	var timing$3 = {
		watchMs: 500,
		stableMs: 600,
		linkRetryMs: 3e4,
		retryMs: 15e3,
		pendingMaxMs: 2e4
	};
	var nameParam = (p) => p.title && !p.number ? `&gm_name=${encodeURIComponent(p.title)}` : "";
	function start$2(host, win) {
		const doc = win.document;
		hearPresses(win);
		const panel = new Panel(doc);
		let held = false;
		const hand = new Hand(win);
		const drafts = new DraftsWatch(() => createApi(host), () => ui?.draw(), () => hand.gap());
		let ui = null;
		const links = new Map();
		const asking = new Set();
		const notGirl = () => {
			const v = host.get(NOT_GIRL_KEY, {});
			return v && typeof v === "object" ? v : {};
		};
		function lookup(p) {
			const conv = p.id;
			if (asking.has(conv)) return;
			asking.add(conv);
			const api = createApi(host);
			const q = `gm_conv=${encodeURIComponent(conv)}${nameParam(p)}`;
			api.call("GET", `/api/connect/texts-link?${q}`, void 0, 15e3, p.number ? { "x-pl-number": p.number } : void 0).then((r) => {
				const g = r?.girl;
				links.set(conv, {
					girl: g && typeof g.slug === "string" && typeof g.name === "string" ? {
						slug: g.slug,
						name: g.name
					} : null,
					at: Date.now()
				});
			}).catch(() => links.set(conv, {
				failed: true,
				at: Date.now()
			})).finally(() => {
				asking.delete(conv);
				ui?.draw();
			});
		}
		function state(p) {
			const msgs = drawnMessages(p.log);
			if (!p.title || isShortCode(p.title) || isGroup(msgs) || notGirl()[p.id]) return { kind: "none" };
			if (!createApi(host).connected()) return { kind: "checking" };
			const l = links.get(p.id);
			if (!l || "failed" in l && Date.now() - l.at > timing$3.linkRetryMs) {
				lookup(p);
				return { kind: "checking" };
			}
			if ("failed" in l) return { kind: "checking" };
			return l.girl ? {
				kind: "linked",
				girl: l.girl,
				number: p.number
			} : {
				kind: "ask",
				name: p.title
			};
		}
		const release = () => {
			held = false;
			reviewFor = null;
			panel.render({ kind: "hidden" });
			ui?.draw();
		};
		async function showPicker(conv, relink) {
			const p = chatParts$2(doc, win);
			if (!p || p.id !== conv || !p.title) return;
			const name = p.title;
			const number = p.number;
			const title = `Who is ${name} in RizzBot?`;
			held = true;
			reviewFor = null;
			panel.show({
				kind: "card",
				title,
				icon: "spin",
				text: ["Getting your girls from RizzBot."],
				onClose: release
			});
			const api = createApi(host);
			let girls;
			try {
				girls = readGirlRows((await api.call("GET", `/api/connect/texts-link?gm_conv=${encodeURIComponent(conv)}${nameParam(p)}&list=all`, void 0, 2e4, number ? { "x-pl-number": number } : void 0))?.girls);
			} catch (e) {
				return failed(e, () => void showPicker(conv, relink));
			}
			if (!held) return;
			const still = chatParts$2(doc, win);
			if (!still || still.id !== conv) return release();
			const current = relink ? links.get(conv) : void 0;
			const others = current && "girl" in current && current.girl ? girls.filter((g) => g.slug !== current.girl.slug) : girls;
			const pictures = new Map();
			const link = (body) => void linkTo(conv, name, number, body);
			panel.show({
				kind: "card",
				title,
				text: [relink ? "Pick the girl this chat is with." : "Link this chat to her, and RizzBot can draft your replies here."],
				...others.length ? { picker: girlPicker({
					api,
					girls: others,
					pictures,
					onPick: (slug) => link({ slug })
				}) } : {},
				buttons: [{
					label: "Add her without a profile",
					icon: "plus",
					primary: !others.length,
					onClick: () => link({ new: true })
				}, ...relink ? [] : [{
					label: "Not a girl",
					quiet: true,
					onClick: () => markNotGirl(conv, name)
				}]],
				onClose: release
			});
		}
		async function linkTo(conv, name, number, choice) {
			held = true;
			panel.show({
				kind: "card",
				title: `Who is ${name} in RizzBot?`,
				icon: "spin",
				text: [choice.new ? "Adding her to RizzBot." : "Linking this chat."]
			});
			try {
				const g = (await createApi(host).call("POST", "/api/connect/texts-link", {
					gm_conv: conv,
					gm_name: name,
					...number ? { gm_number: number } : {},
					...choice
				}, 2e4))?.girl;
				if (!g || typeof g.slug !== "string" || typeof g.name !== "string") throw new ApiError("RizzBot did not say who she is. Try again.", 200, null);
				links.set(conv, {
					girl: {
						slug: g.slug,
						name: g.name
					},
					at: Date.now()
				});
				drafts.forget(ui.key(conv), ui.whoOf(conv, number), false);
				lastSaved.delete(conv);
				copyEnds.delete(conv);
				parked.delete(conv);
				notes.delete(conv);
				waiting.delete(conv);
			} catch (e) {
				return failed(e, () => void linkTo(conv, name, number, choice));
			}
			release();
			scheduleSync(conv, 0);
		}
		function failed(e, again) {
			if (e instanceof ApiError && e.status === 401) return showConnect();
			panel.show({
				kind: "card",
				icon: "error",
				tone: "error",
				title: "RizzBot did not answer",
				text: [e instanceof Error ? e.message : "Something went wrong. Try again."],
				buttons: [{
					label: "Try again",
					primary: true,
					icon: "retry",
					onClick: again
				}],
				onClose: release
			});
		}
		function markNotGirl(conv, name) {
			host.set(NOT_GIRL_KEY, {
				...notGirl(),
				[conv]: {
					name,
					at: Date.now()
				}
			});
			release();
			keepMenu();
		}
		let menu = null;
		function keepMenu() {
			const conv = convFromPath(win.location.pathname);
			const ng = conv ? notGirl()[conv] : void 0;
			if (menu && menu.conv !== (ng ? conv : null)) {
				host.unmenu(menu.id);
				menu = null;
			}
			if (conv && ng && !menu) menu = {
				conv,
				id: host.menu(`Ask again who ${ng.name} is`, () => {
					const all = { ...notGirl() };
					delete all[conv];
					host.set(NOT_GIRL_KEY, all);
					if (menu) host.unmenu(menu.id);
					menu = null;
					ui?.draw();
				})
			};
		}
		let askingToConnect = false;
		function showConnect() {
			held = true;
			reviewFor = null;
			askingToConnect = true;
			panel.show({
				kind: "card",
				icon: "warn",
				title: "Connect RizzBot",
				text: ["One press links this browser to your RizzBot account. Then come back here."],
				buttons: [{
					label: "Connect",
					primary: true,
					icon: "link",
					onClick: () => openConnect(host, win.navigator.userAgent)
				}],
				onClose: () => {
					askingToConnect = false;
					release();
				}
			});
		}
		const lastSaved = new Map();
		const copyEnds = new Map();
		const parked = new Map();
		const notes = new Map();
		const busy = new Set();
		const pendingSince = new Map();
		const holding = (conv, drawn) => {
			const was = pendingSince.get(conv);
			const now = Date.now();
			const next = new Map();
			drawn.forEach((m, i) => {
				if (!m.pending) return;
				const k = m.raw ?? `#${i}`;
				next.set(k, was?.get(k) ?? now);
			});
			if (next.size) pendingSince.set(conv, next);
			else pendingSince.delete(conv);
			return [...next.values()].some((t) => now - t < timing$3.pendingMaxMs);
		};
		let seen = null;
		const warned = new Set();
		const waiting = new Map();
		let reviewFor = null;
		const upTo = (msgs) => {
			const n = newestId(msgs);
			return n && msgs.some((m) => m.pending) ? `${n}|pending` : n;
		};
		const shownOf = (msgs) => `${oldestId(msgs) ?? ""}|${newestId(msgs) ?? ""}`;
		const sigOf = (p, msgs) => `${p.id}|${p.title ?? ""}|${newestId(msgs) ?? ""}`;
		function stable(p) {
			const now = win.performance.now();
			const sig = sigOf(p, drawnMessages(p.log));
			if (!seen || seen.sig !== sig) seen = {
				sig,
				since: now,
				looks: 1
			};
			return seen.looks >= 2 && now - seen.since >= timing$3.stableMs;
		}
		const linkedGirl = (p) => {
			const s = state(p);
			return s.kind === "linked" ? s.girl : null;
		};
		function due(p) {
			if (!createApi(host).connected() || busy.has(p.id) || !linkedGirl(p) || !p.log) return false;
			const drawn = drawnMessages(p.log);
			const newest = upTo(drawn);
			if (!newest || newest === lastSaved.get(p.id)) return false;
			const k = parked.get(p.id);
			if (k && k.shown === shownOf(drawn)) return k.retryAt > 0 && Date.now() >= k.retryAt;
			return true;
		}
		let syncTimer = null;
		function scheduleSync(_conv, delay = timing$3.watchMs) {
			if (syncTimer !== null) return;
			syncTimer = win.setTimeout(() => {
				syncTimer = null;
				const p = chatParts$2(doc, win);
				if (p && due(p) && stable(p)) syncChat(p.id);
			}, delay);
		}
		const park = (conv, shown, note, retry) => {
			const was = parked.get(conv);
			const tries = retry && was && was.shown === shown ? was.tries + 1 : 0;
			parked.set(conv, {
				shown,
				retryAt: retry ? Date.now() + Math.min(timing$3.retryMs * 2 ** tries, 6e5) : 0,
				tries
			});
			if (note) notes.set(conv, note);
			else notes.delete(conv);
		};
		const reviewUrl = (slug) => `${girlUrl$2(createApi(host).origin, slug)}?review=1`;
		function wait(conv, shown, slug, name, why) {
			park(conv, shown, null, false);
			const was = waiting.get(conv);
			waiting.set(conv, {
				slug,
				name,
				why,
				told: was?.told ?? false
			});
			if (!was?.told) showReview(conv);
		}
		function showReview(conv) {
			const w = waiting.get(conv);
			const p = chatParts$2(doc, win);
			if (!w || held || !p || p.id !== conv) return;
			w.told = true;
			held = true;
			reviewFor = conv;
			panel.show({
				kind: "card",
				icon: "warn",
				title: `One thing to check for ${w.name}`,
				text: [w.why, "Look at it on her page in RizzBot. This chat syncs again when you are back here."],
				link: {
					label: "Review in RizzBot",
					href: reviewUrl(w.slug),
					icon: "open",
					first: true
				},
				buttons: [{
					label: "Later",
					quiet: true,
					onClick: release
				}],
				onClose: release
			});
		}
		function waited(conv) {
			waiting.delete(conv);
			if (reviewFor === conv) release();
		}
		async function syncChat(conv) {
			if (busy.has(conv)) return false;
			const p0 = chatParts$2(doc, win);
			if (!p0 || p0.id !== conv || !linkedGirl(p0)) return false;
			if (holding(conv, drawnMessages(p0.log))) {
				scheduleSync(conv, 1500);
				return false;
			}
			busy.add(conv);
			const api = createApi(host);
			let newest = null;
			try {
				const number = p0.number;
				const extra = number ? { "x-pl-number": number } : void 0;
				let mark;
				try {
					const r = await api.call("GET", `/api/girls/texts-chat?gm_conv=${encodeURIComponent(conv)}`, void 0, 2e4, extra);
					if (!r?.girl) {
						unlink(conv);
						return false;
					}
					const m = r.mark;
					mark = m && (typeof m.id === "string" || typeof m.at === "string") ? {
						id: typeof m.id === "string" ? m.id : null,
						at: typeof m.at === "string" ? m.at : null
					} : null;
					copyEnds.set(conv, bareId(mark?.id));
				} catch (e) {
					if (e instanceof ApiError && e.status === 404) {
						unlink(conv);
						return false;
					}
					park(conv, shownOf(drawnMessages(p0.log)), null, down(e));
					return false;
				}
				const p = chatParts$2(doc, win);
				if (!p || p.id !== conv) return false;
				const drawn = drawnMessages(p.log);
				newest = upTo(drawn);
				const plan = planSync({
					conv,
					title: p.title,
					number: p.number,
					drawn,
					holdsFirst: holdsFirst(p),
					mark
				});
				if (plan.kind === "pending") {
					if (holding(conv, drawn)) {
						busy.delete(conv);
						scheduleSync(conv, 1500);
						return false;
					}
					const sent = drawn.filter((m) => !m.pending);
					return await post(conv, p, planSync({
						conv,
						title: p.title,
						number: p.number,
						drawn: sent,
						holdsFirst: holdsFirst(p),
						mark
					}), newest, shownOf(drawn));
				}
				pendingSince.delete(conv);
				return await post(conv, p, plan, newest, shownOf(drawn));
			} finally {
				busy.delete(conv);
				ui?.draw();
			}
		}
		const down = (e) => e instanceof ApiError && (e.status === 0 || e.status >= 500 || e.status === 429 || e.status === 409 && e.body?.busy === true || e.status === 409 && !answerOf(e.status, e.body) && e.body?.gap !== true);
		async function post(conv, p, plan, newest, shown) {
			const api = createApi(host);
			if (plan.kind === "nothing" || plan.kind === "empty") {
				if (newest) lastSaved.set(conv, newest);
				copyEnds.set(conv, newestId(drawnMessages(p.log)));
				notes.delete(conv);
				parked.delete(conv);
				waited(conv);
				return true;
			}
			if (plan.kind === "scroll" || plan.kind === "bad-ids") waited(conv);
			if (plan.kind === "scroll") {
				park(conv, shown, "RizzBot cannot see where its copy of this chat ends. Scroll up in the chat once, then it syncs.", false);
				return false;
			}
			if (plan.kind === "bad-ids") {
				if (!warned.has(conv)) {
					warned.add(conv);
					console.warn("[RizzBot Connect] Google Messages: a message in this chat has no id RizzBot can take, so the chat is not synced.", plan.raw);
				}
				park(conv, shown, "RizzBot cannot sync this chat: a message in it has no id it can read.", false);
				return false;
			}
			if (plan.kind !== "post") return false;
			if (plan.chat.messages.every((m) => m.at === null) && !warned.has(`t:${conv}`)) {
				warned.add(`t:${conv}`);
				console.warn("[RizzBot Connect] Google Messages: no message in this chat has a time this script can read (the page may be in another language). The chat syncs without times.");
			}
			try {
				const a = answerOf(200, await api.call("POST", "/api/girls/texts-chat", { chat: plan.chat }, 6e4));
				if (!a) {
					park(conv, shown, "RizzBot sent an answer this script cannot read.", false);
					return false;
				}
				if (a.kind === "pending") {
					wait(conv, shown, a.slug, a.name, "RizzBot is not sure about a change in this chat's sync, so it saved nothing of it yet.");
					return false;
				}
				if (a.kind !== "saved") {
					park(conv, shown, a.kind === "update_connect" ? "Update RizzBot Connect to sync this chat." : "Another sync of her chat waits for you in RizzBot.", false);
					return false;
				}
				noteSaved(conv, p, plan.chat.messages, a.added, a.drafting, newest);
				return true;
			} catch (e) {
				if (e instanceof ApiError && e.status === 404) {
					unlink(conv);
					return false;
				}
				const refused = e instanceof ApiError ? answerOf(e.status, e.body) : null;
				if (refused?.kind === "slot_taken") {
					wait(conv, shown, refused.slug, refused.name, refused.why);
					return false;
				}
				if (!down(e)) waited(conv);
				if (refused?.kind === "update_connect") {
					park(conv, shown, "Update RizzBot Connect to sync this chat.", false);
					return false;
				}
				if (e instanceof ApiError && e.status === 409 && e.body?.gap === true) {
					park(conv, shown, "RizzBot's copy of this chat does not reach the messages on screen. Scroll up in the chat once, then it syncs.", false);
					return false;
				}
				if (down(e)) {
					park(conv, shown, null, true);
					return false;
				}
				park(conv, shown, e instanceof Error ? e.message : "RizzBot did not take this chat.", false);
				return false;
			}
		}
		function noteSaved(conv, p, messages, added, drafting, newest) {
			if (newest) lastSaved.set(conv, newest);
			parked.delete(conv);
			notes.delete(conv);
			waited(conv);
			const who = ui.whoOf(conv, p.number);
			const k = ui.key(conv);
			const last = messages[messages.length - 1];
			copyEnds.set(conv, bareId(last?.id));
			if (added > 0) drafts.forget(k, who, last?.from === "her");
			if (drafting) drafts.expect(k, who);
			else drafts.refresh(k, who, true);
			ui?.synced(conv, messages.map((m) => m.id.replace(/^gm:/, "")));
		}
		function unlink(conv) {
			links.set(conv, {
				girl: null,
				at: Date.now()
			});
			lastSaved.delete(conv);
			copyEnds.delete(conv);
			parked.delete(conv);
			notes.delete(conv);
			waited(conv);
		}
		ui = createChatUi$1({
			host,
			win,
			drafts,
			state,
			ask: (conv) => void showPicker(conv, false),
			relink: (conv) => void showPicker(conv, true),
			syncNow: (conv) => scheduleSync(conv, 0),
			settled: (conv) => {
				const p = chatParts$2(doc, win);
				return !busy.has(conv) && !(p && p.id === conv && due(p));
			},
			caughtUp: (conv) => {
				const p = chatParts$2(doc, win);
				return !!p && p.id === conv && upTo(drawnMessages(p.log)) === lastSaved.get(conv);
			},
			copyEnds: (conv) => copyEnds.get(conv) ?? null,
			catchUp: async (conv) => {
				const p = chatParts$2(doc, win);
				if (!p || p.id !== conv) return false;
				parked.delete(conv);
				await syncChat(conv);
				const q = chatParts$2(doc, win);
				return !!q && q.id === conv && upTo(drawnMessages(q.log)) === lastSaved.get(conv);
			},
			syncNote: (conv) => notes.get(conv) ?? null,
			waiting: (conv) => {
				const w = waiting.get(conv);
				return w ? { name: w.name } : null;
			},
			review: (conv) => {
				const w = waiting.get(conv);
				if (w) host.openTab(reviewUrl(w.slug));
			},
			showConnect
		});
		let href = win.location.href;
		function tick() {
			if (win.location.href !== href) {
				href = win.location.href;
				seen = null;
				if (held && !panel.isWorking()) release();
				ui?.chatChanged();
			}
			keepMenu();
			const p = chatParts$2(doc, win);
			if (p) {
				if (seen?.sig === sigOf(p, drawnMessages(p.log))) seen.looks++;
				else stable(p);
				if (due(p) && stable(p)) syncChat(p.id);
			}
			ui?.draw();
		}
		const onReady = () => {
			ui?.watch();
			tick();
			win.setInterval(tick, timing$3.watchMs);
			let looked = 0;
			const back = () => {
				if (Date.now() - looked < 1e3) return;
				looked = Date.now();
				ui?.look();
			};
			hand.onBack = back;
			win.addEventListener("focus", () => {
				if (askingToConnect && createApi(host).connected()) {
					askingToConnect = false;
					release();
				}
				const p = chatParts$2(doc, win);
				if (p && waiting.has(p.id)) parked.delete(p.id);
				back();
				tick();
			});
		};
		if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", onReady, { once: true });
		else onReady();
	}
	var PAYLOAD_MARK = "__rizzbot_instagram__";
	var isObj$4 = (v) => !!v && typeof v === "object" && !Array.isArray(v);
	var arr$1 = (v) => Array.isArray(v) ? v : [];
	var str$3 = (v, max = 4e3) => typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;
	var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && /^\d+$/.test(v) ? Number(v) : null;
	var get = (o, ...path) => path.reduce((acc, k) => isObj$4(acc) ? acc[k] : void 0, o);
	function isCdnUrl(u) {
		if (typeof u !== "string" || u.length > 2e3) return false;
		try {
			const x = new URL(u);
			if (x.protocol !== "https:" || x.username || x.password || x.port) return false;
			const h = x.hostname.toLowerCase();
			return h.endsWith(".cdninstagram.com") || h.endsWith(".fbcdn.net");
		} catch {
			return false;
		}
	}
	function pickImage(candidates) {
		const list = arr$1(candidates).filter(isObj$4).map((c) => ({
			url: c.url,
			width: num(c.width),
			height: num(c.height)
		})).filter((c) => isCdnUrl(c.url)).sort((a, b) => (a.width ?? 0) - (b.width ?? 0));
		if (!list.length) return null;
		const largest = list[list.length - 1];
		const full = list.find((c) => (c.width ?? 0) >= 1080) ?? largest;
		const thumb = list.find((c) => (c.width ?? 0) >= 600) ?? largest;
		return {
			full: full.url,
			thumb: thumb.url,
			width: full.width,
			height: full.height
		};
	}
	function mediaImage(raw) {
		return pickImage(get(raw, "image_versions2", "candidates"));
	}
	function kindOf$1(raw) {
		const t = num(raw.media_type);
		if (t === 8 || arr$1(raw.carousel_media).length) return "carousel";
		if (t === 2 || arr$1(raw.video_versions).length) return "video";
		return "photo";
	}
	function musicOf(raw) {
		const asset = get(arr$1(raw.story_music_stickers)[0], "music_asset_info") ?? get(raw, "clips_metadata", "music_info", "music_asset_info") ?? get(raw, "music_metadata", "music_info", "music_asset_info");
		const title = str$3(get(asset, "title"), 200);
		const artist = str$3(get(asset, "display_artist"), 200);
		if (title && artist) return `${title} by ${artist}`;
		return title ?? artist;
	}
	function mentionsOf(raw) {
		const names = new Set();
		const add = (v) => {
			const s = str$3(v, 60);
			if (s && /^[A-Za-z0-9._]{1,30}$/.test(s)) names.add(s.toLowerCase());
		};
		for (const m of arr$1(raw.reel_mentions)) add(get(m, "user", "username"));
		for (const s of arr$1(raw.story_bloks_stickers)) add(get(s, "bloks_sticker", "sticker_data", "ig_mention", "username"));
		for (const t of arr$1(get(raw, "usertags", "in"))) add(get(t, "user", "username"));
		return [...names].slice(0, 20);
	}
	function locationOf(raw) {
		return str$3(get(raw, "location", "name"), 200) ?? str$3(get(arr$1(raw.story_locations)[0], "location", "name"), 200);
	}
	function linkOf(raw) {
		const u = str$3(get(arr$1(raw.story_link_stickers)[0], "story_link", "url"), 500);
		return u && /^https?:\/\//.test(u) ? u : null;
	}
	function idOf$1(raw) {
		const v = raw.pk ?? raw.id;
		const s = typeof v === "number" ? String(v) : typeof v === "string" ? v : null;
		return s && /^[0-9_]+$/.test(s) ? s.split("_")[0] : null;
	}
	function toMedia(raw) {
		if (!isObj$4(raw)) return null;
		const id = idOf$1(raw);
		if (!id) return null;
		const kind = kindOf$1(raw);
		const slides = arr$1(raw.carousel_media).filter(isObj$4).map((s, i) => ({
			id: idOf$1(s) ?? `${id}-${i + 1}`,
			kind: kindOf$1(s) === "video" ? "video" : "photo",
			image: mediaImage(s),
			alt: str$3(s.accessibility_caption, 500)
		})).slice(0, 20);
		return {
			id,
			code: str$3(raw.code, 40),
			takenAt: num(raw.taken_at),
			kind,
			image: mediaImage(raw) ?? slides[0]?.image ?? null,
			alt: str$3(raw.accessibility_caption, 500),
			caption: str$3(get(raw, "caption", "text"), 2200),
			location: locationOf(raw),
			music: musicOf(raw),
			mentions: mentionsOf(raw),
			link: linkOf(raw),
			videoSeconds: num(raw.video_duration),
			slides
		};
	}
	function ownerOf$2(raw) {
		if (!isObj$4(raw)) return null;
		const v = get(raw, "user", "pk") ?? get(raw, "user", "id") ?? get(raw, "owner", "pk") ?? get(raw, "owner", "id") ?? raw.owner_id;
		if (typeof v === "string" || typeof v === "number") return String(v);
		const id = typeof raw.id === "string" ? raw.id : null;
		return id && /^\d+_\d+$/.test(id) ? id.split("_")[1] : null;
	}
	function toUser(raw) {
		if (!isObj$4(raw)) return null;
		const id = raw.pk ?? raw.id;
		const username = str$3(raw.username, 30);
		if (typeof id !== "string" && typeof id !== "number" || !username) return null;
		const links = [...arr$1(raw.bio_links).map((l) => str$3(get(l, "url"), 500)), str$3(raw.external_url, 500)].filter((u) => !!u && /^https?:\/\//.test(u));
		const pic = raw.has_profile_pic === false ? null : [
			get(raw, "hd_profile_pic_url_info", "url"),
			raw.profile_pic_url_hd,
			raw.profile_pic_url
		].find(isCdnUrl) ?? null;
		const fs = isObj$4(raw.friendship_status) ? raw.friendship_status : null;
		return {
			id: String(id),
			username: username.toLowerCase(),
			fullName: str$3(raw.full_name, 100),
			biography: str$3(raw.biography, 1e3),
			links: [...new Set(links)].slice(0, 10),
			category: str$3(raw.category, 100) ?? str$3(raw.category_name, 100),
			followers: num(raw.follower_count) ?? num(get(raw, "edge_followed_by", "count")),
			following: num(raw.following_count) ?? num(get(raw, "edge_follow", "count")),
			postCount: num(raw.media_count) ?? num(get(raw, "edge_owner_to_timeline_media", "count")),
			isPrivate: raw.is_private === true,
			isVerified: raw.is_verified === true,
			profilePic: pic,
			viewerFollows: typeof fs?.following === "boolean" ? fs.following : typeof raw.followed_by_viewer === "boolean" ? raw.followed_by_viewer : null,
			followsViewer: typeof fs?.followed_by === "boolean" ? fs.followed_by : typeof raw.follows_viewer === "boolean" ? raw.follows_viewer : null
		};
	}
	function toHighlightStub(raw) {
		if (!isObj$4(raw)) return null;
		const id = typeof raw.id === "string" ? raw.id : null;
		if (!id || !/^highlight:\d+$/.test(id)) return null;
		const cover = [get(raw, "cover_media", "cropped_image_version", "url"), get(raw, "cover_media", "full_image_version", "url")].find(isCdnUrl) ?? null;
		return {
			id,
			title: str$3(raw.title, 100) ?? "",
			cover
		};
	}
	function suggestName(fullName, username) {
		const cap = (w) => w.slice(0, 1).toUpperCase() + w.slice(1);
		const handleWords = username.toLowerCase().split(/[._\d]+/).filter((w) => /^[a-z]{2,}$/.test(w));
		const rawFirst = (fullName ?? "").normalize("NFKC").trim().split(/\s+/)[0] ?? "";
		const first = rawFirst.replace(/[^\p{L}\p{M}'-]/gu, "");
		if (first.length >= 2) {
			const f = first.toLowerCase();
			return cap((first !== rawFirst ? handleWords.find((w) => w !== f && w.includes(f) && w.length - f.length <= 2) : void 0) ?? first);
		}
		return handleWords[0] ? cap(handleWords[0]) : username;
	}
	var HANDLE$1 = "[A-Za-z0-9._]{1,30}";
	function storyFromPath(pathname) {
		let m = new RegExp(`^/stories/highlights/(\\d{1,40})/?`).exec(pathname);
		if (m) return {
			kind: "highlight",
			highlight: m[1]
		};
		m = new RegExp(`^/stories/(${HANDLE$1})(?:/(\\d{1,40}))?/?$`).exec(pathname);
		if (m && m[1].toLowerCase() !== "highlights") return {
			kind: "story",
			user: m[1].toLowerCase(),
			item: m[2] ?? null
		};
		m = new RegExp(`^/(?:(${HANDLE$1})/)?(?:p|reel)/([A-Za-z0-9_-]{5,40})/?$`).exec(pathname);
		if (m) return {
			kind: "post",
			code: m[2],
			user: m[1] ? m[1].toLowerCase() : null
		};
		return null;
	}
	function storyAction(p) {
		return p.kind === "post" ? "Use this post as an opener" : p.kind === "highlight" ? "Reply to this highlight" : "Reply to her story";
	}
	function storyNoun(p) {
		return p.kind === "post" ? "post" : p.kind === "highlight" ? "highlight" : "story";
	}
	function framePicture(doc) {
		const win = doc.defaultView;
		if (!win) return null;
		const vh = win.innerHeight || doc.documentElement.clientHeight || 0;
		const vw = win.innerWidth || doc.documentElement.clientWidth || 0;
		let best = null;
		let bestArea = 0;
		for (const el of doc.querySelectorAll("img, video")) {
			const r = el.getBoundingClientRect();
			const w = Math.min(r.right, vw) - Math.max(r.left, 0);
			const h = Math.min(r.bottom, vh) - Math.max(r.top, 0);
			if (w <= 0 || h <= 0 || h < vh / 3) continue;
			const area = w * h;
			if (area > bestArea) {
				best = el;
				bestArea = area;
			}
		}
		return best;
	}
	function isInstagramCdn(url) {
		try {
			const u = new URL(url);
			const h = u.hostname.toLowerCase();
			return u.protocol === "https:" && (h.endsWith(".cdninstagram.com") || h.endsWith(".fbcdn.net"));
		} catch {
			return false;
		}
	}
	function isBlank(rgba) {
		const lo = [
			255,
			255,
			255
		];
		const hi = [
			0,
			0,
			0
		];
		for (let i = 0; i + 3 < rgba.length; i += 4) for (let c = 0; c < 3; c++) {
			const v = rgba[i + c];
			if (v < lo[c]) lo[c] = v;
			if (v > hi[c]) hi[c] = v;
		}
		return hi.every((v, c) => v - lo[c] <= 10);
	}
	function hasPicture(c, doc) {
		const small = doc.createElement("canvas");
		small.width = Math.min(96, c.width);
		small.height = Math.max(1, Math.round(c.height * small.width / c.width));
		const g = small.getContext("2d");
		g.drawImage(c, 0, 0, small.width, small.height);
		return !isBlank(g.getImageData(0, 0, small.width, small.height).data);
	}
	function pictureOf(el, doc, cover = () => null) {
		if (el.tagName === "VIDEO") {
			const v = el;
			if (v.videoWidth && v.videoHeight) try {
				const c = doc.createElement("canvas");
				const scale = Math.min(1, 1280 / Math.max(v.videoWidth, v.videoHeight));
				c.width = Math.round(v.videoWidth * scale);
				c.height = Math.round(v.videoHeight * scale);
				c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
				if (hasPicture(c, doc)) {
					const data = c.toDataURL("image/jpeg", .85);
					if (data.startsWith("data:image/jpeg")) return { data };
				}
			} catch {}
			const loaded = cover();
			if (loaded) return { url: loaded };
			return v.poster && isInstagramCdn(v.poster) ? { url: v.poster } : null;
		}
		const img = el;
		const src = img.currentSrc || img.src;
		return src && isInstagramCdn(src) ? { url: src } : null;
	}
	var HANDLE_RE = /^[A-Za-z0-9._]{1,30}$/;
	function ownerOf$1(v) {
		const u = v;
		if (!u || typeof u !== "object" || typeof u.username !== "string" || !HANDLE_RE.test(u.username)) return null;
		return {
			id: typeof u.pk === "string" || typeof u.pk === "number" ? String(u.pk) : typeof u.id === "string" && /^\d+$/.test(u.id) ? u.id : null,
			username: u.username.toLowerCase()
		};
	}
	var KEEP_LOADED = 600;
	var KEEP_GROUPS = 60;
	var MediaOwners = class {
		byCode = new Map();
		byHighlight = new Map();
		loaded = new Map();
		groups = new Map();
		note(json) {
			let learned = false;
			let budget = 6e4;
			const walk = (v, depth, group) => {
				if (!v || typeof v !== "object") return;
				if (depth > 40 || --budget < 0) {
					if (group) this.groups.delete(group);
					return;
				}
				if (Array.isArray(v)) {
					for (const x of v) walk(x, depth + 1, group);
					return;
				}
				const o = v;
				const reel = typeof o.id === "string" ? /^highlight:(\d{1,40})$/.exec(o.id)?.[1] : void 0;
				if (reel) group = `highlight:${reel}`;
				else if (typeof o.code === "string" && (o.image_versions2 || o.carousel_media)) group ??= `post:${o.code}`;
				this.keepCover(o, group);
				const who = ownerOf$1(o.user) ?? ownerOf$1(o.owner);
				if (who) {
					if (typeof o.code === "string" && /^[A-Za-z0-9_-]{5,40}$/.test(o.code) && !this.byCode.has(o.code)) {
						this.byCode.set(o.code, who);
						learned = true;
					}
					const id = typeof o.id === "string" ? o.id : null;
					const m = id ? /^highlight:(\d{1,40})$/.exec(id) : null;
					if (m && !this.byHighlight.has(m[1])) {
						this.byHighlight.set(m[1], who);
						learned = true;
					}
				}
				for (const k in o) walk(o[k], depth + 1, group);
			};
			walk(json, 0, null);
			return learned;
		}
		keepCover(o, group) {
			const cover = pickImage(o.image_versions2?.candidates)?.full;
			const id = /^\d{1,40}/.exec(String(typeof o.pk === "string" ? o.pk : o.id ?? o.pk ?? ""))?.[0];
			if (!cover || !id) return;
			const item = {
				cover,
				video: o.media_type === 2 || Array.isArray(o.video_versions) && o.video_versions.length > 0,
				seconds: typeof o.video_duration === "number" ? o.video_duration : null
			};
			this.loaded.delete(id);
			this.loaded.set(id, item);
			if (this.loaded.size > KEEP_LOADED) this.loaded.delete(this.loaded.keys().next().value);
			if (!group) return;
			const all = this.groups.get(group) ?? new Map();
			all.set(id, item);
			this.groups.delete(group);
			this.groups.set(group, all);
			if (this.groups.size > KEEP_GROUPS) this.groups.delete(this.groups.keys().next().value);
		}
		cover(p, seconds) {
			if (p.kind === "story") return p.item && this.loaded.get(p.item)?.cover || null;
			const all = this.groups.get(p.kind === "highlight" ? `highlight:${p.highlight}` : `post:${p.code}`);
			const sameLength = (s) => s === null || !Number.isFinite(seconds) || Math.abs(s - seconds) < .25;
			const fit = [...all?.values() ?? []].filter((l) => l.video && sameLength(l.seconds));
			return fit.length === 1 ? fit[0].cover : null;
		}
		notePage(doc) {
			for (const s of doc.querySelectorAll("script[type=\"application/json\"]")) {
				const text = s.textContent ?? "";
				if (!text.includes("image_versions2")) continue;
				try {
					this.note(JSON.parse(text));
				} catch {}
			}
		}
		post(code) {
			return this.byCode.get(code) ?? null;
		}
		highlight(id) {
			return this.byHighlight.get(id) ?? null;
		}
	};
	function ownerFromDom(doc, self = null) {
		const vh = doc.defaultView?.innerHeight ?? 800;
		const inHeader = [...doc.querySelectorAll("header a[href]")];
		const nearTop = [...doc.querySelectorAll("a[href]")].filter((a) => !a.closest("header") && !a.closest("nav, [role=\"navigation\"]") && a.getBoundingClientRect().top <= vh / 5);
		for (const a of [...inHeader, ...nearTop]) {
			if (a.closest("nav, [role=\"navigation\"]")) continue;
			const m = /^\/([A-Za-z0-9._]{1,30})\/?$/.exec(new URL(a.getAttribute("href") ?? "", "https://www.instagram.com").pathname);
			if (!m) continue;
			const handle = m[1].toLowerCase();
			if (RESERVED_PATHS.has(handle) || handle === self) continue;
			const text = (a.textContent ?? "").trim().toLowerCase();
			const alt = (a.querySelector("img")?.getAttribute("alt") ?? "").toLowerCase();
			if (text === handle || alt.includes(handle)) return {
				id: null,
				username: handle
			};
		}
		return null;
	}
	var RESERVED_PATHS = new Set([
		"explore",
		"direct",
		"accounts",
		"reels",
		"reel",
		"stories",
		"p",
		"tv",
		"about",
		"legal",
		"developer",
		"web",
		"emails",
		"challenge",
		"session",
		"privacy",
		"terms",
		"api",
		"graphql",
		"static",
		"ajax"
	]);
	var KEEP_PROFILES = 4;
	var isObj$3 = (v) => !!v && typeof v === "object" && !Array.isArray(v);
	var ProfileCapture = class {
		byId = new Map();
		idByName = new Map();
		lastUserId = null;
		emptyRow = false;
		entry(id) {
			let e = this.byId.get(id);
			if (!e) {
				e = {
					user: null,
					noPicture: false,
					posts: new Map(),
					morePosts: false,
					tray: null,
					row: [],
					firstPage: [],
					moreTray: false
				};
				this.byId.set(id, e);
			}
			this.byId.delete(id);
			this.byId.set(id, e);
			while (this.byId.size > KEEP_PROFILES) {
				const oldest = [...this.byId.keys()].find((k) => k !== this.lastUserId);
				this.byId.delete(oldest);
				for (const [name, uid] of this.idByName) if (uid === oldest) this.idByName.delete(name);
			}
			return e;
		}
		ingest(json) {
			const data = isObj$3(json) && isObj$3(json.data) ? json.data : null;
			if (!data) return false;
			let kept = false;
			for (const [key, value] of Object.entries(data)) if (key === "user") kept = this.takeUser(value) || kept;
			else if (key === "highlights") kept = this.takeTray(value) || kept;
			else if (/user_timeline/.test(key)) kept = this.takeTimeline(value) || kept;
			if (kept) this.version++;
			return kept;
		}
		version = 0;
		takeUser(raw) {
			if (!isObj$3(raw) || !("biography" in raw) && !("follower_count" in raw)) return false;
			const user = toUser(raw);
			if (!user) return false;
			this.idByName.set(user.username, user.id);
			const e = this.entry(user.id);
			e.user = e.user ? mergeUser(e.user, user) : user;
			if (typeof raw.has_profile_pic === "boolean") e.noPicture = !raw.has_profile_pic;
			if (e.noPicture) e.user.profilePic = null;
			if ("biography" in raw) {
				this.lastUserId = user.id;
				if (this.emptyRow) e.tray ??= [];
				this.emptyRow = false;
			}
			return true;
		}
		takeTray(raw) {
			const edges = isObj$3(raw) && Array.isArray(raw.edges) ? raw.edges : null;
			if (!edges) return false;
			const byOwner = new Map();
			for (const edge of edges) {
				const node = isObj$3(edge) ? edge.node : null;
				const owner = isObj$3(node) && isObj$3(node.user) ? node.user.id ?? node.user.pk : null;
				const stub = toHighlightStub(node);
				if (!stub || typeof owner !== "string" && typeof owner !== "number") continue;
				const list = byOwner.get(String(owner)) ?? [];
				list.push(stub);
				byOwner.set(String(owner), list);
			}
			const more = saysMore(raw);
			for (const [owner, list] of byOwner) {
				const e = this.entry(owner);
				const next = e.firstPage.length > 0 && !list.some((h) => e.firstPage.slice(0, -1).includes(h.id));
				if (!next) e.firstPage = more ? list.map((h) => h.id) : [];
				e.row = next ? [...new Map([...e.row, ...list].map((h) => [h.id, h])).values()] : list;
				e.moreTray = more && (!e.tray?.length || e.moreTray);
				e.tray = more ? [...e.row, ...(e.tray ?? []).filter((h) => !e.row.some((r) => r.id === h.id))] : e.row;
			}
			if (edges.length === 0) {
				const e = this.lastUserId ? this.byId.get(this.lastUserId) : void 0;
				if (!e) {
					this.emptyRow = true;
					return false;
				}
				if (e.tray === null) e.tray = [];
				e.moreTray = false;
				return true;
			}
			return byOwner.size > 0;
		}
		takeTimeline(raw) {
			const edges = isObj$3(raw) && Array.isArray(raw.edges) ? raw.edges : null;
			if (!edges) return false;
			let kept = false;
			const owners = new Set();
			for (const edge of edges) {
				const node = isObj$3(edge) ? edge.node : null;
				const owner = ownerOf$2(node);
				const media = toMedia(node);
				if (!owner || !media) continue;
				owners.add(owner);
				this.entry(owner).posts.set(media.id, media);
				kept = true;
			}
			const more = saysMore(raw);
			for (const owner of owners) this.entry(owner).morePosts = more;
			return kept;
		}
		snapshot(username) {
			const id = this.idByName.get(username.toLowerCase());
			const e = id ? this.byId.get(id) : void 0;
			if (!e?.user) return null;
			const posts = [...e.posts.values()].sort((a, b) => (b.takenAt ?? 0) - (a.takenAt ?? 0));
			return {
				user: e.user,
				posts,
				morePosts: e.morePosts,
				tray: e.tray,
				moreTray: e.moreTray
			};
		}
		whoPosted(q) {
			const hid = q.highlight?.replace(/^highlight:/, "");
			for (const e of this.byId.values()) {
				if (!e.user) continue;
				if (q.code) {
					const post = [...e.posts.values()].find((m) => m.code === q.code);
					if (post) return {
						user: e.user,
						post
					};
				}
				if (hid && e.tray?.some((h) => h.id.replace(/^highlight:/, "") === hid)) return {
					user: e.user,
					post: null
				};
			}
			return null;
		}
		heldIds() {
			return [...this.byId.keys()];
		}
	};
	var saysMore = (raw) => isObj$3(raw) && isObj$3(raw.page_info) && raw.page_info.has_next_page === true;
	function mergeUser(older, newer) {
		const out = { ...older };
		for (const [k, v] of Object.entries(newer)) if (!(v === null || v === void 0 || v === "" || Array.isArray(v) && v.length === 0) || !(k in out)) out[k] = v;
		return out;
	}
	var GuardError = class extends Error {
		constructor(path) {
			super(`RizzBot Connect refused to send a request it is not allowed to make: ${path.slice(0, 120)}`);
			this.name = "GuardError";
		}
	};
	var HIGHLIGHTS_PATH = "/api/v1/feed/reels_media/";
	var HIGHLIGHT_LIST = /^\["highlight:\d{1,25}"(?:,"highlight:\d{1,25}"){0,9}\]$/;
	var FORBIDDEN = /seen|follow|friendship|like|comment|\/stories?\/|\/reel\/|create|delete|edit|block|report|mute|broadcast|\/items\/|approve|decline|hide|leave|direct_v2|media\/\d+\/(?!$)/i;
	function hasForbiddenWord(path) {
		return FORBIDDEN.test(path);
	}
	function isAllowedPath(path) {
		return path === "/api/v1/feed/reels_media/" && !hasForbiddenWord(path);
	}
	function assertAllowed(path, reels) {
		if (!isAllowedPath(path)) throw new GuardError(path);
		if (!HIGHLIGHT_LIST.test(reels)) throw new GuardError(`${path} ${reels}`);
	}
	function highlightList(ids) {
		const list = JSON.stringify(ids);
		assertAllowed(HIGHLIGHTS_PATH, list);
		return list;
	}
	var InstagramError = class extends Error {
		kind;
		why;
		constructor(kind, message, why = null) {
			super(message);
			this.kind = kind;
			this.why = why;
			this.name = "InstagramError";
		}
	};
	var COPY = {
		"slow-down": "Instagram asked to slow down. Wait a few minutes before trying again.",
		login: "Instagram wants you to confirm your login. Reload Instagram, confirm it, then try again.",
		gone: "This account is no longer on Instagram.",
		failed: "Instagram did not answer as expected. Reload her profile and try again."
	};
	var WEB_APP_ID = "936619743392459";
	function pageKeys(doc) {
		const out = {
			formToken: null,
			build: null
		};
		const value = (text, r) => {
			const m = r.exec(text)?.[1];
			try {
				return m ? JSON.parse(`"${m}"`) : null;
			} catch {
				return null;
			}
		};
		for (const s of Array.from(doc.querySelectorAll("script[type=\"application/json\"]"))) {
			const text = s.textContent ?? "";
			out.formToken ??= value(text, /"DTSGInitialData",\[\],\{"token":"((?:[^"\\]|\\.)+)"/);
			out.build ??= value(text, /"rollout_hash":"((?:[^"\\]|\\.)+)"/);
			if (out.formToken && out.build) break;
		}
		return out;
	}
	var csrfOf = (env) => /(?:^|;\s*)csrftoken=([^;]+)/.exec(env.cookie)?.[1] ?? "";
	function headersFor(env) {
		return {
			accept: "*/*",
			"content-type": "application/x-www-form-urlencoded",
			"x-ig-app-id": env.appId && /^\d+$/.test(env.appId) ? env.appId : WEB_APP_ID,
			"x-csrftoken": csrfOf(env),
			...env.build ? { "x-instagram-ajax": env.build } : {},
			"x-ig-www-claim": env.wwwClaim || "0",
			"x-requested-with": "XMLHttpRequest",
			"x-asbd-id": "359341"
		};
	}
	function formFor(reels, env) {
		const signed = env.formToken || csrfOf(env);
		const form = new URLSearchParams({ reel_ids: reels });
		if (env.formToken) form.set("fb_dtsg", env.formToken);
		if (signed) form.set("jazoest", `2${Array.from({ length: signed.length }, (_, i) => signed.charCodeAt(i)).reduce((a, b) => a + b, 0)}`);
		return form.toString();
	}
	var SLOW_DOWN_RE = /wait a few minutes|please wait|try again later|"spam":\s*true/;
	var LOGIN_RE = /checkpoint_required|challenge_required|login_required|"require_login":\s*true/;
	function failureFrom(status, body) {
		const lower = body.slice(0, 2e3).toLowerCase();
		const why = String(status);
		if (status === 429 || SLOW_DOWN_RE.test(lower)) return new InstagramError("slow-down", COPY["slow-down"], why);
		if (status === 401 || LOGIN_RE.test(lower)) return new InstagramError("login", COPY.login, why);
		return new InstagramError("failed", COPY.failed, why);
	}
	function readAnswer(status, text) {
		if (status < 200 || status >= 300) throw failureFrom(status, text);
		let json;
		try {
			json = JSON.parse(text);
		} catch {
			throw new InstagramError("failed", COPY.failed, "no JSON");
		}
		const top = json && typeof json === "object" ? json : null;
		if (top && (top.status === "fail" || typeof top.message === "string" && (LOGIN_RE.test(top.message.toLowerCase()) || SLOW_DOWN_RE.test(top.message.toLowerCase())))) throw failureFrom(status, JSON.stringify(json));
		return json;
	}
	var READ_TIMEOUT_MS = 3e4;
	var IG_ORIGIN = "https://www.instagram.com";
	function createReadHighlights(pageFetch, env) {
		return async (ids) => {
			const reels = highlightList(ids);
			let r;
			try {
				const url = new URL(HIGHLIGHTS_PATH, IG_ORIGIN);
				if (url.origin !== IG_ORIGIN) throw new InstagramError("failed", "RizzBot Connect refused a request that was not to Instagram.");
				assertAllowed(url.pathname + url.search, reels);
				const e = env();
				r = await pageFetch(url.href, {
					method: "POST",
					credentials: "same-origin",
					headers: headersFor(e),
					body: formFor(reels, e),
					signal: AbortSignal.timeout(READ_TIMEOUT_MS)
				});
				return readAnswer(r.status, await r.text());
			} catch (e) {
				if (e instanceof InstagramError) throw e;
				throw new InstagramError("failed", COPY.failed, "no answer");
			}
		};
	}
	var LIMITS = {
		highlights: 30,
		posts: 36,
		scrolls: 3,
		pauseMin: 1500,
		pauseMax: 3e3
	};
	var SEND_FRAMES = 200;
	var SEND_FRAMES_IN_ALL = 1500;
	var NeedReloadError = class extends Error {
		constructor() {
			super("RizzBot Connect has not seen her profile load yet. Reload the page, then press Add to RizzBot again.");
			this.name = "NeedReloadError";
		}
	};
	var isObj$2 = (v) => !!v && typeof v === "object" && !Array.isArray(v);
	function reelsOf(json) {
		const out = new Map();
		if (!isObj$2(json)) return out;
		if (isObj$2(json.reels)) {
			for (const [id, reel] of Object.entries(json.reels)) if (isObj$2(reel) && Array.isArray(reel.items)) out.set(id, reel.items);
		}
		if (Array.isArray(json.reels_media)) {
			for (const reel of json.reels_media) if (isObj$2(reel) && typeof reel.id === "string" && Array.isArray(reel.items) && !out.has(reel.id)) out.set(reel.id, reel.items);
		}
		return out;
	}
	async function collect(username, d) {
		const rnd = d.random ?? Math.random;
		const pause = () => d.sleep(LIMITS.pauseMin + rnd() * (LIMITS.pauseMax - LIMITS.pauseMin));
		const snap = d.capture.snapshot(username);
		if (!snap) throw new NeedReloadError();
		const { user } = snap;
		const notes = [];
		let requests = 0;
		const limited = user.isPrivate && user.viewerFollows !== true;
		let posts = [];
		let postsComplete = false;
		const highlights = [];
		let highlightsSkipped = 0;
		let highlightsOver = 0;
		let highlightsWhy = null;
		let highlightsLoaded = true;
		if (!limited) {
			const goesOn = (s) => s.morePosts || !s.posts.length && (user.postCount ?? 0) > 0;
			let cur = snap;
			for (let i = 0; i < LIMITS.scrolls && goesOn(cur) && cur.posts.length < LIMITS.posts; i++) {
				d.progress("Scrolling her grid for more posts", .15 + i * .1);
				await d.loadMorePosts();
				const next = d.capture.snapshot(username) ?? cur;
				const grew = next.posts.length > cur.posts.length;
				cur = next;
				if (!grew) break;
			}
			const newest = [...cur.posts].sort((a, b) => (b.takenAt ?? 0) - (a.takenAt ?? 0));
			posts = newest.slice(0, 60);
			postsComplete = !goesOn(cur) && newest.length <= 60;
			if (!posts.length && goesOn(cur)) notes.push("Her posts had not loaded, so none came in. Reload and import again to add them.");
			else if (cur.morePosts && cur.posts.length < LIMITS.posts && (user.postCount ?? 0) > cur.posts.length) notes.push("Some of her older posts did not load. Scroll her grid down, then import again to add them.");
			const latest = d.capture.snapshot(username) ?? snap;
			highlightsLoaded = latest.tray !== null;
			const tray = latest.tray ?? [];
			const toRead = tray.slice(0, LIMITS.highlights);
			let stopped = false;
			const unread = (batch) => {
				highlightsSkipped += batch.length;
				for (const stub of batch) highlights.push({
					...stub,
					items: []
				});
			};
			const over = (batch) => {
				highlightsOver += batch.length;
				unread(batch);
			};
			const room = () => SEND_FRAMES_IN_ALL - highlights.reduce((n, h) => n + h.items.length, 0);
			for (let i = 0; i < toRead.length; i += 10) {
				const batch = toRead.slice(i, i + 10);
				if (stopped) {
					unread(batch);
					continue;
				}
				if (room() <= 0) {
					over(batch);
					continue;
				}
				d.progress(`Reading her highlights (${Math.min(i + batch.length, toRead.length)} of ${toRead.length})`, .45 + .5 * (i / Math.max(1, toRead.length)));
				if (requests > 0) await pause();
				requests++;
				try {
					const reels = reelsOf(await d.readHighlights(batch.map((h) => h.id)));
					for (const stub of batch) {
						const got = reels.get(stub.id);
						if (!got) {
							unread([stub]);
							highlightsWhy ??= "not in the answer";
						} else if (got.length && room() <= 0) over([stub]);
						else highlights.push({
							...stub,
							items: got.map(toMedia).filter((m) => !!m).slice(0, SEND_FRAMES)
						});
					}
				} catch (e) {
					if (e instanceof InstagramError && e.kind === "login") throw e;
					unread(batch);
					highlightsWhy ??= (e instanceof InstagramError ? e.why : null) ?? "failed";
					if (e instanceof InstagramError && e.kind === "slow-down") stopped = true;
				}
			}
			over(tray.slice(toRead.length));
			const failed = highlightsSkipped - highlightsOver;
			if (failed > 0) notes.push(`${failed} of her highlights ${failed === 1 ? "was" : "were"} not read. ${stopped ? "Import her again later" : "Reload her profile, then import her again"} to add ${failed === 1 ? "it" : "them"}.`);
			if (highlightsOver > 0) notes.push(`${highlightsOver} of her highlights came in by title only, because one import can take no more.`);
			if (latest.moreTray) {
				highlightsSkipped++;
				notes.push(highlightsOver === 0 && tray.length < LIMITS.highlights ? "Some of her highlights did not load. Go to the end of her highlights row, then import her again to add them." : "She has more highlights than one import can take, so some did not come in.");
			}
			if (latest.tray === null) notes.push("Her highlights had not loaded, so none came in. Reload and import again to add them.");
		} else notes.push("Her account is private and you do not follow her, so only her name, bio and photo came in.");
		return {
			payload: {
				[PAYLOAD_MARK]: 1,
				version: 1,
				source: "rizzbot-connect",
				scriptVersion: d.scriptVersion,
				capturedAt: (d.now ?? (() => new Date()))().toISOString(),
				access: limited ? "limited" : "full",
				user,
				posts,
				postsComplete,
				highlights,
				highlightsSkipped,
				highlightsWhy,
				highlightsLoaded
			},
			note: notes.length ? notes.join(" ") : null
		};
	}
	var MAX_BODY$1 = 26214400;
	var MAX_ASKED = 2097152;
	var MAX_WAITING = 8388608;
	var isObj$1 = (v) => !!v && typeof v === "object" && !Array.isArray(v);
	function variablesOf(body, op) {
		let params = null;
		try {
			if (typeof body === "string") {
				if (body.length > MAX_ASKED || !body.includes(op)) return null;
				params = new URLSearchParams(body);
			} else if (typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams) params = body;
			if (!params || params.get("fb_api_req_friendly_name") !== op) return null;
			const v = JSON.parse(params.get("variables") ?? "");
			return isObj$1(v) ? v : null;
		} catch {
			return null;
		}
	}
	function sendAsked(body) {
		const v = variablesOf(body, "IGDirectTextSendMutation");
		if (!v) return null;
		const thread = /^\d{1,40}$/.test(String(v.ig_thread_igid ?? "")) ? String(v.ig_thread_igid) : null;
		const text = isObj$1(v.text) ? v.text.sensitive_string_value : v.text;
		return thread && typeof text === "string" && text.trim() ? {
			thread,
			text
		} : null;
	}
	function wordsAsked(body) {
		const v = variablesOf(body, "IGDAudioTranscriptionButtonOffMsysMutation");
		const id = v && isObj$1(v.input) ? String(v.input.media_id ?? "") : "";
		return /^\d{1,40}$/.test(id) ? id : null;
	}
	function wordsAnswered(json) {
		const data = isObj$1(json) && isObj$1(json.data) ? json.data : null;
		const got = data && isObj$1(data.xig_media_message_transcription) ? data.xig_media_message_transcription : null;
		if (!got || !Array.isArray(got.edges)) return null;
		const node = isObj$1(got.edges[0]) ? got.edges[0].node : null;
		return typeof node === "string" ? node.trim() : node == null ? "" : null;
	}
	function sendAnswered(json) {
		const data = isObj$1(json) && isObj$1(json.data) ? json.data : null;
		if (!data) return null;
		for (const v of Object.values(data)) {
			if (!isObj$1(v) || typeof v.message_id !== "string" || !v.message_id) continue;
			const at = Number(v.timestamp_ms);
			return {
				id: v.message_id,
				at: Number.isFinite(at) && at > 0 ? at : null
			};
		}
		return null;
	}
	var utf8 = (bytes) => new TextDecoder().decode(bytes);
	var jsonOf = (s) => {
		try {
			return JSON.parse(s);
		} catch {
			return;
		}
	};
	var ONE_BYTE = new Set([
		2,
		4,
		9,
		10
	]);
	var NO_BODY = new Set([8, 14]);
	var DATA = 13;
	var KINDS$1 = new Set([
		...ONE_BYTE,
		...NO_BODY,
		DATA,
		3,
		5,
		6,
		7,
		12,
		15
	]);
	function packetsIn(bytes) {
		const carried = [];
		let at = 0;
		while (at < bytes.length) {
			const kind = bytes[at];
			if (!KINDS$1.has(kind)) return {
				carried,
				rest: new Uint8Array(0)
			};
			if (ONE_BYTE.has(kind)) {
				at++;
				continue;
			}
			let p = at + 1 + (kind >= 5 && kind <= 8 ? 1 : kind >= 12 && kind <= 15 ? 2 : 0);
			if (!NO_BODY.has(kind)) {
				if (p + 3 > bytes.length) break;
				const from = p + 3;
				p = from + (bytes[p] | bytes[p + 1] << 8 | bytes[p + 2] << 16);
				if (p <= bytes.length && kind === DATA) carried.push(bytes.subarray(from + 2, p));
			}
			if (p > bytes.length) break;
			at = p;
		}
		return {
			carried,
			rest: bytes.subarray(at)
		};
	}
	function fieldsOf(bytes, field) {
		const out = [];
		let at = 0;
		const number = () => {
			let v = 0;
			for (let by = 1; at < bytes.length; by *= 128) {
				const b = bytes[at++];
				v += (b & 127) * by;
				if (b < 128) return v;
			}
			return NaN;
		};
		while (at < bytes.length) {
			const tag = number();
			const kind = tag % 8;
			if (kind === 0) number();
			else if (kind === 1) at += 8;
			else if (kind === 5) at += 4;
			else if (kind === 2) {
				const size = number();
				if (!(at + size <= bytes.length)) break;
				if (Math.floor(tag / 8) === field) out.push(bytes.subarray(at, at + size));
				at += size;
			} else break;
		}
		return out;
	}
	function recordsIn(value) {
		const out = [];
		for (const doc of Array.isArray(value) ? value : [value]) {
			const list = isObj$1(doc) && isObj$1(doc.data) ? doc.data.slide_delta_processor : null;
			for (const r of Array.isArray(list) ? list : []) if (isObj$1(r)) out.push(r);
		}
		return out;
	}
	function syncRecords(carried, atob) {
		const said = carried[0] === 123 ? jsonOf(utf8(carried)) : void 0;
		if (!isObj$1(said) || typeof said.payload !== "string") return [];
		let bytes;
		try {
			const bin = atob(said.payload);
			bytes = new Uint8Array(bin.length);
			for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
		} catch {
			return [];
		}
		return fieldsOf(bytes, 2).flatMap((operation) => fieldsOf(operation, 3)).flatMap((news) => fieldsOf(news, 2)).flatMap((json) => recordsIn(jsonOf(utf8(json))));
	}
	function isApiUrl(url, origin = "https://www.instagram.com") {
		try {
			const u = new URL(url, origin);
			return u.origin === origin && (/^\/api\/(graphql|v1\/)/.test(u.pathname) || /^\/graphql\/query/.test(u.pathname));
		} catch {
			return false;
		}
	}
	function parseBodies(text) {
		if (!text || text.length > MAX_BODY$1) return [];
		const clean = text.replace(/^\s*for\s*\(;;\);\s*/, "");
		const out = [];
		for (const line of clean.split(/\r?\n/)) {
			const t = line.trim();
			if (!t || t[0] !== "{" && t[0] !== "[") continue;
			try {
				out.push(JSON.parse(t));
			} catch {}
		}
		return out;
	}
	var INSTALLED$1 = new WeakMap();
	async function boundedText(resp) {
		const body = resp.body;
		if (!body) return resp.text();
		const reader = body.getReader();
		const chunks = [];
		let size = 0;
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > MAX_BODY$1) {
				reader.cancel().catch(() => {});
				return null;
			}
			chunks.push(value);
		}
		const all = new Uint8Array(size);
		let at = 0;
		for (const c of chunks) {
			all.set(c, at);
			at += c.byteLength;
		}
		return new TextDecoder().decode(all);
	}
	function installHooks$1(win, sink, more = {}) {
		const existing = INSTALLED$1.get(win);
		if (existing) return existing;
		const origin = win.location.origin;
		const deliver = (url, text, asked, ok) => {
			const docs = parseBodies(text);
			if (asked && "note" in asked) {
				try {
					const words = ok ? docs.map(wordsAnswered).find((w) => w !== null) : null;
					more.onHeard?.({
						media: asked.note,
						words: words ?? null
					});
				} catch {}
				return;
			}
			for (const json of docs) {
				if (asked && ok && more.onSent) try {
					const answer = sendAnswered(json);
					if (answer) more.onSent({
						...asked.sent,
						...answer
					});
				} catch {}
				try {
					sink(url, json);
				} catch {}
			}
		};
		const askedOf = (body) => {
			try {
				const a = more.onSent || more.onAsked ? sendAsked(body) : null;
				if (a) {
					const sent = {
						...a,
						askedAt: win.performance.now(),
						path: String(win.location.pathname ?? "")
					};
					more.onAsked?.(sent);
					return { sent };
				}
				const note = more.onHeard || more.onHearing ? wordsAsked(body) : null;
				if (!note) return null;
				more.onHearing?.(note);
				return { note };
			} catch {
				return null;
			}
		};
		const origFetch = win.fetch.bind(win);
		win.fetch = function(input, init) {
			const p = origFetch(input, init);
			const asked = askedOf(init?.body);
			p.then((resp) => {
				try {
					const url = resp.url || (typeof input === "string" ? input : input instanceof URL ? input.href : input.url);
					if (isApiUrl(url, origin)) boundedText(resp.clone()).then((t) => t !== null && deliver(url, t, asked, resp.ok), () => {});
				} catch {}
			}, () => {});
			return p;
		};
		const XHR = win.XMLHttpRequest.prototype;
		const open = XHR.open;
		const send = XHR.send;
		const urls = new WeakMap();
		XHR.open = function(...args) {
			urls.set(this, String(args[1] ?? ""));
			return open.apply(this, args);
		};
		const askedBy = new WeakMap();
		const heard = new WeakSet();
		XHR.send = function(...args) {
			if (isApiUrl(urls.get(this) ?? "", origin)) {
				askedBy.set(this, askedOf(args[0]));
				if (!heard.has(this)) {
					heard.add(this);
					this.addEventListener("load", () => {
						try {
							const url = urls.get(this) ?? "";
							const asked = askedBy.get(this) ?? null;
							if (isApiUrl(url, origin) && (this.responseType === "" || this.responseType === "text")) deliver(url, this.responseText, asked, this.status >= 200 && this.status < 300);
						} catch {}
					});
				}
			} else askedBy.delete(this);
			return send.apply(this, args);
		};
		const WS = more.onLive && win.WebSocket ? win.WebSocket.prototype : null;
		if (WS && typeof WS.send === "function") {
			const onLive = more.onLive;
			const wsSend = WS.send;
			const met = new WeakSet();
			const hear = (sock) => {
				let host = "";
				try {
					host = new URL(sock.url).hostname;
				} catch {
					return;
				}
				if (!/(^|\.)instagram\.com$/.test(host)) return;
				let waiting = new Uint8Array(0);
				const read = (got) => {
					try {
						let bytes = got;
						if (waiting.length) {
							bytes = new Uint8Array(waiting.length + got.length);
							bytes.set(waiting);
							bytes.set(got, waiting.length);
						}
						const { carried, rest } = packetsIn(bytes);
						waiting = rest.length <= MAX_WAITING ? rest.slice() : new Uint8Array(0);
						for (const c of carried) for (const record of syncRecords(c, (s) => win.atob(s))) try {
							onLive(record);
						} catch {}
					} catch {}
				};
				sock.addEventListener("message", (e) => {
					try {
						const d = e.data;
						if (d instanceof win.ArrayBuffer || d instanceof ArrayBuffer) read(new Uint8Array(d));
						else if (ArrayBuffer.isView(d)) read(new Uint8Array(d.buffer, d.byteOffset, d.byteLength));
						else if (typeof Blob !== "undefined" && d instanceof Blob) d.arrayBuffer().then((b) => read(new Uint8Array(b)), () => {});
					} catch {}
				});
			};
			WS.send = function(...args) {
				try {
					if (!met.has(this)) {
						met.add(this);
						hear(this);
					}
				} catch {}
				return wsSend.apply(this, args);
			};
		}
		const hooked = { pageFetch: origFetch };
		INSTALLED$1.set(win, hooked);
		return hooked;
	}
	var RESERVED = new Set([
		"explore",
		"direct",
		"accounts",
		"reels",
		"reel",
		"stories",
		"p",
		"tv",
		"about",
		"legal",
		"developer",
		"web",
		"emails",
		"challenge",
		"session",
		"privacy",
		"terms",
		"api",
		"graphql",
		"static",
		"ajax",
		"nametag",
		"directory",
		"topics",
		"lite",
		"oauth",
		"settings",
		"notifications",
		"your_activity",
		"ar",
		"create",
		"threads",
		"meta",
		"help",
		"press",
		"jobs",
		"blog",
		"download"
	]);
	function profileFromPath(pathname) {
		const m = /^\/([A-Za-z0-9._]{1,30})\/?(?:(?:tagged|reels|saved|followers|following)\/?)?$/.exec(pathname);
		if (!m) return null;
		const name = m[1].toLowerCase();
		return RESERVED.has(name) ? null : name;
	}
	function onUrlChange$1(win, cb, everyMs = 600) {
		let last = win.location.href;
		const check = () => {
			if (win.location.href !== last) {
				last = win.location.href;
				cb();
			}
		};
		const t = win.setInterval(check, everyMs);
		win.addEventListener("popstate", check);
		return () => {
			win.clearInterval(t);
			win.removeEventListener("popstate", check);
		};
	}
	function chatPane(win) {
		let best = null;
		let bestReverse = false;
		for (const el of Array.from(win.document.querySelectorAll("div"))) {
			if (el.scrollHeight <= el.clientHeight + 100) continue;
			const s = win.getComputedStyle(el);
			if (!/(auto|scroll)/.test(s.overflowY)) continue;
			const r = el.getBoundingClientRect();
			if (r.height < win.innerHeight * .4) continue;
			const reverse = s.flexDirection === "column-reverse";
			if (!reverse && r.left < win.innerWidth * .3) continue;
			if (!best || reverse && !bestReverse || reverse === bestReverse && el.scrollHeight > best.scrollHeight) {
				best = el;
				bestReverse = reverse;
			}
		}
		return best;
	}
	var CHAT_MARK = "__rizzbot_instagram_chat__";
	var HEART = /^❤️?$/;
	var TEXT_MAX = 4e3;
	var ID_MAX = 80;
	var REACTIONS_MAX$1 = 50;
	var EMOJI_MAX$1 = 32;
	var SyncStopped = class extends Error {
		constructor() {
			super("Stopped.");
			this.name = "SyncStopped";
		}
	};
	var GroupChatError = class extends Error {
		constructor() {
			super("This is a group chat. RizzBot syncs one girl's chat at a time.");
			this.name = "GroupChatError";
		}
	};
	var isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
	var str$2 = (v) => typeof v === "string" && v.trim() ? v.trim() : null;
	var idStr = (v) => v != null && /^\d{1,40}$/.test(String(v)) ? String(v) : null;
	var CONTENT_KINDS = {
		SlideMessageImageContent: "photo",
		SlideMessageMultiMediaContent: "photo",
		SlideMessageVideosContent: "video",
		SlideMessageAudiosContent: "voice note",
		SlideMessageAnimatedMediaContent: "gif",
		SlideMessageStoreStickerContent: "sticker",
		SlideMessageFirstPartyStickerContent: "sticker",
		SlideMessageAIStickerXMAContent: "sticker",
		SlideMessageAvatarStickerXMAContent: "sticker",
		SlideMessageCutoutStickerXMAContent: "sticker",
		SlideMessageMusicStickerXMAContent: "sticker",
		SlideMessageRavenImageContent: "view-once photo",
		SlideMessageRavenVideoContent: "view-once video"
	};
	var DETAIL_MAX = 500;
	var first = (v) => Array.isArray(v) && isObj(v[0]) ? v[0] : null;
	function detailOf(words) {
		const t = (words ?? "").replace(/\s+/g, " ").trim();
		if (!t) return void 0;
		return t.length > DETAIL_MAX ? `${cut$1(t, 499)}…` : t;
	}
	var altOf = (v) => {
		const t = str$2(v);
		return t && !/^(an? )?(animated )?(gif|sticker|image|photo|picture)s?\.?$/i.test(t) ? t : null;
	};
	var pictureAt = (...urls) => urls.map(str$2).find((u) => !!u && u.length <= 2e3 && /^https:\/\/[a-z0-9.-]+\.(cdninstagram\.com|fbcdn\.net)\//.test(u));
	var PICTURES_MAX = 4;
	function mediaIn(type, content) {
		let kind = CONTENT_KINDS[type];
		if (!kind) return null;
		let words = null;
		let cover;
		let more = [];
		const pictures = (list) => {
			const all = (Array.isArray(list) ? list : []).flatMap((a) => isObj(a) ? pictureAt(a.preview_cdn_url, a.attachment_cdn_url) ?? [] : []);
			cover = all[0];
			more = all.slice(1, PICTURES_MAX);
		};
		if (type === "SlideMessageAnimatedMediaContent") {
			const m = first(content.animated_media);
			if (m?.is_sticker === true) kind = "sticker";
			words = altOf(m?.alt_text);
			cover = pictureAt(m?.preview_cdn_url, m?.attachment_webp_url);
		} else if (type === "SlideMessageMusicStickerXMAContent") {
			const track = isObj(content.audio_track) ? content.audio_track : {};
			const title = str$2(track.title);
			const by = str$2(track.display_artist);
			if (title) words = `the song "${title}"${by ? ` by ${by}` : ""}`;
		} else if (kind === "sticker") {
			words = altOf(content.alt_text);
			cover = pictureAt(content.preview_url);
		} else if (type === "SlideMessageMultiMediaContent") {
			const n = Array.isArray(content.ordered_photo_video_attachments) ? content.ordered_photo_video_attachments.length : 0;
			if (n > 1) words = `${n} photos or videos in one message`;
			pictures(content.ordered_photo_video_attachments);
		} else if (type === "SlideMessageImageContent") {
			const n = Array.isArray(content.attachments) ? content.attachments.length : 0;
			if (n > 1) words = `${n} photos in one message`;
			pictures(content.attachments);
		} else if (/Raven/.test(type) && (content.view_mode === 2 || content.view_mode === "PERMANENT")) {
			kind = kind === "view-once video" ? "video" : "photo";
			if (kind === "photo") pictures([content.attachment]);
		}
		const detail = detailOf(words);
		return {
			kind,
			...detail ? { detail } : {},
			...cover ? { cover } : {},
			...more.length ? { more } : {}
		};
	}
	var onInstagram = (u) => !!u && /(^|\.)instagram\.com$/.test(u.hostname);
	function targetOf(url) {
		try {
			if (!url) return null;
			const to = new URL(url, "https://www.instagram.com");
			const out = to.hostname === "l.instagram.com" ? to.searchParams.get("u") : null;
			return out ? new URL(out) : to;
		} catch {
			return null;
		}
	}
	function shareDetail(card, kind, target) {
		const by = str$2(card.header_title_text);
		const own = (w) => w && by && w.startsWith(`${by} `) ? w.slice(by.length).trim() : w;
		const words = [...new Set([own(str$2(card.title_text)), own(str$2(card.caption_body_text))])].filter((w) => !!w && w !== by).join(". ");
		if (kind === "shared link") {
			const site = target ? target.hostname.replace(/^www\./, "") : "";
			const person = /^(www\.)?instagram\.com$/.test(target?.hostname ?? "") ? /^\/(?!(?:explore|direct|reels|accounts|about|legal|p|tv|stories)\/?$)([A-Za-z0-9._]{1,30})\/?$/.exec(target.pathname)?.[1] : void 0;
			const name = str$2(card.header_subtitle_text);
			if (person) return detailOf(`the Instagram profile of ${person}${name && name !== person ? ` (${name})` : ""}${words ? `. ${words}` : ""}`);
			return detailOf([words || by, site ? `(${site})` : ""].filter(Boolean).join(" "));
		}
		return detailOf(by ? `by ${by}${words ? `: ${words}` : ""}` : words);
	}
	function cut$1(s, max) {
		if (s.length <= max) return s;
		const t = s.slice(0, max);
		const last = t.charCodeAt(t.length - 1);
		return last >= 55296 && last <= 56319 ? t.slice(0, -1) : t;
	}
	function lookOf$1(card, path) {
		const image = isObj(card.preview_image) ? card.preview_image : isObj(card.xmaPreviewImage) ? card.xmaPreviewImage : {};
		const cover = pictureAt(image.url, image.fallback_url);
		const code = PAGE.exec(path)?.[2];
		return {
			...cover ? { cover } : {},
			...code ? { code } : {}
		};
	}
	var PAGE = /^\/(?:(?!share\/)[A-Za-z0-9._]{1,30}\/)?(reels?|p|tv)\/(?!audio\/)([A-Za-z0-9_-]{1,40})(?:\/|$)/;
	function shareOf(content, node) {
		const xma = isObj(content.xma) ? content.xma : {};
		const card = first(xma.items) ?? xma;
		const target = targetOf(str$2(card.target_url));
		const out = !!target && !onInstagram(target);
		const path = out ? "" : target?.pathname ?? "";
		const typed = str$2(content.xma_text_body) ?? str$2(node.text_body) ?? "";
		const pasted = /^https?:\/\/\S+$/.test(typed) ? targetOf(typed) : null;
		const own = pasted && target && !out && pasted.host === target.host && pasted.pathname.replace(/\/$/, "") === target.pathname.replace(/\/$/, "") ? "" : typed;
		if (/^\/stories\//.test(path)) {
			if (xma.is_quoted === true) return {
				text: own,
				story: {
					kind: /^\/stories\/highlights\//.test(path) ? "highlight" : "story",
					...lookOf$1(card, "")
				}
			};
			const detail = shareDetail(card, "shared story", target);
			return {
				text: own,
				media: {
					kind: "shared story",
					...detail ? { detail } : {},
					...lookOf$1(card, "")
				}
			};
		}
		if (node.content_type === "MONTAGE_SHARE_XMA" && !target) return own ? {
			text: own,
			story: { kind: "story" }
		} : {
			text: "",
			media: {
				kind: "shared story",
				detail: "not there any more"
			}
		};
		const page = PAGE.exec(path)?.[1];
		const kind = page?.startsWith("reel") ? "shared reel" : page ? "shared post" : out || path && path !== "/" ? "shared link" : "shared post";
		const detail = shareDetail(card, kind, target);
		return {
			text: own,
			media: {
				kind,
				...detail ? { detail } : {},
				...kind === "shared link" ? {} : lookOf$1(card, path)
			}
		};
	}
	function reactionsOf(node, sender, from) {
		const other = from === "him" ? "her" : "him";
		const out = [];
		for (const r of Array.isArray(node.reactions) ? node.reactions : []) {
			if (out.length >= REACTIONS_MAX$1) break;
			if (!isObj(r)) continue;
			const emoji = typeof r.reaction === "string" ? r.reaction.trim() : "";
			const by = idStr(r.sender_fbid);
			if (!emoji || emoji.length > EMOJI_MAX$1 || by === null) continue;
			out.push({
				emoji,
				from: by === sender ? from : other
			});
		}
		return out;
	}
	var isMessageId = (v) => typeof v === "string" && v.length <= ID_MAX && /^mid\.\S+$/.test(v);
	function replyToOf(node, own) {
		const r = isObj(node.replied_to_message) ? node.replied_to_message : null;
		const candidates = [
			node.replied_to_message_id,
			node.reply_to_message_id,
			r?.message_id,
			r && isObj(r.message) ? r.message.message_id : void 0
		];
		for (const c of candidates) if (isMessageId(c) && c !== own) return c;
		return null;
	}
	function slideMessageOf(node, viewerFbid, herIgid = null) {
		if (!isObj(node)) return null;
		const id = str$2(node.message_id);
		const sender = idStr(node.sender_fbid);
		const ts = Number(node.timestamp_ms);
		if (!id || id.length > ID_MAX || !sender || !Number.isFinite(ts) || ts <= 0) return null;
		const content = isObj(node.content) ? node.content : {};
		const type = str$2(content.__typename) ?? "";
		if (type === "SlideMessageAdminText") return null;
		let mine;
		if (viewerFbid) mine = sender === viewerFbid;
		else {
			const igid = isObj(node.sender) ? idStr(node.sender.igid) : null;
			if (!herIgid || !igid) return null;
			mine = igid !== herIgid;
		}
		const from = mine ? "him" : "her";
		let body;
		if (node.tombstone_reason != null) body = {
			text: "",
			unsent: true
		};
		else if (type === "SlideMessageText") {
			const words = str$2(content.text_body) ?? str$2(node.text_body);
			if (!words) return null;
			body = { text: words };
		} else if (type === "SlideMessageXMAContent") body = shareOf(content, node);
		else {
			const media = mediaIn(type, content);
			const own = str$2(node.text_body);
			const file = type === "SlideMessageFilesContent" ? str$2(first(content.file_attachments)?.filename) : null;
			body = media ? {
				text: own ?? "",
				media
			} : { text: own ?? (file ? `[sent a file: ${file}]` : "[sent something]") };
		}
		const reactions = reactionsOf(node, sender, from);
		const liked = reactions.some((r) => r.from !== from && HEART.test(r.emoji));
		const replyTo = replyToOf(node, id);
		return {
			id,
			from,
			text: cut$1(body.text, TEXT_MAX),
			at: new Date(ts).toISOString(),
			...liked ? { liked: true } : {},
			...reactions.length ? { reactions } : {},
			...body.unsent ? { unsent: true } : {},
			...replyTo ? { reply_to: replyTo } : {},
			...body.media ? { media: body.media } : {},
			...body.story ? { story: body.story } : {}
		};
	}
	function voiceIdOf(node) {
		const content = isObj(node) && isObj(node.content) ? node.content : null;
		if (!content || CONTENT_KINDS[str$2(content.__typename) ?? ""] !== "voice note") return null;
		const first = Array.isArray(content.audio_attachments) ? content.audio_attachments[0] : null;
		return isObj(first) ? idStr(first.attachment_fbid) : null;
	}
	var saysWords = (m) => m.media?.kind === "voice note" && !!m.media.detail;
	var HANDLE = /^[a-z0-9._]{1,30}$/;
	var olderOf = (info) => typeof info.has_next_page === "boolean" ? info.has_next_page : null;
	var ASKED_KEPT = 50;
	var NEW_MESSAGE = new Set(["SlideUQPPNewMessage", "SlideUQPPNewRavenMessage"]);
	var ORPHANS_KEPT = 300;
	var DmCapture = class {
		now;
		threads = [];
		version = 0;
		sent = [];
		asked = [];
		orphans = [];
		loaded = new WeakSet();
		constructor(now = () => Date.now()) {
			this.now = now;
		}
		thread(id) {
			if (!id) return null;
			return this.threads.find((t) => t.aliases.has(id)) ?? null;
		}
		all() {
			return this.threads;
		}
		live(record) {
			if (!isObj(record) || !NEW_MESSAGE.has(record.__typename) || !isObj(record.message)) return false;
			const node = record.message;
			const id = str$2(node.message_id);
			const named = [idStr(node.thread_fbid), idStr(record.thread_fbid)].filter((x) => !!x);
			if (!id || !named.length) return false;
			const th = this.find(named);
			if (!th || !th.detailAt) {
				this.orphans.push({
					thread: named[0],
					node
				});
				if (this.orphans.length > ORPHANS_KEPT) this.orphans.splice(0, this.orphans.length - ORPHANS_KEPT);
				return false;
			}
			const held = th.nodes.get(id);
			if (!held || !this.loaded.has(held)) this.addLive(th, id, node);
			this.version++;
			return true;
		}
		addLive(th, id, node) {
			const fresh = !th.nodes.has(id);
			th.nodes.set(id, node);
			th.rev++;
			if (!fresh) return;
			let low = 0;
			for (const a of th.ages.values()) if (a < low) low = a;
			th.ages.set(id, low - 1);
		}
		adopt(th) {
			if (!this.orphans.length) return;
			const rest = [];
			for (const o of this.orphans) {
				const id = str$2(o.node.message_id);
				if (id && th.aliases.has(o.thread)) {
					if (!th.nodes.has(id)) this.addLive(th, id, o.node);
				} else rest.push(o);
			}
			this.orphans = rest;
		}
		noteSent(m) {
			this.sent.push(m);
			this.version++;
		}
		noteAsked(m) {
			this.asked.push(m);
			if (this.asked.length > ASKED_KEPT) this.asked.splice(0, this.asked.length - ASKED_KEPT);
		}
		noteHeard(media, words) {
			for (const th of this.threads) for (const [id, n] of th.nodes) {
				if (voiceIdOf(n) !== media) continue;
				if (words) th.heard.set(id, words);
				th.rev++;
				this.version++;
				return {
					th,
					id
				};
			}
			return null;
		}
		askedSince(id, askedAt) {
			return this.ofChat(this.asked, id).filter((a) => a.askedAt >= askedAt);
		}
		ofChat(list, id) {
			const mine = this.thread(id);
			return list.filter((s) => {
				const th = this.thread(s.thread);
				if (th) return th === mine;
				return s.thread === id || s.on === id;
			});
		}
		sendsOf(id) {
			return this.ofChat(this.sent, id);
		}
		sentCount(id) {
			return this.sendsOf(id).length;
		}
		sendsSince(id, from) {
			return this.sendsOf(id).slice(Math.max(0, from));
		}
		threadOf(herId) {
			return this.threads.find((t) => !t.group && t.her?.id === herId)?.key ?? null;
		}
		ingest(json) {
			const data = isObj(json) && isObj(json.data) ? json.data : null;
			if (!data) return false;
			let hit = false;
			const det = isObj(data.get_slide_thread_nullable) ? data.get_slide_thread_nullable : null;
			if (det && isObj(det.as_ig_direct_thread)) hit = this.detail(det.as_ig_direct_thread, det);
			const lst = isObj(data.fetch__SlideThread) ? data.fetch__SlideThread : null;
			if (lst && isObj(lst.as_ig_direct_thread)) hit = this.olderPage(lst.as_ig_direct_thread, lst) || hit;
			if (hit) this.version++;
			return hit;
		}
		ingestDocument(doc) {
			let hit = false;
			for (const s of Array.from(doc.querySelectorAll("script[type=\"application/json\"]"))) {
				const text = s.textContent ?? "";
				if (text.length > 8e6 || !/get_slide_thread_nullable|fetch__SlideThread/.test(text)) continue;
				let json;
				try {
					json = JSON.parse(text);
				} catch {
					continue;
				}
				let seen = 0;
				const walk = (v, depth) => {
					if (!v || typeof v !== "object" || depth > 40 || ++seen > 2e5) return;
					if (isObj(v) && isObj(v.data) && (isObj(v.data.get_slide_thread_nullable) || isObj(v.data.fetch__SlideThread))) {
						hit = this.ingest({ data: v.data }) || hit;
						return;
					}
					for (const x of Object.values(v)) walk(x, depth + 1);
				};
				walk(json, 0);
			}
			return hit;
		}
		find(ids) {
			for (const id of ids) {
				const t = this.thread(id);
				if (t) return t;
			}
			return null;
		}
		detail(t, outer) {
			const key = idStr(t.thread_key) ?? idStr(t.id) ?? idStr(outer.id);
			if (!key || !Array.isArray(t.users)) return false;
			const ids = [
				key,
				idStr(t.thread_fbid),
				idStr(t.id),
				idStr(outer.id)
			].filter((x) => !!x);
			let th = this.find(ids);
			if (!th) {
				th = {
					key,
					aliases: new Set(),
					her: null,
					people: 0,
					group: false,
					viewerFbid: null,
					nodes: new Map(),
					older: null,
					detailAt: 0,
					pages: 0,
					gap: false,
					ages: new Map(),
					heard: new Map(),
					rev: 0
				};
				this.threads.push(th);
			}
			for (const i of ids) th.aliases.add(i);
			const users = t.users.filter(isObj);
			th.people = users.length;
			th.group = t.is_group === true || users.length > 1;
			const u = users.length === 1 ? users[0] : null;
			const id = u ? idStr(u.pk) ?? idStr(u.id) : null;
			const username = u ? str$2(u.username)?.toLowerCase() : null;
			th.her = id && username && HANDLE.test(username) ? {
				id,
				username
			} : null;
			const viewer = isObj(t.viewer) ? idStr(t.viewer.interop_messaging_user_fbid) : null;
			if (viewer) th.viewerFbid = viewer;
			th.rev++;
			const conn = isObj(t.slide_messages) ? t.slide_messages : {};
			const incoming = edgeIds(conn);
			if (!isObj(t.slide_messages) || !incoming.length && Array.isArray(conn.edges) && conn.edges.length) {
				if (th.detailAt) this.adopt(th);
				return true;
			}
			if (th.nodes.size && incoming.length && !incoming.some((m) => th.nodes.has(m))) th.gap = true;
			this.addNodes(th, conn, "newer");
			const info = isObj(conn.page_info) ? conn.page_info : {};
			if (!th.pages) th.older = olderOf(info);
			th.detailAt = this.now();
			this.adopt(th);
			return true;
		}
		olderPage(t, outer) {
			if (!isObj(t.slide_messages)) return false;
			const conn = t.slide_messages;
			const edges = Array.isArray(conn.edges) ? conn.edges.filter(isObj) : [];
			const ids = [
				idStr(t.id),
				idStr(outer.id),
				...edges.map((e) => isObj(e.node) ? idStr(e.node.thread_fbid) : null)
			].filter((x) => !!x);
			const th = this.find(ids);
			if (!th) return false;
			for (const i of ids) th.aliases.add(i);
			this.addNodes(th, conn, "older");
			th.older = olderOf(isObj(conn.page_info) ? conn.page_info : {});
			th.pages++;
			return true;
		}
		addNodes(th, conn, side) {
			const fresh = [];
			for (const e of Array.isArray(conn.edges) ? conn.edges : []) {
				const n = isObj(e) && isObj(e.node) ? e.node : null;
				const id = n ? str$2(n.message_id) : null;
				if (!n || !id) continue;
				if (!th.nodes.has(id) && !fresh.includes(id)) fresh.push(id);
				th.nodes.set(id, n);
				this.loaded.add(n);
			}
			let low = 0;
			let high = -1;
			for (const a of th.ages.values()) {
				if (a < low) low = a;
				if (a > high) high = a;
			}
			fresh.forEach((id, k) => th.ages.set(id, side === "newer" ? low - fresh.length + k : high + 1 + k));
			th.rev++;
		}
	};
	function edgeIds(conn) {
		return (Array.isArray(conn.edges) ? conn.edges : []).flatMap((e) => {
			const id = isObj(e) && isObj(e.node) ? str$2(e.node.message_id) : null;
			return id ? [id] : [];
		});
	}
	var readOnce = new WeakMap();
	var listOf = new WeakMap();
	function messagesOf(th) {
		const had = listOf.get(th);
		if (had && had.rev === th.rev && had.heard === th.heard.size) return had.list;
		const her = th.her?.id ?? null;
		const whose = `${th.viewerFbid}|${her}`;
		const out = [];
		let i = 0;
		for (const [id, n] of th.nodes) {
			let r = readOnce.get(n);
			if (r?.whose !== whose) {
				const m = slideMessageOf(n, th.viewerFbid, her);
				readOnce.set(n, r = {
					whose,
					m,
					at: m ? Date.parse(m.at) : 0
				});
			}
			if (!r.m) continue;
			const words = r.m.media?.kind === "voice note" ? th.heard.get(id) : void 0;
			const m = words ? {
				...r.m,
				media: {
					kind: "voice note",
					detail: cut$1(words, TEXT_MAX)
				}
			} : r.m;
			out.push({
				m,
				at: r.at,
				age: th.ages.get(id) ?? 0,
				i: i++
			});
		}
		const list = out.sort((a, b) => a.at - b.at || b.age - a.age || a.i - b.i).map((x) => x.m);
		listOf.set(th, {
			rev: th.rev,
			heard: th.heard.size,
			list
		});
		return list;
	}
	function threadFromPath(pathname) {
		return /^\/direct\/t\/(\d{1,40})\/?/.exec(pathname)?.[1] ?? null;
	}
	function reachedMark(messages, mark) {
		if (!mark) return false;
		if (mark.ig_id && messages.some((m) => m.id === mark.ig_id)) return true;
		const t = mark.at ? Date.parse(mark.at) : NaN;
		if (Number.isNaN(t)) return false;
		return messages.some((m) => m.at !== null && Date.parse(m.at) <= t);
	}
	var MAX_MESSAGES = 6e3;
	var timing$2 = {
		pageWaitMs: 6e3,
		pollMs: 250
	};
	async function collectFromPage(d) {
		const rnd = d.random ?? Math.random;
		const first = d.thread();
		if (!first || !first.detailAt) throw new InstagramError("failed", "Instagram did not load this chat. Reload it and try again.");
		if (first.group) throw new GroupChatError();
		if (!first.people) throw new InstagramError("gone", "This account is no longer on Instagram, so its chat cannot be synced.");
		const her = first.her;
		if (!her) throw new InstagramError("failed", "Instagram did not say who this chat is with. Reload it and try again.");
		if (d.stopped?.()) throw new SyncStopped();
		const mark = d.markFor ? await d.markFor(her) : null;
		if (d.stopped?.()) throw new SyncStopped();
		let complete = false;
		let reached = false;
		let capped = false;
		let quiet = 0;
		let messages = [];
		for (;;) {
			const th = d.thread() ?? first;
			messages = messagesOf(th);
			if (reachedMark(messages, mark)) {
				reached = complete = true;
				break;
			}
			if (th.older === false) {
				complete = true;
				break;
			}
			if (messages.length >= 6e3) {
				capped = true;
				break;
			}
			d.progress(messages.length, true, mark !== null);
			const before = th.pages;
			const had = th.nodes.size;
			if (!d.scrollUp()) break;
			let waited = 0;
			while ((d.thread() ?? th).pages === before && waited < timing$2.pageWaitMs) {
				if (d.stopped?.()) throw new SyncStopped();
				await d.sleep(timing$2.pollMs);
				waited += timing$2.pollMs;
			}
			if (d.stopped?.()) throw new SyncStopped();
			if ((d.thread() ?? th).nodes.size === had) {
				if (++quiet >= 4) break;
				continue;
			}
			quiet = 0;
			await d.sleep(300 + rnd() * 500);
		}
		if (capped) messages = messages.slice(-6e3);
		d.progress(messages.length, false, mark !== null);
		return {
			[CHAT_MARK]: 1,
			version: 2,
			her,
			messages: [...messages],
			truncated: !complete,
			capped,
			reached
		};
	}
	var ReadCutShort = class extends Error {
		whole;
		capped;
		constructor(whole = false, capped = false) {
			super("The read stopped before it reached RizzBot's copy");
			this.whole = whole;
			this.capped = capped;
		}
	};
	function cutShortCard(e, max) {
		if (e.capped) return {
			text: `There are more than ${max.toLocaleString("en-US")} messages since what RizzBot has, and one sync reads no further back, so nothing was sent.`,
			button: null
		};
		const why = "Instagram stopped loading older messages before it reached what RizzBot has, so nothing was sent.";
		return e.whole ? {
			text: `${why} Try again in a minute.`,
			button: "try-again"
		} : {
			text: `${why} Resync all reads it from the start.`,
			button: "resync-all"
		};
	}
	function sendDecision(r) {
		if (r.partial && !r.reached) return r.truncated ? { send: false } : {
			send: true,
			full: true
		};
		if (!r.partial && r.truncated && r.hasCopy) return r.reached ? {
			send: true,
			full: false
		} : { send: false };
		return {
			send: true,
			full: !r.partial
		};
	}
	function offerNewGirl(status, body) {
		if (status === 404) return true;
		return status === 409 && !body?.busy && !body?.code;
	}
	function newMessages(n) {
		return n === 0 ? "no new messages" : `${n} new ${n === 1 ? "message" : "messages"}`;
	}
	function syncNote(a) {
		if (a.added > 0) return {
			label: `${a.added} new ${a.added === 1 ? "message" : "messages"} synced`,
			ok: true,
			muted: false
		};
		return a.wrote ? {
			label: "Chat updated",
			ok: true,
			muted: false
		} : {
			label: "No new messages",
			ok: false,
			muted: true
		};
	}
	function behindOf(capture, screen) {
		if (capture && capture.n > 0) return {
			kind: "new",
			n: capture.more ? null : capture.n,
			hers: capture.hers
		};
		if (screen === "changed") return {
			kind: "new",
			n: null,
			hers: false
		};
		return capture ? { kind: "same" } : { kind: "unknown" };
	}
	function syncLabel(b) {
		return b.kind === "new" && b.n ? `Sync ${b.n} new ${b.n === 1 ? "message" : "messages"}` : b.kind === "new" ? "Sync new messages" : "Sync chat";
	}
	function answerCard(a, origin, read) {
		const page = (slug, review = false) => `${origin}/chats/${encodeURIComponent(slug)}${review ? "?review=1" : ""}`;
		switch (a.kind) {
			case "saved": {
				const lines = [`${a.name} is up to date`];
				if (read?.capped) lines.push(`RizzBot has the newest ${read.max.toLocaleString("en-US")} messages of this chat. One sync reads no further back.`);
				else if (read?.truncated) lines.push("Instagram stopped loading older messages, so some may be missing. Resync all to read the rest.");
				return {
					dot: "green",
					title: `Synced · ${newMessages(a.added)}`,
					lines,
					link: {
						label: "Open in RizzBot",
						href: page(a.slug)
					},
					resync: !!read && (read.partial || read.truncated) && !read.capped
				};
			}
			case "pending": return {
				dot: "violet",
				title: "Review waiting",
				lines: ["This sync needs a look before it's saved"],
				link: {
					label: "Open RizzBot",
					href: page(a.slug, true)
				},
				resync: false
			};
			case "slot_taken": return {
				dot: "amber",
				title: "Finish the review waiting on her page first",
				lines: [a.why],
				link: {
					label: "Open RizzBot",
					href: page(a.slug, true)
				},
				resync: false
			};
			case "update_connect": return {
				dot: "red",
				title: "Update RizzBot Connect",
				lines: [`${HOW_TO_UPDATE}, then sync again`],
				link: null,
				resync: false
			};
		}
	}
	function importEndOf(ended, slug) {
		for (const x of Array.isArray(ended) ? ended : []) {
			const e = x && typeof x === "object" ? x : {};
			if (e.slug === slug && e.look === "import") return e.status === "done" ? "done" : e.status === "error" ? "failed" : null;
		}
		return null;
	}
	function girlUrl$1(origin, slug, review = false) {
		return `${origin}/chats/${encodeURIComponent(slug)}${review ? "?review=1" : ""}`;
	}
	function autoBadge(s) {
		if (s.auto?.kind === "review") return {
			label: "Review waiting",
			act: "review",
			title: "RizzBot is not sure of a sync of this chat. Press to look at it on her page."
		};
		if (s.auto?.kind === "update") return {
			label: "Update RizzBot Connect",
			act: "none",
			title: HOW_TO_UPDATE
		};
		if (s.syncing) return {
			label: "Syncing",
			busy: true,
			act: "none",
			title: "Bringing your newest messages to RizzBot."
		};
		if (s.auto?.kind === "full" && s.behind.kind !== "same") return {
			label: "Not synced, limit reached",
			act: "sync",
			title: s.auto.sentence
		};
		if (s.behind.kind === "new") return {
			label: syncLabel(s.behind),
			act: "sync",
			title: "The chat changed since the last sync. Press to sync it."
		};
		if (s.behind.kind === "same") return {
			label: "Synced",
			ok: true,
			act: "sync",
			title: "Nothing new since the last sync. This chat syncs by itself."
		};
		return {
			label: syncLabel(s.behind),
			act: "sync",
			title: "Press to sync the newest messages."
		};
	}
	var OURS = "rizzbot-connect-inchat";
	var ofPage = (el) => Array.from(el?.children ?? []).filter((c) => c.localName !== OURS);
	var style = (win, el) => win.getComputedStyle(el);
	var scrolls = (win, el) => /(auto|scroll)/.test(style(win, el).overflowY);
	var reversed = (win, el) => style(win, el).flexDirection === "column-reverse";
	var HEADER = "[data-pagelet=\"IGDInboxHeaderOffMsys\"]";
	var MESSAGES = "[data-pagelet=\"IGDMessagesList\"]";
	var COMPOSER = "[data-pagelet=\"IGDComposerForCannes\"]";
	var FIELD = "[contenteditable=\"true\"][role=\"textbox\"]";
	var CONTROL$1 = "[role=\"button\"], button";
	var found = new WeakMap();
	function inColumn(composer, sel) {
		for (let n = composer.parentElement; n; n = n.parentElement) {
			const named = n.querySelectorAll(sel);
			if (named.length) return named.length === 1 ? named[0] : null;
		}
		return null;
	}
	function scrollerOf$1(doc, win, region) {
		const kept = found.get(doc);
		if (kept && region.contains(kept) && reversed(win, kept)) return kept;
		for (const el of [region, ...Array.from(region.querySelectorAll("div")).slice(0, 12)]) {
			if (!reversed(win, el) || !scrolls(win, el)) continue;
			found.set(doc, el);
			return el;
		}
		return null;
	}
	var NOT_PEOPLE = new Set([
		"direct",
		"explore",
		"reels",
		"reel",
		"stories",
		"p",
		"tv",
		"accounts",
		"about",
		"legal",
		"developer",
		"web",
		"api",
		"graphql",
		"static",
		"settings",
		"notifications",
		"your_activity",
		"create",
		"threads",
		"help",
		"press",
		"jobs",
		"blog",
		"download",
		"privacy",
		"terms"
	]);
	function handleOf(a) {
		const h = /^\/([A-Za-z0-9._]{1,30})\/?$/.exec((a.getAttribute("href") ?? "").replace(/^https:\/\/www\.instagram\.com/, "").replace(/[?#].*$/, ""))?.[1]?.toLowerCase() ?? null;
		return h && !NOT_PEOPLE.has(h) ? h : null;
	}
	function ownerOf(row) {
		const header = inColumn(row, HEADER);
		for (const a of Array.from(header?.querySelectorAll("a[href]") ?? [])) {
			const h = handleOf(a);
			if (h) return h;
		}
		return null;
	}
	var STATUS_LINE = /^(seen|sent|delivered|opened|read|sending|typing|active)\b.{0,28}$/i;
	function statusAfter(blocks, log) {
		let last = null;
		for (let i = blocks.indexOf(log) + 1; i > 0 && i < blocks.length; i++) {
			const text = (blocks[i].textContent ?? "").replace(/\s+/g, " ").trim();
			if (STATUS_LINE.test(text)) last = blocks[i];
		}
		return last;
	}
	function chatParts$1(doc, win) {
		const id = threadFromPath(win.location.pathname);
		if (!id) return null;
		const field = doc.querySelector(`${COMPOSER} ${FIELD}`);
		const row = field?.closest(COMPOSER) ?? null;
		if (!field || !row) return null;
		const region = inColumn(row, MESSAGES);
		const scroller = region ? scrollerOf$1(doc, win, region) : null;
		const blocks = ofPage(ofPage(scroller)[0] ?? null);
		const log = blocks.find((b) => b.querySelector("[role=\"article\"]")) ?? blocks[0] ?? null;
		return {
			id,
			owner: ownerOf(row),
			field,
			row,
			scroller: log ? scroller : null,
			log,
			cardAfter: log ? statusAfter(blocks, log) : null
		};
	}
	function controlsOf(parts) {
		return new Set(parts.row.querySelectorAll(CONTROL$1));
	}
	var ZERO_WIDTH$1 = new RegExp(String.fromCharCode(8203), "g");
	function wordsOf(el) {
		if (!el) return "";
		let out = "";
		const walk = (n) => {
			if (n.nodeType === 3) out += n.nodeValue ?? "";
			else if (n.nodeType === 1) {
				const e = n;
				if (e.localName === "img") out += e.getAttribute("alt") ?? "";
				else for (const c of Array.from(e.childNodes)) walk(c);
			}
		};
		walk(el);
		return out.replace(ZERO_WIDTH$1, "").trim();
	}
	function fieldText(field) {
		return wordsOf(field);
	}
	function sendButton(parts, before) {
		const labelled = parts.row.querySelector("[role=\"button\"][aria-label=\"Send\"]");
		if (labelled) return labelled;
		if (!before) return null;
		const fresh = Array.from(parts.row.querySelectorAll(CONTROL$1)).filter((b) => !before.has(b) && (parts.field.compareDocumentPosition(b) & 4) !== 0);
		return fresh.length === 1 ? fresh[0] : null;
	}
	function fromOf(win, article, list, her) {
		const label = article.parentElement?.querySelector("[aria-label^=\"React to message from \"]")?.getAttribute("aria-label") ?? null;
		if (label && her) return label.slice(22).trim().toLowerCase() === her.toLowerCase() ? "her" : "him";
		for (let n = article.parentElement, depth = 0; n && n !== list && depth < 6; n = n.parentElement, depth++) if (/^(flex-|flow-)?end$|^right$/.test(style(win, n).justifyContent)) return "him";
		return "her";
	}
	function chatMessages$1(win, list, her) {
		const out = [];
		for (const article of Array.from(list?.querySelectorAll("[role=\"article\"]") ?? [])) {
			const text = wordsOf(article.querySelector("[role=\"presentation\"]"));
			if (text) out.push({
				from: fromOf(win, article, list, her),
				text
			});
		}
		return out;
	}
	function ownBubbles$1(win, list, text, her) {
		return chatMessages$1(win, list, her).filter((m) => m.from === "him" && m.text === text).length;
	}
	function atFoot(win, scroller) {
		if (!scroller) return false;
		if (reversed(win, scroller)) return Math.abs(scroller.scrollTop) < 80;
		return scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 80;
	}
	function toFoot(win, scroller) {
		scroller.scrollTop = reversed(win, scroller) ? 0 : scroller.scrollHeight;
	}
	function grewAtFoot(win, scroller, delta) {
		if (!reversed(win, scroller) || atFoot(win, scroller)) return;
		scroller.scrollTop -= delta;
	}
	function bubbleFont(win, list) {
		const words = list?.querySelector("[role=\"article\"] [role=\"presentation\"] span") ?? null;
		if (!words) return null;
		const s = style(win, words);
		return s.fontSize && s.fontFamily ? `${s.fontSize}/${s.lineHeight && s.lineHeight !== "normal" ? s.lineHeight : "1.33"} ${s.fontFamily}` : null;
	}
	function chatPage$1(doc, win, her, messages) {
		let font = null;
		return {
			name: "Instagram",
			spot: () => {
				const p = chatParts$1(doc, win);
				const h = her()?.toLowerCase() ?? null;
				return p && h && p.owner === h ? p : null;
			},
			messages,
			atFoot: (scroller) => atFoot(win, scroller),
			toFoot: (scroller) => toFoot(win, scroller),
			grew: (scroller, delta) => grewAtFoot(win, scroller, delta),
			bubbleFont: () => (font ??= bubbleFont(win, chatParts$1(doc, win)?.log ?? null)) ?? "15px/20px \"Segoe UI Historic\", \"Segoe UI\", Helvetica, Arial, sans-serif",
			cardRoom: "10px 16px 6px",
			restGap: 10,
			boxRoom: "0 16px"
		};
	}
	var EMPTY = "{\"root\":{\"children\":[{\"children\":[],\"direction\":null,\"format\":\"\",\"indent\":0,\"type\":\"paragraph\",\"version\":1}],\"direction\":null,\"format\":\"\",\"indent\":0,\"type\":\"root\",\"version\":1}}";
	function emptyEditor(field) {
		const editor = field.__lexicalEditor;
		if (!editor) return;
		editor.setEditorState(editor.parseEditorState(EMPTY));
	}
	var sendTiming$1 = {
		caretMs: 80,
		typeMs: 700,
		typeTries: 3,
		showMs: 4e3,
		confirmMs: 2e4,
		gapMs: 100,
		clearMs: 1e3,
		pollMs: 40
	};
	var sleep$1 = (win, ms) => new Promise((r) => win.setTimeout(r, ms));
	async function until$2(win, test, ms) {
		const t0 = win.performance.now();
		for (;;) {
			if (test()) return true;
			if (win.performance.now() - t0 > ms) return false;
			await sleep$1(win, sendTiming$1.pollMs);
		}
	}
	function heard(doc, win, ms) {
		return new Promise((resolve) => {
			let done = false;
			const end = () => {
				if (done) return;
				done = true;
				doc.removeEventListener("selectionchange", on);
				resolve();
			};
			const on = () => win.setTimeout(end, 0);
			doc.addEventListener("selectionchange", on);
			win.setTimeout(end, ms);
		});
	}
	async function typeInto$1(doc, win, field, text, retry) {
		field.focus();
		const sel = win.getSelection();
		if (sel && (retry || !(sel.anchorNode && field.contains(sel.anchorNode)))) {
			const range = doc.createRange();
			range.selectNodeContents(field.querySelector("p:last-of-type") ?? field);
			range.collapse(false);
			sel.removeAllRanges();
			sel.addRange(range);
		}
		await heard(doc, win, sendTiming$1.caretMs);
		if (!field.isConnected || doc.activeElement !== field || fieldText(field)) return false;
		doc.execCommand("insertText", false, text);
		return true;
	}
	var ZERO_WIDTH = new RegExp(String.fromCharCode(8203), "g");
	var plain = (s) => s.normalize("NFC").replace(ZERO_WIDTH, "").replace(/\s+/g, " ").trim();
	var same$1 = (a, b) => plain(a) === plain(b);
	async function sendBubbles$1(deps, bubbles, onStep, how = {}) {
		const caret = caretOutOf(deps.doc, () => chatParts$1(deps.doc, deps.win)?.field ?? null);
		const hand = handIn(deps.doc, () => chatParts$1(deps.doc, deps.win)?.field ?? null);
		try {
			return await sendLine$1(deps, bubbles, onStep, caret.out, how, hand);
		} finally {
			caret.out();
			caret.end();
			hand.end();
		}
	}
	async function sendLine$1(deps, bubbles, onStep, caretOut, how, hand) {
		const { doc, win } = deps;
		const keyed = how.pace === "typed";
		const stop = () => !!how.stop?.();
		const her = deps.her.toLowerCase();
		const parts = () => chatParts$1(doc, win);
		const first = parts();
		if (!first || first.owner !== her) return {
			ok: false,
			sent: 0,
			unsure: false,
			why: "Instagram's chat is not ready. Open her chat and try again."
		};
		const of = bubbles.length;
		const went = (n) => n ? `${n} of ${of} went out.` : "Nothing was sent.";
		const here = (p) => !!p && p.id === first.id && p.owner === her && p.field === first.field;
		const takeBack = async (text) => {
			if (!first.field.isConnected) return true;
			const now = fieldText(first.field);
			if (!now) return true;
			if (!same$1(now, text) && !(keyed && plain(text).startsWith(plain(now)))) return false;
			try {
				emptyEditor(first.field);
			} catch {}
			return until$2(win, () => !first.field.isConnected || fieldText(first.field) === "", sendTiming$1.clearMs);
		};
		const stillThere = " The words are still in Instagram's field: delete them yourself.";
		const mayHave = (i) => `Message ${i + 1} of ${of} may have gone out: Instagram did not confirm it. Check the chat before you send anything else.`;
		const hisHand = "The typing stopped: you clicked or typed in Instagram's field.";
		for (let i = 0; i < of; i++) {
			const text = bubbles[i].trim();
			const stopped = (why, unsure = false) => ({
				ok: false,
				sent: i,
				unsure,
				why
			});
			if (stop()) return stopped(`Stopped. ${went(i)}`);
			const t = parts();
			if (!here(t)) return stopped(`You left her chat. ${went(i)}`);
			const own = `Instagram's message field has your own text in it. Send or clear it first. ${went(i)}`;
			if (fieldText(t.field)) return stopped(own);
			const at = doc.activeElement;
			if (keyed && i > 0 && at && at !== doc.body && at !== t.field) return stopped(`The typing stopped: the caret is in another field. ${went(i)}`);
			onStep({
				n: i + 1,
				of,
				phase: "typing"
			});
			const shownBefore = ownBubbles$1(win, t.log, text, her);
			const answeredBefore = deps.answered(first.id);
			const startedAt = win.performance.now();
			const before = controlsOf(t);
			const quiet = () => {
				const p = parts();
				return deps.answered(first.id) === answeredBefore && !deps.askedSince(first.id, startedAt - 1).length && (!here(p) || ownBubbles$1(win, p.log, text, her) === shownBefore);
			};
			const keys = keyed && !doc.hidden ? keysOf(text) : [text];
			const head = keys[0];
			hand.reset();
			let taken = false;
			let typed = false;
			for (let tries = 0; tries < sendTiming$1.typeTries && !taken; tries++) {
				if (tries && !quiet()) return stopped(mayHave(i), true);
				const now = parts();
				if (!here(now) || fieldText(now.field)) break;
				if (await typeInto$1(doc, win, now.field, head, tries > 0)) typed = true;
				taken = await until$2(win, () => {
					const p = parts();
					return here(p) && same$1(fieldText(p.field), head) && !!sendButton(p, before);
				}, sendTiming$1.typeMs);
			}
			let sofar = head;
			if (!taken) {
				if (!quiet()) return stopped(mayHave(i), true);
				const p = parts();
				if (!typed && here(p) && fieldText(p.field)) return stopped(own);
				const out = await takeBack(sofar);
				return stopped(`Instagram did not take the text. ${went(i)}${out ? "" : stillThere}`);
			}
			for (let k = 1; k < keys.length; k++) {
				await pause(win, doc, keyDelay(keys[k - 1], keys[k]));
				if (!quiet()) return stopped(mayHave(i), true);
				if (hand.enter) return stopped(mayHave(i), true);
				const end = async (why) => {
					const out = await takeBack(sofar);
					return stopped(`${why} ${went(i)}${out ? "" : stillThere}`);
				};
				if (stop()) return end("Stopped.");
				const p = parts();
				if (!here(p)) return end("You left her chat.");
				if (!same$1(fieldText(p.field), sofar)) return end("Instagram's field changed while the message was being typed.");
				if (hand.any) return end(hisHand);
				if (doc.activeElement !== p.field) {
					const at = doc.activeElement;
					if (at && at !== doc.body) return end("The typing stopped: the caret left Instagram's field.");
					p.field.focus();
					const sel = win.getSelection();
					if (sel) {
						const range = doc.createRange();
						range.selectNodeContents(p.field.querySelector("p:last-of-type") ?? p.field);
						range.collapse(false);
						sel.removeAllRanges();
						sel.addRange(range);
					}
					await heard(doc, win, sendTiming$1.caretMs);
					if (doc.activeElement !== p.field) return end("The typing stopped: the caret left Instagram's field.");
					k--;
					continue;
				}
				const add = doc.hidden ? keys.slice(k).join("") : keys[k];
				doc.execCommand("insertText", false, add);
				sofar += add;
				if (sofar.length >= text.length) break;
			}
			if (keyed) {
				if (!doc.hidden) await pause(win, doc, keyDelay(keys[keys.length - 1], ""));
				if (hand.enter) return stopped(mayHave(i), true);
				if (!await until$2(win, () => {
					const p = parts();
					return here(p) && same$1(fieldText(p.field), text) && !!sendButton(p, before);
				}, sendTiming$1.typeMs)) {
					if (!quiet()) return stopped(mayHave(i), true);
					const out = await takeBack(text);
					return stopped(`Instagram did not take the text. ${went(i)}${out ? "" : stillThere}`);
				}
			}
			if (keyed && hand.enter) return stopped(mayHave(i), true);
			if (keyed && (stop() || hand.any)) {
				if (!quiet()) return stopped(mayHave(i), true);
				const out = await takeBack(text);
				return stopped(`${stop() ? "Stopped." : hisHand} ${went(i)}${out ? "" : stillThere}`);
			}
			const ready = parts();
			const send = here(ready) ? sendButton(ready, before) : null;
			if (!here(ready) || !same$1(fieldText(ready.field), text) || !send) {
				const out = await takeBack(text);
				return stopped(`Instagram's chat changed while the message was being typed. ${went(i)}${out ? "" : stillThere}`);
			}
			const pressedAt = win.performance.now();
			send.click();
			onStep({
				n: i + 1,
				of,
				phase: "sending"
			});
			const answered = () => deps.answers(first.id).some((a) => a.askedAt >= pressedAt - 1 && same$1(a.text, text));
			if (!await until$2(win, () => {
				if (answered()) return true;
				const p = parts();
				return here(p) && (fieldText(p.field) === "" || ownBubbles$1(win, p.log, text, her) > shownBefore);
			}, sendTiming$1.showMs)) {
				const p = parts();
				if (here(p) && same$1(fieldText(p.field), text) && !deps.askedSince(first.id, pressedAt - 1).some((a) => same$1(a.text, text))) {
					const out = await takeBack(text);
					return stopped(`Instagram did not send it. ${went(i)}${out ? "" : stillThere}`);
				}
				return stopped(mayHave(i), true);
			}
			caretOut();
			if (!await until$2(win, answered, sendTiming$1.confirmMs)) return stopped(mayHave(i), true);
			onStep({
				n: i + 1,
				of,
				phase: "sent"
			});
			if (i < of - 1) await (keyed && !doc.hidden ? pause(win, doc, bubbleDelay()) : sleep$1(win, sendTiming$1.gapMs));
		}
		return { ok: true };
	}
	var PACES_KEY = "ig.paces";
	var STALE_KEY$1 = "ig.staleSets";
	var STALE_SAID_KEY$1 = "ig.staleSaid";
	var KEPT_KEY = "ig.boxKept";
	var KEPT_MS = 12e4;
	var behindTiming$1 = { maxMs: 45e3 };
	var BUSY$1 = "RizzBot is already working on her. Wait for it to finish.";
	var stopTiming$1 = {
		startWaitMs: 4e4,
		holdMs: 3e4
	};
	var writtenAt = (m) => Date.parse(m.at ?? "");
	function createChatUi(deps) {
		const { host, win, dm, drafts } = deps;
		const doc = win.document;
		const key = (thread) => `t:${thread}`;
		const whoOf = (g) => ({
			ig_id: g.id,
			ig_user: g.username
		});
		const openThread = () => threadFromPath(win.location.pathname);
		let sending = null;
		const stale = staleSets(host, STALE_KEY$1);
		const staleSaid = staleSets(host, STALE_SAID_KEY$1);
		const seenSends = new Map();
		const seenLast = new Map();
		const behind = new Map();
		const seenHers = new Map();
		const saved = new Map();
		const starting = new Set();
		const tookBack = new Set();
		const stopping = new Map();
		const staying = new Set();
		const cardError = new Map();
		const boxError = new Map();
		const refused = new Map();
		const pressFull = new Map();
		const meterClock = new MeterClock(win, () => {
			const open = openThread();
			const girl = open ? deps.girl(open) : null;
			if (open && girl) drafts.refresh(key(open), whoOf(girl), true);
			refresh();
		});
		const boxText = new Map();
		let boxOf = openThread();
		let kept = host.get(KEPT_KEY, null);
		if (kept) host.del(KEPT_KEY);
		if (typeof kept?.text !== "string" || typeof kept.at !== "number" || Date.now() - kept.at > KEPT_MS) kept = null;
		const paces = () => {
			const v = host.get(PACES_KEY, {});
			return v && typeof v === "object" ? v : {};
		};
		const paceOf = (thread) => {
			const kept = thread ? paces()[thread] : void 0;
			return kept === "typed" || kept === "instant" ? kept : "auto";
		};
		const lastAt = (thread) => {
			const th = dm.thread(thread);
			let newest = null;
			for (const m of th ? messagesOf(th) : []) {
				const at = m.at ? Date.parse(m.at) : NaN;
				if (!Number.isNaN(at) && (newest === null || at > newest)) newest = at;
			}
			return newest;
		};
		const openGirl = () => {
			const open = openThread();
			return open ? deps.girl(open) : null;
		};
		const unknownToRizzBot = (thread) => {
			const a = drafts.get(key(thread));
			return !!a && !a.girl;
		};
		const inchat = new InChat(doc, win, {
			onSend: (setId, line) => void runSend(setId, line),
			onText: (setId, press) => void runMove(setId, press),
			onStay: (setId) => void runMove(setId, null),
			onSuggest: () => void runStart(null),
			onAsk: (text) => void runStart(text),
			onConnect: () => deps.showConnect(),
			onImport: () => {
				const open = openThread();
				const girl = open ? deps.girl(open) : null;
				if (!open || !girl) return;
				if (girl.synced && unknownToRizzBot(open)) win.location.assign(`/${encodeURIComponent(girl.username)}/`);
				else deps.firstSync(open);
			},
			onChat: () => chatChanged(),
			onOpen: () => {
				const open = openThread();
				const girl = open ? deps.girl(open) : null;
				const slug = open ? drafts.get(key(open))?.girl?.slug ?? girl?.slug : null;
				if (slug) host.openTab(girlUrl$1(createApi(host).origin, slug));
			},
			onStop: () => void runStop(),
			onPace: (pace) => {
				const open = openThread();
				if (!open) return;
				const all = { ...paces() };
				if (pace === "auto") delete all[open];
				else all[open] = pace;
				host.set(PACES_KEY, all);
			},
			onStopSend: () => {
				if (!sending || sending.stop) return;
				sending.stop = true;
				refresh();
			}
		}, chatPage$1(doc, win, () => openGirl()?.username ?? null, () => {
			const open = openThread();
			const th = open ? dm.thread(open) : null;
			return th ? messagesOf(th).flatMap((m) => m.text ? [{
				from: m.from,
				text: m.text
			}] : []) : [];
		}));
		inchat.setPace(paceOf(boxOf));
		function offerFor(open, girl) {
			if (!open || !girl) return { kind: "hidden" };
			if (!createApi(host).connected()) return { kind: "connect" };
			if (!girl.synced) {
				if (deps.firstSyncing(open)) return {
					kind: "importing",
					name: girl.name,
					say: `Syncing your chat with ${girl.name}`
				};
				return {
					kind: "import",
					name: girl.name,
					say: `Your chat with ${girl.name} is not in RizzBot yet`,
					press: "Sync chat"
				};
			}
			if (unknownToRizzBot(open)) return {
				kind: "import",
				name: girl.name,
				say: `@${girl.username} is not in RizzBot`,
				press: "Open her profile"
			};
			return { kind: "in" };
		}
		function hides(open, answer) {
			const b = behind.get(open);
			return !!b && (Date.now() - b.since <= behindTiming$1.maxMs || !!b.before && answer?.drafts?.id === b.before);
		}
		function draw() {
			const open = openThread();
			const girl = open ? deps.girl(open) : null;
			const k = open ? key(open) : null;
			if (k && open && girl?.synced && createApi(host).connected() && !unknownToRizzBot(open)) drafts.refresh(k, whoOf(girl));
			const o = offerFor(open, girl);
			const answer = k && girl ? drafts.get(k) : void 0;
			const asked = answer ? drafts.askedAt(answer) : null;
			if (open && k && girl) {
				const sends = dm.sentCount(open);
				const seen = seenSends.get(open);
				seenSends.set(open, sends);
				const out = seen !== void 0 && sends > seen ? dm.sendsSince(open, seen).map((s) => s.id) : [];
				const th = dm.thread(open);
				if (th?.detailAt) {
					const all = messagesOf(th);
					const newest = all[all.length - 1];
					const was = seenLast.get(open);
					seenLast.set(open, newest ? writtenAt(newest) : null);
					if (was !== void 0) for (let i = all.length - 1; i >= 0 && (was === null || writtenAt(all[i]) > was); i--) {
						const m = all[i];
						if (m.from === "him" && !out.includes(m.id) && !behind.get(open)?.ids.includes(m.id)) out.push(m.id);
					}
				}
				const has = saved.get(open);
				const fresh = out.filter((id) => !has?.has(id));
				if (fresh.length) {
					const was = behind.get(open);
					const ids = [...was && was.synced === null ? was.ids : [], ...fresh];
					behind.set(open, {
						since: Date.now(),
						had: answer,
						ids: [...new Set(ids)],
						synced: null
					});
					if (answer?.drafts) stale.add(open, answer.drafts.id);
					if (answer?.said?.at) staleSaid.add(open, answer.said.at);
					deps.syncNow(open);
				} else if (out.length && answer && !behind.has(open)) {
					const at = Math.max(...out.map((id) => has.get(id)));
					const landed = drafts.landedAt(answer);
					if (landed === null || landed < at) {
						behind.set(open, {
							since: Date.now(),
							had: answer,
							ids: out,
							synced: at
						});
						if (answer.drafts) stale.add(open, answer.drafts.id);
						if (answer.said?.at) staleSaid.add(open, answer.said.at);
						drafts.refresh(k, whoOf(girl), true);
					}
				}
				const all = th?.detailAt ? messagesOf(th) : [];
				const newest = all[all.length - 1];
				const there = !!newest && !!answer?.lastAt && answer.lastAt >= writtenAt(newest) - 1e3;
				if (newest?.from === "her" && seenHers.get(open) !== newest.id && !has?.has(newest.id) && !deps.caughtUp(open) && !there) {
					seenHers.set(open, newest.id);
					const was = behind.get(open);
					behind.set(open, {
						since: Date.now(),
						had: answer,
						ids: [...was && was.synced === null ? was.ids : [], newest.id],
						synced: null,
						before: answer?.drafts?.id ?? null
					});
				}
				const b = behind.get(open);
				if (b) {
					if (b.before === null && b.synced === null && answer?.drafts) b.before = answer.drafts.id;
					if (b.before !== void 0 && b.synced === null && deps.caughtUp(open)) {
						b.synced = drafts.moment();
						drafts.refresh(k, whoOf(girl), true);
					}
					if (b.synced !== null && !!answer && answer !== b.had && asked !== null && asked > b.synced || b.before !== void 0 && there && newest.from === "her" || b.before === void 0 && Date.now() - b.since > behindTiming$1.maxMs) behind.delete(open);
				}
			}
			const mine = sending && sending.thread === open ? sending : null;
			const note = open ? cardError.get(open) : void 0;
			const th = open ? dm.thread(open) : null;
			const drafting = !!k && o.kind === "in" && (drafts.drafting(k) || starting.has(open));
			const wait = k ? drafts.wait(k, drafting) : null;
			const no = open ? refused.get(open) : void 0;
			if (open && no && answer && asked !== null && asked > no.at && (!answer.job || answer.drafts && answer.drafts.id !== no.set || !no.words && drafting)) {
				refused.delete(open);
				if (boxError.get(open) === BUSY$1) boxError.delete(open);
			}
			const stopAt = open ? stopping.get(open) : void 0;
			if (open && stopAt !== void 0 && stopAt > 0 && (!drafting || Date.now() - stopAt > stopTiming$1.holdMs)) stopping.delete(open);
			if (open && pressFull.has(open) && !meterShown(pressFull.get(open), void 0)) pressFull.delete(open);
			const meter = open && o.kind === "in" ? meterShown(pressFull.get(open), answer) : null;
			meterClock.watch(meter);
			inchat.render(inChatView({
				offer: o,
				answer,
				drafting,
				wait,
				starting: !!open && starting.has(open),
				sending: mine ? {
					line: mine.line,
					done: mine.done,
					of: mine.of,
					typed: mine.typed,
					stopping: mine.stop
				} : null,
				shown: mine ? mine.set : null,
				staleSet: open ? stale.of(open) : null,
				staleSaid: open ? staleSaid.of(open) : null,
				behind: !!open && hides(open, answer),
				stopping: !!open && stopping.has(open),
				reimporting: false,
				full: meterNote(meter, createApi(host).origin),
				staying: !!open && staying.has(open)
			}), {
				card: note && note.set === answer?.drafts?.id ? note.text : null,
				box: open ? boxError.get(open) ?? failedLine(answer, drafting) ?? null : null
			}, open, th?.detailAt ? th.nodes.size > 0 : null);
			if (kept && open === kept.thread) {
				const words = String(kept.text);
				if (!inchat.boxText()) inchat.setBox(words);
				if (inchat.boxText()) kept = null;
			}
		}
		const refresh = () => {
			draw();
			deps.redraw();
		};
		async function settle(thread) {
			const until = Date.now() + 8e3;
			while (Date.now() < until && !deps.settled(thread)) {
				deps.syncNow(thread);
				await new Promise((r) => win.setTimeout(r, 150));
			}
		}
		async function runStart(text) {
			const open = openThread();
			const girl = open ? deps.girl(open) : null;
			if (!open || !girl || starting.has(open)) return;
			const who = whoOf(girl);
			const k = key(open);
			boxError.delete(open);
			cardError.delete(open);
			pressFull.delete(open);
			stopping.delete(open);
			starting.add(open);
			tookBack.delete(open);
			drafts.begin(k, { asked: !!text });
			refresh();
			let started = false;
			try {
				await settle(open);
				if (!deps.caughtUp(open) && !await deps.catchUp(open)) {
					boxError.set(open, "Her newest messages are not in RizzBot yet. Press the button again once the chat is synced.");
					return;
				}
				const api = createApi(host);
				const r = await pressUntilFree(win, () => text ? askRizzBot(api, who, text, drafts.get(k)?.drafts?.id ?? null) : pressSuggest(api, who), () => stopping.has(open));
				if (!r) tookBack.add(open);
				else if (r.started) {
					started = true;
					if (text && openThread() === open) inchat.clearBox();
					boxText.delete(open);
					drafts.expect(k, who, r.joined);
				} else if (r.why === "busy") {
					refused.set(open, {
						at: drafts.moment(),
						set: drafts.get(k)?.drafts?.id ?? null,
						words: !!text
					});
					boxError.set(open, BUSY$1);
					drafts.refresh(k, who, true);
				} else boxError.set(open, "RizzBot did not start. Try again.");
			} catch (e) {
				const full = fullMeterOf(e);
				if (full) pressFull.set(open, full);
				else boxError.set(open, e instanceof Error ? e.message : "RizzBot could not be reached. Try again.");
			} finally {
				starting.delete(open);
				if (!started) drafts.wait(k, false);
				refresh();
			}
		}
		async function runStop() {
			const open = openThread();
			const girl = open ? deps.girl(open) : null;
			if (!open || !girl || stopping.has(open)) return;
			const who = whoOf(girl);
			stopping.set(open, 0);
			boxError.delete(open);
			refresh();
			try {
				const until = Date.now() + stopTiming$1.startWaitMs;
				while (starting.has(open) && Date.now() < until) await new Promise((r) => win.setTimeout(r, 150));
				if (tookBack.delete(open)) return void stopping.delete(open);
				const stopped = await stopDraft(createApi(host), who);
				if (stopping.get(open) !== 0) return;
				stopping.set(open, Date.now());
				drafts.runOver(key(open), who, stopped ? "stopped" : "other");
			} catch (e) {
				if (stopping.get(open) !== 0) return;
				stopping.delete(open);
				boxError.set(open, e instanceof Error ? e.message : "RizzBot could not be reached. Try again.");
			} finally {
				refresh();
			}
		}
		const moves = new Moves(doc, win);
		async function runMove(setId, press) {
			const open = openThread();
			const girl = open ? deps.girl(open) : null;
			const answer = open ? drafts.get(key(open)) : void 0;
			if (!open || !girl || !answer?.girl || answer.drafts?.id !== setId) return;
			const { slug } = answer.girl;
			cardError.delete(open);
			boxError.delete(open);
			if (press) copyForText(doc, press, answer.drafts.move?.number ?? null).then((note) => {
				if (!note || openThread() !== open) return;
				refresh();
				inchat.say(note);
			});
			else {
				staying.add(open);
				refresh();
			}
			try {
				const api = createApi(host);
				await moves.tell(() => press ? moveChat(api, slug, press.app) : stayHere(api, slug, setId, "instagram"), () => stillOwed(api, whoOf(girl), setId, press ? answer.app : void 0));
				cardError.delete(open);
			} catch (e) {
				cardError.set(open, {
					set: setId,
					text: e instanceof Error ? e.message : "RizzBot could not be reached. Try again."
				});
				if (!press) staying.delete(open);
			}
			refresh();
			await drafts.look(key(open), whoOf(girl));
			if (!press) staying.delete(open);
			refresh();
		}
		async function runSend(setId, line) {
			const open = openThread();
			const who = open ? deps.girl(open) : null;
			const k = open ? key(open) : "";
			const answer = open ? drafts.get(k) : void 0;
			if (!open || !who || !answer?.girl || !answer.drafts || answer.drafts.id !== setId) return;
			if (stale.of(open) === setId) return;
			if (sending) {
				if (sending.thread !== open) {
					cardError.set(open, {
						set: setId,
						text: "A line is still going out in another chat. Wait for it to finish."
					});
					refresh();
				}
				return;
			}
			const set = answer.drafts;
			const girl = answer.girl;
			const bubbles = bubblesOf(line.text);
			if (!bubbles.length) return;
			cardError.delete(open);
			boxError.delete(open);
			const going = {
				thread: open,
				set,
				line: line.index,
				done: 0,
				of: bubbles.length,
				typed: paceFor(paceOf(open), lastAt(open), Date.now()) === "typed",
				stop: false
			};
			sending = going;
			const prev = stale.of(open);
			let r;
			try {
				refresh();
				r = await sendBubbles$1({
					doc,
					win,
					her: who.username,
					answered: (id) => dm.sentCount(id),
					answers: (id) => dm.sendsSince(id, 0),
					askedSince: (id, from) => dm.askedSince(id, from)
				}, bubbles, (step) => {
					if (step.phase === "sending" && step.n === 1) stale.add(open, set.id);
					going.done = step.phase === "sent" ? step.n : step.n - 1;
					refresh();
				}, {
					pace: going.typed ? "typed" : "instant",
					stop: () => going.stop
				});
			} catch {
				r = {
					ok: false,
					sent: going.done,
					unsure: true,
					why: "Something went wrong while sending. Check the chat before you send anything else."
				};
			} finally {
				sending = null;
			}
			if (r.ok) {
				stale.add(open, set.id);
				refresh();
				try {
					await sendDraft(createApi(host), girl.slug, set, line, "instagram");
				} catch {}
				deps.syncNow(open);
				drafts.refresh(k, whoOf(who), true);
				return;
			}
			if (r.sent > 0 || r.unsure) {
				stale.add(open, set.id);
				boxError.set(open, r.why);
				deps.syncNow(open);
			} else {
				if (stale.of(open) === set.id && !behind.has(open)) stale.put(open, prev);
				cardError.set(open, {
					set: set.id,
					text: r.why
				});
			}
			refresh();
		}
		let seenHref = win.location.href;
		function chatChanged() {
			if (win.location.href === seenHref) return;
			seenHref = win.location.href;
			const now = openThread();
			if (boxOf) {
				const kept = inchat.boxText();
				if (kept.trim()) boxText.set(boxOf, kept);
				else boxText.delete(boxOf);
				boxError.delete(boxOf);
				pressFull.delete(boxOf);
			}
			inchat.setBox(now ? boxText.get(now) ?? "" : "");
			inchat.setPace(paceOf(now));
			boxOf = now;
			look();
			refresh();
		}
		function look() {
			const open = openThread();
			const girl = open ? deps.girl(open) : null;
			if (open && girl?.synced) drafts.refresh(key(open), whoOf(girl), true);
		}
		return {
			draw,
			chatChanged,
			look,
			watch: () => inchat.watch(),
			synced: (thread, ids) => {
				const now = drafts.moment();
				const has = saved.get(thread) ?? new Map();
				for (const id of ids) if (!has.has(id)) has.set(id, now);
				saved.set(thread, has);
				const b = behind.get(thread);
				if (b && b.synced === null && b.ids.every((id) => ids.includes(id))) {
					b.synced = now;
					const g = deps.girl(thread);
					if (g) drafts.refresh(key(thread), whoOf(g), true);
				}
			},
			key,
			sending: () => sending !== null,
			keepWords: () => {
				const text = inchat.boxText();
				if (boxOf && text.trim()) host.set(KEPT_KEY, {
					thread: boxOf,
					text,
					at: Date.now()
				});
			}
		};
	}
	var voiceTiming = {
		gapMs: 900,
		askMs: 2500,
		answerMs: 12e3,
		holdMs: 1e4,
		againMs: 12e3,
		drawMs: 350,
		allMs: 24e4
	};
	var TRIES = 2;
	var CLIP = "waveform-clip-path-";
	var CONTROL = "[role=\"button\"], button";
	function voiceNotes(root) {
		const out = [];
		for (const clip of Array.from(root.querySelectorAll(`[id^="${CLIP}"]`))) {
			const media = clip.id.slice(19);
			if (!/^\d{1,40}$/.test(media)) continue;
			let box = clip.parentElement;
			while (box && box !== root && !box.querySelector("[role=\"slider\"]")) box = box.parentElement;
			const column = box && box !== root ? box.parentElement : null;
			if (!box || !column) continue;
			const after = box.nextElementSibling;
			const found = after ? after.matches(CONTROL) ? after : after.querySelector(CONTROL) : null;
			const control = found && found.getAttribute("aria-disabled") !== "true" && !found.hasAttribute("disabled") ? found : null;
			out.push({
				media,
				column,
				control
			});
		}
		return out;
	}
	var VoiceReader = class {
		d;
		pending = null;
		tries = new Map();
		since = new Map();
		last = 0;
		notBefore = 0;
		owed = false;
		timer = null;
		constructor(d) {
			this.d = d;
		}
		now() {
			return this.d.now ? this.d.now() : Date.now();
		}
		asked(media) {
			if (this.pending?.media === media) this.pending.asked = true;
		}
		answered(media, ok) {
			if (this.pending?.media === media) this.pending = null;
			if (ok) this.tries.delete(media);
			this.notBefore = 0;
			this.owed = true;
			this.look(voiceTiming.gapMs);
			this.d.settled();
		}
		spotted() {
			return this.d.win.document.visibilityState !== "hidden" && this.drawn().length > 0 && !this.windowOpen();
		}
		due() {
			return this.d.allowed() ? this.drawn() : [];
		}
		drawn() {
			const s = this.d.spot();
			if (!s) return [];
			const wanted = this.d.wanted(s.thread);
			if (!wanted.size) return [];
			const foot = s.scroller.getBoundingClientRect().bottom;
			return voiceNotes(s.list).filter((n) => n.control && wanted.has(n.media) && (this.tries.get(n.media) ?? 0) < TRIES && n.column.getBoundingClientRect().top <= foot).reverse();
		}
		windowOpen() {
			return Array.from(this.d.win.document.querySelectorAll("[role=\"dialog\"]")).some((w) => w.getClientRects().length > 0 && !w.closest("[aria-hidden=\"true\"]"));
		}
		tick() {
			const now = this.now();
			const p = this.pending;
			if (p) {
				if (now - p.at < (p.asked ? voiceTiming.answerMs : voiceTiming.askMs)) return this.look(250);
				this.pending = null;
				if (!p.asked) {
					this.d.nothing();
					this.notBefore = now + voiceTiming.againMs;
				}
				this.d.settled();
			}
			const next = this.d.win.document.visibilityState === "hidden" ? void 0 : this.due()[0];
			if (!next || this.windowOpen()) {
				if (this.owed) {
					this.owed = false;
					this.d.settled();
				}
				return next ? this.look(500) : void 0;
			}
			if (now < this.notBefore) return this.look(Math.min(500, this.notBefore - now));
			if (now - this.last < voiceTiming.gapMs) return this.look(voiceTiming.gapMs - (now - this.last));
			this.last = now;
			this.tries.set(next.media, (this.tries.get(next.media) ?? 0) + 1);
			this.pending = {
				media: next.media,
				at: now,
				asked: false
			};
			next.control.click();
			this.look(250);
		}
		look(ms = 0) {
			if (this.timer !== null) return;
			this.timer = this.d.win.setTimeout(() => {
				this.timer = null;
				this.tick();
			}, ms);
		}
		waiting(thread) {
			return this.left(thread) > 0;
		}
		left(thread) {
			return Array.from(this.d.wanted(thread)).filter((m) => (this.tries.get(m) ?? 0) < TRIES).length;
		}
		async readAll(thread, sleep, step) {
			const of = this.left(thread);
			const start = this.d.spot();
			if (!of || !start || start.thread !== thread || !this.d.allowed()) return;
			const el = start.scroller;
			const was = el.scrollTop;
			const end = this.now() + voiceTiming.allMs;
			try {
				let at = 0;
				let pulled = 0;
				el.scrollTop = at;
				await sleep(voiceTiming.drawMs);
				while (this.now() < end) {
					const left = this.left(thread);
					step(of - left, of);
					if (!left && !this.pending || this.d.spot()?.thread !== thread || !this.d.allowed()) return;
					if (this.d.win.document.visibilityState === "hidden") return;
					if (!this.pending && this.windowOpen()) return;
					if (this.pending || this.due().length) {
						this.look();
						await sleep(Math.min(250, voiceTiming.drawMs));
						continue;
					}
					if (pulled < 5 && Math.abs(el.scrollTop) < Math.abs(at) - el.clientHeight * .25) pulled++;
					else {
						if (Math.abs(at) + el.clientHeight >= el.scrollHeight - 2) return;
						pulled = 0;
						at = Math.max(el.clientHeight - el.scrollHeight, at - Math.max(200, el.clientHeight * .7));
					}
					el.scrollTop = at;
					await sleep(voiceTiming.drawMs);
				}
			} finally {
				el.scrollTop = was;
			}
		}
		more(thread) {
			if (this.d.win.document.visibilityState === "hidden" || this.d.spot()?.thread !== thread) return false;
			return this.pending !== null || !this.windowOpen() && this.due().length > 0;
		}
		coming(thread, media) {
			if (!media.length || this.d.win.document.visibilityState === "hidden") return false;
			if (this.d.spot()?.thread !== thread) return false;
			const due = new Set(this.due().map((n) => n.media));
			const now = this.now();
			return media.some((m) => {
				if (this.pending?.media !== m && !due.has(m)) return false;
				const from = this.since.get(m) ?? now;
				this.since.set(m, from);
				return now - from < voiceTiming.holdMs;
			});
		}
	};
	var ENDS = 10;
	var ENDS_SEP = "␞";
	var liveTiming = { settleMs: 1200 };
	var WHEN = String.raw`(just now|now|today|yesterday|\d+\s*[a-z]+(\s+ago)?|[a-z]+day|\d{1,2}:\d{2}(\s*[ap]m)?)`;
	var STATUS = new RegExp(String.raw`^((seen|sent|delivered|opened|read)(\s+${WHEN})?|sending|typing|active(\s+${WHEN})?)[.…]*$`, "i");
	function paneReading(pane) {
		const voices = new Map(voiceNotes(pane).map((v) => [v.column, `voice:${v.media}`]));
		const tail = [];
		const head = [];
		const piece = (n) => {
			if (n.nodeType === 3) {
				const t = (n.nodeValue ?? "").replace(/\s+/g, " ").trim();
				return t && !STATUS.test(t) ? t.slice(0, 80) : null;
			}
			if (n.nodeType !== 1) return null;
			const voice = voices.get(n);
			if (voice) return voice;
			const tag = n.tagName;
			if (tag === "IMG") {
				const src = n.getAttribute("src") ?? "";
				return src ? `img:${src.replace(/[?#].*$/, "").slice(-48)}` : null;
			}
			return tag === "VIDEO" || tag === "AUDIO" ? tag.toLowerCase() : null;
		};
		const stack = [pane];
		let seen = 0;
		while (stack.length && tail.length < ENDS && seen++ < 2e4) {
			const n = stack.pop();
			const p = piece(n);
			if (p) tail.push(p);
			else if (n.nodeType === 1) for (const c of Array.from(n.childNodes)) stack.push(c);
		}
		const front = [pane];
		seen = 0;
		while (front.length && head.length < ENDS && seen++ < 2e4) {
			const n = front.pop();
			const p = piece(n);
			if (p) head.push(p);
			else if (n.nodeType === 1) for (const c of Array.from(n.childNodes).reverse()) front.push(c);
		}
		return tail.length || head.length ? `${head.join("␟")}${ENDS_SEP}${tail.join("␟")}` : "";
	}
	function movedDuring(start, end, olderLoaded) {
		if (!start || !end || start === end) return false;
		const [h1, t1] = start.split(ENDS_SEP);
		const [h2, t2] = end.split(ENDS_SEP);
		return Number(h1 !== h2) + Number(t1 !== t2) === 2 || !olderLoaded;
	}
	function atNewest(pane, reverse) {
		if (reverse) return Math.abs(pane.scrollTop) < 60;
		return pane.scrollTop + pane.clientHeight >= pane.scrollHeight - 60;
	}
	var LiveChat = class {
		now;
		thread = null;
		load = "";
		pages = -1;
		base = null;
		candidate = null;
		differs = false;
		carried = false;
		left = new Map();
		constructor(now = () => Date.now()) {
			this.now = now;
		}
		tick(thread, load, pages, reading) {
			const before = this.state(thread);
			if (thread !== this.thread || load !== this.load) {
				if (this.thread !== null && (this.carried || this.differs)) this.left.set(this.thread, this.load);
				this.thread = thread;
				this.load = load;
				this.pages = pages;
				this.start();
				this.carried = this.left.get(thread) === load;
				if (!this.carried) this.left.delete(thread);
			} else if (pages !== this.pages) {
				this.pages = pages;
				this.carried = this.carried || this.differs;
				this.start();
			}
			if (reading) {
				if (this.base !== null) this.differs = reading !== this.base;
				else if (this.candidate?.reading !== reading) this.candidate = {
					reading,
					at: this.now()
				};
				else if (this.now() - this.candidate.at >= liveTiming.settleMs) {
					this.base = reading;
					this.candidate = null;
				}
			}
			return this.state(thread) !== before;
		}
		start() {
			this.base = null;
			this.candidate = null;
			this.differs = false;
		}
		synced(thread) {
			this.left.delete(thread);
			if (thread !== this.thread) return;
			this.start();
			this.carried = false;
		}
		flag(thread, load) {
			this.left.set(thread, load);
			if (thread !== this.thread || load !== this.load) return;
			this.start();
			this.carried = true;
		}
		state(thread) {
			if (thread !== this.thread) return "unknown";
			if (this.carried || this.differs) return "changed";
			return this.base === null ? "unknown" : "same";
		}
	};
	function freshAfter(messages, last, lastAt) {
		const at = messages.findIndex((m) => m.id === last);
		return {
			fresh: at >= 0 ? messages.slice(at + 1) : lastAt !== null ? messages.filter((m) => m.at !== null && Date.parse(m.at) > lastAt) : messages,
			held: at >= 0
		};
	}
	function newSince(th, last, lastAt = null, synced = false) {
		if (!th?.detailAt || !last && !synced) return null;
		const messages = messagesOf(th);
		if (!last) return {
			n: messages.length,
			more: messages.length > 0 && (th.gap || th.older !== false),
			hers: messages.some((m) => m.from === "her")
		};
		if (!messages.length) return null;
		const { fresh, held } = freshAfter(messages, last, lastAt);
		return {
			n: fresh.length,
			more: !held && fresh.length === messages.length || th.gap && fresh.length > 0,
			hers: fresh.some((m) => m.from === "her")
		};
	}
	function control(doc, label) {
		for (const el of doc.querySelectorAll(`[aria-label="${label}"]`)) {
			const b = el.closest("button, [role=\"button\"]");
			if (b && b.getClientRects().length > 0 && !b.closest("[aria-hidden=\"true\"]")) return b;
		}
		return null;
	}
	var NOT_PAUSED = {
		hold() {},
		play() {},
		leave() {}
	};
	function pauseStory(win) {
		let at = null;
		const press = () => {
			const pause = control(win.document, "Pause");
			if (!pause || !win.location.pathname.startsWith("/stories/")) return;
			at = win.location.pathname;
			pause.click();
		};
		press();
		if (at === null) return NOT_PAUSED;
		const doc = win.document;
		let timer = win.setInterval(() => {
			if (control(doc, "Play")) win.clearInterval(timer);
			else press();
		}, 250);
		const over = () => {
			win.clearInterval(timer);
			at = null;
		};
		return {
			leave: over,
			hold() {
				win.clearInterval(timer);
				timer = win.setInterval(() => {
					if (!control(doc, "Play")) over();
				}, 250);
			},
			play() {
				if (doc.hidden) return doc.addEventListener("visibilitychange", () => this.play(), { once: true });
				const typing = doc.activeElement?.matches("textarea, input, [contenteditable=\"true\"]");
				if (win.location.pathname === at && !typing) control(doc, "Play")?.click();
				over();
			}
		};
	}
	var instagram_exports = __exportAll({
		VOICE_KEY: () => VOICE_KEY,
		ago: () => ago,
		start: () => start$1,
		storyTiming: () => storyTiming,
		timing: () => timing$1
	});
	var LOAD_GRACE_MS = 6e3;
	var MORE_POSTS_WAIT_MS = 5e3;
	var PROFILE_SHARE = .9;
	var syncedKey = (threadId) => `ig.chatSynced.${threadId}`;
	var whoKey = (threadId) => `ig.chatWho.${threadId}`;
	var lastKey = (threadId) => `ig.chatLast.${threadId}`;
	var lastAtKey = (threadId) => `ig.chatLastAt.${threadId}`;
	var addedKey = (origin, handle) => `ig.inRizzBot.${origin}.${handle.toLowerCase()}`;
	var chatOfKey = (herId) => `ig.chatOf.${herId}`;
	var VOICE_KEY = "ig.voiceWords";
	var VOICE_OFF = "ig.voiceOff";
	var VOICE_OFF_MS = 864e5;
	var VOICE_REFUSED = "ig.voiceRefused";
	var voiceDoneKey = (threadId) => `ig.voiceDone.${threadId}`;
	var SYNC_ON_LOAD = "ig.syncOnLoad";
	var FRESH_MS = 15e3;
	var CHAT_LOAD_MS = 2e4;
	var KEEP_OPEN = "Keep this tab open until it finishes.";
	var timing$1 = {
		watchMs: 1500,
		noteMs: 5e3,
		settleMs: 500,
		settleMaxMs: 2500,
		autoMs: 1200,
		autoRetryMs: 3e4,
		lockMs: 250
	};
	var storyTiming = {
		lookMs: 250,
		giveUpMs: 24e4
	};
	function start$1(host, win) {
		const capture = new ProfileCapture();
		const panel = new Panel(win.document);
		panel.setPlacement(() => {
			if (storyFromPath(win.location.pathname)) return {
				kind: "fixed",
				top: "20px",
				right: "56px"
			};
			if (threadFromPath(win.location.pathname)) {
				const call = win.document.querySelector("svg[aria-label=\"Audio call\"]")?.closest("[role=\"button\"]");
				if (call?.parentElement) return {
					kind: "before",
					node: call
				};
			}
			return { kind: "fixed" };
		});
		let held = false;
		const hand = new Hand(win);
		const drafts = new DraftsWatch(() => createApi(host), () => refresh(), () => hand.gap());
		const dropdown = new DraftsDrop({
			doc: win.document,
			watch: drafts,
			onChange: () => refresh()
		});
		function draftsPill(key, who, extra) {
			onBadge = {
				key,
				who
			};
			drafts.refresh(key, who);
			const p = dropdown.pill(key, who, createApi(host).origin, extra);
			return p?.kind === "pill" ? {
				...p,
				...drafts.get(key)?.job ? { busy: true } : {}
			} : null;
		}
		let onBadge = null;
		const storyRuns = new Map();
		const storyClock = new MeterClock(win, () => refresh());
		const live = new LiveChat();
		let pane = null;
		let paneSought = 0;
		let menuOpen = null;
		const notes = new Map();
		let profileSince = Date.now();
		let refreshTimer = null;
		const dm = new DmCapture();
		const owners = new MediaOwners();
		let ui = null;
		const { pageFetch } = installHooks$1(win, (_url, json) => {
			if (owners.note(json) && !held && storyFromPath(win.location.pathname)) scheduleRefresh();
			if (dm.ingest(json)) {
				noteChats();
				scheduleAuto();
				voice.look(300);
				scheduleRefresh();
			}
			if (capture.ingest(json) && !held) scheduleRefresh();
		}, {
			onSent: (m) => {
				dm.noteSent({
					thread: m.thread,
					on: threadFromPath(m.path),
					text: m.text,
					id: m.id,
					askedAt: m.askedAt
				});
				scheduleRefresh();
			},
			onAsked: (m) => dm.noteAsked({
				thread: m.thread,
				on: threadFromPath(m.path),
				text: m.text,
				askedAt: m.askedAt
			}),
			onLive: (record) => {
				if (!dm.live(record)) return;
				scheduleAuto();
				scheduleRefresh();
				voice.look(300);
			},
			onHearing: (media) => voice.asked(media),
			onHeard: ({ media, words }) => {
				if (words !== null) {
					for (const k of [VOICE_OFF, VOICE_REFUSED]) if (host.get(k, null) !== null) host.del(k);
					const note = dm.noteHeard(media, words);
					if (note && !words) voiceDone(note.th.key, [note.id]);
				}
				voice.answered(media, words !== null);
				scheduleRefresh();
			}
		});
		const voiceDoneOf = (id) => {
			const v = host.get(voiceDoneKey(id), []);
			return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
		};
		function voiceDone(id, ids) {
			if (ids.length) host.set(voiceDoneKey(id), [...new Set([...voiceDoneOf(id), ...ids])].slice(-300));
		}
		function unheard(th, ids) {
			const done = new Set(voiceDoneOf(th.key));
			const out = [];
			for (const id of ids) {
				const media = th.heard.has(id) || done.has(id) ? null : voiceIdOf(th.nodes.get(id));
				if (media) out.push(media);
			}
			return out;
		}
		let voicePass = null;
		const voice = new VoiceReader({
			win,
			spot: () => {
				const open = threadFromPath(win.location.pathname);
				if (!open || !createApi(host).connected()) return null;
				const pass = voicePass?.key === keyOf(open) ? voicePass : null;
				const girl = cardRunning ? null : girlOf(open);
				const her = pass ?? (girl?.synced ? girl : null);
				if (!her) return null;
				const p = chatParts$1(win.document, win);
				return p?.log && p.scroller && p.owner === her.username.toLowerCase() ? {
					thread: keyOf(open),
					list: p.log,
					scroller: p.scroller
				} : null;
			},
			wanted: (id) => {
				const th = dm.thread(id);
				return new Set(th ? unheard(th, th.nodes.keys()) : []);
			},
			allowed: () => {
				if (!host.get("ig.voiceWords", VOICE_BY_ITSELF)) return false;
				const until = host.get(VOICE_OFF, null);
				return typeof until !== "number" || Date.now() >= until;
			},
			nothing: () => {
				if (host.get(VOICE_REFUSED, null) === null) return host.set(VOICE_REFUSED, true);
				host.del(VOICE_REFUSED);
				host.set(VOICE_OFF, Date.now() + VOICE_OFF_MS);
			},
			settled: () => scheduleAuto(0)
		});
		function noteChats() {
			const th = dm.thread(threadFromPath(win.location.pathname));
			if (!th?.her || th.group) return;
			if (host.get(chatOfKey(th.her.id), null) !== th.key) host.set(chatOfKey(th.her.id), th.key);
		}
		const readHighlights = createReadHighlights(pageFetch, () => ({
			...pageKeys(win.document),
			cookie: win.document.cookie,
			wwwClaim: safe(() => win.sessionStorage.getItem("www-claim-v2"))
		}));
		const sleep = (ms) => new Promise((r) => win.setTimeout(r, ms));
		async function loadMorePosts() {
			const y = win.scrollY;
			const before = capture.version;
			const end = Date.now() + MORE_POSTS_WAIT_MS;
			while (capture.version === before && Date.now() < end) {
				win.scrollTo(0, win.document.documentElement.scrollHeight);
				await sleep(400);
			}
			await sleep(600);
			win.scrollTo(0, y);
		}
		const inRizzBot = new Map();
		const asking = new Set();
		function lookup(user) {
			const key = user.username.toLowerCase();
			if (inRizzBot.has(key) || asking.has(key)) return;
			asking.add(key);
			const q = `ig_id=${encodeURIComponent(user.id)}&username=${encodeURIComponent(key)}`;
			const api = createApi(host);
			const origin = api.origin;
			api.call("GET", `/api/girls/instagram-chat?${q}`, void 0, 8e3).then((r) => {
				if (typeof r.slug !== "string" || typeof r.name !== "string") throw new Error("not an answer");
				const girl = {
					slug: r.slug,
					name: r.name,
					...r.placeholder ? { unfinished: true } : {},
					...r.importing ? { importing: true } : {}
				};
				inRizzBot.set(key, girl);
				host.set(addedKey(origin, key), girl);
				if (girl.importing) imports.set(key, {
					user,
					from: drafts.moment()
				});
			}).catch((e) => {
				const gone = e instanceof ApiError && e.status === 404;
				if (gone) host.del(addedKey(origin, key));
				const last = gone ? null : knownGirl(key) ?? null;
				inRizzBot.set(key, last);
				if (last?.importing) imports.set(key, {
					user,
					from: drafts.moment()
				});
			}).finally(() => {
				asking.delete(key);
				refresh();
			});
		}
		function knownGirl(handle) {
			const key = handle.toLowerCase();
			const now = inRizzBot.get(key);
			if (now !== void 0) return now;
			return host.get(addedKey(createApi(host).origin, key), null) ?? void 0;
		}
		function knownAdded(handle, girl) {
			inRizzBot.set(handle.toLowerCase(), girl);
			host.set(addedKey(createApi(host).origin, handle), girl);
		}
		const imports = new Map();
		function lookAtImports() {
			for (const [key, imp] of imports) {
				const k = `u:${key}`;
				const a = drafts.get(k);
				const asked = a ? drafts.askedAt(a) : null;
				if (!a || asked === null || asked < imp.from || a.job?.look === "import" || drafts.expected(k)) continue;
				imports.delete(key);
				inRizzBot.delete(key);
				lookup(imp.user);
				imp.ended?.();
			}
		}
		function scheduleRefresh() {
			if (refreshTimer !== null) return;
			refreshTimer = win.setTimeout(() => {
				refreshTimer = null;
				refresh();
			}, 150);
		}
		function idle() {
			onBadge = null;
			const threadId = threadFromPath(win.location.pathname);
			const username = profileFromPath(win.location.pathname);
			const story = storyFromPath(win.location.pathname);
			if (story && !threadId && !username) {
				if (!createApi(host).connected()) return {
					kind: "pill",
					label: "Connect RizzBot",
					onClick: () => openConnect(host, win.navigator.userAgent)
				};
				return storyPill(story);
			}
			if (!username && !threadId) return { kind: "hidden" };
			if (!createApi(host).connected()) return {
				kind: "pill",
				label: "Connect RizzBot",
				onClick: () => openConnect(host, win.navigator.userAgent)
			};
			if (threadId) return chatPill(threadId);
			if (!username) return { kind: "hidden" };
			const snap = capture.snapshot(username);
			if (!snap) {
				if (Date.now() - profileSince < LOAD_GRACE_MS) return {
					kind: "pill",
					label: "Reading her profile",
					busy: true
				};
				return {
					kind: "pill",
					label: "Reload to import",
					onClick: () => win.location.reload()
				};
			}
			const key = snap.user.username.toLowerCase();
			if (inRizzBot.get(key) === void 0) lookup(snap.user);
			const girl = knownGirl(key);
			if (girl === void 0) return {
				kind: "pill",
				label: "Checking RizzBot",
				busy: true
			};
			if (!girl) return {
				kind: "pill",
				label: `Add @${snap.user.username} to RizzBot`,
				onClick: () => ask(username)
			};
			const k = `u:${key}`;
			const importing = !!girl.importing;
			const pill = draftsPill(k, {
				ig_id: snap.user.id,
				ig_user: key
			}, importing ? null : {
				label: "Update",
				onClick: () => void run(username, girl.name, null)
			});
			const answer = drafts.get(k);
			const job = answer?.job ?? null;
			const writing = drafts.drafting(k);
			if (pill && !writing) return importing ? {
				...pill,
				busy: true
			} : pill;
			if (importing || writing || job) {
				const say = job?.stage ?? (importing ? girl.unfinished ? `Adding @${snap.user.username}` : `Updating ${girl.name}` : writing ? "Writing your drafts" : "Working on her");
				if (pill) return {
					...pill,
					label: say,
					count: void 0,
					busy: true
				};
				const slug = answer?.girl?.slug ?? girl.slug;
				return {
					kind: "pill",
					label: say,
					busy: true,
					title: "RizzBot is working on her. Press to open her there.",
					onClick: () => host.openTab(girlUrl$1(createApi(host).origin, slug))
				};
			}
			if (girl.unfinished) return {
				kind: "pill",
				label: `Finish adding @${snap.user.username}`,
				onClick: () => ask(username)
			};
			return {
				kind: "pill",
				ok: true,
				label: `${girl.name} is in RizzBot`,
				onClick: () => showAdded(username, girl)
			};
		}
		function behind(threadId) {
			return behindOf(newsOf(dm.thread(threadId)), live.state(threadFromPath(win.location.pathname) ?? threadId));
		}
		function lastOf(threadId) {
			const last = host.get(lastKey(threadId), null);
			const id = typeof last === "string" ? last : null;
			const at = host.get(lastAtKey(threadId), null);
			return {
				id,
				at: id && at?.id === id && typeof at.at === "number" ? at.at : null
			};
		}
		function noteLast(threadId, id, at) {
			const was = lastOf(threadId);
			if (was.id !== id && was.at !== null && at !== null && at < was.at) return;
			host.set(lastKey(threadId), id);
			if (at === null) host.del(lastAtKey(threadId));
			else host.set(lastAtKey(threadId), {
				id,
				at
			});
		}
		function girlOf(threadId) {
			const id = keyOf(threadId);
			const th = dm.thread(id);
			const who = host.get(whoKey(id), null);
			if (who && typeof who.id === "string" && typeof who.username === "string") {
				const read = drafts.get(`t:${id}`)?.girl;
				const known = knownGirl(who.username);
				const username = th?.her && !th.group && th.her.id === who.id ? th.her.username : who.username;
				return {
					id: who.id,
					username,
					slug: who.slug ?? read?.slug ?? known?.slug ?? null,
					name: read?.name ?? known?.name ?? `@${username}`,
					synced: typeof host.get(syncedKey(id), null) === "number"
				};
			}
			if (!th?.her || th.group) return null;
			const girl = knownGirl(th.her.username);
			if (!girl || girl.unfinished && !girl.importing) return null;
			return {
				id: th.her.id,
				username: th.her.username,
				slug: girl.slug,
				name: girl.name,
				synced: false
			};
		}
		const heldKey = (id) => `ig.chatHeld.${id}`;
		const parkedOf = (id) => {
			const v = host.get(heldKey(id), null);
			if (!v || typeof v !== "object" || !v.state || typeof v.state.kind !== "string") return null;
			return v.state.kind === "update" && v.version !== host.version ? null : v;
		};
		const lockKey = (id) => `ig.chatLock.${id}`;
		const LOCK_MS = 9e4;
		const TAB = Math.random().toString(36).slice(2);
		const lockOf = (id) => host.get(lockKey(id), null);
		const heldElsewhere = (id) => {
			const lock = lockOf(id);
			return !!lock && lock.tab !== TAB && typeof lock.at === "number" && Date.now() - lock.at < LOCK_MS;
		};
		const myLocks = new Set();
		const takeLock = (id) => {
			host.set(lockKey(id), {
				at: Date.now(),
				tab: TAB
			});
			myLocks.add(id);
		};
		const dropLock = (id) => {
			myLocks.delete(id);
			if (lockOf(id)?.tab === TAB) host.del(lockKey(id));
		};
		win.addEventListener("pagehide", () => {
			for (const id of [...myLocks]) dropLock(id);
		});
		const autoBusy = new Set();
		let autoTimer = null;
		let autoAt = 0;
		let autoRunning = false;
		let autoAgain = false;
		let cardSync = null;
		let cardRunning = null;
		const keyOf = (id) => dm.thread(id)?.key ?? id;
		const newestOf = (th) => {
			const all = th ? messagesOf(th) : [];
			return all[all.length - 1]?.id ?? null;
		};
		const newsOf = (th) => {
			if (!th) return null;
			const last = lastOf(th.key);
			const synced = typeof host.get(syncedKey(th.key), null) === "number" && !!host.get(whoKey(th.key), null);
			return newSince(th, last.id, last.at, synced);
		};
		const timeOf = (iso) => {
			const t = iso ? Date.parse(iso) : NaN;
			return Number.isNaN(t) ? null : t;
		};
		const screenSynced = (id) => {
			for (const a of dm.thread(id)?.aliases ?? [id]) live.synced(a);
		};
		const draftsKey = (id) => {
			const open = threadFromPath(win.location.pathname);
			return `t:${open && keyOf(open) === id ? open : id}`;
		};
		const loadPending = () => {
			const v = host.get(SYNC_ON_LOAD, null);
			return !!v && typeof v.at === "number" && Date.now() - v.at < 6e4;
		};
		function autoDueFor(th, self = false) {
			if (th.group || !th.her || th.gap || !th.detailAt || !self && autoBusy.has(th.key) || cardSync === th.key || loadPending()) return false;
			const who = host.get(whoKey(th.key), null);
			if (typeof host.get(syncedKey(th.key), null) !== "number" || !who) return false;
			if (who.id !== th.her.id) return false;
			if (th.heard.size) for (const id of voiceDoneOf(th.key)) th.heard.delete(id);
			if (!newsOf(th)?.n && (!th.heard.size || !messagesOf(th).some(saysWords) || voice.more(th.key))) return false;
			if (hearing(th)) return false;
			const p = parkedOf(th.key);
			if (p && p.newest === newestOf(th)) {
				if (p.retryAt > 0) return Date.now() >= p.retryAt;
				return p.state.kind === "stuck" && messagesOf(th).length > (p.held ?? 0);
			}
			return true;
		}
		function hearing(th) {
			const last = lastOf(th.key);
			return voice.coming(th.key, unheard(th, freshAfter(messagesOf(th), last.id, last.at).fresh.map((m) => m.id)));
		}
		const autoDue = () => createApi(host).connected() ? dm.all().filter((th) => autoDueFor(th)) : [];
		function scheduleAuto(delay = timing$1.autoMs) {
			const at = Date.now() + delay;
			if (autoTimer !== null) {
				if (at >= autoAt) return;
				win.clearTimeout(autoTimer);
			}
			autoAt = at;
			autoTimer = win.setTimeout(() => {
				autoTimer = null;
				runAuto();
			}, delay);
		}
		async function runAuto() {
			if (autoRunning) {
				autoAgain = true;
				return;
			}
			autoRunning = true;
			try {
				do {
					autoAgain = false;
					for (const th of autoDue()) {
						if (!autoDueFor(th)) continue;
						try {
							await autoSync(th.key);
						} catch {}
					}
				} while (autoAgain);
			} finally {
				autoRunning = false;
			}
			if (autoDue().length || dm.all().some((th) => typeof host.get(syncedKey(th.key), null) === "number" && hearing(th))) scheduleAuto();
			armRetry();
		}
		let retryTimer = null;
		function armRetry() {
			const now = Date.now();
			let at = Infinity;
			for (const th of dm.all()) {
				const p = parkedOf(th.key);
				if (p && p.retryAt > now) at = Math.min(at, p.retryAt);
			}
			if (retryTimer !== null) win.clearTimeout(retryTimer);
			retryTimer = null;
			if (at === Infinity) return;
			retryTimer = win.setTimeout(() => {
				retryTimer = null;
				scheduleAuto(0);
			}, at - now + 50);
		}
		const idsIn = (chat) => chat.messages.map((m) => m.id);
		function noteSaved(urlId, chat, answer) {
			host.set(syncedKey(urlId), Date.now());
			const newest = chat.messages[chat.messages.length - 1];
			if (newest) noteLast(urlId, newest.id, timeOf(newest.at));
			else {
				host.del(lastKey(urlId));
				host.del(lastAtKey(urlId));
			}
			const said = chat.messages.filter(saysWords).map((m) => m.id);
			voiceDone(urlId, said);
			for (const id of said) dm.thread(urlId)?.heard.delete(id);
			host.set(whoKey(urlId), {
				id: chat.her.id,
				username: chat.her.username,
				slug: answer.slug
			});
			const asked = {
				ig_id: chat.her.id,
				ig_user: chat.her.username
			};
			const k = draftsKey(urlId);
			if (answer.added > 0) {
				drafts.forget(k, asked, newest?.from === "her");
				for (const a of dm.thread(urlId)?.aliases ?? [urlId]) if (`t:${a}` !== k && drafts.get(`t:${a}`)) drafts.forget(`t:${a}`, asked, newest?.from === "her");
			}
			const byName = `u:${chat.her.username.toLowerCase()}`;
			if (drafts.get(byName)) drafts.refresh(byName, asked, true);
			if (answer.drafting) drafts.expect(k, asked);
			else drafts.refresh(k, asked, true);
			host.del(heldKey(urlId));
			for (const a of dm.thread(urlId)?.aliases ?? [urlId]) ui?.synced(a, idsIn(chat));
		}
		function park(urlId, state, newest, retry = false, until = null) {
			const was = parkedOf(urlId);
			const tries = retry ? was && was.newest === newest && was.retryAt > 0 ? was.tries + 1 : 0 : 0;
			const wait = until ? Math.max(Date.parse(until) - Date.now(), timing$1.autoRetryMs) : Math.min(timing$1.autoRetryMs * 2 ** tries, 6e5);
			const th = dm.thread(urlId);
			const held = th ? messagesOf(th).length : 0;
			host.set(heldKey(urlId), {
				state,
				newest,
				retryAt: retry ? Date.now() + wait : 0,
				tries,
				version: host.version,
				held
			});
			if (retry) armRetry();
		}
		const notHers = (e) => e instanceof ApiError && e.status === 404 && e.body?.needs_profile === true;
		function untie(urlId) {
			for (const k of [
				whoKey(urlId),
				syncedKey(urlId),
				lastKey(urlId),
				lastAtKey(urlId),
				heldKey(urlId),
				voiceDoneKey(urlId)
			]) host.del(k);
			return "gone";
		}
		const waitingOf = (a) => a.kind === "pending" || a.kind === "slot_taken" ? {
			kind: "review",
			slug: a.slug
		} : a.kind === "update_connect" ? { kind: "update" } : null;
		async function autoSync(urlId, pressed = false) {
			if (autoBusy.has(urlId) || cardRunning === urlId || heldElsewhere(urlId)) return "busy";
			autoBusy.add(urlId);
			const api = createApi(host);
			let newest = null;
			const parked = (state, retry = false) => {
				park(urlId, state, newest, retry);
				return state.kind === "stuck" ? "stuck" : "waiting";
			};
			const down = (e) => e instanceof ApiError && (e.status === 0 || e.status >= 500 || e.status === 429 || e.status === 409 && !answerOf(e.status, e.body) && e.body?.gap !== true);
			try {
				takeLock(urlId);
				refresh();
				await sleep(timing$1.lockMs * (1 + Math.random()));
				const th = dm.thread(urlId);
				if (lockOf(urlId)?.tab !== TAB || !pressed && !(th && autoDueFor(th, true))) return "busy";
				newest = newestOf(th);
				if (th?.gap) return "stuck";
				let copy = null;
				let read;
				try {
					read = await collectFromPage({
						thread: () => dm.thread(urlId),
						scrollUp: () => false,
						sleep,
						progress: () => {},
						markFor: async (her) => {
							const q = `ig_id=${encodeURIComponent(her.id)}&username=${encodeURIComponent(her.username)}`;
							copy = (await api.call("GET", `/api/girls/instagram-chat?${q}`, void 0, 2e4)).mark ?? null;
							return copy;
						}
					});
				} catch (e) {
					if (notHers(e)) return untie(urlId);
					return parked({ kind: "stuck" }, down(e));
				}
				const mark = copy;
				const whole = !mark && !lastOf(urlId).id && !read.truncated;
				if (!whole && !read.reached) return parked({ kind: "stuck" });
				if (whole && pressed && voice.waiting(urlId)) return "stuck";
				const { truncated: _t, capped: _c, reached: _r, ...chat } = read;
				const top = chat.messages[chat.messages.length - 1];
				newest = top?.id ?? newest;
				const markAt = timeOf(mark?.at);
				const topAt = timeOf(top?.at);
				if (mark?.ig_id && markAt !== null && topAt !== null && markAt >= topAt && !chat.messages.some((m) => m.id === mark.ig_id || saysWords(m))) {
					noteLast(urlId, mark.ig_id, markAt);
					host.del(heldKey(urlId));
					if (newestOf(dm.thread(urlId)) === newest) screenSynced(urlId);
					return "saved";
				}
				let answer;
				try {
					answer = answerOf(200, await api.call("POST", "/api/girls/instagram-chat", {
						chat: {
							...chat,
							full: whole
						},
						...pressed ? {} : { auto: true }
					}, 6e4));
				} catch (e) {
					const refused = e instanceof ApiError ? answerOf(e.status, e.body) : null;
					const waits = refused ? waitingOf(refused) : null;
					if (waits) return parked(waits);
					if (notHers(e)) return untie(urlId);
					if (e instanceof ApiError && e.status === 402) {
						park(urlId, {
							kind: "full",
							sentence: e.message
						}, newest, true, fullMeterOf(e)?.resetsAt ?? null);
						const now = threadFromPath(win.location.pathname);
						if (pressed && !held && !!now && keyOf(now) === urlId) fullCard(e);
						return "full";
					}
					return parked({ kind: "stuck" }, down(e));
				}
				if (!answer) return parked({ kind: "stuck" });
				const waits = waitingOf(answer);
				if (waits) return parked(waits);
				if (answer.kind !== "saved") return parked({ kind: "stuck" });
				noteSaved(urlId, chat, answer);
				if (newestOf(dm.thread(urlId)) === newest) screenSynced(urlId);
				return "saved";
			} finally {
				autoBusy.delete(urlId);
				dropLock(urlId);
				refresh();
			}
		}
		function fullCard(e) {
			const plan = planLinkFor(e, createApi(host).origin);
			held = true;
			panel.show({
				kind: "card",
				icon: "warn",
				title: "Chat not synced",
				text: ["New photos or reels came in, and RizzBot can't look at them now.", e.message],
				...plan ? { link: plan } : {},
				onClose: release
			});
		}
		const reviewAsked = new Map();
		async function reviewLanded() {
			const urlId = threadFromPath(win.location.pathname);
			const id = urlId ? keyOf(urlId) : null;
			const p = id ? parkedOf(id) : null;
			const who = id ? host.get(whoKey(id), null) : null;
			if (!id || !p || p.state.kind !== "review" || !p.newest || !who || Date.now() - (reviewAsked.get(id) ?? 0) < 5e3) return;
			reviewAsked.set(id, Date.now());
			try {
				const q = `ig_id=${encodeURIComponent(who.id)}&username=${encodeURIComponent(who.username)}`;
				const r = await createApi(host).call("GET", `/api/girls/instagram-chat?${q}`, void 0, 2e4);
				if (r.mark?.ig_id !== p.newest) return;
				host.set(syncedKey(id), Date.now());
				noteLast(id, p.newest, timeOf(r.mark?.at));
				host.del(heldKey(id));
				if (newestOf(dm.thread(id)) === p.newest) screenSynced(id);
				drafts.refresh(draftsKey(id), {
					ig_id: who.id,
					ig_user: who.username
				}, true);
				refresh();
			} catch {}
		}
		function chatPill(urlId) {
			const origin = createApi(host).origin;
			const threadId = keyOf(urlId);
			const key = `t:${threadId}`;
			const sync = () => syncFromPage(threadId);
			const who = host.get(whoKey(threadId), null);
			const b = behind(threadId);
			const plain = (p) => {
				menuOpen = null;
				return p;
			};
			const slug = who?.slug ?? drafts.get(key)?.girl?.slug ?? null;
			const page = slug ? girlUrl$1(origin, slug) : null;
			const open = page ? { onClick: () => host.openTab(page) } : {};
			const note = notes.get(threadId);
			if (note && Date.now() < note.until && b.kind !== "new") return plain({
				kind: "pill",
				label: note.label,
				ok: note.ok,
				muted: note.muted,
				...page ? { title: "Press to open her in RizzBot" } : {},
				...open
			});
			if (typeof host.get(syncedKey(threadId), null) !== "number") return plain({
				kind: "pill",
				label: "Sync chat to RizzBot",
				onClick: sync
			});
			const th = dm.thread(threadId);
			const due = !!who && !!th && autoDueFor(th);
			if (due) scheduleAuto();
			const badge = autoBadge({
				auto: parkedOf(threadId)?.state ?? null,
				syncing: !!who && (autoBusy.has(threadId) || due || !!th && hearing(th)),
				behind: b
			});
			if (badge.act === "review") return plain({
				kind: "pill",
				label: badge.label,
				title: badge.title,
				...slug ? { onClick: () => host.openTab(girlUrl$1(origin, slug, true)) } : {}
			});
			if (badge.act === "none") return plain({
				kind: "pill",
				label: badge.label,
				title: badge.title,
				...badge.busy ? { busy: true } : {}
			});
			const menu = {
				open: menuOpen === threadId,
				onToggle: () => {
					menuOpen = menuOpen === threadId ? null : threadId;
					refresh();
				},
				onMain: sync,
				lines: [],
				actions: [{
					label: "Resync all",
					onClick: () => {
						menuOpen = null;
						syncFromPage(threadId, true);
					}
				}],
				openHref: page,
				onCopy: () => false,
				onClose: () => {
					menuOpen = null;
					refresh();
				}
			};
			return {
				kind: "pill",
				label: badge.label,
				title: badge.title,
				...badge.ok ? { ok: true } : {},
				drop: menu
			};
		}
		let voiceAsked = false;
		let voiceCard = null;
		let voiceThen = () => {};
		function askVoice() {
			if (host.get("ig.voiceWords", null) !== null) {
				if (voiceCard && panel.isShowing(voiceCard)) voiceThen();
				return;
			}
			if (VOICE_BY_ITSELF || voiceAsked || held || ui?.sending() || !voice.spotted()) return;
			const at = win.document.activeElement;
			if (at && (at.localName === "rizzbot-connect-inchat" || (at.getAttribute("contenteditable") === "true" ? at.textContent : at.value)?.trim())) return;
			held = true;
			voiceQuestion(() => {
				release();
				voice.look();
			});
		}
		function voiceQuestion(then) {
			voiceAsked = true;
			voiceThen = then;
			const answer = (yes) => {
				host.set(VOICE_KEY, yes);
				then();
			};
			voiceCard = {
				kind: "card",
				title: "Read voice notes for you?",
				text: ["RizzBot turns them into text, so your drafts know what was said. It presses View transcription for you."],
				buttons: [{
					label: "Yes, always",
					primary: true,
					onClick: () => answer(true)
				}, {
					label: "No",
					quiet: true,
					onClick: () => answer(false)
				}],
				onClose: then
			};
			panel.show(voiceCard);
		}
		function watchChat() {
			if (win.document.visibilityState === "hidden") return;
			const threadId = threadFromPath(win.location.pathname);
			if (!threadId) {
				if (onBadge) drafts.refresh(onBadge.key, onBadge.who);
				return lookAtImports();
			}
			if (girlOf(threadId)) ui?.draw();
			voice.look();
			askVoice();
			if (held) return;
			const th = dm.thread(threadId);
			if ((th?.detailAt ? live.tick(threadId, String(th.detailAt), th.pages, readingNow()) : false) || dm.version !== drawnVersion) {
				drawnVersion = dm.version;
				refresh();
			}
		}
		let drawnVersion = -1;
		function readingNow(search = false) {
			if (!pane?.isConnected && (search || Date.now() - paneSought > 5e3)) {
				paneSought = Date.now();
				pane = chatPane(win);
			}
			if (pane && !pane.isConnected) pane = null;
			if (!pane || !atNewest(pane, win.getComputedStyle(pane).flexDirection === "column-reverse")) return null;
			return paneReading(pane) || null;
		}
		async function settledReading() {
			let last = readingNow(true);
			if (!pane) return null;
			let since = Date.now();
			const end = since + timing$1.settleMaxMs;
			while (Date.now() < end) {
				await sleep(Math.min(250, timing$1.settleMs));
				const now = readingNow(true);
				if (now !== last) {
					last = now;
					since = Date.now();
				} else if (now && Date.now() - since >= timing$1.settleMs) return now;
				else if (!now && !pane) return null;
			}
			return null;
		}
		function storyOwner(p) {
			const idOf = (u) => capture.snapshot(u)?.user.id ?? null;
			if (p.kind === "story") return {
				id: idOf(p.user),
				username: p.user
			};
			const hit = p.kind === "post" ? capture.whoPosted({ code: p.code }) : capture.whoPosted({ highlight: p.highlight });
			if (hit) return {
				id: hit.user.id,
				username: hit.user.username.toLowerCase()
			};
			if (p.kind === "post" && p.user) return {
				id: idOf(p.user),
				username: p.user
			};
			const loaded = p.kind === "post" ? owners.post(p.code) : owners.highlight(p.highlight);
			if (loaded) return {
				id: loaded.id ?? idOf(loaded.username),
				username: loaded.username
			};
			const fromPage = ownerFromDom(win.document);
			return fromPage ? {
				id: idOf(fromPage.username),
				username: fromPage.username
			} : null;
		}
		function storyPill(p) {
			const noun = storyNoun(p);
			const who = storyOwner(p);
			if (!who) return {
				kind: "pill",
				label: `Open her ${noun} from her profile`,
				title: `RizzBot needs to know whose ${noun} this is`,
				disabled: true
			};
			const send = {
				kind: "pill",
				label: storyAction(p),
				title: `Draft replies to her ${noun} in RizzBot`,
				onClick: askStory
			};
			const r = storyRuns.get(who.username);
			if (!r) return send;
			const origin = createApi(host).origin;
			switch (r.phase) {
				case "sending": return {
					kind: "pill",
					label: "Sending",
					busy: true
				};
				case "waiting": {
					const slug = drafts.get(r.key)?.girl?.slug;
					return {
						kind: "pill",
						label: "Waiting for RizzBot",
						busy: true,
						title: "RizzBot is still working on her. Your picture goes by itself as soon as it is done.",
						...slug ? { onClick: () => host.openTab(girlUrl$1(origin, slug)) } : {}
					};
				}
				case "drafting": return {
					kind: "pill",
					label: "Drafting in RizzBot",
					busy: true,
					title: "RizzBot is drafting on her page. Press to open her there; this fills in by itself.",
					...r.slug ? { onClick: () => host.openTab(`${origin}/chats/${encodeURIComponent(r.slug)}`) } : {}
				};
				case "ready": return draftsPill(r.key, r.who, {
					label: storyAction(p),
					onClick: askStory
				}) ?? send;
				case "needs-profile": return {
					kind: "pill",
					label: `Add @${who.username} first`,
					title: `RizzBot needs her profile before it can reply to her ${noun}. Press to open it.`,
					onClick: () => host.openTab(`https://www.instagram.com/${encodeURIComponent(who.username)}/`)
				};
				case "slow": {
					drafts.refresh(r.key, r.who);
					const now = drafts.get(r.key)?.drafts;
					if (now && now.id !== r.before) {
						r.phase = "ready";
						return draftsPill(r.key, r.who, {
							label: storyAction(p),
							onClick: askStory
						}) ?? send;
					}
					return {
						kind: "pill",
						label: "Still drafting · open RizzBot",
						onClick: () => host.openTab(r.slug ? `${origin}/chats/${encodeURIComponent(r.slug)}` : origin)
					};
				}
				case "failed": return {
					kind: "pill",
					label: "Not sent · try again",
					title: r.why ?? "RizzBot could not take it",
					onClick: askStory
				};
				case "full": {
					const m = meterShown(r.full, void 0);
					storyClock.watch(m);
					if (!m) return send;
					const href = plansHref(origin, m);
					return {
						kind: "pill",
						label: m.sentence,
						muted: true,
						wrap: true,
						...href ? {
							title: "Press to see the plans in RizzBot",
							onClick: () => host.openTab(href)
						} : {}
					};
				}
			}
		}
		function videoCover(p, v) {
			const known = owners.cover(p, v.duration);
			if (known) return known;
			owners.notePage(win.document);
			return owners.cover(p, v.duration);
		}
		function askStory() {
			const p = storyFromPath(win.location.pathname);
			const who = p && storyOwner(p);
			if (!p || !who) return refresh();
			const el = framePicture(win.document);
			const video = el?.tagName === "VIDEO" ? el : null;
			const picture = el ? pictureOf(el, win.document, () => video ? videoCover(p, video) : null) : null;
			if (!el || !picture) {
				held = true;
				panel.show({
					kind: "card",
					icon: "warn",
					keep: true,
					title: video ? "RizzBot could not get a picture of this video" : "There is no picture on screen yet",
					text: [video ? "Take a screenshot of it and add it on her page in RizzBot." : `Let her ${storyNoun(p)} load, then press again.`],
					buttons: [{
						label: "OK",
						onClick: release
					}],
					onClose: release
				});
				return;
			}
			const caption = p.kind === "post" ? capture.whoPosted({ code: p.code })?.post?.caption?.replace(/\s+/g, " ").trim().slice(0, 300).replace(/[\uD800-\uDBFF]$/, "") || void 0 : void 0;
			const [width, height] = video ? [video.videoWidth, video.videoHeight] : [el.naturalWidth, el.naturalHeight];
			held = true;
			const paused = p.kind === "post" ? NOT_PAUSED : pauseStory(win);
			const close = () => {
				paused.play();
				release();
			};
			panel.show({
				kind: "card",
				keep: true,
				title: "RizzBot will use this picture for your drafts",
				chip: `@${who.username}`,
				...video && "url" in picture ? { text: ["The video gave no picture, so this is its cover."] } : {},
				pictures: [{
					src: "data" in picture ? picture.data : picture.url,
					width: width || 9,
					height: height || 16,
					...caption ? { caption } : {}
				}],
				buttons: [{
					label: "Write drafts",
					primary: true,
					onClick: () => {
						paused.hold();
						release();
						sendStory(p, who, picture, caption).then((landed) => landed ? paused.leave() : paused.play(), () => paused.play());
					}
				}, {
					label: "Cancel",
					quiet: true,
					onClick: close
				}],
				onClose: close
			});
		}
		async function sendStory(p, who, picture, caption) {
			const key = `u:${who.username}`;
			const ask = {
				ig_id: who.id,
				ig_user: who.username
			};
			const run = {
				phase: "sending",
				key,
				who: ask,
				before: drafts.get(key)?.drafts?.id ?? null
			};
			storyRuns.set(who.username, run);
			const mine = () => storyRuns.get(who.username) === run;
			refresh();
			const api = createApi(host);
			const until = Date.now() + storyTiming.giveUpMs;
			const readSince = (from) => {
				const a = drafts.get(key);
				const asked = a ? drafts.askedAt(a) : null;
				return a && asked !== null && asked > from ? a : null;
			};
			let failedBefore;
			for (let tries = 0;; tries++) {
				try {
					const was = await fetchDrafts(api, ask);
					run.before = was.drafts?.id ?? null;
					failedBefore = was.failed?.at;
				} catch {}
				if (!mine()) return false;
				try {
					const r = await api.call("POST", "/api/connect/story-reply", {
						ig_id: who.id ?? void 0,
						ig_user: who.username,
						kind: p.kind,
						image: picture,
						...caption ? { caption } : {}
					}, 6e4);
					if (!mine()) return false;
					run.slug = r.slug;
					run.phase = "drafting";
					break;
				} catch (e) {
					if (!mine()) return false;
					if (e instanceof ApiError && e.status === 409 && Date.now() < until) {
						run.phase = "waiting";
						const from = drafts.moment();
						drafts.refresh(key, ask, true);
						refresh();
						let now = null;
						do {
							await sleep(storyTiming.lookMs);
							if (!mine()) return false;
							now = readSince(from);
						} while (Date.now() < until && !(now?.girl && !now.job));
						if (tries) await sleep(tries * 1e3);
						continue;
					}
					const full = fullMeterOf(e);
					if (e instanceof ApiError && e.status === 404 && e.body?.needs_profile) run.phase = "needs-profile";
					else if (full) {
						run.phase = "full";
						run.full = full;
					} else {
						run.phase = "failed";
						run.why = e instanceof Error ? e.message : "RizzBot could not take it";
					}
					refresh();
					return false;
				}
			}
			const from = drafts.moment();
			drafts.expect(key, ask);
			refresh();
			const end = Date.now() + storyTiming.giveUpMs;
			while (mine() && Date.now() < end) {
				await sleep(storyTiming.lookMs);
				if (!mine()) return false;
				const a = readSince(from);
				if (!a) continue;
				if (a.drafts && a.drafts.id !== run.before) {
					run.phase = "ready";
					refresh();
					return true;
				}
				if (drafts.drafting(key)) continue;
				if (a.failed && a.failed.at !== failedBefore) {
					run.phase = "failed";
					run.why = a.failed.why;
				} else storyRuns.delete(who.username);
				refresh();
				return false;
			}
			if (mine()) {
				run.phase = "slow";
				refresh();
			}
			return false;
		}
		function showAdded(username, girl) {
			held = true;
			const api = createApi(host);
			panel.show({
				kind: "card",
				icon: "ok",
				title: `${girl.name} is in RizzBot`,
				text: ["Update her to bring in her newest posts and messages."],
				link: {
					label: "Open in RizzBot",
					icon: "open",
					first: true,
					href: `${api.origin}/chats/${encodeURIComponent(girl.slug)}`
				},
				buttons: [{
					label: "Update from Instagram",
					quiet: true,
					icon: "sync",
					onClick: () => void run(username, girl.name, null)
				}],
				onClose: release
			});
		}
		function refresh() {
			ui?.draw();
			lookAtImports();
			if (held) return;
			panel.render(idle());
		}
		let askingToConnect = false;
		function showConnect() {
			held = true;
			askingToConnect = true;
			panel.show({
				kind: "card",
				icon: "warn",
				title: "Connect RizzBot",
				text: ["One press links this browser to your RizzBot account. Then come back here."],
				buttons: [{
					label: "Connect",
					primary: true,
					icon: "link",
					onClick: () => openConnect(host, win.navigator.userAgent)
				}],
				onClose: () => {
					askingToConnect = false;
					release();
				}
			});
		}
		const release = () => {
			held = false;
			menuOpen = null;
			cardSync = null;
			cardRunning = null;
			refresh();
			scheduleAuto();
		};
		function ask(username) {
			const snap = capture.snapshot(username);
			if (!snap) return refresh();
			held = true;
			const suggested = suggestName(snap.user.fullName, snap.user.username);
			panel.show({
				kind: "card",
				title: `Add ${suggested || "@" + snap.user.username} to RizzBot`,
				text: ["RizzBot reads her profile and your chat with her."],
				input: {
					label: "Her name",
					value: suggested,
					placeholder: "Her name"
				},
				buttons: [{
					label: "Add to RizzBot",
					primary: true,
					icon: "plus",
					onClick: (name) => void run(username, name.trim(), null)
				}],
				onClose: release
			});
		}
		async function run(username, name, choice, ready) {
			held = true;
			const known = knownGirl(username);
			const updating = !!known && !known.unfinished && !choice;
			const title = `${updating ? "Updating" : "Adding"} ${name || "@" + username}`;
			const show = (step, value) => panel.show({
				kind: "card",
				title,
				text: [KEEP_OPEN],
				icon: "spin",
				progress: {
					value,
					step
				}
			});
			const api = createApi(host);
			let res;
			let got = ready;
			try {
				if (!got) {
					show("Reading her profile", .03);
					got = await collect(username, {
						capture,
						readHighlights,
						loadMorePosts,
						sleep,
						progress: (line, fraction) => show(line, (fraction ?? .1) * PROFILE_SHARE),
						scriptVersion: host.version
					});
				}
				show("Sending her profile", PROFILE_SHARE);
				try {
					res = await api.call("POST", "/api/girls/from-instagram", {
						payload: got.payload,
						...name ? { name } : {},
						...choice ?? {}
					}, 12e4);
				} catch (e) {
					const body = e instanceof ApiError && e.status === 409 ? e.body : null;
					const girls = readGirlRows(body?.girls);
					if (!body?.ask || !girls.length) throw e;
					const keep = got;
					const likely = readGirlRows(body.candidates);
					const her = keep.payload.user;
					const initialOf = (s) => (s.trim()[0] ?? "?").toUpperCase();
					const linkTo = (slug) => void run(username, name, { attach_to: slug }, keep);
					const asNew = () => void run(username, name, { new: true }, keep);
					const pictures = new Map();
					for (const c of likely) if (pictureOk(c.picture)) pictures.set(c.slug, c.picture);
					const question = () => {
						const c = likely[0];
						if (c) {
							const facts = [{
								value: String(c.messages ?? 0),
								label: `${c.messages === 1 ? "message" : "messages"}${c.platform ? ` on ${appName(c.platform)}` : ""}`
							}];
							if (typeof c.active === "number") facts.push({
								value: ago(c.active),
								label: "last change"
							});
							panel.show({
								kind: "card",
								title: `Is this ${c.name}?`,
								pair: {
									left: {
										picture: her.profilePic,
										initial: initialOf(her.username),
										name: her.username,
										sub: "Instagram"
									},
									right: {
										picture: pictures.get(c.slug) ?? null,
										initial: initialOf(c.name),
										name: c.name,
										sub: "in RizzBot"
									}
								},
								...c.reason ? { tag: c.reason.charAt(0).toUpperCase() + c.reason.slice(1) } : {},
								facts,
								buttons: [
									{
										label: `Yes, link to ${c.name}`,
										primary: true,
										icon: "link",
										onClick: () => linkTo(c.slug)
									},
									{
										label: "Someone else",
										onClick: list
									},
									{
										label: "No, add her as new",
										quiet: true,
										onClick: asNew
									}
								],
								onClose: release
							});
							return;
						}
						panel.show({
							kind: "card",
							title: "Is she in RizzBot already?",
							portrait: {
								picture: her.profilePic,
								initial: initialOf(her.username)
							},
							chip: her.username,
							text: ["Nobody here looks like her by name or photo."],
							buttons: [{
								label: "Yes, pick her from my girls",
								primary: true,
								icon: "link",
								onClick: list
							}, {
								label: "No, add her as new",
								icon: "plus",
								onClick: asNew
							}],
							onClose: release
						});
					};
					const list = () => panel.show({
						kind: "card",
						title: "Which girl is she?",
						chip: her.username,
						onBack: question,
						picker: girlPicker({
							api,
							girls,
							pictures,
							onPick: linkTo
						}),
						buttons: [{
							label: "She is not here, add her as new",
							quiet: true,
							onClick: asNew
						}],
						onClose: release
					});
					question();
					return;
				}
			} catch (e) {
				if (e instanceof NotConnectedError || e instanceof ApiError && e.status === 401) return showConnect();
				const message = e instanceof ApiError || e instanceof InstagramError || e instanceof NeedReloadError ? e.message : "Something went wrong. Reload her profile and try again.";
				const status = e instanceof ApiError ? e.status : 0;
				const buttons = e instanceof NeedReloadError ? [{
					label: "Reload",
					primary: true,
					icon: "retry",
					onClick: () => win.location.reload()
				}] : e instanceof InstagramError && e.kind !== "failed" ? [] : status === 402 ? [] : status === 413 ? [] : choice?.attach_to && offerNewGirl(status, e instanceof ApiError ? e.body : null) ? [{
					label: "Add her as a new girl",
					primary: true,
					icon: "plus",
					onClick: () => void run(username, name, { new: true }, got ?? ready)
				}] : [{
					label: "Try again",
					primary: true,
					icon: "retry",
					onClick: () => void run(username, name, choice, got ?? ready)
				}];
				const plan = planLinkFor(e, api.origin);
				panel.show({
					kind: "card",
					icon: "error",
					tone: "error",
					title: updating ? "Could not update her" : "Could not add her",
					text: [message],
					buttons,
					...plan ? { link: plan } : {},
					onClose: release
				});
				return;
			}
			const her = res.name || name || "her";
			const sent = got.payload;
			knownAdded(username, {
				slug: res.slug,
				name: res.name || name,
				...res.created ? { unfinished: true } : {},
				importing: true
			});
			const read = sent.highlights.filter((h) => h.items.length).length;
			const profileDetail = sent.access === "limited" ? "profile only" : [plural$1(sent.posts.length, "post"), read ? plural$1(read, "highlight") : ""].filter(Boolean).join(", ");
			const done = (chat) => {
				const user = {
					id: sent.user.id,
					username: sent.user.username
				};
				const k = `u:${user.username.toLowerCase()}`;
				const linked = choice?.attach_to && !res.created ? `Linked to ${her}. ` : "";
				const says = {
					running: linked ? "RizzBot is updating her now." : `RizzBot is ${res.created ? "importing" : "updating"} ${her} now.`,
					done: linked ? "RizzBot has updated her." : res.created ? `${her} is in RizzBot.` : `RizzBot has updated ${her}.`,
					over: ""
				};
				const card = (run) => ({
					kind: "card",
					tone: "ok",
					icon: "ok",
					title: "Upload complete",
					text: [
						`${linked}${says[run]}`.trim(),
						got?.note,
						chat.why
					].filter((t) => !!t),
					checklist: [
						{
							label: "Her profile",
							detail: profileDetail,
							state: "done"
						},
						{
							label: "Your chat",
							detail: chat.detail,
							state: chat.ok ? "done" : chat.skipped ? "skipped" : "failed"
						},
						...run === "running" ? [{
							label: res.created ? "Importing in RizzBot" : "Updating in RizzBot",
							state: "running"
						}] : [],
						...run === "done" ? [{
							label: res.created ? "Imported in RizzBot" : "Updated in RizzBot",
							state: "done"
						}] : []
					],
					...chat.open ? { buttons: [{
						label: "Open and sync your chat",
						primary: true,
						icon: "sync",
						onClick: () => openAndSync(chat.open)
					}] } : {},
					link: {
						label: "Open in RizzBot",
						icon: "open",
						muted: !!chat.open,
						href: girlUrl$1(api.origin, run === "done" && drafts.get(k)?.girl?.slug || res.slug)
					},
					onClose: release
				});
				const running = card("running");
				panel.show(running);
				const since = new Date(Date.now() - 6e5).toISOString();
				const ended = async () => {
					if (!panel.isShowing(running)) return;
					const end = await api.call("GET", `/api/connect/runs?since=${encodeURIComponent(since)}`, void 0, 15e3).then((r) => importEndOf(r.ended, res.slug), () => null);
					if (!panel.isShowing(running)) return;
					if (end !== "failed") return panel.show(card(end ?? "over"));
					panel.show({
						kind: "card",
						icon: "error",
						tone: "error",
						title: res.created ? "Could not add her" : "Could not update her",
						text: [`RizzBot could not finish ${res.created ? "importing" : "updating"} ${her}. Try again.`],
						buttons: [{
							label: "Try again",
							primary: true,
							icon: "retry",
							onClick: () => void run(username, name, null, got)
						}],
						onClose: release
					});
				};
				imports.set(user.username.toLowerCase(), {
					user,
					from: drafts.moment(),
					ended: () => void ended()
				});
				drafts.expect(k, {
					ig_id: user.id,
					ig_user: user.username.toLowerCase()
				});
			};
			const open = dm.threadOf(sent.user.id) ?? host.get(chatOfKey(sent.user.id), null);
			if (typeof open === "string" && /^\d{1,40}$/.test(open)) done({
				detail: "not synced yet",
				ok: false,
				skipped: true,
				open,
				why: "Your chat is synced from its own page."
			});
			else done({
				detail: "not synced yet",
				ok: false,
				skipped: true,
				why: "To add your chat, open it on Instagram and press Sync chat to RizzBot."
			});
		}
		function openAndSync(key) {
			host.set(SYNC_ON_LOAD, {
				key,
				full: false,
				at: Date.now()
			});
			win.location.assign(`/direct/t/${key}/`);
		}
		function syncFromPage(addressId, full = false, fromLoad = false, long = false) {
			const urlId = keyOf(addressId);
			menuOpen = null;
			notes.delete(urlId);
			const th = dm.thread(urlId);
			const onScreen = threadFromPath(win.location.pathname);
			const here = !!onScreen && keyOf(onScreen) === urlId;
			if (!!host.get(whoKey(urlId), null) && typeof host.get(syncedKey(urlId), null) === "number" && !full && !fromLoad && !long && here && !!th && !th.gap && ((newsOf(th)?.n ?? 0) > 0 || live.state(urlId) !== "changed")) {
				autoSync(urlId, true).then((did) => {
					const now = threadFromPath(win.location.pathname);
					if (did === "stuck" && !held && !!now && keyOf(now) === urlId) syncFromPage(urlId, false, false, true);
				});
				return;
			}
			held = true;
			cardSync = urlId;
			if (!fromLoad && (!here || !th || th.gap || Date.now() - th.detailAt > FRESH_MS || live.state(urlId) === "changed")) {
				host.set(SYNC_ON_LOAD, {
					key: urlId,
					full,
					at: Date.now()
				});
				ui?.keepWords();
				panel.show({
					kind: "card",
					title: "Syncing your chat",
					text: ["Reloading the chat to get your newest messages."],
					icon: "spin",
					progress: {
						value: .02,
						step: "Reloading the chat"
					}
				});
				if (here) win.location.reload();
				else win.location.assign(`/direct/t/${urlId}/`);
				return;
			}
			syncChat(urlId, full);
		}
		async function syncWhenLoaded(urlId, full, expect) {
			held = true;
			cardSync = urlId;
			cardRunning = urlId;
			panel.show({
				kind: "card",
				title: "Syncing your chat",
				text: ["Waiting for Instagram to load the chat."],
				icon: "spin",
				progress: {
					value: .03,
					step: "Loading the chat"
				}
			});
			const end = Date.now() + CHAT_LOAD_MS;
			for (let tick = 0; Date.now() < end; tick++) {
				if (tick % 8 === 0 && dm.ingestDocument(win.document)) noteChats();
				const th = dm.thread(urlId);
				if (th?.detailAt) {
					if (expect !== urlId && !th.aliases.has(expect)) return release();
					return syncFromPage(urlId, full, true);
				}
				await sleep(250);
			}
			cardRunning = null;
			panel.show({
				kind: "card",
				icon: "error",
				tone: "error",
				title: "Could not sync the chat",
				text: ["Instagram did not load this chat. Reload it and try again."],
				buttons: [{
					label: "Try again",
					primary: true,
					icon: "retry",
					onClick: () => syncFromPage(expect, full)
				}],
				onClose: release
			});
		}
		async function readAndSend(urlId, o) {
			const api = createApi(host);
			const ctx = o.ctx ?? {
				handle: "",
				newest: null
			};
			let partial = false;
			let copy = null;
			o.show("Reading your messages", .05);
			const startReading = await settledReading();
			const pagesBefore = dm.thread(urlId)?.pages ?? 0;
			const newestBefore = newestOf(dm.thread(urlId));
			let rounds = 0;
			let scrolled = null;
			let left = false;
			const scrollUp = () => {
				const now = threadFromPath(win.location.pathname);
				if (!now || keyOf(now) !== urlId) return !(left = true);
				const el = chatPane(win);
				if (!el) return false;
				if (scrolled?.el !== el) scrolled = {
					el,
					top: el.scrollTop
				};
				el.scrollTop = el.scrollTop - 2e5;
				return true;
			};
			let read;
			try {
				read = await collectFromPage({
					thread: () => dm.thread(urlId),
					scrollUp,
					sleep,
					...o.stopped ? { stopped: o.stopped } : {},
					progress: (n, more, sinceMark) => {
						rounds++;
						const what = sinceMark ? "new messages" : "your messages";
						o.show(more ? `Reading ${what} (${n} so far)` : sinceMark ? "Read the new messages" : `Read all ${n} messages`, more ? Math.min(.85, .1 + rounds * .03) : .88);
					},
					markFor: async (her) => {
						ctx.handle = her.username;
						const q = `ig_id=${encodeURIComponent(her.id)}&username=${encodeURIComponent(her.username)}`;
						try {
							const r = await api.call("GET", `/api/girls/instagram-chat?${q}`, void 0, 2e4);
							partial = !o.full && !!r.mark;
							copy = r.mark ?? null;
							return o.full ? null : copy;
						} catch (e) {
							if (e instanceof ApiError || e instanceof NotConnectedError) throw e;
							throw new ApiError("RizzBot could not be reached. Try again in a minute.", 0, null);
						}
					}
				});
			} finally {
				const back = scrolled;
				if (back) back.el.scrollTop = back.top;
			}
			if (left) throw new InstagramError("failed", "You moved to another chat while this one was being read, so nothing was sent. Try again to go back to it and sync it.");
			const { truncated, capped, reached, ...chat } = read;
			ctx.handle = chat.her.username;
			const had = copy;
			const decision = sendDecision({
				partial,
				reached: o.full ? reachedMark(chat.messages, had) : reached,
				truncated,
				hasCopy: had !== null
			});
			if (!decision.send) throw new ReadCutShort(o.full, capped);
			partial = !decision.full;
			const newest = chat.messages[chat.messages.length - 1]?.id ?? null;
			ctx.newest = newest;
			if (decision.full) {
				voicePass = {
					key: urlId,
					username: chat.her.username
				};
				try {
					if (!VOICE_BY_ITSELF && !voiceAsked && host.get("ig.voiceWords", null) === null && voice.waiting(urlId)) await new Promise((then) => voiceQuestion(then));
					await voice.readAll(urlId, sleep, (done, of) => {
						if (o.stopped?.()) throw new SyncStopped();
						o.show(`Reading voice messages (${done} of ${of})`, .88);
					});
				} finally {
					voicePass = null;
				}
				const now = dm.thread(urlId);
				const heard = new Map((now ? messagesOf(now) : []).filter(saysWords).map((m) => [m.id, m]));
				chat.messages = chat.messages.map((m) => heard.get(m.id) ?? m);
			}
			o.show("Sending your chat", .92, true);
			const body = await api.call("POST", "/api/girls/instagram-chat", { chat: {
				...chat,
				full: decision.full
			} }, 6e4);
			const answer = answerOf(200, body);
			if (!answer) throw new ApiError("RizzBot answered something unexpected. Try again in a minute.", 200, body);
			if (answer.kind === "saved") noteSaved(urlId, chat, answer);
			let moved = false;
			if (startReading) {
				await sleep(150);
				moved = !(newest !== newestBefore && newestOf(dm.thread(urlId)) === newest) && movedDuring(startReading, readingNow(true), (dm.thread(urlId)?.pages ?? 0) > pagesBefore);
			}
			return {
				answer,
				partial,
				truncated,
				capped,
				moved,
				newest
			};
		}
		function showAnswer(a, urlId, read) {
			const card = answerCard(a, createApi(host).origin, read);
			panel.show({
				kind: "card",
				dot: card.dot,
				title: card.title,
				text: card.lines,
				...card.link ? { textLink: card.link } : {},
				buttons: card.resync ? [{
					label: "Resync all",
					quiet: true,
					icon: "sync",
					onClick: () => syncFromPage(urlId, true)
				}] : [],
				onClose: release
			});
		}
		async function syncChat(urlId, full = false) {
			held = true;
			cardRunning = urlId;
			refresh();
			const ctx = {
				handle: "",
				newest: null
			};
			let stop = false;
			let locked = false;
			let last = [
				"Reading your messages",
				.05,
				false
			];
			const show = (step, value, sending = false) => {
				last = [
					step,
					value,
					sending
				];
				if (locked && lockOf(urlId)?.tab === TAB) takeLock(urlId);
				panel.show({
					kind: "card",
					title: "Syncing your chat",
					text: [full ? "Getting your whole chat." : "Getting your newest messages.", KEEP_OPEN],
					icon: "spin",
					progress: {
						value,
						step
					},
					buttons: sending ? [] : stop ? [{
						label: "Stopping",
						quiet: true,
						disabled: true,
						onClick: () => {}
					}] : [{
						label: "Stop",
						quiet: true,
						onClick: () => (stop = true, show(...last))
					}]
				});
			};
			try {
				if (autoBusy.has(urlId) || heldElsewhere(urlId)) show("Waiting for another sync of this chat", .03);
				while (autoBusy.has(urlId) || heldElsewhere(urlId)) {
					if (stop) throw new SyncStopped();
					await sleep(250);
				}
				takeLock(urlId);
				locked = true;
				const { answer, partial, truncated, capped, moved, newest } = await readAndSend(urlId, {
					full,
					show,
					ctx,
					stopped: () => stop
				});
				const waits = waitingOf(answer);
				if (waits) park(urlId, waits, newest);
				if (answer.kind === "saved" && !truncated && !capped) {
					if (moved) live.flag(urlId, String(dm.thread(urlId)?.detailAt ?? ""));
					else screenSynced(urlId);
					if (!answer.drafting) {
						notes.set(urlId, {
							...syncNote(answer),
							until: Date.now() + timing$1.noteMs
						});
						win.setTimeout(refresh, timing$1.noteMs + 50);
					}
					return release();
				}
				showAnswer(answer, urlId, {
					partial,
					truncated,
					capped,
					max: MAX_MESSAGES
				});
			} catch (e) {
				if (e instanceof SyncStopped) {
					panel.show({
						kind: "card",
						title: "Sync stopped",
						text: ["Nothing in RizzBot was changed."],
						onClose: release
					});
					return;
				}
				if (e instanceof ReadCutShort) {
					const cut = cutShortCard(e, MAX_MESSAGES);
					panel.show({
						kind: "card",
						icon: "warn",
						title: "Chat read in part",
						text: [cut.text],
						buttons: cut.button === "try-again" ? [{
							label: "Try again",
							primary: true,
							icon: "retry",
							onClick: () => syncFromPage(urlId, true)
						}] : cut.button === "resync-all" ? [{
							label: "Resync all",
							primary: true,
							icon: "sync",
							onClick: () => syncFromPage(urlId, true)
						}] : [],
						onClose: release
					});
					return;
				}
				const refused = e instanceof ApiError ? answerOf(e.status, e.body) : null;
				if (refused) {
					const waits = waitingOf(refused);
					if (waits) park(urlId, waits, ctx.newest);
					return showAnswer(refused, urlId);
				}
				const needsProfile = e instanceof ApiError && e.status === 404 && e.body?.needs_profile === true;
				const said = e instanceof ApiError && typeof e.body?.username === "string" ? e.body.username : ctx.handle;
				const who = /^[a-z0-9._]{1,30}$/i.test(said ?? "") ? said : "";
				if (needsProfile && who) {
					panel.show({
						kind: "card",
						icon: "warn",
						title: `Add @${who} first`,
						text: ["Add her from her profile. Her chat comes with her."],
						buttons: [{
							label: "Open her profile",
							primary: true,
							icon: "user",
							onClick: () => win.location.assign(`/${who}/`)
						}],
						onClose: release
					});
					return;
				}
				if (e instanceof NotConnectedError || e instanceof ApiError && e.status === 401) return showConnect();
				if (e instanceof ApiError && e.status === 409 && e.body?.gap === true) {
					panel.show({
						kind: "card",
						icon: "warn",
						title: "Chat read in part",
						text: [e.message],
						buttons: [{
							label: "Resync all",
							primary: true,
							icon: "sync",
							onClick: () => syncFromPage(urlId, true)
						}],
						onClose: release
					});
					return;
				}
				const message = e instanceof ApiError || e instanceof InstagramError || e instanceof GroupChatError ? e.message : "Something went wrong reading the chat. Reload it and try again.";
				const status = e instanceof ApiError ? e.status : 0;
				const retry = !(e instanceof GroupChatError) && !(e instanceof InstagramError && e.kind !== "failed") && status !== 402 && status !== 413;
				const plan = planLinkFor(e, createApi(host).origin);
				panel.show({
					kind: "card",
					icon: "error",
					tone: "error",
					title: "Could not sync the chat",
					text: [message],
					buttons: retry ? [{
						label: "Try again",
						primary: true,
						icon: "retry",
						onClick: () => syncFromPage(urlId, full)
					}] : [],
					...plan ? { link: plan } : {},
					onClose: release
				});
			} finally {
				cardRunning = null;
				if (locked) dropLock(urlId);
			}
		}
		ui = createChatUi({
			host,
			win,
			dm,
			drafts,
			girl: girlOf,
			firstSync: (thread) => syncFromPage(thread),
			firstSyncing: (thread) => cardRunning === keyOf(thread),
			syncNow: (thread) => {
				const th = dm.thread(thread);
				if (th && autoDueFor(th)) scheduleAuto(0);
			},
			caughtUp: (thread) => {
				const th = dm.thread(thread);
				return !th || (newsOf(th)?.n ?? 0) === 0;
			},
			catchUp: async (thread) => {
				const id = keyOf(thread);
				const did = await autoSync(id, true);
				const th = dm.thread(id);
				if (did === "saved" || !th || (newsOf(th)?.n ?? 0) === 0) return true;
				const now = threadFromPath(win.location.pathname);
				if (did === "stuck" && !held && !!now && keyOf(now) === id) syncFromPage(id, false, false, true);
				return false;
			},
			settled: (thread) => {
				const th = dm.thread(thread);
				return !autoBusy.has(th?.key ?? thread) && !(th && (autoDueFor(th) || hearing(th)));
			},
			showConnect,
			redraw: () => {
				if (!held) panel.render(idle());
			}
		});
		const onReady = () => {
			ui?.watch();
			if (dm.ingestDocument(win.document)) {
				noteChats();
				scheduleAuto();
			}
			const pending = host.get(SYNC_ON_LOAD, null);
			if (pending) {
				host.del(SYNC_ON_LOAD);
				const here = threadFromPath(win.location.pathname);
				const at = typeof pending.at === "number" ? pending.at : 0;
				if (here && typeof pending.key === "string" && Date.now() - at < 6e4) syncWhenLoaded(here, pending.full === true, pending.key);
			}
			refresh();
			win.setInterval(watchChat, timing$1.watchMs);
			let looked = 0;
			const back = () => {
				if (Date.now() - looked > 1e3) {
					looked = Date.now();
					ui?.look();
					if (onBadge) drafts.refresh(onBadge.key, onBadge.who, true);
				}
				refresh();
			};
			hand.onBack = back;
			onUrlChange$1(win, () => {
				profileSince = Date.now();
				menuOpen = null;
				pane = null;
				paneSought = 0;
				if (!panel.isWorking()) {
					held = false;
					cardSync = null;
					cardRunning = null;
				}
				ui?.chatChanged();
				refresh();
				reviewLanded();
				win.setTimeout(refresh, 6100);
			});
			win.setTimeout(refresh, 6100);
			win.addEventListener("focus", () => {
				if (askingToConnect && createApi(host).connected()) {
					askingToConnect = false;
					release();
				} else back();
				scheduleAuto(0);
				reviewLanded();
			});
		};
		if (win.document.readyState === "loading") win.document.addEventListener("DOMContentLoaded", onReady, { once: true });
		else onReady();
	}
	function safe(f) {
		try {
			return f();
		} catch {
			return null;
		}
	}
	var DEFAULT_STYLE = "position:absolute;top:6px;right:6px;z-index:5;pointer-events:auto";
	var CSS = `
:host { all: initial; }
.chip {
  display: inline-flex; align-items: center; gap: 5px; height: 20px; padding: 0 8px 0 6px; border: 0; border-radius: 999px;
  background: rgb(9 9 11 / .86); color: #f4f4f6;
  font: 600 11px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  white-space: nowrap; -webkit-font-smoothing: antialiased; box-shadow: 0 1px 3px rgb(0 0 0 / .35);
}
button.chip { cursor: pointer; transition: filter .15s; }
button.chip:hover { filter: brightness(1.25); }
button.chip:focus-visible { outline: 2px solid #fff; outline-offset: 1px; }
.dot { width: 7px; height: 7px; border-radius: 50%; flex: none; }
.grey .dot { background: #a1a1aa; }
.green .dot { background: #22c55e; }
.blue .dot { background: #3b82f6; }
.amber .dot { background: #f59e0b; }
.red .dot { background: #ef4444; }
.rose .dot { background: #f43f5e; }
.muted { color: #a1a1aa; }
.muted .dot { background: #52525b; }
.spin { width: 8px; height: 8px; border: 2px solid rgb(59 130 246 / .3); border-top-color: #3b82f6; border-radius: 50%; animation: s .8s linear infinite; flex: none; }
@keyframes s { to { transform: rotate(360deg); } }

.rz { position: absolute; inset: 0; pointer-events: none; }
.ln {
  position: absolute; inset: -6px; border-radius: calc(var(--r) + 6px); padding: var(--w); box-sizing: border-box; overflow: hidden; pointer-events: none;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
}
.rz.in .ln { inset: 0; border-radius: var(--r); }
.rz.round .ln {
  inset: -5.5px; border-radius: 50%; padding: 0;
  -webkit-mask: radial-gradient(farthest-side, #0000 calc(100% - var(--w) - .7px), #000 calc(100% - var(--w))); -webkit-mask-composite: source-over; mask-composite: add;
}
.rz.round.in .ln { inset: 0; }
.ln .g { position: absolute; inset: -50%; display: block; }
.ln.turn .g { animation: rzspin var(--t) linear infinite; }
.ln.breath { animation: rzbreath 1s ease-in-out infinite; }
.ln.fade { animation: rzin .45s ease-out 1; }
@keyframes rzspin { to { transform: rotate(360deg); } }
@keyframes rzbreath { 50% { opacity: .3; } }
@keyframes rzin { from { opacity: 0; } }
@keyframes rzpop { from { transform: scale(.5); opacity: 0; } }
.bd {
  position: absolute; right: var(--k); bottom: var(--k); width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center;
  box-sizing: border-box; border: 0; padding: 0; margin: 0; background: #e11d48; color: #fff; box-shadow: 0 0 0 2.5px var(--bg); pointer-events: auto;
  font: 700 11.5px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;
  animation: rzpop .22s cubic-bezier(.32, .72, 0, 1) 1;
}
button.bd { cursor: pointer; transition: background .15s, color .15s, filter .15s; }
button.bd:hover { filter: brightness(1.2); }
button.bd:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.bd svg { width: 12px; height: 12px; display: block; stroke: currentColor; fill: none; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
.bd svg.fill { fill: currentColor; stroke: none; }
.bd.blue { background: hsl(213 82% 50%); }
.bd.red { background: hsl(0 74% 50%); }
.bd.ghost { background: #1f1c1b; color: #bdb6b4; box-shadow: 0 0 0 2.5px var(--bg), inset 0 0 0 1px rgb(255 255 255 / .16); }
button.bd.ghost:hover { background: #e11d48; color: #fff; box-shadow: 0 0 0 2.5px var(--bg); filter: none; }
:host-context(a:hover) button.bd.ghost { background: #e11d48; color: #fff; box-shadow: 0 0 0 2.5px var(--bg); }
.bd.dot { width: 11px; height: 11px; right: calc(var(--k) + 5.5px); bottom: calc(var(--k) + 5.5px); background: #f43f5e; }
.bd.dot::after { content: ""; position: absolute; inset: -6px; border-radius: 50%; }
/* nothing to show on the corner: only the spot the tooltip hangs on */
.bd.tip { background: none; box-shadow: none; animation: none; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
`;
	var MINT = "hsl(152 46% 64% / .46)";
	var GREY = "rgb(255 255 255 / .42)";
	var ROSE = "hsl(350 89% 62%)";
	var GREEN = "hsl(152 62% 48%)";
	var deg = (n) => `${Math.round(n * 100) / 100}deg`;
	var dashes = (colour) => `repeating-conic-gradient(${colour} 0 3deg,#0000 3deg 9deg)`;
	var PART = (() => {
		const stops = [`${MINT} 0 270deg`];
		let at = 270;
		for (let a = 273; a < 360; a += 9) {
			stops.push(`#0000 ${at}deg ${a}deg`, `${GREY} ${a}deg ${a + 3}deg`);
			at = a + 3;
		}
		stops.push(`#0000 ${at}deg`);
		return `conic-gradient(${stops.join(",")})`;
	})();
	function parts(colour, which, of) {
		const n = Math.max(1, of);
		const size = 360 / n;
		const gap = n > 1 ? 5 : 0;
		const stops = [];
		let at = 0;
		for (let k = 0; k < n; k++) {
			if (!which(k)) continue;
			const from = k * size + gap;
			const to = (k + 1) * size - gap;
			stops.push(`#0000 ${deg(at)} ${deg(from)}`, `${colour} ${deg(from)} ${deg(to)}`);
			at = to;
		}
		if (!stops.length) return "none";
		stops.push(`#0000 ${deg(at)}`);
		return `conic-gradient(${stops.join(",")})`;
	}
	function ringLayers(look) {
		const of = Math.max(0, Math.floor(look.of ?? 0));
		const done = Math.max(0, Math.min(Math.floor(look.done ?? 0), of));
		switch (look.line) {
			case "synced": return [{
				w: 1.5,
				bg: MINT
			}];
			case "dashes": return [{
				w: 1.5,
				bg: dashes(GREY)
			}];
			case "part": return [{
				w: 1.5,
				bg: PART
			}];
			case "arc": return [{
				w: 1.5,
				bg: "rgb(255 255 255 / .1)"
			}, {
				w: 1.5,
				bg: "conic-gradient(#0000 0 40%,rgb(255 255 255 / .78))",
				turn: 1.3
			}];
			case "think": return [{
				w: 2.5,
				bg: "hsl(350 89% 62% / .16)"
			}, {
				w: 2.5,
				bg: "conic-gradient(#0000 0 18%,hsl(350 92% 66%) 96%,hsl(350 92% 72%))",
				turn: 1.6
			}];
			case "stages": {
				const filled = of && done ? deg(360 * done / of) : "";
				return [{
					w: 2,
					bg: dashes("hsl(350 89% 66% / .62)"),
					turn: 9
				}, {
					w: 2,
					bg: filled ? `conic-gradient(${ROSE} 0 ${filled},#0000 ${filled})` : "none"
				}];
			}
			case "parts": return [
				{
					w: 2.5,
					bg: parts("hsl(152 62% 48% / .24)", () => true, of)
				},
				{
					w: 2.5,
					bg: parts(GREEN, (k) => k < done, of)
				},
				{
					w: 2.5,
					bg: parts(GREEN, (k) => k === done, of),
					breath: true
				}
			];
			case "rose": return [{
				w: 2,
				bg: ROSE,
				fade: true
			}];
			case "blue": return [{
				w: 2,
				bg: "hsl(213 94% 68%)",
				fade: true
			}];
			case "red": return [{
				w: 2,
				bg: "hsl(0 84% 63%)",
				fade: true
			}];
		}
	}
	var ICON = {
		plus: { d: ["M12 5v14", "M5 12h14"] },
		alert: { d: ["M12 7v6", "M12 17h.01"] },
		eye: { d: ["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z", "M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0"] },
		clock: { d: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18", "M12 7.5V12l3 2"] },
		pause: { d: ["M9 6v12", "M15 6v12"] },
		heart: {
			d: ["M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"],
			fill: true
		}
	};
	var SVG_NS = "http://www.w3.org/2000/svg";
	var countText = (n) => n > 9 ? "9+" : String(Math.max(0, Math.floor(n)));
	var Marks = class {
		doc;
		find;
		specs = new Map();
		live = new WeakMap();
		hosts = new Set();
		observer = null;
		pending = null;
		constructor(doc, find) {
			this.doc = doc;
			this.find = find;
		}
		watch() {
			const win = this.doc.defaultView;
			if (this.observer || !win) return;
			const MO = win.MutationObserver;
			if (MO) {
				this.observer = new MO((records) => {
					for (const r of records) {
						if (r.type === "attributes") return this.schedule();
						for (const n of Array.from(r.addedNodes).concat(Array.from(r.removedNodes))) if (!this.hosts.has(n)) return this.schedule();
					}
				});
				this.observer.observe(this.doc.documentElement, {
					childList: true,
					subtree: true,
					attributes: true,
					attributeFilter: ["href"]
				});
			}
			win.addEventListener("resize", () => this.schedule());
			this.apply();
		}
		stop() {
			this.observer?.disconnect();
			this.observer = null;
			const win = this.doc.defaultView;
			if (this.pending !== null && win) win.clearTimeout(this.pending);
			this.pending = null;
			this.specs.clear();
			for (const h of this.hosts) h.remove();
			this.hosts.clear();
		}
		set(id, spec) {
			if (spec) this.specs.set(id, spec);
			else this.specs.delete(id);
			this.schedule();
		}
		ids() {
			return Array.from(this.specs.keys());
		}
		schedule() {
			if (!this.observer) return;
			const win = this.doc.defaultView;
			if (!win) return this.apply();
			if (this.pending !== null) return;
			this.pending = win.setTimeout(() => {
				this.pending = null;
				this.apply();
			}, 60);
		}
		apply() {
			let targets = [];
			try {
				targets = this.find();
			} catch {}
			const keep = new Set();
			for (const t of targets) {
				const spec = this.specs.get(t.id);
				if (!spec || !t.node.isConnected) continue;
				const live = this.chipFor(t.node);
				keep.add(live.host);
				const style = t.style ?? DEFAULT_STYLE;
				if (live.host.getAttribute("style") !== style) live.host.setAttribute("style", style);
				if (live.host.parentElement !== t.node || live.host !== t.node.lastElementChild) t.node.appendChild(live.host);
				live.click = spec.onClick;
				if (t.ring && spec.ring) this.drawRing(live, spec, spec.ring, t.ring);
				else this.drawChip(live, spec);
			}
			for (const h of Array.from(this.hosts)) {
				if (keep.has(h)) continue;
				if (h.isConnected) h.remove();
				this.hosts.delete(h);
			}
		}
		chipFor(node) {
			const had = this.live.get(node);
			if (had) {
				this.hosts.add(had.host);
				return had;
			}
			const host = this.doc.createElement("rizzbot-connect-mark");
			const root = closedShadow(host);
			const style = this.doc.createElement("style");
			style.textContent = CSS;
			root.appendChild(style);
			const wrap = this.doc.createElement("span");
			root.appendChild(wrap);
			const live = {
				host,
				wrap,
				shape: "",
				sig: "",
				click: void 0,
				fills: [],
				corner: null
			};
			this.live.set(node, live);
			this.hosts.add(host);
			return live;
		}
		pressable(el, live) {
			el.type = "button";
			el.addEventListener("pointerdown", (e) => e.stopPropagation());
			el.addEventListener("mousedown", (e) => e.stopPropagation());
			el.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				live.click?.();
			});
		}
		drawChip(live, spec) {
			const sig = signatureOf([
				"chip",
				spec.label,
				spec.tone,
				spec.title ?? "",
				!!spec.busy,
				!!spec.onClick
			]);
			if (sig === live.sig) return;
			live.sig = sig;
			live.shape = "chip";
			live.fills = [];
			live.corner = null;
			live.wrap.removeAttribute("style");
			live.wrap.removeAttribute("class");
			const chip = this.doc.createElement(spec.onClick ? "button" : "span");
			chip.className = `chip ${spec.tone}`;
			const dot = this.doc.createElement("span");
			dot.className = spec.busy ? "spin" : "dot";
			chip.appendChild(dot);
			const text = this.doc.createElement("span");
			text.textContent = spec.label;
			chip.appendChild(text);
			if (spec.title) chip.title = spec.title;
			if (spec.onClick) this.pressable(chip, live);
			live.wrap.replaceChildren(chip);
		}
		drawRing(live, spec, look, ring) {
			const badge = look.badge;
			const layers = ringLayers(look);
			const title = spec.title ? `${spec.label}. ${spec.title}` : spec.label;
			const count = badge?.kind === "count" ? countText(badge.n) : "";
			const shape = signatureOf([
				"ring",
				look.line,
				badge ? [badge.kind, badge.kind === "icon" ? [badge.icon, badge.tone] : 0] : 0,
				!!spec.onClick,
				ring.radius,
				!!ring.round,
				!!ring.inset,
				ring.bg ?? "",
				ring.corner ?? -3
			]);
			const sig = signatureOf([
				shape,
				title,
				spec.label,
				count,
				layers.map((l) => l.bg)
			]);
			if (sig === live.sig) return;
			live.sig = sig;
			if (shape !== live.shape) {
				live.shape = shape;
				live.wrap.className = `rz${ring.round ? " round" : ""}${ring.inset ? " in" : ""}`;
				live.wrap.setAttribute("style", `--r:${Math.max(0, ring.radius)}px;--bg:${ring.bg ?? "#111"};--k:${ring.inset ? 5 : ring.corner ?? -3}px`);
				live.fills = [];
				const made = [];
				for (const l of layers) {
					const line = this.doc.createElement("span");
					line.className = `ln${l.turn ? " turn" : ""}${l.breath ? " breath" : ""}${l.fade ? " fade" : ""}`;
					line.setAttribute("style", `--w:${ring.round ? l.w : Math.max(1, Math.round(l.w))}px${l.turn ? `;--t:${l.turn}s` : ""}`);
					const fill = this.doc.createElement("span");
					fill.className = "g";
					line.appendChild(fill);
					live.fills.push(fill);
					made.push(line);
				}
				const pressable = !!spec.onClick && !!badge;
				const corner = this.doc.createElement(pressable ? "button" : "span");
				if (!badge) corner.className = "bd tip";
				else if (badge.kind === "dot") corner.className = "bd dot";
				else if (badge.kind === "count") {
					corner.className = "bd";
					const n = this.doc.createElement("span");
					n.className = "n";
					n.setAttribute("aria-hidden", "true");
					corner.appendChild(n);
				} else {
					corner.className = badge.tone === "rose" ? "bd" : `bd ${badge.tone}`;
					const svg = this.doc.createElementNS(SVG_NS, "svg");
					svg.setAttribute("viewBox", "0 0 24 24");
					svg.setAttribute("aria-hidden", "true");
					if (ICON[badge.icon].fill) svg.setAttribute("class", "fill");
					for (const d of ICON[badge.icon].d) {
						const path = this.doc.createElementNS(SVG_NS, "path");
						path.setAttribute("d", d);
						svg.appendChild(path);
					}
					corner.appendChild(svg);
				}
				const sr = this.doc.createElement("span");
				sr.className = "sr";
				corner.appendChild(sr);
				if (pressable) this.pressable(corner, live);
				live.corner = corner;
				live.wrap.replaceChildren(...made, corner);
			}
			layers.forEach((l, i) => {
				const fill = live.fills[i];
				const style = `background:${l.bg}`;
				if (fill && fill.getAttribute("style") !== style) fill.setAttribute("style", style);
			});
			const corner = live.corner;
			if (!corner) return;
			if (corner.title !== title) corner.title = title;
			const n = corner.querySelector(".n");
			if (n && n.textContent !== count) n.textContent = count;
			const sr = corner.querySelector(".sr");
			if (sr && sr.textContent !== spec.label) sr.textContent = spec.label;
		}
	};
	var IMPORT_VERSION = "connect-2";
	var HEX24 = /^[0-9a-f]{24}$/;
	var HEX48 = /^[0-9a-f]{48}$/;
	var MAX_UPDATES = 40;
	var SAME_INSTANT_MS = 1e3;
	var MAX_HISTORY = 2e3;
	var MAX_BATCH = 400;
	var MAX_TEXT = 1e4;
	var cut = (t) => t !== null && t.length > MAX_TEXT ? t.slice(0, MAX_TEXT) : t;
	var REACTIONS_MAX = 20;
	var EMOJI_MAX = 32;
	var BAD_EMOJI = /[\u0000-\u001f\u007f]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/;
	function kindOf(k) {
		return k.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase().replace(/[^a-z_]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 24) || "other";
	}
	var obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
	var str$1 = (v) => typeof v === "string" && v ? v : null;
	var arr = (v) => Array.isArray(v) ? v : [];
	var idOf = (o) => o ? str$1(o._id) ?? str$1(o.id) : null;
	function legacyId(id) {
		const m = /([0-9a-f]{24})$/i.exec(typeof id === "string" ? id : "");
		return m ? m[1].toLowerCase() : null;
	}
	function fromLegacy(m) {
		const o = obj(m);
		if (!o) return null;
		const text = cut(typeof o.message === "string" ? o.message : null);
		const id = legacyId(idOf(o));
		if (!id && text === null) return null;
		const type = str$1(o.type);
		return {
			id,
			sender: str$1(o.from),
			at: str$1(o.sent_date) ?? str$1(o.created_date),
			text,
			kind: type === "gif" ? "gif" : text !== null ? "text" : kindOf(type ?? "other")
		};
	}
	function channelReactions(_m) {}
	function fromChannel(m, readReactions = channelReactions) {
		const o = obj(m);
		if (!o) return null;
		const mid = obj(o.message_id);
		const id = legacyId(mid ? mid.id : o.message_id);
		const content = obj(o.content) ?? {};
		const t = content.text;
		let text = null;
		let kind = kindOf(Object.keys(content)[0] ?? "other");
		if (typeof t === "string") text = cut(t);
		else if (obj(t) && typeof obj(t).message === "string") text = cut(obj(t).message);
		if (text !== null) kind = "text";
		else if (kind === "text") kind = "other";
		else if (obj(content.gif)) {
			kind = "gif";
			text = str$1(obj(content.gif).url);
		}
		if (!id && text === null) return null;
		let reactions;
		try {
			reactions = readReactions(o);
		} catch {
			reactions = void 0;
		}
		return {
			id,
			sender: str$1(o.sender_id),
			at: str$1(o.created_at),
			text,
			kind,
			...reactions ? { reactions } : {}
		};
	}
	function richness(u) {
		let n = 0;
		if (arr(u.selected_descriptors).length) n += 10;
		if (u.user_prompts || u.profile_prompts) n += 4;
		if (u.city) n += 2;
		if (arr(u.jobs).length) n += 2;
		if (arr(u.schools).length) n += 2;
		if (u.user_interests) n += 2;
		if ("distance_mi" in u) n += 1;
		if (u.bio) n += 1;
		return n;
	}
	function looksLikeUser(o) {
		return !!o && !!idOf(o) && Array.isArray(o.photos) && !!(o.name || o.bio || o.birth_date);
	}
	var msgKey = (m) => m.id ?? `${m.at}|${m.sender}|${m.text}`;
	var msOf = (m) => {
		const t = Date.parse(m.at ?? "");
		return Number.isFinite(t) ? t : null;
	};
	function seated(list, newestFirst, first) {
		const times = list.map(msOf).filter((t) => t !== null);
		const other = times.findIndex((t) => t !== times[0]);
		if (other > 0) newestFirst = times[other] < times[0];
		const chrono = newestFirst ? [...list].reverse() : list;
		let last = null;
		let lead = [];
		chrono.forEach((m, i) => {
			m.pos = first + i;
			const t = msOf(m);
			if (t === null) {
				if (last !== null) m.seat = {
					t: last,
					side: 1
				};
				else lead.push(m);
				return;
			}
			for (const x of lead) x.seat = {
				t,
				side: -1
			};
			lead = [];
			last = t;
		});
		return list;
	}
	var placeOf = (m) => {
		const t = msOf(m);
		if (t !== null) return [
			t,
			0,
			m.pos ?? 0
		];
		return m.seat ? [
			m.seat.t,
			m.seat.side,
			m.pos ?? 0
		] : [
			Infinity,
			0,
			m.pos ?? 0
		];
	};
	function captureOrder(a, b) {
		const x = placeOf(a);
		const y = placeOf(b);
		return (x[0] === y[0] ? 0 : x[0] - y[0]) || x[1] - y[1] || x[2] - y[2];
	}
	var MAX_ANSWERS = 50;
	var TinderCapture = class {
		selfId = null;
		version = 0;
		matches = new Map();
		users = new Map();
		fullProfile = new Set();
		readReactions;
		chain = {
			id: 0,
			last: null,
			start: null
		};
		places = {
			up: 0,
			down: 0
		};
		answered = new Map();
		constructor(opts = {}) {
			this.readReactions = opts.readReactions ?? channelReactions;
		}
		up(n) {
			const first = this.places.up;
			this.places.up += n;
			return first;
		}
		down(n) {
			this.places.down -= n;
			return this.places.down;
		}
		inOrder(list, newestFirst, first) {
			return [...seated(list, newestFirst, first)].sort(captureOrder);
		}
		rec(matchId) {
			let r = this.matches.get(matchId);
			if (!r) {
				r = {
					matchId,
					personId: null,
					name: null,
					createdDate: null,
					raw: null,
					listed: null,
					listNewest: null,
					updates: [],
					history: null,
					historyComplete: false,
					historyTruncated: false,
					group: false,
					version: 0
				};
				this.matches.set(matchId, r);
			}
			return r;
		}
		bump(r) {
			if (r) r.version++;
			this.version++;
		}
		person(r, p) {
			if (!p) return;
			const id = idOf(p);
			if (id && HEX24.test(id) && !r.personId) r.personId = id;
			if (!r.name && str$1(p.name)) r.name = str$1(p.name);
			if (looksLikeUser(p)) this.storeUser(p);
		}
		storeUser(u) {
			const id = idOf(u);
			const had = this.users.get(id);
			if (!had || richness(u) >= richness(had)) this.users.set(id, u);
		}
		ingest(path, query, json, requestBody) {
			const top = obj(json);
			if (!top) return;
			const d = obj(top.data) ?? top;
			if (path === "/v2/profile") {
				const id = idOf(obj(d.user));
				if (id && HEX24.test(id) && id !== this.selfId) {
					this.selfId = id;
					this.bump(null);
				}
				return;
			}
			if (path === "/v2/matches") return this.onList(d, query.get("message") === "0" ? "new" : "messages");
			if (path === "/updates") return this.onUpdates(d, str$1(obj(requestBody)?.last_activity_date), str$1(top.last_activity_date) ?? str$1(d.last_activity_date));
			if (path === "/v1/chat/channels/query") return this.onChannels(d);
			if (path === "/v1/chat/channels/messages/query") return this.onHistory(d, obj(requestBody));
			if (path === "/v1/chat/channels/messages") return this.onChannelSent(d, obj(requestBody));
			if (path.startsWith("/user/matches/")) return this.onSent(path.slice(14), d);
			if (path.startsWith("/user/")) {
				const u = obj(top.results) ?? obj(d.results) ?? obj(d.user) ?? d;
				if (looksLikeUser(u) && idOf(u) === path.slice(6)) {
					this.storeUser(u);
					this.fullProfile.add(idOf(u));
					this.bump(null);
				}
			}
		}
		onList(d, kind) {
			for (const m of arr(d.matches)) {
				const o = obj(m);
				const id = idOf(o);
				if (!o || !id || !HEX48.test(id)) continue;
				const r = this.rec(id);
				if (o.type === "group_match") r.group = true;
				r.raw = o;
				r.listed = kind;
				r.createdDate = str$1(o.created_date) ?? r.createdDate;
				this.person(r, obj(o.person));
				const raw = arr(o.messages).map(fromLegacy).filter((x) => !!x);
				const msgs = this.inOrder(raw, false, this.up(raw.length));
				if (msgs.length) r.listNewest = msgs[msgs.length - 1];
				this.bump(r);
			}
		}
		onUpdates(d, cutoff, answeredTo) {
			const same = (a, b) => !!a && !!b && Date.parse(a) === Date.parse(b) && Number.isFinite(Date.parse(a));
			if (!same(cutoff, this.chain.last)) {
				this.chain.id++;
				this.chain.start = cutoff;
			}
			this.chain.last = answeredTo;
			const chain = this.chain.id;
			const since = this.chain.start;
			for (const m of arr(d.matches)) {
				const o = obj(m);
				const id = idOf(o);
				if (!o || !id || !HEX48.test(id)) continue;
				const raw = arr(o.messages).map(fromLegacy).filter((x) => !!x);
				const msgs = this.inOrder(raw, false, this.up(raw.length));
				const r = this.rec(id);
				this.person(r, obj(o.person));
				if (!msgs.length) continue;
				this.pushBatch(r, {
					cutoff: since,
					messages: msgs,
					chain
				});
				this.bump(r);
			}
		}
		onChannels(d) {
			for (const c of arr(d.channels)) {
				const o = obj(c);
				const mid = str$1(obj(o?.channel_id)?.reference_id);
				if (!o || !mid || !HEX48.test(mid)) continue;
				const r = this.rec(mid);
				const parts = arr(o.participants).map(obj).filter(Boolean);
				if (parts.length > 1) r.group = true;
				const p = parts[0];
				if (p) {
					const pid = str$1(p.user_id);
					if (pid && HEX24.test(pid) && !r.personId) r.personId = pid;
					if (!r.name && str$1(p.name)) r.name = str$1(p.name);
				}
				const created = str$1(obj(o.match)?.created_at);
				if (created && !r.createdDate) r.createdDate = created;
				this.bump(r);
			}
		}
		onHistory(d, req) {
			const mid = str$1(obj(obj(d.channel)?.channel_id)?.reference_id) ?? str$1(obj(req?.channel_id)?.reference_id);
			if (!mid || !HEX48.test(mid)) return;
			const r = this.rec(mid);
			const parts = arr(obj(d.channel)?.participants).map(obj).filter(Boolean);
			if (parts.length > 1) r.group = true;
			if (parts[0] && !r.personId && HEX24.test(str$1(parts[0].user_id) ?? "")) r.personId = str$1(parts[0].user_id);
			if (parts[0] && !r.name) r.name = str$1(parts[0].name);
			r.history ??= new Map();
			const raw = arr(d.messages).map((m) => fromChannel(m, this.readReactions)).filter((x) => !!x);
			const page = seated(raw, true, this.down(raw.length));
			for (const x of page) if (r.history.has(msgKey(x)) || r.history.size < MAX_HISTORY) r.history.set(msgKey(x), x);
			else r.historyTruncated = true;
			if (obj(d.pagination_info)?.has_next_page === false) r.historyComplete = true;
			this.bump(r);
		}
		onSent(matchId, d) {
			if (!HEX48.test(matchId)) return;
			const x = fromLegacy(d);
			if (x && x.id && x.sender) this.sentOne(matchId, x);
		}
		onChannelSent(d, req) {
			const matchId = str$1(obj(d.channel_id)?.reference_id) ?? str$1(obj(req?.channel_id)?.reference_id);
			if (!matchId || !HEX48.test(matchId)) return;
			const x = fromChannel(d.message, this.readReactions);
			if (x) this.sentOne(matchId, x);
		}
		sentOne(matchId, x) {
			seated([x], false, this.up(1));
			const said = this.answered.get(matchId) ?? {
				total: 0,
				texts: []
			};
			said.total++;
			said.texts.push(x.text ?? "");
			if (said.texts.length > MAX_ANSWERS) said.texts.splice(0, said.texts.length - MAX_ANSWERS);
			this.answered.set(matchId, said);
			const r = this.rec(matchId);
			this.pushBatch(r, {
				cutoff: null,
				messages: [x],
				send: true
			});
			this.bump(r);
		}
		pushBatch(r, b) {
			const same = b.chain === void 0 ? void 0 : [...r.updates].reverse().find((u) => u.chain === b.chain && !u.send);
			if (same) {
				const all = new Map();
				for (const m of [...same.messages, ...b.messages]) all.set(msgKey(m), m);
				same.messages = [...all.values()].sort(captureOrder);
				if (same.messages.length > MAX_BATCH) {
					same.messages = same.messages.slice(-400);
					same.cutoff = null;
				}
				return;
			}
			if (b.messages.length > MAX_BATCH) b = {
				...b,
				messages: b.messages.slice(-400),
				cutoff: null
			};
			r.updates.push(b);
			while (r.updates.length > MAX_UPDATES) {
				const send = r.updates.findIndex((u) => u.send);
				if (send >= 0) {
					r.updates.splice(send, 1);
					continue;
				}
				r.updates.shift();
			}
		}
		sentCount(matchId) {
			return this.answered.get(matchId)?.total ?? 0;
		}
		sentIds() {
			return [...this.answered.keys()];
		}
		sendsSince(matchId, from) {
			const a = this.answered.get(matchId);
			if (!a) return [];
			const oldestKept = a.total - a.texts.length;
			return a.texts.slice(Math.max(0, from - oldestKept));
		}
		matchIds() {
			return [...this.matches.values()].filter((r) => !r.group).map((r) => r.matchId);
		}
		isGroup(matchId) {
			return !!this.matches.get(matchId)?.group;
		}
		matchVersion(matchId) {
			return this.matches.get(matchId)?.version ?? 0;
		}
		hasMessages(matchId) {
			const r = this.matches.get(matchId);
			if (!r) return null;
			if (r.listed === "messages" || r.listNewest || r.updates.some((u) => u.messages.length) || (r.history?.size ?? 0) > 0 || this.sentCount(matchId) > 0) return true;
			return r.listed === "new" ? false : null;
		}
		newestOf(matchId) {
			const r = this.matches.get(matchId);
			if (!r) return null;
			if (r.newest?.version !== r.version) {
				let last = null;
				const later = (m) => {
					if (msOf(m) !== null && this.side(r, m.sender) && (!last || captureOrder(last, m) < 0)) last = m;
				};
				if (r.listNewest) later(r.listNewest);
				for (const u of r.updates) u.messages.forEach(later);
				r.history?.forEach(later);
				const m = last;
				r.newest = {
					version: r.version,
					is: m && {
						from: this.side(r, m.sender),
						at: msOf(m)
					}
				};
			}
			return r.newest.is;
		}
		listedAs(matchId) {
			return this.matches.get(matchId)?.listed ?? null;
		}
		nameOf(matchId) {
			return this.matches.get(matchId)?.name ?? null;
		}
		hasFullProfile(matchId) {
			const p = this.matches.get(matchId)?.personId;
			return !!p && this.fullProfile.has(p);
		}
		personOf(matchId) {
			return this.matches.get(matchId)?.personId ?? null;
		}
		side(r, sender) {
			if (!sender) return null;
			if (r.personId) return sender === r.personId ? "her" : "him";
			if (this.selfId) return sender === this.selfId ? "him" : "her";
			return null;
		}
		reactionsOf(r, list) {
			if (!Array.isArray(list)) return void 0;
			const out = [];
			const seen = new Set();
			for (const x of list) {
				if (out.length >= REACTIONS_MAX) break;
				const emoji = typeof x?.emoji === "string" ? x.emoji.trim() : "";
				const from = this.side(r, typeof x?.by === "string" ? x.by : null);
				if (!emoji || emoji.length > EMOJI_MAX || BAD_EMOJI.test(emoji) || !from || seen.has(`${from}|${emoji}`)) continue;
				seen.add(`${from}|${emoji}`);
				out.push({
					emoji,
					from
				});
			}
			return out.length ? out : void 0;
		}
		wire(r, m) {
			if (!m) return null;
			if (!m.sender && (r.personId || this.selfId)) return null;
			const from = this.side(r, m.sender);
			if (!from) return void 0;
			const reactions = this.reactionsOf(r, m.reactions);
			return {
				id: m.id,
				from,
				at: m.at,
				text: m.text,
				kind: m.kind,
				...reactions ? { reactions } : {}
			};
		}
		evidence(matchId) {
			const r = this.matches.get(matchId);
			if (!r || r.group) return null;
			const listNewest = this.wire(r, r.listNewest);
			if (listNewest === void 0) return null;
			const updates = [];
			for (const u of r.updates) {
				const messages = u.messages.filter((m) => m.sender || !(r.personId || this.selfId)).map((m) => this.wire(r, m));
				if (messages.some((m) => !m)) return null;
				if (messages.length) updates.push({
					cutoff: u.cutoff,
					messages
				});
			}
			let history = null;
			if (r.history) {
				const messages = [...r.history.values()].filter((m) => m.sender || !(r.personId || this.selfId)).sort(captureOrder).map((m) => this.wire(r, m));
				if (messages.some((m) => !m)) return null;
				history = {
					messages,
					morePages: !r.historyComplete || r.historyTruncated
				};
			}
			return {
				matchId: r.matchId,
				personId: r.personId,
				name: r.name,
				listNewest,
				updates,
				history
			};
		}
		continuous(r) {
			if (!r.history) return false;
			const proven = new Set();
			let end = -Infinity;
			const take = (m) => {
				proven.add(msgKey(m));
				const t = msOf(m);
				if (t !== null && t > end) end = t;
			};
			for (const m of r.history.values()) take(m);
			const start = end;
			const used = new Set();
			for (let grew = true; grew;) {
				grew = false;
				for (const u of r.updates) {
					if (used.has(u) || !u.messages.length) continue;
					const cut = Date.parse(u.cutoff ?? "");
					if (!(Number.isFinite(cut) && (cut <= end || cut <= start + SAME_INSTANT_MS) || u.messages.some((m) => proven.has(msgKey(m))))) continue;
					used.add(u);
					grew = true;
					u.messages.forEach(take);
				}
			}
			return [...r.listNewest ? [r.listNewest] : [], ...r.updates.flatMap((u) => u.messages)].every((m) => {
				if (proven.has(msgKey(m))) return true;
				const t = msOf(m);
				return t !== null && t <= end;
			});
		}
		importPayload(matchId, panel, now = new Date()) {
			const r = this.matches.get(matchId);
			if (!r || r.group || !r.personId) return null;
			const user = this.users.get(r.personId) ?? null;
			const match = r.raw ?? {
				_id: r.matchId,
				...r.createdDate ? { created_date: r.createdDate } : {},
				...user ? { person: user } : {}
			};
			const all = new Map();
			const add = (m) => m && all.set(msgKey(m), m);
			add(r.listNewest);
			for (const u of r.updates) u.messages.forEach(add);
			for (const m of r.history?.values() ?? []) add(m);
			const messages = [...all.values()].sort(captureOrder).map((m) => {
				const reactions = this.reactionsOf(r, m.reactions);
				return {
					...m.id ? { _id: m.id } : {},
					match_id: r.matchId,
					from: m.sender,
					...m.at ? { sent_date: m.at } : {},
					message: m.text ?? `[${m.kind}]`,
					...m.kind !== "text" ? { type: m.kind } : {},
					...reactions ? { reactions } : {}
				};
			});
			return {
				__rizzbot_tinder__: 1,
				version: IMPORT_VERSION,
				source: "rizzbot-connect",
				capturedAt: now.toISOString(),
				matchId: r.matchId,
				selfUserId: this.selfId,
				match,
				user: user ?? obj(match.person),
				messages,
				history: {
					opened: r.history !== null,
					complete: r.historyComplete,
					truncated: r.historyTruncated,
					continuous: this.continuous(r)
				},
				fullProfile: this.fullProfile.has(r.personId),
				panel
			};
		}
	};
	function matchFromPath(pathname) {
		const m = /^\/app\/messages\/([0-9a-f]{48})\/?$/.exec(pathname);
		return m ? m[1] : null;
	}
	var APP_LABEL = {
		hinge: "Hinge",
		tinder: "Tinder",
		bumble: "Bumble",
		instagram: "Instagram",
		whatsapp: "WhatsApp",
		imessage: "iMessage",
		gmessages: "Google Messages",
		snapchat: "Snapchat",
		telegram: "Telegram"
	};
	function movedTo(app) {
		if (!app || app === "tinder") return null;
		return APP_LABEL[app] ?? capital(app);
	}
	var KINDS = new Set([
		"not-imported",
		"synced",
		"outdated",
		"review",
		"busy"
	]);
	var HOLDS = new Set([
		"no_reply",
		"react",
		"wait"
	]);
	function readReady(v) {
		if (!v || typeof v !== "object") return null;
		const o = v;
		if (typeof o.id !== "string" || !o.id) return null;
		if (typeof o.lines !== "number" || !Number.isInteger(o.lines) || o.lines < 1) return null;
		return {
			id: o.id,
			lines: o.lines,
			hold: HOLDS.has(o.hold) ? o.hold : null
		};
	}
	function readBadge(v) {
		if (!v || typeof v !== "object") return null;
		const o = v;
		if (typeof o.kind !== "string" || !KINDS.has(o.kind)) return null;
		const b = { kind: o.kind };
		if (typeof o.slug === "string" && o.slug) b.slug = o.slug;
		if (typeof o.name === "string" && o.name) b.name = o.name;
		if (typeof o.added === "number" && o.added > 0) b.added = Math.floor(o.added);
		if (typeof o.why === "string" && o.why) b.why = o.why;
		if (o.last_from === "him" || o.last_from === "her" || o.last_from === null) b.lastFrom = o.last_from;
		if (typeof o.last_at === "string" && o.last_at) b.lastAt = o.last_at;
		const ready = readReady(o.ready);
		if (ready) b.ready = ready;
		if (typeof o.app === "string" && o.app) b.app = o.app;
		if (typeof o.draft_in_ms === "number" && o.draft_in_ms >= 0) b.draftInMs = o.draft_in_ms;
		return b;
	}
	var LOOKS = new Set([
		"draft",
		"import",
		"other"
	]);
	var str = (v) => typeof v === "string" && v.trim() ? v : null;
	var lookOf = (v) => LOOKS.has(v) ? v : null;
	var whole = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
	function readRuns(v) {
		const o = v && typeof v === "object" ? v : {};
		const runs = new Map();
		for (const x of Array.isArray(o.runs) ? o.runs : []) {
			const r = x && typeof x === "object" ? x : {};
			const slug = str(r.slug);
			const look = lookOf(r.look);
			if (!slug || !look || runs.has(slug)) continue;
			const of = whole(r.of);
			runs.set(slug, {
				look,
				stage: str(r.stage)?.trim() ?? null,
				done: Math.min(whole(r.done), of),
				of,
				writing: typeof r.writing === "boolean" ? r.writing : look === "draft"
			});
		}
		const ended = [];
		for (const x of Array.isArray(o.ended) ? o.ended : []) {
			const r = x && typeof x === "object" ? x : {};
			const slug = str(r.slug);
			const look = lookOf(r.look);
			if (!slug || !look || r.status !== "done" && r.status !== "error" && r.status !== "cancelled") continue;
			ended.push({
				slug,
				look,
				status: r.status,
				at: str(r.at)
			});
		}
		return {
			now: str(o.now),
			runs,
			ended
		};
	}
	var HOLD = {
		no_reply: {
			label: "Don't reply",
			icon: "pause"
		},
		react: {
			label: "Just heart her message",
			icon: "heart"
		},
		wait: {
			label: "Don't text yet",
			icon: "clock"
		}
	};
	function ringFor(b, f) {
		const quiet = (spec) => ({
			spec,
			action: null
		});
		if (f.sending) {
			const of = Math.max(1, f.sending.of);
			const done = Math.max(0, Math.min(f.sending.done, of));
			return quiet({
				label: "Sending",
				tone: "green",
				busy: true,
				title: `Bubble ${Math.min(done + 1, of)} of ${of}.`,
				ring: {
					line: "parts",
					done,
					of
				}
			});
		}
		const look = f.run?.look ?? null;
		const stage = f.run?.stage ? `${f.run.stage}.` : null;
		if (f.importing || look === "import") {
			const run = look === "import" ? f.run : null;
			return quiet({
				label: "Importing",
				tone: "blue",
				busy: true,
				title: run && stage || "RizzBot is importing her.",
				ring: {
					line: "stages",
					done: run?.done ?? 0,
					of: run?.of ?? 0
				}
			});
		}
		if (!b) return null;
		if (f.drafting || look === "draft" && (f.run.writing || !f.ready)) return quiet({
			label: "Drafting",
			tone: "rose",
			busy: true,
			title: look === "draft" && stage || "RizzBot is writing her drafts.",
			ring: { line: "think" }
		});
		if (f.failed) return quiet({
			label: "Could not finish",
			tone: "red",
			title: f.failed,
			ring: {
				line: "red",
				badge: {
					kind: "icon",
					icon: "alert",
					tone: "red"
				}
			}
		});
		if (b.kind === "not-imported") {
			const open = !!f.open;
			return {
				spec: {
					label: "Import",
					tone: "rose",
					title: open ? "Not in RizzBot yet. Press to import her." : "Not in RizzBot yet. Open her, then press Import.",
					ring: {
						line: "dashes",
						badge: {
							kind: "icon",
							icon: "plus",
							tone: "ghost"
						}
					}
				},
				action: open ? "import" : null
			};
		}
		if (b.kind === "review") return {
			spec: {
				label: "Review",
				tone: "blue",
				title: `${b.why ?? "Her Tinder chat is waiting for your review in RizzBot."}${b.slug ? " Press to review it." : ""}`,
				ring: {
					line: "blue",
					badge: {
						kind: "icon",
						icon: "eye",
						tone: "blue"
					}
				}
			},
			action: b.slug ? "review" : null
		};
		if (f.ready && !f.behind && !f.moved) {
			const call = f.ready.hold ? HOLD[f.ready.hold] : null;
			if (call) return {
				spec: {
					label: call.label,
					tone: "muted",
					title: "RizzBot's call. Open her chat to see why.",
					ring: {
						line: "synced",
						badge: {
							kind: "icon",
							icon: call.icon,
							tone: "ghost"
						}
					}
				},
				action: null,
				ready: true
			};
			return {
				spec: {
					label: `${capital(plural(f.ready.lines, "draft"))} ready`,
					tone: "rose",
					title: "Open her chat to see them.",
					ring: {
						line: "rose",
						badge: {
							kind: "count",
							n: f.ready.lines
						}
					}
				},
				action: null,
				ready: true
			};
		}
		if (look === "other") return quiet({
			label: "Working",
			tone: "muted",
			busy: true,
			title: stage ?? "RizzBot is working on her.",
			ring: { line: "arc" }
		});
		if (b.kind === "busy") return quiet({
			label: "Busy",
			tone: "muted",
			busy: true,
			title: b.why ?? "Something is running for her in RizzBot. Her chat syncs once it ends.",
			ring: { line: "arc" }
		});
		if (f.syncing || f.behind) return quiet({
			label: "Syncing",
			tone: "blue",
			busy: true,
			title: "Sending her newest messages to RizzBot.",
			ring: { line: "arc" }
		});
		if (b.kind === "outdated") return quiet({
			label: "Outdated",
			tone: "grey",
			title: b.why ?? "Tinder has messages RizzBot does not. Open her chat to sync them.",
			ring: { line: "part" }
		});
		if (f.moved) return quiet({
			label: `Moved to ${f.moved}`,
			tone: "muted",
			title: "Nothing waits for you on Tinder.",
			ring: { line: "synced" }
		});
		const at = b.lastAt ? Date.parse(b.lastAt) : NaN;
		if (!f.tile && b.slug && b.lastFrom === "her" && Number.isFinite(at) && f.now - at < 6048e5) {
			if (f.full) return quiet({
				label: f.full.kind === "capacity" ? "At its limit" : "Used up",
				tone: "muted",
				title: f.full.sentence,
				ring: { line: "synced" }
			});
			return {
				spec: {
					label: "Your move",
					tone: "rose",
					title: "Her message is the newest. Press the dot to draft a reply.",
					ring: {
						line: "synced",
						badge: { kind: "dot" }
					}
				},
				action: "suggest"
			};
		}
		return quiet({
			label: f.tile ? "In RizzBot" : "Synced",
			tone: "green",
			title: b.added ? `${capital(plural(b.added, "new message"))} added to RizzBot.` : "RizzBot has every message.",
			ring: { line: "synced" }
		});
	}
	function asksForReply(r) {
		return !!r && (r.action === "suggest" || r.ready === true);
	}
	function girlUrl(origin, slug, review = false) {
		return `${origin}/chats/${encodeURIComponent(slug)}${review ? "?review=tinder" : ""}`;
	}
	function offerFor(s) {
		if (!s.connected) return { kind: "connect" };
		if (!s.onHerChat || s.group) return { kind: "hidden" };
		const name = s.name ?? "her";
		if (!((s.badge ? !!s.badge.slug && s.badge.kind !== "not-imported" : !!s.read) && s.existing)) {
			if (s.reading) return {
				kind: "importing",
				name,
				slug: null,
				say: "Reading her profile"
			};
			if (s.importing) return s.importing.slug ? {
				kind: "in",
				name,
				slug: s.importing.slug
			} : {
				kind: "importing",
				name,
				slug: null
			};
		}
		if (!s.badge) return s.read ? {
			kind: "in",
			...s.read
		} : { kind: "checking" };
		if (s.badge.kind === "not-imported") return {
			kind: "import",
			name
		};
		if (s.badge.slug) return {
			kind: "in",
			name: s.badge.name ?? name,
			slug: s.badge.slug
		};
		return { kind: "hidden" };
	}
	function importGate(s) {
		return s.openMatch === s.matchId ? "go" : "open-her-first";
	}
	function needsRecheck(b) {
		return b?.kind === "busy";
	}
	function toSend(s) {
		return s.ids.filter((id) => {
			if (s.version(id) !== s.sent.get(id)) return true;
			if (needsRecheck(s.badges.get(id)) && s.recheck(id)) return true;
			return !!s.again?.(id);
		});
	}
	function importEnd(status, body, message) {
		if (status >= 200 && status < 300 && typeof body?.slug === "string") return {
			kind: "started",
			slug: body.slug
		};
		if (status === 409 && body?.exists === true && typeof body.slug === "string") return {
			kind: "exists",
			slug: body.slug,
			name: typeof body.name === "string" ? body.name : body.slug
		};
		if (status === 401) return { kind: "connect" };
		if (status === 402) return {
			kind: "plan",
			message,
			full: !!readFullMeter(body?.full_meter)
		};
		if (status === 400 && body?.needs_profile === true) return {
			kind: "failed",
			message: typeof body.error === "string" && body.error.trim() ? body.error.trim() : "RizzBot needs her whole profile. Open her profile on Tinder, then press Import again.",
			retry: false
		};
		return {
			kind: "failed",
			message,
			retry: !(status === 400 || status === 413)
		};
	}
	var capital = (t) => t.charAt(0).toUpperCase() + t.slice(1);
	function plural(n, word) {
		return `${n === 0 ? "no" : n} ${word}${n === 1 ? "" : "s"}`;
	}
	var MAX_BODY = 8388608;
	var PATHS = [
		/^\/v2\/matches$/,
		/^\/updates$/,
		/^\/v1\/chat\/channels\/query$/,
		/^\/v1\/chat\/channels\/messages\/query$/,
		/^\/user\/[0-9a-f]{24}$/,
		/^\/v2\/profile$/,
		/^\/user\/matches\/[0-9a-f]{48}$/,
		/^\/v1\/chat\/channels\/messages$/
	];
	function apiTarget(url) {
		try {
			const u = new URL(url);
			if (u.origin !== "https://api.gotinder.com") return null;
			return PATHS.some((p) => p.test(u.pathname)) ? {
				path: u.pathname,
				query: u.searchParams
			} : null;
		} catch {
			return null;
		}
	}
	function readBody(body) {
		if (typeof body !== "string" || body.length > 65536) return null;
		try {
			return parseJson(body);
		} catch {
			return null;
		}
	}
	function parseAnswer(text) {
		if (!text || text.length > MAX_BODY) return null;
		try {
			return parseJson(text);
		} catch {
			return null;
		}
	}
	var INSTALLED = new WeakSet();
	function installHooks(win, sink) {
		if (INSTALLED.has(win)) return;
		INSTALLED.add(win);
		const deliver = (url, text, requestBody) => {
			const t = apiTarget(url);
			if (!t) return;
			const json = parseAnswer(text);
			if (json === null) return;
			try {
				sink(t.path, t.query, json, requestBody);
			} catch {}
		};
		const origFetch = win.fetch.bind(win);
		win.fetch = function(input, init) {
			const p = origFetch(input, init);
			let requestUrl = "";
			let requestBody = null;
			try {
				requestUrl = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
				if (apiTarget(requestUrl)) requestBody = readBody(init?.body);
			} catch {}
			p.then((resp) => {
				try {
					const url = resp.url || requestUrl;
					if (apiTarget(url)) resp.clone().text().then((t) => deliver(url, t, requestBody), () => {});
				} catch {}
			}, () => {});
			return p;
		};
		const XHR = win.XMLHttpRequest.prototype;
		const open = XHR.open;
		const send = XHR.send;
		const urls = new WeakMap();
		XHR.open = function(...args) {
			try {
				urls.set(this, new URL(String(args[1] ?? ""), win.location.href).href);
			} catch {
				urls.set(this, String(args[1] ?? ""));
			}
			return open.apply(this, args);
		};
		XHR.send = function(...args) {
			const url = urls.get(this) ?? "";
			if (apiTarget(url)) {
				const requestBody = readBody(args[0]);
				this.addEventListener("load", () => {
					try {
						if (this.responseType === "" || this.responseType === "text") deliver(url, this.responseText, requestBody);
					} catch {}
				});
			}
			return send.apply(this, args);
		};
	}
	function chatParts(doc, pathname) {
		const id = matchFromPath(pathname);
		if (!id) return null;
		let field = null;
		for (const t of Array.from(doc.getElementsByTagName("textarea"))) if (t.closest("form")?.querySelector("button[type=\"submit\"]")) {
			field = t;
			break;
		}
		const form = field?.closest("form") ?? null;
		const send = form?.querySelector("button[type=\"submit\"]") ?? null;
		const row = form?.parentElement ?? null;
		if (!field || !form || !send || !row) return null;
		const scroller = doc.getElementById(`SC.chat_${id}`);
		const log = scroller?.querySelector("[role=\"log\"]") ?? null;
		const list = log?.querySelector("ol") ?? null;
		return {
			id,
			field,
			form,
			send,
			row,
			scroller: log && list ? scroller : null,
			log: log && list ? log : null,
			list: log ? list : null,
			area: scroller
		};
	}
	function ownBubbles(list, text) {
		let n = 0;
		for (const li of Array.from(list?.querySelectorAll("li") ?? [])) {
			const t = li.querySelector(".text");
			if (t && (t.textContent ?? "").trim() === text && !li.querySelector(".msgBackground--received")) n++;
		}
		return n;
	}
	function chatMessages(list) {
		const out = [];
		for (const li of Array.from(list?.querySelectorAll("li") ?? [])) {
			const text = (li.querySelector(".text")?.textContent ?? "").trim();
			if (text) out.push({
				from: li.querySelector(".msgBackground--received") ? "her" : "him",
				text
			});
		}
		return out;
	}
	function atBottom(scroller) {
		return !!scroller && scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 80;
	}
	function chatPage(doc, win) {
		return {
			name: "Tinder",
			spot: () => chatParts(doc, win.location.pathname),
			messages: () => chatMessages(chatParts(doc, win.location.pathname)?.list ?? null),
			atFoot: atBottom,
			toFoot: (scroller) => {
				scroller.scrollTop = scroller.scrollHeight;
			},
			boxRoom: "0 16px",
			restGap: 0
		};
	}
	var ROW = /^\/app\/messages\/([0-9a-f]{48})\/?$/;
	var LED = new WeakMap();
	function matchOfLink(a, base) {
		const href = a.getAttribute("href");
		if (!href) return null;
		const had = LED.get(a);
		if (had && had.href === href && had.base === base) return had.id;
		let id = null;
		try {
			id = ROW.exec(new URL(href, base).pathname)?.[1] ?? null;
		} catch {}
		LED.set(a, {
			href,
			base,
			id
		});
		return id;
	}
	var ROW_STYLE = "position:absolute;top:2px;right:10px;z-index:5;pointer-events:auto";
	var TILE_STYLE = "position:absolute;top:6px;right:6px;z-index:5;pointer-events:auto";
	var TILE_REACH = 10;
	var CHECKED = new WeakSet();
	var AVATAR = new WeakMap();
	var LOOK = new WeakMap();
	function positioned(el, view) {
		if (CHECKED.has(el)) return;
		CHECKED.add(el);
		const h = el;
		if (view.getComputedStyle(h).position === "static" && h.style.position !== "relative") h.style.position = "relative";
	}
	function radiusOf(el, view, width) {
		const r = view.getComputedStyle(el).borderTopLeftRadius || "0";
		const n = parseFloat(r);
		if (!Number.isFinite(n)) return 0;
		return r.trim().endsWith("%") ? width * n / 100 : n;
	}
	function backgroundOf(el, view) {
		for (let n = el; n; n = n.parentElement) {
			const c = view.getComputedStyle(n).backgroundColor;
			if (c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c)) return c;
		}
		return "#111418";
	}
	function avatarOf(row, view) {
		const had = AVATAR.get(row);
		if (had && had.isConnected && row.contains(had)) return had;
		if (!row.getClientRects().length) return null;
		let best = null;
		let bestW = 0;
		for (const el of Array.from(row.querySelectorAll("*"))) {
			const b = el.getBoundingClientRect();
			if (b.width < 36 || b.width > 140 || Math.abs(b.width - b.height) > 3 || b.width <= bestW) continue;
			if (radiusOf(el, view, b.width) < b.width * .4) continue;
			best = el;
			bestW = b.width;
		}
		if (best) AVATAR.set(row, best);
		return best;
	}
	var ROW_CLASS = "messageListItem";
	var TILE_CLASS = "matchListItem";
	var ofClass = (doc, name) => Array.from(doc.getElementsByClassName(name));
	function rowLinks(doc) {
		const out = new Set();
		for (const el of ofClass(doc, ROW_CLASS)) {
			if (el.localName === "a") out.add(el);
			for (const a of Array.from(el.getElementsByTagName("a"))) if (a.hasAttribute("href")) out.add(a);
		}
		return [...out];
	}
	function tilePicture(a, link) {
		const first = a.firstElementChild;
		const p = first?.getBoundingClientRect();
		if (!first || !p || p.width < 36 || p.height < 36 || link.height - p.height <= 8) return link;
		const under = first.nextElementSibling;
		if (!under || under.localName === "rizzbot-connect-mark") return link;
		const u = under.getBoundingClientRect();
		return u.height > 0 && u.top >= p.bottom - 1 ? p : link;
	}
	var CLIPS = /^(hidden|auto|scroll|clip|overlay)$/;
	function clipperOf(el, view) {
		for (let n = el.parentElement; n && n !== el.ownerDocument.body; n = n.parentElement) {
			const cs = view.getComputedStyle(n);
			if (CLIPS.test(cs.overflowX) || CLIPS.test(cs.overflowY)) return n;
		}
		return null;
	}
	var px = (n) => `${Math.round(n * 10) / 10}px`;
	var boxStyle = (box, mount, m) => `position:absolute;left:${px(box.left - mount.left - m.clientLeft)};top:${px(box.top - mount.top - m.clientTop)};width:${px(box.width)};height:${px(box.height)};z-index:5;pointer-events:none`;
	function rowTargets(doc) {
		const out = [];
		const base = doc.location?.href ?? "https://tinder.com/";
		const view = doc.defaultView;
		for (const a of rowLinks(doc)) {
			const id = matchOfLink(a, base);
			if (!id || !view) continue;
			positioned(a, view);
			const av = avatarOf(a, view);
			if (!av) {
				out.push({
					id,
					node: a,
					style: ROW_STYLE
				});
				continue;
			}
			const box = av.getBoundingClientRect();
			let look = LOOK.get(av);
			if (!look || look.at !== base) LOOK.set(av, look = {
				radius: radiusOf(av, view, box.width),
				bg: backgroundOf(a, view),
				clip: null,
				at: base
			});
			out.push({
				id,
				node: a,
				style: boxStyle(box, a.getBoundingClientRect(), a),
				ring: {
					radius: look.radius,
					round: look.radius >= box.width / 2 - 1,
					bg: look.bg,
					corner: -3
				}
			});
		}
		for (const a of ofClass(doc, TILE_CLASS).filter((el) => el.localName === "a")) {
			const id = matchOfLink(a, base);
			if (!id || !view) continue;
			const link = a.getBoundingClientRect();
			if (!link.width || !link.height) {
				positioned(a, view);
				out.push({
					id,
					node: a,
					style: TILE_STYLE
				});
				continue;
			}
			const box = tilePicture(a, link);
			const own = view.getComputedStyle(a);
			const mount = CLIPS.test(own.overflowX) || CLIPS.test(own.overflowY) ? a.parentElement ?? a : a;
			positioned(mount, view);
			let look = LOOK.get(a);
			if (!look || look.at !== base) {
				const photo = a.firstElementChild;
				const radius = Math.max(radiusOf(a, view, box.width), photo ? radiusOf(photo, view, box.width) : 0);
				LOOK.set(a, look = {
					radius,
					bg: backgroundOf(mount, view),
					clip: clipperOf(mount, view),
					at: base
				});
			}
			const c = look.clip?.getBoundingClientRect();
			const inset = !!c && (box.top - TILE_REACH < c.top || box.bottom + TILE_REACH > c.bottom);
			out.push({
				id,
				node: mount,
				style: boxStyle(box, mount.getBoundingClientRect(), mount),
				ring: {
					radius: look.radius,
					bg: look.bg,
					inset,
					corner: -7
				}
			});
		}
		return out;
	}
	function findPanel(doc) {
		try {
			const markers = [
				"Looking for",
				"Essentials",
				"Basics",
				"Interests",
				"Lifestyle",
				"My anthem",
				"wish list",
				"About"
			];
			let best = null;
			let bestScore = 0;
			let bestLen = 1e9;
			const logs = Array.from(doc.querySelectorAll("[role=\"log\"]"));
			for (const el of Array.from(doc.querySelectorAll("div,section,aside,main,article"))) {
				if (logs.some((log) => log.contains(el) || el.contains(log))) continue;
				const t = el.innerText ?? el.textContent ?? "";
				if (t.length < 20 || t.length > 8e3) continue;
				let score = 0;
				for (const m of markers) if (t.includes(m)) score++;
				if (score >= 2 && (score > bestScore || score === bestScore && t.length <= bestLen)) {
					bestScore = score;
					bestLen = t.length;
					best = el;
				}
			}
			return best;
		} catch {
			return null;
		}
	}
	function panelLines(el) {
		return (el.innerText ?? el.textContent ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
	}
	function onUrlChange(win, cb, everyMs = 600) {
		let last = win.location.href;
		const check = () => {
			if (win.location.href !== last) {
				last = win.location.href;
				cb();
			}
		};
		const t = win.setInterval(check, everyMs);
		win.addEventListener("popstate", check);
		return () => {
			win.clearInterval(t);
			win.removeEventListener("popstate", check);
		};
	}
	var profileTiming = {
		settleMs: 1200,
		linkWaitMs: 3e3,
		loadMs: 6e3,
		drawMs: 1e3,
		readMs: 2e3,
		steps: 12,
		stepMs: 120,
		backMs: 2e3,
		pollMs: 50
	};
	function profilePath(matchId, personId) {
		return `/app/messages/${matchId}/profile/${personId}`;
	}
	function profileMatch(pathname) {
		const m = /^\/app\/messages\/([0-9a-f]{48})\/profile\/[0-9a-f]{24}\/?$/.exec(pathname);
		return m ? m[1] : null;
	}
	function onHer(d, matchId) {
		const p = d.win.location.pathname;
		return matchFromPath(p) === matchId || profileMatch(p) === matchId;
	}
	async function until$1(d, test, ms) {
		const end = d.now() + ms;
		for (;;) {
			if (test()) return true;
			if (d.now() >= end) return false;
			await d.sleep(profileTiming.pollMs);
		}
	}
	function profileLink(d, path) {
		const here = d.win.location;
		for (const a of Array.from(d.doc.querySelectorAll("a[href]"))) try {
			const u = new URL(a.getAttribute("href") ?? "", here.href);
			if (u.origin === here.origin && u.pathname === path) return a;
		} catch {}
		return null;
	}
	var SCROLLS = /^(auto|scroll|overlay)$/;
	function scrollBlockOf(el, d) {
		for (let n = el; n && n !== d.doc.body && n !== d.doc.documentElement; n = n.parentElement) if (SCROLLS.test(d.win.getComputedStyle(n).overflowY)) return n;
		return null;
	}
	function scrollerOf(el, d) {
		for (let n = el; n && n !== d.doc.body && n !== d.doc.documentElement; n = n.parentElement) if (SCROLLS.test(d.win.getComputedStyle(n).overflowY) && n.scrollHeight > n.clientHeight + 1) return n;
		const page = d.doc.scrollingElement;
		return page && page.scrollHeight > page.clientHeight + 1 ? page : null;
	}
	function herPanel(d) {
		const block = findPanel(d.doc);
		const name = d.name()?.trim().toLowerCase();
		if (!block || !name) return null;
		const shows = (el) => !!el && (el.textContent ?? "").toLowerCase().includes(name);
		return shows(block) || shows(scrollBlockOf(block, d)) ? block : null;
	}
	function joinReads(had, next) {
		for (let k = Math.min(had.length, next.length); k > 0; k--) {
			let same = true;
			for (let i = 0; i < k && same; i++) same = had[had.length - k + i] === next[i];
			if (same) return [...had, ...next.slice(k)];
		}
		return [...had, ...next];
	}
	async function readPanel(d, matchId) {
		const block = herPanel(d);
		if (!block) return null;
		let lines = panelLines(block);
		const box = scrollerOf(block, d);
		if (box) {
			const top = box.scrollTop;
			const end = d.now() + profileTiming.readMs;
			for (let i = 0; i < profileTiming.steps && d.now() < end; i++) {
				const before = box.scrollTop;
				if (before + box.clientHeight >= box.scrollHeight - 1) break;
				box.scrollTop = before + Math.max(1, box.clientHeight);
				if (box.scrollTop <= before) break;
				await d.sleep(profileTiming.stepMs);
				if (!onHer(d, matchId)) return null;
				const now = findPanel(d.doc);
				if (now) lines = joinReads(lines, panelLines(now));
			}
			box.scrollTop = top;
		}
		return lines.length ? { text: lines } : null;
	}
	async function captured(d, matchId) {
		await until$1(d, () => !onHer(d, matchId) || !!herPanel(d), profileTiming.drawMs);
		const panel = onHer(d, matchId) ? herPanel(d) : null;
		const text = panel ? panelLines(panel) : [];
		return {
			ok: true,
			panel: text.length ? { text } : null
		};
	}
	var navOf = (win) => {
		const n = win.navigation;
		return n && typeof n.entries === "function" ? n : null;
	};
	function spotOf(win) {
		return {
			key: navOf(win)?.currentEntry?.key ?? null,
			depth: win.history.length
		};
	}
	function pushedOver(win, before) {
		const nav = navOf(win);
		if (nav && before.key !== null) {
			const cur = nav.currentEntry;
			if (!cur || cur.key === before.key) return false;
			return nav.entries()[cur.index - 1]?.key === before.key;
		}
		return win.history.length > before.depth;
	}
	async function backToChat(d, matchId, before) {
		if (profileMatch(d.win.location.pathname) !== matchId || !pushedOver(d.win, before)) return;
		d.win.history.back();
		await until$1(d, () => matchFromPath(d.win.location.pathname) === matchId, profileTiming.backMs);
	}
	async function loadProfile(d, matchId) {
		if (d.hasFull()) return captured(d, matchId);
		const settle = d.openedAt + profileTiming.settleMs - d.now();
		if (settle > 0 && await until$1(d, d.hasFull, settle)) return captured(d, matchId);
		if (!onHer(d, matchId)) return {
			ok: false,
			why: "no-link"
		};
		const linkNow = () => {
			const her = d.personId();
			return her && onHer(d, matchId) ? profileLink(d, profilePath(matchId, her)) : null;
		};
		if (!linkNow() && !await until$1(d, () => d.hasFull() || !!linkNow(), profileTiming.linkWaitMs)) return {
			ok: false,
			why: "no-link"
		};
		if (d.hasFull()) return captured(d, matchId);
		const link = linkNow();
		if (!link) return {
			ok: false,
			why: "no-link"
		};
		const before = spotOf(d.win);
		link.click();
		const loaded = await until$1(d, d.hasFull, profileTiming.loadMs);
		let panel = null;
		if (loaded) {
			await until$1(d, () => !onHer(d, matchId) || !!herPanel(d), profileTiming.drawMs);
			if (onHer(d, matchId)) panel = await readPanel(d, matchId);
		}
		await backToChat(d, matchId, before);
		return loaded ? {
			ok: true,
			panel
		} : {
			ok: false,
			why: "not-loaded"
		};
	}
	var sendTiming = {
		typeMs: 1500,
		showMs: 4e3,
		confirmMs: 2e4,
		gapMs: 100,
		pollMs: 40
	};
	var sleep = (win, ms) => new Promise((r) => win.setTimeout(r, ms));
	async function until(win, test, ms) {
		const t0 = win.performance.now();
		for (;;) {
			if (test()) return true;
			if (win.performance.now() - t0 > ms) return false;
			await sleep(win, sendTiming.pollMs);
		}
	}
	function typeInto(win, field, text) {
		const set = Object.getOwnPropertyDescriptor(win.HTMLTextAreaElement.prototype, "value")?.set;
		field.focus();
		if (set) set.call(field, text);
		else field.value = text;
		field.dispatchEvent(new win.Event("input", { bubbles: true }));
	}
	var same = (a, b) => a.normalize("NFC").replace(/\s+/g, " ").trim() === b.normalize("NFC").replace(/\s+/g, " ").trim();
	async function sendBubbles(deps, bubbles, onStep) {
		const caret = caretOutOf(deps.doc, () => chatParts(deps.doc, deps.win.location.pathname)?.field ?? null);
		try {
			return await sendLine(deps, bubbles, onStep, caret.out);
		} finally {
			caret.out();
			caret.end();
		}
	}
	async function sendLine(deps, bubbles, onStep, caretOut) {
		const { doc, win } = deps;
		const parts = () => chatParts(doc, win.location.pathname);
		const first = parts();
		if (!first) return {
			ok: false,
			sent: 0,
			unsure: false,
			why: "Tinder's chat is not ready. Open her chat and try again."
		};
		const of = bubbles.length;
		const went = (n) => n ? `${n} of ${of} went out.` : "Nothing was sent.";
		const here = (p) => !!p && p.id === first.id;
		const takeBack = (text) => {
			const p = parts();
			if (!here(p) || !p.field.value) return true;
			if (p.field.value !== text) return false;
			typeInto(win, p.field, "");
			return p.field.value === "";
		};
		const stillThere = " The words are still in Tinder's field: delete them yourself.";
		for (let i = 0; i < of; i++) {
			const text = bubbles[i].trim();
			const stopped = (why, unsure = false) => ({
				ok: false,
				sent: i,
				unsure,
				why
			});
			const t = parts();
			if (!here(t)) return stopped(`You left her chat. ${went(i)}`);
			if (t.field.value) return stopped(`Tinder's message field has your own text in it. Send or clear it first. ${went(i)}`);
			onStep({
				n: i + 1,
				of,
				phase: "typing"
			});
			const shownBefore = ownBubbles(t.list, text);
			const answeredBefore = deps.answered(first.id);
			typeInto(win, t.field, text);
			if (!await until(win, () => {
				const p = parts();
				return here(p) && p.field.value === text && !p.send.disabled;
			}, sendTiming.typeMs)) {
				const out = takeBack(text);
				return stopped(`Tinder did not take the text. ${went(i)}${out ? "" : stillThere}`);
			}
			const ready = parts();
			if (!here(ready) || ready.field.value !== text || ready.send.disabled) {
				const out = takeBack(text);
				return stopped(`Tinder's chat changed while the message was being typed. ${went(i)}${out ? "" : stillThere}`);
			}
			ready.send.click();
			onStep({
				n: i + 1,
				of,
				phase: "sending"
			});
			const answered = () => deps.answersSince(first.id, answeredBefore).some((a) => same(a, text));
			if (!await until(win, () => {
				if (answered()) return true;
				const p = parts();
				return here(p) && (p.field.value === "" || ownBubbles(p.list, text) > shownBefore);
			}, sendTiming.showMs)) {
				const p = parts();
				if (here(p) && p.field.value === text) {
					const out = takeBack(text);
					return stopped(`Tinder did not send it. ${went(i)}${out ? "" : stillThere}`);
				}
				return stopped(`Message ${i + 1} of ${of} may have gone out: Tinder did not confirm it. Check the chat before you send anything else.`, true);
			}
			caretOut();
			if (!await until(win, answered, sendTiming.confirmMs)) return stopped(`Message ${i + 1} of ${of} may have gone out: Tinder did not confirm it. Check the chat before you send anything else.`, true);
			onStep({
				n: i + 1,
				of,
				phase: "sent"
			});
			if (i < of - 1) await sleep(win, sendTiming.gapMs);
		}
		return { ok: true };
	}
	var tinder_exports = __exportAll({
		SYNC_CHUNK: () => SYNC_CHUNK,
		behindTiming: () => behindTiming,
		runsTiming: () => runsTiming,
		start: () => start,
		stopTiming: () => stopTiming,
		timing: () => timing
	});
	var STALE_KEY = "tinder.staleSets";
	var STALE_SAID_KEY = "tinder.staleSaid";
	var URL_POLL_MS = 150;
	var behindTiming = { maxMs: 45e3 };
	var timing = {
		firstSyncMs: 2500,
		minGapMs: 5e3,
		retryMs: 3e4,
		recheckMs: 3e4,
		recheckMaxMs: 6e5,
		importRecheckMs: 2e4,
		importUsualMs: 23e3,
		uploadMs: 500,
		importDeadlineMs: 3e5
	};
	var stopTiming = {
		startWaitMs: 4e4,
		holdMs: 3e4
	};
	var runsTiming = {
		firstMs: 4e3,
		fastMs: 4e3,
		openMs: 1e4,
		idleMs: 3e4,
		startingMs: 1e4
	};
	var SYNC_CHUNK = {
		matches: 250,
		bytes: 25e5
	};
	var BUSY = "RizzBot is already working on her. Wait for it to finish.";
	function start(host, win) {
		const doc = win.document;
		const capture = new TinderCapture();
		const panel = new Panel(doc);
		const marks = new Marks(doc, () => rowTargets(doc));
		const badges = new Map();
		const girlOf = (id) => {
			const b = badges.get(id);
			if (b && (!b.slug || b.kind === "not-imported")) return null;
			const a = drafts.get(id);
			return a?.girl && (!b || seenAt(a) > (badgeAt.get(id) ?? 0)) ? a.girl : b ? { slug: b.slug } : null;
		};
		const isIn = (id) => !!girlOf(id);
		const mine = new Set();
		const wordsMayGo = (id) => !ONLY_HIS || mine.has(id) || importing.has(id);
		const sent = new Map();
		let over = createApi(host).connection();
		const inFlight = new Set();
		const importing = new Map();
		const reading = new Map();
		let addingNow = null;
		let uploaded = null;
		let held = false;
		let openedAt = Date.now();
		const hand = new Hand(win);
		const drafts = new DraftsWatch(() => createApi(host), () => refresh(), () => hand.gap());
		let runs = new Map();
		let runsNow = null;
		let runsTimer = null;
		let runsFlight = null;
		const starts = new Map();
		const failed = new Map();
		const badgeAt = new Map();
		const drawn = new Map();
		let sending = null;
		const stale = staleSets(host, STALE_KEY);
		const staleSaid = staleSets(host, STALE_SAID_KEY);
		const seenSends = new Map();
		const seenNews = new Map();
		const behind = new Map();
		const landed = new WeakMap();
		const starting = new Set();
		const tookBack = new Set();
		const stopping = new Map();
		const staying = new Set();
		const cardError = new Map();
		const boxError = new Map();
		const refused = new Map();
		const stopped = new Map();
		const pressFull = new Map();
		const meterOf = (id, now = Date.now()) => {
			const pressed = pressFull.get(id);
			if (pressed && !meterShown(pressed, void 0, now)) pressFull.delete(id);
			return meterShown(pressFull.get(id), drafts.get(id), now);
		};
		const chatMeterClock = new MeterClock(win, () => {
			const open = matchFromPath(win.location.pathname);
			if (open) drafts.refresh(open, { tinder_match: open }, true);
			refresh();
		});
		const ringMeterClock = new MeterClock(win, () => refresh());
		const boxText = new Map();
		let boxOf = matchFromPath(win.location.pathname);
		const inchat = new InChat(doc, win, {
			onSend: (setId, line) => void runSend(setId, line),
			onText: (setId, press) => void runMove(setId, press),
			onStay: (setId) => void runMove(setId, null),
			onSuggest: () => void runStart(null),
			onAsk: (text) => void runStart(text),
			onConnect: () => showConnect(),
			onImport: () => {
				const open = matchFromPath(win.location.pathname);
				if (open) pressImport(open);
			},
			onChat: () => chatChanged(),
			onOpen: () => {
				const open = matchFromPath(win.location.pathname);
				const slug = open ? girlOf(open)?.slug ?? importing.get(open)?.slug : null;
				if (slug) host.openTab(girlUrl(createApi(host).origin, slug));
			},
			onReimport: () => {
				const open = matchFromPath(win.location.pathname);
				if (open && isIn(open)) pressImport(open, "full");
			},
			onStop: () => void runStop()
		}, chatPage(doc, win));
		let syncing = false;
		let syncTimer = null;
		const clock = () => win.performance.now();
		let lastSync = 0;
		let syncDue = 0;
		let recheck = false;
		const askAgain = new Map();
		const lookAgain = (looks) => ({
			at: clock() + Math.min(timing.recheckMs * 2 ** looks, timing.recheckMaxMs),
			looks: looks + 1
		});
		let again = false;
		installHooks(win, (path, query, json, body) => {
			const before = capture.version;
			capture.ingest(path, query, json, body);
			if (capture.version !== before) {
				scheduleSync();
				refresh();
			}
		});
		function scheduleSync(delay) {
			const wait = delay ?? (lastSync ? Math.max(0, lastSync + timing.minGapMs - clock()) : timing.firstSyncMs);
			const due = clock() + wait;
			if (syncTimer !== null) {
				if (due >= syncDue) return;
				win.clearTimeout(syncTimer);
			}
			syncDue = due;
			syncTimer = win.setTimeout(() => {
				syncTimer = null;
				sync();
			}, wait);
		}
		function expireImports() {
			let gone = false;
			for (const [id, imp] of importing) if (Date.now() - imp.since > timing.importDeadlineMs) {
				importEnded(id, imp.over?.how ?? null);
				gone = true;
			}
			return gone;
		}
		async function sync() {
			const api = createApi(host);
			if (syncing || !api.connected()) return;
			if (api.connection() !== over) {
				over = api.connection();
				sent.clear();
				mine.clear();
				drafts.clear();
			}
			if (expireImports()) {
				drawRings();
				refresh();
			}
			const now = Date.now();
			const ids = toSend({
				ids: capture.matchIds(),
				version: (id) => capture.matchVersion(id),
				sent,
				badges,
				recheck: (id) => recheck || (askAgain.get(id)?.at ?? Infinity) <= clock(),
				...again ? { again: (id) => asksForReply(ringOf(id, now)) } : {}
			});
			recheck = false;
			again = false;
			for (const id of importing.keys()) if (!ids.includes(id)) ids.push(id);
			const batch = ids.flatMap((id) => {
				const ev = capture.evidence(id);
				const version = capture.matchVersion(id);
				const next = askAgain.get(id);
				if (next && ev) askAgain.set(id, lookAgain(version === sent.get(id) ? next.looks : 0));
				else if (next) askAgain.delete(id);
				if (!ev) return [];
				const whole = wordsMayGo(id);
				return [{
					id,
					version,
					whole,
					ev: whole ? ev : {
						matchId: ev.matchId,
						personId: ev.personId
					}
				}];
			});
			if (!batch.length) return scheduleWaits();
			syncing = true;
			const asked = Date.now();
			lastSync = clock();
			for (const b of batch) if (b.version !== sent.get(b.id)) inFlight.add(b.id);
			drawRings();
			let failed = false;
			let met = false;
			try {
				const queue = chunks(batch);
				for (const chunk of queue) try {
					const r = await api.call("POST", "/api/girls/tinder-sync", {
						matches: chunk.map((b) => b.ev),
						version: 2
					}, 6e4);
					let gotOn = false;
					for (const b of chunk) {
						sent.set(b.id, b.version);
						const imp = importing.get(b.id);
						const early = !!imp?.over && asked < imp.over.at;
						if (early) sent.delete(b.id);
						const lag = behind.get(b.id);
						if (b.whole && lag && lag.synced === null && b.version >= lag.version && !needsRecheck(readBadge(r.badges?.[b.id]) ?? void 0)) {
							lag.synced = drafts.moment();
							drafts.refresh(b.id, { tinder_match: b.id }, true);
							catchUp();
						}
						const badge = readBadge(r.badges?.[b.id]);
						if (!badge) continue;
						if (badge.kind === "not-imported") mine.delete(b.id);
						else mine.add(b.id);
						if (!b.whole && badge.kind !== "not-imported") {
							sent.delete(b.id);
							met = true;
							continue;
						}
						const was = badges.get(b.id);
						badges.set(b.id, badge);
						badgeAt.set(b.id, Date.now());
						if (!needsRecheck(badge)) {
							askAgain.delete(b.id);
							gotOn ||= inFlight.has(b.id) || needsRecheck(was);
						} else if (!askAgain.has(b.id)) askAgain.set(b.id, lookAgain(0));
						if (badge.added) drafts.runOver(b.id, { tinder_match: b.id }, badge.lastFrom === "her" ? "her" : "other");
						else if (was && was.kind !== badge.kind) drafts.refresh(b.id, { tinder_match: b.id }, true);
						if (badge.draftInMs !== void 0) {
							starts.set(b.id, Date.now() + badge.draftInMs);
							scheduleRuns();
						} else if ((badge.lastFrom !== "her" || badge.ready) && starts.delete(b.id)) scheduleRuns();
						if (imp?.over && !early) importEnded(b.id, imp.over.how);
					}
					if (gotOn) {
						for (const b of chunk) if (askAgain.has(b.id)) askAgain.set(b.id, lookAgain(0));
					}
				} catch (e) {
					if (e instanceof ApiError && e.status === 413 && chunk.length > 1) {
						const i = queue.indexOf(chunk);
						queue.splice(i + 1, 0, chunk.slice(0, chunk.length >> 1), chunk.slice(chunk.length >> 1));
						continue;
					}
					if (e instanceof ApiError && (e.status === 400 || e.status === 413)) {
						for (const b of chunk) sent.set(b.id, b.version);
						continue;
					}
					throw e;
				}
			} catch (e) {
				failed = !(e instanceof ApiError && e.status === 401);
			} finally {
				for (const b of batch) inFlight.delete(b.id);
				syncing = false;
				drawRings();
				refresh();
			}
			if (failed) return scheduleSync(timing.retryMs);
			if (again || recheck || capture.matchIds().some((id) => capture.matchVersion(id) !== sent.get(id) && capture.evidence(id))) return scheduleSync(met ? 0 : void 0);
			scheduleWaits();
		}
		function scheduleWaits() {
			const next = Math.min(importing.size ? clock() + timing.importRecheckMs : Infinity, ...[...askAgain.values()].map((a) => a.at));
			if (next < Infinity) scheduleSync(Math.max(timing.minGapMs, next - clock()));
		}
		function chunks(batch) {
			const out = [];
			let cur = [];
			let size = 0;
			for (const b of batch) {
				const n = new TextEncoder().encode(JSON.stringify(b.ev)).length;
				if (cur.length && (cur.length >= SYNC_CHUNK.matches || size + n > SYNC_CHUNK.bytes)) {
					out.push(cur);
					cur = [];
					size = 0;
				}
				cur.push(b);
				size += n;
			}
			if (cur.length) out.push(cur);
			return out;
		}
		const seenAt = (a) => {
			let t = landed.get(a);
			if (t === void 0) landed.set(a, t = Date.now());
			return t;
		};
		function readyOf(id) {
			const a = drafts.get(id);
			let ready = badges.get(id)?.ready ?? null;
			if (a?.girl && seenAt(a) >= (badgeAt.get(id) ?? 0)) ready = a.drafts ? {
				id: a.drafts.id,
				lines: a.drafts.lines.length,
				hold: a.drafts.hold?.kind ?? null
			} : null;
			return ready && stale.of(id) !== ready.id ? ready : null;
		}
		function movedOf(id) {
			const a = drafts.get(id);
			if (a?.girl && a.app && seenAt(a) >= (badgeAt.get(id) ?? 0)) return movedTo(a.app);
			return movedTo(badges.get(id)?.app);
		}
		function pressRing(id, action) {
			if (action === "import") return pressImport(id);
			if (action === "suggest") return void suggestFromList(id);
			const slug = badges.get(id)?.slug;
			if (slug) host.openTab(girlUrl(createApi(host).origin, slug, true));
		}
		function ringOf(id, now) {
			const badge = badges.get(id) ?? null;
			const slug = girlOf(id)?.slug ?? importing.get(id)?.slug ?? null;
			return ringFor(badge, {
				tile: capture.listedAs(id) === "new",
				syncing: inFlight.has(id),
				importing: importing.has(id) || reading.has(id),
				run: slug ? runs.get(slug) ?? null : null,
				drafting: starting.has(id) || drafts.drafting(id),
				ready: readyOf(id),
				sending: sending && sending.match === id ? {
					done: sending.done,
					of: sending.of
				} : null,
				behind: behind.has(id),
				failed: failed.get(id)?.ring ?? null,
				moved: movedOf(id),
				full: meterOf(id, now),
				now,
				open: matchFromPath(win.location.pathname) === id
			});
		}
		function cameBack() {
			if (again || !createApi(host).connected()) return;
			const now = Date.now();
			if (!askAgain.size && ![...badges.keys()].some((id) => asksForReply(ringOf(id, now)))) return;
			for (const a of askAgain.values()) a.looks = 0;
			recheck ||= askAgain.size > 0;
			again = true;
			scheduleSync();
		}
		function drawRings() {
			const connected = createApi(host).connected();
			const ids = new Set([
				...badges.keys(),
				...importing.keys(),
				...reading.keys()
			]);
			for (const id of marks.ids()) if (!ids.has(id) || !connected) {
				marks.set(id, null);
				drawn.delete(id);
			}
			if (!connected) return;
			const now = Date.now();
			let soonest = null;
			for (const id of ids) {
				const m = meterOf(id, now);
				if (m && (!soonest || Date.parse(m.resetsAt) < Date.parse(soonest.resetsAt))) soonest = m;
			}
			ringMeterClock.watch(soonest);
			for (const id of ids) {
				const r = ringOf(id, now);
				const sig = r ? signatureOf([r.spec, r.action]) : "";
				if (drawn.get(id) === sig) continue;
				drawn.set(id, sig);
				if (!r) {
					marks.set(id, null);
					continue;
				}
				const action = r.action;
				marks.set(id, {
					...r.spec,
					...action ? { onClick: () => pressRing(id, action) } : {}
				});
			}
		}
		function matchOfSlug(slug) {
			for (const [id, b] of badges) if (b.slug === slug) return id;
			for (const [id, imp] of importing) if (imp.slug === slug) return id;
			return null;
		}
		function working() {
			if (runs.size || importing.size || starting.size) return true;
			for (const id of badges.keys()) if (drafts.drafting(id)) return true;
			return false;
		}
		function nextRunsRead() {
			const now = Date.now();
			let next = working() ? runsTiming.fastMs : hand.rests() ? handTiming.restGapMs : runsTiming.idleMs;
			const open = matchFromPath(win.location.pathname);
			if (!hand.rests() && open && isIn(open)) next = Math.min(next, runsTiming.openMs);
			for (const [id, at] of starts) if (now - at > runsTiming.startingMs) starts.delete(id);
			else next = Math.min(next, now - at < draftTiming.slackMs ? at - now + draftTiming.slackMs : runsTiming.fastMs);
			return next;
		}
		function scheduleRuns(delay = nextRunsRead()) {
			if (runsTimer !== null) win.clearTimeout(runsTimer);
			runsTimer = win.setTimeout(() => {
				runsTimer = null;
				readRunsNow();
			}, delay);
		}
		function readRunsNow() {
			if (runsFlight) return runsFlight;
			const api = createApi(host);
			if (!api.connected() || doc.visibilityState === "hidden") return Promise.resolve();
			runsFlight = (async () => {
				try {
					const asked = Date.now();
					const r = readRuns(await api.call("GET", `/api/connect/runs${runsNow ? `?since=${encodeURIComponent(runsNow)}` : ""}`, void 0, 15e3));
					runs = r.runs;
					if (r.now) runsNow = r.now;
					const ended = [...r.ended].sort((a, b) => (Date.parse(a.at ?? "") || 0) - (Date.parse(b.at ?? "") || 0));
					for (const e of ended) runEnded(e, asked, r.ended);
					for (const [id, imp] of importing) {
						if (!imp.slug || imp.over || asked < imp.since || runs.get(imp.slug)?.look === "import") continue;
						const how = ended.find((e) => e.look === "import" && e.slug === imp.slug)?.status ?? "done";
						imp.over = {
							at: Date.now(),
							how
						};
						sent.delete(id);
						scheduleSync(0);
						if (!capture.evidence(id)) importEnded(id, how === "done" && !isIn(id) ? null : how);
					}
					const open = matchFromPath(win.location.pathname);
					const slug = open ? girlOf(open)?.slug : null;
					if (open && slug && runs.has(slug) && !drafts.get(open)?.job) drafts.refresh(open, { tinder_match: open }, true);
				} catch {} finally {
					runsFlight = null;
					refresh();
					scheduleRuns();
				}
			})();
			return runsFlight;
		}
		function stoppedFor(id, ring, chat) {
			if (matchFromPath(win.location.pathname) === id) stopped.set(id, chat);
			else failed.set(id, {
				ring,
				chat
			});
		}
		const heardOver = new WeakSet();
		function importsHeard() {
			for (const [id, imp] of importing) {
				const a = drafts.get(id);
				if (!a || imp.from === void 0 || imp.over || !readSince(id, imp.from)) continue;
				if (a.job?.look === "import") imp.seen = true;
				else if ((a.girl || imp.seen) && !heardOver.has(a)) {
					heardOver.add(a);
					readRunsNow();
				}
			}
		}
		function importEnded(id, how) {
			importing.delete(id);
			const ok = how !== null && how !== "error" && isIn(id);
			const u = uploaded;
			if (u?.match === id) {
				uploaded = null;
				if (panel.isShowing(u.card)) {
					if (ok) panel.show(u.done());
					else release();
				}
			}
			if (how === "error" || how === "done" && !ok) importFailed(id);
		}
		function importFailed(id) {
			const b = badges.get(id);
			if (!isIn(id)) stoppedFor(id, "RizzBot could not import her. Open her chat and press Import again.", "RizzBot could not import her. Press Import again.");
			else if (b?.lastFrom !== "him" && !b?.ready) stoppedFor(id, "She is in RizzBot, but her drafts did not come. Open her chat to try again.", "She is in RizzBot, but her drafts did not come. Press Suggest.");
			else stoppedFor(id, "RizzBot could not finish her import. Open her chat to try again.", "RizzBot could not finish her import. Press Re-import her profile in the menu to try again.");
		}
		function runEnded(e, asked, read) {
			const id = matchOfSlug(e.slug);
			if (!id) return;
			const look = e.look;
			if ((starts.get(id) ?? Infinity) <= Date.now()) starts.delete(id);
			if (look === "import" || needsRecheck(badges.get(id))) {
				const waits = askAgain.get(id);
				if (waits) waits.looks = 0;
				recheck = true;
				scheduleSync(0);
			}
			const drafting = runs.get(e.slug)?.look === "draft";
			const since = drafts.expectedSince(id);
			const endedAt = e.at ? Date.parse(e.at) : NaN;
			const before = since !== null && asked < since;
			const superseded = read.some((o) => o !== e && o.slug === e.slug && o.look === "draft" && Date.parse(o.at ?? "") > endedAt);
			const earlier = before || superseded;
			const endedBefore = since !== null && !(endedAt >= since);
			if (badges.get(id)?.slug) {
				if (look === "draft" && e.status === "error" && !earlier && !drafting) drafts.runOver(id, { tinder_match: id }, "ended");
				else if (look === "draft" && !endedBefore && !drafting) drafts.runOver(id, { tinder_match: id }, "other");
				else drafts.refresh(id, { tinder_match: id }, true);
			}
			if (look === "other") return;
			if (e.status === "error") {
				if (look === "import") {
					if (!importing.has(id)) importFailed(id);
					return;
				}
				const ring = "RizzBot could not finish her drafts. Open her chat to try again.";
				const chat = "RizzBot could not finish her drafts. Try again.";
				if (drafting || earlier) return;
				stoppedFor(id, ring, chat);
			} else if (e.status === "done") {
				failed.delete(id);
				stopped.delete(id);
			}
		}
		async function suggestFromList(id) {
			if (matchFromPath(win.location.pathname) === id) return void runStart(null);
			if (starting.has(id)) return;
			failed.delete(id);
			pressFull.delete(id);
			starting.add(id);
			drafts.begin(id);
			refresh();
			let started = false;
			try {
				await settle(id);
				const r = await pressSuggest(createApi(host), { tinder_match: id });
				started = r.started;
				if (r.started) drafts.expect(id, { tinder_match: id }, r.joined);
				else if (r.why !== "busy") stoppedFor(id, "RizzBot did not start her drafts. Open her chat to try again.", "RizzBot did not start her drafts. Try again.");
			} catch (e) {
				const full = fullMeterOf(e);
				if (full) {
					pressFull.set(id, full);
					return;
				}
				const why = e instanceof Error ? e.message : null;
				stoppedFor(id, why ?? "RizzBot could not be reached. Open her chat to try again.", why ?? "RizzBot could not be reached. Try again.");
			} finally {
				if (!started) drafts.wait(id, false);
				starting.delete(id);
				refresh();
				scheduleRuns(runsTiming.fastMs);
			}
		}
		function offer() {
			const open = matchFromPath(win.location.pathname);
			const imp = open ? importing.get(open) : void 0;
			const took = !!open && imp?.from !== void 0 && (drafts.expected(open) || readSince(open, imp.from));
			const o = offerFor({
				connected: createApi(host).connected(),
				onHerChat: !!open,
				group: !!open && capture.isGroup(open),
				name: open ? capture.nameOf(open) : null,
				badge: open ? badges.get(open) ?? null : null,
				read: open ? drafts.get(open)?.girl ?? null : null,
				importing: imp ? { slug: took ? imp.slug : null } : null,
				reading: !!open && reading.has(open),
				existing: !!open && (reading.get(open) ?? imp?.existing ?? false)
			});
			const why = open ? stopped.get(open) : void 0;
			return why && o.kind === "import" ? {
				...o,
				say: why
			} : o;
		}
		function chatMoved() {
			const moved = (id, at = Infinity) => {
				const answer = drafts.get(id);
				if (sent.get(id) !== capture.matchVersion(id) || needsRecheck(badges.get(id)) || importing.has(id)) behind.set(id, {
					since: Date.now(),
					had: answer,
					version: capture.matchVersion(id),
					synced: null
				});
				if (answer?.drafts && !(Date.parse(answer.drafts.created_at) >= at)) stale.add(id, answer.drafts.id);
				if (answer?.said?.at && !(Date.parse(answer.said.at) >= at)) staleSaid.add(id, answer.said.at);
			};
			for (const id of capture.sentIds()) {
				const sends = capture.sentCount(id);
				if (sends <= (seenSends.get(id) ?? 0)) continue;
				seenSends.set(id, sends);
				moved(id);
			}
			for (const [id, b] of badges) {
				const newest = capture.newestOf(id);
				const has = b.lastAt ? Date.parse(b.lastAt) : b.lastFrom === null ? 0 : importing.get(id)?.upTo ?? NaN;
				if (!newest || !(newest.at > has + 1e3) || seenNews.get(id) === newest.at) continue;
				seenNews.set(id, newest.at);
				if (newest.from === "her" || !behind.has(id)) moved(id, newest.at);
			}
			for (const [id, b] of behind) {
				const answer = drafts.get(id);
				const asked = answer ? drafts.askedAt(answer) : null;
				if (b.synced !== null && !!answer && answer !== b.had && asked !== null && asked > b.synced || Date.now() - b.since > behindTiming.maxMs) behind.delete(id);
			}
		}
		let catching = false;
		function catchUp() {
			if (catching) return;
			catching = true;
			win.setTimeout(() => {
				catching = false;
				refresh();
				if ([...behind.values()].some((b) => b.synced !== null)) catchUp();
			}, 300);
		}
		function drawInChat() {
			const open = matchFromPath(win.location.pathname);
			const o = offer();
			if (open && (o.kind === "in" || o.kind === "checking")) drafts.refresh(open, { tinder_match: open });
			const answer = open ? drafts.get(open) : void 0;
			if (answer && !landed.has(answer)) landed.set(answer, Date.now());
			chatMoved();
			importsHeard();
			const mine = sending && sending.match === open ? sending : null;
			const note = open ? cardError.get(open) : void 0;
			const drafting = !!open && (drafts.drafting(open) || starting.has(open));
			const imp = open ? importing.get(open) : void 0;
			const importingHer = o.kind === "importing" || !!imp || answer?.job?.look === "import";
			const none = importingHer && !!open && !starting.has(open) && !drafts.expected(open) && answer?.job?.look !== "draft" && !(o.kind === "importing" && imp ? imp.lines : linesDue(open));
			const wait = open && !none ? drafts.wait(open, drafting || o.kind === "importing") : null;
			const busy = open ? refused.get(open) : void 0;
			if (open && busy && answer && readSince(open, busy.from) && (!answer.job || (answer.drafts?.id ?? null) !== busy.set)) {
				refused.delete(open);
				if (boxError.get(open) === BUSY) boxError.delete(open);
			}
			const stopAt = open ? stopping.get(open) : void 0;
			if (open && stopAt !== void 0 && stopAt > 0 && (!drafting || Date.now() - stopAt > stopTiming.holdMs)) stopping.delete(open);
			const meter = open && o.kind === "in" ? meterOf(open) : null;
			chatMeterClock.watch(meter);
			inchat.render(inChatView({
				offer: o.kind === "importing" ? {
					...o,
					wait
				} : o,
				answer,
				drafting,
				wait,
				importing: !!imp,
				starting: !!open && starting.has(open),
				sending: mine ? {
					line: mine.line,
					done: mine.done,
					of: mine.of
				} : null,
				shown: mine ? mine.set : null,
				staleSet: open ? answer?.drafts && maybeOld(open, answer.drafts) ? answer.drafts.id : stale.of(open) : null,
				staleSaid: open ? staleSaid.of(open) : null,
				behind: !!open && behind.has(open),
				stopping: !!open && stopping.has(open),
				reimporting: !!open && (addingNow !== null || importingHer),
				full: meterNote(meter, createApi(host).origin),
				staying: !!open && staying.has(open)
			}), {
				card: note && note.set === answer?.drafts?.id ? note.text : null,
				box: open ? boxError.get(open) ?? failedLine(answer, drafting) ?? stopped.get(open) ?? null : null
			}, open, open ? capture.hasMessages(open) : null);
		}
		function refresh() {
			drawInChat();
			drawRings();
			if (!held) panel.render({ kind: "hidden" });
		}
		async function settle(id) {
			const until = Date.now() + 8e3;
			while (Date.now() < until && (inFlight.has(id) || capture.matchVersion(id) !== sent.get(id) && !!capture.evidence(id))) {
				if (!syncing) scheduleSync(0);
				await new Promise((r) => win.setTimeout(r, 150));
			}
		}
		const linesDue = (id) => capture.newestOf(id)?.from !== "him";
		const readSince = (id, from) => {
			const a = drafts.get(id);
			return !!a && (drafts.askedAt(a) ?? 0) > from;
		};
		function maybeOld(id, set) {
			if (badges.has(id)) return false;
			const newest = capture.newestOf(id);
			return newest ? Date.parse(set.created_at) < newest.at : capture.hasMessages(id) !== false;
		}
		async function runStart(text) {
			const open = matchFromPath(win.location.pathname);
			if (!open || starting.has(open)) return;
			const who = { tinder_match: open };
			boxError.delete(open);
			cardError.delete(open);
			failed.delete(open);
			stopped.delete(open);
			pressFull.delete(open);
			stopping.delete(open);
			refused.delete(open);
			starting.add(open);
			tookBack.delete(open);
			drafts.begin(open, { asked: !!text });
			refresh();
			let started = false;
			try {
				await settle(open);
				const api = createApi(host);
				const r = await pressUntilFree(win, () => text ? askRizzBot(api, who, text, drafts.get(open)?.drafts?.id ?? null) : pressSuggest(api, who), () => stopping.has(open));
				started = !!r?.started;
				if (!r) tookBack.add(open);
				else if (r.started) {
					if (text && matchFromPath(win.location.pathname) === open) inchat.clearBox();
					boxText.delete(open);
					drafts.expect(open, who, r.joined);
				} else if (r.why === "busy") {
					boxError.set(open, BUSY);
					refused.set(open, {
						from: drafts.moment(),
						set: drafts.get(open)?.drafts?.id ?? null
					});
					drafts.refresh(open, who, true);
				} else boxError.set(open, "RizzBot did not start. Try again.");
			} catch (e) {
				const full = fullMeterOf(e);
				if (full) pressFull.set(open, full);
				else boxError.set(open, e instanceof Error ? e.message : "RizzBot could not be reached. Try again.");
			} finally {
				if (!started) drafts.wait(open, false);
				starting.delete(open);
				refresh();
				scheduleRuns(runsTiming.fastMs);
			}
		}
		async function runStop() {
			const open = matchFromPath(win.location.pathname);
			if (!open || stopping.has(open)) return;
			const who = { tinder_match: open };
			stopping.set(open, 0);
			boxError.delete(open);
			stopped.delete(open);
			refresh();
			try {
				const until = Date.now() + stopTiming.startWaitMs;
				while (starting.has(open) && Date.now() < until) await new Promise((r) => win.setTimeout(r, 150));
				if (tookBack.delete(open)) return void stopping.delete(open);
				const stopped = await stopDraft(createApi(host), who);
				if (stopping.get(open) !== 0) return;
				stopping.set(open, Date.now());
				drafts.runOver(open, who, stopped ? "stopped" : "other");
			} catch (e) {
				if (stopping.get(open) !== 0) return;
				stopping.delete(open);
				boxError.set(open, e instanceof Error ? e.message : "RizzBot could not be reached. Try again.");
			} finally {
				refresh();
				scheduleRuns(runsTiming.fastMs);
			}
		}
		const moves = new Moves(doc, win);
		async function runMove(setId, press) {
			const open = matchFromPath(win.location.pathname);
			const answer = open ? drafts.get(open) : void 0;
			if (!open || !answer?.girl || answer.drafts?.id !== setId) return;
			const { slug } = answer.girl;
			cardError.delete(open);
			boxError.delete(open);
			stopped.delete(open);
			if (press) copyForText(doc, press, answer.drafts.move?.number ?? null).then((note) => {
				if (!note || matchFromPath(win.location.pathname) !== open) return;
				refresh();
				inchat.say(note);
			});
			else {
				staying.add(open);
				refresh();
			}
			try {
				const api = createApi(host);
				await moves.tell(() => press ? moveChat(api, slug, press.app) : stayHere(api, slug, setId, "tinder"), () => stillOwed(api, { tinder_match: open }, setId, press ? answer.app : void 0));
				cardError.delete(open);
			} catch (e) {
				cardError.set(open, {
					set: setId,
					text: e instanceof Error ? e.message : "RizzBot could not be reached. Try again."
				});
				if (!press) staying.delete(open);
			}
			scheduleSync(0);
			refresh();
			await drafts.look(open, { tinder_match: open });
			if (!press) staying.delete(open);
			refresh();
		}
		async function runSend(setId, line) {
			const open = matchFromPath(win.location.pathname);
			const answer = open ? drafts.get(open) : void 0;
			if (!open || !answer?.girl || !answer.drafts || answer.drafts.id !== setId) return;
			if (stale.of(open) === setId) return;
			if (sending) {
				if (sending.match !== open) {
					cardError.set(open, {
						set: setId,
						text: "A line is still going out in another chat. Wait for it to finish."
					});
					refresh();
				}
				return;
			}
			if (reading.has(open)) {
				cardError.set(open, {
					set: setId,
					text: "RizzBot is reading her profile. Send again in a moment."
				});
				refresh();
				return;
			}
			const set = answer.drafts;
			const girl = answer.girl;
			const bubbles = bubblesOf(line.text);
			if (!bubbles.length) return;
			cardError.delete(open);
			boxError.delete(open);
			stopped.delete(open);
			const going = {
				match: open,
				set,
				line: line.index,
				done: 0,
				of: bubbles.length
			};
			sending = going;
			const prev = stale.of(open);
			let r;
			try {
				refresh();
				r = await sendBubbles({
					doc,
					win,
					answered: (id) => capture.sentCount(id),
					answersSince: (id, from) => capture.sendsSince(id, from)
				}, bubbles, (step) => {
					if (step.phase === "sending" && step.n === 1) stale.add(open, set.id);
					going.done = step.phase === "sent" ? step.n : step.n - 1;
					refresh();
				});
			} catch {
				r = {
					ok: false,
					sent: going.done,
					unsure: true,
					why: "Something went wrong while sending. Check the chat before you send anything else."
				};
			} finally {
				sending = null;
			}
			if (r.ok) {
				stale.add(open, set.id);
				refresh();
				try {
					await sendDraft(createApi(host), girl.slug, set, line, "tinder");
				} catch {}
				scheduleSync(0);
				drafts.refresh(open, { tinder_match: open }, true);
				return;
			}
			if (r.sent > 0 || r.unsure) {
				stale.add(open, set.id);
				boxError.set(open, r.why);
				scheduleSync(0);
			} else {
				if (stale.of(open) === set.id && !behind.has(open)) stale.put(open, prev);
				cardError.set(open, {
					set: set.id,
					text: r.why
				});
			}
			refresh();
		}
		const release = () => {
			held = false;
			refresh();
		};
		let askingToConnect = false;
		function showConnect() {
			held = true;
			askingToConnect = true;
			panel.show({
				kind: "card",
				icon: "warn",
				title: "Connect RizzBot",
				text: ["One press links this browser to your RizzBot account. Then come back here."],
				buttons: [{
					label: "Connect",
					primary: true,
					icon: "link",
					onClick: () => openConnect(host, win.navigator.userAgent)
				}],
				onClose: () => {
					askingToConnect = false;
					release();
				}
			});
		}
		function pressImport(matchId, onExisting) {
			if (importing.has(matchId) || reading.has(matchId)) return;
			if (sending) return notWhileSending(onExisting);
			if (addingNow) return stillAdding(addingNow.name);
			if (importGate({
				matchId,
				openMatch: matchFromPath(win.location.pathname)
			}) === "open-her-first") {
				const name = capture.nameOf(matchId) ?? "her";
				held = true;
				panel.show({
					kind: "card",
					icon: "warn",
					title: `Open ${name} first`,
					text: [`Click ${name} on Tinder to open her chat, then press Import again.`],
					onClose: release
				});
				return;
			}
			stopped.delete(matchId);
			readThenImport(matchId, onExisting);
		}
		let waitNotice = false;
		let lastAdding = null;
		function stillAdding(name) {
			held = true;
			waitNotice = true;
			panel.show({
				kind: "card",
				icon: "warn",
				title: `Still adding ${name}`,
				text: [`RizzBot is still adding ${name}. Wait for it to finish.`],
				onClose: () => {
					waitNotice = false;
					if (addingNow && lastAdding) adding(lastAdding.name, lastAdding.value, lastAdding.step);
					else release();
				}
			});
		}
		function adding(name, value, step) {
			lastAdding = {
				name,
				value,
				step
			};
			if (!waitNotice) panel.show({
				kind: "card",
				title: `Adding ${name}`,
				text: [],
				icon: "spin",
				progress: {
					value,
					step
				}
			});
		}
		function doneAdding() {
			addingNow = null;
			waitNotice = false;
			lastAdding = null;
		}
		const readBar = (ms) => .05 + .4 * (1 - Math.exp(-ms / 3e3));
		async function readThenImport(matchId, onExisting) {
			const existing = isIn(matchId);
			reading.set(matchId, existing);
			const name = capture.nameOf(matchId) ?? "her";
			addingNow = {
				match: matchId,
				name
			};
			held = true;
			if (!existing && linesDue(matchId)) drafts.begin(matchId, { usualMs: timing.importUsualMs });
			const began = Date.now();
			let creeping = true;
			const creep = () => {
				if (!creeping) return;
				adding(name, readBar(Date.now() - began), "Reading her profile");
				win.setTimeout(creep, 100);
			};
			creep();
			refresh();
			let read;
			try {
				read = await loadProfile({
					doc,
					win,
					hasFull: () => capture.hasFullProfile(matchId),
					personId: () => capture.personOf(matchId),
					name: () => capture.nameOf(matchId),
					openedAt,
					now: () => Date.now(),
					sleep: (ms) => new Promise((r) => win.setTimeout(r, ms))
				}, matchId);
			} catch {
				read = {
					ok: false,
					why: "not-loaded"
				};
			} finally {
				reading.delete(matchId);
				creeping = false;
			}
			if (read.ok) await runImport(matchId, onExisting, read.panel, {
				from: readBar(Date.now() - began),
				existing
			});
			else {
				doneAdding();
				notRead(onExisting === "full");
				refresh();
			}
			if (!importing.has(matchId)) drafts.wait(matchId, false);
		}
		function notWhileSending(onExisting) {
			held = true;
			panel.show({
				kind: "card",
				icon: "warn",
				title: "Not imported yet",
				text: [`A line is going out on Tinder. Once it is out, press ${onExisting === "full" ? "Re-import her profile" : "Import"} again.`],
				onClose: release
			});
			refresh();
		}
		function notRead(reimport) {
			held = true;
			panel.show({
				kind: "card",
				icon: "error",
				tone: "error",
				title: "Could not read her profile",
				text: [reimport ? "Open her profile on Tinder, then press Re-import her profile again." : "Open her profile on Tinder, then press Import again."],
				onClose: release
			});
		}
		async function runImport(matchId, onExisting, profile, go = {}) {
			if (importing.has(matchId) || reading.has(matchId)) return;
			if (sending) {
				if (addingNow?.match === matchId) doneAdding();
				return notWhileSending(onExisting);
			}
			if (addingNow && addingNow.match !== matchId) return stillAdding(addingNow.name);
			const name = capture.nameOf(matchId) ?? "her";
			const from = go.from ?? .05;
			const existing = go.existing ?? isIn(matchId);
			if (!capture.hasFullProfile(matchId)) {
				doneAdding();
				notRead(onExisting === "full");
				return refresh();
			}
			const payload = capture.importPayload(matchId, profile);
			if (!payload) {
				doneAdding();
				held = true;
				panel.show({
					kind: "card",
					icon: "error",
					tone: "error",
					title: "Could not read her yet",
					text: ["Reload her chat on Tinder, wait for her profile to show, and press Import again."],
					onClose: release
				});
				return refresh();
			}
			addingNow = {
				match: matchId,
				name
			};
			held = true;
			const lines = !existing && !onExisting && linesDue(matchId);
			if (lines && go.from === void 0) drafts.begin(matchId, { usualMs: timing.importUsualMs });
			const upTo = capture.newestOf(matchId)?.at ?? 0;
			importing.set(matchId, {
				slug: null,
				since: Date.now(),
				existing,
				lines,
				upTo
			});
			refresh();
			const api = createApi(host);
			const started = Date.now();
			let bar = true;
			const tick = () => {
				if (!bar) return;
				const f = Math.min(1, (Date.now() - started) / timing.uploadMs);
				adding(name, from + (.95 - from) * f, "Sending to RizzBot");
				if (f < 1) win.setTimeout(tick, 50);
			};
			tick();
			let end;
			let plan = null;
			try {
				end = importEnd(200, await api.call("POST", "/api/girls/from-tinder-web", onExisting ? {
					...payload,
					on_existing: onExisting
				} : payload, 9e4), "");
			} catch (e) {
				plan = planLinkFor(e, api.origin);
				end = e instanceof ApiError ? importEnd(e.status, e.body, e.message) : importEnd(0, null, e instanceof Error ? e.message : "Something went wrong.");
			}
			const rest = timing.uploadMs - (Date.now() - started);
			if (rest > 0) await new Promise((r) => win.setTimeout(r, rest));
			bar = false;
			doneAdding();
			if (end.kind === "started") {
				const slug = end.slug;
				importing.set(matchId, {
					slug,
					since: Date.now(),
					existing,
					lines,
					upTo,
					from: drafts.moment()
				});
				if (lines) drafts.expect(matchId, { tinder_match: matchId });
				else drafts.refresh(matchId, { tinder_match: matchId }, true);
				const photos = Array.isArray(payload.user?.photos) ? payload.user.photos.length : 0;
				const messages = Array.isArray(payload.messages) ? payload.messages.length : 0;
				const card = (over) => ({
					kind: "card",
					tone: "ok",
					icon: "ok",
					title: "Upload complete",
					text: [over ? `${name} is in RizzBot.` : `RizzBot is ${onExisting === "chat" ? "syncing" : "importing"} ${name} now.`],
					checklist: [
						...onExisting === "chat" ? [] : [{
							label: "Her profile",
							detail: photos ? plural(photos, "photo") : "profile",
							state: "done"
						}],
						{
							label: "Your chat",
							detail: messages ? plural(messages, "message") : "no messages yet",
							state: "done"
						},
						over ? {
							label: onExisting === "chat" ? "Synced in RizzBot" : "Imported in RizzBot",
							state: "done"
						} : {
							label: onExisting === "chat" ? "Syncing in RizzBot" : "Importing in RizzBot",
							state: "running"
						}
					],
					link: {
						label: "Open in RizzBot",
						icon: "open",
						first: true,
						href: girlUrl(api.origin, girlOf(matchId)?.slug ?? slug)
					},
					onClose: release
				});
				uploaded = {
					match: matchId,
					card: card(false),
					done: () => card(true)
				};
				panel.show(uploaded.card);
				recheck = true;
				scheduleSync(timing.importRecheckMs);
				scheduleRuns(runsTiming.fastMs);
			} else {
				importing.delete(matchId);
				drafts.wait(matchId, false);
				if (end.kind === "exists") panel.show({
					kind: "card",
					icon: "warn",
					title: "Already in your chats",
					text: [`${end.name} is in RizzBot already. Bring in her newest messages, or import her whole profile again.`, "Sync chat only adds what's new. If RizzBot isn't sure where a message goes, the copy waits for your review on her page."],
					keep: true,
					buttons: [
						{
							label: "Sync chat only",
							blue: true,
							icon: "sync",
							onClick: () => void runImport(matchId, "chat", profile)
						},
						{
							label: "Full re-import",
							icon: "retry",
							onClick: () => void runImport(matchId, "full", profile)
						},
						{
							label: "Cancel",
							quiet: true,
							onClick: release
						}
					],
					onClose: release
				});
				else if (end.kind === "connect") showConnect();
				else if (end.kind === "plan") panel.show({
					kind: "card",
					icon: "warn",
					title: end.full ? "Import not started" : "Your plan is full",
					text: [end.message],
					...plan ? { link: plan } : {},
					onClose: release
				});
				else {
					const retry = end.retry;
					panel.show({
						kind: "card",
						icon: "error",
						tone: "error",
						title: `Could not import ${name}`,
						text: [end.message],
						buttons: retry ? [{
							label: "Try again",
							primary: true,
							icon: "retry",
							onClick: () => void runImport(matchId, onExisting, profile)
						}] : [],
						onClose: release
					});
				}
			}
			refresh();
		}
		let seenHref = win.location.href;
		function chatChanged() {
			if (win.location.href === seenHref) return;
			seenHref = win.location.href;
			const chat = matchFromPath(win.location.pathname) ?? profileMatch(win.location.pathname);
			if (chat !== null && chat === boxOf) {
				const why = matchFromPath(win.location.pathname) === chat ? failed.get(chat) : void 0;
				if (why) {
					failed.delete(chat);
					stopped.set(chat, why.chat);
				}
				return refresh();
			}
			openedAt = Date.now();
			const now = matchFromPath(win.location.pathname);
			if (boxOf) {
				const kept = inchat.boxText();
				if (kept.trim()) boxText.set(boxOf, kept);
				else boxText.delete(boxOf);
				boxError.delete(boxOf);
				stopped.delete(boxOf);
			}
			const why = now ? failed.get(now) : void 0;
			if (now) failed.delete(now);
			if (now && why) stopped.set(now, why.chat);
			inchat.setBox(now ? boxText.get(now) ?? "" : "");
			boxOf = now;
			if (now && (isIn(now) || importing.get(now)?.slug)) drafts.refresh(now, { tinder_match: now }, true);
			if (addingNow) {
				if (waitNotice && lastAdding) {
					waitNotice = false;
					adding(lastAdding.name, lastAdding.value, lastAdding.step);
				}
			} else if (!panel.isWorking()) held = false;
			refresh();
		}
		let lookedAt = 0;
		function lookNow() {
			if (Date.now() - lookedAt < 1e3) return;
			lookedAt = Date.now();
			const open = matchFromPath(win.location.pathname);
			if (open && isIn(open)) drafts.refresh(open, { tinder_match: open }, true);
			scheduleRuns(0);
		}
		const onReady = () => {
			marks.watch();
			inchat.watch();
			refresh();
			onUrlChange(win, chatChanged, URL_POLL_MS);
			scheduleRuns(runsTiming.firstMs);
			hand.onBack = lookNow;
			doc.addEventListener("visibilitychange", () => {
				if (doc.visibilityState !== "hidden") cameBack();
			});
			win.addEventListener("focus", () => {
				if (askingToConnect && createApi(host).connected()) {
					askingToConnect = false;
					release();
					scheduleSync(0);
					scheduleRuns(runsTiming.firstMs);
				} else {
					refresh();
					lookNow();
					cameBack();
				}
				drawRings();
			});
		};
		if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", onReady, { once: true });
		else onReady();
	}
	var manifests = Object.assign({
		"./gmessages/site.json": site_default$2,
		"./instagram/site.json": site_default$1,
		"./tinder/site.json": site_default
	});
	var modules = Object.assign({
		"./gmessages/index.ts": gmessages_exports,
		"./instagram/index.ts": instagram_exports,
		"./tinder/index.ts": tinder_exports
	});
	function matchPattern(pattern) {
		const m = /^(\*|https?):\/\/(\*|(?:\*\.)?[^/*]+)(\/.*)$/.exec(pattern);
		if (!m) throw new Error(`not a supported @match pattern: ${pattern}`);
		const [, scheme, host, path] = m;
		const esc = (s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
		const schemeRe = scheme === "*" ? "https?" : scheme;
		const hostRe = host === "*" ? "[^/]+" : host.startsWith("*.") ? `(?:[^/]+\\.)?${esc(host.slice(2))}` : esc(host);
		const pathRe = path.split("*").map(esc).join(".*");
		return new RegExp(`^${schemeRe}://${hostRe}${pathRe}$`);
	}
	var PLACEHOLDER_DESCRIPTION = /what it does here, in one line/;
	function manifestProblems(dir, m) {
		const at = `src/sites/${dir}/site.json`;
		const out = [];
		const line = (v) => typeof v === "string" && v.trim().length > 0 && !/[\u0000-\u001f\u007f]/.test(v);
		if (m?.id !== dir) out.push(`${at} says id "${m?.id}"; it must be the folder name`);
		if (!line(m?.name)) out.push(`${at}: name must be one line of text`);
		if (!line(m?.description)) out.push(`${at}: description must be one line of text`);
		else if (PLACEHOLDER_DESCRIPTION.test(m.description)) out.push(`${at}: description is still the scaffold's placeholder`);
		if (!Array.isArray(m?.matches) || !m.matches.length) out.push(`${at}: matches must list at least one @match pattern`);
		else for (const p of m.matches) try {
			matchPattern(p);
		} catch (e) {
			out.push(`${at}: ${e.message}`);
		}
		if (typeof m?.storage !== "string" || !/^[a-z][a-z0-9]*\.$/.test(m.storage)) out.push(`${at}: storage must be a key prefix like "ig." or "tinder."`);
		if (!Array.isArray(m?.network) || !m.network.every((f) => typeof f === "string" && /^[\w.-]+$/.test(f))) out.push(`${at}: network must list file names in the folder ([] for none)`);
		if (m?.extension !== void 0 && m.extension !== true) out.push(`${at}: extension is true (it is in the browser extensions too) or left out`);
		if (m?.requests !== void 0 && m.requests !== "none") out.push(`${at}: requests is "none" (a passive site) or left out`);
		if (m?.presses !== void 0 && !(Array.isArray(m.presses) && m.presses.length > 0 && m.presses.every((f) => typeof f === "string" && /^[\w-]+\.ts$/.test(f)))) out.push(`${at}: presses must list .ts file names in the folder, or be left out`);
		if (m?.testUrls !== void 0) {
			const res = Array.isArray(m.matches) ? m.matches.flatMap((p) => {
				try {
					return [matchPattern(p)];
				} catch {
					return [];
				}
			}) : [];
			if (!Array.isArray(m.testUrls) || !m.testUrls.every((u) => typeof u === "string" && res.some((r) => r.test(u)))) out.push(`${at}: every testUrls entry must be a page its matches cover`);
		}
		return out;
	}
	function buildSites(m, mods) {
		const sites = [];
		const problems = [];
		for (const [path, manifest] of Object.entries(m)) {
			const dir = path.split("/")[1];
			const bad = manifestProblems(dir, manifest);
			const mod = mods[`./${dir}/index.ts`];
			if (typeof mod?.start !== "function") bad.push(`src/sites/${dir}/index.ts must export start(host, win)`);
			if (bad.length) {
				problems.push(...bad);
				continue;
			}
			const res = manifest.matches.map(matchPattern);
			sites.push({
				...manifest,
				start: mod.start,
				test: (href) => res.some((r) => r.test(href))
			});
		}
		sites.sort((a, b) => a.id.localeCompare(b.id));
		return {
			sites,
			problems
		};
	}
	var built = buildSites(manifests, modules);
	var SITES = built.sites;
	var SITE_PROBLEMS = built.problems;
	function siteFor(href) {
		return pickSite(SITES, href);
	}
	function pickSite(sites, href) {
		const page = href.split("#")[0];
		return sites.find((s) => s.test(page)) ?? null;
	}
	function startSite(site, host, win, report = console.error) {
		try {
			site.start(scopeHost(host, site.storage), win);
			return true;
		} catch (e) {
			report(`RizzBot Connect: ${site.name} did not start`, e);
			return false;
		}
	}
	var win = typeof _unsafeWindow !== "undefined" ? _unsafeWindow : window;
	var host = gmHost;
	function run() {
		host.menu("Connect to RizzBot", () => openConnect(host, win.navigator.userAgent));
		host.menu("Disconnect from RizzBot", () => {
			const origin = currentOrigin(host);
			if (!connectionFor(host, origin)) return win.alert("RizzBot Connect is not connected.");
			createApi(host).call("POST", "/api/recorder/disconnect").then(() => true, (e) => e instanceof ApiError && e.status === 401 || e instanceof NotConnectedError).then((revoked) => {
				clearConnection(host, origin);
				win.alert(revoked ? "Disconnected from RizzBot." : "This browser forgot its RizzBot connection, but RizzBot could not be reached to end it. Remove it on your RizzBot profile page (Me).");
			});
		});
		host.menu("Which RizzBot site", () => {
			const now = currentOrigin(host);
			const next = win.prompt(`RizzBot Connect sends to:\n${now}\n\nType ${PRODUCTION_ORIGIN} or a dev server like http://localhost:3000`, now);
			if (next === null) return;
			if (!setOrigin(host, next)) win.alert("That is not a RizzBot address this script may send to.");
		});
		if (SITE_PROBLEMS.length) console.error("RizzBot Connect: sites left out:\n" + SITE_PROBLEMS.join("\n"));
		const site = siteFor(win.location.href);
		if (site) startSite(site, host, win);
		else if (isConnectPage(win.location)) runConnectPage(host, win);
	}
	if (!anotherIsHere(win)) run();
})();
