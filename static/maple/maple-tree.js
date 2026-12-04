import { $ as e, A as t, C as n, D as r, E as i, F as a, H as o, I as s, J as c, L as l, M as u, N as d, O as f, P as p, Q as m, R as h, S as g, X as _, Y as v, Z as y, _ as b, _t as x, a as S, b as C, bt as w, c as T, ct as E, d as D, dt as ee, et as O, ft as te, g as k, gt as A, h as ne, ht as j, i as re, j as M, k as ie, l as N, lt as ae, m as oe, mt as se, nt as ce, o as P, ot as le, p as ue, pt as F, q as I, r as L, rt as R, s as z, st as B, t as de, tt as fe, u as V, ut as pe, v as me, vt as he, x as ge, xt as H, y as _e, z as ve } from "./chunks/params-BNOQSklo.js";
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
// node_modules/three/examples/jsm/controls/OrbitControls.js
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
		}, this.stored = n.stored ?? null, this.grower = n.grower ?? Zt, this.palette = {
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
		let e = ne(this.tree, this.params, this.seed);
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
}, hn = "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cQBsAFUAVACHAIQATgD9/4IAMQAZALP/LQCX/4r/EAAQAMf/d/8aAKr/fP/D/9H/2P9PAFsAhQCLAJ//qP8LADwADgAVAH7/4f+w/zYARwA3AIsASQByAIAAPQA7AHr/1//i/4AAWwCDAGAAHQAxAIcAjAAoADcARQCU/5v/YQCCAHcACQBkAF4AVQCKAIsA2/+9/1AA/v9ZAHAAWABVAIkAKgB9AH4AbgCEADwAiADl/00AWgB7AOr/PAAXAIEAIQDZ/0sAdABNAI//qP+FAHUABACAAEMAIADO/4f/5v+B/zQAcgCu/6f/mP8rAIj/uv8NAIcAe/+0/4AAw//Y/5n/CADu/7//lf8wALj/xP+FAEUApv9PADAAgAAuAJL/RwDI/xMAzP97/8j/gP9iAJz/ov+o/4P/yf+F/57/2/93/7n/h/+T/3T/yP/d/4L/sv8QAI3/FgAvAGgAQQCJAFgAaQAJAGQAOgCR/3z/gP+k/37/WAB+AMv/VQA/AIj/fv/R/7b/of+H/8T/iP9HAKr/1/+J/wkA4v/z/5L/sv8NAJv/sP8iAOz/jv/O/4j/0/+F/4D/v//u/5f/ff+E/3T/wP+i/3f/1/98/3b/t/+R/37/p/9yAHwAgwCCAEsAWAB5AHYAwf8/AG4AcQBQAIMAfAB8AIoAQwB3/6z/7f8XAC4AGQB3ACUAw/+W//7/5v8BAIUAwP93AFUANgBoAM//ZgAiAHkAGwAmAOr/DgC2/5f/UACAACIA6P8CAHQAEAA3ACEASQCJAI//FwCw/3n/OACV/4D/p//f/6z/iP/p/0AA+P8kAKD/bQAAAO//gACHAD0AOgDh/3r/d/9XAMH/FQCy/0sAYQB1ALT/TwCKAC8AgwBDAHUAfP+S/0UA4f84AHMAiQBZAGkA1f9GALX/n/95AB8AeP8FAK3/hQBuADAAfABVAEEArv/l/yUAbwCDAGcA+f9qACcAUQBwAGsAEgAEAAIAVQBCAEQAgwBZAGIAfABgAIkADQB//+r/fv96AEkAKQAhAHz/2P+d/9H/4v+m/5X/k/9KAC8ANQB7AO3/BgA+AD8ALADW/3b/qv/v/73/DQBmAGQAUACDAGMA/f9BAF4AYADf/9P/mf9+AMj/MQAFAKj/+P/r/9z/w/+E/1IAmv/t/wQAp/94/7L/cgC1/zMARwAgANT/YwAuAEYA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igCFAOr/QQB5AC0AfAB2AAoA/v8OAH8AgwBAAEwAXgCCAIYASQCL/7D/3f8bAHoAKQDa/1cAKQCFAF8AhwBpAIAAXgBzAIkADQBfAEYAAAABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQAGAAEAAQABAAEAAQAMAAEAAQABAAEADAABAAEAAQABAAsAAQABAAEAAQANAAEAAQAPAAEAAQABAAEAEwABAAEAAQABAAEAFQABAAEAAQAYAAEAAQABAAEAHAABABoAAQABAAEAGwABAAEAGQABAAEAAQABABgAFQABAAEAEwABAAEAAQAVAAEAAQAYAAEAAQABABgAAQABABgAAQABAAEAAQAdAAEAAQABABwAAQABAB4AAQABAAEAHwABAAEAHgABAAEAHgABAAEAHgABAB8AAQABAB8AAQABAAEAHgABAAEAHQABAAEAAQAeABsAAQABAAEAAQAdAAEAAQAdAAEAAQAdAAEAAQAeAAEAAQABAB8AAQABAAEAHwABAAEAHwABAAEAAQAjAAEAAQABAAEAJAABAAEAJgABAAEAAQAlAAEAAQAlAAEAAQAlAAEAJAABAAEAIwABAAEAJgABAAEAAQAmAAEAAQAmAAEAAQAlAAEAAQABACYAAQAmAAEAAQABACcAAQABACYAAQABACYAAQAmAAEAJwABAAEAKAABAAEAKAABACcAAQAoACYAAQABACYAJAABAAEAIwABAAEAJAABACIAIAABAAEAAQAhAAEAAQAiAAEAAQAjAAEAIgABACEAAQAhAAEAIwABACMAAQAkAAEAAQAlAAEAJwABACgAAQABACoAAQABACoAAQABACoAAQAqAAEAAQAsAAEAKgABAAEAKgABAAEALQABAAEALQAsAAEALQAtAAEAAQABAC8ALwABADAAAQAwAAEAMAABADIAAQAxAAEAMQABADMAAQAzADEAAQAwAAEAAQAwAAEAAQAzAAEAAQA0ADIAAQABADMAAQABADMAAQABADMAAQA1AAEAAQA1AAEAAQA4ADgAAQA4ADgAAQABADcAAQA4AAEAOAABADgAAQA4AAEAOgABADoAAQA6AAEAOgA5AAEAOQABADoAOgABADsAAQABADsAAQA6AAEAOQABADoAAQA5AAEAOAABADcAAQA3AAEANwABADgAAQA3AAEAOQABAAEAOwABADsAAQABAD0AAQA8AAEAPAABAAEAPQABAD0AAQA9AAEAPwABAD8AAQA/AAEAQQABAEEAAQBBAAEAQgABAEIAAQBCAEIAAQBCAAEAQQABAAEAQgABAEIAAQBCAAEAQgABAEIAAQABAEMAAQBDAAEAQwABAEMAAQBDAAEAQwABAEIAAQABAEMAAQBCAAEAQgABAEIAAQBEAAEAQwABAAEARAABAEQAQwABAEMAAQBDAAEAQwABAEMAAQBDAAEAQwABAEMAAQBDAAEARABDAAEAQwBBAAEAAQBCAAEAQgABAEQAAQBEAAEARAABAEYAAQBIAAEASAABAEkAAQBLAEoAAQBKAAEASgABAEoASQABAEkARwABAEcAAQBHAEYAAQBGAAEASAABAEgAAQBKAAEASQABAEkAAQBKAEkAAQBJAAEASQBKAEkASgBJAEgAAQBIAAEASgABAEoAAQBKAAEASwABAEsAAQBMAAEASwBLAAEATAABAEwAAQBMAEsAAQBLAAEASwBMAEsAAQBLAEoAAQBLAAEASwBKAEsASgABAEsASgBKAAEATAABAEwAAQBMAAEATQBMAEsASgABAEwAAQBMAEsAAQBNAAEATQABAAEAUAABAFAAAQBRAAEAUQABAFEAUQBRAAEAUwBTAFQAAQBVAFUAAQBXAAEAVwABAFcAAQBZAAEAWQABAFkAWAABAFgAVwABAFcAAQBYAAEAWAABAFoAAQBaAAEAXAABAFwAXAABAFwAAQBcAAEAXQABAF4AXQABAF4AAQBgAAEAYAABAGIAAQBiAAEAYwBjAGMAAQBjAAEAZAABAGYAAQBnAGYAAQBmAGUAZAABAGUAAQBmAAEAaABoAGcAAQBpAGgAaABnAAEAaQBoAAEAagBoAGcAZgABAGYAZQABAGYAZgBlAGUAZQBkAAEAZQBmAGUAZAABAGQAYwABAGMAYgABAGMAYgABAGQAAQBlAGQAAQBkAAEAZAABAGQAAQBkAGMAAQBjAGMAAQBlAAEAZQBkAAEAZABjAGQAZABjAAEAYwABAGMAAQBjAGIAAQBiAGIAAQBjAAEAYwABAGMAAQBlAAEAZQABAGUAAQBnAAEAaAABAGgAAQBpAAEAagBpAAEAaQABAGkAaQBpAGgAAQBpAAEAagBqAGoAagABAGsAbABrAGsAAQBtAG0AbQBsAAEAbgABAG8AAQBxAHAAcABwAHAAcABwAG8AbwBwAHAAcABvAG8AbwBvAAEAcQABAHIAAQByAAEAcwByAAEAdAABAHQAAQB1AHQAAQB0AAEAdAABAHQAdABzAHMAcgBxAHIAcgABAHMAAQB0AAEAdQABAHYAdgB2AHUAAQB3AAEAdwABAHkAeQABAHoAAQB7AAEAewABAHwAewABAHsAAQB7AHoAewABAHsAAQB7AHoAeQB4AAEAeAABAHgAAQB5AAEAeQABAHkAAQB6AHoAewB7AHoAeQABAHoAegB6AHkAeQB5AHoAAQB7AHsAewB7AHgAeQB4AHcAdwB4AAEAeQB5AHkAeQABAHsAewB7AHsAAQB8AHwAAQB+AAEAfwB/AH8AfwABAIAAfwABAH8AAQB/AIAAfwABAIEAAQCCAAEAggCBAAEAgwABAIMAAQCEAAEAhACDAAEAgwABAIQAhACEAIQAhAABAIYAAQCHAAEAiAABAIoAiQABAIkAiACJAAEAiQCJAIkAiQCIAAEAiAABAIgAAQCJAAEAigCKAIkAAQCJAAEAiQABAIoAiQABAIkAAQCKAIoAiQABAIkAAQCKAIoAigCJAAEAigCKAAEAjAABAIwAAQCMAI0AjAABAI4AAQCQAI8AAQCRAAEA+gD6AJQAlACUAJUAlQCVAAEAlwABAJcAAQCYAAEAmQCZAAEAmwCbAJwAnACcAJ0AnACcAJwAAQCdAAEAnwABAKAAoAChAKEAoQChAKIAAQCjAKIAogCiAKIAoQChAKEAoQCgAKAAoACgAAEAoAABAKIAAQCjAKQApAABAKYAAQCnAAEApwCnAAEAqQABAKkAAQCpAAEAqwABAKwAqgCrAKsAqwABAKsAAQCsAKsAAQCrAKwAqwCsAAEArAABAK0AAQCvAK4AAQCuAAEArQCtAKwAqwABAKsAAQCtAAEArwABAK8AAQCwAK8ArwABALAAAQCwALAAsQCxAK4ArwCuAK0ArAABAK4AAQCvAK8ArgABAK4AAQCuAAEAsACwAK8AAQCvAK8AAQCwAK8AsAABALAAsQCxALIAsgCyALEAAQCyALEAAQCxAAEAsQABALIAsgABALQAAQC0AAEAtAC0ALMAsgABABEB/QD9AOsA6wDrALkAuAC4ALgAuQC5ALkAAQC7ALoAAQC8AAEAvAABALwAAQC8ALwAuwC7ALsAuwABALwAvAC8AL0AvQABAL4AvQC8ALsAuwC7ALoAugC6ALkAuQC6ALoAugC6ALoAugC7ALsAuwC7ALwAvAC8ALwAuwC8ALsAAQC9AL4AAQC+AAEAvwC/AL4AAQDAAAEAwAC/AAEAwADBAMAAvwC+AL0AvgC9AAEAvgC+AL4AvgC9AAEAvwABAL8AAQDAAL8AAQDAAMAAAQDBAMAAAQDAAAEAwgDBAAEAwgDCAAEAwwABAMUAAQDFAAEAAQDHAMYAxQABAMUAAQDFAAEAxwABAMgAAQDJAAEAywABAMsAywABAM0AAQDOAAEAzgABANAAAQDQAAEA0QABANIA0ADRANIA0gDTANMA0wDSANEAAQDSANIA0QABANEAAQDRAAEA0gABANMA0gDSAAEA1AABANQAAQDVAAEA1gDXANYA1gDXANcA1wABANgAAQDZAAEA2wABANwAAQDeAAEA3gDfAN8AAQDfAOAA3wDgAAEA4AABAOIAAQDjAOIAAQDkAAEA4gABAOMA4wDjAAEA4wABAJYBdgEyAR8BHwHxAOoA6gDqAOoA6ADoAOkA6QDpAOkA6gDqAOkA6QDqAOkA6ADpAOkA6QABAOsA6wDrAAEA7ADsAO0A7QDtAO4A7wDvAO4A7gDuAAEA8ADwAPEA8QDwAAEA8QDxAAEA8wABAPQA9AD0APQA9QD1APYA9gD2APcA9wD4APgA+AD5APkA+QD5APkA+QD6APoA+gD6APoA+wD7APsA/AD8AAEA/gD+AP8A/wAAAQABAQAAAQEBAQEAAQEAAAH/AP4A/QD+AP8AAQAAAQEBAAEBAAEBAQADAQMBBAEEAQEABgEBAAcBBwEHAQEACQEBAAoBAQAMAQwBDAEBAA4BAQAPAQ8BAQARAQEAEgESAREBEAEBABIBEQEBABMBEwESAQEAFAEUAQEAFgEBABYBFgEXARYBFwEWAQEAFwEYARcBAQAZARkBAQAbAQEAGwEBABsBHAEBABwBAQAeAQEAHQEBAB8BAQAgASABHwEgAR8BHgEdAQEAHQEcAQEAHAEBAB4BAQAfAQEAHwEBAB8BAQAhASABAQAiAQEAIwEjAQEAJQEBACUBJAEBACYBAQAmASMBIgEhASIBIgEhASIBIgEiASIBIgEBACIBIwEBACUBAQAlAQEAJwEmAScBKAEoAQEAJwEmASUBJAEkASUBJQEmASYBAQAnAQEAKAEBACoBAQArASwBLQEsAQEALAEBACwBLQEsAQEALAErASsBAQAtAQEALgEtAS4BLgEvAS8BLwEwATABAQAyAQEAMwEBADMBNAEzATQBNAEzAQEANQEBADYBAQA3AQEANwEBADkBOQEBADsBOwEBAD0BAQA9AQEAPwEBAD8BAQBBAQEAIwIjAiQCJQIlAuUBkwGTAZQBkgGTAZIBgwEBAFABUAFOAU0BAQBOAU4BAQBPAU8BAQBQAU8BAQBRAVEBUQFSAVIBUgFSAVIBUwFTAVQBVAFVAVUBVQFVAVYBVQFWAVYBVwFYAVgBVwEBAFgBWAFZAVkBWgFbAVsBWwFbAVsBXAFcAVwBXQFdAVwBXQFeAV4BXwFfAWABYAFgAV8BAQBgAV8BAQBhAQEAYQEBAGMBYwEBAGQBAQBmAWYBZwFnAWgBaAFoAWgBaAFoAWkBaQFpAWkBaQFpAWoBagFrAWsBAQBtAW0BbgFuAQEAbwFvAW8BbwFvAXABcAFwAXABcQFxAXEBcQFwAXEBcQFxAXEBcQFyAXMBcwF0AXUBdAEBAHYBAQB3AQEAeAEBAHoBegF7AXsBAQB8AQEAfQF9AX0BfQF+AX4BfwF/AYABgAEBAIIBggGCAYEBAQCDAQEAgwGDAYQBhAGFAYUBhgEBAIgBAQCIAYkBiAGIAYgBiQGJAYkBigGLAQEAiwGKAYsBiwGLAYwBiwGMAY0BjAEBAI4BAQCQAQEAkQGQAZEBjwEBAJEBAQCRAZABkQGSAZIBkwGSAZMBkwGUAZQBlQGUAQEAlgGWAZcBlgGXAZYBlgGWAZcBlwEBAJgBmAGXAQEAmAGYAZcBAQCZAZkBmQGZAZoBmgGaAQEAnAGbAQEAnQGdAZ4BnQEBAJ0BAQCfAQEAnwEBAJ8BAQChAQEAoQEBAKMBpAEBAKUBpQEBAKcBpwEBAKgBqAEBAKoBAQCrAaoBAQCsAQEArgEBAK8BAQCvAa8BrwEBALEBAQCxAbIBsgGyAQEAtAGzAbQBswEBALQBswGyAQEAtAEBALUBtgG1AbYBtwG3AbcBAQC4AbkBuAEBALoBAQC6AQEAuwG6AboBugG7AbsBvAG8Ab0BAQC+Ab8BvgEBAL8BAQDBAQEAwgEBAMMBAQDFAQEAxgHGAcYBAQDIAckBAQDJAQEAywEBAMsBAQDNAc0BzQHOAQEA0AEBANEB0QHSAdEBAQDSAdMBAQDVAdUB1QHVAdYB1gHXAdcB2AHYAdgB1wHWAQEA2AHXAdgB1wEBANkBAQDaAQEA2wHcAdwB3QHcAd0B3AEBAN4BAQDfAeAB4AHhAeEB4QEBAOMBAQDlAQEA5gHmAeUB5AEBAOYB5gHnAQEA5AHjAeIBAQDkAeMB4wEBAOQBAQDmAQEA5gHkAeQB5AEBAOYB5QEBAOUBAQDnAQEA6QEBAOkB6AEBAOkBAQDrAQEA6wHrAewB6wEBAO0B7AEBAO4B7QHsAQEA7gHtAQEA7wEBAO8B8AEwAwEAMQMyAzEDKwMsAwADAAPGArUCtAK1AmQCXgJfAiwCLAIsAiwCKwIkAiMCIwIkAiUCCgILAgoCCwILAgwCDAIMAg0CDQINAg0CDgIOAg8CDwIPAg4CAQAPAgEAEQIRAhICEwITAhQCEwIUAhQCEwIBABQCFQIUAgEAFgIWAhcCFgIXAhgCGAIZAhkCGgIaAhoCAQAbAhwCHAIdAh0CHQIdAh4CHwIeAh8CHwIgAiACIQIhAiICIwIBACQCJAIlAiYCAQAnAigCKAIpAikCAQAqAisCKwIrAiwCLQItAgEALQIBAC4CLwIvAi8CLwIwAjECMQIyAjICAQA0AjQCNAI0AjQCAQA2AjYCAQA4AjkCAQA6AgEAPAIBAD0CPgI+AgEAQAIBAEECQQJCAkICQwJDAkQCRAJFAkQCRQJFAkUCRgJGAkYCRgJHAkcCRgJHAkcCRwIBAEkCSAJJAkcCSAJHAkgCSAJIAgEASgIBAEsCSwJMAkwCTQJNAk4CTgIBAE8CUAJQAgEAUgIBAFMCUwJUAlUCVAJVAlYCVQJVAlUCAQBWAlcCVwJXAlcCVwJXAlgCWAJZAlgCWQJZAloCWgJbAlsCXAJcAl0CXQJdAl0CXgJeAl4CXgJeAl4CXgJeAl4CXwJfAmACYAJhAmICYgJjAmMCZAJkAmQCZQJkAmQCZQJkAgEAZgJlAmQCZQJmAgEAZwJnAgEAaQJpAgEAawJrAmwCbAJtAm0CbgIBAG8CAQBxAgEAcQJxAnICcgJzAnMCcQJyAnICcwJzAnICcgIBAHQCdAJ1AnQCAQB2AnYCdwJ3AngCeQIBAHoCegJ7AnwCfAJ8An0CfQJ+An4CfwJ/AoACgAKBAoECggKCAgEAhAKEAoQCAQCGAoYChwKHAocCAQCJAokCigKKAooCiwKLAowCjAKNAo0CjgKOAo8CjwIBAJECAQCSApICkgKTApQClAKVApUClgKWApYClwKXApgCmQKZApoCmgKaAgEAnAIBAJwCnQKdAp0CngKfAp8CoAKgAqECoQKiAqICAQCjAgEAowKiAqMCowKjAqQCpAKlAqUCpgKmAgEAqAKoAgEAqgKqAqoCpwKoAqgCqAKpAqkCqQKqAqoCqwKsAqwCAQABAK8CAQCwArECsQKyArICsQIBALMCAQC0ArQCtQK2ArYCtgK2ArcCtgK2ArcCtwK4ArgCuQK5AroCugIBALsCvAK9AgEAvgIBAMACwAIBAMECAQDDAsMCAQDFAsQCAQDGAsYCxgLGAsYCxgIBAMgCAQDIAgEAygIBAMoCAQDMAssCzALMAswCAQDOAs4CzgIBANACAQDQAgEA0gIBANMC0gIBANQCAQDVAgEA1wIBANkCAQDaAtoC2wLbAtwC2wIBAN0C3QLcAgEA3gLdAt0C3gLdAt4CAQDeAt0CAQDfAgEA3wIBAOECAQDiAuIC4wLiAuMC5AIBAOUC5gLmAgEA6AIBAOoCAQDrAgEA7QIBAO4C7wLwAvAC8ALwAgEA8QIBAPMC8wIBAPUC9QIBAPcC9gL3AvcC9wL2AvcC9gL2AvcC+AL4AvkC+QL5AvkCAQD7AgEA/QIBAP4C/QIBAP8C/wL/AgEAAQMAAwEAAAMBAAIDAQMBAAIDAQACAwIDAQMCAwIDAwMDAwQDBQMFAwUDBgMGAwEABwMIAwcDCAMHAwgDBwMIAwgDCAMJAwoDAQAKAwEADAMBAAwDAQAOAwEAEAMBABEDEQMSAxMDEgMSAxMDEgMBABQDFAMUAwEAFgMBABcDGAMYAxkDGgMZAxkDGQMaAxoDGQMBABsDGgMbAxsDGwMcAx0DHQMeAx0DHgMeAx8DHgMfAyADIAMgAyEDIQMhAyIDAQAjAyMDAQAlAyUDJgMmAycDJwMoAygDKAMBACoDAQAsAwEALQMBAC8DAQAwAzADMQMxAzIDMgMzAzMDNAMzAzIDMwMyAzMDNAM0AzUDNQM2AzcDNwM3AzgDOAM5AzkDAQA7AzsDOwMBAD0DPAM8Az0DPQM+Az8DPwM/Az8DPgM+Az8DPwNAAwEAQgMBAEMDAQBEAwEARgMBAEcDAQBIA0kDSQNJA0kDAQBLA0sDAQBNAwEATwMBAFADAQBSAwEAUgMBAFQDAQBUA1MDVANUA1UDVQNUA1UDVgNWAwEAVwMBAFkDAQBaA1oDAQBcA1oDWQNZAwEAWwNaA1sDWgMBAFoDWQNZA1gDWQMBAFkDWgNaA1oDAQBcA1wDAQBeAwEAXwNgA2ADXwNfA2ADXwMBAGEDAQBiAwEAZANkA2MDAQBlA2UDZgNlA2UDZQMBAGcDAQBpAwEAagNqAwEAbAMBAFcFVwVVBT4FPAU9BSwFKQUqBSMFHwUgBRUFFAUHBQYFBwUGBQcFCAXnBNME1ATVBNUE1gTXBNQE1QTSBNME1AS1BKUEpgSnBJ4EnwSfBKAEngSPBJAEggRkBEsENwQ4BDcENwQ4BCME/AP6A/oD2APNA80DpwOnAwEAqQMBAKoDqwOsA6wDrAOsA6wDrAOtA60DrgOtA60DrgOuA68DsAOwA7EDsQOyA7MDswOpA6oDqwOrA6sDrAOsA60DrQOuA68DrwOwA7EDsQOyA7IDswOzA7QDtAO1A7UDtgO3A7cDuAO4A7kDugO6A7oDugO7A7wDAQC9AwEAvwO+AwEAwAO/A8ADAQDCAwEAwwPEA8QDxAPFA8UDxgPFA8QDxQPGA8YDxwPGAwEAyAPJA8kDygPLA8sDywPMA8wDzQPNA84DAQDPA9AD0QPRA9ID0gPTA9QD0wPTA9QD1APVA9YD1gPWA9cD2APYA9cD2APYA9kD2gPaA9sD3APcA90D3QPdA94D3gPfA94D3wPfA+AD4APgA+ED4QPhA+ID4wPjA+MD5APkA+UD5QPmA+YD5gPnA+cD6APoA+kD6QPqA+oD6gPrA+sD7APsA+0D7QPuA+4D7gPuA+8D7wPwA/AD8QPxA/ID8wMBAPQD9QP2A/YD9wP4A/gD+QP4A/kD+QP6A/oD+wMBAP0DAQD+A/8DAAQABAEEAQQCBAIEAwQDBAQEBAQFBAUEBgQGBAcECAQIBAkECQQJBAoECgQLBAwEDAQMBA0EDgQOBA8EDwQPBAEAEQQBABIEEwQTBBMEEwQUBBQEFAQVBBUEFQQWBBYEFgQBABgEAQAZBBoEGgQbBBoEGwQaBAEAHAQBAB0EHgQeBB8EHwQgBCAEIQQhBCIEIgQBACQEJAQlBCUEJQQjBCQEJQQlBCYEJgQnBCcEKAQoBCkEKQQBACsEAQAsBC0ELQQuBC8ELwQwBDAEMQQyBDIEMwQzBDMENAQ0BDUENQQ2BDcENwQBADkEAQA6BAEAPAQ8BD0EPQQ+BD8EPwRABEAEQQRBBEEEAQBDBAEAQwREBEQERQRFBAEARwQBAEgESQRJBAEASwRLBAEATQQBAE4ETwRQBFAEUQRQBFEEUgRSBFMEVARUBFUEVgQBAFYEAQBYBFcEAQBZBFkEWgRaBFsEWwRbBFwEXQRdBF4EXgRfBF8EYARhBAEAYgRjBGMEZARjBGQEZARlBGUEZgQBAGcEaARpBGkEagRrBGsEAQBtBG0EbgRuBG8EcARwBHEEcQRyBHMEcwR0BHQEdQR2BHYEdwR3BHgEeAR4BHkEeQR6BHoEewR8BAEAfQR+BH4EfwR/BIAEgASBBIIEggSDBIMEhASEBIUEhQSGBIYEhgSHBIcEiASJBIkEigSKBIsEiwSLBIwEjASNBI4EjgSPBI8EkASQBJAEkQSRBJIEkgSTBJMElASUBJUElQSWBJcElwSYBJgEmQSZBJoEmgSbBJsEnAScBJ0EngSeBJ4EAQCgBKAEoQShBAEAowSjBKMEpASkBKQEpQSmBKYEpwSoBAEAqASpBKoEAQCrBAEArQSsBK0ErAStBK0ErgSuBK8EsASwBLEEsQSwBAEAsgSyBLMEswQBALUEtAS1BLUEtgS2BLcEtwS4BLgEuAS5BLkEugS6BLsEuwQBAL0EAQC/BL8EvwTABMEEwQTBBMIEwQTCBMIEwwTDBAEAxQTFBMYExwTHBMcEAQDJBMkEygTKBMsEywTMBMwEzQTNBM4EzQQBAM8EzwTQBM8EAQDRBAEA0wQBANQE1QTVBNYE1gTXBNcE2ATYBNkE2gTaBNsE2wTcBNwE3QTdBN4E3gTfBN8E4ATgBOEE4gTiBOIE4wTkBOME5ATkBOUE5gTmBOcE6AToBOgE6QTqBAEA6wTrBOwE7ATsBOwE7ATtBO0E7gTvBO8E8ATwBPEE8QTyBPIE8wTzBPQE9AT1BPUE9gT2BPcE9wT3BPgE+AQBAPoE+gT7BPsE/AT8BPwE/QT8BP0E/QT+BP4E/wT/BP8EAAUABQEAAgUCBQMFAwUEBQUFBQUBAAcFBwUBAAkFCgUBAAsFDAUNBQ0FDgUPBQEAEAUQBREFEQUSBRIFEwUTBRQFFAUVBRYFFgUVBRYFFwUBABgFGQUZBRoFGwUbBRsFGwUBAB0FHQUeBR4FHwUgBSAFIQUiBSIFIwUjBSQFJQUBACYFJwUnBSgFKAUpBSkFKQUpBSoFKQUqBSsFKwUsBS0FLQUBAC8FLwUwBTAFMQUxBTIFMgUzBTQFNAU1BTUFNgU2BQEAOAUBADoFAQA7BQEAPQUBAD8FAQA/BUAFQQVBBUIFQgVCBUMFRAVEBUUFRQVGBUYFRwVHBUgFSAVIBUkFSQVKBUoFSwUBAEwFTQVOBQEATwUBAFEFAQBSBVIFUwUBAFUFAQBWBVcFVwVYBVgFVwUBAFkFAQBaBVoFWwVbBVsFAQBdBQEAXgVeBV4FXwVeBV8FXwVgBWAFYQVhBWIFYgVjBWQFAQBlBWYFZgVmBWcFZwVoBWkFaQVpBWkFAQBrBWsFAQBtBW0FbgVuBW8FbwVwBXAFcQVxBXIFcwVzBXQFdAV1BXQFdQV2BQEAdwV4BXgFeQV4BXkFeQV6BXoFewV7BQEAfQV9BX0FAQB/BQEAgAWABQEAggUBAIQFAQCFBYUFhgWGBQEAiAUBAIkFigWKBYoFiwWLBYwFjAWMBY0FjgWOBY8FjwWQBY8FkAWRBQEAkQWSBZMFkgWTBZIFAQCUBQEAlgUBAJYFlgWWBZcFmAWYBZkFmQWYBZkFmQWaBZoFmwWbBZwFAQCdBQEAnwUBAKEFAQChBQEAowUBAKMFAQClBaQFpQWlBaQFowUBAKUFAQCmBaYFAQCoBQEAqAWpBaoFqgUBAKsFAQCtBQEArwUBALAFsQWxBbIFsgWzBbMFswWzBbMFAQC1BbUFtgW2BbcFtwW3BbgFuAW5BbkFugW6BboFuwW7BQEAvQW8Bb0FvQW8BbsFvAW9BbwFvQW9Bb0FAQC/Bb8FwAXBBcEFwQXCBcIFAQDEBcQFAQDGBQEAxwXIBcgFAQDKBQEAzAUBAM0FzgXOBc8F0AXPBdAF0AXQBQEA0gUBANIF0wXSBQEA1AXUBdQFAQDWBQEA2AUBANkFAQDbBdsF3AXcBd0F3QXdBd4F3gXeBd8F3gXfBd8F4AXfBeAF4AXhBeEF4QXiBeMF4wXkBeQF5QXlBeYF5gXmBecF6AXoBekF6QXqBeoF6gXqBeoF6wXrBewF7AXtBe0FAQDvBQEA8AXxBfAF8QXwBQEA8gUBAPQFAQD1BfUF9gUBAPgF+AX4BfgF+QX5BfoF+wX7BfwF/QX9BQEA/wUBAAAGAQYBBgIGAQYBAAMGAQAEBgQGBAYFBgQGAwYEBgQGBQYFBgYGBwYHBggGCQYJBgoGCgYLBgwGDAYMBg0GDQYOBg4GDwYPBg8GEAYRBgEAEgYTBhMGEwYUBhUGFQYVBhUGFgYWBhcGFwYXBhgGGQYBABkGGgYaBhsGGwYcBhwGHQYdBh0GAQAfBgEAHwYgBgEAIgYBACIGAQAkBiEGIgYhBgEAIwYjBiQGJAYkBiUGJQYmBiYGJwYnBigGKAYoBigGAQAqBisGAQAsBiwGLQYsBgEALgYBAC4GAQAwBjAGAQAyBjIGMwY0BjQGNQY2BjYGNwY3BjgGOQY5BgEAOwY7BjwGPAY9Bj0GPgY+Bj8GQAY/BkAGQAZABgEAQgZCBkMGQwZEBkQGRQZFBkYGRgYBAEgGAQBJBkoGSgZLBkwGTAZNBk0GTgZOBk4GTwZQBlAGUAZQBlEGUQZRBlIGUgZTBlMGUwZUBlMGVAZUBlQGVAZVBlUGVgZWBlcGVwZYBlgGWQZZBloGWgZbBlsGXAZdBl0GXgZeBl4GXwZeBl8GXgYBAGAGXwZgBl8GYAZhBgEAYgZjBmMGAQBlBmUGAQBnBmcGaAZoBmkGaQZqBmoGawZrBmwGAQBuBgEAbwZwBnAGcQZxBgEAcwYBAHQGAQB2BnYGdwZ4BngGeQZ5BnoGegZ7BnsGfAZ9Bn0GfgZ+Bn8GgAaABoEGgQaCBoIGAQCEBoQGhQaGBoYGhwaIBogGiQaJBooGigaLBowGjAaNBowGjAYBAI4GAQCQBgEAkQaSBpIGkwaTBpMGlAaUBpQGlQaWBpYGlgaXBpcGmAaZBgEAmgabBpwGAQCdBp0GnQaeBp4GngaeBgEAoAYBAKAGAQCiBgEApAYBAKQGpQakBqUGpAYBAKYGAQClBqYGpwanBqcGqAaoBqkGqQapBqoGqwarBqwGrAatBq0GrgauBq4GrwavBq8GAQCxBgEAsQYBALMGAQC0BrQGtQa1BrYGtgYBALgGAQC5BrkGAQC7BgEAvQYBAAEAvga5BroGuAa5BrgGtwa4BrgGuQa4BrkGuQa6BrgGuAa4BrgGtga3BrQGAQC2BrUGAQC3BgEAuAYBALoGAQC7BgEAvQYBAL4Gvwa+Br8GwAbABsEGwQbBBgEAwwYBAMQGxAYBAMYGAQDHBscGyAbIBskGyQbKBsoGywbLBswGywYBAM0GAQDOBs4GzwbOBgEA0AYBANEGAQDTBgEA1AYBANYG1QbWBtcG1wbXBtcG0gYBANQGAQDRBjkKOQo6CjYKNwo3CjIKMwozCjQKNAo1CjUKNgo3CjcKOAo4CjgKOQo6CjoKOwo7CjwKPAo9CjAKMAomCiYKJgohChsKGwoRChIKEAoRCg8KxwnHCa8Jngl4CWMJYglbCVwJSQk3CSoJIwkVCQEJ/Aj4COcI5AjZCDIIFggWCAYIBggCCAMI+AfzB/QH8AfuB+8Hywe7B7oHmQeVB5QHkweNB4cHgweEB28HcAdxB3EHcQdyB3IHcwdzB3QHdAd1B3UHdgd3B3YHdwd3B3UHbwdwB3AHcQdwB3AHcAdwB3EHbwdvB28HcAdQB1EHUQdSB1EHUgdQB1AHUQdSB1IHUAdQB1EHUQdSB08HTwdQBzIHMgczBzEHLgctBy4HLgcvBy4HLgcuBy8HLwctBy4HLgcuBy8HLwcuBwEAMAcvBzAHMAcxBzEHMgczBzMHNAczBzQHMgcxBzIHMQcyBzMHMwc0BzUHKwcrBywHLActBy0HLgcuBy8HMAcwBzEHMgcyBzIHMwc0BzQHMwc0BzMHMgczBzQHNAc1BzUHNgc2BzYHNgc3BzcHOAc4BzkHOAc5BzoHOgc6BzoHOgc7BzsHOwc5BzoHOwc7BzsHOwc8BzsHPAc8BzsHAQA9BwEAPwc/B0AHQAdBB0EHQQdCB0EHAQBDBwEARAdFB0YHRgcBAEgHRwdIB0MHRAdEB0UHRQdGB0cHRwdIB0gHSAdJB0kHSQdKB0oHSwdMB0wHTQdNB04HTgdPB08HUAdRB1EHUgdTB1MHAQBVBwEAVgcBAFgHAQBaBwEAWwdcB10HXQddB14HXgdfB18HYAdgB18HYAdhB2EHYgdiB2MHYwdjB2QHYQdiB18HXwdgB2EHYAdgB2AHYQdhB2IHYgdjB2MHZAdjB2QHZQdjB2QHZAdkB2UHZAdlB2UHZgdmB2cHaAdoB2gHAQBqB2oHawdqB2sHZgdnB2cHaAdoB2kHaAdpB2gHaAdpB2oHagdrB2wHbAdtB20HbQdsB20HbQduB20HbgduB24HbwdvB3AHcAdxB3EHcgdvB28HbwdsB20HbgduB28HcAdwB3EHcgdxBwEAcwcBAG8HbQduB2kHagdrBwEAagdqB2sHbAdsB20HbQduB20HbgduB28HcAdvB24HbgdvB3AHbgdvB24HbwdrB2wHaAdpB2cHaAdnB2gHaAdpB2oHAQBrB2sHAQBtBwEAbwcBAHAHcAcBAHIHAQBzB3QHdAd1B3MHcgdzB3QHdAcBAHYHdgd3B3YHcQdyBwEAdAcBAHUHdgdzBwEAdQd1B3YHAQB3B3cHAQB5B3kHegd6BwEAfAcBAH4HAQB/B4AHgAeAB4EHfweAB4AHgQeCB4IHgweDB4QHgweDB4QHhAcBAIYHhgeHB4cHhQeGB4YHhweHB4gHiAeJB4gHiQeHB4QHhQeFB4UHAQCHB4cHiAeIB4kHigeKB4sHigeLB4sHiweMB4wHjQeNB44HjwePB5AHkAePB5AHkAeRB5EHkgeSB5IHkweTB5QHlAeVB5UHlgeXB5cHlwcBAJkHAQCbBwEAnAecBwEAngeeB54HAQCgBwEAoQcBAKMHAQClBwEApgenB6gHqAepB6oHpQelB6UHAQCnBwEApweoB6gHqAcBAKoHqgeqB6sHqgerB6oHqwerB6sHrAesBwEArgcBALAHAQCxB7IHsgcBALMHAQC1BwEAtgcBALgHtQcBALcHtwe4B7kHuQe6B7sHuwe8B70HvQe+B78HvwfAB8AHwAfBB8IHwgfDB8MHxAfEB8UHxgfGB8cHyAfFB8UHxQcBAMcHAQDIBwEAygcBAMsHywcBAM0HAQDPBwEA0AfRBwEA0gfTB9MH0QfSB9EH0QfQB9EHxwfIB8gHyQfKB8oHywfKB8sHygfLB8QHAQDGB8cHxwfIB8kHxgfHB8cHyAfJBwEAxwfIB8gHyQfJB8oHygfKBwEAzAfLBwEAzQfNB84HzgcBANAHzwfQB9AH0AfPB9AH0AfRB9EH0gfQB9AH0QfSB9EH0gfSB9IH0wfOB84HzwfPB8sHywfMB8wHzQfKB8sHywfMB8wHzQfMB80HzAfJB8oHywfLB8wHzAcBAM4HzgfPB88HzQfOB84HzgfPB9AH0AfRB9EH0gfSB9MH0wfUB9QH1QfVB9YH1QfVB9UH1QfWB9YH1gfXB9cH2AfWB9cH1wfYB9kH2QfZB9kH2gfaB9sH3AfbB9wH3AfdB90H3gfeB98H3wffB+AH4AfhB+IH4gfjB+EH4gfjB+MH5AfjB+IH4wfjB+QH4wfkB+QH5QflB+UHAQDnB+YHAQDoB+gH6QfqB+oH6wfrB+sH7AfsB+0H7QfuB+4H7wfwB/AH8QfxB/IH8gfzB/IH8wfyB/IHAQD0BwEA9Qf2B/cHAQD4B/kH+Qf6B/kH+gf6BwEA/AcBAPwH/Qf+B/4HAQAACAAIAQACCAEAAAgBCAEIAggCCAMIBAgECAUIBQgFCAYIBwgHCAgICQgJCAoICQgKCAoICggBAAwIDAgMCA0IDQgOCA4IDwgQCBAIEAgRCA8IEAgQCA0IDQgOCA8ICggLCAQIBQgFCAUIBAgBAAYIAQAHCAEACQgBAAsIAQAICAEACggJCAkICQgKCAgIBAgFCAUIBggGCAYIBwgICAgICQgJCAkICggLCAsICwgMCAwIDQgNCA4IDAgNCAsICggKCAsIBwgICAcICAgICAkICQgKCAsICggKCAsICwgMCA0IDQgOCA4IDggPCA8IEAgOCA8IDwgQCBAIEQgSCBIIEwgTCBQIFQgVCBYIFggXCBcIGAgYCBkIGggaCBsIHAgbCBsIHAgcCB0IHQgcCB0IHQgeCB4IHwggCAEAIQgiCCMIIwgkCCQIAQAmCCYIJwgBACkIAQAqCCoIKwgqCCsIKAgpCCkIAQArCCwIAQAtCC4ILgguCC8ILwgwCDAIAQAyCAEANAgBADUIAQA3CDgIAQA5CAEAOwg5CDoIOwg7CDwIPAg9CD0IAQA/CD8IAQBBCEAIAQBCCAEARAgBAEUIRghFCEYIRQhGCEYIRwhICEcISAhICEgISAhJCEkISghKCEsISwhMCEoISQhECEUIRQhGCEYIQQhBCEAIQAhACEEIQQg/CEAIPgg/CD0IPgg/CD8IPQg+CD4IPwhACDsIPAg8CD0IPgg9CD4IPgg/CEAIQAgBAEIIQghDCEMIQwhECEQIRQhGCEYIRghHCEcIAQBJCAEASghLCEsIAQBNCAEATghPCFAIUAgBAFIIUQhSCFIIUghSCFMIUwhUCFQIVAhVCFYIAQBWCFcIVghXCFcIWAhYCFkIWQhaCFgIWQhZCAEAWwhZCFkIAQBbCAEAXQgBAFkIWghYCFkIWghaCFsIWwgBAF0IXQheCF4IXwhgCGAIYQhiCGAIXwhgCGEIXwhgCGAIYQhiCF8IYAhhCGAIYQhhCGIIYwhjCGQIZAhkCAEAZggBAGcIZwhoCGgIaQhpCGoIaghqCGsIaghrCGwIawgBAG0IbAgBAG4IbQhuCG8IAQBuCG8IbwhvCHAIbQgBAG8IAQBuCG8IcAhuCG8IbggBAHAIbwhwCHAIcAhxCG0IbghuCG8IbAhtCGwIbQhuCG0IbghuCG8IbwhwCG8IcAhxCHEIcghyCHMIcQhxCHIIcghzCHMIcwgBAHUIAQB2CHcIdwh4CHgIeQh5CHkIegh6CHsIewh8CHwIfQh9CHwIfAh9CHwIfQh4CHkIeAh5CHoIeAh5CHoIegh7CHkIeQh5CHkIAQB7CAEAfAh9CHkIAQB7CAEAfAh5CHgIAQB6CHoIeggBAHwIAQB9CAEAfwgBAIEIAQCCCIIIAQCECAEAhQiFCAEAhwgBAIgIAQCKCAEAiwiMCIcIfwh/CHsIegh6CHsIAQB9CAEAfQgBAH8IAQCACIAIgQiBCIIIggiBCIIIggiDCIIIgwh0CAEAdgh3CAEAdwh4CHYIdggBAHgIAQB5CHoIdAh0CAEAdggBAHcIeAh3CAEAeQgBAHsIAQB7CHwIfAh9CH0Ifgh/CH8IgAh/CIAIfwgBAIEIgQiBCIIIgwiDCIMIAQCFCAEAgwiECIUIhAiFCIYIhAiFCIQIAQCGCIYIhwiICIgIiQiJCIoIigiKCIsIigiKCIQIhQiECIUIhgiGCIcIiAiHCIcIhgiHCIYIhwiGCIcIhQh8CAEAfgh/CAEAgAiACIEIgAiBCAEAgwgBAIQIhQiFCIYIhQiGCIcIAQCGCIYIAQCICAEAgAiBCIAIgQh+CH8IgAiACIEIgQiACIEIgAiBCIAIgQiACIAIfgh/CH8Ifgh+CH8IfQh+CH4IfAh6CHoIewh2CHcIeAh2CHcIdwh4CHgIeQh1CHYIdgh2CHYIdwh0CHUIdAh1CHIIcghyCHMIcghzCHIIcQgBAHMIcwh0CHQIdQh0CHUIdggBAHcIeAh4CHkIeAhzCHEIcghxCHIIcwhwCHAIcQhxCAEAcwgBAHMIAQB1CHQIdQh2CHUIAQB3CAEAdQh2CHYIdQh0CHUIdQh2CHQIdQh2CHYIdwh3CHgIeQh5CHoIeAh5CHkIeAh5CHkIegh6CHsIfAh8CH0IfQh+CH4Ifwh+CH8IfwgBAIEIgAgBAIIIAQCCCIMIggiDCIEIfwh/CH8IgAh8CH0Ifgh+CH8IfwgBAIEIgQiBCIIIggiBCIIIggiDCIEIggiDCIMIgwgBAIUIgwiECIMIgwiDCIQIgQiBCIIIggiDCIIIggiDCIMIhAiFCIUIhgiGCIcIiAiICIkIiQiKCIoIiAiJCIcIiAiJCIcIiAiICIkIiAiJCIkIigiKCIsIjAiMCAEAjggBAI8IAQCRCAEAkQiSCJIIAQCUCJUIAQCVCAEAlwiVCJMIlAiUCJUIlAiVCJUIlQiWCJYIlwiWCJYIlwiWCJcIlwiYCJYIlwiUCJUIlQiWCJcIlgiWCJcIlwiYCJgImAiXCJgIlwiSCJMIlAiTCJQIlQiRCJIIkAiRCI8IkAiJCIoIiAiJCIkIigiLCIsIjAiMCI0IjgiKCIoIiwiMCIUIhgiECIUIhQiGCIYIhwiICIgIiQiICIkIiQiKCIoIiwiKCIsIiwiLCAEAjQgBAI8IjwiQCJAIkQiQCI4IjQiOCI0IjgiOCI8IjwiPCAEAkQiRCAEAkwiTCJQIlAiVCJYIlAiVCJYIlgiXCJcImAiZCJkImgiYCJkImgiaCJoImwiaCJcImAiYCJgIAQCaCJkImgiaCJcImAiWCJcIlQiWCJQIlQiVCJYIkgiTCJMIkgiSCAEAlAiVCAEAlgiXCJgIlwiWCJcImAiXCJgImAiZCJkImgiZCJkIAQCbCJsInAidCJ0IngieCJ8IoAigCKEIogigCKEIogiiCKIIowiiCKEIogiiCKMIowiiCKMIpAikCKUIpQimCKUIpAilCKIIogiiCAEApAgBAKUIpgimCKUIpQgBAKcIpQimCKUIpgilCAEApwgBAKkIAQCqCKsIqwisCKwIrQitCAEArwiuCK8IrwivCAEAsQgBALIIswizCLQItAi1CLUItgi1CAEAtwgBALgIuAi5CLkIugi5CLoIugi7CLkIuQi6CLoIuwi8CLwIvQi+CL4Ivwi/CMAIvwjACL8IwAi/CMAIwAjBCMIIwgjDCMMIAQDFCMYIAQDHCMgIxwjICAEAyQgBAMoIAQDMCAEAzAgBAM4IzgjOCM8IzwjPCNAIzQjLCMwIzQjNCM4IzwjOCM8I0AjPCNAIzwjPCAEA0QgBANMIAQDUCNUI1gjWCNcI1wjXCNcI2AjYCNgI2QjYCNkI2QjaCNoI2gjbCNsI3AjcCNwI3QjdCN4I3wjfCOAI4AjhCOAI4QjiCOII4gjjCOMI5AjlCOQI5QjmCOMI5AjjCAEA5QgBAOcIAQDoCOgI6QjoCAEA6ggBAOwIAQDtCO4I7gjvCO8I7wjwCO8IAQDxCAEA8gjyCPMI9AjzCPIIAQD0CPQIAQD2CAEA9ggBAPgI9wj4CPgI+Qj5CPoI+gj7CPkI+gj6CPsI/Aj7CAEA/Qj+CAEA/gj/CAAJAAkACQEAAgkBAAMJAwkBAAUJAQAFCQYJBgkHCQgJBwkBAAkJAQAJCQEACwkKCQsJCwkLCQwJDQkDCQQJBQkECQUJBQnSD9MP1A8BAMoPuA+5D64PpA+jD5IPkw+PD4sPhg+BD3gPeQ94D3gPdg92D3UPdg9IDzkPLQ8WDxUPFg8XD/oO2g7ZDtkOvA6rDqwOmw6IDngOeQ5KDkcORw5HDkAOQQ45DigO4g3jDd8Nyw3EDZ4Nlw10DXENSw00DTQNJw0kDQ4NBw39DPkM8wzwDO4M7wzuDO4M7wzvDPAM7QzuDO4M7wzmDNcMzwzQDMYMxwzEDMUMvwy/DMAMvwzADLkMowyiDJEMkAxXDFgMIQwiDCIMIwwBACUMAQAmDCcMJwwoDCgMKQwqDCkMIwwfDB8MIAwhDB4MHQwBAB8MHwwgDB8MIAz2C+0LsguyC7ILrQuiC6ILnwugC6ALoAugC6ELnwuWC5YLhgtyCzMLNAsyCzILMwsBACALHgsfCyALEgsTCw8L9grWCtcKswq0CqgKqAqfCoQKfApmClUKLQouCi4KDwoPCgwKBwrpCd8J1Am/Cb4Jvgm/Cb8JwAnACb0Jvgm/Cb8JwAnACcEJwQnCCb8JwAnACboJuwm7CbwJvAm9Cb4Jvgm5CbcJuAm4CbkJugm5CboJugm1CbIJswmzCbQJsgmyCbMJswkBALUJsQkBALMJtAmzCbQJsAmxCa4JrgmsCa0JogmiCaMJpAmhCaAJoQmiCaIJowmiCaMJnwmfCaAJoAmgCaEJogmiCaMJpAmiCaMJnQmeCZ4JngmfCaAJnwmgCaAJoQmfCaAJoAmhCaEJAQCjCaMJowmkCaUJpQmmCaYJpwmnCagJqQmoCaQJpQmmCaQJpAmlCaUJpgmnCacJqAmoCakJqgkBAKkJqgmmCaIJowkBAKUJAQCmCacJpwmnCagJqQmpCaoJqgmrCawJqwmsCaoJqwmsCagJoQmiCaIJowmkCaQJowmjCaQJpQmiCaMJowmkCaUJpQmmCaYJpgmmCaYJpwmnCacJpAmlCaYJpgmnCacJqAmnCagJqQmpCaoJqwmqCasJqwmqCasJrAmrCawJrAmtCawJrQmtCa4JrQmuCa0JrgmuCa4JrwmwCbAJAQCyCbIJsgmyCbMJsgmzCbQJtAm1CbQJtQm1CbYJtgm3CbcJtwm4CbgJuAm5CbkJugm5CboJugm7CbsJvAm7CbwJvAm9Cb0JvQm+Cb8JAQDACcAJAQDCCcEJwgnCCcMJxAkBAMQJxQnFCcYJxQnGCcUJxgnECcIJwwnECcQJxQnECcUJxQnGCcUJxQnGCcMJxAnFCcUJxgnFCcYJwwnECcUJxQnGCcUJxgnECcUJxgkBAMcJxwnICcgJxwnHCQEAyQkBAMkJAQDLCQEAzAkBAM4JzgnPCc8J0AnOCc8JzgnPCc0JzgnNCc4JzgnPCc0JzgnNCc4JzgnPCc8J0AnQCdEJzgnPCdAJ0AnRCcsJzAnNCc0JzgnOCc8JzQnOCQEA0AkBANAJ0QnSCdIJ0wnTCdMJ1AnUCdEJ0QnRCdIJ0gnSCdMJ1AnTCdQJ1AnVCdQJ1QnWCdQJ1QnUCdQJ1QnWCdYJ1wnXCdMJ1AnPCdAJ0AnRCdIJzQnOCcwJzQnNCc4JzwkBANAJ0QnRCdIJ0gnTCdQJ1AnVCdUJ1gnWCdQJ1QnTCdQJ0QnSCdIJ0gnTCdQJ1AnUCdUJ1QnWCdYJ1wnYCQEA0wnUCdMJ1AnTCdMJ1AnUCdUJ1gnUCdUJ1QnNCc4JzgnPCdAJzgkBANAJ0AkBANIJ0QnSCc0JzgnOCcwJzAnNCcwJAQDOCc4JzgkBANAJ0AnPCdAJ0QnRCdEJAQDTCQEA1AnVCdYJ1gnXCdcJ2AnXCdIJ0wnQCdEJzgnNCc4JzgnOCQEA0AnQCdEJ0QnSCdEJ0QnSCdMJ0wnTCdQJ1QnVCQEA1wkBANkJAQDaCdkJ1wnYCdcJ2AnYCdkJ2QnaCdoJ2QnaCdsJ2QnaCdoJ2wnbCdwJ3AndCdoJAQDcCdwJ3QneCd4J3wnfCd8J4AngCeEJ4AnhCd8J4AnfCd4J2gnaCdsJ2wncCd0J3QneCd4JAQDgCeAJAQDiCQEA5AkBAOUJAQDnCeEJ4QniCeEJ4QniCeMJ4wnkCeIJ4wnkCeQJ5QnmCeYJ5wnoCecJ6AnmCeUJAQDnCeUJ5gnmCecJAQDpCQEA6gnrCekJ6gnqCesJ6wnsCesJ7AnsCekJ6gnpCeoJ6wkBAOwJAQDuCQEA8AkBAPAJAQDyCQEA8wn0CfQJ9Qn2CfUJ9gn2CfYJAQD4CQEA+An5CfYJ9wnwCfEJ8AnxCfAJ8QnyCfAJ8QnwCQEA8gkBAPMJ9An1CfUJ9gn0CfUJ8gnzCfMJ9An1CfUJ9gn1CfUJ9QkBAPcJAQD2CfcJ9wkBAPkJ+gkBAPoJ+wn6CQEA/AkBAP4JAQD+Cf8J/wkBAAAKAQACCgEAAwoECgQKBQoFCgEABwoICgEACQoGCgcKBwoICggKCQoJCgoKCQoKCgkKCgoKCgsKCwoMCg0KAQAOCg8KBQoGCgUKAQoCCgMKAQADCgEABQoBAAUKBQoFCgYKBwoGCgYKAQAICgEACAoJCgoKCgoBAAsKDAoMCg0KDgoNCgEADwoPCg8KEAoRChAKEQoRChIKEgoKCgoKCwoKCgsKCwoMCg0KDQoOCg8KDQoOCg8KDwoQChAKDgoOCg4KCwoMCgwKDQoOCg4KDwoPChAKDwoQChEKEQoSChIKEwoTChMKFAoTCgEAFQoVChEKEgoSChMKEwoUChAKEQoRChIKEwoPChAKEQoRChIKCwoICggKCQoJCgoKCgoLCgwKDAoKCgsKDAoHCggKBgoHCgYKBwoHCgcKCAoICgkKCAoJCgoKCgoLCgwKCAoJCgcKCAoHCggKBQoFCgYKBgoGCgcKBQoECgUKBQoBAAcKBwoICggKCQoJCgoKCgoLCgsKDAoNCg0KDgoOCg8KEAoBABEKEgoTCgEAEgoRChIKDAoNCgsKDAoICgkKCQoBAAsKBAoFCgUKBgoGCgcKBgoHCgUKBgoCCgMKBAoCCgMKAwoECgUKBQoGCgYKBwoBCgIKAQr7CfwJ/Qn8Cf0J/Qn9Cf4J/gn/CQAKAAoACgEKAAoBCgEAAwoBAAQKBQoFCgYKBQoBAAcKBgoBAAgKBQoGCgUKBgoGCgcKBwoICgQKBQoECgQKAQAGCgUKBgoFCgMKBAoECgUKBQoGCgYKBwoHCggKCAoJCggKCQoICgkKCQoKCgsKCwoMCgwKDQoNCg4KDQoOCg4KDwoPCg8KEAoRChEKEgoSChMKEwoUChQKFQoICggKCQoICgkKCgoCCgIKAwoECgIKAQoBCgEKAgoCCgEABAoECgUKBQoFCgEABwoBAAkKAQAKCgcKCAoJCgcKCAoICggKCQoKCgoKCwoKCgsKCwoLCgwKCwoMCgwKDQoOCg0KCgoLCgsKBgoHCgEKAgoBCgIKAwr/CQAKAAoBCgEKAQoCCgIKAgoDCgQKBAoFCgYKBQoGCgQKBQoCCgMKAwoECgQKBQoGCgYKBwoFCgYKBgoHCgMKAwoECgQKBQoECgUKBQoGCgcKBwoICggKCQoGCgYKBwoHCgcKCAoHCggKCAoICgkKCQoKCgEADAoLCgoKCwoLCgwKCgoBAAwKAQANCg0KDgoLCgwKDQoKCgoKCwoLCgwKDAoMCg0KDgoLCgcKBgoHCgYKBQoGCgcKBwoICggKCAoJCggKAQAKCgEACwoMCgkKCgoLCgsKDAoMCg0KDgoOCg0KDQoOCgwKDQoMCg0KDAoNCg0KDQoBAA8KAQAQChEKEQoSChIKEwoSChMKEwoUChEKEgoTChMKFAoUChUKFQoVChYKFwoXChgKFgoXChcKFwoYChgKAQAaChgKGQoZChoKGgobChsKHAodChwKHQoWChYKFwoWChcKFwoYChgKGQoZChoKGAoZChcKGAoXChgKFgoXChgKGAoZChQKFQoWChIKEgoTChQKFAoVChUKFgoBABgKFAoVCgEAFwoBABgKGAoBABoKAQAbChwKHAocChwKHQoeChsKHAoaChsKGwoYChgKGQoYChkKGQoBABsKGwocChwKHQoeCh4KAQAgCh8KHgobChwKGwocCh0KAQAeCh8KHwoBACEKIgoBAB4KHwogCh4KHgofCiAKHwoBACEKAQAjCgEAJAolCiYKJgonCicKKAooCikKKQoqCioKKworCgEALQosCi0KLQouCi4KLwoqCisKKwosCiwKLAotCi0KLQouCi4KLwotCioKKgorCioKKworCisKKAokCiUKJQoeCh4KHwofCiAKIAoBACIKIgojCgEAJQoBACYKJwonCicKKAooCikKKQoBACsKKwosCiwKAQAtCgEALwoBADAKMAoBADIKAQAzCjQKNQo1CjMKAQA1CjQKMQoyCjIKMwoyCgEANAoBADUKAQA3CjUKNgo3CjUKNAo0CjUKNgo2CjcKNwo4CjgKMgowCjAKLgovCi4KLwovCjAKMAoxCjEKMgoyCjMKNAo0CjMKNAo0CjQKNQo0CjUKNQo2CjMKMwoyCjIKMwozCjQKNQo1CjYKMgoyCjIKMwotCi4KLwovCi4KLgosCi0KLAotCiwKLQotCi4KLgovCi8KMAowCgEAMgoBADIKMwoyCjMKNAoyCjMKMQoyCjEKAQAzCgEAMgoyCgEANAoBAC8KMAoxCjEKMgozCjAKAQAyCgEANAoBADIKMwozCjQKNQo1CjYKNQo2CjQKNQo1CjYKNQo2CjcKNwo3CgEAOQoBADsKAQA7CjwKPQo9Cj0KAQA/Cj8KQApBCkEKQgpDCgEARApFCjwKPAo9Cj4KAQA/Cj8KQApACgEAQgoBAEQKAQBFCkYKRwpHCkgKSQpJCkgKSQpICkYKRwpICkYKRgpHCkcKSApHCkcKSApJCgEASgpKCksKSgoBAEwKTApNCk0KTgpPCk0KAQBPCk4KAQBQClAKUQpPClAKUQpQCgEAUgoBAFQKAQBVCgEAVwpRCgEAUwoBAFMKVApTClMKTgpPCk8KAQBRClEKAQBTClMKVApVClUKVgpWClcKVgpWClYKAQBYClIKUwpOCk8KRgpGCkcKRQoBAEcKRwpICkgKSQpJCkoKSgpLCkoKSwoBAE0KAQBOCk4KAQBQCk4KAQBQCgEAUQoBAFMKUwpUCgEAVgoBAFcKWApYClgKAQBaCgEAXAoBAF0KXgpfCl8KAQBhCmEKAQBjCmIKYwpkCmQKZQplCmYKZwpnCmgKZwpoCmcKaApmCmcKZwpkCmUKZQoBAGcKZwpmCmQKZQpmCmYKZwpnCmgKZwpoCmcKWwpcCl0KXQpeCl0KXgpeCl8KYApgCmEKXwpeClsKXApZCloKWgoBAFwKAQBaCloKWgpbClwKAQBcCgEAXgoBAF0KXgpeClkKWQpYClkKWQpaClkKWgpbCgEAWwpcCgEAXApdCl4KXApdClsKXApbCgEAXQoBAFwKXApWClYKVgpWClcKWApYClkKWQpaClsKWApZClkKWgpbClsKXApcCl0KXApaCloKWQpZCgEAWwpbClwKXApdCloKWgpbClwKWwpcClsKWwpcClwKTwpQClEKUQpSClEKUgpSClMKTgpPCk8KUApRClEKUgpSClMKUgoBAFQKVApVClYKVgpXClcKWApYCgEAWgoBAFoKWwpbClwKWgpYClkKWApRClAKUQpQClEKSwpLCkwKTQpKCksKSApHCkcKSApICkgKAQBKCkoKSgpLCksKAQBMCgEATgoBAE8KTwpPCk8KAQBRCgEAUgpTClQKUwpUClUKVApVClUKVgpXClYKVwpXClgKUQpLCksKTApMCkgKSQpKCkoKSgpKCgEATAoBAE0KTgpOCk8KTwpQClEKUQpSClIKUwpRClIKUgpTCksKTApDCkQKRQpFCkYKRwpFCkIKQQpCCkAKQQpBCkIKQwpCCkMKQwpECkUKRApFCkIKQwpECkQKQQpACkEKQApBCkIKQgpDCkIKQwo+Cj0KPQo+Cj4KPwo/CkAKQApACkAKQQpCCgEAQwpECgEARQoBAEcKAQBICkkKSgoBAEoKRwpICkcKSApHCkQKRQpFCkUKRQpGCkYKRwpHCkcKRwpICkcKRgpHCkcKRwoBAEkKAQBKCksKSwpHCkgKSApICkkKSQpKCkgKSQpJCkoKSgpLCkgKSApJCgEASwoBAEwKTQpMCgEATgoBAE8KUApPCk4KTQpOCk4KTwpPClAKTApMCkwKAQBOCk8KAQBQClEKUQpSClIKUwpSCgEAVApUClUKVApVClIKUwpOCk8KTQpLCkwKSgpJCkkKQwpDCkQKPwpACj8KPwpACj4KPwo/CkAKPQo+Cj0KPgo+Cj8KQApACkAKAQBCCgEAQwoBAEUKRQpGCgEARwpICkkKSAoBAEoKSgpLCkkKSgpJCkoKSwpLCksKTApNCgEATQpHCkUKRgpHCgEASApJCkoKRwpHCkgKSApJCkkKSgpICkkKSQpKCkYKRwpGCkYKRQpFCkYKRgpHCkcKSApHCkcKSApBCkIKQgpCCkIKQwpDCkQKRApBCgEAQwpECgEARQpFCgEARwoBAEcKSApICkgKSApJCkkKSgpKCksKTApMCkcKSApICkkKOgo7CjoKOgo7CjsKPAo7CjwKPQo9Cj4KPgo/CkAKPQo+Cj4KPwo/CkAKQQo8Cj0KPQo9Cj4KPQo9Cj0KPgo+Cj8KPwpACjkKOgo5CjoKOwo3CjgKOAoBADoKAQA6CjsKOgoBADwKPAo8CgEAPgoBAD8KQApACkEKQQpCCkIKQgpDCkQKQwpECkMKQgpCCkMKRApECkEKQQoBAEMKAQBFCgEARgpGCgEASAoBAEgKSApJCkkKAQBLCksKTApMCgEATgpOCgEAUAoBAFEKAQBTClIKUwpUCgEAVApVClQKVQpWCgEAVwpTClMKAQBVClQKVQpPClAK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WaoQplmqWapZqlmqEKZZqhCmWapZqhCmWaoQplmqEKZZqlmqWapZqlmqWapZqlmqWapZqlmqWapZqlmqWapZqhCmWaoQplmqEKZZqhCmWapZqhCmWaoQplmqEKZZqlmqEKZZqhCmWaoQplmqEKZZqlmqEKZZqlmqWaoQplmqEKZZqhCmWaoQplmqWapZqlmqEKZZqhCmWaoQplmqWaoQplmqEKZZqhCmWaoQplmqWaoQplmqEKZZqlmqEKYQplmqEKZZqlmqWapZqhCmWaoQplmqEKZZqhCmWaoQplmqEKZZqt2z3bPds92z3bOVr92z3bPds92z3bPds92zla/ds92z3bPds92z3bPds92z3bPds5Wv3bPds92z3bOVr92z3bPds92zla/ds92zla/ds5Wv3bPds92z3bOVr92z3bOVr92zla/ds92z3bOVr92zla/ds5Wv3bPds5Wv3bOVr92zla/ds5Wv3bPds5Wv3bOVr92z3bPds92z3bOVr92zla/ds5Wv3bOVr92z3bOVr92z3bOVr5Wv3bPds92z3bPds5Wv3bOVr92zla/ds5Wv3bPds92zla/ds5Wv3bOVr92z3bOVr92zla/ds92z3bOVr92zla/ds92z3bPds5Wv3bPds5Wv3bOVr92zla/ds92z3bOVr92zla/ds5Wvla/ds5Wv3bNhvWG9Yb1hvWG9Yb1hvRm5Yb0ZuWG9GblhvRm5Yb1hvRm5Yb1hvRm5Yb1hvWG9Yb1hvWG9GblhvRm5Yb0ZuWG9Yb1hvWG9Yb1hvWG9GblhvWG9Yb1hvWG9Yb1hvWG9Yb1hvWG9Yb1hvRm5Yb0ZuWG9GblhvWG9Yb0ZuWG9GblhvRm5Yb1hvRm5Yb0ZuWG9GblhvRm5Yb0ZuWG9Yb0ZuRm5Yb0ZuWG9GblhvRm5GblhvWG9Yb0ZuRm5Yb0ZuWG9GblhvWG9GblhvRm5Yb1hvWG9Yb0ZuWG9GblhvRm5Yb0ZuWG9GblhvWG9GbkZuWG9GblhvWG9Yb1hvWG9Yb1hvWG9Yb0ZuWG9GblhvWG9Yb0ZuWG9GblhvRm5Yb1hvWG9GblhvWG9GblhvWG9Yb0ZuWG9Yb1hvWG9Yb1hvWG9GblhvWG9GblhvRm5Yb0ZuWG9Yb0ZuWG9GblhvRm5Yb1hvWG9Yb0ZuWG95sbmxubG5sbmxubG5sbmxubG5sbmxp3CncLmxubGncLmxp3C5sadwubGncLmxubG5sbmxubG5sadwubG5sbmxubG5sadwubG5sbmxubGncLmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubG5sbmxubGncLmxubGncLmxp3C5sbmxubGncLmxp3C5sbmxp3C5sbmxubG5sbmxubG5sbmxp3C5sbmxubG5sbmxp3C5sadwubGncLmxubGncLmxubGncLmxubGncLmxp3C5sbmxp3C5sbmxp3C5sadwubGncLmxjDBC8TmxubG5sadwubGncLmxp3C5sadwubGncLmxp3C5sadwubG5sadwubGncLmxp3C5sadwubGncLmxp3C5sadwubG5sbmxubG5sbmxubG5sbmxubGncLmxubG5sadwubGncLmxp3C5sadwubG5sbmxp3C5sadwubGncLmxp3C5sbmxubGncLmxubG5sadwubGncLmxp3C5sadwubGncLmxp3C5sbmxubGncLmxubG5sbmxp3C5sadwubGncLmxubGncLmxp3C5sadwubG5sbmxp3C5sadwubGatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatAhzGrQatBq0CHMatBq0GrQatBq0GrQatBq0GrQatBq0CHMatBq0GrQatBq0CHMatBq0CHMatAhzGrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0GrQatBq0CHMatBq0GrQatBq0GrQIcxq0CHMatBq0CHMatBq0GrQatBq0GrQIcxq0GrQatAhzGrQIcxq0GrQatBq0CHMatAhzGrQatBq0CHMatAhzGrQIcxq0GrQatAhzGrQIcxq0GrQIcxq0CHMatBq0GrQatAhzGrQatAhzGrQatBq0CHMatBq0CHMatAhzGrQIcxq0GrQatBq0CHMatBq0GrQIcxq0CHMIcxq0CHMatAhzGrQatAhzGrQIcxq0CHMatAhzGrQIcxq0GrQatBq0GrQatBq0CHMatBq0CHMatAhzGrQIcxq0CHMatAhzGrQIcxq0GrQIcxq0CHMatBq0CHMatAhzGrQatAhzGrQIcxq0GrQatBq0GrQatBq0GrQatBq0GrQatAhzGrQIcwhzGrQIcxq0CHMatBq0GrQatBq0CHMatBq0GrQatBq0GrQatBq0GrQIcxq0CHMatAhzGrQIcxq0GrQatBq0CHMatAhzGrQatBq0CHMatBq0GrQIcxq0CHMatBq0GrQatBq0GrQatBq0GrQIcxq0CHMatAhzGrQatBq0GrQatBq0CHMatAhzGrQIcxq0CHMatAhzGrQatAhzGrQatAhzGrQIcxq0CHMatAhzGrQIcxq0CHMatDu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tmm1e7Z7tnu2e7ZptXu2e7ZptXu2e7ZptXu2e7ZptXu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tmm1e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7ZptXu2e7ZptXu2abV7tmm1e7ZptWm1e7ZptXu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7ZptXu2e7Z7tnu2abV7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tmm1e7ZptXu2abV7tmm1e7Z7tnu2e7ZptXu2abV7tnu2e7Z7tnu2e7Z7tnu2e7Z7tmm1e7Z7tnu2e7ZptXu2abV7tnu2e7Z7tnu2e7Z7tmm1e7ZptXu2e7Z7tnu2e7Z7tnu2e7Z7tnu2abV7tnu2e7Z7tnu2e7Z7tnu2e7Z7tmm1e7ZptXu2abV7tnu2e7Z7tmm1e7ZptXu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2abV7tnu2e7Z7tnu2e7Z7tnu2e7Z7tmm1e7Z7tnu2abV7tnu2e7ZptXu2e7Z7tnu2e7Z7tnu2abV7tnu2abV7tnu2e7Z7tmm1e7ZptXu2abV7tmm1e7ZptXu2abV7tmm1e7ZptWm1e7Z7tmm1e7Z7tmm1e7Z7tmm1e7ZptXu2e7ZptXu2abV7tmm1e7ZptXu2e7Z7tmm1e7ZptXu2e7Z7tnu2abV7tnu2e7Z7tmm1e7Z7tnu2abV7tmm1e7Z7tnu2e7Z7tnu2e7ZptXu2e7Z7tmm1e7ZptXu2abV7tnu2e7Z7tnu2e7Z7tnu2e7ZptXu2e7Z7tmm1e7ZptXu2abV7tmm1e7ZptXu2abV7tnu2e7ZptXu2e7ZptXu2abV7tmm1e7ZptXu2e7Z7tnu2abV7tmm1e7Z7tnu2e7ZptXu2e7ZptXu2e7Z7tnu2e7Z7tnu2e7Z7tnu2e7Z7tnu2abV7tnu2e7Z7tmm1e7ZptXu2abV7tnu2e7Z7tnu2e7Z7tmm1e7ZptXu2e7Z7tnu2e7Z7tmm1e7ZptXu2abV7tnu2e7Z7tmm1e7Z7tnu2abV7tnu2e7ZptXu2e7Z7tmm1e7ZptXu2abV7tnu2e7Z7tmm1e7Z7tmm1e7ZptXu2abV7tmm1e7Z7tmm1e7ZptXu2abV7tnu2e7Z7tmm1e7Z7tmm1e7Z7tnu2abV7tnu2abV7tmm1e7Z7tnu2SrfcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjKt9y4yrfcuNy43LjcuNy43LjcuNy43LjcuMq33LjcuNy4yrfcuNy43LjcuNy43LjcuNy43LjcuNy43LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuMq33LjcuNy43LjKt9y43LjcuNy43LjKt9y43LjcuNy43LjcuNy4yrfcuMq33LjcuNy43LjcuNy43LjcuNy43LjKt9y43LjcuNy43LjKt9y43LjKt9y43LjKt9y4yrfcuMq33LjcuNy4yrfcuMq33LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuMq33LjcuNy43LjcuNy43LjcuNy4yrfcuMq33LjcuNy43LjcuNy43LjcuMq33LjcuNy4yrfcuMq33LjcuNy43LjcuNy43LjcuNy43LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy4yrfcuNy43LjcuNy4yrfcuNy4yrfcuNy4yrfcuNy43LjcuNy43LjKt8q33LjKt9y4yrfcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuMq33LjcuNy43LjKt9y43LjcuNy43LjcuMq33LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy4yrfcuNy43LjKt9y43LjcuNy43LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuMq33LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy4yrfcuMq33LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjKt9y4yrfcuNy43LjcuNy43LjcuNy43LjcuNy4yrfcuNy4yrfcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43Ljvd2X4HLjKt9y43LjcuNy43LjcuMq33LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuMq33LjcuNy4yrfcuMq33LjcuMq33LjKt9y4yrfKt9y43LjKt9y43LjcuNy43LjcuMq33LjKt9y4yrfcuMq33LjKt9y43LjcuNy43LjKt9y43LjcuMq33LjKt9y4yrfcuMq33LjcuMq33LjKt9y4yrfcuMq33LjKt9y43LjcuNy43LjcuMq33LjcuNy4yrfcuNy43LjcuNy43LjKt9y43LjKt9y4yrfcuMq33LjKt9y43LjcuNy43LjcuMq33LjcuNy4yrfcuMq33LjKt9y4yrfcuMq33LjcuNy43LjcuNy4yrfcuMq33LjcuMq33LjcuMq33LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjKt9y4yrfcuMq33LjcuMq33LjcuNy4yrfcuNy4yrfcuMq33LjcuMq33LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy4yrfcuNy43LjcuNy43LjcuNy43LjcuNy43LjKt9y4yrfcuMq33LjKt9y4yrfcuMq33LjcuNy43LjcuNy43LjcuMq33LjcuNy4yrfcuMq33LjcuNy43LjcuNy43LjcuNy43LjcuMq33LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjKt9y43LjKt9y43LjcuNy43LjcuNy43LjcuMq33LjKt9y4yrfcuMq33LjKt9y43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjKt9y43LjcuMq33LjcuNy43LjcuNy43LjcuNy43LjcuNy43LjcuNy4yrfcuMq33LjKt9y4yrfcuMq33LjKt9y43LjcuNy43LjKt9y43LjKt9y4yrfcuMq33LjKt9y4yrfcuMq33LjKt9y43LjcuNy43LjcuNy43LjcuNy4yrfcuMq33LjKt9y43LjKt9y43LjcuNy4yrfcuNy43LjcuMq33LjcuNy43LjcuMq33LjcuNy43LjKt9y43LjKt9y4yrfcuNy43LjcuNy43LjcuMq33LjKt9y4yrfcuNy43LjKt9y43LjcuNy43LjcuMq33LjKt9y4yrfcuNy4yrfcuMq33Lj9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37K7o9+z37K7o9+z37Pfsruj37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37Pfs9+z37Pfs9+z37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37K7o9+z37Pfs9+z37K7o9+yu6Pfs9+z37K7o9+z37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfsruj37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfsruj37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+yu6Pfs9+yu6Pfs9+yu6Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+yu6Pfsruj37K7o9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37K7o9+yu6Pfsruj37Pfs9+yu6Pfsruj37Pfs9+z37Pfs9+yu6Pfsruj37Pfs9+z37Pfsruj37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfsruj37K7o9+z37K7o9+yu6Pfsruj37Pfs9+z37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfsruj37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37K7o9+yu6Pfsruj37K7o9+yu6Pfsruj37Pfs9+z37Pfs9+yu6Pfsruj37Pfsruj37K7o9+z37Pfs9+yu6Pfsruj37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37Pfs9+z37Pfs9+z37Pfsruj37Pfsruj37K7o9+z37Pfsruj37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37K7o9+yu6Pfs9+z37K7o9+z37Pfsruj37K7o9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37K7o9+z37Pfs9+z37K7o9+yu6Pfsruj37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+yu6Pfs9+z37Pfs9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37K7o9+z37K7o9+yu6Pfsruj37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37Pfsruj37Pfs9+z37K7o9+yu6Pfsruj37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfs9+z37Pfs9+z37K7o9+z37Pfsruj37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37K7o9+z37Pfs9+z37K7o9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37K7o9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37K7o9+z37Pfsruj37Pfs9+z37Pfs9+z37K7o9+yu6Pfsruj37K7o9+yu6Pfs9+z37Pfs9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37K7o9+yu6Pfsruj37Pfs9+z37Pfs9+yu6Pfsruj37Pfsruj37K7o9+xB5xzq9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+z37Pfsruj37Pfsruj37K7o9+yu6Pfsruj37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+z37K7o9+yu6Pfs9+yu6Pfsruj37Pfs9+z37Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37Pfs9+z37K7o9+yu6Pfsruj37K7o9+yu6Pfs9+z37Pfs9+z37Pfs9+yu6Pfsruj37Pfse/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Yy8nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2e/Z79nv2e/Z79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2MvJ79jLye/Yy8nv2e/Yy8nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79jLye/Yy8nv2e/Z79jLye/Z79nv2MvJ79nv2MvJ79nv2e/Z79jLye/Yy8nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2MvJ79jLye/Z79jLye/Z79nv2MvJ79jLye/Yy8nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2MvJ79nv2e/Yy8nv2MvJ79jLye/Yy8nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2MvJ79jLye/Yy8nv2e/Yy8nv2MvJ79jLye/Z79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Z79nv2e/Z79nv2e/Z79jLye/Z79jLye/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Z79nv2MvJ79nv2e/Z79nv2e/Z79jLye/Yy8nv2e/Z79nv2MvJ79nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2MvJ79jLye/Yy8nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Z79nv2e/Z79nv2MvJ79nv2e/Yy8nv2MvJ79nv2e/Z79nv2e/Z79nv2MvJ79nv2MvJ79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Yy8nv2MvJ79nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2MvJ79nv2MvJ79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Z79nv2MvJ79jLye/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Z79nv2MvJ79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Yy8nv2e/Z79nv2MvJ79nv2e/Z79nv2e/Yy8nv2MvJ79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Z79nv2MvJ79jLye/Z79nv2MvJ79nv2e/Yy8nv2MvJ79jLye/Yy8nv2MvJ79nv2MvJ79jLye/Z79jLye/Yy8nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Yy8nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Z79jLye/Z79nv2e/Yy8nv2MvJ79nv2e/Z79jLye/Yy8nv2e/Z79jLye/Yy8nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Z79jLye/Z79nv2e/Z79jLye/Yy8nv2e/Z79nv2e/Z79nv2MvJ79nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2MvJ79nv2e/Z79nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Yy8nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2MvJ79jLye/Z79nv2MvJ79nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Z79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Z79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2e/Z79nv2e/Yy8nv2e/Z79nv2e/Z79jLye/Yy8nv2MvJ79nv2e/Z79nv2e/Z79jLye/Z79nv2e/Z79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2MvJ79nv2MvJ79nv2e/Z79jLye/Yy8nv2MvJ79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2MvJ79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Yy8nv2MvJ79nv2e/Z79jLye/Yy8nv2MvJ79nv2e/Z79nv2e/Z79nv2MvJ79jLye/Z79nv2e/Z79nv2MvJ79nv2MvJ79jLye/Yy8nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79jLye/Z79jLye/Z79nv2e/Z79jLye/Yy8nv2e/Yy8nv2MvJ79nv2e/Z79nv2e/Yy8nv2MvJ79jLye/Z79nv2e/Z79nv2e/Z79nv2e/Z79nv2e/Z79v////+3+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+3+///t/v///////////////////////////////////////+3+/////////////////////////////////////////////////////////////////////////////+3+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+3+/////+3+///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////t/v///////////////////////////////////////////////////////////////////////+3+/////////////+3+///t/v/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////t/v/////////////////////////////////////////////////////////////////////////////////////////////////////t/v/////t/v///////////////+3+/////////////////////////////////////////////////////////////////////////////////////////////////////+3+////////////////7f7//+3+///t/v//7f7//+3+////////////////////////////////////////////////////////////////////////////////////////////////////////7f7//+3+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+3+////////////////////////////////////////////////////////////////////////////////7f7//////////////////////////////////////////////////+3+/////+3+///////////////////////////t/v///////+3+///////////////////t/v//7f7/////////////////////////////////////////////7f7/////////////////////////////////////7f7//+3+///t/v/////////////////////////////////////////////////////////////t/v/////////////////////////////////////////////////////////////////////t/v/////t/v//7f7//+3+///t/v/////////////////////////////////////////////////////////////t/v/////////////t/v//7f7//////////////////////////////////////////+3+///t/v//7f7//+3+///t/v//7f7////////////////////////t/v//7f7/////////////////////////////////////7f7//+3+/////////////////////////////////////////////+3+///t/v///////+3+/////+3+////////7f7//+3+///t/v///////+3+///t/v//7f7/////////////7f7/////7f7////////////////////////////////////////////////t/v/////////////////////t/v//7f7//+3+///////////////////t/v//7f7//////////+3+////////////////7f7/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7f7//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+3+/////////////////////////////////////////////+3+////////7f7//////////////////////////+3+////////////////////////////////////////////////////////////////////////////////////////////////////////////////7f7//+3+/////////////+3+/////+3+///////////////////////////////////t/v//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7f7/////////////7f7//+3+///t/v//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7f7//////////////////+3+///t/v/////////////////////////////////////////////////////////////////////////////t/v//7f7//////////////////////////////////////////////////////////+3+///t/v/////////////////////////////////////////////////////////////////////////////t/v///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+3+////////7f7//+3+/////+3+///t/v///////////////////////////////////////////////+3+///////////////////t/v/////////////////////t/v///////+3+/////+3+/////////////////////+3+///t/v//7f7/////////////////////////////////////7f7//////////////////////////////////////////////////////////////////////////////////////////////////+3+////////7f7//+3+/////////////////////+3+///////////t/v//7f7//+3+/////+3+///t/v/////////////t/v//////////////////7f7//+3+///t/v//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7f7//+3+///////////////////////////t/v//7f7/////7f7//+3+///////////////////t/v//7f7//+3+////////////////////////////////////////////////7f7//+3+///t/v/////////////t/v//////////////////7f7////////////////t/v//////////7f7//+3+///t/v//////////////////////////////////////////////////////////7f7//////////+3+///////////////////t/v/////t/v//////////////////7f7//+3+///t/v//7f7/////7f7//+3+///////////////////t/v/////t/v/////////////////////////////t/v///////////////////////+3+/////////////////////////////+3+///t/v/////t/v/////t/v//7f7//+3+////////7f7//+3+///////////t/v//7f7//+3+///////////t/v/////t/v///////////////////////////////////////////////////////+3+/////////////////////////////////////////////////////////////////////////////////////+3+///t/v/////////////t/v//7f7//+3+////////////////////////////////7f7/////7f7/////////////////////7f7//+3+////////////////////////////////////////////////////////////////////////7f7//////////////////////////////////////////////////////////////////////////////////////////+3+////////////////////////7f7//+3+///////////////////////////////////////////////////////////////////t/v/////////////t/v//7f7//+3+///////////t/v//7f7/////////////////////////////////////////////////////////////////////7f7//+3+////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7f7/////7f7//+3+///t/v///////+3+/////////////////////////////////////////////////////////////+3+///t/v//////////////////////////////////////////////////7f7//+3+////////7f7//+3+///////////////////////////////////t/v/////t/v//////////////////7f7////////////////////////////////////////////////////////////////////////////////////////////////t/v//7f7//+3+////////7f7//////////+3+////////////////////////////////7f7/////////////7f7/////////////////////////////////////////////////////////////////////////////////////////////////////7f7/////7f7/////7f7//+3+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+3+///t/v///////+3+////////7f7//+3+/////////////////////////////////////////////////////+3+///t/v//7f7/////7f7//+3+///////////t/v//////////7f7/////7f7//+3+///t/v//////////7f7/////////////7f7////////t/v///////////////////////+3+///t/v///////+3+///t/v//7f7/////////////////////7f7//+3+///t/v///////////////+3+////////////////////////////////////////////////+7BQL8avWa7EroGuTe4mLcet6m2CLOfl5+Xnpedl5mX6Kfop+in6Kfop+inY6RhpGGkMJvWikmXSZdIl0eX9X7Ip5mRc5BzkHOQQ5VDlUOVyZLJksmSyZLHknSJcYlxiXGJT4lPiYOSg5KDkoOSxH6/frZ+rH6ifkWiRKIPjg+OC46eip6UnpSelE2STZI8kjeSMpJQgkySTJJFkop+hX5EfkR+LY8tjy2PY5tgm2CbrHt3inSKdIpDkUORQpFCkTiR8XbqduJ2ZnUnkiaSJpJlgVyBXIFHgfqR+pH6kcN8w3yzfPGO747tjm6Yapi1eah5qHnkieKJ4oniiSyRKZEGkQ11DXXqdOp0ppHQgNCAzICIgHuA2JHYkdiRlnaOdo525o7mjuaO95f3l/eX95dseGx4XngIeD6HPoc+h8l5yXnCeW54zIvMi8qL+3bUdrZ0tnS2dAmRCJEEkQSReH94f0d/R5FHkV2Of3Z/dqqOqo6qjraJo4mjiQyOcItwi3CLuXaSdpJ2DIcJhwmHune6d7p3Une6hbqFO3bBdcF1BHUfdB90H3T5kPmQ9ZDzdtx2Y3FjcUSORI5Ejl92X3bqdZeOl45siWeJbGwfix+L3nZrduuG6IaihuB2snaDdqCFoIUjaeByg3KDcoNy35DfkNKQpnaOdo52DXDIb1KNv25idUB1unnZb42Ii4gliSWJOGsZaxlr4H07ffBx8HF/dX91f3VmdWZ1XXWShpKGjIZLdkt2E4UQhRCFGmj1Z2Nx13DXcOSG4YbYhqOCn4Kfgkd2uW6tbiWKwGzAbLJssmyQc4prfGv0afRpgoiCiAxtFmxehV6FLWotajl4OXh9ZX1l0XEadVdmK3UrdRF1/X79fvR+P3QkdO1z8nUGhWCEWYT1ZvVmo107cPZv9m8ldx13AH7rfQZvunm6eZl5FXM/a7xqh24TigaKBorVaNVoa3Nrc21rbWuRaQlpHWoNajuFO4X0aeRproSuhN5o6XfUd5FYqld9cV1rXWs9ZaRkpGQ/dD900n7SfppzRXP/c/9z34PRg/hc+Fylb6Vv2HbYdpN0inQLbgtuvG+8bzhrOGsoa75ytHI5Z+xm7GYvbghuCIkIib1nq2dfZ05zTnMVauRpj2JDYoRUEVS7aappe317fbZztnPvaN5omYR2hPtlfWUGd9F2S1RzcXNxZ2lnaXdkp2OnY2ZzZnPDfqt++HL4cu1z0XM6gy6DvnfVXNVcaW9pb3N2c3ZidGJ08m3ybXFtO21TZVNlEmV0cnRy0GR3ZIVteG1neGB41oDWgFNlPWU9ZcNyw3JvadthwWHfUd9ReGl4aTZ9Nn2YcZhx42fjZ2iEaIQ9ZeZkw3J+cl1TKHEdcbJoSGNIY0hjQHOPaEF6QXrLYxxiCHH9cOFSolKnY5BjnWadZtF2yXatdK108VciXP1bE20TbWN2W3YtdOZsymzcbGBkYGRWckxyv2N8a3xr9l5OXUpzSnNtWUJZ137XftBk0GRocWhxYmh/X39fG00bTfBH2GaCZJF4bnGYZyZntH2vfbtwu3CNZI1kanJgclhRWFHccNxwVmdWZ/ZgD2bmZTlnOWfAecB5O2EnbydvIVLfUcde6UokZg9mknaKdIp0vk6+TqNatGGjYPd17nXtc8xoOGY4ZlhZS1QXXpJdknFocYJifWrqW+1w13AXUBdQ61iYdYd1k2+Tb2pcRlwiXIRUS1TrbtJuk2aTZuZe5l7CTPBHd2QCYsJDnFGyXLJcYHiYZ5hnF2MXY51mnWYLevF5SGG/YKVwV3AcYkxyN3ISUR5waW+TZpNmamBqYNdZ11kBWtdZJF8FX2pWalb4eHhe9l0DbwNvWFESUaheqF6ESqhlk2WPZ2lnNW01bQ9sD2xgZGBkck3CTBFUo12EVIRUkHWHddpi2mLya/JrdGjmZZNlvk7DXA1wjW9QYhxi1FioWOZiwleDawprAVobTWRYbWvVXaFnt0q3SnFt/VsgU7luVW5rZoRUEVQLTPxGIlySO4VQRlxGXHt2nFETZ+Zi5mLRZX95inaGYPxv/G/9W0hsOmwbXRtdhVBPbg9u0GS6ZDBgE2DUWGJXwkyoXqheA1YqWipa2nVudZFY0m52YoVQ6FXmTh1KU2VTZeJm4mbwbAtjbWv/Ys1i50RdU11T2FvYW3JNck10aHRovGq8ao9idmLeaIZo70zvTD5oE2e6ZEpkrUvpSmdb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3BXBIbcowSHBIbcowSHBIdwV3BXcFcEh3BXcFcEh3BXcFdwVwSHcFbcotyjBIXsxtyjcFdwV3BXcFdwVwSHBIdwVwSHcFdwVwSG3KNwV3BXBIdwV3BXcFdwV3BXcFdwV3BXcFcEhtyjcFdwVwSHBIdwVwSHcFdwV3BXcFdwVwSHBIdwV3BW3KMEhwSHBIbcowSHcFbcotyi3KMEhtyjBIcEh3BXcFdwV3BXcFdwV3BXBIdwV3BXcFcEh3BXcFdwV3BXcFcEhtyjBIcEhwSHcFdwVtyinLbcotyjcFdwVwSHcFcEhwSHBIcEhwSHBIdwV3BW3KNwV3BXBIcEhwSHBIdwV3BXcFcEhtyjBIbcowSHBIdwVwSHcFdwVwSHcFdwV3BXcFdwV3BXcFdwV3BXBIbcowSF7MbcowSHcFdwV3BXcFdwV3BXcFcEh3BXcFbcowSHcFdwVtyi3KLco3BXBIdwV3BXcFdwVwSHcFdwVwSG3KMEh3BXcFcEhwSHBIdwVwSHcFdwV3BXBIcEhtyi3KLcowSHBIcEhtyjBIcEhtyjBIcEhwSHcFdwVwSHBIdwV3BXcFdwV3BXcFdwVwSHBIcEhtyi3KNwV3BXBIcEhwSG3KMEh3BXcFcEh3BXcFdwVwSG3KMEh3BXcFbcowSHcFdwVwSG3KMEhwSG3KLcowSHBIbcowSHBIXsxtyjcFdwV3BXcFcEhwSHBIcEh3BXBIdwVwSHBIbcowSHcFdwV3BXcFdwV3BXcFdwV3BXcFcEh3BXcFdwV3BXcFbcotyjBIcEh3BXcFacttyjcFbcowSG3KLcotyjBIbcowSHBIdwVtyjcFcEhwSHcFdwV3BXcFdwV3BXcFdwV3BXcFcEh3BXBIbcotyjcFdwVtyjBIdwV3BXcFdwV3BXcFdwV3BXcFcEhtyjBIcEh3BW3KMEhtyjcFcEhwSHBIdwV3BXcFdwV3BXBIcEhwSHcFdwV3BXcFcEhtyjcFdwV3BXcFbcowSHcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXBIcEhtyjcFdwV3BW3KNwV3BXcFdwV3BXBIdwV3BXBIcEhwSHcFcEhwSHcFbcotyjcFdwV3BXcFcEh3BXcFcEh3BXBIdwV3BXcFdwVwSHcFcEh3BXcFdwV3BXBIcEhwSHBIcEhwSG3KMEhtyi3KNwV3BXcFdwVwSHcFdwV3BXcFdwV3BXBIdwV3BXBIdwV3BXcFdwVwSHBIdwV3BXcFdwV3BXcFdwVwSHBIcEh3BXBIdwV3BXBIdwV3BXcFdwVtyjcFdwVwSG3KMEhwSHcFdwV3BXcFdwV3BXBIdwV3BXcFdwV3BXcFdwV3BW3KNwVwSHcFcEhtyi3KMEhtyi3KMEhwSHBIcEh3BXBIdwV3BXcFcEhwSHBIactwSHcFdwV3BXBIcEh3BW3KMEhwSHBIdwV3BXcFdwVwSHBIcEhwSHBIcEh3BXBIdwVwSG3KMEhwSHBIdwVwSHBIacttyjBIcEhwSHBIdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXBIdwVtyjcFdwV3BXcFdwV3BXcFdwVpy23KNwV3BXBIdwVwSHcFcEhwSHBIdwVtyjcFdwV3BXcFbco3BXcFcEh3BW3KMEh3BXBIdwVwSHcFcEhtyjcFdwV3BXcFdwVwSHcFdwV3BXcFdwV3BXBIdwV3BXcFdwV3BXcFcEh3BW3KNwV3BXcFdwVwSHBIdwVwSHcFbcotyjcFcEh3BXcFcEh3BXcFdwVwSHBIbcowSHcFdwVwSHBIdwV3BXcFdwV3BXBIcEh3BXBIbcowSHBIdwV3BXcFdwVwSHcFcEhwSHBIdwVwSG3KNwV3BXBIcEhwSHcFcEhwSG3KMEh3BXcFdwVtyjcFdwV3BW3KMEhwSGnLbco3BXcFdwV3BXcFdwV3BXcFdwVwSHBIdwV3BW3KLcowSG3KMEhwSHBIcEh3BXcFdwVtyjBIbco3BXcFdwVwSHcFdwVwSHBIcEhwSHBIbcowSHBIcEhwSHcFcEhwSHcFdwV3BW3KMEhwSHcFbcowSHcFdwVwSHcFcEhwSHcFdwVwSHBIcEhtyjcFcEh3BXcFdwV3BXcFdwV3BXcFcEh3BXBIcEhwSHBIdwV3BXBIdwV3BXBIdwVwSHcFdwVtyjBIdwV3BXcFdwV3BW3KNwV3BXcFdwV3BW3KMEhtyjcFdwV3BW3KLcotyjBIcEh3BWnLbco3BXcFdwVwSHcFcEhwSHcFdwV3BXcFdwVwSHcFcEhwSHBIbcowSHcFdwV3BXcFdwV3BXcFcEh3BW3KMEhtyjcFdwV3BXcFdwVtyjcFdwVpy23KLcotyi3KMEhwSHBIcEhwSHBIcEhwSHBIcEh3BXcFdwV3BXcFcEhwSHcFcEh3BXBIcEh3BXcFdwV3BXcFdwV3BXBIdwVwSHcFdwV3BXcFdwVwSHcFdwV3BXcFcEh3BXcFdwV3BXcFdwV3BXcFdwVwSHBIXsxtyjBIbcowSHBIcEhwSG3KMEh3BXBIbco3BXcFcEhwSHcFdwV3BXcFdwVwSHBIcEhwSHBIdwV3BW3KNwV3BXcFdwV3BW3KMEhwSHcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwVwSHcFcEhwSHBIcEhtyjcFcEhwSG3KMEh3BXBIcEh3BXcFdwV3BXcFdwV3BXBIbcowSHcFdwV3BXcFdwV3BXBIdwV3BXcFdwV3BXcFbco3BXcFdwV3BXcFdwVwSHBIcEhwSHBIcEhwSGnLcEhwSHBIdwVtyjcFdwVwSHcFcEhwSHBIcEh3BXcFbcowSHcFdwV3BXcFdwVtyi3KLco3BXcFbcotyjcFdwVwSHBIbcowSHcFcEh3BXcFcEhwSG3KLcopy23KLcotyi3KMEhtyi3KMEh3BXcFdwV3BXcFdwV3BXcFdwVpy23KNwVezG3KLcotyjcFcEhwSHcFdwV3BXcFbco3BXcFbcowSHBIdwVpy23KLcowSHBIcEhwSG3KNwV3BXBIdwVwSHBIdwV3BW3KLcotyjBIdwV3BXcFdwV3BXBIcEhwSHBIdwV3BXcFdwV3BXcFdwV3BWnLcEhwSG3KMEhwSHcFdwV3BXBIdwV3BXcFdwV3BXcFcEh3BXcFdwV3BXcFcEh3BXcFdwV3BXcFdwV3BXcFdwVtyjBIdwVwSHBIcEhwSHBIcEhtyi3KLcowSHcFdwVwSHBIbcowSGnLbcotyinLcEhtyi3KMEhtyjBIdwVwSHcFcEh3BXcFcEh3BXcFdwV3BXBIcEh3BXcFdwV3BXcFbcowSHBIdwVwSHcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwVtyjBIdwVwSG3KMEh3BXcFdwV3BXcFdwV3BXcFcEh3BXcFcEhwSHBIdwV3BXcFdwV3BW3KMEhwSHcFdwVwSHcFdwV3BXcFdwV3BXcFdwV3BXBIcEhtyi3KMEhwSG3KLco3BXcFcEh3BXBIcEhwSHBIdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwVtyjBIbco3BXcFdwVwSG3KMEhwSHcFdwV3BXcFdwV3BXcFdwVwSHBIcEh3BXcFdwV3BW3KMEhwSHcFdwVwSHcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFbcotyjBIdwVwSHBIdwV3BXcFdwV3BXBIbcowSHBIcEhwSG3KMEhwSHBIdwVwSHBIdwV3BXcFdwV3BXBIdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXBIdwVwSHcFdwV3BXcFdwV3BXcFbco3BXcFdwVwSHcFdwV3BXcFdwVtyjBIbcowSG3KMEhtyjBIdwV3BW3KMEhtyi3KLcowSHBIbco3BXBIcEh3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwVwSHcFdwV3BXcFdwVtyjcFdwVwSHBIcEhtyjBIcEh3BXcFcEhwSHcFdwV3BXcFdwV3BXcFdwVwSHcFdwV3BXcFdwV3BXcFdwV3BW3KLco3BXcFdwV3BXcFdwV3BXcFcEh3BXcFcEhtyjcFcEhtyjcFcEh3BXcFdwVtyjcFdwV3BXcFdwVwSHBIbcotyjBIdwVwSHcFdwV3BXcFdwV3BXcFdwVwSHBIcEhwSHcFbcopy3BIbco3BXcFdwV3BXcFcEh3BXBIdwV3BXcFdwV3BXBIdwV3BXBIcEh3BXcFcEh3BXcFdwVwSG3KMEhwSHcFdwV3BXcFdwVwSHcFcEhwSHcFdwVwSHBIcEh3BXcFdwVpy23KMEhwSHBIcEh3BXcFdwV3BXcFcEhwSHBIdwV3BXcFdwV3BWnLbcowSHBIcEh3BXBIcEh3BXBIdwV3BXcFcEh3BXcFdwV3BXcFcEh3BXcFdwV3BXcFcEh3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwVtyjBIdwV3BXcFdwV3BXBIdwV3BXBIdwV3BXBIcEh3BXcFcEhwSHBIcEhtyjcFcEhwSHBIbcowSHBIcEh3BXcFcEhtyi3KKcttyjcFdwV3BXcFdwV3BXcFdwVwSHcFbcotyi3KNwV3BXcFdwVwSHBIcEh3BXcFcEhwSHcFdwV3BXcFcEh3BXcFdwV3BXcFcEhwSHBIdwV3BXBIdwV3BXcFdwV3BXcFdwVwSHBIdwVwSHBIdwV3BXcFbcotyi3KMEhwSHBIcEh3BXBIcEhtyjcFdwV3BXcFdwV3BXBIcEh3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwVwSHcFdwVwSHBIdwVtyjBIbco3BXcFdwVwSHBIbco3BXcFdwV3BXcFcEh3BXBIdwV3BXcFcEhwSHBIdwV3BXcFdwV3BXcFdwVwSHcFbco3BXcFdwV3BXBIcEhwSHBIcEhwSG3KMEhwSHBIcEhpy23KMEhwSHcFdwV3BXcFbco3BXcFdwV3BWnLbcotyjBIdwV3BXBIcEhwSGnLcEhwSG3KLcowSHBIbcotyjcFdwV3BXcFdwV3BXBIdwVwSHcFdwV3BXcFdwVwSHBIdwV3BXcFdwV3BXcFcEhtyjBIXsxtyjcFbcowSHcFdwV3BXBIdwV3BXcFacttyi3KMEhtyi3KMEhwSHcFdwV3BXcFdwVwSHBIcEhwSHBIbco3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV3BXcFdwV//////////////8AAAAAAAEBAQEBAQICAgICAAAAAAABAQEBAQICAgICAgICAgICAgICAAAAAAAAAAAAAQEBAQEBAgICAgICAgICAAAAAAAAAAEBAQEBAQEBAQECAgICAgICAgICAgICAgICAAAAAAAAAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgAAAAAAAAEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgAAAAAAAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgAAAAAAAAAAAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgIAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIBAQECAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAECAgIBAQECAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIBAgICAgICAgIAAAIBAQEBAQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgEBAgICAAAAAAEBAQECAgICAgICAgICAgICAgICAgICAgEBAgICAgICAgICAgAAAAAAAAICAQEBAQECAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAQEBAQECAgICAgAAAAAAAAEBAQEBAQICAgICAgICAgICAgICAgICAgICAgIBAQEBAgICAgICAgICAgICAgICAgICAgICAgAAAAAAAAAAAAAAAAIBAQEBAQEBAQECAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIBAQECAgICAgICAgICAgICAgICAgICAgICAgICAQIAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAABAQEBAQICAgICAgICAgICAgICAQEBAQEBAgICAgICAgICAAAAAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgIBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQECAgICAgICAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIBAQEBAgEBAQICAgICAgICAgICAgAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIBAQEBAgICAgICAgICAgICAgIBAQEBAQEBAQEBAQICAgICAgICAgIAAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQECAgICAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg==", gn = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, _n = {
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
function vn(e) {
	if (e && e !== "auto") return _n[e];
	let t = typeof matchMedia == "function" && matchMedia("(pointer: coarse)").matches, n = navigator.hardwareConcurrency || 4, r = navigator.deviceMemory ?? 4;
	return t && (n <= 4 || r <= 3) ? _n.low : t ? _n.medium : _n.high;
}
function yn(e, t = {}) {
	let n = t.mode ?? "showcase", r = gn(), i = vn(t.quality), a = Math.max(.1, t.growSeconds ?? 1), o = !1, s = n === "showcase" && t.seed === void 0, c = (e) => {
		let n = {
			...e ? oe : {},
			...t.params
		};
		return t.params?.leafDensity === void 0 && (n.leafDensity = (n.leafDensity ?? de.leafDensity) * i.leafScale), n;
	}, l = new mn(e, {
		seed: t.seed ?? (s ? 19 : 1),
		stored: s ? dn(hn) : void 0,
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
		fineLeaves: i === _n.high,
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
	return n === "lab" && import("./chunks/panel-D1sdxuKo.js").then((e) => {
		f(), o || (m = e.attachPanel(l));
	}), {
		highlight: (e) => l.anchorLayer.highlight(e),
		setAnchors: (e) => l.setAnchors(e),
		regrow: (e) => {
			e !== void 0 && (l.seed = e, l.stored && (l.stored = null, Object.assign(l.params, de, c(!1)))), d = !0, p.disconnect(), l.regrow(), r ? l.setGrowth(C) : l.playGrowth(a);
		},
		adjustView: ({ scale: e = 1, dx: t = 0, dy: n = 0 }) => l.viewer.adjustView(e, t, n),
		resetView: () => l.viewer.resetView(),
		destroy: () => {
			o = !0, p.disconnect(), m?.dispose(), l.dispose();
		}
	};
}
export { $t as defaultPalette, de as defaultParams, yn as mountTree };
