import { $ as e, A as t, C as n, D as r, E as i, F as a, H as o, I as s, J as c, L as l, M as u, N as d, O as f, P as p, Q as m, R as h, S as g, X as _, Y as v, Z as y, _ as b, _t as x, a as S, b as C, bt as w, c as T, ct as E, d as D, dt as ee, et as O, ft as te, g as k, gt as ne, h as re, ht as A, i as j, j as M, k as ie, l as N, lt as ae, m as oe, mt as se, nt as ce, o as P, ot as le, p as ue, pt as F, q as I, r as L, rt as R, s as z, st as B, t as de, tt as fe, u as V, ut as pe, v as me, vt as he, x as ge, xt as H, y as _e, z as ve } from "./chunks/params-CyKT0-un.js";
// src/render/anchorLayer.ts
var ye = {
	ivory: {
		blush: "#d98a5c",
		wing: "#f6ead0",
		tip: "#e6cc98",
		edge: "rgba(90,55,30,0.9)",
		vein: "rgba(140,95,55,0.5)",
		seed: ["#c0623e", "#7a2e22"]
	},
	green: {
		blush: "#b7c46a",
		wing: "#d6e59a",
		tip: "#a9c45c",
		edge: "rgba(60,80,30,0.9)",
		vein: "rgba(80,110,40,0.5)",
		seed: ["#8fa848", "#4f6a24"]
	},
	crimson: {
		blush: "#a32a2a",
		wing: "#e0705a",
		tip: "#b8322a",
		edge: "rgba(80,20,20,0.9)",
		vein: "rgba(110,30,30,0.5)",
		seed: ["#9a2a22", "#5a1414"]
	}
}, be = /* @__PURE__ */ new Map(), xe = null;
function Se(e) {
	let n = be.get(e);
	if (n) return n;
	let r = ye[e], i = document.createElement("canvas");
	i.width = 160, i.height = 320;
	let a = i.getContext("2d");
	a.strokeStyle = "#4a2e22", a.lineWidth = 3.5, a.lineCap = "round", a.beginPath(), a.moveTo(80, 3), a.bezierCurveTo(86, 40, 75, 70, 80, 100), a.stroke();
	let o = (e, t, n) => {
		let i = a.createLinearGradient(e, 108, t, 310);
		i.addColorStop(0, r.blush), i.addColorStop(.22, r.wing), i.addColorStop(1, r.tip), a.fillStyle = i, a.strokeStyle = r.edge, a.lineWidth = 3, a.beginPath(), a.moveTo(e, 108), a.bezierCurveTo(e + n * 30, 118, t + n * 30, 190, t, 310), a.quadraticCurveTo(t - n * 26, 306, t - n * 28, 260), a.quadraticCurveTo(e + n * 4, 188, e - n * 4, 120), a.closePath(), a.fill(), a.stroke(), a.strokeStyle = r.vein, a.lineWidth = 1.2;
		for (let r = 1; r <= 5; r++) {
			let i = r / 6;
			a.beginPath(), a.moveTo(e + n * 2, 114), a.quadraticCurveTo(e + n * (20 + 18 * i), 148 + 60 * i, e + (t - e) * (.35 + .6 * i) + n * 12 * (1 - i), 108 + 202 * (.3 + .65 * i)), a.stroke();
		}
		let o = a.createRadialGradient(e - 2, 105, 1, e, 108, 13);
		o.addColorStop(0, r.seed[0]), o.addColorStop(1, r.seed[1]), a.fillStyle = o, a.strokeStyle = r.edge, a.lineWidth = 2, a.beginPath(), a.ellipse(e, 108, 12, 10, n * .5, 0, Math.PI * 2), a.fill(), a.stroke();
	};
	o(69, 12, -1), o(91, 148, 1);
	let s = new t(i);
	return s.colorSpace = pe, s.anisotropy = 4, be.set(e, s), s;
}
function Ce() {
	if (xe) return xe;
	let e = document.createElement("canvas");
	e.width = e.height = 128;
	let n = e.getContext("2d"), r = n.createRadialGradient(64, 64, 0, 64, 64, 64);
	return r.addColorStop(0, "rgba(255,214,110,0.95)"), r.addColorStop(.45, "rgba(255,190,80,0.45)"), r.addColorStop(1, "rgba(255,190,80,0)"), n.fillStyle = r, n.fillRect(0, 0, 128, 128), xe = new t(e), xe.colorSpace = pe, xe;
}
var we = new H(), Te = new H(), Ee = class {
	viewer;
	container;
	cb;
	group = new s();
	items = [];
	hovered = null;
	external = null;
	selected = null;
	reveal = 1;
	label;
	size;
	style;
	touchConfirm;
	down = null;
	offRender;
	stopAnim = null;
	constructor(e, t, n, r = {}) {
		this.viewer = e, this.container = t, this.cb = n, this.size = r.size ?? .42, this.style = r.style ?? "ivory", this.touchConfirm = r.touchConfirm ?? !0, e.scene.add(this.group), getComputedStyle(t).position === "static" && (t.style.position = "relative");
		let i = document.createElement("div");
		i.className = "maple-tree-label", i.setAttribute("role", "tooltip"), Object.assign(i.style, {
			position: "absolute",
			left: "0",
			top: "0",
			transform: "translate(-50%, calc(-100% - 10px))",
			padding: "4px 9px",
			borderRadius: "6px",
			background: "rgba(255, 250, 240, 0.94)",
			color: "#2e2420",
			font: "500 14px/1.3 system-ui, sans-serif",
			whiteSpace: "nowrap",
			boxShadow: "0 1px 6px rgba(46, 36, 32, 0.25)",
			pointerEvents: "none",
			display: "none",
			zIndex: "2"
		}), t.appendChild(i), this.label = i;
		let a = e.inputElement;
		a.addEventListener("pointermove", this.onMove), a.addEventListener("pointerdown", this.onDown), a.addEventListener("pointerup", this.onUp), a.addEventListener("pointerleave", this.onLeave), this.offRender = e.onAfterRender(() => this.placeLabel());
	}
	setPlacements(e) {
		for (let e of this.items) this.group.remove(e.sprite, e.halo), e.mat.dispose(), e.halo.material.dispose();
		this.items = e.map((e) => {
			let t = new x({
				map: Se(this.style),
				alphaTest: .35,
				transparent: !0,
				toneMapped: !1
			}), n = new ne(t);
			n.center.set(.5, 1), n.position.fromArray(e.slot.pos), n.renderOrder = 2;
			let r = new ne(new x({
				toneMapped: !1,
				map: Ce(),
				transparent: !0,
				depthWrite: !1,
				depthTest: !1,
				opacity: 0
			}));
			return r.renderOrder = 1, this.group.add(r, n), {
				p: e,
				sprite: n,
				halo: r,
				mat: t,
				emph: 0
			};
		}), this.hovered && !e.some((e) => e.anchor.id === this.hovered) && (this.hovered = null), this.apply(!0);
	}
	setStyle(e) {
		this.style = e;
		for (let t of this.items) t.mat.map = Se(e);
		this.viewer.requestRender();
	}
	highlight(e) {
		this.external = e, this.apply();
	}
	setReveal(e) {
		this.reveal = e, this.apply(!0);
	}
	activeId() {
		return this.hovered ?? this.selected ?? this.external;
	}
	apply(e = !1) {
		let t = this.activeId(), n = (n) => {
			let r = !1;
			for (let i of this.items) {
				let a = +(i.p.anchor.id === t), o = e ? 1 : Math.min(1, n * 10);
				i.emph += (a - i.emph) * o, Math.abs(a - i.emph) > .002 ? r = !0 : i.emph = a;
				let s = this.size * this.reveal * (1 + .35 * i.emph);
				i.sprite.scale.set(s * .5, s, 1), i.sprite.visible = this.reveal > .001;
				let c = 1 + .5 * i.emph;
				i.mat.color.setRGB(c, c, c);
				let l = i.emph > .5;
				i.mat.depthTest === l && (i.mat.depthTest = !l, i.sprite.renderOrder = l ? 10 : 2), i.halo.position.copy(i.sprite.position).y -= s * .65, i.halo.scale.setScalar(s * 1.6), i.halo.material.opacity = i.emph * this.reveal;
			}
			return this.viewer.requestRender(), r;
		};
		this.stopAnim?.(), this.stopAnim = null, e || !n(0) ? (n(1), this.placeLabel()) : (this.stopAnim = this.viewer.addTicker(n), this.placeLabel());
	}
	placeLabel() {
		let e = this.activeId(), t = e ? this.items.find((t) => t.p.anchor.id === e) : void 0;
		if (!t || this.reveal < .5) {
			this.label.style.display = "none";
			return;
		}
		let n = this.project(t.sprite.position);
		n ? (this.label.textContent !== t.p.anchor.label && (this.label.textContent = t.p.anchor.label), this.label.style.display = "block", this.label.style.left = `${n.x}px`, this.label.style.top = `${n.y}px`) : this.label.style.display = "none";
	}
	project(e) {
		if (we.copy(e).project(this.viewer.camera), we.z > 1) return null;
		let t = this.container.clientWidth, n = this.container.clientHeight;
		return {
			x: (we.x * .5 + .5) * t,
			y: (-we.y * .5 + .5) * n
		};
	}
	pick(e) {
		if (this.reveal < .5) return null;
		let t = this.viewer.renderer.domElement.getBoundingClientRect(), n = e.clientX - t.left, r = e.clientY - t.top, i = e.pointerType === "touch" ? 30 : 18, a = null, o = Infinity;
		for (let e of this.items) {
			let t = this.project(e.sprite.position);
			Te.copy(e.sprite.position), Te.y -= e.sprite.scale.y;
			let s = this.project(Te);
			if (!t || !s) continue;
			let c = (t.x + s.x) / 2, l = t.y + (s.y - t.y) * .65, u = Math.max(i, Math.abs(s.y - t.y) * .4), d = Math.hypot(n - c, r - l);
			d < u && d < o && (a = e, o = d);
		}
		return a;
	}
	setHover(e) {
		e !== this.hovered && (this.hovered = e, this.viewer.inputElement.style.cursor = e ? "pointer" : "", this.cb.onHover(e ? this.items.find((t) => t.p.anchor.id === e).p.anchor : null), this.apply());
	}
	onMove = (e) => {
		e.pointerType !== "touch" && (this.down && e.buttons || this.setHover(this.pick(e)?.p.anchor.id ?? null));
	};
	onLeave = () => this.setHover(null);
	onDown = (e) => {
		this.down = {
			x: e.clientX,
			y: e.clientY,
			t: performance.now()
		};
	};
	onUp = (e) => {
		let t = this.down;
		if (this.down = null, !t || Math.hypot(e.clientX - t.x, e.clientY - t.y) > 6) return;
		let n = this.pick(e);
		if (e.pointerType === "touch" && this.touchConfirm) {
			let t = n?.p.anchor.id ?? null;
			t && t === this.selected ? this.cb.onActivate(n.p.anchor, e) : (this.selected = t, this.cb.onHover(n ? n.p.anchor : null), this.apply());
		} else n && this.cb.onActivate(n.p.anchor, e);
	};
	dispose() {
		this.stopAnim?.(), this.offRender();
		let e = this.viewer.inputElement;
		e.removeEventListener("pointermove", this.onMove), e.removeEventListener("pointerdown", this.onDown), e.removeEventListener("pointerup", this.onUp), e.removeEventListener("pointerleave", this.onLeave), this.setPlacements([]), this.viewer.scene.remove(this.group), this.label.remove();
	}
};
// src/tree/noise.ts
function U(e, t, n, r) {
	let i = Math.imul(e, 668265261) ^ Math.imul(t, 374761393) ^ Math.imul(n, 2654435761) ^ Math.imul(r + 1, 2246822507);
	return i = Math.imul(i ^ i >>> 15, 739982445), i = Math.imul(i ^ i >>> 12, 695872825), ((i ^ i >>> 15) >>> 0) / 2147483648 - 1;
}
function W(e, t, n, r = 0) {
	let i = Math.floor(e), a = Math.floor(t), o = Math.floor(n), s = e - i, c = t - a, l = n - o, u = s * s * (3 - 2 * s), d = c * c * (3 - 2 * c), f = l * l * (3 - 2 * l), p = (e, t) => {
		let n = U(i, a + e, o + t, r);
		return n + (U(i + 1, a + e, o + t, r) - n) * u;
	}, m = p(0, 0) + (p(1, 0) - p(0, 0)) * d;
	return m + (p(0, 1) + (p(1, 1) - p(0, 1)) * d - m) * f;
}
function De(e, t, n, r, i, a, o, s, c) {
	let l = n * a, u = r * o, d = i * s, f = Math.floor(l), p = Math.floor(u), m = Math.floor(d), h = l - f, g = u - p, _ = d - m, v = h * h * (3 - 2 * h), y = g * g * (3 - 2 * g), b = _ * _ * (3 - 2 * _), x = U(f, p, m, c), S = U(f + 1, p, m, c), C = U(f, p + 1, m, c), w = U(f + 1, p + 1, m, c), T = U(f, p, m + 1, c), E = U(f + 1, p, m + 1, c), D = U(f, p + 1, m + 1, c), ee = U(f + 1, p + 1, m + 1, c), O = S - x, te = C - x, k = T - x, ne = x - S - C + w, re = x - C - T + D, A = x - S - T + E, j = -x + S + C - w + T - E - D + ee;
	e[0] += t * (x + O * v + te * y + k * b + ne * v * y + re * y * b + A * b * v + j * v * y * b), e[1] += t * a * 6 * h * (1 - h) * (O + ne * y + A * b + j * y * b), e[2] += t * o * 6 * g * (1 - g) * (te + re * b + ne * v + j * b * v), e[3] += t * s * 6 * _ * (1 - _) * (k + A * v + re * y + j * v * y);
}
function G(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
// src/tree/wood.ts
function Oe(e) {
	let { nodes: t, children: n } = e, r = new Int32Array(t.length).fill(-1);
	for (let e = 0; e < t.length; e++) for (let i of n[e]) (r[e] < 0 || t[i].radius > t[r[e]].radius) && (r[e] = i);
	return r;
}
function ke(e, t = 10) {
	let { nodes: n } = e, r = Oe(e), i = n.length, a = Float64Array.from(n, (e) => G(.005, .03, e.radius)), o = n.map((e) => e.pos);
	for (let e = 0; e < t; e++) o = o.map((e, t) => {
		let i = n[t].parent, s = r[t];
		if (i < 0 || s < 0 || a[t] === 0) return e;
		let c = .5 * a[t];
		return [
			0,
			1,
			2
		].map((t) => e[t] + c * ((o[i][t] + o[s][t]) / 2 - e[t]));
	});
	let s = Array(i), c = n.map((e, t) => {
		let n = o[t].map((t, n) => t - e.pos[n]), r = e.parent < 0 ? n : s[e.parent], i = Math.min(1, a[t] * 2);
		return s[t] = [
			0,
			1,
			2
		].map((e) => n[e] * i + r[e] * .82 * (1 - i)), {
			...e,
			pos: [
				0,
				1,
				2
			].map((n) => e.pos[n] + s[t][n])
		};
	});
	return {
		...e,
		nodes: c
	};
}
function Ae(e, t) {
	let n = _e(t, "tips"), r = e.nodes.map((t) => {
		if (t.parent < 0 || e.children[t.id].length || t.radius > .005) return t;
		let r = e.nodes[t.parent].pos, i = t.pos.map((e, t) => e - r[t]), a = Math.hypot(...i) || 1, o = [
			i[0] / a + n.sym(.2),
			i[1] / a - n.range(.1, .5),
			i[2] / a + n.sym(.2)
		], s = a * n.range(.3, .8) / (Math.hypot(...o) || 1);
		return {
			...t,
			pos: [
				r[0] + o[0] * s,
				r[1] + o[1] * s,
				r[2] + o[2] * s
			],
			radius: t.radius * .5
		};
	});
	return {
		...e,
		nodes: r
	};
}
function je(e, t, n) {
	let r = _e(n, "roots"), i = r.int(0, 1e6), a = e.nodes.filter((e) => e.order === 0 && e.pos[1] > .04 && e.pos[1] < .24);
	if (!a.length) return e;
	let o = e.nodes.slice(), s = a[0].radius, { clod: c } = t, l = (e, t, n, r) => {
		let i = o[e], a = o.length;
		return o.push({
			id: a,
			parent: e,
			pos: t,
			order: 1,
			limb: -1,
			radius: Math.min(i.radius * .995, n),
			birth: Math.min(1, Math.max(i.birth, r))
		}), a;
	}, u = (e, t, n, a, s, d, f) => {
		let { tip: p, side: m, skin: h } = c, g = .03, _ = r.int(0, 9999), v = t, y = o[e].pos[1], b = e, x = Math.round(a / g), S = f > 0 ? Math.round(x * r.range(.3, .5)) : -1;
		for (let e = 1; e <= x && y > p * .88; e++) {
			let t = Math.max(e / x, G(p * .6, p * .84, y)), c = (m(v, y) - m(v, y - .03)) / .03;
			y -= g / Math.hypot(1, c), v += .8 * g * W(e * .22, _, 8, i) / Math.max(.2, m(v, y));
			let C = .004 + (n - .004) * (1 - t) ** .7, w = Math.max(G(.6, 1, t), d ? G(.3, 0, t) : 0), T = h(v, y), E = Math.min(T + .03, Math.max(T, (h(v, y + .05) + h(v, y - .05)) / 2)) + .45 * C - w * (1.5 * C + .04);
			if (b = l(b, [
				Math.cos(v) * E,
				y,
				Math.sin(v) * E
			], C, s + .012 * e), e === S) {
				let e = (r.chance(.5) ? 1 : -1) * r.range(.05, .12);
				u(b, v + e / Math.max(.2, E), C * .7, a * r.range(.4, .6), o[b].birth, !1, f - 1);
			}
		}
	}, d = .045, f = (e, n, a, p, m, h, g) => {
		let _ = e.id, v = n, [y, , b] = m, x = Math.round(p / d);
		for (let e = 1; e <= x; e++) {
			let n = e / x;
			v += .2 * W(y * 5, e * .35, b * 5, i), y += Math.cos(v) * d, b += Math.sin(v) * d;
			let S = a * (1 - n) ** .85 + .006, C = h + e * d, w = .02 + C / 1.2 * .4;
			if (c && Math.hypot(y, b) > .985 * c.side(Math.atan2(b, y), 10)) {
				u(_, Math.atan2(b, y), o[_].radius, r.range(.6, 1), w, !1, 1);
				return;
			}
			let T = h === 0 ? (m[1] - t.height(y, b)) * Math.exp(-((C / (s * 1.75)) ** 2)) : 0, E = S * (.35 + .3 * W(y * 4, 7, b * 4, i)) - .035 * n ** 3;
			if (_ = l(_, [
				y,
				t.height(y, b) + T + E,
				b
			], S, w), g && e === Math.round(x * .4)) {
				let e = r.chance(.5) ? 1 : -1;
				f(o[_], v + e * r.range(.5, .8), S * .75, p * r.range(.35, .5), o[_].pos, C, !1);
			}
		}
	}, p = r.int(8, 9), m = r.range(0, Math.PI * 2);
	for (let e = 0; e < p; e++) {
		let t = m + e * Math.PI * 2 / p + r.sym(.3), n = a[r.int(0, a.length - 1)], i = e % 2 == 0;
		f(n, t, n.radius * (i ? r.range(.46, .64) : r.range(.26, .4)), i ? r.range(.75, 1.15) * (c ? 1.5 : 1) : r.range(.4, .7), n.pos, 0, i && r.chance(.7));
	}
	if (c) {
		let e = .07, t = [], n = 0, [a, f, p] = o[0].pos, m = -c.tip;
		for (let r = 1; f - e > .85 * c.tip; r++) a += .018 * W(r * .6, 4, 0, i), p += .018 * W(r * .6, 5, 0, i), f -= e, n = l(n, [
			a,
			f,
			p
		], s * .62 * (1 + f / m) ** .7 + .016, .04 + .3 * (-f / m)), t.push(n);
		for (let e = 0; e < 24; e++) {
			let n = t[Math.min(t.length - 1, Math.floor(.75 * t.length * ((e + r.next()) / 24) ** 1.2))], a = e * Math.PI * (3 - Math.sqrt(5)) + r.sym(.3), s = r.range(.014, .024) + .018 * r.next() ** 2, f = r.range(.1, .45), p = n, m = o[n].pos, h = o[n].birth;
			for (let t = 1; t < 60; t++) {
				a += .1 * W(t * .4, e, 6, i);
				let n = Math.hypot(1, f) / d;
				if (m = [
					m[0] + Math.cos(a) / n,
					m[1] - f / n,
					m[2] + Math.sin(a) / n
				], m[1] < c.tip * .8) break;
				if (Math.hypot(m[0], m[2]) > c.skin(Math.atan2(m[2], m[0]), m[1]) - .06) {
					u(p, Math.atan2(m[2], m[0]), s, r.range(.6, 1.1), o[p].birth, !0, +!!r.chance(.6));
					break;
				}
				p = l(p, m, s, h + .012 * t);
			}
		}
	}
	return {
		...e,
		nodes: o,
		children: k(o)
	};
}
// src/render/barkTexture.ts
var K = 256, q = 512;
function Me(e, t, n) {
	let r = me(e), i = new Float32Array(t * n);
	for (let e = 0; e < i.length; e++) i[e] = r.next();
	let a = (e) => e * e * (3 - 2 * e);
	return (e, r) => {
		let o = Math.floor(e), s = Math.floor(r), c = a(e - o), l = a(r - s), u = (o % t + t) % t, d = (s % n + n) % n, f = (u + 1) % t, p = (d + 1) % n, m = i[d * t + u], h = i[d * t + f], g = i[p * t + u], _ = i[p * t + f];
		return m + (h - m) * c + (g - m) * l + (m - h - g + _) * c * l;
	};
}
var Ne = null;
function Pe() {
	if (Ne) return Ne;
	let e = Me(1001, 34, 5), t = Me(1002, 96, 14), n = Me(1003, 7, 46), r = Me(1004, 15, 4), i = Me(1005, 4, 4), a = Me(77, 128, 256), o = new Float32Array(K * q);
	for (let s = 0; s < q; s++) for (let c = 0; c < K; c++) {
		let l = c / K, u = s / q, d = i(l * 4, u * 4), f = (1 - Math.abs(r(l * 15, u * 4) * 2 - 1)) ** 9 * Math.max(0, d * 1.6 - .5);
		o[s * K + c] = .34 * e(l * 34, u * 5) + .24 * t(l * 96, u * 14) + .16 * n(l * 7, u * 46) * (1.5 - d) + .1 * a(l * 128, u * 256) + .16 - .45 * f;
	}
	for (let e = 0; e < o.length; e++) o[e] = Math.min(1, Math.max(0, o[e]));
	let s = me(4242);
	for (let e = 0; e < 150; e++) {
		let e = s.next() * K, t = s.next() * q, n = s.range(3, 9);
		for (let r = -n; r <= n; r++) for (let i = -1; i <= 1; i++) {
			let a = (Math.floor(e + r) + K) % K, s = (Math.floor(t + i) + q) % q, c = (1 - Math.abs(r) / (n + 1)) * (i === 0 ? 1 : .4);
			o[s * K + a] = Math.min(1, o[s * K + a] + .25 * c);
		}
	}
	let l = new Uint8Array(K * q * 4), u = new Uint8Array(K * q * 4), f = 2.6, p = (e, t) => o[(t + q) % q * K + (e + K) % K];
	for (let e = 0; e < q; e++) for (let t = 0; t < K; t++) {
		let n = (e * K + t) * 4, r = o[e * K + t], i = Math.round(255 * (.45 + .6 * r > 1 ? 1 : .45 + .6 * r));
		l[n] = l[n + 1] = l[n + 2] = i, l[n + 3] = 255;
		let a = (p(t + 1, e) - p(t - 1, e)) * f, s = (p(t, e + 1) - p(t, e - 1)) * f, c = Math.hypot(a, s, 1);
		u[n] = Math.round((-a / c * .5 + .5) * 255), u[n + 1] = Math.round((-s / c * .5 + .5) * 255), u[n + 2] = Math.round((1 / c * .5 + .5) * 255), u[n + 3] = 255;
	}
	let m = (e, t) => {
		let n = new d(e, K, q, B);
		return n.wrapS = n.wrapT = ae, n.magFilter = I, n.minFilter = c, n.generateMipmaps = !0, n.anisotropy = 4, t && (n.colorSpace = pe), n.needsUpdate = !0, n;
	};
	return Ne = {
		map: m(l, !1),
		normalMap: m(u, !1)
	}, Ne;
}
// src/render/branchMesh.ts
var Fe = new M("#8d8072"), Ie = new M("#65584d"), Le = new M("#3b312b"), Re = new M("#3d3028"), ze = new M("#48362b"), Be = new M("#5a3d30"), Ve = .0045;
function He(e, t, n, r, i) {
	let a = i * i, o = a * i;
	return .5 * (2 * t + (-e + n) * i + (2 * e - 5 * t + 4 * n - r) * a + (-e + 3 * t - 3 * n + r) * o);
}
var J = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]);
function Ue(e, t) {
	return Math.max(4, Math.round((e > .06 ? 30 : e > .03 ? 20 : e > .015 ? 14 : e > .008 ? 9 : e > .004 ? 6 : 5) * t));
}
function We(e, t) {
	let { nodes: n, children: r } = e, i = Oe(e), a = [], o = [[
		0,
		-1,
		-1
	]];
	for (; o.length;) {
		let [e, s, c] = o.pop(), l = [];
		for (let t = e; t >= 0; t = i[t]) {
			l.push(t);
			for (let e of r[t]) e !== i[t] && o.push([
				e,
				t,
				a.length
			]);
		}
		let u = n[l[0]], d = [];
		if (s >= 0) {
			let e = n[s];
			d.push({
				pos: e.pos,
				r: Math.min(u.radius, e.radius * .8),
				birth: e.birth,
				node: l[0]
			});
		} else d.push({
			pos: [
				u.pos[0],
				u.pos[1] - .16,
				u.pos[2]
			],
			r: u.radius * 1.06,
			birth: 0,
			node: l[0]
		});
		for (let e of l) d.push({
			pos: n[e].pos,
			r: n[e].radius,
			birth: n[e].birth,
			node: e
		});
		{
			let e = d[d.length - 2].pos, t = d[d.length - 1], n = J(e, t.pos) || 1, r = Math.min(Math.max(t.r * 3, .006), .03);
			d.push({
				pos: [
					0,
					1,
					2
				].map((i) => t.pos[i] + (t.pos[i] - e[i]) / n * r),
				r: 0,
				birth: t.birth,
				node: t.node
			});
		}
		let f = [];
		for (let e = 0; e < d.length - 1; e++) {
			let n = d[Math.max(0, e - 1)], r = d[e], i = d[e + 1], a = d[Math.min(d.length - 1, e + 2)], o = Math.min(.024, Math.max(r.r * .6, .011)) / t, s = r.r < .0035 ? 1 : r.r < .006 ? 3 : Math.min(8, Math.max(1, Math.round(J(r.pos, i.pos) / o)));
			for (let e = 0; e < s; e++) {
				let t = e / s;
				f.push({
					pos: [
						0,
						1,
						2
					].map((e) => He(n.pos[e], r.pos[e], i.pos[e], a.pos[e], t)),
					r: r.r + (i.r - r.r) * t,
					birth: r.birth + (i.birth - r.birth) * t,
					node: r.node
				});
			}
		}
		f.push(d[d.length - 1]);
		let p = f.length, m = new Float64Array(p);
		for (let e = 1; e < p; e++) m[e] = m[e - 1] + J(f[e - 1].pos, f[e].pos);
		let h = new Float64Array(p);
		for (let e = 0; e < p - 1; e++) {
			let t = Math.max(f[e].r * 1.5, 1e-4), n = 0, r = 0;
			for (let i of [-1, 1]) for (let a = i < 0 ? e : e + 1; a >= 0 && a < p && Math.abs(m[a] - m[e]) < t * 2.5; a += i) {
				let i = Math.exp(-(((m[a] - m[e]) / t) ** 2));
				n += f[a].r * i, r += i;
			}
			h[e] = n / r;
		}
		let g = f.map((e, t) => {
			let n = f[Math.max(0, t - 1)].pos, r = f[Math.min(p - 1, t + 1)].pos, i = J(n, r) || 1;
			return [
				(r[0] - n[0]) / i,
				(r[1] - n[1]) / i,
				(r[2] - n[2]) / i
			];
		});
		a.push({
			parent: c,
			origin: d[0].pos,
			firstRadius: u.radius,
			pts: f,
			radius: h,
			s: m,
			tan: g
		});
	}
	return a;
}
function Ge(e) {
	let t = e.map(() => []), n = (e, t, n, r) => {
		if (J(e.pts[r].pos, t) > n) return null;
		let i = r, a = r;
		for (; i > 0 && J(e.pts[i - 1].pos, t) < n;) i--;
		for (; a < e.pts.length - 1 && J(e.pts[a + 1].pos, t) < n;) a++;
		return [Math.max(0, i - 1), Math.min(e.pts.length - 1, a + 1)];
	}, r = /* @__PURE__ */ new Map();
	return e.forEach((i, a) => {
		if (i.parent < 0 || i.firstRadius < Ve) return;
		let o = e[i.parent], s = 0;
		for (let e = 1; e < o.pts.length; e++) J(o.pts[e].pos, i.origin) < J(o.pts[s].pos, i.origin) && (s = e);
		let c = Math.max(o.radius[s], i.firstRadius), l = (r, i, a, o, s, c, l) => {
			let u = n(e[r], s, c * 1.3, i), d = n(e[a], s, c * 1.3, o);
			u && d && (t[r].push({
				other: a,
				from: d[0],
				to: d[1],
				k: l,
				centre: s,
				reach: c
			}), t[a].push({
				other: r,
				from: u[0],
				to: u[1],
				k: l,
				centre: s,
				reach: c
			}));
		};
		l(a, 0, i.parent, s, i.origin, c * 1.6 + i.firstRadius * 3.5, .95 * i.firstRadius);
		let u = r.get(i.parent) ?? [];
		for (let t of u) {
			let n = e[t], r = J(n.origin, i.origin);
			if (r > c + i.firstRadius + n.firstRadius) continue;
			let o = Math.min(i.firstRadius, n.firstRadius);
			l(a, 0, t, 0, [
				0,
				1,
				2
			].map((e) => (i.origin[e] + n.origin[e]) / 2), r / 2 + c * 1.6 + 3.5 * o, .95 * o);
		}
		u.push(a), r.set(i.parent, u);
	}), t;
}
function Ke(e, t = {}) {
	let n = t.radialScale ?? 1, r = t.texScale ?? .2, { nodes: i } = e, a = We(e, Math.min(1, n)), o = t.joints === !1 ? a.map(() => []) : Ge(a), s = a.map((e) => Ue(e.firstRadius, n)), c = 0, l = 0;
	a.forEach((e, t) => {
		c += e.pts.length * (s[t] + 1), l += (e.pts.length - 1) * s[t] * 2;
	});
	let u = new Float32Array(c * 3), d = new Float32Array(c * 3), p = new Float32Array(c * 2), h = new Float32Array(c * 3), _ = new Float32Array(c * 3), v = new Float32Array(c * 3), y = new Float32Array(c * 2), x = new Float32Array(c), S = new Uint32Array(l * 3), C = new Uint32Array(c), T = 0, E = 0, D = new M(), ee = new M(), te = 0, k = [
		0,
		0,
		0
	], ne = (e, t, n, r) => {
		let { pts: i, radius: o } = a[e.other], s = Infinity;
		for (let a = e.from; a < e.to; a++) {
			let e = i[a].pos, c = i[a + 1].pos, l = c[0] - e[0], u = c[1] - e[1], d = c[2] - e[2], f = t - e[0], p = n - e[1], m = r - e[2], h = Math.min(1, Math.max(0, (f * l + p * u + m * d) / (l * l + u * u + d * d || 1))), g = f - l * h, _ = p - u * h, v = m - d * h, y = Math.sqrt(g * g + _ * _ + v * v), b = o[a] + (o[a + 1] - o[a]) * h;
			if (y - b < s) {
				s = y - b, te = b;
				let e = 1 / (y || 1);
				k[0] = g * e, k[1] = _ * e, k[2] = v * e;
			}
		}
		return s;
	}, re = /* @__PURE__ */ new Float64Array(4);
	for (let e = 0; e < a.length; e++) {
		let { pts: n, radius: c, s: l, tan: f, firstRadius: m } = a[e], g = n.length, w = f[0], O = Math.abs(w[1]) < .9 ? [
			0,
			1,
			0
		] : [
			1,
			0,
			0
		];
		{
			let e = O[0] * w[0] + O[1] * w[1] + O[2] * w[2];
			O = [
				O[0] - e * w[0],
				O[1] - e * w[1],
				O[2] - e * w[2]
			];
			let t = Math.hypot(...O);
			O = [
				O[0] / t,
				O[1] / t,
				O[2] / t
			];
		}
		let A = s[e], j = Math.max(1, Math.round(2 * Math.PI * m / r)), M = 1 / (r * 2), ie = .94 + .12 * (b("chain", e) % 1e3 / 1e3), N = T;
		for (let r = 0; r < g; r++) {
			let s = f[r];
			if (r > 0) {
				let e = O[0] * s[0] + O[1] * s[1] + O[2] * s[2];
				O = [
					O[0] - e * s[0],
					O[1] - e * s[1],
					O[2] - e * s[2]
				];
				let t = Math.hypot(...O) || 1;
				O = [
					O[0] / t,
					O[1] / t,
					O[2] / t
				];
			}
			let m = [
				s[1] * O[2] - s[2] * O[1],
				s[2] * O[0] - s[0] * O[2],
				s[0] * O[1] - s[1] * O[0]
			], b = c[r], w = l[Math.min(g - 1, r + 1)] - l[Math.max(0, r - 1)] || 1, ae = -(c[Math.min(g - 1, r + 1)] - c[Math.max(0, r - 1)]) / w, oe = n[r].pos, se = n[Math.max(0, r - 1)].pos, ce = n[Math.max(0, r - 1)].birth, P = [];
			for (let t of o[e]) {
				let e = t.k * (1 - G(.65, 1, J(oe, t.centre) / t.reach));
				if (e < 1e-4) continue;
				let n = a[t.other], r = -1, i = -1;
				for (let a = t.from; a < t.to; a++) {
					let t = n.s[a + 1] - n.s[a];
					J(oe, n.pts[a].pos) > b + Math.max(n.radius[a], n.radius[a + 1]) + 1.5 * e + t || (r < 0 && (r = a), i = a + 1);
				}
				r >= 0 && P.push({
					other: t.other,
					from: r,
					to: i,
					k: e,
					k0: t.k
				});
			}
			P.sort((e, t) => t.k0 - e.k0);
			let le = r, ue = r;
			if (P.length) {
				let e = b + 2 * P[0].k0;
				for (; le > 0 && l[r] - l[le] < e;) le--;
				for (; ue < g - 1 && l[ue] - l[r] < e;) ue++;
			}
			for (let a = 0; a <= A; a++) {
				let o = a % A / A * Math.PI * 2, c = Math.cos(o), f = Math.sin(o), g = O[0] * c + m[0] * f, S = O[1] * c + m[1] * f, w = O[2] * c + m[2] * f, E = oe[0] + g * b, N = oe[1] + S * b, F = oe[2] + w * b, I = g + s[0] * ae, L = S + s[1] * ae, R = w + s[2] * ae, z = Math.hypot(I, L, R) || 1;
				I /= z, L /= z, R /= z;
				let B = n[r].r, de = 0;
				if (P.length && b > 0 && P.some((e) => ne(e, E, N, F) < e.k)) {
					let t = {
						other: e,
						from: le,
						to: ue
					}, i = ne(t, E, N, F), a = E, o = N, s = F;
					for (let e = 0; e < 14; e++) {
						let c = ne(t, a, o, s) - i, l = e ? k[0] : I, u = e ? k[1] : L, d = e ? k[2] : R, f = n[r].r, p = 0;
						for (let e of P) {
							let t = ne(e, a, o, s);
							if (t - c >= e.k) continue;
							let n = Math.min(1, Math.max(0, .5 + .5 * (t - c) / e.k));
							c = t + (c - t) * n - e.k * n * (1 - n), l = k[0] + (l - k[0]) * n, u = k[1] + (u - k[1]) * n, d = k[2] + (d - k[2]) * n, f = te + (f - te) * n, p = Math.max(p * n, 4 * n * (1 - n));
						}
						let m = Math.hypot(l, u, d) || 1;
						if (c > -3e-5) {
							E = a, N = o, F = s, I = l / m, L = u / m, R = d / m, B = f, de = p;
							break;
						}
						if (e === 0 && c < -.8 * P[0].k0) break;
						let h = -c / Math.max(m, .45) / m;
						a += l * h, o += u * h, s += d * h;
					}
				}
				if (B > .006 && b > 0) {
					re.fill(0), De(re, Math.min(.0075, .13 * B), E, N, F, 8.5, 6, 8.5, 11), B > .01 && De(re, Math.min(.0028, .055 * (B - .01) * 2), E, N, F, 27, 19, 27, 12);
					let [e, t, n, r] = re, i = t * I + n * L + r * R;
					E += I * e, N += L * e, F += R * e, I -= t - i * I, L -= n - i * L, R -= r - i * R, z = Math.hypot(I, L, R) || 1, I /= z, L /= z, R /= z;
				}
				let fe = i[n[r].node];
				if (t.limbColors && fe.limb >= 0) D.setHSL(fe.limb * .618034 % 1, .5, .35);
				else {
					let e = Math.max(G(.035, .07, B) * (1 - G(1, 1.6, N)), .85 * G(.004, .02, B) * (1 - G(.08, .3, N)));
					D.copy(Le).lerp(Re, G(.03, .012, B)), D.lerp(ze, G(.012, .007, B)).lerp(Be, G(.007, .003, B)), ee.copy(Ie).lerp(Fe, 1 - G(0, .9, N)), D.lerp(ee, e);
					let t = G(.006, .025, B), n = t && W(E * 5, N * 3.2, F * 5, 21) + .5 * W(E * 15, N * 9, F * 15, 22), r = ie + (1 - ie) * de;
					D.multiplyScalar(r * (1 + t * (.17 * n + .1 * Math.max(0, L))) * (1 - .2 * de));
				}
				let V = T * 3, pe = T * 2;
				u[V] = E, u[V + 1] = N, u[V + 2] = F, d[V] = I, d[V + 1] = L, d[V + 2] = R, h[V] = D.r, h[V + 1] = D.g, h[V + 2] = D.b;
				for (let e = 0; e < 3; e++) _[V + e] = oe[e], v[V + e] = se[e];
				p[pe] = a / A * j, p[pe + 1] = l[r] * M, y[pe] = ce, y[pe + 1] = n[r].birth, x[T] = 1 - .85 * G(0, .7, de), C[T] = n[r].node, T++;
			}
			if (r > 0) {
				let e = N + (r - 1) * (A + 1), t = N + r * (A + 1);
				for (let n = 0; n < A; n++) S[E++] = e + n, S[E++] = e + n + 1, S[E++] = t + n, S[E++] = e + n + 1, S[E++] = t + n + 1, S[E++] = t + n;
			}
		}
	}
	let A = new ie();
	A.setAttribute("position", new f(u, 3)), A.setAttribute("normal", new f(d, 3)), A.setAttribute("uv", new f(p, 2)), A.setAttribute("color", new f(h, 3)), A.setAttribute("aCentre", new f(_, 3)), A.setAttribute("aPrev", new f(v, 3)), A.setAttribute("aBirth", new f(y, 2)), A.setAttribute("aDetail", new f(x, 1));
	let j = new f(new Float32Array(c).fill(1), 1);
	A.setAttribute("aSky", j), A.setIndex(new f(S, 1)), A.computeBoundingSphere();
	let N = Pe(), ae = new O({
		vertexColors: !0,
		map: N.map,
		normalMap: N.normalMap,
		normalScale: new w(1.25, 1.25),
		roughness: .86,
		metalness: 0
	}), { setGrowth: oe, depth: se } = g(ae, {
		sky: !0,
		detail: !0
	}), ce = new m(A, ae);
	return ce.castShadow = ce.receiveShadow = !0, ce.customDepthMaterial = se, Object.assign(ce, {
		setGrowth: oe,
		setSky: (e) => {
			for (let t = 0; t < C.length; t++) j.setX(t, e[C[t]]);
			j.needsUpdate = !0;
		},
		disposeExtras: () => se.dispose()
	});
}
// src/tree/island.ts
var qe = { height: () => 0 }, Je = 1, Ye = .05, Xe = -1.3, Ze = -1.4;
function Qe(e) {
	let t = _e(e, "island").int(0, 1e6), n = (e) => {
		let n = Math.cos(e), r = Math.sin(e);
		return Je * (1 + .17 * W(n * 1.1 + 5, 3, r * 1.1, t) + .06 * W(n * 3.4, 9, r * 3.4, t) + .022 * W(n * 11, 9, r * 11, t));
	}, r = (e, t) => Math.hypot(e, t) / n(Math.atan2(t, e)), i = (e, n) => {
		let i = Math.min(1, r(e, n)), a = 1 - i ** 5;
		return Ye - .07 * i ** 2 - .06 * i ** 9 + .02 * Math.exp(-((Math.hypot(e, n) / .32) ** 2)) + a * (.024 * W(e * 1.9, 1, n * 1.9, t) + .009 * W(e * 6.5, 2, n * 6.5, t));
	}, a = (e, n) => G(-.25, .35, W(e * 1.5, 4, n * 1.5, t) + .55 * W(e * 4.6, 5, n * 4.6, t) + .25 * W(e * 13, 6, n * 13, t)) * (1 - .25 * G(.86, 1, r(e, n))), o = (e, r) => {
		let a = Math.cos(e), o = Math.sin(e), s = n(e), c = i(a * s, o * s), l = Math.min(1, Math.max(0, (c - r) / (c - Xe))), u = 1 - 2 * Math.abs(W(a * 2.3, r * 4.6, o * 2.3, t + 2)), d = .3 * W(a * 1.5, r * 2.3, o * 1.5, t + 1) + .12 * W(a * 4, r * 6, o * 4, t + 1) + .09 * u;
		return s * (1 - l) ** .66 * (1 - .22 * l) * (1 + d * G(0, .2, l));
	};
	return {
		edge: n,
		t: r,
		height: i,
		moss: a,
		clod: {
			tip: Xe,
			side: o,
			skin: (e, t) => {
				let r = o(e, t), a = Math.cos(e), s = Math.sin(e), c = n(e), l = i(a * c, s * c), u = (l - t) / (l - Xe);
				return r + (.034 * W(a * r * 9, t * 11, s * r * 9, 44) + .02 * (1 - 2 * Math.abs(W(a * r * 19, t * 19, s * r * 19, 45))) + .006 * W(a * r * 46, t * 46, s * r * 46, 46)) * G(0, .03, u) * G(0, .16, r);
			}
		},
		base: Ze
	};
}
function $e(e, t, n) {
	let r = .012, i = (e.height(t + r, n) - e.height(t - r, n)) / (2 * r), a = (e.height(t, n + r) - e.height(t, n - r)) / (2 * r), o = Math.hypot(i, 1, a);
	return [
		-i / o,
		1 / o,
		-a / o
	];
}
function et(e, t, n) {
	let r = _e(t, "fallen"), i = new Float32Array(n * 3), a = new Float32Array(n * 3), o = new Float32Array(n * 3), s = new Float32Array(n), c = new Float32Array(n), l = new Uint8Array(n), u = new Float32Array(n);
	for (let t = 0; t < n; t++) {
		let n = r.range(0, Math.PI * 2), d = .12 + .82 * Math.sqrt(r.next()), f = e.edge(n) * d, p = Math.cos(n) * f, m = Math.sin(n) * f, h = $e(e, p, m), g = [
			h[0] + r.sym(.22),
			h[1],
			h[2] + r.sym(.22)
		], _ = Math.hypot(...g), v = r.range(0, Math.PI * 2), y = [
			Math.cos(v),
			0,
			Math.sin(v)
		], b = (y[0] * g[0] + y[2] * g[2]) / (_ * _), x = [
			y[0] - b * g[0],
			-b * g[1],
			y[2] - b * g[2]
		], S = Math.hypot(...x);
		a.set(x.map((e) => e / S), t * 3), o.set(g.map((e) => -e / _), t * 3), s[t] = r.range(.065, .1), i.set([
			p,
			e.height(p, m) + .26 * s[t],
			m
		], t * 3), c[t] = r.range(0, .8), l[t] = r.chance(.2) ? 7 : r.int(0, 6), u[t] = r.range(.8, 1);
	}
	return {
		count: n,
		pos: i,
		fwd: a,
		nrm: o,
		size: s,
		stalk: new Float32Array(n).fill(1),
		score: c,
		variant: l,
		birth: u
	};
}
function tt(e, t, n) {
	let r = _e(t, "tufts"), i = [];
	for (let t = 0; t < n; t++) {
		let t = r.range(0, Math.PI * 2), n = Math.sqrt(r.next()) * .995, a = e.edge(t) * n, o = Math.cos(t) * a, s = Math.sin(t) * a, c = e.moss(o, s), l = r.next(), u = r.range(.018, .034) + .035 * r.next() ** 4, d = r.range(0, Math.PI * 2), f = r.next();
		a < .2 || l > c * c || i.push({
			pos: [
				o,
				e.height(o, s) - .002,
				s
			],
			size: u * (.6 + .4 * c),
			turn: d,
			shade: f
		});
	}
	return i;
}
function nt(e, t) {
	let n = _e(t, "stones"), r = [];
	for (let t = 0; t < 3; t++) {
		let t = n.range(0, Math.PI * 2), i = e.edge(t) * n.range(.5, .82), a = n.int(1, 3);
		for (let o = 0; o < a; o++) {
			let a = o === 0 ? n.range(.05, .095) : n.range(.018, .035), s = o === 0 ? 0 : .11, c = Math.cos(t) * i + n.sym(s), l = Math.sin(t) * i + n.sym(s), u = [
				a,
				a * n.range(.5, .75),
				a * n.range(.7, 1)
			];
			r.push({
				pos: [
					c,
					e.height(c, l) + u[1] * .12,
					l
				],
				size: u,
				turn: n.range(0, Math.PI * 2),
				seed: n.int(0, 9999)
			});
		}
	}
	for (let t = 0; t < 22; t++) {
		let t = n.range(0, Math.PI * 2), i = n.range(.2, .85) * e.clod.tip, a = e.clod.side(t, i), o = .014 + .05 * n.next() ** 3, s = [
			o,
			o * n.range(.6, .9),
			o * n.range(.7, 1)
		];
		r.push({
			pos: [
				Math.cos(t) * a,
				i,
				Math.sin(t) * a
			],
			size: s,
			turn: n.range(0, Math.PI * 2),
			seed: n.int(0, 9999),
			bare: !0
		});
	}
	return r;
}
// src/render/islandMesh.ts
var Y = null;
function rt() {
	if (Y) return Y;
	let e = /* @__PURE__ */ new Float32Array(65536), t = (e, t) => .5 * W(e / 22, t / 22, 1, 31) + .3 * W(e / 9, t / 9, 2, 31) + .3 * W(e / 4, t / 4, 3, 31);
	for (let n = 0; n < 256; n++) for (let r = 0; r < 256; r++) {
		let i = r / 256, a = n / 256, o = (e) => t(r, e) * (1 - i) + t(r - 256, e) * i;
		e[n * 256 + r] = o(n) * (1 - a) + o(n - 256) * a;
	}
	let n = (t, n) => e[(n + 256) % 256 * 256 + (t + 256) % 256], r = /* @__PURE__ */ new Uint8Array(262144);
	for (let e = 0; e < 256; e++) for (let t = 0; t < 256; t++) {
		let i = (e * 256 + t) * 4, a = Math.min(1, Math.max(.5, .84 + .42 * n(t, e))), o = (n(t + 1, e) - n(t - 1, e)) * 3.4, s = (n(t, e + 1) - n(t, e - 1)) * 3.4, c = Math.hypot(o, s, 1);
		r.set([
			.5 - o / c / 2,
			.5 - s / c / 2,
			a,
			1
		].map((e) => Math.round(e * 255)), i);
	}
	return Y = new d(r, 256, 256, B), Y.wrapS = Y.wrapT = ae, Y.magFilter = I, Y.minFilter = c, Y.generateMipmaps = !0, Y.anisotropy = 8, Y.needsUpdate = !0, Y;
}
function it(e) {
	let t = e.onBeforeCompile;
	e.onBeforeCompile = (n, r) => {
		t.call(e, n, r), n.uniforms.grain = { value: rt() }, n.vertexShader = n.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vAt;\nvarying vec3 vOut;").replace("#include <uv_vertex>", "#include <uv_vertex>\nvAt = position / 0.55;\nvOut = normal;"), n.fragmentShader = n.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D grain;\nvarying vec3 vAt;\nvarying vec3 vOut;").replace("#include <map_fragment>", "vec3 grainW = pow(abs(normalize(vOut)), vec3(4.0));\ngrainW /= grainW.x + grainW.y + grainW.z;\nvec3 grainX = texture2D(grain, vAt.zy).xyz;\nvec3 grainY = texture2D(grain, vAt.xz).xyz;\nvec3 grainZ = texture2D(grain, vAt.xy).xyz;\ndiffuseColor.rgb *= dot(grainW, vec3(grainX.z, grainY.z, grainZ.z));").replace("#include <normal_fragment_maps>", "vec3 grainN = grainW.x * vec3(0.0, grainX.yx - 0.5)\n  + grainW.y * vec3(grainY.x - 0.5, 0.0, grainY.y - 0.5) + grainW.z * vec3(grainZ.xy - 0.5, 0.0);\nnormal = normalize(normal + 2.0 * mat3(viewMatrix) * grainN);");
	}, e.customProgramCacheKey = () => "grain-v1";
}
function at(e, t, n, r) {
	let i = n ? 144 : 84, o = n ? 32 : 18, s = n ? 52 : 26, c = [
		0,
		e.height(0, 0),
		0
	], l = [], u = [], d = new M(t.soil), f = new M(t.moss), p = (d.r + d.g + d.b) / 3, m = d.clone().lerp(new M(p, p, p), .3), h = m.clone().multiplyScalar(.55), g = new M();
	l.push(d.r, d.g, d.b);
	let _ = 0, v = (t, n) => {
		for (let a = 0; a <= i; a++) {
			let o = a % i / i * Math.PI * 2, [s, u, p] = t(o);
			c.push(s, u, p);
			let v = Math.hypot(s, p), y = W(s * 3, u * 6, p * 3, 41) + .5 * W(s * 11, u * 20, p * 11, 42);
			if (n === null) g.copy(d).lerp(f, .92 * e.moss(s, p)), g.multiplyScalar((1 + .16 * y) * (1 - .45 * Math.exp(-(Math.max(0, v - r) / .09))));
			else {
				let t = e.edge(o), r = e.moss(Math.cos(o) * t, Math.sin(o) * t), i = .02 + .1 * r + .07 * W(Math.cos(o) * 9, 1, Math.sin(o) * 9, 46), a = W(s * .9, u * 11 + y, p * .9, 43), c = G(.24 + .08 * y, .08 + .05 * y, n);
				g.copy(m).multiplyScalar(1.3 - .2 * n).lerp(h, .85 * c), g.lerp(f, .92 * r * G(i + .015, i - .02, n)), g.multiplyScalar((1 + .3 * a * (1 - c) + .2 * y) * (1 - .55 * _));
			}
			l.push(g.r, g.g, g.b);
		}
	};
	for (let t = 1; t <= o; t++) {
		let n = 1 - (1 - t / o) ** 1.35;
		v((t) => {
			let r = e.edge(t) * n, i = Math.cos(t) * r, a = Math.sin(t) * r;
			return [
				i,
				e.height(i, a),
				a
			];
		}, null);
	}
	for (let t = 1; t <= s; t++) {
		let n = t / s, r = .35 * n * n + .65 * n;
		v((n) => {
			let i = Math.cos(n), a = Math.sin(n), o = e.edge(n), c = e.height(i * o, a * o), l = c + (e.clod.tip - c) * r, u = e.clod.skin(n, l);
			_ = Math.min(1, Math.max(-.6, (e.clod.side(n, l) - u) / .03));
			let d = t === s ? 0 : Math.max(.004, u);
			return [
				i * d,
				l,
				a * d
			];
		}, r);
	}
	for (let e = 0; e < i; e++) u.push(0, 1 + e + 1, 1 + e);
	let y = o + s;
	for (let e = 0; e < y - 1; e++) {
		let t = 1 + e * (i + 1), n = t + i + 1;
		for (let e = 0; e < i; e++) u.push(t + e, t + e + 1, n + e, t + e + 1, n + e + 1, n + e);
	}
	let b = new ie();
	b.setAttribute("position", new a(c, 3)), b.setAttribute("color", new a(l, 3)), b.setIndex(u), b.computeVertexNormals();
	let x = b.getAttribute("normal");
	for (let e = 0; e < y; e++) {
		let t = 1 + e * (i + 1), n = [
			x.getX(t) + x.getX(t + i),
			x.getY(t) + x.getY(t + i),
			x.getZ(t) + x.getZ(t + i)
		], r = Math.hypot(...n) || 1;
		for (let e of [t, t + i]) x.setXYZ(e, n[0] / r, n[1] / r, n[2] / r);
	}
	return b;
}
function ot(e, t, n, r) {
	let i = [], o = [], s = [], c = new M("#a39a8c"), l = c.clone().lerp(new M(n.soil), .5), u = new M(n.moss), d = new M();
	for (let n of nt(e, t)) {
		let e = new h(1, n.bare ? 2 : r ? 6 : 3), t = e.getAttribute("position");
		for (let e = 0; e < t.count; e++) {
			let [r, i, a] = [
				t.getX(e),
				t.getY(e),
				t.getZ(e)
			], o = 1 + .3 * W(r * 1.2, i * 1.2, a * 1.2, n.seed) + .07 * W(r * 4, i * 4, a * 4, n.seed), f = Math.cos(n.turn), p = Math.sin(n.turn), m = r * o * n.size[0], h = a * o * n.size[2];
			t.setXYZ(e, n.pos[0] + m * f - h * p, n.pos[1] + i * o * n.size[1], n.pos[2] + m * p + h * f);
			let g = W(r * 3, i * 3, a * 3, n.seed + 1);
			d.copy(n.bare ? l : c).multiplyScalar(.85 + .2 * g), n.bare || d.lerp(u, .75 * G(.1, .6, g + .5 * i)), s.push(d.r, d.g, d.b);
		}
		e.computeVertexNormals();
		let a = e.getAttribute("position"), f = e.getAttribute("normal"), p = /* @__PURE__ */ new Map(), m = (e) => [
			a.getX(e),
			a.getY(e),
			a.getZ(e)
		].map((e) => Math.round(e * 1e5)).join();
		for (let e = 0; e < a.count; e++) {
			let t = p.get(m(e)) ?? [
				0,
				0,
				0
			];
			p.set(m(e), [
				t[0] + f.getX(e),
				t[1] + f.getY(e),
				t[2] + f.getZ(e)
			]);
		}
		for (let e = 0; e < a.count; e++) {
			let t = p.get(m(e)), n = Math.hypot(...t) || 1;
			i.push(a.getX(e), a.getY(e), a.getZ(e)), o.push(t[0] / n, t[1] / n, t[2] / n);
		}
		e.dispose();
	}
	let f = new ie();
	return f.setAttribute("position", new a(i, 3)), f.setAttribute("normal", new a(o, 3)), f.setAttribute("color", new a(s, 3)), f;
}
function st() {
	let e = [], t = [];
	for (let n = 0; n < 5; n++) {
		let r = n / 5 * Math.PI * 2 + n % 2 * .5, i = .35 + .16 * (n * 7 % 5), a = .7 + .3 * (n * 3 % 4 / 3), o = .085, s = [Math.cos(r), Math.sin(r)], c = (e, t) => [
			s[0] * (.1 + i * e * e) - s[1] * t * o * (1 - e),
			a * e * (1 - .18 * e),
			s[1] * (.1 + i * e * e) + s[0] * t * o * (1 - e)
		];
		for (let n of [
			[
				[0, -1],
				[0, 1],
				[.55, 1]
			],
			[
				[0, -1],
				[.55, 1],
				[.55, -1]
			],
			[
				[.55, -1],
				[.55, 1],
				[1, 0]
			]
		]) for (let [r, i] of n) e.push(...c(r, i)), t.push(.45 + .55 * r);
	}
	let n = new ie(), r = e.length / 3;
	return n.setAttribute("position", new a(e, 3)), n.setAttribute("normal", new a(Array.from({ length: r * 3 }, (e, t) => +(t % 3 == 1)), 3)), n.setAttribute("color", new a(t.flatMap((e) => [
		e,
		e,
		e
	]), 3)), n;
}
function ct(e, t, n, r) {
	let i = new s(), c = new O({
		vertexColors: !0,
		roughness: 1,
		metalness: 0
	});
	ge(c), it(c);
	let l = [at(e, n, r.fine, r.trunkRadius), ot(e, t, n, r.fine)].map((e) => {
		let t = new m(e, c);
		return t.castShadow = t.receiveShadow = !0, i.add(t), t;
	}), u = tt(e, t, r.fine ? 4200 : 1500), d = new O({
		vertexColors: !0,
		side: 2,
		roughness: .9,
		metalness: 0
	});
	ge(d, "#include <normal_fragment_begin>\nnormal = normalize(vNormal);");
	let f = new o(st(), d, Math.max(1, u.length));
	f.count = u.length, f.receiveShadow = !0;
	let p = new y(), h = new le(), g = new H(0, 1, 0), _ = new M(n.moss), v = new M(n.leaves[0]).lerp(_, .35), b = new M();
	u.forEach((e, t) => {
		p.compose(new H(...e.pos), h.setFromAxisAngle(g, e.turn), new H(e.size, e.size, e.size)), f.setMatrixAt(t, p), f.setColorAt(t, b.copy(_).lerp(v, .65 * e.shade ** 3).multiplyScalar(1 + .35 * e.shade));
	}), f.computeBoundingSphere(), i.add(f);
	let x = l.map((e) => {
		let t = new a(new Float32Array(e.geometry.getAttribute("position").count).fill(1), 1);
		return e.geometry.setAttribute("aSky", t), {
			attr: t,
			points: e.geometry.getAttribute("position").array
		};
	}), S = new ve(new Float32Array(Math.max(1, u.length)).fill(1), 1);
	return f.geometry.setAttribute("aSky", S), {
		group: i,
		setSky: (e) => {
			for (let { attr: t, points: n } of [...x, {
				attr: S,
				points: u.flatMap((e) => e.pos)
			}]) n.length && (e ? t.array.set(e(n)) : t.array.fill(1), t.needsUpdate = !0);
		},
		dispose: () => {
			for (let e of l) e.geometry.dispose();
			c.dispose(), f.geometry.dispose(), d.dispose(), f.dispose();
		}
	};
}
// src/render/lights.ts
var lt = /float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/, ut = "shadow = 0.0; // smooth shadow filter (tree-d)\n				for ( int sy = - 1; sy <= 1; sy ++ ) {\n					for ( int sx = - 1; sx <= 1; sx ++ ) {\n						float weight = float( ( 2 - abs( sx ) ) * ( 2 - abs( sy ) ) ) / 16.0;\n						shadow += weight * texture( shadowMap, vec3( shadowCoord.xy + vec2( sx, sy ) * radius, shadowCoord.z ) );\n					}\n				}";
function dt() {
	let e = n.shadowmap_pars_fragment;
	return e.includes("smooth shadow filter") || (n.shadowmap_pars_fragment = e.replace(lt, ut)), n.shadowmap_pars_fragment.includes("smooth shadow filter");
}
var ft = new H(.62, .95, .5).normalize();
function pt(e) {
	dt();
	let t = new s(), n = new l("#fff4e6", "#e3b48a", 2.6), r = new p("#ffe0b8", 3.5);
	return r.castShadow = !0, r.shadow.mapSize.set(e, e), r.shadow.bias = -6e-4, r.shadow.normalBias = .012, r.shadow.radius = e > 2048 ? 1.5 : 1, t.add(n, r, r.target), {
		group: t,
		fit(e) {
			let n = e.getBoundingSphere(new se());
			r.target.position.copy(n.center), r.position.copy(n.center).addScaledVector(ft, n.radius * 2);
			let i = r.shadow.camera;
			i.left = i.bottom = -n.radius, i.right = i.top = n.radius, i.near = n.radius * .5, i.far = n.radius * 5, i.updateProjectionMatrix(), t.updateMatrixWorld();
		},
		dispose: () => r.dispose()
	};
}
function mt() {
	let e = new F({
		color: "#5a3a26",
		opacity: .34,
		depthWrite: !1,
		toneMapped: !1
	});
	e.onBeforeCompile = (e) => {
		e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vGround;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvGround = position.xz * 2.0;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vGround;").replace("1.0 - getShadowMask() )", "1.0 - getShadowMask() ) * ( 1.0 - smoothstep( 0.3, 0.95, length( vGround ) ) )");
	};
	let t = new m(new R(1, 1).rotateX(-Math.PI / 2), e);
	return t.receiveShadow = !0, t.position.y = .002, t.renderOrder = -3, t;
}
// ../../../../../../../Users/aleksei/sites/tree-d/node_modules/three/examples/jsm/controls/OrbitControls.js
var ht = { type: "change" }, gt = { type: "start" }, _t = { type: "end" }, vt = new E(), yt = new ce(), bt = Math.cos(70 * _.DEG2RAD), X = new H(), Z = 2 * Math.PI, Q = {
	NONE: -1,
	ROTATE: 0,
	DOLLY: 1,
	PAN: 2,
	TOUCH_ROTATE: 3,
	TOUCH_PAN: 4,
	TOUCH_DOLLY_PAN: 5,
	TOUCH_DOLLY_ROTATE: 6
}, xt = 1e-6, St = class extends u {
	constructor(e, t = null) {
		super(e, t), this.state = Q.NONE, this.target = new H(), this.cursor = new H(), this.minDistance = 0, this.maxDistance = Infinity, this.minZoom = 0, this.maxZoom = Infinity, this.minTargetRadius = 0, this.maxTargetRadius = Infinity, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -Infinity, this.maxAzimuthAngle = Infinity, this.enableDamping = !1, this.dampingFactor = .05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = {
			LEFT: "ArrowLeft",
			UP: "ArrowUp",
			RIGHT: "ArrowRight",
			BOTTOM: "ArrowDown"
		}, this.mouseButtons = {
			LEFT: v.ROTATE,
			MIDDLE: v.DOLLY,
			RIGHT: v.PAN
		}, this.touches = {
			ONE: he.ROTATE,
			TWO: he.DOLLY_PAN
		}, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._cursorStyle = "auto", this._domElementKeyEvents = null, this._lastPosition = new H(), this._lastQuaternion = new le(), this._lastTargetPosition = new H(), this._quat = new le().setFromUnitVectors(e.up, new H(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new A(), this._sphericalDelta = new A(), this._scale = 1, this._panOffset = new H(), this._rotateStart = new w(), this._rotateEnd = new w(), this._rotateDelta = new w(), this._panStart = new w(), this._panEnd = new w(), this._panDelta = new w(), this._dollyStart = new w(), this._dollyEnd = new w(), this._dollyDelta = new w(), this._dollyDirection = new H(), this._mouse = new w(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = wt.bind(this), this._onPointerDown = Ct.bind(this), this._onPointerUp = Tt.bind(this), this._onContextMenu = Mt.bind(this), this._onMouseWheel = Ot.bind(this), this._onKeyDown = kt.bind(this), this._onTouchStart = At.bind(this), this._onTouchMove = jt.bind(this), this._onMouseDown = Et.bind(this), this._onMouseMove = Dt.bind(this), this._interceptControlDown = Nt.bind(this), this._interceptControlUp = Pt.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
	}
	set cursorStyle(e) {
		this._cursorStyle = e, e === "grab" ? this.domElement.style.cursor = "grab" : this.domElement.style.cursor = "auto";
	}
	get cursorStyle() {
		return this._cursorStyle;
	}
	connect(e) {
		super.connect(e), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }), this.domElement.ownerDocument.addEventListener("keydown", this._interceptControlDown, {
			passive: !0,
			capture: !0
		}), this.domElement.style.touchAction = "none";
	}
	disconnect() {
		this.state = Q.NONE, this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.ownerDocument.removeEventListener("keydown", this._interceptControlDown, { capture: !0 }), this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { capture: !0 }), this._controlActive = !1, this._pointers.length = 0, this._pointerPositions = {}, this.domElement.style.touchAction = "", this.domElement.style.cursor = "auto";
	}
	dispose() {
		this.disconnect();
	}
	getPolarAngle() {
		return this._spherical.phi;
	}
	getAzimuthalAngle() {
		return this._spherical.theta;
	}
	getDistance() {
		return this.object.position.distanceTo(this.target);
	}
	listenToKeyEvents(e) {
		e.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = e;
	}
	stopListenToKeyEvents() {
		this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
	}
	saveState() {
		this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
	}
	reset() {
		this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(ht), this.update(), this.state = Q.NONE;
	}
	pan(e, t) {
		this._pan(e, t), this.update();
	}
	dollyIn(e) {
		this._dollyIn(e), this.update();
	}
	dollyOut(e) {
		this._dollyOut(e), this.update();
	}
	rotateLeft(e) {
		this._rotateLeft(e), this.update();
	}
	rotateUp(e) {
		this._rotateUp(e), this.update();
	}
	update(e = null) {
		let t = this.object.position;
		X.copy(t).sub(this.target), X.applyQuaternion(this._quat), this._spherical.setFromVector3(X), this.autoRotate && this.state === Q.NONE && this._rotateLeft(this._getAutoRotationAngle(e)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
		let n = this.minAzimuthAngle, r = this.maxAzimuthAngle;
		isFinite(n) && isFinite(r) && (n < -Math.PI ? n += Z : n > Math.PI && (n -= Z), r < -Math.PI ? r += Z : r > Math.PI && (r -= Z), n <= r ? this._spherical.theta = Math.max(n, Math.min(r, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + r) / 2 ? Math.max(n, this._spherical.theta) : Math.min(r, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
		let i = !1;
		if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
		else {
			let e = this._spherical.radius;
			this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), i = e != this._spherical.radius;
		}
		if (X.setFromSpherical(this._spherical), X.applyQuaternion(this._quatInverse), t.copy(this.target).add(X), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
			let e = null;
			if (this.object.isPerspectiveCamera) {
				let t = X.length();
				e = this._clampDistance(t * this._scale);
				let n = t - e;
				this.object.position.addScaledVector(this._dollyDirection, n), this.object.updateMatrixWorld(), i = !!n;
			} else if (this.object.isOrthographicCamera) {
				let t = new H(this._mouse.x, this._mouse.y, 0);
				t.unproject(this.object);
				let n = this.object.zoom;
				this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), i = n !== this.object.zoom;
				let r = new H(this._mouse.x, this._mouse.y, 0);
				r.unproject(this.object), this.object.position.sub(r).add(t), this.object.updateMatrixWorld(), e = X.length();
			} else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
			e !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position) : (vt.origin.copy(this.object.position), vt.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(vt.direction)) < bt ? this.object.lookAt(this.target) : (yt.setFromNormalAndCoplanarPoint(this.object.up, this.target), vt.intersectPlane(yt, this.target))));
		} else if (this.object.isOrthographicCamera) {
			let e = this.object.zoom;
			this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), e !== this.object.zoom && (this.object.updateProjectionMatrix(), i = !0);
		}
		return this._scale = 1, this._performCursorZoom = !1, i || this._lastPosition.distanceToSquared(this.object.position) > xt || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > xt || this._lastTargetPosition.distanceToSquared(this.target) > xt ? (this.dispatchEvent(ht), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1;
	}
	_getAutoRotationAngle(e) {
		return e === null ? Z / 60 / 60 * this.autoRotateSpeed : Z / 60 * this.autoRotateSpeed * e;
	}
	_getZoomScale(e) {
		let t = Math.abs(e * .01);
		return .95 ** (this.zoomSpeed * t);
	}
	_rotateLeft(e) {
		this._sphericalDelta.theta -= e;
	}
	_rotateUp(e) {
		this._sphericalDelta.phi -= e;
	}
	_panLeft(e, t) {
		X.setFromMatrixColumn(t, 0), X.multiplyScalar(-e), this._panOffset.add(X);
	}
	_panUp(e, t) {
		this.screenSpacePanning === !0 ? X.setFromMatrixColumn(t, 1) : (X.setFromMatrixColumn(t, 0), X.crossVectors(this.object.up, X)), X.multiplyScalar(e), this._panOffset.add(X);
	}
	_pan(e, t) {
		let n = this.domElement;
		if (this.object.isPerspectiveCamera) {
			let r = this.object.position;
			X.copy(r).sub(this.target);
			let i = X.length();
			i *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * e * i / n.clientHeight, this.object.matrix), this._panUp(2 * t * i / n.clientHeight, this.object.matrix);
		} else this.object.isOrthographicCamera ? (this._panLeft(e * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1);
	}
	_dollyOut(e) {
		this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
	}
	_dollyIn(e) {
		this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
	}
	_updateZoomParameters(e, t) {
		if (!this.zoomToCursor) return;
		this._performCursorZoom = !0;
		let n = this.domElement.getBoundingClientRect(), r = e - n.left, i = t - n.top, a = n.width, o = n.height;
		this._mouse.x = r / a * 2 - 1, this._mouse.y = -(i / o) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
	}
	_clampDistance(e) {
		return Math.max(this.minDistance, Math.min(this.maxDistance, e));
	}
	_handleMouseDownRotate(e) {
		this._rotateStart.set(e.clientX, e.clientY);
	}
	_handleMouseDownDolly(e) {
		this._updateZoomParameters(e.clientX, e.clientY), this._dollyStart.set(e.clientX, e.clientY);
	}
	_handleMouseDownPan(e) {
		this._panStart.set(e.clientX, e.clientY);
	}
	_handleMouseMoveRotate(e) {
		this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
		let t = this.domElement;
		this._rotateLeft(Z * this._rotateDelta.x / t.clientHeight), this._rotateUp(Z * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
	}
	_handleMouseMoveDolly(e) {
		this._dollyEnd.set(e.clientX, e.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.zoomToCursor && (this._performCursorZoom = !0, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize()), this.update();
	}
	_handleMouseMovePan(e) {
		this._panEnd.set(e.clientX, e.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
	}
	_handleMouseWheel(e) {
		this._updateZoomParameters(e.clientX, e.clientY), e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)), this.update();
	}
	_handleKeyDown(e) {
		let t = !1;
		switch (e.code) {
			case this.keys.UP:
				e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(Z * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), t = !0;
				break;
			case this.keys.BOTTOM:
				e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(-Z * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), t = !0;
				break;
			case this.keys.LEFT:
				e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(Z * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), t = !0;
				break;
			case this.keys.RIGHT: e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(-Z * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), t = !0;
		}
		t && (e.preventDefault(), this.update());
	}
	_handleTouchStartRotate(e) {
		if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._rotateStart.set(n, r);
		}
	}
	_handleTouchStartPan(e) {
		if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._panStart.set(n, r);
		}
	}
	_handleTouchStartDolly(e) {
		let t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, i = Math.sqrt(n * n + r * r);
		this._dollyStart.set(0, i);
	}
	_handleTouchStartDollyPan(e) {
		this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e);
	}
	_handleTouchStartDollyRotate(e) {
		this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e);
	}
	_handleTouchMoveRotate(e) {
		if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._rotateEnd.set(n, r);
		}
		this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
		let t = this.domElement;
		this._rotateLeft(Z * this._rotateDelta.x / t.clientHeight), this._rotateUp(Z * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
	}
	_handleTouchMovePan(e) {
		if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._panEnd.set(n, r);
		}
		this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
	}
	_handleTouchMoveDolly(e) {
		let t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, i = Math.sqrt(n * n + r * r);
		this._dollyEnd.set(0, i), this._dollyDelta.set(0, (this._dollyEnd.y / this._dollyStart.y) ** +this.zoomSpeed), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
		let a = (e.pageX + t.x) * .5, o = (e.pageY + t.y) * .5;
		this._updateZoomParameters(a, o);
	}
	_handleTouchMoveDollyPan(e) {
		this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e);
	}
	_handleTouchMoveDollyRotate(e) {
		this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e);
	}
	_addPointer(e) {
		this._pointers.push(e.pointerId);
	}
	_removePointer(e) {
		delete this._pointerPositions[e.pointerId];
		for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) {
			this._pointers.splice(t, 1);
			return;
		}
	}
	_isTrackingPointer(e) {
		for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return !0;
		return !1;
	}
	_trackPointer(e) {
		let t = this._pointerPositions[e.pointerId];
		t === void 0 && (t = new w(), this._pointerPositions[e.pointerId] = t), t.set(e.pageX, e.pageY);
	}
	_getSecondPointerPosition(e) {
		let t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
		return this._pointerPositions[t];
	}
	_customWheelEvent(e) {
		let t = e.deltaMode, n = {
			clientX: e.clientX,
			clientY: e.clientY,
			deltaY: e.deltaY
		};
		switch (t) {
			case 1:
				n.deltaY *= 16;
				break;
			case 2: n.deltaY *= 100;
		}
		return e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
	}
};
function Ct(e) {
	this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(e.pointerId), this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp)), this._isTrackingPointer(e) || (this._addPointer(e), e.pointerType === "touch" ? this._onTouchStart(e) : this._onMouseDown(e), this._cursorStyle === "grab" && (this.domElement.style.cursor = "grabbing")));
}
function wt(e) {
	this.enabled !== !1 && (e.pointerType === "touch" ? this._onTouchMove(e) : this._onMouseMove(e));
}
function Tt(e) {
	switch (this._removePointer(e), this._pointers.length) {
		case 0:
			this.domElement.releasePointerCapture(e.pointerId), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(_t), this.state = Q.NONE, this._cursorStyle === "grab" && (this.domElement.style.cursor = "grab");
			break;
		case 1:
			let t = this._pointers[0], n = this._pointerPositions[t];
			this._onTouchStart({
				pointerId: t,
				pageX: n.x,
				pageY: n.y
			});
	}
}
function Et(e) {
	let t;
	switch (e.button) {
		case 0:
			t = this.mouseButtons.LEFT;
			break;
		case 1:
			t = this.mouseButtons.MIDDLE;
			break;
		case 2:
			t = this.mouseButtons.RIGHT;
			break;
		default: t = -1;
	}
	switch (t) {
		case v.DOLLY:
			if (this.enableZoom === !1) return;
			this._handleMouseDownDolly(e), this.state = Q.DOLLY;
			break;
		case v.ROTATE:
			if (e.ctrlKey || e.metaKey || e.shiftKey) {
				if (this.enablePan === !1) return;
				this._handleMouseDownPan(e), this.state = Q.PAN;
			} else {
				if (this.enableRotate === !1) return;
				this._handleMouseDownRotate(e), this.state = Q.ROTATE;
			}
			break;
		case v.PAN:
			if (e.ctrlKey || e.metaKey || e.shiftKey) {
				if (this.enableRotate === !1) return;
				this._handleMouseDownRotate(e), this.state = Q.ROTATE;
			} else {
				if (this.enablePan === !1) return;
				this._handleMouseDownPan(e), this.state = Q.PAN;
			}
			break;
		default: this.state = Q.NONE;
	}
	this.state !== Q.NONE && this.dispatchEvent(gt);
}
function Dt(e) {
	switch (this.state) {
		case Q.ROTATE:
			if (this.enableRotate === !1) return;
			this._handleMouseMoveRotate(e);
			break;
		case Q.DOLLY:
			if (this.enableZoom === !1) return;
			this._handleMouseMoveDolly(e);
			break;
		case Q.PAN:
			if (this.enablePan === !1) return;
			this._handleMouseMovePan(e);
	}
}
function Ot(e) {
	this.enabled !== !1 && this.enableZoom !== !1 && this.state === Q.NONE && (e.preventDefault(), this.dispatchEvent(gt), this._handleMouseWheel(this._customWheelEvent(e)), this.dispatchEvent(_t));
}
function kt(e) {
	this.enabled !== !1 && this._handleKeyDown(e);
}
function At(e) {
	switch (this._trackPointer(e), this._pointers.length) {
		case 1:
			switch (this.touches.ONE) {
				case he.ROTATE:
					if (this.enableRotate === !1) {
						this.state = Q.NONE;
						break;
					}
					this._handleTouchStartRotate(e), this.state = Q.TOUCH_ROTATE;
					break;
				case he.PAN:
					if (this.enablePan === !1) {
						this.state = Q.NONE;
						break;
					}
					this._handleTouchStartPan(e), this.state = Q.TOUCH_PAN;
					break;
				default: this.state = Q.NONE;
			}
			break;
		case 2:
			switch (this.touches.TWO) {
				case he.DOLLY_PAN:
					if (this.enableZoom === !1 && this.enablePan === !1) return;
					this._handleTouchStartDollyPan(e), this.state = Q.TOUCH_DOLLY_PAN;
					break;
				case he.DOLLY_ROTATE:
					if (this.enableZoom === !1 && this.enableRotate === !1) return;
					this._handleTouchStartDollyRotate(e), this.state = Q.TOUCH_DOLLY_ROTATE;
					break;
				default: this.state = Q.NONE;
			}
			break;
		default: this.state = Q.NONE;
	}
	this.state !== Q.NONE && this.dispatchEvent(gt);
}
function jt(e) {
	switch (this._trackPointer(e), this.state) {
		case Q.TOUCH_ROTATE:
			if (this.enableRotate === !1) return;
			this._handleTouchMoveRotate(e), this.update();
			break;
		case Q.TOUCH_PAN:
			if (this.enablePan === !1) return;
			this._handleTouchMovePan(e), this.update();
			break;
		case Q.TOUCH_DOLLY_PAN:
			if (this.enableZoom === !1 && this.enablePan === !1) return;
			this._handleTouchMoveDollyPan(e), this.update();
			break;
		case Q.TOUCH_DOLLY_ROTATE:
			if (this.enableZoom === !1 && this.enableRotate === !1) return;
			this._handleTouchMoveDollyRotate(e), this.update();
			break;
		default: this.state = Q.NONE;
	}
}
function Mt(e) {
	this.enabled !== !1 && e.preventDefault();
}
function Nt(e) {
	e.key === "Control" && (this._controlActive = !0, this.domElement.ownerDocument.addEventListener("keyup", this._interceptControlUp, {
		passive: !0,
		capture: !0
	}));
}
function Pt(e) {
	e.key === "Control" && (this._controlActive = !1, this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, {
		passive: !0,
		capture: !0
	}));
}
// src/render/viewer.ts
var Ft = 3;
function It() {
	let e = new te({
		vertexShader: "void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }",
		fragmentShader: "void main() { gl_FragColor = vec4(1.0); }",
		depthFunc: 6,
		depthWrite: !1,
		blending: 5,
		blendSrc: 200,
		blendDst: 201,
		blendSrcAlpha: 201,
		blendDstAlpha: 200
	}), t = new m(new R(2, 2), e);
	return t.frustumCulled = !1, t.renderOrder = 1e3, t;
}
var Lt = class {
	container;
	opts;
	renderer;
	scene = new ee();
	camera;
	controls;
	raf = 0;
	dirty = !0;
	alphaPass = It();
	visible = !0;
	ro;
	io;
	onVis = () => this.kick();
	tickers = /* @__PURE__ */ new Set();
	lastT = 0;
	afterRender = /* @__PURE__ */ new Set();
	fitBox = null;
	maxPR = 1;
	pr = 1;
	drops = 0;
	inputElement;
	fitRadius = 0;
	dtAvg = 1 / 60;
	frameCount = 0;
	constructor(e, t = {}) {
		this.container = e, this.opts = t, this.renderer = new i({
			antialias: t.antialias ?? !0,
			alpha: !0
		}), this.renderer.toneMapping = 7, this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 1, this.renderer.shadowMap.autoUpdate = !1, this.renderer.domElement.style.display = "block", this.renderer.domElement.style.width = "100%", this.renderer.domElement.style.height = "100%", this.inputElement = t.inputElement ?? this.renderer.domElement, t.inputElement && (this.renderer.domElement.style.pointerEvents = "none"), e.appendChild(this.renderer.domElement), this.scene.add(this.alphaPass), this.setBackground(t.background ?? null), this.camera = new fe(40, 1, .05, 100), this.camera.position.set(5.6, 2.75, 5.6), this.controls = new St(this.camera, this.inputElement), this.controls.target.set(0, 1.5, 0), this.controls.enableDamping = !0, this.controls.minDistance = 2, this.controls.maxDistance = 25, this.controls.maxPolarAngle = Math.PI * .472, this.controls.autoRotate = t.autoRotate ?? !1, this.controls.autoRotateSpeed = .6, this.controls.addEventListener("change", () => this.requestRender()), this.controls.update(), this.ro = new ResizeObserver(() => this.resize()), this.ro.observe(e), this.io = new IntersectionObserver((e) => {
			this.visible = e[0]?.isIntersecting ?? !0, this.kick();
		}), this.io.observe(e), document.addEventListener("visibilitychange", this.onVis), this.resize(), this.kick();
	}
	setBackground(e) {
		e ? this.scene.background = new M(e) : this.scene.background = null, this.requestRender();
	}
	updateShadows() {
		this.renderer.shadowMap.needsUpdate = !0, this.requestRender();
	}
	setAutoRotate(e) {
		this.controls.autoRotate = e, this.kick();
	}
	addTicker(e) {
		return this.tickers.add(e), this.lastT = 0, this.kick(), () => this.tickers.delete(e);
	}
	fitTo(e, t = 0) {
		this.fitBox = e.clone(), this.fitRadius = t, this.applyFit();
	}
	applyFit() {
		let e = this.fitBox;
		if (!e || e.isEmpty()) return;
		if (this.opts.frame) return this.applyFrame(this.opts.frame, e.max.y);
		let t = e.getCenter(new H()), n = e.getSize(new H()), r = Math.hypot(n.x, n.z) / 2 * .85, i = n.y / 2, a = this.camera.fov * Math.PI / 360, o = Math.atan(Math.tan(a) * this.camera.aspect), s = Math.max(i / Math.tan(a), r / Math.tan(o)) * 1.04 + r * .2, c = this.camera.position.clone().sub(this.controls.target).normalize();
		this.controls.target.copy(t), this.camera.position.copy(t).addScaledVector(c, s), this.controls.minDistance = s * .3, this.controls.maxDistance = s * 2.5, this.controls.update(), this.requestRender();
	}
	applyFrame(e, t) {
		let n = this.camera, r = Math.max(1, this.container.clientWidth), i = Math.max(1, this.container.clientHeight), a = typeof e == "function" ? e(r, i) : e, o = Math.max(this.fitRadius, .001), s = Math.tan(n.fov * Math.PI / 360), c = (Math.max(t / 2, o) / s * 1.04 + o * .2) * Ft, l = new H(0, t / 2, 0), u = n.position.clone().sub(this.controls.target).normalize();
		this.controls.target.copy(l), n.position.copy(l).addScaledVector(u, c), n.zoom = Math.min(a.height * i / t, a.maxWidth * r / (2 * o)) * c * s / (i / 2), n.clearViewOffset(), n.lookAt(l), n.updateMatrixWorld();
		let d = new H(0, 0, 0).project(n);
		n.setViewOffset(r, i, ((d.x + 1) / 2 - a.x) * r, ((1 - d.y) / 2 - a.y) * i, r, i), this.controls.minDistance = c * .3, this.controls.maxDistance = c * 2.5, this.controls.update(), this.requestRender();
	}
	adjustView(e, t, n) {
		if (!this.opts.frame || !this.fitBox) return;
		let r = this.camera, i = Math.max(1, this.container.clientWidth), a = Math.max(1, this.container.clientHeight);
		r.updateMatrixWorld();
		let o = () => {
			let e = new H(0, 0, 0).project(r);
			return [(e.x + 1) / 2 * i, (1 - e.y) / 2 * a];
		}, [s, c] = o();
		r.zoom *= e, r.clearViewOffset();
		let [l, u] = o();
		r.setViewOffset(i, a, l - (s + t * i), u - (c + n * a), i, a), this.requestRender();
	}
	resetView() {
		this.applyFit();
	}
	onAfterRender(e) {
		return this.afterRender.add(e), () => this.afterRender.delete(e);
	}
	requestRender() {
		this.dirty = !0, this.kick();
	}
	resize() {
		let e = Math.max(1, this.container.clientWidth), t = Math.max(1, this.container.clientHeight), n = this.sharpest(e, t);
		n !== this.maxPR && (this.maxPR = n, this.pr = n, this.frameCount = this.drops = 0), this.renderer.setPixelRatio(this.pr), this.renderer.setSize(e, t, !1), this.camera.aspect = e / t, this.camera.updateProjectionMatrix(), this.applyFit(), this.requestRender();
	}
	sharpest(e, t) {
		if (this.opts.pixelRatio) return this.opts.pixelRatio;
		let n = window.devicePixelRatio || 1, r = this.opts.supersample ?? 1, i = r > 1 ? Math.max(2, n * r) : n, a = Math.sqrt((this.opts.maxPixels ?? 9e6) / (e * t));
		return Math.max(Math.min(1, n), Math.min(i, a));
	}
	kick() {
		this.raf || !this.visible || document.hidden || (this.raf = requestAnimationFrame(this.frame));
	}
	frame = (e) => {
		if (this.raf = 0, !this.visible || document.hidden) {
			this.lastT = 0;
			return;
		}
		let t = this.lastT ? Math.min((e - this.lastT) / 1e3, .1) : 1 / 60;
		this.lastT = e;
		for (let e of this.tickers) e(t) || this.tickers.delete(e), this.dirty = !0;
		this.adaptResolution(t);
		let n = this.controls.update();
		if (this.dirty || n) {
			this.dirty = !1, this.renderer.render(this.scene, this.camera);
			for (let e of this.afterRender) e();
		}
		n || this.controls.autoRotate || this.tickers.size ? this.kick() : this.lastT = 0;
	};
	adaptResolution(e) {
		if (e <= 0 || e >= .1 || this.opts.pixelRatio) return;
		this.dtAvg += (e - this.dtAvg) * .05, this.frameCount++;
		let t = window.devicePixelRatio || 1, n = Math.min(this.maxPR, Math.max(1, t * .75)), r = this.pr > t ? 1 / 45 : 1 / 30, i = this.pr;
		this.frameCount > 120 && this.dtAvg > r && this.pr > n ? (i = Math.max(n, this.pr - .25), this.drops++) : this.frameCount > 300 && this.dtAvg < 1 / 55 && this.pr < this.maxPR && this.drops < 3 && (i = Math.min(this.maxPR, this.pr + .25)), i !== this.pr && (this.pr = i, this.frameCount = 0, this.resize());
	}
	destroy() {
		cancelAnimationFrame(this.raf), this.ro.disconnect(), this.io.disconnect(), document.removeEventListener("visibilitychange", this.onVis), this.controls.dispose(), this.alphaPass.geometry.dispose(), this.alphaPass.material.dispose(), this.renderer.dispose(), this.renderer.domElement.remove();
	}
}, Rt = .16;
function zt(e) {
	let { nodes: t, children: n } = e, r = /* @__PURE__ */ new Set();
	for (let e of t) e.limb >= 0 && r.add(e.limb);
	let i = r.size ? Math.max(...r) + 1 : 0, a = new Float64Array(t.length), o = new Float64Array(i);
	for (let e of t) {
		if (e.parent < 0) continue;
		let n = t[e.parent], r = Math.hypot(e.pos[0] - n.pos[0], e.pos[1] - n.pos[1], e.pos[2] - n.pos[2]);
		a[e.id] = n.limb === e.limb ? a[n.id] + r : 0, e.limb >= 0 && (o[e.limb] = Math.max(o[e.limb], a[e.id]));
	}
	let s = Array.from({ length: i }, () => []);
	for (let e = 0; e < i; e++) {
		let r = t.filter((t) => t.limb === e && n[t.id].length === 0 && a[t.id] >= .55 * o[e]).map((e) => ({
			n: e,
			k: b("slot", e.id)
		})).sort((e, t) => e.k - t.k), i = [];
		for (let { n: t } of r) i.every((e) => Math.hypot(e.pos[0] - t.pos[0], e.pos[1] - t.pos[1], e.pos[2] - t.pos[2]) >= Rt) && i.push({
			key: `${e}:${t.id}`,
			limb: e,
			node: t.id,
			pos: t.pos
		});
		s[e] = i;
	}
	return s;
}
function Bt(e, t) {
	let n = /* @__PURE__ */ new Map();
	if (t === 0) return n;
	let r = [...new Set(e)].sort((e, t) => b("group", e) - b("group", t) || (e < t ? -1 : 1)), i = /* @__PURE__ */ new Set();
	for (let e of r) {
		let r = b("group", e) % t;
		if (i.size < t) for (; i.has(r);) r = (r + 1) % t;
		i.add(r), n.set(e, r);
	}
	return n;
}
function Vt(e, t, n) {
	let r = t.length, i = Bt(e.map((e) => e.group), r), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map();
	if (n) {
		let r = new Set(t.flat().map((e) => e.key));
		for (let t of e) {
			let e = n.get(t.id);
			e && r.has(e.key) && !a.has(e.key) && i.get(t.group) === e.limb && (o.set(t.id, e), a.add(e.key));
		}
	}
	let s = e.filter((e) => !o.has(e.id)).map((e) => {
		let n = t[i.get(e.group) ?? 0] ?? [], r = n.map((t) => ({
			s: t,
			w: b(e.id, t.key)
		})).sort((e, t) => t.w - e.w).map((e) => e.s), a = t.flat().filter((e) => !n.includes(e)).map((t) => ({
			s: t,
			w: b(e.id, t.key)
		})).sort((e, t) => t.w - e.w).map((e) => e.s);
		return {
			a: e,
			order: r.concat(a),
			best: r.length ? b(e.id, r[0].key) : 0
		};
	});
	s.sort((e, t) => t.best - e.best || (e.a.id < t.a.id ? -1 : 1));
	for (let { a: e, order: t } of s) {
		let n = t.find((e) => !a.has(e.key));
		n && (a.add(n.key), o.set(e.id, n));
	}
	return e.filter((e) => o.has(e.id)).map((e) => ({
		anchor: e,
		slot: o.get(e.id)
	}));
}
// src/tree/attractors.ts
var $ = 36;
function Ht(e) {
	let t = e / (Math.PI * 2) % 1;
	return Math.floor((t < 0 ? t + 1 : t) * $) % $;
}
function Ut(e, t) {
	let n = t / (Math.PI * 2) * $ - .5;
	n = (n % $ + $) % $;
	let r = Math.floor(n), i = n - r;
	return e[r] * (1 - i) + e[(r + 1) % $] * i;
}
function Wt(e, t, n) {
	let r = e.nodes, i = r[0];
	for (let e of r) e.order === 0 && (i = e);
	let a = i.pos[0], o = i.pos[2], s = new Float64Array($), c = new Float64Array($), l = new Float64Array($), u = 0;
	for (let e of r) {
		if (e.order === 0) continue;
		let t = e.pos[0] - a, n = e.pos[2] - o, r = Math.hypot(t, n), i = Ht(Math.atan2(n, t));
		s[i] = Math.max(s[i], r);
		let d = r * r * r;
		c[i] += e.pos[1] * d, l[i] += d, u = Math.max(u, e.pos[1]);
	}
	let d = new Float64Array($), f = new Float64Array($), p = 0;
	for (let e = 0; e < $; e++) p += s[e] / $;
	for (let e = 0; e < $; e++) {
		let t = 0, n = 0, r = 0;
		for (let i = -4; i <= 4; i++) {
			let a = (e + i + $) % $, o = 1 - (Math.abs(i) / 5) ** 2;
			t = Math.max(t, s[a] * o), n += c[a] * o, r += l[a] * o;
		}
		d[e] = Math.max(t, p * .6), f[e] = r > 0 ? n / r : u * .6;
	}
	let m = _e(n, "envelope"), h = [
		1,
		2,
		3
	].map((e) => ({
		k: e,
		ph: m.next() * Math.PI * 2,
		a: m.range(.5, 1) / e
	}));
	for (let e = 0; e < $; e++) {
		let n = (e + .5) / $ * Math.PI * 2, r = 0;
		for (let { k: e, ph: t, a: i } of h) r += i * Math.sin(e * n + t);
		d[e] = (d[e] + t.crownMargin) * (1 + t.crownNoise * .35 * r);
	}
	return {
		cx: a,
		cz: o,
		radius: d,
		edgeY: f,
		top: u + t.crownTop,
		bottom: i.pos[1] + .35
	};
}
function Gt(e, t, n) {
	return e.top - (e.top - t) * n * n;
}
function Kt(e, t, n) {
	let r = _e(n, "attractors"), i = Math.round(t.attractorCount), a = new Float32Array(i * 3), o = 0, s = i * 60;
	for (; o < i && s-- > 0;) {
		let n = r.next() * Math.PI * 2, i = Ut(e.radius, n), s = Ut(e.edgeY, n), c = Math.sqrt(r.next()), l = Gt(e, s, c), u = t.topLayer + .15 + t.hangDepth * c * c, d = l - r.next() * u;
		if (d < e.bottom) continue;
		let f = c > 1 - t.shellThickness, p = l - d < t.topLayer;
		(f || p) && (a[o * 3] = e.cx + Math.cos(n) * i * c, a[o * 3 + 1] = d, a[o * 3 + 2] = e.cz + Math.sin(n) * i * c, o++);
	}
	return o === i ? a : a.slice(0, o * 3);
}
// src/tree/colonize.ts
var qt = class {
	size;
	cells = /* @__PURE__ */ new Map();
	constructor(e) {
		this.size = e;
	}
	key(e, t, n) {
		return e + 512 << 20 | t + 512 << 10 | n + 512;
	}
	insert(e, t) {
		let n = this.key(Math.floor(t[0] / this.size), Math.floor(t[1] / this.size), Math.floor(t[2] / this.size)), r = this.cells.get(n);
		r || this.cells.set(n, r = []), r.push(e);
	}
	near(e, t) {
		let n = Math.floor(e[0] / this.size), r = Math.floor(e[1] / this.size), i = Math.floor(e[2] / this.size);
		for (let e = n - 1; e <= n + 1; e++) for (let n = r - 1; n <= r + 1; n++) for (let r = i - 1; r <= i + 1; r++) {
			let i = this.cells.get(this.key(e, n, r));
			if (i) for (let e of i) t(e);
		}
	}
}, Jt = 2e4;
function Yt(e, t, n, r) {
	let i = _e(r, "colonize"), a = n.influenceRadius, o = Math.min(n.killDistance, a * .95), s = n.scSegment, c = t.length / 3, l = new Uint8Array(c).fill(1), u = new qt(a), d = new qt(o);
	for (let e = 0; e < c; e++) u.insert(e, t.subarray(e * 3, e * 3 + 3)), d.insert(e, t.subarray(e * 3, e * 3 + 3));
	let f = [], p = [], m = [], h = [], g = new qt(a), _ = new qt(s), v = (e) => {
		d.near(e, (n) => {
			if (!l[n]) return;
			let r = t[n * 3] - e[0], i = t[n * 3 + 1] - e[1], a = t[n * 3 + 2] - e[2];
			r * r + i * i + a * a < o * o && (l[n] = 0);
		});
	};
	for (let t of e) {
		let n = t.parent >= 0 ? e[t.parent] : null;
		f.push(n ? T(V(t.pos, n.pos)) : [
			0,
			1,
			0
		]), p.push(0), h.push(n ? h[n.id] + Math.hypot(...V(t.pos, n.pos)) : 0), n && p[n.id]++;
	}
	let y = 0;
	for (let t of e) t.order === 0 && (y = Math.max(y, h[t.id]));
	for (let t of e) {
		let r = !1;
		if (t.order >= 1 && h[t.id] - y >= n.budStart) {
			let i = e[t.parent];
			r = p[t.id] === 0 || Math.floor(h[t.id] / n.budSpacing) !== Math.floor(h[i.id] / n.budSpacing);
		}
		m.push(r), g.insert(t.id, t.pos), _.insert(t.id, t.pos), v(t.pos);
	}
	let b = p.slice(), x = (e) => e < b.length ? b[e] + 2 : 3, S = [], C = new Int32Array(c).fill(-1), w = new Float64Array(c).fill(a * a), E = new Uint8Array(c), D = (n) => {
		let r = t[n * 3], i = t[n * 3 + 1], o = t[n * 3 + 2];
		C[n] = -1, w[n] = a * a, E[n] = 1, g.near([
			r,
			i,
			o
		], (t) => {
			if (!m[t]) return;
			let a = e[t].pos, s = (a[0] - r) ** 2 + (a[1] - i) ** 2 + (a[2] - o) ** 2;
			s < w[n] && (w[n] = s, C[n] = t);
		});
	};
	for (let r = 0; r < n.maxIterations && e.length < Jt; r++) {
		S.length = 0;
		let r = !1;
		for (let n = 0; n < c; n++) {
			if (!l[n]) continue;
			r = !0;
			let i = [
				t[n * 3],
				t[n * 3 + 1],
				t[n * 3 + 2]
			];
			(!E[n] || C[n] >= 0 && !m[C[n]]) && D(n);
			let a = C[n];
			if (a < 0) continue;
			let o = T(V(i, e[a].pos));
			S[a] = S[a] ? P(S[a], o) : o;
		}
		if (!r) break;
		let a = [], o = e.length;
		for (let t = 0; t < o; t++) {
			let r = S[t];
			if (!r) continue;
			if (p[t] >= x(t)) {
				m[t] = !1;
				continue;
			}
			let o = e[t], c = f[t], l = T(r);
			l = P(l, N(c, n.inertia)), l = P(l, [
				0,
				n.gravitropism,
				0
			]), l = P(l, [
				i.gauss() * n.scRandom,
				i.gauss() * n.scRandom,
				i.gauss() * n.scRandom
			]), l = T(l);
			let u = (n) => {
				let r = P(o.pos, N(n, s)), i = !1;
				if (_.near(r, (t) => {
					if (i) return;
					let n = e[t].pos;
					(n[0] - r[0]) ** 2 + (n[1] - r[1]) ** 2 + (n[2] - r[2]) ** 2 < (s * .45) ** 2 && (i = !0);
				}), i) return -1;
				let c = p[t] === 0 ? o.order : Math.max(3, o.order + 1), l = e.length;
				return e.push({
					id: l,
					parent: t,
					pos: r,
					radius: 0,
					order: c,
					limb: o.limb,
					birth: 0
				}), f.push(n), p.push(0), m.push(!0), h.push(h[t] + s), p[t]++, g.insert(l, r), _.insert(l, r), a.push(l), l;
			}, d = p[t] > 0 || z(l, c) < .9;
			if (u(l) < 0) m[t] = !1;
			else if (d && o.order >= 2 && p[t] < x(t) && i.chance(n.oppositeChance)) {
				let e = N(c, z(l, c)), t = V(l, e);
				Math.hypot(...t) > .2 && u(T(V(e, t)));
			}
		}
		if (a.length === 0) break;
		for (let t of a) v(e[t].pos);
		for (let n of a) {
			if (!m[n]) continue;
			let r = e[n].pos;
			u.near(r, (e) => {
				if (!l[e]) return;
				let i = (r[0] - t[e * 3]) ** 2 + (r[1] - t[e * 3 + 1]) ** 2 + (r[2] - t[e * 3 + 2]) ** 2;
				i < w[e] && (w[e] = i, C[e] = n);
			});
		}
	}
	return e;
}
function Xt(e, t, n) {
	if (n <= 0) return e;
	let r = e.length, i = new Float64Array(r);
	for (let t = r - 1; t > 0; t--) {
		let n = e[t], r = e[n.parent], a = Math.hypot(n.pos[0] - r.pos[0], n.pos[1] - r.pos[1], n.pos[2] - r.pos[2]);
		i[n.parent] = Math.max(i[n.parent], i[t] + a);
	}
	let a = new Uint8Array(r).fill(1);
	for (let o = 1; o < r; o++) {
		let r = e[o];
		if (!a[r.parent]) {
			a[o] = 0;
			continue;
		}
		if (o < t) continue;
		let s = e[r.parent], c = Math.hypot(r.pos[0] - s.pos[0], r.pos[1] - s.pos[1], r.pos[2] - s.pos[2]);
		(r.parent < t || r.order !== s.order) && i[o] + c < n && (a[o] = 0);
	}
	let o = new Int32Array(r).fill(-1), s = [];
	for (let t = 0; t < r; t++) {
		if (!a[t]) continue;
		o[t] = s.length;
		let n = e[t];
		s.push({
			...n,
			id: s.length,
			parent: n.parent >= 0 ? o[n.parent] : -1
		});
	}
	return s;
}
// src/tree/generate.ts
function Zt(e, t) {
	let n = L(e, t), r = Kt(Wt(n, t, e), t, e), i = n.nodes.length, a = Xt(Yt(n.nodes, r, t, e), i, t.minTwigLength), o = {
		nodes: a,
		children: k(a),
		heavyAzimuth: n.heavyAzimuth,
		attractors: r
	};
	return S(o, t.tipRadius, t.pipeExponent, t.lengthTaper), j(o, t.baseFlare), Qt(o), o;
}
function Qt(e) {
	let { nodes: t } = e, n = new Float64Array(t.length), r = 1e-9;
	for (let e of t) {
		if (e.parent < 0) continue;
		let i = t[e.parent].pos;
		n[e.id] = n[e.parent] + Math.hypot(e.pos[0] - i[0], e.pos[1] - i[1], e.pos[2] - i[2]), n[e.id] > r && (r = n[e.id]);
	}
	for (let e of t) e.birth = n[e.id] / r;
}
// src/tree/palette.ts
var $t = {
	leaves: [
		"#F2C866",
		"#EDB24A",
		"#E89A35",
		"#E07A2E",
		"#D2522B",
		"#B8322A",
		"#8E1F24",
		"#6A1420"
	],
	dried: "#8A5A35",
	soil: "#75604E",
	moss: "#85824A"
}, en = .14, tn = 12, nn = 18, rn = 1.3;
function an(e, t) {
	let n = new Float32Array(t.length / 3).fill(1);
	if (!e.count) return n;
	let r = [
		Infinity,
		Infinity,
		Infinity
	], i = [
		-Infinity,
		-Infinity,
		-Infinity
	];
	for (let t = 0; t < e.count * 3; t++) r[t % 3] = Math.min(r[t % 3], e.pos[t]), i[t % 3] = Math.max(i[t % 3], e.pos[t]);
	let a = r.map((e, t) => Math.ceil((i[t] - e) / en) + 4), o = r.map((e) => e - 1.5 * en), s = new Float32Array(a[0] * a[1] * a[2]), c = (e, t, n) => e + a[0] * (t + a[1] * n);
	for (let t = 0; t < e.count; t++) {
		let n = e.size[t], r = [
			0,
			1,
			2
		].map((r) => (e.pos[t * 3 + r] + e.fwd[t * 3 + r] * n - o[r]) / en - .5), i = r.map((e, t) => Math.min(a[t] - 2, Math.max(0, Math.floor(e)))), l = r.map((e, t) => Math.min(1, Math.max(0, e - i[t])));
		for (let e = 0; e < 8; e++) {
			let t = e & 1, r = e >> 1 & 1, a = e >> 2, o = (t ? l[0] : 1 - l[0]) * (r ? l[1] : 1 - l[1]) * (a ? l[2] : 1 - l[2]);
			s[c(i[0] + t, i[1] + r, i[2] + a)] += o * rn * n * n / en ** 3;
		}
	}
	let l = [], u = 0;
	for (let e = 0; e < nn; e++) {
		let t = 1 - 2 * (e + .5) / nn, n = Math.sqrt(1 - t * t), r = e * Math.PI * (3 - Math.sqrt(5)), i = .25 + Math.max(0, t);
		l.push([
			Math.cos(r) * n,
			t,
			Math.sin(r) * n,
			i
		]), u += i;
	}
	for (let e = 0; e < n.length; e++) {
		let r = (t[e * 3] - o[0]) / en, i = (t[e * 3 + 1] - o[1]) / en, d = (t[e * 3 + 2] - o[2]) / en, f = 0;
		for (let [e, t, n, o] of l) {
			let l = 0;
			for (let o = 1; o <= tn; o++) {
				let u = Math.floor(r + e * o), f = Math.floor(i + t * o), p = Math.floor(d + n * o);
				if (u < 0 || f < 0 || p < 0 || u >= a[0] || f >= a[1] || p >= a[2]) break;
				l += s[c(u, f, p)];
			}
			f += o * Math.exp(-.5 * en * l);
		}
		n[e] = f / u;
	}
	return n;
}
// src/tree/stored.ts
var on = 2e3, sn = .001, cn = Math.log(.5 / sn), ln = 13, un = (e, t) => e < 0 ? 0 : t > .02 ? 1 : t > .01 ? 2 : 3;
function dn(e) {
	let t = Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), n = t.length / ln;
	if (!Number.isInteger(n) || n < 1) throw Error("damaged tree data");
	let r = new Int16Array(t.buffer, 0, n * 3), i = new Uint16Array(t.buffer, n * 6, n * 3), a = new Int8Array(t.buffer, n * 12, n), o = new Int32Array(n * 3), s = [];
	for (let e = 0; e < n; e++) {
		let t = i[e] === 0 ? -1 : e - i[e];
		for (let i = 0; i < 3; i++) o[e * 3 + i] = r[i * n + e] + (t < 0 ? 0 : o[t * 3 + i]);
		let c = [
			o[e * 3] / on,
			o[e * 3 + 1] / on,
			o[e * 3 + 2] / on
		], l = sn * Math.exp(i[2 * n + e] / 65535 * cn);
		s.push({
			id: e,
			parent: t,
			pos: c,
			radius: l,
			order: un(a[e], l),
			limb: a[e],
			birth: i[n + e] / 65535
		});
	}
	return {
		nodes: s,
		children: k(s),
		heavyAzimuth: 0
	};
}
function fn(e, t) {
	let n = new Int32Array(e.nodes.length).fill(-1), r = [];
	for (let i of e.nodes) i.radius < t || (n[i.id] = r.length, r.push({
		...i,
		id: r.length,
		parent: i.parent < 0 ? -1 : n[i.parent]
	}));
	return {
		nodes: r,
		children: k(r),
		heavyAzimuth: e.heavyAzimuth
	};
}
// src/scene.ts
function pn() {
	let e = document.createElement("canvas");
	e.width = e.height = 128;
	let n = e.getContext("2d"), r = n.createRadialGradient(64, 64, 0, 64, 64, 64);
	r.addColorStop(0, "rgba(46,36,32,0.38)"), r.addColorStop(.3, "rgba(46,36,32,0.16)"), r.addColorStop(1, "rgba(46,36,32,0)"), n.fillStyle = r, n.fillRect(0, 0, 128, 128);
	let i = new t(e);
	return i.colorSpace = pe, i;
}
var mn = class {
	viewer;
	params;
	grower;
	stored;
	shoots;
	palette;
	leafStyle;
	seed;
	radialScale;
	fineLeaves;
	tree = null;
	wood = null;
	ground;
	island = null;
	islandView = null;
	litter = null;
	branch = null;
	leaves = null;
	anchorLayer;
	anchors;
	placements = [];
	slots = [];
	growth = C;
	showLeaves = !0;
	stopGrow = null;
	ghost = null;
	ghostOwnsGeometry = !1;
	ghostMat = new e({
		color: "#4a3c33",
		transparent: !0,
		opacity: .16,
		depthWrite: !1,
		toneMapped: !1
	});
	shadow = null;
	castGround = null;
	lights;
	onRegrow = null;
	constructor(t, n) {
		if (this.viewer = new Lt(t, {
			background: n.background ?? null,
			supersample: n.supersample,
			maxPixels: n.maxPixels,
			pixelRatio: n.pixelRatio,
			frame: n.frame,
			inputElement: n.inputElement,
			antialias: n.antialias
		}), this.lights = pt(n.shadowSize ?? 2048), this.viewer.scene.add(this.lights.group), this.params = {
			...de,
			...n.params
		}, this.stored = n.stored ?? null, this.shoots = n.shoots, this.grower = n.grower ?? Zt, this.palette = {
			...$t,
			...n.palette
		}, this.leafStyle = n.leafStyle ?? "fernleaf", this.seed = n.seed, this.radialScale = n.radialScale ?? 1, this.fineLeaves = n.fineLeaves ?? !0, this.anchors = n.anchors ?? [], this.anchorLayer = new Ee(this.viewer, t, n.anchorCallbacks, { style: n.anchorStyle }), this.ground = n.ground ?? "island", this.ground === "shadow") {
			let t = pn();
			this.shadow = new m(new R(1, 1).rotateX(-Math.PI / 2), new e({
				map: t,
				transparent: !0,
				opacity: .6,
				depthWrite: !1,
				toneMapped: !1
			})), this.shadow.position.y = .003, this.shadow.renderOrder = -2, this.viewer.scene.add(this.shadow), this.castGround = mt(), this.viewer.scene.add(this.castGround);
		}
	}
	setGhost(e, t) {
		this.ghost && (this.viewer.scene.remove(this.ghost), this.ghostOwnsGeometry && this.ghost.geometry.dispose()), this.ghost = e, this.ghostOwnsGeometry = t, e && (e.renderOrder = -1, this.viewer.scene.add(e));
	}
	showPlaceholder() {
		let e = this.stored ? fn(this.stored, .008) : L(this.seed, this.params), t = D(e, "bark", 5);
		t.material.dispose(), this.setGhost(new m(t.geometry, this.ghostMat), !0), this.ghostMat.opacity = .16, this.rebuildIsland(e), this.stored ? this.frameNodes(this.stored.nodes) : this.frameNodes(e.nodes, this.params.crownMargin);
	}
	disposeMesh(e) {
		e && (this.viewer.scene.remove(e), e.geometry.dispose(), e.material.dispose(), e.disposeExtras?.());
	}
	rebuildIsland(e) {
		this.ground === "island" && (this.disposeIsland(), this.island = Qe(this.seed), this.islandView = ct(this.island, this.seed, this.palette, {
			fine: this.fineLeaves,
			trunkRadius: e.nodes[0].radius
		}), this.viewer.scene.add(this.islandView.group));
	}
	disposeIsland() {
		this.islandView &&= (this.viewer.scene.remove(this.islandView.group), this.islandView.dispose(), null);
	}
	regrow() {
		this.tree = Ae(ke(this.stored ?? this.grower(this.seed, this.params)), this.seed), this.rebuildIsland(this.tree), this.wood = je(this.tree, this.island ?? qe, this.seed), this.setGhost(null, !1), this.disposeMesh(this.branch), this.branch = Ke(this.wood, { radialScale: this.radialScale }), this.viewer.scene.add(this.branch), this.setGhost(new m(this.branch.geometry, this.ghostMat), !1), this.rebuildLeaves(), this.slots = zt(this.tree), this.placements = Vt(this.anchors, this.slots), this.anchorLayer.setPlacements(this.placements), this.setGrowth(this.growth), this.frame(), this.onRegrow?.();
	}
	frame() {
		this.tree && this.frameNodes(this.tree.nodes);
	}
	frameNodes(e, t = 0) {
		let n = new r(), i = new H();
		for (let t of e) n.expandByPoint(i.fromArray(t.pos));
		n.expandByScalar(.15 + t);
		let a = this.island?.base ?? 0;
		n.min.y = a;
		let o = Math.max(...e.map((e) => Math.hypot(e.pos[0], e.pos[2]))) + .15 + t;
		if (this.viewer.fitTo(n, o), this.lights.fit(n), this.viewer.updateShadows(), this.shadow) {
			let e = n.getSize(i);
			this.castGround?.scale.setScalar(Math.hypot(e.x, e.z) * 1.2), this.shadow.scale.setScalar(Math.max(e.x, e.z) * .55), this.shadow.position.set((n.min.x + n.max.x) / 4, .003, (n.min.z + n.max.z) / 4);
		}
	}
	rebuildLeaves() {
		if (this.disposeMesh(this.leaves), this.disposeMesh(this.litter), this.leaves = this.litter = null, this.viewer.updateShadows(), !this.tree || !this.wood) return;
		if (!this.showLeaves) {
			this.branch?.setSky(new Float32Array(this.wood.nodes.length).fill(1)), this.islandView?.setSky(null);
			return;
		}
		let e = re(this.tree, this.params, this.seed, this.shoots);
		if (this.leaves = ue(e, this.palette, this.leafStyle, an(e, e.pos), this.fineLeaves), this.branch?.setSky(an(e, this.wood.nodes.flatMap((e) => e.pos))), this.islandView?.setSky((t) => an(e, t)), this.island) {
			let t = et(this.island, this.seed, this.fineLeaves ? 75 : 50);
			this.litter = ue(t, this.palette, this.leafStyle, an(e, t.pos), !1), this.litter.setGrowth(this.growth), this.viewer.scene.add(this.litter);
		}
		this.viewer.scene.add(this.leaves), this.leaves.setGrowth(this.growth), this.viewer.requestRender();
	}
	setAnchors(e) {
		this.anchors = e;
		let t = new Map(this.placements.map((e) => [e.anchor.id, e.slot]));
		this.placements = Vt(e, this.slots, t), this.anchorLayer.setPlacements(this.placements);
	}
	setGrowth(e) {
		if (this.growth = e, this.branch?.setGrowth(e), this.ghost && this.tree) {
			let t = Math.min(1, Math.max(0, (e - .9) / (C - .9)));
			this.ghostMat.opacity = .16 * (1 - t * t * (3 - 2 * t)), this.ghost.visible = t < 1;
		}
		this.leaves?.setGrowth(e), this.litter?.setGrowth(e), this.anchorLayer.setReveal(Math.min(1, Math.max(0, (e - 1.1) / (C - 1.1)))), this.viewer.updateShadows();
	}
	playGrowth(e, t) {
		this.stopGrow?.(), this.setGrowth(0), this.stopGrow = this.viewer.addTicker((n) => {
			let r = Math.min(C, this.growth + n * C / e);
			return this.setGrowth(r), r >= 1.35 ? (this.stopGrow = null, t?.(), !1) : !0;
		});
	}
	stopGrowth() {
		this.stopGrow?.(), this.stopGrow = null;
	}
	dispose() {
		if (this.stopGrowth(), this.setGhost(null, !1), this.ghostMat.dispose(), this.shadow) {
			this.viewer.scene.remove(this.shadow), this.shadow.geometry.dispose();
			let e = this.shadow.material;
			e.map?.dispose(), e.dispose();
		}
		this.castGround?.geometry.dispose(), this.castGround?.material.dispose(), this.lights.dispose(), this.anchorLayer.dispose(), this.disposeMesh(this.branch), this.disposeMesh(this.leaves), this.disposeMesh(this.litter), this.disposeIsland(), this.viewer.destroy();
	}
}, hn = {
	years: 26,
	trunk: .7,
	limbs: 4,
	internode: .075,
	tipRadius: .0011,
	n: 2.4,
	income: 9.5,
	tropism: .05,
	wander: .2,
	pairs: 2,
	leafArea: .016,
	leafMass: .12,
	density: 890,
	modulus: 9e9,
	wall: 1,
	lead: .53,
	upkeep: .12
}, gn = (e) => e.years / (e.years + .9);
Array.from({ length: 24 }, (e, t) => {
	let n = (t + .5) / 24, r = Math.sqrt(1 - n * n), i = t * Math.PI * (3 - Math.sqrt(5));
	return [
		Math.cos(i) * r,
		n,
		Math.sin(i) * r
	];
});
// src/tree/graz.ts
var _n = {
	...hn,
	limbs: 3,
	trunk: .65,
	income: 7.15,
	upkeep: .11,
	wander: .207,
	tipRadius: .00141,
	modulus: 132e8
}, vn = {
	since: gn(_n),
	pairs: _n.pairs,
	kept: 1
}, yn = Math.sqrt(_n.leafArea / 1.3), bn = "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qf/+/5b/7f+p/4YA+f8iAO7/lP+Z/4j/0/+H/3D/HQCk/ykAZwBfAAIA0v+L/6D/ZAAQALL/tv9IAEcACwCg/w4AegCJANz/iQDf/1YA1f8/AIH/s/8OANP/pf/+/3sAWQDt/2AAfwB1ADkAjgBeAKz/ggBDADwA5P+e/6j/lgBMADkAuP9vAN//ov+X/3wACwBDAAIAJQCUAMj/dgBkAN7/jgBCAGAA0P9dAEoAiAB0AKX/ewAiAAMAvv/F/34AVwD6/6L/ZQAYAOL/mP+5/4H/ZwBlAH//zv9zAC8Atv8sABIAXQDr/4X/if93/yIAtf/S/6f/AQDN/wAArv/Y/4//tf9//87/ZgBRAP7/i//M/7n/pv90/5v/3v+6/5v//P9tAHUAFgACAFcAIAAvAB0Ao/+m/yMA+f93AGUARgB+AEgAuP9LAGwAiwBSAAwAegBhAJX/MQC4/1IA4f9wAAkAWQB5AEkAUQCB//7/OACSAJAAagCR//b/pP93/3z/gf+D/wcAzv9z/4j/JQBtAEUAfv/I/8//NQDl/5D/k//t/3j/sP/5/7r/av+a/3z/1P+FAN7/s/9fAEkALQAtAI8A2P9CAHv/s/9gABEASwC0/+L/ewAxAJb/kQArAJ7/IgB1ABAAdQAzAFQARAC7/ykAhf/J/7T/KABwAGcAMACBAAIAqP/r/0sA4/+d/30AMwB0AFoAz/8qAFwAaAC3/ysAxf+1/yYAVgDH/0AAOgBaAA4AgABfAHsAUwC6/4wARwCx/27/5v9KAGsAZgCCAIAAkv/+/6j/df/L/5f/JgCV/xYAx////18ALQBsALD/NABpACYAWADo/9P/WQANAJ7/cv+V/4sAfgC1/5D/u/86AA8Ajv93/+H/LAB5AG3/pf+S/5P/2P/D/ykAn/9lAPb/awAaAO//xv8KAOH/l/+d/9r/hf9XACwAfv+i/3H/x//9//3/b/98/+r/gv94/+b/k/9t/5X/pP8XAGQAsf8zAIr/IADa/ywAkv8UAIH/3P97/yoAdP+S/3X/uP+a/4n/kv96/wAAlACSAJUAkgCNAI4AiQB/AIoAVgBVAHAAegCFAJIAlQB9AFIAYABcAGkAgwCLAJEAiwBpAHcAawBdAGgAZwB/AG4AfgBzAH8AZgB4AF0AgQBqAGwAaQBWAH4AgwCLAIoAcQCCAIAAkACIAD8AMQAOABoAaQArAFMAaABQAFsAWABAAIYAegBZAF0AgABiAGoAcgCWAJIAiACAADQATQA3ADwAQwBYAPf/UwBrAHUAXwA4ABYADwBXAEUAMABPAEEAPQBvAGMAQQA2AHwAggB4AEYAIwBNAEUAfwBiAHcA6P/Z/yIAgQBFAAEA+v8cACQADQAnAEAAbABMAJAAXQBSAEsAPwBBACsASgBUAGMAUQBPAHUAXABfACMAQgBmABwAEwB/AEIAbwAmAP7/EwCNAI0AQwDl/ykAPgAJAIgAegDz/7z/qP8sAFEAUgAeADQAZABqAIYAMAAeAPH/5f97AGQAKgA+ACkA//+IAIoAkgBaAFAAXgBIAEcAbgCGAHYAMQAlACMADgAyAC8ADQArACEAdwB9AM7/BAAuAD8ALwBMACAALAD+//X/YACFAIsAOAArAOH/4P9VAHwAVABNABUA/P+IAIsAkgBIAEsATABaAIYAkQBnACwAPQBXAEkAHQAcAPn/8v8NACwAPAAqAH8AdwDh/+v/VAAiABEAFwAVAOn/CwBJAFwAZgCOAIAAQwBVAAUAQQAeADcA1/8eAIkAQABUAAkA5f+OAJIAgwBxAIoAfQA6AFwAbQCHAJQAkgAkAPz/OwADAPf/GABKAC0ASwBPAE0AOgBiACYAHQBbABUAHAAbAEcAHgALAGYAbACCAFgAlQApAA0ASQBNAG4AYgATAC0AWwDr/x4AhgB+AHoAkwCVAI4ATADl/w8AgwCUAI4AjQCEAGwAXQBOAIIAgQD3//D/7P9CAB0AOQA6AB4AWQBpAE0AZwByAHcA+P8FAHQATQAxAAgADABDAFUABgDy/2kAdQBhADUARwA5AIsAlQB8AIoARwA5AFMAOwAnAFUAFwBkAA4AAgBoAI0AIAA2AIkAiAAnAEoAJwBGAGUAkACVAG0AegA7AF4AXgCOAHoAEQAyAF0AUAA0AF8AVABoAIcAjAAPAO3/ZwBPAGcAOwBiADMAPgBXABMAWAA7AHcA9//1/0QAYwBzAIQACAAgAGYAgQBVACMAXQB5AIgAJwArACsAUQBaAHIAHAA4AG8A7//W/3cAdwBOAF8ATABrAJAAgwCKAIQAPwBrAI4AkwCDAIgAVABtAFcAggBwAAoANgBLABYAOACHAGoAXwCOAHAAAAAgAG8AXwA3AIMAcwA4ADgAcwBcAE8ANACOACQAKwB7AIUARwBtAIkANwA+AIwAkwBCAG8AQgBkACYANAA8AE4AhwCOAHQAeABjAFgAQQAzAIQAFwAOAH4A3f8DAFkAagB1AGUAaQCGAIIAiACEAHMAegBkAE0ATgAjAB8APABiAE0AcABiAGsAXwBxAHoAaQCNAIwAgAByAFUAAQD2/2EAaQBFADkAegBeAF4APAB3AHUATQAZACUAMwA+AG4AagArAPr/XQB8ADsAfACSAPr/GABOAGgAiACNAHsAcgCAAHoARABjAHwAhgBZAEUAawB3ACwARQBPAIsAhAB0ADQATwBGAE8AJAAwAIAAIwBuAHsAUABkAGgAYgBzAJMARABLACwAjwCSAJQAAgBCADkAGwBtAFsARwBxAHYAeQB2AH0ASwBLAGQAagCDAGwAkQB9AH4AQAA3AEQAXwBQAIMAXwB4AC0AOQBmAFQAZQByAEwAVQAvAEUAUQBOAIcAiwADACkAigCNAEMARgBSADAAhQB5AA0AMwBuAIAAiwCVAFIAKABdAFEAUwCFAI4ASgBZAHAAQABPAGkAigBrAF8AbwBGAEIAKQBxACEAUAAjADIAOwB3AHIAhgAsADIAWQBaAEEAJgBwAEcAjgCRAGMARQB+AGYAhAB7ACgAIgAfAG0AgQBHAEsASQCDAIYAWQBOAG0AbABvAE4AQQBIAJMAjwBsAGMATQB6AIQAkABaAEkAjQAlADAAHAAJAJUAjgBOACYALABDADoARgBSAHsAYgBaAHMARAAHAO//iAA+AHMAcQBDADEAkgBnAHkAIQAhAI4AlAB4AJAAKgAXAAIA8v9eAGsAegCJAIkAeACQAEQANQCBAIIAawCCAGgARQA+AFkAIQAhAF4AcgASAP3/4v83AFwAXQCGAI0AagByAG4AYABpAFMAbgCJAIwAbwBVAH4ARACDABYAUABIAEAAigCMAFkAUgBsAJUAOQBJAFgAPQB/AHsAHQBZACIAXgCLAHIAcgB1AHkAawB1AIwAfAB7AIcAlAAoAA4AMgD7/4oAawALAF8APQA2AF4AgwBMAGQAXgBcACIABgA1AOH/iACSAE0AYgBqADQAKwAyACAALgCBAG0AWQCEAGwAMQCTAIgAfAB2AH0AlQAdABUAJQApADoAQQBmAIoARABZAI0AdAA6AEUATgBaAJUAUwA+AEcAbgAoAD8A+v8fADIASQBlAHQAcABsAIAAYABpAF8AggB2AEAALAB3AFoAcwCQAJAAZgBjAE4AcgBcAEYAjQCLAGcAWABcAFMAQgCEAHsAagCHAIkAgQCPADgAIQA0AFUAPgB1ABMAOAA+AH4AlABOAFAAYwBTAIkAjAB7AGcAbgB7AIsAdAAvACwAJAAfAA4AaQAYAAUANwAyAIQAkQBKAIUAIQBPAHUAHQBCAMH/jABdAGoAhACPAGAAZQA2APL//f8+AD0AcwBUAHoAQgCGADIAaABcAGMAZQCRAJEAfABXAFcANAA9AE4ATwCUAIgAWQCLAF0AcwBNAEcAgQCBAIAAaQB8AHQAUgA4AEsAaQBWAGwAaQBYACIAFgAqAD0AcgB2AG0APQBiAFwAUQB8AHQAMwBJACkAkACBAHIASwBWAGsAXQB4AIoAdAA7AB4AZAAxADUAdgB8AIMAbgB3AIIAjwCRAHkAjQBeADUAHQByAAIAJwAXAEwAkABDADwAWwBXAJMAWQBTAHwAYwBKAHgAigBEABsAIQAhACcAhAASACEAPwBiAIUAYACNAIQATgBSAEoAQgBzAAIARgD2/4oAZgBRAJAAdgAYABoAMQBkACUAdQBDAJAAVQBpAF0AfgB9AIsAbAB2AIAAhACRAIQAiABiAGEAYgD3/z4ASwBNAEIAZwCAAGMAkQBrAHcASQBVAHsAdwBsAGgAfQCJAJIAIgB+AIsATgCHAGUAYQBzAAAARAAXAGgAbACRAIUASgBlAGwAfwCBAFwATgBGAA0ASACSAHoAdQB3AFcAXwB2AHMAQQBuAGMAdgBfAFsAHAArAC8AjQBOADsAYABWAIkAYgBXAJMAWABdAJUAXgA/ADMAZgAbABIAMgBDAHkAWQB4AJMAhABOAIcAaQCMAIoAHQBSAD4AKwAQACEAdAAIADYAFwA4AHsAbAB/AHUAXwBcAIQAMABjADMATQB9AO//ZwAlAFsAYgA1AHwAbABEADgABABNABUAVgAYAEAAhACBAGQAhwB9AD4ALwCOAJQAbAB5AFYAbQCLAGEAjgB/AGAANgBEAPf//f9ZAEEATQBrAIkAkgAyAI8AXwBdAH0AOQBiADYAWAB3AHIAewCFAHoAiwCTAI4AHwBrAJYAYQBZAGIASgCFAAAASQBGAC4AYABwAGgAYwB5AFgAYgBpAI8AkABrAGcATgBiAIQAdQBLABEATwBjAEYAbgB8AHcAQwBzAFwANAA+AJEAcAB7ABcANwA6ADwAlQBPABkAbABpAGwAbQBwAHwAeQArAGoAhwCPAF0AMgBeAFgAawAfABoAHgBHAIEAVQB8AGgAiQCLAG4AbQCTAFcAiQB2AAMAVQBFABsAJQA7AC8AgwAHAC8ALgBUAHcAegBeAHwAewCBAB4AEABdAD8AdwCTAEsA+/9TAC4ARQBGABIAkABOAFQARAAVACkARgArAHIACABdAFcAbAAtAIEASAAtAJMARgBpAIYAcwB8AHQAUwBgAG0AZQBuAGkAeABnAB4ADAAIAFMASwBbAC0AkABRAJIASQCAAGkAVQBmAGIAdQBRAE4AhgBmAF0AiwBvAH0AjACBAGIAcgAhAGgAjQBiADkAZwB2AIMAAABCAFQAfAByAFwAPgBfAJUAjABzAH0AbwBtAH4AkQBjACAATABNAIsAagBqAG8AWAB/AHcAKwBxAGsAbACGAD0APQD7/1sAWgCAADIA+/9mAG0AXgB0AGwASgB6AHcAUABiAGcAcgCDAEQAXABLAEkAQQBSABAADwARAEkAjgBkAI0AWgB6AHsAlABBAGMAdgBcAG8AgQCJABEAfwBrANr/UgBiACwARgA6ADgARgBSAJAARgAmACMAWgBJAHgAeAByAHcAcgCHAIcAEAAWAGYAbgBWAIUAgQAOAAQA1P9EAEoAUgBkAEYABAB8AG4AcQBGAGQAKQD4/wkAQABDAHUAJwBmAGMAeQAjAIkAOAAsAIoAggA+AFgAiQB+AHAAggAYAG0AbwB7AIwAfwB9AG0ABgBEACQAPwA3AAkAKgASAH8AkAAoAEkAkQBIAIQAcABFAGgAdABMAHIAewB/AGMAewCLAHMAeACAAIAAhwBFAGUAZgBuAHMAdgBQAFcAdQBxADcA5f9tAFIAiwBbAG4AdgBBACUAVABLAFwAQQA9AF0AiQCMAIQAewB1AIcAdQBRAFIAiACUAHIAVQBgAIYATABoAPr/KgAdACoAlQBIADAAZgB3AGUAaQCOAHEANwBMAE8ASQBZAI4AUAA1APj/YABlAGgAKQDQ/xAAawBBAHgAgQBYAF8ASgCJAGAAYAA+AGoAWwCBAI4AOwBEADUAGwBaAF0ARQBlAEIANAAcADcARACRAIYAkgBfAIoAewAjADkAdgB/AHgAXwBuAFcAeQCMAIMABwACAJMAaQDe/0sAQABvADkACgBAAB8AXgA0ADoAiQCUAGQATQBrAFAAawB6AHQAbgBuAJAAdABzAHEAaQB2AFcAOgA6AIsAjQBCACkAQACPAHkAPQD8/+3/UAA2ADoAewBqABEAfACBAG0AIgBHADMACgAuAF0AVQCQABAAYQBKAFAAeABXAI0A6v8CADwAcQCTAHkAVwBZAF8AhwCSAAcAgQB9AHEAkgBrAJEASgCBAEYAfAB4AAgATgATADkAQwAEACMAEQB8AIkASQAjAAYAQgBnAHMALwBlAHwAWwAxAHYAOACFAF4AcgBcAEsAZgBYAIsAjwB7AIwAkQB0AHsAZACOACMAbQBzAGAAaABdAGcAKwBHACsAcACIABcA7v91AFQASgAvAJUAMgBTACgAeACNAFEAPQCNAIcAYwBHAIcAbABlAJUAaABxAHwAWwBZAJUAhABIAEgAUwA7ACkAkQBMADYAgAALAA8ACQAvAJIAPQCCAIAAVQBGAGoAJwB4AGEALABGAEgAcwBBAEcATAB8AFEATQAGAF0AYQB0AEEADwDl/3sASABmAJMAbQBnACkAVgB5AFwAaQAzAGkATwCKAHIAjgBSAEsAMAAxAC4AewA+AEcAYgA2ACwAeQCJAH4AgABOAFwAjwBkAGEAbgB2AEAAewA8AIkAegCKACwAegBkAI8AiwAXAPD/ggB7AI4AHwANADwAiABbADUAEAD9/2IAPAA/AEgAUgB6AIMAjwAvAE8ASQBmABEAZgBcAHcAWwCBAC0AZABnAGkAegBtAHAAbQCJAFgAfABjAD8ANQCBAHUALgB3AGEAgQBpAFgABgAlAFQAXgBOAGoAfAD+/woAgAARAJQAPgAfAFAARAAbACkAYgAoAIEAUwBBAF8AVQA8AGkAVwBWAJIA0f/t/+X/SAB1AGwAkABtAGoAOwBVAIEAegCBAHQA7v9RAE8AWQBaAIIAkwBzAI0AYAA4AGkARwBBAJQAbgAFACoAZwAuAPn/VABnAAgAJQAOAH4AbgBZAEkA/P9uAGMAZgBTACsAawAXAHIAhQBqAPn/dwAbAEIAZwBKAFsAXABLAHsAaQBoAE0AUgBjAJIAiACKAG8AZgCKAIoAaQBeAFUAXABXAH4A8/9uAJIAQABSAGsAYQBwAA4ARQBSAF8AVwAYABAAYgB0AF4AHQA7AC0AawB3AI8AkQBAAFYAGAB1AHEAjwCFAC8ALgCLAH8ADwA5AGoAZABnAGYAiwA6AGcARACIAIMAjgCPAGoAQwBSAGEAMgCRAHYAFgBVAIEADwAbACQAIgCSAFcAggAlAHIARwAVAIgAbgD//1oATgBgAI8ANgD7/zoAXQBHAJIAVAA4AAsAbQBZAHQAHwBMAAEAEAB4AEsAUwBwADUAZABDAD0AcgCTAHcASQANAGYAaQATAHIAKQCUAHIAegBVAPr/RQBJADIASABMADAA5v8MAGEAkQB2AHMAgQByAIEAeQBXAF4AHQBuAGkAbQBvAFQAOwA1AGsAdgBlAGQAagB2AH0AdQCIAB8ACgAIAEEAbwBWAIkA//9IABYAQgCIAGoAOwAcAAoAeABWACoALwBDAHkASQBmAEsAbgB1AIoAKAB5AFUAXgAqAOX/fgBVAHEAQgBCAHgAiwAaAEIAVwBxAE8AfQBzAHEAgQBrAJMAZABxAC8AWwBXAC0AggB2AIAAHwB/AGgAaACKAFEAPQAyAEAA7f8bAEwAEgB1AH0A9P9NAHQASgCSACYAAwAnAEYAWwAMABoAaAA/AGQAQQBcACgAgwBNAA0AQQBkAGUAQQA3AIkACQDa/+H/PABLAEkAZQBdAEkAggCIACcAUQBlAHIAZQB5AGUAYQBlACcAQQBKADQAVQB0AHgAggBRAHMAYwBdAIwAUAA2AJAAiQA8AH0AJAA5AIMAJgBgABYAZwBLAAUAEQDu/0cAgQBIAGIAPAACAFgAUgBfAGoAZgBjAAcAVAB4AAgAhwB5AJIAXQDS/3sAbgAdAFYAiwAsABUAfAB1AEcATgCPAHoAagBWAFcAVQBPAGwAewBHAHIAhACOAIMAgABvAFQAVwB9AGgAVACKANn/RQCOAJYALAA4AD4AVAByAEgAEgBWAE8AJwBNACAADwAXAEUAdABsAA4AJQAdAFkADgBxAHEAkgBVAG0AKQAwAGMAYAB1AFMAjABCACYAeQB8AGAAYABgAH8AYwBLAI8AXABbAFQAfwAzAFoAiwCGAHQAIwBeAGIARgCTAHsAYAA7AC0AgwADAC4AFAAvADIAgACKAHEAZwAYAAgAbgA6AEwAIABZAHYAVQALAFMAYQBkAIMAUgA6AAwAPABKAEkASgB0AF8ARACVADYATwAuACUAAABxAG8AjgAYAFEAAQAKAAgATAB+AC4AZAAvAAEAfQA0ABsAMQADAGwAkQB3AJUANgBHAFsAewAnAIMALQASAJEAfwB0AHYAaQDo/zYAcABBACYAWQBTAN7/BgDU/3AAfABzAHMAiwCOAEQAiAB8AG0AXgBOAEkARgA0AHQAVQBoAEkAbABjAHcAaABoAP3/GgAmAEQAYgByAHgAcQBeAE8AIQBvAEgAcQBHAF4AUgCAAPv/CgAqAG4AOABPAE8AiQB/AOD/JgBbAAMAQAAxAEkAawBYAFUADQD6/zkAJQBCADUAXgBVAHMADAA/AHgAUwBtAG8AVwB8ADQAiQAtAEMAYQAoACkAEABdAEUAOwBXAHAAXABYAEIAUAB8AEcAUAA1ACwAKwA2AA0AiwAnAE8AgQBDAGAAjQBfAIIAZgBgAHIAggBtAHoAWQAoAGsAVQA1AJMAbgBxAGYAXQB7ACcAeQBvAJAAXwBzAG4AWwBRAHEAJQBZAB4ASwBXAC8AGwA/ACwAJACMAIkA4v/r/yoAfwA7AG4AUQA4AOH/5v8rAEIAMwAiAD8ATgAsAE4AMwBNAHMAMABRAGEAMgAhABUA3P9NAGwAewB4ABYAJQB2ABYA9P8oAEIAPgBrABwANwBRAFoASABJADkASwCNAHQAcAATAGEAdgCCADYAYgBAAHQATABEAE4AXgBHADsATQAYADYAHQBwACIA//8BAFYAbwByAEMAlQCLAD8ATQCCAG0AaQA6AFoAfQBLAGsAjgBoAHcAIAB8AHUA1f9NAH4ACwBuAA8AWQBEAOL/DQAMAC0AYQCFAEgAbgA8ABoAQwBoAF8AfgB5AF8AXABoAP//bAB0AIcA/P/w/5EAcgBkAGwAjgB5AO//ewBkAIYACwAtAIkAfQAZACcAgQB3AFgANwBJAHkAhQB3AFUATABpAHYATgBoAC8AYQCDAG4ASgCPAF4AgQCMAIoAeACEAFAAjQAhAGAAOQAlAIEAXwBRAFIAfQCUABsAMgCPAHQAgQApAB0APgARADQAIgAiAF0AdgAzAPD/XABnAD0AOgA1AF8AQQA0ACgA5f8TADUATQA9AGIAjACKABEAQgAPAOz/BQDo/0IAcgAAAGgAIwB/AHwAdgAtADAAegD+/00AUgBXABsARwBcADwARABQAJQAkgB6AIQAQQBzAFAAZwBdAFMAXwBiAFkAaQBwAH4AcABJADcAewB1AEgAUABKAI4AjgBQAHkAWQAzAGkAjABDAG0AaAA8ADoAdgA9APn/bwCLAIoAhgAsAHAAVQAEAA4AdAAfAEEAJABCAF4AfwB0AI8AeQBIABcAFgAUACoAbgBOAHEAIAASAGIAZwCLAGoAbwApAG0AdABcAD4ALgBWAAQATAAOACcAaABPADsAWABBAFUASgBkAIAAaABnAEAAWwBIAEEAGQBhAE8ANQB7AEEAbgDZ/yEACgAgADgAZACOABUAggAWAAEAbwA1ABsAOwAAAPf/TgB+AHcAVgB5AI8AlQA7AFUAaABvACoAlAD9/yIALAAaAGwAhACRAHgAkQBzAHMAEwDv/x0ARgBaACYAHgBBAGAAbgBKAMT/3P/r//b/+P/q/0YAcgBxAGMAbQCAAI8ATQBZAIcAWQCLAFEAQgCAAH8AVgB7AHYAewBCAGEAPwBvAB4ARgBAAE0AUABIAGwAhwBXAHIAWABGAFQARQBGAF0AdwB8AFwAawBiAE8AaQBZAAgADgAiAAMA+v8+AEgAWABrAIoAEABvAIEAaABsAEEAQABQAEUAQQACAAQAiQBdAEAAWwB+ACgALQA7AEMAfABxAFoAhgBBANf/FAACAAQASgASAE8AUQAVAD4AVQBQAG8AXgBbAIUAdwCCAMn/pv8FACwAWABQAOj/1v9gADcAawAvAF4AQAB5ABIAVQAuADoAdQALADUABADZ/0EAJgAgABEAQwA3AE4AWABJAF4AIwBVAGcAawDW/zAADgA0AFYAgABZAF8AQgB6AGoASwBpAFEAUQBgAE8AFABjAIEAWgA2ACEAWABVAIcAUAAaACIARgA3ACYAVAAnAEcAHQBPADcAXwAfAI0ATQAoAFUAZAA1AOj/GABMADYAeABcAFQAHwBLABMARwAsAEEAGAAPAP//DgAvAAwAJQCDAGYAEgAgADEAWgA/AI0AUgAuAB4AVgB8AIQAXwBKAHoAYgB4ACYAYQBAAH0AhQB0AIAAgwBGAEIAcQA6AGYADwAQAGgARQBHAF4AKQAqAI0AjABnAEIAVQBmAB4AbAB5AFEAZABzAGoAdQBMAE8AbQBOAFkAaACWAHEAZQAxAEQAbQB3AGoATABQAFcAKgB5AFoAXADb/18AFAAZACsAXgBbAH0APgAZABUA9/84ACMAPADg/zoA6//6/3UAfQCIAGcA/P8hANr/AgAlAEcAaABuAHQAEQCEAHAAAwBiAEQAMAAfAPj/+v8CABkAIwAYAEoASQBHAAwAWABdAEcAUgBPACsAFgAjAG8AKgBrAEMAHgB9ADMADgD9/1gAYABWAFkAPQA6ACUAJQAhACIADgDi/2YAYACAAHUAPgBpAHQASQAQACMADAAiAIYAcwAQABAA9f/p/1oACgA+AFIA/v9BAEwAbQAaACgAHQABADUASwCBADkAMgBEACEAjABIAAUAZQAyAF4AjgBrAIMAKACNACAABABkAHsAYABwAJQAZAAUADoAQgBrAEQATwB7ABIAWAAwACkAZQBjAEQAUgBSAEsAXgAaADcAMABPACQAPQAuAC0AKgA0AD0AUAB3AG0AMwBLABAAEQD4/x4AZwBJACQAfAB5AHAAQQBLAJQAdQBWAGAAMQAlADAAcQB1AH8AcQBkAFMAVgA/AFQAVABFAIQAcQABAD0AZACJAHwAaABrAFQAVQBmADkAFwAwAIwARwCJAAMA5f9YADYAXgBIAPL/CgBcAFQA7//8/10AZQAwAFEAKADj/+b//f8SAA8AKwDu/1QAXABnAF0AQgBaAH4AFQBBAFUALADx/08ATgA0AHsAcAA3AJAATAB9AFQAUQBFACQASQBrAGUA/f8fAHwAXwBXAD8AbQCKAB4A9/8RAND/ZwB8AHYAaQB1AEQAeABzAFYAfAAtAFoAAgD3/5MALwBgAGAARwB/ABEAKQBEAEgAiQCRAF4AeQDx/0cANgAnAJMAZQBTAH4AVQBQADEAIAA/AG8ARgB1AHQAfgCBAF4AQgA2ADwAVABKACkAbwBXACUAUQBaACsASQAsAHsALABUAHcAVABpAFoABAB2AJIAewB0AI8AbACRAFAAeABzADAAdQB2AFgASgBCAHIAkgBQACoAOABWAA8AQQBPAPn/hwBuAFcAWQBOAB4ATwBcAHwANAB/AGIA6/8BAAcALwCSAGQAUQBpAGoAZgAxACMAIwADAFQAVwAVABkADAD9/xMASQApAD8AUQBJAGAATQBYADkAFwAbAEMAcABOAGgAZwBQAEIAHgBJADQAQgB9ADQASwB0AEUAVQBGAAAA5v9NABAANABcAEgALQBOAEkAcwBsAHcAkQDy/xAAhgA+AE8A+v/Y/9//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AQABACMAAQAjACEAAQAgAAEAIQABACEAAQAjAAEAIwABACIAAQABACUAAQABACUAAQAlAAEAAQAnAAEAKAABAAEAKgABACoAAQAqAAEAKQABACgAAQABACsAAQABACwAAQAtACwAAQAsAAEALAAtACwAAQAsAAEALAABACsAAQABACsAAQArAAEAKgABAAEAKwABACoAAQAqAAEAAQAtAAEAAQAuAAEALgABAC4AAQAtAAEALAABAAEALQABAC4AAQABAC8AAQAvAAEAMQABADIAAQAzAAEAMwAyAAEAMgABADEAAQABADQAAQABADUAAQA1ADMAAQABADQAAQA0AAEAMwABAAEAMwABADMAAQAzAAEAMwABADMAMQABADMAAQAzAAEAMgABAAEAMwA0ADMAAQA1AAEANQABADUANAABADYAAQA3AAEAAQA6AAEAAQA7ADoAAQA5AAEAOAABAAEAOQABADoAOAABADgAAQA4AAEANwABADkAAQA5AAEAOQABADkAAQA5AAEAOgABADoAOQABADsAAQA7AAEAOgABADsAAQA9AAEAPgABAEAAAQBAAAEAQAABAEAAAQBBAEAAPwABAD4AAQBAAAEAPwABAEAAAQBAAAEAQAA+AAEAPgABAD8APgABAEAAAQBAAAEAQAABAEAAAQBAAAEAQAABAEIAAQBCAAEAAQBDAAEAQwBCAAEAQwABAEUAAQBFAAEARQABAEcAAQBHAAEARwABAEcARgBFAEYARQBEAAEARAABAEQAAQBFAAEARgBFAAEARQABAEcAAQBHAAEARwBGAAEAAQBHAEcARgABAEYAAQBHAAEARwABAEcARgBFAAEARQABAEcAAQBHAEYAAQBGAAEARQABAAEARgABAEcAAQBHAAEARwABAEcARgABAEYAAQBIAAEASABHAAEARwABAEkAAQBKAAEASwABAEwAAQBNAAEATgABAFAAAQBQAE8ATgBNAAEATgBNAAEATQABAE0AAQBNAAEATgABAE0AAQABAFAAAQABAFIAAQBTAFIAAQBUAAEAVAABAFQAUwABAFUAAQBWAAEAVwBWAAEAWAABAFgAAQBYAAEAWgABAFsAWgABAFoAAQBZAAEAWQABAFkAAQBZAAEAWQBZAAEAWQABAFkAAQBbAAEAWwABAFwAAQBcAAEAXAABAFwAAQBcAAEAXAABAFwAWwBaAAEAWgBaAFoAWgBZAAEAWgBZAFgAAQBaAAEAWgABAFoAWQBXAAEAAQBaAAEAAQBaAAEAXAABAFwAAQBdAFwAWwABAF0AAQBdAAEAXgBfAF4AXQBeAF0AAQBeAF0AAQBdAFwAAQBcAAEAXAABAF0AAQBdAAEAXwABAF8AAQBfAAEAXwABAF8AAQBfAAEAYAABAGIAAQBiAAEAYgABAGIAAQBiAAEAYgABAGIAAQBiAGEAAQBhAAEAYQBgAAEAYQBhAGAAYAABAGEAYQABAGIAYQABAGIAYgBjAGIAYQABAGEAAQABAGQAAQABAGYAAQBnAAEAZgABAGUAAQBnAAEAZwBmAAEAZgABAGcAZwABAGcAAQBpAAEAaQABAGkAAQBqAGoAagABAGsAAQBtAAEAbgABAHAAAQBwAHAAbwABAHAAbwABAG8AAQBvAAEAcQABAHEAcAABAHAAAQBwAG8AAQBvAG4AbQABAG0AbABrAGoAAQBqAAEAbAABAGwAAQBsAAEAbAABAG0AbAABAG4AAQBuAG4AbQBtAG0AbQABAG0AAQBuAG0AbQBsAAEAbgABAG8AbwABAHAAcAABAHIAAQByAHAAAQBvAAEAbwABAG8AAQBvAAEAbwBuAG8AbwABAG8AAQBvAAEAcABvAAEAbwBuAAEAcAABAHAAAQBwAHAAcABxAHAAbwABAG8AAQBxAAEAcQBwAAEAcQABAHIAcQByAHIAcQABAHEAcABvAAEAcQABAHIAcQBwAAEAcgABAHMAcgByAAEAcwB0AHMAcwABAHUAAQB2AHYAdQABAHcAAQB3AHYAAQB4AAEAeAABAHgAAQB4AAEAeQB6AHkAeAB4AAEAeQB6AHoAAQB7AHsAegB5AHkAeQB5AHgAdwB3AHYAdgABAHYAAQB2AAEAeAABAHkAAQB5AAEAeQABAHkAAQB7AAEAewB6AAEAewABAHwAAQB9AAEAfwABAH8AfgABAH4AfgB9AH0AAQB/AAEAfwB+AAEAgAABAIAAgACAAIAAgACAAH8AAQCBAAEAgQCAAAEAgQCCAIEAgACBAIEAgQABAIIAggCBAIEAggCCAAEAhAABAIQAgwCDAIMAggCBAIEAgQCAAIAAgACAAAEAggABAIIAAQCCAIIAAQCDAIIAgwCCAIMAgwCCAAEAggABAIQAAQCEAIMAAQCDAIMAgwCDAIMAAQCDAIMAgwCEAIMAgwCDAAEAhAABAIYAAQCHAAEAiQABAIoAigCKAIoAigCKAIoAiQCIAAEAiACJAIgAhwABAIcAAQCHAIYAAQCGAIYAhwCGAAEAhgABAIYAhQCEAIQAAQCGAAEAhgCGAAEAiAABAIkAiQCIAIkAiACJAIkAiACHAIcAhwCHAIcAhwCHAIYAAQCGAAEAhwCGAIYAhgCGAAEAhwCHAIcAhgABAIcAhwCHAIcAhwCGAAEAhgCGAIYAAQCIAAEAiQCJAIkAiQCJAIkAiQCJAIkAiACHAIYAhgCFAIUAhQCFAIUAhQCFAAEAhQABAIcAAQCHAIYAAQCIAAEAiQABAIsAAQCLAIwAjACMAIwAjAABAIwAjACMAIwAjACMAIwAiwABAI0AAQCNAIwAAQCMAIsAAQCMAIwAjACMAIwAjACMAIwAiwABAIwAAQCOAAEAjwCPAAEAjwABAI8AjwCOAI4AAQCPAI8AjgABAJAAAQCQAJAAAQCRAJEAAQCRAJAAkACPAI4AAQCQAAEAkQCRAJEAkgCSAJIAkgCSAJIAkgCSAJIAkgCSAJIAkgCRAJAAkACQAJAAkACPAI8AjwCPAJAAjwCPAJAAkACQAJAAkACRAJAAkAABAJIAAQCTAAEAkwCSAJMAkwCTAJMAkwCTAJMAkwCTAJMAkwCUAJQAlACVAJUAlQCVAJUAlgCWAAEAlwCXAJYAlQABAJUAAQCWAAEAmAABAJgAlwCYAJcAlgCWAJcAlwABAJgAmACYAJcAAQCYAJgAmACZAJkAmQCZAJoAmgCZAJgAAQCZAJoAmQABAJsAAQCcAJsAnACcAJwAnACcAJwAnACcAJwAmwABAJ0AAQCdAAEAnwABAJ8AAQCgAJ8AAQCfAJ8AAQChAAEAogCiAKEAAQCiAKIAAQCiAKEAogCiAKEAoQCiAKEAoQChAKIAogCiAKEAogChAAEAogCiAKIAogCjAKMAowCjAKQApACkAKUApQClAKUApQClAKUApQClAKUApgCmAKcApwCnAKcApwCnAKcApwCnAKcApwCoAKgAqACoAKgAqACoAKgApwABAKcApgCmAKcApwCoAKgAqACoAKgAqQCpAKkAqQCpAKkAqQCpAKkAqgCqAKoAqgCqAKoAqgCqAKoAqwCqAKoAqgCqAKkAqACnAKYApgABAKgAAQCpAAEAqwABAKwAAQCtAK0ArQCtAKwArACsAKwArQCsAK0ArQCtAK0ArQCtAK0ArQCtAK0ArQCsAKwAAQCtAAEArwABAK8AsACvAK8ArwCvAK8ArwCvAK8ArwCvAK8ArwCuAK0ArACtAKwAqwCrAKwAqwCsAKwAAQCsAKsAqwCrAKoAqgCpAAEAqgCqAKsAqwCrAKsAqwCrAKsAqwCrAKwArACsAKwArACsAKsArACsAKwArACtAK0ArQCtAK0ArQCtAK4ArgCuAK4AAQCvAK8ArwCvAK8ArwCvAK8ArwCwALAAsAABALIAAQCzALMAtAC0ALQAtAC0ALQAtAC0ALQAtAC0ALUAtQC2ALYAtgC2ALYAtgC2ALUAtgC2ALYAAQC3ALgAuAC4ALgAuAABALkAuQC5ALkAuQC6ALoAugC7ALsAuwC7ALsAvAC8AL0AvQC9AL0AvQC9AL0AvQC9AL0AvQC9AL0AvQC9AL0AvQC+AL4AvgC9AAEAvQC+AL0AvAABAL4AAQC+AL4AvgC+AL4AvgC+AL4AvgC+AL8AvwDAAMAAwQDBAMEAwQDBAMEAwQDCAMIAwgDCAMIAwgDBAMAAvwABAMAAwQDBAMEAwQDBAMIAwgDDAMMAwwDDAMMAwwDDAMMAwwDDAMQAxAABAMUAAQDHAAEAyAABAMoAAQDLAAEAzAABAM4AAQDPAM8A0ADQANAAzwABANAA0QDRANIA0gDSANIA0wDTANIAAQDUAAEA1QDVANUA1QDVANYA1gDWANYA1gDWANYA1gDWANYA1gDWANYA1wDXANgA2ADYANgA2ADYANgA2ADYANgA2ADYANgA2QDZANkA2AABANoAAQDbANsA2wDbANsA2wDcANwA3ADcANwA3ADbANoAAQDcAAEA3QDdAN4A3gDeAN4A3wDfAOAA4ADgAOAA4ADgAOEA4QDhAOIA4gDiAOIA4gDiAOMA4wDjAOMA4wDjAOMA5ADkAOMA5ADkAOQA5QDlAOYA5gDmAOcA5gABAOgAAQDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6gDqAOoA6gDqAOsA6wDrAOwA7ADsAOwA6wDrAOsA6wDqAAEA7AABAOwA7QDtAO4A7gDvAO8A7wDvAO8A7wDvAO8A7wDvAO8A7wDwAPAA8ADxAPEA8gDyAPIA8wDzAPMA8wDzAPQA9AD0APQA9AD0APQA9QD1APYA9QABAPYA9gD3APcA9wD3APcA+AD4APgA+AD4APgA+QD5APkA+QD5APkA+gD6APsA+wD7APoA+QD4AAEA+AD3APYAAQD4AAEA+AD3AAEA+QABAPoA+wD7APsA+wD7APoAAQD8AAEA/QD9AP0A/gD+AP4A/gD+AP4A/gD9APwAAQD+AAEA/wD/AP8A/wD/AP8AAAEAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAQIBAgECAQIBAgEDAQMBAwECAQEBAQEBAQEBAQEBAQEBAQEBAQIBAgECAQIBAwEDAQMBAQAFAQEABQEEAQUBBQEFAQUBBQEFAQUBBQEGAQYBBgEGAQcBBwEHAQcBBwEHAQgBCAEIAQgBCQEJAQkBCQEJAQkBCQEKAQoBCgEKAQsBCwELAQwBDAEMAQ0BDQEOAQ4BDwEPAQ8BDwEQARABEAEQARABEAEQAQ8BEAEPAQ8BDwEPARABEAEQARABEAEQARABEAEQARABEQERARIBEgESARIBEgESARIBEgESARIBEgESARIBEwETARQBFAEUARQBFAEUARQBFQEVARUBFgEWARYBFgEWARYBFgEXARcBGAEYARcBAQAZAQEAGQEaARoBGgEbARsBGwEcARwBHAEcARwBHQEdAR4BHgEeAR4BHgEeAR4BHgEeAR4BHgEeAR4BHwEfASABIAEhASEBIQEhASEBIQEhASEBIgEiASIBIwEjASMBJAEkASQBJAElASUBJQElASYBJQEBACcBAQAoASkBKQEpASoBKgEqASoBKgErASsBKwErASsBKwErASsBKwErASsBKwErASwBLAEsAS0BLQEtAQEALwEBADABMAEwAS8BAQAxAQEAMgEyATEBMgExAQEAMgExATABMAEwATABMQExATEBAQAzAQEANAEzATQBMwEzATMBMwEzATMBNAE0ATQBNAE0ATQBNAEzATQBMwEzATMBMwEzATMBMwEzATQBNAE0ATUBNQE2ATYBNgE2ATYBNgE2ATYBNgE2ATYBNgE3ATcBNwE3ATcBNwE3ATcBNwE4ATgBOAE4ATgBOAE4ATgBOAE5ATkBOQE5ATkBOQE5ATkBOQE5ATkBOQE5AToBOgE6AToBOgE7ATsBOwE7AToBOwE6ATsBOwE8ATwBPQE9AT4BPgE+AT4BPgE+AT8BPwE/AT8BPwFAAUABQAFAAUEBQQFBAUIBQgFCAUIBQgFCAUIBQgFCAUMBQwFDAUMBQwFEAUQBRAFFAUUBRgFGAUYBRgFGAUYBRwFHAUcBRwFHAUgBSAFJAUkBSQFJAUkBSgFKAUoBSgFKAUoBSwFLAUsBSwFLAUsBSwFMAUwBTQFNAU0BTQFOAU4BTgFOAU8BTwFPAU8BTwFPAU8BTwFPAU8BTwFPAU8BTwFPAVABUAFQAVABUAFQAVABUAFQAVABUQFRAVEBUgFSAVIBUgFSAVMBUwFTAVMBUwFTAVMBVAFUAVUBVQFWAVYBVgFWAVYBVgFXAVcBWAFYAVgBWAFXAVgBVwFYAVgBWAEBAFkBWQFZAVkBWQFZAVkBWQFaAVoBWwFbAVsBWwFbAVwBXAFcAVwBXAFcAVwBXAFdAV0BXQFdAV0BXQFeAV4BXwFfAV8BXwFfAWABYAFgAWABYQFhAWEBYQFiAWIBYgFiAWIBYwFjAWMBYwFjAWMBYwFkAWQBZAFlAWUBZQFmAWYBZwFnAWgBZwFmAWYBZgFmAWYBZwFnAWcBZwFnAWgBaAFoAWkBaQFpAWkBaQFpAWkBaQFpAWkBaQFpAWoBagFqAWoBagFrAWsBawFsAWsBagFrAWsBawFrAWwBawEBAG0BAQBtAW0BbQFtAW0BbAFsAW0BbQFtAW0BbQFtAW0BbQFsAW0BbAFtAW0BbgFuAW4BbgFuAW4BbgFvAW8BbwFvAW8BbwFvAW8BcAFwAXEBcQFxAXEBcgFyAXIBcwFzAXMBdAF0AXQBdAF1AXUBdQF1AXUBdQF1AQEAdwEBAHgBeQF5AXkBeQF5AXoBegF7AXsBewF7AXsBewF7AXwBfAF8AX0BfQF9AX0BfQF9AX4BfgF+AX8BfwF/AYABgAGAAYABgAGAAYABgAGAAYEBgQGBAYEBggGCAYIBggGCAYIBggGCAYIBggGCAYMBgwGDAYQBhAGEAYQBhQGFAYUBhgGGAYYBhgGHAYcBhwGIAYgBiQGJAYoBigGLAYsBiwGMAYwBjQGNAY4BjgGOAY4BjgGOAY8BjwGQAZABkQGRAZIBkgGSAZIBkgGTAZMBkwGTAZQBlAGUAZUBlQGVAZYBlgGWAZcBlwGXAZcBlwGXAZgBmAGYAZgBmAGYAZkBmQGZAZkBmQGZAZoBmgGaAZoBmgGbAZsBnAGcAZwBnAGdAZ0BngGeAZ8BnwGgAaABoQGhAaEBoQGiAaIBowGjAaMBpAGkAaUBpQGlAaYBpgGmAacBpwGoAagBqAGpAakBqQGpAakBqQGqAaoBqwGrAawBrAGsAa0BrQGuAa4BrwGvAa8BsAGwAbEBsQGyAbIBsgGyAbIBswGzAbMBswGzAbQBtAG0AbQBtAG0AbUBtQG1AbYBtgG2AbYBtgG2AbYBtgG2AbYBtwG3AbcBuAG4AbkBuQG6AboBugG6AboBugG7AbsBuwG7AbsBuwG7AbwBvAG9Ab0BvgG+Ab8BvwHAAcABwQHBAcEBwQHBAcEBwgHCAcIBwwHDAcQBxAHFAcUBxgHGAccBxwHIAcgByQHJAcoBygHLAcsBzAHLAcwBzAHMAc0BzQHOAc4BzwHPAc8BzwHPAc8B0AHQAdAB0QHRAdEB0QHRAdEB0QHRAdEB0QHRAdEB0QHRAdIB0gHSAdIB0gHSAdIB0wHTAdMB0wHUAdQB1AHUAdQB1QHVAdYB1gHWAdcB1wHYAdgB2AHYAdgB2QHZAdkB2QHaAdoB2gHaAdoB2gHaAdsB2wHcAdwB3QHdAd0B3QHdAd4B3gHeAd4B3wHfAd8B4AHgAeEB4QHiAeIB4gHjAeMB4wHkAeQB5AHlAeUB5QHmAeYB5gHmAeYB5gHnAecB6AHoAekB6QHpAeoB6gHrAesB6wHrAewB7AHsAe0B7QHuAe4B7wHvAfAB8AHwAQEA8QHyAfIB8gHzAfMB9AH0AfUB9QH2AfYB9gH2AfcB9wH4AfgB+QH5AfkB+QH4AQEA+gEBAPoBAQD8AQEA/QEBAP8BAQAAAgECAQIBAgECAQICAgICAwIDAgQCBAIEAgUCBQIFAgUCBQIGAgYCBgIBAAgCAQAJAgoCCgIKAgsCCwILAgsCCwIMAgwCDAIMAg0CDQIOAg4CDwIPAg8CEAIQAhACEAIQAhACEAIQAhACEQIRAhECEQISAhICEwITAhMCEwITAhQCFAIUAhUCFQIWAhYCFgIWAhcCFwIXAhcCFwIYAhgCGQIYAhkCGAIZAhkCGgIaAhsCGwIbAhsCGwIcAhwCHAIcAhwCHQIdAh0CHQIdAh0CHQIeAh4CHgIeAh8CHwIfAh8CHwIfAh8CIAIgAiACIAIgAiECIQIhAiICIgIjAiMCIwIjAiMCIwIjAiMCJAIkAiUCJQImAiYCJgImAiYCJwInAigCKAIoAigCKAIpAikCKgIqAisCKwIsAiwCLQItAi4CLgIvAi8CMAIwAjECMQIyAjICMwIzAjQCNAI1AjUCNgI2AjcCNwI4AjgCOQI5AjoCOgI7AjsCPAI8Aj0CPQI+Aj4CPwI/AkACQAJBAkECQgJCAkMCQwJEAkQCRQJFAkYCRgJHAkcCSAJIAkkCSQJKAkoCSwJLAkwCTAJNAk0CTgJOAk8CTwJQAlACUQJRAlICUgJTAlMCVAJUAlUCVQJWAlYCVwJXAlgCWAJZAlkCWgJaAlsCWwJcAlwCXQJdAl4CXgJfAl8CYAJgAmECYQJiAmICYwJjAmQCZAJlAmUCZgJmAmcCZwJoAmgCaQJpAmoCagJrAmsCbAJsAm0CbQJuAm4CbwJvAnACcAJxAnECcgJyAnMCcwJ0AnQCdQJ1AnYCdgJ3AncCeAJ4AnkCeQJ6AnoCewJ7AnwCfAJ9An0CfgJ+An8CfwKAAoACgQKBAoICggKDAoMChAKEAoUChQKGAoYChwKHAogCiAKJAokCigKKAosCiwKMAowCjQKNAo4CjgKPAo8CkAKQApECkQKSApICkwKTApQClAKVApUClgKWApcClwKYApgCmQKZApoCmgKbApsCnAKcAp0CnQKeAp4CnwKfAqACoAKhAqECogKiAqMCowKkAqQCpQKlAqYCpgKnAqcCqAKoAqkCqQKqAqoCqwKrAqwCrAKtAq0CrgKuAgEAsAIBALECsgKyArMCswK0ArQCtQK1ArYCtgK3ArcCuAK4ArkCuQK6AroCuwK7ArwCvAK9Ar0CvgK+Ar8CvwLAAsACwQLBAsICwgLDAsMCxALEAsUCxQLGAsYCxwLHAsgCyALJAskCygLKAssCywLMAswCzQLNAs4CzgLPAs8C0ALQAtEC0QLSAtIC0wLTAtQC1ALVAtUC1gLWAtcC1wLYAtgC2QLZAtoC2gLbAtsC3ALcAt0C3QLeAt4C3wLfAuAC4ALhAuEC4gLiAuMC4wLkAuQC5QLlAuYC5gLnAucC6ALoAukC6QLqAuoC6wLrAuwC7ALtAu0C7gLuAu8C7wLwAvAC8QLxAvIC8gLzAvMC9AL0AvUC9QL2AvYC9wL3AvgC+AL5AvkC+gL6AvsC+wL8AvwC/QL9Av4C/gL/Av8CAAMAAwEDAQMCAwIDAwMDAwQDBAMFAwUDBgMGAwcDBwMIAwgDCQMJAwoDCgMLAwsDDAMMAw0DDQMBAA8DAQAQAxEDEQMSAxIDEwMTAxQDFAMVAxUDFgMWAxcDFwMYAxgDGQMZAxoDGgMbAxsDHAMcAx0DHQMeAx4DHwMfAyADIAMhAyEDIgMiAyMDIwMkAyQDJQMlAyYDJgMnAycDKAMoAykDKQMqAyoDKwMrAywDLAMtAy0DLgMuAy8DLwMwAzADMQMxAzIDMgMzAzMDNAM0AzUDNQM2AzYDNwM3AzgDOAM5AzkDOgM6AzsDOwM8AzwDPQM9Az4DPgM/Az8DQANAA0EDQQNCA0IDQwNDA0QDRANFA0UDRgNGA0cDRwNIA0gDSQNJA0oDSgNLA0sDTANMA00DTQNOA04DTwNPA1ADUANRA1EDUgNSA1MDUwNUA1QDVQNVA1YDVgNXA1cDWANYA1kDWQNaA1oDWwNbA1wDXANdA10DXgNeA18DXwNgA2ADYQNhA2IDYgNjA2MDZANkA2UDZQNmA2YDZwNnA2gDaANpA2kDagNqA2sDawNsA2wDbQNtA24DbgNvA28DcANwA3EDcQNyA3IDcwNzA3QDdAN1A3UDdgN2A3cDdwN4A3gDeQN5A3oDegN7A3sDfAN8A30DfQN+A34DfwN/A4ADgAOBA4EDggOCA4MDgwOEA4QDhQOFA4YDhgOHA4cDiAOIA4kDiQOKA4oDiwOLA4wDjAONA40DjgOOA48DjwOQA5ADkQORA5IDkgOTA5MDlAOUA5UDlQOWA5YDlwOXA5gDmAOZA5kDmgOaA5sDmgObA5sDnAOcA50DnQOeA54DnwOfA6ADoAOhA6EDogOiA6MDowOkA6QDpQOlA6YDpgOnA6cDqAOoA6kDqQOqA6oDqwOrA6wDrAOtA60DrgOuA68DrwOwA7ADsQOwAwEAsgMBALIDswOyAwEAtAMBALQDtQO0A7UDtAO1A7UDtgO2A7cDtwO4A7gDuQO5A7oDugO7A7sDvAO8A70DvQO+A74DvwO/A8ADwAPBA8EDwgPCA8MDwwPEA8QDxQPFA8YDxgPHA8cDyAPIA8kDyAPJA8gDyQPJA8oDygPLA8sDzAPMA80DzQPOA84DzwPPA9AD0APRA9ED0gPSA9MD0wPUA9QD1QPVA9YD1gPXA9cD2APYA9kD2QPaA9oD2wPbA9wD3APdA90D3gPeA98D3wPgA+AD4QPhA+ID4gPjA+MD5APkA+UD5QPmA+YD5wPnA+gD6APpA+kD6gPqA+sD6wPsA+wD7QPtA+4D7gPvA+8D8APwA/ED8QPyA/ID8wPzA/QD9AP1A/UD9gP2A/cD9wP4A/gD+QP5A/oD+gP7A/sD/AP8A/0D/QP+A/4D/wP/AwAEAAQBBAEEAgQCBAMEAwQEBAQEBQQFBAYEBgQHBAcECAQIBAkECQQKBAoECwQLBAwEDAQNBA0EDgQOBA8EDwQQBBAEEQQRBBIEEgQTBBMEFAQUBBUEFQQWBBYEFwQXBBgEGAQZBBkEGgQaBBsEGwQcBBwEHQQdBB4EHgQfBB8EIAQgBCEEIQQiBCIEIwQjBCQEJAQlBCUEJgQmBCcEJwQoBCgEKQQpBCoEKgQrBCsELAQsBC0ELQQuBC4ELwQvBDAEMAQxBDEEMgQyBDMEMwQ0BDQENQQ1BDYENgQ3BDcEOAQ4BDkEOQQ6BDoEOwQ7BDwEPAQ9BD0EPgQ+BD8EPwRABEAEQQRBBEIEQgRDBEMERAREBEUERQRGBAAA9ADnAdsCzgPCBLYFqQadB5EIlgqoC7oMzQ3fDvEPAxEVEpYKqAu6DM0N3w7xDwMRFRJ4CmsLXwxTDUYOOg8uECERFRK/FHYWLBjjGZkbvxR2FiwY4xmZG78UdhYsGOMZmRstFVEXdRmZGy0VURd1GZkb1SAdJdUgHSWxHtUg+SIdJbEe1SD5Ih0lsR7VIPkiHSWxHtUg+SIdJWgfQiIdJWgfQiIdJaIuWSqiLlkqoi7sKMcroi7sKMcroi7sKMcroi5ZKqIuWSqiLuwoxyuiLlkqoi5ZKqIu7CjHK6IucDJLNSY4JjgmON4zJjhwMks1JjhwMks1JjjeMyY4cDJLNSY4cDJLNSY43jMmOHAySzUmOHAySzUmOCY43jMmON4zJjhwMks1Jjj0O88+qkFiPapBqkGqQapBYj2qQWI9qkH0O88+qkH0O88+qkFiPapBqkFiPapBYj2qQWI9qkFiPapBYj2qQWI9qkH0O88+qkH0O88+qkHmRi5LeUVTSC5L5kYuS3lFU0guS+ZGLkvmRi5L5kYuS+ZGLkt5RVNILkt5RVNILkvmRi5LLkvmRi5L5kYuSy5LLkvmRi5L5kYuS+ZGLkt5RVNILkvmRi5LalCzVP1O2FGzVGpQs1RqULNU/U7YUbNU/U7YUbNUalCzVGpQs1RqULNUalCzVP1O2FGzVGpQs1T9TthRs1RqULNUalCzVGpQs1RqULNUalCzVLNUalCzVGpQs1T9TthRs1T9TthRs1RqULNUN16BWFxbN17vWTde71k3XoFYXFs3Xu9ZN17vWTde71k3Xu9ZN143Xu9ZN17vWTde71k3XoFYXFs3XjdeN17vWTde71k3Xu9ZN143Xu9ZN17vWTdegVhcWzdegVhcWzdeN17vWTde71k3XoFYXFs3Xu9ZN167Z3Nju2dzY7tnc2O7Z3Nju2dzY7tnc2O7Z3Nju2dzY7tnc2O7Z3Nju2e7Z3Nju2dzY7tnc2O7Z3Nju2dzY7tnc2O7Z3Nju2dzY7tnc2O7Z3Nju2dzY7tnu2e7Z3Nju2dzY7tnc2O7Z3Nju2dzY7tnc2O7Z7tnc2O7Z3Nju2c/cfdsP3H3bD9x92w/cfdsP3H3bD9x92w/cfdsP3H3bD9ximtkbj9x92w/cT9x92w/cfdsP3H3bD9x92w/cfdsP3H3bD9x92w/cfdsP3E/cT9xP3E/cT9x92w/cfdsP3H3bD9x92w/cT9x92w/cfdsP3H3bD9x92w/cT9ximtkbj9xP3E/cfdsP3H3bD9xe3bEent2xHrEesR6e3bEent2xHp7dsR6xHp7dsR6e3bEeg516XfEent2xHp7dsR6e3bEent2xHrEent2xHp7dsR6e3bEesR6e3bEent2xHp7dsR6e3bEent2xHp7dsR6e3bEent2xHp7dsR6xHrEesR6e3bEesR6e3bEent2xHp7dsR6e3bEent2xHoOdel3xHoOdel3xHp7dsR6xHp7dsR6e3bEent2xHpIhACASIQAgEiEAIBIhEiEAIBIhACASIQAgEiEAIBIhACASIRIhACASIQAgEiEAIBIhACASIQAgEiEAIBIhEiEAIBIhACASIQAgEiEAIBIhACASIQAgEiEAIBIhACASIQAgEiEAIBIhACASIRIhEiEAIBIhEiESIRIhEiEAIBIhEiESIQAgEiEAIBIhACASIRIhEiEkn5tgUiEkn5tgUiEAIBIhACASIQAgEiESIRIhACASIQAgEiEAIBIhMyNzI3MjcyNzI2EicyNzI2EicyNzI2EicyNhInMjYSJzI2EicyNhInMjYSJzI2EicyNhInMjYSJzI2EicyNhInMjYSJzI2EicyNhInMjYSJzI2EicyNhInMjYSJzI2EicyNzI2EicyNhInMjcyNhInMjcyNzI3MjYSJzI3MjYSJzI3MjYSJzI3MjcyNzI3MjYSJzI0WiPGKzI0WiPGKzI2EicyNhInMjYSJzI2EicyNhInMjcyNhInMjYSJzI3MjYSJzI2EicyNhInMjYSJzI2EicyNUJdQlwiTUJcIk1CXCJNQlwiTUJcIk1CXUJdQlwiTUJdQlwiTUJcIk1CXCJNQlwiTUJdQlwiTUJcIk1CXUJcIk1CXUJdQlwiTUJdQl1CXUJcIk1CXCJNQlwiTUJcIk1CXCJNQlwiTUJdQlwiTUJcIk1CXUJdQl1CXUJdQlwiTUJcIk1CXUJdQl1CXCJNQlwiTUJdQlwiTUJdQlwiTUJcIk1CXUJcIk1CXCJNQlwiTUJcIk1CXCJNQl1CXUJdQlwiTUJcIk1CXCJNQl1CXCJNQl1CXCJNQlwiTUJcIk1CXUJfVoNWg1aDVoIyc1aCMnNWgjJzVoNWgjJzVoIyc1aDVoNWg1aDVoIyc1aDVoNWgjJzVoIyc1aDVoNWgjJzVoIyc1aDVoNWgjJzVoNWg1aDVoIyc1aCMnNWg1aDVoIyc1aCMnNWg1aCMnNWgjJzVoIyc1aCMnNWgjJzVoNWg1aDVoNWgjJzVoNWg1aCMnNWg1aDVoNWg1aDVoNWg1aDVoNWg1aDVoIyc1aCMnNWgjJzVoIyc1aCMnNWgjJzVoIyc1aCMnNWgjJzVoNWgjJzVoIyc1aCMnNWgjJzVoIyc1aDVoIyc1aDVoNWg1aCMnNWgjJzVoNWgjJzVoIyc1aDVoNWgWapZqlmqWaoQplmqEKZZqlmqEKZZqlmqWapZqlmqWapZqhCmWapZqlmqWapZqlmqEKZZqhCmWapZqlmqWapZqlmqWapZqlmqWapZqlmqEKZZqhCmWaoQplmqWaoQplmqWapZqlmqWapZqlmqEKZZqhCmWaoQplmqWaoQplmqWapZqlmqWaoQplmqWapZqlmqWapZqlmqEKZZqhCmWaoQplmqEKZZqhCmWapZqlmqWapZqlmqWapZqlmqEKZZqlmqWapZqhCmWaoQplmqWaoQplmqWapZqlmqEKZZqhCmWapZqlmqWaoQplmqEKZZqlmqEKZZqhCmWapZqlmqWapZqlmqWapZqlmqWapZqlmq3bPds92z3bOVr92zla/ds92z3bPds92zla/ds92z3bPds5Wv3bPds92z3bPds92zla/ds92z3bOVr92zla/ds92z3bPds92z3bPds92z3bPds92z3bPds92z3bPds92z3bPds92zla/ds5Wv3bOVr92z3bOVr92zla/ds5Wv3bOVr92z3bPds92z3bPds5Wv3bPds92z3bPds92z3bPds5Wv3bOVr92z3bOVr92z3bOVr92z3bPds92z3bPds92z3bPds5Wv3bOVr92zla/ds92zla/ds5Wv3bPds92z3bOVr92z3bPds5Wv3bOVr92z3bOVr92z3bOVr92z3bPds92z3bOVr92zla/ds92z3bPds92z3bPds92z3bPds92z3bPds2G9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvRm5Yb0ZuWG9GblhvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9GblhvWG9Yb1hvRm5Yb0ZuWG9GblhvRm5Yb1hvWG9Yb1hvWG9Yb1hvRm5Yb1hvWG9Yb0ZuWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb0ZuWG9Yb1hvRm5Yb0ZuWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvRm5Yb0ZuWG9GblhvRm5Yb0ZuWG9Yb0ZuWG9Yb0ZuWG9GblhvWG9Yb0ZuWG9Yb0ZuWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9GblhvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvebG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxp3C5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxp3C5sadwubGncLmxp3C5sadwubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sadwubGncLmxp3C5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sadwubG5sbmxubG5sbmxubGncLmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sadwubG5sbmxubGatBq0GrQatBq0GrQatBq0CHMatAhzGrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatAhzGrQatBq0GrQatBq0CHMatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQIcxq0GrQatBq0CHMatAhzGrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0CHMatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0CHMatAhzGrQIcxq0CHMatAhzGrQIcxq0CHMatAhzGrQatBq0GrQatBq0CHMatBq0GrQatBq0GrQatBq0GrQatAhzGrQIcxq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0CHMatAhzGrQatBq0GrQ7tnu2e7Z7tnu2e7Z7tnu2e7Z7tmm1e7ZptXu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2abV7tmm1e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7ZptXu2abV7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2abV7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7ZptXu2e7Z7tmm1e7ZptXu2e7ZptXu2abV7tnu2e7Z7tnu2e7Z7tmm1e7ZptXu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tmm1e7ZptXu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2XLjcuNy43LjcuNy43LjcuNy43LjcuMq33LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuMq33LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy4yrfcuMq33LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjKt9y4yrfcuNy43LjcuMq33LjKt9y43LjcuNy43LjKt9y43LjcuNy43LjcuNy43LjcuMq33LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43Lj9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Hv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Yy8nv2MvJ79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79v//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////t/v//7f7/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7f7//+3+///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////t/v//7f7////////t/v//7f7//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+QuZC5kLmQuZC5kLmQuZC5wbT2rF+hXqFdoV2hXKFboVqhWaF0o3OjcqNxo3GjcKNvo26j9qz1rPWs9az0rPSs86zzrPKsaZFnkWSRYpFgkbeYtpi1mLOYspi9obyhvKG7obqhP5c+lz2XO5c/pz+nPqc+p/l38HfvjOyM5ZbjluKW4JaRfIp8g3x8fKKfoZ+gn5+fnpadlpuWmpY/oD6gPaBzlHGUb5SAd4SKgYruadlp3H7WftB+AZL/kf2RznvGe797c5pymn6Ieoj8lfqV+ZXVgtCC05zSnHeQdZBzkAx3A3f5dkiKMGcZfhJ+/o38jfmN+XbvduV2E3oLejKYMZgvmG52Y3ZZdoWCgIL2kPSQ8pBffll+Un7GgkqZSZnqf+R/Wo5XjlWOSXU+dTR13onaiWdm630ijTN0J3TAeLd4/WzsbNpsvJa6lrmW7XPhc3mA55DlkOR73XvHf8F/bJBqkLCJrYmVfY99S4tIi0WLDW/9bu5uXm5OblCJTIlJifhi2WLqeeJ52nmyjK+MeG9pb75zsnPva9xr3nfUd8t3m5OZk5eTLnMicxp/u4+5j3x7dHu3bNp4iI+Gj9GIzojlfN58O4o4ijWKFGwBbB1uDW7yh+6H6oezYZFheXhweOSG4IbchjN3KXcgdzlsJmzwb+Fvkmp+ar51tHWckpqSmJLkcthynH2VfY99H44djqZzm3MXagNqOWwmbO925XZqj2GIXojzeep5GGP4YtliV4hTiE+IV2tEa29sjoaKhoaGCWDkXzB4J3hWhlKGToagdpZ2kmh7aA9t/WxNZjNmJ3Qmdhx29Y7yjrRvpW8VfQ59B337eb+H+GLZYldrRGtkaE1oM2aEXlteGXIMcmmLZotji2x0YXRVdLeHyHa+dt5dtF2ahZaFkoVBaixqz2NDhD+E1V6sXgN3+XZnhGOEcl9LXz51NHWpZ5FnDGXwZHRjVWOmc5tzn3WgdpZ2K4ooihdqA2qLe4N7lm+Hb11sS2ymc5tzWoFVgW9hTGFkaE1or2WVZZVlJllHcDlwJIkgiUhnMGeAcnNyv4W7hXh2bnZoWl6EWoRDaS1pVWPCgLyAF2f/ZtlcrFz9dfN1rYKogtVerF6YbYdtdGNVYzBnF2f/ZidkCmSZYrBxonG6baltYmRFZJR1inXnh+OHGWb/ZW5pWWl0emx6r272avBkA2oTgCRf/F7lZcpl9mHUYfZh1GG1WMlst2w/gzqD1nPKcxlm/2XubsSEwIS8hIN0UlaFgoCCCGjwZ/hi2WKwf6p/fmSTW450g3QpYQZhAYD7f/9ZyWy3bHliWGIuYAlg5F95YlhiOGIXYlpvSm/ias5qkWG7dK9034Pag+xs2my3ZOto1WjRdMZ0YmRFZDBrHWvraNVoylmUWcRpr2nnd953Wm9Kb1JWRWR3YJxgd2DNVVdrRGs/gjqCsnKmcrFjkmPEaa9pFX0OfQd9InMWcwlzGXIMcu9SdGNVY2h/Yn96ZV5l1GFdWSZZsH2pfXRjVWMmWSlxG3GTVlJWCWDkX0hnMGdOe0d7tVhXa0RrE1fTVtVerF4yXQZdnGB3YD5uLm6EaYReW15NckByIH8af1drRGupZ5Fn7GPPYzZoH2hEcTZx42C/YEFqLGq0ZppmJlnwZ1R1SXUNbs1VmWKUWdVerF5EVQFpDn0HfQlr9mqdcI9wWGJZaWVtVG1DbSd0HHQQdH5ramspYQZhn26Pbn1PmF/ke917OGIXYoReW14hTPNbQlhad1lpuWKZYkJYXm5ObkRV1V6sXuVlymUTegt6k1ZSVhBWzVVDZSdl/VS2VNlcrFw+U+9SJF/8XldrRGu5YpliEFbNVWNbMlv8bextSnxCfGpqVWrmZs1mvl+YX/9lWm9Kb35cUFzVaPhi2WK1WPBka3M5bCZs81DDW5NbTFIHWMtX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LTq5RmdFojz4Q/hDojyuSitK+VGjUWlCaUJPN8g+LUv4Q2dFsUBpQi0680dpQitKojzIPqI8sUAhTC06TzdpQsg+Z0W2TvhDeE0JTS06IUxpQsg+80eZUDxQojxpQmlCsUDIPk83TzdpQk83+EPIPrFA+EMtOqI8+ENPN7FAsUAtOk83yD4tOqI8Z0UhTMg+sUCiPLlGaULzULFAaUKiPMM/yD4JTblGZ0VtVCNUrkorShhJGEn4Q2dFaULIPrFATzfIPi06+EOxQGdFojzkTeRNojy5RmlCTzdpQvNHaUItOvhDaUKxQCtKfU+jSRhJ+EMrSi06LTrIPi1LsUCiPMg+aUJnRcg+LTqiPPhDLUt9TytKLTrDP8g+vj2iPExR81C+PaI8vj2iPKlLLUs1Q2lCrkorSrFAaUJPNwlNaUKuSitKaUKiPCtKsUCiPPhDLTr4Q2lCNUNpQnhNCU34Q6I8+EOiPKI8K0oYSQlNLTotOmlCZ0XIPqI8ojwtOi06LTrzR7FALTotOqI8TzdpQi06+EP4QxhJLTqxQKI8TzchTE83ojzDP8g+vj2iPMg+sUCiPKI8TzfeM8g+yD4tOmlCaUItOvNHkkGxQIhI80eiPE833jPeM6I8LTppQi063jP4Q083ojxPN083yD5PN083aUItOk83LTqiPE83Z0VPN94zsUCiPGlCLTrzR8g+Z0UtOt4zsUDIPt4zTzdPN6I8LTqjSRhJczstOk83sUDIPsg+3jPeM94zLTreM6I8TzfIPrFA3jMtOrFA3jNPN6I8TzfeM6I8TzdPN/hDZ0VPN083ojzeM94zyD4tOhhJyD5PNy06LTpPN/NHaULIPqlLLUs1Q2lCTzdpQqI8ojyiPKI8sUDIPrFATzeiPN4zTzdPNy06ojwtOk83LTqiPGdFyD74Qy063jPIPi063jPIPqI8LTqxQN4zyD6iPKI8+EPeM6I880ezRPhDsUDeM/hDTzfeMy06Z0XeM083LTpPN6I8LTpPNy06TzctOrFA+ENPN7lGyD5nRU83TzctOk5O5E0tOk83kkGxQHM7LTrIPs44TzeSQbFA3jPeM7FA3jMrSqI8wz/IPnM7LTotOk83yD6iPMg+TzeiPE83yD6xQMg+E0ZnRc44TzctOk83sUAtOk83ojzIPt4zaUIrSk833jOiPMg+ojwtOk833jNPN083+EOiPE833jMtOt4zsUDeM2lCsUDIPi063jNPN0833jP4Qy063jMtOi06LTpPNy063jPeM40vjS8tOo0v3jONLy063jNPN40vczstOnM7LTqiPC06ojxPN94zjS+NLy063jNPN94zTzeNL083TzfeMy06jS/eM40v3jONL40vjS8tOt4zjS/eMy063jNPNy06jS+NL94z3jMtOt4zTzfeM6I8LTqNL94zTzctOt4zjS9PN40vojyNL94zjS+NL40vLTrIPt4z3jOiPI0v3jOiPI0vjS+NL083jS/eM94z3jONL94z3jONL94zLTqNL40v3jONL40v3jONL40vLTreM6I83jONL40vLTqNL40v3jONL94zojyiPKI8jS+NL40v3jMtOqI8TzfeM94zwz/IPr49ojzeM0833jPeM0833jONL40vjS8tOi06jS/eM40vTzeNL94zjS+NL40v3jMtOt4zjS+NL94zLTpPN94zjS/eMy06TzeNL6I83jONLy06jS+NL94zTzeNL40vjS/eM083LTreMy06jS8tOi06ojytNd4zzjhPN40vTzeNLy063jPeM40vTzfeM6I8jS/eM94zjS/eM94zjS/eM94zTzctOk83TzfeM6I8TzctOtgxjS++PaI83jPeM083E0ZnRXM7LTreM40v3jPeM6013jOiPN4zTzeNL40v3jPeM40vwz/IPnM7LTpPN40v3jONL94z3jOiPN4z3jONL94z3jPeM083LTreM94zojzeM0833jMtOt4zjS8tOt4zjS+NL0833jPIPqI8jS+NL94zLTpPN94zjS+NL94zjS8tOt4zLTreM40vjS+NLy06jS9PN94zLTpPN40vjS/eM94zjS+NL6I8TzeNL0833jNPN94z3jONL8cpxynHKccpjS/HKY0vxynHKY0vxymNL8cpxymNL8cpjS+NL40vjS/HKY0vjS+NL8cpxynHKccpjS+NL40vjS/HKccpxymNL8cpxymNL8cpjS/HKY0vxymNL8cpxynHKccpjS/HKccpxynHKY0vxynHKccpxymNL8cpxynHKY0vjS/HKccpjS+NL40vjS+NL8cpxymNL40vxymNL40vxymNL8cpjS+NL8cpjS/HKccpxynHKY0vjS/eM8cpjS+NL40vxymNL40vjS/HKccpxymNL8cpxynHKY0vxynHKccpxymNL8cpjS/HKccpxynHKccpxynHKccpjS/HKY0vjS+NL8cpxynHKccpjS/HKccpxynHKccpjS+NL40vjS+NL40vxynHKccpxymNL8cpjS+NL40vjS+NL40v3jONL40vjS/YMY0vxymNL40vjS/HKccpxynHKY0vxymNL8cpxynHKccpxynHKccpxynHKccpxynHKY0vxynHKccpxynHKY0vxynHKY0vxynHKccpjS+NL8cpjS+NL8cpxynHKY0vxynHKY0vxynHKccpxynHKY0vjS+NL8cpxynHKY0vxynHKY0vxymNL40vjS/HKY0vxymNL8cpjS/HKY0vxynHKccpxymNL40vjS/HKY0vjS/HKccpjS/HKY0vjS+NL40vxymNL40vxymNL40vjS+NL8cpxymNL40vjS/HKccpxynOOE83zjhPN94zjS/HKccpxymNL40vjS/HKY0vxynHKccpjS/HKd4zjS/HKY0vxynHKccpjS/HKccpjS+NL40vxymNL8cpxynHKccpxynHKccpjS/HKccpjS+NL8cpxynHKY0vxymNL40vxynHKY0vxynHKccpjS+NL9gxjS/YMY0vjS+NL8cpxynHKY0vxynHKccpjS/HKccpxynHKccpjS/HKccpjS/HKccpxynHKccpjS/HKccpxymNL8cpjS+NL8cpxynHKccpxynHKY0vjS+NL8cpxynHKY0vjS/HKccpxykCIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhxykCIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhxykCIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIfIlAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIegsxynyJQIh6CzHKfIlAiHyJQIh8iUCIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiHyJQIh8iUCIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiECIQIhAiEnDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDg0aJw4NGicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4NGicODRonDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDg0aJw4NGicOJw4nDg0aJw4NGicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicOJw4nDicO/////////////wAAAAAAAAAAAQEBAQEBAQECAgICAgICAgIAAAAAAAAAAAAAAQEBAQECAgICAgICAgAAAAAAAAAAAQEBAQEBAQECAgICAgICAgICAAAAAAAAAAAAAAABAQEBAQEBAgICAgICAgICAgAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAgICAgICAgICAgICAgIAAAAAAAAAAAAAAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgIAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgI=", xn = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, Sn = {
	low: {
		radialScale: .6,
		supersample: 1,
		maxPixels: 15e5,
		leafScale: .5,
		shadowSize: 1024,
		antialias: !1
	},
	medium: {
		radialScale: .8,
		supersample: 1,
		maxPixels: 4e6,
		leafScale: .75,
		shadowSize: 1024,
		antialias: !0
	},
	high: {
		radialScale: 1,
		supersample: 1.25,
		maxPixels: 9e6,
		leafScale: 1,
		shadowSize: 4096,
		antialias: !0
	}
};
function Cn(e) {
	if (e && e !== "auto") return Sn[e];
	let t = typeof matchMedia == "function" && matchMedia("(pointer: coarse)").matches, n = navigator.hardwareConcurrency || 4, r = navigator.deviceMemory ?? 4;
	return t && (n <= 4 || r <= 3) ? Sn.low : t ? Sn.medium : Sn.high;
}
function wn(e, t = {}) {
	let n = t.mode ?? "showcase", r = xn(), i = Cn(t.quality), a = Math.max(.1, t.growSeconds ?? 1), o = !1, s = n === "showcase" && t.seed === void 0, c = (e) => {
		let n = {
			...e ? {
				...oe,
				leafSize: yn
			} : {},
			...t.params
		};
		return e || t.params?.leafDensity === void 0 && (n.leafDensity = (n.leafDensity ?? de.leafDensity) * i.leafScale), n;
	}, l = new mn(e, {
		seed: t.seed ?? (s ? 40569 : 1),
		stored: s ? dn(bn) : void 0,
		shoots: s ? vn : void 0,
		params: c(s),
		palette: t.palette,
		leafStyle: t.leafStyle,
		anchorStyle: t.anchorStyle,
		background: t.background ?? null,
		anchors: t.anchors,
		radialScale: i.radialScale,
		shadowSize: i.shadowSize,
		supersample: i.supersample,
		maxPixels: i.maxPixels,
		fineLeaves: i === Sn.high,
		ground: t.ground,
		frame: t.frame,
		inputElement: t.inputElement,
		antialias: i.antialias,
		anchorCallbacks: {
			onHover: (e) => t.onAnchorHover?.(e),
			onActivate: (e, n) => {
				let r = !1;
				t.onAnchorClick?.({
					anchor: e,
					originalEvent: n,
					preventDefault: () => {
						r = !0;
					}
				}), !r && e.url && window.location.assign(e.url);
			}
		}
	});
	l.viewer.renderer.domElement.setAttribute("role", "img"), l.viewer.renderer.domElement.setAttribute("aria-label", "Procedural maple tree"), n === "showcase" && (l.viewer.controls.enableZoom = !1, l.viewer.controls.enablePan = !1, l.viewer.inputElement.style.touchAction = "pan-y", l.viewer.setAutoRotate(!r)), l.showPlaceholder();
	let u = !r, d = !1, f = () => {
		d || o || (d = !0, l.growth = u ? 0 : C, l.regrow(), u && l.playGrowth(a));
	}, p = new IntersectionObserver((e) => {
		e.some((e) => e.isIntersecting) && (p.disconnect(), setTimeout(f, 0));
	}, { rootMargin: "200px" });
	n === "lab" ? setTimeout(f, 0) : p.observe(e);
	let m = null;
	return n === "lab" && import("./chunks/panel-Bga01lAX.js").then((e) => {
		f(), o || (m = e.attachPanel(l));
	}), {
		highlight: (e) => l.anchorLayer.highlight(e),
		setAnchors: (e) => l.setAnchors(e),
		regrow: (e) => {
			e !== void 0 && (l.seed = e, l.stored && (l.stored = null, l.shoots = void 0, Object.assign(l.params, de, c(!1)))), d = !0, p.disconnect(), l.regrow(), r ? l.setGrowth(C) : l.playGrowth(a);
		},
		adjustView: ({ scale: e = 1, dx: t = 0, dy: n = 0 }) => l.viewer.adjustView(e, t, n),
		resetView: () => l.viewer.resetView(),
		destroy: () => {
			o = !0, p.disconnect(), m?.dispose(), l.dispose();
		}
	};
}
export { $t as defaultPalette, de as defaultParams, wn as mountTree };
