import { $ as e, A as t, C as n, D as r, E as i, F as a, H as o, I as s, J as c, L as l, M as u, N as d, O as f, P as p, Q as m, R as h, S as g, X as _, Y as v, Z as y, _ as b, _t as x, a as S, b as C, bt as w, c as T, ct as E, d as D, dt as ee, et as O, ft as te, g as k, gt as A, h as ne, ht as j, i as re, j as M, k as ie, l as N, lt as ae, m as oe, mt as se, nt as ce, o as P, ot as le, p as ue, pt as F, q as I, r as L, rt as R, s as z, st as B, t as de, tt as fe, u as V, ut as pe, v as me, vt as he, x as ge, xt as H, y as _e, z as ve } from "./chunks/params-BAQRQ0B4.js";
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
			}), n = new A(t);
			n.center.set(.5, 1), n.position.fromArray(e.slot.pos), n.renderOrder = 2;
			let r = new A(new x({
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
	let l = n * a, u = r * o, d = i * s, f = Math.floor(l), p = Math.floor(u), m = Math.floor(d), h = l - f, g = u - p, _ = d - m, v = h * h * (3 - 2 * h), y = g * g * (3 - 2 * g), b = _ * _ * (3 - 2 * _), x = U(f, p, m, c), S = U(f + 1, p, m, c), C = U(f, p + 1, m, c), w = U(f + 1, p + 1, m, c), T = U(f, p, m + 1, c), E = U(f + 1, p, m + 1, c), D = U(f, p + 1, m + 1, c), ee = U(f + 1, p + 1, m + 1, c), O = S - x, te = C - x, k = T - x, A = x - S - C + w, ne = x - C - T + D, j = x - S - T + E, re = -x + S + C - w + T - E - D + ee;
	e[0] += t * (x + O * v + te * y + k * b + A * v * y + ne * y * b + j * b * v + re * v * y * b), e[1] += t * a * 6 * h * (1 - h) * (O + A * y + j * b + re * y * b), e[2] += t * o * 6 * g * (1 - g) * (te + ne * b + A * v + re * b * v), e[3] += t * s * 6 * _ * (1 - _) * (k + j * v + ne * y + re * v * y);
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
function ke(e, t = e.elbowPasses ?? 10) {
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
	], A = (e, t, n, r) => {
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
	}, ne = /* @__PURE__ */ new Float64Array(4);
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
		let j = s[e], re = Math.max(1, Math.round(2 * Math.PI * m / r)), M = 1 / (r * 2), ie = .94 + .12 * (b("chain", e) % 1e3 / 1e3), N = T;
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
			for (let a = 0; a <= j; a++) {
				let o = a % j / j * Math.PI * 2, c = Math.cos(o), f = Math.sin(o), g = O[0] * c + m[0] * f, S = O[1] * c + m[1] * f, w = O[2] * c + m[2] * f, E = oe[0] + g * b, N = oe[1] + S * b, F = oe[2] + w * b, I = g + s[0] * ae, L = S + s[1] * ae, R = w + s[2] * ae, z = Math.hypot(I, L, R) || 1;
				I /= z, L /= z, R /= z;
				let B = n[r].r, de = 0;
				if (P.length && b > 0 && P.some((e) => A(e, E, N, F) < e.k)) {
					let t = {
						other: e,
						from: le,
						to: ue
					}, i = A(t, E, N, F), a = E, o = N, s = F;
					for (let e = 0; e < 14; e++) {
						let c = A(t, a, o, s) - i, l = e ? k[0] : I, u = e ? k[1] : L, d = e ? k[2] : R, f = n[r].r, p = 0;
						for (let e of P) {
							let t = A(e, a, o, s);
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
					ne.fill(0), De(ne, Math.min(.0075, .13 * B), E, N, F, 8.5, 6, 8.5, 11), B > .01 && De(ne, Math.min(.0028, .055 * (B - .01) * 2), E, N, F, 27, 19, 27, 12);
					let [e, t, n, r] = ne, i = t * I + n * L + r * R;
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
				p[pe] = a / j * re, p[pe + 1] = l[r] * M, y[pe] = ce, y[pe + 1] = n[r].birth, x[T] = 1 - .85 * G(0, .7, de), C[T] = n[r].node, T++;
			}
			if (r > 0) {
				let e = N + (r - 1) * (j + 1), t = N + r * (j + 1);
				for (let n = 0; n < j; n++) S[E++] = e + n, S[E++] = e + n + 1, S[E++] = t + n, S[E++] = e + n + 1, S[E++] = t + n + 1, S[E++] = t + n;
			}
		}
	}
	let j = new ie();
	j.setAttribute("position", new f(u, 3)), j.setAttribute("normal", new f(d, 3)), j.setAttribute("uv", new f(p, 2)), j.setAttribute("color", new f(h, 3)), j.setAttribute("aCentre", new f(_, 3)), j.setAttribute("aPrev", new f(v, 3)), j.setAttribute("aBirth", new f(y, 2)), j.setAttribute("aDetail", new f(x, 1));
	let re = new f(new Float32Array(c).fill(1), 1);
	j.setAttribute("aSky", re), j.setIndex(new f(S, 1)), j.computeBoundingSphere();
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
	}), ce = new m(j, ae);
	return ce.castShadow = ce.receiveShadow = !0, ce.customDepthMaterial = se, Object.assign(ce, {
		setGrowth: oe,
		setSky: (e) => {
			for (let t = 0; t < C.length; t++) re.setX(t, e[C[t]]);
			re.needsUpdate = !0;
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
		}, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._cursorStyle = "auto", this._domElementKeyEvents = null, this._lastPosition = new H(), this._lastQuaternion = new le(), this._lastTargetPosition = new H(), this._quat = new le().setFromUnitVectors(e.up, new H(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new j(), this._sphericalDelta = new j(), this._scale = 1, this._panOffset = new H(), this._rotateStart = new w(), this._rotateEnd = new w(), this._rotateDelta = new w(), this._panStart = new w(), this._panEnd = new w(), this._panDelta = new w(), this._dollyStart = new w(), this._dollyEnd = new w(), this._dollyDelta = new w(), this._dollyDirection = new H(), this._mouse = new w(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = wt.bind(this), this._onPointerDown = Ct.bind(this), this._onPointerUp = Tt.bind(this), this._onContextMenu = Mt.bind(this), this._onMouseWheel = Ot.bind(this), this._onKeyDown = kt.bind(this), this._onTouchStart = At.bind(this), this._onTouchMove = jt.bind(this), this._onMouseDown = Et.bind(this), this._onMouseMove = Dt.bind(this), this._interceptControlDown = Nt.bind(this), this._interceptControlUp = Pt.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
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
	return S(o, t.tipRadius, t.pipeExponent, t.lengthTaper), re(o, t.baseFlare), Qt(o), o;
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
}, en = .14, tn = 12, nn = 18, rn = 1.3, an = .5 * Math.sqrt(.19999999999999996);
function on(e, t) {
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
			f += o * Math.exp(-an * en * l);
		}
		n[e] = f / u;
	}
	return n;
}
// src/tree/stored.ts
var sn = 2e3, cn = .001, ln = Math.log(.5 / cn), un = 13, dn = (e, t) => e < 0 ? 0 : t > .02 ? 1 : t > .01 ? 2 : 3;
function fn(e) {
	let t = Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), n = t.length / un;
	if (!Number.isInteger(n) || n < 1) throw Error("damaged tree data");
	let r = new Int16Array(t.buffer, 0, n * 3), i = new Uint16Array(t.buffer, n * 6, n * 3), a = new Int8Array(t.buffer, n * 12, n), o = new Int32Array(n * 3), s = [];
	for (let e = 0; e < n; e++) {
		let t = i[e] === 0 ? -1 : e - i[e];
		for (let i = 0; i < 3; i++) o[e * 3 + i] = r[i * n + e] + (t < 0 ? 0 : o[t * 3 + i]);
		let c = [
			o[e * 3] / sn,
			o[e * 3 + 1] / sn,
			o[e * 3 + 2] / sn
		], l = cn * Math.exp(i[2 * n + e] / 65535 * ln);
		s.push({
			id: e,
			parent: t,
			pos: c,
			radius: l,
			order: dn(a[e], l),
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
function pn(e, t) {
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
function mn() {
	let e = document.createElement("canvas");
	e.width = e.height = 128;
	let n = e.getContext("2d"), r = n.createRadialGradient(64, 64, 0, 64, 64, 64);
	r.addColorStop(0, "rgba(46,36,32,0.38)"), r.addColorStop(.3, "rgba(46,36,32,0.16)"), r.addColorStop(1, "rgba(46,36,32,0)"), n.fillStyle = r, n.fillRect(0, 0, 128, 128);
	let i = new t(e);
	return i.colorSpace = pe, i;
}
var hn = class {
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
			let t = mn();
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
		let e = this.stored ? pn(this.stored, .008) : L(this.seed, this.params), t = D(e, "bark", 5);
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
		let e = ne(this.tree, this.params, this.seed, this.shoots);
		if (this.leaves = ue(e, this.palette, this.leafStyle, on(e, e.pos), this.fineLeaves), this.branch?.setSky(on(e, this.wood.nodes.flatMap((e) => e.pos))), this.islandView?.setSky((t) => on(e, t)), this.island) {
			let t = et(this.island, this.seed, this.fineLeaves ? 75 : 50);
			this.litter = ue(t, this.palette, this.leafStyle, on(e, t.pos), !1), this.litter.setGrowth(this.growth), this.viewer.scene.add(this.litter);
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
}, gn = {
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
}, _n = (e, t) => Math.max(1, e + 1 - (t.spurYears ?? 1)), vn = (e) => _n(e.years, e) / (e.years + .9);
Array.from({ length: 24 }, (e, t) => {
	let n = (t + .5) / 24, r = Math.sqrt(1 - n * n), i = t * Math.PI * (3 - Math.sqrt(5));
	return [
		Math.cos(i) * r,
		n,
		Math.sin(i) * r
	];
});
var yn = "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3v/U/6//mP8aAD8AAQCSADcAfwBxAPf/5v94ADMAfQDn/+z/nv+0//f/SQCn/y0AIQCOAIwARwBKAKn/qv95/3v/aABlAKL/yf+f/5L/j/+JAHQAjACRACEAEwCNAJIAYQBlAHL//f/V/3L/h/8iAG7/cf+n/4H/VwB1ADgAuf9v/2v/zv/P/8r/MwBjAE4A2P/P/73/tv/C/8r/5//K/6//cP97/43/o/+//+L/f/+FANP/vf9cAGcApf+O/3r/a//G/5X/hACc/53/f/8JAAgADgB9/3sAbAAdALn/uP+r/7D/8P9XAD0AJgAkABsAJAAiADoAYABqAHUAXADK/73/dQBxAG4AOwBSAEcAZQCj/4//hP+e/6//3f+k//3/3/+8/43/p/91AND/8f+PAG8A4f/A/4AAlP+h/zgAPgBvACQAUQBPAFUAPgBq/zsAuf8xAJz/z/9qAH8AZQB0/3v/1P/Z/2v/kgAoAJj/k/99/5z/zv8BAIMAegBtAGQAkACOAG4AZQCGADIAdv+z/33/k/+C/4r/kv+7/+j/MQAYAHv/b/+o/57/df9x/3kAdwCHAIsAiwB/AAQA/f/2/1YAQQBKAJX/f/9s/9b/4P/K/47/ef/a/8P/QwBnAKr/kf///wUApP98/27/AwD//+3/wf/V/4//mv+n/7b/0//l/6f/eP+Z/5IAEgBHAGgAjgB2AGr/b/9v/23/df99AIUAcv+S/0IAPADW/xYAm/9NAGMAjgB4AGYAi/+J/5r/oP+AAHUAKgAyAIcAjgAYAAoAWwB8AGcARgAcAA8AjQCCAGYAgP+T/4MAVQDw/xkAkACTAIoAMQDR/+v/HABjAH7//f+u/6z/qv/J/8T/1P8kAI7/iQCWABAAOQCN/zMApP98AGEArv+8/40AXgCR/33/bQD+/5QAdQB1ABkA1f/r/43/dwDq////9/+T/6L/pP/c/xcA8/92AIEARgBKAH//j/+F/5P/GQAQAHX/bP+KAIkAAABq/3P///91/2QAWwBIAG0AbwAgAD4AXQBrAJUAOAArAGEAev9x/6H/mv+D/43/wf///7z/RADa/zMAzf96/4L/a/9y/4H/hP96AHwAQgBqACUADQB3AIAAcQBMAEIA2/+y/5f/mf/r/wwAgv9x/3b/hf+H/1QASQBQAD8AqP86AG0Ag/97/4v/j/+q/5j/lv9PADMATgA3AB8AdP/V/77/yP+Y/9f/dP+O/wQAgADc/44AigAoAFsAiwCAAI3/df+d/27/bf9IAHMAgf+K/6n/yv///18AXwBYAOz/lf+FAIUAMQCAAIr/1v+h/9L/7/8cACAA8f8BAHkAgAB2ADoAgwCIAEwAOQCOAJUAAADV/2cAcADb//P/agCQAIkAZwB3AP7/8P8qAGwAfAC2/5r/eABiAIsAfABfAHIAZgBkALD/nf9v/23/gP93/37/4/8AAKr///+a/5r/dwBzAO7//P98AHIAnv+g/9//gP+LADMAjADV/7n/wP+N/4YAfQCRAJ7/l/96/4f/WwB1AF4AXADV/wQAewBeAG0AUABSABkAzP9eAL3/tf81AD8AMgDv/9j/kP+U/z4AoP9lAH0AawBjAIQAev+B/9H/1/+F/+D/lv9vAJEAQQCWALX/3f+k/2YAhf+DAI8A/v/o/4kAiwBcAE8AhQB9ANf/hwCPAH4APgA4AJEASgAtAE4APgCR/4j/lP9x/3X/9f/+/4v/cv9KAC4Ajv/B/xoAKgCKAIcAEQATALb/wf9aAFkAu/+Z/6H/r/+0/3T/j//B/9j/b/9r/0IAlACEAHgAMgAQAMP/uf9PACoAgQCJAE0APAAqAEUAm/+Z/x0AHwCL/4b/1P/p/4IAZQCB/4D/sP+b/4r/tv96AFUATAAUAOP/jf/I/zEAs/+h/6T/mf+r/7D/jf9z/6f/jv9zAIAAUwA9AE0ApP+Y/63/NQDR/0cAh/8aADsAawBjAIoADwBCAHUAZQB2/xQA/v9w/3b/bf99ALP/7//V////CgADAND/o//E/2oAVQBAAF0AcgAgAPb/ewCBAF8Awv/I/3cAPwBr/2MAmf+Z/4L/+/+A/+D/YABiALz/1f+VAHIAgwBfAGkAlQCUABAAAABvAP3/1//d/woAbwCCANn/egBIAJQACgBpANP/zP9YAHMAFQAfAHb/df+IAI8AggBqAHIAdgAGAHD/fv+7/7L/lv+X/43/gf9q/3v/LQBTAF4Auf+i/8r/5f+B/7b/cP/6/3P/kAB3AP7/hQDW/wAA1P92AIIAYgCPAAYA7v9s/20AkACJAKr/rv/Q//H/a/+MAH0AlQCCAPn/BgDM/6f/OQAtAJAALQCBAJAACwCEAHMA9v90AIH/HgCJAAwAeP9vAGsAMABFAPr/h//9/0UAlP+S/6j/5f/W/y0AZgBjAEUAdwCJAH4AfgB1AIv/l/+Y/5j/DQCS/6f/f/+J/5QAjgDy/3gAfAAnAHH/6P9jAHH/v/+JAHMAnv+VAIsAkwCWAEgAOQAnAJUA0/9aAGcAeQBxAIUADQD6/4YAjwAhACsAagCHAIIAdwDA/6H/fP9x/7D/nv+M/37/bv9x/8T/d/+g/zcA+v+B/5n/HQArAOr/z/9tAF4AZwBlAKv/iv/W/1wAOwAsADQA+/9z/7r/DgCA/4f/cf9t/7n/d/9y/3X/fP/X/24ASgBSAOT/NgDq/w8AfgDh/2sAcQDX/9v/NAAVAGwAIQBs/43/uf+3/00Ai/+V/8X/NgBCAHsAhgBz/5T/a/+U/7z/o/+L/wAA5f8zAJUANQBPADAA8//U/8P/kv+g/x0A8//D/3j/cv96/6L/i/98/6L/z//J/4wAVwBiAGkA7P/m/xkAd/+L/zwALAB8/4D/aAB+AOH/3P+C/zwASgCF/8b/eABWAAYAPwCOADAAIQBzAJv/rP9UAJP/gf9r/5X/YgCJ/4b/i//0/woAqv+s/8z/7//g/5X/mP8PABIAAgBGAIoAbwAhAIcAlADy//v/IwBzAIgAWwCRAEYAfv97AHsAVABZAPf/c/8bAPX/dwCCAO//bf+I/2z/fP+7/7H/nf/C////iv8kAFcAjwCOAK3/dwBAAIwAigA6AFoAhwCSAIgAigDb/+X/WQBlAJUAsf+r/8H/z//R/5IAKwAWAIv/iwApAGwAUwCIADwA1f8JAIIAEQCD/0cAfQD//3UAdv9y/43/wP9eAIQACQAwAIYAiwCFAHkASQDa/2z/bf/l/+//j/+T/4f/yv+r/8P/sf9u/4P/sf+T/x8ADgCIAHUAof+F/5z/4P/p/wIAuf8qALn/bv9s/3H/f//R/2AAkP+X/5QATADs/ygAYQAQAKH/HwBmAIkAdwDp/3UAjAAMAE0Am/8PAJb/iQB6AGIAyf93/18Ab/8yAIYAYQBpAGsAUQBGAEoAcv/G/2UALQDk/7j/jABcAMz/MABpAHkAfgCAANL/ZABxAEUA1f8SADYAqv95AI4A0P95/5D/JQB/AOX/4/+IAIUAqP9y/8H/+v/i/zIAegCO/9r/sf/s/wYAzP+e/ykAiwACAJUANQBYAJEAWwCDAIL/iP/E/6v//v90/2EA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dgA3AGwAQQD//3cAMQB7AGv/mP+k/2r/AwB5/6H/QwA5AN//9v9RALP/yf/5/47/BwCT/2kAHgDH/zgAff94/7j/a/95/73/gv+E//j/GwBkAFUABQAPAIUAfABy/33/sf/G/2kAdQAxABgA9v88AIT/gv8yABUA2f/R/+j/cP9MAMf/AAABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQALAAEAAQABAAEAAQABAAEACQABAAEAAQABAAEADwABAAEAAQABAAEADQABAAEAAQABAAEADQABAAEAAQARAAEAAQABAA8AAQABABIAAQABAA8AAQABABIAAQABABEAAQABABAAAQABABAAAQABAAEAEQABAAEAAQAVAAEAAQABABYAAQABAAEAFwABAAEAGgABAAEAGgABAAEAGgABAAEAHQABAAEAHAABAAEAGwABAAEAHgABAAEAHQABABsAAQABABsAAQABAAEAHAABAAEAAQAgAAEAAQABACEAAQABACEAHwABAAEAHwABAAEAHwABAAEAHwABAB8AAQABAB8AAQABAB4AGwABABkAAQABAAEAHQABAAEAAQAeAAEAAQABACEAAQAjAAEAIgABAAEAIgAgAAEAAQAhAB8AAQABACIAAQABACIAAQAjAAEAIwABACEAAQABAAEAIQABAAEAIAABACAAAQABACMAAQABACQAAQABACQAAQAmAAEAJwABAAEAJwABAAEAKQABAAEAKQABAAEALAABAAEALAABAAEALwABAAEAMAABADAAAQAwAAEALgABADAAAQAvAAEAMQABADEAAQABADEALwABAC4AAQABADEAAQABADIAMQABADMAAQAyAAEAMQABADAAMQAvAAEAMQABADAAAQAvAAEAMQABADAAAQAwAAEAMAABADAAAQAyAAEAMgABAAEAMwABADMAAQAzAAEANQABADQAAQA1AAEANQABADcAAQA2AAEANQABADYANQABADUAAQA1AAEANQABAAEANwABAAEAOQABADkAAQA5ADoAOQABADkAAQABADoAAQA8AAEAPAABADwAAQA+AAEAPgABAD4APQABADwAAQA8AAEAAQA9AAEAPwABAD8AQAA/AAEAAQBCAAEAAQBDAAEARQABAEUAAQBFAAEARQABAEUAAQBFAEUARABDAAEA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ewF6AQEAfAEBAHwBewF8AXwBfQF9AX4BfgF/AX8BfwGAAYABgQGBAYEBgAGBAYABgQGAAQEAggEBAIMBgwGCAQEAhAEBAIUBhQGFAYYBhQEBAIUBAQCHAQEAiAGJAYkBiAEBAIgBAQCKAQEAiQEBAIsBAQCKAQEAAQCNAQEAAQCPAZABkAGQAQEAkQGSAZIBkwGTAZQBkwGUAZQBlQGVAZUBlQGVAZUBlQGVAZYBlgGXAZcBmAGYAZkBmQGZAZgBmQGYAZkBmAGYAZcBmAGXAQEAmQEBAJkBAQCZAZoBmQEBAJsBAQCcAZ0BnQGeAZ4BnwGfAaABoAGhAaEBoQGhAaIBogGiAaIBogGiAaIBowGiAaMBogEBAKQBAQClAaUBpgGmAacBpwGoAagBqQGpAakBqQGqAaoBqwGrAaoBqQGqAakBqgGpAaoBqQEBAKsBAQCrAawBrAGsAawBrQGtAa0BrQGuAa4BrgGuAa8BrwGvAa8BsAGwAbABsQGxAbEBsgGyAbIBswGzAbIBsQEBALEBAQCzAQEAtAG1AbUBAQC2AbcBtwG3AbcBtwG3AbYBtQG2AbUBtAEBALYBAQC3AbcBuAG4AbgBtwG2AbcBtgG1AbUBtQG1AbUBAQC3AQEAuAG5AbgBAQC6AQEAugEBALoBuwG6AQEAvAEBALwBAQC9Ab4BvgG+AQEAwAEBAMABvwEBAMEBAQDCAcIBwgHCAcIBwgHDAcMBwwHDAcIBwwHCAQEAxAEBAMUBxQHEAcUBxQHFAcYBxQHGAcYBxwHHAcgBxwHIAccByAHHAcgByAHJAckBAQDLAQEAywEBAMsBAQDNAQEAzgHPAc8BzgEBANABAQDQAdEB0AHRAdEB0gHSAdIB0wHSAQEA1AEBANQBAQDUAQEA1gEBANcB2AHYAdkB2AEBANoBAQDaAdoBAQDcAQEA3QHeAd4B3gEBAOABAQDhAQEA4wEBAOMB4wHiAeEBAQDjAQEA4wEBAOUBAQDlAeUB5QEBAOcBAQDnAQEA6QEBAOkBAQABAOwBAQABAO4B7wHuAe8B7gHvAe4BAQDwAQEA8AHvAe8B7wEBAPEBAQDyAfIB8wHzAfMB8wH0AfQB9QH1AQEA9wEBAPgB+QH4AQEA+gEBAPsB+wH8AfwB/QH9Af0B/QH+Af4B/gH+Af4B/QEBAP0B/gH+Af0B/gH9AfwBAQD+AQEA/gH/Af4BAQAAAgEAAAIBAAICAQADAgEABQIBAAYCBgIFAgUCBAIFAgUCBQIFAgUCBAIBAAQCBQIFAgUCBAIDAgEABQIBAAYCBwIHAgcCBgIFAgYCBgIGAgYCBgIFAgYCBQIFAgUCBQIEAgMCAQAFAgEABQIGAgUCAQAHAgEABwIIAgcCAQAIAgcCCAIHAggCCAIJAgkCCQIKAgoCCwILAgwCDAIBAA4CAQAPAg8CEAIQAhECEQIRAhECEQIRAhICEgITAhMCFAIUAhQCFAIBABUCAQAXAgEAFwIYAhcCAQAZAgEAGgIaAhkCAQAbAgEAGwIcAhwCHQIdAh0CHQIcAhsCHAIbAgEAHQIBAB4CHgIeAh0CAQAfAgEAHwIgAh8CAQAhAgEAIQIBACMCAQAjAiQCIgIBACQCAQAjAgEAJQIBACYCJwInAigCKAIpAigCKQIpAioCKgIrAisCLAIsAi0CLQIuAi4CLwIvAjACMAIxAjECMgIyAjMCMwI0AjQCNQI1AjYCNgI3AjcCOAI4AjkCOQI6AjoCOwI7AgEAPQIBAD4CPwI/AkACQAJBAkECQgJCAkMCQwJEAkQCRQJFAkYCRgJHAkcCSAJIAkkCSQIBAEsCAQBMAk0CTQJOAk4CTwJOAgEAUAIBAFACUQJQAlECUQIBAFMCAQBUAlUCVAJVAlQCVQJVAlYCVgJXAlcCWAJYAlkCWQJaAloCWwJbAlwCXAJdAl0CXgJeAl8CXwJgAmACYQJhAmICYgJjAmMCZAJkAmUCZQJmAmYCZwJnAmgCaAJpAmkCagJqAmsCawIBAG0CAQBtAm4CbQJuAm4CbwJvAnACcAJxAnECcgJyAnMCcwJ0AnQCdQJ1AnYCdgJ3AncCeAJ4AnkCeQJ6AnoCewJ7AnwCfAJ9An0CfgJ+An8CfwKAAoACgQKBAoICggKDAoMChAKEAoUChAIBAIYCAQCGAgEAiAIBAIkCigKKAosCiwKMAowCjQKNAo4CjgKPAo8CkAKQApECkQKSApICkwKTApQClAKVApUClgKWApcClwKYApgCmQKZApoCmgKbApsCnAKcAp0CnQKeAp4CnwKfAqACoAKhAqECogKiAqMCowKkAqQCpQKlAqYCpQIBAKcCAQCnAqgCpwKoAqgCqQKpAqoCqQKqAqoCqwKrAqwCrAKtAq0CrgKuAq8CrwKwArACsQKxArICsgKzArMCtAK0ArUCtAIBALYCAQC2ArcCtwK4ArgCuQK5AroCugK7ArsCvAK8Ar0CvQK+Ar4CvwK/AsACwALBAsECwgLCAsMCwwLEAsMCAQDFAgEAxQLGAsYCxwLHAsgCxwLIAscCyALHAsgCyALJAskCygLJAsoCyQIBAMsCAQDLAswCzALNAs0CzgLOAs8CzgLPAs4CAQDQAgEA0QLSAtEC0gLRAtIC0gLTAtMC1ALUAtUC1QLWAtYC1wLXAtgC2ALZAtkC2gLaAtsC2wLcAtwC3QLdAt4C3QLeAt0C3gLeAt8C3wLgAuAC4QLhAuIC4gLjAuMC5ALkAuUC5QLmAuYC5wLnAugC6ALpAukC6gLqAusC6wLsAuwC7QLtAu4C7gLvAu8CAQDxAgEA8gLzAvMC9AL0AvUC9AIBAPYCAQD2AgEA+AIBAPgC+QL4AvkC+AL5AvkC+gL6AvsC+wL8AvsC/AL7AvwC/AL9Av0C/gL+Av8C/wIAAwADAQMBAwIDAgMDAwMDBAMEAwUDBAMBAAYDAQAGAwcDBgMHAwYDBwMGAwcDBwMIAwgDCQMJAwoDCgMLAwoDAQAMAwEADAMNAw0DDgMNAw4DDQMBAA8DAQAQAxEDEQMSAxIDEwMSAwEAFAMBABQDAQAWAwEAFgMXAxYDFwMXAxgDGAMZAxkDGgMZAxoDGQMaAxkDAQAbAwEAGwMBAB0DAQAeAx8DHwMgAx8DAQAhAwEAIQMiAyEDAQABACQDAQABACUDAQAnAwEAJgMnAyUDJgMmAycDJwMoAygDKQMpAyoDKgMrAysDLAMrAywDKwMBAC0DAQAuAy8DLwMwAzADMQMwAzEDMAMxAzEDMgMyAzMDMwM0AzQDNQM1AzYDNgM3AzcDOAM4AzkDOQM6AzkDAQA7AwEAOwM8AzwDPQM9Az4DPQM+Az0DPgM+Az8DPwNAA0ADQQNBA0IDQgNDA0MDRANEA0UDRQNGA0YDRwNHA0gDSANJA0kDSgNKA0sDSgNLA0sDTANMA00DTQNOA04DTwNPAwEAUQMBAFIDUwNSAwEAVAMBAFQDVQNVA1YDVgMBAFgDAQBYA1kDWANZA1gDWQNYAwEAWgMBAFoDWwNaA1sDWwNcA1wDXQNdA14DXgNfA18DYANgA2EDYQNiA2IDYwNjA2QDZANlA2QDZQNlA2YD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0LIGrdCy0LIGrdCyBq3QstCy0LIYq/Su0LIGrdCyBq3Qsgat0LIGrdCyBq3Qshir9K7Qsgat0LIGrdCyBq3Qshir9K7Qsgat0LKtv+O5rb/jua2/rb+tv62/rb+tv+O5rb+tv+O5rb/jua2/rb+tv62/rb/jua2/rb+tv62/rb+tv62/rb/jua2/47mtv+O5rb+tv62/rb/jua2/47mtv+O5rb/jua2/47mtv+O5rb/jua2/rb+tv62/47mtv/W30butv/W30butv+O5rb+tv62/47mtv+O5rb/1t9G7rb/1t9G7rb/1t9G7rb/1t9G7rb/1t9G7rb/1t9G7rb/jua2/47mtv+O5rb/jua2/47mtv/W30butv/W30butv+O5rb/jua2/47mtv+O5rb+tv62/rb+tv62/47mtv+O5rb+tv+O5rb/jua2/47mtv+O5rb/jua2/47mtv62/47mtv+O5rb+tv62/47mtv62/47mtv+O5rb/jua2/47mtv+O5rb/jua2/47mtv62/47mtv+O5rb/jua2/47mtv/W30butv/W30butv62/rb+tv62/rb/jua2/47mtv4rMisyKzMDGiszAxorMisyKzIrMisyKzMDGisyKzIrMwMaKzIrMisyKzIrMisyKzMDGisyKzIrMisyKzIrMwMaKzMDGisyKzIrMwMaKzMDGiszAxorMwMaKzMDGiszAxorMisyKzIrMwMaKzIrMiszAxorMiszAxorMwMaKzMDGisyKzIrMisyKzMDGiszAxorMwMaKzMDGisyKzIrMisyKzIrMisyKzMDGiszAxorMwMaKzMDGiszAxorM0sSuyIrM0sSuyIrM0sSuyIrMwMaKzMDGisyKzMDGiszAxorMwMaKzIrMwMaKzMDGiszAxorM0sSuyIrM0sSuyIrMwMaKzIrMwMaKzIrMisyKzMDGisyKzIrMiszAxorMwMaKzMDGisyKzMDGiszAxorMwMaKzMDGiszAxorMisyKzMDGisyKzIrMisyKzIrMisyKzIrMisyKzIrMwMaKzMDGiszAxorMwMaKzMDGiszAxorMwMaKzMDGiszAxorMwMaKzMDGisyKzMDGisyKzMDGiszAxorMwMaKzMDGiszAxorMwMaKzIrMisyKzIrMwMaKzIrMwMaKzMDGisxn2WfZZ9ln2Z3TZ9md02fZndNn2Z3TZ9ln2WfZZ9ln2WfZndNn2Z3TZ9md02fZZ9md02fZndNn2Z3TZ9md02fZndNn2WfZZ9ln2WfZZ9ln2WfZZ9md02fZndNn2WfZZ9ln2WfZZ9ln2WfZZ9md02fZndNn2Z3TZ9md02fZZ9ln2WfZZ9ln2WfZZ9md02fZZ9ln2WfZndNn2Z3TZ9md02fZndNn2Z3TZ9ln2WfZndNn2Z3TZ9ln2WfZZ9ln2WfZZ9md02fZndNn2Z3TZ9md02fZndNn2Z3TZ9md02fZndNn2Z3TZ9md02fZndNn2Z3TZ9ln2WfZZ9ln2WfZndNn2Z3TZ9ln2WfZndNn2Z3TZ9md02fZndNn2Z3TZ9md02fZndNn2Z3TZ9md02fZndNn2Z3TZ9md02fZZ9ln2Z3TZ9md02fZZ9md02fZndNn2WfZZ9ln2Z3TZ9mv0YvVZ9mv0YvVZ9md02fZndNn2Z3TZ9ln2WfZndNn2WfZZ9ln2WfZZ9ln2WfZZ9ln2Z3TZ9md02fZZ9md02fZndNn2WfZZ9ln2Z3TZ9md02fZndNn2Z3TZ9md02fZndNn2WfZZ9ln2WfZZ9ln2Z3TZ9ln2WfZZ9ln2WfZZ9ln2WfZZ9ln2Z3TZ9md02fZZ9md02fZndNn2Z3TZ9md02fZZ9md02fZndNn2Z3TZ9ln2WfZZ9ln2WfZZ9ln2WfZndNn2Z3TZ9md02fZZ9ln2Z3TZ9ln2WfZZ9md02fZndNn2WfZZ9md02fZndNn2a/Ri9Vn2a/Ri9Vn2UXmReZF5kXmReZF5nvgReZF5kXmReZF5kXmReZF5kXmReZF5kXmReZF5nvgReZ74EXme+BF5kXme+BF5nvgReZ74EXme+BF5nvgReZF5kXmReZF5kXmReZF5kXmReZF5kXmReZF5kXme+BF5nvgReZF5kXmReZF5kXmReZF5kXmReZF5nvgReZ74EXme+BF5nvgReZ74EXme+BF5kXmReZF5kXmReZF5kXmReZF5kXmReZF5kXmReZF5kXmReZF5kXme+BF5nvgReZ74EXmReZF5kXmReZF5kXmReZF5nvgReZ74EXme+BF5nvgReZF5kXmReZF5nvgReZ74EXme+BF5nvgReZF5kXmReZF5kXme+BF5nvgReZ74EXme+BF5nvgReZF5kXmReZ74EXme+BF5kXmReZF5kXmReZF5kXmReZF5nvgReZ74EXmReZF5nvgReZF5kXme+BF5kXmReZ74EXme+BF5nvgReZF5kXme+BF5nvgReZF5kXme+BF5nvgReZ74EXmReZF5kXme+BF5nvgReZ74EXmReZF5nvgReZ74EXmReZF5kXmReZF5nvgReZF5nvgReZ74EXme+BF5nvgReZF5kXme+BF5nvgReZF5nvgReZ74EXme+BF5nvgReZ74EXmReZF5kXmReZF5kXmReZF5kXmReZ74EXmReZF5kXmReZF5kXmReZF5kXmReZ74EXme+BF5kXme+BF5nvgReZ74EXme+BF5nvgReZ74EXmReZF5kXme+BF5kXme+BF5kXmReZF5kXme+BF5nvgReZF5kXme+BF5nvgReZF5kXmReZ74EXme+BF5kXmReZF5kXme+BF5nvgReZF5kXmReZ74EXme+BF5nvgReZ74EXme+BF5nvgReZF5nvgReZ74EXmReZF5kXmReZF5kXmReZF5kXmReZF5kXmReZF5kXmReZF5kXmReZF5nvgReZ74EXmReZF5nvgReZ74EXmReZF5kXmReZ74EXme+BF5nvgReZF5kXmReZ74EXme+BF5nvgReZ74EXme+BF5o3eaeJF5o3eaeJF5iLzIvMi81jtIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi81jtIvNY7SLzWO0i8yLzIvNY7SLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvNY7SLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvNY7SLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvNY7SLzWO0i81jtIvMi8yLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvNY7SLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzWO0i81jtIvMi8yLzWO0i81jtIvNY7SLzIvMi81jtIvNY7SLzWO0i8yLzIvMi81jtIvNY7SLzIvNY7SLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi81jtIvNY7SLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzWO0i81jtIvNY7SLzWO0i81jtIvMi8yLzIvNY7SLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi81jtIvNY7SLzWO0i81jtIvNY7SLzIvMi8yLzIvNY7SLzWO0i8yLzWO0i81jtIvMi8yLzIvNY7SLzWO0i81jtIvNY7SLzIvMi8yLzWO0i81jtIvNY7SLzWO0i8yLzIvNY7SLzWO0i81jtIvNY7SLzautG7yLzautG7yLzIvMi8yLzIvMi8yLzWO0i81jtIvMi8yLzIvNY7SLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi81jtIvNY7SLzIvMi81jtIvNY7SLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvNY7SLzIvMi8yLzIvMi8yLzWO0i81jtIvMi8yLzWO0i81jtIvNY7SLzWO0i81jtIvNY7SLzIvMi8yLzIvMi8yLzIvMi8yLzIvNY7SLzIvMi8yLzIvMi81jtIvNY7SLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzWO0i81jtIvMi8yLzWO0i81jtIvMi8yLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvNY7SLzWO0i8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvMi8yLzIvNY7SLzWO0i81jtIvMi8yLzWO0i81jtIvMi8yLzWO0i81jtIvMi8yLzIvMi8yLzIvMi8yLzIvMi81jtIvNY7SLzIvMi8yLzWO0i81jtIvMi8yLzWO0i81jtIvNY7SLzWO0i8yLzIvNY7SLzWO0i81jtIvNY7SLz/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////zX6//81+v////////////////////////////////////////////////////////////81+v//Nfr//////////////////zX6//81+v////////////81+v//Nfr///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////81+v//Nfr///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////81+v//Nfr//zX6//81+v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////81+v//Nfr///////////////////////////////////////////////////////////////////////////////////////81+v//Nfr/////////////////////////////////////////////////////////////////////////////Nfr//zX6//////////////////////////////////////////////////81+v//Nfr/////////////////////////////Nfr//zX6////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Nfr//zX6//////////////////81+v//Nfr//zX6//81+v////////////////////////////////////////////////////////////////////////////////////////////81+v//Nfr/////////////////////////////////////////////Nfr//zX6//////////////////81+v//Nfr//////////////////zX6//81+v//Nfr//zX6////////////////////////////////////////Nfr//zX6//81+v//Nfr/////////////Nfr//zX6////////R/gj/P//R/gj/P//Nfr//zX6//////////////////////////////////////////////////81+v//Nfr/////////////////////////////////////////////////////////////////////////////Nfr//zX6/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////zX6//81+v///////zX6//81+v////////////81+v//Nfr//////////////////zX6//81+v//////////////////////////////////////////////////////////////////////////////////////////////////////////////////Nfr//zX6/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////zX6//81+v//////////////////////////////////////////////////////////////////Nfr//zX6//81+v//Nfr//////////////////////////////////////////////////////////////////////////////////zX6//81+v///////////////////////zX6//81+v///////////////////////zX6//81+v///////////////////////////////////////////////////////zX6//81+v////////////////////////////////////////////81+v//Nfr//zX6//81+v//Nfr//zX6////////Nfr//zX6////////Nfr//zX6/////////////0q4SrhKuEq4SrhKuEq4SrgmqmGuYK5grl+uXq5drl2uXK5brlquWaZYplemVqZVplSmUqZRpniddp10nXKdcJ1unVCmT6ZOpkymS6ZKpjWkNKQypDGkMKQupLiIsYiriKSIUJdOl0uXSJeHi4KLfIs7ojmiOKJ2iW+JaYkcoBugGaBhhFmEUISllqKWn5Z0im6KaIpiigqQBpABkP2P55rkmuKa4JpMiEWIPog3iJt+j36DfnaddJ1ynSmCH4IVgrqMtIyvjG6IZ4hgiEWIPog3iGqDYINXg7aEroSlhICafZpFgzyDM4NieFB4P3gueGqEYYRZhFCE5JjhmN6Y3Jj5gO+A5IDWi9GGyobChqCDl4OOg3B9Y31WfR+CFYLZmdeZ1Jnnd9V3w3dcde5+4n4jhRqFEoUKhU2SSZJGkkKSdHxmfFl8S3wThAqEa3pceoN+d35qfsOCw3exd593TIFCiTyJNYmWkZKRjpEfdwx3HnUJdb9+s36ogZ6BlIGJgSWRIZEdkWJ4UHjBcqlykXIvfCF8E3yfeY95fnnMa6drRHcxdzl+LX4hfmByR3Ivcrh8qnydfOeD3oPVg2ByR3Ivcm+Pao9mj3xsWWw2bNR2wXYVcfpwsXuie6RuhW6Kenp60IHGgQeIAIjxctlywXLFcAJ783qBZ1JnI2f9ceRxynEsastlmGVXbzpv6Xvbe1dvOm9iZgx3PHAgcC99In2qcI5wA4H5gKSFnIVUaixqh3Z0duNswWwOW61ayHi3eF5rOWsUa+5533kdfxJ/IHsRe/p87XyxcZdxBHDob9V3w3fJW2xby2WYZX1xY3FyY0Bh/WCDa15rDnr+eUhuKG4JboFiQ2IDYsJ1rnXuashqxGRQeGduSG6zfqd+m35zdF10sH2jffRmxGYeZOVjHG//blRqLGrmWfl253YwZv5lfnlueV55sXuie0Bh/WAfXnt3YmYwZv5le3dpd1Z3vmKBYglo3GdnbkhuH3cMd7hTI1MeZOVjdW+BYihPfFwkXAlz8XL0ZsRm42zBbOZfiXRzdF10QGH9YFFXsXefd1lsNmyxe6J7S1rmWQRw6G+udpp2omp7ag5brVpyY0NRl1CDa15rxGYUWZ90iXQ3Y/tiPHAgcAVq3WmOcHNwV3DDbqRuhW4IX7xeyVtsWwl19HTfdCld01zeVVtV6nXWdc5dfF2NZFZkMGb+ZSld01z6ZMRkkm91b+lRvmKBYtNcNmi5YHRgwkzhS0ta5ln/buFuw25RV9lWXVb6ZMRkbFsOW61axGSNZFZkH14vchZy/XGdX1Rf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0kdlTplN6VFDUZdQ6VFDUZdQvTr3NL06vTq9Or06CD29Or069zT3NPc09zT3NPc0vToOP706vTr3NPc0CD29Ogg9vToIPb069zQIPb06/kN/Qgg9vTrdQA4/3UAOP706vTq9Or06vTr3NPc0vTr3NPc09zT3NPc0vTrdQA4/3UAOP/c0vTq9Or06vTr3NPc0vTq9Ovc0GDj3NAg9vToIPb06CD29OqNGXUUIPb069zT3NL069zT3NL069zT3NL069zT3NL069zS9Ovc0vTr3NL069zQYOPc03UAOP91ADj+9Or06vTr3NPc09zT3NPc0GDj3NAg9vToYOPc0/kN/Qvc0vTr3NPc0GDj3NAg9vToYOPc0GDj3NPc09zT3NH9CvTrdQA4/CD29Ogg9vTr+Q39CCD29Or069zR/Qhg49zTdQA4/9zT3NPc09zT3NL069zT3NPc0CD29Ot1ADj/3NPc0CD29Ovc0vToIPb06vTq9Ogg9vToIPb063UAOP706XUUIPb063UAOP7069zTdQA4/CD29Ogg9vTq9Ovc0vTr+Q39CCD29Ot1ADj+9Or06/kN/Qhg49zR/Qr069zRdRQ4/GDj3NPc0GDj3NN1ADj+jRl1FGDj3NPc0f0LuSNJH/kN/Qr06CD29Ogg9vTr+Q39CGDj3NBg49zT3NA4/9zS9Ovc09zS9Or06f0K9Ot1ADj/3NL06vTr3NPc0vTr3NPc09zT3NAg9vToIPb069zTdQA4/GDj3NP5Df0LdQA4/3UAOP/5Df0IOP/c09zQYOPc09zQIPb069zT3NPc09zQIPb06CD29Ovc09zQYOPc03UAOPw4/9zT3NBg49zQIPb069zT3NPc09zQIPb06GDj3NPc09zT3NBg49zTdQA4/CD29Ot1ADj8IPb06CD29Ovc0CD29Ot1ADj+9Ovc0vTq9Or06Dj/3NH9CvTr3NPc09zT3NL06vTq9Ovc09zS9On9CCD29Ov5Df0L3NPc03UAOP91ADj+9Ovc09zT3NBg49zQIPb06/kN/Qvc09zT3NN1ADj8IPb06/kN/QqNGXUXdQA4/XUX+Q39Cf0LdQA4/MiwyLDIsIzEyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLPc0MiwyLDIsMiwyLDIsMiwyLDIsMiwyLPc0MiwyLDIsGDj3NCMxMiwjMTIs9zQyLCMxMiwjMTIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiz3NCMxMiwjMTIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLBg49zQYOPc0MiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLBg49zQjMTIsIzEyLDIsMiwjMTIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLBg49zQjMTIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwYOPc0IzEyLDIsMiwjMTIsIzEyLCMxMiwyLDIsIzEyLBg49zQjMTIsMiwyLDIsIzEyLBg49zQyLCMxMiwjMTIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsIzEyLCMxMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIs9zQyLDIsMiwYOPc0GDj3NCMxMiwjMTIsIzEyLDIsMiwyLCMxMiwjMTIsMiwyLDIsMiwyLDIsMiwyLDIsGDj3NCMxMiwjMTIsIzEyLCMxMiwyLDIsMiwyLBg49zQjMTIsMiwjMTIsGDj3NDIsMiwyLBg49zQYOPc0IzEyLCMxMiwyLDIsMiwjMTIsIzEyLBg49zQYOPc0MiwyLBg49zQjMTIsCD29Ohg49zT3NCMxMiz3NCMxMiwyLDIsMiwyLDIsMiwjMTIsGDj3NDIsMiwyLCMxMiwjMTIsMiwyLDIsMiwyLDIsMiwyLDIsGDj3NCMxMiwyLDIsIzEyLCMxMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLCMxMiwyLDIsMiwyLPc0MiwYOPc0IzEyLDIs9zQjMTIsIzEyLCMxMiwYOPc0IzEyLCMxMiwyLDIsMiwyLDIsMiwyLDIsMiwyLCMxMiwyLDIsMiwyLDIsIzEyLCMxMiwyLPc0MiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwjMTIsIzEyLDIsMiwjMTIsIzEyLDIsMiwjMTIsMiwyLDIsMiz3NDIsMiwyLDIsMiwyLDIsMiwyLCMxMiwjMTIsMiz3NPc0MiwyLDIsMiwyLDIsMiwyLDIsMiwyLDIsMiwyLCMxMiwYOPc0IzEyLDIsMiwjMTIsGDj3NDIsMiwjMTIsIzEyLPc0MiwyLDIsMiwyLDIsMiwyLDIsIzEyLBg49zQyLDIsMiwjMTIsIzEyLDIsMiwjMTIsGDj3NBg49zQYOPc0Miz3NCMxMiwYOPc0IzEyLCMxMixXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZPSVXGT0lVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZPSVXGT0lVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGT0lVxk9JVcZPSVXGT0lVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxk9JVcZPSVXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZVxlXGVcZVxk9JVcZPSVXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxk9JVcZPSVXGVcZVxlXGVcZVxlXGT0lVxk9JVcZPSVXGT0lVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxk9JVcZPSVXGVcZVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZPSVXGT0lVxk9JVcZPSVXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxk9JVcZPSVXGT0lVxk9JVcZVxlXGVcZVxk9JVcZPSVXGVcZVxkyLD0lVxkyLD0lVxk9JVcZPSVXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxk9JVcZPSVXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZPSVXGT0lVxlXGVcZPSVXGT0lVxlXGVcZVxlXGT0lVxk9JVcZVxlXGVcZVxlXGVcZPSVXGT0lVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxk9JVcZPSVXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZPSVXGT0lVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxk9JVcZPSVXGT0lVxk9JVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZPSVXGT0lVxlXGVcZVxlXGVcZVxlXGVcZPSVXGT0lVxlXGVcZVxlXGVcZVxlXGVcZPSVXGT0lVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZPSVXGT0lVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGVcZVxlXGT0lVxk9JVcZPSVXGT0lVxk9JVcZPSVXGVcZVxk9JVcZPSVXGVcZVxk9JVcZPSVXGVcZVxlXGVcZ////////////AAAAAAAAAAAAAAEBAQEBAQEBAAAAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAABAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQ==", bn = {
	...gn,
	years: 19,
	limbs: 3,
	trunk: .65,
	tipRadius: .00185,
	income: 8.4,
	tropism: .055,
	wander: .22,
	pairs: 3,
	leafArea: .026,
	modulus: 13e9,
	wall: .5,
	lead: .535,
	upkeep: .12,
	sag: .16,
	minCover: .625,
	clear: 1.5,
	spurYears: 8,
	elbowPasses: 1
}, xn = {
	since: vn(bn),
	pairs: bn.pairs,
	kept: 1,
	years: bn.years,
	survival: .6
}, Sn = Math.sqrt(bn.leafArea / 1.3), Cn = () => ({
	...fn(yn),
	elbowPasses: bn.elbowPasses
}), wn = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, Tn = {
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
function En(e) {
	if (e && e !== "auto") return Tn[e];
	let t = typeof matchMedia == "function" && matchMedia("(pointer: coarse)").matches, n = navigator.hardwareConcurrency || 4, r = navigator.deviceMemory ?? 4;
	return t && (n <= 4 || r <= 3) ? Tn.low : t ? Tn.medium : Tn.high;
}
function Dn(e, t = {}) {
	let n = t.mode ?? "showcase", r = wn(), i = En(t.quality), a = Math.max(.1, t.growSeconds ?? 1), o = !1, s = n === "showcase" && t.seed === void 0, c = (e) => {
		let n = {
			...e ? {
				...oe,
				leafSize: Sn
			} : {},
			...t.params
		};
		return e || t.params?.leafDensity === void 0 && (n.leafDensity = (n.leafDensity ?? de.leafDensity) * i.leafScale), n;
	}, l = new hn(e, {
		seed: t.seed ?? (s ? 90517 : 1),
		stored: s ? Cn() : void 0,
		shoots: s ? {
			...xn,
			kept: i.leafScale
		} : void 0,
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
		fineLeaves: i === Tn.high,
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
	return n === "lab" && import("./chunks/panel-Dgwk9d-H.js").then((e) => {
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
export { $t as defaultPalette, de as defaultParams, Dn as mountTree };
