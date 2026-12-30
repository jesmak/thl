/*! thl-card 3.0.1 | MIT License | Includes a map adapted from Hyvinvointialueet.svg by Fenn-O-maniC, CC BY-SA 4.0, see https://github.com/jesmak/thl/blob/main/LICENSE-map */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i5 = decorators.length - 1, decorator; i5 >= 0; i5--)
    if (decorator = decorators[i5])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t3, e5, o7) {
    if (this._$cssResult$ = true, o7 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t3, this.t = e5;
  }
  get styleSheet() {
    let t3 = this.o;
    const s4 = this.t;
    if (e && void 0 === t3) {
      const e5 = void 0 !== s4 && 1 === s4.length;
      e5 && (t3 = o.get(s4)), void 0 === t3 && ((this.o = t3 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t3));
    }
    return t3;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, s);
var i = (t3, ...e5) => {
  const o7 = 1 === t3.length ? t3[0] : e5.reduce((e6, s4, o8) => e6 + ((t4) => {
    if (true === t4._$cssResult$) return t4.cssText;
    if ("number" == typeof t4) return t4;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t3[o8 + 1], t3[0]);
  return new n(o7, t3, s);
};
var S = (s4, o7) => {
  if (e) s4.adoptedStyleSheets = o7.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
  else for (const e5 of o7) {
    const o8 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o8.setAttribute("nonce", n5), o8.textContent = e5.cssText, s4.appendChild(o8);
  }
};
var c = e ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
  let e5 = "";
  for (const s4 of t4.cssRules) e5 += s4.cssText;
  return r(e5);
})(t3) : t3;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t3, s4) => t3;
var u = { toAttribute(t3, s4) {
  switch (s4) {
    case Boolean:
      t3 = t3 ? l : null;
      break;
    case Object:
    case Array:
      t3 = null == t3 ? t3 : JSON.stringify(t3);
  }
  return t3;
}, fromAttribute(t3, s4) {
  let i5 = t3;
  switch (s4) {
    case Boolean:
      i5 = null !== t3;
      break;
    case Number:
      i5 = null === t3 ? null : Number(t3);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t3);
      } catch (t4) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t3, s4) => !i2(t3, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t3) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t3);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t3, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t3) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t3, s4), !s4.noAccessor) {
      const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t3, i5, s4);
      void 0 !== h3 && e2(this.prototype, t3, h3);
    }
  }
  static getPropertyDescriptor(t3, s4, i5) {
    const { get: e5, set: r6 } = h(this.prototype, t3) ?? { get() {
      return this[s4];
    }, set(t4) {
      this[s4] = t4;
    } };
    return { get: e5, set(s5) {
      const h3 = e5?.call(this);
      r6?.call(this, s5), this.requestUpdate(t3, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t3) {
    return this.elementProperties.get(t3) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t3 = n2(this);
    t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t4 = this.properties, s4 = [...r2(t4), ...o2(t4)];
      for (const i5 of s4) this.createProperty(i5, t4[i5]);
    }
    const t3 = this[Symbol.metadata];
    if (null !== t3) {
      const s4 = litPropertyMetadata.get(t3);
      if (void 0 !== s4) for (const [t4, i5] of s4) this.elementProperties.set(t4, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t4, s4] of this.elementProperties) {
      const i5 = this._$Eu(t4, s4);
      void 0 !== i5 && this._$Eh.set(i5, t4);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e5 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e5) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t3, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
  }
  addController(t3) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
  }
  removeController(t3) {
    this._$EO?.delete(t3);
  }
  _$E_() {
    const t3 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t3.set(i5, this[i5]), delete this[i5]);
    t3.size > 0 && (this._$Ep = t3);
  }
  createRenderRoot() {
    const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t3, this.constructor.elementStyles), t3;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
  }
  enableUpdating(t3) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t3) => t3.hostDisconnected?.());
  }
  attributeChangedCallback(t3, s4, i5) {
    this._$AK(t3, i5);
  }
  _$ET(t3, s4) {
    const i5 = this.constructor.elementProperties.get(t3), e5 = this.constructor._$Eu(t3, i5);
    if (void 0 !== e5 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t3, null == h3 ? this.removeAttribute(e5) : this.setAttribute(e5, h3), this._$Em = null;
    }
  }
  _$AK(t3, s4) {
    const i5 = this.constructor, e5 = i5._$Eh.get(t3);
    if (void 0 !== e5 && this._$Em !== e5) {
      const t4 = i5.getPropertyOptions(e5), h3 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : u;
      this._$Em = e5;
      const r6 = h3.fromAttribute(s4, t4.type);
      this[e5] = r6 ?? this._$Ej?.get(e5) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t3, s4, i5, e5 = false, h3) {
    if (void 0 !== t3) {
      const r6 = this.constructor;
      if (false === e5 && (h3 = this[t3]), i5 ?? (i5 = r6.getPropertyOptions(t3)), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t3) && !this.hasAttribute(r6._$Eu(t3, i5)))) return;
      this.C(t3, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t3, s4, { useDefault: i5, reflect: e5, wrapped: h3 }, r6) {
    i5 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t3) && (this._$Ej.set(t3, r6 ?? s4 ?? this[t3]), true !== h3 || void 0 !== r6) || (this._$AL.has(t3) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t3, s4)), true === e5 && this._$Em !== t3 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t3));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t4) {
      Promise.reject(t4);
    }
    const t3 = this.scheduleUpdate();
    return null != t3 && await t3, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t5, s5] of this._$Ep) this[t5] = s5;
        this._$Ep = void 0;
      }
      const t4 = this.constructor.elementProperties;
      if (t4.size > 0) for (const [s5, i5] of t4) {
        const { wrapped: t5 } = i5, e5 = this[s5];
        true !== t5 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i5, e5);
      }
    }
    let t3 = false;
    const s4 = this._$AL;
    try {
      t3 = this.shouldUpdate(s4), t3 ? (this.willUpdate(s4), this._$EO?.forEach((t4) => t4.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t3 = false, this._$EM(), s5;
    }
    t3 && this._$AE(s4);
  }
  willUpdate(t3) {
  }
  _$AE(t3) {
    this._$EO?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t3) {
    return true;
  }
  update(t3) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t4) => this._$ET(t4, this[t4]))), this._$EM();
  }
  updated(t3) {
  }
  firstUpdated(t3) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t3) => t3;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
var u2 = Array.isArray;
var d2 = (t3) => u2(t3) || "function" == typeof t3?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t3) => (i5, ...s4) => ({ _$litType$: t3, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t3, i5) {
  if (!u2(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t3, i5) => {
  const s4 = t3.length - 1, e5 = [];
  let n5, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t3[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t3[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e5.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t3, l3 + (t3[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e5];
};
var S2 = class _S {
  constructor({ strings: t3, _$litType$: i5 }, e5) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t3.length - 1, d3 = this.parts, [f3, v2] = N(t3, i5);
    if (this.el = _S.createElement(f3, e5), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t4 = this.el.content.firstChild;
      t4.replaceWith(...t4.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t4 of r6.getAttributeNames()) if (t4.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r6.getAttribute(t4).split(o3), e6 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r6.removeAttribute(t4);
        } else t4.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t4));
        if (y2.test(r6.tagName)) {
          const t4 = r6.textContent.split(o3), i6 = t4.length - 1;
          if (i6 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r6.append(t4[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t4[i6], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t4 = -1;
        for (; -1 !== (t4 = r6.data.indexOf(o3, t4 + 1)); ) d3.push({ type: 7, index: l3 }), t4 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t3, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t3, s4;
  }
};
function M(t3, i5, s4 = t3, e5) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
  const o7 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o7 && (h3?._$AO?.(false), void 0 === o7 ? h3 = void 0 : (h3 = new o7(t3), h3._$AT(t3, s4, e5)), void 0 !== e5 ? (s4._$Co ?? (s4._$Co = []))[e5] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t3, h3._$AS(t3, i5.values), h3, e5)), i5;
}
var R = class {
  constructor(t3, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t3) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e5 = (t3?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e5;
    let h3 = P.nextNode(), o7 = 0, n5 = 0, r6 = s4[0];
    for (; void 0 !== r6; ) {
      if (o7 === r6.index) {
        let i6;
        2 === r6.type ? i6 = new k(h3, h3.nextSibling, this, t3) : 1 === r6.type ? i6 = new r6.ctor(h3, r6.name, r6.strings, this, t3) : 6 === r6.type && (i6 = new Z(h3, this, t3)), this._$AV.push(i6), r6 = s4[++n5];
      }
      o7 !== r6?.index && (h3 = P.nextNode(), o7++);
    }
    return P.currentNode = l2, e5;
  }
  p(t3) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t3, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t3[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t3, i5, s4, e5) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t3, this._$AB = i5, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
  }
  get parentNode() {
    let t3 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t3?.nodeType && (t3 = i5.parentNode), t3;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t3, i5 = this) {
    t3 = M(this, t3, i5), a2(t3) ? t3 === A || null == t3 || "" === t3 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t3 !== this._$AH && t3 !== E && this._(t3) : void 0 !== t3._$litType$ ? this.$(t3) : void 0 !== t3.nodeType ? this.T(t3) : d2(t3) ? this.k(t3) : this._(t3);
  }
  O(t3) {
    return this._$AA.parentNode.insertBefore(t3, this._$AB);
  }
  T(t3) {
    this._$AH !== t3 && (this._$AR(), this._$AH = this.O(t3));
  }
  _(t3) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t3 : this.T(l2.createTextNode(t3)), this._$AH = t3;
  }
  $(t3) {
    const { values: i5, _$litType$: s4 } = t3, e5 = "number" == typeof s4 ? this._$AC(t3) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e5) this._$AH.p(i5);
    else {
      const t4 = new R(e5, this), s5 = t4.u(this.options);
      t4.p(i5), this.T(s5), this._$AH = t4;
    }
  }
  _$AC(t3) {
    let i5 = C.get(t3.strings);
    return void 0 === i5 && C.set(t3.strings, i5 = new S2(t3)), i5;
  }
  k(t3) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e5 = 0;
    for (const h3 of t3) e5 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e5], s4._$AI(h3), e5++;
    e5 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i5.length = e5);
  }
  _$AR(t3 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t3 !== this._$AB; ) {
      const s5 = i3(t3).nextSibling;
      i3(t3).remove(), t3 = s5;
    }
  }
  setConnected(t3) {
    void 0 === this._$AM && (this._$Cv = t3, this._$AP?.(t3));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t3, i5, s4, e5, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t3, this.name = i5, this._$AM = e5, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t3, i5 = this, s4, e5) {
    const h3 = this.strings;
    let o7 = false;
    if (void 0 === h3) t3 = M(this, t3, i5, 0), o7 = !a2(t3) || t3 !== this._$AH && t3 !== E, o7 && (this._$AH = t3);
    else {
      const e6 = t3;
      let n5, r6;
      for (t3 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e6[s4 + n5], i5, n5), r6 === E && (r6 = this._$AH[n5]), o7 || (o7 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t3 = A : t3 !== A && (t3 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
    }
    o7 && !e5 && this.j(t3);
  }
  j(t3) {
    t3 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t3) {
    this.element[this.name] = t3 === A ? void 0 : t3;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t3) {
    this.element.toggleAttribute(this.name, !!t3 && t3 !== A);
  }
};
var z = class extends H {
  constructor(t3, i5, s4, e5, h3) {
    super(t3, i5, s4, e5, h3), this.type = 5;
  }
  _$AI(t3, i5 = this) {
    if ((t3 = M(this, t3, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e5 = t3 === A && s4 !== A || t3.capture !== s4.capture || t3.once !== s4.once || t3.passive !== s4.passive, h3 = t3 !== A && (s4 === A || e5);
    e5 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
  }
  handleEvent(t3) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
  }
};
var Z = class {
  constructor(t3, i5, s4) {
    this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t3) {
    M(this, t3);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t3, i5, s4) => {
  const e5 = s4?.renderBefore ?? i5;
  let h3 = e5._$litPart$;
  if (void 0 === h3) {
    const t4 = s4?.renderBefore ?? null;
    e5._$litPart$ = h3 = new k(i5.insertBefore(c3(), t4), t4, void 0, s4 ?? {});
  }
  return h3._$AI(t3), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t3 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t3.firstChild), t3;
  }
  update(t3) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t3 = o5, e5, r6) => {
  const { kind: n5, metadata: i5 } = r6;
  let s4 = globalThis.litPropertyMetadata.get(i5);
  if (void 0 === s4 && globalThis.litPropertyMetadata.set(i5, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t3 = Object.create(t3)).wrapped = true), s4.set(r6.name, t3), "accessor" === n5) {
    const { name: o7 } = r6;
    return { set(r7) {
      const n6 = e5.get.call(this);
      e5.set.call(this, r7), this.requestUpdate(o7, n6, t3, true, r7);
    }, init(e6) {
      return void 0 !== e6 && this.C(o7, void 0, t3, e6), e6;
    } };
  }
  if ("setter" === n5) {
    const { name: o7 } = r6;
    return function(r7) {
      const n6 = this[o7];
      e5.call(this, r7), this.requestUpdate(o7, n6, t3, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t3) {
  return (e5, o7) => "object" == typeof o7 ? r4(t3, e5, o7) : ((t4, e6, o8) => {
    const r6 = e6.hasOwnProperty(o8);
    return e6.constructor.createProperty(o8, t4), r6 ? Object.getOwnPropertyDescriptor(e6, o8) : void 0;
  })(t3, e5, o7);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// node_modules/lit-html/directives/if-defined.js
var o6 = (o7) => o7 ?? A;

// src/const.ts
var CARD_VERSION = "3.0.1";
var WHOLE_COUNTRY = "finland";

// src/areas.ts
var LEVEL_BOUNDS = [0.5, 0.8, 1.25, 2];
var CHANGE_BOUNDS = [-40, -10, 10, 40];
function findArea(areas, id) {
  return areas.find((area) => area.area_id === id);
}
function shortName(name) {
  return name.replace(/ hyvinvointialue$/, " HA").replace(/ wellbeing services county$/i, "");
}
function caseCount(area) {
  return area?.amount_last_week ?? area?.visits_last_week ?? void 0;
}
function isVisits(areas) {
  return findArea(areas, WHOLE_COUNTRY)?.share_last_week !== void 0;
}
function level(area) {
  return area?.incidence_last_week ?? area?.share_last_week ?? void 0;
}
function levelEntity(area) {
  return (area?.share_last_week === void 0 ? area?.incidence_entity_id : area.entity_id) ?? void 0;
}
function changeOf(area) {
  if (area?.change_percentage !== void 0) {
    const change = Number(area.change_percentage);
    return area.change_percentage === 0 || !Number.isFinite(change) ? void 0 : change;
  }
  const now = area?.share_last_week ?? void 0;
  const before = area?.share_two_weeks_ago ?? void 0;
  return now === void 0 || !before ? void 0 : (now - before) / before * 100;
}
function stepOf(area, colorBy, whole) {
  return colorBy === "level" ? levelStep(area, whole) : changeStep(area);
}
function levelStep(area, whole) {
  const value = level(area);
  const national = level(whole);
  if (value === void 0 || national === void 0) {
    return "unknown";
  }
  if (value === 0 || national === 0) {
    return "none";
  }
  const ratio = value / national;
  const [low2, low, high, high2] = LEVEL_BOUNDS;
  return ratio < low2 ? "low2" : ratio < low ? "low" : ratio > high2 ? "high2" : ratio > high ? "high" : "mid";
}
function changeStep(area) {
  if (area === void 0 || area.share_last_week === null) {
    return "unknown";
  }
  const change = changeOf(area);
  if (change === void 0) {
    return caseCount(area) === 0 ? "none" : "mid";
  }
  const [low2, low, high, high2] = CHANGE_BOUNDS;
  return change < low2 ? "low2" : change < low ? "low" : change > high2 ? "high2" : change > high ? "high" : "mid";
}
function limitDigits(national) {
  for (let digits = 1; digits < 4; digits += 1) {
    const limits = LEVEL_BOUNDS.map((bound) => Number((national * bound).toFixed(digits)));
    if (limits[0] > 0 && new Set(limits).size === limits.length) {
      return digits;
    }
  }
  return 4;
}

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key = `editor.${name}_helper`;
  const helper = text(key);
  return helper === key ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } }
  };
}
function layoutField(layouts, text) {
  return dropdown("layout", layouts, text);
}
function shownField(offered, label) {
  return {
    name: "shown",
    selector: { select: { multiple: true, mode: "list", options: offered.map((value) => ({ value, label: label(value) })) } }
  };
}
var TYPING_MS = 350;
function typedOnly(after, before, texts) {
  const a3 = after ?? {};
  const b3 = before ?? {};
  const changed = [.../* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(b3)])].filter((key) => JSON.stringify(a3[key]) !== JSON.stringify(b3[key]));
  return changed.length > 0 && changed.every((key) => texts.includes(key));
}
var Typing = class {
  constructor(host, send) {
    this.send = send;
    host.addEventListener("focusout", () => {
      if (this.pending !== void 0) this.now();
    });
  }
  /** A change made: a typed one waits, any other goes now. */
  changed(typed) {
    window.clearTimeout(this.pending);
    if (typed) this.pending = window.setTimeout(() => this.now(), TYPING_MS);
    else this.now();
  }
  now() {
    window.clearTimeout(this.pending);
    this.pending = void 0;
    this.send();
  }
};

// src/localize/languages/en.json
var en_default = {
  name: "THL statistics",
  description: "THL's disease statistics from Finland",
  invalid_configuration: "Invalid configuration",
  invalid_layout: "Invalid layout. layout must be full or list.",
  invalid_color_by: "Invalid colouring. color_by must be level or change.",
  invalid_map_rows: "Invalid map height. map_rows must be a whole number from 4 to 10.",
  removed_option: "There is no option {option} any more. Remove it from the card's configuration. The map's height is set in rows with map_rows.",
  no_entity: "Select a disease in the card's settings",
  missing: "Sensor not found",
  missing_several: "Sensors not found",
  wrong: "The selected sensor is not a THL sensor for the whole country",
  wrong_several: "The selected sensors are not THL sensors for the whole country",
  unavailable: "The disease numbers are not available right now",
  whole_country: "Whole country",
  week: "Week {week}",
  week_days: "Week {week}, {days}",
  incidence: "Incidence",
  share: "Share",
  cases: "Cases",
  visits: "Visits",
  year_ago: "A year ago",
  of_visits: "of visits",
  week_before: "{value} the week before",
  no_data: "No data",
  no_cases: "no cases",
  no_visits: "no visits",
  trend: "Trend over a year",
  close: "Close",
  editor: {
    layout: "Layout",
    layout_full: "Full",
    layout_list: "List",
    title: "Title",
    title_helper: "Left empty, the title shown is the disease's name. If a space is set as its content, the area and the week take the title's place.",
    title_list_helper: "Left empty, the title shown is the area's name. If a space is set as its content, the area and the week take the title's place.",
    icon: "Icon",
    icon_color: "Colour the icon by state",
    icon_color_helper: "The icon takes the chosen county's colour on the map",
    entity: "Diseases or flu-like illness visits",
    entity_helper: "The whole country's sensor of a disease, or of the flu-like illness visits, provided by the thl integration. If you add several to the card, you can switch between them with the buttons at the top of the card.",
    entity_list_helper: "The whole country's sensors of diseases, or of the flu-like illness visits, provided by the thl integration. Each is shown on a row of its own.",
    default_area: "Default county",
    default_area_helper: "Chosen whenever the card loads. Clicking it again shows the whole country.",
    default_area_list_helper: "The area whose figures the list shows",
    color_by: "Colours",
    color_by_level: "Level compared with the whole country",
    color_by_change: "Change from the week before",
    color_by_helper: "Level compares each county with the whole country. Change compares it with its own week before.",
    shown: "Details shown",
    show_key: "Colour key",
    show_inset: "Capital region inset",
    show_trend: "Trend over a year",
    map_rows: "Height of the map, in rows",
    map_rows_helper: "Rows mean the rows of a sections view"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  name: "THL tautitilastot",
  description: "THL:n tautitilastot",
  invalid_configuration: "Virheellinen konfiguraatio",
  invalid_layout: "Virheellinen asettelu. Asettelun (layout) on oltava full tai list.",
  invalid_color_by: "Virheellinen v\xE4ritys. V\xE4rityksen (color_by) on oltava level tai change.",
  invalid_map_rows: "Virheellinen kartan korkeus. Korkeuden (map_rows) on oltava kokonaisluku v\xE4lilt\xE4 4\u201310.",
  removed_option: "Asetusta {option} ei en\xE4\xE4 ole. Poista se kortin asetuksista. Kartan korkeus asetetaan rivein\xE4 asetuksella map_rows.",
  no_entity: "Valitse tauti kortin asetuksista",
  missing: "Anturia ei l\xF6ydy",
  missing_several: "Antureita ei l\xF6ydy",
  wrong: "Valittu anturi ei ole THL:n koko maan anturi",
  wrong_several: "Valitut anturit eiv\xE4t ole THL:n koko maan antureita",
  unavailable: "Tautien lukum\xE4\xE4r\xE4t eiv\xE4t ole juuri nyt saatavilla",
  whole_country: "Koko maa",
  week: "Viikko {week}",
  week_days: "Viikko {week}, {days}",
  incidence: "Ilmaantuvuus",
  share: "Osuus",
  cases: "Tapaukset",
  visits: "K\xE4ynnit",
  year_ago: "Vuosi sitten",
  of_visits: "k\xE4ynneist\xE4",
  week_before: "viikkoa aiemmin {value}",
  no_data: "Ei tietoa",
  no_cases: "ei tapauksia",
  no_visits: "ei k\xE4yntej\xE4",
  trend: "Trendi vuoden ajalta",
  close: "Sulje",
  editor: {
    layout: "Asettelu",
    layout_full: "T\xE4ysi",
    layout_list: "Lista",
    title: "Otsikko",
    title_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n taudin nimi. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikon paikalla n\xE4ytet\xE4\xE4n alue ja viikko.",
    title_list_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n alueen nimi. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikon paikalla n\xE4ytet\xE4\xE4n alue ja viikko.",
    icon: "Kuvake",
    icon_color: "V\xE4rit\xE4 kuvake tilan mukaan",
    icon_color_helper: "Kuvake saa kartalta valitun hyvinvointialueen v\xE4rin",
    entity: "Taudit tai influenssankaltaiset k\xE4ynnit",
    entity_helper: "thl-integraation tarjoama taudin tai influenssankaltaisten k\xE4yntien koko maan anturi. Jos kortille on lis\xE4tty useampia, voit vaihtaa niiden v\xE4lill\xE4 kortin yl\xE4osassa olevien painikkeiden avulla.",
    entity_list_helper: "thl-integraation tarjoamat tautien tai influenssankaltaisten k\xE4yntien koko maan anturit. Jokainen n\xE4ytet\xE4\xE4n omalla rivill\xE4\xE4n.",
    default_area: "Oletusalue",
    default_area_helper: "Valitaan aina, kun kortti latautuu. Sen uudelleen napsauttaminen n\xE4ytt\xE4\xE4 koko maan.",
    default_area_list_helper: "Alue, jonka luvut listassa n\xE4ytet\xE4\xE4n",
    color_by: "V\xE4rit",
    color_by_level: "Taso koko maahan verrattuna",
    color_by_change: "Muutos edellisest\xE4 viikosta",
    color_by_helper: "Taso vertaa jokaista aluetta koko maahan. Muutos vertaa aluetta sen omaan edelliseen viikkoon.",
    shown: "N\xE4ytett\xE4v\xE4t tiedot",
    show_key: "V\xE4rien selitys",
    show_inset: "P\xE4\xE4kaupunkiseudun suurennos",
    show_trend: "Trendi vuoden ajalta",
    map_rows: "Kartan korkeus rivein\xE4",
    map_rows_helper: "Riveill\xE4 tarkoitetaan osiot-n\xE4kym\xE4n rivej\xE4"
  }
};

// src/localize/localize.ts
var FILES = { "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
function translate(language, key, replacements = {}) {
  let text = own(language, key) ?? read(LANGUAGES.en, key) ?? key;
  for (const [name, value] of Object.entries(replacements)) {
    text = text.replace(`{${name}}`, value);
  }
  return text;
}
function own(language, key) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key);
    if (text !== void 0) {
      return text;
    }
  }
  return void 0;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key) {
  let value = table;
  for (const part of key.split(".")) {
    if (value === null || typeof value !== "object") {
      return void 0;
    }
    value = value[part];
  }
  return typeof value === "string" ? value : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}

// src/format.ts
function languageOf(hass) {
  return hass?.locale?.language ?? hass?.language ?? browserLanguage();
}
function numberLocale(format, language) {
  switch (format) {
    case "comma_decimal":
      return ["en-US", "en"];
    case "decimal_comma":
      return ["de", "es", "it"];
    case "space_comma":
      return ["fr", "sv", "cs"];
    case "quote_decimal":
      return ["de-CH"];
    case "none":
      return "en-US";
    case "system":
      return void 0;
    default:
      return language;
  }
}
var made = /* @__PURE__ */ new Map();
function once(key, make) {
  const known = made.get(key) ?? make();
  made.set(key, known);
  return known;
}
function formatNumber(hass, value, digits, signed = false) {
  const language = languageOf(hass);
  const format = hass?.locale?.number_format;
  return once(
    `${language}|${format}|${digits}|${signed}`,
    () => new Intl.NumberFormat(numberLocale(format, language), {
      maximumFractionDigits: digits,
      useGrouping: format === "none" ? false : void 0,
      signDisplay: signed ? "exceptZero" : "auto"
    })
  ).format(value);
}
function percentSign(hass) {
  return ["cs", "de", "fi", "fr", "sk", "sv"].includes(languageOf(hass)) ? "\xA0%" : "%";
}
function formatDays(hass, from, to) {
  const language = languageOf(hass);
  return once(
    `${language}|days`,
    () => new Intl.DateTimeFormat(language, { day: "numeric", month: language.startsWith("fi") ? "numeric" : "short" })
  ).formatRange(from, to);
}
function formatMonth(hass, moment) {
  const language = languageOf(hass);
  return once(`${language}|month`, () => new Intl.DateTimeFormat(language, { month: "short" })).format(moment);
}

// src/types.ts
var COLOR_BY = ["level", "change"];
var LAYOUTS = ["full", "list"];
var PARTS = ["show_key", "show_inset", "show_trend"];
var MAP_ROWS = { least: 4, most: 10, preferred: 5 };

// src/size.ts
var ROW = 56;
var ROW_GAP = 8;
var FIXED_ROWS = 2;
var PILLS_ROWS = 1;
var TREND_ROWS = 2;
function entitiesOf(config) {
  return [config.entity ?? []].flat().filter(Boolean);
}
function validEntity(entity) {
  return [entity ?? []].flat().every((id) => typeof id === "string");
}
function rowsOf(config) {
  const count = entitiesOf(config).length;
  if (config.layout === "list") {
    return 1 + Math.max(1, count);
  }
  return FIXED_ROWS + (count > 1 ? PILLS_ROWS : 0) + (config.map_rows ?? MAP_ROWS.preferred) + (config.show_trend === false ? 0 : TREND_ROWS);
}
function heightOf(rows) {
  return rows * (ROW + ROW_GAP) - ROW_GAP;
}
function validMapRows(rows) {
  return rows === void 0 || rows === null || Number.isInteger(rows) && Number(rows) >= MAP_ROWS.least && Number(rows) <= MAP_ROWS.most;
}
var REMOVED_OPTIONS = ["map_width", "height_mode", "height", "max_height", "row_step"];
function removedOption(config) {
  return REMOVED_OPTIONS.find((name) => name in config);
}

// src/editor.ts
var DEFAULTS = { layout: "full", icon_color: true, color_by: "level", map_rows: MAP_ROWS.preferred };
var LIST_HELPERS = ["title", "entity", "default_area"];
function cardEntities(hass) {
  return Object.values(hass.states).filter((entity) => entity !== void 0 && entity.entity_id.startsWith("sensor.")).filter((entity) => Array.isArray(entity.attributes.values) && String(entity.attributes.attribution).includes("THL")).map((entity) => entity.entity_id).sort();
}
function countyOptions(hass, entity, whole) {
  const values = hass.states[entity]?.attributes.values ?? [];
  const counties = values.filter((area) => area.area_id !== WHOLE_COUNTRY).map((area) => ({ value: area.area_id, label: area.name })).sort((a3, b3) => a3.label.localeCompare(b3.label));
  return [{ value: "", label: whole }, ...counties];
}
var ThlCardEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:thl-card", entity: "" };
    this.typing = new Typing(this, () => this.send());
  }
  setConfig(config) {
    this.config = { ...config };
  }
  render() {
    if (!this.hass) {
      return A;
    }
    return b2`<ha-form
            .hass=${this.hass}
            .data=${this.data()}
            .schema=${this.schema(this.hass)}
            .computeLabel=${(entry) => this.text(`editor.${entry.name}`)}
            .computeHelper=${(entry) => this.helper(entry.name)}
            @value-changed=${this.valueChanged}
        ></ha-form>`;
  }
  schema(hass) {
    const text = (key) => this.text(key);
    const { sensors, counties } = this.choices(hass);
    return [
      layoutField(LAYOUTS, text),
      { name: "title", selector: { text: {} } },
      { name: "icon", selector: { icon: {} } },
      // The list's diseases each have a colour of their own.
      ...this.config.icon && this.config.layout !== "list" ? [{ name: "icon_color", selector: { boolean: {} } }] : [],
      {
        name: "entity",
        required: true,
        selector: { entity: { multiple: true, domain: "sensor", include_entities: sensors } }
      },
      {
        name: "default_area",
        selector: {
          select: { mode: "dropdown", options: counties }
        }
      },
      dropdown("color_by", COLOR_BY, text),
      // The list's rows open the whole card, so the whole card's settings are there in both layouts.
      shownField(PARTS, (part) => text(`editor.${part}`)),
      { name: "map_rows", selector: { number: { min: MAP_ROWS.least, max: MAP_ROWS.most, step: 1, mode: "box" } } }
    ];
  }
  /**
   * The sensors and counties to choose from, found again only when the configuration or the entity registry changes, as
   * finding the sensors reads every state in the house.
   */
  choices(hass) {
    if (!this.lists || this.lists.registry !== hass.entities || this.lists.config !== this.config) {
      const counties = countyOptions(hass, entitiesOf(this.config)[0] ?? "", this.text("whole_country"));
      this.lists = { registry: hass.entities, config: this.config, sensors: cardEntities(hass), counties };
    }
    return this.lists;
  }
  /** The defaults are shown in the form but left out of the configuration. */
  data() {
    return {
      ...DEFAULTS,
      ...this.config,
      entity: entitiesOf(this.config),
      shown: PARTS.filter((part) => this.config[part] !== false)
    };
  }
  valueChanged(event) {
    event.stopPropagation();
    const { shown, ...value } = event.detail.value;
    const entities = entitiesOf(value);
    value.entity = entities.length === 1 && !Array.isArray(this.config.entity) ? entities[0] : entities;
    for (const part of Array.isArray(shown) ? PARTS : []) {
      value[part] = shown.includes(part) ? void 0 : false;
    }
    for (const [key, set] of Object.entries(value)) {
      if (set === void 0 || set === null || set === "" || DEFAULTS[key] === set) {
        delete value[key];
      }
    }
    const config = value;
    const waits = typedOnly(config, this.config, ["title", "map_rows"]);
    this.config = config;
    this.typing.changed(waits);
  }
  send() {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
  }
  helper(name) {
    const list = this.config.layout === "list" && LIST_HELPERS.includes(name);
    return helperOf((key) => this.text(key), list ? `${name}_list` : name);
  }
  text(key) {
    return translate(languageOf(this.hass), key);
  }
};
__decorateClass([
  n4({ attribute: false })
], ThlCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], ThlCardEditor.prototype, "config", 2);
if (!customElements.get("thl-card-editor")) {
  customElements.define("thl-card-editor", ThlCardEditor);
}

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookPills = /* @__PURE__ */ (() => i`
    .look-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }

    .look-pill {
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        border: 1px solid var(--divider-color);
        background: none;
        color: var(--primary-text-color);
        border-radius: 999px;
        padding: 3px 10px;
        white-space: nowrap;
        cursor: pointer;
    }

    .look-pill.on {
        border-color: var(--primary-color);
        color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }

    .look-pill:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    @media (hover: hover) {
        .look-pill:not(.on):hover {
            border-color: var(--secondary-text-color);
        }
    }
`)();
var lookPlot = /* @__PURE__ */ (() => i`
    .look-plot {
        position: relative;
        box-sizing: border-box;
        overflow: hidden;
        border: 1px solid var(--plot-border, color-mix(in srgb, var(--secondary-text-color) 22%, transparent));
        border-radius: var(--plot-radius, 7px);
        background: var(--plot-ground, color-mix(in srgb, var(--secondary-text-color) 6%, transparent));
    }

    .look-plate {
        position: absolute;
        padding: 0 3px;
        border-radius: 3px;
        font-size: 10.5px;
        line-height: 15px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--card-background-color, #fff) 85%, transparent);
        pointer-events: none;
    }

    .look-plate.look-legend {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 5px;
        font-size: 11px;
        line-height: 18px;
    }

    .look-axis-in {
        position: absolute;
        inset: auto 3px 3px;
        height: 15px;
        pointer-events: none;
    }

    .look-axis-in > .look-plate {
        bottom: 0;
        transform: translateX(-50%);
    }

    .look-axis-in > .look-plate:first-child {
        transform: none;
    }

    .look-axis-in > .look-plate:last-child {
        transform: translateX(-100%);
    }
`)();
var lookTip = /* @__PURE__ */ (() => i`
    .look-tip {
        position: absolute;
        z-index: 2;
        box-sizing: border-box;
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        white-space: nowrap;
        pointer-events: none;
    }

    .look-tip[hidden] {
        display: none;
    }
`)();
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
var DIALOG_MIN_PX = 320;
var DIALOG_EDGE_PX = 8;
var lookDialog = /* @__PURE__ */ (() => i`
    .look-dialog {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        flex-direction: column;
        /* The browser's own limit leaves a dialog narrower than its card in a narrow window. */
        max-width: none;
        max-height: min(70vh, 480px);
        border: 1px solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, 12px);
        background:
            linear-gradient(
                var(--ha-card-background, var(--card-background-color, #fff)),
                var(--ha-card-background, var(--card-background-color, #fff))
            ),
            var(--primary-background-color, #fff);
        color: var(--primary-text-color);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        /* The dialog itself takes the focus after a press on nothing in it, and a key then outlines all of it. */
        outline: none;
        animation: look-dialog-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    .look-dialog[open] {
        display: flex;
    }

    .look-dialog::backdrop {
        background: rgba(0, 0, 0, 0.2);
    }

    /* A dialog over a whole card dims that card alone. The backdrop stays, clear, as it takes the clicks beside it. */
    .look-dims {
        position: relative;
    }

    .look-dims dialog::backdrop {
        background: none;
    }

    .look-dims:has(dialog:modal)::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 10;
        border-radius: inherit;
        background: rgba(0, 0, 0, 0.6);
        animation: look-dim-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    @keyframes look-dim-in {
        from {
            opacity: 0;
        }
    }

    @keyframes look-dialog-in {
        from {
            opacity: 0;
            transform: scale(0.97);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .look-dialog,
        .look-dims:has(dialog:modal)::after {
            animation: none;
        }
    }
`)();
function placeDialog(dialog, line) {
  const box = line.getBoundingClientRect();
  const width = Math.min(Math.max(box.width, DIALOG_MIN_PX), window.innerWidth - 2 * DIALOG_EDGE_PX);
  dialog.style.width = `${width}px`;
  dialog.style.left = `${Math.min(Math.max(box.left, DIALOG_EDGE_PX), window.innerWidth - width - DIALOG_EDGE_PX)}px`;
  const lowest = window.innerHeight - dialog.offsetHeight - DIALOG_EDGE_PX;
  dialog.style.top = `${Math.max(Math.min(box.top, lowest), DIALOG_EDGE_PX)}px`;
}
var pressedBeside = /* @__PURE__ */ new WeakSet();
function closeBeside(event) {
  const dialog = event.currentTarget;
  const { clientX: x2, clientY: y3 } = event;
  const box = dialog.getBoundingClientRect();
  const beside = event.target === dialog && (x2 < box.left || x2 > box.right || y3 < box.top || y3 > box.bottom);
  if (event.type === "pointerdown") {
    pressedBeside[beside ? "add" : "delete"](dialog);
  } else if (beside && pressedBeside.has(dialog)) {
    dialog.close();
  }
}

// src/map/counties.ts
var MAP_WIDTH = 235;
var MAP_HEIGHT = 409;
var MAP_VIEW_BOX = "0 0 1667.6923 2897.9419";
var MAP_GROUP_TRANSFORM = "translate(529.7558,914.75613)";
var COUNTIES = [
  {
    id: "etela-savon_hyvinvointialue",
    d: "m 1123.3535,2134.8184 -1.4687,0.5625 -1.125,8.1875 -5.2188,4.0937 -0.9375,5.5938 h -3.375 l -2.2187,-2.9688 -0.375,-2.4375 -3.1875,0.375 -3.9063,2.4375 -0.375,3.9063 -3.1562,-0.1875 v -5.2188 l -6.3438,-8.1875 -1.875,5.9688 -2.4062,-0.375 -3.1875,4.8437 -8.375,-0.375 -3.5625,-4.2812 -1.6563,0.9062 0.375,4.125 2.0313,3.1563 -0.5625,3.5625 -2.0313,1.4687 -0.75,-0.375 -0.9375,-4.2812 -7.0937,-5.9688 -0.8125,-2.1562 -7.25,6.6875 -0.1875,3.9375 1.6562,1.6562 -8.9375,5.4063 -8.0312,-8.375 -1.9688,3.5937 1.125,1.5 0.375,3.1563 -2.8125,4.875 -0.375,1.8437 13.25,13.0625 -14,2.7813 -2.0312,4.5 2.7812,5.9687 -9.2812,3.1563 3.1562,2.625 -0.5312,7.375 2.9062,11.875 -3.9375,1.5937 -4.75,-5.2812 -5.5312,-9.75 -8.9688,5.25 3.1563,5.2812 -6.0625,4.2188 -1.5938,-0.5313 -0.5312,-3.4062 -2.62503,0.25 -0.78125,2.125 0.78125,1.8437 h -5 l -3.1875,1.8438 -2.875,2.9062 -4.21875,1.8438 -10.8125,19.25 14.21875,22.6562 10.8125,18.2188 -11.34375,6.8437 v 5.2813 l 2.65625,2.0937 -0.28125,6.3438 -2.875,5 6.84375,-0.5313 0.25,2.375 -1.84375,2.125 3.4375,4.4688 -2.625,1.6875 0.78125,8.1562 -1.59375,2.6563 5.53125,1.0312 2.90623,2.9063 v 2.9062 l 7.125,10.0313 6.3438,14.5 v 5.25 l -1.3438,0.5312 v 11.3438 l -1.3125,3.1562 -8.5078,-3.1836 -5.96679,-4.8476 -3.54297,0.1855 -0.56055,1.6777 -3.91601,3.3575 1.30664,4.4746 -5.22071,3.5429 v 8.9493 l -3.73047,-1.3047 -4.10156,0.373 5.2207,8.9512 -0.93164,6.3398 h -2.98437 l -1.86524,4.2871 4.28907,8.0196 0.56054,5.4062 -6.52734,4.4746 2.79688,6.1543 7.27343,7.6446 -5.03515,5.4082 -0.37305,3.3554 1.86523,-0.1855 2.85743,-1.2363 0.17968,3.7285 0.008,0.1777 10.81445,10.6289 1.11914,-1.4922 0.28516,-0.01 13.3125,13.9921 -4.0898,-14.1718 4.1015,14.1699 4.2891,-0.1855 2.4238,1.8652 8.9512,-6.1543 6.1523,13.2402 -6.1523,6.3379 4.4746,4.6621 12.8652,-8.5761 3.543,-5.4083 -0.7441,-3.3554 10.4414,-4.6621 h 4.1015 l 2.0508,12.1191 3.543,3.7305 0.9336,4.6601 -2.0528,7.459 15.2911,8.7637 9.3222,-0.1856 3.3575,-3.3574 5.0351,1.1192 h 6.7109 l 2.6114,-2.0508 4.8476,0.7461 5.4082,-2.9844 2.6094,2.4258 5.9668,-2.7988 -1.3047,-4.1016 4.1016,-2.0508 -0.1856,-2.7969 -1.1054,-1.209 0.5312,-3.1562 -2.375,-3.9688 1.0625,-1.8437 7.375,-0.5313 1.8438,-1.0312 -1.3125,-5.5625 7.375,0.8125 2.625,-0.2812 5.8125,3.6874 3.4375,-1.5624 3.9375,-5.0313 -1.3125,-2.0937 -2.0938,1.8437 -3.4375,-2.625 1.5938,-3.6875 2.625,1.0312 1.5937,-2.625 h 2.0938 l 1.3125,-2.625 -2.875,-2.125 -0.8125,-4.4687 2.6562,-1.875 2.375,2.125 3.4063,-0.5313 4.75,3.6876 h 9.2187 l 4.1543,-9.3067 8.166,2.6348 10.2852,0.5273 3.6914,-1.3183 13.7129,0.2636 6.5918,-3.6914 h 5.8027 l 14.7656,-4.4843 6.0664,-5.0098 0.5274,-5.2735 h 4.4824 l 0.2637,-3.955 1.0547,-1.8477 5.0097,-2.1094 1.8457,-2.9004 2.1114,-0.2636 1.3183,-3.1641 -1.0547,-4.4824 1.8457,-6.3301 -0.791,-2.1094 2.1094,-1.0546 2.373,3.164 3.4278,-2.6367 5.2734,3.6914 -1.0547,5.8027 7.1211,-0.2636 2.6367,1.8457 4.4825,-0.5274 3.4277,2.1094 2.9004,-1.3184 1.0547,-1.8457 3.957,-2.9004 3.1641,1.0547 1.3183,-1.3183 h 2.1094 l 2.1094,1.582 h 2.1094 l 0.2636,-5.0117 2.6367,-1.8457 0.2637,-5.0098 -1.1269,-4.4785 h -0.012 l 4.4805,-0.5273 3.9551,2.9003 h 4.2187 l 5.0098,-3.4277 3.1602,-0.3476 12.4062,1.0625 21.3438,-7.9375 6.875,0.5312 3.6875,-10.8125 15.5625,-17.9062 14.5,-7.4063 2.375,-0.25 1.5625,-2.6562 -0.25,-6.5938 1.0625,-2 0.5312,-2.6562 6.0625,-7.0938 3.6875,-1.5937 0.5313,-2.9063 3.9375,-7.375 0.8125,-11.3437 -3.1875,-4.75 4.5,-3.1563 -11.0938,-12.4062 -0.5312,-8.9688 5.2812,-9.2187 -13.9687,-15.5625 -7.375,-1.0625 -7.6563,-11.8438 -7.6562,-34.5625 3.25,-9.4062 -5.5313,-3.9375 -11.875,-21.9063 -2.625,-15.8125 -3.1562,-5.7187 -5.625,-2.5313 -3.625,4.6563 -2.375,-1.8438 -2.3438,1.0313 0.5,4.75 3.5938,6.9687 -4.5,1.875 0.75,4.8438 0.75,1.875 -5.0313,1.2812 -5.0312,-3.9062 -5.9688,5.9687 -5.125,-1.5937 -3.6875,5.5625 -2.0937,0.25 -0.8125,2.375 3.4375,1.8437 -1.0625,1.0625 -3.4375,-1.0625 -1.0313,2.9063 2.625,1.5625 -2.9062,5.2812 -5.5938,-1.4687 -3.9375,2.8125 -2.8437,-4.5 -3.5938,0.4375 -3.2812,-3.3438 -1.1875,-3.2187 -4.1875,2.1875 -0.1563,8.9375 6.4375,11.5937 -3,1.3438 -5.0312,-3.9688 -1.5625,-3.4062 -1.8125,0.1562 0.2187,2.1875 -1.3125,0.031 -4.2187,-3.1875 -2.375,1.0625 1,2.5625 0.375,5.4062 -3.7188,-0.1875 0.1875,2.625 2.9688,1.2813 -1.875,9.7187 h -1.8438 l -0.1875,2.7813 0.9375,0.75 -0.9375,1.125 -7.4687,-8.4063 -0.5625,-4.0937 -2.7813,-0.5625 -0.9375,1.125 -3.75,-4.2813 -5.0312,-0.1875 -3.3438,-1.6875 -5.4062,-0.5625 -8.5938,-3.1562 -3.5312,-2.8125 -1.5,1.3125 h -3.1563 l -0.375,1.6875 -5.2187,3.7187 -3,-1.6875 -3.9063,-3.3437 -1.5,-0.1875 -1.6562,1.125 h -5.5938 l -6.9062,-5.0313 -1.3125,0.9063 1.3066,1.8789 4.3555,5.2207 0.373,2.4238 h -8.5781 l -0.1856,11.1894 6.711,12.3067 0.1875,2.6094 -4.2891,0.7461 -4.1015,4.8476 -3.7305,-2.7969 -1.4902,1.4922 3.3554,3.7285 -0.7461,3.9161 2.4239,1.3066 -1.3047,2.2363 -4.2891,-3.1699 -0.373,-2.6094 -2.2364,-1.8652 -2.6113,1.8652 0.5586,4.6602 2.0527,2.0527 -1.4922,2.0508 h -2.9843 l -6.3399,3.1699 2.9844,6.3399 -2.0508,2.9824 2.8848,2.0215 -2.8906,-2.0098 -2.5938,-2.25 -7.2812,7.4688 -3,-3.5625 -9.3125,-2.0313 -7.0938,-6.7187 -3.9062,-4.2813 3,-4.3125 -3,-2.4062 -0.5625,-1.125 3.375,-2.4375 0.375,-1.8438 -1.875,-1.875 1.6875,-3.7187 -1.6875,-0.375 1.5,-6.7188 -2.8125,-2.0625 1.5,-2.2187 -4.8438,-2.4375 -3.5625,3.5625 -3.3437,-12.6875 -5.2188,-11.5625 0.375,-1.125 3.5313,2.8125 2.625,0.9062 1.4687,-2.5937 -9.125,-11.75 3.1563,-3.5313 2.625,-0.1875 2.4375,2.7813 3.3437,-3.1563 3.5313,2.9688 2.625,-1.6563 -0.75,-5.0625 2.4375,-5.2187 6.5,-3.7188 -2.2188,-2.9687 v -3.9375 l 2.1563,-4.4063 -2.2188,-4.6562 -4.6562,-4.2813 -1.875,-4.125 -11.9375,-11 -3.7188,-0.5625 -5.9687,-3.3437 -2.0625,-3.1563 -2.0313,-0.5625 -3.75,-4.125 -2.2187,-0.1875 -0.375,-3.5312 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "pohjois-karjalan_hyvinvointialue",
    d: "m 1409.3887,1747.6543 -46.3379,8.8398 -17.4121,2.1426 -35.1817,4.7363 -47.3515,-12.121 -4.9239,3.0312 2.2735,4.5449 -14.0156,29.9258 9.164,8.3652 3.75,6.75 8.25,0.75 3.75,-1.875 6.75,6.75 -3,4.125 3.375,25.875 6,3 1.875,-1.5 1.875,2.25 -3.75,4.5 -3,-2.25 -2.625,2.25 -0.75,5.25 6.75,14.25 1.5,13.875 4.125,3.75 1.5,-0.75 6.75,6.3809 -2.3125,21.3809 -6.375,7.1562 2.9375,0.5313 v 3.7187 l -2.125,0.7813 -5.3125,5.5625 2.4063,2.125 -6.6563,10.625 4.7813,1.0625 7.1562,4.75 0.8125,3.7187 6.625,8.2188 7.9375,9.8125 5.8438,13.7812 5.8437,2.125 2.375,3.1875 14.5938,6.0938 4.5,7.1562 -10.7305,5.9688 -1.582,5.8007 3.6914,1.5821 v 3.164 l -3.1641,1.0547 -4.7461,-3.6914 0.5274,5.8028 3.164,0.5273 5.8008,6.8555 v 4.2187 l 5.8008,4.2188 1.584,-1.0547 4.2168,5.2715 -16.0313,11.5 -1.5,8.5937 -2.25,0.375 -4.0937,-3 -1.125,-3.7187 -5.5938,-2.25 -6.7187,-7.8125 -3.3438,0.375 -4.4687,5.5937 1.4726,4.0957 -4.8476,8.5586 -4.8438,-2.5937 -1.5,2.9687 -4.0937,3.375 1.5,8.5625 7.8164,9.3164 -4.8653,6.3223 -1.4511,1.8886 0.375,2.7813 -1.6582,1.3203 -0.5274,7.6484 -4.2207,3.9551 3.166,0.791 0.5274,1.8457 -6.5938,6.3301 -1.582,-4.748 -1.582,-0.2637 -1.8457,3.4277 -6.0645,-1.8457 -2.9004,2.3731 9.4922,3.957 -2.373,5.5371 -6.3282,-4.7461 -7.9121,-2.1093 -1.3183,5.2734 1.0547,6.5918 -2.1094,5.5391 -3.4278,1.3183 0.2637,1.8457 3.9551,3.6914 -1.582,7.1192 -4.2188,0.5273 -2.373,-3.6914 -6.3301,0.791 -1.3184,2.9004 3.4278,1.8457 0.5273,3.6934 -7.6465,3.164 0.2637,3.4278 4.2187,2.373 0.7911,5.0098 6.33,3.166 0.5274,1.8457 -1.5821,1.3184 -0.5273,5.0097 h 5.8008 l 3.6914,-1.582 6.3281,3.1641 -2.1094,4.4824 2.3731,4.4844 3.4297,0.5273 1.582,-0.791 3.6914,-1.3184 5.8008,7.1192 1.582,0.2636 1.8457,5.2735 9.4942,10.5488 2.373,-1.0547 4.2031,3.1797 1.3223,-0.016 -0.2187,-2.1856 1.8125,-0.1875 1.5839,3.4278 5.0098,3.955 3.0098,-1.33 -6.4375,-11.5899 0.1543,-8.9472 4.1738,-2.1739 1.209,3.209 3.2871,3.3516 3.5684,-0.4512 2.8554,4.5156 3.9238,-2.8242 5.6153,1.4746 2.9004,-5.2754 -2.6367,-1.582 1.0546,-2.9004 3.4278,1.0547 1.0547,-1.0547 -3.4278,-1.8457 0.791,-2.373 2.1094,-0.2637 3.6914,-5.5371 5.1211,1.584 5.9668,-5.9668 5.0332,3.916 5.0352,-1.3067 -0.7461,-1.8633 -0.7461,-4.8476 4.4746,-1.8652 -3.5781,-6.9668 h 0.01 l -0.5273,-4.7481 2.373,-1.0547 2.3731,1.8457 3.6133,-4.6543 5.6152,2.545 3.1641,5.7148 2.625,15.8125 11.875,21.9063 5.5312,3.9374 -3.2422,9.4122 7.6485,34.5449 7.6465,11.8672 7.3847,1.0547 13.9746,15.5586 -5.2734,9.2285 0.5273,8.9668 11.0762,12.3945 -4.4844,3.1641 3.166,4.7461 -0.791,11.3398 -3.957,7.3828 -0.5273,2.9004 -3.6915,1.582 -6.0644,7.1211 -0.5274,2.6367 73.3086,-43.5117 2.3731,2.9024 4.7461,-5.8028 1.832,-2.9531 -0.7773,-2.584 h 2.1093 l 9.4942,-12.9219 2.373,0.2637 1.3184,-1.3183 v -7.1192 l 6.3281,-5.0117 1.3203,-3.9551 7.6465,-8.7011 0.4551,-2.6758 4.9453,-7.7774 2.9844,-3.7304 v -2.6094 l 10.4414,-15.291 4.8476,-10.0684 -0.7461,-6.7129 4.1036,-5.2207 7.457,0.3731 7.793,-12.3809 3.1562,-2.6562 v -3.4063 l 1.8438,-0.8125 9.75,-10.5312 4.25,0.7812 2.0937,-1.8438 0.25,-4.4687 -2.3437,-1.8437 7.375,-9.5 2.0937,-0.8126 9.25,-14.5 6.2012,-7.9492 2.9844,-1.6797 0.9316,-10.6269 5.9668,-4.4766 12.4941,-39.5293 3.9161,-3.1699 0.3711,-13.9844 4.8496,-24.6132 3.5429,-0.1875 -0.1875,-1.8653 -1.3047,-2.0508 14.545,-31.8847 -6.1543,-10.4414 -7.086,-13.7989 -6.7129,-1.4922 0.5606,-3.7285 1.4902,-1.6777 -5.5937,-6.1543 -2.4239,1.3047 -3.5429,-3.1699 0.1875,-3.17 -5.7813,-5.0332 -3.916,-1.1191 -4.6602,-5.4082 -3.7304,-9.5098 0.1875,-9.5097 -2.7598,-4.7344 -0.375,-6.7539 -9.75,-6.375 -2.25,-5.625 -6.75,-2.25 -3,-2.625 -7.875,-4.875 -4.875,-0.375 -5.25,-7.875 -1.875,-5.625 -10.875,-3 -2.25,-3.375 -1.875,-2.25 -0.375,-2.625 -3.75,-3 -37.875,-13.875 -7.5,-11.625 -2.25,-1.5 -5.25,-8.25 -16.875,-11.25 -1.5,-6 -22.875,-23.25 -1.5,-3.375 -11.2851,-13.9297 -11.7852,2.6797 -2.4121,4.0176 -9.6426,9.9101 -7.2324,-11.25 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "kainuun_hyvinvointialue",
    d: "m 1347.832,1286.4551 -12.1211,0.7578 0.7579,7.9551 -11.3653,12.5 -10.6055,3.0312 -9.4707,-2.2734 -34.8496,18.1836 1.5157,5.3027 -3.4102,4.5449 -3.7871,14.0176 1.8926,5.6816 -52.2754,10.2266 -15.5313,4.168 -4.9238,4.5449 -5.6816,4.5469 0.3789,8.334 -5.6817,23.8632 -20.8359,-7.1972 -6.8184,-1.1367 -9.4687,7.5761 -14.0176,2.2735 -16.2871,-1.1367 -7.5762,19.3203 15.1524,18.9394 0.3789,3.0313 -1.1367,1.8945 2.6503,1.8926 0.379,3.789 -4.9239,8.7129 4.5449,9.4688 -1.8925,2.6523 -3.4102,0.3789 1.8945,4.545 -2.6523,4.9257 -24.2441,-6.8183 -3.4082,5.6816 12.5,13.2578 0.7578,5.3028 6.0605,8.3339 -1.1367,3.0313 -3.4082,-2.2734 -2.6524,0.3789 5.6817,14.7734 -1.1348,10.6074 13.2578,6.4395 -2.6523,1.8945 5.3027,3.4082 -1.5136,2.2734 1.8925,1.8946 -5.8183,5.1992 -4.8203,11.25 -4.0176,5.625 -6.9649,3.4824 -3.75,5.625 v 5.625 l 8.0352,10.7129 v 6.6973 l -7.2324,8.0351 v 10.9825 l -17.4785,7.1972 -10.2286,-3.4082 -1.5136,-8.7129 -2.6524,0.7578 v 4.545 l -4.5449,1.8945 -2.6523,-0.3789 -0.3789,-1.1367 h -5.6817 l -8.334,7.5761 2.6641,3.1563 -0.014,1.0117 v 13.6367 l 1.1367,45.4571 10.9864,5.3027 17.8027,11.3652 13.2578,1.8926 2.2734,-1.8926 15.5313,1.8926 18.5625,6.4395 0.7559,5.3046 4.1679,1.1368 5.0352,-1.6739 -1.6914,-3.1172 8.0195,1.3809 12.8809,9.8496 3.0293,-0.7578 9.0918,4.166 18.5625,16.4004 1.7695,-1.3828 1.7656,1.5234 17.4258,18.1836 1.5156,4.9239 10.9844,14.3945 3.7891,0.3789 10.9843,12.5019 10.2286,-24.2441 14.0156,-29.9258 -2.2735,-4.5449 4.9239,-3.0312 47.3515,12.121 35.1817,-4.7363 17.4121,-2.1426 46.3379,-8.8398 7.2324,37.7676 7.2324,11.25 9.6426,-9.9102 2.4121,-4.0176 11.7852,-2.6796 34.5527,-20.0899 6.1621,-25.1777 13.125,-18.4824 10.9805,-20.3575 1.875,-24.9101 -12.5879,-18.4824 4.8203,-6.1602 -2.1426,-8.8398 -2.4101,-2.9454 h -10.1797 l -4.2852,-4.0195 0.8047,-5.0879 -7.5,-4.5547 -1.875,-3.2129 -9.6445,-5.3574 -11.25,-2.1426 -8.3028,-8.3046 -2.1425,-3.75 1.0703,-8.8399 -0.8028,-1.875 1.0723,-2.1426 -0.8047,-6.6953 -3.4824,-2.4121 0.2676,-5.625 -2.6778,-1.6055 -3.2148,-7.2324 v -15.0664 l 7.1973,-8.334 8.7128,-3.4082 0.379,-7.1972 -10.6075,-15.1524 -0.7558,-9.0918 -1.1367,-1.1367 6.0605,-7.9551 -6.0605,-6.4394 -6.0606,-0.7578 -11.7441,0.3789 -3.7871,2.6523 -16.2891,0.3789 -6.8184,-7.5762 2.2715,-6.4394 -7.9551,-7.1973 -3.7871,-15.9101 0.7578,-9.8496 -3.4101,-8.7129 1.8945,-7.1973 1.1367,-12.1211 11.7422,-9.4707 11.3653,-0.7578 4.166,-3.4082 4.9258,-1.1367 -11.3653,-10.9864 9.8496,-12.8789 -3.0312,-6.4394 -14.3945,-3.0313 -2.6504,1.1367 -3.7891,-2.6523 -7.9551,1.1367 -4.166,-7.1972 0.7578,-6.0606 6.0606,-4.9238 2.2714,-5.6817 6.8204,-9.4707 -2.6524,-7.955 -0.7578,-26.8965 2.6524,-4.166 -0.379,-4.1661 -8.7128,1.1348 -15.1524,-1.1348 -5.6816,4.545 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "pohjois-pohjanmaan_hyvinvointialue",
    d: "m 493.03499,815.86307 6.1054,-5.2519 32.7032,-15.2793 -10.9864,-5.3027 -1.1347,-45.4571 v -13.6367 l 0.014,-1.0117 -2.664,-3.1563 8.334,-7.5761 h 5.6816 l 0.3789,1.1367 2.6524,0.3789 4.5449,-1.8945 v -4.545 l 2.6523,-0.7578 1.5137,8.7129 10.2285,3.4082 17.4785,-7.1972 v -10.9825 l 7.2324,-8.0351 v -6.6973 l -8.0351,-10.7129 v -5.625 l 3.75,-5.625 6.9648,-3.4824 4.0176,-5.625 4.8203,-11.25 5.8184,-5.1992 -1.8926,-1.8946 1.5137,-2.2734 -5.3028,-3.4082 2.6524,-1.8945 -13.2578,-6.4395 1.1347,-10.6074 -5.6816,-14.7734 2.6523,-0.3789 3.4082,2.2734 1.1368,-3.0313 -6.0606,-8.3339 -0.7578,-5.3028 -12.5,-13.2578 3.4082,-5.6816 24.2441,6.8183 2.6524,-4.9257 -1.8945,-4.545 3.4101,-0.3789 1.8926,-2.6523 -4.5449,-9.4688 4.9238,-8.7129 -0.3789,-3.789 -2.6504,-1.8926 1.1367,-1.8945 -0.3789,-3.0313 -15.1523,-18.9394 7.5761,-19.3203 16.2872,1.1367 14.0175,-2.2735 9.4688,-7.5761 6.8183,1.1367 20.836,7.1972 5.6816,-23.8632 -0.3789,-8.334 5.6817,-4.5469 4.9238,-4.5449 15.54,-4.1719 52.2588,-10.2539 -1.875,-5.625 3.75,-14.0625 3.4375,-4.5 -1.5,-5.3125 34.8125,-18.1875 9.5,2.25 10.625,-3 11.3125,-12.5 -0.748,-7.9883 h 0.01 l 12.1309,-0.7461 21.2148,8.7129 5.6817,-4.5449 15.1523,1.1348 8.7129,-1.1348 12.1348,-17.791 -13.6602,-13.125 -3.4824,-7.5 33.75,-17.6778 3.75,2.6778 10.4473,4.0176 -10.6153,-63.8653 -5.6816,-15.5312 -0.3789,-3.7891 -3.4102,-3.4082 -1.5156,-12.8789 -4.166,-12.8809 -7.1973,-18.5605 -23.1074,-33.3359 -3.4082,-4.1661 -15.1524,-45.0781 -35.2304,1.5156 0.3789,7.5762 -64.7813,-19.6973 -2.6523,20.0782 -5.3027,0.3769 -4.1661,3.4102 0.7559,4.166 -1.1348,2.2734 -3.789,0.3789 1.1367,10.6075 -1.1367,3.7871 7.5761,18.1836 4.9239,-0.7578 0.3691,3.83 2.1426,0.8047 2.6797,-3.75 7.2324,1.875 1.3379,8.3028 -2.9453,5.0898 4.0176,6.1602 -5.8926,6.1601 0.2676,6.9649 -3.4825,2.6796 h -9.375 l 2.1426,8.8379 2.4102,4.2871 -0.8028,3.2129 7.5,2.9473 2.4102,4.8203 3.4824,-1.875 2.4102,2.9473 -2.1426,3.4824 -0.5352,7.7676 -8.8398,0.2676 -1.875,3.4824 h -5.625 l -0.5352,-3.4824 -5.0898,-2.1426 -1.3379,1.875 -5.8945,-0.2676 -0.5352,4.5527 -7.2324,-0.2675 v -4.0176 l -3.4824,2.1426 0.5371,7.2324 -2.9473,0.5351 0.5352,2.6797 7.5,3.2129 3.2148,9.1074 6.1602,6.6973 0.1172,12.0332 h -6.1875 l -13.125,7.5 -3.5,0.3125 -10.6875,6.375 -9.125,-4.25 -44.1368,-2.7441 1.1348,-4.1602 -8.7129,-17.4258 -4.5469,-16.289 -7.5761,1.8945 -2.2715,6.0605 -6.0625,3.7891 -4.166,-4.168 -4.9239,1.8946 -4.5468,-3.0313 -34.0918,52.6543 -0.3789,3.4102 -4.168,3.7871 -4.166,-2.6504 -23.1074,10.6055 -22.3497,-3.4082 -34.84956,-0.7579 -20.83399,-3.4101 0.63086,-27.7793 -25.75976,12.5019 -1.89258,1.5137 -3.03125,0.3789 -11.36328,6.0625 -1.51563,2.2715 -42.42773,-2.6504 -2.71485,3.2813 -3.97656,1.705 -7.38672,12.3125 -8.52343,4.3555 -8.7129,9.6602 -2.08203,5.1132 -6.25195,5.8711 -1.77344,1.7559 c 0.14181,1.1249 0.35756,2.2292 0.25782,3.2266 -0.1875,1.875 0,0.375 2.25,0.5625 2.25,0.1875 1.125,0.5625 1.3125,2.8125 0.1875,2.25 1.125,1.125 2.0625,1.125 0.9375,0 1.3125,-2.0625 2.25,-3 0.9375,-0.9375 1.875,0.75 4.125,1.3125 2.25,0.5625 2.625,2.0625 3,3.9375 0.375,1.875 -0.75,1.875 0.1875,2.4375 0.9375,0.5625 1.6875,2.0625 3.375,3.75 1.6875,1.6875 1.3125,1.875 1.875,3.75 0.5625,1.875 0.375,2.25 1.3125,2.625 0.9375,0.375 1.5,1.3125 0.75,2.4375 -0.75,1.125 -0.1875,2.8125 1.125,3.5625 1.3125,0.75 2.25,0.5625 2.8125,0 0.5625,-0.5625 1.6875,1.125 1.875,2.4375 0.1875,1.3125 -0.9375,0.9375 -0.9375,1.6875 0,0.75 1.3125,1.6875 2.0625,3 0.75,1.3125 1.3125,1.125 0,1.875 -1.3125,0.75 -2.25,1.5 -2.0625,2.0625 0.1875,0.5625 3.9375,5.0625 4.6875,5.4375 0.75,0.375 -0.1875,1.3125 -0.375,2.0625 -0.1875,0.75 -2.0625,0.1875 -2.625,0.1875 -0.5625,0 -1.875,3.1875 -2.4375,4.125 -0.5625,0.9375 -2.0625,0.1875 -2.0625,0.75 0,0.5625 -0.9375,-0.1875 -0.9375,-0.1875 0,0 -0.5625,-0.9375 -0.9375,-1.5 -0.375,-0.5625 -3.1875,-0.1875 -3.375,0.5625 -0.1875,0.75 0.375,3.375 0.9375,5.0625 0.5625,1.6875 0.5625,0.375 1.875,0.9375 1.3125,0.5625 -0.9375,1.5 -1.3125,2.4375 -0.375,0.9375 -1.3125,0.9375 -0.9375,1.6875 0.375,0.75 2.8125,0.5625 4.125,0.1875 1.3125,-0.375 2.625,1.5 3.1875,2.4375 0.5625,0.9375 -0.75,1.3125 -1.6875,1.125 -0.9375,-0.1875 -2.4375,0.75 -3,1.125 -0.5625,0.375 -0.9375,4.125 -0.9375,4.125 0,0 -3.375,0.75 -3.75,0.75 -0.375,0 -1.125,0.375 -0.5625,3 0.5625,2.625 3.73828,4.541 3.73828,4.541 0,0 1.31833,0.9237 1.58203,1.9785 0.2637,1.0548 1.18639,2.373 2.37305,3.1641 1.18664,0.7911 0.39464,0.9237 -0.66016,1.4511 -1.0548,0.5274 -1.71286,-10e-4 -1.97656,0.1309 -0.2637,0.1318 1.05486,2.1103 -0.52735,2.5058 -1.58219,0.3956 -3.42886,1.1853 -1.97851,2.504 1.45035,1.3184 2.37389,0.3955 3.56054,0 1.18665,-0.3958 1.31819,-0.3956 2.90039,0.2636 1.5822,0.6593 1.05478,1.8467 0.26368,2.2422 -0.0403,0.02 -0.0737,0.047 -0.11133,0.07 -0.70147,0.4252 -0.96446,1.2959 -1.33985,2.1719 -0.39555,0.9229 -1.58208,1.1854 -1.05468,2.5039 0.5274,1.3185 3.29775,1.0556 4.2207,1.7148 0.92295,0.6593 -0.13276,1.3174 -0.66016,1.1856 -0.5274,-0.1319 -2.11022,-0.2637 -3.29687,-0.2637 -1.18665,0 -1.18645,-0.5273 -1.8457,-1.0547 -0.65925,-0.5274 -0.92182,0.1316 -1.44922,0.7911 -0.5274,0.659 -8e-5,1.452 0.79101,2.6386 0.79112,1.1856 6e-5,1.0537 -0.52734,1.1856 -0.5274,0.1318 -1.3183,-0.5264 -1.8457,-0.6582 -0.5274,-0.1319 -0.79105,0.659 -0.52735,1.582 0.2637,0.9229 1.44911,2.2401 2.50391,3.2949 1.0548,1.0548 1.97752,2.5061 2.10937,2.7695 0.13185,0.2637 -2.50481,-0.6601 -3.16406,-0.9238 -0.65925,-0.2637 -1.18642,-0.3946 -2.10937,0.3965 -0.92295,0.7911 1.84662,2.5057 2.50585,3.8242 0.65927,1.3185 -1.84649,3.2949 -3.56054,3.8223 -1.71405,0.5274 -1.18643,-0.5263 -2.10938,-0.9219 -0.92295,-0.3955 -1.05468,0.9227 -1.05468,2.1094 0,1.1866 0.13176,1.451 0.79101,3.0332 0.65925,1.5822 -9.9e-4,3.8231 0.13086,4.7461 0.13185,0.9229 -1.05469,0.9227 -1.05469,2.1094 0,1.1866 0.65908,0.9238 1.58203,0.9238 0.92295,0 5.14346,0.3955 6.06641,0.5273 0.92295,0.1319 3.55945,2.7685 4.48242,3.9551 0.92295,1.1867 1.31918,1.9766 2.76953,1.9766 1.45035,0 2.8994,1.8476 3.03125,2.1113 0.13185,0.2637 -0.79002,0.9218 -0.92187,1.7129 -0.13185,0.7911 0.78997,0.5272 1.44922,1.582 0.65925,1.0548 0.92383,1.9785 0.92383,1.9785 0,0 -1.05469,1.9765 -1.05469,2.5039 0,0.5274 1.71289,0.5292 1.71289,1.584 0,1.0548 -1.44928,1.581 -0.92188,2.7676 0.5274,1.1867 4.48226,6.4618 6.06446,7.6484 1.5822,1.1867 1.84593,4.7451 -0.26368,5.4043 -2.1096,0.6593 -4.35156,3.1661 -4.35156,3.1661 -1e-5,0.2637 1.45191,3.4276 3.69336,3.955 2.24145,0.5274 5.79982,3.9549 5.66797,5.8008 -0.1191,1.6675 -2.0676,4.4013 -4.38672,4.916 -0.24815,0.055 -0.49901,0.094 -0.7539,0.094 -0.43539,0 -0.77917,-0.021 -1.08985,-0.051 -1.57097,-0.1514 -1.80991,-0.6941 -3.13086,-1.7949 -1.58221,-1.3185 -1.58095,-2.1093 -2.5039,-2.6367 -0.92295,-0.5274 -4.48339,-3.1639 -4.61524,-4.4825 -0.13185,-1.3185 -0.92272,-2.6366 -2.10937,-3.4277 -1.18665,-0.7911 -3.29586,-0.3965 -3.69141,-0.1328 -0.39555,0.2637 0.26362,1.3183 0.79102,2.1094 0.5274,0.7911 -2.24205,-0.2627 -3.56055,-0.3946 -1.3185,-0.1318 -1.84576,-1.0556 -1.31836,-1.7148 0.5274,-0.6593 1.18643,0.2646 2.10937,0.3965 0.92296,0.1318 1.18748,-0.7919 1.45118,-0.9239 0.2637,-0.1318 -0.13163,-0.7909 -2.10938,-1.3183 -1.97775,-0.5274 -2.63861,-0.7919 -3.16601,-1.7149 -0.2637,-0.4614 -0.89053,-0.5603 -1.53321,-0.5273 -0.64269,0.033 -1.30124,0.1977 -1.63086,0.2637 -0.65925,0.1318 -1.71391,2.9019 -1.31836,4.4844 0.39555,1.582 -2.63674,1.449 -2.37304,2.7675 0.2637,1.3185 1.31929,3.9569 1.71484,5.8028 0.39555,1.8459 1.3172,2.3729 3.03125,3.6914 1.71405,1.3185 4.21875,4.3515 4.21875,4.3515 0,0 5.14248,4.3495 5.9336,5.668 0.7911,1.3185 1.8466,0.5284 2.50585,0.1328 0.65925,-0.3955 0.79099,-0.9238 1.05469,-1.1875 0.2637,-0.2637 1.97849,0.6592 2.24219,0.791 0.2637,0.1319 2.50391,3.4297 2.50391,3.4297 l -0.92188,1.1856 -0.66016,2.7695 -1.44921,2.373 -0.002,0.01 h -0.002 l -2.23828,4.6094 -0.66016,1.582 c 0,0 -0.26367,1.8457 -0.26367,2.1094 0,0.2637 -3.03125,4.0879 -3.03125,4.0879 l -1.97852,0.6582 -1.97656,-0.5274 c 0,0 0.004,-0.016 0.004,-0.017 0.006,-0.032 0.58594,-3.0629 0.58594,-4.1758 0,-1.1188 -0.74494,-2.425 -0.18555,-2.9844 0.5594,-0.5594 3.35717,-1.1189 -0.5586,-3.543 -3.91574,-2.424 -4.4768,-1.3047 -5.22265,-1.3047 -0.74586,0 -3.35535,-0.186 -2.98242,-1.6777 0.37293,-1.4917 -0.18578,-1.3068 -0.93164,-1.6797 -0.74585,-0.3729 -1.67956,-1.6768 -1.30664,-1.8633 0.37293,-0.1864 2.42531,0.1869 0.93359,-1.6777 -1.49171,-1.8646 -2.9837,-2.9844 -3.91602,-2.9844 -0.93232,0 -1.49243,2.4239 -2.23828,2.4239 -0.74587,0 -0.93199,0.1859 -2.05078,-1.4922 -1.11878,-1.6782 -1.30608,-3.1694 -2.61133,-4.4746 -0.81579,-0.8159 -1.70362,-1.6319 -2.4375,-1.6739 -0.44033,-0.025 -0.82578,0.2285 -1.10547,0.9278 -0.74586,1.8646 -3.91465,2.9842 -5.77929,2.6113 -1.42963,-0.2859 -3.18111,-0.8967 -4.17578,-1.084 -0.14049,-0.026 -0.27196,-0.051 -0.37891,-0.059 -0.12345,-0.01 -0.22304,10e-4 -0.29297,0.024 -0.5594,0.1864 -1.11962,1.8652 -2.61133,1.8652 -1.49171,0 -2.98242,1.1191 -2.98242,1.1191 l 0.3711,0.5586 c 0,0 1.30664,-0.559 1.30664,1.1192 0,1.6781 -0.37433,2.4228 -1.30664,2.2363 -0.93233,-0.1865 -2.23737,1.1203 -2.42383,1.6797 -0.18646,0.5594 -1.86352,1.1188 -2.60938,0 -0.74585,-1.1188 -3.16948,-2.611 -4.84765,-1.8653 -1.67818,0.7459 0.55776,1.8652 -2.05274,1.4922 -2.6105,-0.3729 -4.28722,-0.9336 -4.66016,-0.9336 -0.37292,0 0.18679,1.6779 -2.05078,2.0508 -2.23756,0.3729 -5.78148,0.5606 -6.52734,0.5606 -0.74585,0 -1.11834,0.3734 -1.67773,1.4922 -0.5594,1.1187 0.18646,2.4239 0,2.7968 -0.1865,0.3729 -0.56043,1.4905 -0.1875,2.2364 0.37293,0.7458 1.49287,2.7967 0.56054,2.4238 -0.93232,-0.3729 0.37325,-2.2375 -2.05078,-2.7969 -2.42403,-0.5594 -2.98381,0 -4.28906,1.6797 -1.30524,1.6782 -1.67785,6.8992 -2.05078,9.1367 -0.37293,2.2376 -4.8e-4,5.594 -1.49219,3.1699 -1.49172,-2.424 -1.2e-4,-4.8481 -0.37305,-6.3398 -0.37293,-1.4917 -0.37308,-4.1032 -3.54297,-2.9844 -3.16989,1.1188 -7.4583,2.9837 -8.39062,3.916 -0.93232,0.9324 -2.05146,3.5422 -1.11914,4.1016 0.93232,0.5594 3.35651,0.9333 3.54297,2.9844 0.14268,1.5695 0.28228,3.5681 -0.0762,4.7578 -0.10994,0.365 -0.26355,0.6608 -0.48243,0.8359 -0.9326,0.7459 -1.30652,0.187 -0.93359,1.4922 0.37293,1.3052 -0.74518,4.4738 -0.93164,5.0332 -0.18647,0.5594 0.74517,0.9338 0.93164,1.6797 0.18646,0.7459 1.49263,0.9305 -0.18555,3.541 -1.67817,2.6105 -4.10283,7.2731 -5.03515,6.1543 -0.93232,-1.1188 -1.49232,-1.8641 -1.86524,-1.3047 -0.37293,0.5594 -2.05066,1.1186 -1.67773,2.4239 0.37292,1.3052 0.37372,2.6103 -0.5586,2.4238 -0.93232,-0.1865 -1.30492,-0.7469 -2.05078,-0.1875 -2.04621,1.3494 -2.79304,0 -3.74218,1.4805 -0.29757,0.2982 -0.11246,1.9592 1.05273,2.6425 0.46225,0.2711 -0.3413,1.5191 -0.48047,1.6582 -0.37294,0.373 -0.37352,1.6778 -1.86523,1.6778 -1.49171,0 -2.42498,1e-4 -2.98438,0.373 -0.55939,0.3729 -1.30469,1.4924 -1.30469,1.8653 0,0.373 0.7461,1.6777 0.7461,1.6777 0,0 -2.21875,1.6722 -2.21875,2.998 0,1.3258 -2.65143,1.8569 -2.1211,2.6524 0.53033,0.7955 3.18165,-0.2656 3.18164,-0.2656 0,0 0.26621,2.3876 -0.52929,2.9179 -0.79549,0.5303 -2.12156,1.0604 -2.38672,2.1211 -0.26517,1.0607 1.0602,2.6504 -0.26563,2.6504 -1.32583,0 -2.12109,2.1231 -2.12109,2.1231 0,0 2.65142,0.7938 2.12109,1.3242 -0.53033,0.5303 -2.65142,0.7958 -2.12109,1.3261 0.53033,0.5304 1.59088,3.4473 1.06055,3.4473 -0.53033,0 -2.12063,0.7958 -1.85547,1.3262 0.26517,0.5303 0.79595,1.0614 0.26562,1.5918 -0.53033,0.5303 -1.8565,0.7939 -1.32617,1.3242 0.53033,0.5303 2.65188,0.2658 2.38672,2.6523 -0.26517,2.3865 -0.53102,5.834 -2.65234,5.834 -2.12132,0 -1.31217,-0.1542 -3.97852,0.7949 -2.66274,0.948 -1.09639,0.046 -2.66211,0.9473 h -0.004 c -1.5763,0.9069 -2.63569,-2.8047 -3.16602,-2.8047 -0.26516,0 -0.86207,-0.1991 -1.45898,-0.1992 -0.59691,-2e-4 -1.19382,0.1986 -1.45899,0.9941 -0.53033,1.591 1.06055,2.9174 1.06055,3.7129 0,0.7955 2.38672,1.0604 2.38672,2.1211 0,1.0606 9.2e-4,1.5912 0.53125,2.3867 0.53033,0.7955 1.32525,1.5903 0.79492,1.8555 -0.53033,0.2651 -0.79528,2.3869 -2.1211,0.2656 -1.32582,-2.1213 -1.3256,-3.1822 -2.12109,-2.3867 -0.7955,0.7955 -2.91693,2.1211 -3.44726,2.1211 -0.53033,0 -0.79493,2.1211 -0.79493,2.1211 0,0 0.52941,0.266 -0.53125,0.5312 -1.06066,0.2652 -2.65084,0.7953 -2.91601,2.1211 -0.26516,1.3258 1.1e-4,1.8568 -1.06055,2.6523 -1.06066,0.7955 -0.53068,2.1201 -1.32617,2.6504 -0.7955,0.5304 -2.91739,0.2657 -3.71289,0.2657 -0.79549,0 -3.97805,2.1209 -3.71289,3.1816 0.26517,1.0607 1.06123,2.1221 -0.79492,1.5918 -1.85616,-0.5303 -2.91602,-0.7969 -2.91602,-0.7969 0,0 -0.26562,1.8564 -0.26562,2.3867 0,0.5304 2.12155,0.2656 2.38671,1.3262 0.26517,1.0607 -2.12109,4.2422 -2.12109,4.2422 0,0 -3.44727,-0.2647 -3.44726,0.2656 0,0.5304 0.52997,1.8561 -1.32618,1.0606 -1.85616,-0.7955 -1.00023,-2.052 -2.38672,-1.3262 -0.33663,0.1762 0.26563,1.327 0.26563,2.918 0,1.591 -3.97852,3.7123 -3.97852,4.5078 0,0.552 -0.68631,2.6174 -1.11523,4.582 -0.1892,0.8666 -0.33984,1.7137 -0.33984,2.4024 0,2.25 -0.375,2.625 -3.75,4.875 -3.375,2.25 -3.75,-0.375 -5.625,4.5 -1.875,4.875 0,7.5 0.375,8.25 0.375,0.75 -1.125,3 -2.625,3.375 -1.5,0.375 -2.25,1.875 -3.75,1.125 -1.5,-0.75 -0.75,-2.625 -3,-1.875 -2.25,0.75 -1.875,3 -2.25,3.75 -0.375,0.75 3.375,0.375 0.75,3.75 -2.625,3.375 -2.625,7.5 -5.625,7.5 -3,0 -6,2.25 -6,2.25 0,0 -2.1875,-0.375 -2,0.5625 0.1875,0.9375 0.1875,2.625 -0.75,2.25 -0.9375,-0.375 -0.5625,-1.3125 -1.6875,-1.875 -1.125,-0.5625 -2.625,-2.0625 -3.1875,-1.5 -0.5625,0.5625 -0.9375,0.75 -0.9375,1.5 0,0.75 1.6875,3.9375 2.25,4.875 0.5625,0.9375 2.0625,0.75 2.0625,1.6875 0,0.9375 0.9375,2.625 0,3.375 -0.9375,0.75 -2.625,1.125 -3,1.3125 -0.375,0.1875 -0.5625,0 -1.3125,0.5625 -0.75,0.5625 0,1.125 0,1.875 0,0.75 -1.5,1.5 -1.875,2.0625 -0.375,0.5625 1.125,3 0.5625,3.375 -0.5625,0.375 -3.375,1.125 -3.375,1.875 0,0.75 0.75,1.6875 -0.75,1.125 -1.5,-0.5625 -1.875,-1.6875 -2.25,-1.3125 -0.375,0.375 -1.125,1.5 -0.1875,2.0625 0.9375,0.5625 1.125,2.4375 0.75,2.625 -0.375,0.1875 -0.375,1.3125 0,1.875 0.375,0.5625 -0.1875,2.625 -1.6875,1.6875 -1.5,-0.9375 -2.625,-4.3125 -3.375,-3.9375 -0.75,0.375 -1.875,1.5 -1.5,2.8125 0.375,1.3125 0.9375,4.3125 1.125,5.0625 0.1875,0.75 1.125,2.0625 1.5,2.625 0.375,0.5625 2.25,3.5625 2.25,4.5 0,0.9375 -1.3125,2.0625 -1.5,2.8125 -0.13437,0.5374 -0.6428,2.8807 -0.85743,4.455 l 2.73243,2.7325 7.4375,17.5 2.375,-0.5313 3.46875,1.875 0.53125,-3.0312 3.75,-2.3438 6.3125,6.9688 h 5.5625 l 1.53125,1.875 2.90625,0.5312 1.96875,-3.2187 -5.1875,-8.7188 -0.40625,-4.2812 5.8125,-2.9063 -1.5625,-4.7812 1.0625,-4.5 5.5625,-3.7188 0.78125,-4.5 4.5,0.8125 9.8125,6.0938 0.79687,19.875 2.92188,6.0937 5.6875,12.4688 5.0625,2.4375 3,15.375 4.3125,4.6875 16.3125,6.1875 10.25,28.25 1.875,2.875 5.8125,15.3125 6,8.25 23.8125,19.1562 15.90625,24.125 9.8125,12.4688 5.5625,-2.125 4.5,-9.8125 3.71875,-20.1563 13.375,-10.2187 4.6875,1.875 8.8125,7.125 16.5,14.25 7.6875,2.625 18.75,0.9375 8.4375,3.1875 5.625,5.25 11.0625,15.375 10.875,4.125 6.75,-2.4375 1.5,-1.5 11.4375,-5.25 3.5625,-6.375 3.1875,-4.875 0.5625,-19.875 12.25,-5.5 -5.1875,-61.25 -3.28125,-6.9688 3.44335,-2.9706 z M 312.24981,400.90997 c -0.19988,-0.01 -0.38879,0.057 -0.54883,0.2402 -0.2465,0.2828 0.60914,0.9443 0.47656,1.4747 -0.13258,0.5303 -0.0788,0.9125 -0.47656,1.1777 -0.39748,0.2652 -0.39649,1.1934 -0.39649,1.1934 0,0 0.6628,0.7942 1.06055,0.3964 0.39775,-0.3977 0.66256,-0.9277 0.92773,-0.9277 0.26516,0 0.77885,0.5458 0.51368,1.0762 -0.26516,0.5303 -0.11627,1.4433 0.41406,1.4433 0.53033,0 1.72414,-0.1337 1.45898,-0.664 -0.26517,-0.5304 -0.72461,-2.1821 -0.72461,-2.4473 0,-0.2652 0.64582,-1.1387 0.0606,-1.7949 -0.26472,-0.2969 -1.06055,-0.1328 -1.06055,-0.1328 -0.39775,-0.2983 -1.10543,-1.0082 -1.70507,-1.0352 z m -18.04883,8.0625 c 0,0 -1.19303,0.7949 -2.1211,0.7949 -0.92808,0 -0.79538,0.3994 -1.06054,0.9297 -0.26517,0.5304 -0.39798,1.7234 -0.13282,2.1211 0.26517,0.3978 0.79389,1.7227 1.32422,1.7227 0.53033,0 1.72438,-0.3979 1.5918,-1.1934 -0.13258,-0.7955 -0.79595,-0.6632 -0.26563,-1.3262 0.53035,-0.6629 1.45899,-1.1933 1.45899,-1.1933 0,0 0.66336,-1.0591 0.26562,-1.3242 -0.39775,-0.2652 -1.06054,-0.5313 -1.06054,-0.5313 z m 31.9082,70.6934 c -0.0398,-0.01 -0.0831,-2e-4 -0.13281,0.018 -0.7955,0.2651 -1.32664,1.8563 -1.5918,2.3867 -0.26517,0.5303 -1.8564,0.7958 -2.38672,1.3261 -0.53033,0.5304 1.06055,2.3858 1.06055,1.8555 0,-0.5303 1.32709,-1.061 1.85742,-1.3262 0.53033,-0.2651 1.32617,-1.8554 1.32617,-1.8554 0,0 0.46438,-2.3313 -0.13281,-2.4043 z m 3.4668,8.3945 c -0.25273,0.01 -0.48473,0.041 -0.6836,0.1074 -0.79549,0.2652 -2.6519,0.797 -2.38671,1.8574 0.26516,1.0607 -1.05917,2.3868 -0.26368,2.3868 0.7955,0 2.9151,-0.5307 2.38477,-1.3262 -0.53033,-0.7955 0.002,-0.7952 1.0625,-1.0606 1.06066,-0.2651 1.85489,0.2648 2.65039,-0.2656 0.79549,-0.5303 -0.26563,-1.3261 -0.26563,-1.3261 -0.7955,-0.1989 -1.73983,-0.3981 -2.49804,-0.3731 z m 4.95898,2.2012 c -0.25688,0.012 -0.47093,0.094 -0.60351,0.2929 -0.53033,0.7955 -0.53125,2.918 -0.53125,2.918 0,0 0.79584,2.6519 1.32617,2.3867 0.53033,-0.2651 2.12109,-0.2666 2.12109,0.2637 0,0.5303 1.32617,0.7955 1.32617,0 0,-0.7955 0.26482,-2.6511 -1.32617,-5.3027 -0.39775,0 -1.54187,-0.5956 -2.3125,-0.5586 z m 16.46485,2.1758 c -0.5625,0 -0.5625,0.5625 -2.15625,0.8437 -1.59375,0.2815 -2.71875,-0.2816 -3.09375,0.094 -0.375,0.375 -0.75,1.3125 -0.75,2.25 0,0.9375 0.75,2.4375 1.6875,2.4375 0.9375,0 2.0625,0 2.0625,0.5625 0,0.5625 0.375,2.4375 0.9375,2.4375 0.5625,0 1.3125,-0.9375 0.75,-1.875 -0.5625,-0.9375 -0.75,-1.6875 -0.375,-2.0625 0.375,-0.375 1.3125,-2.4375 1.5,-3.5625 0.1875,-1.125 -0.5625,-1.125 -0.5625,-1.125 z m -60.96094,0.5742 c -0.15796,-0.019 -0.29123,-0.015 -0.39063,0.018 -0.7955,0.2651 -1.85639,1.0619 -2.38672,1.8574 -0.53033,0.7955 -3.71093,0.5293 -3.71093,0.5293 -1.59099,0 -3.71335,-0.7939 -3.97852,-1.3242 -0.26516,-0.5304 -1.32607,0.5297 -2.38672,0.7949 -1.06066,0.2651 -2.38568,-0.5313 -2.91601,-0.5313 -0.53033,0 -3.18256,1.857 -3.71289,1.5918 -0.53033,-0.2651 -1.85684,-1.0601 -2.65235,-0.7949 -0.79547,0.2652 -3.18164,3.7109 -3.18164,3.7109 0,0 -4.24219,2.3877 -4.24219,2.918 0,0.5303 -9.2e-4,2.651 -0.53125,3.1817 -0.53033,0.5301 -2.12006,1.3251 -2.65039,1.8554 -0.53033,0.5303 0.26563,4.2422 0.26563,4.2422 l 1.85547,1.3262 c 0,0 -1.06009,4.5077 -0.79492,5.5683 0.26516,1.0607 3.71232,2.917 4.50781,3.4473 0.7955,0.5303 0.52931,2.1228 0.52929,4.2441 0,2.1214 1.85583,2.1195 3.18165,3.4454 1.32583,1.3258 1.59121,0.7968 2.38671,0.7968 0.79549,0 2.91636,-0.5317 4.24219,-0.7968 1.32582,-0.2652 1.59226,-1.06 1.85742,-1.8555 0.26517,-0.7955 -0.79629,-0.5308 -1.59179,-0.2656 -0.79549,0.2651 -0.79493,-1.0605 -0.79492,-2.1211 0,-1.0607 2.65223,0.7964 3.71289,0.5312 1.06066,-0.2651 1.32605,-0.7969 2.38671,-0.7969 1.06066,0 0.26425,2.3872 -0.53125,2.6524 -0.79549,0.2651 -0.79492,1.8558 -0.79492,3.1816 10e-6,1.3258 0.53011,0.7954 2.1211,1.0606 1.59099,0.2651 -0.26483,1.8573 1.32617,2.9179 1.59099,1.0607 3.18164,0 3.18164,0 0,0 0.52917,-0.2656 1.58984,-0.2656 1.06064,0 0.53068,-1.0614 1.32617,-1.5918 0.7955,-0.5303 2.38719,-2.12 2.65235,-2.6504 0.26517,-0.5303 3.44726,-0.5312 3.44726,-0.5312 l 0.79493,-2.3867 c 0.7955,-2.3865 -0.79585,-1.8549 -1.32618,-2.6504 -0.53033,-0.7955 8.1e-4,-1.8558 1.5918,-3.1817 1.59099,-1.3258 0.26471,-2.1224 -0.26562,-2.9179 -0.53033,-0.7955 -1.58985,-2.6512 -1.58985,-4.2422 0,-1.591 -1.32651,-1.0606 -2.65234,-1.0606 -1.32582,0 -1.85685,-0.2646 -2.65235,-0.7949 -0.33483,-0.2232 -0.98911,-1.1572 -0.75585,-1.9258 0.32087,-1.0573 1.61283,-2.0391 1.2871,-2.582 -0.68186,-1.1365 -2.41356,0.5501 -2.96093,0.1914 -0.41044,-0.269 0.30859,-2.0872 0.30859,-2.3145 1e-5,-0.5292 2.65131,-1.0596 3.18164,-0.5292 0.53033,0.5301 1.32709,-0.5298 1.85742,-0.795 0.53033,-0.2651 1.5902,1.3252 2.91602,1.8555 1.32583,0.5303 1.32606,-9e-4 2.38672,-0.5313 1.06066,-0.5303 2.91647,1.0614 3.18164,2.6524 0.26516,1.591 0.79526,2.1215 2.12109,2.3867 1.32582,0.2652 2.91636,-0.5297 4.24219,-0.7949 1.32582,-0.2652 2.38706,0.2646 3.71289,0.7949 1.32582,0.5303 2.91681,0.5308 4.50781,0.2656 1.59097,-0.2651 0.53103,-1.3256 2.65235,-2.1211 2.12132,-0.7954 -0.26506,-2.1214 -1.06055,-3.4472 -0.7955,-1.3259 -6.09938,-1.3272 -8.2207,-0.7969 -2.12132,0.5303 -6.09858,-1.3242 -6.62891,-1.3242 -0.53033,0 -1.32606,-1.5923 -2.38672,-1.8574 -1.06066,-0.2652 -0.26459,1.3271 -0.79492,1.8574 -0.53033,0.5303 -1.59226,-1.0615 -1.85742,-1.5918 -0.26517,-0.5303 0.79629,-2.1224 1.59179,-3.9785 0.79549,-1.8562 -1.06044,-2.1201 -2.12109,-2.6504 -0.92808,-0.4641 -3.27709,-1.7409 -4.38281,-1.875 z m 68.83984,19.1777 c -0.52682,0.035 -0.4592,0.9402 -0.30859,1.8828 0.17212,1.0773 0.45332,2.2043 0.33008,2.8672 -0.0271,0.1458 -2.78321,0.7949 -2.78321,0.7949 0,0 0.33019,1.9885 0.39649,2.1211 0.0663,0.1326 2.18808,-0.2639 2.51953,-0.3965 0.81057,-0.7377 1.43212,-1.6032 2.2539,-2.3867 0.46525,-0.7467 0.84764,-1.5161 0.53126,-2.5195 -0.9774,-1.1592 -1.86829,-2.0596 -2.67579,-2.3223 -0.10094,-0.031 -0.18837,-0.051 -0.26367,-0.041 z m -15.41211,7 c -0.70847,0 -1.00586,0.2246 -1.00586,0.2246 0,0 0.79584,1.7229 1.32617,1.8555 0.53035,0.1326 1.45772,-0.3975 1.85547,0.1328 0.39774,0.5303 1.05975,1.5913 1.72266,1.3262 0.66291,-0.2652 1.19347,-0.7944 0.13281,-1.5899 -1.06066,-0.7955 -1.85581,-1.5922 -3.18164,-1.8574 -0.33146,-0.067 -0.61344,-0.092 -0.84961,-0.092 z m -63.48047,15.5664 c -0.19888,-0.012 -0.34776,0.037 -0.41406,0.1699 -0.26516,0.5304 -1.85558,1.856 -0.79492,2.1211 1.06066,0.2652 1.32605,1.3272 2.38672,0.7969 1.06066,-0.5303 1.06054,-1.8574 1.06054,-1.8574 -0.59663,-0.5966 -1.64166,-1.1935 -2.23828,-1.2305 z m -6.42382,20.2442 c 0,0 -1.6875,0.1875 -2.0625,1.125 -0.375,0.9375 -1.125,2.4375 -0.75,2.8125 0.375,0.375 1.5,-0.1875 2.25,0.1875 0.75,0.375 1.125,1.3125 1.5,0.5625 0.375,-0.75 -0.9375,-4.6875 -0.9375,-4.6875 z m -33.69141,46.5234 c -0.9752,-0.089 -1.36643,0.623 -2.0625,0.623 -0.79549,0 -1.45726,-0.1336 -1.58984,0.5293 -0.13258,0.663 0.92762,2.1219 1.98828,1.459 0,0 0.66303,-0.7951 1.19336,-0.9277 0.53033,-0.1326 2.25355,-1.1941 0.92773,-1.5918 -0.16572,-0.05 -0.31771,-0.079 -0.45703,-0.092 z m -2.2832,3.623 c -0.46611,0.01 -0.83985,0.1804 -0.83985,0.5782 -1e-5,0.5303 0.79596,0.5319 0.26563,0.9297 -0.53033,0.3977 -1.32594,0.661 -1.19336,1.1914 0.13259,0.5303 0.53067,0.9296 1.32617,0.9296 0.79549,0 2.25252,-0.9284 1.45703,-1.3261 -0.7955,-0.3978 -0.52883,-0.6626 -0.26367,-0.9278 0.26517,-0.2651 0.66244,-1.1935 -0.26563,-1.3261 -0.16573,-0.033 -0.33095,-0.049 -0.48632,-0.049 z m -3.75586,1.7715 c -0.53033,0.1326 -1.32617,1.1941 -1.32617,1.5918 0,0.3978 -0.001,1.3249 0.52929,1.7227 0.53033,0.3977 0.53172,-0.132 0.79688,-0.7949 0.26517,-0.663 0.9275,-0.3977 0.79492,-1.0606 -0.13258,-0.6629 -0.79492,-1.459 -0.79492,-1.459 z m -98.70703,126.4571 c -1.125,0.75 -0.375,3 -1.5,3.75 -1.125,0.75 -2.625,2.25 -2.625,2.25 0,0 0,1.125 -0.75,0.9375 -0.75,-0.1875 -1.3125,0.375 -1.3125,0.9375 0,0.5625 0.1875,3.75 1.875,2.625 1.6875,-1.125 1.6875,-1.6875 2.4375,-2.0625 0.75,-0.375 2.0625,-0.75 2.0625,-0.75 0,0 -0.1875,1.6875 0.75,2.0625 0.9375,0.375 0.75,1.125 0.9375,1.6875 0.1875,0.5625 0.9375,1.6875 1.6875,1.5 0.75,-0.1875 -0.375,-1.6875 -0.375,-2.8125 0,-1.125 -0.8625,-2.9621 -0.9375,-3.9375 -0.125,-1.625 -1.125,-1.6875 -1.3125,-2.625 -0.1875,-0.9375 1.125,-3 -0.9375,-3.5625 z m -9.86329,4.623 c -0.15527,-0.01 -0.30859,0.064 -0.44921,0.252 -0.5625,0.75 -0.75,1.5 0,1.875 0.75,0.375 1.6875,-0.375 1.6875,-1.125 -0.28125,-0.2813 -0.77247,-0.984 -1.23829,-1.002 z m 14.65039,2.9316 c -0.11045,0 -0.21362,-6e-4 -0.29492,0.01 -0.10839,0.011 -0.17968,0.029 -0.17968,0.029 -0.1875,0.2813 0,1.0313 -0.1875,1.5938 -0.1875,0.5625 1.125,1.5 1.125,0.9375 0,-0.5625 0.5625,-0.9375 0.375,-1.875 -0.10547,-0.5274 -0.50653,-0.6684 -0.8379,-0.6914 z m -7.70117,7.6915 c -0.1275,-0.01 -0.22653,0.082 -0.27343,0.3164 -0.1875,0.9375 0,2.4375 0.5625,3 0.5625,0.5625 2.25,1.5 2.25,1.5 0.36075,-1.0823 -0.82773,-1.6419 -1.3125,-3.1875 -0.21041,-0.6709 -0.84408,-1.6009 -1.22657,-1.6289 z"
  },
  {
    id: "pohjois-savon_hyvinvointialue",
    d: "m 1060.6973,1710.0996 -32.7188,15.2813 -6.0898,5.2461 -39.30862,33.8164 -3.44336,2.9707 3.28125,6.9687 5.1875,61.25 -12.25,5.5 -0.5625,19.875 -3.1875,4.875 -3.5625,6.375 4.96875,5.6563 -8,10.875 -5.53125,13.4687 2.09375,0.25 5.03125,5.8125 1.3125,15.0313 4.21875,10 0.53125,7.9375 -3.96875,1.5625 0.8125,16.0937 4.71875,4.2188 -0.25,4.2187 1.84375,2.375 0.78125,6.8438 3.96875,5.8125 6.59375,5.8125 3.15625,1.3125 2.375,2.625 -2.7207,0.4472 -10.28321,-2.6367 -2.37304,3.4277 v 2.6368 l 2.37304,1.582 5.53711,8.9668 h 5.00977 l -1.05469,6.8555 -5.53711,8.7031 -1.31836,-2.6387 -6.06445,-5.0098 -12.13086,-0.2636 -3.95508,3.9551 -7.12109,1.3183 4.2207,12.9219 11.60156,4.2187 3.95508,3.9571 -5.53711,4.2187 5.27344,6.5918 3.16601,-1.8457 11.60157,13.9766 v 2.373 l 6.59375,7.6465 6.06445,-5.2734 -1.05469,-3.1641 6.32229,-3.9512 9.7129,18.5176 v 3.1563 l 4.4687,8.5625 1.125,8.2187 3.1563,2.8125 0.1875,8.9375 -2.625,2.5938 2.0625,2.0625 -3.7188,3.9062 -0.1875,4.125 -6.7187,9.125 -3.3438,0.375 -1.6875,4.8438 3.3438,1.6875 15.5,14.1562 1.4687,3 1.5,0.1875 0.5625,-2.0625 4.4688,-2.5937 3.5312,3.7187 8.0313,8.375 8.9375,-5.4062 -1.6563,-1.6563 0.1875,-3.9375 7.25,-6.6875 0.8125,2.1563 7.0938,5.9687 0.9375,4.2813 0.75,0.375 2.0312,-1.4688 0.5625,-3.5625 -2.0312,-3.1562 -0.375,-4.125 1.6562,-0.9063 3.5625,4.2813 8.375,0.375 3.1875,-4.8438 2.4063,0.375 1.875,-5.9687 6.3437,8.1875 v 5.2187 l 3.1563,0.1875 0.375,-3.9062 3.9062,-2.4375 3.1875,-0.375 0.375,2.4375 2.2188,2.9687 h 3.375 l 0.9375,-5.5937 5.2187,-4.0938 1.125,-8.1875 1.4688,-0.5625 3.5625,4.0938 0.375,3.5312 2.2187,0.1875 3.75,4.125 2.0313,0.5625 2.0625,3.1563 5.9687,3.3437 3.7188,0.5625 11.9375,11 1.875,4.125 4.6562,4.2813 2.2188,4.6562 -2.1621,4.4141 v 3.916 l 2.2382,2.9824 -6.5273,3.7305 -2.4238,5.2207 0.7461,5.0332 -2.6114,1.6797 -3.5429,-2.9844 -3.3555,3.1699 -2.4238,-2.7969 -2.6114,0.1875 -3.1699,3.5411 9.1367,11.748 -1.4902,2.6113 -2.6113,-0.9336 -3.543,-2.7968 -0.373,1.1191 5.2207,11.5606 3.3574,12.6796 3.543,-3.5429 4.8476,2.4238 -1.4922,2.2383 2.7969,2.0508 -1.4922,6.7129 1.6797,0.373 -1.6797,3.7285 1.8652,1.8653 -0.373,1.8652 -3.3555,2.4238 0.5586,1.1192 2.9844,2.4238 -2.9844,4.289 3.916,4.2872 7.086,6.7128 9.3222,2.0508 2.9844,3.543 7.2715,-7.457 2.6113,2.2363 2.0508,-2.9824 -2.9844,-6.3399 6.3399,-3.1699 h 2.9844 l 1.4921,-2.0508 -2.0527,-2.0527 -0.5586,-4.6602 2.6113,-1.8652 2.2364,1.8652 0.373,2.6094 4.2891,3.1699 1.3047,-2.2363 -2.4239,-1.3066 0.7461,-3.9161 -3.3554,-3.7285 1.4902,-1.4922 3.7305,2.7969 4.1015,-4.8476 4.2891,-0.7461 -0.1875,-2.6094 -6.7109,-12.3066 0.1855,-11.1895 h 8.5781 l -0.373,-2.4238 -4.3535,-5.2207 -1.3067,-1.8789 1.3125,-0.9063 6.9063,5.0313 h 5.5937 l 1.6563,-1.125 1.5,0.1875 3.9062,3.3437 3,1.6875 5.2188,-3.7187 0.375,-1.6875 h 3.1562 l 1.5,-1.3125 3.5313,2.8125 8.5937,3.1562 5.4063,0.5625 3.3437,1.6875 5.0313,0.1875 3.75,4.2813 0.9375,-1.125 2.7812,0.5625 0.5625,4.0937 7.4688,8.4063 0.9375,-1.125 -0.9375,-0.75 0.1875,-2.7813 h 1.8437 l 1.875,-9.7187 -2.9687,-1.2813 -0.1875,-2.625 3.7187,0.1875 -0.375,-5.4062 -1,-2.5625 -9.5,-10.5625 -1.8437,-5.25 -1.5625,-0.2813 -5.8125,-7.125 -3.6875,1.3438 -1.5938,0.7812 -3.4375,-0.5312 -2.3437,-4.4688 2.0937,-4.5 -6.3437,-3.1562 -3.6875,1.5625 h -5.7813 l 0.5313,-5 1.5625,-1.3125 -0.5313,-1.8438 -6.3125,-3.1562 -0.7812,-5.0313 -4.25,-2.375 -0.25,-3.4062 7.6562,-3.1875 -0.5312,-3.6875 -3.4375,-1.8438 1.3125,-2.9062 6.3437,-0.7813 2.375,3.6875 4.2188,-0.5312 1.5625,-7.125 -3.9375,-3.6875 -0.2813,-1.8438 3.4375,-1.3125 2.125,-5.5312 -1.0625,-6.5938 1.3125,-5.2812 7.9063,2.125 6.3437,4.7187 2.375,-5.5312 -9.5,-3.9375 2.9063,-2.375 6.0625,1.8437 1.8437,-3.4375 1.5938,0.2813 1.5625,4.7187 6.5937,-6.3125 -0.5312,-1.8437 -3.1563,-0.7813 4.2188,-3.9687 0.5312,-7.6563 1.6563,-1.3125 -0.375,-2.7812 6.3125,-8.2188 -7.8125,-9.3125 -1.5,-8.5625 4.0937,-3.375 1.5,-2.9687 4.8438,2.5937 4.8437,-8.5625 -1.4697,-4.0956 4.4678,-5.5958 3.3437,-0.375 6.7188,7.8125 5.5937,2.25 1.125,3.7188 4.0938,3 2.25,-0.375 1.5,-8.5938 16.0312,-11.5 -4.2187,-5.2812 -1.5938,1.0625 -5.7812,-4.2188 v -4.2187 l -5.8125,-6.8438 -3.1563,-0.5312 -0.5312,-5.8125 4.75,3.6875 3.1562,-1.0313 v -3.1875 l -3.6875,-1.5625 1.5938,-5.8125 10.7187,-5.9687 -4.5,-7.1563 -14.5937,-6.0937 -2.375,-3.1875 -5.8438,-2.125 -5.8437,-13.7813 -7.9375,-9.8125 -6.625,-8.2187 -0.8125,-3.7188 -7.1563,-4.75 -4.7812,-1.0625 6.6562,-10.625 -2.4062,-2.125 5.3125,-5.5625 2.125,-0.7812 v -3.7188 l -2.9375,-0.5312 6.375,-7.1563 2.3125,-21.375 -6.75,-6.375 -1.5,0.75 -4.125,-3.75 -1.5,-13.875 -6.75,-14.25 0.75,-5.25 2.625,-2.25 3,2.25 3.75,-4.5 -1.875,-2.25 -1.875,1.5 -6,-3 -3.375,-25.875 3,-4.125 -6.75,-6.75 -3.75,1.875 -8.25,-0.75 -3.75,-6.75 -9.1563,-8.375 -10.25,24.25 -10.9687,-12.5 -3.7813,-0.375 -11,-14.4062 -1.5,-4.9375 -17.4375,-18.1563 -1.75,-1.5312 -1.7812,1.375 -18.5625,-16.4063 -9.0938,-4.1562 -3.0312,0.75 -12.875,-9.8438 -8.0313,-1.375 1.6875,3.125 -5.0312,1.6563 -4.1563,-1.125 -0.75,-5.3125 -18.5625,-6.4375 -15.5312,-1.9063 -2.2813,1.9063 -13.25,-1.9063 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "keski-suomen_hyvinvointialue",
    d: "m 855.91602,1826.6934 -13.375,10.2187 -3.71875,20.1563 -4.5,9.8125 -5.5625,2.125 -17.83399,7.3125 -1.32031,3.4277 -14.76563,17.1406 3.16407,23.4649 -6.43164,2.0918 1.5,2.7812 -1.5,1.3125 0.9375,9.6875 -2.78125,5.9688 -1.875,13.0625 4.28125,4.0937 -30.96094,-7.7891 -21.88672,10.8106 -5.80273,15.0312 h -4.48243 l -1.8457,2.9004 0.52734,5.0118 2.37305,0.2636 1.8457,4.4824 -2.63672,1.3184 v 4.4824 l 0.52735,3.1641 2.10937,2.6367 2.37305,-1.0547 2.36914,6.0547 h -0.01 l -0.9375,11.9063 7.09375,0.75 5.21875,4.5 0.375,8.1875 -13.8125,2.9726 6.34375,9.7149 7.09375,15.6562 5.21875,17.5313 1.625,7.2812 8.1875,5.7813 -10.40625,9 v 3.4062 l 6.0625,1.0625 3.1875,-1.3125 0.53125,2.625 -3.1875,0.5313 -0.78125,1.8437 1.0625,2.6563 v 3.9375 l -3.6875,0.8125 1.03125,2.0937 v 2.375 l -2.375,0.25 0.28125,2.9063 -1.3125,2.9062 1.03125,2.6563 -3.40625,3.3125 1.0625,3.7187 -2.375,2.0938 -5.28125,0.5312 0.25,1.8438 -3.9375,3.9687 -2.125,-7.6562 -1.84375,-0.2813 -1.3125,1.5938 -1.3125,-1.8438 -5.5625,2.0938 -1.5625,1.875 0.25,2.375 1.3125,1.0312 1.59375,2.9063 -2.625,2.125 -1.0625,1.8437 -14.5,-10.0312 -13.4375,16.0937 -0.53125,2.625 -12.40625,13.9688 1.0625,15.0312 6.84375,4.2188 -0.25,5.2812 8.15625,7.9063 h 9.25 l 5.25,0.2812 3.96875,15.8125 7.125,8.9688 5.8125,0.25 3.9375,3.9687 2.125,-1.5937 -0.28125,-2.9063 -1.5625,-0.7812 v -1.0625 l 9.75,-6.0625 8.15625,4.2187 4.75,12.4063 4.75,4.4687 4.21875,1.5938 1.3125,2.375 -1.03125,6.5937 -0.28125,11.0625 3.96875,0.8125 2.375,2.375 0.25,2.875 1.59375,1.5938 -8.4375,6.6875 -3.96875,1.0625 -1.84375,-1.0625 -1.84375,1.3125 -2.375,7.375 -3.6875,4.75 -3.6875,-0.25 -2.375,8.1562 -1.84375,1.0625 0.78125,2.125 3.96875,-0.5312 2.875,4.2187 11.09375,9.75 1.59375,0.5313 7.09375,13.9687 4.21875,1.5938 4.21875,5.5312 2.90625,4.4688 -1.0625,5.2812 -3.6875,-1.3125 -4.75,-6.5937 -3.15625,0.5312 0.53125,6.5938 2.125,8.4375 0.25,5.2812 -2.375,3.1563 4.46875,5 4.21875,-3.1563 7.125,5.2813 -5.53125,3.6875 4.5,3.6875 h 6.0625 l 3.6875,5 4.75,-0.25 -1.0625,-4.2188 2.375,-2.9062 -0.53125,-4.2188 -3.6875,-2.625 -2.125,-7.125 5.03125,-10.5625 2.625,2.375 -1.3125,2.125 2.625,2.0938 3.1875,-3.4063 -4.75,-11.625 -0.28125,-3.1562 1.84375,-0.7813 4.21875,2.375 1.0625,1.8438 18.1875,11.0625 3.1875,0.5312 2.09375,1.8438 3.15625,-1.5938 2.375,2.6563 2.125,-3.1563 h 1.5625 v 2.875 l 7.65625,0.2813 6.875,4.75 4.46875,-6.5938 v -5.0312 l 18.21875,-7 -5.4375,5.8261 -0.15625,22.8926 9.71875,1.125 6.6875,-3.7187 5.21875,-7.8438 9.71875,0.75 2.21875,3 -1.125,1.0938 v 2.625 l 3.375,1.125 8.1875,-23.125 3.28125,-3.2188 v -2.9062 l -0.875,-1.5 0.15625,-1.7188 3.71875,0.9375 -0.375,4.6563 -1.84375,5.5937 h 5.78125 l 2.21875,-6.875 3,4.2813 4.65625,3.1562 v 5.9688 l 4.65625,5.7812 3.53125,-1.6562 1.5,-2.8125 0.75,0.75 1.6875,3.5312 1.84375,2.0625 0.5625,6.3438 -2.03125,5.2187 2.40625,2.5938 0.5625,3.1875 5.78125,4.8437 0.375,4.4688 3.34375,0.5625 3.1875,-9.5 4.46875,2.2187 h 5.96875 l 2.4375,-4.2812 2.59375,0.75 1.5,4.4687 -2.625,3.5625 2.5,5.5313 5.21875,-3.5625 -1.3125,-4.4688 3.9375,-3.3437 0.53125,-1.6875 3.5625,-0.1875 5.96877,4.8437 8.5,3.1875 1.3125,-3.1562 v -11.3438 l 1.3438,-0.5312 v -5.25 l -6.3438,-14.5 -7.125,-10.0313 v -2.9062 l -2.90627,-2.9063 -5.53125,-1.0312 1.59375,-2.6563 -0.78125,-8.1562 2.625,-1.6875 -3.4375,-4.4688 1.84375,-2.125 -0.25,-2.375 -6.84375,0.5313 2.875,-5 0.28125,-6.3438 -2.65625,-2.0937 v -5.2813 l 11.34375,-6.8437 -10.8125,-18.2188 -14.21875,-22.6562 10.8125,-19.25 4.21875,-1.8438 2.875,-2.9062 3.1875,-1.8438 h 5 l -0.78125,-1.8437 0.78125,-2.125 2.62507,-0.25 0.5312,3.4062 1.5938,0.5313 6.0625,-4.2188 -3.1563,-5.2812 8.9688,-5.25 5.5312,9.75 4.75,5.2812 3.9375,-1.5937 -2.9062,-11.875 0.5312,-7.375 -3.1562,-2.625 9.2812,-3.1563 -2.7812,-5.9687 2.0312,-4.5 14,-2.7813 -13.25,-13.0625 0.375,-1.8437 2.8125,-4.875 -0.375,-3.1563 -1.125,-1.5 1.9688,-3.5937 -3.5313,-3.7188 -4.4687,2.5938 -0.5625,2.0625 -1.5,-0.1875 -1.4688,-3 -15.5,-14.1563 -3.3437,-1.6875 1.6875,-4.8437 -3.4317,-0.7461 -1.9687,2.2636 1.9629,-2.2675 3.4375,0.75 3.3437,-0.375 6.7188,-9.125 0.1875,-4.125 3.7187,-3.9063 -2.0625,-2.0625 2.625,-2.5937 -0.1875,-8.9375 -3.1562,-2.8125 -1.125,-8.2188 -4.4688,-8.5625 v -3.1562 l -9.7187,-18.5313 -6.31257,3.9688 1.06257,3.1562 -6.06257,5.2813 -6.59375,-7.6563 v -2.375 l -11.625,-13.9687 -3.15625,1.8437 -5.28125,-6.5937 5.53125,-4.2188 -3.9375,-3.9375 -11.59375,-4.2187 -4.21875,-12.9375 7.09375,-1.3125 3.96875,-3.9688 12.125,0.2813 6.0625,5 1.3125,2.625 5.5625,-8.6875 1.03125,-6.8438 h -5 l -5.53125,-8.9687 -2.375,-1.5938 v -2.625 l 2.375,-3.4375 10.28125,2.625 2.71875,-0.4375 -2.375,-2.625 -3.15625,-1.3125 -6.59375,-5.8125 -3.96875,-5.8125 -0.78125,-6.8437 -1.84375,-2.375 0.25,-4.2188 -4.71875,-4.2187 -0.8125,-16.0938 3.96875,-1.5625 -0.53125,-7.9375 -4.21875,-10 -1.3125,-15.0312 -5.03125,-5.8125 -2.09375,-0.25 5.53125,-13.4688 8,-10.875 -4.96875,-5.6562 -11.4375,5.25 -1.5,1.5 -6.75,2.4375 -10.875,-4.125 -11.0625,-15.375 -5.625,-5.25 -8.4375,-3.1875 -18.75,-0.9375 -7.6875,-2.625 -16.5,-14.25 -8.8125,-7.125 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "etela-karjalan_hyvinvointialue",
    d: "m 1492.5898,2312.3008 -73.2988,43.5176 -1.0625,2 0.25,6.5937 -1.5625,2.6563 -2.375,0.25 -14.5,7.4062 -15.5625,17.9063 -3.6875,10.8125 -6.875,-0.5313 -21.3437,7.9375 -12.4063,-1.0625 -3.1562,0.3438 -5,3.4375 h -4.2188 l -3.9687,-2.9063 -4.4688,0.5313 1.125,4.4687 -0.25,5.0313 -2.6562,1.8437 -0.25,5 h -2.125 l -2.0938,-1.5937 h -2.125 l -1.3125,1.3437 -3.1562,-1.0625 -3.9688,2.9063 -1.0312,1.8437 -2.9063,1.3125 -3.4375,-2.125 -4.4687,0.5313 -2.6563,-1.8438 -7.125,0.2813 1.0625,-5.8125 -5.2812,-3.6875 -3.4063,2.625 -2.375,-3.1563 -2.125,1.0625 0.7813,2.0938 -1.8438,6.3437 1.0625,4.4688 -1.3125,3.1875 -2.125,0.25 -1.8437,2.9062 -5,2.0938 -1.0625,1.8437 -0.25,3.9688 h -4.5 l -0.5,5.2812 -6.0938,5 -14.75,4.4688 h -5.8125 l -6.5937,3.7187 -13.7188,-0.2812 -3.6875,1.3125 -10.2812,-0.5313 -8.1563,-2.625 -4.1562,9.3125 h -9.2188 l -4.75,-3.6875 -3.4062,0.5313 -2.375,-2.125 -2.6563,1.875 0.8125,4.4687 2.875,2.125 -1.3125,2.625 h -2.0937 l -1.5938,2.625 -2.625,-1.0312 -1.5937,3.6875 3.4375,2.625 2.0937,-1.8438 1.3125,2.0938 -3.9375,5.0312 -3.4375,1.5625 -5.8125,-3.6875 -2.625,0.2813 -7.375,-0.8125 1.3125,5.5625 -1.8437,1.0312 -7.375,0.5313 -1.0625,1.8437 2.375,3.9688 -0.5313,3.1562 1.0938,1.2188 0.1875,2.7812 -4.0938,2.0625 1.3125,4.0938 -5.9687,2.8125 -2.625,-2.4375 -5.4063,2.9687 -4.8437,-0.7187 -2.5938,2.0312 1.6563,5.5 -1.5625,1.5938 0.25,1.3125 -3.4375,3.4062 0.2812,2.9063 -1.0625,1.5937 1.5938,1.5938 1.8437,-2.125 2.0938,0.25 0.8125,4.2187 -4.1563,0.625 -6.0625,5.2813 -0.5312,7.375 2.125,4.2187 -1.5938,1.0625 -1.0312,3.9688 4.4687,3.4062 1.8438,-1.5625 2.9062,0.5313 1.5938,8.6875 2.875,-0.7813 1.0625,1.8438 -7.9063,4.75 -5,-0.5313 -3.1875,-3.6875 -1.5625,0.7813 1.5625,3.1562 5.2813,4.75 6.0625,8.7188 10.2812,1.8437 11.875,5.25 6.8438,10.0313 1.5937,1.8437 4.2188,4.75 5.5312,6.3438 6.875,0.25 5.5313,-2.625 8.1562,-0.5313 7.6563,3.6875 2.7422,9.3809 5.9668,0.7461 2.6113,-2.6114 8.5761,0.7461 0.7461,5.5938 5.5938,13.0527 8.2051,2.9824 -0.7461,4.1035 5.2207,0.7442 15.291,-17.1543 2.6094,-0.7461 1.8652,-2.2363 5.9668,-11.1875 6.3398,-1.1192 2.6114,-7.0859 8.9492,-10.0684 0.7461,-4.1035 3.3555,-1.1191 12.6796,-14.1699 6.7129,-6.3399 4.1035,-6.3398 17.9004,-0.3731 5.2207,-9.6972 2.6094,-16.4082 8.3731,-9.6524 3.4375,-3.9687 2.0937,-1.0625 0.2813,-6.3125 2.0937,-3.1563 3.9688,-1.3437 3.4062,-3.1563 5.2813,-0.5312 5.0312,-2.9063 1.8438,-5 5.6113,-4.832 7.9151,-6.6006 11.1904,-7.79 4.5,-5.5938 5.5937,-3.375 0.3438,-3.7187 3.375,-4.0938 6.7187,-15.6562 13.0313,-18.2813 0.873,-3.1211 0.01,0.01 4.8476,-3.7285 -0.3711,-2.9844 4.4746,-4.4746 -2.2382,-8.9492 13.0527,-0.7461 7.459,-6.3399 0.373,-3.7305 11.9336,-12.6796 0.7461,-8.2032 7.459,-8.9511 1.1172,-5.9668 25.7324,-29.461 v -2.2383 l 2.9844,-2.2363 2.9824,-14.1719 9.1758,-10.2988 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "kymenlaakson_hyvinvointialue",
    d: "m 1025.7285,2483.6934 -8.9687,6.1562 -2.4063,-1.875 -4.3125,0.1875 -3.8125,3.1875 h -4.75 l -3.40623,3.9688 1.3125,4.4687 -4.75,4.75 -1.0625,7.6563 -8.96875,5.2812 -6.84375,1.0313 -0.78125,4.5 -2.65625,2.9062 -1.5625,3.9375 2.625,2.9063 -0.25,3.4375 h 5.53125 l 1.5625,0.7812 -4.46875,5.2813 -1.0625,5.5312 -2.625,3.6875 0.78125,6.3438 2.65625,5 5,1.5937 3.15625,2.375 2.375,-1.5937 -0.78125,-4.5 4.46875,-2.625 4.75,3.9687 6.34378,-0.2812 5.5312,0.8125 0.25,3.1562 -1.3125,0.5313 0.7813,4.4687 4.5,13.1875 1.3125,15.8125 -1.0625,2.125 -5.7813,-0.5312 -4.5,-1.5938 -0.5312,2.125 7.125,8.4375 -7.375,7.125 -3.68753,-0.2812 -6.59375,2.6562 v 1.8438 l 1.84375,6.5937 -3.96875,2.625 0.53125,2.375 -9.5,2.375 -0.53125,4.75 5.03125,7.125 -1.0625,1.3125 0.53125,7.125 3.15625,1.8438 -0.25,3.1562 1.5625,1.0625 9.5,2.625 5.81253,7.375 0.5312,7.125 h 2.375 l 1.0313,-1.0312 4.2187,1.8437 0.8125,5.25 0.3086,6.7207 -3.7285,1.1192 -2.0527,1.3046 1.1191,5.2207 -3.7285,4.6622 -4.1016,2.6113 -0.166,2.0781 c 0.4082,-0.9048 0.9158,-1.6716 1.0899,-2.1934 0.2635,-0.7911 1.8456,-0.2637 2.6367,0.2637 0.7911,0.5274 -1.0547,2.6366 -1.0547,3.6914 0,1.0548 0.2635,3.9569 1.3183,5.0117 1.0548,1.0548 1.5839,2.9003 3.1661,3.9551 1.5822,1.0548 2.9003,2.1094 3.6914,1.8457 0.7911,-0.2637 1.0546,0 1.582,0.5274 0.5274,0.5274 1.5819,4.4823 2.6367,5.0097 1.0548,0.5274 1.0547,-1.5819 1.0547,-2.6367 0,-1.0548 -1.0547,-2.6366 -1.3184,-3.6914 -0.2637,-1.0548 0.5273,-1.3183 1.5821,-1.8457 1.0548,-0.5274 2.1092,-0.2637 3.4277,0 1.3185,0.2637 3.1639,-0.7913 4.4824,0.5274 1.3185,1.3184 2.375,2.6365 2.6387,4.4824 0.2637,1.8459 0.5272,1.5819 1.582,2.9004 1.0548,1.3185 2.6367,1.3185 3.1641,1.0546 0.5274,-0.2635 -0.5274,-1.3183 -0.5274,-1.8457 0,-0.5274 1.5819,0 3.4278,0 1.8459,0 1.8457,-2.6365 1.8457,-3.955 0,-1.3185 1.8455,-0.5273 3.4277,-0.791 1.5822,-0.2637 1.0548,-1.5819 0.791,-2.9004 -0.2636,-1.3185 -1.8456,-3.957 -2.373,-5.0118 -0.5274,-1.0548 -10e-5,-1.8456 0.791,-2.373 0.7911,-0.5274 1.0546,0.5272 1.8457,1.8457 0.7911,1.3185 1.5819,0.2637 2.6367,0.2637 1.0567,0 1.0567,-1.0546 1.0567,-1.8457 0,-0.7911 0.5271,-1.5821 2.373,-1.0547 1.8459,0.5274 -0.5272,1.8456 -1.3183,2.373 -0.7911,0.5274 -1.3203,1.8477 -2.1114,2.1114 -0.7911,0.2637 -2.373,1.0546 -2.373,1.8457 0,0.7911 0.5272,0.2635 1.582,1.8457 1.0548,1.5822 0.7928,1.5819 2.1113,1.0547 1.3185,-0.5276 2.373,0.2636 3.1641,0.2636 0.7911,0 2.373,-2.1094 2.373,-2.1094 0,0 2.1093,0.5273 3.1641,1.3184 0.1623,0.1217 0.33,0.1333 0.4942,0.08 0.903,-0.2918 1.6761,-2.8384 0.5605,-3.5078 -1.3185,-0.7911 1.5819,-1.8477 2.6367,-1.584 1.0548,0.2637 1.5821,1.3203 2.6367,1.3203 1.055,0 0.791,-2.1113 1.5821,-2.1113 0.7911,0 0.7929,1.8476 1.0566,2.375 0.2637,0.5274 2.6367,0.5273 2.6367,0.5273 l 0.5274,-1.584 1.8457,-0.2636 c 0,0 1.0546,-1.0546 1.3183,-2.1094 0.2637,-1.0548 -1.582,-2.3731 -1.582,-2.3731 0,0 -1.5819,0.791 -2.373,1.0547 -0.7911,0.2637 -0.5274,-2.1094 -0.5274,-2.1094 0,0 0,-0.791 0.5274,-0.5273 0.5274,0.2637 1.0546,0.2637 1.8457,-0.2637 0.7911,-0.5274 1.3183,0.7909 1.582,2.3731 0.2637,1.5822 1.8456,0.7911 3.1641,0.2637 1.3185,-0.5274 3.164,-1.3184 3.4277,-1.8458 0.2637,-0.527 -0.791,-2.6366 -1.3184,-3.164 -0.5274,-0.5274 -0.5275,-1.582 1.3184,-1.8457 1.8459,-0.2637 3.4277,10e-5 4.2187,-0.791 0.7913,-0.7911 -0.7909,-2.9004 -1.582,-3.4278 -0.7911,-0.5274 0,-2.1093 0,-2.9004 0,-0.7911 -1.8458,-1.8474 -1.0547,-4.2207 0.3438,-1.0311 0.8371,-1.1442 1.3281,-0.9023 0.6389,0.3148 1.2741,1.246 1.5723,1.6934 0.5274,0.7911 0.7929,5.2752 1.8477,6.33 1.0548,1.0548 2.6366,0.5274 3.4277,0.2637 0.7911,-0.2637 -0.7909,-2.9003 -1.8457,-3.4277 -1.0548,-0.5274 -0.2637,-1.8476 -0.2637,-2.6387 0,-0.7911 3.1641,1.5838 3.4278,3.4297 0.2637,1.8459 1.5818,1.3183 3.4277,1.3183 1.8459,0 0.2638,-1.3202 -0.5274,-2.375 -0.791,-1.0548 -10e-5,-2.1094 1.3184,-1.8457 1.3185,0.2637 1.5819,3.4296 2.9004,4.4844 1.3185,1.0548 1.3182,0.5274 2.9004,-0.2637 1.5822,-0.7911 1.3183,-2.1093 2.1094,-2.1093 0.7911,0 0.2637,1.5819 -0.2637,2.373 -0.5274,0.7911 -3.4278,2.1093 -2.9004,2.9004 0.5274,0.7911 2.373,0.5274 3.1641,0.2637 0.7911,-0.2637 2.1112,-1.582 2.9023,-1.8457 0.7911,-0.2637 -0.5273,-3.164 -0.791,-3.6914 -0.2637,-0.5274 0.2637,-3.4296 0,-4.2207 -0.2637,-0.7911 -1.8476,-3.164 -2.375,-4.4825 -0.5274,-1.3185 1.0565,-1.0547 1.8477,-0.5273 0.791,0.5274 0.5273,2.6367 0.5273,2.6367 0,0 1.3182,1.0547 2.373,1.3184 1.0548,0.2637 1.3183,-0.2636 2.6368,-0.791 1.3185,-0.5274 1.5819,2.1093 2.6367,2.6367 1.0548,0.5274 5.2733,3.9569 6.5918,5.2754 1.3185,1.3185 -1.0546,1.0547 -2.3731,0.2636 -1.3185,-0.7911 -6.0643,-5.539 -6.8554,-5.8027 -0.7911,-0.2637 -2.3731,2.1094 -2.3731,2.1094 0,0 0.5272,1.8474 1.8457,3.6933 1.3185,1.8459 -1.3183,1.5819 -1.3183,3.1641 0,1.5822 2.3729,1.3183 3.164,1.582 0.7911,0.2637 1.5822,-1.0546 1.582,-1.582 0,-0.5274 0.2635,-1.3183 1.0547,-1.582 0.7911,-0.2637 4.2187,2.3729 5.0098,3.4277 0.7911,1.0548 2.1093,-0.2636 2.6367,-0.791 0.5274,-0.5274 1.8477,0.5272 1.8477,1.582 0,1.0548 1.8454,1.0547 4.4824,1.0547 2.637,0 2.6365,2.3731 4.4824,2.1094 1.8459,-0.2637 10e-5,-1.3183 -1.0547,-1.8457 -1.0548,-0.5274 0.7908,-1.0548 1.8457,-0.5274 1.0546,0.5274 0.791,2.1095 1.3184,3.6914 0.3125,0.9377 1.5449,2.5186 2.5019,3.9297 0.6584,0.9705 1.1895,1.8632 1.1895,2.4004 0,1.3185 3.4297,1.0547 3.4297,1.0547 0,0 1.5819,-1.3184 2.6367,-1.0547 1.0548,0.2637 2.9003,3.4278 4.2188,3.4278 1.3185,0 1.0547,-1.8455 0.5273,-3.6914 -0.5274,-1.8459 -3.4277,-2.3748 -3.9551,-4.4844 -0.5274,-2.1096 2.373,-3.6913 2.9004,-5.0098 0.5274,-1.3185 1.8455,-2e-4 3.9551,2.1094 2.1096,2.1096 3.4276,1.582 5.0098,1.8457 1.5822,0.2637 1.8474,2.6366 3.4296,3.6914 1.5822,1.0548 1.3183,3.166 2.6368,3.4297 1.3185,0.2637 2.373,-0.5292 2.9004,-1.8477 0.5274,-1.3185 -1.3181,-1.5819 -2.6368,-2.373 -1.3183,-0.7911 -0.791,-2.6367 -0.791,-2.6367 0,0 -0.5272,-1.8457 -1.8457,-2.1094 -1.3185,-0.2637 -1.0548,-1.8456 -0.2637,-2.9004 0.7911,-1.0548 1.0545,-0.791 3.1641,-0.791 2.1096,0 1.0546,-2.3729 1.8457,-3.9551 0.7911,-1.5822 3.4276,-10e-5 5.0098,1.0547 1.5822,1.0548 -0.5273,2.1093 -1.3184,2.373 -0.7911,0.2637 -1.0546,-0.7909 -1.582,-1.3183 -0.5274,-0.5274 -1.8457,-2e-4 -1.582,1.8457 0.2637,1.8459 -2.1094,0.7908 -2.6368,2.6367 -0.5272,1.8459 2.373,5.5371 2.9004,5.8008 0.5274,0.2637 1.5819,0 3.4278,0 1.8459,0 -0.5274,-1.3183 -0.5274,-2.3731 0,-1.0548 2.9002,-10e-5 4.4824,1.0547 1.5822,1.0548 1.8475,1.3186 3.6934,-0.791 1.8459,-2.1096 -0.264,-1.8457 2.6367,-1.582 2.9007,0.2637 2.3728,1.4061 4.4824,2.4609 2.1096,1.0548 1e-4,-3.6913 -0.2636,-4.7461 -0.2637,-1.0548 -1.0545,-2.6366 -2.9004,-3.164 -1.8459,-0.5274 -1.0547,-3.4278 -1.0547,-3.4278 0,0 4.737,1.6371 4.2187,-0.2636 -0.5184,-1.9007 -2.1093,-2.1094 -2.1093,-2.1094 0,0 -1.3183,-1.3202 -1.8457,-2.6387 -0.5274,-1.3185 0.2635,-3.955 1.0547,-5.0098 0.7909,-1.0548 1.3184,-2.9002 0.5273,-4.4824 -0.7911,-1.5822 2.9003,-2.1094 3.9551,-1.8457 1.0548,0.2637 1.8457,2.1092 1.8457,3.9551 0,1.8459 -1.5822,3.955 0,5.0098 1.2731,0.8487 3.2018,1.5524 4.0508,1.8515 l 6.2343,-6.0703 -0.5273,-5.5371 5.7129,-7.4492 14.0332,-16.1504 -5.2285,-0.7383 0.75,-4.0937 -8.2012,-2.9981 -5.5938,-13.0527 -0.7461,-5.5938 -8.5839,-0.7617 -2.5938,2.625 -5.9765,-0.7441 -2.7422,-9.3809 -7.6563,-3.6875 -8.1562,0.5313 -5.5313,2.625 -6.875,-0.25 -5.5312,-6.3438 -4.2188,-4.75 -1.5937,-1.8437 -6.8438,-10.0313 -11.875,-5.25 -10.2812,-1.8437 -6.0625,-8.7188 -5.2813,-4.75 -1.5625,-3.1562 1.5625,-0.7813 3.1875,3.6875 5,0.5313 7.9063,-4.75 -1.0625,-1.8438 -2.875,0.7813 -1.5938,-8.6875 -2.9062,-0.5313 -1.8438,1.5625 -4.4687,-3.4062 1.0312,-3.9688 1.5938,-1.0625 -2.125,-4.2187 0.5312,-7.375 6.0625,-5.2813 4.1563,-0.625 -0.8125,-4.2187 -2.0938,-0.25 -1.8437,2.125 -1.5938,-1.5938 1.0625,-1.5937 -0.2812,-2.9063 3.4375,-3.4062 -0.25,-1.3125 1.5625,-1.5938 -1.6563,-5.5 h -6.7187 l -5.0313,-1.125 -3.375,3.375 -9.3125,0.1875 -15.2812,-8.7812 2.0312,-7.4375 -0.9062,-4.6563 -3.5625,-3.75 -2.0313,-12.125 h -4.125 l -10.4375,4.6875 0.75,3.3438 -3.5312,5.4062 -12.875,8.5625 -4.4688,-4.6562 6.1563,-6.3438 z m 99.4707,223.6738 c -0.5603,0 -0.9541,0.1972 -1.0859,0.7246 -0.2637,1.0548 -0.5275,2.1093 0.5273,2.373 1.0548,0.2637 2.1093,-0.5273 2.6367,-0.2636 0.5274,0.2637 1.8457,1.3183 2.3731,1.582 0.5274,0.2637 2.3731,0 1.8457,0 -0.5274,0 -1.582,-1.3184 -1.582,-1.3184 -0.5274,-1.0548 -1.0546,-2.1093 -2.6368,-2.6367 -0.7911,-0.2637 -1.5177,-0.4609 -2.0781,-0.4609 z m -51.8926,4.9433 c -0.2637,0.2637 -0.6601,1.4512 -0.3964,1.9786 0.2637,0.5274 0.9238,2.374 1.1875,3.0332 0.2637,0.6593 1.4501,0.9219 1.8457,0.3945 0.3955,-0.5274 1.8458,-1.4511 0.791,-1.9785 -1.0548,-0.5274 -1.583,-0.79 -1.9785,-1.4492 -0.3956,-0.6593 -1.4493,-1.9786 -1.4493,-1.9786 z m 54.5547,0.9747 c -0.1936,-0.012 -0.3422,0.036 -0.4082,0.1679 -0.2637,0.5274 0.5273,2.373 0.791,3.1641 0.2637,0.7911 -0.2639,2.9022 1.8457,4.4844 2.1096,1.5822 3.6914,2.3732 3.9551,0.791 0.2637,-1.5822 1.3184,-1.0546 1.3184,-2.3731 0,-1.3185 -0.5272,-2.1093 -2.1094,-2.6367 -1.5822,-0.5274 -2.373,-0.2655 -2.6367,-1.0566 -0.2637,-0.7911 -0.791,-1.3184 -0.791,-1.3184 -0.3956,-0.5934 -1.3839,-1.1856 -1.9649,-1.2226 z m -56.584,0.3515 c -0.9324,0 -2.796,2.0508 -3.3554,2.4238 -0.5594,0.3729 -1.3068,0.7461 -1.6797,0.7461 -0.3729,0 0.1875,0.5599 0.1875,1.4922 0,0.9324 -0.1863,2.7961 0.373,3.3555 0.5594,0.5594 1.8645,1.4927 2.4239,0.1875 0.5594,-1.3053 -0.3727,-2.9837 0.7461,-3.916 1.1188,-0.9323 2.4228,-0.932 2.2363,-2.0508 -0.1865,-1.1188 -0.9317,-2.2383 -0.9317,-2.2383 z m 36.1348,0.6074 c -0.7911,1.0548 -1.5822,1.0546 -1.3183,2.3731 0.2635,1.3185 0.5273,2.6386 1.0546,2.9023 0.5274,0.2637 0.791,-1.0546 1.3184,-1.8457 0.5274,-0.7911 1.3184,-1.0565 0.791,-1.8476 -0.5274,-0.7911 -1.8457,-1.5821 -1.8457,-1.5821 z m -7.3848,0.2637 c -0.7911,0 -1.3183,2.375 -1.3183,2.375 0,0 1.0546,1.3185 1.8457,0.5274 0.7911,-0.7911 1.8458,-1.0566 1.0547,-1.8477 -0.7911,-0.7911 -1.5821,-1.0547 -1.5821,-1.0547 z m 78.4082,1.2305 c -0.7911,0 -2.6386,0.5292 -3.166,1.0566 -0.5274,0.5274 -1.0547,1.8457 -0.791,2.3731 0.2637,0.5274 2.1094,-0.791 2.1094,-0.791 0,0 -0.2638,1.3183 0.791,1.3183 1.0567,0 1.0566,-3.957 1.0566,-3.957 z m -118.3593,1.1738 c -0.1227,0.01 -0.2429,0.036 -0.3594,0.082 -0.9323,0.3729 -0.5588,1.4913 -1.3047,1.6778 -0.7458,0.1864 -1.4923,-7e-4 -1.8652,0.9316 -0.3729,0.9323 -0.3721,2.0519 -0.5586,2.6113 -0.1865,0.5594 0.373,2.4231 0.373,2.9825 0,0.5594 -0.5612,2.0516 0.3711,1.4922 0.9324,-0.5594 0.5609,-1.3047 1.6797,-1.3047 1.1188,0 2.4229,0.5597 2.2363,1.1191 -0.1863,0.5594 0.1878,2.7959 0.9336,2.9824 0.7459,0.1865 1.305,0.9327 2.0508,1.1192 0.7459,0.1864 1.8633,-0.7455 2.2363,-1.6778 0.3729,-0.9323 2.4243,-1.679 0.7461,-2.6113 -1.6781,-0.9323 -2.0496,-1.4906 -1.4902,-2.6094 0.5594,-1.1188 1.1178,-1.4923 0.1855,-1.8652 -0.9324,-0.373 -1.1191,-0.7462 -1.1191,-1.1191 0,-0.373 0.746,-1.3049 0.3731,-1.6778 -0.373,-0.3729 -1.3047,-0.9336 -1.3047,-0.9336 -1.3053,-0.4895 -2.3245,-1.2632 -3.1836,-1.1992 z m 41.5,1.4688 c -0.087,-0.01 -0.1645,0.018 -0.2305,0.084 -0.5274,0.5274 -0.791,0.7911 -1.3184,0.7911 -0.5274,0 -1.5821,1.3183 -0.791,1.582 0.7911,0.2637 1.8456,0.791 2.9004,1.0547 1.0548,0.2637 1.582,1.5824 1.8457,0.2636 0.2637,-1.3184 -0.791,-2.1093 -0.791,-2.1093 0,0 -1.0095,-1.616 -1.6152,-1.666 z m -20.711,0.7871 c -0.5274,0 -3.5058,0.5584 -3.5058,2.1406 0,1.5822 1.6602,2.8691 0.6054,3.1328 -1.0548,0.2637 -2.6367,0.2636 -2.6367,1.0547 0,0.7911 0.791,2.373 1.5821,3.1641 0.7911,0.7911 1.5819,2.373 2.373,2.6367 0.7911,0.2637 1.582,1.0548 1.8457,-0.2637 0.2637,-1.3185 -0.5274,-3.4276 -0.2637,-4.4824 0.2637,-1.0548 1.3183,-1.8438 2.1094,-1.3164 0.7911,0.5274 2.1094,1.8437 1.582,2.3711 -0.5274,0.5274 -1.5821,0.7928 -0.2636,2.375 1.3185,1.5822 3.957,3.6895 3.957,3.1621 0,-0.5274 0.2638,-4.2187 -0.5273,-5.2735 -0.7911,-1.0548 2.3731,-0.7908 1.8457,-2.1093 -0.5274,-1.3185 -0.869,-1.254 -2.1875,-0.4629 -1.3185,0.7911 -0.451,-1.3808 -2.0332,-1.9082 -1.5822,-0.5293 -1.0547,-0.2656 -2.6368,-0.5293 -1.5824,-0.2637 -1.3183,-0.791 -1.0547,-1.5821 0.2637,-0.7911 0.2638,-1.3182 -0.791,-2.1093 z m -38.4121,2.5488 c -0.7911,0.2637 -1.8457,1.0546 -1.0547,1.8457 0.7913,0.793 1.8457,1.8478 2.1094,0.793 0.2637,-1.0548 -1.0547,-2.6387 -1.0547,-2.6387 z m -22.6426,0.1582 c -0.1309,0.01 -0.2328,0.039 -0.2988,0.1055 -0.5274,0.5274 -0.5273,1.0545 -1.0547,2.1093 -0.5274,1.0548 -1.3184,1.0546 -0.791,1.8457 0.5274,0.7911 2.6368,1.3203 1.582,2.1114 -1.0548,0.7911 -2.9003,1.0526 -3.4277,2.3711 -0.5274,1.3185 -2.3748,3.6935 -3.6933,2.375 -1.3185,-1.3185 -2.9004,-4.4825 -3.6915,-3.6914 -0.7911,0.791 0,2.1072 0,3.9531 0,1.8459 0.5273,3.4296 1.3184,4.2207 0.7911,0.7911 2.373,3.955 3.1641,4.2187 0.7911,0.2637 1.8477,1.5823 1.584,-0.791 -0.2637,-2.3733 -2.1096,-5.8007 -0.7911,-6.0644 1.3184,-0.2637 6.3278,-2.375 9.4922,-2.9024 3.1644,-0.5274 5.0098,-0.789 5.0098,-0.789 0,0 -0.2637,-2.1093 -0.5274,-2.9004 -0.2637,-0.7911 -0.2635,-1.5839 -1.582,-2.375 -1.3185,-0.7911 -2.6367,-2.3731 -2.6367,-2.3731 -0.4615,-0.2308 -2.7406,-1.4708 -3.6563,-1.4238 z m 134.2754,1.6016 c -1.3186,0.2636 -2.1093,1.0546 -2.373,1.8457 -0.2637,0.7911 1.0546,2.6348 1.8457,2.3711 0.7911,-0.2637 0.5273,-4.2169 0.5273,-4.2168 z m -113.7421,1.4043 c -1.3187,1.0548 -2.1095,1.8455 -1.3184,3.4277 0.7911,1.5822 2.373,3.164 2.9004,3.4277 0.5274,0.2637 0.791,-1.0545 0.791,-2.1093 0,-1.0548 2.1095,5e-4 0.791,-1.8458 -1.3185,-1.8458 -3.1641,-2.9003 -3.164,-2.9003 z m 100.8203,0.4414 c -1.0548,0.2637 -2.3731,0.5252 -1.8457,2.1074 0.5274,1.5822 2.1093,2.3731 2.1093,1.3183 0,-1.0548 -0.2636,-3.4257 -0.2636,-3.4257 z m -67.6485,1.7402 c -0.1864,0.7458 1.492,2.0503 0.7461,3.3555 -0.7458,1.3053 -1.8648,2.0519 -0.7461,2.6113 1.1188,0.5594 2.2374,0.9313 2.4239,-0.1875 0.1864,-1.1187 0.3729,-1.6761 0,-2.7949 -0.373,-1.1188 -1.3051,-2.4251 -2.4239,-2.9844 z m 57.0137,3.2676 c -0.7911,0 -1.0547,1.5819 -0.5273,2.373 0.5274,0.7911 1.8457,1.3184 1.8457,1.3184 0,0 0.5273,1e-4 0.5273,-1.3184 0,-1.3185 -1.8457,-2.373 -1.8457,-2.373 z m 5.3613,0 c -1.5822,0 -0.5272,0.7909 -1.3183,1.582 -0.7911,0.7911 -1.8458,1.3182 -1.0547,2.6367 0.7911,1.3185 1.0545,2.3751 2.373,1.8477 1.3185,-0.5274 -0.2637,-2.3749 0.2637,-3.4297 0.5274,-1.0548 -0.2637,-2.6367 -0.2637,-2.6367 z m -55.5371,2.4922 c -1.0325,0.064 -2.1534,0.8591 -1.9902,1.5117 0.1865,0.7458 1.306,2.6108 2.2383,3.916 0.9323,1.3052 0.5579,3.9152 1.8632,4.4746 1.3052,0.5594 3.3576,1.1197 3.7305,-0.1855 0.373,-1.3053 -0.5596,-4.6613 -0.7461,-5.2207 -0.1864,-0.5594 2.0506,-0.9321 1.3047,-2.4239 -1.1188,-0.5593 -1.6772,0.1864 -2.9824,-0.373 -1.3052,-0.5594 -1.8656,-1.4932 -2.9844,-1.6797 -0.1398,-0.02 -0.2861,-0.03 -0.4336,-0.02 z m 57.9102,4.6289 c -0.5274,0 -2.1094,-2e-4 -2.3731,1.3183 -0.2637,1.3185 -1.3185,2.1094 0.2637,2.1094 1.5822,0 2.6367,-1.0546 2.6367,-2.1094 0,-1.0548 -0.5273,-1.3183 -0.5273,-1.3183 z m -110.5782,3.5156 c -1.0548,0 -2.1092,1.0547 -3.164,1.3184 -1.0548,0.2637 -3.164,-1.5823 -2.3731,0.2636 0.7912,1.8459 1.5819,3.1641 3.1641,2.6367 1.5822,-0.5274 2.373,-1.5819 2.6367,-2.373 0.2637,-0.7911 -0.2637,-1.8457 -0.2637,-1.8457 z m -9.0683,0.7656 c -0.057,0 -0.1102,0.011 -0.1602,0.025 -0.7911,0.2637 -0.5274,2.6366 0.2637,3.4277 0.7911,0.7911 0.5272,2.1094 1.8457,2.3731 1.3185,0.2637 2.1094,1e-4 2.1094,-1.0547 0,-1.0548 -1.0547,-2.1094 -1.0547,-2.1094 -0.4944,-0.7417 -2.1473,-2.6431 -3.0039,-2.6601 z m 24.8906,1.6074 c -1.3185,0 -2.6367,1.0546 -2.373,2.6368 0.2637,1.5822 3.4276,5.5371 4.2187,5.2734 0.7911,-0.2637 2.6368,-3.6913 1.8457,-4.7461 -0.7911,-1.0548 -3.6914,-3.1641 -3.6914,-3.1641 z m 7.3848,16.086 c -1.8459,0 -3.6935,0.2635 -2.375,1.3183 1.3185,1.0548 2.3751,2.3732 2.6386,1.0547 0.2637,-1.3185 -0.2636,-2.373 -0.2636,-2.373 z m 57.3105,0.9668 c -1.3185,0 -2.1093,0.5272 -2.6367,1.3183 -0.5274,0.7911 0.791,1.5821 1.3184,1.5821 0.5274,0 1.8456,1.3184 2.1093,0.791 0.2637,-0.5274 0.5274,-0.5272 0.2637,-1.582 -0.2637,-1.0548 -1.0547,-2.1094 -1.0547,-2.1094 z m -5.5429,5.3554 c -0.2596,0 -0.4575,0.05 -0.5235,0.1817 -0.2637,0.5274 -0.791,0.2636 -1.0547,1.0547 -0.2637,0.7911 0.5273,1.8457 1.3184,1.582 l 2.373,-0.791 v -1.582 c 10e-5,0 -1.3345,-0.4454 -2.1132,-0.4454 z m -5.295,0.1114 c -0.6674,0.037 -1.5566,0.334 -1.5566,0.334 0,0 -1.5821,1.5819 -1.0547,2.373 0.5274,0.7911 1.8457,1.0548 1.8457,0.2637 0,-0.7911 0.2636,-1.0547 1.0547,-1.3184 0.7911,-0.2637 0.2637,-1.582 0.2637,-1.582 -0.1319,-0.07 -0.3303,-0.083 -0.5528,-0.07 z m 21.1231,1.4707 c -0.092,-0.01 -0.1797,-0.01 -0.2617,0.01 -0.2184,0.041 -0.3994,0.1719 -0.5313,0.4356 -0.5274,1.0548 -10e-5,2.6368 1.0547,2.6367 1.0548,0 1.8457,0.2637 2.1094,-0.2637 0.2637,-0.5274 0,-1.8457 0,-1.8457 -0.8653,-0.3461 -1.7294,-0.9176 -2.3711,-0.9726 z m -18.2774,2.0058 c -0.4961,0 -0.9416,0.089 -1.2382,0.2871 -0.7911,0.5274 -2.1096,1.3184 -0.5274,1.5821 1.5822,0.2637 2.6366,0.2637 3.6914,-0.2637 1.0548,-0.5274 0.5274,-1.0547 0.5274,-1.0547 -0.6593,-0.3296 -1.6266,-0.5608 -2.4532,-0.5508 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "lansi-uudenmaan_hyvinvointialue",
    d: "m 650.33203,2653.7695 -3.42969,1.3184 -0.26367,2.1094 -3.42773,6.0664 7.12109,3.9551 -1.8457,2.9003 v 2.3731 l -3.69336,3.4277 v 3.9551 l -6.06445,0.5293 2.90039,5.2734 -2.37305,1.8457 2.10937,2.9004 0.26368,4.2188 -4.48243,4.2207 -2.63671,-1.3203 -11.60352,0.791 -3.69141,3.957 0.26368,3.6914 -3.42774,3.1641 12.91992,0.2637 1.05664,8.9668 -1.58398,3.955 v 6.3282 h -2.63672 l -3.42773,3.6914 -2.90039,-0.2637 -0.79102,3.166 2.63672,1.0547 -0.26367,5.8008 -1.58203,1.8457 0.52734,5.2734 -6.06445,4.4844 -2.63672,-2.9024 -5.53907,5.2754 -1.05468,6.0645 h -2.10938 l -1.31836,-1.8457 -2.37304,2.1094 6.59179,7.1191 0.26367,4.748 1.31836,1.5821 -0.52734,3.164 -4.48242,2.1094 -1.8457,2.1094 -2.8125,-3.6914 -5.2754,-0.791 -10.81054,7.3828 -8.17578,1.582 -4.7461,-1.0547 -3.16406,4.7481 -5.80078,-5.5391 1.58203,-5.0098 -3.69141,-0.2636 -3.42968,3.6914 -1.05469,5.0097 -6.06445,3.9571 -5.53711,1.582 0.26367,3.4277 -7.1211,5.8008 -12.91992,2.3731 -4.02148,-3.6309 c -0.0815,0.092 -0.17372,0.166 -0.28516,0.2031 -0.79112,0.2637 -3.42776,0.2636 -3.16406,1.0547 0.2637,0.7911 2.90046,2.9024 2.10938,2.9024 -0.79112,0 -3.95698,0.5272 -4.48438,1.582 -0.5274,1.0548 0.52729,3.4277 1.05469,3.9551 0.5274,0.5274 1.8476,1.3183 2.375,1.3183 0.5274,0 1.84559,-1.8456 2.90039,-2.373 1.0548,-0.5274 1.05466,0.5272 1.31836,1.8457 0.2637,1.3185 0.52731,2.6365 1.05468,4.2187 0.52742,1.5822 1.89049,0.836 3.20899,1.0997 1.3185,0.2637 2.74601,2.0195 3.53711,1.4921 0.7911,-0.5274 0.10937,-2.8553 0.10937,-3.6464 0,-0.7911 1.58195,-1.3183 2.37305,-2.1094 0.7911,-0.7911 2.90226,-0.2637 3.69336,0.2637 0.7911,0.5274 1.84562,-1.0544 2.63672,-1.8458 0.7911,-0.7907 2.63641,1e-4 5.53711,-0.2636 2.9007,-0.2637 6.0643,2.1094 7.64648,2.1094 1.58222,0 1.31847,0.7909 0.26367,1.582 -1.0548,0.7911 -3.42767,1.582 -3.95507,2.1094 -0.5274,0.5274 -0.52732,2.1092 -0.79102,3.4277 -0.2637,1.3185 -1.84565,-0.2636 -2.37305,-1.3184 -0.5274,-1.0548 1.84565,-3.4276 2.37305,-4.2187 0.5274,-0.7911 -5.27335,-1.0547 -6.06445,-1.0547 -0.7911,0 -3.16401,1.582 -3.69141,2.1094 -0.5274,0.5274 -4.74796,0.791 -5.53906,1.0547 -0.7911,0.2637 -0.79103,6.8572 -0.52735,8.7031 0.26371,1.8459 -1.31827,1.582 -2.10937,1.3183 -0.7911,-0.2637 -1.58203,-0.2635 -1.58203,-1.3183 0,-1.0548 1.00968,-2.1874 1.80078,-3.2422 0.7911,-1.0548 -0.48234,-1.7696 -1.27344,-2.5605 -0.79112,-0.7913 -3.62719,-1.2864 -5.80078,-1.8458 -1.02151,-0.2629 -3.16398,-0.7909 -3.95508,-1.582 -0.7911,-0.7911 -4.74802,3.164 -5.01172,3.9551 -0.1568,0.4704 0.80635,2.0604 1.55664,3.5488 0.51154,1.0147 0.92331,1.9831 0.81641,2.5176 -0.2637,1.3185 0.002,1.8456 0.79297,2.373 0.7911,0.5274 1.84565,-0.791 2.37305,-0.791 0.5274,0 -1.05495,2.6372 -1.33789,3.6016 -0.28294,0.9644 -0.80828,0.9229 -1.65821,0.7812 -1.11879,-0.1865 -2.05066,0.7473 -1.67773,1.3067 0.37293,0.5594 -0.18668,2.0498 -0.7461,2.2363 -0.55939,0.1864 -1.30504,2.7966 -2.42382,2.0508 -1.11878,-0.7459 -0.37353,-2.4239 -1.86524,-2.7969 -1.49173,-0.3729 -1.67867,0.187 -1.49218,-1.3047 0.18646,-1.4917 0.74642,-2.6093 -1.30469,-2.6093 -2.05111,0 -3.72979,-0.9322 -4.66211,0.373 -0.93232,1.3053 -1.2e-4,2.6096 -0.37305,3.3555 -0.37292,0.7458 6.8e-4,1.6774 -0.93164,0.9316 -0.93232,-0.7459 -4.84766,-2.4236 -4.84766,-1.6777 0,0.7459 -0.74632,2.6104 -1.49218,2.7969 -0.74586,0.1864 -1.30469,1.679 -1.30469,-0.1856 0,-1.8646 0.55928,-2.2386 -0.37305,-2.9844 -0.93231,-0.7459 -1.30467,-1.8652 -1.30469,-1.8652 0,0 3.35615,0 2.42383,-0.7441 -0.93233,-0.7459 -2.79699,-2.6104 -3.16992,-2.7969 -0.37292,-0.1864 1.49024,-0.7463 1.49024,-1.4922 0,-0.7459 0.1875,-3.7305 0.1875,-3.7305 l -1.11915,-0.9316 c -0.18646,0 -0.74529,-0.1402 -1.30468,-0.1172 -0.55939,0.023 -1.11822,0.2107 -1.30469,0.8633 -0.37293,1.3052 -0.93348,1.4907 -0.56055,2.9824 0.37292,1.4917 0.37305,2.9838 0.37305,4.2891 0,1.3052 -0.55848,1.8645 -0.18555,2.7968 0.37292,0.9323 2.4236,-0.1849 1.67774,1.6797 -0.74586,1.8646 -5.6e-4,3.7277 1.30468,3.9141 1.30528,0.1865 3.17004,1.8655 3.54297,2.6113 0.37292,0.7459 0.56032,2.2375 -0.18554,2.7969 -0.74586,0.5594 0.37145,4.8471 1.49023,6.1523 1.11879,1.3053 3.35663,3.3565 3.91602,3.17 0.55939,-0.1865 2.98358,0.3729 3.54297,0.7461 0.55939,0.3728 2.42485,-2e-4 2.61132,-0.3731 0.18646,-0.373 1.67774,-1.8633 1.67774,-1.8633 0,0 2.23747,-10e-4 2.79687,-0.1875 0.55939,-0.1864 2.05091,-0.1863 2.42383,0.3731 0.37293,0.5593 0.55975,2.2388 1.11914,0.9336 0.5594,-1.3053 -1.67912,-5.4092 -2.98437,-5.2227 -1.30525,0.1864 -3.1689,1.1187 -2.98242,-0.373 0.18646,-1.4918 1.11834,-4.6602 1.67773,-4.6602 0.55939,0 0.74621,2.2375 1.11914,2.7969 0.37293,0.5594 0.93291,2.4226 1.86523,1.8633 0.93232,-0.5594 2.04999,-1.1181 2.60938,-0.9317 0.55939,0.1865 2.23689,-0.1862 0.93164,0.7461 -1.30525,0.9323 -2.04962,0.7464 -1.49023,1.8652 0.55939,1.1188 2.61017,1.6781 2.05078,2.7969 -0.55955,1.1188 -1.11994,2.2374 -0.56055,2.4238 0.5594,0.1865 0.9328,-0.9326 1.49219,-1.1191 0.55939,-0.1864 3.54321,-0.1868 4.28906,-1.1191 0.74586,-0.9324 0.93255,-2.7972 0.74609,-3.916 -0.18647,-1.1188 -0.37316,-2.2377 -0.74609,-3.17 -0.37293,-0.9323 0.55883,-1.6782 1.30469,-3.1699 0.74586,-1.4917 0.3742,-3.9142 0.93359,-4.2871 0.5594,-0.373 2.98275,-2.7969 0.93164,-2.7969 -2.0511,0 -1.4907,0.9318 -2.98242,1.3047 -1.49171,0.373 -1.86547,0.5594 -2.61133,0 -0.55732,-0.4179 -0.53684,-1.9478 -0.26758,-2.5781 0.26926,-0.6303 2.09913,-0.5254 2.88477,-0.5254 0.7911,0 3.42759,-1.8456 4.74609,-2.9004 1.3185,-1.0548 1.81432,-1.5372 3.13282,-1.0098 1.3185,0.5274 3.98627,-0.8358 4.51367,-1.3632 0.5274,-0.5274 2.3748,-0.791 4.2207,-1.3184 1.8459,-0.5274 1.3183,-1.8456 1.8457,-2.9004 0.5274,-1.0548 1.92369,-1.8789 3.24219,-1.6152 1.3185,0.2637 2.68164,0.7011 2.68164,0.7011 0,0 -2.23236,2.4961 -2.75976,3.2872 -0.5274,0.7911 -0.52738,2.9002 -0.26368,4.746 0.2637,1.8462 1.2e-4,2.1094 -1.05468,2.3731 -1.0548,0.2637 -0.94534,-2.1093 -0.68164,-3.1641 0.2637,-1.0548 0.15429,-2.9004 0.15429,-2.9004 0,0 -7.45704,2.3702 -7.91211,2.6368 -1.27326,0.7459 -3.34961,1.4725 -3.34961,2.5273 0,1.0548 -2.18748,8.8124 -2.45117,9.6035 -0.2637,0.7911 -0.26373,2.6366 0.26367,3.6914 0.5274,1.0548 1.58191,1.5821 2.90039,1.5821 1.31851,0 2.10941,-2.6367 1.84571,-3.4278 -0.2637,-0.7911 -0.79105,-2.1112 -0.52735,-3.166 0.2637,-1.0548 2.11114,-0.262 3.95704,1.0567 1.8459,1.318 -0.7911,4.4823 0,5.0097 0.7911,0.5274 2.63666,-0.7909 3.16406,-1.3183 0.5274,-0.5274 3e-5,-1.582 -0.26367,-2.6368 -0.2637,-1.0548 -1.05472,-2.3748 -0.79102,-3.957 0.2637,-1.5822 2.90031,-2.1097 3.69141,0.5274 0.7911,2.6367 1.84573,2.9022 1.58203,3.957 -0.2637,1.0548 -4.48234,3.6913 -5.27344,4.2187 -0.7911,0.5274 -3.42963,1.0546 -3.95703,1.8457 -0.5274,0.7911 -0.26186,2.1093 1.05664,2.9004 1.3185,0.7911 -1.31842,3.1639 -0.79102,4.7461 0.5274,1.5822 2.9002,-2.1092 4.7461,-3.164 1.8459,-1.0548 2.90039,-3.9551 2.90039,-3.9551 0,0 -0.7911,-2.1093 0,-2.9004 0.7911,-0.7911 4.48234,-0.2636 5.27344,-1.3184 0.7911,-1.0548 1.31824,-1.3183 2.37304,-1.8457 1.0548,-0.5274 2.10935,-3.4294 2.37305,-5.539 0.2637,-2.1096 1.58384,-1.3183 2.90234,-2.6368 1.3185,-1.3185 0.26368,-7.3827 0.26368,-7.9101 0,-0.5274 1.31833,-4.4843 1.58203,-5.5391 0.2637,-1.0548 3.16392,-3.1641 4.48242,-2.9004 1.3185,0.2637 -0.52718,1.8456 -2.10938,2.9004 -1.5822,1.0548 -1.84567,7.121 -2.10937,8.4395 -0.2637,1.3185 0.52757,4.2184 -1.58203,7.6465 -2.1096,3.4281 -1.58376,3.6931 -3.69336,6.0664 -2.1096,2.3733 -0.79105,1.3182 -0.52735,2.1093 0.2637,0.7911 -2.90013,1.3182 -5.27343,2.9004 -0.81978,0.5466 -1.44271,1.0914 -1.96094,1.627 -0.98207,1.015 -1.56736,1.9924 -2.25781,2.8555 -1.0548,1.3185 -1.45118,1.5819 -1.45118,2.1093 0,0.5274 -2.50467,1.4501 -4.48242,2.3731 -0.47793,0.223 -0.3945,3.4296 -0.6582,3.957 -0.2637,0.5274 -2.6385,0.5274 -4.2207,0.5274 -1.5822,0 -4.48206,-2e-4 -7.91016,1.0546 -3.4281,1.0548 -2.10935,2.1093 -2.37305,2.9004 -0.2637,0.7911 -3.16581,1.0547 -5.01171,1.0547 -1.84592,0 -4.21861,3.9551 -5.53711,4.2188 -1.3185,0.2637 -2.37285,0 -4.21875,0 -1.8459,0 -5.27341,3.4276 -5.53711,3.955 -0.2637,0.5274 -1.58198,2.6386 -2.10938,3.4297 -0.5274,0.7911 -2.6387,2.373 -2.375,2.9004 0.2637,0.5274 2.11127,0.791 2.63867,0.791 0.5274,0 0.26367,-1.8457 0.26368,-1.8457 0,0 0.79093,-1.3183 1.58203,-1.582 0.7911,-0.2637 2.37299,-0.5274 2.90039,-0.2637 0.5274,0.2637 2.90019,1.0548 4.74609,0.5274 1.8459,-0.5274 1.05458,-1.3184 2.10938,-1.3184 1.0548,0 3.4275,0.791 5.53711,0.791 2.1096,0 3.16601,1.3184 3.16601,1.3184 0,0 -1.4e-4,-1.3184 1.31836,-1.3184 1.3185,0 1.84553,-1.3204 3.42773,-1.5839 1.5822,-0.2637 1.58204,1.0565 1.58204,1.5839 0,0.5274 1.31819,0.2637 2.90039,0 1.5822,-0.2637 4.74595,-1.8476 6.06445,-2.1113 1.3185,-0.2637 1.32011,1.5839 3.16602,2.1113 1.84589,0.5274 4.2188,-3.1659 3.6914,-3.957 -0.5274,-0.7911 2.63661,-2.9003 3.69141,-3.6914 1.0548,-0.7911 0.26381,-2.1092 -1.05469,-3.4277 -1.3185,-1.3185 -0.26362,-3.9551 -0.79102,-4.4825 -0.5274,-0.5274 1.58195,-2.6366 2.37305,-3.4277 0.60138,-0.6014 4.69577,-1.355 6.97852,-1.9141 0.72018,-0.1763 1.2712,-0.3344 1.46093,-0.4609 0.7911,-0.5274 3.16393,-4.2187 4.48243,-4.4824 1.3185,-0.2637 5.00968,-2.373 5.80078,-2.6367 0.7911,-0.2637 2.10932,-2.1092 2.63672,-3.6914 0.5274,-1.5822 1.84564,-5.0115 2.37304,-7.1211 0.5274,-2.1096 1.84732,-1.8456 5.01172,-2.9004 3.16441,-1.0548 2.63666,-2.6366 3.16406,-3.9551 0.5274,-1.3185 3.95511,-6.328 3.69141,-7.1191 -0.2637,-0.7911 -1.05469,-1.3184 -1.05469,-1.3184 0,0 1.05468,-4.748 1.31836,-5.5391 0.2637,-0.7911 0.79088,0.5273 2.10938,0.7911 1.3185,0.2635 1.84566,-2.9003 2.10937,-3.9551 0.26368,-1.0548 1.84559,-2.1093 2.90039,-2.6367 1.0548,-0.5274 -1.31841,-2.9003 -0.79101,-3.9551 0.5274,-1.0548 1.84751,-0.5273 3.16601,-0.791 1.3185,-0.2637 0.79102,-0.5273 0.79102,-1.3184 0,-0.7911 1.31825,-1.3185 2.37305,-0.2637 1.0548,1.0548 0.52748,2.1093 -0.79102,3.1641 -1.3185,1.0548 -2.63669,5.2733 -2.90039,6.3281 -0.2637,1.0548 0.52729,3.164 1.05469,3.6914 0.5274,0.5274 1.1e-4,2.1113 -1.05469,2.9024 -1.0548,0.7911 -4.48432,0.2636 -5.01172,0.2636 -0.5274,0 -3.16406,5.2734 -3.16406,6.3282 0,1.0548 1.05469,2.9003 1.05469,3.4277 0,0.5274 -1.58188,0.791 -2.9004,0.791 -1.31848,0 -1.05463,1.8456 -1.58203,2.9004 -0.5274,1.0548 -1.05449,0.5273 -2.90039,0.791 -1.8459,0.2637 -2.63668,4.7479 -2.90039,6.3301 -0.26368,1.5822 1.31831,10e-5 1.84571,-0.791 0.5274,-0.7911 2.10937,-0.2637 2.10937,-0.2637 0,0 2.10932,-1.3202 2.63672,-1.8476 0.5274,-0.5274 1.0546,-1.8457 1.8457,-2.1094 0.79112,-0.2637 2.90003,-0.2636 6.32813,-1.0547 3.4281,-0.7911 3.69319,-1.582 5.27539,-1.582 1.5822,0 3.16406,1.0546 3.16406,1.582 0,0.5274 -3.16389,0.791 -4.74609,0.791 -1.5822,0 -8.96663,3.957 -10.54883,4.7481 -1.5822,0.7911 -3.69138,1.5819 -3.95508,2.6367 -0.2637,1.0548 1.31822,1.582 2.63672,1.582 1.3185,0 2.37299,4.746 2.90039,5.2734 0.5274,0.5274 1.84542,-0.5273 4.48242,-0.791 2.637,-0.2637 3.42951,-0.5274 5.27539,0 1.84592,0.5274 6.32802,-0.2636 7.38281,-0.791 1.05482,-0.5274 3.42754,1.0546 5.27344,2.1094 1.84589,1.0548 5.27534,-0.7909 5.80274,-2.3731 0.5274,-1.5822 1.5818,-0.5274 3.6914,0 1.16294,0.2907 1.64859,-1.353 0.67969,-2.3496 -0.78869,-0.8112 -2.98242,-0.9418 -2.98242,-1.2968 0,-0.7911 0.98437,-1.3632 0.98437,-2.418 0,-1.0548 -1.05457,-1.3183 -2.10937,-1.582 -1.0548,-0.2637 -0.52718,1.8455 -2.10938,2.9003 -1.5822,1.0548 -2.37494,-1.5819 -2.90234,-2.1093 -0.5274,-0.5274 0.26362,-1.8458 0.79102,-2.6367 0.5274,-0.7913 2.63841,-1e-4 5.01171,0.2636 2.3733,0.2637 2.63664,1.8457 3.42774,2.1094 0.7911,0.2637 3.95513,-1.5822 3.42773,-2.373 -0.52741,-0.7913 0.26359,-1.8476 1.05469,-2.6387 0.7911,-0.7911 5.44721,1.8475 5.97461,3.166 0.28765,0.7191 -2.01818,1.9448 -1.375,2.4434 0.53611,0.4156 2.8569,0.026 3.57617,-0.334 0.9573,-0.4787 1.9795,-2.3776 2.7793,-4.1172 l -4.97852,-4.7617 4.97852,4.7597 c 0.52174,-1.1349 0.96758,-2.2178 1.17578,-2.7383 0.5274,-1.3185 6.06443,-3.4276 6.32812,-4.2187 0.2637,-0.7911 -9e-5,-2.1093 1.05469,-2.9004 1.05481,-0.7911 8.70293,2.9004 10.54883,2.9004 0.91505,0 0.30343,-1.1669 1.51758,-2.5039 1.2351,-1.3602 4.28549,-2.8957 4.01953,-3.5606 -0.5274,-1.3185 1.84558,-2.3729 3.16406,-3.4277 1.31851,-1.0548 0.52735,3.6912 0.52735,5.5371 0,1.8459 3.95679,1.582 6.0664,2.1094 2.1096,0.5274 2.10938,-1.582 2.10938,-2.3731 0,-0.7911 4.48231,0.2637 5.53711,0.2637 1.0548,0 5e-5,-1.3182 -0.52735,-2.6367 -0.5274,-1.3185 2.37294,-1.3183 3.42774,-1.582 1.0548,-0.2637 1.31829,4.4823 2.10937,5.2734 0.79112,0.7911 4.48418,1.3185 6.33008,0.2637 1.8459,-1.0548 1.84576,-0.791 1.31836,-1.5821 -0.5274,-0.7911 -2.10921,-2.6366 -3.69141,-3.4277 -1.5822,-0.7911 -1.58407,-2.6385 -0.79296,-3.6933 0.7911,-1.0548 3.69321,0.2636 5.01171,0.2636 1.3185,0 4.83399,4.4844 4.83399,4.4844 0,0 0.79085,0.5273 2.37304,0.5273 1.58222,0 0.79085,0.791 2.37305,1.0547 1.5822,0.2637 0.52737,-1.5819 0.26367,-2.1093 -0.18652,-0.3731 -0.36399,-1.3987 -0.084,-2.0645 0.11588,-0.2755 0.30261,-0.4951 0.61133,-0.5723 1.0548,-0.2637 2.11119,0 3.42969,0.2637 1.31848,0.2637 1.58197,-1.0565 2.10937,-2.1113 0.5274,-1.0548 -0.26356,-1.0547 -1.31836,-1.0547 -1.0548,0 -1.32031,-1.0546 -1.32031,-1.8457 0,-0.7911 0.26551,-1.3183 1.32031,-1.8457 1.0548,-0.5274 1.3183,-0.2637 1.8457,0.2637 0.5274,0.5274 0.79094,0.5274 1.58203,0 0.79071,-0.5272 0.001,-1.5809 0.26368,-2.8985 h -0.002 l 0.004,-0.01 c 0.0738,-0.3656 0.15428,-0.551 0.27539,-0.5977 h 0.002 c 0.3107,-0.1154 0.92272,0.7547 2.6211,2.4531 2.3733,2.3733 1.84562,1e-4 2.63672,-0.2636 0.7911,-0.2637 1.8457,0.5273 1.8457,0.5273 0,0 -2.10938,2.1093 -2.10938,2.6367 0,0.5274 0.52735,2.9003 0.52735,3.4278 0,0.5273 -2.10929,2.3748 -2.90039,3.4296 -0.7911,1.0548 -3e-5,1.3183 0.26367,2.6368 0.2637,1.3185 -1.84562,1.0546 -2.63672,2.373 -0.7911,1.3185 -2.63666,4.4823 -3.16406,6.0645 -0.5274,1.5822 0.52729,1.582 1.05469,1.8457 0.5274,0.2637 2.90033,-1.0547 3.42773,-1.5821 0.5274,-0.5274 -1.58203,-1.582 -1.58203,-1.582 0,0 1.31833,-2.373 1.58203,-3.1641 0.2637,-0.7911 2.10929,0 2.90039,0 0.7911,0 0.79099,0.5272 1.05469,2.1094 0.2637,1.5822 1.84548,1.3185 3.95508,0 2.1096,-1.3185 0.26364,-1.3182 0.52734,-2.6367 0.2637,-1.3185 0.7909,-0.5273 1.8457,-0.791 1.0548,-0.2637 0.26552,-1.3183 1.32032,-2.3731 1.0548,-1.0548 1.84561,-0.5273 2.63671,-1.0547 0.7911,-0.5274 0.79099,-2.3729 1.05469,-3.164 0.2637,-0.7911 1.05455,-3.6934 2.37305,-3.9571 1.3185,-0.2637 -0.26365,5.0117 -0.52735,6.0665 -0.26368,1.0548 -2.37293,2.6366 -3.42773,3.4277 -1.0548,0.7911 -0.26378,1.582 0.79102,1.3183 1.0548,-0.2637 -0.52736,1.8458 -0.52735,1.8457 -10e-6,0 -2.90223,3.164 -3.95703,4.2188 -1.0548,1.0548 -0.5274,1.8456 0,2.9004 0.5274,1.0548 -0.52731,1.3202 -0.79101,2.1113 -0.2637,0.7911 -3.95505,2.9003 -4.21875,3.6914 -0.2637,0.7911 0.52717,2.1093 2.10937,2.6367 1.5822,0.5274 1.31833,-2.3729 1.58203,-2.9003 0.2637,-0.5274 0.79091,0.7909 1.84571,1.3183 1.0548,0.5274 1.05644,-2.6366 2.90234,-3.164 1.8459,-0.5274 1.31841,-0.791 0.79101,-1.3184 -0.5274,-0.5274 -0.7911,-1.5839 0,-2.375 0.7911,-0.7911 1.31828,1.8475 2.10938,2.9023 0.7911,1.0548 1.58195,-1.5838 2.37305,-2.9023 0.7911,-1.3185 2.37304,0 2.37304,0 0,0 0.79095,-1.0546 1.31836,-1.582 0.52739,-0.5274 -0.26367,-3.164 -0.26367,-3.9551 0,-0.7911 0.52734,-1.5821 0.52734,-1.5821 0,0 1.58192,0.791 2.63672,1.5821 1.0548,0.7911 2.90042,-3.1638 2.63672,-3.9551 -0.2637,-0.7909 -1.58209,-1.3183 -1.05469,-2.1094 0.5274,-0.7911 2.63854,-2.9002 3.95704,-3.955 1.3185,-1.0548 0.52717,-1.5839 2.10937,-2.6387 1.58221,-1.0548 4.74604,-3.955 5.27344,-4.4824 0.5274,-0.5274 -3.42765,-2.6366 -4.21875,-4.4825 -0.79111,-1.8459 1.31825,-0.7909 2.37304,-1.3183 1.05481,-0.5274 0.79088,-0.791 2.10938,-0.791 1.3185,0 2.37302,-1.0546 2.63672,-1.8457 0.2637,-0.7911 0.26375,-2.1094 -0.52734,-2.6368 -0.79112,-0.5274 -1.84565,0.2636 -2.37305,1.0547 -0.5274,0.7911 -4.74597,2.6367 -5.80078,3.9551 -1.0548,1.3186 -0.52735,-2.1094 -0.52735,-2.1094 0,0 4.48234,-2.9003 5.27344,-3.4277 0.7911,-0.5274 1.05466,-1.3203 1.31836,-1.8477 0.2637,-0.5274 0.52734,-1.8456 0.52734,-3.4277 0,-1.5825 -0.79096,-1.8456 -1.31836,-2.373 -0.5274,-0.5274 -3.42762,-2.6367 -4.48242,-2.9004 -1.05481,-0.2637 -1.31822,0.2637 -2.63672,0 -1.3185,-0.2637 -0.52737,-1.3182 -0.26367,-2.9004 0.21801,-1.308 0.80777,-1.5345 1.59766,-1.7227 0.16555,-0.039 0.32895,-0.077 0.51172,-0.123 1.05481,-0.2637 0.79095,1.0545 1.31836,2.373 0.5274,1.3185 1.58192,1.5821 2.63671,1.582 1.05481,0 1.31814,0.5272 3.42774,2.6368 2.1096,2.1096 0.79096,3.9549 1.31836,5.0097 0.5274,1.0548 1.58189,-1.3186 2.90039,1.0547 1.3185,2.3733 1.31836,3.4296 1.31836,4.7481 0,1.3185 2.63865,1.0549 2.90234,-1.3184 0.26371,-2.3733 -1.05667,-0.7909 -0.79297,-1.8457 0.2637,-1.0548 0.79286,-0.793 1.84766,-0.793 1.0548,0 -0.26551,-2.1093 -1.32031,-2.6367 -1.0548,-0.5274 3.69319,-1.582 5.27539,-1.8457 1.5822,-0.2637 0.52716,1.0546 2.37304,2.1094 1.84591,1.0548 2.9004,-2.1093 2.9004,-3.1641 0,-1.0548 2.37285,-0.791 4.21875,-1.0547 1.8459,-0.2637 1.58197,-2.1092 2.10937,-3.4277 0.5274,-1.3185 1.3202,-0.2637 2.375,0.2637 1.0548,0.5274 1.31839,-1.3182 1.05469,-2.9004 -0.2637,-1.5822 1.31833,-2.3729 1.58203,-4.2188 0.2637,-1.8459 -1.58203,0 -1.58203,0 0,0 -1.58387,1.0548 -2.63867,0.5274 -1.0548,-0.5274 0.52927,-1.5839 0.79296,-2.1113 0.2637,-0.5274 1.05455,-1.582 2.37305,-2.3731 0.83735,-0.5025 1.15827,-0.2438 1.60742,0.1348 l 0.61719,-3.1895 -1.07226,-0.8789 -0.94922,-9.4453 -5.12696,3.7988 -2.63672,-1.8457 -1.58203,-4.748 v -4.7461 l 1.58203,-3.9551 -1.31835,-8.1758 -1.84571,-0.2636 -0.0879,-5.0977 -11.07617,-5.8008 -5.27344,1.0547 -5.27344,-12.1309 -0.79101,-14.7675 -2.11133,-6.3282 -4.21875,-0.5273 -1.05469,-1.3184 6.5918,-7.3828 7.91211,-3.957 h 2.90039 l -6.50391,-9.8438 -2.10937,-7.9121 -3.74609,6.1914 -17.52735,1.8653 -2.85937,-7.086 1.11914,-4.4746 -3.34961,-3.2754 -4.5918,-1.9004 -7.7207,7.459 1.49023,3.6836 -2.98242,1.1192 -6.33984,-9.6973 -0.0449,-5.748 -8.57812,-3.0469 -5.33008,1.1191 -3.77539,-2.1289 -3.5293,0.8555 -5.59375,-5.5938 -6.97656,0.791 -2.71875,1.4454 -3.08789,-0.3008 z m 115.33008,150.3028 c -0.55939,0 -1.67681,2e-4 -1.86328,0.7461 -0.18646,0.7458 -0.74574,1.3056 0.37305,1.4921 1.11877,0.1865 1.49035,10e-5 1.86328,-0.5605 0.37293,-0.5594 -0.37305,-1.6777 -0.37305,-1.6777 z m -10.70117,0.6308 c -0.18232,0.023 -0.28196,0.133 -0.38086,0.4297 -0.2637,0.7911 -1.58212,1.8457 -0.79102,2.1094 0.7911,0.2637 1.31847,1.0566 0.26367,1.584 -1.0548,0.5274 -2.10934,1.0546 -2.37304,1.8457 -0.2637,0.7911 -0.26384,2.9005 1.31836,1.8457 1.5822,-1.0548 2.9003,-1.3183 3.6914,-2.1094 0.7911,-0.7911 1.32026,-1.582 1.84766,-2.1094 0.5274,-0.5274 1.84584,-1.0565 0.52734,-1.8476 -1.3185,-0.7911 -2.11133,-1.5821 -2.11133,-1.5821 -1.15368,0 -1.68831,-0.205 -1.99218,-0.166 z m -5.91797,6.4961 c -1.0548,0 -1.05463,0.5273 -1.58203,1.582 -0.5274,1.055 -1.84585,2.1094 -0.52735,2.1094 1.3185,0 1.58194,1.0549 2.63672,-0.5273 1.05481,-1.5822 1.31839,-2.1093 1.05469,-2.6367 -0.2637,-0.5274 -1.58203,-0.5274 -1.58203,-0.5274 z m -3.16406,0.791 -0.52735,0.2637 c -1.05481,0.5274 -2.90033,1.3183 -3.42773,1.582 -0.5274,0.2637 -1.58206,0.5273 -1.31836,1.3184 0.2637,0.7911 1.58195,2.6368 2.37305,1.8457 0.7911,-0.7911 1.31826,-0.2635 2.10937,-2.1094 0.7911,-1.8459 0.79102,-2.9004 0.79102,-2.9004 z m 15.95507,0.2696 v 0 c -1.20073,0.099 -2.95444,1.0388 -2.13867,1.6914 0.93234,0.7459 1.49334,1.119 2.05274,0.7461 0.55939,-0.373 1.30468,-0.3733 1.30468,-1.1191 0,-0.7459 -0.74609,-1.3047 -0.74609,-1.3047 -0.13984,-0.024 -0.30113,-0.03 -0.47266,-0.016 z m -20.96484,9.75 c -0.7911,0.5274 -2.63859,1.5819 -3.42969,2.1093 -0.79111,0.5274 -0.26355,1.3183 -1.31836,1.8457 -1.0548,0.5274 -2.10943,0.5293 -1.58203,1.3204 0.52739,0.7911 2.10926,2.6368 3.16406,1.8457 1.05481,-0.7911 1.58391,0.2638 2.375,-1.5821 0.79111,-1.8459 -8e-5,-1.0564 0.79102,-2.6386 0.79111,-1.5822 1.3183,-1.8457 1.8457,-2.3731 0.5274,-0.5273 -1.8457,-0.5273 -1.8457,-0.5273 z m -72.78125,9.7968 c -0.92295,0.1318 -0.3964,0.6591 -1.1875,1.0547 -0.79111,0.3955 -1.97752,-0.3956 -2.10937,0.5274 -0.13185,0.9229 -0.6603,1.451 0.6582,1.4511 1.3185,0 2.24315,0.3947 2.375,-0.6601 0.13185,-1.0548 0.26366,-2.3731 0.26367,-2.3731 z m -12.42187,0.4356 c -0.34611,0.021 -0.74166,0.1367 -1.20313,0.4004 -1.84592,1.0548 -2.63661,-0.2637 -3.69141,-0.2637 -1.0548,0 -2.37321,2.6367 -0.79101,3.1641 1.5822,0.5274 2.10926,0.7911 3.16406,0 1.05481,-0.7911 2.63666,-1.0547 3.16406,-0.791 0.5274,0.2637 1.58203,-1.5821 1.58203,-1.5821 -0.59333,-0.1978 -1.18628,-0.9897 -2.2246,-0.9277 z m -17.17188,1.7129 c -0.45117,0 -0.8093,0.1377 -0.9082,0.5332 -0.2637,1.0548 -1.58203,1.5819 -1.58203,2.6367 0,1.0548 2.63662,1.3184 3.6914,1.3184 1.05481,0 3.69141,1.3183 3.69141,1.3183 0,0 0.26356,-1.582 1.31836,-1.8457 1.0548,-0.2637 2.90056,-0.7909 1.31836,-1.582 -1.5822,-0.7911 -5.27344,-1.8457 -5.27344,-1.8457 -0.49443,-0.1648 -1.5039,-0.5332 -2.25586,-0.5332 z m 48.14063,0.2695 c -0.5274,0 -4.22057,2.1094 -5.53907,2.1094 -1.3185,0 -1.31841,1.0546 -0.79101,1.582 0.5274,0.5274 2.90028,1.0548 3.95508,0.2637 1.0548,-0.7911 3.69338,-2.1093 3.42968,-2.6367 -0.2637,-0.5274 -1.05468,-1.3184 -1.05468,-1.3184 z m -16.61329,2.1094 c -1.3185,0 -1.31835,0.7909 -1.31836,1.8457 0,1.0548 -0.26384,2.1094 1.31836,1.582 1.5822,-0.5274 2.63667,-0.5274 3.16407,-0.791 0.5274,-0.2637 0.52734,-2.1094 0.52734,-2.1094 -1.58221,0 -2.37291,-0.5273 -3.69141,-0.5273 z m -21.1582,0.8633 c -0.22456,-0.025 -0.45481,0.017 -0.68555,0.1484 -0.92295,0.5273 -1.84677,1.7129 -0.92382,1.9766 0.92295,0.2637 2.37398,1.4503 2.76953,1.0547 0.39555,-0.3955 0.52734,-1.8458 0.52734,-1.8458 -0.39555,-0.5931 -1.01383,-1.2599 -1.6875,-1.3339 z m -15.79297,1.7461 c -0.24722,0.012 -0.49411,0.093 -0.75781,0.291 -1.0548,0.7911 -0.79093,3.166 -1.58203,3.4297 -0.7911,0.2637 -0.26362,0.5272 -0.79102,1.8457 -0.5274,1.3185 -1.8476,2.9003 -2.375,3.6914 -0.52741,0.7911 -1.31844,2.373 -0.52734,2.6367 0.7911,0.2637 3.95702,-2.1092 4.2207,-3.6914 0.2637,-1.5822 0.79096,-2.1074 1.31836,-2.1074 0.5274,0 2.37296,-1.0585 3.16406,-2.1133 0.7911,-1.0548 2.63681,-2.1093 1.84571,-2.6367 -0.7911,-0.5274 -1.84571,-0.7911 -1.84571,-0.7911 -1.18665,0 -1.92827,-0.5916 -2.66992,-0.5546 z m 25.12891,0.7754 c -0.39555,-2e-4 -0.52836,1.3193 -0.13281,1.9785 0.39555,0.6593 0.92377,1.8438 1.45117,1.58 0.5274,-0.2636 0.79002,-0.2635 0.92187,-1.0546 0.13185,-0.7911 -0.52734,-1.1836 -0.52734,-1.1836 -0.5274,-0.6593 -1.31734,-1.3203 -1.71289,-1.3203 z m 7.75586,0.2675 c -0.22352,-0.01 -0.4509,0.01 -0.68164,0.039 -1.8459,0.2637 -3.42782,0.5273 -2.63672,1.0547 0.7911,0.5274 3.69325,1.0546 4.74805,1.3183 1.0548,0.2637 2.37296,0.7911 3.16406,0.7911 0.7911,0 1.58211,0 0.79101,-0.7911 l -0.79101,-0.791 c -1.61516,-0.6922 -3.02906,-1.5851 -4.59375,-1.6211 z m -24.97461,1.1602 c -0.56036,0 -1.02142,0.065 -1.54883,0.1973 -1.0548,0.2635 -2.63689,0.5272 -1.05469,1.0546 1.5822,0.5274 5.0096,3.957 6.5918,4.2207 1.5822,0.2637 3.95706,1.0548 3.69336,0 -0.2637,-1.0548 0.52729,-2.6386 1.05469,-2.6386 0.5274,0 2.63669,1.3184 2.90039,0.791 0.2637,-0.5274 0.52748,-1.0526 -0.79102,-2.1074 -1.3185,-1.0548 -2.37304,-0.5293 -2.37305,-0.5293 -1.31849,-0.2637 -4.48417,-0.5275 -6.33007,-0.791 -0.92295,-0.1324 -1.58221,-0.1973 -2.14258,-0.1973 z m -117.34766,0.8359 c 1e-5,0 -0.93187,0.9348 -1.67773,1.4942 -0.74586,0.5594 -1.30572,1.4894 -1.49219,2.0488 -0.18646,0.5594 -0.93232,1.1194 0,1.8652 0.93232,0.7459 1.30505,-0.5598 2.42383,-1.1191 1.11879,-0.5594 1.30469,-2.0519 1.30469,-2.6113 0,-0.5594 -0.5586,-1.6778 -0.5586,-1.6778 z m 94.53125,0.092 c -0.14568,0.015 -0.27401,0.097 -0.36718,0.2832 -0.37293,0.7459 0.93152,1.8654 0.55859,2.2383 -0.37293,0.3729 -2.23736,0.3722 -2.42383,0.9316 -0.18646,0.5595 -1.3048,0.5596 -1.67773,0.7461 -0.37293,0.1864 -2.42403,1.8643 0,2.0508 2.42403,0.1864 3.35674,-0.5586 4.28906,-0.9316 0.93232,-0.3729 0.55883,-0.3732 1.30469,-0.7461 0.74585,-0.3729 0.74609,-1.1193 0.74609,-1.4922 0,-0.373 0.74598,-0.7453 0.37305,-1.3047 -0.37293,-0.5594 -1.49219,-1.1191 -1.49219,-1.1191 -0.27969,-0.1398 -0.87354,-0.7003 -1.31055,-0.6563 z m 19.68555,1.3809 c -1.3185,1.0548 -3.69138,1.0565 -3.95508,2.1113 -0.2637,1.0548 -1.31836,2.1094 -1.31836,2.1094 0,0 -1.05465,1.3184 -1.31836,2.1094 -0.26369,0.7911 0.79085,2.1093 2.37305,2.373 1.5822,0.2637 2.10929,0.5274 2.90039,-0.2637 0.7911,-0.7911 1.31833,-2.9004 1.58203,-2.1093 0.2637,0.7911 1.31828,3.1641 2.10938,2.6367 0.7911,-0.5274 3.1641,-1.3182 2.63672,-2.6367 -0.52742,-1.3185 -2.63678,-2.9004 -2.10938,-2.9004 0.5274,0 1.31836,-0.5274 1.31836,-0.5274 z m -66.91797,3.9414 c -1.11878,0.1865 -2.0501,0.9319 -2.98242,1.6777 -0.93232,0.7459 -3.91693,2.797 -3.73047,3.1699 0.18647,0.3729 1.30583,2.2375 1.86523,2.7969 0.55939,0.5594 1.67866,1.3045 1.49219,1.6778 -0.18646,0.3728 0.74553,0.5595 2.05078,0.746 1.30524,0.1865 4.1032,-5e-4 6.1543,-0.746 2.05111,-0.7459 3.35547,-0.5587 3.35547,-1.3047 0,-0.7458 -0.74529,-2.0521 -1.30469,-2.9844 -0.55939,-0.9323 -0.74634,-2.0497 -1.49219,-1.8633 -0.74586,0.1865 -1.11914,0.1856 -1.11914,0.1856 l -0.55859,-1.1192 c -0.74585,0 -2.61146,0.5604 -2.98438,-0.1855 -0.37293,-0.7458 0.3727,-2.2372 -0.74609,-2.0508 z m 73.76563,1.8027 c -0.24722,0.02 -0.42064,0.1944 -0.51954,0.5899 -0.2637,1.0548 0.26379,1.5819 -0.79101,2.373 -1.0548,0.7911 -3.16412,0.5273 -2.63672,1.0547 0.5274,0.5274 1.84562,0.2637 2.63672,0.2637 0.7911,0 1.31822,0.2638 2.63672,-0.791 1.3185,-1.0548 0.52734,-2.6368 0.52734,-2.6368 -0.82407,-0.4944 -1.44148,-0.8875 -1.85351,-0.8535 z m -29.41211,0.3555 c -0.28552,0.01 -0.51837,0.032 -0.65821,0.078 -0.5594,0.1865 -0.93255,5e-4 -0.74609,1.4922 0.18647,1.4917 0.18669,2.4248 0.74609,2.2383 0.55939,-0.1865 0.9328,-1.8653 1.49219,-2.2383 0.5594,-0.3729 1.86432,-0.1867 2.05078,-0.7461 0.18647,-0.5594 0,-0.7461 0,-0.7461 -0.69924,0 -2.02819,-0.1044 -2.88476,-0.078 z m -89.84961,0.7617 c -1.49171,0.1865 -2.42463,1.6787 -1.86524,1.8652 0.55941,0.1864 0.74645,-0.9324 1.86524,-0.373 1.11878,0.5594 1.67785,1.492 2.05078,1.1191 0.37293,-0.3729 1.11787,-0.9318 0.18555,-1.6777 -0.93233,-0.7458 -2.23633,-0.9336 -2.23633,-0.9336 z m 124.94531,0.1211 c -0.76019,0 -1.57599,0.592 -1.2793,0.8887 0.39553,0.3955 0.79096,1.1874 1.31836,1.4511 0.5274,0.2637 1.05466,0.7911 1.31836,0 0.2637,-0.7911 -0.66016,-2.1093 -0.66016,-2.1093 -0.19777,-0.1645 -0.44386,-0.2305 -0.69726,-0.2305 z m -25.125,0.875 c -0.55939,0.1865 -1.86456,0.5578 -2.79688,1.1172 -0.93232,0.5594 -1.86443,1.6795 -2.42382,1.3066 -0.55939,-0.3729 -0.93292,-2.238 -1.86524,-1.4922 -0.93232,0.7459 -2.05169,0.3734 -1.86523,1.4922 0.18646,1.1188 -1.1189,2.2379 -0.37305,3.1699 0.74586,0.9325 1.67797,2.4234 2.42383,0.9317 0.74586,-1.4917 2.61065,-3.1691 3.54297,-3.3555 0.93232,-0.1865 2.23748,-0.7462 2.79687,-1.1191 0.55956,-0.3729 0.56055,-2.0508 0.56055,-2.0508 z m 4.41992,0.8496 c -0.7911,0.7911 -1.84757,1.582 -2.63867,1.8457 -0.7911,0.2637 -1.31836,1.3183 -1.31836,1.8457 0,0.5274 1.31828,1.3185 2.10937,0.2637 0.79111,-1.0548 0.26354,-1.582 1.58204,-1.8457 1.3185,-0.2637 3.16607,0.2638 2.63867,-0.791 -0.5274,-1.0548 -1.84571,-1.3184 -1.84571,-1.3184 z m 75.80274,0.252 c -0.49444,0.033 -0.95602,0.2314 -1.35157,0.6269 -0.7911,0.7911 -2.37316,2.1093 -1.31836,2.6367 1.0548,0.5274 1.05456,-0.791 2.37305,-0.791 1.31851,0 3.1642,-1.0546 1.8457,-2.1094 -0.5274,-0.2632 -1.05438,-0.3962 -1.54882,-0.3632 z m -142.98438,0.9238 v 0 c -0.52443,-0.017 -1.25781,0.017 -1.25781,0.5762 0,0.7458 -0.93164,0.7454 -0.93164,2.0508 0,1.3051 -0.18808,2.2382 1.11719,1.8652 1.30525,-0.3729 2.05089,-0.9326 2.42382,-0.7461 0.37292,0.1864 1.49231,0.5606 1.86524,0.5606 0.37293,0 1.67829,-0.7473 0.37304,-1.3067 -1.30525,-0.5595 -0.93279,-1.1183 -1.49218,-1.6777 -0.55939,-0.5594 -1.67776,-1.3047 -1.67774,-1.3047 -0.0932,0 -0.24511,-0.01 -0.41992,-0.019 z m 48.19336,0.4043 c -0.3223,-0.01 -0.6285,0.087 -0.9082,0.3672 -0.74586,0.7441 -1.49128,0 -1.67774,0.7441 -0.18648,0.7459 0.93085,1.492 1.49024,1.8653 0.55939,0.373 0.37339,1.1181 1.49218,1.3046 1.11878,0.1865 1.67774,0.5601 1.67774,-0.9316 0,-1.4917 -0.37305,-2.7969 -0.37305,-2.7969 -0.5827,-0.2331 -1.16399,-0.5377 -1.70117,-0.5527 z m -12.64062,0.2832 c -0.0991,0.01 -0.18818,0.037 -0.26368,0.084 -0.35476,0.219 -0.93175,0.9306 -1.30468,1.1172 -0.37293,0.1864 -1.30597,8e-4 -2.23829,-0.1856 -0.93232,-0.1865 -3.91636,-0.7451 -5.03515,-0.5586 -1.11878,0.1864 -2.60949,0.3712 -2.98242,0.7442 -0.37293,0.373 -0.93232,1.1189 0,1.4922 0.93232,0.3728 2.79699,0.5595 3.16992,0.746 0.37293,0.1865 2.6104,1.1193 2.79687,1.4922 0.18646,0.3729 0.74634,2.4229 1.49219,2.6094 0.74586,0.1865 1.67773,0.3746 1.67774,-0.7441 0,-1.1188 1.67705,-2.425 2.60937,-2.6114 0.93232,-0.1865 1.67901,0.3729 2.61133,0 0.93232,-0.373 2.61133,-1.6777 2.61133,-1.6777 l -2.79688,-1.6797 c -0.469,-0.1631 -1.65419,-0.8971 -2.34765,-0.8281 z m 50.14648,0.068 c -0.37907,0 -0.74167,0.066 -0.93945,0.2636 -0.39555,0.3956 -1.97671,0.3955 -0.65821,0.791 1.3185,0.3956 1.97747,0.7911 2.63672,0.2637 0.65925,-0.5273 0.13185,-0.9218 0,-1.1855 -0.2637,-0.066 -0.65999,-0.1331 -1.03906,-0.1328 z m -122.9043,0.057 c -0.40791,-0.045 -0.67057,0.2454 -0.78711,0.8281 -0.18647,0.9323 -0.55883,1.6776 -1.30468,1.3047 -0.74586,-0.373 -0.3734,-2.0503 -1.49219,-0.9316 -1.11878,1.1187 -2.7964,2.0508 -1.30469,2.4238 1.49172,0.3729 1.67901,0.374 2.61133,0.1875 0.93232,-0.1864 1.67773,-0.1872 1.67773,0.5586 0,0.7459 -0.74677,0.7454 0.18555,1.6777 0.93232,0.9323 1.1195,1.6778 2.23828,1.6778 1.11879,0 2.23828,0.3737 2.23828,-0.5586 0,-0.9323 -1.30677,-1.8653 -1.67968,-2.2383 -0.37293,-0.3729 0.1875,-1.1172 0.1875,-1.1172 l -0.37305,-0.9336 c -0.37293,-0.9323 -0.37237,-1.678 -1.30469,-2.4238 -0.34962,-0.2798 -0.64785,-0.4281 -0.89258,-0.4551 z m 119.94336,0.9121 c -1.0548,0 -1.31824,-10e-5 -2.37304,0.791 -1.05481,0.7911 -2.63672,0.5274 -2.63672,0.5274 0,0 -1.05469,1.3182 -1.05469,2.1093 0,0.7911 -0.26384,2.1095 1.31836,1.0547 1.5822,-1.0548 0.79087,-2.3731 2.10937,-2.1094 1.3185,0.2637 1.84562,0.5275 2.63672,-0.2636 0.7911,-0.7911 0,-2.1094 0,-2.1094 z m -12.29883,0.1016 c -0.13829,0.014 -0.25852,0.065 -0.35742,0.164 -0.7911,0.7911 -1.84567,-0.2638 -2.10937,1.3184 -0.2637,1.5822 1.58194,1.0547 2.37304,0.791 0.7911,-0.2637 1.58198,1.0547 2.10938,1.8457 0.5274,0.7911 2.20749,1.6281 1.8457,0 l -0.52734,-2.373 c -0.57684,-0.1153 -2.36598,-1.8451 -3.33399,-1.7461 z m -48.94921,0.062 c -0.74586,0 -2.23645,0 -2.60938,0.5605 -0.37293,0.5594 0.18555,1.8652 0.18555,1.8652 0,0 0.18622,0.9307 -0.7461,1.1172 -0.93233,0.1864 0.37338,-0.1855 -1.67773,-0.1855 -2.0511,0 -4.10204,1.3045 -5.59375,0.9316 -1.49171,-0.3729 -3.91613,-0.9316 -4.28906,-0.9316 -0.37293,0 -0.74518,0.9318 -0.93164,1.3047 -0.18647,0.373 -2.0525,1.1183 -1.30665,1.6777 0.74586,0.5594 1.12042,1.8652 2.05274,1.8652 h 2.05078 c 1.30525,0 0.37246,-1.1191 1.67774,-1.1191 1.30525,0 1.30503,0.3743 2.42382,1.3066 1.11878,0.9323 2.42419,2.2375 3.54297,2.4239 1.11879,0.1865 2.05023,-0.1864 3.35547,0 1.30525,0.1865 3.73091,-5e-4 2.05274,-1.1192 -1.67818,-1.1188 -2.98451,-0.7464 -3.35743,-1.4922 -0.37293,-0.7459 0.18774,-1.6777 0.9336,-1.6777 0.74586,0 1.67692,0.5586 2.23633,0.5586 0.55939,0 2.237,-0.5579 1.30468,-1.4902 -0.93234,-0.9324 -1.86419,-1.4924 -1.67773,-1.8653 0.18647,-0.3729 0.37317,-1.6788 0.74609,-1.8652 0.37293,-0.1865 1.11865,-0.3735 -0.37304,-1.8652 z m 21.58984,0.4902 c -0.50695,0 -0.75273,0.2093 -0.89258,0.6289 -0.18646,0.5594 -0.93164,1.3066 -0.93164,1.3066 0,0 -1.4923,0.3713 -1.86523,0.7442 -0.37293,0.373 -1.49024,0.5607 -1.49024,0.9336 0,0.373 0.18475,0.7462 0.74414,1.1191 0.5594,0.373 0.74634,2.0497 1.49219,1.4903 0.74586,-0.5594 -0.37281,-2.796 0.37305,-2.9825 0.74586,-0.1864 1.30584,0.1864 1.86523,-0.373 0.5594,-0.5594 1.49048,0 2.23633,-0.1875 0.74586,-0.1864 1.67853,-0.5577 1.11914,-1.4903 -0.74586,-0.5594 -1.11846,-0.9326 -2.05078,-1.1191 -0.23308,-0.047 -0.43063,-0.07 -0.59961,-0.07 z m 43.70117,1.4434 v 0 c -0.4812,0.025 -0.90818,0.1781 -0.83398,0.6231 0.13185,0.7911 0.39541,1.583 1.31836,1.1875 0.92295,-0.3956 0.52734,-1.7149 0.52734,-1.7149 -0.13185,-0.033 -0.32122,-0.065 -0.5293,-0.084 -0.15605,-0.012 -0.32202,-0.024 -0.48242,-0.014 z m -24.10351,0.033 c -0.30904,-0.021 -0.50782,0.044 -0.50782,0.2421 0,0.7911 1.58192,2.373 2.63672,2.9004 1.0548,0.5274 2.90229,1.3185 3.42969,0.7911 0.5274,-0.5274 1.84579,-1.318 1.05469,-1.8458 -0.7911,-0.5271 -3.16602,-0.791 -3.16602,-0.791 -0.59332,-0.3955 -2.52021,-1.2348 -3.44726,-1.2968 z m -106.44922,0.955 c -0.55955,0.5594 -1.30641,2.052 -0.56055,2.6114 0.74586,0.5594 1.53838,2.0955 2.4707,1.7226 0.93234,-0.3729 1.67658,-0.5599 1.11719,-1.4922 -0.55939,-0.9323 -3.02734,-2.8418 -3.02734,-2.8418 z m 189.11718,0.1524 c -0.19884,0 -0.38576,0.053 -0.5625,0.1855 -0.70698,0.5302 -2.55958,-0.2927 -2.98632,1.4141 -0.42677,1.7071 2.45418,-0.1777 3.33789,0.1758 0.88372,0.3535 1.23834,1.2373 1.94531,0.707 0.70698,-0.5302 0.35351,-1.4141 0.35351,-1.4141 -0.79535,-0.5302 -1.49138,-1.0583 -2.08789,-1.0683 z m -148.28125,0.6562 c -0.32632,0 -0.56066,0.1858 -0.93359,0.9317 -0.74585,1.4917 -2.23689,1.8652 -0.93164,1.8652 1.30525,0 1.67797,-0.7469 2.42383,-0.1875 0.74586,0.5594 1.1e-4,1.6789 0.37304,2.2383 0.37292,0.5594 0.93292,0.5595 1.86524,0.373 0.93232,-0.1865 2.0509,0.3731 2.42383,0.3731 0.37293,0 0.5595,-1.3049 0.37304,-1.6778 -0.18647,-0.373 -0.74609,-1.4921 -0.74609,-1.4921 -0.74585,-0.9323 -1.86571,-2.2383 -3.35742,-2.2383 -0.74585,0 -1.16393,-0.1856 -1.49024,-0.1856 z m 47.1543,0.8067 c -0.21268,0 -0.44491,0.032 -0.72461,0.125 -1.11878,0.373 -2.05146,0.5597 -1.11914,1.1191 0.93232,0.5594 1.11833,0.7451 1.67774,0.5586 0.55939,-0.1865 1.3056,-0.7448 1.11914,0.1875 -0.18647,0.9323 -1.67945,0.7453 -0.9336,1.6777 0.74586,0.9323 1.67981,0.5593 2.05274,0 0.37293,-0.5594 0,-3.1699 0,-3.1699 -0.97894,-0.1399 -1.43421,-0.488 -2.07227,-0.498 z m -20.38867,2.4179 c -0.18136,-0.032 -0.38241,0.039 -0.66211,0.3184 -0.74585,0.7459 -1.49184,1.3048 -0.37305,1.6777 1.11877,0.3729 0.74702,1.1193 0.56055,1.4922 -0.18646,0.3729 2.3e-4,1.8643 0.74609,1.6778 0.74585,-0.1865 0.74517,-0.5598 0.93164,-1.1192 0.18646,-0.5594 0.18578,-1.1191 0.93164,-1.1191 0.74585,0 0.74726,0.1863 1.30664,-0.3731 0.5594,-0.5594 0,-1.3047 0,-1.3047 -1.30525,-0.373 -1.67796,-0.5596 -2.42382,-0.7461 -0.46616,-0.1165 -0.7153,-0.4509 -1.01758,-0.5039 z m 45.38867,0.1446 c -0.6675,-0.043 -1.33398,0.08 -1.33398,0.8711 0,1.0548 0.78999,2.1104 1.18554,1.4511 0.39555,-0.6592 0.79102,-2.2422 0.79102,-2.2422 -0.19777,-0.033 -0.42009,-0.066 -0.64258,-0.08 z m -79.34766,1.2636 c -0.10635,0 -0.19572,0.01 -0.26562,0.029 -0.55939,0.1865 -2.23724,0.5578 -2.05078,1.1172 0.18647,0.5594 0.93108,1.6797 2.23633,1.6797 1.30525,0 3.17016,0.746 3.91601,0.3731 0.74586,-0.3729 1.30641,-0.7474 0.56055,-1.3067 -0.74585,-0.5594 -1.30664,-0.7461 -1.30664,-0.7461 -0.81578,-0.4895 -2.34545,-1.1205 -3.08985,-1.1465 z m 53.25,0.4004 c -1.11879,0.373 -1.86443,0.5608 -2.42382,1.3067 -0.55939,0.7458 -1.30537,1.3057 -0.37305,1.4922 0.93232,0.1866 2.23644,-0.5598 2.60937,-1.1192 0.37293,-0.5594 0.1875,-1.6797 0.1875,-1.6797 z m -42.75195,1.3575 c -0.26112,0.019 -0.53124,0.1581 -0.88086,0.5078 -0.93232,0.9323 -0.74621,1.1193 -1.11914,1.4922 -0.37292,0.3729 -1.49127,-0.1873 -1.67773,0.5585 -0.18646,0.7459 -0.93232,1.4932 0,1.3067 0.93232,-0.1875 2.61041,-0.5605 2.79687,-0.1875 0.18647,0.3729 1.30525,0.7461 0,1.1191 -1.30524,0.3729 -2.05066,0.1858 -1.67773,0.9317 0.37293,0.7458 2.23589,1.3057 3.91406,1.4922 1.67818,0.1875 3.73047,0.7468 3.73047,0.1875 0,-0.5594 -0.74585,-2.6104 0,-2.7969 0.74586,-0.1865 1.49151,0.1853 2.42383,-0.5606 0.93232,-0.7459 1.6775,-1.3057 0.93164,-1.8652 l -1.49219,-1.1172 c -1.11878,0.1864 -1.30504,1.3046 -2.42383,0.9317 -1.11878,-0.3729 -1.86363,-1.1193 -2.98242,-1.4922 -0.69924,-0.2331 -1.10776,-0.5388 -1.54297,-0.5078 z m 36.83008,2.0898 c -1.11878,-0.044 -2.23751,0.097 -2.09766,0.6563 0.18646,0.7456 0.93396,1.6785 2.05274,1.4921 1.11878,-0.1865 1.11822,-0.3732 1.30468,-0.7461 0.18648,-0.3729 -0.1875,-1.3066 -0.1875,-1.3066 -0.32629,-0.047 -0.69933,-0.081 -1.07226,-0.096 z m 8.9043,0.096 c -1.11879,0.1865 -1.4914,0.7462 -2.05078,1.1191 -0.5594,0.3729 -1.49195,1.3049 -0.7461,1.6778 0.74586,0.373 1.67888,-0.3723 2.23828,-0.9317 0.55939,-0.5594 1.49116,7e-4 1.30469,-0.9316 -0.18646,-0.9336 -0.74609,-0.9335 -0.74609,-0.9336 z m -55.19336,1.3066 c -1.11879,0.1865 -1.67706,0.1859 -2.60938,0.9317 -0.93232,0.7459 -1.30524,1.6789 0,2.2383 1.30525,0.5594 2.79688,1.4918 2.79688,0.373 0,-1.1188 -1.11982,-1.6787 -0.1875,-1.8652 0.93232,-0.1865 2.42371,-0.5598 2.05078,-1.1192 -0.37293,-0.5594 -2.05078,-0.5586 -2.05078,-0.5586 z m 27.74804,1.584 c -0.24474,-0.023 -0.43023,-8e-4 -0.52343,0.094 -0.37293,0.3729 0.93139,1.1193 0.18554,1.4922 -0.74586,0.3729 -1.49149,0.1866 -2.42383,0.373 -0.93232,0.1865 -1.30432,1.4902 -0.18554,1.4902 1.11878,0 3.72783,-1.1189 4.66015,-0.746 0.93232,0.3729 1.30573,0.7458 1.49219,0 0.18647,-0.7459 -0.37304,-1.8633 -0.37304,-1.8633 -0.83912,-0.2797 -2.09784,-0.7699 -2.83204,-0.8399 z m -12.08789,0.6856 c -0.1136,0.014 -0.18359,0.061 -0.18359,0.1543 0,0.373 1.11994,1.6779 0.56055,2.0508 -0.55955,0.373 -1.30641,1.1191 -0.56055,1.4921 0.74586,0.3729 1.11937,-0.7461 1.86523,-0.7461 h 1.30469 c 0,0 1.11891,-0.7462 0.37305,-1.1191 -0.74586,-0.3729 -1.86524,-1.4922 -1.86524,-1.4922 -0.41955,-0.1399 -1.15327,-0.3838 -1.49414,-0.3398 z m 25.73438,1.0859 c -0.55939,0.1864 -1.49047,0.3731 -2.23633,0.3731 -0.74585,0 -3.17083,-0.5593 -2.98438,0.373 0.18647,0.9323 1.30608,2.2371 2.61133,1.6777 1.30524,-0.5594 2.23645,-0.7461 2.60938,-0.7461 0.37293,0 0,-1.6777 0,-1.6777 z m -50.15821,2.7344 c -0.74585,0.3729 -0.93211,1.492 -2.42382,1.1191 -1.49171,-0.373 -2.05171,-0.9324 -1.86524,0 0.18646,0.9323 0.18774,1.8642 0.9336,1.6778 0.74585,-0.1865 2.61053,0.1863 3.16992,0 0.55939,-0.1866 0.18554,-2.7969 0.18554,-2.7969 z m 13.05274,3.2324 c -0.93232,0 -2.42396,2e-4 -2.79688,0.3731 -0.37293,0.373 -1.11866,1.8652 0.37305,1.8652 1.49172,0 2.42383,-2.2383 2.42383,-2.2383 z m 31.97852,3.4258 c -0.46618,0.023 -0.83985,0.2096 -0.83985,0.6758 0,0.9323 -0.74427,1.8663 -1.11719,2.0527 -0.37293,0.1865 -1.1189,0.5578 -0.37304,1.1172 0.74586,0.5594 3.169,1.493 3.35547,0.9336 0.18646,-0.5594 0.37304,-4.4746 0.37304,-4.4746 -0.37292,-0.1865 -0.9323,-0.3277 -1.39843,-0.3047 z m -90.3418,10.9414 c -0.22143,-0.014 -0.41876,0.066 -0.5586,0.2988 -0.5594,0.9323 0.18567,1.306 0.5586,2.2383 0.37293,0.9323 1.11834,2.4235 1.67773,1.6777 0.55941,-0.7459 0,-2.9824 0,-2.9824 -0.13983,-0.2797 -1.01345,-1.1884 -1.67773,-1.2324 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "paijat-hameen_hyvinvointialue",
    d: "m 922.85352,2339.1621 -0.15625,1.7188 0.875,1.5 v 2.9062 l -3.28125,3.2188 -8.1875,23.125 -3.375,-1.125 v -2.625 l 1.125,-1.0938 -2.21875,-3 -9.71875,-0.75 -5.21875,7.8438 -6.6875,3.7187 -9.71875,-1.125 0.38086,12.1094 -10.44336,40.6504 -22.00196,0.7461 -2.23828,2.9824 -10.81445,-2.9824 -4.47461,6.3398 -3.35742,-4.4765 -20.88282,5.5937 -14.91796,-7.457 2.61132,12.3066 4.47461,6.3379 -2.25,5.9746 1.05469,1.582 -2.63672,8.9668 4.2207,9.4922 0.52735,12.1309 2.63672,-2.6367 3.6914,2.6367 5.80079,-4.2188 1.58203,13.1836 9.49414,-3.164 13.71289,5.8007 -1.05469,4.2208 4.21875,3.164 5.27344,7.9102 -2.63672,1.582 1.05469,7.9121 -3.16407,2.1094 1.05469,3.6914 -0.52734,5.2734 -5.27344,3.166 -0.52734,6.3282 -4.22071,0.5273 -2.63672,4.2188 -13.18554,3.164 -3.69141,5.2754 1.58203,2.1094 -3.16406,4.2187 1.05469,4.2188 4.21875,-0.5274 0.52734,2.6368 -6.32812,6.8574 -1.05469,8.4375 3.16406,0.5273 8.43945,2.6367 1.58204,15.8223 h -3.16407 l -2.11133,6.8574 5.09961,5.1856 9.75586,1.0547 -0.52734,-3.9551 1.8457,-2.6367 3.42969,-0.2656 v 10.5488 l 8.96484,9.7578 1.05469,5.8008 3.42774,-2.6367 7.64843,3.164 6.06446,-8.9668 2.63672,-2.9004 5.27343,0.2637 6.06641,13.4492 0.52734,6.8555 -0.89843,5.1992 12.11914,8.9492 0.93164,-2.0508 3.16992,-0.1855 2.79687,-2.9844 h 3.54297 l 0.93164,-3.1699 3.91602,-4.2871 3.90234,3.2773 12.13086,-1.582 3.16406,-5.2754 7.64844,-0.5273 2.36719,7.4629 13.42578,-1.8653 10.44141,8.2051 h 4.84765 l 3.35742,-4.4746 7.83204,-2.6113 0.95507,-3.1602 -1.68359,-3.1601 0.35547,-4.8672 2.5,1.7089 2.34766,0.1563 0.0449,-3.4668 2.61133,-0.373 4.46875,2.2519 9.5,-2.375 -0.53125,-2.375 3.96875,-2.625 -1.84375,-6.5937 v -1.8438 l 6.59375,-2.6562 3.68755,0.2812 7.375,-7.125 -7.125,-8.4375 0.5312,-2.125 4.5,1.5938 5.7813,0.5312 1.0625,-2.125 -1.3125,-15.8125 -4.5,-13.1875 -0.7813,-4.4687 1.3125,-0.5313 -0.25,-3.1562 -5.5312,-0.8125 -6.3438,0.2812 -4.75,-3.9687 -4.46875,2.625 0.78125,4.5 -2.375,1.5937 -3.15625,-2.375 -5,-1.5937 -2.65625,-5 -0.78125,-6.3438 2.625,-3.6875 1.0625,-5.5312 4.46875,-5.2813 -1.5625,-0.7812 h -5.53125 l 0.25,-3.4375 -2.625,-2.9063 1.5625,-3.9375 2.65625,-2.9062 0.78125,-4.5 6.84375,-1.0313 8.96875,-5.2812 1.0625,-7.6563 4.75,-4.75 -1.3125,-4.4687 3.40625,-3.9688 h 4.75 l 3.8125,-3.1875 -4.0937,-14.1875 -9.50005,0.1875 -1.125,1.5 -10.8125,-10.625 -0.1875,-3.9062 -2.84375,1.25 -1.875,0.1875 0.375,-3.375 5.03125,-5.4063 -7.28125,-7.6562 -2.78125,-6.125 6.53125,-4.5 -0.5625,-5.4063 -4.3125,-8 1.875,-4.3125 h 3 l 0.90625,-6.3125 -5.21875,-8.9687 4.125,-0.375 3.71875,1.3125 v -8.9375 l -2.5,-5.5313 2.625,-3.5625 -1.5,-4.4687 -2.59375,-0.75 -2.4375,4.2812 h -5.96875 l -4.46875,-2.2187 -3.1875,9.5 -3.34375,-0.5625 -0.375,-4.4688 -5.78125,-4.8437 -0.5625,-3.1875 -2.40625,-2.5938 2.03125,-5.2187 -0.5625,-6.3438 -1.84375,-2.0625 -1.6875,-3.5312 -0.75,-0.75 -1.5,2.8125 -3.53125,1.6562 -4.65625,-5.7812 v -5.9688 l -4.65625,-3.1562 -3,-4.2813 -2.21875,6.875 h -5.78125 l 1.84375,-5.5937 0.375,-4.6563 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "kanta-hameen_hyvinvointialue",
    d: "m 795.01562,2471.6406 -6.10742,5.8086 1.86524,3.7285 -16.40821,4.1035 -4.47656,-13.4257 -2.98242,3.7285 0.74609,6.3398 -4.10351,1.4922 -14.16992,-5.2207 -1.86524,-3.7305 -16.4082,10.0704 -3.73047,-0.3731 -3.72852,4.1016 -13.42578,4.4765 -2.73437,-2.3632 -4.10156,5.5937 0.37109,3.7305 5.5957,4.4746 -9.32422,11.1875 -13.42578,0.7461 -0.37304,2.2383 0.74609,0.373 v 4.1016 l -5.2207,-2.9844 -11.1875,2.6113 -8.57813,4.1016 v 1.4922 l -16.03516,6.7129 -1.86523,-3.3555 -4.47461,1.1172 -5.9668,6.7129 5.9668,1.8652 -1.11914,2.2383 1.11914,1.4902 -1.11914,3.3574 8.95117,-2.6113 1.49024,5.2207 -4.10157,1.8652 -0.74609,2.6114 h -3.35547 l 4.47461,6.7129 1.49219,7.83 -4.10352,2.6114 -3.35547,-9.6973 -4.47461,-5.9668 -5.2207,0.7461 0.37305,-3.7285 -4.10352,-1.4922 -3.35547,2.2383 -8.95117,-1.4922 -1.11914,5.2207 -3.72851,-1.1191 v -4.1016 h -2.23828 l -5.59376,4.1016 -1.86328,-2.6094 -5.96679,1.1191 -1.49219,5.5938 h -5.9668 l -5.96679,-12.6797 -4.10352,0.7461 -10.44141,-3.3574 0.37305,4.1015 -7.08594,-1.1172 -2.23633,2.2364 6.71094,11.5605 6.71289,2.2383 -1.86328,4.8476 0.37305,4.8477 h -5.59375 l 0.74414,7.832 -15.04102,-2.2363 -3.35547,2.9824 1.11915,13.4258 11.93359,2.6094 -5.59375,4.4765 -5.96875,10.0684 13.42578,14.918 2.61133,5.5937 1.49219,-4.8476 7.83007,2.6093 10.44336,-6.3398 6.33985,-1.1191 6.33984,1.1191 -0.37305,4.8477 4.84766,2.9843 v 3.7285 l 4.84766,2.9844 h 7.83203 l 6.71289,2.9824 -2.61133,3.7305 2.61133,4.4746 4.10156,-1.8652 4.47461,2.9844 8.95117,-0.7461 10.76953,3.2324 3.42969,-1.3184 4.21875,4.7461 3.08789,0.3008 2.71875,-1.4473 6.97656,-0.791 5.59375,5.5957 3.5293,-0.8554 3.77539,2.1269 5.33008,-1.1172 8.57812,3.0469 0.0449,5.748 6.33984,9.6973 2.98242,-1.1191 -1.49219,-3.6856 7.72266,-7.457 4.5918,1.9004 3.34961,3.2754 -1.11914,4.4746 2.85937,7.0859 17.52735,-1.8652 3.74609,-6.1914 -2.375,-4.2188 1.32031,-11.0742 7.64649,-7.6484 2.10937,2.373 2.37305,-1.3183 4.48242,4.4824 7.12109,0.791 2.10938,-3.1641 2.37305,-0.791 1.31836,1.8457 4.74609,-5.0097 3.95703,2.1093 0.52734,2.1094 h 6.5918 l 1.58203,-1.582 3.16406,0.2636 2.63672,-3.6914 12.65821,-1.8457 2.37304,1.0547 1.31836,3.6914 6.68164,1.8457 -3.42968,-10.5468 7.9121,-4.2207 7.64649,-2.6368 -6.06445,-1.0546 -3.95508,-4.7461 -7.38477,7.9101 -1.8457,-2.373 4.2207,-6.3282 1.58203,-4.4824 7.38282,-0.5273 1.31836,-3.4297 -7.38282,-9.2285 1.58203,-2.9004 -5.09961,-5.1856 2.11133,-6.8574 h 3.16407 l -1.58204,-15.8223 -8.43945,-2.6367 -3.16406,-0.5273 1.05469,-8.4375 6.32812,-6.8574 -0.52734,-2.6368 -4.21875,0.5274 -1.05469,-4.2188 3.16406,-4.2187 -1.58203,-2.1094 3.69141,-5.2754 13.18554,-3.164 2.63672,-4.2188 4.22071,-0.5273 0.52734,-6.3282 5.27344,-3.166 0.52734,-5.2734 -1.05469,-3.6914 3.16407,-2.1094 -1.05469,-7.9121 2.63672,-1.582 -5.27344,-7.9102 -4.21875,-3.164 1.05469,-4.2208 -13.71289,-5.8007 -9.49414,3.164 -1.58203,-13.1836 -5.80079,4.2188 -3.6914,-2.6367 -2.63672,2.6367 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "pirkanmaan_hyvinvointialue",
    d: "m 663.29297,2134.8691 -3.80078,4.1543 1.58984,2.3868 -1.32617,2.121 -5.83203,0.5293 -12.19922,11.668 -0.26367,2.1211 -2.65235,0.5313 -18.5625,-4.2442 0.26563,15.1153 -5.30274,-4.5079 -3.71289,1.0606 -4.24218,-1.3262 -3.44727,-4.5078 -1.32617,-3.9766 -3.44727,-6.0996 -9.81054,5.0391 v 2.1211 l -8.22071,19.0918 -3.71093,0.2656 -7.16016,2.6504 -19.35742,8.2207 -12.79492,4.2227 -8.625,-0.375 v 7.875 l 0.75,1.875 0.75,10.125 -1.5,2.625 2.625,4.125 -4.5,3.375 -2.25,-1.5 -6,3 -1.125,3 1.125,22.5 -8.25,3 -2.625,-0.375 -2.83399,-0.5411 -1.32617,1.0606 -9.28125,3.1836 -6.09766,8.4844 -5.30468,1.5918 2.59375,3.2207 2.25,-0.375 5.625,6 6.375,1.125 0.75,3.75 -1.875,1.125 3,7.875 8.25,3 -0.75,5.625 6.75,3.375 v 2.625 l -7.5,3 1.5,4.125 3.75,-1.875 0.75,4.5 6.375,6.375 -6.75,16.125 -2.625,2.25 -1.125,-1.875 -4.875,0.75 v 4.125 h -1.125 l -3.375,-0.75 -1.875,3.375 1.5,7.875 -6.36719,0.4785 1.06055,5.5683 -1.85743,0.795 0.79688,6.0996 4.24219,-1.5918 0.79492,-4.2422 2.91797,1.8555 1.06054,7.1601 -2.65234,4.7734 -5.03906,-3.7128 2.91797,11.4023 -6.62891,3.7129 -0.26563,5.834 -7.42382,5.0371 -2.91797,-1.5918 -19.88672,15.1152 8.48437,18.5625 7.68946,1.8555 1.32617,6.3633 -2.91602,1.3261 2.91602,15.1153 -3.97656,2.916 4.24218,8.2207 3.00586,3.0039 2.91602,12.9941 16.44141,0.795 9.81054,5.5683 2.65039,-1.0605 3.1836,1.8574 -1.06055,1.5898 8.75,5.5684 1.06055,7.9551 -4.77344,-0.5293 0.53125,9.5449 1.85547,1.3262 -0.26563,4.2422 3.97852,1.5918 0.26367,1.5898 -9.01563,7.6914 3.7129,3.1817 7.68945,-3.7129 1.5918,5.8339 -6.36329,2.1211 0.5293,5.3028 5.83399,6.0996 5.83398,-2.1211 11.40234,-0.5313 2.65039,3.7129 -0.52929,4.7735 4.77343,1.8418 2.23633,-2.2364 7.08594,1.1172 -0.37305,-4.1015 10.44141,3.3574 4.10352,-0.7461 5.96679,12.6797 h 5.9668 l 1.49219,-5.5938 5.96679,-1.1191 1.86328,2.6094 5.59376,-4.1016 h 2.23828 v 4.1016 l 3.72851,1.1191 1.11914,-5.2207 8.95117,1.4922 3.35547,-2.2383 4.10352,1.4922 -0.37305,3.7285 5.2207,-0.7461 4.47461,5.9668 3.35547,9.6973 4.10352,-2.6114 -1.49219,-7.83 -4.47461,-6.7129 h 3.35547 l 0.74609,-2.6114 4.10157,-1.8652 -1.49024,-5.2207 -8.95117,2.6113 1.11914,-3.3574 -1.11914,-1.4902 1.11914,-2.2383 -5.9668,-1.8652 5.9668,-6.7129 4.47461,-1.1172 1.86523,3.3555 16.03516,-6.7129 v -1.4922 l 8.57813,-4.1016 11.1875,-2.6113 5.2207,2.9844 v -4.1016 l -0.74609,-0.373 0.37304,-2.2383 13.42578,-0.7461 9.32422,-11.1875 -5.5957,-4.4746 -0.37109,-3.7305 4.10156,-5.5937 2.73437,2.3632 13.42578,-4.4765 3.72852,-4.1016 3.73047,0.3731 16.4082,-10.0704 1.86524,3.7305 14.16992,5.2207 4.10351,-1.4922 -0.74609,-6.3398 2.98242,-3.7285 4.47656,13.4257 16.40821,-4.1035 -1.86524,-3.7285 6.10742,-5.8086 -4.2207,-9.4922 2.63672,-8.9668 -1.05469,-1.582 2.25,-5.9746 -4.47461,-6.3379 -2.61132,-12.3066 14.91796,7.457 20.88282,-5.5937 3.35742,4.4765 4.47461,-6.3398 10.81445,2.9824 2.23828,-2.9824 22.00196,-0.7461 10.44336,-40.6504 -0.38086,-12.1094 0.15625,-22.8926 5.4375,-5.8261 -18.21875,7 v 5.0312 l -4.46875,6.5938 -6.875,-4.75 -7.65625,-0.2813 v -2.875 h -1.5625 l -2.125,3.1563 -2.375,-2.6563 -3.15625,1.5938 -2.09375,-1.8438 -3.1875,-0.5312 -18.1875,-11.0625 -1.0625,-1.8438 -4.21875,-2.375 -1.84375,0.7813 0.28125,3.1562 4.75,11.625 -3.1875,3.4063 -2.625,-2.0938 1.3125,-2.125 -2.625,-2.375 -5.03125,10.5625 2.125,7.125 3.6875,2.625 0.53125,4.2188 -2.375,2.9062 1.0625,4.2188 -4.75,0.25 -3.6875,-5 h -6.0625 l -4.5,-3.6875 5.53125,-3.6875 -7.125,-5.2813 -4.21875,3.1563 -4.46875,-5 2.375,-3.1563 -0.25,-5.2812 -2.125,-8.4375 -0.53125,-6.5938 3.15625,-0.5312 4.75,6.5937 3.6875,1.3125 1.0625,-5.2812 -2.90625,-4.4688 -4.21875,-5.5312 -4.21875,-1.5938 -7.09375,-13.9687 -1.59375,-0.5313 -11.09375,-9.75 -2.875,-4.2187 -3.96875,0.5312 -0.78125,-2.125 1.84375,-1.0625 2.375,-8.1562 3.6875,0.25 3.6875,-4.75 2.375,-7.375 1.84375,-1.3125 1.84375,1.0625 3.96875,-1.0625 8.4375,-6.6875 -1.59375,-1.5938 -0.25,-2.875 -2.375,-2.375 -3.96875,-0.8125 0.28125,-11.0625 1.03125,-6.5937 -1.3125,-2.375 -4.21875,-1.5938 -4.75,-4.4687 -4.75,-12.4063 -8.15625,-4.2187 -9.75,6.0625 v 1.0625 l 1.5625,0.7812 0.28125,2.9063 -2.125,1.5937 -3.9375,-3.9687 -5.8125,-0.25 -7.125,-8.9688 -3.96875,-15.8125 -5.25,-0.2812 h -9.25 l -8.15625,-7.9063 0.25,-5.2812 -6.84375,-4.2188 -1.0625,-15.0312 -2.48633,-4.8672 -8.48633,-3.4473 -2.65039,-7.4238 1.58984,-2.1211 -2.91601,-5.0391 1.85547,-1.8554 0.79687,-7.9551 -2.12109,-3.4473 -3.44727,0.7949 v 6.6289 l -3.97851,-0.5293 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "lapin_hyvinvointialue",
    d: "m 640.24978,-913.50016 -15.75,4.125 -4.125,4.125 h -1.875 l -3.75,-4.125 -9.75,1.125 -5.25,6 -1.875,9.75 -10.875,1.5 -1.5,2.625 -4.5,5.25 -3.375,-0.375 -3.75,3 3.375,4.875 -2.25,3 -3,-1.125 -6.375,4.875 -4.875,1.125 -3,4.875 -3.75,-0.75 -3,2.25 -5.25,-7.5 h -5.25 l -2.25,2.25 -2.25,-0.375 -2.25,-3.375 0.375,-4.5 h -7.125 l -6.75,4.5 -2.625,-3 0.375,-2.625 h -5.625 l -9,4.5 h -5.25 l -3.75,3.75 1.5,5.25 -5.625,3.75 0.75,6.375 -2.25,3 -0.375,4.5 -4.875,1.875 -3.375,4.125 -6.375,3 v 6 l -2.99998,4.5 -2.625,1.125 -0.375,4.875 -2.25,0.375 -2.25,6 -6.75,3.75 h -6.375 l -4.875,5.625 -0.75,4.875 -5.25,4.875 0.75,3.375 5.625,1.5 -0.375,7.875 1.875,3.375 -0.375,4.125 -2.625,1.125 v 3.75 l -5.25,6.375 h -3.75 l -2.25,3.75 4.5,3.375 -0.375,3.75 -2.25,0.375 -1.875,6 3.75,3.375 -0.75,2.25 -3.75,3 -0.75,7.125 -2.25,2.25 -0.375,3 4.875,6.75 -2.625,1.875 -0.75,3.75 1.125,3 -0.75,2.25 -3.75,0.75 -0.375,3.75 -1.875,1.125 0.375,1.875 -3,3.375 0.375,4.125 -1.875,2.25 1.125,1.875 h 1.5 l -0.75,3 -2.25,1.5 v 3 l -3,2.625 -0.375,7.125 0.75,0.375 v 4.5 l -1.5,2.25 0.375,4.875 1.5,0.375 2.625,9.75 v 4.875 l -1.875,3.375 0.375,3 1.5,0.375 -2.25,3.375 v 4.875 l 2.25,4.875 0.375,8.625 3,1.125 1.125,2.625 -1.125,4.5 -2.25,-0.75 -4.875,6 -0.375,6.75 -1.875,3 -0.375,2.25 -3,6.375 -0.75,4.125 -3,1.875 v 1.5 l -3.375,2.25 -3,-1.875 -3.375,0.375 -4.5,-5.25 -3.75,3.375 h -4.5 l -0.375,2.25 -15.75,10.875 -2.25,5.625 -3.375,2.625 v 1.125 l -4.125,3.375 -1.5,7.875 -2.25,4.5 v 12 l -1.125,1.875 v 12.375 l 1.5,6.375 -3,1.125 -2.625,4.5 -2.625,-1.875 -2.625,0.375 -3,4.125 -2.25,-2.25 -5.625,3 -1.5,7.5 -0.375,6 -5.25,-1.5 -7.125,-21 -18.39844,-13.86914 -5.56836,-1.32617 -3.18164,-2.65235 -22.27344,-7.95508 -5.03711,-3.18164 -3.44726,-5.83398 -5.30469,-2.12109 1.32617,-9.54493 -8.48437,2.6504 -9.28126,-14.05274 -4.50781,-0.79687 -7.42578,-2.1211 -9.81055,4.50781 -4.77343,18.5625 -7.15821,12.99219 -24.39648,1.85742 -28.37109,16.97071 -8.22071,-15.91016 -4.77344,-3.44726 -23.86523,-0.53126 -17.67187,-11.57226 -8.25,-6.375 -16.875,7.125 -0.75,-31.875 -12.75,-25.875 -0.75,-11.25 -24.75,-46.875 -16.5,-31.125 -6,-15.75 -34.125,-14.625 -16.875,10.125 -2.25,3.75 h -1.875 l -10.125,9.375 -2.25,8.625 5.25,15.375 v 4.875 l 4.5,5.25 -6.75,18.375 -31.75,-27.25 -17.25,15.75 7.125,4.5 13.875,4.875 4.5,6 v 5.25 l 6.75,6.75 -1.875,8.25 -5.25,1.5 -1.125,1.5 4.125,5.25 1.125,6.375 4.5,-0.75 2.625,2.625 2.625,-1.5 14.25,15.375 4.5,8.625 4.875,1.125 0.375,10.125 6,6 6,-1.875 3,5.25 -1.5,3.375 1.125,11.25 7.5,6.375 6,0.75 6,5.625 7.5,9.375 -1.5,9.375 8.25,4.125 7.5,-1.125 10.5,11.625 3,6.75 -1.125,6 4.875,8.625 6.375,-1.125 0.375,3.375 3.375,1.125 4.875,-3.375 3.75,1.875 3.75,-1.125 9.375,0.75 -1.875,3.75 0.375,6.375 7.5,-6.375 4.875,7.875 6,1.125 5.25,5.25 5.625,-3.75 2.25,1.875 -1.875,3.75 9.75,10.125 5.625,-2.25 4.5,2.25 -0.75,6.75 6,4.5 1.5,4.5 4.875,-0.375 0.75,4.125 6.375,5.625 2.625,0.375 -0.75,8.25 9,10.125 -2.25,7.875 1.125,3 2.625,-0.75 0.375,3.75 -3.375,0.75 -1.875,8.625 1.5,6 3.75,0.375 10.5,-6.75 4.875,6.375 v 7.875 l 4.875,18.75 8.25,4.125 0.375,4.125 7.125,4.875 v 4.125 l 2.25,4.875 4.875,0.375 3.75,3.375 0.375,6 -3.375,3.375 1.125,3.375 -7.125,6.75 -3,-2.625 -4.5,4.875 -6,18.75 3.75,6.75 -2.625,5.25 1.125,5.625 -1.875,3 0.375,11.625 2.25,6 -3.375,3.75 7.875,12.75 -2.625,5.625 0.375,6 -3.75,4.875 -4.125,-3.75 -2.625,2.25 3.375,7.5 -2.25,3.375 -4.5,1.875 -0.375,4.125 -2.625,0.75 0.375,9.375 10.125,6.75 4.5,-4.875 14.625,7.125 3,-1.125 5.25,4.125 -2.625,7.5 -3.75,3.75 2.25,12 4.125,1.5 -1.125,4.125 -1.875,0.375 -4.5,13.875 -3.375,-1.875 -6.75,3.75 -4.875,-0.375 -2.25,2.625 -1.875,10.125 5.625,4.125 -2.25,6.375 -3.75,3.75 1.125,4.125 1.875,0.75 7.5,15.75 1.125,11.25 6,7.5 0.375,7.125 4.875,4.125 4.5,11.25 3,2.25 0.375,11.25 7.875,10.5 5.25,17.25 -1.5,3.75 -1.5,4.5 -2.625,0.375 -1.125,-3.75 -3.375,0.75 v 7.125 l -4.5,1.5 v 3.75 l 3.75,7.5 -2.625,3.75 -0.375,11.625 -3,3 0.75,8.625 1.875,4.125 -1.5,3 v 6.75 l -2.25,1.125 -0.75,4.875 -8.25,5.25 -0.75,2.25 2.625,3.75004 -10.5,6.375 v 5.25 l -3.75,-0.375 -5.625,4.5 0.375,10.875 4.5,9 -4.875,10.5 -0.75,13.5 1.875,6.75 0.375,6.375 2.625,3.75 -1.875,4.5 4.125,5.25 -0.75,3.375 8.25,3.375 3.75,5.25 7.125,0.375 3.375,3 -0.375,4.125 -1.875,1.875 4.125,6 -1.875,11.25 4.5,5.625 2.25,9.375 5.625,9 -2.25,7.125 5.25,10.875 3,0.375 0.75,3 -1.75,1.5 1.10546,3.7285 c 0.88951,-0.6358 0.90106,1.528 1.26954,1.8965 0.375,0.375 0.5625,0 1.3125,0 0.75,0 -0.1875,2.4375 0.5625,4.3125 0.75,1.875 0.9375,5.8125 1.125,7.125 0.1875,1.3125 -0.1875,4.5 0,5.25 0.1875,0.75 0.1875,1.125 -0.5625,1.6875 -0.75,0.5625 -0.1875,2.25 0.5625,3.9375 0.75,1.6875 -1.82461,1.4707 -0.66211,3.4082 1.1625,1.9375 -0.69532,5.0058 -1.63282,5.7558 -0.9375,0.75 -0.14257,3.7735 -0.14257,3.7735 0.5625,1.5 0.5625,2.25 0.5625,3.375 0,1.125 3.375,0.9375 4.6875,0.1875 1.3125,-0.75 -0.375,-1.5 0.1875,-2.625 0.5625,-1.125 1.5,-0.9375 2.8125,-0.375 1.3125,0.5625 1.875,-2.25 2.25,-2.625 0.375,-0.375 -1.5,-1.3125 -2.0625,-1.875 -0.5625,-0.5625 0.9375,-1.6875 1.5,-1.875 0.5625,-0.1875 1.6875,-1.5 3.1875,-1.5 1.5,0 2.4375,0.75 2.8125,0.75 0.375,0 2.8125,-0.375 3.1875,-0.75 0.375,-0.375 -0.375,-1.3125 0.5625,-1.5 0.9375,-0.1875 0.5625,0.75 1.125,2.0625 0.5625,1.3125 2.25,2.625 3.5625,3.5625 1.3125,0.9375 3.75,0.9375 4.3125,1.5 0.5625,0.5625 0.375,1.3125 0.9375,1.6875 0.5625,0.375 1.875,0.9375 2.8125,0.5625 0.55778,-0.2232 0.79851,-0.174 1.12695,-0.062 0.22359,0.075 0.47988,0.174 0.93555,0.25 1.125,0.1875 3,-0.375 3.9375,-0.75 0.9375,-0.375 2.16816,-1.2238 2.625,-1.875 1.09905,-1.5668 2.43223,-1.6839 2.88086,-0.9805 0.0456,0.072 0.0932,0.1424 0.11914,0.2305 0,0 -0.75,0.75 -1.875,1.5 -1.125,0.75 -2.25,1.6875 -2.8125,2.625 -0.5625,0.9375 -1.6875,0.375 -2.8125,0.9375 -1.125,0.5625 -0.9375,2.4375 -0.75,3.1875 0.1875,0.75 0.375,2.6875 1.5,2.3125 1.125,-0.375 2.6875,0.4431 3.75,1.3125 1.0625,0.8693 1.875,0.375 2.8125,0.1875 0.9375,-0.1875 0.9375,-0.1875 1.875,-0.1875 0.9375,0 0.5625,1.5 0.5625,2.0625 0,0.5625 -0.1875,2.25 0.5625,3 0.75,0.75 0.9375,-0.5625 1.6875,-0.1875 0.75,0.375 1.3125,1.125 2.625,1.5 1.3125,0.375 0.1875,0.1875 0.1875,0.5625 0,0.375 3,3.75 3.75,4.5 0.75,0.75 0,0.75 -0.1875,1.3125 -0.1875,0.5625 -1.5,-0.375 -2.625,0.5625 -1.125,0.9375 0.75,3.1875 1.125,3.5625 0.375,0.375 1.875,0.1875 3.375,0.9375 1.5,0.75 1.125,3.9375 1.125,4.3125 0,0.375 1.3125,2.0625 2.0625,2.625 0.0261,0.019 0.03,0.039 0.0508,0.059 0.57595,0.5426 -0.83342,1.0794 -1.73828,1.4414 -0.9375,0.375 -0.9375,1.5 -0.9375,2.25 0,0.75 0.375,0.75 1.875,1.3125 1.5,0.5625 0.75,0.9375 1.5,1.3125 0.75,0.375 1.3125,0.375 2.0625,0.5625 0.75,0.1875 2.25,-1.125 2.25,-2.0625 0,-0.9375 0.9375,-3 1.875,-3.9375 0.9375,-0.9375 0.1875,-1.6875 0.375,-2.0625 0.1875,-0.375 1.6875,-0.9375 2.8125,-0.5625 1.125,0.375 2.625,3 2.625,3.5625 0,0.5625 0.5625,1.125 1.125,1.125 0.5625,0 0.5625,-1.6875 0.375,-2.25 -0.1875,-0.5625 1.5,-1.125 2.8125,-1.6875 1.3125,-0.5625 5.625,0.1875 6.375,0 0.75,-0.1875 0.9375,0.5625 1.875,1.5 0.9375,0.9375 0.5625,1.875 0.5625,2.625 0,0.75 -0.75,0.1875 -0.75,0.9375 0,0.75 1.5,1.125 2.25,2.0625 0.75,0.9375 2.8125,2.0625 3.375,2.25 0.5625,0.1875 1.125,-0.375 1.125,-0.375 0,0 0.1875,0.75 0.9375,0.9375 0.75,0.1875 0.5625,-0.75 1.6875,-1.3125 1.125,-0.5625 2.25,1.5 2.4375,1.875 0.1875,0.375 4.3125,1.6875 5.25,1.875 0.9375,0.1875 4.5,5.4375 3.9375,7.5 -0.26329,0.9653 -0.19514,1.971 -0.0703,2.9609 l 1.77344,-1.7559 6.26563,-5.8613 2.0625,-5.125 8.71875,-9.6562 8.53125,-4.3438 7.375,-12.3125 3.96875,-1.7187 2.71875,-3.2813 42.4375,2.6563 1.5,-2.2813 11.375,-6.0625 3.03125,-0.375 1.90625,-1.5 25.75,-12.5 -0.625,27.75 20.8125,3.4375 34.87503,0.75 22.3437,3.4063 23.0938,-10.625 4.1875,2.6562 4.1562,-3.7812 0.375,-3.4063 34.0938,-52.6562 4.5312,3.0312 4.9375,-1.9062 4.1563,4.1875 6.0625,-3.7813 2.2812,-6.0625 7.5938,-1.9062 4.5312,16.2812 8.7188,17.4375 -1.1407,4.1563 44.1407,2.75 9.125,4.25 10.6875,-6.375 3.5,-0.3125 13.125,-7.5 h 6.1875 l -0.125,-12.0313 -6.1563,-6.7187 -3.2187,-9.0938 -7.5,-3.2187 -0.5313,-2.6875 2.9375,-0.5313 -0.5312,-7.2187 3.5,-2.1563 v 4.0313 l 7.2187,0.25 0.5313,-4.5313 5.9062,0.25 1.3438,-1.875 5.0625,2.1563 0.5625,3.4687 h 5.625 l 1.875,-3.4687 8.8125,-0.2813 0.5625,-7.75 2.125,-3.5 -2.4063,-2.9375 -3.4687,1.875 -2.4375,-4.8125 -7.5,-2.9687 0.8125,-3.1875 -2.4063,-4.3125 -2.1562,-8.8125 h 9.375 l 3.5,-2.6875 -0.2813,-6.9688 5.9063,-6.1562 -4.0313,-6.1563 2.9688,-5.0937 -1.3438,-8.3125 -7.25,-1.875 -2.6562,3.75 -2.1563,-0.8125 -0.375,-3.8125 -4.9062,0.75 -7.5938,-18.1875 1.1563,-3.7813 -1.1563,-10.5937 3.7813,-0.375 1.1562,-2.2813 -0.75,-4.1875 4.1563,-3.4062 5.3125,-0.375 2.625,-20.0625 64.7812,19.6875 -0.375,-7.5625 35.2188,-1.5313 -13.1563,-31.96874 -6.75,-8.625 1.5,-2.25 -1.125,-1.5 -3.75,-0.375 0.375,-3.75 -1.875,-2.25 -0.375,-4.875 -18.375,-28.875 -8.25,-11.25 -3.375,-1.125 -1.875,-3 1.5,-1.875 -6.75,-15 -4.125,-23.25 3.9824,-15.07227 18.2676,-33.05273 28.125,-49.125 -0.375,-6.375 1.5,-3 3.375,0.375 1.125,-2.25 -1.125,-1.125 1.875,-2.625 3.75,1.5 3.375,-3 -0.75,-1.875 h -2.25 v -3 l 5.625,-5.25 -0.375,-2.625 3.75,-3.375 0.375,-3 10.125,-15.75 3.75,-7.875 7.875,-12.375 7.5,-42 -7.5,-6.75 -33,-29.25 -35.625,-72 -1.875,-1.125 -0.75,-1.125 -71.625,-31.875 -20.25,-76.125 -4.875,-21.375 27.75,-55.125 7.125,-37.5 -14.25,-4.875 -19.875,0.75 -5.125,-7.375 10.5,-6 40.125,-34.5 -7.125,-6.75 -5.25,-9.375 2.25,-19.875 -0.75,-12.75 37.5,-49.875 10.5,-23.625 -17.25,-40.875 -5.25,-19.5 -55.5,-24.75 -16.5,-7.125 -7.125,-8.25 v -9.75 l -17.25,-10.125 -16.875,-25.125 z M 216.8748,272.42368 l -0.0625,0.4512 -1.01368,2.125 0.0762,1.25 0.9375,2.25 0.041,0.033 c 0.0957,-0.3784 0.67238,-0.4341 1.30274,-1.0645 0.84375,-0.8437 0.84375,-1.7812 0.28125,-2.9062 -0.53587,-1.0718 -0.58863,-1.3096 -1.5625,-2.1387 z m 0.87695,18.0332 c -0.71055,0.076 -1.42188,1.0918 -1.42188,1.0918 0,0 -0.39648,0.9289 -0.39648,1.5918 0,0.6629 -0.26643,2.2534 0.39648,1.9883 0.66291,-0.2652 0.79491,-0.04 1.5918,-0.9278 0.82412,-0.9185 1.06336,-3.4027 0.13281,-3.7129 -0.0994,-0.031 -0.20122,-0.042 -0.30273,-0.031 z m 33.8457,10.6387 c 0,0 -0.66303,-10e-4 -1.19336,0.5293 -0.53031,0.5303 -1.05986,1.061 -0.66211,1.3261 0.39775,0.2652 1.59031,0.3985 1.85547,0.3985 0.26517,0 1.05985,-1.0615 0.66211,-1.5918 -0.39775,-0.5304 -0.66211,-0.6621 -0.66211,-0.6621 z m -1.83008,2.9062 c -0.17609,0 -0.29101,0.01 -0.29101,0.01 0,0 0.13281,1.7236 0.13281,2.2539 -2e-5,0.5303 -0.26597,1.3266 0.66211,1.5918 0.92808,0.2651 1.45773,-0.3977 1.85547,-1.0606 0.39775,-0.6629 -0.52953,-1.591 -0.66211,-2.2539 -0.0994,-0.497 -1.16901,-0.551 -1.69727,-0.541 z m 10.51953,8.9902 c -0.0697,-0.01 -0.13877,4e-4 -0.20507,0.035 -0.53033,0.2652 -0.79491,1.3266 -0.79493,1.5918 0,0.2652 0.39822,1.0595 0.26563,1.5898 -0.13258,0.5304 -1.1929,1.1928 -0.92773,1.9883 0.26516,0.7955 0.26493,1.592 -0.13282,1.7246 -0.39774,0.1326 -1.06204,0.9287 -0.79687,1.459 0.26516,0.5303 1.85762,0.9279 1.99023,-0.1328 0.13257,-1.0607 1.72266,-3.3156 1.72266,-3.9785 0,-0.6629 0.66337,-1.7228 0.26562,-2.916 -0.34802,-0.3481 -0.89912,-1.3054 -1.38672,-1.3614 z m 8.28126,5.3379 c -0.26518,0 -0.79539,1.1948 -1.06055,1.9903 0,0 0.39703,1.8543 -0.39844,2.5176 -0.79551,0.6628 -1.3264,1.5909 -1.45898,2.2539 -0.13258,0.6629 -0.53034,1.4578 -2.25391,2.1211 -1.72358,0.6628 -1.85616,0.5307 -2.25391,0.2656 -0.39774,-0.2652 -1.32467,0.7966 -1.58984,0.664 -0.26516,-0.1325 -0.66257,-0.5305 -0.92773,-0.1328 -0.26517,0.3978 -0.79573,2.6509 -0.13282,2.916 0.66292,0.2652 2.78413,2.3865 3.31446,2.2539 0.53033,-0.1325 1.19209,-0.5307 1.58984,-0.2656 0.39774,0.2652 2.51976,0.7962 2.65234,0.3985 0.13258,-0.3978 9.2e-4,-2.3874 0.53125,-2.7852 0.53033,-0.3965 1.19233,0.6642 1.72266,-0.3965 0.53033,-1.0606 1.06135,-1.591 0.39844,-2.2539 -0.66291,-0.6629 -1.72369,-1.724 -1.19336,-2.5195 0.53033,-0.7955 1.72242,-2.9159 1.58984,-3.9766 -0.13259,-1.0606 -0.26414,-3.0508 -0.52929,-3.0508 z m 25.18164,19.8575 c 0,0 -0.5625,1.875 0.5625,1.875 1.125,0 1.3125,1.5 2.25,1.125 0.9375,-0.375 3,-0.375 2.625,-0.9375 -0.375,-0.5625 -1.3125,-1.6875 -2.0625,-1.5 -0.75,0.1875 -1.3125,1.125 -1.6875,0.5625 -0.375,-0.5625 -1.6875,-1.125 -1.6875,-1.125 z m 7.5,2.25 c 0,0.5625 0,1.6875 -0.75,2.0625 -0.75,0.375 -1.875,1.125 -0.75,1.6875 1.125,0.5625 1.6875,1.875 1.875,0.75 0.1875,-1.125 -0.1875,-1.5 0.375,-1.6875 0.5625,-0.1875 1.3125,-0.1875 0.9375,-0.9375 -0.375,-0.75 -0.75,-1.5 -1.6875,-1.875 z m 7.125,3.1875 c -0.5625,0 -1.5,0.75 -1.5,1.3125 0,0.5625 -0.75,1.6875 -0.5625,2.0625 0.1875,0.375 0.9375,2.8125 1.3125,3 0.375,0.1875 0.375,1.5 1.3125,0.9375 0.9375,-0.5625 0.375,-1.125 0.375,-1.875 0,-0.75 1.3125,-1.3125 0.75,-1.875 -0.5625,-0.5625 -1.5,-0.375 -1.125,-1.3125 0.375,-0.9375 0.9375,-1.5 -0.5625,-2.25 z m 11.25,2.25 c -0.375,0 -1.875,0.75 -2.0625,1.3125 -0.1875,0.5625 -0.9375,1.6875 0,1.875 0.9375,0.1875 1.125,0.1875 1.5,0.5625 0.375,0.375 0.375,1.875 1.125,1.125 0.75,-0.75 0.75,-1.5 0.5625,-2.0625 -0.1875,-0.5625 0.1875,-1.875 -1.125,-2.8125 z"
  },
  {
    id: "etela-pohjanmaan_hyvinvointialue",
    d: "m 622.66602,1849.1934 -16.9375,6.5625 -8.25,19.5 -2.25,1.5 0.375,2.625 -10.125,10.125 -2.25,-4.5 -3.75,-1.875 -1.875,2.25 -3.75,0.75 -1.125,-6.375 h -2.625 v 2.625 l -3.75,0.375 0.375,10.5 -7.5,-6.375 -5.625,-0.375 0.375,1.5 -4.875,0.375 -10.5,-5.625 -1.875,1.125 1.875,3.75 -13.125,6.75 2.25,6.375 -7.5,3.75 -3.75,-0.75 -4.875,5.25 1.875,4.5 3,0.375 4.875,10.125 -5.25,2.25 -4.125,6.375 6,-3 1.875,1.5 v 3 l 0.75,2.25 -0.375,1.875 2.25,1.875 v 5.625 l -3.75,0.375 v 1.875 l 3,1.125 0.375,3.75 -3.375,1.125 -17.62891,-0.6875 -23.86523,11.4023 -8.48438,-3.1816 -7.16016,7.955 0.26563,1.5899 -2.38672,3.1836 h -2.65234 l -1.58985,4.2422 1.32617,2.3867 -0.53125,5.0371 -3.18164,3.9785 1.58985,0.7949 v 2.6524 l 6.36523,7.6894 1.58985,12.1973 2.91796,0.2656 0.5293,11.1367 0.79688,6.6289 2.12109,3.4473 -0.79688,3.1816 -11.93164,10.8731 -8.73046,-5.2734 -1.5,1.875 -1.5,-0.1875 -3.375,-2.4375 -2.4375,1.5 -7.6875,-4.5 -1.875,-3.375 -2.4375,-0.1875 -10.3125,-6.9375 h -2.4375 l -1.875,-3.1875 -0.5625,-6.5625 -6.375,-5.4375 -1.125,0.375 v 3.1875 l -6.1875,7.875 -1.125,14.8125 1.125,12.9375 5.375,6.875 -3.375,3.375 v 1.5 l -4.125,4.125 h -1.875 l -9,5.625 -1.875,2.25 -0.375,3.375 -3,3 -5.25,1.5 0.75,13.125 1.5,0.75 -10.875,28.875 0.375,7.5 -1.875,3.375 2.25,1.125 -1.875,3.375 -4.5,2.625 3.75,3.375 0.75,3.75 12,-1.875 4.5,4.5 0.375,4.5 -4.125,1.5 -0.375,3.375 3.375,1.125 -2.25,16.875 6.375,-0.375 2.25,2.625 -1.5,1.5 v 3 l 2.625,4.5 -6.75,0.375 -6,7.875 4.875,6.75 -1.5,6 -3,2.25 -5.625,-4.5 v 10.875 l -3,3 3.375,11.625 -3.75,5.25 1.875,6.375 8.45703,0.1582 5.03711,2.3867 29.43359,11.9316 19.62305,-13.5234 v -2.916 l 12.46289,-16.9707 15.11328,1.0605 8.2207,-10.0762 10.8711,-15.3808 7.6914,-3.4473 3.97656,1.3262 10.3418,-27.5762 5.30274,3.4473 12.72851,7.9551 11.99024,2.875 8.625,0.375 12.79492,-4.2227 19.35742,-8.2207 7.16016,-2.6504 3.71093,-0.2656 8.22071,-19.0918 v -2.1211 l 9.81054,-5.0391 3.44727,6.0977 1.32617,3.9766 3.44727,4.5078 4.24218,1.3261 3.71289,-1.0605 5.30274,4.5078 -0.26367,-15.1152 18.56054,4.2441 2.65235,-0.5312 0.26367,-2.1211 12.19922,-11.668 5.83203,-0.5293 1.32617,-2.1211 -1.58984,-2.3867 3.80078,-4.1524 0.5293,8.75 3.97851,0.5293 v -6.6289 l 3.44727,-0.7949 2.12109,3.4473 -0.79687,7.9551 -1.85547,1.8554 2.91601,5.0391 -1.58984,2.1211 2.65039,7.4238 8.48633,3.4473 2.48633,4.8672 12.40625,-13.9688 0.53125,-2.625 13.4375,-16.0937 14.5,10.0312 1.0625,-1.8437 2.625,-2.125 -1.59375,-2.9063 -1.3125,-1.0312 -0.25,-2.375 1.5625,-1.875 5.5625,-2.0938 1.3125,1.8438 1.3125,-1.5938 1.84375,0.2813 2.125,7.6562 3.9375,-3.9687 -0.25,-1.8438 5.28125,-0.5312 2.375,-2.0938 -1.0625,-3.7187 3.40625,-3.3125 -1.03125,-2.6563 1.3125,-2.9062 -0.28125,-2.9063 2.375,-0.25 v -2.375 l -1.03125,-2.0937 3.6875,-0.8125 v -3.9375 l -1.0625,-2.6563 0.78125,-1.8437 3.1875,-0.5313 -0.53125,-2.625 -3.1875,1.3125 -6.0625,-1.0625 v -3.4062 l 10.40625,-9 -8.1875,-5.7813 -1.625,-7.2812 -5.21875,-17.5313 -7.09375,-15.6562 -6.34375,-9.7188 13.8125,-2.9687 -0.375,-8.1875 -5.21875,-4.5 -7.09375,-0.75 0.9375,-11.9063 -2.34375,-6.0625 -2.375,1.0625 -2.125,-2.623 -0.53125,-3.1856 v -4.4687 l 2.65625,-1.3125 -1.84375,-4.5 -2.375,-0.25 -0.53125,-5 1.84375,-2.9063 h 4.46875 l 5.81054,-15.0351 -7.31836,-7.5547 -6.09961,2.6504 -5.30273,-6.0977 -4.24219,1.3262 v -2.916 l 2.1211,-1.0606 1.85546,0.7949 4.24219,-3.4472 -7.68945,-11.666 -9.28125,-10.0762 -5.30274,-3.4473 -4.77343,-3.4472 -6.36328,-2.1211 -12.72852,-1.0606 -4.24219,-5.5683 h -1.85547 l -5.56836,-5.0391 -7.6914,-18.2969 -8.89649,-6.6777 -8.58007,-13.4082 1.71875,-1.4434 -2.8125,-5.625 -4.125,0.375 -7.875,-4.3125 -2.4375,-0.1875 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "keski-pohjanmaan_hyvinvointialue",
    d: "m 702.88477,1684.5371 -0.78125,4.5 -5.5625,3.7188 -1.0625,4.5 1.5625,4.7812 -5.8125,2.9063 0.40625,4.2812 5.1875,8.7188 -1.96875,3.2187 -2.90625,-0.5312 -1.53125,-1.875 h -5.5625 l -6.3125,-6.9688 -3.75,2.3438 -0.53125,3.0312 -3.46875,-1.875 -2.375,0.5313 -7.4375,-17.5 -2.73243,-2.7325 c -0.0849,0.6225 -0.13318,1.1449 -0.0801,1.3575 0.1875,0.75 -0.1875,2.0625 -1.3125,0.5625 -1.125,-1.5 -2.4375,-2.0625 -2.8125,-1.6875 -0.375,0.375 -0.1875,1.5 -0.75,2.0625 -0.5625,0.5625 -0.75,0.75 -1.875,0 -1.125,-0.75 -5.625,-3.75 -6,-4.5 -0.375,-0.75 -0.5625,0 -2.0625,0 -1.5,0 -0.75,2.25 -2.25,-0.5625 -1.5,-2.8125 -2.8125,-3.9375 -3,-5.4375 -0.1875,-1.5 1.125,-2.0625 -0.375,-2.25 -1.125,-0.1407 -2.14356,-0.5977 -2.97852,-0.5801 -0.27832,0.01 -0.53711,0.064 -0.77148,0.2051 -0.9375,0.5625 -1.3125,2.625 -1.5,3 0,0 -2.06536,1.8122 -2.59571,3.9336 -0.53032,2.1213 -1.06158,8.2211 -0.53125,8.4863 0.53033,0.2652 1.061,1.0603 1.32617,3.1816 0.26516,2.1213 -1.06042,3.1806 -2.12109,3.711 -1.06066,0.5303 3.6e-4,1.5918 1.32617,1.5918 1.32583,0 1.06067,1.5903 0,1.8554 -1.06064,0.2652 -2.91808,1.5918 -1.85742,1.5918 1.06067,0 3.18267,0.7948 2.65234,1.8555 -0.53033,1.0607 -1.32605,2.1211 -2.38671,2.1211 -1.06066,0 -2.9167,0.5305 -1.06055,2.3867 1.85616,1.8562 3.44726,1.3269 3.44726,3.9785 0,2.6517 -1.32549,3.711 -3.18164,3.711 -1.85616,0 -2.12166,0.7963 -1.32617,1.5918 0.7955,0.7954 2.3858,0.7948 1.85547,1.8554 -0.53033,1.0607 -1.05951,0.2661 -1.58984,0.5313 -0.53033,0.2651 0.26516,0.2655 0,1.3261 -0.26517,1.0607 -1.85686,1.8552 -2.65235,0.5293 -0.7955,-1.3258 -0.26505,-2.3851 -1.06054,-3.7109 -0.7955,-1.3258 -1.85536,-2.9169 -2.91602,-3.4473 -1.06066,-0.5303 -1.85753,0.7958 -0.79687,2.3868 1.06066,1.5909 2.91761,2.1205 1.59179,2.916 -1.32583,0.7955 -1.59215,1.3251 -2.91797,1.8554 -1.32583,0.5304 -1.8549,2.1218 -2.65039,0.2657 -0.7955,-1.8562 -0.79676,-4.2434 -1.85742,-2.6524 -1.06066,1.591 -0.5301,2.1216 -2.12109,2.3867 -1.59099,0.2652 -2.12098,-1.0596 -3.18164,-0.5293 -1.06066,0.5304 -0.26552,2.1216 -1.32617,2.3868 -1.06066,0.2651 -1.05941,-0.2665 -2.6504,-1.8575 -1.59099,-1.5898 -2.12247,-1.5898 -2.91796,-1.5898 -0.7955,0 -1.06055,0.7949 -1.06055,0.7949 0,0 0.53136,1.5909 -0.5293,1.0606 -1.06066,-0.5304 -1.59225,-1.8564 -1.85742,-2.3868 -0.26516,-0.5303 -0.53067,-1.856 -1.32617,-1.0605 -0.79549,0.7955 0.79687,3.9785 0.79687,3.9785 0,0 1.8565,2.1211 1.32617,2.1211 -0.53033,0 -1.06146,2.1211 -1.59179,2.1211 -0.53033,0 -1.85686,-0.5311 -2.65235,-1.5918 -0.7955,-1.0607 -0.26461,-2.1201 -0.79492,-2.6504 -0.53035,-0.5303 -0.79481,-1.5912 -1.85547,-2.3867 -1.06066,-0.7955 -2.12109,0.5292 -2.12109,1.5898 0,1.0607 2.12006,2.6527 2.65039,3.9786 0.53033,1.3258 3.18314,2.3861 2.91797,3.1816 -0.26516,0.7955 2.12017,2.1205 1.58984,2.916 -0.53033,0.7955 -1.85547,1.8574 -1.85547,1.8574 0,0 0.52988,1.8564 -0.26562,2.3868 -0.79549,0.5303 -0.79435,1.3243 -1.58984,0.2636 -0.7955,-1.0606 -0.53022,-4.2425 -1.06055,-5.5683 -0.53033,-1.3259 -2.12202,-2.1217 -2.65234,-1.3262 -0.53034,0.7955 -0.79481,1.3262 -1.85547,1.3262 -1.06066,0 -2.38672,-0.795 -2.38672,-0.795 0,0 -0.26654,1.5903 -0.79688,1.8555 -0.53031,0.2652 -1.06054,0.5302 -1.06054,1.0606 0,0.5303 2.12259,-0.2653 1.85742,1.0605 -0.26516,1.3258 -4.24414,2.6523 -4.24414,2.6524 0,0 0.53068,2.6528 1.32617,2.9179 0.7955,0.2652 1.32561,0.2652 2.12109,0 0.79551,-0.2651 0.7964,1.06 0.53125,1.8555 -0.26518,0.7955 -2.38672,3.4473 -2.38672,3.4473 0,0 -0.53021,-1.5918 -1.06054,-1.5918 -0.53033,0 -1.32514,0.2665 -1.85547,0.7968 -0.53033,0.5304 -1.8565,0.5301 -1.32617,2.1211 0.53033,1.591 2.65039,2.6504 2.65039,2.6504 0,0 1.1e-4,2.1216 -1.06055,2.3867 -1.06066,0.2652 -1.85605,0.7954 -1.06055,1.0606 0.79549,0.2651 2.65131,-1.0607 3.18164,0 0.32075,0.6415 0.4421,1.4711 0.25782,1.9726 l 3.89648,2.7129 17.76563,16.4395 -0.26368,1.5918 3.44727,2.1211 1.85547,-0.5313 1.32617,-7.1582 4.24219,-3.9785 5.30273,-1.8555 1.5918,1.8555 h 1.85547 l 1.06054,-1.5918 2.1211,0.5313 1.5918,2.3867 h 2.91601 l 1.5918,5.3027 2.65234,-2.1211 -0.53125,-5.3027 3.18164,-4.7735 12.72852,13.2579 0.26562,2.1211 5.03711,3.9785 13.25781,12.1972 -5.0371,5.834 -7.16016,-5.039 -4.77344,5.5683 -3.71094,1.3262 -5.30468,2.918 -3.97657,-3.4473 0.26563,-3.1836 -5.03906,-2.1211 v 2.6523 l 1.06054,0.795 0.26563,3.1816 -3.18164,1.8574 v 2.1211 l 1.58984,1.0606 -1.58984,2.6523 -2.91797,-1.8574 -1.58984,0.7969 6.89453,7.1582 2.12109,0.7968 1.58984,-2.3867 6.09961,-1.8574 2.1211,4.5078 v 9.5469 l 8.48633,6.8945 v 12.4629 14.8477 l 5.0371,12.9941 -0.97265,3.6231 7.6914,18.2968 5.56836,5.0391 h 1.85547 l 4.24219,5.5684 12.72852,1.0605 6.36328,2.1211 4.77343,3.4473 5.30274,3.4472 9.28125,10.0762 7.68945,11.666 -4.24219,3.4473 -1.85546,-0.7949 -2.1211,1.0605 v 2.918 l 4.24219,-1.3262 5.30273,6.0977 6.09961,-2.6504 7.31836,7.5547 21.87696,-10.8086 30.96875,7.7812 -4.28125,-4.0937 1.875,-13.0625 2.78125,-5.9688 -0.9375,-9.6875 1.5,-1.3125 -1.5,-2.7812 6.4375,-2.0938 -3.15625,-23.4687 14.75,-17.125 1.3125,-3.4375 17.84375,-7.3125 -9.8125,-12.4688 -15.90625,-24.125 -23.8125,-19.1562 -6,-8.25 -5.8125,-15.3125 -1.875,-2.875 -10.25,-28.25 -16.3125,-6.1875 -4.3125,-4.6875 -3,-15.375 -5.0625,-2.4375 -5.6875,-12.4688 -2.9375,-6.0937 -0.78125,-19.875 -9.8125,-6.0938 z m -140.97461,32.9609 c -0.66291,0.2652 -1.19244,0.3979 -0.66211,1.1934 0.53033,0.7955 1.58984,1.4593 1.58984,0.5313 0,-0.9281 -0.26482,-1.5921 -0.92773,-1.7247 z m 43.71484,1.3829 c -0.1582,-0.044 -0.33398,0.016 -0.52148,0.25 -0.75,0.9375 -1.125,1.6875 -1.125,2.625 0,0.9375 1.125,2.25 1.5,2.625 0.375,0.375 1.125,0.75 2.0625,0.9375 0.9375,0.1875 2.625,-0.5625 1.6875,-1.3125 -0.9375,-0.75 -2.4375,-1.125 -2.625,-1.6875 -0.1875,-0.5625 0.1875,-0.9375 0.1875,-1.3125 v -0.5625 l -0.375,-0.375 c 0,0 -0.31641,-1.0557 -0.79102,-1.1875 z m -48.65625,1.4707 c -0.0622,0.01 -0.0957,0.065 -0.0957,0.1972 0,0.5304 0.52999,0.529 0.92773,1.4571 0.39775,0.928 0.66303,1.9897 1.19336,1.7246 0.53033,-0.2652 1.3264,-0.2646 1.45898,-0.795 0.13258,-0.5303 -0.26562,-0.9296 -0.26562,-0.9296 -0.53033,-0.1326 -1.19278,-0.53 -1.98828,-0.9278 -0.59662,-0.2983 -1.04402,-0.7455 -1.23047,-0.7265 z m 59.81641,1.4746 c -0.1533,0 -0.29515,0.038 -0.42774,0.1367 -0.53033,0.3977 -1.19358,1.0597 -1.32617,1.7226 -0.13258,0.663 2.12305,1.9883 2.12305,1.9883 0,0 0.13201,-0.6613 0.79492,-1.3242 0.66291,-0.6629 1.72277,-0.9289 0.66211,-1.5918 -0.79549,-0.4972 -1.36628,-0.9196 -1.82617,-0.9316 z m -60.5918,2.8359 c -0.72949,-0.035 -1.43359,0.1406 -1.71484,0.8438 -0.375,0.9375 -0.1875,2.25 0.75,2.4375 0.9375,0.1875 1.5,-0.5625 1.875,-0.9375 0.375,-0.375 0.75,-0.75 0.75,-1.125 0,-0.375 -0.9375,-1.125 -0.9375,-1.125 -0.23438,-0.047 -0.47949,-0.082 -0.72266,-0.094 z m 2.4668,6.0762 c -1.11884,-0.023 -2.03068,0.3292 -1.69922,0.9922 0.53033,1.0606 1.3257,1.3256 1.06054,2.1211 -0.26517,0.7955 -0.52929,2.1205 -0.52929,2.916 0,0.7955 1.06054,1.8554 1.06054,1.8554 0,0 -0.0837,0.4406 -0.006,0.8653 l 0.21289,0.4902 c 0.0818,0.101 0.18072,0.1892 0.32226,0.2363 0.7955,0.2652 2.38672,-0.5312 2.38672,-0.5312 0,0 1.32606,2.918 2.38672,2.918 1.06066,0 3.97851,-6e-4 3.97851,0.7949 0,0.7955 -0.53021,2.1221 -1.06054,1.5918 -0.53033,-0.5303 -1.06147,-0.796 -1.5918,-0.2656 -0.53029,0.5303 -0.5293,2.121 -0.5293,2.1211 0,0 2.12018,0.7958 1.58985,1.3261 -0.53033,0.5304 -0.26459,1.5918 -0.79492,1.5918 -0.53033,0 -0.26505,0.529 -1.06055,-0.7969 -0.79549,-1.3259 -0.79676,-2.1216 -1.66992,-1.4199 -0.87316,0.7018 -0.45267,1.4209 -0.1875,1.9512 0.26516,0.5303 1.32582,1.3247 0,1.5898 -0.12595,0.025 -0.2235,0.043 -0.33985,0.066 l 1.28907,1.7286 0.375,3.75 -1.6875,1.5 -0.32618,1.3007 c 0.15236,-0.021 0.29715,0.012 0.42578,0.1407 0.53034,0.5303 1.59077,2.6513 2.1211,3.1816 0.26823,0.2682 0.94284,1.6186 1.61328,2.9941 l 0.85352,0.2579 0.75,1.875 1.74414,-0.6973 c 0.0251,-0.063 0.0428,-0.1208 0.0762,-0.1875 0.53033,-1.0607 0.53136,-1.8564 -0.5293,-2.3867 -1.06066,-0.5304 -1.5918,0 -1.5918,-1.5899 0,-1.591 0.53125,-3.7123 0.53125,-4.5078 0,-0.7955 0.53033,-3.1815 0,-4.2422 -0.53033,-1.0606 -0.53182,-2.123 0.26368,-2.123 h 2.91796 3.44727 c 0,0 0.7955,-2.1211 0,-2.1211 -0.79549,0 -2.12109,0.5314 -2.12109,-0.5293 0,-1.0607 0.26459,-2.3867 0.79492,-2.3867 0.53033,0 2.12213,0.5304 1.5918,-1.0606 -0.53033,-1.591 -1.59227,-0.7952 -1.85743,-2.1211 -0.26517,-1.3258 0.79688,-1.5918 0.79688,-1.5918 0,0 0.53022,1.0606 1.06055,1.0606 0.53029,0 1.58997,-1.5912 0.52929,-2.3867 -1.06064,-0.7955 -0.79526,-1.3262 -2.12109,-1.3262 -1.32582,0 -1.5903,0.2662 -1.85547,-0.5293 0,0 1.06009,-2.1205 0.79492,-2.916 -0.26516,-0.7955 -2.12201,-1.0625 -2.65234,-1.0625 -0.53033,0 0.53147,-1.856 -1.58985,-2.1211 -2.12132,-0.2652 -2.38615,9e-4 -3.18164,0.5312 -0.7955,0.5304 -2.12248,1.8556 -2.91796,0.795 -0.7955,-1.0607 0.53044,-2.3862 -1.06055,-3.1817 -0.59662,-0.2983 -1.34237,-0.4471 -2.01367,-0.4609 z m 18.83007,19.0176 c -0.12012,-0.012 -0.26171,0.047 -0.44921,0.1875 -0.75,0.5625 0,0.75 -0.5625,1.6875 -0.5625,0.9375 -1.6875,2.0625 -1.125,2.4375 0.5625,0.375 1.3125,0.75 1.6875,0.1875 0.375,-0.5625 1.3125,-0.5625 1.6875,-1.125 0.375,-0.5625 0,-1.6875 0,-1.6875 -0.70313,-0.9844 -0.87794,-1.6525 -1.23829,-1.6875 z m -7.00585,3.7168 c -0.79551,0 -1.05906,0.5311 -1.32422,1.5918 -0.26517,1.0606 0.53033,5.8324 0,6.0976 -0.53033,0.2652 -0.53033,1.3271 0,1.8574 0.53033,0.5304 1.85443,2.1211 2.38476,2.1211 0.4295,0 1.02621,0.1793 1.24024,0.668 l 3.24218,-1.2969 c -0.36725,-0.6232 -0.65519,-1.1895 -0.5039,-1.4922 0.26517,-0.5303 1.58984,-1.5912 1.58984,-2.3867 0,-0.7955 -1.06055,-0.5311 -1.06055,-1.5918 0,-1.0606 0.79641,-1.8564 0.53125,-2.3867 -0.26517,-0.5303 -2.38615,-1.8544 -3.18164,-2.3848 -0.7955,-0.5303 -2.12248,-0.7968 -2.91796,-0.7968 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "pohjanmaan_hyvinvointialue",
    d: "m 550.91602,1723.2559 c -1.3125,0.75 -1.6875,0.5625 -1.875,1.5 -0.1875,0.9375 -0.5625,1.125 0,1.875 0.5625,0.75 1.6875,0.1875 2.0625,0 0.375,-0.1875 0.75,0.375 0.9375,-0.5625 0.1875,-0.9375 -1.125,-2.8125 -1.125,-2.8125 z m 0.0234,5.8828 c -0.53907,0.023 -0.96093,0.2109 -0.96093,0.6797 0,0.9375 0.9375,1.6875 0.9375,2.0625 0,0.375 1.125,1.6875 1.6875,0.75 0.5625,-0.9375 0.1875,-1.5 0.1875,-2.0625 0,-0.5625 -0.1875,-1.125 -0.1875,-1.125 -0.46875,-0.1875 -1.12501,-0.3287 -1.66407,-0.3047 z m -2.77343,2.3672 c -0.75,0.375 -0.1875,0.5625 -0.5625,1.5 -0.375,0.9375 -0.9375,0.375 -1.3125,1.125 -0.375,0.75 0.5625,2.25 1.5,1.6875 0.9375,-0.5625 0.5625,-1.125 0.9375,-1.6875 0.375,-0.5625 -0.5625,-2.625 -0.5625,-2.625 z m 3.99218,2.7656 c -0.58594,0 -1.14848,0.047 -1.24218,0.2344 -0.1875,0.375 0.75,1.125 0.9375,1.5 0.1875,0.375 0.5625,1.125 1.5,1.125 l 1.5,-1.875 c 0.75,-0.9375 -0.9375,-0.9375 -1.3125,-0.9375 -0.1875,0 -0.79689,-0.047 -1.38282,-0.047 z m -3.18164,2.6875 c -0.11133,0.02 -0.21684,0.125 -0.31054,0.3594 -0.375,0.9375 0.1875,1.875 -0.1875,2.0625 -0.375,0.1875 -0.9375,0.5625 -0.75,0.9375 0.1875,0.375 2.625,1.875 2.625,1.875 0.75,0 2.0625,0.1875 1.5,-0.75 -0.5625,-0.9375 0.1875,-2.0625 -0.375,-2.4375 -0.5625,-0.375 -1.125,-0.75 -1.5,-1.125 -0.28125,-0.2813 -0.66799,-0.9839 -1.00196,-0.9219 z m 9.57032,2.5293 c 0.0331,0.1802 0.10027,0.3513 0.21289,0.4902 z m -2.19336,0.2676 c -0.9375,0 -2.25,1.125 -1.6875,1.6875 0.5625,0.5625 2.25,0.375 2.625,0.5625 0.375,0.1875 0.9375,0.75 1.125,0.1875 0.1875,-0.5625 -0.5625,-0.9375 -0.5625,-0.9375 0,0 -0.5625,-1.5 -1.5,-1.5 z m -10.4375,2.25 c 0,0 -1.5,1.3125 -0.9375,2.0625 0.5625,0.75 1.3125,0.5625 1.5,0.1875 0.1875,-0.375 0.375,-0.5625 0.75,0 0.375,0.5625 0.5625,1.5 0.9375,0.75 0.375,-0.75 1.125,-1.6875 0,-2.25 -1.125,-0.5625 -2.25,-0.75 -2.25,-0.75 z m 6.69336,0.6679 c -0.27013,0.026 -0.41993,0.2255 -0.41993,0.7227 0,1.3258 0.79539,2.6513 1.06055,3.1816 0.26517,0.5304 1.59076,0.5313 2.12109,0.5313 0.53033,0 2.12121,0.7958 1.06055,1.3261 -1.06066,0.5304 -1.59122,1.3253 -2.38672,0.795 -0.79549,-0.5304 -0.53113,-1.3257 -1.5918,-1.0606 -1.06065,0.2652 -2.12109,0.2656 -2.12109,0.2656 0,0 -2.65177,-1.327 -3.44726,-1.8574 -0.7955,-0.5303 -2.6504,-1.5899 -2.65039,-0.5293 0,1.0607 0.26436,1.5914 -1.5918,1.3262 -1.85615,-0.2652 -3.44738,0.2636 -2.38672,1.3242 1.06066,1.0607 2.9175,0.5307 2.65234,1.3262 -0.26517,0.7955 -1.06043,1.856 -2.12109,1.0605 -1.06066,-0.7955 -1.06056,2.1211 -1.06055,2.1211 -10e-6,0 -0.26551,0.5317 -1.32617,0.7969 -1.06066,0.2652 -1.32674,1.5912 -0.53125,2.3867 0.7955,0.7955 0.79585,2.3867 1.32617,2.3867 0.53035,0 3.44727,0.7953 3.44727,2.1211 0,1.3259 1.06146,1.0597 1.5918,0.5293 0.53032,-0.5303 0.79492,-1.8554 0.79492,-1.8554 l 4.50781,-0.5313 c 0,0 1.06147,-0.5293 1.5918,-0.5293 0.53033,0 0.79492,1.5899 0.79492,1.5899 l 0.79492,1.0605 c 0,0 1.05998,-1.3252 1.85547,-0.7949 0.7955,0.5303 1.32755,2.3867 2.12305,2.3867 0.79549,0 2.38626,10e-5 2.12109,-1.0605 -0.26516,-1.0607 0.26367,-2.3868 0.26367,-2.3868 0,0 0.79584,0.795 1.32617,0.795 0.4017,0 0.95578,-0.6055 1.43164,-0.67 l 0.32618,-1.3007 1.6875,-1.5 -0.375,-3.75 -1.28907,-1.7286 c -1.10843,0.2271 -1.80494,0.3386 -2.04492,-0.8613 -0.26516,-1.3258 -0.79687,-2.3867 -0.79687,-3.4472 0,-1.0608 -0.0963,-2.4961 -1.08594,-2.9649 -0.98966,-0.4687 -0.50379,1.9053 -1.56445,1.375 -1.06066,-0.5303 -0.26644,-1.3271 -1.85743,-1.8574 -0.99437,-0.3315 -1.78027,-0.7667 -2.23046,-0.7227 z m -17.82422,5.4395 c -0.23401,-0.023 -0.4707,0.057 -0.68164,0.2676 -0.5625,0.5625 -0.9375,2.4375 -0.5625,2.8125 0.375,0.375 0,3 0,3 0.375,0 1.3125,1.875 1.875,0.5625 0.5625,-1.3125 0.5625,-3.5625 0.1875,-3.75 -0.375,-0.1875 0.5625,-1.3125 0.1875,-2.0625 -0.23438,-0.4688 -0.61585,-0.7921 -1.00586,-0.8301 z m -5.77344,4.2539 c -0.1055,-0.014 -0.1582,0.1 -0.1582,0.4512 0,0.9375 0,0.75 -0.75,1.125 -0.75,0.375 -1.3125,0.5625 -1.125,1.5 0.1875,0.9375 1.125,1.125 1.6875,2.0625 0.5625,0.9375 1.3125,1.125 1.6875,0.375 0.375,-0.75 0.75,-1.125 1.5,-0.9375 0.75,0.1875 2.4375,-0.5625 1.3125,-1.3125 -1.125,-0.75 -1.6875,-0.1875 -2.25,-0.75 -0.5625,-0.5625 -0.9375,-1.875 -0.9375,-1.875 -0.46875,-0.2344 -0.79102,-0.6147 -0.9668,-0.6387 z m 6.07031,4.5644 c -0.73828,0.1 -1.18945,1.043 -1.35351,1.6993 -0.1875,0.75 -0.9375,0.9375 -0.5625,2.0625 0.375,1.125 1.3125,2.625 1.3125,2.625 l 1.40625,4.5 c 0,0 1.40625,-0.5625 1.96875,-1.125 0.5625,-0.5625 1.5,-1.125 1.125,-1.6875 -0.375,-0.5625 -1.6875,-0.375 -2.25,-1.5 -0.1875,-0.375 -1.3125,-3.1875 -1.5,-3.9375 -0.1875,-0.75 1.125,-2.4375 0.1875,-2.625 -0.11719,-0.024 -0.22852,-0.026 -0.33399,-0.012 z m -7.51172,2.2149 c -0.12963,0.01 -0.26367,0.021 -0.40429,0.047 -1.125,0.1875 -1.5,-0.375 -1.5,0.9375 0,1.3125 1.875,3.9375 1.875,3.9375 -0.1875,0.9375 -0.375,1.6875 -1.125,2.25 -0.75,0.5625 -0.9375,2.0625 -0.9375,2.4375 0,0.375 -0.375,2.25 0.5625,2.25 0.9375,0 1.3125,1.125 1.875,1.125 0.5625,0 2.25,-0.1875 2.25,-1.5 0,-1.3125 0.375,-2.25 0.375,-3.1875 0,-0.9375 1.6875,-0.9375 2.25,-0.9375 0.5625,0 2.25,0.375 0.9375,-0.75 -1.3125,-1.125 -2.25,-1.125 -3.1875,-1.6875 -0.9375,-0.5625 -1.875,-1.5 -1.875,-1.875 0,-0.375 -0.5625,-1.6875 0.1875,-1.6875 0.75,0 1.6875,0 0.9375,-0.5625 -0.5625,-0.4219 -1.12499,-0.7381 -1.84571,-0.7911 -0.12011,-0.01 -0.24536,-0.012 -0.375,-0.01 z m 20.78321,2.1094 c 0,0 -2.0625,1.6875 -3.1875,2.25 -1.125,0.5625 -2.8125,0.375 -3.1875,1.125 -0.375,0.75 -0.375,4.3125 -1.6875,3.6562 -1.3125,-0.6562 -0.375,-1.4062 -0.9375,-1.2187 -0.5625,0.1875 -2.4375,1.875 -1.3125,3 1.125,1.125 1.875,2.4375 1.5,4.3125 -0.375,1.875 -0.75,2.625 0,3.375 0.75,0.75 3.75,2.25 4.875,3.375 1.125,1.125 0.75,1.875 0.375,2.0625 -0.375,0.1875 -0.1875,1.3125 0.1875,1.875 0.375,0.5625 1.125,2.0625 1.6875,2.0625 0.5625,0 1.125,0.9375 1.5,-0.5625 0.375,-1.5 1.125,-2.0625 0,-2.8125 -1.125,-0.75 -0.75,-1.875 0,-2.0625 0.75,-0.1875 2.625,0.1875 0.9375,-0.75 -1.6875,-0.9375 -2.45674,-0.4326 -2.25,-1.3125 0.20674,-0.88 2.625,0.1875 2.8125,-0.1875 0.1875,-0.375 0.75,-1.125 0.5625,-2.25 -0.1875,-1.125 0.375,-1.5 -0.75,-1.875 -1.125,-0.375 -0.375,-1.5 0,-1.3125 0.375,0.1875 1.6875,0.1875 1.875,0.75 0.1875,0.5625 -0.5625,1.5 0,2.0625 0.5625,0.5625 1.3125,1.125 1.5,0.375 0.1875,-0.75 0.75,-2.625 0.9375,-3.75 0.1875,-1.125 0.75,-1.875 1.125,-2.8125 0.375,-0.9375 0.75,-3 0.75,-3 0,0 0.9375,-1.3125 0.75,-1.6875 -0.1875,-0.375 -0.1875,-1.5 -1.3125,-1.125 -1.125,0.375 -1.5,1.3125 -2.25,1.125 -0.75,-0.1875 -1.125,-0.75 -0.75,-1.3125 0.375,-0.5625 1.125,-0.9375 0,-2.0625 -1.125,-1.125 -3.75,-1.3125 -3.75,-1.3125 z m -25.875,1.1875 c -0.9375,0.5625 -1.3125,1.5 -0.9375,2.0625 0.375,0.5625 0.5625,2.4375 0.1875,2.8125 -0.375,0.375 -0.75,1.6875 -0.75,1.6875 0,0 -1.125,2.625 0.1875,2.25 1.3125,-0.375 1.6875,-2.0625 1.875,-2.4375 0.1875,-0.375 0.9375,-0.1875 0.9375,-1.3125 0,-1.125 -0.9375,-1.6875 -0.375,-2.625 0.5625,-0.9375 1.3125,-1.3125 0.5625,-1.6875 -0.75,-0.375 -1.6875,-0.75 -1.6875,-0.75 z m 56.67382,1.6113 c -0.11599,0.01 -0.18164,0.092 -0.18164,0.291 0,0.7955 0.79549,2.1196 0,2.3848 -0.7955,0.2651 -1.59076,0.2657 -2.12109,-0.795 -0.22775,-0.4554 -0.54585,-0.9547 -0.82227,-1.4238 l -3.24218,1.2969 c 0.0503,0.1147 0.0859,0.2413 0.0859,0.3926 0,0.7955 -1.32617,1.3261 -1.32617,1.3261 0,0 1.2e-4,2.1202 -1.06054,1.5899 -0.99396,-0.497 -1.51065,-1.0002 -1.13672,-1.9336 l -1.74414,0.6973 -0.75,-1.875 L 566,1765.748 c 0.45376,0.931 0.85395,1.7461 1.17578,2.3672 0.14282,0.2757 0.31202,0.6175 0.39258,0.7383 0.53033,0.7955 2.12167,1.5893 1.32617,2.3848 -0.79549,0.7955 -1.85592,1.3267 -2.12109,0.5312 -0.26517,-0.7955 -0.53068,-2.1212 -1.32617,-1.0605 -0.7955,1.0606 -3.6e-4,1.8555 -1.32618,1.8555 -1.32583,0 -1.32513,-0.2643 -1.85547,0.5312 -0.53033,0.7955 -2.91796,2.9169 -2.91796,3.4473 0,0.5303 1.06146,1.8564 1.59179,2.3867 0.53033,0.5303 2.65131,1.0605 3.18164,1.0605 0.53033,0 1.85685,-1.0611 2.65235,-0.2656 0.79549,0.7955 1.32478,1.3256 0.52929,2.1211 -0.7955,0.7955 -0.79526,1.0611 -2.12109,0.2656 -1.32582,-0.7955 -1.85547,-1.3263 -1.85547,-0.2656 0,1.0607 -5.8e-4,1.8569 0.79492,2.6523 0.79549,0.7955 -0.26609,0.7949 -0.53125,1.8555 -0.26517,1.0607 0.53125,1.5918 0.53125,1.5918 0,0 0.53033,1.0595 0,1.5899 -0.20141,0.2014 -0.40723,0.3838 -0.62304,0.5273 -0.35245,0.2343 -0.73904,0.3328 -1.23243,0 -0.7955,-0.5303 -1.59179,1.0605 -1.59179,1.0605 0,0 -1.05997,0.796 -1.85547,0.2657 -0.79549,-0.5304 -0.53182,-1.5927 0.26367,-2.1231 0.7955,-0.5303 1.59249,-1.8559 -0.26367,-2.1211 -1.85615,-0.2651 -2.38661,-0.5293 -3.44727,-0.5293 v 0 c -1.06066,0 -1.59236,1.3252 -0.79687,1.8555 0.7955,0.5303 1.32617,1.5918 1.32617,1.5918 0,0 -0.79492,0.7958 -0.79492,1.3262 0,0.5303 0.53114,2.6513 1.5918,3.1816 1.06066,0.5303 1.85604,2.1205 1.06054,2.916 -0.79549,0.7955 0.79492,4.2422 0.79492,4.2422 0,0 0.26529,3.4474 -1.06054,2.3867 -1.32582,-1.0606 -2.1211,-2.3851 -2.1211,-3.7109 0,-0.6963 -0.66072,-2.2649 -1.43945,-3.6797 -0.70408,-1.2792 -1.50418,-2.4337 -2.00781,-2.6855 -1.06066,-0.5304 -1.06044,-1.0595 -2.1211,-1.5899 -1.06066,-0.5303 -1.59179,0.5293 -1.59179,0.5293 l 1.32617,3.9785 c 0,0 -0.26597,2.651 -1.5918,1.8555 -1.32582,-0.7955 -0.79492,-3.7123 -0.79492,-4.5078 0,-0.7955 0.79596,-4.5083 0.26563,-4.7734 -0.53033,-0.2652 -0.53114,-0.7959 -1.5918,-1.3262 -1.06066,-0.5303 -1.85547,-1.5899 -1.85547,-1.5899 0,0 -8.1e-4,-1.8563 -1.5918,-2.3867 -1.59099,-0.5303 -1.85491,-1.3267 -2.65039,-0.5312 -0.79551,0.7955 -1.32617,2.122 -1.32617,2.6523 0,0.5303 1.59145,2.9179 0.26563,3.9785 -1.32583,1.0607 -1.32606,1.8546 -2.38672,1.3242 -1.06066,-0.5302 -0.79538,-3.1806 -1.06055,-3.7109 -0.26516,-0.5303 -0.26562,-1.0605 -0.26563,-1.0605 0,0 -0.26504,-1.3272 -1.06054,-0.7969 -0.79549,0.5303 -1.06055,1.0615 -1.06055,1.5918 0,0.5303 -0.26506,1.0605 -1.06055,1.0605 -0.7955,0 -1.06054,0.5306 -1.06054,-2.1211 0,-2.6516 -0.26574,-2.1224 0.79492,-2.9179 1.06066,-0.7955 1.32583,-1.3256 0,-2.1211 -1.16009,-0.6961 -1.91403,-1.5948 -2.61719,-1.6309 -0.10045,-0.01 -0.1994,0.01 -0.29883,0.041 -0.7955,0.2652 -0.53125,1.5907 -0.53125,3.1817 0,1.591 1.06021,2.9169 -0.26562,3.4472 -1.32582,0.5304 -1.58984,1.8555 -1.58985,1.8555 0,0 -0.26665,1.8559 0.26368,2.1211 0.53033,0.2652 0.53033,1.5908 0,2.1211 -0.5303,0.5303 -0.26413,-0.53 -0.5293,1.3262 -0.26516,1.8561 -0.26551,3.4469 -1.32617,2.1211 -1.06066,-1.3259 -1.32606,-3.1817 -2.38672,-3.1817 -1.06066,0 -2.65086,0.5307 -2.91602,1.3262 -0.26517,0.7955 -0.53067,2.3857 -1.32617,2.916 -0.79549,0.5303 -3.44726,3.1836 -3.44726,3.1836 0,0 1.8565,2.3852 1.32617,2.6504 0,0 -1.38281,0.3848 -1.57031,1.6973 -0.1875,1.3125 1.875,3 1.5,3.375 -0.10728,0.1072 -0.31842,0.1507 -0.57032,0.1836 -0.62866,0.082 -1.57287,0.084 -2.24218,0.7539 -0.9375,0.9375 0.5625,1.875 -1.125,2.0625 -1.6875,0.1875 -2.25,-0.1875 -3.375,0.75 -1.125,0.9375 -0.9375,0.75 -2.625,0 -1.6875,-0.75 -2.25,-0.9375 -2.4375,0 -0.1875,0.9375 1.3125,2.25 0.5625,2.4375 -0.75,0.1875 -1.5,0.9375 -1.5,0.9375 0,0 0.75,1.5 1.875,0.75 1.125,-0.75 1.3125,-1.125 2.0625,-1.125 0.75,0 0.5625,1.125 0.5625,1.125 0,0 -1.125,2.25 0.5625,2.625 1.6875,0.375 3.75,-2.0625 3.75,-2.625 0,-0.5625 -0.1875,-2.4375 1.6875,-2.625 1.875,-0.1875 2.8125,1.3125 2.0625,2.4375 -0.75,1.125 -2.25,2.4375 -2.625,2.8125 -0.375,0.375 0.1875,2.8125 -0.9375,2.8125 -1.125,0 -2.0625,-0.75 -2.8125,0.5625 -0.75,1.3125 -1.3125,3 -1.125,3.375 0.1875,0.375 1.3125,0.5625 1.5,0.9375 0.1875,0.375 -0.5625,1.875 -0.5625,1.875 0,0 1.6875,0.9375 1.3125,1.875 -0.375,0.9375 -3.375,5.625 -4.125,7.125 -0.75,1.5 -1.125,3 -1.5,4.6875 -0.375,1.6875 1.125,3.75 0.5625,5.25 -0.5625,1.5 -1.3125,2.625 -1.6875,1.6875 -0.375,-0.9375 -0.5625,-2.0625 -0.5625,-3 0,-0.9375 -0.375,-2.625 -0.9375,-1.875 -0.5625,0.75 -0.5625,2.4375 -0.5625,3.1875 0,0.75 -0.9375,1.5 -1.3125,0.9375 -0.375,-0.5625 0.75,-1.3125 -0.375,-2.625 -1.125,-1.3125 -2.0625,-1.125 -1.6875,-1.875 0.375,-0.75 1.875,-1.3125 2.0625,-2.25 0.1875,-0.9375 -0.9375,-0.9375 -1.6875,-1.3125 -0.75,-0.375 0.5625,-0.9375 -0.5625,-1.6875 -1.125,-0.75 -1.6875,0.375 -2.0625,0.375 -0.375,0 -2.25,-0.375 -2.4375,-0.9375 -0.1875,-0.5625 0.375,-1.5 0.9375,-1.5 0.5625,0 2.625,0.375 2.8125,-1.125 0.1875,-1.5 -1.125,-6.5625 -2.0625,-6.9375 -0.9375,-0.375 -1.5,0.1875 -2.25,-0.1875 -0.75,-0.375 -0.75,-1.6875 -0.375,-2.0625 0.375,-0.375 1.3125,0.1875 1.6875,0.375 0.375,0.1875 1.125,0.1875 1.6875,-1.125 0.5625,-1.3125 3.75,-5.25 2.625,-6 -1.125,-0.75 -1.6875,-0.9375 -2.625,-0.75 -0.9375,0.1875 -0.5625,1.125 -1.875,-0.1875 -1.3125,-1.3125 -2.0625,-2.0625 -2.4375,-2.625 -0.375,-0.5625 -1.125,0 -1.3125,1.3125 -0.1875,1.3125 0.9375,1.6875 1.3125,1.6875 0.375,0 1.6875,1.3125 0.75,2.0625 -0.9375,0.75 -2.0625,1.125 -2.0625,1.6875 0,0.5625 0.5625,0.5625 0.375,1.6875 -0.1875,1.125 -2.0625,1.5 -2.0625,2.0625 0,0.5625 0.375,0.5625 -0.375,0.75 -0.75,0.1875 -1.5,1.125 -1.125,1.5 0.375,0.375 -2.0625,3.5625 -2.625,4.125 -0.5625,0.5625 -1.125,1.875 -0.375,2.0625 0.75,0.1875 1.875,0 1.125,1.5 -0.75,1.5 0,3.75 0.9375,4.875 0.9375,1.125 3,1.125 3.1875,2.0625 0.1875,0.9375 -0.5625,2.0625 0.5625,3.1875 1.125,1.125 5.4375,7.6875 6.5625,8.4375 1.125,0.75 1.6875,0.75 1.875,1.3125 0.1875,0.5625 0,2.0625 -0.5625,2.4375 -0.5625,0.375 -1.125,-1.875 -2.625,-2.25 -1.5,-0.375 -1.3125,-0.9375 -1.5,-1.875 -0.1875,-0.9375 -0.375,-2.625 -1.3125,-2.625 -0.9375,0 -1.3125,0.9375 -1.3125,1.3125 0,0.375 -0.9375,-0.75 -0.9375,-1.6875 0,-0.9375 -0.75,-3.1875 -1.5,-3.9375 -0.75,-0.75 -1.875,-0.1875 -2.0625,-0.9375 -0.1875,-0.75 -0.5625,-2.25 -1.125,-2.4375 -0.5625,-0.1875 -1.3125,-0.1875 -2.4375,0 -1.125,0.1875 -1.3125,-0.1875 -1.875,0.5625 -0.5625,0.75 -1.3125,1.125 -1.875,0.75 -0.5625,-0.375 0,-1.5 -1.3125,-1.3125 -1.3125,0.1875 -3.5625,0 -4.3125,0.375 -0.75,0.375 -1.6875,3 -1.6875,3 0,0 1.5,0.75 1.5,1.125 0,0.375 -1.125,1.125 -1.125,1.6875 0,0.5625 0.375,2.0625 0.9375,2.8125 0.5625,0.75 2.25,2.625 2.25,3 0,0.375 -0.1875,1.875 -0.1875,2.25 0,0.375 1.125,1.125 1.6875,1.5 0.5625,0.375 1.125,1.6875 1.125,1.6875 0,0 1.3125,2.4375 2.0625,2.4375 0.75,0 2.25,0 2.625,0.75 0.375,0.75 0.1875,3.375 -0.1875,3.5625 -0.375,0.1875 -1.3125,1.3125 -0.75,1.6875 0.5625,0.375 3.375,3.375 4.3125,3.1875 0.9375,-0.1875 2.8125,0 3,0.9375 0.1875,0.9375 1.3125,5.0625 1.6875,5.625 0.32388,0.4858 2.18019,4.0394 2.80273,5.7265 0.0983,0.2663 0.17171,0.4951 0.19727,0.6485 0.1875,1.125 0.9375,3.375 -0.5625,3.5625 -1.5,0.1875 -2.4375,0.75 -2.8125,0.9375 -0.375,0.1875 -1.6875,0 -1.6875,0.5625 0,0.5625 2.25,4.6875 2.25,6.5625 0,1.875 -0.9375,2.25 -2.625,2.0625 -1.6875,-0.1875 -3.75,0 -3.75,-1.5 0,-1.5 -1.125,-2.8125 -2.4375,-3.9375 -1.3125,-1.125 -2.0625,-1.6875 -2.625,-0.9375 -0.5625,0.75 1.3125,0.9375 -1.5,2.4375 -2.8125,1.5 -2.625,2.4375 -2.625,3 0,0.5625 -3,3.9375 -3.375,4.6875 -0.375,0.75 1.5,1.875 1.5,2.625 0,0.75 0.375,2.0625 -1.125,2.25 -1.5,0.1875 -1.3125,-1.3125 -3.1875,-1.875 -1.875,-0.5625 -3.375,-0.1875 -3.9375,1.6875 -0.5625,1.875 0,3.5625 0.1875,4.5 0.1875,0.9375 0.5625,1.875 -0.75,1.125 -1.3125,-0.75 -1.6875,-3 -2.0625,-3.1875 -0.375,-0.1875 -2.25,0.5625 -2.625,0.9375 -0.375,0.375 -5.8125,2.8125 -6.1875,3.5625 -0.375,0.75 0.375,1.6875 -0.375,1.6875 -0.75,0 -2.8125,-1.1251 -1.6875,-2.0625 1.125,-0.9375 2.4375,-1.6875 2.625,-2.8125 0.1875,-1.125 0.1875,-3.375 -0.1875,-4.125 -0.375,-0.75 -0.5625,-1.6875 -1.6875,-1.125 -1.125,0.5625 -1.875,0.1875 -3.5625,1.5 -1.6875,1.3125 -2.625,1.6875 -3.1875,2.25 -0.5625,0.5625 -1.6875,1.125 -1.3125,2.25 0.375,1.125 1.3125,1.3125 2.0625,1.875 0.75,0.5624 0.1875,1.125 -0.1875,2.0625 -0.375,0.9375 0.1875,1.875 0.5625,2.625 0.30385,0.6077 -0.009,2.4456 -0.73633,2.8222 -0.17039,0.088 -0.36272,0.097 -0.57617,-0.01 -1.125,-0.5625 -1.3125,-2.0625 -2.625,-2.4375 -1.3125,-0.375 -2.25,0.375 -3,1.3125 -0.75,0.9375 -1.125,2.25 -1.125,3.375 0,1.125 -0.5625,2.8125 0.375,3.1875 0.9375,0.375 1.6875,-0.75 2.0625,0 0.375,0.75 0,2.625 0.5625,3.75 0.5625,1.125 -0.5625,3.5625 -1.875,2.0625 -1.3125,-1.5 -1.3125,-2.625 -2.4375,-3.5625 -1.125,-0.9375 -2.0625,-0.5625 -2.0625,-1.6875 0,-1.125 -0.75,-1.6875 -0.9375,-2.4375 -0.1875,-0.75 0.1875,-1.5 1.125,-1.125 0.9375,0.375 0.9375,1.875 1.125,0.375 0.1875,-1.5 1.6875,-4.875 0.75,-5.625 -0.9375,-0.75 -2.25,-1.125 -2.0625,-1.875 0.1875,-0.75 1.5,-2.25 2.4375,-2.0625 0.17301,0.035 0.33703,0.094 0.49609,0.1621 0.70285,0.3013 1.26061,0.8792 1.56641,1.3379 0.375,0.5625 1.125,1.3125 1.875,1.125 0.75,-0.1875 3.1875,-1.125 3,-1.6875 -0.1875,-0.5625 0.1875,-2.625 -1.3125,-3 -1.5,-0.375 -2.0625,-0.75 -1.875,-1.3125 0.1875,-0.5625 1.3125,-1.3125 1.875,-1.875 0.5625,-0.5625 0.9375,-0.5625 0.9375,-1.3125 0,-0.75 1.3125,-1.3125 -0.5625,-2.25 -1.875,-0.9375 -2.8125,-0.75 -3,-1.125 -0.1875,-0.375 0.1875,-1.5 -0.75,-2.0625 -0.58594,-0.3516 -1.17139,-0.777 -1.57422,-0.7715 -0.2417,0 -0.41797,0.1621 -0.48828,0.584 -0.1875,1.125 -0.5625,1.3125 -0.1875,2.0625 0.21552,0.431 0.12096,0.9047 0.002,1.2461 -0.0881,0.2525 -0.18945,0.4414 -0.18945,0.4414 0,0 0.1875,-0.75 -0.9375,-1.5 -1.125,-0.75 -1.875,-1.5 -2.0625,-0.5625 -0.1875,0.9375 -0.9375,2.4375 -1.5,2.625 -0.5625,0.1875 -1.875,-0.9375 -1.5,-1.3125 0.375,-0.375 1.3125,-1.6875 1.6875,-2.0625 0.375,-0.375 1.5,-3.375 0.9375,-3.75 -0.5625,-0.375 -0.9375,-2.0625 -2.4375,-1.6875 -1.5,0.375 -0.5625,0.75 -1.875,0.9375 -1.3125,0.1875 -1.875,-0.375 -2.25,0.75 -0.375,1.125 1.125,1.6875 0.1875,2.625 -0.9375,0.9375 -1.5,1.6875 -2.4375,0.75 -0.9375,-0.9375 -0.75,-2.25 -2.625,-1.3125 -1.875,0.9375 -2.8125,2.0625 -3.375,1.5 -0.5625,-0.5625 -0.375,-2.4375 -1.5,-2.25 -1.125,0.1875 -1.125,-0.375 -0.75,-0.75 0.375,-0.375 0.5625,-0.375 1.125,-0.9375 0.5625,-0.5625 1.125,-1.875 0,-1.5 -1.125,0.375 -1.5,1.125 -2.0625,1.5 -0.5625,0.375 -1.3125,0.75 -0.9375,1.125 0.375,0.375 0.9375,1.125 0.375,1.3125 -0.5625,0.1875 -1.5,0.5625 -1.3125,0.9375 0.1875,0.375 0.5625,0.375 1.125,0.5625 0.5625,0.1875 1.3125,0.75 0.9375,1.125 -0.375,0.375 -0.9375,0.75 -2.0625,0.5625 -1.125,-0.1875 -0.9375,0.75 -1.5,1.125 -0.5625,0.375 -0.5625,-0.9375 -1.3125,-1.125 -0.75,-0.1875 -0.75,0.1875 -1.5,0.9375 -0.75,0.75 -0.5625,0.9375 -0.5625,2.625 0,1.6875 2.4375,3 1.875,3.75 -0.5625,0.75 -1.5,2.8124 -2.0625,1.875 -0.5625,-0.9375 0.9375,-1.5 -0.9375,-2.8125 -1.875,-1.3125 -2.625,-2.4375 -3.375,-2.8125 -0.75,-0.375 -2.0625,0 -2.4375,0.5625 -0.375,0.5625 -0.375,3.75 -1.3125,4.3125 -0.9375,0.5625 -1.875,1.4999 -2.8125,-0.1875 -0.9375,-1.6875 -0.1875,-2.8125 -2.25,-2.625 -2.0625,0.1875 -3,0 -3.5625,-0.9375 -0.5625,-0.9375 -2.25,-1.6875 -2.0625,-2.8125 0.1875,-1.125 0.75,-2.25 -0.1875,-2.625 -0.9375,-0.375 -2.0625,-1.125 -1.5,-1.6875 0.5625,-0.5625 0.9375,-1.125 0.9375,-1.5 0,-0.375 -0.1875,-2.8125 -0.1875,-3.375 0,-0.5625 -0.75,-1.3125 -0.75,-1.6875 0,-0.375 0.9375,-1.125 1.3125,-1.875 0.32812,-0.6563 0.22522,-2.0313 -0.4336,-2.1133 -0.0941,-0.012 -0.19921,-2e-4 -0.3164,0.051 -0.9375,0.375 -1.5,1.5 -1.875,2.25 -0.375,0.75 -2.25,1.5 -2.625,1.875 -0.375,0.375 -1.3125,1.3125 -1.125,1.875 0.1875,0.5625 1.5,1.125 1.125,1.6875 -0.375,0.5625 -0.75,1.6875 -0.75,1.6875 0,0 1.6875,1.125 1.6875,1.875 0,0.75 -1.125,1.5 -1.5,1.875 -0.375,0.375 -1.3125,0.75 -1.3125,0.75 0,0 -2.57032,-1.7646 -2.57032,0.092 0,1.8561 -0.52929,5.5692 -0.52929,6.0996 0,0.5303 -1.06032,3.4471 1.32617,4.5078 2.38648,1.0606 3.71243,2.1205 3.44726,2.916 -0.26516,0.7969 -3.5e-4,1.5924 -1.32617,0.7969 -1.32583,-0.7955 -2.3866,-2.1217 -3.44726,-1.3262 -1.06067,0.7954 0.47462,3.0391 0.0996,3.2266 -0.375,0.1875 -0.75,0.1875 -1.5,0.1875 -0.75,0 -1.6875,-0.1875 -1.5,0.5625 0.1875,0.75 1.3125,0.9375 1.6875,0.9375 0.20497,0 0.56198,0.2778 0.79687,0.5625 0.19485,0.236 0.31066,0.4774 0.14063,0.5625 -0.375,0.1875 -1.125,0.375 -1.125,1.125 0,0.75 -0.1875,0.9375 0.1875,1.6875 0.375,0.75 0.9375,1.875 1.5,1.5 0.5625,-0.375 0.9375,-1.875 0.75,-2.625 -0.1875,-0.75 -0.1875,-1.3125 0.375,-0.9375 0.5625,0.375 0.75,1.3125 0.75,1.875 0,0.5625 -0.5625,1.125 -0.75,1.6875 -0.1875,0.5625 -0.5625,0.375 -0.375,1.6875 0.1875,1.3125 2.8125,3.1875 2.25,4.3125 -0.5625,1.125 -0.9375,2.4375 -0.375,3 0.5625,0.5625 0.9375,1.3125 1.6875,1.125 0.75,-0.1875 1.6875,-0.9375 1.6875,-0.9375 l 1.125,-0.375 c 0,0 0.9375,0.9375 0.5625,1.3125 -0.375,0.375 -1.6875,0.9375 -1.6875,0.9375 0,0 -0.75,1.6875 -0.5625,2.4375 0.1875,0.75 1.125,1.5 1.875,0.9375 0.75,-0.5625 1.125,-0.75 1.5,-1.5 0.375,-0.75 0.375,-1.5 1.125,-1.3125 0.75,0.1875 1.125,2.0625 0.1875,2.4375 -0.9375,0.375 -2.625,1.3125 -2.8125,1.875 -0.1875,0.5625 -0.375,1.875 0,2.625 0.375,0.75 2.0625,2.25 2.0625,2.25 h 1.875 c 0.375,0 0.9375,0.1875 0.75,0.5625 -0.1875,0.375 -0.375,0.5625 -0.1875,1.125 0.1875,0.5625 1.875,0.75 1.875,0.75 0,0 0,0.375 -0.1875,1.125 -0.1875,0.75 -1.125,0.75 0,1.3125 1.125,0.5625 2.8125,-0.1875 3,0.375 0.1875,0.5625 -0.5625,1.3125 0.1875,2.0625 0.75,0.75 2.0625,1.5 0.9375,2.0625 -0.0256,0.013 -0.0523,0.033 -0.0781,0.047 -1.10763,0.5981 -2.38926,2.1903 -3.67187,1.6407 -1.3125,-0.5625 -2.0625,-1.6875 -3,-2.0625 -0.64811,-0.2593 -1.1004,-0.5226 -1.32813,-0.8438 -0.10168,-0.1434 -0.17187,-0.2951 -0.17187,-0.4687 0,-0.5625 0.375,-0.5625 0.1875,-1.3125 -0.1875,-0.75 -1.125,-1.125 -1.5,-0.75 -0.375,0.375 0.9375,1.125 -0.375,1.5 -1.3125,0.375 -2.25,0 -2.25,-1.125 0,-1.125 0.375,-2.25 -0.5625,-2.625 -0.9375,-0.375 -0.1875,-2.4375 -0.5625,-2.8125 -0.375,-0.375 -1.3125,-0.9375 -1.5,-0.5625 -0.1875,0.375 -0.5625,0.9375 -0.9375,0.1875 -0.28125,-0.5625 -1.08985,-0.9141 -1.79297,-0.8965 -0.23438,0.01 -0.45703,0.053 -0.64453,0.1465 -0.75,0.375 -3.9375,1.3125 -3.75,1.875 0.1875,0.5625 1.5,3 1.3125,3.5625 -0.1875,0.5625 -1.3125,1.3125 -1.5,0.5625 -0.1875,-0.75 -1.125,-1.6875 -1.125,-0.9375 0,0.75 -0.375,2.0625 -1.125,1.125 -0.75,-0.9375 -0.75,-1.125 -0.5625,-1.875 0.1875,-0.75 -0.5625,-0.9375 -0.5625,-0.9375 0,0 -2.4375,1.125 -2.625,1.5 -0.1875,0.375 -0.1875,-0.1875 -0.5625,1.875 -0.375,2.0625 2.0625,4.3125 2.8125,5.25 0.75,0.9375 2.25,2.8125 2.25,3.9375 0,1.125 -0.375,2.4375 -0.9375,2.4375 -0.5625,0 -1.875,-0.5625 -1.875,-2.0625 0,-1.5 1.3125,-2.25 0.1875,-3.1875 -1.125,-0.9375 -1.3125,-1.5 -1.875,-1.3125 -0.5625,0.1875 -0.5625,1.5 -0.5625,2.0625 0,0.5625 -0.375,1.5 -0.75,1.3125 -0.375,-0.1875 -1.3125,-0.75 -1.3125,0 0,0.75 -0.375,0.9375 0.375,1.3125 0.75,0.375 1.3125,-0.5625 1.3125,0.375 0,0.9375 -0.1875,1.3125 0.1875,1.6875 0.375,0.375 3.1875,-0.1875 3.375,1.6875 0.0693,0.6932 -0.0153,1.1535 -0.17774,1.4707 -0.2769,0.5406 -0.78023,0.6611 -1.13476,0.7793 -0.5625,0.1875 -1.3125,-1.125 -2.0625,1.5 -0.75,2.625 0.5625,5.25 0.9375,5.8125 0.375,0.5625 1.3125,2.25 0.375,2.0625 -0.9375,-0.1875 -2.4375,-0.75 -3,-0.375 -0.5625,0.375 -3.5625,2.0625 -4.3125,3.1875 -0.75,1.125 -1.5,3.1875 -1.5,4.875 0,1.6875 0.5625,3.1875 0,3.5625 0,0 -2.57377,1.9339 -2.3086,3.2597 0.26516,1.3258 1.06021,2.3857 -0.26562,2.916 -1.32582,0.5303 -1.32618,2.6524 -1.32618,2.6524 0,0 1.85662,3.712 0.26563,3.1816 -1.59099,-0.5303 -3.44635,-2.1205 -2.91602,-2.916 0.53033,-0.7955 0.79493,-2.6518 0.79493,-3.4473 0,-0.7955 -0.7963,-3.1831 -1.5918,-2.9179 -0.79549,0.2651 -1.32422,1.5912 -1.32422,2.3867 0,0.7955 -1.32617,3.1816 -1.32617,3.1816 0,0 1.59075,2.3876 2.12109,2.918 0.53028,0.5303 1.85513,2.3867 0.5293,2.3867 -1.32582,0 -2.65028,-0.5302 -3.71094,-1.0605 -0.56697,-0.2835 -1.43018,-0.4186 -2.11719,-0.6016 -0.59821,-0.1594 -1.06445,-0.3544 -1.06445,-0.7246 0,-0.7955 1.1e-4,-1.3265 -1.06055,-2.6523 -0.92808,-1.1601 -2.46436,-1.9136 -3.18945,-1.9063 -0.10358,0 -0.19152,0.018 -0.25781,0.051 -0.53033,0.2652 -2.65326,-0.2662 -3.18359,0.5293 -0.53033,0.7955 -2.12076,0.5311 -0.79493,1.5918 1.32583,1.0606 2.3858,1.5908 1.85547,2.1211 -0.53033,0.5303 -1.58984,0.7957 -1.58984,1.3262 0,0.5301 0.2647,0.2646 -0.26563,0.7949 -0.53033,0.5303 -1.85547,1.3261 -1.85547,1.3261 0,0 -0.79492,6.8935 -0.79492,7.4239 -10e-6,0.5303 -1.06135,3.7134 -2.65234,3.9785 -1.59099,0.2652 -2.91797,1.0605 -2.91797,1.0605 0,0 1.32721,3.7129 0.79687,3.7129 -0.53032,0 -1.85627,0.2643 -3.44726,-0.5312 -1.59099,-0.7955 -0.26551,-3.1817 -1.32617,-3.1817 -1.06066,0 -2.91602,1.5899 -2.91602,1.5899 0,0 -1.59226,-0.5303 -1.85742,0 -0.26517,0.5303 0.26619,2.6527 -0.5293,2.9179 -0.7955,0.2652 -1.59225,-0.5303 -1.85742,0 -0.26516,0.5303 0.26609,6.6284 0.53125,7.4239 0.26517,0.7955 1.06055,3.1815 1.06055,4.2422 0,1.0606 -0.53136,2.122 0.52929,2.6523 1.06067,0.5303 1.06239,10e-4 2.12305,-0.5293 1.06066,-0.5303 2.1196,-1.3262 2.38477,-0.2656 0.26516,1.0607 5.8e-4,1.3256 -0.79492,2.1211 -0.79549,0.7955 10e-4,2.6507 -0.5293,3.9765 -0.53033,1.3258 -2.91694,2.122 -3.44727,2.6524 -0.53033,0.5303 -0.79538,3.4471 -1.06054,4.5078 -0.26517,1.0606 0.26435,0.7954 -1.5918,1.0605 -1.85616,0.2652 -1.32503,1.5909 -2.91602,1.0606 -1.59099,-0.5303 -0.79676,-2.1211 -1.85742,-2.1211 -0.97439,0 -2.39338,3.1275 -2.20703,4.2539 0.0165,0.1 0.0428,0.1892 0.0859,0.2539 0.53033,0.7955 2.12156,0.2645 2.38672,0.7949 0.26517,0.5303 0.79606,0.7959 -0.79492,2.3867 -1.591,1.5912 -1.85686,3.9782 -2.65235,7.1602 -0.7955,3.182 -0.52986,3.7113 0.26563,5.0371 0.7955,1.3259 0.52929,2.918 0.52929,2.918 0,0 -1.85443,-0.5304 -2.38476,0 -0.53034,0.5303 0.26412,2.1201 0.52929,2.6504 0.26516,0.5303 -0.26528,2.3871 1.06055,2.6523 1.32582,0.2651 1.85592,-0.5301 2.12109,-2.1211 0.26516,-1.5909 0.7963,-2.1219 1.5918,-3.7129 0.79549,-1.591 1.85639,-3.1819 2.38672,-4.5078 0.53033,-1.3258 1.85547,-1.8548 1.85547,-0.2636 0,1.5907 -1.06055,3.4471 -1.06055,4.5078 0,1.0606 0.53022,2.1195 1.06055,2.3847 0.53033,0.2651 2.38672,-0.7949 2.38672,-0.7949 0,0 2.38615,-2.3853 3.18164,-1.5898 0.7955,0.7955 1.59088,1.0594 1.06055,1.5898 -0.53033,0.5303 -1.59135,1.5912 -1.32618,2.3867 0.26516,0.7955 0.7963,1.5913 1.5918,1.3262 0.79549,-0.2652 2.65142,-6e-4 2.12109,0.7949 -0.53033,0.7955 -1.3256,0.5303 -2.12109,1.0606 -0.7955,0.5304 -1.06043,4.2427 -2.12109,4.5078 -1.06066,0.2652 -2.91797,1.326 -2.91797,1.3262 0,0 -2.11959,1.3255 -2.38477,3.1816 -0.26516,1.8562 -1.0616,3.7133 -0.53125,3.9785 0.53031,0.2652 1.3256,1.3244 2.1211,1.5899 0.79549,0.265 0.79584,1.061 1.32617,1.3261 0.53033,0.2652 1.85697,-0.2657 1.59179,0.7949 -0.26516,1.0607 -1.32651,2.9181 -2.65234,1.8575 -1.32582,-1.0607 -2.91795,-2.6515 -2.91797,-2.1211 0,0.5303 1.32686,2.1207 -0.52929,5.3027 -1.85616,3.1819 -2.91602,8.4844 -2.91602,8.4844 0,0 -1.59272,-1.3252 -2.12305,-0.7949 -0.53033,0.5304 -1.05917,1.3265 -0.26367,2.6523 0.79549,1.3258 1.59123,2.3857 2.38672,2.916 0.7955,0.5303 2.38477,1.3258 2.38477,0 0,-1.3258 -1.1e-4,-2.3872 1.06054,-2.6523 1.06068,-0.2652 1.59134,-0.7946 1.32617,0.5312 -0.26516,1.3258 -1.855,2.1205 -1.58984,2.916 0.26517,0.7955 1.85639,3.713 2.38672,2.6524 0.53033,-1.0607 2.65039,-7.6895 2.65039,-7.6895 0,0 1.85742,-1.5918 1.85742,-0.5312 0,1.0607 -1.06193,2.3865 -1.85742,4.5078 -0.7955,2.1214 -4.50826,9.2816 -4.77344,10.6074 -0.26517,1.3259 -2.6505,2.6518 -1.58984,3.4473 1.06066,0.7955 2.38614,1.8565 3.18164,1.3262 0.79549,-0.5303 -0.26585,2e-4 1.85547,-2.1211 2.12132,-2.1213 3.71381,-3.7134 4.24414,-3.9786 0.53033,-0.2651 2.3858,-1.0601 1.85547,0.2657 -0.53033,1.3258 -1.32617,1.5912 -1.32617,2.3867 0,0.7955 0.7955,1.0608 0,2.3867 -0.79549,1.3258 -2.6504,3.9774 -2.6504,4.5078 0,0.5303 -1.06169,1.3247 0.5293,1.5899 1.59099,0.2651 2.12063,1.3261 1.85547,2.3867 -0.26467,1.0607 -0.52883,1.5912 -0.26367,2.3867 0.26517,0.7955 1.32562,1.5914 2.12109,1.3262 0.79552,-0.2651 1.85536,-0.2659 2.91602,-2.6524 1.06066,-2.3865 2.12201,-4.2422 2.65234,-4.2422 0.53033,0 0.79492,1.8555 0.79492,1.8555 0,0 -2.91601,5.5693 -2.91601,6.0996 0,0.5303 1.85639,0.7959 2.38672,1.3262 0.53033,0.5304 0.79492,1.8545 0.79492,2.3848 0,0.5303 -1.85547,0.5311 -1.85547,1.5918 0,1.0607 -0.002,3.1815 0.26367,4.2421 0.26516,1.0607 2.65235,-0.2644 2.65235,-1.8554 0,-1.591 8e-4,-3.4468 1.59179,-4.2422 1.59097,-0.7955 3.18061,-1.0611 3.71094,-0.2656 0.53033,0.7955 0.52987,2.3861 -0.26562,3.1816 -0.7955,0.7955 -1.06055,1.3265 -1.06055,2.6523 0,1.3258 -0.79492,2.1211 -0.79492,2.1211 0,0 -0.79447,3.7112 -0.5293,5.0371 0.26516,1.3258 -1.59273,1.3276 -2.12305,2.1231 -0.53035,0.7955 -1.05951,1.5904 -1.58984,0.7949 -0.53033,-0.7955 -0.79492,-2.6523 -0.79492,-2.6523 0,0 -0.26505,-1.5906 -1.06055,0.2656 -0.79549,1.8562 -1.0625,2.9174 -1.0625,3.7129 0,0.7955 -1.85466,0.7948 -0.26367,1.8555 1.10049,0.7336 2.18786,0.4605 2.76172,0.5683 0.25577,0.048 0.41992,0.1652 0.41992,0.4922 0,1.0607 -1.0602,2.916 0.26562,2.916 1.32583,0 2.12006,-2.9159 2.65039,-3.9765 0.53033,-1.0607 1.5918,-2.1208 1.5918,-0.795 0,1.3258 -0.26505,3.7109 -1.06055,4.7715 -0.79549,1.0607 -1.59227,0.2659 -1.85742,2.6524 -0.26518,2.3865 -1.06054,5.8339 -1.06054,5.8339 h -1.85547 c 0,0 -0.79492,0.7963 -0.79493,1.5918 0,0.7955 0.26413,1.5893 0.5293,2.3848 0.26516,0.7955 1.06193,0.7959 1.85742,0.2656 0.7955,-0.5304 1.32561,-4e-4 2.1211,-0.2656 0.7955,-0.2652 1.32617,7e-4 1.32617,-1.8555 0,-1.8561 2.1196,-3.7117 2.38477,-5.3027 0.26515,-1.5909 3.1837,-2.3869 2.12304,-0.2656 -1.06066,2.1213 -1.32756,7.6908 -2.12304,9.5469 -0.79551,1.8562 -2.65051,3.1806 -1.58985,3.7109 1.06067,0.5304 2.1211,-2e-4 2.12109,1.0605 0,1.0607 -0.79503,2.6524 0.26563,1.5918 1.06066,-1.0607 1.85593,-2.1216 2.12109,-1.3261 0.26517,0.7955 -1.85695,4.2435 -1.59179,5.039 0.26517,0.7955 1.28047,0.6703 2.04492,-0.75 0.45266,-0.841 1.24793,-1.6957 2.12109,-3.2734 0.52937,-0.9566 0.87361,0.5751 0.0781,2.166 -0.79549,1.591 -3.71278,5.3037 -4.77344,4.7734 -1.06066,-0.5303 -1.85685,-1.857 -2.65234,-0.5312 -0.7955,1.3258 -0.5293,1.5917 -0.5293,2.6523 0,1.0607 -2.38672,2.9161 -2.38672,2.9161 v 3.1835 c 0,1.591 -0.53171,2.6518 -0.79687,3.4473 -0.26517,0.7955 9.2e-4,1.5898 0.53125,2.6504 0.53033,1.0607 1.06077,2.3863 -1.06055,2.1211 -2.12132,-0.2651 -2.91752,-0.5301 -2.65234,-2.1211 0.26516,-1.591 1.3272,-1.5902 0.79687,-2.916 -0.53033,-1.3258 -1.59226,-3.1818 -1.85742,-2.1211 -0.26517,1.0606 0.26619,1.8549 -0.5293,2.6504 0,0 -2.10351,-0.9531 -2.47851,0.1719 -0.375,1.125 -0.75,3 0,3.75 0.75,0.75 1.5,3.75 1.5,4.875 0,1.125 -1.125,10.5 -1.125,12.375 0,1.875 0.375,2.625 -0.375,2.25 -0.75,-0.375 -1.875,-0.75 -1.875,0.375 0,1.125 0.75,3.375 0.75,4.5 0,0.1246 0.0122,0.1826 0.0254,0.2226 0.16034,-0.191 0.0546,0.1662 0,0 -0.15283,0.182 -0.54865,0.8733 -1.52539,3.1524 -2.25,5.25 -2.25,12.375 -3.375,12.75 -1.125,0.375 -3.375,1.5 -1.125,1.875 2.25,0.375 4.125,-1.125 5.25,-2.25 1.125,-1.125 3.375,-1.125 3.375,-1.125 0,0 -0.375,1.5 -1.125,1.875 -0.75,0.375 0.75,1.875 0.75,1.875 0,0 0.75,2.625 -0.75,2.25 -1.5,-0.375 -2.25,-2.25 -2.625,-1.125 -0.375,1.125 0,2.625 0,3.375 0,0.75 -1.875,1.875 -1.125,3 0.35194,0.5279 1.03315,1.0473 1.6582,1.4589 l 4.5918,-1.2089 10.03125,-12.4375 0.79687,-1.5899 12.72656,-2.6523 12.91016,3.5 2.41016,0.055 -1.875,-6.375 3.75,-5.25 -3.375,-11.625 3,-3 v -10.875 l 5.625,4.5 3,-2.25 1.5,-6 -4.875,-6.75 6,-7.875 6.75,-0.375 -2.625,-4.5 v -3 l 1.5,-1.5 -2.25,-2.625 -6.375,0.375 2.25,-16.875 -3.375,-1.125 0.375,-3.375 4.125,-1.5 -0.375,-4.5 -4.5,-4.5 -12,1.875 -0.75,-3.75 -3.75,-3.375 4.5,-2.625 1.875,-3.375 -2.25,-1.125 1.875,-3.375 -0.375,-7.5 10.875,-28.875 -1.5,-0.75 -0.75,-13.125 5.25,-1.5 3,-3 0.375,-3.375 1.875,-2.25 9,-5.625 h 1.875 l 4.125,-4.125 v -1.5 l 3.375,-3.375 -5.375,-6.875 -1.125,-12.9375 1.125,-14.8125 6.1875,-7.875 v -3.1875 l 1.125,-0.375 6.375,5.4375 0.5625,6.5625 1.875,3.1875 h 2.4375 l 10.3125,6.9375 2.4375,0.1875 1.875,3.375 7.6875,4.5 2.4375,-1.5 3.375,2.4375 1.5,0.1875 1.5,-1.875 8.73046,5.2734 11.93164,-10.8731 0.79688,-3.1816 -2.12109,-3.4473 -0.79688,-6.6289 -0.5293,-11.1367 -2.91796,-0.2656 -1.58985,-12.1973 -6.36523,-7.6894 v -2.6524 l -1.58985,-0.7949 3.18164,-3.9785 0.53125,-5.0371 -1.32617,-2.3867 1.58985,-4.2422 h 2.65234 l 2.38672,-3.1836 -0.26563,-1.5899 7.16016,-7.955 8.48438,3.1816 23.86523,-11.4023 17.62891,0.6875 3.375,-1.125 -0.375,-3.75 -3,-1.125 v -1.875 l 3.75,-0.375 v -5.625 l -2.25,-1.875 0.375,-1.875 -0.75,-2.25 v -3 l -1.875,-1.5 -6,3 4.125,-6.375 5.25,-2.25 -4.875,-10.125 -3,-0.375 -1.875,-4.5 4.875,-5.25 3.75,0.75 7.5,-3.75 -2.25,-6.375 13.125,-6.75 -1.875,-3.75 1.875,-1.125 10.5,5.625 4.875,-0.375 -0.375,-1.5 5.625,0.375 7.5,6.375 -0.375,-10.5 3.75,-0.375 v -2.625 h 2.625 l 1.125,6.375 3.75,-0.75 1.875,-2.25 3.75,1.875 2.25,4.5 10.125,-10.125 -0.375,-2.625 2.25,-1.5 8.25,-19.5 16.9375,-6.5625 3.375,4.875 2.4375,0.1875 7.875,4.3125 4.125,-0.375 2.8125,5.625 -1.71875,1.4433 8.58007,13.4082 8.89649,6.6778 0.97265,-3.6231 -5.0371,-12.9941 v -14.8477 -12.4629 l -8.48633,-6.8945 v -9.5469 l -2.1211,-4.5078 -6.09961,1.8574 -1.58984,2.3867 -2.12109,-0.7968 -6.89453,-7.1582 1.58984,-0.7969 2.91797,1.8574 1.58984,-2.6523 -1.58984,-1.0606 v -2.1211 l 3.18164,-1.8574 -0.26563,-3.1816 -1.06054,-0.795 V 1803.5 l 5.03906,2.1211 -0.26563,3.1836 3.97657,3.4473 5.30468,-2.918 3.71094,-1.3262 4.77344,-5.5683 7.16016,5.039 5.0371,-5.834 -13.25781,-12.1972 -5.03711,-3.9785 -0.26562,-2.1211 -12.72852,-13.2579 -3.18164,4.7735 0.53125,5.3027 -2.65234,2.1211 -1.5918,-5.3027 h -2.91601 l -1.5918,-2.3867 -2.1211,-0.5313 -1.06054,1.5918 h -1.85547 l -1.5918,-1.8555 -5.30273,1.8555 -4.24219,3.9785 -1.32617,7.1582 -1.85547,0.5313 -3.44727,-2.1211 0.26368,-1.5918 -17.76563,-16.4395 -3.89648,-2.7129 c -0.12041,0.3278 -0.36796,0.5189 -0.78711,0.4141 -0.7955,-0.1989 -1.5915,-0.8455 -1.93946,-0.8203 z m -44.21289,6.9492 c -0.20215,-0.01 -0.36723,0.065 -0.46093,0.252 -0.375,0.75 -1.3125,0 -1.5,1.125 -0.1875,1.125 -0.1875,2.25 0.5625,2.0625 0.75,-0.1875 1.3125,-2.8125 1.5,-1.875 0.1875,0.9375 -0.1875,1.5 0.75,1.5 0.9375,0 1.3125,0.5625 1.5,-0.375 0.1875,-0.9375 -0.375,-1.6875 -0.375,-1.6875 -0.42188,-0.2813 -1.37013,-0.984 -1.97657,-1.002 z m 19.39844,8.627 c -0.54883,0 -0.74428,0.01 -1.67187,0.75 -0.9375,0.75 -0.9375,1.875 -0.5625,2.4375 0.0457,0.069 0.13737,0.1752 0.20507,0.2656 0.48743,0.6506 1.50072,1.6825 2.98243,0.8594 0,-0.375 0.5625,-1.6875 1.125,-1.6875 0.5625,0 0.9375,-0.1875 1.125,-0.5625 0.1875,-0.375 1.3125,-1.5 0.375,-1.6875 -0.9375,-0.1875 -1.875,-0.375 -2.25,-0.1875 -0.375,0.1875 -0.75,-0.1875 -1.3125,-0.1875 z m -0.54687,12.1875 c -0.1875,0.375 -1.125,1.5 -0.5625,2.0625 0.5625,0.5625 0.9375,1.125 1.3125,1.875 0.375,0.75 0.9375,1.6875 1.125,0.5625 0.1875,-1.125 -0.375,-3.5625 -1.875,-4.5 z m -57.8379,12.8867 c -0.156,0.033 -0.2793,0.1914 -0.3496,0.6133 -0.1875,1.125 0.1875,1.875 -0.5625,2.25 -0.75,0.375 -1.3125,-0.75 -1.125,1.125 0.1875,1.875 1.6875,2.0625 2.0625,2.0625 0.375,0 2.4375,0.75 2.4375,0.75 0,0 -0.75,1.3125 -0.5625,1.6875 0.1875,0.375 0.5625,1.125 1.125,0.9375 0.5625,-0.1875 0.75,-2.25 1.5,-3.1875 0.75,-0.9375 1.6875,-1.3125 0.375,-2.25 -1.3125,-0.9375 -1.125,-1.125 -1.3125,-1.875 -0.1875,-0.75 0,-1.125 -0.75,-1.3125 -0.75,-0.1875 -1.875,-0.5625 -1.875,-0.5625 -0.35156,0 -0.70289,-0.2933 -0.9629,-0.2383 z m -0.0762,9.0137 c -0.0886,0 -0.17973,0.014 -0.27343,0.037 -0.75,0.1875 -0.375,0.75 0.1875,1.125 0.5625,0.375 -0.1875,1.125 0.5625,1.3125 0.75,0.1875 1.125,0.5625 1.5,0 0.375,-0.5625 -0.1875,-1.6875 -0.1875,-1.6875 -0.65625,-0.3282 -1.16871,-0.8002 -1.78907,-0.7871 z m 6.29297,3.3984 c -0.29443,0.011 -0.4961,0.1074 -0.5664,0.3887 -0.1875,0.75 0.5625,1.6875 0.5625,2.0625 0,0.375 -0.375,2.25 -0.375,2.25 l 0.5625,0.9375 c 0,0 -0.375,1.875 0,2.0625 0.375,0.1875 1.125,1.5 1.3125,1.875 0.1875,0.375 0.75,1.125 1.125,1.5 0.375,0.375 0.75,1.3125 1.3125,1.5 0.5625,0.1875 1.125,0.1875 0.5625,-1.5 -0.5625,-1.6875 0.1875,-2.25 -0.9375,-3.5625 -1.125,-1.3125 -1.5,-2.25 -1.125,-2.8125 0.375,-0.5625 1.5,-0.375 1.6875,-0.9375 0.1875,-0.5625 0.9375,-0.1875 0.1875,-1.3125 -0.75,-1.125 -2.25,-2.25 -2.25,-2.25 -0.82031,0 -1.56787,-0.2192 -2.0586,-0.2012 z m 0.5586,10.3262 c -0.1875,0.375 0.375,1.125 0,1.875 -0.375,0.75 -0.75,0.75 -0.75,2.25 0,1.5 0.1875,3.1875 0.75,3.9375 0.5625,0.75 1.125,0 1.125,-1.5 0,-1.5 1.125,-0.75 1.3125,-1.875 0.1875,-1.125 -1.125,-3.9375 -2.4375,-4.6875 z m -2.8125,9.4687 c -0.5625,0.094 -1.875,0.4688 -1.125,1.5938 0.75,1.125 1.875,1.6875 2.25,0.75 0.375,-0.9375 -0.1875,-2.2498 -1.125,-2.3438 z m -81.76368,7.6582 c -0.20761,0.018 -0.25982,0.1934 -0.0488,0.6856 0.5625,1.3125 2.25,2.25 1.5,2.8125 -0.75,0.5625 -1.5,1.125 -1.5,1.5 0,0.375 0,0.9375 0.75,1.125 0.75,0.1875 1.5,0.375 1.3125,1.125 -0.1875,0.75 -0.9375,0.75 -0.5625,1.6875 0.375,0.9375 1.875,1.125 2.8125,1.3125 0.9375,0.1875 2.0625,1.125 2.0625,0 0,-1.125 -1.125,-3 -0.5625,-3.375 0.5625,-0.375 1.125,0.5625 0.75,-0.75 -0.375,-1.3125 -1.5,-2.4375 -1.5,-2.4375 -0.1875,-2.25 -2.0625,-3 -3.1875,-3.1875 -0.70312,-0.1172 -1.48011,-0.5271 -1.82618,-0.4981 z m -91.15625,0.2012 v 0 c -0.37587,0.027 -0.59961,0.166 -0.70507,0.4825 -0.1875,0.5625 -0.75,1.125 0,2.4375 0.75,1.3125 0.5625,3 1.5,3 0.9375,0 1.3125,-0.75 1.875,-1.6875 0.5625,-0.9375 1.3125,-0.9375 1.5,-1.3125 0.1875,-0.375 0,-1.3125 0,-1.3125 -1.6875,-1.125 -1.875,-1.3125 -3,-1.5 -0.28125,-0.047 -0.52832,-0.082 -0.74219,-0.1 -0.1604,-0.02 -0.30245,-0.02 -0.42774,-0.01 z m 87.16993,0.4844 c -0.375,0.375 -0.375,1.6875 -1.125,1.6875 -0.75,0 -1.125,-0.375 -1.875,0.1875 -0.75,0.5625 -1.5,0.9375 -1.3125,1.6875 0.1875,0.75 1.5,0.5625 1.5,1.3125 0,0.75 0.375,0.9375 -0.1875,1.3125 -0.5625,0.375 -0.9375,0.9375 -0.375,1.125 0.5625,0.1875 0.75,0.9375 1.5,1.5 0.75,0.5625 1.125,1.875 1.875,0.75 0.75,-1.125 0.375,-2.25 0.5625,-3.1875 0.1875,-0.9375 1.5,-0.9375 1.125,-1.5 -0.375,-0.5625 -0.9375,-0.75 -1.125,-1.5 -0.1875,-0.75 0.375,-1.3125 0.5625,-1.875 0.1875,-0.5625 -0.1875,-1.5 -0.1875,-1.5 z m 49.75,0.8125 c -1.3125,0.1875 -2.0625,0.5625 -1.6875,1.3125 0.375,0.75 0.1875,1.125 0,1.5 -0.1875,0.375 -1.875,0.9375 -0.5625,1.5 1.3125,0.5625 1.5,0 2.25,-0.5625 0.75,-0.5625 1.6875,-0.9375 1.3125,-2.0625 -0.375,-1.125 -1.3125,-1.6875 -1.3125,-1.6875 z m -6.5625,8.3125 c -0.375,0 -1.6875,0.75 -1.875,1.3125 -0.1875,0.5625 0.75,2.25 1.125,2.0625 0.375,-0.1875 1.3125,-0.5625 2.0625,-0.375 0.75,0.1875 1.875,0.375 1.3125,-0.75 -0.5625,-1.125 -2.625,-2.25 -2.625,-2.25 z m -36.96875,1.291 c -0.0758,0.01 -0.14845,0.037 -0.21875,0.084 -0.5625,0.375 -0.9375,1.5 -0.9375,1.875 0,0.375 -0.9375,2.8125 -1.125,3.1875 -0.1875,0.375 -0.5625,1.5 -0.375,2.25 0.1875,0.75 0.9375,2.25 1.125,1.3125 0.1875,-0.9375 1.125,-4.125 1.5,-4.875 0.375,-0.75 2.0625,-1.125 1.875,-3 -0.65625,-0.1641 -1.31311,-0.903 -1.84375,-0.834 z m -69.92579,1.8652 c -0.94043,0.07 -2.27734,0.5625 -2.98046,0.8438 -0.9375,0.375 -1.3125,0 -2.625,0.5625 -1.3125,0.5625 -0.5625,2.25 -1.875,2.625 -1.3125,0.375 -2.0625,0.75 -1.875,1.125 0.1875,0.375 1.3125,0.75 0.5625,1.3125 -0.75,0.5625 -1.6875,1.3125 -0.75,1.6875 0.9375,0.375 3,0.75 3,0.75 l 2.25,-0.375 c 0,0 0,1.3125 1.3125,1.6875 1.3125,0.375 1.25,-0.375 1.1875,-0.875 -0.0625,-0.5 -0.8125,-1 -0.25,-1.9375 0.5625,-0.9375 1.875,-1.125 1.875,-1.6875 0,-0.5625 -0.5625,-1.125 -0.375,-1.5 0.1875,-0.375 0.9375,-0.1875 1.5,-1.125 0.5625,-0.9375 -0.1875,-3 -0.1875,-3 -0.1875,-0.094 -0.45606,-0.1176 -0.76954,-0.094 z m 50.97266,4.1738 c -0.46655,-0.049 -1.32812,0.2793 -1.32812,0.6075 0,0.375 1.5,0.375 1.875,1.3125 0.375,0.9375 0.375,0.9375 0.5625,2.25 0.1875,1.3125 3,1.5 3,0.5625 0,-0.9375 0.1875,-1.5 0.75,-1.6875 0.5625,-0.1875 0.9375,0.1875 0.5625,-0.75 -0.375,-0.9375 -1.5,-1.6875 -1.6875,-2.0625 -0.5625,-0.1875 -1.5,0.1875 -2.0625,0.375 -0.5625,0.1875 -1.125,-0.375 -1.5,-0.5625 -0.0469,-0.023 -0.10518,-0.035 -0.17188,-0.045 z m -42.32812,3.3496 c -0.60938,-0.023 -1.03125,0.07 -1.6875,0.4454 -1.3125,0.75 -1.5,2.4375 -2.8125,3 -1.3125,0.5625 -1.6875,1.6875 -2.25,0.75 -0.5625,-0.9375 -0.5625,-2.25 -1.5,-1.6875 -0.9375,0.5625 -2.4375,1.3125 -2.4375,1.875 0,0.5625 1.5,1.6875 0.75,2.4375 -0.75,0.75 -0.75,2.625 -1.3125,2.8125 -0.5625,0.1875 -2.0625,-0.5625 -1.875,0.375 0.1875,0.9375 1.3125,2.625 2.25,1.6875 0.9375,-0.9375 2.0625,-1.6875 2.625,-1.6875 0.5625,0 1.5,0.75 1.6875,1.6875 0.1875,0.9375 -0.1875,4.125 -0.1875,4.875 0,0.75 0.5625,2.0625 1.3125,2.0625 0.75,0 2.625,-1.125 2.625,-1.125 0,0 0.9375,-1.5 1.6875,-1.5 0.75,0 1.6875,0 2.0625,0.375 0.375,0.375 1.6875,0.9375 1.125,1.6875 -0.5625,0.75 -1.5,0.9375 -2.0625,1.5 -0.5625,0.5625 0.1875,1.125 0,1.6875 -0.1875,0.5625 -0.9375,1.6875 -0.75,2.0625 0.1875,0.375 0.5625,1.3125 1.125,1.125 0.5625,-0.1875 0.5625,-0.375 1.125,-0.5625 0.5625,-0.1875 1.6875,-0.75 2.0625,-0.9375 0.375,-0.1875 0.75,-0.75 0.75,-1.125 0,-0.375 -0.5625,-2.25 0,-2.625 0.5625,-0.375 3,-2.0625 3.1875,-2.625 0.1875,-0.5625 -0.75,-3.1875 -0.375,-4.125 0.375,-0.9375 2.8125,-3.5625 3.5625,-3.9375 0.75,-0.375 2.4375,-1.5 0.9375,-2.4375 -1.5,-0.9375 -1.5,-1.125 -1.125,-2.0625 0.375,-0.9375 -0.1875,-1.875 -0.1875,-1.875 -0.375,-0.1875 -0.5625,-1.3125 -1.875,-0.75 -1.3125,0.5625 -0.9375,1.3125 -2.0625,0.75 -1.125,-0.5625 -0.75,-1.6875 -3.5625,-1.875 -1.40625,-0.094 -2.20312,-0.2339 -2.8125,-0.2579 z m -27.9375,0.4454 c -0.375,0.375 -0.75,0.375 -2.0625,0.9375 -1.3125,0.5625 -2.0625,0.5625 -2.0625,1.5 0,0.9375 1.5,2.25 1.875,1.125 0.375,-1.125 0.1875,-1.125 1.125,-1.6875 0.9375,-0.5625 1.125,-1.875 1.125,-1.875 z m 114.8457,0.25 c -0.13476,-0.01 -0.252,0.062 -0.3457,0.25 -0.375,0.75 -0.1875,1.6875 -0.75,2.0625 -0.5625,0.375 -1.875,0.375 -1.875,0.9375 0,0.5625 0.75,1.3125 0,1.6875 -0.75,0.375 -3.1875,2.8125 -3.1875,2.8125 0,0 -0.375,0.75 -0.375,1.6875 0,0.9375 -1.6875,2.25 -1.6875,2.8125 0,0.5625 0.1875,2.25 -0.375,2.625 -0.5625,0.375 -0.75,0.5625 -0.9375,0.9375 -0.1875,0.375 -0.5625,1.6875 0.5625,1.875 1.125,0.1875 3.5625,-0.5625 4.5,-2.0625 0.9375,-1.5 0.5625,-1.5 1.5,-1.875 0.9375,-0.375 2.0625,-0.1875 1.875,-1.3125 -0.1875,-1.125 0.1875,-3.1875 0.5625,-3.75 0.375,-0.5625 0.1875,-0.75 0.9375,-0.75 0.75,0 1.3125,1.3125 2.0625,1.3125 h 1.875 c 0.375,0 0.9375,0.9375 0.9375,0.9375 0,0 -0.1875,1.6875 -0.75,1.6875 -0.5625,0 -1.3125,-1.3125 -1.6875,-0.375 -0.375,0.9375 -0.75,1.6875 -1.125,0.75 -0.375,-0.9375 -0.375,-1.6875 -0.9375,-1.5 -0.5625,0.1875 -0.5625,0.9375 -0.75,1.3125 -0.1875,0.375 -0.5625,1.875 -0.5625,1.875 0,0 0.75,0.375 0.9375,0.9375 0.1875,0.5625 -0.75,1.5 0.375,1.875 1.125,0.375 1.875,-0.5625 1.875,-0.5625 0,0 1.6875,-0.9375 2.25,-1.5 0.5625,-0.5625 1.875,-1.5 1.875,-2.625 0,-1.125 1.125,-1.875 1.6875,-2.0625 0.5625,-0.1875 1.3125,0 1.5,-0.75 0.1875,-0.75 0.75,-2.0625 -0.1875,-2.25 -0.9375,-0.1875 -1.6875,0 -0.9375,-0.5625 0.75,-0.5625 1.875,-0.5625 1.875,-1.125 0,-0.5625 -0.1875,-1.3125 -1.125,-1.6875 -0.9375,-0.375 -0.375,0.375 -1.5,-0.375 -1.125,-0.75 -1.6875,-1.5 -2.8125,-1.875 -1.125,-0.375 -1.125,-0.75 -1.5,-0.375 -0.375,0.375 -0.375,1.125 -0.375,1.6875 0,0.5625 -0.9375,1.6875 -1.3125,0.9375 -0.375,-0.75 0.1875,-1.875 -0.5625,-2.4375 -0.5625,-0.4219 -1.125,-1.1615 -1.5293,-1.1875 z m -100.2207,2.5625 c -0.75,0.375 -1.3125,2.4375 -2.25,1.6875 -0.9375,-0.75 -0.5625,-1.5 -1.5,-1.5 -0.9375,0 -1.875,-0.375 -2.0625,0.5625 -0.1875,0.9375 0.1875,1.6875 -0.75,2.25 -0.9375,0.5625 -1.875,2.25 -2.0625,3.1875 -0.1875,0.9375 -0.9375,3.1875 0.1875,3.375 1.125,0.1875 3,-0.5625 3.375,-0.5625 0.375,0 1.125,0.75 1.5,0.75 0.375,0 1.5,0.1875 1.125,-1.125 -0.375,-1.3125 -1.6875,-2.25 -1.125,-2.8125 0.5625,-0.5625 1.125,-1.5 1.6875,-1.5 0.5625,0 1.6875,-0.1875 2.0625,-0.75 0.375,-0.5625 1.3125,-1.5 1.125,-2.0625 -0.1875,-0.5625 -1.3125,-1.5 -1.3125,-1.5 z m 113.96093,3.5234 c -0.44532,0.023 -0.77343,0.1641 -0.77343,0.5391 0,0.75 0.9375,1.5 1.3125,1.6875 0.375,0.1875 0.9375,1.125 1.125,0.375 0.1875,-0.75 -0.1875,-2.0625 -0.1875,-2.0625 v -0.375 c -0.46875,-0.094 -1.03126,-0.1871 -1.47657,-0.1641 z m -53.39453,4.8633 c -0.53614,0.044 -0.67578,0.5351 -0.8164,1.2383 -0.1875,0.9375 -1.125,1.125 -1.125,2.0625 0,0.9375 0.375,2.0625 1.6875,2.4375 1.3125,0.375 1.875,-0.9375 0.9375,-1.125 -1.125,-0.5625 -0.75,-0.9375 -0.375,-1.3125 0.375,-0.375 1.5,-0.9375 0.9375,-1.6875 -0.5625,-0.75 0.5625,-1.125 -0.5625,-1.5 -0.28125,-0.093 -0.50489,-0.1283 -0.6836,-0.1133 z m -71.73828,0.3125 c -0.12597,0.021 -0.26562,0.1133 -0.45312,0.3008 -0.75,0.75 -1.5,2.4375 -1.5,2.8125 v 1.5 c 0,0 -0.75,-1.125 -1.3125,-0.75 -0.5625,0.375 -0.75,1.6875 -0.75,2.0625 0,0.375 -1.125,2.25 0,2.625 1.125,0.375 2.0625,-0.5625 2.8125,-0.5625 0.75,0 0.5625,0.9375 1.6875,0.9375 1.125,0 2.0625,-0.1875 2.625,-0.9375 0.5625,-0.75 1.125,-1.3125 0.9375,-2.4375 -0.1875,-1.125 0.9375,-1.3125 0.9375,-1.3125 0.1875,-0.5625 0.375,-1.5 -0.9375,-1.875 -1.3125,-0.375 -1.125,-0.1875 -2.4375,-1.125 -0.98438,-0.7032 -1.23145,-1.2993 -1.60938,-1.2383 z m 10.16992,2.1621 c -0.20217,0.011 -0.40429,0.1074 -0.68554,0.3887 -0.75,0.75 -0.1875,2.0625 -1.125,2.25 -0.9375,0.1875 -0.75,-0.1875 -1.875,1.125 -1.125,1.3125 -1.125,1.6875 -1.5,2.8125 -0.375,1.125 -0.9375,1.875 0.375,2.0625 1.3125,0.1875 2.25,-0.9375 2.625,-1.125 0.375,-0.1875 1.5,-0.375 1.5,0.375 0,0.75 0.1875,1.3125 -0.5625,1.6875 -0.75,0.375 0.1875,1.875 -1.3125,1.6875 -1.5,-0.1875 -1.875,-0.75 -2.0625,-1.125 -0.1875,-0.375 -0.375,-1.5 -0.9375,-1.3125 -0.5625,0.1875 -0.1875,1.3125 -1.125,1.3125 -0.9375,0 -0.9375,-0.1875 -2.0625,-0.1875 -1.125,0 -2.25,0.1875 -2.8125,0 -0.5625,-0.1875 -0.5625,-2.8125 -1.3125,-2.8125 -0.75,0 -1.5,0.9375 -2.0625,0.1875 -0.5625,-0.75 -1.125,-2.25 -1.5,-2.8125 -0.375,-0.5625 -2.4375,-1.125 -2.4375,-0.375 0,0.75 0.5625,2.4375 0.9375,2.8125 0.375,0.375 0.5625,1.3125 0.375,1.6875 -0.1875,0.375 -0.75,0.5625 0,1.3125 0.75,0.75 3.1875,1.875 3.5625,2.25 0.375,0.375 -2.8125,0 -2.8125,0.75 0,0.75 -0.5625,1.6875 -0.1875,2.0625 0.375,0.375 2.25,0 1.875,0.5625 -0.375,0.5625 -1.3125,2.4375 -0.9375,2.625 0.375,0.1875 2.4375,1.125 3,1.6875 0.5625,0.5625 1.3125,2.4375 1.3125,3.1875 0,0.75 1.6875,1.6875 0.75,2.25 -0.9375,0.5625 -1.6875,2.25 -1.6875,3 0,0.75 -1.3125,3.375 0.375,3.375 1.6875,0 2.0625,-0.1875 1.875,0.5625 -0.1875,0.75 -0.5625,3.375 -0.1875,3.5625 0.375,0.1875 1.5,1.3125 1.5,1.3125 l 2.4375,-0.5625 c 0,0 0.1875,1.875 0.5625,1.875 0.375,0 1.5,-0.75 1.3125,-1.6875 -0.1875,-0.9375 1.125,-1.6875 -0.375,-2.0625 -1.5,-0.375 -2.25,-0.75 -1.6875,-1.3125 0.5625,-0.5625 1.875,-0.9375 2.25,-0.1875 0.375,0.75 1.5,1.5 1.6875,2.25 0.1875,0.7499 -0.375,1.6875 0.1875,2.0625 0.5625,0.375 0.9375,2.25 0.1875,2.625 -0.75,0.375 -1.3125,0.375 -0.5625,1.125 0.75,0.75 0.9375,2.625 2.25,2.625 1.3125,0 2.8125,-0.9375 2.625,-0.1875 -0.1875,0.75 1.875,2.4375 1.875,2.4375 0,0 2.25,0.9375 3.1875,0.1875 0.9375,-0.75 1.5,-0.5625 2.0625,-0.5625 0.5625,0 -0.9375,-0.5625 -0.375,-1.3125 0.5625,-0.75 1.6875,-0.375 1.6875,-1.125 0,-0.75 0.375,-0.5625 -1.125,-1.3125 -1.5,-0.75 -2.0625,-0.375 -1.3125,-1.3125 0.75,-0.9375 3.9375,-4.3125 4.5,-4.5 0.5625,-0.1875 1.875,0 1.6875,-0.5625 -0.1875,-0.5625 -0.75,-1.5 -0.1875,-3 0.5625,-1.5 2.4375,-2.4375 3,-1.3125 0.5625,1.125 1.125,2.625 0.375,3.375 -0.75,0.75 -2.25,0.75 -1.6875,2.0625 0.5625,1.3125 0.75,2.0625 2.0625,1.5 1.3125,-0.5625 2.625,-1.125 2.625,-0.1875 0,0.9375 1.3125,1.875 1.3125,1.5 0,-0.375 -0.375,-1.6875 -0.5625,-2.625 -0.1875,-0.9375 0.75,-1.875 0.75,-1.875 0,0 1.125,1.875 1.3125,1.5 0.1875,-0.375 0.375,-1.5 0.9375,-1.6875 0.5625,-0.1875 1.125,-0.375 1.6875,-0.1875 0.5625,0.1875 0.9375,0.5625 1.3125,0.1875 0.375,-0.375 2.25,-1.5 1.125,-2.25 -1.125,-0.75 -1.875,0 -2.25,-1.6875 -0.375,-1.6875 0.1875,-3.75 0.1875,-3.75 0,0 0.75,-0.375 1.125,-1.3125 0.375,-0.9375 0.1875,-2.625 -0.5625,-3.75 -0.75,-1.125 -2.8125,-3.75 -2.8125,-3.75 0,0 1.125,-2.0625 0,-2.25 -1.125,-0.1875 -1.6875,0.375 -2.0625,-0.375 -0.375,-0.75 -0.75,-2.0625 -1.875,-2.4375 -1.125,-0.375 -1.875,-0.75 -2.25,-0.375 -0.375,0.375 0.1875,2.625 -0.1875,2.8125 -0.375,0.1875 -0.5625,0.375 -1.6875,0 -1.125,-0.375 -1.5,-0.9375 -2.25,0 -0.75,0.9375 -1.125,2.25 -1.875,2.4375 -0.75,0.1875 -3,0.75 -3.1875,0.1875 -0.1875,-0.5625 -1.125,-1.6875 -1.5,-2.25 -0.375,-0.5625 -1.6875,-0.375 -1.6875,0.375 0,0.75 -0.375,2.0625 0,2.625 0.375,0.5625 0.375,0.75 1.6875,1.125 1.3125,0.375 1.3125,0.75 1.875,0.375 0.5625,-0.375 1.875,-0.5625 1.875,-0.1875 0,0.375 -0.75,1.125 -0.75,1.5 0,0.375 0.75,0.75 0.9375,1.125 0.1875,0.375 -0.375,1.6875 -0.375,1.6875 0,0 1.125,0.75 1.125,1.5 0,0.75 -1.3125,2.625 -2.0625,1.3125 -0.75,-1.3125 -0.9375,-2.0625 -1.125,-3.375 -0.1875,-1.3125 -0.9375,-1.875 -1.6875,-2.4375 -0.75,-0.5625 -0.9375,-1.125 -1.3125,-0.375 -0.375,0.75 -0.9375,1.6875 -0.9375,2.0625 0,0.375 -1.5,2.25 -2.25,1.6875 -0.75,-0.5625 -1.3125,-0.375 -1.3125,-1.3125 0,-0.9375 1.875,-0.9375 0.375,-1.3125 -1.5,-0.375 -2.625,0 -2.625,-0.9375 0,-0.9375 -0.1875,-0.75 -0.5625,-1.125 -0.375,-0.375 -0.9375,-0.75 -1.6875,-0.75 -0.75,0 -1.5,-0.375 -1.3125,-1.3125 0.1875,-0.9375 1.125,-1.6875 1.6875,-0.9375 0.5625,0.75 0.75,1.5 1.3125,1.3125 0.5625,-0.1875 0.9375,0 0.9375,-0.9375 0,-0.9375 0,-3.1875 0.5625,-3.9375 0.5625,-0.75 1.875,-1.125 2.25,-2.25 0.375,-1.125 1.3125,-1.875 1.875,-1.875 0.5625,0 2.25,-0.5625 2.25,-0.5625 l -0.5625,-1.3125 c 0,0 0.9375,0 1.3125,-1.3125 0.375,-1.3125 -0.1875,-3 -0.9375,-3.375 -0.75,-0.375 -1.125,0 -1.3125,1.125 -0.1875,1.125 -0.375,2.4375 -1.5,2.625 -1.125,0.1875 -2.0625,-0.75 -1.875,-1.3125 0.1875,-0.5625 0.5625,-1.6875 0.9375,-1.6875 0.375,0 1.3125,0 1.3125,-1.125 0,-1.125 -0.5625,-1.875 -1.875,-2.625 -0.70312,0 -1.04006,-0.2192 -1.37696,-0.2012 z m 99.75196,1.4512 c -0.375,0 -0.75,1.5 -1.3125,1.875 -0.5625,0.375 -1.3125,0.1875 -0.9375,0.75 0.375,0.5625 0.9375,1.3125 1.6875,0.75 0.75,-0.5625 0.9375,-3.375 0.9375,-3.375 z m 28.50976,0.9277 c -0.0618,-0.01 -0.12696,-2e-4 -0.19726,0.01 -1.125,0.1875 -0.5625,2.25 -0.75,2.625 -0.1875,0.375 -1.5,0 -1.875,0.5625 -0.375,0.5625 -0.5625,2.625 -0.5625,4.3125 0,1.6875 -1.125,4.6875 -2.0625,3.9375 -0.9375,-0.75 -1.875,-1.6875 -1.3125,-2.4375 0.5625,-0.75 -0.5625,-1.3125 -0.9375,-1.6875 -0.375,-0.375 -0.375,-1.125 -0.9375,-0.9375 -0.5625,0.1875 -1.6875,0.9375 -1.5,1.3125 0.1875,0.375 0.9375,1.3125 0.375,1.5 -0.5625,0.1875 -2.0625,-0.75 -2.25,-1.125 -0.1875,-0.375 -1.875,0 -0.1875,-1.125 1.6875,-1.125 0.1875,-1.875 -0.375,-2.4375 -0.5625,-0.5628 -3.1875,-1.3125 -4.125,-1.3125 -0.9375,0 -2.0625,0.375 -2.0625,1.125 0,0.75 -0.1875,1.3125 -0.75,1.3125 -0.5625,0 -1.125,-0.375 -1.5,-0.75 -0.375,-0.375 -1.125,0.375 -0.9375,0.9375 0.1875,0.5625 0.9375,3 1.5,3.1875 0.5625,0.1875 0.5625,0.9375 0.75,2.25 0.1875,1.3125 0.9375,1.3125 0.9375,1.875 0,0.5625 -0.5625,1.875 -0.9375,1.875 -0.375,0 -0.75,0.375 -1.3125,0.375 -0.5625,0 -1.6875,0.1875 -1.6875,0.1875 l -0.5625,1.3125 c 0,0 2.0625,1.125 2.25,1.875 0.1875,0.75 -0.375,0.9375 -1.125,0.9375 -0.75,0 -1.3125,-0.1875 -1.875,0.75 -0.5625,0.9375 -0.1875,1.875 0.1875,1.6875 0.375,-0.1875 1.5,-1.125 1.875,-1.3125 0.375,-0.1875 0.75,0.5625 1.5,1.125 0.75,0.5625 2.0625,0.1875 2.0625,0.1875 0,0 2.0625,2.8125 2.625,2.8125 0.5625,0 2.8125,0.9375 2.8125,0.9375 0,0 1.125,0.9375 1.5,0.1875 0.375,-0.75 1.125,0 1.125,-0.9375 0,-0.9375 -0.1875,-3.75 -0.1875,-3.75 0,0 1.125,-0.375 0.1875,-1.5 -0.9375,-1.125 -1.3125,-1.6875 -2.0625,-1.6875 -0.75,0 -1.875,-0.5625 -1.875,-0.5625 l -1.125,-1.125 0.375,-0.9375 c 0,0 2.4375,0.9375 3,1.125 0.5625,0.1875 0.9375,0 1.3125,-0.1875 0.375,-0.1875 0.75,-1.5 1.3125,-0.5625 0.5625,0.9375 -0.375,1.875 -0.1875,2.25 0.1875,0.375 3,2.0625 3.375,2.25 0.375,0.1875 0.75,0 0.9375,-0.375 0.1875,-0.375 0.9375,-0.75 1.5,-0.75 0.5625,0 1.875,-0.1875 1.6875,-0.9375 -0.1875,-0.75 0.5625,-3 1.125,-4.3125 0.5625,-1.3125 0.9375,-2.0625 0.375,-3.375 -0.5625,-1.3125 -0.1875,-2.4375 0.1875,-3.5625 0.375,-1.125 1.125,-2.4375 1.125,-3.1875 0,-0.75 0.1875,-2.0625 0.1875,-2.0625 0,0 -7.7e-4,-1.8128 -0.92774,-1.8848 z m -67.94726,0.8418 c -0.14941,-0.021 -0.3125,0.027 -0.5,0.168 -0.75,0.5625 -1.5,0.5625 -0.75,1.6875 0.75,1.125 0.75,1.875 1.6875,3 0.9375,1.125 1.875,1.125 1.875,3 0,1.875 -0.1875,5.25 0.1875,5.625 0.375,0.375 1.6875,2.4375 2.8125,2.4375 1.125,0 1.6875,0.5625 1.6875,-0.375 0,-0.9375 0.9375,-1.3125 0.9375,-1.3125 0,0 0.1875,1.3125 1.3125,0.9375 1.125,-0.375 1.5,-1.3125 1.5,-2.0625 0,-0.75 -0.375,-2.625 -1.5,-2.625 -1.125,0 -1.3125,0 -0.9375,-0.1875 0.375,-0.1875 2.8125,-1.875 0.9375,-1.875 -1.875,0 -2.25,-0.75 -2.25,-0.75 l 2.625,-1.3125 c 0,0 0.75,-1.5 0.1875,-2.0625 -0.5625,-0.5625 -0.5625,-1.6875 -1.5,-0.9375 -0.9375,0.75 -1.5,1.5 -1.5,1.5 -1.5,-0.1875 -1.6875,-0.1875 -3,-0.1875 -1.3125,0 -2.0625,0.375 -2.25,-0.1875 -0.1875,-0.5625 0.1875,-0.9375 0.375,-1.3125 0.1875,-0.375 -0.1875,-1.125 -0.75,-1.875 -0.42188,-0.5625 -0.73926,-1.231 -1.1875,-1.293 z m 44.5,0.8555 -0.1875,0.375 c -0.5625,0 -2.25,0.75 -1.875,1.125 0.375,0.375 1.125,0.75 1.5,1.125 0.375,0.375 1.6875,0.375 1.6875,-0.5625 0,-0.9375 -1.125,-2.0625 -1.125,-2.0625 z m -47.4375,0.8125 c -2.0625,0.1875 -2.25,0.1875 -3,1.125 -0.75,0.9375 -1.125,3.5625 -1.875,3.375 -0.75,-0.1875 -1.875,-1.125 -1.6875,-0.5625 0.1875,0.5625 2.25,1.5 2.25,2.25 0,0.75 1.125,1.5 0,2.4375 -1.125,0.9375 -1.3125,0.5625 -1.5,1.125 -0.1875,0.5625 0.375,2.4375 0.375,2.4375 0,0 1.6875,-0.1875 1.3125,0.375 -0.375,0.5625 -1.5,1.125 -1.6875,1.6875 -0.1875,0.5625 0.1875,3.375 0.5625,3.5625 0.375,0.1875 2.25,0.75 3,0.5625 0.75,-0.1875 1.5,-0.5625 2.0625,-1.5 0.5625,-0.9375 0.375,-3 0,-3.5625 -0.375,-0.5625 -0.75,-2.25 -0.5625,-3.375 0.1875,-1.125 0.5625,-2.625 1.125,-2.625 0.5625,0 2.0625,0 2.0625,-0.5625 0,-0.5625 0,-3.1875 -0.1875,-3.75 -0.1875,-0.5625 -2.25,-3 -2.25,-3 z m 43.3125,0.125 c -0.375,0 0,0.75 -0.75,0.9375 -0.75,0.1875 -1.3125,-0.375 -1.5,0.1875 -0.1875,0.5625 -0.75,1.5 0.5625,2.0625 1.3125,0.5625 2.625,0.1875 2.8125,1.125 0.1875,0.9375 -0.5625,1.875 -1.125,1.875 -0.5625,0 -1.6875,0.1875 -1.875,-0.75 -0.1875,-0.9375 -0.75,-2.0625 -1.3125,-2.0625 -0.5625,0 -0.5625,1.3125 -0.5625,1.6875 0,0.375 -0.5625,1.125 -0.5625,1.125 l 2.625,1.3125 c 0,0 -0.1875,1.6875 0,2.4375 0.1875,0.75 -0.375,2.25 -0.375,2.8125 0,0.5625 -0.75,1.6875 0.375,1.875 1.125,0.1875 3.5625,0.9375 4.125,0.5625 0.5625,-0.375 0.1875,-1.3125 0.1875,-2.25 0,-0.9375 0.9375,-0.9375 1.875,-1.3125 0.9375,-0.375 0.75,-3.75 0.75,-3.75 0,-0.75 -0.75,-1.125 -1.5,-2.625 -0.75,-1.5 0,-2.625 -0.9375,-2.8125 -0.9375,-0.1875 -1.875,0.375 -1.875,-0.5625 0,-0.9375 -0.5625,-1.875 -0.9375,-1.875 z m -79.26172,2.3632 c -0.0767,-0.012 -0.16427,3e-4 -0.26368,0.029 -0.79548,0.2652 -1.58984,2.9161 -1.58984,2.9161 0,0 0.52918,0.7958 1.58984,1.3261 1.06067,0.5304 1.85639,2.6528 2.38672,2.918 0.53033,0.2652 1.92854,2.2151 2.51954,1.7227 0.59099,-0.4927 -0.92773,-3.0488 -0.92774,-4.1094 0,-1.0607 1.59053,-1.5912 -0.26562,-2.3867 -1.85616,-0.7969 -2.38718,-0.2666 -2.65235,-0.7969 -0.23202,-0.4641 -0.26032,-1.5362 -0.79687,-1.6192 z m 51.46093,3.4297 c -0.0656,0.01 -0.11331,0.035 -0.13671,0.082 -0.1875,0.375 1.125,1.5 0.5625,1.6875 -0.5625,0.1875 -1.5,0.375 -1.6875,0.75 -0.1875,0.375 0.375,1.125 0.9375,1.3125 0.5625,0.1875 0.75,0.375 1.6875,0.75 0.9375,0.375 0.75,1.3125 1.6875,0.375 0.9375,-0.9375 1.3125,-0.75 0.9375,-1.5 -0.375,-0.75 -1.5,-2.4375 -1.5,-2.4375 -0.65625,-0.3282 -2.02943,-1.0866 -2.48829,-1.0196 z m 22.83204,2.0352 c -0.51563,0 -1.03125,0.047 -1.03125,0.2344 v 2.625 c 0,0.5625 -0.5625,0.5625 -0.75,1.6875 -0.1875,1.125 -0.5625,2.25 0.75,2.25 1.3125,0 1.875,-0.5625 2.4375,-1.125 0.5625,-0.5625 0.375,-2.0625 0.375,-2.625 0,-0.5625 -0.75,-3 -0.75,-3 0,0 -0.51563,-0.047 -1.03125,-0.047 z m -11.34375,0.1719 c -0.75,0 -2.4375,0 -2.625,0.5625 -0.1875,0.5625 0,2.625 0.5625,3 0.5625,0.375 1.125,1.6875 1.6875,0.75 0.5625,-0.9375 1.3125,-3 1.125,-3.375 -0.1875,-0.375 -0.75,-0.9375 -0.75,-0.9375 z m 6.75,0.25 c 0,0 -0.375,1.3125 -1.125,1.3125 -0.75,0 -1.3125,0.5625 -1.3125,1.3125 0,0.75 1.3125,2.4375 1.875,2.8125 0.5625,0.375 1.875,1.3125 1.875,-0.1875 0,-1.5 0.1875,-4.875 0.1875,-4.875 z m -42,2.3125 c -0.375,0 -1.3125,0 -1.875,0.375 -0.5625,0.375 -1.3125,-0.375 -1.125,0.5625 0.1875,0.9375 0.75,0.1875 1.875,0.1875 1.125,0 2.625,0.9375 2.625,0.375 0,-0.5625 0.5625,-1.125 -0.1875,-1.3125 -0.75,-0.1875 -1.3125,-0.1875 -1.3125,-0.1875 z m -1.5,3 c -0.5625,0 -1.5,0.375 -1.6875,0.75 -0.1875,0.375 -0.9375,1.6875 -0.375,2.0625 0.5625,0.375 1.125,-1.125 1.875,-1.125 0.75,0 1.3125,-0.1875 1.125,-0.9375 -0.1875,-0.75 -0.9375,-0.75 -0.9375,-0.75 z m 49.58789,1.4531 c -0.20508,0.02 -0.36919,0.125 -0.46289,0.3594 -0.375,0.9375 -0.375,2.625 0.375,2.625 0.75,0 1.125,-0.1875 1.6875,-0.5625 0.5625,-0.375 0.5625,-1.5 0.5625,-1.5 -0.5625,-0.2813 -1.54688,-0.9839 -2.16211,-0.9219 z m 4.78711,2.6094 c -0.5625,0 -1.3125,0 -1.3125,0.5625 0,0.5625 -1.3125,0.375 -1.3125,0.75 0,0.375 0.375,1.125 0.9375,1.3125 0.5625,0.1875 0.9375,1.5 1.5,0.9375 0.5625,-0.5625 1.5,-2.0625 0.1875,-3.5625 z m 22.125,0 c 0,0 -1.125,0.9375 -0.75,1.3125 0.375,0.375 0.375,1.5 0.5625,1.875 0.1875,0.375 1.6875,0.5625 1.6875,0.1875 v -3.1875 z m -63.07618,1.291 c -0.14649,-0.029 -0.25192,0.01 -0.29882,0.1465 -0.1875,0.5625 0.375,1.875 -0.1875,2.0625 -0.5625,0.1875 -1.3125,0.9375 -0.1875,1.5 1.125,0.5625 1.125,0.5625 1.6875,-0.1875 0.5625,-0.75 1.3125,-0.375 1.5,-0.9375 0.1875,-0.5625 -0.5625,-1.6875 -0.5625,-1.6875 -0.70312,-0.1407 -1.51173,-0.8085 -1.95118,-0.8965 z m -42.38476,17.5097 c -0.59765,0 -1.19531,0.1056 -1.47656,0.9493 -0.375,1.125 0.1875,2.0625 -0.9375,1.6875 -1.125,-0.375 -2.4375,-0.5625 -2.0625,0.375 0.375,0.9375 1.3125,1.875 1.875,2.25 0.5625,0.375 1.875,1.3125 2.625,1.5 0.75,0.1875 1.3125,-0.75 1.3125,-1.125 0,-0.375 -0.9375,-0.9375 -0.75,-1.875 0.1875,-0.9375 0.75,-0.9375 0.75,-1.5 0,-0.5625 -0.75,-2.25 -0.75,-2.25 -0.1875,0 -0.38672,-0.012 -0.58594,-0.012 z m 9.21094,5.5743 c -0.375,0.5625 -0.75,2.25 -0.5625,3.1875 0.1875,0.9375 0.5625,1.6875 1.125,1.3125 0.5625,-0.375 1.3125,-0.75 1.6875,-0.375 0.375,0.375 2.4375,0.5625 2.625,1.6875 0.1875,1.125 0.375,2.25 0.9375,2.25 0.5625,0 1.5,0 0.9375,-1.6875 -0.5625,-1.6875 -1.125,-3.5625 -2.8125,-3.75 -1.6875,-0.1875 -2.0625,0.75 -2.25,-0.1875 -0.1875,-0.9375 -0.5625,-2.25 -1.6875,-2.4375 z m -87.14649,3.9687 c 0,0 -3.44589,5.0371 -2.65039,5.0371 0.7955,0 2.65131,-1.5908 3.18164,-1.0605 0.53033,0.5303 1.59134,-0.5311 1.32617,-1.5918 -0.26516,-1.0606 -0.79676,-2.1196 -1.85742,-2.3848 z m 86.95899,1.8438 c -0.5625,0 -1.5,0.5625 -1.5,1.5 0,0.9375 0,1.5 0.5625,1.5 0.5625,0 1.5,0.5625 1.5,-0.75 0,-1.3125 -0.5625,-2.25 -0.5625,-2.25 z m 3.67773,0.8808 v 0 c -0.0486,-0.01 -0.0973,-0.011 -0.14648,0 -0.11243,0.024 -0.22656,0.1 -0.34375,0.2402 -0.9375,1.125 -0.5625,2.625 0,3 0.5625,0.375 1.3125,1.3125 2.0625,0.9375 0.75,-0.375 0.75,-1.3125 0.75,-1.3125 -0.92286,-0.6152 -1.59359,-2.743 -2.32227,-2.8672 z m -4.05273,4.1817 -0.1875,0.375 c -0.5625,0.375 -1.875,0.75 -0.9375,1.5 0.9375,0.75 0.9375,1.5 1.6875,0.9375 0.75,-0.5625 1.3125,-1.6875 0.375,-2.25 z m 3.61718,1.457 c -0.14942,0.02 -0.28906,0.09 -0.42968,0.2305 -0.5625,0.5625 -0.75,1.875 0,1.875 0.75,0 2.25,0 2.25,-1.5 -0.84375,-0.2812 -1.37208,-0.6675 -1.82032,-0.6055 z m -3.24218,2.4805 c -0.9375,0 -1.6875,0.1875 -1.3125,0.75 0.375,0.5625 0.75,2.0625 1.5,1.125 0.75,-0.9375 -0.1875,-1.875 -0.1875,-1.875 z m -21.03516,1.1211 c -0.31421,0 -0.62109,0.098 -0.90234,0.3789 -0.75,0.75 -2.0625,1.5 -0.9375,1.875 1.125,0.375 1.3125,-0.5625 2.25,-0.375 0.9375,0.1875 0.375,0.5625 1.875,0.5625 1.5,0 2.8125,0.375 2.4375,-0.75 -0.375,-1.125 -3.1875,-1.3125 -3.1875,-1.3125 -0.46875,-0.1172 -1.01147,-0.3789 -1.53516,-0.3789 z m 32.66016,1.8789 c -0.5625,0.375 -1.5,0.9375 -1.5,1.5 0,0.5625 0.375,0.375 -0.75,0.5625 -1.125,0.1875 -1.875,1.3125 -1.5,1.6875 0.375,0.375 2.8125,1.6875 3.375,1.6875 0.5625,0 2.25,-0.5625 2.0625,-0.9375 -0.1875,-0.375 -1.6875,-4.5 -1.6875,-4.5 z m -95.93164,2.33 c -1.32583,0 -2.1211,1.3271 -2.1211,1.8575 0,0.5303 -0.53125,2.3847 -0.53125,2.3847 0,0 1.32617,1.3258 1.32617,0 0,-1.3259 1.06055,-1.3248 1.06055,-0.5293 0,0.7955 1.32606,2.3858 2.38672,1.8555 1.06066,-0.5304 2.12178,-1.5912 0.26562,-2.3867 -1.85615,-0.7955 -3.18221,-0.2636 -2.38671,-1.3242 0.79549,-1.0607 -1e-5,-1.8575 0,-1.8575 z m 70.80664,0.67 c -0.5625,0 -1.6875,0.75 -1.3125,1.3125 0.375,0.5625 1.3125,1.125 1.3125,1.5 0,0.375 -0.5625,1.6875 0.1875,1.5 0.75,-0.1875 0.375,-1.3125 0.9375,-1.6875 0.5625,-0.375 0.375,-0.75 0,-1.5 -0.375,-0.75 -1.125,-1.125 -1.125,-1.125 z m 3.375,0.1875 c -0.5625,0 -1.5,0.1875 -0.9375,1.125 0.5625,0.9375 1.125,0.9375 0.375,1.6875 -0.75,0.75 0.1875,1.875 0.1875,2.8125 0,0.9375 -0.375,1.5 0,2.25 0.375,0.75 1.3125,1.3125 0.375,1.6875 -0.9375,0.375 -2.0625,0.9375 -2.0625,1.3125 0,0.375 2.0625,1.5 1.3125,1.875 -0.75,0.375 -1.3125,-0.75 -2.8125,-1.3125 -1.5,-0.5625 -1.3125,-1.125 -2.8125,-0.9375 -1.5,0.1875 -3.75,1.125 -3.75,1.125 1.6875,1.875 2.4375,4.6875 3.75,4.875 1.3125,0.1875 4.125,1.125 4.5,1.3125 0.1181,0.059 0.13821,0.2003 0.14062,0.3613 0.005,0.3501 -0.0919,0.8227 0.42188,0.9512 0.75,0.1875 1.125,0.375 1.6875,1.3125 0.5625,0.9375 2.0625,2.0625 2.625,1.875 0.5625,-0.1875 1.125,-0.375 -0.375,-1.5 -1.00484,-0.7537 -1.90875,-1.6671 -2.18164,-2.25 -0.13448,-0.2873 -0.12844,-0.5006 0.11914,-0.5625 0.75,-0.1875 4.125,-0.1875 3,-1.3125 -1.125,-1.125 -3,-1.5 -2.4375,-2.25 0.5625,-0.75 2.8125,-0.1875 3.1875,-1.875 0.375,-1.6875 0,-2.8125 -0.5625,-3.75 -0.5625,-0.9375 1.125,-1.6875 1.5,-1.6875 0.375,0 -0.1875,-1.5 -0.375,-2.625 -0.1875,-1.125 0.9375,-2.625 -0.1875,-3.1875 -1.125,-0.5625 -1.5,-0.375 -2.4375,-0.75 -0.9375,-0.375 -1.6875,-0.5625 -2.25,-0.5625 z m -10.47657,2.8125 c -0.44532,-0.047 -0.77343,0 -0.77343,0.1875 0,0.375 0.75,1.5 0.1875,1.6875 -0.5625,0.1875 -1.125,0.375 -1.3125,0.9375 -0.1875,0.5625 -0.375,2.0625 0.9375,1.125 1.3125,-0.9375 1.6875,-0.9375 2.25,-1.6875 0.5625,-0.75 0.1875,-1.875 0.1875,-1.875 -0.46875,-0.1875 -1.03126,-0.328 -1.47657,-0.375 z m 5.41407,2.8125 c -1.6875,0 -3,1.3125 -3,1.875 0,0.5625 2.0625,1.3125 2.625,1.3125 0.5625,0 0.75,-0.1875 1.125,0.5625 0.375,0.75 0.9375,0.5625 1.3125,0.375 0.375,-0.1875 1.3125,-0.1875 0.5625,-1.125 -0.75,-0.9375 -0.75,-1.125 -1.3125,-1.875 -0.5625,-0.75 -1.3125,-1.125 -1.3125,-1.125 z m -22.18555,8.6328 c -0.79549,0 -1.06044,1.3246 -2.12109,1.5898 -1.06067,0.2652 -1.59031,-0.2642 -1.85547,0.5313 -0.26517,0.7955 1.85592,2.6517 2.12109,3.4472 0.26516,0.7955 1.59076,2.3863 2.12109,2.1211 0.53033,-0.2652 2.12156,6e-4 2.38672,-0.7949 0.26518,-0.7955 1.061,0.2648 1.32617,-1.3262 0.26516,-1.591 1.8557,-3.9786 -0.26562,-2.9179 -2.12132,1.0606 -5.30239,1.857 -3.97656,0.5312 1.32582,-1.3258 0.26367,-3.1816 0.26367,-3.1816 z m -49.05469,3.4472 c 0,0 -0.79631,3.1821 -1.5918,3.4473 -0.7955,0.2652 -1.32479,1.326 -0.52929,2.3867 0.79549,1.0607 1.06101,1.8558 1.32617,3.1817 0.26517,1.3258 1.32617,2.3867 1.32617,2.3867 0,0 0.52873,-1.3276 1.32422,-2.1231 0.7955,-0.7955 1.85708,-1.8558 0.53125,-3.1816 -1.32582,-1.3259 -1.32617,-2.6513 -1.32617,-3.1816 0,-0.5304 0.52976,-0.5308 0.79492,-1.3262 0.26517,-0.7955 -1.85547,-1.5899 -1.85547,-1.5899 z m 41.09961,0.5293 c -2.12133,0 -3.71105,3.4471 -2.65039,4.5078 1.06066,1.0607 0.79492,1.8559 0.79492,3.1817 0,1.3258 1.85628,1.5927 3.44727,2.123 1.59099,0.5303 -0.26458,1.8553 -0.79492,3.9766 -0.53033,2.1213 -1.59227,0.2658 -1.85743,-1.8555 -0.26517,-2.1213 -1.3256,-0.797 -2.12109,0.2637 -0.7955,1.0606 9.9e-4,1.5922 0.79687,2.918 0.7955,1.3258 1.06044,3.9765 2.1211,5.0371 1.06066,1.0607 2.91693,0.2666 3.44726,-0.2637 0.53033,-0.5304 0,-1.8568 0,-2.6523 0,-0.7955 0.53022,-1.8555 1.06055,-1.8555 0.53033,0 0.79584,1.8543 1.32617,3.4453 0.53033,1.591 1.85536,0.5303 2.91602,0 1.06066,-0.5303 0.26562,-2.1205 0.26562,-2.916 0,-0.7955 -0.79584,-2.1215 -1.32617,-3.4473 -0.53033,-1.3259 0.26459,-2.9159 0.79492,-3.9765 0.53033,-1.0607 -1.32514,-1.5908 -1.85547,-2.1211 -0.53033,-0.5304 -0.79629,-1.8563 -1.59179,-3.4473 -0.79549,-1.591 -4.24312,-2.3877 -4.77344,-2.918 z m 30.52734,0.033 c -0.4309,-0.033 -0.82708,0.1004 -1.35742,0.4981 -1.06066,0.7955 -1.06054,1.3256 -1.06054,2.1211 0,0.7955 0.26481,1.8566 -1.32618,0.2656 -1.59099,-1.591 -2.65176,-1.8569 -3.44726,-1.5918 -0.79549,0.2652 -2.12259,2.1205 -1.85742,2.916 0.26516,0.7969 1.06146,1.3273 1.59179,0.7969 0.53033,-0.5303 0.53069,-1.8565 1.32618,-1.3262 0.7955,0.5303 1.32571,1.8564 1.06054,2.3867 -0.26516,0.5303 2.6513,1.5908 3.18164,2.1211 0.53032,0.5303 1.85594,1.3263 2.1211,0.2657 0.26517,-1.0607 0.79629,-1.3268 1.59179,-0.5313 0.79549,0.7955 2.91602,1.3262 2.91602,1.3262 0,0 0.26562,-1.06 0.26562,-1.8555 0,-0.7955 -1.32606,-1.3265 -2.38671,-2.6523 -1.06066,-1.3259 -1.58996,-1.3262 -0.5293,-1.3262 1.06066,0 1.85501,0.2662 1.58984,-0.5293 -0.26516,-0.7955 -2.12109,-2.3867 -2.12109,-2.3867 -0.66291,-0.2651 -1.12771,-0.4651 -1.5586,-0.4981 z m -18.19531,3.9786 c -0.53033,-0.033 -1.06123,0.098 -1.45898,0.496 -0.7955,0.7955 -1.59133,1.5918 -1.32617,2.6524 0.26517,1.0607 2.12154,2.3863 2.38671,1.0605 0.26516,-1.3258 1.05952,-0.2655 1.58985,-1.3261 0.53033,-1.0607 0.26562,-2.3868 0.26562,-2.3868 -0.39775,-0.2652 -0.9267,-0.463 -1.45703,-0.496 z m 25.24024,1.6269 c -0.21286,0.028 -0.37267,0.1585 -0.44727,0.457 -0.26518,1.0606 1.05906,2.9169 1.32422,3.4473 0.26517,0.5293 1.32664,1.8551 1.5918,0.5293 0.26517,-1.3259 -0.26563,-3.7109 -0.26563,-3.7109 -0.66292,-0.1657 -1.42823,-0.6438 -1.97461,-0.7188 -0.082,-0.01 -0.15761,-0.01 -0.22851,0 z m -64.32618,4.5606 c -0.22581,0.027 -0.42406,0.143 -0.55664,0.4082 -0.53033,1.0607 -9.9e-4,2.1215 1.58985,2.3867 1.59099,0.2651 2.12109,0.5289 2.12109,-0.7969 0,-1.3258 -1.45703,-1.457 -1.45703,-1.457 -0.0994,0.1 -1.01986,-0.622 -1.69727,-0.541 z m 54.56446,8.2636 c -0.96122,-0.033 -1.95577,0.099 -2.35352,0.6289 -0.79549,1.0606 -2.12064,3.7133 -1.85547,5.0391 0.26516,1.3258 1.06044,2.3869 2.1211,1.3262 1.06066,-1.0606 2.91647,-2.653 3.18164,-1.8575 0.26516,0.7955 1.05951,2.1216 1.58984,2.3868 0.53033,0.2651 1.06147,1.3258 1.5918,0 0.53033,-1.3259 1.32525,-1.0604 0.79492,-3.1817 -0.53033,-2.1213 -2.91602,-3.9785 -2.91602,-3.9785 -0.26517,-0.1326 -1.19306,-0.3303 -2.15429,-0.3633 z m -24.16602,3.8789 c -0.35891,0.028 -0.69388,0.3628 -0.99219,1.2578 -0.79549,2.3865 -2.91719,3.9775 -1.32617,5.5684 1.59098,1.591 3.18211,3.9779 3.44727,4.7734 0.26517,0.7955 -0.79492,3.4473 -0.79492,3.4473 0,0 3.44772,2.3856 3.71289,2.916 0.26516,0.5303 1.59042,-0.7943 0.79492,-1.5898 -0.79549,-0.7955 0.7955,-3.7128 0,-4.7735 -0.79549,-1.0606 1.32536,-2.1209 -0.26563,-3.1816 -1.59099,-1.0606 -1.59076,-0.5301 -2.12109,-2.1211 -0.53029,-1.591 0.53136,-4.2436 -0.5293,-5.0391 -0.66292,-0.4972 -1.32761,-1.3048 -1.92578,-1.2578 z m 24.72852,2.8496 c -0.7955,1.8562 -0.52929,0.2644 -0.5293,1.8555 0,1.5908 0.61238,3.0748 1.06055,3.1816 0.85615,0.2047 2.6505,-1.0604 1.58984,-2.121 -1.06066,-1.0607 -2.12109,-2.9161 -2.12109,-2.9161 z m -38.97852,3.1817 c -0.26517,0.5303 -1.59133,2.9169 -1.32617,3.4472 0.26517,0.5303 2.38672,2.9171 2.38672,2.3868 0,-0.5303 -1.06055,-5.834 -1.06055,-5.834 z m 9.81055,10.8711 c -0.53033,0 -0.79584,2.6523 -1.32617,2.6523 -0.53033,0 -1.59077,-1.0601 -2.1211,-0.7949 -0.53033,0.2651 -1.59076,1.0605 -2.12109,1.0605 -0.53033,0 -1.32525,0.2647 -0.79492,0.795 0.53033,0.5304 2.38672,1.0599 2.38672,1.8554 0,0.7955 0.26527,1.8565 -1.06055,1.3262 -1.32583,-0.5303 -1.85638,4e-4 -2.38672,0.2656 -0.53032,0.2651 -1.5918,1.3262 -1.5918,1.3262 0,0 -0.79606,2.1215 0.79493,2.3867 1.59099,0.2637 2.65315,-0.2667 4.24414,0.2637 1.59099,0.5303 4.50723,1.3267 5.30273,0.5312 0.79551,-0.7955 3.18106,-1.8561 3.97656,-2.121 0.79549,-0.2653 1.59272,-2.6528 2.12305,-3.9786 0.53033,-1.3258 0.79457,-2.9166 -0.53125,-2.1211 -1.32583,0.7955 -3.18164,-1.5898 -3.18164,-1.5898 -0.7955,0 -3.18256,-1.8574 -3.71289,-1.8574 z m -17.22461,34.1621 c -0.23202,0 -0.49678,0.2652 -0.89453,1.1933 -0.79549,1.8561 -0.53125,4.5092 -0.53125,5.3047 0,0.7955 1.32709,4.2426 1.85742,4.5078 0.53033,0.2651 1.0609,-1.0619 2.38672,-1.8574 1.32583,-0.7955 1.5903,-1.06 1.85547,-1.8554 0.26516,-0.7955 -1.061,-2.3862 -1.32617,-3.1817 -0.26516,-0.7955 0.26563,-2.6523 0.26562,-2.6523 -2.38649,-0.7955 -2.38568,-0.7955 -2.91602,-1.0606 -0.26517,-0.1326 -0.46524,-0.3984 -0.69726,-0.3984 z m -1.76953,47.0957 c -0.26931,-0.029 -0.58272,0.037 -0.98047,0.2363 -1.59099,0.7955 -1.06204,1.3266 -0.79688,2.6524 0.26517,1.3259 5.5e-4,1.3251 -0.79492,2.916 -0.79551,1.591 -0.79492,3.7124 -0.79492,4.5078 0,0.7955 1.05997,2.6528 1.85547,2.918 0.79549,0.2651 1.59031,1.3258 1.85547,0 0.26517,-1.3259 0.26562,-5.0391 0.26562,-5.0391 0,-0.5303 0.79538,-1.8553 1.06055,-2.916 0.26516,-1.0606 1.85707,-2.3867 0.53125,-3.4473 -0.99437,-0.7956 -1.39324,-1.7411 -2.20117,-1.8281 z m 4.22656,7.0605 c -0.21959,-0.029 -0.36925,0.071 -0.43555,0.336 -0.26517,1.0607 -1.06054,0.7961 -1.06054,2.6523 0,1.8561 -1.32572,2.6503 -1.06055,3.711 0.26516,1.0607 1.85731,2.3873 2.91797,1.5917 1.06066,-0.7954 0.79481,-2.1205 1.85547,-1.8554 1.06066,0.2652 2.12064,-0.7963 1.85547,-1.5918 -0.26516,-0.7955 -0.5293,-2.1211 -0.5293,-2.1211 -1.59099,-1.392 -2.88421,-2.6357 -3.54297,-2.7227 z m 7.01953,38.8379 c -0.22788,0.012 -0.49471,0.08 -0.82617,0.2129 -1.32622,0.5304 -2.38488,0.5297 -1.32422,1.8555 1.06066,1.3258 0.79504,1.8567 -0.26562,3.7129 -1.06066,1.8562 -1.32663,3.976 -1.5918,4.7715 -0.26516,0.7955 -1.59099,1.3266 0,1.5918 1.59099,0.2651 1.06043,-0.7962 2.12109,-2.6524 1.06066,-1.8561 1.85742,-3.7121 1.85742,-2.1211 0,1.591 -1.59225,4.7734 -1.85742,5.834 -0.26516,1.0607 10e-4,2.6523 0.79688,2.6523 0.79549,0 3.18164,-7.6894 3.18164,-7.6894 0,-0.5303 0.53033,-2.3872 0,-2.6523 -0.53033,-0.2654 -0.79492,-0.5307 -0.79492,-1.3262 0,-0.7955 1.58995,-2.3862 0.52929,-3.1817 -0.7955,-0.5966 -1.14254,-1.0448 -1.82617,-1.0078 z m 3.68164,7.6367 c 0,0 -1.58984,3.1811 -1.58984,3.9766 0,0.7955 -1.5918,6.6293 -1.5918,7.9551 0,1.3258 -1.06066,2.3878 0,1.8574 1.06066,-0.5303 2.65279,-3.1832 2.91797,-1.8574 0.26468,1.3258 -0.797,2.3882 0.26367,2.123 1.06066,-0.2652 3.44727,-0.7966 3.44727,-1.8574 0,-1.0606 0.26574,-3.4476 -0.79492,-4.7734 -1.06066,-1.3259 0.53033,-1.8559 0,-3.1817 -0.53033,-1.3258 -2.65237,-4.2422 -2.65235,-4.2422 z m -5.56836,9.5469 c -1.59099,2.3865 -1.05998,4.2415 -1.85547,6.0977 -0.7955,1.8561 1.06102,3.7131 1.32618,1.5918 0.26517,-2.1213 1.32468,-4.2441 1.58984,-5.3047 0.26517,-1.0607 -1.06055,-2.3848 -1.06055,-2.3848 z m 7.07227,57.6289 c -0.79587,0 -0.79688,0.7949 -0.79688,0.7949 -1.06066,2.9168 -0.52883,5.5684 -0.26367,6.629 0.26517,1.0607 0.79539,2.1209 1.06055,3.1816 0.26517,1.0607 1.85502,1.326 1.58984,3.4473 -0.26514,2.1214 -0.53032,3.712 0,3.1816 0.53034,-0.5303 1.59088,-4.5076 1.06055,-6.6289 -0.53033,-2.1213 -2.11961,-3.7123 -2.38477,-4.5078 -0.26517,-0.7955 0.79493,-3.1816 0.79493,-4.2422 0,-1.0607 -0.26505,-1.8555 -1.06055,-1.8555 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "satakunnan_hyvinvointialue",
    d: "m 499.33203,2176.8535 -10.3418,27.5762 -3.97656,-1.3242 -7.6914,3.4453 -10.8711,15.3808 -8.2207,10.0762 -15.11328,-1.0605 -12.46289,16.9707 v 2.916 l -19.62305,13.5234 -29.43359,-11.9316 -5.03711,-2.3867 -8.45703,-0.1582 -2.41016,-0.055 -12.91016,-3.5 -12.72656,2.6523 -0.79687,1.5899 -10.03125,12.4375 -4.5918,1.2089 c 0.70696,0.4657 1.3418,0.7911 1.3418,0.7911 l 1.875,3.75 c 0.375,0.75 2.25,1.125 2.25,1.125 0,0 1,-2.9375 1.375,-2.75 0.375,0.1875 1.3125,1.3125 1.5,0.5625 0.1875,-0.75 -0.5625,-1.5 0.1875,-2.25 0.75,-0.75 2.0625,-1.5 2.8125,-1.125 0.75,0.375 1.5,1.5 0.5625,2.25 -0.9375,0.75 -1.875,0.75 -1.6875,1.5 0.1875,0.75 -0.1875,0.9375 -0.375,1.6875 -0.1875,0.75 0.1875,2.25 1.125,2.4375 0.9375,0.1875 1.5,-1.6875 2.4375,-0.375 0.9375,1.3125 1.5,3.5625 0.9375,4.125 -0.5625,0.5625 -0.5625,0.5625 -1.875,0.75 -1.3125,0.1875 -2.4375,1.125 -1.875,2.0625 0,0 0.67474,1.7778 1.20507,2.0429 0.53033,0.2652 2.65131,0.7939 3.18164,1.3242 0.53029,0.5304 1.32479,1.3272 0.5293,1.8575 -0.7955,0.5303 -0.53033,1.8564 0,2.3867 0.53033,0.5303 3.44841,1.8563 1.85742,3.4473 -1.59104,1.591 -1.83593,3.3164 -1.64843,4.2539 0.1875,0.9375 -0.375,2.25 0.1875,2.25 0.5625,0 1.3125,0.1875 1.3125,-0.9375 0,-1.125 0.9375,-1.875 1.125,-0.9375 0.1875,0.9375 -0.375,2.8125 -0.375,2.8125 0,0 1.125,0.1875 1.125,0.5625 0,0.375 0.9375,1.5 -0.375,1.3125 -1.3125,-0.1875 -1.3125,-2.0625 -2.4375,-1.6875 -1.125,0.375 -0.5625,0.9375 -0.1875,1.6875 0.375,0.75 1.3125,3.1875 1.875,3.75 0.5625,0.5625 1.3125,0 1.3125,-0.375 0,-0.375 0.75,-0.5625 1.5,-0.1875 0.75,0.375 1.3125,0 1.6875,0.5625 0.375,0.5625 0.9375,1.875 0.9375,1.875 0,0 1.3125,0 1.6875,0.375 0.375,0.375 1.5,0.75 0.5625,1.3125 -0.9375,0.5625 -0.5625,1.125 -1.875,0.1875 -1.3125,-0.9375 -1.125,-2.0625 -1.875,-2.25 -0.75,-0.1875 -1.3125,0.375 -1.5,0.75 -0.1875,0.375 0.375,2.4375 0.375,3 0,0.5625 0.1875,1.875 -0.375,2.4375 -0.5625,0.5625 -0.1875,2.25 -0.1875,2.25 0,0 0.75,0.5625 -0.5625,0.5625 -1.3125,0 -2.8125,0.5625 -3.1875,-0.375 -0.375,-0.9375 1.125,-1.875 1.3125,-2.25 0.1875,-0.375 1.5,-2.8125 0.375,-3 -1.125,-0.1875 -2.8125,0.1875 -2.8125,-0.1875 0,-0.375 -0.75,-1.6875 -1.5,-1.6875 -0.75,0 -0.1875,0.9375 -1.125,0.9375 -0.9375,0 -2.625,-0.9375 -3.5625,-0.9375 -0.9375,0 -1.3125,1.6875 -0.5625,1.875 0.75,0.1875 2.4375,1.125 2.8125,1.3125 0.375,0.1875 -0.1875,3.1875 0.75,3.5625 0.9375,0.375 2.0625,1.3125 2.25,2.25 0.1875,0.9375 0.375,3 1.3125,3.1875 0.9375,0.1875 1.875,1.3125 2.25,0.9375 0.375,-0.375 1.3125,-1.125 0.1875,-2.0625 -1.125,-0.9375 -1.125,-2.25 -0.375,-2.25 0.75,0 2.0625,0 2.0625,0.75 0,0.75 -0.1875,1.875 0.375,2.4375 0.5625,0.5625 0.375,0.5625 0.9375,1.875 0.5625,1.3125 3.9375,3.1875 3.9375,3.5625 0,0.286 -0.32273,0.7873 -0.22852,1.0937 0.0293,0.095 0.095,0.1743 0.22852,0.2188 0.5625,0.1875 1.3125,0.5625 1.3125,0.9375 0,0.375 0.1875,2.8125 0.1875,2.8125 0,0 4.125,3 4.3125,4.125 0.1875,1.125 0.5625,3.375 -0.5625,2.4375 -1.125,-0.9375 -3.5625,-3.5625 -4.5,-4.3125 -0.9375,-0.75 -1.3125,-2.8125 -2.25,-2.4375 -0.9375,0.375 -1.6875,0.75 -1.125,1.5 0.5625,0.75 1.3125,0.9375 0.9375,1.6875 -0.375,0.75 -1.5,1.6875 -1.125,2.0625 0.375,0.375 0.9375,0.5625 0.9375,0.9375 0,0.375 -1.125,0.9375 -1.5,0.1875 -0.375,-0.75 -0.9375,-1.875 -1.6875,-2.8125 -0.75,-0.9375 -1.3125,-1.875 -1.3125,-1.875 0,0 -1.125,1.5 -0.5625,2.25 0.5625,0.75 1.875,1.875 2.0625,2.625 0.1875,0.75 0,3 0.75,3 0.75,0 1.6875,-0.75 1.6875,-0.375 0,0.375 0,1.3125 0.5625,1.5 0.5625,0.1875 0.1875,-0.1875 1.3125,-0.375 1.125,-0.1875 1.875,-0.1875 1.875,0.75 0,0.9375 0.1875,1.6875 -0.375,1.3125 -0.5625,-0.375 -0.75,-0.9375 -1.3125,-0.9375 -0.5625,0 -0.75,0.75 -1.125,0.9375 -0.375,0.1875 -1.3125,0.5625 -1.875,-0.375 -0.5625,-0.9375 -0.375,-1.6875 -0.9375,-1.3125 -0.5625,0.375 -0.75,1.125 -0.5625,1.5 0.1875,0.375 -0.5625,1.875 0.5625,3 1.125,1.125 2.25,1.5 2.0625,2.8125 -0.1875,1.3125 0,3 0.375,3.5625 0.375,0.5625 3.9375,2.0625 3.9375,2.8125 0,0 2.76183,3.094 1.70117,4.4199 -1.06066,1.3258 -0.53033,1.8559 0,2.1211 0.53033,0.2652 0.79526,0.7963 2.12109,1.5918 1.32582,0.7955 3.18164,1.8554 3.18164,1.8554 0,0 -0.52964,0.7964 -1.85547,0.5313 -1.32582,-0.2652 -2.91797,-1.0611 -2.91797,-0.2656 0,0.7955 2.38672,2.916 2.38672,2.916 0,0 1.2e-4,0.5312 -1.06054,0.5312 -1.06066,0 -1.85604,0.5303 -1.06055,1.0606 0.7955,0.5303 2.38718,0.796 2.65234,1.3261 0.26517,0.5307 0.79493,2.3868 0.79493,2.3868 0,0 1.85695,1.5908 1.59179,2.1211 -0.26517,0.5304 -0.79687,2.3867 -0.79687,2.3867 l 3.18164,0.2656 c 0,0 -0.53033,1.3252 0,1.8555 0.53033,0.5304 2.65234,1.5898 2.65234,1.5898 0,0 0.26528,2.1231 -1.06055,2.1231 -1.32582,0 -1.85581,0.2646 -3.18164,-0.2657 -1.32582,-0.5303 -3.71324,-1.5916 -5.03906,-2.6523 -1.32583,-1.0606 -0.79584,-2.3861 -1.32617,-3.1816 -0.53033,-0.7955 -1.85547,-0.795 -1.85547,-0.795 0,0 -0.26448,2.1208 -1.85547,0.795 -1.59099,-1.3259 -2.12109,-1.5907 -2.12109,-2.1211 0,-0.5303 0.79411,-1.5907 -0.79688,-2.1211 -1.59099,-0.5303 -3.44577,0 -3.71093,-0.7969 -0.26517,-0.7955 0.26367,-3.4453 0.26367,-3.4453 0,0 -1.59031,-0.266 -1.85547,-1.5918 -0.26517,-1.3258 1.1e-4,-1.5918 -1.06055,-1.5918 -1.06066,0 -1.06055,0.7959 -1.06055,1.3262 0,0.5304 -1.59179,2.1211 -1.59179,2.1211 0,0 -1.3256,1.0607 -2.1211,0 -0.79549,-1.0606 -0.53021,-2.651 -1.06054,-1.8555 -0.53033,0.7955 -0.52976,1.8568 -0.79492,2.6523 -0.26517,0.7955 0.52929,1.3242 0.52929,1.3242 -1e-5,0 0.53068,-0.7949 1.32617,-0.7949 0.7955,0 2.38672,0.2645 2.38672,0.7949 0,0.5303 -0.26459,1.5918 -0.79492,1.5918 -0.53033,0 -1.5918,1.3262 -1.5918,1.3262 0,0 1.06112,0.9184 0.26563,1.1836 -0.7955,0.2652 -0.68553,1.8555 -0.68555,1.8555 0,0 1.59123,-0.2778 2.38672,-0.543 0.7955,-0.2652 2.01022,-0.6398 2.27539,-0.1094 0.26516,0.5303 1.0625,2.916 1.0625,3.9766 0,1.0607 0.26367,6.0996 0.26367,6.0996 0,0 2.65269,1.3247 3.97852,1.5898 1.32582,0.2654 1.59134,0.2658 1.32617,-0.7949 -0.26516,-1.0606 -10e-4,-1.3261 0.5293,-1.3261 0.53033,0 2.12109,0 2.12109,0.7968 0,0.7955 -0.53033,1.8554 0,2.916 0.53033,1.0607 5.56836,3.4463 5.56836,3.9766 0,0.5303 -2.12109,2.1231 -2.12109,2.1231 0,0 1.32537,1.3252 -0.26563,0.7949 -1.59098,-0.5303 -1.58927,-1.06 -2.38476,-0.7949 -0.7955,0.2652 -2.91797,1.325 -2.91797,1.8554 0,0.5303 -0.79584,1.591 -1.32617,1.0606 -0.53033,-0.5303 -0.26437,-2.3873 -2.91602,-2.6524 -2.65165,-0.2652 -6.0995,-2.916 -7.16016,-2.916 -1.06066,0 -3.97748,-1.0605 -4.50781,-1.0605 -0.53033,0 -1.59041,1.856 -0.79492,2.1211 0.7955,0.2652 3.44773,0.7963 3.71289,1.5918 0.26517,0.7955 0.52918,2.3847 1.58984,2.3847 1.06066,0 2.1211,0.5313 2.1211,0.5313 0,0 -1.32525,0.7957 -0.79492,1.3261 0.53033,0.5303 1.06089,1.3262 2.38671,1.3262 1.32582,0 2.38718,-0.2658 2.65235,0.7949 0.26516,1.0606 2.38614,6.3642 3.18164,6.8946 0.79549,0.5303 3.44727,2.3857 3.44727,2.916 0,0.5303 -2.1211,1.3252 -2.1211,1.8555 0,0.5304 0.7955,2.123 0,2.123 -0.79549,0 -1.06091,-0.7955 -2.38672,0 -1.04641,0.6278 -1.92466,1.2447 -2.64062,1.2207 -0.19119,-0.01 -0.37336,-0.048 -0.54102,-0.1602 -0.7955,-0.5303 -5.03845,-2.1216 -5.83398,-2.3867 -0.40251,-0.1341 -3.00154,-1.4578 -3.70508,-1.4238 -0.68688,0.034 0.415,1.2142 0.25781,1.4238 -0.7955,1.0607 -2.12201,-0.5309 -2.65234,0.795 -0.53033,1.3258 2.91636,2.9168 4.24219,3.4472 1.32582,0.5303 5.03906,1.8563 5.03906,2.3867 0,0.5303 -0.53125,2.6524 -0.53125,2.6524 0,0 1.85639,3.9765 2.38672,3.9765 0.53033,0 2.12224,0.7955 0.53125,1.0606 -1.59099,0.2652 -1.85639,1.061 -2.38672,1.3262 -0.53034,0.2651 -1.32514,5e-4 -1.85547,0.2656 -0.53033,0.2652 -1.32573,1.3256 -1.06055,2.1211 0.26514,0.7955 1.85547,2.916 1.85547,2.916 0,0 -1.59157,1.5912 0.79492,2.3867 2.38649,0.7955 5.8341,3.7119 4.77344,4.2422 -1.06066,0.5303 -2.91797,0.5312 -2.91797,0.5312 0,0 1.32721,1.5913 0.79688,2.3868 -0.53033,0.7955 -1.3256,0.5293 -2.1211,0.5293 -0.7955,0 -2.91762,2.1224 -1.59179,2.9179 1.32583,0.7955 2.91601,1.3243 2.91601,1.3243 0,0 1.32629,1.8574 0.26563,1.8574 -1.06066,0 -2.1211,0 -2.1211,0.5293 0,0.5303 0.79654,2.3868 -0.52929,1.3261 -1.32583,-1.0607 -1.06134,-1.8548 -2.65235,-2.6503 -1.59097,-0.7955 -3.44773,-1.3268 -3.71289,-0.5313 -0.26517,0.7955 0.53068,2.3871 1.32617,2.6523 0.7955,0.2651 1.06055,1.0595 1.06055,1.5899 0,0.5303 -0.26424,1.8574 0.53125,1.8574 0.7955,0 1.5903,-0.5303 1.85547,0 0.26516,0.5303 3.18164,2.3848 3.18164,2.3848 0,0 -0.5301,1.3267 -2.12109,0.5312 -1.59099,-0.7955 -3.71186,-1.0605 -4.24219,-1.0605 -0.53033,0 -2.12201,-0.2661 -2.65234,-0.5313 -0.53033,-0.2651 -1.06055,0.266 -1.06055,1.5918 0,1.3259 1.06043,4.5083 2.12109,4.7735 1.06066,0.2652 3.7137,2.1209 5.30469,3.1816 1.59099,1.0606 8.21875,6.0996 8.21875,6.0996 0,0 -1.05951,1.3258 -1.58984,1.0606 -0.53033,-0.2651 -1.32572,-0.2667 -1.06055,0.2636 0.26516,0.5303 1.58939,1.062 1.32422,1.8575 -0.26516,0.7954 -0.79378,2.9158 -2.38477,0.5293 -1.59099,-2.3865 -3.97886,-5.834 -5.30469,-5.834 -1.32582,0 -2.38671,0.7968 -2.38671,0.7968 v 3.4473 l -2.1211,0.5293 c 0,0 1.32721,1.3256 0.79688,2.1211 -0.0751,0.1127 -0.18022,0.2 -0.29883,0.2754 -0.71861,0.4568 -2.05181,0.33 -1.82422,0.7851 0.26517,0.5303 0.26598,1.5908 1.5918,2.1211 1.32583,0.5304 2.65234,3.1836 2.65234,3.1836 0,0 -1.0609,2.1203 -2.38672,0.5293 -1.32583,-1.591 -3.97795,-3.9765 -4.77344,-3.9765 -0.7955,0 -1.3256,-0.2667 -2.12109,0.2636 -0.7955,0.5304 -1.59122,0.2657 -2.38672,0.2657 -0.79549,0 -1.85547,1.5912 -1.85547,2.3867 0,0.7955 3.71244,2.6517 3.44727,3.4473 -0.26516,0.7954 -2.38661,1.0601 -3.44727,0.7949 -1.06066,-0.2651 -2.1212,0.7958 -1.06054,1.3261 1.06066,0.5304 4.77251,2.1225 4.24218,2.918 -0.53033,0.7955 -1.06054,1.8555 -1.06054,1.8555 0,0 0.52918,0.7959 1.58984,1.3262 1.06066,0.5304 2.12167,1.3251 1.32617,1.8554 -0.79549,0.5303 -3.62304,-0.707 -3.62304,-0.707 0,0 -2.12213,1.5908 -1.5918,2.1211 0.53033,0.5303 2.91808,1.0619 1.85742,1.8574 -1.06066,0.7955 -3.18267,1.5907 -2.65234,3.1816 0.53033,1.591 2.55774,0.5101 1.58984,2.3868 -0.44396,0.8608 -4.44342,0.6435 -3.18164,1.5898 0,0 2.12098,1.0611 3.18164,1.3262 1.06066,0.2652 1.32617,1.5918 1.32617,1.5918 l 0.26563,1.3242 c 0,0 1.85535,1.3257 2.91601,1.0605 1.06066,-0.2651 0.79642,1.3271 0.53125,1.8575 -0.26516,0.5303 -0.79481,0.2645 -1.85547,0.7949 -1.06066,0.5303 -3.18348,1.5916 -4.24414,-0.7949 -1.06066,-2.3865 -1.06042,-3.7131 -2.12109,-3.9786 -1.06066,-0.2635 0.26632,0 -1.58984,-0.2636 -1.85615,-0.2651 -2.65223,-1.8579 -3.71289,-2.1231 -1.06066,-0.2652 -2.38615,-1.59 -3.18165,-0.5293 -0.79549,1.0606 -2.38591,2.6513 -0.79492,3.1817 1.59099,0.5303 6.09858,1.3266 6.62891,1.5918 0.53033,0.2651 0.79492,2.1211 0.79492,2.1211 l 0.79492,1.5898 c 0,0 -1.32525,1.5922 -0.79492,2.918 0.52191,1.3047 -0.4964,2.0924 -1.28711,2.1172 l 0.2461,4.9336 2.4375,1.5 -0.1875,2.25 3.5625,3.5625 0.1875,2.25 4.875,0.1875 2.4375,-1.3125 2.8125,1.5 1.5,-1.5 h 6.5625 l -2.25,-5.625 5.25,-6 2.625,9.375 -0.1875,5.25 1.5,1.3125 4.5,-1.3125 1.875,1.5 3.1875,0.1875 4.5,-3.1875 0.375,-1.6875 -1.875,-2.4375 3.9375,-3 6.5625,1.5 -3.1875,4.125 5.8125,2.8125 3.9375,8.4375 3,-0.9375 2.625,2.625 3.5625,0.5625 -2.625,7.6875 6.9375,9 -1.6875,3.5625 1.125,1.5 19.0996,0.5253 4.24219,8.4864 4.50781,-8.2207 9.8125,-6.0977 6.62891,3.4473 7.95508,-3.9785 6.62891,-0.2657 14.31836,-3.1816 8.48632,3.1816 -7.42578,-9.8105 7.55664,-3.7559 15.91016,0.9278 3.44726,1.9883 9.01563,-2.254 1.85742,-2.121 1.58985,2.3867 1.59179,-0.1328 1.98828,-4.1094 0.13282,-5.1719 -2.89454,-2.1055 0.42969,-2.2461 2.51953,0.1329 1.9336,-3.8692 0.13281,-4.5078 -2.91602,-2.6504 1.98828,-5.834 5.83399,4.6407 0.13281,7.1601 1.85547,2.1211 4.24219,-0.3984 1.02148,2.7675 2.47071,1.9141 2.91601,-0.086 -0.5293,-5.3028 6.36329,-2.1211 -1.5918,-5.8339 -7.68945,3.7129 -3.7129,-3.1817 9.01563,-7.6914 -0.26367,-1.5898 -3.97852,-1.5918 0.26563,-4.2422 -1.85547,-1.3262 -0.53125,-9.5449 4.77344,0.5293 -1.06055,-7.9551 -8.75,-5.5684 1.06055,-1.5898 -3.1836,-1.8574 -2.65039,1.0605 -9.81054,-5.5683 -16.44141,-0.795 -2.91602,-12.9941 -3.00586,-3.0039 -4.24218,-8.2207 3.97656,-2.916 -2.91602,-15.1153 2.91602,-1.3261 -1.32617,-6.3633 -7.68946,-1.8555 -8.48437,-18.5625 19.88672,-15.1152 2.91797,1.5918 7.42382,-5.0371 0.26563,-5.834 6.62891,-3.7129 -2.91797,-11.4023 5.03906,3.7128 2.65234,-4.7734 -1.06054,-7.1601 -2.91797,-1.8555 -0.79492,4.2422 -4.24219,1.5918 -0.79688,-6.0996 1.85743,-0.795 -1.06055,-5.5683 6.36719,-0.4785 -1.5,-7.875 1.875,-3.375 3.375,0.75 h 1.125 v -4.125 l 4.875,-0.75 1.125,1.875 2.625,-2.25 6.75,-16.125 -6.375,-6.375 -0.75,-4.5 -3.75,1.875 -1.5,-4.125 7.5,-3 v -2.625 l -6.75,-3.375 0.75,-5.625 -8.25,-3 -3,-7.875 1.875,-1.125 -0.75,-3.75 -6.375,-1.125 -5.625,-6 -2.25,0.375 -2.59375,-3.2207 5.30468,-1.5918 6.09766,-8.4844 9.28125,-3.1836 1.32617,-1.0606 2.83399,0.5411 2.625,0.375 8.25,-3 -1.125,-22.5 1.125,-3 6,-3 2.25,1.5 4.5,-3.375 -2.625,-4.125 1.5,-2.625 -0.75,-10.125 -0.75,-1.875 v -7.875 l -11.99024,-2.875 -12.72851,-7.9551 z m -170.83789,93.9434 c -0.12597,0.01 -0.26562,0.053 -0.45312,0.1465 -0.75,0.375 -1.3125,1.3125 -1.125,1.875 0.1875,0.5625 2.0625,0.75 3,0.75 0.9375,0 0.1875,-1.875 0.1875,-1.875 -0.98438,-0.5625 -1.23145,-0.9145 -1.60938,-0.8965 z m 8.74805,23.7812 v 0 c -0.0782,-0.021 -0.1616,-0.022 -0.25,0 -0.10107,0.025 -0.20898,0.08 -0.32617,0.1738 -0.9375,0.75 -1.3125,2.4375 -0.75,2.8125 0.5625,0.375 1.6875,0.375 2.4375,0.5625 0.75,0.1875 1.3125,0.75 1.125,-0.375 -0.1875,-1.125 -0.9375,-1.875 -0.9375,-1.875 -0.43067,-0.1436 -0.75129,-1.166 -1.29883,-1.3008 z m 7.0664,25.1817 c -0.62403,0.026 -1.22069,0.4492 -1.08007,0.8711 0.1875,0.5625 1.5,1.3125 1.5,2.0625 0,0.75 0,1.3125 0.5625,2.0625 0.5625,0.75 1.875,1.3125 2.4375,0.9375 0.5625,-0.375 1.5,-1.3125 0.1875,-1.875 -1.3125,-0.5625 -1.6875,-0.1875 -1.6875,-1.125 0,-0.9375 -1.3125,-2.8125 -1.3125,-2.8125 -0.1875,-0.094 -0.39942,-0.1311 -0.60743,-0.1211 z m -14.2207,21.8437 c -0.27466,0.022 -0.47657,0.2149 -0.54687,0.7774 -0.1875,1.5 -0.1875,2.625 0.75,3 0.9375,0.375 2.8125,0.1875 3,1.125 0.1875,0.9375 -0.1875,1.3125 -0.1875,2.25 0,0.9375 0.75,1.875 1.125,2.25 0.375,0.375 0.9375,1.3125 1.5,1.125 0.5625,-0.1875 1.125,-1.5 1.125,-1.5 0,-0.375 0.5625,-2.625 -0.1875,-3.5625 -0.75,-0.9375 -0.1875,-0.75 -1.6875,-0.9375 -1.5,-0.1875 -1.125,-0.75 -1.6875,-2.0625 -0.5625,-1.3125 -0.5625,-2.0625 -1.5,-2.0625 -0.58594,0 -1.24537,-0.4394 -1.70313,-0.4024 z m 7.1582,11.8027 c -0.84082,-0.01 -1.68163,0.5059 -1.51757,1.1622 0.1875,0.75 -0.1875,0.5625 -0.1875,1.5 0,0.9375 0.375,1.875 0.375,1.875 0,0 -1.5,0.375 -1.875,0.1875 -0.375,-0.1875 -1.3125,-0.75 -1.6875,-0.5625 -0.375,0.1875 -0.5625,1.125 0.1875,1.875 0.75,0.75 2.4375,1.3125 3,1.125 0.5625,-0.1875 1.125,-0.75 1.6875,-0.75 0.5625,0 1.875,0.9375 2.25,1.125 0.375,0.1875 0.9375,0.1875 1.125,-0.1875 0.1875,-0.375 -0.1875,-1.875 0,-2.25 0.1875,-0.375 1.3125,-0.1875 1.6875,0.375 0.375,0.5625 1.125,0.75 1.3125,0.375 0.1875,-0.375 1.125,-1.125 0.375,-2.0625 -0.75,-0.9375 -2.8125,-2.625 -2.8125,-2.625 -1.6875,-0.75 -2.625,-0.9375 -3.5625,-1.125 -0.11719,-0.023 -0.23731,-0.037 -0.35743,-0.037 z m -11.45507,0.5997 c -0.9375,0 -1.3125,1.875 -1.125,2.625 0.1875,0.75 1.125,0.75 1.125,0.75 0,0 1.3125,-0.75 1.3125,0.1875 0,0.9375 -0.5625,1.5 -0.375,2.0625 0.1875,0.5625 2.25,2.4375 3.9375,3.5625 1.6875,1.125 1.875,1.6875 2.625,1.6875 0.75,0 0.1875,-1.6875 -0.375,-2.25 -0.5625,-0.5625 -2.25,-2.4375 -3,-2.8125 -0.75,-0.375 -0.5625,-1.6875 -0.375,-2.4375 0,0 1.125,0.1875 1.5,-0.1875 0.375,-0.375 -0.9375,-1.3125 -1.3125,-2.25 -0.375,-0.9375 -3,-0.9375 -3.9375,-0.9375 z m 20.74414,3.3144 c -0.23401,-0.016 -0.4707,0.037 -0.68164,0.2481 -0.5625,0.5625 -1.3125,0.75 -0.5625,1.3125 0.75,0.5625 0.5625,1.3125 1.3125,0.5625 0.75,-0.75 1.125,-1.5 1.125,-1.5 l -0.1875,-0.375 c -0.23438,0 -0.61584,-0.2211 -1.00586,-0.2481 z m 3.04687,1.791 c -0.21387,0 -0.40039,0.098 -0.54101,0.3321 -0.5625,0.9375 -0.75,1.875 0,1.875 0.75,0 0.75,-0.375 1.5,-0.1875 0.75,0.1875 1.5,0.9375 1.875,0.75 0.375,-0.1875 1.3125,-0.9375 0.5625,-1.3125 -0.75,-0.375 -1.3125,-0.375 -1.3125,-0.375 -0.5625,-0.2813 -1.44239,-1.0921 -2.08399,-1.0821 z m 2.24024,7.8203 v 0 c -0.0575,-0.019 -0.10935,-0.02 -0.15625,0 -0.375,0.1875 -1.5,1.5 -0.75,1.6875 0.75,0.1875 1.6875,1.5 2.0625,1.6875 0.375,0.1875 1.6875,0.5625 1.3125,-0.375 -0.375,-0.9375 -0.9375,-1.5 -0.9375,-1.5 -0.49219,-0.3281 -1.12878,-1.3732 -1.53125,-1.5039 z m 6.13085,9.7793 c -0.13477,-0.018 -0.2871,0.029 -0.4746,0.17 -0.75,0.5625 -0.1875,1.5 0.5625,1.875 0.75,0.375 1.3125,0.5625 2.25,1.125 0.9375,0.5625 1.875,0.5625 1.875,0.5625 l -0.1875,-1.5 c 0,0 -2.0625,-0.5625 -2.8125,-1.125 -0.5625,-0.4219 -0.8086,-1.0545 -1.2129,-1.1075 z m -41.23242,20.1407 c -0.79549,0 -1.85592,-6e-4 -2.12109,0.7949 -0.26516,0.7955 -1.06066,1.3256 0,2.1211 1.06066,0.7955 1.32606,-1.0606 2.38672,-1.0606 1.06066,0 -0.26563,-1.8554 -0.26563,-1.8554 z m 0.2461,15.0937 c -0.50961,-0.013 -1.50551,0.088 -1.30664,1.082 0.26517,1.3258 2.12155,2.3854 2.38672,1.5899 0.26515,-0.7955 -0.79493,-2.6504 -0.79493,-2.6504 0,0 -0.11528,-0.022 -0.28515,-0.022 z m -1.67188,3.4414 c -0.0502,-0.011 -0.0994,-0.01 -0.14453,0.01 -0.12016,0.05 -0.21886,0.2155 -0.28516,0.5469 -0.26517,1.3258 2.91602,3.713 2.91602,3.7128 1.06067,0.5303 2.65281,2.1202 2.91797,1.5899 0.26517,-0.5303 0.52986,-0.5296 -0.26563,-1.8555 -0.7955,-1.3258 -3.44623,-1.8568 -3.97656,-2.6523 -0.34803,-0.522 -0.81022,-1.2726 -1.16211,-1.3516 z m 12.02149,2.6328 c -0.1173,0.015 -0.20421,0.1117 -0.25391,0.3106 -0.26516,1.0606 1.32709,2.6522 1.85742,3.7129 0.53033,1.0607 0.26447,2.1205 1.85547,2.916 1.59099,0.7955 2.38569,1.3252 2.91602,0.7949 0.53033,-0.5303 -0.26368,-1.8555 -0.26368,-1.8555 -1.59099,-0.7955 -2.12144,-1.5906 -3.44726,-3.1816 -1.07723,-1.2926 -2.15574,-2.7613 -2.66406,-2.6973 z m 5.33984,0.8535 c -0.17401,0.037 -0.28906,0.1861 -0.28906,0.5176 0,1.3259 0.53021,2.6514 1.06054,3.1817 0.53033,0.5304 1.58985,0.2646 1.58985,-0.2657 0,-0.5304 -0.79492,-2.6501 -0.79492,-2.6504 0,0 -1.04436,-0.8951 -1.56641,-0.7832 z m -9.37109,3.7989 c -0.26516,-0.033 -0.4653,0.033 -0.73047,0.166 -0.53033,0.2652 -0.26517,1.3252 0,1.8555 0.26516,0.5304 0.53125,5.8339 0.53125,5.8339 0.53033,0.5303 2.65039,2.9176 2.65039,1.5918 0,-1.3259 0.53033,-3.1825 0,-3.7129 -0.53033,-0.5303 -1.85605,-1.3261 -1.06055,-2.3867 0.79549,-1.0607 0.79699,-2.3857 -0.26367,-2.916 -0.53033,-0.2652 -0.86179,-0.3986 -1.12695,-0.4316 z m 13.27929,0.084 c -0.0798,-0.01 -0.1544,0.016 -0.2207,0.082 -0.53033,0.5303 -0.79492,1.5917 -0.79492,2.6523 0,1.0607 -0.26574,1.0591 0.79492,1.3243 1.06066,0.2651 1.5918,-1.3243 1.5918,-1.3243 v -0.5312 c 0,-0.464 -0.81281,-2.1451 -1.3711,-2.2031 z m -5.23437,10.0273 v 0 c -0.0854,-0.016 -0.17126,-0.015 -0.25781,0 -0.0989,0.019 -0.19748,0.061 -0.29688,0.1269 -0.7955,0.5303 -2.12109,2.7852 -2.12109,2.7852 -1.32582,0.6629 0.26505,2.2539 1.06054,2.2539 0.7955,0 1.59169,-0.5313 2.65235,0.5293 1.06066,1.0607 2.38476,1.857 2.38476,0.5312 0,-1.3259 -1.85547,-4.2441 -1.85547,-4.2441 -0.40604,-1.0151 -0.96836,-1.8754 -1.5664,-1.9844 z m -2.67383,16.2441 c -0.0803,0.01 -0.16818,0.029 -0.26758,0.062 -0.7955,0.2652 0.26563,2.6504 0.26563,2.6504 l 2.38672,1.5918 0.26367,-2.1211 c -1.85615,-1.6242 -2.08652,-2.2346 -2.64844,-2.1836 z m 0.17187,14.8399 c -0.12844,-0.016 -0.27373,6e-4 -0.43945,0.07 -1.32583,0.5303 -2.12098,1.8569 -3.18164,1.5918 -1.06066,-0.2652 -1.32652,-0.5298 -2.65234,-0.7949 -1.32583,-0.2652 -2.38672,3e-4 -2.38672,1.3261 0,1.3258 -0.52896,1.8545 0.79687,2.3848 1.32582,0.5303 3.18164,0.2656 3.18164,0.2656 0,0 -5.6e-4,1.0611 0.79493,1.3262 0.7955,0.2652 2.38671,0.2656 2.38671,0.2656 0,0 0.79585,1.8559 1.32618,2.1211 0.53033,0.2651 3.18164,0 3.18164,0 0,0 -0.26424,-2.6513 0.53125,-3.1816 0.7955,-0.5304 0.52929,-1.5918 0.52929,-1.5918 -0.53033,-0.2652 -1.59122,-0.2651 -2.38671,-1.0606 -0.69606,-0.6961 -0.78257,-2.6102 -1.68165,-2.7226 z m -7.5996,8.0254 c -0.26516,0.5304 -0.52987,1.5927 0.26562,2.123 0.7955,0.5293 1.59226,1.3248 1.85742,0.5293 0.26517,-0.7955 -0.79687,-2.1211 -0.79687,-2.1211 z m -9.29688,0.021 c -0.0994,0.029 -0.18175,0.1782 -0.24805,0.5097 -0.26517,1.3258 -0.26562,3.4473 -0.26562,3.4473 0,0 -1.3256,2.1211 -2.12109,2.1211 -0.7955,0 -1.32618,-0.5299 -1.32618,0.2656 0,0.7955 0.79641,2.1201 0.53125,2.6504 -0.26517,0.5304 -0.79653,3.7129 0.5293,3.7129 1.32582,0 2.91786,-2.3867 3.97852,-2.3867 1.06066,0 1.58973,1.8566 2.65039,0.2656 1.06066,-1.591 0.79606,-3.7115 -0.79493,-3.9766 -1.59099,-0.2652 -3.18278,-1.0619 -1.59179,-1.8574 1.59099,-0.7955 2.38717,-0.5291 2.65234,-1.5898 0.26516,-1.0607 -0.79492,-2.3867 -0.79492,-2.3867 -0.79549,0.5293 -1.06193,1.0594 -1.85742,0.5293 -0.59662,-0.3979 -1.04349,-1.3917 -1.3418,-1.3047 z m 5.87891,1.7636 c -0.18178,0.047 -0.29297,0.2705 -0.29297,0.8672 0,1.591 1.58973,2.121 2.65039,3.1817 1.06066,1.0606 2.12247,1.0606 2.91797,1.0605 0.79549,0 1.85603,-0.265 1.06054,-1.0605 -0.7955,-0.7955 -1.32617,-1.5899 -1.32617,-1.5899 -1.06065,-0.5304 -2.91739,-2.1211 -3.71289,-2.1211 -0.49719,0 -0.9939,-0.4159 -1.29687,-0.3379 z m 7.66211,1.1328 c 0,0 0.26505,1.0596 1.06054,1.5899 0.7955,0.5304 1.59077,0.7969 2.1211,0.7969 0.53033,0 0.26562,-1.3262 0.26562,-1.3262 -1.59099,-0.5303 -3.44726,-1.0606 -3.44726,-1.0606 z m -8.1875,9.2129 c -0.56348,0 -0.96072,0.065 -0.82813,0.3301 0.26516,0.5303 0.53022,1.0606 1.06055,1.0606 0.53033,0 1.32468,0.7959 1.58984,0.2656 0.26517,-0.5303 0,-1.5899 0,-1.5899 -0.53033,0 -1.25878,-0.064 -1.82226,-0.064 z m -2.68555,10.9395 c -0.53033,0 -3.44738,1.0614 -2.38672,1.5918 1.06066,0.5303 2.38717,1.0606 2.65234,0 0.26516,-1.0607 -0.26562,-1.5918 -0.26562,-1.5918 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "varsinais-suomen_hyvinvointialue",
    d: "m 301.23047,2506.7168 v 0 c -0.30246,-0.01 -0.61776,0.041 -0.94922,0.1738 -1.32582,0.5303 -2.12109,1.0625 -2.12109,2.1231 0,1.0607 9.2e-4,2.1201 0.53125,2.6504 0.5303,0.5303 0.52929,2.3871 0.52929,3.7129 0,1.3258 1.59214,2.3858 2.91797,1.8554 1.32582,-0.5303 3.44727,-0.5294 3.44727,0.5313 0,1.0606 -1.12627,2.4629 -2.98242,2.4629 -1.85616,0 -2.13477,1.747 -2.13477,2.2773 0,0.5303 2.73082,2.419 4.05664,1.8887 1.32583,-0.5303 3.97714,-0.5299 3.18164,0.2656 -0.79549,0.7955 -1.17072,2.1385 -2.94922,1.8867 -1.89325,-0.2681 -1.82341,2.6197 -0.23242,2.8848 1.59099,0.2652 3.18072,0.266 2.65039,1.5918 -0.53033,1.3259 -1.85558,1.8558 -0.79492,3.1816 1.06066,1.3258 1.48775,1.4274 2.14062,2.3438 0.65286,0.9164 1.14454,1.6426 1.70704,3.1426 0.5625,1.5 0.9375,1.3125 0.5625,1.875 -0.375,0.5625 0,1.6875 0.1875,2.8125 0.1875,1.125 2.0625,-0.375 2.8125,0.375 0.75,0.75 1.3125,3.5625 1.3125,4.125 0,0.5625 -0.9375,0.9375 -1.5,1.875 -0.5625,0.9375 0.1875,2.25 1.125,3 0.9375,0.75 0.375,2.25 0.375,3.375 0,1.125 -0.9375,2.0625 -1.125,1.6875 -0.1875,-0.375 -0.5625,-1.125 -0.5625,-1.5 0,-0.375 -1.875,-2.8125 -2.0625,-3.375 -0.11299,-0.339 -0.43948,-0.2559 -0.8379,-0.064 -0.26274,0.1259 -0.55155,0.2904 -0.8496,0.4395 -0.75,0.375 -1.875,0.1875 -2.625,0.1875 -0.75,0 -1.875,-0.375 -2.4375,-1.5 -0.5625,-1.125 0,-0.375 1.125,-0.9375 1.125,-0.5625 0.9375,-0.5625 1.6875,-0.5625 0.75,0 1.6875,0.9375 2.25,1.125 0.5625,0.1875 0.375,-3 0.375,-3.75 0,-0.75 -1.3125,-2.0625 -1.875,-2.25 -0.5625,-0.1875 -2.0625,-0.9375 -2.0625,-1.3125 0,-0.375 -0.75,-1.3125 -0.75,-1.3125 0,0 -2.0625,-1.875 -2.0625,-2.8125 0,-0.9375 -0.5625,-1.5 -1.125,-1.6875 -0.5625,-0.1875 -1.6875,-0.75 -1.875,-1.5 -0.1875,-0.75 -0.75,-1.5 -0.75,-2.4375 0,-0.9375 -0.9375,-2.25 -2.0625,-3.5625 -0.42188,-0.4922 -0.7909,-0.668 -1.11719,-0.6856 -0.54382,-0.029 -0.96875,0.3809 -1.32031,0.4981 -0.5625,0.1875 -0.9375,2.0625 -1.875,2.25 -0.9375,0.1875 -1.875,0 -2.4375,0.75 -0.5625,0.75 -0.375,2.0625 -0.9375,2.25 -0.5625,0.1875 -0.9375,1.5 -0.5625,2.0625 0.375,0.5625 2.0625,0.75 3.375,1.125 1.3125,0.375 4.875,3 5.4375,4.125 0.5625,1.125 -0.75,2.8125 -0.75,2.8125 0,0 -0.9375,-0.1875 -1.3125,-0.375 -0.375,-0.1875 -0.75,0.5625 -0.5625,1.125 0.1875,0.5625 1.875,3 1.875,4.125 0,1.125 -1.3125,-0.1875 -2.0625,-0.1875 -0.75,0 -1.875,1.3125 -2.25,1.875 -0.375,0.5625 0.1875,0.75 0.75,1.5 0.5625,0.75 3,2.625 3.1875,3.75 0.1875,1.125 -1.125,0.5625 -2.25,0.1875 -1.125,-0.375 -2.0625,-3.5625 -2.4375,-4.5 -0.375,-0.9375 -2.8125,-2.25 -3.75,-2.4375 -0.9375,-0.1875 -1.6875,1.125 -2.8125,2.25 -1.125,1.125 -3,2.625 -3,3 0,0.375 0.9375,1.125 0.75,1.875 -0.1875,0.75 0.375,1.125 1.6875,1.5 1.3125,0.375 2.0625,0.375 3,0.75 0.9375,0.375 1.875,0.5625 2.4375,0.1875 0.5625,-0.375 1.125,0 1.6875,0.375 0.5625,0.375 1.5,1.875 1.875,1.3125 0.375,-0.5625 2.0625,0 2.625,-1.125 0.5625,-1.125 -1.5,-0.375 -2.4375,-0.5625 -0.9375,-0.1875 -2.625,-0.9375 -3.5625,-1.6875 -0.9375,-0.75 0.5625,-0.9375 1.5,-0.75 0.9375,0.1875 1.5,0.75 2.4375,1.3125 0.9375,0.5625 3.1875,0.1875 3.9375,0.1875 0.75,0 1.6875,0.9375 2.8125,1.3125 1.125,0.375 2.25,-0.5625 2.8125,-0.9375 0.5625,-0.375 -0.1875,-1.875 0.1875,-3 0.375,-1.125 0.75,0.1875 1.3125,1.125 0.5625,0.9375 0.1875,1.5 0.5625,2.0625 0.375,0.5625 2.4375,0.75 3,0.75 0.5625,0 1.5,-0.375 3,0.1875 1.5,0.5625 0.9375,1.3125 0.5625,2.625 -0.375,1.3125 -2.0625,-0.1875 -2.4375,0 -0.375,0.1875 -0.5625,1.6875 -1.125,2.0625 -0.5625,0.375 -2.25,-2.0625 -2.625,-2.25 -0.375,-0.1875 -2.25,0.75 -2.8125,0.9375 -0.5625,0.1875 -0.75,-0.375 -1.5,-1.3125 -0.75,-0.9375 -1.875,0 -2.4375,0 -0.5625,0 -0.375,1.125 -0.75,1.875 -0.375,0.75 -2.4375,1.3125 -2.8125,1.3125 -0.375,0 -2.0625,0.375 -2.25,0.9375 -0.1875,0.5625 1.125,1.5 1.875,1.875 0.75,0.375 3.75,1.3125 4.125,1.5 0.375,0.1875 0.9375,0.9375 0.1875,1.125 -0.75,0.1875 -1.875,1.6875 -2.625,2.25 -0.75,0.5625 0.9375,1.5 2.4375,1.875 1.5,0.375 -0.375,3 -0.375,3 0,0 0.1875,1.6875 0.1875,2.25 0,0.5625 0.75,0.375 1.125,0.375 0.375,0 1.125,-1.125 1.6875,-1.125 0.5625,0 2.25,0.375 3.1875,0.9375 0.9375,0.5625 -0.75,1.875 -0.9375,2.25 -0.1875,0.375 1.125,0.9375 1.125,1.6875 0,0.75 -1.3125,0.375 -1.875,0.375 -0.5625,0 -0.9375,1.3125 -0.9375,2.0625 0,0.75 0.75,0.9375 1.3125,1.125 0.5625,0.1875 1.3125,0.375 1.6875,0.75 0.375,0.375 0.875,3 0.875,3 -0.375,0 -3,1.3125 -3,1.3125 0,0 0,0.75 0.75,1.3125 0.75,0.5625 0.5625,1.125 0.9375,2.25 0.375,1.125 2.625,0.9375 3.375,1.125 0.75,0.1875 0.5625,1.6875 0.9375,3 0.375,1.3125 0.9375,1.125 1.6875,1.5 0.75,0.375 1.125,1.125 0.5625,1.3125 -0.5625,0.1875 -2.4375,0.375 -2.625,0.75 -0.1875,0.375 0.5625,1.125 1.125,2.25 0.5625,1.125 -0.1875,1.3125 -0.9375,1.3125 -0.75,0 -1.5,0.1875 -1.5,0.5625 0,0.375 1.5,0.5625 2.4375,0.9375 0.9375,0.375 0,2.0625 0.5625,2.4375 0.5625,0.375 2.25,2.4375 2.0625,2.8125 -0.1875,0.375 -1.5,0.75 -1.875,0.75 -0.375,0 -1.3125,-0.5625 -1.5,-1.125 -0.1875,-0.5625 -1.3125,-0.75 -2.4375,-0.75 -1.125,0 -1.125,-1.3125 -1.6875,-2.0625 -0.5625,-0.75 -1.3125,0.1875 -2.4375,0.375 -1.125,0.1875 -1.5,-0.75 -2.25,-1.3125 -0.75,-0.5625 0.1875,-0.75 0.9375,-0.9375 0.75,-0.1875 2.25,-0.1875 3.1875,-0.1875 0.9375,0 2.625,-0.1875 2.25,-0.5625 -0.375,-0.375 -0.375,-1.875 -0.375,-1.875 l 1.3125,-1.125 c 0,0 -0.9375,-1.5 -1.125,-2.4375 -0.1875,-0.9375 0,-1.125 0.1875,-1.6875 0.1875,-0.5625 -1.125,-1.3125 -1.6875,-1.6875 -0.5625,-0.375 -0.1875,-0.75 0,-1.3125 0.1875,-0.5625 -0.9375,-1.125 -1.5,-1.3125 -0.5625,-0.1875 -1.875,-0.9375 -3,-0.9375 -1.125,0 0,0.1875 0.75,1.125 0.75,0.9375 0,0.9375 0,1.3125 0,0.375 0.5625,0.75 1.5,1.125 0.9375,0.375 -0.9375,0.9375 -1.5,1.3125 -0.5625,0.375 0.9375,0.9375 0.75,1.3125 -0.1875,0.375 -0.375,0 -0.75,0 -0.375,0 -1.5,0.375 -1.3125,1.3125 0.1875,0.9375 0.75,0.5625 2.0625,0.75 1.3125,0.1875 0.375,1.5 0,1.5 -0.375,0 -2.25,0.75 -3,1.3125 -0.75,0.5625 -0.1875,0.5625 -0.1875,1.3125 0,0.75 -0.75,1.6875 -0.75,1.6875 0,0 -3,2.25 -3,2.8125 0,0.5625 1.3125,0.5625 2.25,1.125 0.9375,0.5625 -0.375,1.3125 -0.75,2.25 -0.375,0.9375 -0.5625,-0.375 -1.125,-0.5625 -0.5625,-0.1875 -0.5625,0.5625 -0.75,1.5 -0.1875,0.9375 -1.125,0.75 -1.3125,1.6875 -0.1875,0.9375 0.75,1.3125 1.5,1.5 0.75,0.1875 2.0625,1.3125 2.8125,2.25 0.75,0.9375 -0.375,2.0625 0.1875,3.5625 0.5625,1.5 0.9375,0.9375 2.0625,1.5 1.125,0.5625 0.75,-0.9375 1.875,-0.9375 1.125,0 -0.1875,2.0625 0.375,2.4375 0.5625,0.375 1.5,0.75 2.4375,0.75 0.9375,0 1.125,1.5 2.0625,1.3125 0.9375,-0.1875 1.125,-1.875 1.5,-1.125 0.375,0.75 -0.5625,1.6875 -0.9375,2.25 -0.375,0.5625 1.125,0.75 2.0625,1.125 0.9375,0.375 0.75,1.3125 0.5625,1.6875 -0.16201,0.324 -0.73973,0.5367 -1.25782,1.1855 -0.0815,0.1021 -0.1657,0.187 -0.24218,0.3145 -0.5625,0.9375 -1.5,0.1875 -1.6875,-0.9375 -0.14063,-0.8438 -0.17481,-0.9493 -0.3418,-0.9493 -0.0557,0 -0.12695,0.012 -0.2207,0.012 -0.375,0 -0.5625,0.9375 -1.3125,1.6875 -0.36057,0.3605 -0.45764,0.066 -0.46485,-0.3946 -0.008,-0.4972 0.0899,-1.1884 0.0899,-1.4804 0,-0.5625 -0.1875,-2.25 -0.375,-3.1875 -0.0703,-0.3516 -0.21949,-0.4399 -0.38868,-0.3926 -0.28199,0.079 -0.61913,0.5332 -0.73632,0.7676 -0.1875,0.375 -0.375,1.3125 -0.9375,1.125 -0.5625,-0.1875 -1.5,0.9375 -1.3125,1.875 0.1875,0.9375 0.75,0.75 1.6875,1.125 0.9375,0.375 0.375,0.9375 0.375,1.3125 0,0.074 0.0553,0.1556 0.13476,0.2402 0.32195,0.3426 1.21301,0.7344 2.11524,0.8848 1.125,0.1875 0.9375,1.125 0.5625,2.0625 -0.375,0.9375 -0.75,1.875 -0.5625,2.8125 0.1875,0.9375 2.8125,3.9375 3.1875,4.5 0.375,0.5625 2.625,2.0625 3.5625,2.625 0.9375,0.5625 1.3125,-0.1875 1.875,-1.125 0.5625,-0.9375 -0.75,-1.5 -0.1875,-2.25 0.5625,-0.75 0.5625,0.375 1.3125,0.5625 0.75,0.1875 0.5625,-0.1875 0.9375,-0.9375 0.375,-0.75 0.75,-1.3125 1.125,-1.125 0.375,0.1875 1.5,1.125 1.6875,1.875 0.1875,0.75 -2.625,1.875 -2.8125,2.4375 -0.1875,0.5625 2.8125,4.125 3.75,4.6875 0.9375,0.5625 2.0625,0 3.1875,0 1.125,0 0,0.9375 -0.5625,1.125 -0.5625,0.1875 -0.5625,1.5 0.375,2.0625 0.9375,0.5625 0.75,3.75 1.6875,4.3125 0.9375,0.5625 1.875,2.4375 2.4375,3.5625 0.5625,1.125 0.9375,2.625 -0.375,2.8125 -1.3125,0.1875 -1.6875,0.75 -2.25,1.875 -0.5625,1.125 -0.75,3.5625 -0.9375,4.125 -0.1875,0.5625 0.75,0.5625 1.875,0.5625 1.125,0 1.875,-0.5625 2.0625,-0.9375 0.1875,-0.375 1.6875,-0.75 2.8125,-0.5625 1.125,0.1875 1.3125,-1.3125 2.0625,-1.875 0.75,-0.5625 3.5625,-5.875 3.5625,-5.875 0.5625,-1.3125 -0.1875,-2.25 -0.1875,-2.625 0,-0.375 1.125,-0.75 2.0625,-1.125 0.9375,-0.375 0.9375,-1.125 1.125,-2.625 0.1875,-1.5 -0.375,-1.5 -1.125,-1.6875 -0.75,-0.1875 -0.9375,-1.3125 -0.75,-2.25 0.1875,-0.9375 1.3125,-0.5625 1.875,-1.125 0.5625,-0.5625 -0.1875,-1.6875 -0.75,-2.625 -0.5625,-0.9375 0.1875,-0.75 1.6875,-1.5 1.5,-0.75 1.6875,0.1875 2.8125,0.1875 1.125,0 1.5,-0.75 1.875,-0.9375 0.11823,-0.059 0.3032,-0.031 0.50976,0.023 0.44859,0.1189 1.03921,0.4107 1.55274,0.5391 0.75,0.1875 0.375,-0.9375 0.9375,-1.3125 0.5625,-0.375 2.0625,-0.1875 3.375,-0.1875 1.3125,0 1.5,-3.375 2.8125,-4.5 1.3125,-1.125 6,-5.4375 6.5625,-6 0.5625,-0.5625 1.6875,-0.375 2.625,0 0.9375,0.375 -0.1875,1.3125 -0.375,1.875 -0.1875,0.5625 0.1875,5.0625 -0.1875,5.0625 -0.375,0 -1.3125,0.1875 -2.25,0.5625 -0.9375,0.375 -0.1875,1.125 0.375,1.5 0.5625,0.375 1.125,1.5 1.125,2.0625 0,0.3276 -0.82308,0.9752 -1.51368,1.6796 -0.49495,0.5049 -0.92382,1.0382 -0.92382,1.5079 0,1.125 -0.375,1.5 -0.375,1.5 0,0 -2.0625,1.125 -2.0625,1.6875 0,0.5625 1.125,1.5 1.6875,2.25 0.5625,0.75 -0.9375,0.5625 -1.5,0.75 -0.5625,0.1875 -0.375,0.9375 0.375,1.6875 0.75,0.75 0.75,3.375 0.1875,4.3125 -0.5625,0.9375 -0.9375,1.875 -0.9375,2.625 0,0.75 -1.125,2.0625 -2.25,2.8125 -0.89401,0.596 -0.60477,1.5626 -0.25977,2.8691 0.0891,0.3376 0.18277,0.6834 0.25977,1.0684 0.375,1.875 -2.0625,1.6875 -2.0625,1.6875 0,0 -1.875,-0.375 -2.25,-0.5625 -0.375,-0.1875 -2.25,1.5 -2.25,1.5 0,0 -2.25,0.9375 -2.4375,1.3125 -0.1875,0.375 -0.375,2.25 0.375,3.375 0.75,1.125 1.875,1.3125 2.625,1.875 0.75,0.5625 1.3125,-0.375 1.5,-1.5 0.1875,-1.125 -0.9375,-2.0625 -0.1875,-2.625 0.75,-0.5625 0.1875,-1.875 0.9375,-1.6875 0.75,0.1875 1.875,1.125 2.8125,1.3125 0.9375,0.1875 2.25,-0.1875 2.4375,-1.875 0.1875,-1.6875 1.3125,-0.9375 2.0625,0 0.75,0.9375 0.75,0.1875 1.6875,0.5625 0.9375,0.375 1.5,0.75 2.4375,2.25 0.9375,1.5 1.3125,2.25 2.8125,2.8125 1.5,0.5625 0.5625,-0.5625 0.75,-0.9375 0.1875,-0.375 2.4375,-1.875 2.0625,-1.875 -0.375,0 -1.875,-2.25 -2.25,-2.625 -0.375,-0.375 -0.1875,-1.5 0,-2.25 0.092,-0.3681 -0.26814,-0.9614 -0.65821,-1.4707 -0.40476,-0.5286 -0.84179,-0.9668 -0.84179,-0.9668 0,0 1.3125,-2.25 0.9375,-2.8125 -0.375,-0.5625 -0.75,-2.8125 -0.9375,-3.5625 -0.1875,-0.75 -0.1875,-2.25 0.375,-2.625 0.5625,-0.375 1.125,0.1875 1.6875,0.5625 0.5625,0.375 0.5625,1.3125 1.3125,1.3125 0.75,0 0.75,-0.75 0.75,-1.5 0,-0.75 0.375,-1.125 1.3125,-1.125 0.9375,0 1.3125,0.75 2.0625,1.125 0.75,0.375 1.125,0.5625 0.75,1.125 -0.375,0.5625 -1.125,0 -1.875,0.1875 -0.75,0.1875 0.375,2.4375 0.375,2.8125 0,0.375 0,1.5 0.375,2.4375 0.375,0.9375 1.3125,0.1875 2.0625,-0.5625 0.75,-0.75 0,-1.3125 0.5625,-1.3125 0.5625,0 1.6875,-1.5 2.8125,-1.3125 1.125,0.1875 -0.5625,1.5 0.1875,3.1875 0.75,1.6875 0.375,3.1875 0,3.75 -0.375,0.5625 -0.1875,0.9375 0,1.3125 0.1875,0.375 1.5,0.5625 2.0625,0.1875 0.5625,-0.375 1.125,-1.5 1.6875,-1.6875 0.5625,-0.1875 0.9375,0.5625 0.75,0.9375 -0.1875,0.375 -0.9375,1.5 -1.5,1.875 -0.5625,0.375 -0.75,2.625 -0.5625,3.375 0.15252,0.6101 1.9026,1.4556 2.75781,1.5527 0.19612,0.022 0.35973,0.017 0.42969,-0.053 0.375,-0.375 1.5,-1.3125 2.25,-1.3125 0.75,0 0.375,2.0625 0.1875,2.8125 -0.1875,0.75 1.5,3 1.5,3.375 0,0.375 -0.9375,0.375 -1.6875,0.375 -0.75,0 -1.125,1.3125 -0.75,1.875 0.375,0.5625 1.875,1.875 2.4375,2.0625 0.5625,0.1875 1.6875,0 2.625,0 0.9375,0 2.625,3.1875 3.1875,3.375 0.5625,0.1875 1.5,0 2.8125,0.1875 1.07797,0.154 0.5212,-0.08 0.49218,-0.7891 -0.006,-0.1542 0.003,-0.3224 0.0703,-0.5234 0.375,-1.125 1.3125,-2.4375 1.3125,-2.4375 0,0 0.5625,-1.5 0,-2.0625 -0.5625,-0.5625 0.375,-2.25 0.84375,-1.875 0.46875,0.375 0.46875,1.125 1.40625,2.0625 0.16471,0.1647 0.23234,0.3772 0.23828,0.6152 0.0279,1.1166 -1.39622,2.8256 -1.55078,3.1348 -0.1875,0.375 0,1.125 0.75,1.125 0.75,0 1.5,0.1875 1.6875,0.75 0.1875,0.5625 -0.9375,1.3125 -0.375,1.6875 0.5625,0.375 1.5,0 2.25,-0.375 0.75,-0.375 2.4375,0.75 2.4375,0.75 0,0 1.5,-0.5625 2.8125,-1.3125 1.3125,-0.75 1.125,0.5625 1.6875,1.125 0.5625,0.5625 1.6875,0.1875 2.4375,0.5625 0.75,0.375 -0.5625,1.3125 0.375,2.25 0.9375,0.9375 1.5,3.1875 2.625,3.5625 1.125,0.375 1.6875,3.5625 3,3.75 1.22877,0.1755 1.18506,0.045 2.24609,0.4863 0.0723,0.03 0.10768,0.04 0.19141,0.076 1.3125,0.5625 -0.5625,4.875 -0.1875,6 0.375,1.125 1.6875,0.375 3.1875,0.375 1.5,0 1.875,-0.375 3.5625,-0.375 1.6875,0 3.75,-1.125 5.25,-1.5 1.5,-0.375 4.875,-1.3125 6.375,-1.3125 1.5,0 1.3125,-1.125 3.1875,-1.875 1.875,-0.75 2.72965,0.054 3.39257,0.1875 1.12695,0.3977 1.25874,-0.929 1.78907,-1.7247 0.53033,-0.7953 1.32629,-0.5292 2.51953,-0.5292 1.19324,0 1.32535,1.7225 -0.26563,2.7832 -1.591,1.0606 -2.51931,2.7843 -2.38672,3.4472 0.13258,0.6629 -0.9275,1.0617 -0.79492,1.7246 0.13259,0.6629 2.25322,2.6504 4.10938,2.6504 1.85616,0 4.90717,0.5313 5.4375,0.5313 0.53033,0 0.92693,-0.6621 1.58984,-0.6621 0.66292,0 0.39844,0.6628 0.39844,1.0605 0,0.3978 0.9267,0.6621 1.45703,0.6621 0.53033,0 0.26678,1.1936 0.92969,1.3262 0.66291,0.1326 2.25264,-1.0613 2.65039,-1.459 0.11892,-0.1189 0.82955,-0.9013 1.37695,-1.4961 1.28349,-1.3944 2.94498,-3.249 3.13086,-3.8066 0.26517,-0.7955 0.53068,-1.592 1.32617,-1.7246 0.7955,-0.1326 0.92797,0.3992 1.06055,0.9297 0.13258,0.5302 -0.79561,2.12 -1.19336,2.6503 -0.39775,0.5303 -0.92819,1.4597 -1.19336,1.8575 -0.2062,0.3092 -1.6029,1.4126 -2.28125,2.0781 -0.19397,0.1903 -0.33966,0.351 -0.36914,0.4394 -0.13258,0.3978 -0.39822,1.5925 -0.26563,1.9903 0.13258,0.3977 -1.32605,2.2523 -2.38671,3.5781 -1.06066,1.3258 -1.85616,1.4588 -2.25391,1.3262 -0.39775,-0.1326 -1.32514,-0.9278 -1.85547,-0.9278 -0.53033,0 -1.32617,1.0602 -1.32617,1.9883 0,0.9281 0.79514,2.5201 0.92773,2.7852 0.13258,0.2652 -1.19358,1.0609 -1.32617,1.3261 -0.13258,0.2651 -0.13304,0.7954 -0.26562,1.0606 -0.13258,0.2652 -3.97599,3.3137 -4.77149,3.9766 -0.79549,0.6629 -0.39925,1.0611 0.26367,1.4589 0.66291,0.3977 10e-4,1.0611 -0.52929,1.3262 -0.53033,0.2652 -0.66326,-0.1331 -1.32617,-0.2656 -0.66292,-0.1326 -5.83399,5.7012 -5.83399,5.7012 0,0 -0.9275,1.192 -0.79492,1.5898 0.13258,0.3977 1.05974,0.7961 1.72265,1.459 0.66292,0.6629 -0.79457,1.0605 -1.72265,1.0605 -0.92808,0 -1.59053,0.132 -1.98828,0.795 -0.39775,0.6629 0.26528,0.9281 1.19336,1.1933 0.92808,0.2652 1.4584,1.1944 2.2539,0.6641 0.79549,-0.5303 1.1921,0.5307 1.58985,1.3261 0.39775,0.7957 0.79504,0.5293 1.98828,0.5293 1.19324,0 0.53148,-1.3251 0.66406,-1.8554 0.13259,-0.5303 0.92854,-0.3977 2.51953,-1.0606 1.591,-0.663 0.66131,-1.0615 1.32422,-1.5918 0.66292,-0.5304 0.92981,0.6639 2.12305,0.5313 1.19324,-0.1326 1.85454,-1.3262 3.57812,-2.5195 1.72356,-1.1932 2.12248,-2.1223 2.91797,-2.7852 0.7955,-0.6629 1.8549,-0.7949 2.65039,-0.7949 0.7955,0 1.85789,1.5908 2.12305,2.1211 0.26517,0.5303 -0.53022,0.5301 -1.06055,-0.1328 -0.53033,-0.6629 -1.32582,-0.7945 -2.2539,-0.5293 -0.92808,0.2652 -2.38741,1.9881 -2.78516,3.0488 -0.39775,1.0607 -2.78389,0.5311 -3.18164,1.5918 -0.39775,1.0607 -0.13361,2.2533 0.5293,3.0488 0.66291,0.7955 1.19428,-0.3972 1.7246,-0.7949 0.53033,-0.3978 1.1936,0.3975 1.32618,1.0605 0.13258,0.6629 -0.92864,0 -1.45899,0.5293 -0.53031,0.5303 -0.39843,2.1218 -0.39843,2.5196 0,0.3977 1.45863,0.2654 2.38671,0.1328 0.92807,-0.1325 1.32583,-1.1932 2.25391,-1.0606 0.92808,0.1326 -0.26436,1.3247 -0.66211,1.5899 -0.39774,0.2651 -4.77286,1.5918 -5.56836,1.5918 -0.79549,0 -1.98851,-8e-4 -2.12109,0.6621 -0.13258,0.6629 0.26482,1.0614 -1.32617,1.5918 -1.59099,0.5303 -1.98897,-0.398 -2.38672,-0.1328 -0.39775,0.2651 -0.92774,1.4579 -0.92774,1.9882 1e-5,0.5303 -1.45921,1.7251 -1.59179,1.9903 -0.13258,0.2651 1.06169,0.3965 1.7246,0.3965 0.66292,0 4.63983,-0.1328 5.30274,-0.1328 0.66291,0 1.98793,-1.9876 2.91602,-2.7833 0.92806,-0.7953 1.32721,-0.5301 3.05078,-1.0605 1.72357,-0.5303 1.9884,-1.8574 3.18164,-1.8574 1.19324,0 6.09881,-0.6628 6.76172,-1.0606 0.66291,-0.3977 2.12144,-0.1326 3.44726,0 1.32583,0.1326 2.78436,-0.2642 3.44727,-0.5293 0.66291,-0.2652 1.85465,-0.5302 2.51757,-1.0605 0.66292,-0.5303 1.85628,-0.3984 3.44727,-0.3984 1.59099,0 2.9174,-1.326 3.71289,-1.1934 0.7955,0.1326 1.72324,-0.6615 3.18164,-1.5899 1.45841,-0.9279 5.5687,-4.1111 6.89453,-5.1718 1.32582,-1.0606 1.19338,-1.4575 1.19336,-1.7227 1e-5,-0.2651 -0.9274,-0.7952 -1.85547,-0.9277 -0.92808,-0.1326 -0.26539,-1.1943 -0.13281,-1.7246 0.13259,-0.5303 1.45864,0.2648 2.38672,0.9277 0.92808,0.6629 0.66188,-1.5908 0.5293,-2.1211 -0.0739,-0.2957 0.23309,-0.6277 0.64843,-0.914 0.32973,-0.2273 0.72413,-0.4276 1.07618,-0.545 0.79549,-0.2651 0.26367,0.797 0.26367,1.9903 0,1.1932 0.53217,1.3257 1.0625,1.0605 0.53033,-0.2651 0.26436,-1.989 0.66211,-2.3867 0.39775,-0.3978 0.92807,-0.2646 2.2539,-0.7949 1.32582,-0.5304 6.09801,-2.1223 7.42383,-2.7852 1.32583,-0.6629 3.58123,-3.3141 4.24414,-3.1816 0.66293,0.1326 0.66211,0.6622 0.66211,1.8554 0,1.1932 0.92809,0.5301 2.25391,-0.1328 1.32583,-0.6629 0.79513,-1.8557 0.92773,-3.1816 0.13258,-1.3258 1.98886,-2.1203 3.44727,-2.7832 1.45841,-0.6629 1.72461,-1.5912 1.72461,-2.3867 0,-0.7955 -1.19508,-1.0612 -1.0625,-1.459 0.13258,-0.3977 1.99045,-1.5906 2.12304,-1.9883 0.13258,-0.3978 0.1311,-0.399 0.26368,-0.6641 0.13258,-0.2652 1.06193,-0.5293 1.85742,-0.5293 0.7955,0 1.45853,1.194 1.19336,2.6524 -0.26517,1.4584 -1.06112,2.7826 -2.51953,3.5781 -1.45841,0.7955 -3.71243,3.9774 -3.44727,5.5684 0.26517,1.591 -0.92762,3.1831 -1.98828,5.1718 -1.06066,1.9887 -3.31595,6.7622 -5.30469,7.0274 -1.98873,0.2651 -2.65109,1.4574 -3.04883,2.7832 -0.39775,1.3258 -1.72232,2.5202 -2.65039,2.7851 -0.92808,0.2654 -1.8572,2.1211 -1.72461,3.1817 0.13258,1.0607 -0.79492,3.0488 -0.79492,3.0488 0,0 -3.31445,2.2533 -3.31445,3.0488 0,0.7955 -2.51942,1.9899 -3.58008,3.8457 -1.06066,1.8565 -1.45852,3.4479 -3.44727,4.9063 -1.98874,1.4584 -0.79652,3.5795 0.5293,4.375 1.32583,0.7955 0.92992,2.2541 -1.1914,3.4473 -2.12132,1.1933 0.2832,3.9707 0.2832,3.9707 0,0 0.51368,1.9066 1.4707,2.5957 1.46491,1.0548 1.09571,2.1112 1.0957,2.9023 0,0.7911 5.80065,2.3731 7.11915,2.3731 1.3185,0 3.164,1.0546 3.6914,1.8457 0.5274,0.7911 -2.37304,1.5819 -2.37305,2.9004 0,1.3185 0.52731,2.3729 1.05469,3.4277 0.5274,1.0548 1.58201,-0.2635 1.84571,-1.8457 0.2637,-1.5822 2.37497,-0.7909 2.63867,-1.582 0.2637,-0.7911 -0.79102,-2.1094 -0.79102,-2.6368 0,-0.5274 1.58192,-0.7909 2.63672,-1.3183 1.0548,-0.5274 1.05458,-2.3729 2.10938,-3.6914 1.0548,-1.3185 1.05465,2.1093 1.31835,2.6367 0.2637,0.5274 -2.90027,2.9003 -3.95507,3.4277 -1.0548,0.5274 1.58194,1.0548 2.37304,0.5274 0.7911,-0.5274 2.10929,-0.7911 2.90039,-0.2637 0.7911,0.5274 -1.84564,1.582 -2.37304,1.8457 -0.5274,0.2637 -1.84573,2.1093 -1.58203,2.6367 0.22655,0.4531 0.25495,1.8736 -0.24219,2.4336 l 4.02148,3.6309 12.91992,-2.3731 7.1211,-5.8008 -0.26367,-3.4277 5.53711,-1.582 6.06445,-3.9571 1.05469,-5.0097 3.42968,-3.6914 3.69141,0.2636 -1.58203,5.0098 5.80078,5.5391 3.16406,-4.7481 4.7461,1.0547 8.17578,-1.582 10.81054,-7.3828 5.2754,0.791 2.8125,3.6914 1.8457,-2.1094 4.48242,-2.1094 0.52734,-3.164 -1.31836,-1.5821 -0.26367,-4.748 -6.59179,-7.1191 2.37304,-2.1094 1.31836,1.8457 h 2.10938 l 1.05468,-6.0645 5.53907,-5.2754 2.63672,2.9024 6.06445,-4.4844 -0.52734,-5.2734 1.58203,-1.8457 0.26367,-5.8008 -2.63672,-1.0547 0.79102,-3.166 2.90039,0.2637 3.42773,-3.6914 h 2.63672 v -6.3282 l 1.58398,-3.955 -1.05664,-8.9668 -12.91992,-0.2637 3.42774,-3.1641 -0.26368,-3.6914 3.69141,-3.957 11.60352,-0.791 2.63671,1.3203 4.48243,-4.2207 -0.26368,-4.2188 -2.10937,-2.9004 2.37305,-1.8457 -2.90039,-5.2734 6.06445,-0.5293 v -3.9551 l 3.69336,-3.4277 v -2.3731 l 1.8457,-2.9003 -7.12109,-3.9551 3.42773,-6.0664 0.26367,-2.1094 -10.76953,-3.2324 -8.95117,0.7461 -4.47461,-2.9844 -4.10156,1.8652 -2.61133,-4.4746 2.61133,-3.7305 -6.71289,-2.9824 h -7.83203 l -4.84766,-2.9844 v -3.7285 l -4.84766,-2.9843 0.37305,-4.8477 -6.33984,-1.1191 -6.33985,1.1191 -10.44336,6.3398 -7.83007,-2.6093 -1.49219,4.8476 -2.61133,-5.5937 -13.42578,-14.918 5.96875,-10.0684 5.59375,-4.4765 -11.93359,-2.6094 -1.11915,-13.4258 3.35547,-2.9824 15.04102,2.2363 -0.74414,-7.832 h 5.59375 l -0.37305,-4.8477 1.86328,-4.8476 -6.71289,-2.2383 -6.71094,-11.5605 -4.77343,-1.8418 0.52929,-4.7735 -2.65039,-3.7129 -11.40234,0.5313 -5.83398,2.1211 -5.83399,-6.0996 -2.91601,0.086 -2.47071,-1.9141 -1.02148,-2.7675 -4.24219,0.3984 -1.85547,-2.1211 -0.13281,-7.1601 -5.83399,-4.6407 -1.98828,5.834 2.91602,2.6504 -0.13281,4.5078 -1.9336,3.8692 -2.51953,-0.1329 -0.42969,2.2461 2.89454,2.1055 -0.13282,5.1719 -1.98828,4.1094 -1.59179,0.1328 -1.58985,-2.3867 -1.85742,2.121 -9.01563,2.254 -3.44726,-1.9883 -15.91016,-0.9278 -7.55664,3.7559 7.42578,9.8105 -8.48632,-3.1816 -14.31836,3.1816 -6.62891,0.2657 -7.95508,3.9785 -6.62891,-3.4473 -9.8125,6.0977 -4.50781,8.2207 -4.24219,-8.4864 -19.0996,-0.5253 -1.125,-1.5 1.6875,-3.5625 -6.9375,-9 2.625,-7.6875 -3.5625,-0.5625 -2.625,-2.625 -3,0.9375 -3.9375,-8.4375 -5.8125,-2.8125 3.1875,-4.125 -6.5625,-1.5 -3.9375,3 1.875,2.4375 -0.375,1.6875 -4.5,3.1875 -3.1875,-0.1875 -1.875,-1.5 -4.5,1.3125 -1.5,-1.3125 0.1875,-5.25 -2.625,-9.375 -5.25,6 2.25,5.625 h -6.5625 l -1.5,1.5 -2.8125,-1.5 -2.4375,1.3125 -4.875,-0.1875 -0.1875,-2.25 -3.5625,-3.5625 0.1875,-2.25 -2.4375,-1.5 -0.2461,-4.9336 c -0.0128,4e-4 -0.0264,0 -0.0391,0 -0.79549,0 -1.32606,0.2659 -2.38672,-1.8555 -1.06066,-2.1213 -1.58973,-2.9179 -2.65039,-3.9785 -1.06066,-1.0607 -2.3881,-1.5899 -3.18359,-1.5899 -0.7955,0 -2.12006,-0.5312 -2.65039,-1.5918 -0.53033,-1.0607 0.52941,-2.6513 -0.53125,-3.1816 -0.7955,-0.3977 -1.59065,-0.9454 -2.49805,-0.9707 z m -20.8125,25.5723 c -0.91003,0.028 -2.01757,0.6836 -1.68945,1.3398 0.375,0.75 1.3125,2.4375 2.0625,1.6875 0.75,-0.75 1.3125,-0.75 1.125,-1.6875 -0.1875,-0.9375 -1.125,-1.3125 -1.125,-1.3125 -0.11719,-0.027 -0.24304,-0.025 -0.37305,-0.025 z m 4.13281,1.8945 c -0.0828,-0.018 -0.15036,-0.017 -0.19726,0.01 -0.375,0.1875 -0.9375,0.75 -0.1875,1.125 0.75,0.375 0.9375,1.5 1.875,1.6875 0.9375,0.1875 2.0625,-0.375 0.75,-1.5 -0.32812,-0.1641 -1.6609,-1.1902 -2.24024,-1.3184 z m -7.13476,8.2598 c -0.5625,0.375 -1.125,0.1875 -1.125,0.9375 0,0.75 0.9375,2.0625 1.5,2.625 0.5625,0.5625 0.9375,0.9375 1.125,0 0.1875,-0.9375 0.5625,-1.125 0.1875,-1.875 -0.375,-0.75 -1.6875,-1.6875 -1.6875,-1.6875 z m 4.5,3.375 c -0.5625,0 -1.3125,0.75 -0.5625,0.9375 0.75,0.1875 1.3125,0.5625 0.9375,0.9375 -0.375,0.375 0.375,2.625 0.75,2.25 0.375,-0.375 1.125,-0.375 1.5,-1.3125 0.375,-0.9375 -0.1875,-2.25 -0.1875,-2.25 0,0 -1.875,-0.5625 -2.4375,-0.5625 z m -0.67188,6.2851 c -0.12597,0.01 -0.21872,0.09 -0.26562,0.2774 -0.1875,0.75 1.125,2.0625 1.6875,2.25 0.5625,0.1875 1.3125,1.125 1.3125,0.1875 0,-0.9375 -1.125,-1.6875 -1.125,-1.6875 -0.5625,-0.4219 -1.23145,-1.0534 -1.60938,-1.0274 z m -1.86719,8.8926 c -0.58594,0.023 -1.05468,0.164 -0.77343,0.6328 0.5625,0.9375 1.875,0.9375 1.875,1.5 0,0.5625 0.1875,1.6875 -0.75,1.3125 -0.9375,-0.375 -1.125,-2.4375 -1.875,-1.3125 -0.75,1.125 0,2.4375 -0.1875,3 -0.1875,0.5625 -0.375,1.5 0.375,1.5 0.75,0 1.5,-1.125 2.8125,-1.3125 1.3125,-0.1875 2.625,0.75 1.6875,1.125 -0.9375,0.375 -2.4375,0.9375 -2.4375,0.9375 0,0 -2.625,-0.5625 -2.8125,0.375 -0.1875,0.9375 0,2.25 1.3125,2.625 1.3125,0.375 1.6875,1.125 1.6875,1.125 0,0 -0.375,1.125 0,2.0625 0.375,0.9375 1.875,1.3125 1.875,1.3125 0,0 0.1875,-1.125 0.9375,-1.875 0.75,-0.75 1.125,-1.125 1.3125,-1.5 0.1875,-0.375 -0.375,-2.4375 -0.9375,-2.8125 -0.5625,-0.375 -0.5625,-0.9375 0,-0.9375 0.5625,0 1.6875,1.3125 1.6875,1.3125 0,0 0.9375,0.375 1.3125,0 0.375,-0.375 0.5625,-0.75 0.375,-1.3125 -0.1875,-0.5625 -0.1875,-0.75 -0.1875,-1.3125 0,-0.5625 0.5625,-0.9375 0.9375,-0.9375 0.375,0 0.75,0.75 1.125,1.3125 0.375,0.5625 1.5,1.125 1.5,-0.9375 0,-2.0625 -0.75,-2.8125 -0.75,-2.8125 0,0 1.875,1.3125 1.6875,-0.75 -0.9375,-0.375 -4.875,-0.75 -4.875,-0.75 0,0 -0.375,0.75 -1.5,0.9375 -1.125,0.1875 -1.3125,0.75 -1.875,-0.5625 -0.5625,-1.3125 -1.6875,-1.875 -2.0625,-1.875 -0.1875,0 -0.89063,-0.092 -1.47657,-0.068 z m -5.14843,5.4473 c -0.75,0.375 -1.5,0.75 -1.3125,1.5 0.1875,0.75 0.1875,1.6875 0.1875,2.0625 0,0.375 -1.125,0.375 -1.5,0.75 -0.375,0.375 -0.75,0.9375 -0.5625,1.3125 0.1875,0.375 0.1875,1.3125 0.9375,1.3125 0.75,0 1.125,-1.875 1.875,-1.875 0.75,0 1.6875,0.9375 1.6875,-0.375 0,-1.3125 -0.375,-1.125 -0.375,-1.875 0,-0.75 0.1875,-0.9375 0,-1.6875 -0.1875,-0.75 -0.9375,-1.125 -0.9375,-1.125 z m -19.5625,4.125 c -0.375,0 -1.875,0.1875 -1.875,0.5625 0,0.375 0.75,2.8125 1.875,3.375 1.125,0.5625 2.4375,1.6875 3.1875,0.75 0.75,-0.9375 -0.1875,-2.4375 -0.1875,-2.4375 -0.5625,-0.5625 -2.625,-2.25 -3,-2.25 z m 33.5,1.375 c 0,0 0.1875,2.0625 -0.5625,2.4375 -0.75,0.375 -0.75,0.375 -1.6875,0.1875 -0.9375,-0.1875 -1.3125,-0.5625 -1.5,0.375 -0.1875,0.9375 0.1875,1.3125 0.9375,2.0625 0.75,0.75 -0.1875,1.5 0.75,2.0625 0.9375,0.5625 1.875,0.75 2.4375,0.5625 0.5625,-0.1875 1.6875,-0.375 1.875,0.1875 0.1875,0.5625 -0.1875,0.9375 0.75,1.5 0.9375,0.5625 2.0625,0.375 2.4375,0.5625 0.375,0.1875 0.75,0.75 1.5,1.5 0.75,0.75 2.0625,1.5 2.4375,1.5 0.375,0 1.125,-0.9375 1.125,-1.3125 0,-0.375 0.1875,-2.625 -0.375,-2.8125 -0.5625,-0.1875 -1.5,-0.9375 -1.875,-0.5625 -0.375,0.375 -0.1875,2.0625 -1.125,1.875 -0.9375,-0.1875 -0.1875,-0.75 -0.1875,-2.0625 0,-1.3125 0.9375,-1.6875 -0.1875,-2.25 -1.125,-0.5625 -1.125,-0.5625 -1.5,0.1875 -0.375,0.75 -1.6875,1.3125 -1.875,0.375 -0.1875,-0.9375 1.875,-3 0,-3.375 -1.875,-0.375 -2.625,-0.1875 -2.4375,-0.75 0.1875,-0.5625 0.5625,-1.5 -0.9375,-2.25 z m -4.38086,5.3906 c -0.0994,0.01 -0.20117,0.053 -0.30664,0.1406 -0.84375,0.7031 0.5625,2.3438 0.375,3.0938 -0.1875,0.75 -1.3125,3 -0.1875,2.8125 1.125,-0.1875 1.125,0.1875 2.25,-1.125 1.125,-1.3125 -0.1875,-2.25 -0.5625,-2.8125 -0.32812,-0.4922 -0.87238,-2.1694 -1.56836,-2.1094 z m 5.69336,4.9219 c -0.375,0.1875 -2.0625,0.9375 -2.8125,1.125 -0.75,0.1875 -2.625,1.875 -1.875,2.25 0.75,0.375 2.25,1.6875 3.5625,0.75 1.3125,-0.9375 1.125,-2.25 1.3125,-2.8125 0.1875,-0.5625 -0.1875,-1.3125 -0.1875,-1.3125 z m -18,1.5 c -0.375,0 -2.4375,2.8125 -2.4375,2.8125 0,0 0.75,2.4375 1.125,3 0.375,0.5625 1.5,1.3125 2.25,1.875 0.75,0.5625 1.5,1.5 2.25,1.5 0.75,0 1.6875,-0.375 0.9375,-2.25 -0.75,-1.875 -2.25,-3 -3,-3.375 -0.75,-0.375 -1.6875,-0.75 -0.75,-1.3125 0.9375,-0.5625 1.125,-0.375 0.9375,-1.3125 -0.1875,-0.9375 -1.125,-0.75 -1.3125,-0.9375 z m 30.1875,0.9375 c -0.5625,0.1875 -1.3125,1.3125 -0.5625,1.5 0.75,0.1875 1.125,1.6875 1.5,0.5625 0.375,-1.125 -0.9375,-2.0625 -0.9375,-2.0625 z m -10.2793,1.7851 c -0.6873,0.077 -1.02637,0.6846 -0.5957,1.4024 0.5625,0.9375 -0.1875,2.25 0.9375,2.625 1.125,0.375 1.6875,-0.5625 2.625,-0.375 0.9375,0.1875 0.5625,-1.125 0.5625,-1.125 -0.375,0 -0.375,0 -1.3125,-0.5625 -0.9375,-0.5625 -0.375,-1.5 -1.5,-1.875 -0.14062,-0.047 -0.27528,-0.076 -0.40235,-0.09 -0.11119,-0.012 -0.21625,-0.011 -0.31445,0 z m 7.34961,2.4668 c -0.3197,-0.016 -0.60937,0.037 -0.82031,0.2481 -0.5625,0.5625 -1.6875,2.625 -0.75,3 0.9375,0.375 1.875,1.5 2.0625,0.375 0.1875,-1.125 -0.5625,-1.875 0.5625,-2.0625 1.125,-0.1875 0.5625,-1.3125 0.5625,-1.3125 -0.46875,0 -1.08435,-0.2211 -1.61719,-0.2481 z m -9.90235,6.2637 c -0.21094,-0.015 -0.43358,0.031 -0.66796,0.1719 -0.9375,0.5625 -0.1875,2.0625 -0.9375,1.875 -0.75,-0.1875 -1.6875,-0.375 -2.25,0.375 -0.5625,0.75 -1.3125,1.6875 -0.1875,2.0625 1.125,0.375 1.6875,1.875 2.25,0.75 0.5625,-1.125 1.5,-1.5 2.625,-1.5 1.125,0 1.6875,0.5625 1.875,-0.5625 0.1875,-1.125 -1.125,-2.25 -1.125,-2.25 -0.42188,-0.2812 -0.94923,-0.8779 -1.58204,-0.9219 z m 6.91407,1.7168 v 0 c -0.0633,-0.019 -0.12972,-0.018 -0.19922,0 -0.0795,0.021 -0.16411,0.064 -0.25781,0.1348 -0.75,0.5625 -1.5,1.6875 -0.9375,2.4375 0.5625,0.75 1.5,0.9375 1.6875,2.25 0.1875,1.3125 0.75,3.375 2.25,3.375 0,0 0.5625,-1.6875 1.3125,-1.875 0.75,-0.1875 2.625,0 1.3125,-1.5 -1.3125,-1.5 -2.0625,-1.875 -3.375,-3 -1.00489,-0.8614 -1.34958,-1.7223 -1.79297,-1.8262 z m -43.25,6.7832 c -0.52277,0 -2.09137,1.3932 -2.26563,1.916 -0.17425,0.5228 0.0671,2.4084 0.60352,2.8535 0.79078,0.6563 2.0907,-0.5214 1.74218,-1.3926 -0.3485,-0.8713 0.79254,-1.2869 0.9668,-2.1582 0.17425,-0.8713 -1.04687,-1.2187 -1.04687,-1.2187 z m 34.17187,2.623 c -1.06066,0 -2.12258,1.5908 -1.85742,2.1211 0.26517,0.5304 0.53114,1.0601 1.5918,0.7949 1.06066,-0.2651 2.3858,10e-5 1.85547,-1.0605 -0.53033,-1.0607 -1.58985,-1.8555 -1.58985,-1.8555 z m 8.43946,1.1856 c -0.23616,-0.025 -0.41808,0.01 -0.48438,0.1406 -0.26517,0.5304 -1.59236,2.6504 -0.79688,2.6504 0.79551,0 2.12202,0.7955 2.65235,0 0.53033,-0.7955 0.53125,-2.1211 0.53125,-2.1211 0,0 -1.19385,-0.5949 -1.90234,-0.6699 z m -5.58594,2.0254 c -0.23616,-0.029 -0.4005,0.037 -0.4668,0.2363 -0.26516,0.7954 -2.38729,2.3856 -1.5918,2.916 0.7955,0.5303 1.59065,0.5317 3.18164,0.7969 1.59099,0.2651 3.44693,-0.7952 2.1211,-2.1211 -1.19324,-0.7954 -2.53565,-1.7411 -3.24414,-1.8281 z m 1.77344,4.6445 c -0.28588,0 -0.51782,0.1 -0.6504,0.3652 -0.53033,1.0607 0.26506,1.8555 1.06055,1.8555 0.7955,0 -0.26424,1.06 0.53125,1.8555 0.7955,0.7955 1.32514,1.3263 1.85547,0.2656 0.53033,-1.0607 0,-3.4473 0,-3.4473 -0.59662,0 -1.93923,-0.8944 -2.79687,-0.8945 z m -6.22852,9.8984 c -0.26102,0 -0.54159,0.078 -0.87305,0.2774 -1.3258,0.7955 0.79492,2.916 0.79492,2.916 0,0 2.65165,2.123 0,3.1836 -2.65165,1.0607 -3.18152,-1.8575 -4.24218,-0.7969 -1.06066,1.0607 -1.32561,4.774 -2.1211,3.9785 -0.7955,-0.7955 -2.3881,-1.856 -3.18359,-1.0605 -0.7955,0.7955 0.26551,2.6504 1.32617,2.6504 1.06066,0 2.12155,1.062 2.38672,1.8574 0.26516,0.7955 0.79596,2.9154 0.26563,3.7109 -0.53033,0.7955 0.52929,2.918 0.52929,2.918 0,0 1.85789,-0.5308 2.12305,-1.3262 0.26517,-0.7955 2.38568,-0.7963 2.91601,-0.5312 0.53033,0.2652 1.85651,2.6531 1.32618,2.9179 -0.53033,0.2655 -1.32663,-0.5304 -1.5918,1.0606 -0.26516,1.591 0.26609,1.326 0.53125,2.3867 0.26517,1.0606 0.52964,1.3247 1.85547,1.5899 1.32582,0.2651 3.71243,1.5925 3.44726,-0.2637 -0.26516,-1.8561 0.79458,-3.9785 -0.53125,-5.0391 -1.32582,-1.0607 -2.12064,-2.1219 -1.85546,-2.6523 0.26516,-0.5303 0.53124,-2.6504 0.53124,-2.6504 0,0 1.8549,-0.2656 2.6504,-0.2656 0.79549,0 1.59122,1.0616 2.38671,0.5312 0.7955,-0.5303 2.38638,-2.1215 1.06055,-2.3867 -1.32582,-0.2651 -2.91739,0.2637 -3.71289,-0.7969 -0.7955,-1.0607 -1.06055,-5.0371 -1.06055,-5.0371 0,0 1.3271,6e-4 1.85743,-0.7949 0.53033,-0.7955 -0.53125,-3.4473 -0.53125,-3.4473 -0.7955,-0.5304 -2.11995,-0.2655 -3.71094,-1.3261 -1.19324,-0.7955 -1.79115,-1.5916 -2.57422,-1.6036 z m -13.40234,14.8946 c -0.53033,0.033 -0.99506,0.2324 -1.5254,0.2324 -1.06065,0 -1.58995,1.3246 -0.52929,1.5898 1.06066,0.2651 2.91693,0.2651 3.44726,1.0606 0.53029,0.7955 1.32479,1.5912 0.5293,2.3867 -0.79549,0.7955 -2.38637,0.5311 -1.06055,1.5918 1.32583,1.0607 3.18164,2.1211 3.18164,2.1211 1.32583,0 1.32618,-1.06 1.32618,-1.8555 0,-0.7955 -1.32514,-2.3861 -1.85547,-3.1816 -0.53033,-0.7955 -8.2e-4,-1.8578 -1.5918,-3.1836 -0.7955,-0.6627 -1.39154,-0.7947 -1.92187,-0.7617 z m 19.1582,1.0273 c -0.7955,0 -1.06112,2.1215 -0.26563,2.3867 0.7955,0.2651 2.1211,1.3262 2.1211,2.3867 0,1.0607 1.3256,5.8342 2.12109,4.7735 0.7955,-1.0607 -0.5293,-7.6914 -0.5293,-7.6914 -0.79549,-1.591 -2.65177,-1.8555 -3.44726,-1.8555 z m 6.33203,6.0957 c -0.15537,6e-4 -0.23437,0.2187 -0.23437,0.7988 0,1.8561 0.79606,4.2432 -0.79493,4.7735 -1.59099,0.5304 -2.38718,-6e-4 -2.65234,0.7949 -0.26517,0.7955 0.26677,1.0605 -1.32422,2.1211 -1.591,1.0607 -1.5918,0.7966 -1.5918,2.918 0,2.1213 1.32514,5.3021 1.85547,6.0976 0.53031,0.7954 4.77344,1.5912 4.77344,2.3867 0,0.7955 -0.7955,2.917 0,3.4473 0.79549,0.5303 3.44727,1.0614 3.44727,1.5918 0,0.5303 1.05997,1.8559 1.85546,2.1211 0.7955,0.2652 1.32618,0.5305 1.32618,2.3867 0,1.8561 3.18199,5.0371 4.50781,5.0371 1.32583,0 4.77252,-3.7122 4.24219,-5.5683 -0.53033,-1.8562 -2.38625,-5.5686 -2.1211,-7.9551 0.10445,-0.94 0.58289,-1.4183 1.15235,-1.6152 0.87637,-0.3032 1.97347,0.073 2.29492,0.5546 0.53033,0.7955 2.12201,2.1217 2.65234,2.3868 0.53033,0.2652 1.8565,0 1.32617,-1.0606 -0.53033,-1.0607 -2.91796,-2.6517 -2.91797,-4.5078 0,-1.5082 0.35097,-3.0172 -0.37109,-2.9609 -0.16662,0.013 -0.39114,0.1097 -0.68945,0.3086 -1.39061,0.9271 -1.36363,2.0567 -2.04297,1.9726 -0.0979,-0.012 -0.21016,-0.048 -0.34375,-0.1152 -1.06066,-0.5304 -0.26504,-2.1225 -1.06055,-2.918 -0.79548,-0.7954 -1.85592,-1.5908 -2.12109,-1.0605 -0.26516,0.5303 -0.79527,1.5909 -2.1211,1.0605 -1.32582,-0.5303 -2.38728,-1.0609 -1.59179,-2.3867 0.79588,-1.3259 1.85753,-2.916 0.79687,-3.9766 -1.06066,-1.0607 -3.97851,-2.3868 -3.97851,-2.3867 -0.53033,-0.5303 -0.53011,-1.8569 -2.1211,-2.6523 -1.09381,-0.5469 -1.81052,-1.5938 -2.15234,-1.5938 z m -18.26563,2.6543 c -1.32581,0 -1.85592,1.0615 -2.12109,1.5918 -0.26516,0.5302 0.53171,1.8569 0.79688,2.6524 0.26516,0.7954 -0.26517,2.9169 0,3.4472 0.26516,0.5303 -0.5309,2.1211 0.79492,2.1211 1.32583,0 3.4467,-1.062 4.24219,-0.7969 0.7955,0.2652 1.59041,1.3271 0.79492,1.8575 -0.7955,0.5303 -1.58985,0.5291 -1.58985,1.5898 0,1.0606 0.26424,2.6528 -0.53125,2.918 -0.7955,0.2651 -2.38568,-1.3272 -2.91601,-0.7969 -0.53033,0.5303 -1.59226,3.7123 -1.85742,4.5078 -0.26517,0.7954 0.26596,2.3869 1.59179,1.3262 1.32582,-1.0606 2.91602,-1.5899 2.91602,-1.5899 0,0 -1.05906,1.5907 -1.32422,2.1211 -0.26517,0.5303 1.05998,1.3262 1.85547,1.3262 0.7955,0 1.85605,0.265 1.06055,1.0606 -0.79549,0.7953 -1.59088,1.3241 -1.06055,2.3847 0.53033,1.0607 0.26493,2.3869 2.12109,0.2656 0,0 1.59169,-1.5904 2.65235,-0.7949 1.06066,0.7955 4.24161,2.6514 5.03711,2.1211 0.79549,-0.5303 1.32629,-2.3861 0.26562,-3.1816 -1.06066,-0.7955 -1.85696,-2.1221 -1.5918,-2.6524 0.26517,-0.5303 0.26529,-1.3256 -1.06054,-2.1211 -1.32582,-0.7955 -1.58985,-1.0604 -1.58985,-2.1211 0,-1.0606 2.65096,-1.8566 1.85547,-3.7129 -0.7955,-1.8559 -2.65223,-5.0374 -3.71289,-6.3632 -1.06066,-1.3259 -4.7724,-5.833 -5.30273,-6.3633 -0.53033,-0.5303 -3.4e-4,-0.7969 -1.32618,-0.7969 z m -10.5371,0.6231 c -0.75,0.1875 -1.875,1.125 -1.875,1.5 0,0.375 0.71957,3 1.3125,3 0.375,0 1.375,-1.375 1.6875,-1.5 0.5745,-0.2298 0.5625,-1.6875 0.5625,-1.6875 0,0 -0.9375,-1.5 -1.6875,-1.3125 z m 81.1621,5.4238 c -1.11296,-0.018 -2.7086,0.6492 -2.47656,1.1133 0.26516,0.5303 -1.06101,1.5902 -1.32617,2.916 -0.26517,1.3258 -1.06112,2.917 -0.26562,3.4472 0.79549,0.5307 1.06043,0.797 2.12109,-0.2636 1.06066,-1.0607 1.32617,-2.9179 1.32617,-3.9785 0,-1.0607 1.32617,-0.7959 1.32617,-1.3262 0,-0.5304 -0.26562,-1.8555 -0.26562,-1.8555 -0.13258,-0.033 -0.28047,-0.053 -0.43946,-0.053 z m -5.92382,1.1133 c -0.26516,0.5303 -1.59042,3.9765 -0.79492,3.9765 0.79549,0 1.32467,-1.5907 1.58984,-2.1211 0.26516,-0.5303 -0.79492,-1.8554 -0.79492,-1.8554 z m -25.14844,2.5683 c -0.10513,-0.01 -0.20919,0.018 -0.30859,0.084 -0.7955,0.5303 -1.06055,2.1205 -1.06055,2.916 0,0.7955 1.3264,4.2422 3.71289,5.3028 0,0 1.32525,-2.917 0.79492,-3.4473 -0.53033,-0.5303 -1.58984,-3.1816 -1.58984,-3.1816 0,0 -0.81289,-1.6229 -1.54883,-1.6739 z m 31.77734,3.7949 c -0.53033,0.2654 -2.91601,2.121 -2.91601,3.1817 0,1.0607 0.26529,3.4482 -1.06055,3.9785 -1.32581,0.5303 -4.77344,3.4462 -4.77344,3.9766 0,0.5303 1.59041,2.3875 0.79492,2.9179 -0.7955,0.5303 -2.38671,0.796 -2.38671,1.3262 0,0.5303 -1.06021,2.6509 0.26562,2.916 1.32582,0.2652 1.85512,1.5902 0.5293,2.916 -1.32622,1.3259 -2.38488,3.4487 -1.32422,4.2442 1.06066,0.7955 0.79527,2.6514 2.12109,2.1211 1.32583,-0.5303 1.5903,-3.4482 1.85547,-3.9785 0.26516,-0.5303 0.53125,-1.0603 0.53125,-3.1817 0,-2.1213 1.59031,-4.2431 1.85547,-4.7734 0.26517,-0.5293 2.12109,-0.5293 2.12109,-0.5293 0,0 1.85594,0 2.1211,-1.0606 0.26517,-1.0607 3.97795,-6.6287 4.77344,-7.6894 0.7955,-1.0607 0.52986,-3.7133 -0.26563,-3.9785 -0.79551,-0.2652 -2.12006,-5e-4 -2.65039,-0.2657 -0.53033,-0.2651 -1.5918,-2.1211 -1.5918,-2.1211 z m -26.80273,1.9415 c -0.63442,-0.1667 -1.03906,1.341 -1.03906,2.0371 0,0.7955 1.85639,2.9154 2.38671,3.7109 0,0 1.06055,-1.3252 1.06055,-1.8555 0,-0.5304 -1.32559,-2.9174 -2.12109,-3.7129 -0.0994,-0.099 -0.19651,-0.1556 -0.28711,-0.1796 z m -11.34766,2.2519 c -0.14409,0.02 -0.24913,0.1156 -0.29883,0.3145 -0.26517,1.0607 -0.2647,1.8558 0.26563,3.1816 0.53033,1.3258 1.32606,3.4488 2.38672,2.1231 1.06066,-1.3261 0.26562,-3.7129 0.26562,-3.7129 -0.64634,-0.6463 -1.99468,-1.9933 -2.61914,-1.9063 z m 9.13672,1.5801 c -0.0535,0.01 -0.1046,0.025 -0.1543,0.061 -0.79549,0.5303 -0.53125,2.917 -0.53125,3.4473 0,0.5303 0.79631,2.1235 1.5918,2.3887 0.7955,0.2652 1.5918,-2.6543 1.5918,-2.6543 -0.49718,-0.7458 -1.69498,-3.3558 -2.49805,-3.2422 z m -26.40625,0.3262 c -0.79549,0 -2.91646,0.5302 -3.18164,1.0605 -0.26516,0.5303 1.85697,0.5311 1.5918,1.5918 -0.26516,1.0606 -1.85661,2.1205 -0.26563,2.916 1.591,0.7955 3.97657,0.2656 3.97657,0.2656 l -1.58985,-2.3867 c -0.53033,-0.7955 -0.26516,-0.7963 0,-1.5918 0.26517,-0.7955 -0.53125,-1.8554 -0.53125,-1.8554 z m 22.73047,1.541 c -0.6634,-0.01 -0.48868,0.746 -0.7207,1.9062 -0.26516,1.3258 -1.32617,2.1205 -1.32617,2.916 0,0.7955 0.79584,3.4473 1.32617,3.4473 0.53033,0 2.38523,-1.5915 2.65039,-0.2656 0.26517,1.3258 0.79584,2.123 1.32617,2.123 0.53033,0 4.6e-4,-2.1219 0.26562,-2.6523 0.26517,-0.5303 1.06101,0.2642 1.32618,-0.5313 0.26516,-0.7955 -0.26563,-1.5898 -0.26563,-1.5898 0,0 -1.59125,-1.0619 -2.38672,-1.8574 -0.79551,-0.7955 -0.79481,-3.1821 -1.85547,-3.4473 -0.13258,-0.033 -0.24504,-0.049 -0.33984,-0.049 z m 41.13867,10.9023 c -0.30453,-0.054 -0.62765,0.1184 -1.02539,0.8145 -1.06066,1.8561 -1.32572,2.9164 -1.06055,4.2422 0.26516,1.3258 -0.26365,2.9179 -0.26367,2.9179 10e-6,0 2.12018,2.9169 1.58985,3.4473 -0.53033,0.5303 -1.85593,-6e-4 -2.1211,0.7949 -0.26516,0.7955 0.53022,1.8559 1.06055,2.1211 0.53033,0.2653 2.12109,1.8555 2.12109,1.8555 0,0 -1.06067,1.5926 0,2.123 1.06066,0.5303 1.85685,0.7944 2.65235,1.5899 0.79549,0.7955 2.12075,3.183 0.79492,2.9179 -1.32582,-0.2652 -1.85489,-0.5321 -2.65039,-2.123 -0.79549,-1.591 -1.32756,-1.8555 -2.12305,-1.8555 -0.7955,0 -0.79492,1.8564 -0.79492,2.3867 0,0.5303 1e-4,1.5918 -1.06055,1.5918 -1.06068,0 -1.59123,-0.5304 -2.38672,0 -0.7955,0.5303 0.79493,2.1211 0.79493,2.1211 0,0 1.59143,0.5298 0.26562,0.795 -1.32583,0.2652 -1.32617,-0.2643 -1.32617,0.5312 0,0.7955 1.3271,2.6498 1.85742,3.4453 0.53033,0.7955 2.91694,2.3873 3.44727,2.6524 0.53034,0.2652 1.32606,1.5908 2.38671,2.1211 1.06066,0.5304 1.85627,1.0609 3.44727,1.3261 1.59099,0.2651 3.97656,0.7963 3.97656,1.5918 0,0.7954 -0.79514,1.3248 -3.18164,0.5293 -2.38648,-0.7955 -3.18291,-1.8564 -5.03906,-2.3867 -1.85616,-0.5303 -3.18164,-1.0605 -3.18164,-1.0605 0,0 -0.5308,1.0616 -0.26563,1.5917 0.26516,0.5307 1.06089,1.5897 2.38672,2.6504 1.32582,1.0606 0.79619,1.061 2.65235,1.3262 1.85615,0.2652 3.18164,0.7969 3.18164,0.7969 h 1.85547 c 0,0 2.12143,0 3.44726,0.5293 1.32582,0.5304 3.18199,1.5908 4.50781,2.1211 1.32583,0.5304 2.91741,1.0601 3.71289,0.7949 0.79551,-0.2651 2.38569,-0.7949 2.91602,-0.7949 0.53033,0 0.79674,0.7955 1.85742,0 1.06065,-0.7954 3.97726,-1.8564 2.1211,-2.3867 -1.85615,-0.5304 -1.59157,0 -3.71289,0 -2.12132,0 -3.71197,-0.2651 -3.18165,-1.0606 0.53034,-0.7955 2.12099,-0.7949 3.18165,-0.7949 1.06066,0 1.85742,1.0597 1.85742,-0.5313 0,-1.591 -1.06239,-1.8548 -2.12305,-3.7109 -1.06066,-1.8562 -2.38661,-2.918 -3.44726,-2.918 -1.06066,0 -1.85536,0.5317 -2.91602,0.7969 -1.06066,0.2652 -0.79632,1.0596 -1.5918,0.5293 -0.7955,-0.5304 0.26563,-1.8564 0.26563,-2.3867 0,-0.5303 0.53169,-1.3251 0.79687,-1.8555 0.26516,-0.5303 0.79412,-1.3262 -0.79687,-1.3262 -1.59099,0 -1.85581,0.5299 -3.18164,-0.2656 -1.32582,-0.7954 -3.1813,-2.1211 -1.85547,-2.1211 1.32582,0 1.32491,0.7954 3.97656,1.0606 2.65165,0.2652 3.97703,0.5303 4.24219,0 0.26517,-0.5303 2.12269,-2.9165 0.79687,-3.1817 -1.32583,-0.2652 -3.4483,-1.3265 -2.91797,-2.6523 0.53033,-1.3259 0.79562,-1.5893 -1.06054,-2.3848 -1.85615,-0.7955 -2.38672,-0.5306 -2.38672,-2.3867 0,-1.8562 -0.52907,-8.7514 -2.65039,-9.5469 -2.12132,-0.7955 -2.3866,-0.5302 -3.44727,-1.0605 -1.06066,-0.5303 -4.77344,-4.5078 -4.77343,-4.5078 -0.66292,0 -1.11942,-0.7235 -1.62696,-0.8145 z m -24.73437,1.0586 c -0.0537,0 -0.1046,-5e-4 -0.1543,0.022 -0.7955,0.2652 -0.79631,1.5912 -1.5918,2.3867 -0.7955,0.7955 -0.53033,2.3857 0,2.916 0.53033,0.5304 2.12053,2.1213 2.91602,1.0606 0.7955,-1.0607 1.85742,-3.711 1.85742,-3.711 -0.99437,-0.4972 -2.22233,-2.6258 -3.02734,-2.6718 z m 37.57226,1.9317 c -0.20714,0.012 -0.33984,0.145 -0.33984,0.4765 0,1.3259 0.79538,6.0975 1.06055,7.1582 0.26516,1.0606 0.7971,3.9775 3.18359,4.5078 2.38648,0.5303 3.44669,5.5689 4.24219,5.834 0.79549,0.2652 4.24218,-0.2656 4.24218,-0.2656 0,0 0.52965,0.2656 1.85547,0.2656 1.32583,0 2.12247,-1.061 2.91797,-1.3262 0.7955,-0.2652 -1.1e-4,-0.7947 1.06055,-1.8554 1.06066,-1.0606 1.85569,-3.4463 -0.26563,-2.916 -2.12133,0.5304 -2.91682,3.7125 -4.50781,2.3867 -1.59099,-1.3258 1.06158,-1.5922 0.53125,-2.918 -0.53033,-1.3258 -0.79619,-2.3857 -2.65234,-2.916 -1.85616,-0.5304 -3.18106,-1.8569 -3.97656,-2.6523 -0.79549,-0.7956 1.32547,-1.5918 -1.32618,-2.6524 -2.65165,-1.0607 -3.71288,-2.1211 -3.71289,-2.1211 -0.39775,0 -1.69101,-1.0428 -2.3125,-1.0058 z m -101.22656,3.082 c -0.0544,-0.01 -0.12912,0.035 -0.22852,0.1347 -0.7955,0.7958 -1.32618,2.3868 -1.32617,2.3868 -0.26516,1.3258 -0.79595,2.3865 -0.26562,3.4472 0.53033,1.0607 1.06054,4.2422 1.06054,4.2422 0,0 -1.06054,-10e-5 -1.06054,1.0606 0,1.0607 1.32617,2.1211 1.32617,2.1211 0,0 1.3256,-1.5914 2.12109,-1.3262 0.7955,0.2652 1.59191,-0.2645 0.53125,-1.8555 -1.06066,-1.591 -2.12212,-1.5917 -1.59179,-2.6523 0.53033,-1.0607 3.44795,-1.8569 1.59179,-2.6524 -1.85615,-0.7955 -2.38672,0 -2.38672,-1.3242 0,-1.1601 0.60918,-3.538 0.22852,-3.582 z m 60.31641,1.9023 c -1.06066,0 -1.32514,2.1206 -1.85547,2.916 -0.53033,0.7955 -2.12155,0.5312 -2.38672,1.5918 -0.26516,1.0607 -0.005,3.737 -0.26563,5.0372 -0.26516,1.3258 0.53069,3.1822 1.32618,2.3867 0.7955,-0.7955 0.79676,-3.4477 1.85742,-3.7129 1.06066,-0.2651 2.11959,1.0617 2.38476,-0.5293 0.26516,-1.591 0.26563,-3.977 0.26563,-5.3028 0,-1.3258 -1.32617,-2.3867 -1.32617,-2.3867 z m -34.5586,0.8828 c -1.06066,0 -1.59226,2.1224 -1.85742,2.918 -0.26517,0.7954 -1.58926,1.5897 -2.38476,2.6504 -0.7955,1.0606 -0.53137,1.5908 0.52929,2.1211 1.06066,0.5303 2.65235,-0.2637 2.65235,-0.2637 0,0 1.85501,-2.9174 1.58984,-3.7129 -0.26516,-0.7955 0.53135,-3.7129 -0.5293,-3.7129 z m 43.31055,0.9727 c -1.06066,0 -2.91842,0.5311 -3.18359,1.5918 -0.26516,1.0606 1.061,1.5908 1.32617,2.1211 0.26516,0.5303 0.53183,1.5908 -0.26367,2.1211 -0.79549,0.5303 1.05951,5.0376 1.58984,5.3027 0.53033,0.2652 2.38718,0.5314 2.65234,-0.5293 0.26517,-1.0607 1.58996,-1.0613 0.5293,-2.6523 -1.06066,-1.591 -1.59134,-1.325 -1.32617,-2.916 0.26516,-1.591 0.53033,-2.1229 0,-3.1836 -0.53033,-1.0606 -1.32422,-1.8555 -1.32422,-1.8555 z m 12.46289,1.9453 c -1.59099,0 -2.1227,1.8564 -0.79688,2.3867 1.32583,0.5303 3.18176,1.3251 2.1211,1.8555 -1.06066,0.5303 -2.38477,0.265 -2.38477,1.0605 0,0.7955 2.12053,1.5903 2.91602,1.8555 0.7955,0.2652 1.59122,1.591 2.38672,0 0.79549,-1.591 0.26562,-2.916 0.26562,-2.916 -0.79548,-1.0607 -2.91682,-4.2422 -4.50781,-4.2422 z m -51.79688,2.6504 c -1.06066,0 -1.85546,0.5316 -1.85546,1.8574 0,1.3259 -1.32674,2.1211 -0.53125,3.1817 0.7955,1.0607 2.65234,0.7949 2.65234,0.7949 0.7955,0 3.71289,-1.3252 3.71289,-1.8555 0,-0.5304 -1.59076,-1.0604 -2.12109,-2.1211 -0.53033,-1.0606 -0.79677,-1.8574 -1.85743,-1.8574 z m -13.62304,1.082 c -0.31488,-0.021 -0.56273,0.045 -0.69531,0.2442 -0.53033,0.7955 1.06054,2.3867 1.06054,2.3867 0,0 -0.79515,4e-4 1.32617,0.2656 2.12132,0.2651 2.6504,0.7955 2.6504,0 0,-0.7955 -1.06055,-1.5918 -1.06055,-1.5918 -0.79549,-0.3978 -2.3366,-1.2427 -3.28125,-1.3047 z m 120.63867,2.9883 c -0.40189,-0.01 -0.81709,0.041 -1.21484,0.1738 -1.59099,0.5304 -2.65028,1.0602 -3.71094,0.795 -1.06066,-0.2651 -3.71381,-0.5309 -4.24414,-0.2657 -0.53033,0.2651 -2.38615,1.0606 -3.18164,1.0606 -0.7955,0 -3.71105,-0.2658 -2.65039,0.7949 1.06066,1.0607 1.58925,1.0611 2.38476,1.3262 0.79549,0.2652 1.06055,0.5312 1.06055,1.5918 0,1.0607 0.79676,3.7121 1.85742,2.1211 1.06066,-1.5909 3.71186,-3.9766 4.24219,-3.9766 0.53033,0 1.05998,0.5297 1.85547,0.7949 0.7955,0.2651 1.85731,0.2643 2.91797,-0.5312 1.06066,-0.7955 3.18164,-2.916 3.18164,-2.916 -0.19887,-0.3977 -1.29237,-0.9438 -2.49805,-0.9688 z m -115.5,0.7031 c -0.53033,0 -1.85697,0.7958 -1.5918,2.3868 0.26516,1.591 -5.6e-4,3.9775 0.79493,4.5078 0.7955,0.5304 4.24414,3.1816 4.24414,3.1816 0,0 2.12062,1e-4 1.85546,-1.0605 -0.26517,-1.0607 -1.32527,-3.1826 -0.79492,-3.7129 0.53031,-0.5304 2.91613,0.5309 1.85547,-0.795 -1.06066,-1.3258 -3.18106,-3.7114 -3.97656,-3.9765 -0.79549,-0.2652 -1.85639,-0.5313 -2.38672,-0.5313 z m -7.15234,2.1133 c -0.17401,0.041 -0.33824,0.2077 -0.53711,0.5391 -0.7955,1.3258 0.26481,2.12 -1.32618,2.6504 -1.59098,0.5303 -2.12212,2.6522 -1.59179,3.7129 0.53033,1.0606 2.38718,4.5079 2.65234,3.4472 0.26517,-1.0606 0.26459,-4.772 0.79492,-3.9765 0.53033,0.7955 0.26552,1.8554 1.32618,1.8554 1.06066,0 1.85546,0.2647 1.85546,0.795 0,0.5303 -2.12062,3e-4 -1.85546,1.3261 0.26517,1.3258 0.5301,3.1817 2.12109,3.1817 1.591,0 3.97805,-0.5292 3.71289,-1.5899 -0.26517,-1.0607 -1.06043,-2.1219 -2.12109,-3.7129 -1.06066,-1.591 -9.2e-4,-2.3871 -0.53125,-3.7129 -0.53033,-1.3258 -1.58986,-2.6503 -1.58985,-2.6503 -1.78986,-0.9944 -2.38811,-1.9896 -2.91015,-1.8653 z m 126.74218,0.8047 c -1.32582,0 -2.12247,0.5303 -2.91797,1.0606 -0.79548,0.5304 -3.97644,2.1199 -5.0371,2.6503 -1.06066,0.5303 -2.38776,1.0614 -1.85743,1.5918 0.53033,0.5303 1.85639,-0.2646 2.38672,0.2657 0.53033,0.5304 1.85604,1.3247 1.06055,1.5898 -0.7955,0.2652 -2.38671,0.7963 -2.38672,1.5918 0,0.7955 3.5e-4,3.1812 1.32617,2.916 1.32582,-0.2651 5.03907,-0.7949 5.03907,-0.7949 0,0 0.53068,1.061 1.32617,1.3262 0.7955,0.2651 1.8549,-9e-4 2.65039,-0.5313 0.7955,-0.5303 1.59179,-0.2639 1.59179,-1.5898 0,-1.3258 0.2646,-2.3873 0.79493,-1.5918 0.53033,0.7954 1.59179,1.8557 1.59179,1.8554 0,0 2.65005,-0.7952 1.32422,-2.121 -1.32582,-1.3258 -3.18015,-3.4463 -3.44531,-3.9766 -0.26517,-0.5303 0.26332,-1.3266 -1.0625,-1.5918 -1.32583,-0.2651 -2.12109,-1.8555 -2.12109,-1.8555 z m -25.23632,1.2695 c -0.59662,0.033 -1.06077,0.2314 -1.19336,0.7618 -0.26467,1.0607 -1.05918,2.6528 -0.26368,2.9179 0.79549,0.2652 1.05895,1.0613 2.38477,0.2656 1.32583,-0.7953 1.0625,-3.7128 1.0625,-3.7128 -0.66291,-0.1325 -1.39361,-0.2655 -1.99023,-0.2325 z m -78.97461,0.586 c -1.06066,0 -2.3858,0.264 -1.85547,1.5898 0.53033,1.3258 1.32468,1.0614 1.58984,2.6524 0.26517,1.591 -0.26367,2.9179 -0.26367,2.9179 0,0 1.05906,1.0606 1.32422,0 0.26517,-1.0607 1.8565,-1.8573 1.32617,-2.9179 -0.53033,-1.0607 -1.85547,-2.6514 -1.85547,-3.1817 0,-0.5303 -0.26562,-1.0605 -0.26562,-1.0605 z m 72.05664,3.5976 c -0.77063,-0.025 -2.36203,0.025 -2.75977,0.8203 -0.53033,1.0607 0.53067,1.8555 1.32617,1.8555 0.79549,0 1.85547,-0.265 1.85547,-1.0605 v -1.0606 -0.5312 c 0,0 -0.16499,-0.012 -0.42187,-0.022 z m -114.35938,0.1 c -0.42336,-0.016 -1.02159,0.083 -1.71484,0.545 -1.38648,0.9243 -2.65131,0.7962 -3.18164,2.6523 -0.53033,1.8562 -1.59042,3.9779 -0.79492,4.7734 0.79549,0.7955 2.65085,-0.5309 2.91601,-2.6523 0.26517,-2.1213 1.59076,-2.3867 2.12109,-2.3867 0.53033,0 1.5918,1.0597 1.5918,-0.5313 0,-1.591 -0.26562,-2.2519 -0.26562,-2.2519 0,0 -0.24851,-0.1325 -0.67188,-0.1485 z m 66.23438,0.7911 c -0.38842,0.015 -0.67404,0.1511 -0.77344,0.5488 -0.26517,1.0606 -0.53044,2.123 1.06055,2.123 1.59099,0 3.97701,2.3849 4.24218,1.3242 0.26516,-1.0605 0.79653,-1.0604 -0.52929,-2.121 -1.32583,-1.0607 -1.5918,-1.5899 -1.5918,-1.5899 -0.82864,0 -1.76082,-0.3111 -2.4082,-0.2851 z m 20.33203,2.0214 c -0.37289,-0.012 -1.41705,0.9802 -2.01367,1.9746 -0.7955,1.3259 -1.06045,0.7965 -2.1211,0.5313 -1.06066,-0.2651 -1.59076,-1.061 -2.12109,-1.3262 -0.53033,-0.2652 -1.06055,1.8569 -1.06055,2.6524 0,0 -0.26528,-10e-4 1.06055,0.5293 1.32582,0.5303 2.65074,0.5298 3.97656,-0.2657 1.32583,-0.7955 2.12155,-2.6502 2.38672,-3.7109 0.0663,-0.2651 0.0169,-0.3848 -0.10742,-0.3848 z m 94.15234,1.1797 c -0.79549,0 -5.5686,0.7959 -7.95508,1.3262 -2.38649,0.5304 -4.77229,1.06 -6.36328,1.8555 -1.59098,0.7968 -2.38603,0.2665 -4.24219,0.7968 -1.85615,0.5303 -3.71381,1.8559 -4.24414,2.1211 -0.53033,0.2652 0.26597,2.3852 1.5918,2.6504 1.32582,0.2651 2.38614,0.5317 3.18164,0.7969 0.79549,0.2651 3.44807,-0.7958 5.03906,-1.3262 1.59099,-0.5303 6.36407,-1.8559 7.95508,-2.1211 1.59099,-0.2652 3.71094,-1.3271 3.71094,-1.8574 0,-0.5304 -0.52883,-1.0595 -0.26367,-1.5898 0.26517,-0.5304 1.58984,-2.6524 1.58984,-2.6524 z m -114.38086,1.5059 c -0.52047,-0.023 -0.94371,0.051 -1.14258,0.3496 -0.53033,0.7955 0.26563,2.123 0.26563,2.123 v 1.3243 c 0,0.5303 -0.2662,1.5918 0.5293,1.5918 0.79549,0 0.79721,4e-4 2.12304,0.2656 1.32582,0.2651 2.64983,0.7949 3.44532,0.7949 0.79587,0 2.65301,-1.3256 0.79687,-2.1211 -1.85616,-0.7955 -2.91797,-0.7959 -2.91797,-1.3262 0,-0.5303 -0.26367,-2.6523 -0.26367,-2.6523 -0.82864,0 -1.96845,-0.3106 -2.83594,-0.3496 z m 68.55274,1.8047 c -0.29417,-0.029 -0.57469,0 -0.83985,0.1367 -1.06066,0.5303 -1.06043,0.7953 -2.12109,2.1211 -1.06066,1.3258 -1.8564,3.1826 -2.38672,3.7129 -0.53033,0.5303 -1.8565,1.3251 -1.32617,1.8554 0.53033,0.5304 2.38523,2.1223 2.65039,0.5313 0.26517,-1.591 1.32756,-2.6529 2.12305,-2.918 0.7955,-0.2652 4.24253,-0.7949 5.56836,-0.7949 1.32582,0 5.30273,-1.3262 5.30273,-1.3262 0.53033,0 2.65142,-0.5306 2.12109,-1.3261 -0.53033,-0.7955 -1.32604,-1.5879 -2.38672,-1.5879 -1.06065,0 -4.50815,0.7944 -5.83398,0.5293 -0.99436,-0.1989 -1.98859,-0.8466 -2.87109,-0.9336 z m 17.80859,1.7754 c -0.41846,0.021 -0.81699,0.084 -1.14844,0.2168 -1.32583,0.5303 -4.77182,2.6523 -6.09765,2.6523 -1.32582,0 -7.42567,0.5303 -8.48633,1.0606 -1.06066,0.5304 -2.38672,1.5907 -2.38672,2.121 0,0.5304 1.59225,0.5303 1.85742,1.0606 0.26516,0.5303 2.11995,2.3871 3.71094,2.6523 1.59099,0.2651 3.97783,-0.7957 5.83398,-1.3261 1.85616,-0.5303 7.15856,-2.1211 8.48438,-2.1211 1.32583,0 3.44782,-0.7949 2.65234,-1.8555 -0.7955,-1.0607 -1.32617,-3.9785 -1.32617,-3.9785 -0.39775,-0.1989 -1.83836,-0.5444 -3.09375,-0.4824 z m -139.4043,2.0215 c -0.49563,-0.039 -0.85567,0.085 -0.95507,0.582 -0.26517,1.3258 -10e-4,2.1215 1.58984,2.3867 1.59099,0.2651 2.65131,1.0606 3.18164,0 0.53033,-1.0607 -0.79492,-2.3867 -0.79492,-2.3867 -0.99437,0 -2.19544,-0.517 -3.02149,-0.582 z m 170.13868,0.2128 c -0.50962,0 -1.05768,0.038 -1.6543,0.1036 -2.38648,0.2652 -5.03711,1.5918 -5.03711,1.5918 0,0 2.38533,0.5307 1.58984,1.3261 -0.7955,0.7955 -3.18209,1.0596 -3.44726,1.5899 -0.26516,0.5304 -0.52953,1.8598 1.59179,2.125 2.12132,0.2651 3.97795,-0.2676 4.77344,-0.2676 0.7955,0 2.65086,1.0603 2.91602,-0.2656 0.26517,-1.3258 2.65234,-3.7129 2.65234,-3.7129 0.5303,-0.2651 2.12029,-1.3252 0.5293,-1.8555 -1.19324,-0.3978 -2.38522,-0.6468 -3.91406,-0.6348 z m -11.49805,1.4864 c -0.44494,-0.013 -0.89258,0.064 -1.31445,0.2754 -1.125,0.5625 -2.25,0.375 -4.6875,1.3125 -2.4375,0.9375 -3.75,-0.1875 -3.75,0.9375 0,1.125 0.9375,2.0625 -0.375,2.25 -1.3125,0.1875 -1.875,0.1875 -2.25,0.75 -0.375,0.5625 -3,4.3125 -2.625,4.875 0.375,0.5625 1.875,1.125 3.375,1.5 1.5,0.375 5.0625,2.4375 5.0625,2.4375 l 2.25,-2.4375 c 0,0 1.3125,0.375 0,1.6875 -1.3125,1.3125 -3,4.875 -2.0625,5.4375 0.54997,0.33 2.63894,-0.2249 5.81836,-0.3887 2.24031,-0.1151 5.87162,0.2474 6.18164,0.016 0.75,-0.5625 0.75,-2.625 1.6875,-3.1875 0.9375,-0.5625 2.25,-1.5 4.125,-3 1.875,-1.5 2.8125,-3.375 2.8125,-3.375 0,0 -0.9375,-0.375 -2.0625,-0.375 -1.125,0 -5.25,0.75 -6.5625,-0.1875 -1.3125,-0.9375 -0.9375,-2.25 -2.625,-2.25 -1.6875,0 -3,0.375 -3.1875,-0.9375 -0.1875,-1.3125 0.375,-2.625 0.375,-2.625 0,0 2.8125,-1.5 1.875,-2.0625 -0.58594,-0.3516 -1.31897,-0.6303 -2.06055,-0.6523 z m -104.94336,0.9843 c -0.30142,0.015 -0.53746,0.153 -0.73633,0.5508 -0.53033,1.0607 -1.0602,1.8555 0.26563,1.8555 1.32582,0 1.59123,9e-4 2.38671,0.5312 0.79551,0.5304 3.18209,2.3864 3.44727,1.0606 0.26516,-1.3258 0.26379,-1.8564 -0.79687,-2.3867 -1.06066,-0.5303 -2.38477,-1.3262 -2.38477,-1.3262 -0.99436,0 -1.67927,-0.3112 -2.18164,-0.2852 z m 36.38672,1.5235 c -1.59099,0 -1.85513,1.3252 -0.5293,1.8554 1.32582,0.5314 3.44669,0.2661 4.24219,0.5313 0.79549,0.2652 2.38672,0.5303 2.38672,0 0,-0.5303 -0.79689,-1.3262 -0.79688,-1.3262 -1.32584,-0.2652 -3.71174,-1.0605 -5.30273,-1.0605 z m -98.49805,0.6172 c -0.4309,-0.066 -0.76173,0.1344 -0.76172,1.0625 0,1.8562 1.05997,2.9156 1.85547,2.6504 0.79549,-0.2651 1.32571,-1.06 1.06055,-1.8555 -0.26517,-0.7955 -0.79492,-1.3242 -0.79492,-1.3242 -0.39774,-0.1326 -0.92849,-0.4672 -1.35938,-0.5332 z m 89.59961,1.1152 c -0.25326,-0.01 -0.31607,0.1572 -0.11719,0.6543 0.53033,1.3258 2.91683,2.6504 4.50782,2.6504 1.59099,0 2.12098,0.2676 3.18164,0.2676 1.06066,0 0.79687,-1.3282 0.79687,-1.3282 -1.59099,0 -3.97783,-1.3246 -5.83398,-1.5898 -1.1601,-0.1657 -2.11308,-0.6443 -2.53516,-0.6543 z m 15.92578,1.6465 c -1.19325,0 -2.12132,0.067 -2.2539,0.332 -0.26517,0.5304 -8.1e-4,1.8555 -1.5918,1.8555 -1.59099,0 -2.65039,-1.0603 -2.65039,0.2656 0,1.3258 0.52907,1.8545 2.65039,2.3848 2.12132,0.5304 5.03895,1.3275 6.09961,2.123 1.06066,0.7955 3.7123,2.3858 4.50781,0.7949 0.79549,-1.591 1.5918,-1.5916 1.5918,-2.6523 0,-1.0607 -1.59181,-2.916 -1.5918,-2.916 -0.53033,-0.5303 -0.52952,-2.1211 -2.91601,-2.1211 -1.19325,0 -2.65247,-0.064 -3.84571,-0.064 z m 39.34766,2.5586 v 0 c -0.1144,-0.019 -0.22569,-0.018 -0.33399,0 -0.12378,0.022 -0.24413,0.068 -0.36132,0.1387 -0.9375,0.5625 -0.9375,2.8125 -2.8125,2.25 -1.875,-0.5625 -3.375,-2.0625 -4.6875,-2.0625 -1.3125,0 -9,-0.375 -10.875,0 -1.875,0.375 -3.5625,0.1875 -3.375,1.125 0.1875,0.9375 2.4375,1.6875 2.625,2.0625 0.1875,0.375 -0.1875,0.75 -1.875,1.875 -1.6875,1.125 -0.5625,0 -1.875,2.4375 -1.3125,2.4375 -1.875,3.5625 -1.5,4.3125 0.375,0.75 0.9375,3 2.0625,3.1875 1.125,0.1875 0.9375,-1.3125 2.0625,-1.3125 1.125,0 2.25,0.9375 2.8125,1.6875 0.5625,0.75 5.4375,2.0625 6.1875,2.0625 0.75,0 2.4375,-0.5625 2.25,-1.5 -0.1875,-0.9375 -0.375,-2.625 -0.1875,-3 0.1875,-0.375 2.0625,-2.0625 0.375,-2.0625 -1.6875,0 -4.3125,-1.6875 -5.25,-0.9375 -0.9375,0.75 -1.875,1.3125 -1.5,0.375 0.375,-0.9375 3.1875,-3.9375 3.9375,-2.625 0.75,1.3125 2.625,2.0625 3,1.875 0.375,-0.1875 1.125,0.75 1.875,0.9375 0.75,0.1875 1.6875,-0.9375 2.25,-0.1875 0.5625,0.75 0.5625,1.6875 -0.75,2.625 -1.3125,0.9375 -2.25,1.125 -1.875,2.25 0.375,1.125 -0.1875,1.875 -0.1875,3.1875 0,1.3125 0.375,1.6875 -0.5625,1.6875 -0.9375,0 -1.875,-0.1875 -1.875,0.375 0,0.5625 0,0.9375 0.5625,1.5 0.5625,0.5625 1.6875,-0.375 2.8125,0 1.125,0.375 1.875,0 2.4375,0 0.5625,0 0.75,-0.1875 0,-1.5 -0.75,-1.3125 -0.5625,-2.0625 0.1875,-1.875 0.75,0.1875 1.875,-0.5625 2.4375,-0.1875 0.5625,0.375 0.1875,1.125 1.125,0.5625 0.9375,-0.5625 3.75,-4.125 4.875,-4.5 1.125,-0.375 1.3125,-1.6875 1.125,-2.25 -0.1875,-0.5625 -0.1875,-2.0625 0.5625,-2.0625 0.75,0 1.125,0.5643 1.125,1.7832 0.1875,1.3124 1.875,0.2793 2.0625,0.8418 0.1875,0.5625 0,2.4375 0.9375,2.25 0.9375,-0.1875 1.875,-1.875 1.875,-2.625 0,-0.75 1.5,-4.125 1.3125,-5.25 -0.1875,-1.125 0.9375,-2.0625 -1.5,-2.4375 -2.4375,-0.375 -3.9375,-0.75 -4.5,-0.1875 -0.5625,0.5625 -0.1875,1.6875 -1.5,1.3125 -1.3125,-0.375 -0.75,0.375 -2.4375,-2.625 -1.29199,-2.2969 -2.2539,-3.3844 -3.05469,-3.5156 z m -96.77149,0.6855 c -0.0574,0.014 -0.11241,0.046 -0.16211,0.096 -0.79549,0.7955 -0.26402,1.857 -1.58984,1.5918 -1.32582,-0.2651 -1.85627,-2.9177 -3.44727,-0.5312 -1.59098,2.3865 -2.38729,1.8557 -1.59179,3.1816 0.79549,1.3258 2.38809,1.3266 3.18359,1.5918 0.79549,0.2651 1.59031,1.8569 1.85547,2.6524 0.26517,0.7955 1.58984,1.3242 1.58984,0.2636 0,-1.0607 -1.06054,-2.916 -1.06054,-2.916 0,0 1.85685,-0.7949 2.65234,-0.7949 0.7955,0 1.59133,-0.7958 1.32617,-1.3262 -0.2486,-0.4971 -1.8955,-4.0251 -2.75586,-3.8086 z m 49.40235,1.6934 c -0.19784,0.018 -0.39684,0.071 -0.59571,0.1699 -1.59099,0.7955 -2.91682,1.0606 -4.50781,1.0606 -1.59099,0 -2.12121,2.3867 -1.06055,2.3867 1.06067,0 1.06009,0.265 0.79493,1.0605 -0.26517,0.7955 -0.52987,1.0606 0.26562,1.0606 0.7955,0 2.12052,-0.2651 2.91602,-1.0606 0.79549,-0.7955 2.38672,0.5313 2.38672,0.5313 0,0 -1.85537,1.3247 -2.91602,1.5898 -1.06067,0.2652 -2.3873,1.0619 -1.5918,1.8574 0.79549,0.7955 1.32548,1.5904 3.18164,1.8555 1.85615,0.2652 3.18303,0.2656 3.97852,0.2656 0.7955,0 2.65039,-0.7953 2.65039,-2.1211 0,-1.3258 1.85697,-0.2655 1.5918,-1.3261 -0.26516,-1.0607 2.12028,-3.4472 0.52929,-4.5078 -0.53033,-0.5304 -2.9159,-0.7954 -3.97656,-1.0606 -0.92808,-0.2321 -2.26161,-1.885 -3.64648,-1.7617 z m -69.87696,0.5742 c -0.21959,0.017 -0.43588,0.149 -0.63476,0.4805 -0.79549,1.3258 -1.5902,1.8554 -2.91602,1.8554 -1.32583,0 -4.24414,-0.5308 -4.24414,0.795 0,1.3259 1.32755,2.9179 2.12305,2.9179 0.79549,0 5.83237,0.2647 7.1582,-0.2656 1.32582,-0.5303 1.32617,-2.916 1.32617,-2.916 1.06066,-0.7955 -0.53021,-2.3882 -1.06054,-2.1231 -0.39775,0.1989 -1.09319,-0.7941 -1.75196,-0.7441 z m 31.37696,0.1836 c -0.66346,0.087 -0.49065,1.1887 -0.72266,1.8848 -0.26517,0.7955 -0.79573,9e-4 -2.38672,0.5312 -1.59098,0.5303 -2.91613,0.7944 -1.85547,1.5899 1.06066,0.7955 3.18211,-0.5293 3.44727,0.5312 0.26517,1.0607 -0.52952,1.3262 1.5918,1.3262 2.12132,0 5.56687,0.2647 5.83203,-0.2656 0.26517,-0.5303 0,-2.1211 0,-2.1211 -0.79549,-0.2652 -2.38661,-1.061 -3.44727,-1.3262 -1.06066,-0.2651 -1.06043,-1.8559 -2.12109,-2.1211 -0.13258,-0.029 -0.24309,-0.042 -0.33789,-0.029 z m 9.25586,0.4961 c -0.66411,-0.069 -1.31641,0.3281 -1.31641,0.3281 0,0 -1.06019,1.0619 0.26563,1.8574 1.32583,0.7955 3.26023,1.824 3.52539,0.4981 0.26517,-1.3258 -1.4043,-1.8711 -1.4043,-1.8711 -0.26918,-0.5625 -0.67184,-0.7715 -1.07031,-0.8125 z m 19.03125,3.9082 c -0.90736,-0.05 -1.8519,0.199 -2.05078,1.1934 -0.26516,1.3258 1.06043,2.3858 2.12109,1.8554 1.06066,-0.5303 0.79492,-2.916 0.79492,-2.916 -0.26517,-0.066 -0.56277,-0.1158 -0.86523,-0.1328 z m 22.60937,0.045 c -0.53033,0 -3.44669,1.5907 -4.24219,2.1211 -0.79549,0.5303 -2.12178,1.8559 -0.26562,2.1211 1.85615,0.2651 3.18256,0.7947 3.71289,-0.5312 0.53033,-1.3258 0.79492,-3.711 0.79492,-3.711 z m 142.57031,1.7676 -0.52929,0.2656 c -0.53033,0 -1.85788,-0.2652 -2.12305,1.0606 -0.26516,1.3259 5.8e-4,2.3861 -0.79492,3.1816 -0.79549,0.7954 -2.12167,2.1215 -1.32617,2.3867 0.79549,0.2652 1.85639,-9e-4 2.38672,-0.5312 0.53033,-0.5304 2.12154,-3.7123 2.38671,-4.5078 0.26516,-0.7955 0,-1.8555 0,-1.8555 z m -201.7246,0.6191 c -0.25274,-0.012 -0.48473,0.088 -0.6836,0.3536 -0.79549,1.0606 -1.06147,3.4466 -1.5918,4.2421 -0.53033,0.7955 -2.65188,2.1206 -2.38671,2.9161 0.26516,0.7955 0.79594,2.6517 0.26562,3.4472 -0.53033,0.7955 -2.12064,2.9178 -1.85547,3.9785 0.26516,1.0606 2.38613,-0.7953 3.18164,-1.0605 0.79547,-0.2652 0.26494,0.5288 2.1211,0.2637 1.85615,-0.2652 2.65142,-0.5293 2.12109,-1.5899 -0.53033,-1.0607 -0.79653,-2.6519 0.5293,-2.3867 1.32582,0.2651 1.32754,2.1218 2.12304,0.2656 0.79549,-1.8561 0.26357,-2.122 1.32422,-2.6523 1.06066,-0.5303 1.59133,0.2654 1.32617,-2.1211 h -6.36328 c 0,0 0.52919,-1.8555 1.58985,-1.8555 1.06066,0 1.85753,-1.3275 0.79687,-2.123 -0.7955,-0.5966 -1.73984,-1.6408 -2.49804,-1.6778 z m -27.49219,0.3243 c -0.24704,-0.013 -0.50436,6e-4 -0.76953,0.029 -2.12132,0.2636 -3.44716,-10e-5 -4.50782,0.2636 -1.06066,0.2652 -1.0602,3.7134 0.26563,3.9785 1.32582,0.2652 2.38614,1.3253 3.18164,-0.2656 0.79549,-1.591 2.12201,-1.5908 2.65234,-1.0605 0.53029,0.5303 1.32479,1.0615 0.5293,1.5918 -0.7955,0.5303 -3.71174,1.3256 -5.30273,1.0605 -1.59099,-0.2652 -2.91637,-1.5907 -4.24219,-2.1211 -1.32583,-0.5303 -2.38672,-0.5312 -2.38672,-0.5312 -0.79549,0.2652 -1.06145,0.265 -1.5918,1.0605 -0.53031,0.7954 -1.85512,1.8569 1.72461,2.6524 3.57973,0.7955 5.70013,0.2636 6.23047,0.2636 0.53032,0 4.24311,-0.2647 4.77344,0.2657 0.53033,0.5303 1.59076,-0.5303 2.12109,-1.0606 0.53033,-0.5304 0.79642,-2.9159 0.53125,-3.9766 -0.23202,-0.9281 -1.47971,-2.0593 -3.20898,-2.1503 z m 9.00976,0.6425 c -0.0886,0.025 -0.16612,0.082 -0.23242,0.1817 -0.53033,0.7955 -9.9e-4,0.7948 0.5293,1.8554 0.53033,1.0607 1.06043,1.3262 2.12109,1.3262 1.06066,0 1.85696,0.5299 1.5918,-0.2656 -0.26517,-0.7955 -1.5918,-1.5899 -1.5918,-1.5899 -0.69607,-0.2321 -1.79805,-1.6819 -2.41797,-1.5078 z m 137.85157,0.031 c -0.2959,-0.012 -0.625,-2e-4 -1,0.047 -1.5,0.1875 -8.25,0.9375 -8.25,0.9375 0,0 -2.25,4.6875 -2.25,6 0,1.3125 -0.5625,2.625 -1.3125,2.625 -0.75,0 -1.3125,0 -1.5,-0.75 -0.1875,-0.75 -1.3125,-1.125 -1.6875,-0.75 -0.375,0.375 -1.125,0.375 -1.875,0.5625 -0.75,0.1875 -0.9375,0.375 -0.9375,1.125 0,0.75 -0.75,2.25 0.1875,2.8125 0.9375,0.5625 1.875,-0.1875 1.6875,1.5 -0.1875,1.6875 0.1875,3.9375 1.3125,3 1.125,-0.9375 1.125,-1.875 3.5625,-1.875 2.4375,0 4.125,-0.375 5.625,-0.375 1.5,0 1.6875,0.9375 2.0625,0.5625 0.375,-0.375 0.5625,-1.3125 0.5625,-2.25 0,-0.9375 -0.375,-3.5625 0.375,-4.3125 0.75,-0.75 2.4375,-1.5 3.375,-2.4375 0.9375,-0.9375 1.3125,-3.1875 1.3125,-3.1875 0,0 2.8125,0 2.625,-0.5625 -0.1875,-0.5625 -0.75,-2.0625 -1.6875,-2.25 -0.70313,-0.1406 -1.29981,-0.3869 -2.1875,-0.4219 z m 72.1914,2.0664 c -2.24406,0.087 -5.57933,1.1887 -6.27539,1.8848 -0.79549,0.7955 -0.53125,2.9173 -0.53125,3.7128 0,0.7955 -1.0594,4.2417 -2.65039,3.9766 -1.59099,-0.2653 -2.91843,-0.7951 -3.18359,1.3262 -0.15193,1.2154 -0.48549,3.5468 -1.03516,5.4297 -0.40966,1.4033 -0.93583,2.5645 -1.61523,2.791 -1.59099,0.5303 -2.38753,0.794 -3.97852,0.2637 -1.59099,-0.5304 -1.06043,-0.7955 -2.12109,0 -1.06066,0.7955 -4.24161,1.3261 -5.03711,1.3261 -0.7955,0 -1.85605,-1.3261 -5.56836,-1.3261 -3.71231,0 -16.70531,0.2659 -19.0918,1.5918 -2.38648,1.3258 -1.3264,4.2421 -3.71289,4.2421 -2.38648,0 -4.50816,2.3873 -5.83398,1.5918 -1.32583,-0.7955 -1.06078,-1.8565 -3.44727,-1.3261 -2.38648,0.5303 -7.15912,-0.796 -7.68945,-0.2657 -0.53033,0.5303 -2.38603,4.2431 -4.24219,4.7735 -1.85615,0.5303 -2.91797,1.5902 -2.91797,2.916 0,1.3258 0.26598,4.5082 1.5918,4.7734 1.32583,0.2651 2.38707,-1.3261 3.71289,-1.3261 1.32583,0 2.91579,1.5908 5.03711,2.1211 2.12132,0.5304 2.65166,0.5318 4.50781,-0.2637 1.85616,-0.7955 2.38741,-0.7961 5.03906,0.7949 2.65165,1.591 7.68889,0.7949 8.48438,1.8555 0.7955,1.0607 1.05996,3.1817 -2.65235,2.1211 -3.71231,-1.0607 -5.5671,-2.652 -8.21875,-2.3868 -2.65165,0.2651 -10.60787,1.0624 -10.87304,2.1231 -0.26517,1.0606 0.002,3.4459 -1.32422,2.6504 -1.32582,-0.7955 -2.6528,-1.8565 -2.91797,-1.3262 -0.26516,0.5303 -1.32617,1.327 -1.32617,2.918 0,1.591 2.3866,2.6517 3.44726,3.4472 1.06066,0.7955 6.62994,0.5301 6.09961,2.1211 -0.53034,1.591 -1.32606,1.8559 -2.38672,2.1211 -1.06066,0.2652 -1.59043,2.1205 -0.79492,2.9161 0.79549,0.7952 2.12121,2.1224 1.06055,2.9179 -1.06066,0.7955 -3.18164,3.4471 -3.18164,1.0606 0,-2.3865 1.59007,-4.7743 -0.53125,-6.3653 -2.12132,-1.5909 -4.50817,-4.772 -5.83399,-3.9765 -1.32583,0.7955 -2.38637,2.6513 -1.06054,3.1816 1.32582,0.5305 2.12212,0.7952 1.59179,2.1211 -0.53033,1.3258 -0.79677,0.7955 -1.85742,0 -1.06067,-0.7955 -1.32548,-0.7944 -3.18164,-0.5293 -1.85616,0.2652 -3.44681,0 -3.18164,2.6504 0.26516,2.6516 1.06009,7.6902 0.79492,9.2812 -0.26516,1.591 -0.52895,4.5088 0.79688,5.0391 1.32582,0.5302 -0.26609,3.7113 -0.53125,5.0371 -0.26517,1.3259 -1.06112,3.977 -0.26563,4.2422 0.7955,0.2651 3.97805,2.1213 3.71289,0 -0.26516,-2.1213 -1.06101,-3.1814 -1.32617,-5.3027 -0.26517,-2.1213 0.53068,-3.712 1.32617,-3.1817 0.79549,0.5303 1.06009,1.3255 0.79493,3.1817 -0.26517,1.8561 -1.0602,2.6527 0.26562,2.9179 1.32583,0.2652 2.91602,0.7942 2.91602,-0.7968 0,-1.591 -1.85559,-4.5078 -0.79493,-4.5078 1.06066,0 2.91797,1.0609 2.91797,2.3867 0,1.3258 0.26424,3.9771 -0.53125,4.2422 -0.7955,0.2652 -1.59041,0.5301 -0.79492,1.0605 0.7955,0.5303 2.12006,1.8565 2.65039,1.3262 0.53033,-0.5303 1.32572,-1.5907 1.06055,-3.1817 -0.26516,-1.591 -0.79504,-2.6514 0.26562,-2.1211 1.06066,0.5303 1.59157,2.3873 3.71289,1.5918 2.12132,-0.7955 8.21967,-2.1215 8.75,-2.3867 0.53033,-0.2652 -1.32628,-2.122 -0.26562,-2.6523 1.06066,-0.5293 4.77436,-0.2641 5.30469,-0.5293 0.53033,-0.2651 2.1205,-3.7139 2.91601,-3.1836 0.79548,0.5304 -0.26505,2.123 -1.06054,3.1836 -0.7955,1.0607 -1.59169,1.0602 -2.65235,1.8554 -1.06066,0.7958 -1.3248,0.7944 -0.52929,1.5899 0.79548,0.7955 1.32605,0.5308 2.38671,0.2656 1.06066,-0.2651 1.05996,0.2661 1.85547,0.5313 0.79548,0.2651 2.12145,2.1211 3.44727,2.1211 1.32583,0 3.44634,0.7956 2.91601,-1.0606 -0.5303,-1.8561 -0.79446,-2.3877 -0.52929,-2.918 0.26516,-0.5303 -0.26529,-1.8553 1.06054,-2.916 1.32582,-1.0607 2.12202,-2.1216 2.65235,-1.3261 0.53033,0.7955 0.7955,2.3876 0,2.9179 -0.79587,0.5303 -1.59239,0.7939 -0.79688,1.3242 0.79548,0.5303 1.85742,1.061 1.85742,2.3868 0,1.3258 0.53068,3.7119 1.32618,3.1816 0.79549,-0.5304 3.44715,-1.0605 4.50781,-1.0605 1.06066,0 1.32558,-2e-4 2.12109,1.0605 0.79549,1.0606 0.52919,4.2438 1.58985,2.918 1.06066,-1.3258 1.59191,-1.5922 0.53125,-2.918 -1.06066,-1.3258 -2.12213,-2.1194 -1.5918,-3.4453 0.53033,-1.3258 1.32663,-2.9176 1.5918,-1.5918 0.26516,1.3259 0.79435,6.0987 1.58984,5.5684 0.7955,-0.5303 2.38775,-1.0601 1.85742,-1.8555 -0.53033,-0.7955 -0.002,-0.2664 0.26367,-1.8574 0.26516,-1.591 0.79607,-2.917 -0.79492,-3.4473 -1.59099,-0.5304 -2.65039,-0.7938 -2.65039,-1.3242 0,-0.5303 1.3256,-1.0606 2.1211,-1.0606 0.79549,0 2.12017,-0.7971 1.58984,-2.123 -0.53033,-1.3258 -1.06043,-2.1205 -2.1211,-2.916 -1.06065,-0.7955 -0.79503,-2.9165 0.26563,-3.1817 1.06066,-0.2651 1.06043,-1.3261 2.12109,-2.3867 1.06066,-1.0607 6.09801,-1.8559 7.42383,-2.1211 1.32583,-0.2651 3.71335,-2.386 3.97852,-4.2422 0.26517,-1.8562 0.26551,-5.8348 1.32617,-6.3652 1.06066,-0.5303 3.44589,-1.0595 2.65039,-1.5898 -0.79549,-0.5304 -2.65039,-0.7958 -2.65039,-1.3262 0,-0.5303 1.59088,-1.5918 1.06055,-2.6524 -0.53033,-1.0607 -1.85743,-2.1219 -1.85743,-2.6523 0,-0.5303 0.26608,-0.7939 0.53125,-1.3242 0.26516,-0.5303 -2.65176,-2.121 -3.44726,-3.1817 -0.79549,-1.0606 -0.26574,-1.8574 0.79492,-1.8574 1.06066,0 2.12248,1.0616 2.91797,0.5313 0.7955,-0.5303 2.12017,-0.7963 1.58984,-1.5918 -0.53034,-0.7955 -1.58984,-1.8554 -1.58984,-2.916 0,-1.0607 0.79492,-2.6524 0.79492,-2.6524 0,0 1.1e-4,-1.8555 -1.06055,-1.8555 -1.06066,0 -1.05997,0.5303 -1.85546,0 -0.7955,-0.5303 -1.2e-4,-1.5918 1.06054,-1.5918 1.06066,0 5.03803,-4e-4 5.56836,-0.2656 0.53033,-0.2651 1.85501,-0.5305 1.58985,-2.3867 -0.26517,-1.8561 3.44829,-4.5072 2.91796,-5.3027 -0.53033,-0.7955 -0.26665,-1.0596 0.26368,-1.5899 0.13122,-0.1312 0.36086,-0.2134 0.63476,-0.2715 0.83313,-0.1765 2.08365,-0.1263 2.2832,-0.5254 0.26516,-0.5304 2.38672,-3.181 2.38672,-3.9765 0,-0.7955 2.65131,-3.4467 3.18164,-4.2422 0.53033,-0.7955 2.38671,-3.1836 2.38672,-3.1836 l -0.26562,-0.5293 c -0.53033,-1.3258 -0.53103,-2.6528 -2.65235,-2.918 -0.26517,-0.037 -0.56222,-0.04 -0.88281,-0.027 z m -199.13867,0.7363 c -0.79549,0.5304 -1.59123,1.0601 -2.38672,0.7949 -0.7955,-0.2651 -1.85742,-0.2656 -1.85742,0.795 0,1.0607 1.32628,1.5912 0.26562,2.3867 -1.06067,0.7955 -3.18072,1.8564 -2.65039,2.3867 0.53033,0.5303 2.65075,2.1207 3.97657,0.7949 1.32583,-1.3258 0,-2.3871 0,-3.7129 0,-1.3242 1.59179,-2.65 1.59179,-1.3242 0,1.3259 -0.26573,3.7121 0.79492,3.1817 1.06066,-0.5303 2.65235,-0.7953 2.65235,-2.1211 0,-1.3258 -2.38672,-3.1817 -2.38672,-3.1817 z m 30.33203,1.1914 c -0.26931,0.016 -0.56698,0.2001 -0.89844,0.6641 -1.32582,1.8561 -1.06168,4.7734 0.5293,4.7734 1.591,0 3.97852,-1.8574 3.97852,-1.8574 l 0.52929,-2.916 c -0.53033,0 -1.85639,0.2641 -2.38672,0.5293 -0.39775,0.1989 -0.94403,-1.2434 -1.75195,-1.1934 z m -45.51367,2.2246 c -0.84832,0.08 -2.15355,1.1235 -2.84961,1.3555 -0.7955,0.2652 -3.18175,1.5912 -2.12109,2.3867 1.06066,0.7955 1.05962,1.8569 0.52929,2.6524 -0.53033,0.7955 -1.59099,1.8554 0,1.8554 1.59099,0 3.44761,-1.3252 4.77344,-0.7949 1.32582,0.5303 2.91602,1.8555 2.91602,0.7949 0,-1.0607 -1.59088,-2.3861 -1.06055,-3.1816 0.53033,-0.7955 1.061,-0.5307 1.32617,-1.3262 0.26516,-0.7955 -0.5293,-1.8554 -0.5293,-1.8554 0,0 -6.10018,1.0601 -5.30468,0.7949 0.79549,-0.2651 3.44784,-2.3873 2.65234,-2.6524 -0.0994,-0.029 -0.21084,-0.041 -0.33203,-0.029 z m -13.75586,1.2891 c -1.29268,0 -2.35204,0.067 -2.61719,0.332 -0.53034,0.5303 -1.06146,1.8559 -1.59179,2.1211 -0.53033,0.2651 -2.38569,1.3252 -2.91602,1.8555 -0.53033,0.5304 -1.59249,2.3877 0.26367,2.918 1.85616,0.5304 4.50873,0.5298 5.03906,0.7949 0.53033,0.2652 -9.2e-4,1.3256 -0.53125,2.1211 -0.53033,0.7955 -1.58949,1.0619 -0.26367,1.8574 1.32582,0.7955 3.18061,0.2642 3.71094,0.5293 0.53033,0.2652 -0.52952,2.6518 1.5918,3.4473 0.53033,-0.2652 5.0386,-3.4465 4.77343,-2.9161 -0.26516,0.5303 -1.32674,2.9161 -0.53125,2.9161 0.7955,0 1.59066,-1.3256 3.18164,-2.1211 1.59099,-0.7955 3.44716,0.5304 4.50782,-1.0606 1.06066,-1.591 2.65337,-3.4477 2.12304,-3.7129 -0.53033,-0.2652 -2.38763,0.2662 -2.91796,0.5313 -0.53033,0.2652 -5.03734,0.2642 -7.42383,-0.5313 -2.38648,-0.7955 -4.24414,-2.3866 -4.24414,-2.3867 0,0 3.44818,-0.2641 3.97851,-0.5293 0.53032,-0.2652 3.44795,-1.5912 1.5918,-2.3867 -1.85616,-0.7955 -3.44715,-2.3873 -4.50781,-1.5918 -1.06066,0.7955 -3.71393,1.0616 -3.1836,0.5312 0.53033,-0.5303 5.03804,-0.7954 5.56836,-1.0605 0.53034,-0.2652 0.79664,-1.5918 -1.58984,-1.5918 -1.19324,0 -2.71904,-0.066 -4.01172,-0.066 z m 135.38477,0.2266 c -0.5625,0 -3.9375,0.1875 -4.875,1.5 -0.9375,1.3125 -5.25,5.4375 -5.625,6 -0.375,0.5625 -2.625,5.4375 -2.625,5.8125 0,0.375 -0.5625,1.3125 -1.125,1.5 -0.5625,0.1875 -0.75,0.5625 -0.9375,1.125 -0.1875,0.5625 -0.9375,2.0625 -0.5625,2.625 0.375,0.5625 1.875,0.75 2.25,1.125 0.375,0.375 0,3 0.9375,2.8125 0.9375,-0.1875 2.25,-2.625 2.8125,-1.875 0.5625,0.75 0.9375,1.875 1.6875,0.9375 0.75,-0.9375 2.25,-1.125 3.1875,-2.0625 0.9375,-0.9375 2.25,-3.1875 2.8125,-3.375 0.5625,-0.1875 1.875,0 2.0625,-1.3125 0.1875,-1.3125 0.9375,-1.6875 2.25,-3 1.3125,-1.3125 0.5625,-1.6875 0.5625,-1.6875 0,0 -0.375,-2.8125 -1.3125,-3.5625 -0.9375,-0.75 -2.8125,-1.3125 -2.25,-2.4375 0.5625,-1.125 1.3125,-4.125 0.75,-4.125 z m -146.17774,0.01 c -0.0813,0 -0.15636,0.029 -0.22266,0.096 -0.53032,0.5303 -1.06054,2.1205 -1.06054,2.916 0,0.7955 -0.53022,1.0624 -1.06055,2.1231 -0.53033,1.0607 1.06193,3.4469 1.85742,2.1211 0.7955,-1.3258 0.79528,-3.1836 2.1211,-4.2442 1.32583,-1.0607 2.91601,-1.3242 2.91601,-1.3242 v -1.5918 c -0.79552,0.2651 -1.59122,0.7955 -2.38672,1.0606 -0.69606,0.2321 -1.59489,-1.1563 -2.16406,-1.1563 z m 121.05274,0.1778 c -0.375,0 -1.125,0.5625 -1.125,0.9375 0,0.375 -1.6875,0.75 -1.875,1.6875 -0.1875,0.9375 0.9375,0.9375 2.0625,1.3125 1.125,0.375 4.875,-0.1875 5.625,-0.75 0.75,-0.5625 2.625,-0.1875 3.375,-0.1875 0.75,0 0.375,-2.25 0.375,-2.25 -1.3125,0.5625 -2.25,-0.375 -2.25,-0.375 0,0 -2.25,0.375 -3,0.1875 -0.75,-0.1875 -2.8125,-0.5625 -3.1875,-0.5625 z m -6.19336,2.5703 c -0.53033,0 -3.976,-6e-4 -4.77149,0.7949 -0.7955,0.7955 -1.858,1.8564 -1.0625,2.3867 0.79549,0.5303 1.59122,2.3853 2.38672,2.6504 0.7955,0.2652 1.85731,0.2653 2.91797,-1.0605 1.06066,-1.3258 1.32617,-0.7953 1.32617,-2.1211 0,-1.3259 -0.79687,-2.6504 -0.79687,-2.6504 z m 15.54101,1.6211 c -0.17286,-0.01 -0.34765,0.027 -0.53515,0.1211 -0.75,0.375 -2.25,1.5 -1.3125,1.875 0.9375,0.375 2.25,-0.1875 2.8125,-0.1875 0.5625,0 2.25,0.5625 2.625,0.5625 0.375,0 0.9375,0.375 1.125,-0.1875 0.1875,-0.5625 0.1875,-1.5 0.1875,-1.5 -1.3125,0 -2.25,0.75 -3.1875,0.1875 -0.70312,-0.4219 -1.1963,-0.8451 -1.71485,-0.8711 z m -5.36914,0.3535 c -0.21753,-0.022 -0.5332,0.049 -1.16601,0.3301 -1.6875,0.75 -3.75,0 -4.125,0.75 -0.375,0.75 -0.1875,2.625 0.9375,2.4375 1.125,-0.1875 3.75,-1.6875 3.9375,-1.3125 0.1875,0.375 -0.75,0.9375 -0.1875,1.6875 0.5625,0.75 2.25,0.75 2.25,0.75 0.5625,0 0.9375,-0.5625 0.75,-1.125 -0.1875,-0.5625 0.1875,-3.1875 -1.125,-3.1875 -0.82031,0 -0.90895,-0.2931 -1.27149,-0.3301 z m 56.77149,1.0801 c -1.3125,0.5625 -0.5625,1.6875 -0.375,2.25 0.1875,0.5625 -1.6875,2.0625 -0.5625,2.0625 1.125,0 3,1.125 2.8125,0 -0.1875,-1.125 0.375,-1.6875 -0.5625,-3 -0.9375,-1.3125 -1.3125,-1.3125 -1.3125,-1.3125 z m -188.5254,1.0293 c -0.2461,0.044 -0.39257,0.238 -0.39257,0.6855 0,1.591 0.52861,3.1836 2.38476,3.1836 1.85617,0 3.44877,0.2642 3.1836,-0.5313 -0.26516,-0.7955 -2.1211,-2.3867 -2.1211,-2.3867 -0.99437,-0.1657 -2.09371,-0.8482 -2.77734,-0.9492 -0.10254,-0.013 -0.19535,-0.015 -0.27735,0 z m 138.4668,0.541 c -0.19043,-0.012 -0.3789,0.024 -0.5664,0.1172 -0.75,0.375 -1.6875,0.1875 -1.6875,0.75 0,0.5625 -1.3125,2.8125 -1.3125,2.8125 0,0 0.1875,1.6875 1.125,1.875 0.9375,0.1875 1.3125,0.1875 2.25,0 0.9375,-0.1875 2.0625,-4.5 2.0625,-4.5 -0.70312,-0.5625 -1.29981,-1.0197 -1.8711,-1.0547 z m -47.5,0.4414 c -0.2486,0.021 -0.49656,0.1704 -0.76172,0.5019 -1.06066,1.3258 -0.79665,1.5904 -2.91797,1.8555 -2.12132,0.2652 -3.71093,-1.3262 -3.71093,-1.3262 -1.85616,0 -4.24311,-0.5299 -4.77344,1.3262 -0.53033,1.8562 0.53091,3.7129 -0.79492,3.7129 -1.32582,0 -2.12294,-2.6519 -3.1836,-2.3867 -1.06066,0.2651 -2.64981,1.8558 -3.44531,3.1816 -0.79549,1.3259 -1.85696,3.7132 -1.5918,5.0391 0.26517,1.3258 1.85639,1.3246 2.38672,1.5898 0.53033,0.2651 1.06021,1.3266 -0.26562,1.5918 -1.32582,0.2651 -3.44728,-0.2662 -3.44727,0.5293 0,0.7955 1.32629,2.3881 0.26563,4.2442 -1.06066,1.8562 -2.91797,2.6513 -2.91797,3.1816 0,0.5303 1.5918,1.5898 1.5918,1.5898 0,0 -0.2647,1.061 0.26562,1.3262 0.53033,0.2652 5.037,0.2662 6.09766,0.5313 1.06066,0.2652 0.53148,-2.3868 2.91797,-1.3262 2.38648,1.0607 4.50781,0.2656 4.50781,0.2656 0,0 0.26459,-4.5078 0.79492,-4.5078 0.53033,0 2.91624,-0.5301 0.79492,-1.0605 -2.12132,-0.5313 -2.91682,-0.5313 -4.50781,-0.5313 -1.59099,0 -3.44681,0.2662 -3.18164,-0.5293 0.26516,-0.7955 5.30354,-0.266 6.89453,-0.5312 1.59099,-0.2651 2.38614,-0.2657 3.18164,-0.2657 0.7955,0 2.38764,0.7955 2.91797,0 0.53033,-0.7955 0.26506,-2.6504 1.06055,-2.6504 0.7955,0 1.8549,0.7954 2.65039,1.0606 0.7955,0.2651 4.77343,0.5294 4.77343,-0.5313 0,-1.0606 -0.26539,-1.3256 -2.38671,-2.1211 -2.12132,-0.7955 -3.18165,-0.2644 -3.18165,-1.8554 0,-1.591 0.79527,-1.8561 2.1211,-1.0606 1.32582,0.7955 3.18153,1.5903 4.24219,1.8555 1.06066,0.2651 1.85684,-9e-4 2.65234,-0.5313 0.79549,-0.5303 1.06077,-2.916 -1.06055,-2.916 -2.12132,0 -3.18209,-0.5306 -3.44726,-1.3261 -0.26516,-0.7955 -2.12098,-2.1206 -3.18164,-1.8555 -1.06066,0.2652 -2.38661,0 -3.44727,-0.5313 -1.06066,-0.5303 -0.5309,-1.5913 0.79492,-1.3261 1.32583,0.2651 4.24414,0.5312 4.24414,0.5312 0,0 1.32537,-1.8553 -0.26562,-2.916 -1.19324,-0.7955 -1.93978,-1.8901 -2.68555,-1.8281 z m 84.9082,2.5117 c -0.53032,0.066 -0.99506,0.4644 -1.52539,1.2598 -1.06066,1.591 -0.794,5.3035 -0.26367,5.8339 0.53032,0.5303 2.38672,1.0606 2.38672,1.0606 0.53033,0 3.44635,-4e-4 2.91602,-1.3262 -0.53033,-1.3258 -1.06112,-2.1209 -0.26563,-3.1816 0.7955,-1.0606 0.26482,-1.8553 -1.32617,-2.916 -0.79549,-0.5303 -1.39154,-0.7965 -1.92188,-0.7305 z m -121.04101,0.2324 c -0.0737,-0.011 -0.13941,-0.01 -0.19531,0.016 -0.14917,0.062 -0.23047,0.2604 -0.23047,0.6582 0,1.591 1.5903,1.8558 1.85547,3.1817 0.26516,1.3258 -6.8e-4,1.5923 1.85547,1.8574 1.85616,0.2652 2.38707,0.7944 3.71289,0.5293 1.32583,-0.2652 0.79492,-3.7129 0.79492,-3.7129 l -0.5293,0.2656 c -2.12132,0 -3.18245,-0.5306 -4.77344,-1.3261 -1.04409,-0.5221 -1.97416,-1.3858 -2.49023,-1.4688 z m 63.27734,0.2207 c -0.6712,0.039 -1.26809,0.2884 -1.5664,0.9844 -0.79549,1.8562 -3.44669,5.5679 -4.24219,5.3027 -0.7955,-0.2651 -1.59168,-1.5909 -2.65234,-1.0605 -1.06066,0.5303 -6.62891,1.5906 -6.62891,3.1816 0,1.591 1.06066,3.9785 0,3.9785 -1.06066,0 -3.18278,2.3866 -1.5918,3.4473 1.59101,1.0606 2.38764,3.4459 2.91797,2.6504 0.53033,-0.7955 0.79481,-3.1816 1.85547,-3.1816 1.06066,0 3.18221,-0.2653 2.38672,1.0605 -0.7955,1.3258 -1.85719,3.4473 0.5293,3.4473 2.38648,0 5.56835,-1.0604 5.56835,-2.1211 0,-1.0606 -1.85477,-1.8559 0.79688,-2.1211 2.65139,-0.2652 4.50655,-2.3862 2.65039,-3.1817 -1.85616,-0.7955 -4.50792,-3.1821 -3.44727,-3.4472 1.06067,-0.2652 4.77333,-0.2661 5.83399,-0.5313 1.06066,-0.2651 4.77309,-1.3261 3.44727,-2.3867 -1.32582,-1.0607 -4.77218,-1.5912 -2.91602,-2.3867 1.85615,-0.7955 2.65097,-1.3248 1.85547,-1.5899 -0.79549,-0.2652 -1.85547,-1.5918 -1.85547,-1.5918 -0.49718,0 -1.82275,-0.5181 -2.94141,-0.4531 z m 41.72657,0.6485 c -1.5,0.1875 -4.125,0.9375 -4.5,1.5 -0.375,0.5625 -2.25,3 -1.5,3.9375 0.75,0.9375 1.6875,1.875 2.8125,1.125 1.125,-0.75 2.625,-3.375 3.1875,-3.375 0.5625,0 0.75,0.375 1.125,0 0.375,-0.375 1.5,0 0.5625,-1.125 -0.9375,-1.125 -1.6875,-2.0625 -1.6875,-2.0625 z M 305.83594,2763 c -1.26782,-0.05 -2.46094,0.1991 -2.46094,1.1934 0,1.3258 0.26598,2.6523 1.5918,2.6523 1.32583,0 1.8549,0.7946 2.65039,-0.5312 0.7955,-1.3258 -0.52931,-3.1817 -0.5293,-3.1817 -0.39775,-0.066 -0.82934,-0.1158 -1.25195,-0.1328 z m 12.20703,0.8789 c -0.36745,0.02 -0.74678,0.1156 -1.14453,0.3145 -2.12132,1.0607 -2.65131,1.8568 -3.18164,2.6523 -0.53033,0.7955 -3.44772,3.4463 -3.71289,3.9766 -0.26516,0.5304 -0.7948,0.2655 -1.85547,1.3261 -1.06066,1.0607 -1.85742,2.3876 -1.85742,2.918 0,0.5303 2.38776,1.59 1.85742,1.5898 -0.53033,2e-4 -2.38718,0.5303 -2.65235,1.0606 -0.26516,0.5303 0.53068,2.9164 1.32618,3.1816 0.79549,0.2652 -0.79607,2.1221 0.79492,2.6524 1.591,0.5304 1.59111,0.7958 3.44726,1.3262 1.85616,0.5303 3.18153,-1.0602 4.24219,-0.795 1.06067,0.2651 1.59168,1.855 2.65234,1.5899 1.06066,-0.2652 2.12191,-0.5293 3.7129,-0.5293 h 4.77148 l 0.53125,-1.3262 c 0.53033,-2.3865 1.32583,-4.2425 0,-5.5684 -1.32582,-1.3258 -3.44793,-2.122 -1.5918,-2.6523 1.85617,-0.5293 3.97795,0.5313 4.77344,-0.5293 0.7955,-1.0607 2.3858,-5.305 1.85547,-6.6309 -0.53033,-1.3258 -1.05952,-1.8554 -1.58984,-1.8554 -0.53034,0 -5.56814,6e-4 -7.68946,-0.7949 -1.72358,-0.6463 -3.09716,-1.9933 -4.68945,-1.9063 z m 111.37305,1.252 c -1.5,0.75 -5.25,3.75 -6.1875,3.9375 -0.9375,0.1875 -3.5625,0.75 -4.125,1.3125 -0.5625,0.5625 -1.3125,1.3125 -1.6875,2.0625 -0.375,0.75 1.3125,1.125 0.75,1.875 -0.5625,0.75 -1.875,2.25 -1.875,2.25 l -0.1875,2.625 c 0,0 0,0.9375 -0.1875,1.3125 -0.1875,0.375 -0.75,1.6875 -0.75,1.6875 0,0 0.1875,1.125 0.9375,0.9375 0.75,-0.1875 1.5,-0.5625 1.875,-0.375 0.375,0.1875 1.6875,0.1875 2.8125,0.75 1.125,0.5625 2.0625,-2.8125 1.3125,-3.5625 -0.75,-0.75 -0.75,-1.5 -1.875,-0.9375 -1.125,0.5625 -1.6875,0.5625 -1.875,0 -0.1875,-0.5625 0.9375,-2.0625 3,-2.0625 2.0625,0 6.5625,-0.1875 6.5625,-1.3125 0,-1.125 0.75,-3.375 0.75,-4.5 0,-1.125 2.0625,-3 2.0625,-3.5625 0,-0.5625 -1.3125,-2.4375 -1.3125,-2.4375 z m -150.52149,0.3632 c -0.058,0.01 -0.0918,0.025 -0.0918,0.025 -1.32582,0 -2.38671,-1e-4 -2.38671,1.0606 0,1.0606 -1.85605,3.183 -1.06055,3.9785 0.79549,0.7955 2.12248,0.5302 2.91797,1.0605 0.7955,0.5303 3.18025,0.2639 2.38476,-0.7968 -0.7955,-1.0606 -2.3858,-1.5898 -1.85547,-2.6504 0.53033,-1.0607 1.59088,-0.7967 1.06055,-1.8574 -0.39775,-0.7954 -0.79474,-0.8454 -0.96875,-0.8204 z m 117.14453,1.5176 c -0.76235,0.033 -1.75746,0.2317 -2.68554,0.8945 -1.85615,1.3261 -1.93349,3.0102 -2.99414,3.2754 -1.06066,0.2652 -2.57273,0.9663 -2.8379,1.7618 -0.26516,0.7955 0.52872,2.6533 1.32422,2.123 0.79549,-0.5304 4.24312,-1.8574 4.77344,-1.8574 0.53033,0 1.59135,-0.7959 1.32617,-1.3262 -0.26515,-0.5303 0.53114,-1.856 1.5918,-2.1211 1.06066,-0.2652 0.79492,-2.6504 0.79492,-2.6504 0,0 -0.53064,-0.1322 -1.29297,-0.1 z m -93.96679,0.1797 c -0.0981,-0.01 -0.18999,-0.01 -0.27539,0.01 -0.22788,0.041 -0.41039,0.1742 -0.54297,0.4394 -0.53033,1.0607 -1.32618,2.1221 -1.32618,2.6524 0,0.5303 0.79527,2.9161 2.1211,1.8554 1.32582,-1.0606 1.85684,-2.3867 2.65234,-2.3867 0.79549,0 1.32617,-1.3262 1.32617,-1.3262 l -0.53125,-0.2636 h -0.52929 c -1.2181,-0.3481 -2.20809,-0.9245 -2.89453,-0.9805 z m -57.47461,1.5 c -0.39775,0.033 -0.6643,0.2316 -0.79688,0.8945 -0.26517,1.3258 -1.06066,2.9165 0,3.1817 1.06066,0.2651 1.06193,0.2647 1.85742,-0.2656 0.7955,-0.5303 1.06055,1e-4 1.06055,-1.0606 0,-1.0606 -0.53125,-2.6504 -0.53125,-2.6504 -0.66291,0 -1.19209,-0.1322 -1.58984,-0.1 z m 121.33398,0.2832 c -0.38842,-0.013 -0.67404,0.1238 -0.77344,0.5215 -0.26517,1.0607 -2.12109,3.1829 -2.12109,3.9785 0,0.7954 0.53068,2.3869 1.32617,1.3262 0.7955,-1.0607 3.44623,-2.1223 3.97656,-5.0391 -0.82865,-0.3315 -1.76082,-0.7661 -2.4082,-0.7871 z m 20.24414,0.01 c -1.06066,0.2652 -1.57179,0.515 -1.30664,1.3105 0.26518,0.7955 1.32052,2.0263 2.10547,1.4805 0.53033,-0.3688 2.99368,-0.4346 2.72851,-1.5137 -0.26088,-1.0617 -3.52734,-1.2773 -3.52734,-1.2773 z m 21.20703,4.1875 v 0 c -0.14722,-0.011 -0.30273,6e-4 -0.46679,0.02 -1.3125,0.1875 -3,0.75 -3,0.75 0,0 0.1875,0.75 -0.1875,1.125 -0.375,0.375 -4.5,-0.1875 -4.5,0.5625 0,0.75 1.5,1.875 2.25,1.6875 0.75,-0.1875 0.75,0.375 2.4375,0.375 1.6875,0 4.875,-0.5625 4.875,-0.5625 0.1875,-0.375 0.75,-0.5625 1.6875,-0.75 0.9375,-0.1875 2.4375,-1.6875 1.6875,-1.875 -0.75,-0.1875 -2.0625,-0.1875 -2.625,-0.375 -0.49219,-0.1641 -1.12769,-0.903 -2.15821,-0.959 z m -107.7207,0.834 c -1.32582,0 -2.65039,0 -2.65039,1.0625 0,1.0606 0.53022,2.3847 1.06055,2.3847 0.53033,0 1.05996,1.3268 1.85546,0.5313 0.79549,-0.7955 1.32663,-0.5308 1.5918,-1.3262 0.26516,-0.7955 -1.85742,-2.6523 -1.85742,-2.6523 z m 59.66211,1.3261 c -1.59099,0 -2.6512,0 -4.24219,0.5332 -1.59099,0.5303 -3.18256,3.977 -3.71289,4.2422 -0.53032,0.2652 -1.59052,2.3867 0.26563,2.3867 1.85616,0 5.56779,-1.5926 6.36328,-3.1836 0.7955,-1.591 1.59271,-1.8546 2.12304,-1.3242 0.53033,0.5303 1.32411,0.795 2.38477,0.7949 1.06066,0 1.32617,-1.3281 1.32617,-1.3281 -1.06066,-0.7954 -2.91682,-2.1211 -4.50781,-2.1211 z m 32.88086,1.8594 c -1.85615,0.5303 -3.4468,1.0584 -3.18164,2.1191 0.26517,1.0607 -0.53125,1.8549 -0.53125,2.6504 0,0.7954 0.79676,2.1222 1.85742,1.5918 1.06066,-0.5303 3.18118,0.2643 2.91601,-1.5918 -0.26515,-1.8562 -1.06054,-4.7695 -1.06054,-4.7695 z m -89.0957,0.2617 c -1.06066,0.2652 -3.44774,1.3261 -3.7129,2.3867 -0.26517,1.0607 -0.79411,1.5918 0.79688,1.5918 1.59099,0 1.85535,-1.3256 2.91602,-2.1211 1.06066,-0.7955 0,-1.8574 0,-1.8574 z m 109.89257,0.2305 c -0.0879,-0.014 -0.17973,-0.01 -0.27343,0.014 -0.75,0.1875 -1.875,0.9375 -1.875,2.0625 0,1.125 -0.75,2.25 -1.125,2.625 -0.375,0.375 -1.125,2.25 -0.5625,2.8125 0.5625,0.5625 0.75,1.6875 1.6875,1.5 0.9375,-0.1875 1.5,-1.125 1.5,-1.125 0,0 1.6875,-1.875 1.5,-2.8125 -0.1875,-0.9375 0.9375,-2.625 0.5625,-3.375 -0.32812,-0.6562 -0.79884,-1.5993 -1.41407,-1.6993 z m -34.58593,2.6894 c 0,0 -4.77333,0.2657 -5.83399,0.2657 -1.06066,0 -2.38581,-0.532 -1.85547,1.3242 0.53032,1.8561 3.97794,2.6533 4.77344,2.123 0.79549,-0.5304 3.97668,-1.5916 2.91602,-3.7129 z m -75.41797,1.7208 c -0.35217,-0.033 -0.75081,2e-4 -1.21485,0.1328 -1.85615,0.5302 -2.91601,1.0619 -2.91601,1.8574 0,0.7955 1.32502,-0.2666 2.91601,0.2637 1.59099,0.5304 2.12144,1.5908 3.44727,1.0605 1.32582,-0.5303 0.26562,-2.1211 0.26562,-2.1211 -0.7955,-0.3978 -1.44152,-1.0943 -2.49804,-1.1933 z m 45.98437,0.1328 c -0.26516,1.5909 0.79676,3.182 1.85742,3.4472 1.06066,0.2651 2.65131,-1.0605 3.18164,-1.0605 0.53033,0 1.85685,1.59 2.65235,1.8555 0.79549,0.2651 2.38568,0.2651 2.91601,0 0.53033,-0.2653 0.26574,-2.9156 -0.79492,-2.6504 -1.06066,0.2652 -4.24356,-0.5317 -5.03906,-0.7969 -0.79549,-0.2652 -4.77344,-0.7949 -4.77344,-0.7949 z m 19.02539,0.2382 c -0.14346,-0.014 -0.29717,-0.01 -0.46289,0.027 -1.32582,0.2651 -1.85581,1.0605 -3.18164,1.0605 -1.32582,0 -1.59145,1.3256 -0.26562,2.1211 1.32582,0.7955 1.32606,1.8569 2.38672,2.6524 1.06066,0.7955 2.38602,1.8565 4.24218,1.3261 1.85615,-0.5303 6.09961,-1.0619 6.09961,-1.8574 0,-0.7955 0.26471,-0.7953 -0.26562,-1.0605 l -0.53125,-0.2656 c -1.59099,-0.5307 -4.5077,0.2667 -5.56836,-1.3243 -0.92808,-1.3921 -1.44891,-2.5817 -2.45313,-2.6797 z m -30.52734,1.6895 c -0.31138,0.027 -0.54616,0.1564 -0.69531,0.4551 -0.53033,1.0607 -2.38568,8e-4 -2.91602,1.5918 -0.53032,1.591 -0.53044,3.9776 1.06055,3.4472 1.59099,-0.5303 2.65176,-3.4489 3.44726,-3.1836 0.7955,0.2651 2.12052,1.062 2.91602,0.7969 0.79549,-0.2652 2.12107,0.2647 2.12109,-0.2656 0,-0.5303 -2.12109,-2.1211 -2.12109,-2.1211 -1.49155,-0.1658 -2.67122,-0.6418 -3.47656,-0.7168 -0.1208,-0.01 -0.23215,-0.01 -0.33594,0 z m 79.875,0.066 c -0.11572,0 -0.22075,0.016 -0.31445,0.039 -0.75,0.1875 -1.3125,1.875 -1.3125,2.25 0,0.375 1.875,1.3125 2.0625,1.6875 0.1875,0.375 1.125,1.125 1.5,1.3125 0.375,0.1875 1.5,-0.1875 0.9375,-1.125 -0.5625,-0.9375 -1.875,-1.6875 -1.125,-2.25 0.75,-0.5625 1.6875,-0.1875 1.6875,-0.5625 v -1.125 c -1.3125,0.1641 -2.62549,-0.2466 -3.43555,-0.2266 z m -95.92774,1.5371 c -0.38532,0 -0.75058,0.051 -1.08203,0.1836 -1.32583,0.5304 -3.71311,1.3248 -1.59179,1.5898 2.12132,0.2654 3.71243,-1.0591 3.44726,-0.2636 -0.26516,0.7954 -1.32478,1.5907 -0.52929,2.1211 0.7955,0.5303 1.06054,0.7949 1.06054,0.7949 1.85616,-0.5304 2.65073,9e-4 3.97656,0.5312 1.32582,0.5303 2.91694,0.7951 3.44727,-0.2656 0.53033,-1.0606 0.26632,-2.3874 -1.58984,-2.918 -1.85615,-0.5302 -1.85627,-1.3242 -3.44727,-1.3242 -1.19324,0 -2.53546,-0.4491 -3.69141,-0.4492 z m 110.81641,0.3594 c -1.06066,0 -3.18164,1.0619 -3.18164,1.8574 0,0.7955 0.53068,1.3262 1.32617,1.3262 0.7955,0 1.05998,2.1212 1.85547,1.0605 0.79588,-1.0606 10e-4,-1.0623 0.79688,-2.123 0.79549,-1.0606 -0.79688,-2.1211 -0.79688,-2.1211 z m -5.83203,3.4473 c -0.26516,0.7954 -1.06113,3.1824 -0.26563,3.7128 0.79549,0.5303 1.59031,0.7961 1.85547,0.2657 0.26517,-0.5303 1.85651,-0.2659 1.32617,-1.5918 -0.53032,-1.3258 -1.59179,-1.5899 -1.59179,-1.5899 0,0 -1.05905,-0.5317 -1.32422,-0.7968 z m 74.94336,5.2988 c -0.42675,0 -0.74242,0.045 -0.875,0.1777 -0.53033,0.5304 -1.32606,3.183 -2.38672,3.9785 -1.06066,0.7955 -1.85634,1.8549 -2.38672,2.6504 -0.22562,0.3384 0.27165,1.8922 0.57617,3.4746 0.19934,1.0359 -3.53853,-0.2776 -3.33398,1.9493 0.0577,0.628 3.59636,0.2621 3.81836,0.4101 0.7955,0.5303 3.18256,0 3.71289,0 0.53033,0 2.6528,-1.8564 2.91797,-2.3867 0.26516,-0.5303 1.59076,-1.3252 2.12109,-0.7949 0.5303,0.5303 -10e-4,1.5908 0.5293,2.1211 0.53033,0.5304 2.12201,0.796 2.65234,-0.795 0.5303,-1.591 1.05963,-1.8567 0.5293,-3.7129 -0.53033,-1.8561 -1.32422,-2.1214 -1.32422,-3.4472 0,-1.3259 -1.5918,-2.916 -1.5918,-2.916 -1.39212,-0.1989 -3.67873,-0.697 -4.95898,-0.709 z m -14.77539,13.416 c -0.98194,-0.012 -2.07456,0.086 -2.27344,1.0801 -0.26516,1.3259 1.05894,1.8578 2.38477,2.123 1.32582,0.2651 2.38671,0.7947 2.38671,-0.5312 0,-1.3258 -1.58984,-2.6524 -1.58984,-2.6524 -0.26516,0 -0.58089,-0.019 -0.9082,-0.019 z m 16.36133,2.8242 c -1.11867,-0.037 -2.46094,0.1133 -2.46094,0.1133 -1.06066,0 -3.7114,0 -3.97656,0.5293 -0.26517,0.5304 -2.91797,1.3262 -2.91797,1.3262 0,0 -2.38591,2.3867 -0.79492,2.3867 1.59099,0 4.50781,-0.2643 4.50781,0.5312 0,0.7955 -0.79584,2.9156 -1.32617,2.6504 -0.53033,-0.2651 -1.85639,-1.8564 -2.38672,-1.3261 -0.53033,0.5303 -1.32525,2.9179 -0.79492,2.9179 0.53033,0 0.53125,1.8564 0.53125,2.3867 0,0.5303 -1.0625,3.1817 -1.0625,3.1817 0,0 2.3866,3.4467 3.44726,3.1816 1.06066,-0.2652 0.53125,-1.5916 0.53125,-2.6523 0,-1.0607 1.06147,-1.3251 1.5918,-1.8555 0.53033,-0.5303 1.85455,-0.2655 1.32422,-1.3262 -0.53033,-1.0606 -1.5895,-2.1209 -0.26368,-3.1816 1.32583,-1.0606 3.18165,-0.7959 3.18165,-1.3262 0,-0.5303 -1.06158,-3.7119 -0.53125,-4.2422 0.53033,-0.5304 2.38718,-1.325 2.65234,-1.8554 0.26517,-0.5303 0.79503,-1.061 -0.26563,-1.3262 -0.26517,-0.066 -0.61343,-0.1013 -0.98632,-0.1133 z m -17.57422,4.0899 v 3.4472 c 0,1.3258 0.79481,2.3863 1.85547,2.1211 1.06066,-0.2651 0.5302,-2.9156 1.06054,-2.6504 0.53032,0.2652 0.79631,1.3242 1.5918,1.3242 0.7955,0 1.32422,0.7966 1.32422,-0.5293 0,-1.3258 -0.79492,-2.6523 -0.79492,-2.6523 -0.53033,0.2652 -0.79528,1.5919 -2.1211,0.5313 -1.32583,-1.0607 -2.91601,-1.5918 -2.91601,-1.5918 z m 21.74219,0.7968 c 0,0 -3.44669,2.1211 -4.24219,3.1817 -0.7955,1.0607 -1.85696,2.1201 -1.5918,2.6504 0.26517,0.5303 1.32767,1.0615 1.0625,1.5918 -0.26516,0.5303 -1.85639,0.5291 -2.38672,1.5898 -0.53033,1.0606 -10e-4,2.6528 0.5293,2.918 0.53033,0.2652 1.32558,1.5914 2.12109,0.2656 0.79548,-1.3259 1.06044,-2.6523 2.1211,-2.6523 1.06066,0 1.85742,0.795 1.85742,-0.2657 0,-1.0606 -0.001,-3.182 0.5293,-3.4472 0.53032,-0.2652 2.12109,-0.5293 2.12109,-0.5293 0,0 0.26574,-1.3266 -0.79492,-2.6524 -1.06066,-1.3258 -1.32618,-2.6504 -1.32617,-2.6504 z m -85.73633,0.8828 c 0,0 0.53033,1.3262 0,2.3868 -0.5303,1.0607 -1.3248,2.3872 -0.5293,2.6523 0.79549,0.2653 2.12109,-2.123 2.12109,-2.123 0,0 0.53021,1.8574 1.06055,0.7968 0.53033,-1.0607 -0.26562,-2.1211 -0.26562,-2.1211 -0.26516,-0.5303 -2.38672,-1.5918 -2.38672,-1.5918 z m 43.64257,3.6797 c -0.33144,0.033 -0.46415,0.1647 -0.0664,0.5625 0.7955,0.7955 1.58996,1.8569 0.5293,2.6524 -1.06066,0.7955 -2.91705,3.1825 -2.38672,3.7129 0.53033,0.5303 2.65223,5.0367 3.71289,3.7109 1.06066,-1.3259 0.26516,-3.976 0,-4.7715 -0.26517,-0.7955 0.79492,-1.327 0.79492,-1.8574 0,-0.5303 -0.79389,-3.1811 -1.32422,-3.9766 -0.39774,0 -0.92831,-0.066 -1.25977,-0.033 z m -123.4121,4.5118 c -0.9375,0.5625 -2.0625,1.3125 -1.6875,2.625 0.375,1.3125 1.125,2.4375 1.6875,1.3125 0.5625,-1.125 0,-3.9375 0,-3.9375 z m 89.8789,0.1855 c -0.072,0 -0.14268,0.037 -0.20898,0.1035 -0.53033,0.5304 -0.79584,1.3276 -1.32617,2.1231 -0.53033,0.7954 -1.06124,2.9151 0.79492,2.3847 0,0 1.32662,-0.7953 1.59179,-2.1211 0.23202,-1.1601 -0.34764,-2.5232 -0.85156,-2.4902 z m 40.95117,0.023 v 0 c -0.19904,0.02 -0.32617,0.1183 -0.32617,0.3418 0,0.7955 0.53067,3.1822 1.32617,3.4473 0.79549,0.2652 2.38672,0.2653 2.38672,-1.0605 10e-6,-1.3258 -1.32617,-2.1211 -1.32617,-2.1211 -0.49718,-0.1657 -1.30381,-0.5396 -1.83984,-0.6016 -0.0804,-0.01 -0.15441,-0.02 -0.22071,-0.01 z m -49.8789,0.7832 c -0.0989,0 -0.19747,0.027 -0.29688,0.094 -0.79547,0.5304 -2.38672,1.5912 -2.38672,2.3867 0,0.7955 0.5308,1.326 0.26563,2.3867 -0.26516,1.0607 -1.0625,1.5908 -1.0625,2.1211 0,0.5303 2.122,1.5894 2.65234,1.3242 0.53032,-0.2651 -0.79549,-2.1201 0,-2.6503 0.79549,-0.5304 2.38672,-0.2656 2.38672,-1.3262 0,-1.0607 0.26563,-1.8555 0.26563,-1.8555 -0.46404,-0.9281 -1.13178,-2.4665 -1.82422,-2.4805 z m -83.57617,0.8829 c -0.75,0.375 -0.9375,1.6875 -2.4375,1.5 -1.5,-0.1875 -1.125,1.125 -1.5,1.3125 -0.375,0.1875 -1.125,1.3125 -0.5625,1.6875 0.5625,0.375 0.5625,1.875 -0.375,2.0625 -0.9375,0.1875 -1.3125,1.5 0,1.6875 1.3125,0.1875 3,0 3.5625,-1.3125 0.5625,-1.3125 1.875,-2.4375 1.875,-3.375 0,-0.9375 -0.5625,-3.5625 -0.5625,-3.5625 z m 118.26953,2.0976 c -0.10151,-0.012 -0.18761,6e-4 -0.25391,0.029 -0.53033,0.2652 -1.59088,9e-4 -1.06055,1.5918 0.53033,1.591 -4.5e-4,1.0604 -0.26562,2.1211 -0.26516,1.0606 -1.32674,2.1205 -0.53125,2.916 0.7955,0.7955 3.44865,3.1817 4.24414,3.1817 0.7955,0 2.38672,0.7969 2.38672,-0.2637 0,-1.0607 -1.59134,-1.5912 -1.32617,-2.3867 0.26516,-0.7955 -0.26563,-2.3869 -0.26563,-2.3868 -1.06066,-0.5303 -1.85546,-0.5302 -1.85547,-1.0605 10e-6,-0.5304 1.06055,-1.5907 1.06055,-2.1211 0,-0.464 -1.42225,-1.5381 -2.13281,-1.6211 z m -23.67969,0.055 c -0.15744,-0.025 -0.30687,0.041 -0.43945,0.2402 -0.53033,0.7955 -1.0601,2.3856 -0.79493,3.9766 0.26516,1.591 1.58985,2.6523 1.58985,2.6523 l 0.79687,-1.3261 2.1211,0.2656 c 0,0 1.85466,-2.3872 0.26367,-2.6524 -1.59099,-0.2651 -1.59076,-0.7942 -2.12109,-1.5898 -0.39776,-0.5966 -0.94369,-1.4914 -1.41602,-1.5664 z m -118.61524,0.3281 c -0.7955,0.2652 -2.12074,1.327 -0.79492,1.8574 1.32583,0.5303 3.71243,1.5905 3.44727,0.795 -0.26517,-0.7954 -2.65235,-2.6524 -2.65235,-2.6524 z m 127.53907,0.1563 c -0.21545,0 -0.41441,0.086 -0.61328,0.2851 -0.7955,0.7955 -1.06112,0.5312 -0.26563,1.5918 0.7955,1.0607 -1.06055,2.121 -1.06055,3.1817 0,1.0607 0.79585,2.9164 1.32618,3.1816 0.53033,0.2652 2.91635,-1.3242 4.24218,-1.3242 1.32582,0 3.44727,-0.5316 3.44727,-1.8574 0,-1.3258 -0.26367,-2.916 -0.26367,-2.916 -1.32583,-0.2653 -2.12236,-0.5302 -3.97852,-1.0606 -1.39211,-0.3977 -2.18764,-1.094 -2.83398,-1.082 z m -12.08789,1.4941 c -0.65981,-0.1016 -0.45703,0.9141 -0.45703,0.9141 0,0 -1.06055,4.5068 -1.06055,5.0371 0,0.5303 -2.65234,3.1826 -2.65234,3.7129 0,0.5303 0.26607,5.3031 0.53124,6.6289 0.26516,1.3259 1.32422,1.0605 1.32422,1.0605 h 1.5918 c 1.06066,0 1.06055,-4.7738 1.06055,-6.0996 0,-1.3258 -0.26574,-2.3851 0.79492,-3.7109 1.06066,-1.3258 0.53125,-2.6523 0.53125,-3.7129 0,-1.0607 -0.26551,-3.1826 -1.32617,-3.7129 -0.13258,-0.066 -0.24359,-0.1032 -0.33789,-0.1172 z m -109.88282,2.3281 c -1.06066,0.2651 -3.71243,0.7959 -3.44726,1.3262 0.26516,0.5303 2.65327,1.8561 3.18359,1.0606 0.53034,-0.7955 0.26367,-2.3868 0.26367,-2.3868 z m 100.34375,2.7286 c -0.66291,0.033 -1.26068,0.2326 -1.79101,0.3652 -1.06066,0.2651 -1.05906,0.5291 -1.32422,1.5898 -0.26517,1.0606 -0.5309,6.63 0.79492,6.0996 1.32583,-0.5303 2.91694,-2.122 3.44727,-2.6523 0.53033,-0.5303 1.06054,-4.7734 1.06054,-4.7734 -0.7955,-0.5299 -1.52459,-0.6619 -2.1875,-0.6289 z m 31.35547,0.3652 c -0.7955,0 -5.83387,1.0605 -6.89453,1.0605 -1.06066,0 -2.9167,1.8555 -1.06055,1.8555 1.85616,0 4.77286,0.2647 5.56836,-0.2656 0.79549,-0.5303 2.38672,-2.6504 2.38672,-2.6504 z m -54.11523,0.7598 c -0.46404,0.033 -0.86133,0.1647 -0.86133,0.5625 0,0.7955 0.26505,1.5918 1.06055,1.5917 0.7955,0 1.58984,0.2643 1.58984,-0.5312 0,-0.7954 -0.5293,-1.5898 -0.5293,-1.5898 -0.26517,0 -0.79572,-0.064 -1.25976,-0.031 z m 37.88476,0.053 v 0 c -0.29831,0 -0.5625,0.062 -0.5625,0.062 0,0 -1.59135,0.5301 -1.32617,2.1211 0.26516,1.591 0.53067,3.9785 1.32617,3.9785 0.79549,0 2.12018,-0.5301 1.58985,-2.1211 -0.53033,-1.591 -4.7e-4,-3.1826 -0.26563,-3.7129 -0.13259,-0.265 -0.46341,-0.3319 -0.76172,-0.332 z m 19.14649,0.25 c -1.85615,0.7955 -2.65096,0.7948 -1.85547,1.8555 0.7955,1.0607 5.03895,6.8945 6.09961,6.8945 1.06066,0 3.18175,-0.2655 2.12109,-1.3262 -1.06066,-1.0606 -2.12109,-2.1211 -2.12109,-2.1211 0,0 2.91602,-0.2645 2.91602,-0.7949 0,-0.5303 -1.06044,-1.061 -2.1211,-1.3262 -1.06066,-0.2652 -1.06043,0.2658 -2.12109,-0.7949 -1.06066,-1.0607 -2.91797,-2.3867 -2.91797,-2.3867 z m -114.6582,0.072 -0.1875,0.5625 c -0.9375,0.375 -1.5,1.875 -1.6875,2.8125 -0.1875,0.9375 1.5,2.4375 1.875,0.9375 0.375,-1.5 0,-4.3125 0,-4.3125 z m 99.82617,1.5039 c -0.0668,-0.026 -0.10547,0 -0.10547,0.1015 0,0.7955 -0.26413,3.1825 -0.5293,4.7735 -0.26516,1.591 0.79435,5.5664 1.58985,5.5664 0.79549,0 3.71405,0.2648 2.12304,-1.3262 -1.59098,-1.591 -1.85604,-3.4453 -1.06054,-3.4453 0.79549,0 1.32421,-0.2646 1.32421,-0.7949 0,-0.5304 -0.26367,-1.3282 -0.26367,-1.3282 -0.69605,-0.464 -2.61046,-3.362 -3.07812,-3.5468 z m -108.07617,1.4961 c -1.5,0.5625 -3.375,0.9375 -2.625,1.5 0.75,0.5625 2.4375,-0.5625 2.4375,0 0,0.5625 -1.125,1.125 0,1.125 1.125,0 3.375,-0.75 2.4375,-1.5 -0.9375,-0.75 -2.25,-1.125 -2.25,-1.125 z m -6.5625,0.75 c -1.125,0.1875 -3.1875,1.875 -2.625,2.4375 0.5625,0.5625 1.5,2.4375 1.875,1.6875 0.375,-0.75 0.9375,-1.3125 1.5,-1.5 0.5625,-0.1875 1.5,-0.375 0.75,-1.125 z m 98.18164,0.9492 c -0.79549,0.2652 -3.44624,0.7968 -3.97657,1.8574 -0.53033,1.0607 -1.32536,1.8555 0.26563,1.8555 1.59099,0 3.44531,-1.3261 3.44531,-2.3868 0,-1.0606 0.26563,-1.3261 0.26563,-1.3261 z m -30.44922,0.1855 v 0 c -0.34519,0.02 -0.58751,0.1184 -0.66211,0.3418 -0.26516,0.7955 1.05951,1.0615 1.58984,1.5918 0.53033,0.5303 1.85639,2.1221 2.38672,1.5918 0.53032,-0.5303 0.26563,-2.916 0.26563,-2.916 -0.99437,-0.1657 -2.2994,-0.5396 -3.20313,-0.6016 -0.13556,-0.01 -0.26189,-0.022 -0.37695,-0.012 z m -57.50782,0.5469 v 0.01 c -1.14257,0.01 -2.44335,0.1484 -2.1621,1.1328 0.375,1.3125 1.3125,1.875 1.875,1.5 0.5625,-0.375 1.6875,0.375 1.6875,-0.5625 0,-0.9375 -0.375,-2.0625 -0.375,-2.0625 -0.28125,0 -0.64454,-0.014 -1.0254,-0.014 z m 99.97657,0.9062 c -0.15744,0.012 -0.30688,0.1785 -0.43946,0.5762 -0.53033,1.591 -1.06102,1.8549 -1.32617,2.6504 -0.26517,0.7954 -0.79652,3.1822 0.5293,2.3867 1.32583,-0.7955 1.06193,-2.1216 1.85742,-1.3261 0.7955,0.7955 1.32616,0 1.32617,-0.5293 0,-0.5303 -0.53125,-1.8555 -0.53125,-1.8555 -0.39775,-0.5966 -0.94368,-1.9394 -1.41601,-1.9024 z m -13.17969,2.4727 c -0.34336,0.01 -0.72938,0.1688 -1.22656,0.666 -1.32583,1.3258 -3.71254,3.977 -2.38672,4.2422 1.32583,0.2652 3.71231,-1.3256 4.50781,-2.1211 0.79588,-0.7955 0.79688,-2.3867 0.79688,-2.3867 -0.66291,0 -1.11913,-0.4134 -1.69141,-0.4004 z m 2.26562,2.877 c -0.46404,0 -0.79515,0.1316 -0.92773,0.5293 -0.26517,0.7952 0.26549,1.5917 1.32617,1.5917 1.06064,0 1.32422,-1.8574 1.32422,-1.8574 -0.66292,-0.1325 -1.25862,-0.2636 -1.72266,-0.2636 z m -1.36328,3.3339 c -0.0947,0.026 -0.0957,0.1114 -0.0957,0.1114 -0.53033,0 -2.38672,1.8574 -2.38672,1.8574 0,0 1.59123,0.7945 2.38672,0.5293 0.7955,-0.2652 1.06055,-0.5302 1.06055,-1.0606 0,-0.5303 9.9e-4,-1.0609 -0.5293,-1.3261 -0.13259,-0.066 -0.23204,-0.099 -0.30664,-0.1114 -0.0559,-0.01 -0.0974,-0.01 -0.12891,0 z m 2.87696,1.4043 c -0.50754,0.087 -1.11524,1.1908 -1.11524,1.8868 0,0.7955 2.91545,-0.2657 3.71094,-0.2657 0.7955,0 1.85604,-0.7954 1.06055,-1.0605 l -0.79493,-0.2637 c -1.06066,0 -2.12201,0 -2.65234,-0.2676 -0.0663,-0.037 -0.13648,-0.04 -0.20898,-0.027 z m 16.25586,0.1953 v 0 c -1.47913,0 -2.92061,0.2978 -3.31836,0.8945 -0.53033,0.7955 -1.32514,2.1211 -1.85547,2.1211 -0.53033,0 -2.38672,0.7967 -2.38672,1.8574 0,1.0606 -1.1e-4,1.061 1.06055,1.3262 1.06066,0.2652 1.59168,-1.5923 2.65234,-1.8574 1.06066,-0.2653 2.38511,10e-4 3.71094,-0.5293 1.32583,-0.5303 1.59179,-3.713 1.59179,-3.7129 -0.46404,-0.066 -0.96203,-0.1016 -1.45507,-0.1016 z m -66.23243,1.2051 v 0 c -0.15785,-0.018 -0.31721,-0.017 -0.47265,0 -0.17764,0.02 -0.35185,0.063 -0.51758,0.1289 -1.06066,0.5303 -0.52987,2.3858 0.26562,1.8555 0.79551,-0.5303 2.91603,0.7951 2.91602,-0.2656 0,-0.812 -1.08647,-1.6247 -2.19141,-1.7227 z m 21.11719,1.9395 c -1.07672,-0.025 -2.58519,0.584 -3.28125,0.584 -0.79549,0 -1.85511,2.1196 -0.52929,2.3847 1.32582,0.2652 3.71231,0.796 4.50781,0.2657 0.7955,-0.5303 0.79492,-2.1211 0.79492,-2.1211 l -1.06055,-1.0606 c -0.13259,-0.033 -0.27783,-0.053 -0.43164,-0.053 z m -11.41797,2.414 c -0.21545,0.01 -0.34765,0.092 -0.34765,0.2911 0,0.7954 1.0594,2.6508 2.65039,2.916 1.59099,0.2651 2.91705,0 2.38672,-0.5293 -0.53033,-0.5303 -1.85547,-1.8574 -1.85547,-1.8574 -0.79549,-0.1989 -2.18765,-0.8454 -2.83399,-0.8204 z m 27.95703,0.8125 c -0.0653,0 -0.13096,0.027 -0.19726,0.094 -0.53033,0.5303 -0.79642,1.8592 -0.53125,2.9199 0.26516,1.0606 0.79584,3.4473 1.32617,3.4473 0.53034,0 1.59122,-0.2665 2.38672,-0.7969 0.79549,-0.5303 -0.26563,-1.8574 -0.26563,-1.8574 -1.06066,-0.7955 -1.85546,-1.3231 -1.85546,-1.8535 0,-0.4641 -0.4065,-1.9412 -0.86329,-1.9512 z m -32.21679,0.1407 c -0.46404,-1e-4 -0.86133,0.1328 -0.86133,0.1328 l -2.91602,0.2656 c 0,0 1.85489,1.8555 2.65039,1.8555 0.79549,0 2.91705,-0.5312 2.38672,-1.5918 -0.26517,-0.5304 -0.79572,-0.6621 -1.25976,-0.6621 z m 50.28125,0.092 c -0.19887,0.012 -0.36352,0.1293 -0.4961,0.3945 -0.53033,1.0607 -1.32514,2.6523 -1.85546,2.6523 -0.53033,0 -3.44727,-0.5312 -3.44727,-0.5312 0,0 -1.59226,0.5302 -1.85742,1.0605 -0.26517,0.5303 1.59179,1.8555 1.59179,1.8555 0,0 -0.53101,1.5918 1.85547,1.5918 2.38648,0 4.24357,0.53 5.03907,-1.3262 0.79549,-1.8562 2.12006,-3.1822 2.65039,-2.3867 0.53033,0.7955 0.79619,2.3864 2.65234,1.0606 1.85616,-1.3258 3.18164,-3.9766 3.18164,-3.9766 -1.32582,-0.5303 -3.71186,-0.5299 -4.24219,0.2656 -0.53034,0.7955 -0.79573,1.5904 -2.38672,0.7949 -1.19325,-0.5966 -2.08892,-1.492 -2.68554,-1.455 z M 396.25,2862.203 c -0.5065,0.015 -0.93004,0.1512 -1.12891,0.5489 -0.53033,1.0607 -0.79503,1.5922 0.26563,1.8574 1.06066,0.2651 3.44726,-2.1211 3.44726,-2.1211 -0.66291,0 -1.7398,-0.3112 -2.58398,-0.2852 z m -84.39648,0.9297 c -0.75,0.375 -3,2.25 -3.5625,3 -0.5625,0.75 -1.5,3 0,2.0625 1.5,-0.9375 3.9375,-2.625 4.3125,-2.8125 0.375,-0.1875 0.9375,0.9375 1.5,0.75 0.5625,-0.1875 2.4375,-1.3125 0.9375,-1.6875 -1.5,-0.375 -3.1875,-1.3125 -3.1875,-1.3125 z m 74.25195,0.6758 c -1.06066,0.2651 -2.91556,1.0614 -2.65039,1.5918 0.26516,0.5303 1.59076,2.6523 2.12109,2.6523 0.53033,0 4.7e-4,-1.327 0.26563,-1.8574 0.26517,-0.5303 1.59133,-0.2655 1.32617,-1.3262 -0.26517,-1.0606 -1.0625,-1.0605 -1.0625,-1.0605 z m 27.57812,9.9004 v 1.0605 c 0,0 -2.652,2.9174 -1.32617,3.7129 1.32582,0.7955 3.97862,0.5305 2.91797,-1.0605 -1.06066,-1.591 -1.5918,-3.7129 -1.5918,-3.7129 z m 8.50391,0.4648 c -0.50284,0.06 -0.81445,0.5141 -0.81445,1.1231 0,0.7955 -0.79596,2.1224 -0.26563,2.9179 0.53033,0.7955 1.59214,1.3264 2.91797,0.2657 1.32581,-1.0606 1.06055,-3.1836 1.06055,-3.1836 -0.53033,-0.2651 -1.59122,-0.7954 -2.38672,-1.0606 -0.0994,-0.033 -0.19457,-0.05 -0.28516,-0.061 -0.0793,-0.01 -0.15472,-0.01 -0.22656,0 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "ahvenanmaa",
    d: "m 249.99219,2652.625 c -0.21959,0.012 -0.40063,0.045 -0.53321,0.1113 -0.53033,0.2652 -1.85707,1.3252 -0.53125,1.8555 1.32583,0.5304 2.12259,0.265 1.85743,1.0605 -0.26517,0.7955 -0.5309,2.6524 0.79492,2.6524 1.32583,0 4.24183,0.2642 2.91601,-0.5313 -1.32583,-0.7955 -3.44589,-1.3251 -2.65039,-1.8554 0.79549,-0.5304 2.12156,0.2656 2.38672,-0.795 0.26517,-1.0607 -1.5918,-2.3867 -1.5918,-2.3867 -0.99437,0 -1.98966,-0.1483 -2.64843,-0.1113 z m -22.56836,5.6738 c -0.31696,0 -0.50391,0.1394 -0.50391,0.5371 0,1.0606 -0.52999,2.3848 1.32617,2.3848 1.85615,0 2.12157,0.797 2.38672,-0.2637 0.26518,-1.0607 -0.79687,-2.1211 -0.79687,-2.1211 -0.99437,-0.1657 -1.88385,-0.5371 -2.41211,-0.5371 z m 24.29297,1.0645 c -0.26879,0.014 -0.4691,0.2002 -0.66797,0.7969 -0.53033,1.591 -0.52941,1.8573 0.53125,2.9179 1.06066,1.0607 1.32502,0.7948 2.91601,1.8555 1.59099,1.0606 2.65131,3.1828 3.18164,1.5918 0.53033,-1.591 0.26563,-4.7734 0.26563,-4.7734 -1.06066,-1.3258 -2.12041,-2.3863 -3.97656,-2.1211 -1.1601,0.1656 -1.80202,-0.2906 -2.25,-0.2676 z m -2.72266,8.0898 c -0.53033,0 -0.99436,0.1318 -1.12695,0.6621 -0.26516,1.0606 8e-4,2.6518 1.59179,3.4473 1.59099,0.7955 3.44682,1.5922 3.18164,2.918 -0.26515,1.3258 0.26529,1.324 -1.06054,2.3847 -1.32582,1.0607 -2.12064,0.5316 -1.85547,1.8575 0.26516,1.3258 1.32422,2.1205 1.32422,2.916 0,0.7955 -0.26527,4.5074 1.06055,4.2422 1.32582,-0.2651 1.85742,-1.5899 1.85742,-1.5899 0,0 2.65189,-2.3861 2.38672,-3.1816 -0.26516,-0.7954 -1.85707,-0.2664 -0.53125,-1.8574 1.32583,-1.591 4.24333,-4.2422 2.65234,-4.2422 -1.59099,0 -2.65281,1.0606 -2.91797,0 -0.26517,-1.0607 1.32743,-2.3864 -1.32422,-4.5078 -2.65165,-2.1213 -2.91739,-2.9161 -3.71289,-2.9161 -0.39774,0 -0.99506,-0.1328 -1.52539,-0.1328 z m -113.29102,1.459 c 0,0 -1.59225,0.5293 -1.85742,1.5899 -0.26516,1.0607 1.06147,3.1826 1.5918,2.6523 0.53033,-0.5303 0.79539,-1.326 1.06055,-2.3867 0.26517,-1.0606 -0.79493,-1.8555 -0.79493,-1.8555 z m -70.224604,0.4688 c 0,0 -1.875,1.6875 -2.625,3 -0.75,1.3125 -0.375,5.8125 0.1875,5.0625 0.5625,-0.75 -0.1875,-1.875 0.9375,-3.375 1.125,-1.5 2.25,-2.25 2.25,-3 0,-0.75 -0.75,-1.6875 -0.75,-1.6875 z m 4.898437,1.7382 c -0.73829,0.01 -1.898437,0.4649 -1.898437,1.4493 0,1.3125 -0.5625,3.1875 -0.5625,3.1875 0,0 0.5625,0.5625 1.125,0.9375 0.5625,0.375 -0.1875,0.75 -0.75,1.5 -0.5625,0.75 0.5625,0.75 1.5,1.125 0.9375,0.375 0.75,2.4375 0.75,3.5625 0,1.125 0.9375,0.375 1.5,0.1875 0.5625,-0.1875 0.375,-1.875 0.1875,-2.8125 -0.1875,-0.9375 1.875,-3 2.4375,-3.75 0.5625,-0.75 0.5625,-2.0625 0.1875,-2.25 -0.375,-0.1875 -1.125,0.375 -1.6875,1.6875 -0.5625,1.3125 -0.375,1.3125 -0.5625,2.0625 -0.1875,0.75 -1.3125,-1.125 -2.0625,-1.6875 -0.75,-0.5625 0.375,-1.5 0.9375,-2.8125 0.5625,-1.3125 -0.1875,-1.875 -0.5625,-2.25 -0.0937,-0.094 -0.292973,-0.1368 -0.539063,-0.1368 z m 36.027347,0.8594 c -0.15711,0.014 -0.33984,0.043 -0.55078,0.09 -1.6875,0.375 -3.5625,1.125 -2.25,1.3125 1.3125,0.1875 3,-0.9375 2.4375,0.375 -0.5625,1.3125 -1.6875,1.875 -0.75,2.625 0.9375,0.75 1.3125,1.6875 2.4375,2.0625 1.125,0.375 2.625,0 1.875,-0.75 -0.75,-0.75 -0.375,-1.6875 0.375,-1.6875 0.75,0 3,0.9375 3,0.9375 0,0 0,0.75 1.5,1.125 1.5,0.375 3.375,0 1.875,-0.9375 -1.5,-0.9375 -2.625,-1.875 -3,-1.875 -0.375,0 1.875,-0.5625 0.75,-1.3125 -1.125,-0.75 -2.4375,-0.375 -2.4375,-0.375 -0.75,0 -2.0625,0.75 -3,0.9375 -0.9375,0.1875 -0.5625,-0.1875 -0.9375,-1.125 -0.32813,-0.8204 -0.22449,-1.4974 -1.32422,-1.4024 z m 127.21484,0.3516 v 0 c -0.0642,0 -0.12782,0.01 -0.18945,0.02 -0.86282,0.203 -1.47266,1.8271 -1.47266,3.4512 0,1.8562 -0.26367,2.3879 -0.26367,5.3047 0,2.9169 -0.53091,6.0982 0.79492,5.3027 1.32582,-0.7954 0.26402,-2.1216 1.58984,-2.3867 1.32583,-0.2652 1.5918,-1.06 1.5918,-1.8555 0,-0.7955 -0.26562,-1.3263 -0.26562,-1.3261 0,-1.8563 0.79653,-4.5083 -0.5293,-4.7735 -1.32582,-0.2652 1.1e-4,-3.4457 -1.06055,-3.7109 -0.0663,-0.019 -0.1311,-0.028 -0.19531,-0.029 z m -148.183593,1.4219 c -0.16236,0 -0.317637,4e-4 -0.466797,0.021 -2.38649,0.2652 -3.712312,0.5292 -4.507812,1.5899 -0.79549,1.0607 -0.531602,2.1221 -1.857422,1.5918 -1.32583,-0.5303 -1.325594,-0.2656 -2.121094,-0.2656 -0.79549,0 -2.120981,2.9158 -3.181641,3.9765 -1.06066,1.0607 1.855014,3.4472 1.589844,4.5078 -0.26516,1.0607 -2.384662,1.0615 -3.445313,1.5918 -1.060659,0.5303 -2.917161,1.3265 -1.326171,2.6524 1.59099,1.3258 6.363281,-0.5319 6.363281,0.2636 0,0.7955 0.530785,5.0392 0.265625,6.0996 -0.26517,1.0609 -1.591445,4.2432 -0.265625,4.7735 1.32583,0.5303 3.181527,1.5909 4.242187,1.0605 1.06066,-0.5303 1.591116,-3.183 3.447266,-2.9179 0.19519,0.028 0.398323,0.085 0.601563,0.1504 1.72946,0.5554 3.614233,2.3213 3.376953,3.0332 -0.26517,0.7955 -4.507813,1.3242 -4.507813,1.3242 l 0.529297,2.123 c 0,0 1.592365,1.5907 0.796875,2.1211 -0.7955,0.5303 -1.591332,0.5305 -1.326172,2.3867 0,0 -1.590764,0.5295 -2.121094,-0.5312 -0.53033,-1.0606 -0.795955,-2.9165 -0.265625,-3.1817 0.53033,-0.2651 1.589844,-0.2646 1.589844,-0.7949 0,-0.5304 -0.528719,-2.9179 -1.324219,-2.9179 -0.79549,0 -2.388093,0.5302 -3.183593,1.0605 -0.7955,0.5303 -1.855582,1.5908 -0.794922,2.1211 1.06067,0.5303 1.591797,1.326 1.591797,2.3867 0,1.0607 2.121672,1.8569 1.326172,2.6524 -0.79549,0.7955 -2.386832,1.5902 -1.326172,1.8554 1.06066,0.2652 1.32456,-0.2642 2.65039,-0.5293 1.32582,-0.2652 1.857422,-0.7965 1.857422,0.5293 0,1.3258 -0.265967,5.834 -1.591797,5.834 -1.32582,0 -3.182105,-6e-4 -3.447265,0.7949 -0.26517,0.7955 0.001,2.918 -0.529297,3.9786 -0.53034,1.0605 0.795035,3.7109 -0.265625,3.7109 -1.06066,0 -2.121094,-0.7939 -2.121094,-1.3242 0,-0.5303 -1.326172,-1.0606 -1.326172,-1.0606 l -1.060547,0.7949 c 0,0 1.325252,-4.7722 0.794922,-6.3632 -0.53033,-1.591 -2.916015,-0.2662 -2.916015,0.5293 0,0.7955 -1.592262,4.7733 -1.857422,5.8339 -0.26517,1.0607 -1.13e-4,4.5079 1.060546,4.5079 1.060651,0 2.123047,-1.0606 2.123047,-1.0606 0,0 2.120752,0.5292 0.794922,1.5899 -1.32582,1.0606 -2.386719,1.0612 -2.386719,1.5918 0,0.53 0.53125,2.6523 0.53125,2.6523 0,0 0.269059,0.1151 0.392579,0.3359 0.14703,0.2629 0.08489,0.6775 -0.923829,1.2539 -1.856159,1.0607 -2.916015,-3e-4 -2.916015,-1.3261 0,-1.3259 0.528832,-7.4237 0.263672,-8.4844 -0.26517,-1.0607 0.266193,-4.2426 -0.529297,-4.5078 -0.7955,-0.2652 -1.060547,0.5302 -1.060547,1.0605 0,0.5304 -0.530217,1.3268 -1.060547,0.5313 -0.53033,-0.7955 -0.265625,-2.1213 -0.265625,-4.5078 0,-2.3865 0.529639,-6.3656 1.855469,-7.6914 1.32582,-1.3258 3.447266,-2.6508 3.447266,-3.9766 0,-1.3258 -0.528955,-0.265 0.796874,-2.1211 1.325821,-1.8562 1.855582,-3.4484 0.794922,-2.918 -1.06066,0.5303 -2.386718,1.5916 -2.386718,0.2657 0,-1.3258 0.52941,-2.9166 -0.53125,-2.1211 -1.06066,0.7955 -1.059969,1.5904 -1.855469,0.7949 -0.79549,-0.7955 1.13e-4,-3.4462 -1.060547,-3.9766 -0.39774,-0.1988 -0.833798,-0.2861 -1.236328,-0.2754 -0.67088,0.018 -1.250286,0.3075 -1.416016,0.8047 -0.26516,0.7955 1.061002,1.5927 1.326172,3.1836 0.26516,1.591 -1.325139,2.1211 -1.855469,3.1817 -0.53033,1.0607 -0.531363,2.1205 0.529297,1.8554 1.06066,-0.2652 2.387639,-0.2652 2.917969,0 0.53029,0.2651 1.324787,2.3873 0.529297,2.6524 -0.7955,0.2652 -1.325139,0.2646 -1.855469,-0.2657 -0.53033,-0.5304 -0.794922,0.2657 -0.794922,0.2657 0,0 -0.795274,5.568 -2.121093,4.2422 -1.32583,-1.3258 -1.060889,-5.0383 -2.386719,-4.5079 -1.32582,0.5303 -1.327092,1.3251 -1.857422,2.9161 -0.53033,1.591 -1.059514,6.0986 -1.589844,6.6289 -0.53033,0.5303 -0.795274,1.3276 -2.121094,1.0625 -1.32583,-0.2652 -1.32675,-1.3267 -0.53125,-1.5918 0.79549,-0.2652 1.591797,1e-4 1.591797,-1.0606 0,-1.0606 -1.061115,-2.6522 -0.265625,-3.7129 0.7955,-1.0606 1.589844,-3.7129 1.589844,-3.7129 0,0 -0.530217,-0.5287 -1.060547,-0.2636 -0.53033,0.2652 -0.795377,2.1205 -1.060547,2.916 -0.26516,0.7954 -2.120648,1.3254 -1.855469,-0.2656 0.265151,-1.591 0.794922,-1.5903 0.794922,-2.9161 0,-1.3259 -1.060433,-3.7119 -2.121093,-3.1816 -1.06066,0.5303 -2.916471,2.3857 -3.181641,2.916 -0.26516,0.5303 -5.78e-4,2.3863 0.794922,2.1211 0.79549,-0.2651 1.592262,-1.8565 1.857422,-1.3262 0.26517,0.5303 0.53033,2.1216 0,2.3868 -0.53033,0.2652 -1.856502,1.3271 -1.326172,1.8574 0.53033,0.5304 1.325252,1.8559 0.794922,2.1211 -0.53033,0.2651 2.121207,1.5911 1.060547,3.4472 -1.06066,1.8562 -1.060092,2.6508 -0.794922,3.9766 0.26516,1.3258 2.121093,4.5088 2.121093,5.0391 0,0.5303 -1.325251,1.3245 -0.794921,2.6504 0.53033,1.3258 2.120741,1.3259 0.794921,3.4472 -1.325829,2.1213 0.266071,1.5926 0.53125,3.1836 0.265151,1.591 0.794457,4.5076 0.529297,6.6289 -0.26517,2.1213 -0.265738,8.749 0.794922,9.2793 0.8406,0.4203 1.667947,1.8306 1.716797,2.666 0.0128,0.2187 -0.015,0.4076 -0.125,0.5176 -0.53033,0.5303 -0.795955,2.3861 -0.265625,3.1816 0.53033,0.7956 2.386719,3.7124 2.386719,4.5079 0,0.7955 -0.26424,1.8564 0.53125,2.3867 0.7955,0.5304 2.385231,0.7955 2.65039,0 0.265171,-0.7954 0.531137,-2.123 1.591797,-3.1836 1.06066,-1.0607 1.856389,-1.5909 2.386719,-1.0606 0.53033,0.5303 0.264592,1.5922 0.794922,2.918 0.53033,1.3258 0.530104,2.6509 2.121094,2.916 1.59099,0.2652 2.121094,1.5919 2.121094,0.5313 0,-1.0607 0.266545,-1.0606 0.796874,-1.0606 0.53033,0 1.855356,2.3858 2.916016,1.8555 1.06066,-0.5304 1.589957,-2.1215 0.529297,-3.4473 -1.06066,-1.3258 -1.325252,-3.4472 -0.794922,-3.4472 0.53033,0 0.796649,2.1207 2.917969,0.7949 2.12133,-1.3259 2.651311,-4.5075 3.18164,-3.1817 0.53033,1.3258 1.05974,1.8558 -0.53125,3.1817 -1.591,1.3258 -3.181185,2.3871 -2.916015,3.7129 0.26516,1.3258 1.855356,2.917 2.916015,2.3867 1.060651,-0.5304 1.326172,-0.7952 1.326172,-2.1211 0,-1.1627 1.018503,-4.1606 1.626954,-4.8809 0.0854,-0.101 0.163275,-0.1582 0.228515,-0.1582 0.53033,0 0.26516,3.9789 0,5.3047 -0.26517,1.3258 -1.325717,2.6518 -1.060547,3.4473 0.26516,0.7955 0.265512,2.3856 1.326172,2.916 1.06066,0.5303 2.387639,1.3256 2.917969,2.1211 0.53033,0.7955 1.060092,0.2648 0.794922,-1.3262 -0.26516,-1.591 1.061115,-1.8548 0.265625,-3.7109 -0.79549,-1.8562 -1.326172,-1.5915 -1.326172,-3.7129 0,-2.1213 0.529297,-4.2422 0.529297,-4.2422 0,0 0.834237,0.2355 1.742187,0.5371 1.37946,0.4583 2.981693,1.1043 2.501953,1.584 -0.79587,0.7955 -0.796875,2.3866 -0.796875,3.4473 0,1.0606 1.271485,0.959 1.271485,0.959 0.21025,-2.3959 1.645451,-3.3467 2.175781,-2.8164 0.53033,0.5303 -1.590183,2.3873 1.591797,1.5917 3.18198,-0.7953 4.242074,-0.2656 5.302733,-0.2656 1.06066,0 1.06066,-4.5066 0,-6.0976 -1.060659,-1.5909 -0.795263,-1.0615 -2.121092,-1.5918 -1.325821,-0.5304 -1.590309,0.7957 -1.855469,-2.1211 -0.26517,-2.9168 1.325583,-3.9785 2.121093,-3.9785 0.795471,0 3.181188,-2.9155 2.916018,-3.711 -0.26516,-0.7954 -2.120176,-2.9165 -1.589846,-3.1816 0.530326,-0.2652 2.120176,-2.9169 1.589846,-3.4473 -0.53033,-0.5303 -1.06044,-1.0611 -2.121096,-0.2656 -1.06066,0.7955 -2.386718,1.3261 -2.386718,2.3867 0,1.0607 1.590422,2.917 0.794922,3.4473 -0.79549,0.5303 -2.384766,-2.6524 -2.384766,-2.6524 0,0 -2.122459,-4.5072 -2.917969,-5.3027 -0.79549,-0.7955 -0.265399,-1.3271 -2.386719,-1.8574 -2.12132,-0.5304 -3.445777,-0.5293 -3.710937,-1.5899 -0.11068,-0.4427 -0.07165,-0.9661 -0.002,-1.4394 0.0974,-0.6608 0.265625,-1.2129 0.265625,-1.2129 0,0 -0.26516,-1.3256 0,-2.1211 0.26517,-0.7955 9.98e-4,-2.3861 -0.263672,-4.2422 -0.26517,-1.8562 -0.001,-1.5916 0.529297,-2.6523 0.53033,-1.0606 1.590308,-1.5916 1.855468,-0.2657 0.265171,1.3258 -0.529296,2.918 -0.529296,3.9786 0,1.0607 -1.061125,2.6508 -0.265625,2.916 0.79549,0.2651 1.061467,0.2662 1.591797,-0.5293 0.530329,-0.7955 2.120638,-2.1223 1.855468,-0.5313 -0.26516,1.591 -0.794343,2.3867 -1.589844,2.3867 -0.795489,0 -2.387751,0.2655 -1.857421,1.3262 0.53033,1.0607 1.856388,2.6524 2.386718,2.6524 0.53033,0 3.713346,1.5897 3.978516,2.6504 0.26516,1.0605 0.264479,3.7128 1.855469,3.7128 1.59099,0 0.26517,-2.3865 0,-4.5078 -0.26516,-2.1213 -0.264705,-3.7133 0.265625,-3.9785 0.53033,-0.2651 2.916015,-2.1205 2.916015,-2.916 0,-0.7955 -0.265491,-4.773 -1.326172,-5.5684 -1.060639,-0.7955 -2.120173,8e-4 -1.589843,-1.8554 0.5303,-1.8562 2.120287,-2.3881 0.529297,-3.1836 -1.59099,-0.7955 -2.651879,-1.3256 -2.386719,-2.1211 0.26517,-0.7955 1.061115,-2.917 0.265625,-3.4473 -0.76758,-0.5118 -1.278761,-0.2983 -0.837891,-1.7109 0.016,-0.051 0.02437,-0.089 0.04297,-0.1446 0.53033,-1.591 0.529752,-3.4461 0.794922,-3.9765 0.26516,-0.5313 0.794809,-1.592 1.855469,-0.5313 1.06066,1.0607 -0.263672,3.9785 -0.263672,3.9786 0,0 -0.795955,2.3847 -0.265625,3.4453 0.53033,1.0607 1.856854,5.5703 2.652344,5.5703 0.7955,0 1.589378,0.5285 1.324218,-1.0625 -0.26517,-1.591 1.06054,-2.121 1.06054,-3.1817 0,-1.0606 0.53183,-1.0609 -0.26367,-1.3261 -0.795865,-0.2652 -1.85753,0.2652 -0.79687,-1.0606 1.06066,-1.3259 2.65177,-0.5301 3.44726,-2.1211 0.7955,-1.591 0.53033,-5.5672 0,-7.1582 -0.53033,-1.591 1.59077,-2.1221 2.1211,-0.5312 0.53033,1.591 1.85605,3.1828 1.06054,5.039 -0.79547,1.8561 -3.18118,4.7725 -2.91601,5.3028 0.26516,0.5303 1.85707,1.5902 0.53125,2.916 -1.32583,1.3258 -2.6528,1.0614 -2.91797,2.6523 -0.26516,1.591 -1.589842,3.978 -1.589842,4.7735 0,0.7955 -5.78e-4,2.1211 0.794922,2.1211 0.34212,0 0.68038,0.251 0.95898,0.5937 0.3692,0.4542 0.63086,1.0739 0.63086,1.5274 0,0.7953 -1.58984,2.6507 -1.58984,3.9765 0,1.3259 1.85638,4.773 2.38672,4.5078 0.53032,-0.2651 3.18209,-1.8553 3.44726,-2.916 0.26516,-1.0606 0.79492,-1.326 0.79492,-3.4473 0,-2.1213 0.53113,-3.4462 1.5918,-3.9765 1.06066,-0.5303 2.65131,-2.1211 3.18164,-2.1211 0.5303,0 1.32479,1.3252 0.5293,1.8555 -0.7955,0.5304 -3.44727,2.6523 -3.44727,2.6523 0,0 1.59191,0.7943 0.53125,2.6504 -1.06066,1.8562 -2.65176,4.5072 -3.44726,5.3027 -0.79549,0.7955 -1.59088,1.3276 -1.06055,2.1231 0.53033,0.7955 1.06136,1.8544 2.65234,2.3847 1.59101,0.5304 1.85489,-1.8549 2.65039,-2.6504 0.79549,-0.7955 2.91751,-1.3258 2.65235,0 -0.26517,1.3258 -1.59053,1.5913 0.26562,2.3868 1.85616,0.7955 6.09709,5.0381 6.89258,4.5078 0.79588,-0.5303 1.06204,-2.3875 0.79687,-3.9785 -0.26517,-1.591 1.8549,-2.3862 2.6504,-3.1817 0.79549,-0.7955 2.12201,-0.2642 2.65234,0.5313 0.53033,0.7955 0.52976,1.856 0.79492,1.0605 0.26517,-0.7955 0.79631,-2.3872 1.5918,-2.6523 0.7955,-0.2652 2.91751,-1.3261 2.65234,-2.3867 -0.26516,-1.0607 -3.44783,-0.2655 -2.65234,-2.3868 0.7955,-2.1213 0.52986,-2.1214 -0.26563,-3.4472 -0.7955,-1.3259 -1.06066,-3.9772 0,-3.1817 1.06066,0.7955 1.32606,2.1216 2.38672,2.3868 1.06066,0.265 2.38672,10e-5 2.38672,-1.0606 0,-1.0607 -0.79642,-1.0603 -0.53125,-3.1816 0.26516,-2.1213 2.65234,-6.0996 2.65234,-6.0996 0,0 1.05974,-3e-4 -0.53125,-2.3868 -1.59099,-2.3864 -2.38511,-1.5902 -3.71093,-2.916 -1.32583,-1.3258 -1.59077,-4.2422 -2.1211,-4.2422 -0.53033,0 -1.061,0.7949 -1.32617,1.8555 -0.26516,1.0607 -1.85592,2.121 -2.12109,3.1816 -0.26516,1.0607 -0.26597,3.7136 -1.5918,1.8575 -0.40452,-0.5664 -0.43892,-1.3361 -0.30273,-2.1543 0.31016,-1.8636 1.60735,-4.0033 2.16015,-4.7403 0.79547,-1.0607 4.24127,-4.7744 3.71094,-5.3047 -0.53033,-0.5304 2.3e-4,-5.0365 -2.12109,-5.832 -2.12132,-0.7954 -2.91729,-1.3275 -4.77344,-2.123 -1.85616,-0.7955 -3.44727,-0.2647 -3.44727,0.2656 0,0.5303 2.6528,2.9174 2.91797,3.7129 0.26516,0.7955 -1.3256,1.0611 -2.12109,0.2656 -0.7955,-0.7955 -1.85742,-1.3261 -1.85742,-2.3867 0,-1.0607 -0.26505,-2.9169 -1.06055,-3.4473 -0.79549,-0.5303 -1.06066,-1.8559 0,-2.1211 1.06066,-0.2651 2.91671,-0.5306 1.06055,-1.3261 -1.85615,-0.7955 -2.65028,-0.2656 -3.71094,-1.3262 -1.06066,-1.0607 -2.38718,-1.5904 -2.65234,-0.7949 -0.26516,0.7955 -0.7963,4.2431 -1.5918,4.7734 -0.79549,0.5304 -4.50644,0.5301 -3.71094,2.1211 0.79549,1.591 -0.53022,4.242 -1.06055,1.8555 -0.53033,-2.3865 -1.1e-4,-5.3033 1.06055,-5.5684 1.06066,-0.2652 3.71105,0.2657 2.65039,-0.7949 -1.06066,-1.0607 -1.59018,-1.8569 -2.91601,-2.6524 -0.66291,-0.3977 -1.45821,-0.5976 -2.0879,-0.6308 -0.62968,-0.033 -1.09374,0.1001 -1.09374,0.3652 0,0.5304 1.59041,2.3872 0.79492,2.6524 -0.74,0.2467 -1.70252,-1.0834 -2.47461,-1.7012 -0.0579,-0.046 -0.12224,-0.1173 -0.17774,-0.1543 -0.69607,-0.464 -1.392167,-1.1314 -2.621087,-1.1133 -0.17556,0 -0.361667,0.02 -0.560547,0.053 -1.59098,0.2637 -2.65131,0.2637 -3.18164,0.2637 -0.53033,0 -1.060547,1.3261 -1.060547,2.3867 0,1.0607 1.59099,3.4479 0,2.6524 -1.05555,-0.5278 -2.09389,-1.6376 -2.375,-2.7129 -0.1426,-0.5455 -0.103044,-1.0831 0.253906,-1.5293 1.06066,-1.3258 2.120174,-0.5306 1.589844,-2.3867 -0.53033,-1.8562 0.53217,-3.9785 1.0625,-3.9785 0.53033,0 1.855924,-0.2656 2.121094,-1.3262 0.26516,-1.0607 0.795035,-2.1197 -0.265625,-2.3848 -1.06066,-0.2652 -1.855924,-6e-4 -2.121094,0.7949 -0.26516,0.7955 -1.327092,1.59 -1.857422,0.5293 -0.53033,-1.0607 1.060547,-2.1205 1.060547,-2.916 0,-0.7955 -0.529297,-3.7129 -0.529297,-3.7129 -0.74578,-0.4972 -4.521611,-2.6258 -6.957031,-2.6718 z m 54.509763,4.1757 c -0.7955,0.5303 -1.32617,1.8559 -1.32617,3.1817 0,1.3259 2.38626,3.4464 2.12109,1.8554 -0.26516,-1.591 0.53079,-2.6521 0.26563,-3.7128 -0.26517,-1.0607 -1.06054,-1.3243 -1.06055,-1.3243 z m -76.640622,2.209 v 0 c -0.228521,-0.012 -0.498052,0.07 -0.826172,0.3047 -1.3125,0.9375 0.1875,2.25 -0.9375,2.625 -1.125,0.375 -2.25,0.9375 -0.9375,1.6875 1.06106,0.6063 1.87192,1.448 2.34375,1.7519 0.11181,0.072 0.20941,0.1231 0.28125,0.1231 0.375,0 0.1875,-0.1875 1.5,-1.125 1.3125,-0.9375 0,-4.3125 0,-4.3125 -0.41331,-0.1379 -0.727636,-0.9797 -1.384766,-1.0469 -0.0136,0 -0.02506,-0.01 -0.03906,-0.01 z m 82.275392,2.3321 c -0.33146,-0.033 -0.59616,0.098 -0.86133,0.496 -0.53033,0.7955 -1.06147,-5e-4 -1.5918,0.795 -0.53033,0.7955 9.2e-4,1.0605 0.53125,2.1211 0.53033,1.0625 3.44635,3.1838 2.91602,1.0625 -0.53033,-2.1213 -1.06113,-2.3872 -0.26563,-2.6524 0.79549,-0.2651 0.53125,-1.3262 0.53125,-1.3262 -0.53033,-0.2651 -0.9283,-0.4631 -1.25976,-0.496 z m -28.32617,0.8124 c -0.94336,-0.01 -1.74414,0.4825 -2.40039,0.9747 -0.75,0.5625 -2.25,0.5625 -2.4375,1.3125 -0.1875,0.75 -0.375,2.625 0.5625,2.8125 0.9375,0.1875 1.6875,0.5625 3,-0.375 1.3125,-0.9375 2.625,-1.3125 2.625,-2.0625 0,-0.75 -0.9375,-2.625 -0.9375,-2.625 -0.14063,-0.023 -0.27735,-0.037 -0.41211,-0.037 z m -58.689457,1.2208 c -0.0703,-10e-4 -0.140637,0.019 -0.210937,0.066 -0.5625,0.375 -1.6875,0.75 -0.75,2.8125 0.9375,2.0625 1.5,3.75 2.25,3.1875 0.75,-0.5625 1.3125,-0.9375 0.9375,-2.4375 -0.375,-1.5 -0.75,-2.25 -0.75,-2.25 -0.49219,-0.3282 -0.984383,-1.3689 -1.476563,-1.3789 z m 8.976563,1.5664 c -0.75,0 -2.625,1.125 -3,1.3125 -0.375,0.1875 -1.875,0.375 -2.25,1.125 -0.375,0.75 0.1875,2.625 0.9375,2.0625 0.75,-0.5625 1.125,-0.9375 2.4375,-1.125 1.3125,-0.1875 1.6875,0.1875 2.0625,-0.5625 0.375,-0.75 -0.1875,-2.8125 -0.1875,-2.8125 z m 119.869144,0.078 c -1.59099,0.5303 -2.65097,1.0604 -1.85547,2.1211 0.79549,1.0607 -0.26563,1.327 -0.26563,1.8574 0,0.5303 0.79481,2.3862 1.85547,2.1211 1.06066,-0.2652 2.12213,-0.7967 1.5918,-1.8574 -0.53033,-1.0606 -1.32617,-4.2422 -1.32617,-4.2422 z m -140.306644,0.1094 c -0.75,0 -2.4375,0.75 -3.5625,1.6875 -1.125,0.9375 -2.625,3.75 -2.0625,5.0625 0.5625,1.3125 1.5,4.6875 2.25,3.375 0.75,-1.3125 0.5625,-3.75 1.5,-4.6875 0.9375,-0.9375 -0.375,-0.9375 1.125,-2.0625 1.5,-1.125 2.4375,-2.25 0.75,-3.375 z m 73.000004,1.1875 c -0.9375,0.375 -3.9375,0.9375 -3.5625,2.0625 0.375,1.125 0.9375,2.0625 1.875,1.5 0.9375,-0.5625 0.9375,-0.1875 1.5,-1.3125 0.5625,-1.125 0.5625,-2.0625 0.5625,-2.0625 z m 120.11523,0.1953 c -0.33974,0 -0.70381,0.1001 -1.10156,0.3652 -1.591,1.0607 -2.12213,0.5291 -1.5918,2.6504 0.53033,2.1213 2.38717,6.3635 2.65234,4.2422 0.26516,-2.1213 -0.79458,-3.4453 0.53125,-3.4453 1.32582,0 2.91659,0 2.1211,-1.0625 -0.7955,-1.0606 0,-1.8555 0,-1.8555 -0.79549,0 -1.5921,-0.8945 -2.61133,-0.8945 z m 8.14258,1.2754 c -0.0787,-0.033 -0.22898,0.018 -0.49414,0.1504 -1.06066,0.5303 -2.65039,2.1205 -2.65039,2.916 0,0.7955 -0.53091,1.5916 0.79492,2.6523 1.32582,1.0606 -1.1e-4,1.5902 1.06055,2.916 1.06066,1.3258 1.59168,2.9176 2.65234,1.5918 1.06066,-1.3259 1.05998,-1.3271 1.85547,-1.8574 0.7955,-0.5303 0.26562,-3.1806 0.26562,-3.7109 -1.59099,-1.0607 -3.18209,2e-4 -3.44726,-2.1211 -0.19886,-1.591 0.19904,-2.4381 -0.0371,-2.5371 z m -179.695314,1.4668 c -0.9375,0 -4.3125,0 -3.5625,0.75 0.75,0.75 1.125,1.125 2.0625,1.875 0.9375,0.75 0.9375,1.5 1.6875,0.5625 0.75,-0.9375 0.9375,-1.125 0.75,-1.6875 -0.1875,-0.5625 -0.9375,-1.5 -0.9375,-1.5 z m 4.80664,0.4394 c -0.43396,-0.029 -1.08008,0.3809 -1.43164,0.4981 -0.5625,0.1875 -0.75,1.6875 -0.5625,2.4375 0.1875,0.75 -0.75,1.3125 -1.5,1.6875 -0.75,0.375 -0.5625,0.75 0,1.875 0.5625,1.125 3,3 3,3 1.3125,-0.9375 0.5625,-2.4375 0.9375,-3 0.375,-0.5625 0.75,-0.375 0.75,-1.5 0,-1.125 -0.75,-0.5625 -1.6875,-1.3125 -0.9375,-0.75 0.9375,-1.6875 0.9375,-3 0,-0.4922 -0.18299,-0.6676 -0.44336,-0.6856 z m 133.785154,0.08 c -0.45678,0.015 -0.75586,0.153 -0.75586,0.5508 0,1.0606 -0.53136,3.1816 0.5293,4.2422 1.06066,1.0607 3.18359,2.1201 3.18359,1.5898 0,-0.5303 -1.59087,-2.3861 -1.06054,-3.1816 0.53033,-0.7955 1.59076,-0.5303 2.12109,-1.0606 0.53033,-0.5304 -1.06055,-1.8555 -1.06055,-1.8555 -0.99437,0 -2.1957,-0.3111 -2.95703,-0.2851 z m -151.154294,2.293 c -0.375,0.375 -1.125,3.5625 -0.375,4.125 0.75,0.5625 1.5,-0.1875 1.875,-0.9375 0.375,-0.75 1.3125,-1.5 0.375,-2.25 -0.9375,-0.75 -1.875,-0.9375 -1.875,-0.9375 z m 187.255864,1.9687 c 0,0 -2.9166,1.0609 -2.1211,2.3867 0.79549,1.3258 1.32525,1.3252 0.79492,1.8555 -0.53033,0.5304 -1.06066,1.5922 0,1.8574 1.06066,0.2652 1.06044,1.0611 2.1211,1.3262 1.06066,0.2652 2.91705,0.5303 2.38672,-1.0606 -0.53033,-1.591 -1.32561,-2.1224 -2.1211,-2.9179 -0.7955,-0.7955 -0.26562,-1.06 -0.26562,-1.8555 0,-0.7955 -0.79492,-1.5918 -0.79492,-1.5918 z m -183.318364,2.3438 c -0.75,0 -2.4375,1.3125 -2.4375,2.0625 0,0.75 -0.375,2.4375 1.5,1.875 1.875,-0.5625 2.0625,0.1875 2.4375,-1.125 0.375,-1.3125 -1.5,-2.8125 -1.5,-2.8125 z m 85.937504,0.062 c -1.125,1.125 -1.3125,1.875 -2.25,2.25 -0.9375,0.375 -2.0625,0.1875 -2.0625,1.3125 0,1.125 0.1875,2.4375 0.1875,3.5625 0,1.125 3,2.625 3.375,1.6875 0.375,-0.9375 0.75,-2.625 0.9375,-3.75 0.1875,-1.125 1.5,-2.0625 1.125,-3.375 -0.375,-1.3125 -1.3125,-1.6875 -1.3125,-1.6875 z m 3.50195,2.1211 c -0.11536,0.017 -0.22075,0.059 -0.31445,0.1289 -0.75,0.5625 -1.5,0 -1.5,1.125 0,1.125 0,3 1.125,3.375 1.125,0.375 2.0625,0.375 1.875,1.3125 -0.1875,0.9375 -1.125,2.4375 -0.5625,2.4375 0.5625,0 0.9375,-1.5 1.5,-1.875 0.5625,-0.375 1.3125,-0.1875 1.6875,-1.3125 0.375,-1.125 0.9375,-1.6875 0.5625,-2.4375 -0.375,-0.75 -1.125,-1.3125 -1.125,-1.3125 -1.14844,-0.4922 -2.44055,-1.5594 -3.24805,-1.4414 z m 72.40039,1.041 c -0.7955,0 -1.061,1.5921 -1.32617,2.9179 -0.26516,1.3258 0.26701,5.3027 1.0625,6.3633 0.7955,1.0607 1.85501,-0.2649 1.58984,-2.1211 -0.26516,-1.8561 1.06158,-1.8562 0.53125,-3.4472 -0.53033,-1.591 -1.85742,-3.7129 -1.85742,-3.7129 z m -177.873048,1.33 c -1.030509,0.1385 -0.662106,2.25 -1.154296,3.0704 -0.5625,0.9375 -1.125,1.125 -1.5,1.3125 -0.375,0.1875 0,1.125 0,2.4375 0,1.3125 -1.6875,4.125 -2.8125,5.25 -1.125,1.125 -2.0625,2.0625 -2.8125,2.0625 -0.75,0 -1.125,-0.9375 -2.4375,-0.75 -1.3125,0.1875 0.1875,6 0.1875,7.5 0,1.5 -0.9375,0.9375 -1.6875,3 -0.75,2.0625 0.9375,3.1875 0.9375,3.1875 0,0 -2.0625,0 -3,0.5625 -0.9375,0.5625 -0.375,1.3125 -0.5625,2.0625 -0.1875,0.75 -0.75,0.9375 -0.375,2.625 0.375,1.6875 0.375,1.5 0,1.875 -0.375,0.375 -0.75,3.375 0.1875,4.5 0.9375,1.125 1.125,2.0625 1.6875,4.6875 0.5625,2.625 1.3125,1.6875 2.0625,1.3125 0.75,-0.375 0.5625,0.9375 1.6875,1.6875 1.125,0.75 2.4375,-0.1875 3.1875,-1.5 0.75,-1.3125 1.6875,-1.3125 1.6875,-1.875 0,-0.5625 -1.125,-0.75 -1.125,-2.4375 0,-1.6875 0.5625,-2.625 1.6875,-3.9375 1.125,-1.3125 1.125,-0.5625 1.125,-1.125 0,-0.5625 -1.3125,-1.3125 -2.0625,-2.625 -0.75,-1.3125 -0.375,-4.125 -0.1875,-5.625 0.1875,-1.5 0.75,0.1875 0.9375,1.3125 0.1875,1.125 0.9375,2.625 1.125,3.75 0.1875,1.125 0.9375,0.75 1.875,0.9375 0.9375,0.1875 -0.75,3.375 -0.5625,4.125 0.1875,0.75 2.4375,1.6875 3.1875,1.875 0.75,0.1875 0,-2.25 0.75,-3.1875 0.75,-0.9375 1.3125,1.125 0.75,3 -0.5625,1.875 -0.5625,2.8125 0.1875,3 0.75,0.1875 1.3125,-0.9375 2.0625,-1.5 0.75,-0.5625 0.5625,-1.6875 0.375,-2.8125 -0.1875,-1.125 0.375,-1.125 0.5625,-1.6875 0.1875,-0.5625 0.375,-3.5625 0.1875,-5.0625 -0.1875,-1.5 0.375,-0.5625 0.9375,-0.75 0.5625,-0.1875 -0.375,-3 -0.5625,-3.75 -0.1875,-0.75 -0.75,-0.9375 -1.3125,-1.125 -0.5625,-0.1875 -1.5,-1.3125 -1.5,-2.625 0,-1.3125 -0.1875,-5.4375 -0.1875,-6 0,-0.5625 0.75,0.1875 1.3125,-0.1875 0.5625,-0.375 0,-1.5 -0.9375,-3.1875 -0.9375,-1.6875 -0.9375,0 -1.875,-0.5625 -0.9375,-0.5625 0,-1.125 0.1875,-2.4375 0.1875,-1.3125 -0.9375,-2.25 -1.6875,-2.25 -0.75,0 -0.5625,-0.9375 -0.1875,-1.3125 0.375,-0.375 0.9375,-1.5 0.75,-2.4375 -0.1875,-0.9375 -0.5625,-3.9375 -0.5625,-4.3125 -0.21094,-0.07 -0.385983,-0.09 -0.533204,-0.07 z m 162.759768,0.2618 c -0.78438,0 -0.3089,1.6612 -0.76758,2.5254 -0.9368,1.765 -2.41128,3.5666 -2.94531,4.6347 -0.34097,0.6819 -1.3091,0.6481 -1.61524,2.3321 -0.40814,2.2448 -0.58262,4.7119 0.0234,5.621 1.06061,1.5909 1.85743,0.5313 1.85742,0.5313 0,0 1.59019,-2.3871 2.91602,-3.7129 1.32582,-1.3258 4.50736,-2.6518 4.24219,-3.4473 -0.26516,-0.7955 2.12208,-3.4462 1.59179,-3.9765 -0.37628,-0.3763 -0.36113,-2.7539 -3.0039,-2.6231 -0.81074,0.04 -1.60558,-1.8847 -2.29883,-1.8847 z m -50.13867,1.0156 c -0.26367,0.014 -0.50195,0.1367 -0.71289,0.418 -0.5625,0.75 -1.5,2.25 -0.9375,2.8125 0.5625,0.5625 1.3125,1.875 2.25,0.1875 0.9375,-1.6875 0.9375,-2.8125 0.9375,-2.8125 -0.58594,-0.3516 -1.09766,-0.6295 -1.53711,-0.6055 z m -82.179691,0.5742 c 0,0 -1.283203,2.0313 -1.658203,2.2188 -0.375,0.1875 -2.0625,1.5 -1.3125,2.625 0.75,1.125 1.3125,2.4375 1.125,3.75 -0.1875,1.3125 0.375,4.5 1.125,4.3125 0.75,-0.1875 2.25,-1.125 2.0625,-2.625 -0.1875,-1.5 -0.9375,-2.625 0,-3.75 0.9375,-1.125 2.625,-3.1875 1.875,-3.5625 -0.75,-0.375 -2.4375,-0.1875 -2.4375,-1.125 0,-0.9375 -0.779297,-1.8438 -0.779297,-1.8438 z m 174.609371,3.0606 c -0.13103,-0.014 -0.2639,0.024 -0.39648,0.123 -1.06066,0.7955 -0.53023,2.12 -1.06055,2.6504 -0.53034,0.5303 -1.06008,2.122 -0.79492,2.6523 0.26517,0.5304 1.85582,4.5078 3.18164,4.5078 1.32583,1e-4 2.65235,-0.265 2.65234,-1.0605 0,-0.7955 -2.38671,-3.7129 -2.38671,-3.7129 l 0.79492,-1.3262 c -0.23201,-1.16 -1.07304,-3.7399 -1.99024,-3.8339 z m -21.60937,3.3046 c -1.06066,0.7955 -2.12121,1.3249 -1.06055,3.9766 1.06066,2.6516 1.32653,6.3641 2.65235,7.9551 1.32583,1.591 3.97817,4.243 2.65234,1.3262 -1.32582,-2.9169 1.1e-4,-7.6898 -1.06055,-9.0157 -1.0605,-1.3258 -1.06249,-2.3867 -1.0625,-2.3867 z m -201.283204,1.0411 c -0.375,0 -1.5,0.375 -1.125,1.6875 0.375,1.3125 0.375,1.5 -0.1875,2.4375 -0.5625,0.9375 -1.6875,3 -1.6875,3.9375 0,0.9375 -0.5625,3.375 0.9375,2.625 1.5,-0.75 0.1875,-2.8125 0.75,-4.125 0.5625,-1.3125 2.625,-1.875 2.4375,-3.1875 -0.1875,-1.3125 -1.125,-3.375 -1.125,-3.375 z m 124.875004,0.875 c -0.75,0.1875 -0.1875,0.9375 0.1875,1.6875 0.375,0.75 -0.5625,2.25 -0.5625,3 0,0.75 1.3125,0.9375 1.6875,1.125 0.375,0.1875 0.5625,2.4375 0.1875,3.375 -0.375,0.9375 -0.9375,1.5 -0.5625,2.25 0.375,0.75 1.3125,1.3125 2.4375,1.6875 0.75,-1.875 0,-2.25 0.1875,-3 0.1875,-0.75 1.125,-0.9375 1.6875,-1.5 0.5625,-0.5625 -1.3125,-1.5 -1.875,-2.4375 -0.5625,-0.9375 0.375,-1.3125 0.375,-2.625 0,-1.3125 -1.125,-1.125 -2.0625,-1.6875 -0.9375,-0.5625 -0.9375,-2.0625 -1.6875,-1.875 z m 10.5,0.375 c -1.5,0.75 -1.875,1.3125 -2.8125,1.875 -0.9375,0.5625 -2.25,2.625 -0.9375,2.4375 1.3125,-0.1875 1.125,-1.5 2.25,-1.125 1.125,0.375 1.6875,1.5 1.875,0.1875 0.1875,-1.3125 -0.375,-3.375 -0.375,-3.375 z m -130.312504,1 c -1.125,-0.1875 -2.25,1.6875 -2.8125,2.0625 -0.5625,0.375 -1.5,1.125 -1.875,1.875 -0.375,0.75 -0.1875,4.5 0.5625,4.875 0.75,0.375 1.5,0.1875 1.5,-0.5625 0,-0.75 0.375,-3.75 0.75,-3.75 0.375,0 0,1.5 0,1.875 0,0.375 0.5625,1.875 0.5625,1.875 0.5625,0.5625 1.5,0.75 1.5,0.1875 0,-0.5625 -0.75,-1.875 -0.375,-3.375 0.375,-1.5 1.3125,-4.875 0.1875,-5.0625 z m 205.501954,2.5429 c -0.53033,0 -1.85639,-1e-4 -2.38672,1.0606 -0.53033,1.0607 0.52987,2.1215 -0.26563,2.3867 -0.7955,0.2651 -2.12062,0 -1.85546,1.3242 0.26517,1.3258 2.38672,1.8564 2.38672,2.3867 0,0.5303 0.79629,3.1832 1.59179,2.918 0.79549,-0.2652 2.91554,-3.447 2.65039,-5.5684 -0.26516,-2.1213 0.53137,-3.4482 -0.52929,-3.9785 -1.06066,-0.5293 -1.5918,-0.5293 -1.5918,-0.5293 z m -67.87695,2.8321 c -0.5625,0.5625 -2.0625,1.125 -1.6875,2.0625 0.375,0.9375 0.375,3 1.3125,3.375 0.9375,0.375 3,0.75 2.4375,-0.9375 -0.5625,-1.6875 -2.0625,-4.5 -2.0625,-4.5 z m -23.25196,1.2226 c -0.10877,0.014 -0.23242,0.043 -0.37304,0.09 -1.125,0.375 -1.6875,1.125 -0.5625,1.6875 1.125,0.5625 2.25,2.0625 2.25,2.8125 0,0.75 -0.375,3.9375 -1.3125,3.9375 -0.9375,0 -1.6875,-0.1875 -2.0625,0.375 -0.375,0.5625 0,2.4375 0,3.75 0,1.3125 -2.8125,2.8125 -1.5,3.375 1.3125,0.5625 2.4375,1.5 2.8125,0.1875 0.375,-1.3125 0.375,-2.0625 1.6875,-2.4375 1.3125,-0.375 3.375,0 3.75,0.1875 0.375,0.1875 0.1875,1.125 -0.75,1.125 -0.9375,0 -2.25,0.1875 -2.4375,0.9375 -0.1875,0.75 -0.1875,1.3125 0.75,1.875 0.9375,0.5625 0.9375,2.25 0.5625,3.1875 -0.375,0.9375 -0.9375,0.75 -0.9375,1.875 0,1.125 0.375,4.125 0.9375,3.75 0.5625,-0.375 1.125,-1.3125 1.875,-1.6875 0.75,-0.375 0.9375,-2.0625 0.9375,-2.625 0,-0.5625 -0.75,-2.625 -0.75,-2.625 0,0 3.75,0 4.125,-0.75 0.375,-0.75 0.1875,-2.25 0.75,-3.5625 0.5625,-1.3125 2.8125,-3.1875 2.4375,-3.75 -0.375,-0.5625 -3,-1.3125 -3.5625,-1.6875 -0.5625,-0.375 0.5625,-2.625 0,-2.625 -0.5625,0 -1.875,1.125 -2.0625,1.5 -0.1875,0.375 -0.75,1.3125 -1.5,0.75 -0.75,-0.5625 -0.375,-1.5 0.5625,-1.875 0.9375,-0.375 2.0625,-0.5625 1.875,-1.125 -0.1875,-0.5625 -0.5625,-0.9375 -1.5,-1.5 -0.9375,-0.5625 -2.25,-3 -2.25,-3 -0.375,-0.1875 -1.875,0.1875 -2.4375,-0.75 -0.49219,-0.8204 -0.55312,-1.4974 -1.31446,-1.4024 z m 56.32617,0.8828 c -0.66292,0.033 -1.25976,0.2316 -1.25976,0.8946 0,1.3258 -4.7e-4,2.6533 -0.26563,3.1836 -0.26517,0.5304 -1.32571,1.3251 -1.06054,1.8554 0.26516,0.5303 1.85742,2.1212 1.85742,1.0606 0,-1.0607 -0.53091,-2.9166 0.79492,-3.1817 1.32582,-0.2652 2.38717,0.7947 2.65234,-0.5312 0.26516,-1.3258 -1.06054,-3.1817 -1.06054,-3.1817 -0.26516,0 -0.9953,-0.1322 -1.65821,-0.1 z m -60.44921,1.2696 c -0.5625,1.6875 -0.375,3.375 -0.75,3.5625 -0.375,0.1875 -1.3125,0.5625 -0.5625,1.3125 0.75,0.75 2.4375,1.125 2.625,-0.1875 0.1875,-1.3125 0.1875,-4.125 -1.3125,-4.6875 z m -139.9043012,1.9687 c -0.5303301,0.2651 -1.45898442,0.2655 -1.45898442,1.3262 0,1.0606 -0.1318925,2.518 0.3984375,1.7226 0.53033002,-0.7955 0.53021682,-1.7238 1.06054692,-1.3261 0.53033,0.3978 0.9281993,1.3267 1.1933593,0.5312 0.26467,-0.7955 0.5288319,-1.592 0.2636719,-1.7246 -0.26517,-0.1326 -1.4570312,-0.5293 -1.4570312,-0.5293 z m 206.1582012,0.834 c -0.41483,0 -0.89947,0.1376 -1.49609,0.5351 -1.59099,1.0609 -1.59077,2.917 -2.1211,3.4473 -0.53033,0.5304 -1.85593,4.2432 -2.12109,4.7735 -0.26517,0.5303 -0.79503,1.3255 0.26563,2.121 1.06066,0.7955 1.85546,3.1817 1.85546,3.1817 0,0 -0.53033,1.8563 0,2.3867 0.53033,0.5303 1.85547,2.1211 1.85547,2.1211 0.53033,0.2652 2.12305,1.3262 2.12305,1.3262 0,0 0.52884,-1.0608 0.26367,-2.3867 -0.26467,-1.3258 -0.52883,-2.6514 -0.26367,-3.1817 0.26517,-0.5304 1.59076,-0.5308 2.12109,-0.2656 0.53033,0.2652 1.59121,-4e-4 2.38672,-0.2656 0.79549,-0.2651 2.1196,-0.2646 2.38477,-0.795 0.26516,-0.5303 0.79652,-5.0384 -0.5293,-6.8945 -1.08985,-1.5258 -2.38765,-0.7943 -2.91797,-2.6504 -0.53034,-1.8562 -1.32559,-2.6527 -2.12109,-2.918 -0.49718,-0.1657 -0.99415,-0.5351 -1.68555,-0.5351 z M 3.6953125,2728.263 c -0.53034,0.2652 -1.4587519,0.3984 -1.3261719,1.459 0.13259,1.0607 0.9284219,1.0595 1.3261719,1.5898 0.39774,0.5304 2.3860312,2.1232 1.9882813,1.0625 -0.39775,-1.0607 -0.7953869,-1.9897 -1.0605469,-2.7852 -0.26517,-0.7955 -0.9277344,-1.3261 -0.9277344,-1.3261 z m 135.1582075,0.2422 c -0.375,0 -1.6875,2.25 -0.9375,2.625 0.75,0.375 0.1875,3.1875 1.125,3 0.9375,-0.1875 3.75,0 2.625,-1.3125 -1.125,-1.3125 -1.6875,-2.8125 -1.6875,-3.375 0,-0.5625 -1.125,-0.9375 -1.125,-0.9375 z m 60.34765,6.498 c -0.87007,0 -1.51596,0.5958 -1.71484,1.7891 -0.26516,1.591 0.26562,7.6894 0.26562,7.6894 1.85615,0.2652 3.18119,0 2.91602,-1.3242 -0.26516,-1.3259 -2.12121,-4.5087 -1.06055,-5.0391 1.06066,-0.5303 1.85708,-2.3857 0.53125,-2.916 -0.33145,-0.1322 -0.64747,-0.1992 -0.9375,-0.1992 z m 19.49805,0.1992 c -1.06066,0 -1.05997,1.0591 -1.85547,1.3242 -0.79549,0.2652 -1.8565,3e-4 -1.32617,1.3262 0.53033,1.3258 1.59076,3.1817 2.12109,3.1817 0.53033,0 9.2e-4,-1.0594 0.53125,-2.6504 0.5303,-1.591 0.5293,-3.1817 0.5293,-3.1817 z m -85.0957,0.8028 c -0.1875,0.5625 -1.125,2.0625 -1.3125,2.625 -0.1875,0.5625 -1.5,2.625 -0.75,2.8125 0.75,0.1875 2.4375,0 2.8125,-0.75 0.375,-0.75 1.3125,-1.3125 1.125,-2.4375 -0.1875,-1.125 -1.875,-2.25 -1.875,-2.25 z m 6.5625,0.1875 c -1.3125,1.125 -3.375,1.125 -3.375,2.4375 0,1.3125 0.5625,2.25 -0.375,3 -0.9375,0.75 -2.25,0.375 -2.625,1.6875 -0.375,1.3125 -0.1875,1.6875 -1.5,2.4375 -1.3125,0.75 -2.4375,2.25 -1.875,3 0.5625,0.75 1.5,2.625 2.25,2.0625 0.75,-0.5625 0.75,-2.0625 1.875,-3.375 1.125,-1.3125 0,-2.625 1.125,-3.1875 1.125,-0.5625 1.6875,0 3,0 1.3125,0 3.1875,-0.5625 2.8125,-2.4375 -0.375,-1.875 -1.3125,-1.6875 -0.5625,-2.8125 0.75,-1.125 -0.75,-2.8125 -0.75,-2.8125 z m 51.2207,3.5175 c -0.7955,0 -1.5903,1.0605 -1.85547,2.1211 -0.26516,1.0607 -0.26551,2.387 -1.32617,3.7129 -1.06066,1.3258 -1.59145,3.1806 -0.26563,3.711 1.32583,0.5303 3.18313,9e-4 2.91797,0.5312 -0.26517,0.5303 -2.65107,1.5908 -0.79492,2.1211 1.85616,0.5303 1.59019,-0.5312 2.91602,-0.5312 1.32582,0 3.7114,0.5303 3.97656,0 0.26517,-0.5303 -0.79435,-1.8555 -1.58985,-2.9161 -0.79549,-1.0607 -1.06158,-0.7952 -0.53125,-2.1211 0.53033,-1.3258 -1.32617,-4.2421 -1.32617,-4.2421 -1.59098,-1.0607 -1.3256,-2.3868 -2.12109,-2.3868 z m -139.408204,0.17 c -0.375,0.1875 -1.875,2.25 -1.875,3.1875 0,0.9375 -0.5625,3.1875 0.1875,2.8125 0.75,-0.375 1.125,-2.0625 1.6875,-2.625 0.5625,-0.5625 0,-3.375 0,-3.375 z m 161.683594,1.9511 c -1.06066,0 -2.65338,1.0596 -2.12305,1.5899 0.53032,0.5304 1.32756,1.062 2.12305,0.7969 0.7955,-0.2652 1.06055,-1.5918 1.06055,-1.5918 z m -67.87109,3.7364 c -1.125,0.5625 -2.0625,1.5 -1.5,2.0625 0.5625,0.5625 1.6875,1.5 1.875,0.5625 0.1875,-0.9375 1.3125,-2.4375 -0.375,-2.625 z m -9,2.8125 c -0.375,0.1875 -1.5,1.3125 -1.125,2.25 0.375,0.9375 1.125,2.0625 1.5,1.5 0.375,-0.5625 -0.375,-3.75 -0.375,-3.75 z m 18.1621,1.6269 c -0.92284,0.026 -1.6621,0.3418 -1.6621,1.1856 0,1.125 0.375,1.5 -1.125,2.25 -1.5,0.75 -3,0.9375 -3,0.9375 0,0 -0.5625,1.6875 -0.75,2.625 -0.1875,0.9375 1.125,2.625 1.875,1.3125 0.75,-1.3125 1.3125,-0.9375 2.8125,-1.6875 1.5,-0.75 3.9375,-0.375 3.75,-1.6875 -0.1875,-1.3125 -0.5625,-3 -0.375,-3.75 0.1875,-0.75 -0.5625,-1.125 -0.5625,-1.125 -0.32813,-0.047 -0.65528,-0.071 -0.9629,-0.061 z m -9.9746,0.8731 c -0.5625,0 -2.4375,0.5625 -2.625,1.3125 -0.1875,0.75 -0.5625,1.125 -1.125,1.5 -0.5625,0.375 -1.6875,0.75 -0.9375,1.125 0.75,0.375 1.3125,1.3125 2.4375,0.75 1.125,-0.5625 2.625,-0.75 1.875,-1.875 -0.75,-1.125 1.125,-1.6875 0.375,-2.8125 z m -17.05469,1.6464 c 0,0 -1.13281,0.6036 -1.50781,1.7286 -0.375,1.125 -1.875,2.8125 -0.75,3.375 1.125,0.5625 2.25,1.5 2.25,2.4375 0,0.9375 0,2.0625 -1.3125,1.875 -1.3125,-0.1875 -1.3125,-0.75 -1.5,-1.6875 -0.1875,-0.9375 -0.5625,-1.875 -1.125,-1.5 -0.5625,0.375 -1.6875,2.8125 -0.9375,4.125 0.75,1.3125 1.875,3 1.125,4.125 -0.75,1.125 -0.75,0.9375 -1.3125,1.6875 -0.5625,0.75 -0.5625,2.0625 -0.9375,2.25 -0.375,0.1875 -0.9375,0.9375 0.1875,0.9375 1.125,0 2.8125,-0.1875 2.8125,0.75 0,0.9375 -0.375,3.5625 -0.375,3.5625 l 0.75,0.75 c 0,0 1.5,-1.5 2.0625,-0.9375 0.5625,0.5625 1.6875,1.3125 0.5625,1.875 -1.125,0.5625 -1.875,0.75 -1.125,1.3125 0.75,0.5625 3.75,0.5625 3.75,-0.1875 0,-0.75 -0.75,-1.5 0,-2.25 0.75,-0.75 0.9375,-0.5625 0.5625,-1.6875 -0.375,-1.125 -0.9375,-1.5 0,-2.4375 0.9375,-0.9375 -0.375,-1.5 0.9375,-2.625 1.3125,-1.125 4.3125,-1.6875 3.75,-2.4375 -0.5625,-0.75 -1.125,-1.3125 -0.5625,-3.5625 0.5625,-2.25 0.9375,-5.625 0,-6 -0.9375,-0.375 -1.5,0.375 -1.6875,-0.9375 -0.1875,-1.3125 0,-2.625 -0.5625,-2.625 -0.5625,0 -2.4375,-1.875 -2.4375,-0.9375 0,0.9375 0.9375,1.5 1.125,2.4375 0.1875,0.9375 -0.75,1.6875 -0.9375,2.625 -0.1875,0.9375 0.75,1.875 0.75,3 0,1.125 -0.375,2.4375 -0.9375,3.5625 -0.5625,1.125 -1.3125,1.875 -1.5,0.75 -0.1875,-1.125 0.1875,-2.8125 0.375,-3.375 0.1875,-0.5625 0.9375,-0.375 0.375,-2.0625 -0.5625,-1.6875 -0.9375,-1.5 -0.5625,-2.8125 0.375,-1.3125 0.1875,-2.625 0.1875,-3.1875 0,-0.5625 -1.49219,-1.9161 -1.49219,-1.9161 z m 7.30078,0.2188 c -0.0736,-0.014 -0.13669,-0.014 -0.18359,0.01 -0.375,0.1875 -0.5625,0.9375 0.1875,1.6875 0.75,0.75 1.125,0.9375 1.125,1.875 0,0.9375 -0.375,3 0.75,2.4375 1.125,-0.5625 2.25,-0.375 2.4375,-1.875 0.1875,-1.5 -1.875,-2.8125 -1.875,-2.8125 -0.82031,-0.1641 -1.92615,-1.1902 -2.44141,-1.3184 z m 42.99219,2.9629 c -1.59099,0.2652 -1.5902,0.2656 -2.91602,1.3262 -1.32583,1.0607 -2.65154,2.3867 -1.06055,2.3867 1.59099,0 1.59065,-1.5929 3.18165,-1.0625 1.59098,0.5303 2.12155,0.2662 2.38671,-0.5293 0.26517,-0.7955 -1.59179,-2.1211 -1.59179,-2.1211 z m 20.33008,0.1758 v 0.7968 c -1.32583,-0.5303 -2.12156,-0.7959 -2.38672,-0.2656 -0.26517,0.5303 -1.85605,1.5912 -1.06055,2.3867 0.79549,0.7955 2.38614,2.1218 3.18164,0.2657 0.79549,-1.8562 0.26563,-3.1836 0.26563,-3.1836 z m -12.93555,6.3789 v 0 c -0.1756,-0.012 -0.34073,-0.013 -0.4961,0 -0.93222,0.087 -1.52838,0.734 -2.125,2.7227 -0.79549,2.6516 0.79481,4.241 1.85547,5.832 1.06066,1.591 1.85627,4.2442 3.44727,4.2442 1.59099,0 9.2e-4,-2.122 0.53125,-3.7129 0.5303,-1.591 2.38545,-2.9174 0.5293,-4.7735 -1.85616,-1.8562 -3.18164,-4.2422 -3.18164,-4.2422 -0.19888,-0.035 -0.38495,-0.06 -0.56055,-0.072 z m -80.58985,4.5 c -1.01953,0.035 -1.93359,0.4922 -1.79296,1.0547 0.1875,0.75 0.9375,3.1875 -0.1875,2.625 -1.125,-0.5625 -1.3125,-2.25 -2.0625,-1.3125 -0.75,0.9375 0.375,2.25 0.5625,2.625 0.1875,0.375 1.3125,1.3125 1.3125,2.25 0,0.9375 0.75,3 -0.375,1.6875 -1.125,-1.3125 -1.125,-2.8125 -1.875,-3 -0.750004,-0.1875 -0.937504,0.9375 -0.375,1.875 0.5625,0.9375 1.3125,1.875 0.75,2.4375 -0.5625,0.5625 -0.75,0.9375 -0.9375,-0.375 -0.187504,-1.3125 -1.500004,-3.5625 -1.500004,-3.5625 0,0 -0.49128,1.1061 -0.375,1.6875 0.1875,0.9375 1.125,2.0625 -0.375,2.4375 -1.5,0.375 -1.125,-0.375 -0.9375,-1.875 0.1875,-1.5 0.375,-1.875 -0.1875,-3 -0.5625,-1.125 -1.875,-3 -1.875,-3 -0.75,0.1875 -1.125,3.375 -2.0625,2.8125 -0.9375,-0.5625 -2.4375,-1.3125 -2.4375,-0.75 0,0.5625 0.9375,1.6875 0,2.0625 -0.9375,0.375 -2.0625,0 -1.6875,0.9375 0.375,0.9375 0.5625,1.3125 1.6875,1.3125 1.125,0 3.9375,0.75 4.125,1.6875 0.1875,0.9375 -0.1875,2.8125 0.75,4.3125 0.9375,1.5 2.25,2.625 2.625,2.625 0.375,0 0.9375,-1.125 1.3125,-0.5625 0.375,0.5625 1.125004,1.3125 1.687504,1.875 0.5625,0.5625 0.9375,0.1875 0.75,-0.9375 -0.1875,-1.125 0.75,-2.25 1.3125,-1.875 0.5625,0.375 3,5.0625 3.375,6.375 0.375,1.3125 1.125,3.9375 0.375,4.6875 -0.75,0.75 -1.875,1.5 -0.9375,2.625 0.9375,1.125 0.9375,1.125 1.875,1.125 0.9375,0 2.0625,-0.1875 2.25,0.375 0.1875,0.5625 0.75,2.25 1.3125,1.6875 0.5625,-0.5625 0.75,-1.6875 0.75,-2.8125 0,-1.125 0.5625,-3.1875 1.6875,-3.375 1.125,-0.1875 3.375,1.3125 2.8125,1.875 -0.5625,0.5625 -1.5,0.9375 -1.3125,1.875 0.1875,0.9375 0,1.6875 0,2.4375 0,0.75 -0.75,2.0625 -0.1875,2.25 0.5625,0.1875 1.5,0 1.125,0.5625 -0.375,0.5625 -2.0625,1.5 -2.25,1.875 -0.1875,0.375 0,1.6875 0.375,2.0625 0.375,0.375 0.75,0 1.6875,-0.9375 0.9375,-0.9375 2.25,-1.875 2.4375,-2.4375 0.1875,-0.5625 0.375,-1.875 0.9375,-1.875 0.5625,0 1.5,0.75 1.5,0.75 0,0 0,-0.5625 -0.1875,-2.625 -0.1875,-2.0625 0.375,-2.0625 1.125,-2.4375 0.75,-0.375 2.625,-0.375 2.0625,-1.5 -0.5625,-1.125 -1.6875,-0.9375 -2.625,-2.25 -0.9375,-1.3125 0.375,-2.25 0.5625,-2.8125 0.1875,-0.5625 0,-4.3125 0.1875,-5.4375 0.1875,-1.125 2.8125,-3 2.0625,-3.75 -0.75,-0.75 -1.875,-0.375 -1.5,-1.125 0.375,-0.75 1.3125,-2.4375 1.3125,-3 0,-0.5625 -0.1875,-3.75 -1.5,-3.5625 -1.3125,0.1875 -1.5,2.25 -2.0625,2.25 -0.5625,0 -1.125,-1.3125 -1.875,-0.9375 -0.75,0.375 -1.5,0.1875 -1.5,-1.125 0,-1.3125 -1.5,-2.625 -2.4375,-1.875 -0.9375,0.75 -1.3125,1.6875 -2.8125,0.75 -1.5,-0.9375 -4.125,-5.25 -5.4375,-5.625 -0.32813,-0.094 -0.6797,-0.1292 -1.01954,-0.1172 z m 57.23633,3.9394 c -0.33947,0 -0.63085,0.1387 -0.84179,0.4903 -0.5625,0.9375 -0.1875,2.0625 0.375,2.25 0.5625,0.1875 2.4375,1.5 3.9375,1.875 1.5,0.375 3.1875,2.0625 4.125,2.25 0.9375,0.1875 2.625,0.75 2.25,-0.1875 -0.375,-0.9375 -0.5625,-1.3125 0.1875,-1.875 0.75,-0.5625 -0.1875,-2.25 -0.1875,-2.25 -1.3125,0 -1.875,0.5625 -3.1875,-0.5625 -1.3125,-1.125 -1.125,-1.6875 -2.4375,-1.3125 -1.3125,0.375 -1.125,0.9375 -2.25,0.1875 -0.70313,-0.4688 -1.4049,-0.8653 -1.97071,-0.8653 z m -26.15429,3.3028 c -0.9375,0 -2.4375,0.1875 -2.4375,1.125 0,0.9375 1.125,0.375 1.6875,1.5 0.5625,1.125 1.5,2.0625 1.5,0.9375 0,-1.125 0.5625,-1.6875 0.5625,-2.0625 0,-0.375 0,-1.125 -0.5625,-1.3125 -0.5625,-0.1875 -0.75,-0.1875 -0.75,-0.1875 z m -53.57227,0.5273 c -0.18457,-0.023 -0.302734,0.035 -0.302734,0.2227 0,0.75 -0.9375,3.375 0.375,3.5625 1.3125,0.1875 0.9375,-0.5625 1.6875,-0.5625 0.75,0 0.375,-2.0625 0.375,-2.0625 -0.42188,-0.2813 -1.581056,-1.0902 -2.134766,-1.1602 z m 93.32227,0.035 c -1.125,0.375 -1.6875,0.75 -2.0625,1.6875 -0.375,0.9375 0.375,2.25 0.5625,2.625 0.1875,0.375 1.125,1.5 2.0625,1.125 0.9375,-0.375 -0.1875,-0.75 -0.5625,-1.875 -0.375,-1.125 0.75,-1.3125 0.9375,-1.875 0.1875,-0.5625 -0.9375,-1.6875 -0.9375,-1.6875 z m -17.5625,0.5449 c -0.26074,0.01 -0.48438,0.064 -0.625,0.2051 -0.5625,0.5625 0.75,1.125 -0.375,1.875 -1.125,0.75 -3,0.9375 -1.6875,1.5 1.3125,0.5625 1.6875,-0.1875 3.375,-0.1875 1.6875,0 2.25,0.375 3.5625,0.375 1.3125,0 2.0625,-0.75 1.125,-1.125 -0.9375,-0.375 -3.1875,-2.0625 -3.1875,-2.0625 -0.28125,-0.1407 -1.40528,-0.5981 -2.1875,-0.5801 z m -16.5625,0.2051 c -1.125,0.1875 -3.1875,0.75 -3,1.875 0.1875,1.125 -0.9375,2.25 -1.125,2.625 -0.1875,0.375 -0.375,0.9375 0.5625,1.125 0.9375,0.1875 3,0 2.8125,-1.125 -0.1875,-1.125 -0.1875,-1.5 0.5625,-2.4375 0.75,-0.9375 0.1875,-2.0625 0.1875,-2.0625 z m 22.24218,0.705 c -0.35159,0.047 -0.49218,0.2344 -0.30468,0.6094 0.375,0.75 1.3125,1.125 1.875,1.6875 0.5625,0.5625 1.125,2.4375 1.125,2.4375 0,0 -0.75,1.5 0.1875,1.3125 0.9375,-0.1875 1.5,-0.9375 1.875,-0.9375 0.375,0 1.875,0 2.25,0.1875 0.375,0.1875 2.0625,-0.1875 0.5625,-0.9375 -1.5,-0.75 -2.625,-0.75 -2.8125,-1.5 -0.1875,-0.75 0,-0.9375 -0.9375,-1.5 -0.9375,-0.5625 -2.25,-1.125 -2.25,-1.125 -0.65625,-0.1874 -1.21876,-0.2814 -1.57032,-0.2344 z m -76.867184,1.9219 c -0.375,0 -3.375,0.75 -3.5625,1.3125 -0.1875,0.5625 0.375,1.5 1.125,1.3125 0.75,-0.1875 1.5,-0.1875 1.875,-0.5625 0.375,-0.375 0.5625,-1.6875 0.5625,-2.0625 z m 103.742184,0.9297 c -0.26517,-0.012 -0.42968,0.104 -0.42968,0.4355 0,1.3258 2.91601,2.9161 2.91601,2.9161 0,0 1.5918,1.0607 1.5918,0 0,-1.0606 -0.79688,-2.1211 -0.79688,-2.1211 -0.7955,0 -2.48576,-1.1935 -3.28125,-1.2305 z m -103.035153,1.9062 c -0.12012,-0.023 -0.238331,0.023 -0.332031,0.1641 -0.375,0.5625 -0.9375,2.0625 -2.0625,2.0625 -1.125,0 -2.25,0 -1.6875,1.125 0.5625,1.125 3.1875,1.3125 3.1875,1.3125 0.5625,0.1875 2.25,0.375 2.0625,-0.5625 -0.1875,-0.9375 -0.75,-1.6875 -0.5625,-2.625 0.14062,-0.7032 -0.245119,-1.4065 -0.605469,-1.4766 z m -10.318359,0.2715 c -0.19446,-6e-4 -0.326172,0.1485 -0.326172,0.6407 0,1.3125 1.3125,2.0625 1.6875,1.875 0.375,-0.1875 1.125,0.5625 1.6875,0 0.5625,-0.5625 1.5,-1.125 0.375,-1.6875 -1.125,-0.5628 -2.25,-0.4688 -2.25,-0.4688 -0.35156,0.059 -0.849729,-0.3584 -1.173828,-0.3594 z m 78.908202,2.0762 c -0.19006,0 -0.41406,0.017 -0.67187,0.064 -2.0625,0.375 -6.375,2.8125 -6.375,3.5625 0,0.75 -1.125,2.625 -2.4375,3.9375 -1.3125,1.3125 -3.75,1.875 -3.375,2.8125 0.375,0.9375 1.5,1.6875 3,1.6875 1.5,0 2.25,-0.5625 2.25,-0.5625 1.125,0.1875 3.9375,0.75 4.125,0.375 0.1875,-0.375 1.875,-2.25 2.25,-5.25 0.375,-3 0.1875,-3.75 1.3125,-4.6875 0.9844,-0.8204 1.25229,-1.9265 -0.0781,-1.9395 z m 9.32813,1.5645 c -1.3125,0 -2.8125,0.75 -4.3125,0.375 -1.5,-0.375 -2.625,0.1875 -3.1875,0.1875 -0.5625,0 -1.125,1.3125 -1.3125,2.25 -0.1875,0.9375 0.5625,2.4375 0.5625,3 0,0.5625 -0.75,1.6875 -0.375,2.0625 0.375,0.375 1.3125,1.3125 0.1875,1.3125 -1.125,0 -2.8125,1.5 -2.8125,2.25 0,0.75 -0.9375,2.625 1.125,2.4375 2.0625,-0.1875 1.3125,-1.6875 2.0625,-2.0625 0.75,-0.375 2.0625,-0.75 2.0625,-1.875 0,-1.125 0.375,-1.125 2.25,-2.0625 1.875,-0.9375 2.4375,-1.5 1.875,-2.8125 -0.5625,-1.3125 -1.3125,-2.25 0.1875,-2.4375 1.5,-0.1875 3,-0.375 2.625,-0.9375 -0.375,-0.5625 -0.9375,-1.6875 -0.9375,-1.6875 z m 40.0664,0.4492 c -1.32583,0 -3.44738,2.6509 -2.38672,2.916 1.06066,0.2652 2.12052,0.2656 2.91602,0.2656 0.79549,0 1.85718,-2.9164 -0.5293,-3.1816 z m -61.07812,0.039 c -0.0689,0 -0.12888,0.027 -0.17578,0.074 -0.375,0.375 -0.375,0.9375 -0.1875,1.5 0.1875,0.5625 0.1875,1.6875 -0.375,2.0625 -0.5625,0.375 -1.125,0.75 -0.375,1.125 0.75,0.375 1.5,-1.875 2.625,-1.875 1.125,0 0.9375,-1.5 0.9375,-1.5 -0.98438,-0.4922 -1.96729,-1.4148 -2.44922,-1.3868 z m 48.88086,0.2246 c -1.06066,0.2653 -2.38638,1.858 -1.06055,2.1231 1.32582,0.2652 0.79481,1.0605 1.85547,1.0605 1.06066,0 1.59041,-1.327 0.79492,-1.8574 -0.7955,-0.5303 -1.58984,-1.326 -1.58984,-1.3262 z m -109.119144,0.7872 c -0.375,1.125 -0.5625,2.25 0.375,2.25 0.9375,0 1.6875,0 2.0625,0.1875 0.375,0.1875 1.5,0.9375 1.5,1.5 0,0.5625 -1.3125,0.75 -1.3125,1.3125 0,0.5625 0.1875,0.9375 1.125,1.125 0.9375,0.1875 1.6875,0.9375 2.625,0.75 0.9375,-0.1875 2.0625,-0.375 2.0625,-1.3125 0,-0.9375 -0.75,-2.625 -1.3125,-3.375 -0.5625,-0.75 -0.9375,-2.0625 -1.875,-1.3125 -0.9375,0.75 -0.75,1.3125 -1.5,0.5625 -0.75,-0.75 -0.75,-0.5625 -1.6875,-0.9375 -0.9375,-0.375 -2.0625,-0.75 -2.0625,-0.75 z m 84.587894,0.8574 c -0.43176,-0.023 -0.85352,0.057 -1.27539,0.2676 -1.125,0.5625 -2.0625,0.75 -2.0625,1.6875 0,0.9375 0.5625,2.0625 -0.5625,2.8125 -1.125,0.75 -4.125,2.625 -4.3125,3.9375 -0.1875,1.3125 0.75,2.0625 0.75,3 0,0.9375 -0.1875,1.5 1.3125,1.875 1.5,0.375 3.1875,1.3125 3.75,0 0.5625,-1.3125 2.0625,-4.125 2.25,-3.375 0.1875,0.75 -0.9375,1.6875 0.375,2.0625 1.3125,0.375 5.625,-0.5625 6,-1.6875 0.375,-1.125 1.875,-3.1875 0.9375,-4.5 -0.9375,-1.3125 -1.875,-0.75 -2.625,-1.5 -0.75,-0.75 0,-1.3125 -0.5625,-2.25 -0.5625,-0.9375 -1.6875,-1.5 -1.6875,-1.5 -0.82031,-0.4688 -1.56751,-0.7921 -2.28711,-0.8301 z m -85.925785,3.459 c -0.13738,-0.015 -0.255613,-0.014 -0.345703,0.01 -0.1201,0.026 -0.191406,0.084 -0.191406,0.1778 0,0.375 -0.375,1.3125 0.75,2.0625 1.125,0.75 1.6875,0.9375 1.6875,0.375 0,-0.5625 -0.375,-2.0625 -0.375,-2.0625 -0.52735,-0.3165 -1.113271,-0.5132 -1.525391,-0.5586 z m 11.935547,0.1191 c -0.27246,-0.015 -0.519536,0.1348 -0.660156,0.627 -0.375,1.3125 -0.5625,2.8125 0.5625,2.625 1.125,-0.1875 1.3125,-2.625 1.3125,-2.625 -0.23438,-0.1172 -0.760734,-0.601 -1.214844,-0.627 z m 104.355468,1.1426 c -1.32583,0 -2.38775,1.8559 -1.85742,2.1211 0.53033,0.2651 1.85683,-0.2656 2.65234,-0.2656 0.7955,0 -0.79492,-1.8555 -0.79492,-1.8555 z m 7.42383,2.6504 c -0.7955,0.5303 -1.32572,1.8573 -1.06055,2.9179 0.26516,1.0607 1.32514,2.1212 1.85547,1.0606 0.53033,-1.0607 -0.79492,-3.9785 -0.79492,-3.9785 z m -66.31445,0.3965 c -1.125,-0.1875 -3.75,1.5 -3.75,2.4375 0,0.9375 0.1875,2.25 -0.5625,2.25 -0.75,0 -4.3125,1.5 -4.6875,3 -0.375,1.5 0.375,2.25 0.9375,2.25 0.5625,0 1.5,-0.1875 2.25,0 0.75,0.1875 1.6875,0.75 1.6875,-0.375 0,-1.125 1.5,-2.0625 1.5,-2.0625 0,0 0.1875,1.875 0.75,2.0625 0.5625,0.1875 0.75,-1.875 1.3125,-2.625 0.5625,-0.75 0.9375,-1.6875 1.5,-0.9375 0.5625,0.75 0.1875,1.3125 -0.375,1.875 -0.5625,0.5625 -1.875,0.375 -0.75,1.6875 1.125,1.3125 3.75,1.125 4.5,1.125 0.75,0 3,0.5625 2.8125,-0.9375 -0.1875,-1.5 -0.375,-2.4375 -1.125,-3.9375 -0.75,-1.5 -1.875,-4.5 -1.875,-4.5 -1.6875,0.75 -1.6875,1.125 -2.4375,0.75 -0.75,-0.375 -0.5625,-1.875 -1.6875,-2.0625 z m -53.357426,0.3437 c -0.0908,0.044 -0.126958,0.2188 -0.08008,0.5938 0.1875,1.5 -0.375,1.6875 0.75,2.0625 1.125,0.375 2.25,1.3125 1.875,0.5625 l -0.9375,-1.875 c -0.5625,-0.4219 -1.334952,-1.4756 -1.607422,-1.3438 z m 14.357426,0.5938 c -0.75,0.1875 -2.625004,1.875 -2.250004,2.4375 0.375,0.5625 1.500004,0 2.062504,-0.5625 0.5625,-0.5625 1.5,0.375 1.5,-0.5625 0,-0.9375 -1.3125,-1.3125 -1.3125,-1.3125 z m 46.36914,0.1679 c -0.14685,-0.01 -0.29102,-4e-4 -0.43164,0.02 -1.125,0.1875 -1.6875,0.375 -1.5,1.3125 0.1875,0.9375 1.875,2.625 1.875,3.5625 0,0.9375 0.75,0.75 1.5,1.875 0.75,1.125 1.3125,2.25 2.25,2.4375 0.9375,0.1875 2.0625,-0.375 1.875,-1.3125 -0.1875,-0.9375 0.9375,-1.3125 0.5625,-2.25 -0.375,-0.9375 -2.4375,-3.9375 -2.4375,-3.9375 -1.47656,-0.8204 -2.66541,-1.6401 -3.69336,-1.7071 z m -44.68164,2.0821 c -0.375,0 -0.6563,0.094 -0.75,0.375 -0.1875,0.5625 -0.1875,1.6875 1.125,1.6875 1.3125,0 2.8125,0.1875 2.25,-0.5625 -0.5625,-0.75 -1.3125,-1.3125 -1.3125,-1.3125 -0.46875,-0.093 -0.9375,-0.1875 -1.3125,-0.1875 z m 27.1875,6.625 c -0.75,0.375 -1.6875,2.0625 -1.875,2.4375 -0.1875,0.375 0.9375,1.6875 1.3125,1.6875 0.375,0 0,0.375 0.9375,0.75 0.9375,0.375 1.875,0.1875 1.3125,-1.125 -0.5625,-1.3125 -1.3125,-1.3125 -0.9375,-1.875 0.375,-0.5625 0.75,-0.9375 0.375,-1.125 -0.375,-0.1875 -1.125,-0.75 -1.125,-0.75 z m 88.76953,15.0156 c -0.86179,0.033 -1.59008,0.2314 -1.72266,0.7617 -0.26517,1.0606 -1.06216,2.9174 0.26367,3.7129 1.32582,0.7955 1.32698,1.0615 2.91797,1.5918 1.59099,0.5303 4.24172,2.1205 3.97656,2.916 -0.26517,0.7955 0.53148,3.7129 2.91797,3.7129 0.79549,-0.7955 1.85466,-3.7123 0.26367,-4.5078 -1.59099,-0.7955 -3.71105,-1.8564 -2.65039,-2.3867 1.06066,-0.5303 5.56882,2.3853 5.83399,1.5898 0.26516,-0.7955 1.85523,-3.7109 -0.53125,-3.7109 -2.38649,0 -3.18106,0.5298 -3.97656,-0.2657 -0.79549,-0.7955 0.79514,-2.3862 -1.32618,-2.121 -2.12132,0.2652 -2.12143,-0.7955 -3.44726,-1.0606 -0.66291,-0.1324 -1.65774,-0.2654 -2.51953,-0.2324 z m -4.64063,3.9453 c -1.06066,1.5898 -1.0609,1.8549 -2.38672,1.5898 -1.32583,-0.2652 -0.52918,1.061 -1.58984,1.3262 -1.06066,0.2651 -2.38718,-1.0607 -2.65234,1.0606 -0.26517,2.1214 1.59076,2.1205 2.12109,2.916 0.53033,0.7955 2.12248,1.8564 2.91797,2.3867 0.7955,0.5304 1.32514,1.5907 1.85547,2.1211 0.53033,0.5303 2.38717,3.4484 2.65234,1.8574 0.26516,-1.591 0.79389,-1.0604 1.32422,-2.1211 0.53033,-1.0607 -0.52872,-1.5922 -1.32422,-1.8574 -0.7955,-0.2651 -1.32617,-1.5899 -1.32617,-1.5899 0,0 0.5293,-2.3879 0.5293,-4.2441 0,-1.8561 -1.58985,-3.1816 -1.58985,-3.1816 z m 5.19336,3.8887 c -0.35424,-0.023 -0.65286,0.051 -0.95117,0.3496 -0.7955,0.7955 -1.58984,1.8549 -1.58984,2.6504 0,0.7955 0.52963,2.3867 1.85546,1.3261 1.32583,-1.0607 1.32698,-1.5904 2.91797,-0.7949 1.59099,0.7955 2.91602,1.0602 2.91602,-0.2656 0,-1.3258 -2.65234,-2.916 -2.65234,-2.916 -1.1601,0 -1.90569,-0.3106 -2.4961,-0.3496 z m 3.55664,7.5078 c 0,0 1.32698,1.0614 2.91797,1.5918 1.59099,0.5303 3.71197,1.3263 3.18164,0.2656 -0.53033,-1.0606 -2.38672,-1.8574 -2.38672,-1.8574 z m -4.47461,3.3476 c -0.62975,0.033 -1.09376,0.2332 -1.09375,0.6309 0,0.7955 -1.85592,0.2646 -2.12109,0.7949 -0.26516,0.5304 3.4e-4,1.5907 1.32617,2.1211 1.32583,0.5303 0.2655,-1.5902 1.32617,-1.8555 1.06066,-0.2651 2.12006,0.5293 2.65039,0.5293 0.53033,0 0.79688,-0.2645 0.79688,-0.7949 0,-0.5303 -0.79688,-1.0605 -0.79688,-1.0605 -0.66292,-0.2652 -1.45811,-0.3983 -2.08789,-0.3653 z m -0.5625,5.6719 c -0.53033,0 -2.12109,1.3262 -2.12109,1.3262 0,0 -1.85662,1.0619 -0.26563,1.8574 1.59099,0.7954 4.77263,0.2643 3.18164,-0.5312 -1.59099,-0.7955 -1.32526,-1.0614 -0.79492,-1.5918 0.53033,-0.5303 1e-5,-1.0606 0,-1.0606 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "helsingin_kaupunki",
    d: "m 300.20642,1844.2537 -4.47461,5.5937 -2.14648,2.2051 -5.53711,0.5273 -0.26368,4.2188 h 1.58204 l 0.79101,2.375 -2.37305,2.9004 -5.01171,-0.791 -1.84571,-1.5821 -2.90039,-0.2636 0.52735,-1.8457 2.10937,-1.0567 -0.26367,-4.7461 -4.48242,-0.2637 -4.48242,-4.2187 -5.53711,2.373 -1.32032,4.4825 -2.63672,-3.9551 -3.6914,0.2637 -6.06445,3.4277 -1.58204,2.373 -2.63672,0.5274 -2.11132,-1.8457 -1.99219,1.4765 0.94922,9.4454 1.07226,0.8789 -0.61718,3.1894 c 0.25808,0.2176 0.54814,0.4638 1.02929,0.6563 1.3185,0.5274 2.10927,3.4296 3.16407,4.2207 1.0548,0.7911 4.74603,1.3183 5.27343,1.582 0.5274,0.2637 -1.05463,2.3729 -1.58203,4.2188 -0.5274,1.8459 0.79105,2.3728 0.52735,4.4824 -0.2637,2.1096 0.26354,1.8457 1.31836,1.8457 1.0548,0 1.58194,2e-4 2.37304,-1.8457 0.7911,-1.8459 2.37483,0.2637 3.95703,-0.2637 1.5822,-0.5274 -0.52726,-2.3729 -1.31836,-3.4277 -0.7911,-1.0548 1.58198,-2.9004 2.10938,-3.4278 0.5274,-0.5274 2.10937,-0.2636 2.10937,-0.791 0,-0.5274 1.31845,-2.9022 0.52735,-4.4844 -0.7911,-1.5822 0.79101,-2.9002 0.79101,-4.2187 0,-1.3185 1.05458,-1.3183 2.10938,-1.582 1.0548,-0.2637 1.05457,1.3182 2.10937,2.6367 1.0548,1.3185 0.26376,2.1093 -0.52734,2.6367 -0.7911,0.5274 -2.10943,1.0565 -1.58203,2.375 0.5274,1.3185 3.16392,1.3183 4.48242,2.1094 1.3185,0.7911 2.90039,-2.6367 2.90039,-3.1641 0,-0.5274 2.11113,-0.5293 3.95703,-0.793 1.8459,-0.2637 2.37299,-2.6365 2.90039,-3.955 0.5274,-1.3185 1.84579,-2e-4 1.05469,1.582 -0.7911,1.5822 -3.69149,5.2753 -2.90039,5.8027 0.7911,0.5274 2.37291,-2.1094 3.69141,-1.8457 1.3185,0.2637 0.52711,2.1093 2.63671,2.6367 2.1096,0.5274 2.10941,-1.0546 1.84571,-1.582 -0.2637,-0.5274 -1.31839,-1.8456 -1.05469,-2.373 0.2637,-0.5274 1.58192,0.2635 2.63672,1.582 1.0548,1.3185 2.10929,10e-5 2.90039,-0.791 0.7911,-0.7911 -1.05469,-3.166 -1.05469,-3.166 0,0 2.63666,-0.2635 3.16406,-1.8457 0.5274,-1.5822 -2.63674,-3.6913 -2.37304,-4.7461 0.2637,-1.0548 2.63663,-3.164 3.42773,-4.2188 0.7911,-1.0548 -1.0548,-1.5819 0,-2.373 0.71604,-0.5371 2.23702,-0.7005 3.16992,-0.7559 l -0.22461,-0.4472 0.64454,-1.8907 2.61132,-1.8633 -0.74609,-2.6113 2.60938,-3.3555 z m -1.34766,13.207 c -0.39556,0 -1.44919,0 -1.71289,0.2637 -0.2637,0.2637 0.39555,0.9238 0,1.1875 -0.39555,0.2637 0.39451,1.1855 0.65821,1.1855 0.2637,0 1.05562,-0.1308 1.45117,-0.1308 0.39555,0 1.05471,0.3956 0.79101,-0.2637 -0.2637,-0.6592 -1.1875,-2.2422 -1.1875,-2.2422 z m -2.10937,2.7695 c -0.65925,0.2637 -0.92278,1.0536 -1.58203,1.4492 -0.65925,0.3955 -1.05472,0.2636 -0.79102,1.0547 0.2637,0.7911 0.3964,1.3184 1.1875,0.791 0.7911,-0.5272 1.05367,-0.2625 1.44922,-1.1855 0.39555,-0.9229 -0.26367,-2.1094 -0.26367,-2.1094 z m -19.34375,14.7696 c -0.20212,0.028 -0.36796,0.1679 -0.50781,0.5175 -0.37293,0.9323 -1.86488,1.1185 -0.7461,2.0508 1.11879,0.9323 1.67901,2.9831 2.61133,2.0508 0.93232,-0.9323 0,-1.8634 0,-2.2363 v -2.0508 c -0.5827,-0.1165 -1.02055,-0.379 -1.35742,-0.332 z m -29.72656,0.074 c -0.56814,0 -1.26719,0.2112 -1.54688,0.6308 -0.37293,0.5594 -0.37408,-6e-4 -0.56055,1.3047 -0.18646,1.3052 -0.74482,2.0508 0.1875,2.0508 0.93232,0 0.74621,-0.5589 1.11914,-1.6777 0.37293,-1.1188 1.11926,-1.4922 1.49219,-1.4922 0.37292,0 0.18543,-0.5596 -0.1875,-0.7461 -0.13984,-0.047 -0.31452,-0.07 -0.5039,-0.07 z m 19.60937,0.012 c -0.0881,-0.01 -0.18024,0.012 -0.27344,0.059 -0.74614,0.373 -0.37121,0.9337 -0.74414,1.3066 -0.37293,0.3729 -0.93359,0.9309 -0.93359,1.4903 0,0.5605 1.49139,1.3064 2.05078,0.5605 0.55939,-0.7459 1.67969,-0.1867 1.67969,-0.7461 v -1.1191 c -0.65263,-0.3264 -1.16236,-1.5098 -1.7793,-1.5508 z m -17.20703,0.7734 c -0.18792,0.013 -0.33635,0.1722 -0.40625,0.5918 -0.18646,1.1188 -0.3728,1.8634 0.37305,2.2364 0.74586,0.3729 0.93267,8e-4 1.11914,-0.5586 0.18646,-0.5594 0,-1.6778 0,-1.6778 -0.34963,-0.2331 -0.77274,-0.6138 -1.08594,-0.5918 z m 24.78906,1.8028 c -0.25638,0 -0.58319,0.093 -1.14258,0.2793 -1.11878,0.3729 -2.49123,0.5686 -3.07617,1.1191 -0.58495,0.5505 -1.39741,1.3059 -1.21094,2.2383 0.18646,0.9323 0.93176,2.0508 1.30469,2.0508 0.37292,0 1.86353,-0.373 2.60938,0 0.74586,0.3729 3.17004,1.119 3.54297,1.1191 0.37293,0 0.18785,-0.7471 1.30664,-0.9336 1.11878,-0.1864 2.79664,-0.9319 2.05078,-1.6777 -0.74585,-0.7459 -1.30609,-1.3047 -2.61133,-1.3047 -1.30525,0 -2.04975,0.5582 -1.86328,-0.5606 0.18646,-1.1188 -0.1875,-2.0507 -0.1875,-2.0507 -0.2797,-0.1863 -0.46627,-0.2793 -0.72266,-0.2793 z m -27.99219,2.7031 c -0.93259,0 -1.30652,1.6798 -0.93359,2.0527 0.37293,0.373 0.55951,0.932 0.37305,1.6778 -0.18646,0.7459 0.74621,1.1191 1.11914,1.1191 0.37292,0 0.37316,-0.1873 0.74609,0.5586 0.37293,0.7459 0.74542,1.3058 1.67774,1.4922 0.93232,0.1865 2.61201,-0.3744 1.67968,-1.3067 -0.93232,-0.9324 -2.05147,-2.0507 -1.11914,-2.0507 0.93232,0 1.49024,8e-4 1.49024,-0.5586 0,-0.5594 -1.11719,-2.0508 -1.11719,-2.0508 -0.93232,0 -1.86547,0.5595 -2.61133,0.373 -0.74585,-0.1865 -0.37237,-1.3066 -1.30469,-1.3066 z m 15.28907,0.125 c -0.74586,0 -1.67853,0.3722 -1.11914,0.9316 0.5594,0.5594 1.49231,1.6797 1.86523,1.3067 0.37293,-0.3729 0.93267,-0.5607 1.11914,-0.9336 0.18646,-0.3729 0,-1.3047 0,-1.3047 z m 19.76953,2.6543 v 0 c -0.55065,-0.018 -1.07656,0.019 -1.4961,0.5782 -0.55939,0.7459 0.001,2.0507 0.56055,2.0507 0.55939,0 2.23645,-0.1874 2.60938,-0.1874 0.37292,0 0.93279,0.373 1.49218,0 0.55939,-0.3729 1.67774,-1.8633 1.67774,-1.8633 -1.11879,-0.1865 -3.5432,-0.5606 -4.28906,-0.5606 -0.18647,0 -0.37114,-0.01 -0.55469,-0.019 z m -6.9668,1.498 c -0.14567,-0.014 -0.30963,-0.012 -0.49609,0.012 -1.49172,0.1865 -2.04999,0.1868 -2.60938,1.1191 -0.55939,0.9323 -0.18682,0.9328 -1.11914,1.4922 -0.93233,0.5594 -1.30456,0.7454 -0.93164,1.6777 0.37293,0.9323 -0.18818,1.8653 0.74414,1.8653 0.93232,0 1.30688,-1.4921 2.05274,-1.1192 0.74585,0.373 0.93188,1.3055 1.67773,0.7461 0.74586,-0.5594 -0.18726,-1.4914 0.55859,-2.0508 0.74586,-0.5594 1.30493,0.1865 2.05079,0 0.74586,-0.1865 0.56054,-2.2383 0.56054,-2.2383 -1.30524,-0.4895 -1.46855,-1.4069 -2.48828,-1.5039 z m -10.19141,1.4414 c 10e-6,0 -1.49218,1.1184 -1.49218,1.6778 0,0.5593 0.74621,2.7975 1.11914,1.8652 0.37292,-0.9323 0.37316,-0.9328 0.74609,-1.4922 0.37293,-0.5594 0.18647,-1.1173 0,-1.4902 -0.18646,-0.373 -0.37305,-0.5606 -0.37305,-0.5606 z m 2.42383,2.6719 c -0.93232,0 -1.67773,0.3744 -1.67773,1.3067 0,0.9323 -6.8e-4,1.864 0.93164,1.3046 0.93232,-0.5594 1.11846,-0.5585 2.05078,-0.1855 0.93232,0.3729 1.30581,-1.6799 -1.30469,-2.4258 z m 8.76367,10.0703 c -1.11878,0 -2.05114,10e-5 -3.16992,0.1856 -1.11879,0.1864 -0.93255,0.3734 -0.74609,1.4922 0.18647,1.1187 0.18773,1.8641 0.93359,1.3047 0.74585,-0.5594 1.11743,-1.4904 1.86328,-1.8633 0.74586,-0.373 1.11914,-1.1192 1.11914,-1.1192 z"
  },
  {
    id: "vantaan_ja_keravan_hyvinvointialue",
    d: "m 819.04883,2719.6914 -9.70703,4.2227 0.52734,11.8671 -1.8457,1.5821 0.26367,2.373 -7.11914,-0.791 -0.79102,1.0547 4.21875,5.8008 -4.21875,3.164 -9.23047,0.7911 -11.33789,-16.086 v -3.6914 l -4.92382,1.4063 -7.91016,10.0214 h -1.58203 l -3.69141,4.7461 0.0879,5.0977 1.84571,0.2637 1.31835,8.1758 -1.58203,3.955 v 4.7461 l 1.58203,4.7481 2.63672,1.8457 5.12696,-3.7989 1.99414,-1.4765 2.10937,1.8476 2.63672,-0.5273 1.58203,-2.375 6.06446,-3.4277 3.6914,-0.2637 2.63867,3.9551 1.31836,-4.4825 5.53711,-2.373 4.48242,4.2187 4.48243,0.2637 0.26367,4.7481 -2.10938,1.0547 -0.52734,1.8457 2.90039,0.2636 1.84766,1.5821 5.00976,0.791 2.37305,-2.9004 -0.79102,-2.3731 h -1.58203 l 0.26367,-4.2207 5.53711,-0.5273 2.14649,-2.2051 -4.10352,-8.5762 -5.2207,-1.4921 -2.60938,-5.2207 5.22071,1.1171 1.49218,-2.6093 -2.23828,-1.8653 1.49219,-2.9824 -1.11914,-4.4766 1.49219,-10.0683 2.23633,-1.1192 -1.86329,-3.3554 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "ita-uudenmaan_hyvinvointialue",
    d: "m 975.91602,2633.3477 -2.61133,0.373 -0.0449,3.4668 -2.34766,-0.1543 -2.5,-1.7109 -0.35547,4.8672 1.68164,3.1601 -0.95312,3.1602 -7.83204,2.6113 -3.35546,4.4746 h -4.84961 l -10.44141,-8.2051 -13.42578,1.8653 -2.36719,-7.4629 -7.64844,0.5273 -3.16406,5.2754 -12.1289,1.582 -1.05469,13.4493 -7.91211,5.8007 7.91015,-5.8027 1.05469,-13.4473 -3.90234,-3.2773 -3.91406,4.2871 -0.9336,3.1699 h -3.54101 l -2.79883,2.9844 -3.16797,0.1855 -0.93359,2.0508 -12.11914,-8.9492 -5.78125,2.6113 -7.45899,8.2032 0.26367,5.0214 5.06641,5.8379 3.37891,9.2578 2.92578,2.6797 1.71289,-0.4843 0.39453,0.9218 -3.29492,6.461 -13.18555,4.2187 -0.79102,3.4278 2.63672,6.8574 0.52735,5.625 9.75781,10.5488 0.79101,4.2188 -9.75781,5.2734 -11.07617,2.373 -10.73047,-15.3046 -0.37305,-2.9825 -7.45898,-10.4414 -7.2207,-0.9843 -0.98242,-0.1348 -2.98438,13.0527 0.74609,10.0684 1.86524,3.3554 -2.23828,1.1192 -1.49219,10.0703 1.11914,4.4746 -1.49219,2.9824 2.23828,1.8653 -1.49218,2.6113 -5.22071,-1.1191 2.61133,5.2207 5.22071,1.4921 4.10156,8.5762 4.47461,-5.5937 3.73047,2.2382 -2.61133,3.3555 0.74609,2.6113 -2.60937,1.8653 -0.64649,1.8887 0.22656,0.4472 c 0.44037,-0.026 0.78516,-0.035 0.78516,-0.035 0,0 2.90014,2.1094 5.27344,1.3183 1.42894,-0.4763 3.86025,0.1518 6.10351,-0.5898 1.48254,-0.4901 3.18077,-2.4693 3.39063,-2.5742 0.25002,-0.125 1.09187,-0.4317 2.02148,-0.4317 0.45554,0 2.23799,-1.6088 2.67578,-1.4101 0.29273,0.1329 1.87914,1.1662 1.7754,1.873 -0.0923,0.6291 -1.8724,0.9225 -1.72657,1.2871 1.05486,2.637 2.10914,2.4825 4.21875,2.2188 0.76811,-0.096 0.44117,-1.5591 2.21289,-1.4961 1.13225,0.041 0.18468,1.2276 1.68555,1.5254 0.94555,0.1876 2.22245,0.2699 3.51367,0.2929 1.18263,0.021 1.07238,-1.499 2.04102,-1.541 0.55757,-0.024 0.9648,0.9888 1.54492,1.7305 0.33824,0.4324 0.98078,0.7737 1.09961,0.7617 0.80376,-0.08 0.26033,-1.345 0.94336,-2.2227 1.37968,-1.7728 1.96264,-4.0799 2.16211,-5.0703 0.0603,-0.2993 0.0918,-0.5078 0.0918,-0.5078 -0.7911,-1.0548 -8e-5,-0.5272 0.79102,-2.1094 0.7911,-1.5822 1.05452,0 2.63672,0.5274 1.5822,0.5274 1.84562,-2.6365 2.63672,-5.0098 0.7911,-2.3733 1.31844,-3.955 0.52734,-4.7461 -0.7911,-0.7911 -1.31823,0 -2.63672,0.2637 -1.31851,0.2637 -1.8457,-1.0545 -1.8457,-2.6367 0,-1.5822 1.58189,-0.5273 2.90039,-1.0547 1.3185,-0.5274 1.05458,-1.0566 2.10937,-1.584 1.05481,-0.5274 1.84571,0.2654 1.84571,2.1113 0,1.8459 0.2635,2.1092 1.8457,3.9551 1.5822,1.8459 1.5839,10e-5 2.375,-0.791 0.7911,-0.7911 3e-5,-1.3183 -0.26367,-1.8457 -0.2637,-0.5274 -0.52734,-2.6385 -0.52734,-3.957 0,-1.3185 0.26355,-1.3184 1.31836,-1.0547 1.0548,0.2637 0.26356,2.6386 1.05468,3.166 0.79109,0.5274 1.84469,-2.3748 2.24024,-4.4844 0,0 1.97846,-2.6366 2.50586,-3.6914 0.5274,-1.0548 3.16398,-2.1093 3.6914,-2.6367 0.52739,-0.5274 0.79088,-1.8457 2.10938,-1.582 1.3185,0.2637 1.58192,0.7908 2.63672,2.373 1.0548,1.5822 -1.05469,2.9003 -1.05469,3.6914 0,0.7911 1.79079,0.3749 2.90039,0.791 1.1096,0.4161 0.52734,3.4276 0.52734,4.7461 0,1.3203 -2.63652,0.5292 -4.48242,1.3203 -1.8459,0.7911 -2.90033,2.1094 -3.42773,2.3731 -0.5274,0.2637 -1.84557,-1.0547 -3.16407,-1.3184 -1.3185,-0.2637 -0.79106,1.3182 -0.26367,2.6367 0.5274,1.3185 0.79093,4.2187 1.58203,5.2735 0.7911,1.0548 1.31828,1.5818 2.10938,3.164 0.7911,1.5822 -1.31847,1.582 -0.26367,2.6368 1.0548,1.0548 1.3181,0.2636 3.6914,0.2636 2.3733,0 2.63675,1.3202 2.37305,2.9024 -0.2637,1.5822 1.58384,2.1092 2.90234,3.164 1.3185,1.0548 1.84559,0.5274 2.90039,0.2637 1.0548,-0.2637 1.84551,1.5819 3.69141,2.9004 1.8459,1.3185 1.58192,0.5274 2.63672,0.2637 1.0548,-0.2637 -0.52726,-2.9002 -1.31836,-4.4824 -0.7911,-1.5822 -1.1e-4,-1.0547 1.05469,-1.3184 1.0548,-0.2637 2.90013,-2e-4 5.27343,1.582 2.3733,1.5822 1.31836,-0.5273 1.31836,-0.5273 0,0 -0.5274,-1.582 0,-2.1094 0.5274,-0.5274 0.5274,-1.0565 0,-1.8476 -0.5274,-0.7911 -0.79081,-0.5274 -2.63671,0 -1.8459,0.5274 -3.69133,-0.2637 -4.48243,-0.7911 -0.7911,-0.5274 -2.37299,-2.9003 -2.90039,-3.6914 -0.5274,-0.7911 -0.79086,-3.1639 -2.10937,-3.955 -1.3185,-0.7911 -1.05458,0.7911 -2.10938,0 -1.0548,-0.7911 -3e-5,-1.8456 0.26368,-3.4278 0.26368,-1.5822 0.79095,-2.373 1.31835,-2.6367 0.5274,-0.2637 1.31824,3.4276 2.37305,4.4824 1.0548,1.0548 3.4276,5.537 4.7461,7.1192 1.31848,1.5822 1.31821,0.5273 2.63671,0.2636 1.3185,-0.2637 2.37294,-1.0546 3.42774,-1.3183 1.0548,-0.2637 1.05655,0.2636 1.84765,1.0547 0.7911,0.7911 -0.26367,1.8456 -0.26367,2.9004 10e-6,1.0548 1.31831,2.1112 1.84571,2.9023 0.5274,0.7911 -1.58206,2.9002 -1.31836,4.2187 0.2637,1.3185 2.10917,1.582 3.95507,2.1094 1.8459,0.5274 3.69139,-1.0546 3.95508,-1.582 0.2637,-0.5274 1.84568,-1.5819 2.10938,-2.6367 0.2637,-1.0548 -2.63664,-1.0547 -3.42774,-1.5821 -0.7911,-0.5274 -5e-5,-1.8475 0.52735,-2.6386 0.5274,-0.7911 -1.58192,-1.3184 -2.63672,-1.3184 -1.0548,0 -1.58206,-1.5819 -1.31836,-3.1641 0.2637,-1.5822 3.16403,-1.5819 3.42773,-2.373 0.2637,-0.7911 -2.3729,-1.582 -3.6914,-2.1094 -1.3185,-0.5274 -1.84571,-2.9003 -1.84571,-3.4277 0,-0.5274 0.79102,-1.582 0.79102,-2.1094 0,-0.5274 0.26364,-1.8455 0.52734,-3.164 0.2637,-1.3185 1.05444,0.2635 3.42774,1.0546 2.3733,0.7911 1.58203,-2.1112 1.58203,-3.166 0,-1.0548 8e-5,-5.537 -0.79102,-6.0644 -0.7911,-0.5274 -1.58192,-0.5273 -2.63672,-1.5821 -1.0548,-1.0548 -1.05465,-2.6365 -1.31835,-4.4824 -0.2637,-1.8459 -1.5819,-2.373 -2.9004,-2.9004 -1.3185,-0.5274 -0.7911,-2.6385 0,-3.6933 0.7911,-1.0548 2.63664,1.3202 3.42774,2.375 0.7911,1.0548 2.63663,5.8006 3.42773,7.6465 0.69413,1.6196 3.48627,2.7757 4.19336,3.0488 l 1.80469,-4.2442 v -7.457 l -4.10156,-7.0859 4.10351,7.0859 v 7.457 l -1.80468,4.2461 c 0.0973,0.038 0.28711,0.1133 0.28711,0.1133 v 1.582 c 0,0.7911 0.79093,1.0547 1.58203,1.0547 0.7911,0 2.37293,1.0547 3.42773,1.3184 1.0548,0.2637 0.52737,-0.5273 0.26367,-1.3184 -0.26368,-0.7911 0.26362,-3.955 0.79102,-4.4824 0.5274,-0.5274 1.58399,0.5274 1.58398,0.5274 l -0.26367,5.0097 c 0,0 1.84562,2.1093 2.63672,3.1641 0.7911,1.0548 1.05459,2.9022 1.8457,4.4844 0.79109,1.5822 -0.79099,3.955 -1.05468,4.7461 -0.2637,0.7911 1.05449,0.7909 2.90039,1.3183 1.8459,0.5274 2.10931,-0.7909 2.63671,-1.582 0.5274,-0.7911 1.05455,0.2635 2.37305,1.3183 1.3185,1.0548 1.58189,-0.2636 2.90039,-0.791 1.3185,-0.5274 2.10935,-3.1639 2.37305,-4.2187 0.2637,-1.0548 -0.52726,-5.2753 -1.31836,-6.3301 -0.7911,-1.0548 -3.16403,0.5275 -3.42773,-0.5273 -0.2637,-1.0548 -0.79088,-2.6366 -2.10938,-3.9551 -1.3185,-1.3185 -1.31833,-3.164 -1.58203,-3.9551 -0.2637,-0.7911 -1.84562,-1.3184 -2.63672,-1.3184 -0.7911,0 -1.8457,-1.8456 -1.8457,-2.6367 0,-0.7911 -2.10923,-1.8456 -3.42774,-2.9004 -1.31848,-1.0548 -1.4e-4,-1.8476 1.31836,-1.8476 1.3185,0 2.63658,2.1113 3.95508,2.1113 1.3185,0 0.26359,-2.3749 1.05469,-3.6934 0.7911,-1.3185 0.5274,-1.3182 0,-2.373 -0.5274,-1.0548 -1.58195,0 -2.37305,0 -0.7911,0 -3.16401,-2.6367 -3.69141,-3.1641 -0.5274,-0.5274 6e-5,-3.6913 -0.52734,-4.2187 -0.5274,-0.5274 -2.11116,1.0546 -3.69336,1.582 -1.5822,0.5274 -0.26361,-2.6366 -0.79101,-3.4277 -0.5274,-0.7911 0.79093,-0.791 1.58203,-1.0547 0.7911,-0.2637 0,-2.1093 0,-2.6367 0,-0.5274 0.5274,-1.8476 0,-2.375 -0.5274,-0.5274 -1.58192,-1e-4 -2.63672,0.2636 -1.0548,0.2637 -1.58195,2e-4 -2.37305,-1.0546 -0.7911,-1.0548 -1.05455,-0.791 -2.37305,-1.5821 -1.3185,-0.7911 -1.1e-4,-1.8454 1.05469,-2.1094 1.0548,-0.2635 1.84556,1.3184 3.16406,1.8458 1.3185,0.5274 4.48432,1.3182 5.01172,2.1093 0.5274,0.7911 3.69141,6.33 3.69141,7.3848 0,1.0548 5.00962,6.3281 6.32812,6.8555 1.3185,0.5274 1.5819,-1.8457 2.9004,-2.3731 1.31848,-0.5274 4.21869,6.8573 4.74609,8.4395 0.5274,1.5822 1.84757,0.2636 2.63867,0.2636 0.7911,0 0.52729,1.5819 1.05469,2.9004 0.5274,1.3185 1.84567,-0.2636 2.10937,-0.791 0.2637,-0.5274 2.10938,-10e-5 2.10938,1.0547 0,1.0548 -2.37305,1.582 -2.37305,1.582 0,0 1.84548,4.4823 3.95508,6.3282 2.1096,1.8459 2.90031,1.3183 3.69141,1.0546 0.7911,-0.2637 0.79101,-2.9003 0.79101,-2.9003 0,0 -2.10923,-0.791 -3.42773,-1.5821 -1.3185,-0.7911 1.05463,-0.7908 1.58203,-2.6367 0.5274,-1.8459 0.26367,-1.3183 0.26367,-1.8457 0,-0.5274 -2.63663,-1.3183 -3.42773,-2.1094 -0.7911,-0.7911 -0.79105,-3.6932 -0.52735,-4.748 0.2637,-1.0548 1.8456,1.0545 2.90039,2.6367 1.05481,1.5822 3.69132,1.5839 4.48242,2.375 0.7911,0.7911 0.79088,1.582 2.10938,1.8457 1.3185,0.2637 1.05656,0.5269 1.84766,2.3731 0.7911,1.8458 1.31827,1.0547 2.10937,0.791 0.7911,-0.2637 6e-5,-1.8455 -0.52734,-3.6914 -0.5274,-1.8459 -1.9336,-5.2754 -1.9336,-5.2754 -0.7911,-0.2637 -2e-5,-1.8456 0.26368,-3.1641 0.26368,-1.3185 -1.58393,-2.373 -2.11133,-3.1641 -0.5274,-0.7911 0.52734,-2.3729 0.52734,-3.164 0,-0.7911 -1.05474,-2.373 -0.52734,-2.9004 0.5274,-0.5274 1.32021,0.7906 2.11133,1.3184 0.79109,0.527 1.84564,5.0096 2.37304,5.8007 0.5274,0.7911 1.58195,1.3185 2.37305,0.5274 0.7911,-0.7911 1.31836,0.5273 1.31836,0.5273 0,0 -0.79099,1.0546 -1.05469,2.1094 -0.2637,1.0548 1.31836,1.582 1.31836,1.582 0,0 -1.05472,2.6386 -0.79102,3.9571 0.2637,1.3185 0.52724,2.1092 1.58204,3.4277 1.0548,1.3185 0.52728,2.6366 1.05468,3.9551 0.5274,1.3185 0.79085,1.0546 2.37305,1.8457 1.5822,0.7911 2.10927,2.1093 3.16406,2.9004 1.05481,0.7911 1.05469,-1.0547 1.05469,-1.5821 0,-0.5274 -1.05463,-2.373 -1.58203,-2.6367 -0.5274,-0.2637 -1.05463,-0.791 -1.58203,-1.0547 -0.5274,-0.2637 0.79093,-1.0547 1.58203,-1.0547 0.7911,0 -0.79093,-1.8455 -1.58203,-3.164 -0.7911,-1.3185 1.8457,-2.3731 1.8457,-2.3731 0,0 2.90031,1.0547 3.69141,1.0547 0.7911,0 0.52737,-0.7909 0.26367,-1.582 -0.2637,-0.7911 -0.2637,-1.5839 0,-2.375 0.2637,-0.7911 1.32025,0.2635 1.84766,1.3183 0.52739,1.0548 0.52725,1.8476 1.58203,2.375 1.0548,0.5274 1.05454,2.6368 2.37304,2.6368 1.3185,0 -0.26364,-2.373 -0.52734,-2.9004 -0.2637,-0.5274 0.26367,-2.1113 0.26367,-2.6387 0,-0.5274 -0.52729,-1.8456 -1.05469,-2.9004 -0.5274,-1.0548 0.79094,-2.1093 1.58203,-1.3184 0.79111,0.7913 -0.79112,3.1641 0.26368,3.4278 1.0548,0.2637 2.10929,0.7911 2.90039,0.2637 0.7911,-0.5274 -0.52732,-1.582 -0.79102,-2.1094 -0.2637,-0.5274 0.79093,0.2636 1.58203,0.791 0.79107,0.5274 2.10937,-1.582 2.10937,-2.1094 0,-0.5274 -0.5274,-3.4275 -0.2637,-5.2734 0.2637,-1.8459 -2.90035,-4.746 -2.90035,-6.0645 0,-1.3185 0.52716,-0.791 2.10935,-1.0547 1.5822,-0.2637 -0.79094,-1.5838 -1.31834,-2.6386 -0.5274,-1.0548 0.79101,-1.0545 1.05464,-2.6367 0.089,-0.5365 0.2806,-1.0267 0.4903,-1.4922 l 0.166,-2.084 4.1035,-2.6113 3.7285,-4.6622 -1.1191,-5.2207 2.0507,-1.3046 3.7305,-1.1192 -0.3086,-6.7207 -0.8125,-5.25 -4.2187,-1.8437 -1.0313,1.0312 h -2.375 l -0.5312,-7.125 -5.8125,-7.375 -9.5,-2.625 -1.5625,-1.0625 0.25,-3.1562 -3.15625,-1.8438 -0.53125,-7.125 1.0625,-1.3125 -5.03125,-7.125 0.53125,-4.75 z m 21.09375,99.6191 c -0.5274,0.2637 -1.31836,-0.5275 -1.31836,1.3184 0,1.8459 1.31836,4.7479 1.31836,5.8027 0,1.0548 -1.31848,2.1093 -0.26368,2.6367 1.0548,0.5273 1.84568,0.7909 2.10938,2.1094 0.2637,1.3185 0.26359,2.1094 1.31833,2.1094 1.0548,0 3.164,-0.7911 3.6914,-0.7911 0.5274,0 1.8457,1.8457 2.1094,2.3731 0.2637,0.5274 1.0546,1.582 1.582,1.582 0.5274,0 2.1093,1.3184 2.9004,1.5821 0.7911,0.2637 1.582,-0.791 2.1094,-1.3184 0.5274,-0.5274 0.7911,-2.1093 -0.2637,-2.6367 -1.0548,-0.5274 1e-4,-1.3182 -0.791,-2.6367 -0.7911,-1.3185 -2.373,-2.6368 -2.6367,-1.8457 -0.2637,0.7911 -0.5272,1.8457 -1.582,1.0546 -1.0548,-0.7911 0.5276,-2.9004 -2.1094,-2.6367 -2.637,0.2637 -3.6913,0.7912 -4.4824,-0.791 -0.79116,-1.5822 -1.84573,-2.9003 -1.84573,-3.4277 0,-0.5274 -1.8457,-4.4844 -1.8457,-4.4844 z m -47.53321,2.209 c -0.59334,-0.033 -0.98828,0.1659 -0.98828,0.6933 0,1.0548 -1.1e-4,4.4825 1.05469,4.2188 1.0548,-0.2637 1.84567,-1.5821 2.10937,-1.0547 0.2637,0.5274 -0.52748,3.6914 0.79102,3.9551 1.3185,0.2637 2.63677,1.0549 2.10937,-0.791 -0.5274,-1.8459 -0.26358,-3.6913 -1.05468,-4.7461 -0.7911,-1.0548 -1.84571,-1.5821 -1.84571,-1.5821 -0.7911,-0.3956 -1.58248,-0.6603 -2.17578,-0.6933 z m 41.1836,2.8437 c -0.0963,0.021 -0.17814,0.091 -0.24414,0.2227 -0.5274,1.0548 0.26361,2.1092 0.79101,3.4277 0.5274,1.3185 -0.79101,1.5819 -0.79101,3.1641 0,1.5822 1.05463,2.6367 1.58203,2.6367 0.5274,0 1.31824,0.5275 2.37304,-0.5273 1.0548,-1.0548 1.05659,-1.0546 1.58399,-2.3731 0.5274,-1.3185 -0.52913,-3.164 -2.11133,-3.9551 -1.15384,-0.4615 -2.50939,-2.7399 -3.18359,-2.5957 z m -97.82813,2.4688 c 0,0 -3.3573,0.7447 -2.98437,2.6094 0.37293,1.8646 2.9845,1.8646 3.35742,0.7461 0.37293,-1.1189 -0.37305,-3.3555 -0.37305,-3.3555 z m 61.19336,4.873 c -1.05481,0.5274 -2.63675,1.3183 -2.37305,2.3731 0.2637,1.0548 -0.26375,2.3729 0.52735,3.164 0.7911,0.7911 2.37302,2.1096 2.63672,0.7911 0.2637,-1.3185 -0.79102,-6.3282 -0.79102,-6.3282 z m 43.51172,0.2657 c -0.2637,1.0548 -1.3183,2.1093 -1.8457,2.373 -0.5274,0.2637 -0.5274,1.5819 0,2.373 0.5274,0.7911 1.84567,0.5274 2.10937,-0.5273 0.2637,-1.0548 0.79113,-3.1639 -0.26367,-4.2187 z m -107.83594,0.416 c -0.0807,0 -0.15666,0.018 -0.22656,0.041 -1.11878,0.3729 -0.74449,1.8635 -1.86328,2.6094 -1.11878,0.7458 -1.86464,1.8654 0,2.6113 1.86464,0.7458 2.98301,-0.7461 4.84765,-0.7461 1.86464,0 1.11915,-1.8652 1.11914,-1.8652 -0.3496,-0.6992 -2.66694,-2.7094 -3.87695,-2.6504 z m 84.89258,0.6386 c 0,0 -0.5274,3.1641 0,3.4278 0.5274,0.2637 0.7909,1.8457 1.8457,1.8457 1.0548,0 2.11128,-1e-4 2.63867,0.5273 0.5274,0.5274 2.90061,1e-4 1.05469,-1.0547 -1.84589,-1.0548 -2.90231,-1.0546 -3.16601,-1.8457 -0.2637,-0.7911 -2.37305,-2.9004 -2.37305,-2.9004 z m -45.36328,0.2188 c -0.088,0 -0.17346,0.012 -0.25586,0.045 -1.3185,0.5274 -1.8457,0.5272 -1.8457,1.582 0,1.0548 -0.2637,1.8457 0,2.6368 0.2637,0.7911 3.42773,4.4842 3.42773,5.8027 0,1.3185 1.31844,5.5371 0.52734,5.5371 -0.7911,0 -1.84561,-2.6369 -2.63671,-1.3184 -0.7911,1.3185 -0.26368,4.4825 -0.26368,4.4825 0,0 -1.31838,1.3182 -1.05468,2.1093 0.2637,0.7911 0.52726,2.9004 1.31836,3.1641 0.7911,0.2637 2.37301,-1.3184 2.63671,-0.791 0.2637,0.5274 1.05461,1.0566 1.84571,1.584 0.7911,0.5274 1.58194,0.5274 2.37304,0 0.7911,-0.5274 2.90051,-0.5292 1.84571,-1.8477 -1.0548,-1.3185 -2.3731,-2.1093 -2.10938,-2.6367 0.26369,-0.5274 1.84571,-0.5273 1.84571,-0.5273 0,0 0.26356,2.1094 1.31835,1.8457 1.05481,-0.2637 3.16602,-1.3184 3.16602,-1.3184 0,-0.7911 -2.90234,-2.373 -2.90234,-2.373 0,0 -2.90048,0.7911 -2.10938,0 0.7911,-0.7911 2.37308,-1.3183 2.10938,-2.9004 -0.2637,-1.5823 0.26381,-4.2187 -1.05469,-4.7461 -1.3185,-0.5274 -2.10938,-2.1095 -2.10938,-2.6367 0,-0.5274 1.84582,-2.1113 0.79102,-2.6387 -1.0548,-0.5274 -2.63666,-0.791 -3.16406,-1.0547 -0.49444,-0.2472 -2.37911,-3.97 -3.69922,-4 z m 31.38867,1.625 c -0.26369,0.5274 -1.05477,1.0546 -0.26367,2.1094 0.7911,1.0548 2.10937,1.0565 2.10937,2.9023 0,1.846 0.52726,3.9551 1.31836,4.2188 0.7911,0.2637 1.58192,-0.5274 2.63672,0 1.0548,0.5274 1.84563,-0.2637 2.63672,-0.5274 0.7911,-0.2637 2.37305,1.0548 2.37305,-0.2637 0,-1.3185 1.31861,-3.957 -1.05469,-4.2207 -2.3733,-0.2637 -2.10912,-1.5819 -4.48242,-2.373 -2.3733,-0.7911 -5.27343,-1.8457 -5.27344,-1.8457 z m -79.84375,9.418 c -2.07515,-0.02 -4.40024,0.9586 -4.72656,1.9375 -0.37293,1.1188 0.74609,6.3382 0.74609,7.457 0,1.1188 -1.11902,2.2389 -0.74609,4.1035 0.37293,1.8646 2.6118,4.475 4.10351,5.5938 1.49171,1.1188 3.72875,2.984 4.47461,1.8652 0.74585,-1.1188 1.49231,-2.611 1.86524,-1.8652 0.37292,0.7459 0.37245,2.9824 -1.49219,2.9824 -1.86464,0 -3.72863,0.3734 -4.10156,1.4922 -0.37292,1.1187 2.3e-4,1.4926 0.74609,2.9843 0.74586,1.4917 1.86363,2.6094 2.98242,2.6094 1.11878,0 1.49231,-2.6098 1.86524,-4.1015 0.37292,-1.4917 1.11765,-1.1195 2.60937,-2.2383 1.4917,-1.1188 2.61133,-1.1177 2.61133,-2.6094 0,-1.4917 -1.49219,-3.3574 -1.49219,-3.3574 -0.37293,-1.1188 -2.98313,-5.5943 -5.2207,-7.086 -2.23757,-1.4917 -4.8473,-3.729 -3.72852,-5.2207 1.11879,-1.4917 2.61062,-4.1017 0.37305,-4.4746 -0.2797,-0.047 -0.5727,-0.072 -0.86914,-0.072 z m 72.45899,1.9746 c -1.23609,-0.037 -2.17527,0.4085 -2.37305,1.0019 -0.2637,0.7911 -1.0547,1.8457 -0.79102,2.3731 0.2637,0.5274 1.58217,2.6367 0.26367,2.1093 -1.3185,-0.5274 -2.37287,-1.8456 -3.95507,-2.1093 -1.5822,-0.2637 -2.10929,0.5273 -2.90039,0.791 -0.7911,0.2637 -2.90059,-10e-5 -1.05469,1.0547 1.8459,1.0548 3.6914,0.7909 3.6914,1.3183 0,0.5274 1.31836,2.3731 1.31836,2.3731 0,0 0.52729,-1.8457 1.05469,-1.8457 0.5274,0 2.10938,-0.5275 2.10938,0.5273 0,1.0548 -0.52746,2.9004 0.52734,3.4278 1.0548,0.5274 1.31825,-2.1094 2.37305,-1.8457 1.0548,0.2635 1.8457,10e-5 1.8457,-1.0547 0,-1.0548 -1.58203,-2.373 -1.58203,-2.9004 0,-0.5274 2.10932,-0.7911 2.63672,-0.5274 0.5274,0.2637 8e-5,-0.2635 -0.79102,-1.582 -0.7911,-1.3185 -1.05469,-2.9004 -1.05469,-2.9004 -0.46148,-0.1319 -0.90632,-0.1989 -1.31835,-0.2109 z m -83.34961,12.9765 c -0.92459,-0.059 -0.96678,1.9512 -1.66602,2.6504 -0.74586,0.7459 -1.49184,1.8657 -0.37305,2.6113 1.11878,0.7461 2.23658,2.2379 2.98242,0 0.74586,-2.2372 -0.74609,-5.2226 -0.74609,-5.2226 -0.0699,-0.023 -0.13566,-0.039 -0.19726,-0.039 z m -7.63282,1.1582 c -0.74585,0.3729 -2.6118,1.4921 -4.10351,1.1192 -1.49172,-0.3729 -2.2368,-2e-4 -3.72852,-0.7461 -1.49171,-0.7458 -2.23827,-0.3724 -2.23828,1.4922 0,1.8647 0.3734,0.7449 1.49219,3.3554 1.11878,2.6105 2.96324,2.6358 3.33203,1.6524 0.36879,-0.9835 1.88902,-2.0233 3.00781,-2.7696 1.11878,-0.7456 3.35547,-0.3735 3.35547,-1.8652 0,-1.4917 -1.11719,-2.2383 -1.11719,-2.2383 z m -22.07226,0.127 c -0.21092,-0.033 -0.4146,0.038 -0.64258,0.2656 -0.91188,0.9119 -1.51902,0.3041 -2.12695,0.9121 -0.60792,0.6078 0.30367,2.7357 1.51953,2.4317 1.21585,-0.304 3.03906,-1.5213 3.03906,-0.6094 0,0.9118 3.04102,3.041 3.04102,3.041 0.7911,-0.08 1.82277,-0.9118 1.21484,-2.4316 -0.60792,-1.5198 -0.9914,-1.4175 -3.11914,-2.0254 -1.5958,-0.456 -2.29301,-1.4839 -2.92578,-1.584 z m -4.99805,2.5176 c -0.13249,0.018 -0.24876,0.1147 -0.34766,0.3125 -0.5274,1.0548 1.05466,2.8983 1.31836,3.4257 0.2637,0.5274 -1.1e-4,1.5823 1.05469,1.8457 1.0548,0.2639 0.79082,0.7914 2.63672,0 1.8459,-0.7908 3.16415,1e-4 2.37305,-0.791 -0.7911,-0.7911 -1.31836,-1.58 -1.31836,-1.58 -0.7911,0 -2.37294,1e-4 -3.42774,-1.0547 -0.85703,-0.857 -1.71492,-2.2372 -2.28906,-2.1582 z m -5.375,1.0879 c -1.11878,0 -2.23851,0.7443 -2.98437,1.4902 -0.74614,0.7459 -1.48999,2.2388 -0.74415,3.7305 0.74586,1.4917 2.6095,3.7299 2.98243,1.8652 0.37293,-1.8646 -0.37269,-2.6117 0.74609,-3.7305 1.11879,-1.1187 0,-3.3554 0,-3.3554 z m 88.97852,3.1543 c -0.33331,0.01 -0.68405,0.072 -1.05469,0.1953 -2.96504,0.9884 -4.28314,0.3288 -5.27149,0.6582 -0.98835,0.3295 -0.6575,1.9771 -1.3164,3.2949 -0.6589,1.3178 -2.30733,2.9641 -1.64844,4.6113 0.65889,1.6473 3.62494,4.284 4.61328,2.6367 0.98836,-1.6472 2.30462,-4.6125 3.29297,-5.2714 0.98836,-0.6589 2.96611,-0.3301 3.625,0.6582 0.6589,0.9883 2.63538,2.9649 2.96484,1.9765 0.32945,-0.9884 0.65821,-4.9414 0.65821,-4.9414 -2.01787,-1.4413 -3.5301,-3.8903 -5.86328,-3.8183 z m -49.41797,0.9863 c -0.242,0.017 -0.49569,0.1222 -0.77539,0.332 -1.49171,1.1188 -2.2384,0.7464 -2.61133,1.4922 -0.37293,0.7459 2.23828,2.9824 2.23828,2.9824 0,0 1.86488,5e-4 0.74609,1.1192 -1.11878,1.1187 -2.61073,0.7467 -0.74609,2.6113 1.86464,1.8647 3.7284,4.1007 3.35547,1.4902 -0.37293,-2.6105 1.49219,-6.7129 1.49219,-6.7129 -1.81803,-1.8179 -2.65054,-3.3894 -3.69922,-3.3144 z m -7.86133,10.0254 c -2.23757,0 -3.35582,0.7464 -4.47461,1.8652 -1.11878,1.1188 -1.49267,1.1194 -2.98437,1.8652 -1.49172,0.7459 -3.35695,1.4907 -1.86524,2.9825 1.49172,1.4917 3.35778,4.4757 4.47656,1.8652 1.11918,-2.6105 -0.37453,-2.6097 1.11719,-3.7285 1.49171,-1.1188 2.98473,-4e-4 4.10352,-1.1192 1.11878,-1.1187 3.35499,-1.1194 1.86328,-2.2382 -1.49171,-1.1188 -2.23633,-1.4922 -2.23633,-1.4922 z m -19.96484,2.0664 c -0.18129,0.012 -0.31301,0.1289 -0.37891,0.3926 -0.2637,1.0548 -1.0548,1.8456 0,2.1093 1.0548,0.2637 1.58195,1.3184 2.37305,1.0547 0.7911,-0.2637 0.52734,-2.1094 0.52734,-2.1094 -0.98887,-0.5933 -1.9776,-1.4842 -2.52148,-1.4472 z",
    transform: "translate(-528.85372,-914.75602)"
  },
  {
    id: "keski-uudenmaan_hyvinvointialue",
    d: "m 831.49414,2607.0957 -3.42969,0.2637 -1.8457,2.6367 0.52734,3.9551 -9.75586,-1.0547 -1.58203,2.9004 7.38282,9.2304 -1.31836,3.4278 -7.38282,0.5273 -1.58203,4.4824 -4.2207,6.3282 1.8457,2.375 7.38477,-7.9121 3.95508,4.7461 6.06445,1.0546 -7.64649,2.6387 -7.91015,4.2188 3.42773,10.5468 -6.68164,-1.8457 -1.31836,-3.6914 -2.37304,-1.0547 -12.65821,1.8457 -2.63672,3.6914 -3.16406,-0.2636 -1.58203,1.582 h -6.5918 l -0.52734,-2.1094 -3.95703,-2.1093 -4.74609,5.0097 -1.31836,-1.8457 -2.37305,0.791 -2.10938,3.1641 -7.12109,-0.791 -4.48242,-4.4824 -2.37305,1.3183 -2.10937,-2.373 -7.64649,7.6484 -1.32031,11.0742 2.375,4.2188 2.10937,7.9121 6.50391,9.8437 h -2.90039 l -7.91016,3.9571 -6.59375,7.3828 1.05469,1.3183 4.21875,0.5274 2.11133,6.3281 0.79101,14.7676 5.27344,12.1308 5.27344,-1.0546 11.07617,5.8007 3.69141,-4.7461 h 1.58203 l 7.91211,-10.0214 4.92187,-1.4063 v 3.6914 l 11.33789,16.086 9.23047,-0.7911 4.21875,-3.164 -4.21875,-5.8008 0.79102,-1.0547 7.11914,0.791 -0.26367,-2.373 1.8457,-1.5821 -0.52734,-11.8671 9.70703,-4.2227 -0.42969,-5.8066 2.98242,-13.0508 8.20508,1.1172 7.45898,10.4433 0.37305,2.9825 10.73047,15.3046 11.07617,-2.373 9.75781,-5.2734 -0.79101,-4.2188 -9.75781,-10.5488 -0.52735,-5.625 -2.63672,-6.8574 0.79102,-3.4278 13.18555,-4.2187 3.29687,-6.461 -0.39648,-0.9218 -1.71289,0.4824 -2.92578,-2.6797 -3.37891,-9.2559 -5.06641,-5.8379 -0.26367,-5.0214 7.45899,-8.2032 5.78125,-2.6113 0.89843,-5.1973 -0.52734,-6.8574 -6.06445,-13.4492 -5.27539,-0.2637 -2.63672,2.9024 -6.06446,8.9648 -7.64843,-3.164 -3.42774,2.6367 -1.05469,-5.8008 -8.96484,-9.7578 z",
    transform: "translate(-528.85372,-914.75602)"
  }
];

// src/map/labels.ts
var STRIPS = [30, 42, 60];
var SPOTS = {
  "etela-savon_hyvinvointialue": [
    [1120, 2372.8, 105],
    [1120, 2368.8, 105],
    [1120, 2370.8, 105]
  ],
  "pohjois-karjalan_hyvinvointialue": [
    [1500.2, 2041.7, 144.8],
    [1500.2, 2037.7, 144.6],
    [1500.2, 2039.7, 136]
  ],
  kainuun_hyvinvointialue: [
    [1287.5, 1596.5, 154.6],
    [1285.9, 1592.5, 154.2],
    [1285.9, 1594.5, 154.2]
  ],
  "pohjois-pohjanmaan_hyvinvointialue": [
    [887.5, 1639.1, 159.4],
    [890.3, 1643.1, 156.5],
    [890.2, 1637.1, 153]
  ],
  "pohjois-savon_hyvinvointialue": [
    [1126.6, 1916.1, 153],
    [1126.9, 1920.1, 153],
    [1122.2, 1914.1, 145]
  ],
  "keski-suomen_hyvinvointialue": [
    [874.6, 2168.7, 129],
    [876.7, 2164.7, 121],
    [873.4, 2174.7, 110]
  ],
  "etela-karjalan_hyvinvointialue": [
    [1215.9, 2542.3, 89],
    [1202.7, 2546.3, 73],
    [1198.1, 2556.3, 53.3]
  ],
  kymenlaakson_hyvinvointialue: [
    [1073.6, 2641.7, 63.4],
    [1063.8, 2637.7, 49],
    [1055.8, 2623.7, 38]
  ],
  "lansi-uudenmaan_hyvinvointialue": [
    [679.2, 2763.8, 55.7],
    [679.9, 2759.8, 49],
    [683.5, 2753.8, 41]
  ],
  "paijat-hameen_hyvinvointialue": [
    [904.9, 2569.2, 70.1],
    [905.2, 2557.2, 65],
    [910, 2487.2, 63.7]
  ],
  "kanta-hameen_hyvinvointialue": [
    [705.1, 2605.6, 99.8],
    [730.8, 2585.6, 74],
    [735.9, 2587.6, 69]
  ],
  pirkanmaan_hyvinvointialue: [
    [641.7, 2380.9, 132.7],
    [633.7, 2384.9, 129],
    [642.9, 2378.9, 121]
  ],
  lapin_hyvinvointialue: [
    [1031.8, 743.3, 305],
    [1031.8, 747.3, 305],
    [1031.8, 741.3, 305]
  ],
  "etela-pohjanmaan_hyvinvointialue": [
    [614.7, 2023.2, 115.5],
    [614.7, 2027.2, 113.9],
    [614.7, 2029.2, 113.4]
  ],
  "keski-pohjanmaan_hyvinvointialue": [
    [725.5, 1850.5, 63.7],
    [721.7, 1854.5, 57],
    [722, 1848.5, 45.5]
  ],
  pohjanmaan_hyvinvointialue: [
    [556.9, 1841.3, 41],
    [353.1, 2069.3, 19.4],
    [350.7, 2079.3, 14.2]
  ],
  satakunnan_hyvinvointialue: [
    [429.4, 2318.9, 71.1],
    [425, 2330.9, 65],
    [422.3, 2332.9, 57]
  ],
  "varsinais-suomen_hyvinvointialue": [
    [443.4, 2608.7, 102.2],
    [453.3, 2620.7, 89],
    [476.4, 2638.7, 65]
  ],
  ahvenanmaa: [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
  ],
  helsingin_kaupunki: [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
  ],
  vantaan_ja_keravan_hyvinvointialue: [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
  ],
  "ita-uudenmaan_hyvinvointialue": [
    [963, 2687.3, 24.7],
    [907.8, 2707.3, 9],
    [0, 0, 0]
  ],
  "keski-uudenmaan_hyvinvointialue": [
    [783.2, 2693.1, 28.9],
    [853, 2681.1, 3.4],
    [0, 0, 0]
  ]
};
function spotFor(id, halfHeight) {
  const strip = STRIPS.findIndex((half) => half >= halfHeight);
  const spot = strip < 0 ? void 0 : SPOTS[id]?.[strip];
  return spot && spot[2] > 0 ? spot : void 0;
}
var CAPITAL_REGION = {
  helsingin_kaupunki: [787, 2776],
  vantaan_ja_keravan_hyvinvointialue: [778.7, 2749],
  "keski-uudenmaan_hyvinvointialue": [786.7, 2694.3]
};
var INSET_VIEW_BOX = "718.8 2593.1 169.3 237.7";
var INSET_COUNTIES = [
  "lansi-uudenmaan_hyvinvointialue",
  "paijat-hameen_hyvinvointialue",
  "kanta-hameen_hyvinvointialue",
  "helsingin_kaupunki",
  "vantaan_ja_keravan_hyvinvointialue",
  "ita-uudenmaan_hyvinvointialue",
  "keski-uudenmaan_hyvinvointialue"
];

// src/side-scroll.ts
var DRAG_PX = 4;
var FADE_PX = 24;
var sideScrollStyles = /* @__PURE__ */ (() => i`
    .look-side-scroll {
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        overflow-y: hidden;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
    }
    .look-side-scroll::-webkit-scrollbar {
        display: none;
    }
    .look-side-scroll > * {
        flex: none;
    }
    .look-side-scroll.look-dragging {
        cursor: grabbing;
        user-select: none;
    }
    .look-side-scroll.look-fade-left {
        mask-image: linear-gradient(to right, transparent, #000 ${FADE_PX}px);
    }
    .look-side-scroll.look-fade-right {
        mask-image: linear-gradient(to left, transparent, #000 ${FADE_PX}px);
    }
    .look-side-scroll.look-fade-left.look-fade-right {
        mask-image: linear-gradient(to right, transparent, #000 ${FADE_PX}px, #000 calc(100% - ${FADE_PX}px), transparent);
    }
`)();
function markSides(row) {
  const hidden = row.scrollWidth - row.clientWidth;
  row.classList.toggle("look-fade-left", hidden > 1 && row.scrollLeft > 1);
  row.classList.toggle("look-fade-right", hidden > 1 && hidden - row.scrollLeft > 1);
}
function clearOfFades(rowLeft, rowWidth, scrollLeft, buttonLeft, buttonWidth) {
  const start = buttonLeft - rowLeft + scrollLeft;
  if (start - FADE_PX < scrollLeft) return Math.max(0, start - FADE_PX);
  if (start + buttonWidth + FADE_PX > scrollLeft + rowWidth) return start + buttonWidth + FADE_PX - rowWidth;
  return scrollLeft;
}
var SideScroll = class {
  constructor(host, rows) {
    this.rows = rows;
    this.followed = /* @__PURE__ */ new WeakSet();
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver((entries) => entries.forEach((e5) => markSides(e5.target)));
    host.addController(this);
  }
  hostUpdated() {
    for (const row of this.rows()) {
      if (!this.followed.has(row)) {
        this.followed.add(row);
        this.follow(row);
      }
      markSides(row);
    }
  }
  /** A host moved back into the page observes its rows again, as disconnecting it stopped every observation. */
  hostConnected() {
    for (const row of this.rows()) this.resizes?.observe(row);
  }
  hostDisconnected() {
    this.resizes?.disconnect();
  }
  follow(row) {
    this.resizes?.observe(row);
    row.addEventListener("scroll", () => markSides(row), { passive: true });
    let start;
    let dragged = false;
    row.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0 || row.scrollWidth <= row.clientWidth) return;
      start = { x: event.clientX, left: row.scrollLeft, id: event.pointerId };
      dragged = false;
    });
    row.addEventListener("pointermove", (event) => {
      if (!start || event.pointerId !== start.id) return;
      const moved = event.clientX - start.x;
      if (!dragged && Math.abs(moved) < DRAG_PX) return;
      if (!dragged) {
        dragged = true;
        try {
          row.setPointerCapture(event.pointerId);
        } catch {
        }
        row.classList.add("look-dragging");
      }
      row.scrollLeft = start.left - moved;
    });
    const end = () => {
      start = void 0;
      row.classList.remove("look-dragging");
    };
    row.addEventListener("pointerup", end);
    row.addEventListener("pointercancel", end);
    row.addEventListener(
      "click",
      (event) => {
        if (dragged) {
          dragged = false;
          event.stopPropagation();
          event.preventDefault();
          return;
        }
        const button = event.target.closest("button");
        if (!button || button.parentElement !== row) return;
        const rowBox = row.getBoundingClientRect();
        const box = button.getBoundingClientRect();
        const left = clearOfFades(rowBox.left, row.clientWidth, row.scrollLeft, box.left, box.width);
        const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        if (left !== row.scrollLeft) row.scrollTo({ left, behavior: still ? "auto" : "smooth" });
      },
      true
    );
  }
};

// src/styles.ts
var [, , INSET_WIDTH, INSET_HEIGHT] = INSET_VIEW_BOX.split(" ").map(Number);
var styles = [
  lookHeader,
  lookPills,
  lookPlot,
  lookTip,
  lookDialog,
  lookMessage,
  sideScrollStyles,
  i`
        :host {
            display: block;
            height: 100%;
        }

        ha-card {
            /* ha-card's own transition covers every property, so a change in the card's height would slide. */
            transition: none;
            box-sizing: border-box;
            overflow: hidden;
            container: thl / inline-size;

            /*
             * The colours of the counties and of the numbers on them, from faint to strong on the theme's ground. A
             * step's number is dark or light by which reads better on it.
             */
            --none: #e3e7ee;
            --low2: #fbe6cd;
            --low: #f7bd8f;
            --mid: #ea8552;
            --high: #c9482f;
            --high2: #861b29;
            --on-low2: #1a1a1a;
            --on-low: #1a1a1a;
            --on-mid: #1a1a1a;
            --on-high: #fff;
            --on-high2: #fff;
        }

        ha-card.dark {
            --none: color-mix(in srgb, var(--secondary-text-color) 22%, var(--card-background-color, #1c1c1c));
            --low2: #4a3040;
            --low: #80424a;
            --mid: #bb5a45;
            --high: #ec8a3c;
            --high2: #ffce6b;
            --on-low2: #fff;
            --on-low: #fff;
            --on-mid: #fff;
            --on-high: #1a1a1a;
            --on-high2: #1a1a1a;
        }

        /* A change goes two ways from a neutral middle, down to blue and up to orange, which colour-blind eyes tell apart. */
        ha-card.change {
            --low2: #2f6fb3;
            --low: #9cc3e6;
            --mid: #d6d3cc;
            --high: #f3b27a;
            --high2: #bf4f14;
            --on-low2: #fff;
            --on-low: #1a1a1a;
            --on-mid: #1a1a1a;
            --on-high: #1a1a1a;
            --on-high2: #fff;
        }

        ha-card.change.dark {
            --low2: #74b9f2;
            --low: #35678f;
            --mid: #6d6a68;
            --high: #a85f2c;
            --high2: #ffb15c;
            --on-low2: #1a1a1a;
            --on-low: #fff;
            --on-mid: #fff;
            --on-high: #fff;
            --on-high2: #1a1a1a;
        }

        .card {
            --pad: 16px;
            position: relative;
            box-sizing: border-box;
            height: 100%;
            padding: var(--pad);
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        /* A container query measures the card inside its border, so this is a card under 400 px. */
        @container thl (max-width: 397px) {
            .card {
                --pad: 12px;
            }
        }

        .card > * {
            flex: none;
            min-width: 0;
        }

        /* ---- The header ---- */

        .look-sub {
            min-height: 16px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        /* In the place of a title: as a title fits its row, not as the line under one. */
        .look-header > .look-sub {
            flex: 1 1 auto;
            margin: 0;
            padding: 0;
        }

        /*
         * The colour fills the disc, and the icon is in the colour of the map's numbers. The shared tint would leave the
         * faint steps with 1.2 times the contrast of their own ground.
         */
        .look-disc.filled {
            background: var(--fill);
            color: var(--on);
        }

        .look-sub b {
            font-weight: 500;
            color: var(--primary-text-color);
        }

        button {
            font: inherit;
            color: inherit;
            background: none;
            border: 0;
            padding: 0;
            margin: 0;
            cursor: pointer;
        }

        button:focus-visible,
        .tile:focus-visible,
        .plot:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
        }

        .close {
            flex: none;
            display: grid;
            place-items: center;
            width: 40px;
            height: 40px;
            margin: -4px -8px -4px 0;
            border-radius: 50%;
            color: var(--secondary-text-color);
            --mdc-icon-size: 20px;
            line-height: 0;
        }

        /* The pills' focus rings need 3 px round them, which the scrolling row would cut off. */
        .look-pills {
            margin: -3px;
            padding: 3px;
            flex-wrap: nowrap;
        }

        /* ---- The figures ---- */

        .tiles {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
        }

        .tile {
            box-sizing: border-box;
            min-width: 0;
            padding: 8px 10px 6px;
            border-radius: 12px;
            background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            text-align: start;
        }

        .tile[role="button"] {
            cursor: pointer;
            -webkit-touch-callout: none;
            user-select: none;
        }

        .tile > span {
            display: block;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        .tile-name {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }

        .tile-value {
            height: 28px;
            font-size: 24px;
            line-height: 28px;
        }

        .tile-value small {
            font-size: 14px;
        }

        .tile-more {
            font-size: 11px;
            line-height: 14px;
            color: var(--secondary-text-color);
        }

        @container thl (max-width: 318px) {
            .tile {
                padding-inline: 5px;
            }
            .tile-name {
                font-size: 11px;
            }
            .tile-value {
                font-size: 18px;
            }
        }

        /* Room for the figure alone, whose unit is in the line under it. */
        @container thl (max-width: 249px) {
            .tile-value {
                font-size: 16px;
            }
            .tile-value small {
                display: none;
            }
        }

        /* ---- The map ---- */

        .card > .map-room {
            position: relative;
            flex: 1 1 0;
            min-height: 0;
            container-type: size;
        }

        /* The legend, the map and the inset side by side, the map in the middle. The legend may reach over the sea. */
        .map-parts {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
            justify-content: center;
            gap: 4px;
            width: 100%;
            max-width: 480px;
            height: 100%;
            margin: 0 auto;
        }

        .map {
            grid-area: 1 / 2;
            position: relative;
            align-self: center;
            width: var(--map-width);
            aspect-ratio: ${MAP_WIDTH} / ${MAP_HEIGHT};
        }

        /*
         * Over the sea west of the land, which is widest from 18 % of the map's height to 57 %, where the land begins at
         * 39 % of its width. The legend is as wide as the column and that sea, so only what doesn't fit there wraps.
         */
        .map-parts {
            --map-width: min(100cqh * ${MAP_WIDTH} / ${MAP_HEIGHT}, 100cqw);
        }
        .key {
            grid-area: 1 / 1;
            justify-self: start;
            align-self: start;
            z-index: 1;
            width: max-content;
            max-width: calc((min(100cqw, 480px) - var(--map-width)) / 2 + 0.39 * var(--map-width) - 4px);
            margin-top: 18cqh;
            pointer-events: none;
        }

        .inset {
            grid-area: 1 / 3;
            justify-self: end;
            align-self: end;
            position: relative;
            box-sizing: border-box;
            width: min(100%, 124px, 60cqh * ${r(INSET_WIDTH)} / ${r(INSET_HEIGHT)});
            aspect-ratio: ${r(INSET_WIDTH)} / ${r(INSET_HEIGHT)};
            border: 1px solid color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
            border-radius: 7px;
            overflow: hidden;
        }

        /* Too narrow for three side by side: the legend over the inset, both beside the map. */
        @container thl (max-width: 318px) {
            .map-parts:has(.key, .inset) {
                --map-width: min(100cqh * ${MAP_WIDTH} / ${MAP_HEIGHT}, 100cqw - 76px);
                grid-template-columns: minmax(0, 1fr) 72px;
            }
            .map-parts:has(.key, .inset) .map {
                grid-area: 1 / 1;
                justify-self: center;
                width: var(--map-width);
            }
            .key,
            .inset {
                grid-area: 1 / 2;
                justify-self: end;
            }
            /* East of the land, which ends at 87 % of the map's width there. As low, but clear of the inset under it: the inset's 101 px, a gap of 8 and the legend's 112. */
            .key {
                max-width: calc(76px + (100cqw - 76px - var(--map-width)) / 2 + 0.13 * var(--map-width));
                margin-top: clamp(0px, 100cqh - 221px, 18cqh);
            }
        }

        .map svg,
        .inset svg {
            display: block;
            width: 100%;
            height: 100%;
        }

        .county {
            cursor: pointer;
            stroke: var(--card-background-color, #fff);
            stroke-width: 1px;
            /* The line lies outside the shape, or it would cover the small islands whole. */
            paint-order: stroke;
            vector-effect: non-scaling-stroke;
            outline: none;
        }

        .none {
            --fill: var(--none);
            --on: var(--secondary-text-color);
        }
        .low2 {
            --fill: var(--low2);
            --on: var(--on-low2);
        }
        .low {
            --fill: var(--low);
            --on: var(--on-low);
        }
        .mid {
            --fill: var(--mid);
            --on: var(--on-mid);
        }
        .high {
            --fill: var(--high);
            --on: var(--on-high);
        }
        .high2 {
            --fill: var(--high2);
            --on: var(--on-high2);
        }
        .unknown {
            --fill: color-mix(in srgb, var(--secondary-text-color) 8%, transparent);
            --on: var(--secondary-text-color);
        }

        .county {
            fill: var(--fill);
        }

        /* Drawn over the counties, so a neighbour never covers it. A county keeps its colour, which means something. */
        .outline {
            fill: none;
            stroke: var(--primary-text-color);
            stroke-width: 1.25px;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
            pointer-events: none;
        }
        .outline.chosen {
            stroke-width: 2.5px;
        }
        .outline.focused {
            stroke: var(--primary-color);
            stroke-width: 2.5px;
        }
        /* A few pixels across on the map, where a thick line would cover them. */
        .map .outline.small {
            stroke-width: 1px;
        }

        .frame {
            fill: none;
            stroke: var(--secondary-text-color);
            stroke-width: 1px;
            stroke-dasharray: 3 2;
            vector-effect: non-scaling-stroke;
            pointer-events: none;
        }

        .amount {
            position: absolute;
            transform: translate(-50%, -50%);
            font-size: 11px;
            line-height: 11px;
            font-weight: 600;
            white-space: nowrap;
            color: var(--on);
            pointer-events: none;
        }

        /* A number wider than its county runs over the neighbours, so it has its own county's colour round it. */
        .inset .amount {
            text-shadow:
                0 0 1px var(--fill),
                0 0 2px var(--fill),
                0 0 2px var(--fill),
                0 0 3px var(--fill),
                0 0 3px var(--fill),
                0 0 4px var(--fill);
        }

        .key {
            display: flex;
            flex-direction: column;
            font-size: 11px;
            line-height: 16px;
            color: var(--secondary-text-color);
            white-space: nowrap;
        }

        .key > div {
            display: flex;
            gap: 5px;
        }

        /* Each of the last line's two parts keeps whole, and the second starts under the first where it wraps. */
        .key div:last-child > span {
            white-space: normal;
        }
        .key span > span {
            white-space: nowrap;
        }

        .key i {
            flex: none;
            width: 10px;
            height: 10px;
            margin-top: 3px;
            border-radius: 3px;
            background: var(--fill);
        }

        /* ---- The trend ---- */

        .trend {
            position: relative;
        }

        .plot {
            height: 74px;
            cursor: crosshair;
            /* A finger drawn sideways moves along the trend, up and down it still scrolls the page. */
            touch-action: pan-y;
        }

        .plot svg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
        }

        .plot line {
            stroke: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
            stroke-width: 1px;
            vector-effect: non-scaling-stroke;
        }

        .line {
            fill: none;
            stroke: var(--primary-color);
            stroke-width: 2px;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
        }

        .line.whole {
            stroke: var(--secondary-text-color);
            stroke-width: 1.5px;
            stroke-dasharray: 4 3;
        }

        .area {
            fill: var(--primary-color);
            opacity: 0.12;
        }

        .scale {
            left: 3px;
            transform: translateY(-50%);
        }

        .trend .look-legend {
            top: 2px;
            right: 3px;
            max-width: calc(100% - 52px);
        }

        .look-legend span {
            display: flex;
            align-items: center;
            gap: 4px;
            min-width: 0;
        }
        .look-legend span:last-child {
            flex: none;
        }
        .look-legend em {
            font-style: normal;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .look-legend i {
            flex: none;
            width: 12px;
            border-top: 2px solid var(--primary-color);
        }
        .look-legend i.whole {
            height: 2px;
            border: 0;
            background: repeating-linear-gradient(to right, var(--secondary-text-color) 0 4px, transparent 4px 8px);
        }

        .dot {
            position: absolute;
            width: 8px;
            height: 8px;
            margin: -4px 0 0 -4px;
            border-radius: 50%;
            background: var(--primary-color);
            box-shadow: 0 0 0 2px var(--card-background-color, #fff);
            pointer-events: none;
        }
        .dot.whole {
            background: var(--secondary-text-color);
        }

        .axis {
            position: relative;
            height: 18px;
            overflow: hidden;
            font-size: 10.5px;
            line-height: 18px;
            color: var(--secondary-text-color);
        }
        .axis span {
            position: absolute;
            transform: translateX(-50%);
        }
        /* Every other month where all of them don't fit. */
        @container thl (max-width: 449px) {
            .axis span:nth-last-child(even) {
                display: none;
            }
        }
        @container thl (max-width: 249px) {
            .axis span:not(:nth-last-child(4n + 1)) {
                display: none;
            }
        }

        .look-tip b {
            font-weight: 500;
        }

        /* ---- The list ---- */

        .list {
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            margin-top: -4px;
        }

        .row {
            position: relative;
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            align-items: center;
            gap: 8px;
            text-align: start;
        }
        .row + .row {
            border-top: 1px solid var(--divider-color);
        }
        /* A list of one disease is 6 px short of the row's two lines, which the gap over it gives. */
        .row:only-child {
            margin-top: -6px;
        }
        /* The lit area, 4 px past the row's texts and 2 px off the rules. */
        .row::after {
            content: "";
            position: absolute;
            inset: 2px -4px;
            border-radius: 8px;
            pointer-events: none;
        }
        .row:focus-visible {
            outline: none;
        }
        .row:focus-visible::after {
            outline: 2px solid var(--primary-color);
        }

        .step {
            flex: none;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: var(--fill);
        }

        .texts {
            flex: 1 1 0;
            min-width: 0;
        }
        .texts > span {
            display: block;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }
        .row-name {
            font-size: 14px;
            line-height: 20px;
        }
        .row-more {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }

        .spark {
            flex: none;
            /* As much as leaves the longest name whole from a card of 357 px up. */
            width: clamp(38px, 40cqw - 106px, 120px);
            height: 28px;
            overflow: visible;
        }
        .spark .line {
            stroke-width: 1.5px;
        }
        @container thl (max-width: 299px) {
            .spark {
                display: none;
            }
        }

        .row-value {
            flex: none;
            width: 72px;
            text-align: end;
        }
        .row-value > span {
            display: block;
        }
        .row-value > span:first-child {
            font-size: 20px;
            line-height: 22px;
        }
        .row-value > span:last-child {
            font-size: 11px;
            line-height: 14px;
            color: var(--secondary-text-color);
        }

        /* Why a disease has no figures, with the button for its ID right after the words. */
        .texts.trouble {
            flex: 0 1 auto;
        }
        .texts.trouble + .look-ids-button {
            color: var(--secondary-text-color);
        }

        /* ---- The whole card over the list ---- */

        /* As wide as the card and as high as the window lets it be, as a map cut short is no use. */
        .look-dialog {
            padding: 0;
            max-width: none;
            max-height: calc(100dvh - 16px);
            overflow: auto;
        }
        .look-dialog > * {
            flex: none;
            width: 100%;
            height: auto;
        }
        /* The dialog is its card's frame. Set on the card, as the dialog's own background reads the same variable. */
        :host([in-dialog]) ha-card {
            --ha-card-border-width: 0;
            --ha-card-box-shadow: none;
            --ha-card-background: transparent;
        }

        @media (hover: hover) {
            .close:hover {
                color: var(--primary-text-color);
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
            .tile[role="button"]:hover,
            button.row:hover::after {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
        }
    `
];

// src/trend.ts
var TREND_WEEKS = 54;
var LATE_WEEKS = 4;
var HALF_DAY = 12 * 60 * 60 * 1e3;
function weekStart(moment) {
  const date = new Date(moment);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - (date.getDay() + 6) % 7);
  return date.getTime();
}
function daysAfter(moment, days) {
  const date = new Date(moment);
  date.setDate(date.getDate() + days);
  return date.getTime();
}
function weeksBefore(moment, weeks) {
  return daysAfter(moment, -7 * weeks);
}
function isoWeek(moment) {
  const thursday = new Date(daysAfter(weekStart(moment), 3));
  const firstThursday = new Date(daysAfter(weekStart(new Date(thursday.getFullYear(), 0, 4).getTime()), 3));
  return 1 + Math.round((thursday.getTime() - firstThursday.getTime()) / (7 * 24 * 60 * 60 * 1e3));
}
function startOfWeek(week, now = Date.now()) {
  for (let back = 0; back <= 52; back += 1) {
    const start = weeksBefore(weekStart(now), back);
    if (isoWeek(start) === week) {
      return start;
    }
  }
  return void 0;
}
function weeklyPoints(rows, now = Date.now()) {
  const running = weekStart(now);
  const byWeek = /* @__PURE__ */ new Map();
  for (const row of rows) {
    if (row.mean === null || row.mean === void 0) {
      continue;
    }
    const start = typeof row.start === "number" ? row.start : Date.parse(row.start);
    const week = weekStart(start + HALF_DAY);
    if (week < running) {
      byWeek.set(weeksBefore(week, 1), row.mean);
    }
  }
  return [...byWeek.entries()].sort(([a3], [b3]) => a3 - b3).map(([start, value]) => ({ start, value }));
}
function withCurrent(points, shown, value) {
  if (shown === void 0) {
    return points;
  }
  const earliest = weeksBefore(shown, TREND_WEEKS - 1);
  const known = points.filter((point) => point.start >= earliest && (value === void 0 ? point.start <= shown : point.start < shown));
  return value === void 0 ? known : [...known, { start: shown, value }];
}
function yearAgoOf(points, shown) {
  if (shown === void 0) {
    return void 0;
  }
  const week = isoWeek(shown);
  const recent = weeksBefore(shown, 50);
  return points.find((point) => point.start < recent && isoWeek(point.start) === week)?.value;
}
async function fetchTrends(hass, ids, now = Date.now()) {
  const result = await hass.callWS?.({
    type: "recorder/statistics_during_period",
    start_time: new Date(weeksBefore(weekStart(now), TREND_WEEKS + LATE_WEEKS)).toISOString(),
    statistic_ids: ids,
    period: "day",
    types: ["mean"]
  }) ?? {};
  return Object.fromEntries(ids.map((id) => [id, weeklyPoints(result[id] ?? [], now)]));
}
function niceTop(value) {
  if (!(value > 0)) {
    return 1;
  }
  const power = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 4, 5, 6, 8, 10].find((candidate) => candidate * power >= value * (1 - 1e-9)) ?? 10;
  return Number((step * power).toPrecision(3));
}

// src/thl-card.ts
var [, , VIEW_WIDTH, VIEW_HEIGHT] = MAP_VIEW_BOX.split(" ").map(Number);
var [FRAME_X, FRAME_Y, FRAME_WIDTH, FRAME_HEIGHT] = INSET_VIEW_BOX.split(" ").map(Number);
var RETRY = 60 * 1e3;
var HALF_DIGIT = 4;
var DIGIT_WIDTH = 6.6;
var STEPS = ["high2", "high", "mid", "low", "low2"];
var ThlCard = class extends i4 {
  constructor() {
    super();
    this.shown = 0;
    this.trends = /* @__PURE__ */ new Map();
    this.mapScale = 0;
    this.asked = /* @__PURE__ */ new Set();
    /** What couldn't be fetched, all of it asked for again when the one timer runs out. */
    this.failed = /* @__PURE__ */ new Set();
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.measure());
    /** Over the card, where it stays through scrolls and resizes. */
    this.place = () => {
      const dialog = this.renderRoot.querySelector("dialog[open]");
      const card = this.renderRoot.querySelector("ha-card");
      if (dialog && card) {
        placeDialog(dialog, card);
      }
    };
    this.dialogResizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(this.place);
    this.wholeClosed = () => {
      this.stopFollowing();
      this.renderRoot.querySelector(".look-dialog")?.replaceChildren();
      this.inner = void 0;
    };
    new SideScroll(this, () => this.renderRoot?.querySelectorAll(".look-side-scroll") ?? []);
  }
  static getConfigElement() {
    return document.createElement("thl-card-editor");
  }
  /** Offers the first disease of the thl integration when the card is added from the picker. */
  static getStubConfig(hass) {
    return { entity: (hass ? cardEntities(hass)[0] : void 0) ?? "" };
  }
  setConfig(config) {
    const fail = (key, replacements) => {
      throw new Error(translate(browserLanguage(), key, replacements));
    };
    if (!validEntity(config?.entity)) {
      fail("invalid_configuration");
    }
    const removed = removedOption(config);
    if (removed) {
      fail("removed_option", { option: removed });
    }
    if (!LAYOUTS.includes(config.layout ?? "full")) {
      fail("invalid_layout");
    }
    if (!COLOR_BY.includes(config.color_by ?? "level")) {
      fail("invalid_color_by");
    }
    if (!validMapRows(config.map_rows)) {
      fail("invalid_map_rows");
    }
    if (String(entitiesOf(config)) !== String(entitiesOf(this.config ?? {}))) {
      this.shown = 0;
    }
    if (this.config === void 0 || this.config.default_area !== config.default_area) {
      this.selected = config.default_area || void 0;
    }
    this.config = { ...config };
  }
  // ---- The height ----
  getCardSize() {
    return Math.ceil(heightOf(rowsOf(this.config ?? {})) / 50);
  }
  /** The height follows from the configuration alone, so a sections view's layout tab can change only the width. */
  getGridOptions() {
    const rows = rowsOf(this.config ?? {});
    return { columns: 12, min_columns: 9, max_columns: 12, rows, min_rows: rows, max_rows: rows };
  }
  measure() {
    this.mapScale = (this.renderRoot.querySelector(".map")?.clientHeight ?? 0) / VIEW_HEIGHT;
  }
  // ---- The card's life ----
  connectedCallback() {
    super.connectedCallback();
    if (this.hass) {
      this.requestUpdate();
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.resizes?.disconnect();
    this.observed = void 0;
    this.stopFollowing();
    this.renderRoot.querySelector("dialog[open]")?.close();
    if (this.retry !== void 0) {
      window.clearTimeout(this.retry);
      this.retry = void 0;
      this.failed.clear();
      this.asked.clear();
    }
  }
  shouldUpdate(changed) {
    if ([...changed.keys()].some((key) => key !== "hass") || !this.config) {
      return true;
    }
    const previous = changed.get("hass");
    return !previous || entitiesOf(this.config).some((id) => previous.states[id] !== this.hass?.states[id]) || previous.locale !== this.hass?.locale || previous.language !== this.hass?.language || previous.themes?.darkMode !== this.hass?.themes?.darkMode;
  }
  updated() {
    if (this.inner) {
      this.inner.hass = this.hass;
    }
    void this.refreshTrends();
    const room = this.renderRoot.querySelector(".map-room") ?? void 0;
    if (room !== this.observed) {
      this.resizes?.disconnect();
      if (room) {
        this.resizes?.observe(room);
      }
      this.observed = room;
    }
  }
  // ---- What the sensors say ----
  troubleOf(id) {
    const entity = this.hass?.states[id];
    if (!entity) {
      return "missing";
    }
    if (entity.state === "unavailable" || entity.state === "unknown") {
      return "unavailable";
    }
    return Array.isArray(entity.attributes.values) ? void 0 : "wrong";
  }
  /** A sensor's figures, or nothing when it has none to show. */
  read(id) {
    const entity = this.hass?.states[id];
    if (!entity || this.troubleOf(id)) {
      return void 0;
    }
    const areas = entity.attributes.values;
    const whole = findArea(areas, WHOLE_COUNTRY);
    const week = Number(entity.attributes.last_week ?? NaN);
    return {
      id,
      name: this.name(entity),
      areas,
      whole,
      area: this.selected && findArea(areas, this.selected) || whole,
      visits: isVisits(areas),
      week: Number.isFinite(week) ? week : void 0,
      start: Number.isFinite(week) ? startOfWeek(week) : void 0
    };
  }
  troubleText(trouble, several = false) {
    return this.text(several && trouble !== "unavailable" ? `${trouble}_several` : trouble);
  }
  problem(trouble, ids, beside = false) {
    const text = this.troubleText(trouble, ids.length > 1);
    return trouble === "unavailable" ? problem("unavailable", text, { beside }) : problem("missing", text, { ids, beside });
  }
  /** Why the card has nothing to show: no sensors, or the same fault in each of them. */
  nothingToDraw() {
    const ids = entitiesOf(this.config ?? {});
    const beside = this.config?.layout === "list" && ids.length < 2 && this.ownHeader() !== A;
    if (ids.length === 0) {
      return problem("setup", this.text("no_entity"), { beside });
    }
    const [trouble, ...others] = ids.map((id) => this.troubleOf(id));
    return trouble && others.every((other) => other === trouble) ? this.problem(trouble, ids, beside) : void 0;
  }
  /**
   * The disease, or for a sensor without it, such as one that is unavailable, the sensor's name as Home Assistant
   * composes it, less the "THL " the integration starts its devices' names with.
   */
  name(entity) {
    const disease = entity.attributes.disease_name;
    const name = this.hass?.formatEntityName?.(entity, [{ type: "device" }, { type: "entity" }]) || entity.attributes.friendly_name;
    return disease ?? String(name ?? "").replace(/^THL\s+/, "");
  }
  /** The name of a sensor, or nothing for one that doesn't exist. */
  nameOf(id) {
    const entity = this.hass?.states[id];
    return entity ? this.name(entity) : "";
  }
  areaName(area) {
    return area === void 0 || area.area_id === WHOLE_COUNTRY ? this.text("whole_country") : area.name;
  }
  /** The area's name as it fits on the card, whose whole name is in a tooltip. */
  shortName(area) {
    return shortName(this.areaName(area));
  }
  weekText(start, week) {
    if (week === void 0) {
      return "";
    }
    return start === void 0 ? this.text("week", { week: String(week) }) : this.text("week_days", { week: String(week), days: formatDays(this.hass, start, daysAfter(start, 6)) });
  }
  get colorBy() {
    return this.config?.color_by ?? "level";
  }
  step(area, whole) {
    return stepOf(area, this.colorBy, whole);
  }
  /** The step of the area chosen. Against itself the whole country is always in the middle, which says nothing. */
  ownStep({ area, whole }) {
    return this.colorBy === "level" && area === whole ? void 0 : this.step(area, whole);
  }
  // ---- Drawing ----
  render() {
    if (!this.hass || !this.config) {
      return A;
    }
    const list = this.config.layout === "list";
    const classes = `${this.hass.themes?.darkMode ? "dark" : ""} ${this.colorBy} ${list ? "look-dims" : ""}`;
    const trouble = this.nothingToDraw();
    return b2`
            <ha-card class=${classes} style="height: ${heightOf(rowsOf(this.config))}px">
                <div class="card">${trouble ? b2`${this.ownHeader()} ${trouble}` : list ? this.list() : this.full()}</div>
                ${list ? b2`<dialog class="look-dialog" @close=${this.wholeClosed} @pointerdown=${closeBeside} @click=${closeBeside}></dialog>` : A}
            </ha-card>
        `;
  }
  /** The header over a problem, with only the icon and the title that the configuration itself has, and a dialog's button. */
  ownHeader() {
    const { title: own2, icon } = this.config ?? {};
    const title = own2?.trim();
    return icon || title || this.inDialog() ? b2`<div class="look-header">
                  ${this.disc(void 0)}
                  <span class="look-title" title=${title || A}>${title}</span>
                  ${this.closeButton()}
              </div>` : A;
  }
  /** Whether this is the whole card in a list's dialog, which then has the dialog's close button in its header. */
  inDialog() {
    return this.hasAttribute("in-dialog");
  }
  closeButton() {
    return this.inDialog() ? b2`<button
                  class="close"
                  title=${this.text("close")}
                  aria-label=${this.text("close")}
                  @click=${() => this.closest("dialog")?.close()}
              >
                  <ha-icon icon="mdi:close"></ha-icon>
              </button>` : A;
  }
  /** The icon, in the colour the chosen area has on the map. */
  disc(reading) {
    const { icon, icon_color } = this.config ?? {};
    if (!icon) {
      return A;
    }
    const step = reading && icon_color !== false ? this.ownStep(reading) : void 0;
    return b2`<div class="look-disc ${step ? `filled ${step}` : ""}"><ha-icon .icon=${icon}></ha-icon></div>`;
  }
  /**
   * The header row, with the area and the week under it. A title of only spaces is none, and then they take its place.
   * Without a title of its own or by default, the area is the title, and isn't said again.
   * A missing sensor has none of them, and the line under the title keeps its height, so the buttons stay where they are.
   */
  header(byDefault, area, week, disc) {
    const own2 = this.config?.title;
    const name = area ? this.shortName(area) : "";
    const title = own2 ? own2.trim() : byDefault ?? name;
    const whole = [area ? this.areaName(area) : "", week].filter(Boolean).join(" \xB7 ");
    const under = !own2 && byDefault === void 0 ? week : b2`<b>${name}</b>${week ? ` \xB7 ${week}` : ""}`;
    return b2`<div class="heading">
            <div class="look-header">
                ${disc}
                ${title ? b2`<span class="look-title" title=${title === name ? this.areaName(area) : title}>${title}</span>` : b2`<span class="look-title look-sub" title=${whole}>${under}</span>`}
                ${this.closeButton()}
            </div>
            ${title || !own2 ? b2`<div class="look-sub" title=${whole}>${under}</div>` : A}
        </div>`;
  }
  full() {
    const entities = entitiesOf(this.config ?? {});
    const id = entities[Math.min(this.shown, entities.length - 1)];
    const reading = this.read(id);
    const trouble = this.troubleOf(id);
    return b2`
            ${this.header(
      reading?.name ?? this.nameOf(id),
      reading?.area,
      this.weekText(reading?.start, reading?.week),
      this.disc(reading)
    )}
            ${entities.length > 1 ? this.pills(entities) : A}
            ${reading ? b2`${this.tiles(reading)} ${this.mapRoom(reading)}
                      ${this.config?.show_trend === false ? A : this.trend(reading)}` : trouble && this.problem(trouble, [id])}
        `;
  }
  /** A button for each sensor when there are several, to switch between them. The chosen county stays chosen. */
  pills(entities) {
    return b2`<div class="look-pills look-side-scroll">
            ${entities.map((id, index) => {
      const on = index === this.shown;
      return b2`<button
                    class="look-pill ${on ? "on" : ""}"
                    aria-pressed=${on ? "true" : "false"}
                    @click=${() => {
        this.shown = index;
        this.hovered = void 0;
      }}
                >
                    ${this.nameOf(id) || this.text("missing")}
                </button>`;
    })}
        </div>`;
  }
  // ---- The figures ----
  tiles(reading) {
    const { area, visits } = reading;
    const unit = visits ? this.text("of_visits") : this.perPeople();
    const own2 = levelEntity(area);
    const cases = caseCount(area);
    const yearAgo = yearAgoOf(this.trendOf(reading, area), reading.start);
    return b2`<div class="tiles">
            ${this.tile(this.text(visits ? "share" : "incidence"), this.levelText(level(area), visits), unit, own2)}
            ${this.tile(
      this.text(visits ? "visits" : "cases"),
      cases === void 0 ? "\u2013" : this.number(cases, 0),
      this.changeText(area),
      area?.entity_id ?? void 0
    )}
            ${this.tile(this.text("year_ago"), this.levelText(yearAgo, visits), unit, own2)}
        </div>`;
  }
  /** A figure with its name over it and what it is of under it. A tap opens its sensor. */
  tile(name, value, more, entity) {
    const inside = b2`<span class="tile-name" title=${name}>${name}</span>
            <span class="tile-value">${value}</span>
            <span class="tile-more" title=${more}>${more}</span>`;
    if (!entity) {
      return b2`<div class="tile">${inside}</div>`;
    }
    const open = () => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: entity }, bubbles: true, composed: true }));
    return b2`<div
            class="tile"
            role="button"
            tabindex="0"
            @click=${open}
            @keydown=${(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    }}
        >
            ${inside}
        </div>`;
  }
  /** An incidence, or a share with its percent sign. */
  levelText(value, visits) {
    if (value === void 0) {
      return "\u2013";
    }
    return visits ? b2`${this.number(value, 3)}<small>${percentSign(this.hass)}</small>` : this.number(value, 1);
  }
  changeText(area) {
    const change = changeOf(area);
    return change === void 0 ? "\u2013" : `${formatNumber(this.hass, change, 0, true)}${percentSign(this.hass)}`;
  }
  perPeople() {
    return `/ ${this.number(1e5, 0)}`;
  }
  // ---- The map ----
  mapRoom(reading) {
    const { areas, whole } = reading;
    const inset = this.config?.show_inset !== false;
    return b2`<div class="map-room" @pointerleave=${() => this.leaveCounty()}>
            <div class="map-parts">
                ${this.config?.show_key === false ? A : this.key(reading)}
                <div class="map">
                    <svg viewBox="${MAP_VIEW_BOX}">
                        <g transform="${MAP_GROUP_TRANSFORM}">
                            ${COUNTIES.map((county) => this.county(county, reading, true))} ${this.outlines(COUNTIES)}
                        </g>
                        ${inset ? w`<rect class="frame" x="${FRAME_X}" y="${FRAME_Y}" width="${FRAME_WIDTH}" height="${FRAME_HEIGHT}" rx="12" />` : A}
                    </svg>
                    ${COUNTIES.filter(({ id }) => !(inset && id in CAPITAL_REGION)).map(({ id }) => {
      const area = findArea(areas, id);
      const cases = caseCount(area);
      const text = cases ? this.number(cases, 0) : "";
      const spot = this.mapScale ? spotFor(id, HALF_DIGIT / this.mapScale) : void 0;
      if (!text || !spot || spot[2] * 2 * this.mapScale < text.length * DIGIT_WIDTH) {
        return A;
      }
      return this.amount(text, this.step(area, whole), spot[0] / VIEW_WIDTH, spot[1] / VIEW_HEIGHT);
    })}
                </div>
                ${inset ? this.inset(reading) : A}
            </div>
            ${this.countyTip(reading)}
        </div>`;
  }
  amount(text, step, x2, y3) {
    return b2`<span class="amount ${step}" style="left: ${(x2 * 100).toFixed(2)}%; top: ${(y3 * 100).toFixed(2)}%">${text}</span>`;
  }
  /** A county on the map, which the keyboard reaches too, or its copy in the inset, which only the pointer does. */
  county(county, { areas, whole }, onMap) {
    const area = findArea(areas, county.id);
    const chosen = this.selected === county.id;
    return w`<path
            class="county ${this.step(area, whole)}"
            d="${county.d}"
            transform="${o6(county.transform)}"
            data-area="${county.id}"
            tabindex="${o6(onMap ? "0" : void 0)}"
            role="${o6(onMap ? "button" : void 0)}"
            aria-label="${o6(onMap ? area?.name ?? county.id : void 0)}"
            aria-pressed="${o6(onMap ? chosen ? "true" : "false" : void 0)}"
            @click="${() => this.select(chosen ? void 0 : county.id)}"
            @keydown="${(event) => this.press(event, chosen ? void 0 : county.id)}"
            @pointermove="${(event) => this.pointAt(event, county.id)}"
            @focus="${(event) => this.focusOn(event, county.id)}"
            @blur="${() => this.leaveCounty(true)}"
        />`;
  }
  /**
   * The outlines of the county pointed at and the chosen one, drawn after every county so its neighbours don't cover
   * them. They are copies of the shapes, so the counties keep their order and the one the keyboard is on stays the one
   * it chose.
   */
  outlines(counties) {
    const draw = (id, kind) => {
      const county = counties.find((shape) => shape.id === id);
      return county ? w`<path class="outline ${kind} ${county.id in CAPITAL_REGION ? "small" : ""}" d="${county.d}" transform="${o6(county.transform)}" />` : A;
    };
    return w`${draw(this.selected, "chosen")}${this.pointed && (this.pointed.keyboard || this.pointed.id !== this.selected) ? draw(this.pointed.id, this.pointed.keyboard ? "focused" : "") : A}`;
  }
  /**
   * The capital region again, larger: Helsinki and Vantaa and Kerava are a few pixels each on the map. The keyboard
   * chooses them on the map, so the inset is hidden from screen readers.
   */
  inset(reading) {
    const counties = COUNTIES.filter((county) => INSET_COUNTIES.includes(county.id));
    return b2`<div class="inset" aria-hidden="true">
            <svg viewBox="${INSET_VIEW_BOX}">
                <g transform="${MAP_GROUP_TRANSFORM}">
                    ${counties.map((county) => this.county(county, reading, false))} ${this.outlines(counties)}
                </g>
            </svg>
            ${Object.entries(CAPITAL_REGION).map(([id, [x2, y3]]) => {
      const area = findArea(reading.areas, id);
      const cases = caseCount(area);
      return !cases ? A : this.amount(
        this.number(cases, 0),
        this.step(area, reading.whole),
        (x2 - FRAME_X) / FRAME_WIDTH,
        (y3 - FRAME_Y) / FRAME_HEIGHT
      );
    })}
        </div>`;
  }
  /**
   * The colours with their real limits. A percent sign is on each, as it is short. The longer unit of the incidence is
   * once at the end, on the last line where it fits.
   */
  key({ whole, visits }) {
    const change = this.colorBy === "change";
    const national = level(whole) ?? 0;
    const digits = change ? 0 : limitDigits(national);
    const limits = (change ? CHANGE_BOUNDS : LEVEL_BOUNDS.map((bound) => bound * national)).map((limit) => this.number(limit, digits));
    const sign = change || visits ? percentSign(this.hass) : "";
    const between = (from, to) => `${limits[from]}${change ? "\u2026" : "\u2013"}${limits[to]}${sign}`;
    const texts = [`> ${limits[3]}${sign}`, between(2, 3), between(1, 2), between(0, 1), `< ${limits[0]}${sign}`];
    const known = change || national > 0;
    return b2`<div class="key">
            ${STEPS.map((step, index) => b2`<div><i class=${step}></i><span>${known ? texts[index] : "\u2013"}</span></div>`)}
            <div>
                <i class="none"></i>
                <span
                    ><span>${this.text(visits ? "no_visits" : "no_cases")}</span>
                    ${sign ? A : b2`<span>${this.perPeople()}</span>`}</span
                >
            </div>
        </div>`;
  }
  select(id) {
    this.selected = id;
    this.hovered = void 0;
  }
  press(event, id) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      this.select(id);
    }
  }
  /** A touch chooses the county, whose figures are then in the tiles, so only a mouse or a pen gets the tooltip. */
  pointAt(event, id) {
    if (event.pointerType !== "touch") {
      this.pointTo(id, event.clientX, event.clientY, false);
    }
  }
  focusOn(event, id) {
    const path = event.currentTarget;
    if (path.matches(":focus-visible")) {
      const box = path.getBoundingClientRect();
      this.pointTo(id, box.left + box.width / 2, box.top + box.height / 2, true);
    }
  }
  pointTo(id, x2, y3, keyboard) {
    const room = this.renderRoot.querySelector(".map-room")?.getBoundingClientRect();
    if (!room) {
      return;
    }
    const pointed = { id, x: x2 - room.left, y: y3 - room.top, keyboard };
    const tip = this.renderRoot.querySelector(".map-room > .look-tip");
    if (tip && this.pointed?.id === id && this.pointed.keyboard === keyboard) {
      Object.assign(this.pointed, pointed);
      tip.setAttribute("style", this.tipPlace(pointed));
      return;
    }
    this.pointed = pointed;
  }
  leaveCounty(keyboard = false) {
    if (this.pointed && this.pointed.keyboard === keyboard) {
      this.pointed = void 0;
    }
  }
  /** A county's name, its level, and its cases against the week before, over the pointer or under it near the top. */
  countyTip({ areas, visits }) {
    if (!this.pointed) {
      return A;
    }
    const { id } = this.pointed;
    const area = findArea(areas, id);
    const cases = caseCount(area);
    const before = area?.amount_two_weeks_ago;
    const figures = level(area) === void 0 ? b2`<br />${this.text("no_data")}` : b2`<br />${this.text(visits ? "share" : "incidence")} ${this.levelText(level(area), visits)}
                      ${visits ? "" : this.perPeople()}<br />${this.text(visits ? "visits" : "cases")}
                      ${cases === void 0 ? "\u2013" : this.number(cases, 0)}${before === void 0 ? "" : `, ${this.text("week_before", { value: this.number(before, 0) })}`}`;
    return b2`<div class="look-tip" style=${this.tipPlace(this.pointed)} aria-hidden="true">
            <b>${area?.name ?? id}</b>${figures}
        </div>`;
  }
  /** The tooltip's place: over the pointer, or under it near the top, and shifted along as the pointer crosses the map. */
  tipPlace({ x: x2, y: y3 }) {
    const room = this.renderRoot.querySelector(".map-room");
    const across = Math.min(Math.max(x2 / (room?.clientWidth || 1), 0), 1);
    const above = y3 > 72;
    return `left: ${x2.toFixed(1)}px; transform: translateX(${(-across * 100).toFixed(1)}%); ` + (above ? `bottom: calc(100% - ${(y3 - 12).toFixed(1)}px)` : `top: ${(y3 + 18).toFixed(1)}px`);
  }
  // ---- The trend ----
  /** What an area's trend is fetched for. The figure is part of it, as THL may correct the week it has published. */
  trendKey(reading, area) {
    const id = levelEntity(area);
    return id && `${id}|${reading.start}|${level(area)}`;
  }
  trendOf(reading, area) {
    return this.trends.get(this.trendKey(reading, area) ?? "") ?? [];
  }
  async refreshTrends() {
    if (!this.hass?.callWS || !this.config) {
      return;
    }
    const entities = entitiesOf(this.config);
    const list = this.config.layout === "list";
    const wanted = /* @__PURE__ */ new Map();
    for (const sensor of list ? entities : [entities[Math.min(this.shown, entities.length - 1)]]) {
      const reading = this.read(sensor);
      for (const area of reading ? [reading.area, list ? void 0 : reading.whole] : []) {
        const id = levelEntity(area);
        const key = reading && this.trendKey(reading, area);
        if (reading && area && id && key && !this.asked.has(key)) {
          wanted.set(key, { id, reading, area });
        }
      }
    }
    if (wanted.size === 0) {
      return;
    }
    wanted.forEach((_2, key) => this.asked.add(key));
    try {
      const fetched = await fetchTrends(this.hass, [...new Set([...wanted.values()].map(({ id }) => id))]);
      const trends = new Map(this.trends);
      wanted.forEach(({ id, reading, area }, key) => trends.set(key, withCurrent(fetched[id], reading.start, level(area))));
      this.trends = trends;
    } catch {
      if (!this.isConnected) {
        wanted.forEach((_2, key) => this.asked.delete(key));
        return;
      }
      wanted.forEach((_2, key) => this.failed.add(key));
      this.retry ?? (this.retry = window.setTimeout(() => {
        this.retry = void 0;
        this.failed.forEach((key) => this.asked.delete(key));
        this.failed.clear();
        this.requestUpdate();
      }, RETRY));
    }
  }
  /** The area's level over a year, with the whole country's as a dashed line. It holds its place while it loads. */
  trend(reading) {
    const { area, whole, visits } = reading;
    const end = reading.start ?? 0;
    const start = weeksBefore(end, TREND_WEEKS - 2);
    const inside = (points) => points.filter((point) => point.start >= start);
    const own2 = inside(this.trendOf(reading, area));
    const country = area === whole ? [] : inside(this.trendOf(reading, whole));
    const top = niceTop(Math.max(0, ...own2.map(({ value }) => value), ...country.map(({ value }) => value)));
    const x2 = (moment) => (moment - start) / (end - start) * 100;
    const empty = own2.length === 0;
    const legend = area !== whole && !empty;
    const highest = legend ? 34 : 4;
    const y3 = (value) => 96 - value / top * (96 - highest);
    const line = (points) => points.map((point) => `${x2(point.start).toFixed(2)},${y3(point.value).toFixed(2)}`).join(" ");
    const digits = visits ? 3 : top < 1 ? 2 : 1;
    return b2`<div class="trend">
            <div
                class="plot look-plot"
                tabindex="0"
                role="img"
                aria-label=${this.text("trend")}
                @pointerdown=${(event) => this.hover(event)}
                @pointermove=${(event) => this.hover(event)}
                @pointerleave=${(event) => {
      if (event.pointerType !== "touch") {
        this.hovered = void 0;
      }
    }}
                @keydown=${(event) => this.moveAlong(event)}
                @blur=${() => this.hovered = void 0}
            >
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <line x1="0" x2="100" y1="${y3(top / 2)}" y2="${y3(top / 2)}" />
                    ${own2.length > 1 ? w`<polygon class="area" points="${x2(own2[0].start).toFixed(2)},100 ${line(own2)} ${x2(own2[own2.length - 1].start).toFixed(2)},100" />` : A}
                    ${country.length > 1 ? w`<polyline class="line whole" points="${line(country)}" />` : A}
                    ${own2.length > 1 ? w`<polyline class="line" points="${line(own2)}" />` : A}
                </svg>
                ${empty ? A : b2`<span class="look-plate scale" style="top: ${Math.max(y3(top), 13)}%">${this.number(top, digits)}</span>
                              <span class="look-plate scale" style="top: ${y3(top / 2)}%">${this.number(top / 2, digits + 1)}</span>`}
                ${!legend ? A : b2`<div class="look-plate look-legend">
                              <span><i></i><em title=${this.areaName(area)}>${this.shortName(area)}</em></span>
                              <span><i class="whole"></i>${this.text("whole_country")}</span>
                          </div>`}
                ${this.dots(own2, country, x2, y3)}
            </div>
            <div class="axis">
                ${this.months(start, end).map((month) => b2`<span style="left: clamp(16px, ${x2(month).toFixed(2)}%, 100% - 18px)">${formatMonth(this.hass, month)}</span>`)}
            </div>
            ${this.trendTip(reading, own2, country, x2)}
        </div>`;
  }
  dots(own2, country, x2, y3) {
    const at = (points, kind) => points.filter((point) => point.start === this.hovered).map(
      (point) => b2`<span
                            class="dot ${kind}"
                            style="left: ${x2(point.start).toFixed(2)}%; top: ${y3(point.value).toFixed(2)}%"
                        ></span>`
    );
    return [...at(country, "whole"), ...at(own2, "")];
  }
  /** The middles of the trend's months that are whole enough to be named. */
  months(start, end) {
    const first = new Date(start);
    const middles = Array.from({ length: 14 }, (_2, index) => new Date(first.getFullYear(), first.getMonth() + index, 15).getTime());
    const room = 10 * 24 * 60 * 60 * 1e3;
    return middles.filter((middle) => middle >= start + room && middle <= end - room);
  }
  trendTip(reading, own2, country, x2) {
    if (this.hovered === void 0) {
      return A;
    }
    const week = this.hovered;
    const value = (points) => this.levelText(points.find((point) => point.start === week)?.value, reading.visits);
    const across = x2(week);
    const place = across < 50 ? `left: calc(${across.toFixed(2)}% + 10px)` : `right: calc(${(100 - across).toFixed(2)}% + 10px)`;
    return b2`<div class="look-tip" style="${place}; top: 2px" aria-hidden="true">
            <b>${this.weekText(week, isoWeek(week))}</b><br />${this.shortName(reading.area)} ${value(own2)}
            ${reading.area === reading.whole ? A : b2`<br />${this.text("whole_country")} ${value(country)}`}
        </div>`;
  }
  /** The weeks drawn, which the pointer and the arrow keys move among. */
  weeks() {
    const entities = entitiesOf(this.config ?? {});
    const reading = this.read(entities[Math.min(this.shown, entities.length - 1)]);
    if (reading?.start === void 0) {
      return [];
    }
    const start = weeksBefore(reading.start, TREND_WEEKS - 2);
    return this.trendOf(reading, reading.area).filter((point) => point.start >= start);
  }
  hover(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const weeks = this.weeks();
    const end = weeks.at(-1)?.start;
    if (box.width === 0 || end === void 0) {
      return;
    }
    const start = weeksBefore(end, TREND_WEEKS - 2);
    const moment = start + Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1) * (end - start);
    this.hovered = weeks.reduce((best, point) => Math.abs(point.start - moment) < Math.abs(best.start - moment) ? point : best).start;
  }
  /** The arrow keys move along the trend, Home and End to its ends. */
  moveAlong(event) {
    const weeks = this.weeks();
    const last = weeks.length - 1;
    const at = weeks.findIndex((point) => point.start === this.hovered);
    const current = at < 0 ? last : at;
    const next = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last }[event.key];
    if (next !== void 0 && last >= 0) {
      event.preventDefault();
      this.hovered = weeks[Math.min(Math.max(next, 0), last)].start;
    }
  }
  // ---- The list ----
  list() {
    const entities = entitiesOf(this.config ?? {});
    const readings = entities.map((id) => this.read(id));
    const newest = readings.reduce(
      (best, reading) => reading && (reading.start ?? 0) > (best?.start ?? -1) ? reading : best,
      void 0
    );
    return b2`${this.header(void 0, newest?.area, this.weekText(newest?.start, newest?.week), this.disc(void 0))}
            <div class="list">${entities.map((id, index) => this.row(id, readings[index], newest))}</div>`;
  }
  row(id, reading, newest) {
    if (!reading) {
      return this.troubleRow(id);
    }
    const { area, visits, name } = reading;
    const step = this.ownStep(reading);
    const cases = caseCount(area);
    const more = [
      `${this.text(visits ? "visits" : "cases")} ${cases === void 0 ? "\u2013" : this.number(cases, 0)}`,
      changeOf(area) === void 0 ? "" : this.changeText(area),
      reading.start === newest?.start || reading.week === void 0 ? "" : this.text("week", { week: String(reading.week) })
    ].filter(Boolean).join(" \xB7 ");
    return b2`<button class="row" aria-haspopup="dialog" @click=${() => this.openWhole(id)}>
            ${step ? b2`<span class="step ${step}"></span>` : A}
            <span class="texts">
                <span class="row-name" title=${name}>${name}</span>
                <span class="row-more" title=${more}>${more}</span>
            </span>
            ${this.spark(reading)}
            <span class="row-value">
                <span>${this.levelText(level(area), visits)}</span>
                <span>${visits ? this.text("of_visits") : this.perPeople()}</span>
            </span>
        </button>`;
  }
  /** A disease without figures among others that have them: its name, if there is one, and why. */
  troubleRow(id) {
    const name = this.nameOf(id);
    const trouble = this.troubleOf(id) ?? "unavailable";
    const text = this.troubleText(trouble);
    return b2`<div class="row">
            <span class="texts trouble">
                ${name ? b2`<span class="row-name" title=${name}>${name}</span>` : A}
                <span class="row-more" title=${text}>${text}</span>
            </span>
            ${trouble === "unavailable" ? A : idsInfo([id])}
        </div>`;
  }
  /** The year's line in small, each disease on a scale of its own. */
  spark(reading) {
    const end = reading.start ?? 0;
    const start = weeksBefore(end, TREND_WEEKS - 2);
    const points = this.trendOf(reading, reading.area).filter((point) => point.start >= start);
    const top = Math.max(...points.map(({ value }) => value)) || 1;
    const line = points.map(({ start: at, value }) => `${((at - start) / (end - start) * 100).toFixed(2)},${(96 - value / top * 92).toFixed(2)}`).join(" ");
    return b2`<svg class="spark" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            ${points.length > 1 ? w`<polyline class="line" points="${line}" />` : A}
        </svg>`;
  }
  /** Opens the whole card of one disease over the list. */
  openWhole(id) {
    const dialog = this.renderRoot.querySelector(".look-dialog");
    if (!dialog || dialog.open || !this.config) {
      return;
    }
    const config = { ...this.config, entity: id, layout: void 0, title: void 0, icon: void 0 };
    const inner = document.createElement("thl-card");
    inner.toggleAttribute("in-dialog", true);
    inner.setConfig(config);
    inner.hass = this.hass;
    this.inner = inner;
    dialog.setAttribute("aria-label", this.nameOf(id));
    dialog.replaceChildren(inner);
    dialog.showModal();
    this.place();
    this.dialogResizes?.observe(dialog);
    window.addEventListener("resize", this.place);
    window.addEventListener("scroll", this.place, true);
    void inner.updateComplete.then(this.place);
  }
  stopFollowing() {
    this.dialogResizes?.disconnect();
    window.removeEventListener("resize", this.place);
    window.removeEventListener("scroll", this.place, true);
  }
  // ---- Texts ----
  number(value, digits) {
    return formatNumber(this.hass, value, digits);
  }
  text(key, replacements) {
    return translate(languageOf(this.hass), key, replacements);
  }
};
ThlCard.styles = styles;
__decorateClass([
  n4({ attribute: false })
], ThlCard.prototype, "hass", 2);
__decorateClass([
  n4({ attribute: false })
], ThlCard.prototype, "layout", 2);
__decorateClass([
  r5()
], ThlCard.prototype, "config", 2);
__decorateClass([
  r5()
], ThlCard.prototype, "selected", 2);
__decorateClass([
  r5()
], ThlCard.prototype, "shown", 2);
__decorateClass([
  r5()
], ThlCard.prototype, "trends", 2);
__decorateClass([
  r5()
], ThlCard.prototype, "hovered", 2);
__decorateClass([
  r5()
], ThlCard.prototype, "pointed", 2);
__decorateClass([
  r5()
], ThlCard.prototype, "mapScale", 2);
if (!customElements.get("thl-card")) {
  console.info(
    `%c  THL-CARD  
%c  ${CARD_VERSION}    `,
    "color: orange; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray"
  );
  const registry = window;
  registry.customCards = registry.customCards ?? [];
  registry.customCards.push({
    type: "thl-card",
    name: translate(browserLanguage(), "name"),
    description: translate(browserLanguage(), "description"),
    documentationURL: "https://github.com/jesmak/thl#thl-card",
    preview: true
  });
  customElements.define("thl-card", ThlCard);
}
export {
  ThlCard
};
