import { B as e, Ct as t, D as n, F as r, G as i, I as a, K as o, O as s, Q as c, St as l, T as u, U as d, V as f, W as p, X as m, Z as h, at as ee, b as te, bt as g, d as ne, f as re, ft as _, it as ie, j as v, k as y, mt as b, n as ae, r as oe, t as se, w as x, xt as S, yt as C } from "./params-BAQRQ0B4.js";
// ../../../../../../../Users/aleksei/sites/tree-d/node_modules/lil-gui/dist/lil-gui.esm.js
var w = class e {
	constructor(t, n, r, i, a = "div") {
		this.parent = t, this.object = n, this.property = r, this._disabled = !1, this._hidden = !1, this.initialValue = this.getValue(), this.domElement = document.createElement(a), this.domElement.classList.add("lil-controller"), this.domElement.classList.add(i), this.$name = document.createElement("div"), this.$name.classList.add("lil-name"), e.nextNameID = e.nextNameID || 0, this.$name.id = `lil-gui-name-${++e.nextNameID}`, this.$widget = document.createElement("div"), this.$widget.classList.add("lil-widget"), this.$disable = this.$widget, this.domElement.appendChild(this.$name), this.domElement.appendChild(this.$widget), this.domElement.addEventListener("keydown", (e) => e.stopPropagation()), this.domElement.addEventListener("keyup", (e) => e.stopPropagation()), this.parent.children.push(this), this.parent.controllers.push(this), this.parent.$children.appendChild(this.domElement), this._listenCallback = this._listenCallback.bind(this), this.name(r);
	}
	name(e) {
		return this._name = e, this.$name.textContent = e, this;
	}
	onChange(e) {
		return this._onChange = e, this;
	}
	_callOnChange() {
		this.parent._callOnChange(this), this._onChange !== void 0 && this._onChange.call(this, this.getValue()), this._changed = !0;
	}
	onFinishChange(e) {
		return this._onFinishChange = e, this;
	}
	_callOnFinishChange() {
		this._changed && (this.parent._callOnFinishChange(this), this._onFinishChange !== void 0 && this._onFinishChange.call(this, this.getValue())), this._changed = !1;
	}
	reset() {
		return this.setValue(this.initialValue), this._callOnFinishChange(), this;
	}
	enable(e = !0) {
		return this.disable(!e);
	}
	disable(e = !0) {
		return e === this._disabled || (this._disabled = e, this.domElement.classList.toggle("lil-disabled", e), this.$disable.toggleAttribute("disabled", e)), this;
	}
	show(e = !0) {
		return this._hidden = !e, this.domElement.style.display = this._hidden ? "none" : "", this;
	}
	hide() {
		return this.show(!1);
	}
	options(e) {
		let t = this.parent.add(this.object, this.property, e);
		return t.name(this._name), this.destroy(), t;
	}
	min(e) {
		return this;
	}
	max(e) {
		return this;
	}
	step(e) {
		return this;
	}
	decimals(e) {
		return this;
	}
	listen(e = !0) {
		return this._listening = e, this._listenCallbackID !== void 0 && (cancelAnimationFrame(this._listenCallbackID), this._listenCallbackID = void 0), this._listening && this._listenCallback(), this;
	}
	_listenCallback() {
		this._listenCallbackID = requestAnimationFrame(this._listenCallback);
		let e = this.save();
		e !== this._listenPrevValue && this.updateDisplay(), this._listenPrevValue = e;
	}
	getValue() {
		return this.object[this.property];
	}
	setValue(e) {
		return this.getValue() !== e && (this.object[this.property] = e, this._callOnChange(), this.updateDisplay()), this;
	}
	updateDisplay() {
		return this;
	}
	load(e) {
		return this.setValue(e), this._callOnFinishChange(), this;
	}
	save() {
		return this.getValue();
	}
	destroy() {
		this.listen(!1), this.parent.children.splice(this.parent.children.indexOf(this), 1), this.parent.controllers.splice(this.parent.controllers.indexOf(this), 1), this.parent.$children.removeChild(this.domElement);
	}
}, T = class extends w {
	constructor(e, t, n) {
		super(e, t, n, "lil-boolean", "label"), this.$input = document.createElement("input"), this.$input.setAttribute("type", "checkbox"), this.$input.setAttribute("aria-labelledby", this.$name.id), this.$widget.appendChild(this.$input), this.$input.addEventListener("change", () => {
			this.setValue(this.$input.checked), this._callOnFinishChange();
		}), this.$disable = this.$input, this.updateDisplay();
	}
	updateDisplay() {
		return this.$input.checked = this.getValue(), this;
	}
};
function E(e) {
	let t, n;
	return (t = e.match(/(#|0x)?([a-f0-9]{6})/i)) ? n = t[2] : (t = e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/)) ? n = parseInt(t[1]).toString(16).padStart(2, 0) + parseInt(t[2]).toString(16).padStart(2, 0) + parseInt(t[3]).toString(16).padStart(2, 0) : (t = e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i)) && (n = t[1] + t[1] + t[2] + t[2] + t[3] + t[3]), n ? "#" + n : !1;
}
var D = {
	isPrimitive: !0,
	match: (e) => typeof e == "string",
	fromHexString: E,
	toHexString: E
}, O = {
	isPrimitive: !0,
	match: (e) => typeof e == "number",
	fromHexString: (e) => parseInt(e.substring(1), 16),
	toHexString: (e) => "#" + e.toString(16).padStart(6, 0)
}, ce = [
	D,
	O,
	{
		isPrimitive: !1,
		match: (e) => Array.isArray(e) || ArrayBuffer.isView(e),
		fromHexString(e, t, n = 1) {
			let r = O.fromHexString(e);
			t[0] = (r >> 16 & 255) / 255 * n, t[1] = (r >> 8 & 255) / 255 * n, t[2] = (r & 255) / 255 * n;
		},
		toHexString([e, t, n], r = 1) {
			r = 255 / r;
			let i = e * r << 16 ^ t * r << 8 ^ (n * r | 0);
			return O.toHexString(i);
		}
	},
	{
		isPrimitive: !1,
		match: (e) => Object(e) === e,
		fromHexString(e, t, n = 1) {
			let r = O.fromHexString(e);
			t.r = (r >> 16 & 255) / 255 * n, t.g = (r >> 8 & 255) / 255 * n, t.b = (r & 255) / 255 * n;
		},
		toHexString({ r: e, g: t, b: n }, r = 1) {
			r = 255 / r;
			let i = e * r << 16 ^ t * r << 8 ^ (n * r | 0);
			return O.toHexString(i);
		}
	}
];
function k(e) {
	return ce.find((t) => t.match(e));
}
var le = class extends w {
	constructor(e, t, n, r) {
		super(e, t, n, "lil-color"), this.$input = document.createElement("input"), this.$input.setAttribute("type", "color"), this.$input.setAttribute("tabindex", -1), this.$input.setAttribute("aria-labelledby", this.$name.id), this.$text = document.createElement("input"), this.$text.setAttribute("type", "text"), this.$text.setAttribute("spellcheck", "false"), this.$text.setAttribute("aria-labelledby", this.$name.id), this.$display = document.createElement("div"), this.$display.classList.add("lil-display"), this.$display.appendChild(this.$input), this.$widget.appendChild(this.$display), this.$widget.appendChild(this.$text), this._format = k(this.initialValue), this._rgbScale = r, this._initialValueHexString = this.save(), this._textFocused = !1, this.$input.addEventListener("input", () => {
			this._setValueFromHexString(this.$input.value);
		}), this.$input.addEventListener("blur", () => {
			this._callOnFinishChange();
		}), this.$text.addEventListener("input", () => {
			let e = E(this.$text.value);
			e && this._setValueFromHexString(e);
		}), this.$text.addEventListener("focus", () => {
			this._textFocused = !0, this.$text.select();
		}), this.$text.addEventListener("blur", () => {
			this._textFocused = !1, this.updateDisplay(), this._callOnFinishChange();
		}), this.$disable = this.$text, this.updateDisplay();
	}
	reset() {
		return this._setValueFromHexString(this._initialValueHexString), this;
	}
	_setValueFromHexString(e) {
		if (this._format.isPrimitive) {
			let t = this._format.fromHexString(e);
			this.setValue(t);
		} else this._format.fromHexString(e, this.getValue(), this._rgbScale), this._callOnChange(), this.updateDisplay();
	}
	save() {
		return this._format.toHexString(this.getValue(), this._rgbScale);
	}
	load(e) {
		return this._setValueFromHexString(e), this._callOnFinishChange(), this;
	}
	updateDisplay() {
		return this.$input.value = this._format.toHexString(this.getValue(), this._rgbScale), this._textFocused || (this.$text.value = this.$input.value.substring(1)), this.$display.style.backgroundColor = this.$input.value, this;
	}
}, A = class extends w {
	constructor(e, t, n) {
		super(e, t, n, "lil-function"), this.$button = document.createElement("button"), this.$button.appendChild(this.$name), this.$widget.appendChild(this.$button), this.$button.addEventListener("click", (e) => {
			e.preventDefault(), this.getValue().call(this.object), this._callOnChange();
		}), this.$button.addEventListener("touchstart", () => {}, { passive: !0 }), this.$disable = this.$button;
	}
}, ue = class extends w {
	constructor(e, t, n, r, i, a) {
		super(e, t, n, "lil-number"), this._initInput(), this.min(r), this.max(i);
		let o = a !== void 0;
		this.step(o ? a : this._getImplicitStep(), o), this.updateDisplay();
	}
	decimals(e) {
		return this._decimals = e, this.updateDisplay(), this;
	}
	min(e) {
		return this._min = e, this._onUpdateMinMax(), this;
	}
	max(e) {
		return this._max = e, this._onUpdateMinMax(), this;
	}
	step(e, t = !0) {
		return this._step = e, this._stepExplicit = t, this;
	}
	updateDisplay() {
		let e = this.getValue();
		if (this._hasSlider) {
			let t = (e - this._min) / (this._max - this._min);
			t = Math.max(0, Math.min(t, 1)), this.$fill.style.width = t * 100 + "%";
		}
		return this._inputFocused || (this.$input.value = this._decimals === void 0 ? e : e.toFixed(this._decimals)), this;
	}
	_initInput() {
		this.$input = document.createElement("input"), this.$input.setAttribute("type", "text"), this.$input.setAttribute("aria-labelledby", this.$name.id), window.matchMedia("(pointer: coarse)").matches && (this.$input.setAttribute("type", "number"), this.$input.setAttribute("step", "any")), this.$widget.appendChild(this.$input), this.$disable = this.$input;
		let e = () => {
			let e = parseFloat(this.$input.value);
			isNaN(e) || (this._stepExplicit && (e = this._snap(e)), this.setValue(this._clamp(e)));
		}, t = (e) => {
			let t = parseFloat(this.$input.value);
			isNaN(t) || (this._snapClampSetValue(t + e), this.$input.value = this.getValue());
		}, n = (e) => {
			e.key === "Enter" && this.$input.blur(), e.code === "ArrowUp" && (e.preventDefault(), t(this._step * this._arrowKeyMultiplier(e))), e.code === "ArrowDown" && (e.preventDefault(), t(this._step * this._arrowKeyMultiplier(e) * -1));
		}, r = (e) => {
			this._inputFocused && (e.preventDefault(), t(this._step * this._normalizeMouseWheel(e)));
		}, i = !1, a, o, s, c, l, u = (e) => {
			a = e.clientX, o = s = e.clientY, i = !0, c = this.getValue(), l = 0, window.addEventListener("mousemove", d), window.addEventListener("mouseup", f);
		}, d = (e) => {
			if (i) {
				let t = e.clientX - a, n = e.clientY - o;
				Math.abs(n) > 5 ? (e.preventDefault(), this.$input.blur(), i = !1, this._setDraggingStyle(!0, "vertical")) : Math.abs(t) > 5 && f();
			}
			if (!i) {
				let t = e.clientY - s;
				l -= t * this._step * this._arrowKeyMultiplier(e), c + l > this._max ? l = this._max - c : c + l < this._min && (l = this._min - c), this._snapClampSetValue(c + l);
			}
			s = e.clientY;
		}, f = () => {
			this._setDraggingStyle(!1, "vertical"), this._callOnFinishChange(), window.removeEventListener("mousemove", d), window.removeEventListener("mouseup", f);
		};
		this.$input.addEventListener("input", e), this.$input.addEventListener("keydown", n), this.$input.addEventListener("wheel", r, { passive: !1 }), this.$input.addEventListener("mousedown", u), this.$input.addEventListener("focus", () => {
			this._inputFocused = !0;
		}), this.$input.addEventListener("blur", () => {
			this._inputFocused = !1, this.updateDisplay(), this._callOnFinishChange();
		});
	}
	_initSlider() {
		this._hasSlider = !0, this.$slider = document.createElement("div"), this.$slider.classList.add("lil-slider"), this.$fill = document.createElement("div"), this.$fill.classList.add("lil-fill"), this.$slider.appendChild(this.$fill), this.$widget.insertBefore(this.$slider, this.$input), this.domElement.classList.add("lil-has-slider");
		let e = (e, t, n, r, i) => (e - t) / (n - t) * (i - r) + r, t = (t) => {
			let n = this.$slider.getBoundingClientRect(), r = e(t, n.left, n.right, this._min, this._max);
			this._snapClampSetValue(r);
		}, n = (e) => {
			this._setDraggingStyle(!0), t(e.clientX), window.addEventListener("mousemove", r), window.addEventListener("mouseup", i);
		}, r = (e) => {
			t(e.clientX);
		}, i = () => {
			this._callOnFinishChange(), this._setDraggingStyle(!1), window.removeEventListener("mousemove", r), window.removeEventListener("mouseup", i);
		}, a = !1, o, s, c = (e) => {
			e.preventDefault(), this._setDraggingStyle(!0), t(e.touches[0].clientX), a = !1;
		}, l = (e) => {
			e.touches.length > 1 || (this._hasScrollBar ? (o = e.touches[0].clientX, s = e.touches[0].clientY, a = !0) : c(e), window.addEventListener("touchmove", u, { passive: !1 }), window.addEventListener("touchend", d));
		}, u = (e) => {
			if (a) {
				let t = e.touches[0].clientX - o, n = e.touches[0].clientY - s;
				Math.abs(t) > Math.abs(n) ? c(e) : (window.removeEventListener("touchmove", u), window.removeEventListener("touchend", d));
			} else e.preventDefault(), t(e.touches[0].clientX);
		}, d = () => {
			this._callOnFinishChange(), this._setDraggingStyle(!1), window.removeEventListener("touchmove", u), window.removeEventListener("touchend", d);
		}, f = this._callOnFinishChange.bind(this), p;
		this.$slider.addEventListener("mousedown", n), this.$slider.addEventListener("touchstart", l, { passive: !1 }), this.$slider.addEventListener("wheel", (e) => {
			if (Math.abs(e.deltaX) < Math.abs(e.deltaY) && this._hasScrollBar) return;
			e.preventDefault();
			let t = this._normalizeMouseWheel(e) * this._step;
			this._snapClampSetValue(this.getValue() + t), this.$input.value = this.getValue(), clearTimeout(p), p = setTimeout(f, 400);
		}, { passive: !1 });
	}
	_setDraggingStyle(e, t = "horizontal") {
		this.$slider && this.$slider.classList.toggle("lil-active", e), document.body.classList.toggle("lil-dragging", e), document.body.classList.toggle(`lil-${t}`, e);
	}
	_getImplicitStep() {
		return this._hasMin && this._hasMax ? (this._max - this._min) / 1e3 : .1;
	}
	_onUpdateMinMax() {
		!this._hasSlider && this._hasMin && this._hasMax && (this._stepExplicit || this.step(this._getImplicitStep(), !1), this._initSlider(), this.updateDisplay());
	}
	_normalizeMouseWheel(e) {
		let { deltaX: t, deltaY: n } = e;
		return Math.floor(e.deltaY) !== e.deltaY && e.wheelDelta && (t = 0, n = -e.wheelDelta / 120, n *= this._stepExplicit ? 1 : 10), t + -n;
	}
	_arrowKeyMultiplier(e) {
		let t = this._stepExplicit ? 1 : 10;
		return e.shiftKey ? t *= 10 : e.altKey && (t /= 10), t;
	}
	_snap(e) {
		let t = 0;
		return this._hasMin ? t = this._min : this._hasMax && (t = this._max), e -= t, e = Math.round(e / this._step) * this._step, e += t, e = parseFloat(e.toPrecision(15)), e;
	}
	_clamp(e) {
		return e < this._min && (e = this._min), e > this._max && (e = this._max), e;
	}
	_snapClampSetValue(e) {
		this.setValue(this._clamp(this._snap(e)));
	}
	get _hasScrollBar() {
		let e = this.parent.root.$children;
		return e.scrollHeight > e.clientHeight;
	}
	get _hasMin() {
		return this._min !== void 0;
	}
	get _hasMax() {
		return this._max !== void 0;
	}
}, de = class extends w {
	constructor(e, t, n, r) {
		super(e, t, n, "lil-option"), this.$select = document.createElement("select"), this.$select.setAttribute("aria-labelledby", this.$name.id), this.$display = document.createElement("div"), this.$display.classList.add("lil-display"), this.$select.addEventListener("change", () => {
			this.setValue(this._values[this.$select.selectedIndex]), this._callOnFinishChange();
		}), this.$select.addEventListener("focus", () => {
			this.$display.classList.add("lil-focus");
		}), this.$select.addEventListener("blur", () => {
			this.$display.classList.remove("lil-focus");
		}), this.$widget.appendChild(this.$select), this.$widget.appendChild(this.$display), this.$disable = this.$select, this.options(r);
	}
	options(e) {
		return this._values = Array.isArray(e) ? e : Object.values(e), this._names = Array.isArray(e) ? e : Object.keys(e), this.$select.replaceChildren(), this._names.forEach((e) => {
			let t = document.createElement("option");
			t.textContent = e, this.$select.appendChild(t);
		}), this.updateDisplay(), this;
	}
	updateDisplay() {
		let e = this.getValue(), t = this._values.indexOf(e);
		return this.$select.selectedIndex = t, this.$display.textContent = t === -1 ? e : this._names[t], this;
	}
}, j = class extends w {
	constructor(e, t, n) {
		super(e, t, n, "lil-string"), this.$input = document.createElement("input"), this.$input.setAttribute("type", "text"), this.$input.setAttribute("spellcheck", "false"), this.$input.setAttribute("aria-labelledby", this.$name.id), this.$input.addEventListener("input", () => {
			this.setValue(this.$input.value);
		}), this.$input.addEventListener("keydown", (e) => {
			e.code === "Enter" && this.$input.blur();
		}), this.$input.addEventListener("blur", () => {
			this._callOnFinishChange();
		}), this.$widget.appendChild(this.$input), this.$disable = this.$input, this.updateDisplay();
	}
	updateDisplay() {
		return this.$input.value = this.getValue(), this;
	}
}, fe = ".lil-gui {\n  font-family: var(--font-family);\n  font-size: var(--font-size);\n  line-height: 1;\n  font-weight: normal;\n  font-style: normal;\n  text-align: left;\n  color: var(--text-color);\n  user-select: none;\n  -webkit-user-select: none;\n  touch-action: manipulation;\n  --background-color: #1f1f1f;\n  --text-color: #ebebeb;\n  --title-background-color: #111111;\n  --title-text-color: #ebebeb;\n  --widget-color: #424242;\n  --hover-color: #4f4f4f;\n  --focus-color: #595959;\n  --number-color: #2cc9ff;\n  --string-color: #a2db3c;\n  --font-size: 11px;\n  --input-font-size: 11px;\n  --font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Arial, sans-serif;\n  --font-family-mono: Menlo, Monaco, Consolas, \"Droid Sans Mono\", monospace;\n  --padding: 4px;\n  --spacing: 4px;\n  --widget-height: 20px;\n  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);\n  --name-width: 45%;\n  --slider-knob-width: 2px;\n  --slider-input-width: 27%;\n  --color-input-width: 27%;\n  --slider-input-min-width: 45px;\n  --color-input-min-width: 45px;\n  --folder-indent: 7px;\n  --widget-padding: 0 0 0 3px;\n  --widget-border-radius: 2px;\n  --checkbox-size: calc(0.75 * var(--widget-height));\n  --scrollbar-width: 5px;\n}\n.lil-gui, .lil-gui * {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n.lil-gui.lil-root {\n  width: var(--width, 245px);\n  display: flex;\n  flex-direction: column;\n  background: var(--background-color);\n}\n.lil-gui.lil-root > .lil-title {\n  background: var(--title-background-color);\n  color: var(--title-text-color);\n}\n.lil-gui.lil-root > .lil-children {\n  overflow-x: hidden;\n  overflow-y: auto;\n}\n.lil-gui.lil-root > .lil-children::-webkit-scrollbar {\n  width: var(--scrollbar-width);\n  height: var(--scrollbar-width);\n  background: var(--background-color);\n}\n.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {\n  border-radius: var(--scrollbar-width);\n  background: var(--focus-color);\n}\n@media (pointer: coarse) {\n  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {\n    --widget-height: 28px;\n    --padding: 6px;\n    --spacing: 6px;\n    --font-size: 13px;\n    --input-font-size: 16px;\n    --folder-indent: 10px;\n    --scrollbar-width: 7px;\n    --slider-input-min-width: 50px;\n    --color-input-min-width: 65px;\n  }\n}\n.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {\n  --widget-height: 28px;\n  --padding: 6px;\n  --spacing: 6px;\n  --font-size: 13px;\n  --input-font-size: 16px;\n  --folder-indent: 10px;\n  --scrollbar-width: 7px;\n  --slider-input-min-width: 50px;\n  --color-input-min-width: 65px;\n}\n.lil-gui.lil-auto-place, .lil-gui.autoPlace {\n  max-height: 100%;\n  position: fixed;\n  top: 0;\n  right: 15px;\n  z-index: 1001;\n}\n\n.lil-controller {\n  display: flex;\n  align-items: center;\n  padding: 0 var(--padding);\n  margin: var(--spacing) 0;\n}\n.lil-controller.lil-disabled {\n  opacity: 0.5;\n}\n.lil-controller.lil-disabled, .lil-controller.lil-disabled * {\n  pointer-events: none !important;\n}\n.lil-controller > .lil-name {\n  min-width: var(--name-width);\n  flex-shrink: 0;\n  white-space: pre;\n  padding-right: var(--spacing);\n  line-height: var(--widget-height);\n}\n.lil-controller .lil-widget {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  min-height: var(--widget-height);\n}\n.lil-controller.lil-string input {\n  color: var(--string-color);\n}\n.lil-controller.lil-boolean {\n  cursor: pointer;\n}\n.lil-controller.lil-color .lil-display {\n  width: 100%;\n  height: var(--widget-height);\n  border-radius: var(--widget-border-radius);\n  position: relative;\n}\n@media (hover: hover) {\n  .lil-controller.lil-color .lil-display:hover:before {\n    content: \" \";\n    display: block;\n    position: absolute;\n    border-radius: var(--widget-border-radius);\n    border: 1px solid #fff9;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    left: 0;\n  }\n}\n.lil-controller.lil-color input[type=color] {\n  opacity: 0;\n  width: 100%;\n  height: 100%;\n  cursor: pointer;\n}\n.lil-controller.lil-color input[type=text] {\n  margin-left: var(--spacing);\n  font-family: var(--font-family-mono);\n  min-width: var(--color-input-min-width);\n  width: var(--color-input-width);\n  flex-shrink: 0;\n}\n.lil-controller.lil-option select {\n  opacity: 0;\n  position: absolute;\n  width: 100%;\n  max-width: 100%;\n}\n.lil-controller.lil-option .lil-display {\n  position: relative;\n  pointer-events: none;\n  border-radius: var(--widget-border-radius);\n  height: var(--widget-height);\n  line-height: var(--widget-height);\n  max-width: 100%;\n  overflow: hidden;\n  word-break: break-all;\n  padding-left: 0.55em;\n  padding-right: 1.75em;\n  background: var(--widget-color);\n}\n@media (hover: hover) {\n  .lil-controller.lil-option .lil-display.lil-focus {\n    background: var(--focus-color);\n  }\n}\n.lil-controller.lil-option .lil-display.lil-active {\n  background: var(--focus-color);\n}\n.lil-controller.lil-option .lil-display:after {\n  font-family: \"lil-gui\";\n  content: \"↕\";\n  position: absolute;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  padding-right: 0.375em;\n}\n.lil-controller.lil-option .lil-widget,\n.lil-controller.lil-option select {\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .lil-controller.lil-option .lil-widget:hover .lil-display {\n    background: var(--hover-color);\n  }\n}\n.lil-controller.lil-number input {\n  color: var(--number-color);\n}\n.lil-controller.lil-number.lil-has-slider input {\n  margin-left: var(--spacing);\n  width: var(--slider-input-width);\n  min-width: var(--slider-input-min-width);\n  flex-shrink: 0;\n}\n.lil-controller.lil-number .lil-slider {\n  width: 100%;\n  height: var(--widget-height);\n  background: var(--widget-color);\n  border-radius: var(--widget-border-radius);\n  padding-right: var(--slider-knob-width);\n  overflow: hidden;\n  cursor: ew-resize;\n  touch-action: pan-y;\n}\n@media (hover: hover) {\n  .lil-controller.lil-number .lil-slider:hover {\n    background: var(--hover-color);\n  }\n}\n.lil-controller.lil-number .lil-slider.lil-active {\n  background: var(--focus-color);\n}\n.lil-controller.lil-number .lil-slider.lil-active .lil-fill {\n  opacity: 0.95;\n}\n.lil-controller.lil-number .lil-fill {\n  height: 100%;\n  border-right: var(--slider-knob-width) solid var(--number-color);\n  box-sizing: content-box;\n}\n\n.lil-dragging .lil-gui {\n  --hover-color: var(--widget-color);\n}\n.lil-dragging * {\n  cursor: ew-resize !important;\n}\n.lil-dragging.lil-vertical * {\n  cursor: ns-resize !important;\n}\n\n.lil-gui .lil-title {\n  height: var(--title-height);\n  font-weight: 600;\n  padding: 0 var(--padding);\n  width: 100%;\n  text-align: left;\n  background: none;\n  text-decoration-skip: objects;\n}\n.lil-gui .lil-title:before {\n  font-family: \"lil-gui\";\n  content: \"▾\";\n  padding-right: 2px;\n  display: inline-block;\n}\n.lil-gui .lil-title:active {\n  background: var(--title-background-color);\n  opacity: 0.75;\n}\n@media (hover: hover) {\n  body:not(.lil-dragging) .lil-gui .lil-title:hover {\n    background: var(--title-background-color);\n    opacity: 0.85;\n  }\n  .lil-gui .lil-title:focus {\n    text-decoration: underline var(--focus-color);\n  }\n}\n.lil-gui.lil-root > .lil-title:focus {\n  text-decoration: none !important;\n}\n.lil-gui.lil-closed > .lil-title:before {\n  content: \"▸\";\n}\n.lil-gui.lil-closed > .lil-children {\n  transform: translateY(-7px);\n  opacity: 0;\n}\n.lil-gui.lil-closed:not(.lil-transition) > .lil-children {\n  display: none;\n}\n.lil-gui.lil-transition > .lil-children {\n  transition-duration: 300ms;\n  transition-property: height, opacity, transform;\n  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);\n  overflow: hidden;\n  pointer-events: none;\n}\n.lil-gui .lil-children:empty:before {\n  content: \"Empty\";\n  padding: 0 var(--padding);\n  margin: var(--spacing) 0;\n  display: block;\n  height: var(--widget-height);\n  font-style: italic;\n  line-height: var(--widget-height);\n  opacity: 0.5;\n}\n.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {\n  border: 0 solid var(--widget-color);\n  border-width: 1px 0;\n  transition: border-color 300ms;\n}\n.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {\n  border-bottom-color: transparent;\n}\n.lil-gui + .lil-controller {\n  border-top: 1px solid var(--widget-color);\n  margin-top: 0;\n  padding-top: var(--spacing);\n}\n.lil-gui .lil-gui .lil-gui > .lil-title {\n  border: none;\n}\n.lil-gui .lil-gui .lil-gui > .lil-children {\n  border: none;\n  margin-left: var(--folder-indent);\n  border-left: 2px solid var(--widget-color);\n}\n.lil-gui .lil-gui .lil-controller {\n  border: none;\n}\n\n.lil-gui label, .lil-gui input, .lil-gui button {\n  -webkit-tap-highlight-color: transparent;\n}\n.lil-gui input {\n  border: 0;\n  outline: none;\n  font-family: var(--font-family);\n  font-size: var(--input-font-size);\n  border-radius: var(--widget-border-radius);\n  height: var(--widget-height);\n  background: var(--widget-color);\n  color: var(--text-color);\n  width: 100%;\n}\n@media (hover: hover) {\n  .lil-gui input:hover {\n    background: var(--hover-color);\n  }\n  .lil-gui input:active {\n    background: var(--focus-color);\n  }\n}\n.lil-gui input:disabled {\n  opacity: 1;\n}\n.lil-gui input[type=text],\n.lil-gui input[type=number] {\n  padding: var(--widget-padding);\n  -moz-appearance: textfield;\n}\n.lil-gui input[type=text]:focus,\n.lil-gui input[type=number]:focus {\n  background: var(--focus-color);\n}\n.lil-gui input[type=checkbox] {\n  appearance: none;\n  width: var(--checkbox-size);\n  height: var(--checkbox-size);\n  border-radius: var(--widget-border-radius);\n  text-align: center;\n  cursor: pointer;\n}\n.lil-gui input[type=checkbox]:checked:before {\n  font-family: \"lil-gui\";\n  content: \"✓\";\n  font-size: var(--checkbox-size);\n  line-height: var(--checkbox-size);\n}\n@media (hover: hover) {\n  .lil-gui input[type=checkbox]:focus {\n    box-shadow: inset 0 0 0 1px var(--focus-color);\n  }\n}\n.lil-gui button {\n  outline: none;\n  cursor: pointer;\n  font-family: var(--font-family);\n  font-size: var(--font-size);\n  color: var(--text-color);\n  width: 100%;\n  border: none;\n}\n.lil-gui .lil-controller button {\n  height: var(--widget-height);\n  text-transform: none;\n  background: var(--widget-color);\n  border-radius: var(--widget-border-radius);\n}\n@media (hover: hover) {\n  .lil-gui .lil-controller button:hover {\n    background: var(--hover-color);\n  }\n  .lil-gui .lil-controller button:focus {\n    box-shadow: inset 0 0 0 1px var(--focus-color);\n  }\n}\n.lil-gui .lil-controller button:active {\n  background: var(--focus-color);\n}\n\n@font-face {\n  font-family: \"lil-gui\";\n  src: url(\"data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=\") format(\"woff2\");\n}";
function pe(e) {
	let t = document.createElement("style");
	t.innerHTML = e;
	let n = document.querySelector("head link[rel=stylesheet], head style");
	n ? document.head.insertBefore(t, n) : document.head.appendChild(t);
}
var M = !1, me = class e {
	constructor({ parent: e, autoPlace: t = e === void 0, container: n, width: r, title: i = "Controls", closeFolders: a = !1, injectStyles: o = !0, touchStyles: s = !0 } = {}) {
		this.parent = e, this.root = e ? e.root : this, this.children = [], this.controllers = [], this.folders = [], this._closed = !1, this._hidden = !1, this.domElement = document.createElement("div"), this.domElement.classList.add("lil-gui"), this.$title = document.createElement("button"), this.$title.classList.add("lil-title"), this.$title.setAttribute("aria-expanded", !0), this.$title.addEventListener("click", () => this.openAnimated(this._closed)), this.$title.addEventListener("touchstart", () => {}, { passive: !0 }), this.$children = document.createElement("div"), this.$children.classList.add("lil-children"), this.domElement.appendChild(this.$title), this.domElement.appendChild(this.$children), this.title(i), this.parent ? (this.parent.children.push(this), this.parent.folders.push(this), this.parent.$children.appendChild(this.domElement)) : (this.domElement.classList.add("lil-root"), s && this.domElement.classList.add("lil-allow-touch-styles"), !M && o && (pe(fe), M = !0), n ? n.appendChild(this.domElement) : t && (this.domElement.classList.add("lil-auto-place", "autoPlace"), document.body.appendChild(this.domElement)), r && this.domElement.style.setProperty("--width", r + "px"), this._closeFolders = a);
	}
	add(e, t, n, r, i) {
		if (Object(n) === n) return new de(this, e, t, n);
		let a = e[t];
		switch (typeof a) {
			case "number": return new ue(this, e, t, n, r, i);
			case "boolean": return new T(this, e, t);
			case "string": return new j(this, e, t);
			case "function": return new A(this, e, t);
		}
		console.error("gui.add failed\n	property:", t, "\n	object:", e, "\n	value:", a);
	}
	addColor(e, t, n = 1) {
		return new le(this, e, t, n);
	}
	addFolder(t) {
		let n = new e({
			parent: this,
			title: t
		});
		return this.root._closeFolders && n.close(), n;
	}
	load(e, t = !0) {
		return e.controllers && this.controllers.forEach((t) => {
			t instanceof A || t._name in e.controllers && t.load(e.controllers[t._name]);
		}), t && e.folders && this.folders.forEach((t) => {
			t._title in e.folders && t.load(e.folders[t._title]);
		}), this;
	}
	save(e = !0) {
		let t = {
			controllers: {},
			folders: {}
		};
		return this.controllers.forEach((e) => {
			if (!(e instanceof A)) {
				if (e._name in t.controllers) throw Error(`Cannot save GUI with duplicate property "${e._name}"`);
				t.controllers[e._name] = e.save();
			}
		}), e && this.folders.forEach((e) => {
			if (e._title in t.folders) throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);
			t.folders[e._title] = e.save();
		}), t;
	}
	open(e = !0) {
		return this._setClosed(!e), this.$title.setAttribute("aria-expanded", !this._closed), this.domElement.classList.toggle("lil-closed", this._closed), this;
	}
	close() {
		return this.open(!1);
	}
	_setClosed(e) {
		this._closed !== e && (this._closed = e, this._callOnOpenClose(this));
	}
	show(e = !0) {
		return this._hidden = !e, this.domElement.style.display = this._hidden ? "none" : "", this;
	}
	hide() {
		return this.show(!1);
	}
	openAnimated(e = !0) {
		return this._setClosed(!e), this.$title.setAttribute("aria-expanded", !this._closed), requestAnimationFrame(() => {
			let t = this.$children.clientHeight;
			this.$children.style.height = t + "px", this.domElement.classList.add("lil-transition");
			let n = (e) => {
				e.target === this.$children && (this.$children.style.height = "", this.domElement.classList.remove("lil-transition"), this.$children.removeEventListener("transitionend", n));
			};
			this.$children.addEventListener("transitionend", n);
			let r = e ? this.$children.scrollHeight : 0;
			this.domElement.classList.toggle("lil-closed", !e), requestAnimationFrame(() => {
				this.$children.style.height = r + "px";
			});
		}), this;
	}
	title(e) {
		return this._title = e, this.$title.textContent = e, this;
	}
	reset(e = !0) {
		return (e ? this.controllersRecursive() : this.controllers).forEach((e) => e.reset()), this;
	}
	onChange(e) {
		return this._onChange = e, this;
	}
	_callOnChange(e) {
		this.parent && this.parent._callOnChange(e), this._onChange !== void 0 && this._onChange.call(this, {
			object: e.object,
			property: e.property,
			value: e.getValue(),
			controller: e
		});
	}
	onFinishChange(e) {
		return this._onFinishChange = e, this;
	}
	_callOnFinishChange(e) {
		this.parent && this.parent._callOnFinishChange(e), this._onFinishChange !== void 0 && this._onFinishChange.call(this, {
			object: e.object,
			property: e.property,
			value: e.getValue(),
			controller: e
		});
	}
	onOpenClose(e) {
		return this._onOpenClose = e, this;
	}
	_callOnOpenClose(e) {
		this.parent && this.parent._callOnOpenClose(e), this._onOpenClose !== void 0 && this._onOpenClose.call(this, e);
	}
	destroy() {
		this.parent && (this.parent.children.splice(this.parent.children.indexOf(this), 1), this.parent.folders.splice(this.parent.folders.indexOf(this), 1)), this.domElement.parentElement && this.domElement.parentElement.removeChild(this.domElement), Array.from(this.children).forEach((e) => e.destroy());
	}
	controllersRecursive() {
		let e = Array.from(this.controllers);
		return this.folders.forEach((t) => {
			e = e.concat(t.controllersRecursive());
		}), e;
	}
	foldersRecursive() {
		let e = Array.from(this.folders);
		return this.folders.forEach((t) => {
			e = e.concat(t.foldersRecursive());
		}), e;
	}
}, N = new n(), P = new S(), F = class extends e {
	constructor() {
		super(), this.isLineSegmentsGeometry = !0, this.type = "LineSegmentsGeometry", this.setIndex([
			0,
			2,
			1,
			2,
			3,
			1,
			2,
			4,
			3,
			4,
			5,
			3,
			4,
			6,
			5,
			6,
			7,
			5
		]), this.setAttribute("position", new r([
			-1,
			2,
			0,
			1,
			2,
			0,
			-1,
			1,
			0,
			1,
			1,
			0,
			-1,
			0,
			0,
			1,
			0,
			0,
			-1,
			-1,
			0,
			1,
			-1,
			0
		], 3)), this.setAttribute("uv", new r([
			-1,
			2,
			1,
			2,
			-1,
			1,
			1,
			1,
			-1,
			-1,
			1,
			-1,
			-1,
			-2,
			1,
			-2
		], 2));
	}
	applyMatrix4(e) {
		let t = this.attributes.instanceStart, n = this.attributes.instanceEnd;
		return t !== void 0 && (t.applyMatrix4(e), n.applyMatrix4(e), t.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
	}
	setPositions(e) {
		let t;
		e instanceof Float32Array ? t = e : Array.isArray(e) && (t = new Float32Array(e));
		let n = new f(t, 6, 1);
		return this.setAttribute("instanceStart", new d(n, 3, 0)), this.setAttribute("instanceEnd", new d(n, 3, 3)), this.instanceCount = this.attributes.instanceStart.count, this.computeBoundingBox(), this.computeBoundingSphere(), this;
	}
	setColors(e) {
		let t;
		e instanceof Float32Array ? t = e : Array.isArray(e) && (t = new Float32Array(e));
		let n = new f(t, 6, 1);
		return this.setAttribute("instanceColorStart", new d(n, 3, 0)), this.setAttribute("instanceColorEnd", new d(n, 3, 3)), this;
	}
	fromWireframeGeometry(e) {
		return this.setPositions(e.attributes.position.array), this;
	}
	fromEdgesGeometry(e) {
		return this.setPositions(e.attributes.position.array), this;
	}
	fromMesh(e) {
		return this.fromWireframeGeometry(new t(e.geometry)), this;
	}
	fromLineSegments(e) {
		let t = e.geometry;
		return this.setPositions(t.attributes.position.array), this;
	}
	computeBoundingBox() {
		this.boundingBox === null && (this.boundingBox = new n());
		let e = this.attributes.instanceStart, t = this.attributes.instanceEnd;
		e !== void 0 && t !== void 0 && (this.boundingBox.setFromBufferAttribute(e), N.setFromBufferAttribute(t), this.boundingBox.union(N));
	}
	computeBoundingSphere() {
		this.boundingSphere === null && (this.boundingSphere = new b()), this.boundingBox === null && this.computeBoundingBox();
		let e = this.attributes.instanceStart, t = this.attributes.instanceEnd;
		if (e !== void 0 && t !== void 0) {
			let n = this.boundingSphere.center;
			this.boundingBox.getCenter(n);
			let r = 0;
			for (let i = 0, a = e.count; i < a; i++) P.fromBufferAttribute(e, i), r = Math.max(r, n.distanceToSquared(P)), P.fromBufferAttribute(t, i), r = Math.max(r, n.distanceToSquared(P));
			this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.", this);
		}
	}
	toJSON() {}
};
u.line = {
	worldUnits: { value: 1 },
	linewidth: { value: 1 },
	resolution: { value: new g() },
	dashOffset: { value: 0 },
	dashScale: { value: 1 },
	dashSize: { value: 1 },
	gapSize: { value: 1 }
}, x.line = {
	uniforms: C.merge([
		u.common,
		u.fog,
		u.line
	]),
	vertexShader: "\n		#include <common>\n		#include <color_pars_vertex>\n		#include <fog_pars_vertex>\n		#include <logdepthbuf_pars_vertex>\n		#include <clipping_planes_pars_vertex>\n\n		uniform float linewidth;\n		uniform vec2 resolution;\n\n		attribute vec3 instanceStart;\n		attribute vec3 instanceEnd;\n\n		attribute vec3 instanceColorStart;\n		attribute vec3 instanceColorEnd;\n\n		#ifdef WORLD_UNITS\n\n			varying vec4 worldPos;\n			varying vec3 worldStart;\n			varying vec3 worldEnd;\n\n			#ifdef USE_DASH\n\n				varying vec2 vUv;\n\n			#endif\n\n		#else\n\n			varying vec2 vUv;\n\n		#endif\n\n		#ifdef USE_DASH\n\n			uniform float dashScale;\n			attribute float instanceDistanceStart;\n			attribute float instanceDistanceEnd;\n			varying float vLineDistance;\n\n		#endif\n\n		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {\n\n			// compute the interpolation factor needed to trim the segment so it terminates\n			// between the camera plane and the near plane\n\n			// conservative estimate of the near plane\n			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column\n			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column\n\n			// we need different nearEstimate formula for reversed and default depth buffer\n			// a is positive with a reversed depth buffer so it can be used for controlling the code flow\n			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );\n\n			return ( nearEstimate - start.z ) / ( end.z - start.z );\n\n		}\n\n		void main() {\n\n			#ifdef USE_COLOR\n\n				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;\n\n			#endif\n\n			float aspect = resolution.x / resolution.y;\n\n			// camera space\n			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );\n			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );\n\n			#ifdef USE_DASH\n\n				float lineDistanceStart = dashScale * instanceDistanceStart;\n				float lineDistanceEnd = dashScale * instanceDistanceEnd;\n\n			#endif\n\n			#ifdef WORLD_UNITS\n\n				worldStart = start.xyz;\n				worldEnd = end.xyz;\n\n			#else\n\n				vUv = uv;\n\n			#endif\n\n			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane\n			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space\n			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly\n			// perhaps there is a more elegant solution -- WestLangley\n\n			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column\n\n			if ( perspective ) {\n\n				if ( start.z < 0.0 && end.z >= 0.0 ) {\n\n					float alpha = trimSegmentAlpha( start, end );\n					end.xyz = mix( start.xyz, end.xyz, alpha );\n\n					#ifdef USE_DASH\n\n						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );\n\n					#endif\n\n				} else if ( end.z < 0.0 && start.z >= 0.0 ) {\n\n					float alpha = trimSegmentAlpha( end, start );\n					start.xyz = mix( end.xyz, start.xyz, alpha );\n\n					#ifdef USE_DASH\n\n						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );\n\n					#endif\n\n				}\n\n			}\n\n			#ifdef USE_DASH\n\n				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;\n				vUv = uv;\n\n			#endif\n\n			// clip space\n			vec4 clipStart = projectionMatrix * start;\n			vec4 clipEnd = projectionMatrix * end;\n\n			// ndc space\n			vec3 ndcStart = clipStart.xyz / clipStart.w;\n			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;\n\n			// direction\n			vec2 dir = ndcEnd.xy - ndcStart.xy;\n\n			// account for clip-space aspect ratio\n			dir.x *= aspect;\n			dir = normalize( dir );\n\n			#ifdef WORLD_UNITS\n\n				vec3 worldDir = normalize( end.xyz - start.xyz );\n				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );\n				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );\n				vec3 worldFwd = cross( worldDir, worldUp );\n				worldPos = position.y < 0.5 ? start: end;\n\n				// height offset\n				float hw = linewidth * 0.5;\n				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;\n\n				// don't extend the line if we're rendering dashes because we\n				// won't be rendering the endcaps\n				#ifndef USE_DASH\n\n					// cap extension\n					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;\n\n					// add width to the box\n					worldPos.xyz += worldFwd * hw;\n\n					// endcaps\n					if ( position.y > 1.0 || position.y < 0.0 ) {\n\n						worldPos.xyz -= worldFwd * 2.0 * hw;\n\n					}\n\n				#endif\n\n				// project the worldpos\n				vec4 clip = projectionMatrix * worldPos;\n\n				// shift the depth of the projected points so the line\n				// segments overlap neatly\n				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;\n\n				// only shift the depth of vertices in front of the camera (#35137)\n				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;\n\n			#else\n\n				vec2 offset = vec2( dir.y, - dir.x );\n				// undo aspect ratio adjustment\n				dir.x /= aspect;\n				offset.x /= aspect;\n\n				// sign flip\n				if ( position.x < 0.0 ) offset *= - 1.0;\n\n				// endcaps\n				if ( position.y < 0.0 ) {\n\n					offset += - dir;\n\n				} else if ( position.y > 1.0 ) {\n\n					offset += dir;\n\n				}\n\n				// adjust for linewidth\n				offset *= linewidth;\n\n				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...\n				offset /= resolution.y;\n\n				// select end\n				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;\n\n				// back to clip space\n				offset *= clip.w;\n\n				clip.xy += offset;\n\n			#endif\n\n			gl_Position = clip;\n\n			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation\n\n			#include <logdepthbuf_vertex>\n			#include <clipping_planes_vertex>\n			#include <fog_vertex>\n\n		}\n		",
	fragmentShader: "\n		uniform vec3 diffuse;\n		uniform float opacity;\n		uniform float linewidth;\n\n		#ifdef USE_DASH\n\n			uniform float dashOffset;\n			uniform float dashSize;\n			uniform float gapSize;\n\n		#endif\n\n		varying float vLineDistance;\n\n		#ifdef WORLD_UNITS\n\n			varying vec4 worldPos;\n			varying vec3 worldStart;\n			varying vec3 worldEnd;\n\n			#ifdef USE_DASH\n\n				varying vec2 vUv;\n\n			#endif\n\n		#else\n\n			varying vec2 vUv;\n\n		#endif\n\n		#include <common>\n		#include <color_pars_fragment>\n		#include <fog_pars_fragment>\n		#include <logdepthbuf_pars_fragment>\n		#include <clipping_planes_pars_fragment>\n\n		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {\n\n			float mua;\n			float mub;\n\n			vec3 p13 = p1 - p3;\n			vec3 p43 = p4 - p3;\n\n			vec3 p21 = p2 - p1;\n\n			float d1343 = dot( p13, p43 );\n			float d4321 = dot( p43, p21 );\n			float d1321 = dot( p13, p21 );\n			float d4343 = dot( p43, p43 );\n			float d2121 = dot( p21, p21 );\n\n			float denom = d2121 * d4343 - d4321 * d4321;\n\n			float numer = d1343 * d4321 - d1321 * d4343;\n\n			mua = numer / denom;\n			mua = clamp( mua, 0.0, 1.0 );\n			mub = ( d1343 + d4321 * ( mua ) ) / d4343;\n			mub = clamp( mub, 0.0, 1.0 );\n\n			return vec2( mua, mub );\n\n		}\n\n		void main() {\n\n			float alpha = opacity;\n			vec4 diffuseColor = vec4( diffuse, alpha );\n\n			#include <clipping_planes_fragment>\n\n			#ifdef USE_DASH\n\n				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps\n\n				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX\n\n			#endif\n\n			#ifdef WORLD_UNITS\n\n				float len;\n\n				if ( isOrthographic ) {\n\n					// View rays are parallel to the z axis so the distance reduces to camera-space XY\n					vec2 lineDir = worldEnd.xy - worldStart.xy;\n					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );\n					len = length( worldStart.xy + lineDir * t - worldPos.xy );\n\n				} else {\n\n					// Find the closest points on the view ray and the line segment\n					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;\n					vec3 lineDir = worldEnd - worldStart;\n					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );\n\n					vec3 p1 = worldStart + lineDir * params.x;\n					vec3 p2 = rayEnd * params.y;\n					vec3 delta = p1 - p2;\n					len = length( delta );\n\n				}\n\n				float norm = len / linewidth;\n\n				#ifndef USE_DASH\n\n					#ifdef USE_ALPHA_TO_COVERAGE\n\n						float dnorm = fwidth( norm );\n						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );\n\n					#else\n\n						if ( norm > 0.5 ) {\n\n							discard;\n\n						}\n\n					#endif\n\n				#endif\n\n			#else\n\n				#ifdef USE_ALPHA_TO_COVERAGE\n\n					// artifacts appear on some hardware if a derivative is taken within a conditional\n					float a = vUv.x;\n					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;\n					float len2 = a * a + b * b;\n					float dlen = fwidth( len2 );\n\n					if ( abs( vUv.y ) > 1.0 ) {\n\n						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );\n\n					}\n\n				#else\n\n					if ( abs( vUv.y ) > 1.0 ) {\n\n						float a = vUv.x;\n						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;\n						float len2 = a * a + b * b;\n\n						if ( len2 > 1.0 ) discard;\n\n					}\n\n				#endif\n\n			#endif\n\n			#include <logdepthbuf_fragment>\n			#include <color_fragment>\n\n			gl_FragColor = vec4( diffuseColor.rgb, alpha );\n\n			#include <tonemapping_fragment>\n			#include <colorspace_fragment>\n			#include <fog_fragment>\n			#include <premultiplied_alpha_fragment>\n\n		}\n		"
};
var I = class extends _ {
	constructor(e) {
		super({
			type: "LineMaterial",
			uniforms: C.clone(x.line.uniforms),
			vertexShader: x.line.vertexShader,
			fragmentShader: x.line.fragmentShader,
			clipping: !0
		}), this.isLineMaterial = !0, this.setValues(e);
	}
	get color() {
		return this.uniforms.diffuse.value;
	}
	set color(e) {
		this.uniforms.diffuse.value = e;
	}
	get worldUnits() {
		return "WORLD_UNITS" in this.defines;
	}
	set worldUnits(e) {
		e === !0 !== this.worldUnits && (this.needsUpdate = !0), e === !0 ? this.defines.WORLD_UNITS = "" : delete this.defines.WORLD_UNITS;
	}
	get linewidth() {
		return this.uniforms.linewidth.value;
	}
	set linewidth(e) {
		this.uniforms.linewidth && (this.uniforms.linewidth.value = e);
	}
	get dashed() {
		return "USE_DASH" in this.defines;
	}
	set dashed(e) {
		e === !0 !== this.dashed && (this.needsUpdate = !0), e === !0 ? this.defines.USE_DASH = "" : delete this.defines.USE_DASH;
	}
	get dashScale() {
		return this.uniforms.dashScale.value;
	}
	set dashScale(e) {
		this.uniforms.dashScale.value = e;
	}
	get dashSize() {
		return this.uniforms.dashSize.value;
	}
	set dashSize(e) {
		this.uniforms.dashSize.value = e;
	}
	get dashOffset() {
		return this.uniforms.dashOffset.value;
	}
	set dashOffset(e) {
		this.uniforms.dashOffset.value = e;
	}
	get gapSize() {
		return this.uniforms.gapSize.value;
	}
	set gapSize(e) {
		this.uniforms.gapSize.value = e;
	}
	get opacity() {
		return this.uniforms.opacity.value;
	}
	set opacity(e) {
		this.uniforms && (this.uniforms.opacity.value = e);
	}
	get resolution() {
		return this.uniforms.resolution.value;
	}
	set resolution(e) {
		this.uniforms.resolution.value.copy(e);
	}
	get alphaToCoverage() {
		return "USE_ALPHA_TO_COVERAGE" in this.defines;
	}
	set alphaToCoverage(e) {
		this.defines && (e === !0 !== this.alphaToCoverage && (this.needsUpdate = !0), e === !0 ? this.defines.USE_ALPHA_TO_COVERAGE = "" : delete this.defines.USE_ALPHA_TO_COVERAGE);
	}
}, L = new l(), R = new S(), z = new S(), B = new l(), V = new l(), H = new l(), U = new S(), W = new h(), G = new i(), K = new S(), q = new n(), J = new b(), Y = new l(), X, Z;
function Q(e, t, n) {
	return Y.set(0, 0, -t, 1).applyMatrix4(e.projectionMatrix), Y.multiplyScalar(1 / Y.w), Y.x = Z / n.width, Y.y = Z / n.height, Y.applyMatrix4(e.projectionMatrixInverse), Y.multiplyScalar(1 / Y.w), Math.abs(Math.max(Y.x, Y.y));
}
function he(e, t) {
	let n = e.matrixWorld, r = e.geometry, i = r.attributes.instanceStart, a = r.attributes.instanceEnd, o = Math.min(r.instanceCount, i.count);
	for (let r = 0, s = o; r < s; r++) {
		G.start.fromBufferAttribute(i, r), G.end.fromBufferAttribute(a, r), G.applyMatrix4(n);
		let o = new S(), s = new S();
		X.distanceSqToSegment(G.start, G.end, s, o), s.distanceTo(o) < Z * .5 && t.push({
			point: s,
			pointOnLine: o,
			distance: X.origin.distanceTo(s),
			object: e,
			face: null,
			faceIndex: r,
			uv: null,
			uv1: null
		});
	}
}
function ge(e, t, n) {
	let r = t.projectionMatrix, i = e.material.resolution, a = e.matrixWorld, o = e.geometry, s = o.attributes.instanceStart, c = o.attributes.instanceEnd, l = Math.min(o.instanceCount, s.count), u = -t.near;
	X.at(1, H), H.w = 1, H.applyMatrix4(t.matrixWorldInverse), H.applyMatrix4(r), H.multiplyScalar(1 / H.w), H.x *= i.x / 2, H.y *= i.y / 2, H.z = 0, U.copy(H), W.multiplyMatrices(t.matrixWorldInverse, a);
	for (let t = 0, o = l; t < o; t++) {
		if (B.fromBufferAttribute(s, t), V.fromBufferAttribute(c, t), B.w = 1, V.w = 1, B.applyMatrix4(W), V.applyMatrix4(W), B.z > u && V.z > u) continue;
		if (B.z > u) {
			let e = B.z - V.z, t = (B.z - u) / e;
			B.lerp(V, t);
		} else if (V.z > u) {
			let e = V.z - B.z, t = (V.z - u) / e;
			V.lerp(B, t);
		}
		B.applyMatrix4(r), V.applyMatrix4(r), B.multiplyScalar(1 / B.w), V.multiplyScalar(1 / V.w), B.x *= i.x / 2, B.y *= i.y / 2, V.x *= i.x / 2, V.y *= i.y / 2, G.start.copy(B), G.start.z = 0, G.end.copy(V), G.end.z = 0;
		let o = G.closestPointToPointParameter(U, !0);
		G.at(o, K);
		let l = m.lerp(B.z, V.z, o), d = l >= -1 && l <= 1, f = U.distanceTo(K) < Z * .5;
		if (d && f) {
			G.start.fromBufferAttribute(s, t), G.end.fromBufferAttribute(c, t), G.start.applyMatrix4(a), G.end.applyMatrix4(a);
			let r = new S(), i = new S();
			X.distanceSqToSegment(G.start, G.end, i, r), n.push({
				point: i,
				pointOnLine: r,
				distance: X.origin.distanceTo(i),
				object: e,
				face: null,
				faceIndex: t,
				uv: null,
				uv1: null
			});
		}
	}
}
var _e = class extends c {
	constructor(e = new F(), t = new I({ color: Math.random() * 16777215 })) {
		super(e, t), this.isLineSegments2 = !0, this.type = "LineSegments2";
	}
	computeLineDistances() {
		let e = this.geometry, t = e.attributes.instanceStart, n = e.attributes.instanceEnd, r = new Float32Array(2 * t.count);
		for (let e = 0, i = 0, a = t.count; e < a; e++, i += 2) R.fromBufferAttribute(t, e), z.fromBufferAttribute(n, e), r[i] = i === 0 ? 0 : r[i - 1], r[i + 1] = r[i] + R.distanceTo(z);
		let i = new f(r, 2, 1);
		return e.setAttribute("instanceDistanceStart", new d(i, 1, 0)), e.setAttribute("instanceDistanceEnd", new d(i, 1, 1)), this;
	}
	raycast(e, t) {
		let n = this.material.worldUnits, r = e.camera;
		if (r === null && !n && console.error("LineSegments2: \"Raycaster.camera\" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false."), n === !1 && (this.material.resolution.x === 0 || this.material.resolution.y === 0)) return;
		let i = e.params.Line2 === void 0 ? 0 : e.params.Line2.threshold || 0;
		X = e.ray;
		let a = this.matrixWorld, o = this.geometry, s = this.material;
		Z = s.linewidth + i, o.boundingSphere === null && o.computeBoundingSphere(), J.copy(o.boundingSphere).applyMatrix4(a);
		let c;
		if (c = n ? Z * .5 : Q(r, Math.max(r.near, J.distanceToPoint(X.origin)), s.resolution), J.radius += c, X.intersectsSphere(J) === !1) return;
		o.boundingBox === null && o.computeBoundingBox(), q.copy(o.boundingBox).applyMatrix4(a);
		let l;
		l = n ? Z * .5 : Q(r, Math.max(r.near, q.distanceToPoint(X.origin)), s.resolution), q.expandByScalar(l), X.intersectsBox(q) !== !1 && (n ? he(this, t) : ge(this, r, t));
	}
	onBeforeRender(e) {
		let t = this.material.uniforms;
		t && t.resolution && (e.getViewport(L), this.material.uniforms.resolution.value.set(L.z, L.w));
	}
}, $ = [
	"#6b5d52",
	"#2e2420",
	"#8a5a35",
	"#c0803a",
	"#d8a050"
];
function ve(e, t, n = 2.5) {
	let { nodes: r } = e, i = new Float32Array((r.length - 1) * 6), a = new Float32Array((r.length - 1) * 6), o = new v(), s = 0;
	for (let e of r) {
		if (e.parent < 0) continue;
		let n = r[e.parent];
		t === "order" || e.limb < 0 ? o.set($[Math.min(e.order, $.length - 1)]) : o.setHSL(e.limb * .618034 % 1, .65, e.order === 1 ? .28 : .45), i.set([
			n.pos[0],
			n.pos[1],
			n.pos[2],
			e.pos[0],
			e.pos[1],
			e.pos[2]
		], s * 6), a.set([
			o.r,
			o.g,
			o.b,
			o.r,
			o.g,
			o.b
		], s * 6), s++;
	}
	let c = new F();
	return c.setPositions(i), c.setColors(a), new _e(c, new I({
		vertexColors: !0,
		linewidth: n,
		worldUnits: !1
	}));
}
function ye() {
	let e = new a(), t = new o({
		color: "#b9ab96",
		transparent: !0,
		opacity: .5
	});
	for (let n = 1; n <= 4; n++) {
		let r = [];
		for (let e = 0; e <= 96; e++) {
			let t = e / 96 * Math.PI * 2;
			r.push(new S(Math.cos(t) * n, 0, Math.sin(t) * n));
		}
		e.add(new p(new y().setFromPoints(r), t));
	}
	return e;
}
// src/lab/panel.ts
function be(e) {
	let t = e.viewer, n = ye();
	t.scene.add(n);
	let r = {
		seed: Number(e.seed) || 0,
		stage: "full",
		display: "mesh",
		color: "bark",
		showAttractors: !1,
		showGround: !0,
		autoRotate: t.controls.autoRotate,
		background: "#f4efe6",
		growth: e.growth,
		growSeconds: 7,
		glow: re,
		nodes: 0,
		trunkDiameterCm: 0,
		genMs: 0,
		vertices: 0,
		leaves: 0
	}, i = null, a = null, o = (e) => {
		e && (t.scene.remove(e), e.geometry.dispose(), e.material.dispose());
	};
	function c() {
		o(i), i = null, o(a), a = null;
		let n = r.stage === "scaffold" ? oe(e.seed, e.params) : e.tree;
		if (!n) return;
		let c = r.display === "mesh" && r.stage === "full" && r.color === "bark";
		if (e.branch && (e.branch.visible = c), e.leaves && (e.leaves.visible = r.stage === "full"), e.anchorLayer.group.visible = r.stage === "full", c || (i = r.display === "lines" ? ve(n, r.color === "bark" ? "order" : "limb") : ne(n, r.color), "setGrowth" in i && i.setGrowth(e.growth), t.scene.add(i)), r.showAttractors && e.tree?.attractors) {
			let n = new y();
			n.setAttribute("position", new s(e.tree.attractors, 3)), a = new ie(n, new ee({
				color: "#e07a2e",
				size: .035,
				transparent: !0,
				opacity: .6
			})), t.scene.add(a);
		}
		t.requestRender();
	}
	function l() {
		let t = e.tree;
		t && (r.nodes = t.nodes.length, r.trunkDiameterCm = Math.round(t.nodes[0].radius * 2e3) / 10, r.vertices = e.branch?.geometry.getAttribute("position").count ?? 0, r.leaves = e.leaves?.count ?? 0, m.forEach((e) => e.updateDisplay()));
	}
	function u() {
		let t = performance.now();
		e.seed = r.seed, e.regrow(), r.genMs = Math.round(performance.now() - t), e.leaves?.setGlow(r.glow), c(), l();
	}
	let d = t.onAfterRender(() => {
		Math.abs(r.growth - e.growth) > 1e-4 && (r.growth = e.growth, g.updateDisplay(), i && "setGrowth" in i && i.setGrowth(e.growth));
	}), f = () => p.controllersRecursive().forEach((e) => e.updateDisplay()), p = new me({
		title: "Maple lab",
		injectStyles: !1
	});
	p.add(r, "seed", 0, 9999, 1).onFinishChange(u), p.add({ random: () => {
		r.seed = Math.floor(Math.random() * 1e4), f(), u();
	} }, "random").name("random seed"), p.add(r, "stage", ["scaffold", "full"]).onChange(c);
	let m = [
		p.add(r, "nodes").name("node count").disable(),
		p.add(r, "trunkDiameterCm").name("trunk Ø at ground, cm").disable(),
		p.add(r, "genMs").name("generation, ms").disable(),
		p.add(r, "vertices").name("branch vertices").disable(),
		p.add(r, "leaves").name("leaves").disable()
	], h = p.addFolder("Growth animation");
	h.add({ play: () => e.playGrowth(r.growSeconds) }, "play").name("▶ grow");
	let g = h.add(r, "growth", 0, te, .001).onChange((t) => {
		e.stopGrowth(), e.setGrowth(t), i && "setGrowth" in i && i.setGrowth(t);
	});
	h.add(r, "growSeconds", 1, 20, .5).name("duration, s");
	let _ = {
		Trunk: ["trunkHeight", "trunkLean"],
		Limbs: [
			"limbCount",
			"limbLength",
			"limbAngle",
			"endElevation",
			"bendRate",
			"riseLength",
			"azimuthJitter",
			"asymmetry",
			"baseTwist"
		],
		"Shape of limbs": [
			"sinuosity",
			"internode",
			"tortuosity",
			"tortuosityScale",
			"horizontalCount",
			"horizontalReach",
			"forkDepth",
			"forkAngle",
			"twinChance"
		],
		"Crown (attractors)": [
			"attractorCount",
			"crownMargin",
			"crownTop",
			"shellThickness",
			"topLayer",
			"hangDepth",
			"crownNoise"
		],
		"Twigs (space colonization)": [
			"influenceRadius",
			"killDistance",
			"scSegment",
			"inertia",
			"gravitropism",
			"scRandom",
			"budSpacing",
			"budStart",
			"minTwigLength",
			"oppositeChance",
			"maxIterations"
		],
		Leaves: [
			"leafDensity",
			"leafSize",
			"leafSizeJitter",
			"leafZone",
			"pairSpacing",
			"leafDroop",
			"redness",
			"verticalGradient",
			"colorNoise",
			"driedShare"
		],
		Thickness: [
			"tipRadius",
			"pipeExponent",
			"lengthTaper",
			"baseFlare"
		],
		Geometry: ["segmentLength"]
	}, v = () => {
		e.rebuildLeaves(), e.leaves?.setGlow(r.glow), c(), l();
	};
	for (let [n, i] of Object.entries(_)) {
		let a = p.addFolder(n);
		for (let t of i) {
			let [r, i, o] = ae[t];
			a.add(e.params, t, r, i, o).onFinishChange(n === "Leaves" ? v : u);
		}
		n === "Leaves" && (a.add(e, "showLeaves").name("show leaves").onChange(v), a.add(e, "leafStyle", [
			"fernleaf",
			"fullmoon",
			"lace"
		]).name("leaf shape").onChange(v), a.add(r, "glow", 0, 1.5, .01).name("translucency").onChange((n) => {
			e.leaves?.setGlow(n), t.requestRender();
		})), a.close();
	}
	let b = p.addFolder("View");
	return b.add({ samara: "ivory" }, "samara", [
		"ivory",
		"green",
		"crimson"
	]).name("samara colour").onChange((t) => e.anchorLayer.setStyle(t)), b.add(r, "display", [
		"mesh",
		"tubes",
		"lines"
	]).onChange(c), b.add(r, "color", ["bark", "limb"]).name("colour").onChange(c), b.add(r, "showAttractors").name("show attractors").onChange(c), b.add(r, "showGround").name("ground rings").onChange((e) => {
		n.visible = e, t.requestRender();
	}), b.add(r, "autoRotate").name("auto-rotate").onChange((e) => t.setAutoRotate(e)), b.addColor(r, "background").onChange((e) => t.setBackground(e)), p.add({ reset: () => {
		Object.assign(e.params, se), f(), u();
	} }, "reset").name("reset parameters"), l(), { dispose: () => {
		d(), o(i), o(a), t.scene.remove(n), p.destroy();
	} };
}
export { be as attachPanel };
