const Qe = globalThis, Ht = Qe.ShadowRoot && (Qe.ShadyCSS === void 0 || Qe.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, It = /* @__PURE__ */ Symbol(), hn = /* @__PURE__ */ new WeakMap();
let Zn = class {
  constructor(e, n, s) {
    if (this._$cssResult$ = !0, s !== It) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = n;
  }
  get styleSheet() {
    let e = this.o;
    const n = this.t;
    if (Ht && e === void 0) {
      const s = n !== void 0 && n.length === 1;
      s && (e = hn.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && hn.set(n, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const es = (t) => new Zn(typeof t == "string" ? t : t + "", void 0, It), O = (t, ...e) => {
  const n = t.length === 1 ? t[0] : e.reduce((s, a, i) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + t[i + 1], t[0]);
  return new Zn(n, t, It);
}, Zs = (t, e) => {
  if (Ht) t.adoptedStyleSheets = e.map((n) => n instanceof CSSStyleSheet ? n : n.styleSheet);
  else for (const n of e) {
    const s = document.createElement("style"), a = Qe.litNonce;
    a !== void 0 && s.setAttribute("nonce", a), s.textContent = n.cssText, t.appendChild(s);
  }
}, fn = Ht ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let n = "";
  for (const s of e.cssRules) n += s.cssText;
  return es(n);
})(t) : t;
const { is: ea, defineProperty: ta, getOwnPropertyDescriptor: na, getOwnPropertyNames: sa, getOwnPropertySymbols: aa, getPrototypeOf: ia } = Object, it = globalThis, gn = it.trustedTypes, ra = gn ? gn.emptyScript : "", oa = it.reactiveElementPolyfillSupport, Me = (t, e) => t, et = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? ra : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let n = t;
  switch (e) {
    case Boolean:
      n = t !== null;
      break;
    case Number:
      n = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        n = JSON.parse(t);
      } catch {
        n = null;
      }
  }
  return n;
} }, Vt = (t, e) => !ea(t, e), vn = { attribute: !0, type: String, converter: et, reflect: !1, useDefault: !1, hasChanged: Vt };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), it.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let me = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, n = vn) {
    if (n.state && (n.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((n = Object.create(n)).wrapped = !0), this.elementProperties.set(e, n), !n.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), a = this.getPropertyDescriptor(e, s, n);
      a !== void 0 && ta(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, n, s) {
    const { get: a, set: i } = na(this.prototype, e) ?? { get() {
      return this[n];
    }, set(r) {
      this[n] = r;
    } };
    return { get: a, set(r) {
      const l = a?.call(this);
      i?.call(this, r), this.requestUpdate(e, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? vn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Me("elementProperties"))) return;
    const e = ia(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Me("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Me("properties"))) {
      const n = this.properties, s = [...sa(n), ...aa(n)];
      for (const a of s) this.createProperty(a, n[a]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const n = litPropertyMetadata.get(e);
      if (n !== void 0) for (const [s, a] of n) this.elementProperties.set(s, a);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [n, s] of this.elementProperties) {
      const a = this._$Eu(n, s);
      a !== void 0 && this._$Eh.set(a, n);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const n = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const a of s) n.unshift(fn(a));
    } else e !== void 0 && n.push(fn(e));
    return n;
  }
  static _$Eu(e, n) {
    const s = n.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), n = this.constructor.elementProperties;
    for (const s of n.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Zs(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, n, s) {
    this._$AK(e, s);
  }
  _$ET(e, n) {
    const s = this.constructor.elementProperties.get(e), a = this.constructor._$Eu(e, s);
    if (a !== void 0 && s.reflect === !0) {
      const i = (s.converter?.toAttribute !== void 0 ? s.converter : et).toAttribute(n, s.type);
      this._$Em = e, i == null ? this.removeAttribute(a) : this.setAttribute(a, i), this._$Em = null;
    }
  }
  _$AK(e, n) {
    const s = this.constructor, a = s._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const i = s.getPropertyOptions(a), r = typeof i.converter == "function" ? { fromAttribute: i.converter } : i.converter?.fromAttribute !== void 0 ? i.converter : et;
      this._$Em = a;
      const l = r.fromAttribute(n, i.type);
      this[a] = l ?? this._$Ej?.get(a) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, n, s, a = !1, i) {
    if (e !== void 0) {
      const r = this.constructor;
      if (a === !1 && (i = this[e]), s ??= r.getPropertyOptions(e), !((s.hasChanged ?? Vt)(i, n) || s.useDefault && s.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, s)))) return;
      this.C(e, n, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, n, { useDefault: s, reflect: a, wrapped: i }, r) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? n ?? this[e]), i !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (n = void 0), this._$AL.set(e, n)), a === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (n) {
      Promise.reject(n);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [a, i] of this._$Ep) this[a] = i;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [a, i] of s) {
        const { wrapped: r } = i, l = this[a];
        r !== !0 || this._$AL.has(a) || l === void 0 || this.C(a, void 0, i, l);
      }
    }
    let e = !1;
    const n = this._$AL;
    try {
      e = this.shouldUpdate(n), e ? (this.willUpdate(n), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(n)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(n);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((n) => n.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((n) => this._$ET(n, this[n])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
me.elementStyles = [], me.shadowRootOptions = { mode: "open" }, me[Me("elementProperties")] = /* @__PURE__ */ new Map(), me[Me("finalized")] = /* @__PURE__ */ new Map(), oa?.({ ReactiveElement: me }), (it.reactiveElementVersions ??= []).push("2.1.2");
const Gt = globalThis, yn = (t) => t, tt = Gt.trustedTypes, xn = tt ? tt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, ts = "$lit$", ee = `lit$${Math.random().toFixed(9).slice(2)}$`, ns = "?" + ee, la = `<${ns}>`, de = document, Ce = () => de.createComment(""), Pe = (t) => t === null || typeof t != "object" && typeof t != "function", Ft = Array.isArray, ca = (t) => Ft(t) || typeof t?.[Symbol.iterator] == "function", vt = `[ 	
\f\r]`, Ae = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, wn = /-->/g, _n = />/g, ae = RegExp(`>|${vt}(?:([^\\s"'>=/]+)(${vt}*=${vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), $n = /'/g, kn = /"/g, ss = /^(?:script|style|textarea|title)$/i, as = (t) => (e, ...n) => ({ _$litType$: t, strings: e, values: n }), o = as(1), he = as(2), q = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), jn = /* @__PURE__ */ new WeakMap(), re = de.createTreeWalker(de, 129);
function is(t, e) {
  if (!Ft(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return xn !== void 0 ? xn.createHTML(e) : e;
}
const da = (t, e) => {
  const n = t.length - 1, s = [];
  let a, i = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = Ae;
  for (let l = 0; l < n; l++) {
    const u = t[l];
    let c, p, h = -1, b = 0;
    for (; b < u.length && (r.lastIndex = b, p = r.exec(u), p !== null); ) b = r.lastIndex, r === Ae ? p[1] === "!--" ? r = wn : p[1] !== void 0 ? r = _n : p[2] !== void 0 ? (ss.test(p[2]) && (a = RegExp("</" + p[2], "g")), r = ae) : p[3] !== void 0 && (r = ae) : r === ae ? p[0] === ">" ? (r = a ?? Ae, h = -1) : p[1] === void 0 ? h = -2 : (h = r.lastIndex - p[2].length, c = p[1], r = p[3] === void 0 ? ae : p[3] === '"' ? kn : $n) : r === kn || r === $n ? r = ae : r === wn || r === _n ? r = Ae : (r = ae, a = void 0);
    const f = r === ae && t[l + 1].startsWith("/>") ? " " : "";
    i += r === Ae ? u + la : h >= 0 ? (s.push(c), u.slice(0, h) + ts + u.slice(h) + ee + f) : u + ee + (h === -2 ? l : f);
  }
  return [is(t, i + (t[n] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class Re {
  constructor({ strings: e, _$litType$: n }, s) {
    let a;
    this.parts = [];
    let i = 0, r = 0;
    const l = e.length - 1, u = this.parts, [c, p] = da(e, n);
    if (this.el = Re.createElement(c, s), re.currentNode = this.el.content, n === 2 || n === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (a = re.nextNode()) !== null && u.length < l; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const h of a.getAttributeNames()) if (h.endsWith(ts)) {
          const b = p[r++], f = a.getAttribute(h).split(ee), v = /([.?@])?(.*)/.exec(b);
          u.push({ type: 1, index: i, name: v[2], strings: f, ctor: v[1] === "." ? pa : v[1] === "?" ? ma : v[1] === "@" ? ba : rt }), a.removeAttribute(h);
        } else h.startsWith(ee) && (u.push({ type: 6, index: i }), a.removeAttribute(h));
        if (ss.test(a.tagName)) {
          const h = a.textContent.split(ee), b = h.length - 1;
          if (b > 0) {
            a.textContent = tt ? tt.emptyScript : "";
            for (let f = 0; f < b; f++) a.append(h[f], Ce()), re.nextNode(), u.push({ type: 2, index: ++i });
            a.append(h[b], Ce());
          }
        }
      } else if (a.nodeType === 8) if (a.data === ns) u.push({ type: 2, index: i });
      else {
        let h = -1;
        for (; (h = a.data.indexOf(ee, h + 1)) !== -1; ) u.push({ type: 7, index: i }), h += ee.length - 1;
      }
      i++;
    }
  }
  static createElement(e, n) {
    const s = de.createElement("template");
    return s.innerHTML = e, s;
  }
}
function ye(t, e, n = t, s) {
  if (e === q) return e;
  let a = s !== void 0 ? n._$Co?.[s] : n._$Cl;
  const i = Pe(e) ? void 0 : e._$litDirective$;
  return a?.constructor !== i && (a?._$AO?.(!1), i === void 0 ? a = void 0 : (a = new i(t), a._$AT(t, n, s)), s !== void 0 ? (n._$Co ??= [])[s] = a : n._$Cl = a), a !== void 0 && (e = ye(t, a._$AS(t, e.values), a, s)), e;
}
class ua {
  constructor(e, n) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = n;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: n }, parts: s } = this._$AD, a = (e?.creationScope ?? de).importNode(n, !0);
    re.currentNode = a;
    let i = re.nextNode(), r = 0, l = 0, u = s[0];
    for (; u !== void 0; ) {
      if (r === u.index) {
        let c;
        u.type === 2 ? c = new je(i, i.nextSibling, this, e) : u.type === 1 ? c = new u.ctor(i, u.name, u.strings, this, e) : u.type === 6 && (c = new ha(i, this, e)), this._$AV.push(c), u = s[++l];
      }
      r !== u?.index && (i = re.nextNode(), r++);
    }
    return re.currentNode = de, a;
  }
  p(e) {
    let n = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, n), n += s.strings.length - 2) : s._$AI(e[n])), n++;
  }
}
class je {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, n, s, a) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = e, this._$AB = n, this._$AM = s, this.options = a, this._$Cv = a?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const n = this._$AM;
    return n !== void 0 && e?.nodeType === 11 && (e = n.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, n = this) {
    e = ye(this, e, n), Pe(e) ? e === d || e == null || e === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : e !== this._$AH && e !== q && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ca(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== d && Pe(this._$AH) ? this._$AA.nextSibling.data = e : this.T(de.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: n, _$litType$: s } = e, a = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = Re.createElement(is(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === a) this._$AH.p(n);
    else {
      const i = new ua(a, this), r = i.u(this.options);
      i.p(n), this.T(r), this._$AH = i;
    }
  }
  _$AC(e) {
    let n = jn.get(e.strings);
    return n === void 0 && jn.set(e.strings, n = new Re(e)), n;
  }
  k(e) {
    Ft(this._$AH) || (this._$AH = [], this._$AR());
    const n = this._$AH;
    let s, a = 0;
    for (const i of e) a === n.length ? n.push(s = new je(this.O(Ce()), this.O(Ce()), this, this.options)) : s = n[a], s._$AI(i), a++;
    a < n.length && (this._$AR(s && s._$AB.nextSibling, a), n.length = a);
  }
  _$AR(e = this._$AA.nextSibling, n) {
    for (this._$AP?.(!1, !0, n); e !== this._$AB; ) {
      const s = yn(e).nextSibling;
      yn(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class rt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, n, s, a, i) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = e, this.name = n, this._$AM = a, this.options = i, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = d;
  }
  _$AI(e, n = this, s, a) {
    const i = this.strings;
    let r = !1;
    if (i === void 0) e = ye(this, e, n, 0), r = !Pe(e) || e !== this._$AH && e !== q, r && (this._$AH = e);
    else {
      const l = e;
      let u, c;
      for (e = i[0], u = 0; u < i.length - 1; u++) c = ye(this, l[s + u], n, u), c === q && (c = this._$AH[u]), r ||= !Pe(c) || c !== this._$AH[u], c === d ? e = d : e !== d && (e += (c ?? "") + i[u + 1]), this._$AH[u] = c;
    }
    r && !a && this.j(e);
  }
  j(e) {
    e === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class pa extends rt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === d ? void 0 : e;
  }
}
class ma extends rt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== d);
  }
}
class ba extends rt {
  constructor(e, n, s, a, i) {
    super(e, n, s, a, i), this.type = 5;
  }
  _$AI(e, n = this) {
    if ((e = ye(this, e, n, 0) ?? d) === q) return;
    const s = this._$AH, a = e === d && s !== d || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, i = e !== d && (s === d || a);
    a && this.element.removeEventListener(this.name, this, s), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ha {
  constructor(e, n, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = n, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ye(this, e);
  }
}
const fa = { I: je }, ga = Gt.litHtmlPolyfillSupport;
ga?.(Re, je), (Gt.litHtmlVersions ??= []).push("3.3.3");
const va = (t, e, n) => {
  const s = n?.renderBefore ?? e;
  let a = s._$litPart$;
  if (a === void 0) {
    const i = n?.renderBefore ?? null;
    s._$litPart$ = a = new je(e.insertBefore(Ce(), i), i, void 0, n ?? {});
  }
  return a._$AI(t), a;
};
const Kt = globalThis;
let fe = class extends me {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const n = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = va(n, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return q;
  }
};
fe._$litElement$ = !0, fe.finalized = !0, Kt.litElementHydrateSupport?.({ LitElement: fe });
const ya = Kt.litElementPolyfillSupport;
ya?.({ LitElement: fe });
(Kt.litElementVersions ??= []).push("4.2.2");
const xa = { attribute: !0, type: String, converter: et, reflect: !1, hasChanged: Vt }, wa = (t = xa, e, n) => {
  const { kind: s, metadata: a } = n;
  let i = globalThis.litPropertyMetadata.get(a);
  if (i === void 0 && globalThis.litPropertyMetadata.set(a, i = /* @__PURE__ */ new Map()), s === "setter" && ((t = Object.create(t)).wrapped = !0), i.set(n.name, t), s === "accessor") {
    const { name: r } = n;
    return { set(l) {
      const u = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(r, u, t, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(r, void 0, t, l), l;
    } };
  }
  if (s === "setter") {
    const { name: r } = n;
    return function(l) {
      const u = this[r];
      e.call(this, l), this.requestUpdate(r, u, t, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function Ie(t) {
  return (e, n) => typeof n == "object" ? wa(t, e, n) : ((s, a, i) => {
    const r = a.hasOwnProperty(i);
    return a.constructor.createProperty(i, s), r ? Object.getOwnPropertyDescriptor(a, i) : void 0;
  })(t, e, n);
}
function ne(t) {
  return Ie({ ...t, state: !0, attribute: !1 });
}
const _a = {
  "card.name": "JBL Bar Card",
  "card.description": "Control a JBL Bar 9.1: source, volume, sound, timers, display messages and system status.",
  "tab.home": "Home",
  "tab.sound": "Sound",
  "tab.timers": "Timers",
  "tab.system": "System",
  "header.power_on": "Turn on",
  "header.power_off": "Turn off",
  "header.mode_smart": "Smart",
  "header.mode_standard": "Standard",
  "header.standby": "Standby",
  "header.unreachable": "Unreachable",
  "header.details": "Details",
  "common.cancel": "Cancel",
  "common.confirm": "OK",
  "common.close": "Close",
  "common.dismiss": "Dismiss",
  "common.none": "none",
  "common.unknown": "—",
  "banner.unavailable": "The soundbar's browser remote is unreachable. Check that the bar is powered and on the network and that the JBL Bar Toolkit remote is running on it.",
  "error.bar_unavailable": "The soundbar is unreachable, so nothing was sent. Try again once it is back online.",
  "error.no_bar": "No JBL Bar 9.1 found. Add the JBL Bar 9.1 integration (jbl_bar_91) first, then pick its media player in the card editor.",
  "error.entity_not_found": "{entity} does not exist. JBL bars found: {bars}. Pick one of them as entity in the card editor.",
  "error.not_jbl": "{entity} is not a media player of the JBL Bar 9.1 integration (jbl_bar_91). JBL bars found: {bars}. Pick one of them as entity.",
  "error.connection_lost": "The connection to Home Assistant was lost, so the command may not have reached the soundbar. Try again.",
  "svc.refused": "The soundbar refused the control: {error}",
  "svc.unreachable": "The soundbar's browser remote is unreachable: {error}",
  "svc.unavailable": "This setting is not available right now.",
  "svc.not_reached": "The soundbar did not confirm the requested level.",
  "svc.busy": "The soundbar is still running another control. Try again when it finishes.",
  "svc.bass_offset_range": "The bass offset goes from -3 to +3 dB in 0.5 dB steps.",
  "svc.unsupported_model": "The toolkit remote at this address now reports model {model}. Only the Bar 9.1 (bar91) is supported.",
  "svc.display_one_length": "Choose only one of repeat, duration or until cleared.",
  "svc.display_when_on_unsupported": "This toolkit remote cannot wait for the bar to be on: update it.",
  "svc.display_duration": "The duration goes from 1 second to 24 hours.",
  "svc.display_unsupported": "The browser remote on the soundbar does not show messages yet. Update the JBL Bar Toolkit on the bar.",
  "svc.timer_duration": "The duration goes from 1 second to 12 hours.",
  "svc.timer_ring": "The ringing time goes from 3 seconds to 5 minutes.",
  "svc.timer_not_found": "No timer named {name} is running.",
  "svc.timer_which": "Give the name or id of the timer, or choose all.",
  "svc.timer_unsupported": "The browser remote on the soundbar has no timers yet. Update the JBL Bar Toolkit on the bar.",
  "svc.timer_extend_duration": "The time added goes from 1 second to 1 hour.",
  "svc.timer_none_running": "No timer is running.",
  "svc.timer_extend_unsupported": "The browser remote on the soundbar cannot add time to a timer yet. Update the JBL Bar Toolkit on the bar.",
  "svc.restart_unsupported": "The browser remote on the soundbar cannot restart it yet. Update the JBL Bar Toolkit on the bar.",
  "svc.not_a_recent": "{entity} is not a recent timer or message.",
  "config.invalid": "Invalid configuration.",
  "config.entity": 'entity must be the media player of the JBL Bar 9.1 (for example media_player.jbl_bar_9_1), got "{value}".',
  "config.tabs_list": "tabs must be a list of: {allowed}.",
  "config.unknown_tab": "Unknown tab {value} in tabs. Allowed: {allowed}.",
  "config.unknown_default_tab": 'Unknown default_tab "{value}". Allowed: {allowed}.',
  "config.layouts_map": "layouts must be a map of tab to layout, for example layouts: {sound: mixer}.",
  "config.unknown_layout": 'Unknown layout "{value}" for the {tab} tab. Allowed: {allowed}.',
  "busy.generic": "The soundbar is busy",
  "busy.running": "{action}…",
  "busy.from_remote": "(from the web page)",
  "action.power": "Turning the soundbar on or off",
  "action.volume_up": "Turning the volume up",
  "action.volume_down": "Turning the volume down",
  "action.mute": "Switching mute",
  "action.input_tv": "Switching to TV",
  "action.input_hdmi": "Switching to HDMI",
  "action.input_bluetooth": "Switching to Bluetooth",
  "action.media_play": "Starting playback",
  "action.media_pause": "Pausing playback",
  "action.media_stop": "Stopping playback",
  "action.media_next": "Skipping to the next track",
  "action.media_previous": "Going back to the previous track",
  "action.bass_next": "Setting the bass level",
  "action.center_next": "Setting the center level",
  "action.atmos_next": "Setting the Atmos height",
  "action.rear_next": "Setting the rear speakers",
  "action.night_toggle": "Switching night mode",
  "action.smart": "Switching to Smart mode",
  "action.standard": "Switching to Standard mode",
  "action.eq_apply": "Applying the front EQ",
  "action.eq_reset": "Resetting the front EQ",
  "action.av_sync_set": "Adjusting audio sync",
  "action.bluetooth_pair": "Starting Bluetooth pairing",
  "action.sub_pair": "Pairing the subwoofer",
  "action.calibrate": "Calibrating the surround sound",
  "action.bar91.bass-offset.set": "Setting the bass offset",
  "action.bar91.display-clock.set": "Updating the display clock",
  "action.bar91.timer.start": "Starting a timer",
  "action.bar91.timer.cancel": "Stopping a timer",
  "action.bar91.timer.extend": "Adding time to a timer",
  "action.bar91.display-message.show": "Showing a message",
  "action.bar91.display-message.cancel": "Clearing a message",
  "action.bar91.system.reboot": "Restarting the soundbar",
  "action.unknown": "Running {action}",
  "editor.entity": "Soundbar (media player)",
  "editor.name": "Name",
  "editor.name_helper": "Leave empty to use the device name.",
  "editor.compact": "Compact (Home only, no tabs)",
  "editor.keep_height": "Keep the height of the default tab (other tabs scroll inside)",
  "editor.logo": "Logo image (URL, or none for the drawn badge)",
  "editor.tabs": "Visible tabs",
  "editor.default_tab": "Default tab",
  "editor.advanced": "Advanced",
  "editor.layouts": "Tab layouts",
  "layout.home.classic": "Classic",
  "layout.home.remote": "Remote",
  "layout.home.media": "Media player",
  "layout.sound.classic": "Classic",
  "layout.sound.mixer": "Mixer",
  "layout.sound.cards": "Cards",
  "layout.timers.classic": "Classic",
  "layout.timers.kitchen": "Kitchen timer",
  "layout.timers.compact": "Compact",
  "layout.system.list": "List",
  "layout.system.map": "Device map",
  "layout.system.health": "Health",
  "editor.recent": "Show recent timers and messages with several bars",
  "editor.recent_helper": "The recent timer and message buttons are not tied to a bar: they belong to the first JBL bar Home Assistant loaded. Turn this on only on that bar's card.",
  "editor.loading": "Loading the editor…"
}, $a = {
  "card.name": "JBL Bar Card",
  "card.description": "Керування JBL Bar 9.1: джерело, гучність, звук, таймери, повідомлення на дисплеї та стан системи.",
  "tab.home": "Головна",
  "tab.sound": "Звук",
  "tab.timers": "Таймери",
  "tab.system": "Система",
  "header.power_on": "Увімкнути",
  "header.power_off": "Вимкнути",
  "header.mode_smart": "Smart",
  "header.mode_standard": "Standard",
  "header.standby": "Режим очікування",
  "header.unreachable": "Немає зв'язку",
  "header.details": "Докладніше",
  "common.cancel": "Скасувати",
  "common.confirm": "Гаразд",
  "common.close": "Закрити",
  "common.dismiss": "Сховати",
  "common.none": "жодного",
  "common.unknown": "—",
  "banner.unavailable": "Немає зв'язку з веб-пультом саундбара. Перевірте, що саундбар увімкнений у мережу і на ньому працює пульт JBL Bar Toolkit.",
  "error.bar_unavailable": "Немає зв'язку із саундбаром, тож команду не надіслано. Спробуйте ще раз, коли він знову буде в мережі.",
  "error.no_bar": "Не знайдено жодного JBL Bar 9.1. Спершу додайте інтеграцію JBL Bar 9.1 (jbl_bar_91), а потім виберіть її медіаплеєр у редакторі картки.",
  "error.entity_not_found": "Сутності {entity} немає. Знайдені саундбари JBL: {bars}. Виберіть один із них у редакторі картки.",
  "error.not_jbl": "{entity} не є медіаплеєром інтеграції JBL Bar 9.1 (jbl_bar_91). Знайдені саундбари JBL: {bars}. Виберіть один із них.",
  "error.connection_lost": "Зв'язок із Home Assistant обірвався, тож команда могла не дійти до саундбара. Спробуйте ще раз.",
  "svc.refused": "Саундбар відхилив команду: {error}",
  "svc.unreachable": "Немає зв'язку з веб-пультом саундбара: {error}",
  "svc.unavailable": "Це налаштування зараз недоступне.",
  "svc.not_reached": "Саундбар не підтвердив потрібний рівень.",
  "svc.busy": "Саундбар ще виконує іншу команду. Спробуйте ще раз, коли вона завершиться.",
  "svc.bass_offset_range": "Корекція басів — від -3 до +3 дБ із кроком 0,5 дБ.",
  "svc.unsupported_model": "Веб-пульт JBL Bar Toolkit за цією адресою тепер повідомляє модель {model}. Підтримується лише Bar 9.1 (bar91).",
  "svc.display_one_length": "Виберіть щось одне: «Повтори», «Час» або «Постійно».",
  "svc.display_when_on_unsupported": "Цей веб-пульт JBL Bar Toolkit не вміє чекати, доки саундбар увімкнеться: оновіть його.",
  "svc.display_duration": "Тривалість — від 1 секунди до 24 годин.",
  "svc.display_unsupported": "Веб-пульт на саундбарі ще не показує повідомлень. Оновіть JBL Bar Toolkit на саундбарі.",
  "svc.timer_duration": "Тривалість — від 1 секунди до 12 годин.",
  "svc.timer_ring": "Сигнал звучить від 3 секунд до 5 хвилин.",
  "svc.timer_not_found": "Таймер {name} не запущено.",
  "svc.timer_which": "Вкажіть назву або id таймера чи виберіть усі.",
  "svc.timer_unsupported": "Веб-пульт на саундбарі ще не має таймерів. Оновіть JBL Bar Toolkit на саундбарі.",
  "svc.timer_extend_duration": "Можна додати від 1 секунди до 1 години.",
  "svc.timer_none_running": "Жоден таймер не запущено.",
  "svc.timer_extend_unsupported": "Веб-пульт на саундбарі ще не вміє додавати час до таймера. Оновіть JBL Bar Toolkit на саундбарі.",
  "svc.restart_unsupported": "Веб-пульт на саундбарі ще не вміє його перезапускати. Оновіть JBL Bar Toolkit на саундбарі.",
  "svc.not_a_recent": "{entity} не є нещодавнім таймером чи повідомленням.",
  "config.invalid": "Неправильна конфігурація.",
  "config.entity": "entity має бути медіаплеєром JBL Bar 9.1 (наприклад, media_player.jbl_bar_9_1), а зараз «{value}».",
  "config.tabs_list": "tabs має бути списком із: {allowed}.",
  "config.unknown_tab": "Невідома вкладка {value} у tabs. Можна: {allowed}.",
  "config.unknown_default_tab": "Невідома default_tab «{value}». Можна: {allowed}.",
  "config.layouts_map": "layouts має бути відповідністю «вкладка: вигляд», наприклад layouts: {sound: mixer}.",
  "config.unknown_layout": "Невідомий вигляд «{value}» для вкладки {tab}. Можна: {allowed}.",
  "busy.generic": "Саундбар зайнятий",
  "busy.running": "{action}…",
  "busy.from_remote": "(з веб-пульта)",
  "action.power": "Увімкнення або вимкнення саундбара",
  "action.volume_up": "Збільшення гучності",
  "action.volume_down": "Зменшення гучності",
  "action.mute": "Вимкнення або ввімкнення звуку",
  "action.input_tv": "Перемикання на TV",
  "action.input_hdmi": "Перемикання на HDMI",
  "action.input_bluetooth": "Перемикання на Bluetooth",
  "action.media_play": "Запуск відтворення",
  "action.media_pause": "Пауза відтворення",
  "action.media_stop": "Зупинка відтворення",
  "action.media_next": "Перехід до наступного треку",
  "action.media_previous": "Перехід до попереднього треку",
  "action.bass_next": "Зміна рівня басів",
  "action.center_next": "Зміна рівня центрального каналу",
  "action.atmos_next": "Зміна висоти Atmos",
  "action.rear_next": "Зміна рівня задніх колонок",
  "action.night_toggle": "Перемикання нічного режиму",
  "action.smart": "Перемикання в режим Smart",
  "action.standard": "Перемикання в режим Standard",
  "action.eq_apply": "Застосування фронтального еквалайзера",
  "action.eq_reset": "Скидання фронтального еквалайзера",
  "action.av_sync_set": "Налаштування синхронізації звуку",
  "action.bluetooth_pair": "Запуск сполучення Bluetooth",
  "action.sub_pair": "Сполучення сабвуфера",
  "action.calibrate": "Калібрування об'ємного звуку",
  "action.bar91.bass-offset.set": "Зміна корекції басів",
  "action.bar91.display-clock.set": "Оновлення годинника на дисплеї",
  "action.bar91.timer.start": "Запуск таймера",
  "action.bar91.timer.cancel": "Зупинка таймера",
  "action.bar91.timer.extend": "Додавання часу до таймера",
  "action.bar91.display-message.show": "Показ повідомлення",
  "action.bar91.display-message.cancel": "Прибирання повідомлення",
  "action.bar91.system.reboot": "Перезапуск саундбара",
  "action.unknown": "Виконання {action}",
  "editor.entity": "Саундбар (медіаплеєр)",
  "editor.name": "Назва",
  "editor.name_helper": "Залиште порожнім, щоб показувати назву пристрою.",
  "editor.compact": "Компактно (лише Головна, без вкладок)",
  "editor.keep_height": "Зберігати висоту вкладки за замовчуванням (інші вкладки прокручуються всередині)",
  "editor.logo": "Зображення логотипа (URL або none для намальованого значка)",
  "editor.tabs": "Видимі вкладки",
  "editor.default_tab": "Вкладка за замовчуванням",
  "editor.advanced": "Додатково",
  "editor.layouts": "Вигляд вкладок",
  "layout.home.classic": "Класичний",
  "layout.home.remote": "Пульт",
  "layout.home.media": "Медіаплеєр",
  "layout.sound.classic": "Класичний",
  "layout.sound.mixer": "Мікшер",
  "layout.sound.cards": "Картки",
  "layout.timers.classic": "Класичний",
  "layout.timers.kitchen": "Кухонний таймер",
  "layout.timers.compact": "Компактний",
  "layout.system.list": "Список",
  "layout.system.map": "Карта пристроїв",
  "layout.system.health": "Стан системи",
  "editor.recent": "Показувати нещодавні таймери й повідомлення, коли саундбарів кілька",
  "editor.recent_helper": "Кнопки нещодавніх таймерів і повідомлень не прив'язані до саундбара: вони належать тому саундбару JBL, який Home Assistant завантажив першим. Вмикайте це лише на картці цього саундбара.",
  "editor.loading": "Завантажую редактор…"
}, ka = {
  "card.name": "JBL Bar Card",
  "card.description": "Pilotez une JBL Bar 9.1 : source, volume, son, minuteurs, messages sur l'afficheur et état du système.",
  "tab.home": "Accueil",
  "tab.sound": "Son",
  "tab.timers": "Minuteurs",
  "tab.system": "Système",
  "header.power_on": "Allumer",
  "header.power_off": "Éteindre",
  "header.mode_smart": "Smart",
  "header.mode_standard": "Standard",
  "header.standby": "En veille",
  "header.unreachable": "Injoignable",
  "header.details": "Détails",
  "common.cancel": "Annuler",
  "common.confirm": "OK",
  "common.close": "Fermer",
  "common.dismiss": "Masquer",
  "common.none": "aucune",
  "common.unknown": "—",
  "banner.unavailable": "La télécommande web de la barre de son est injoignable. Vérifiez que la barre est alimentée et sur le réseau, et que la télécommande JBL Bar Toolkit y tourne.",
  "error.bar_unavailable": "La barre de son est injoignable : rien n'a été envoyé. Réessayez quand elle sera de nouveau en ligne.",
  "error.no_bar": "Aucune JBL Bar 9.1 trouvée. Ajoutez d'abord l'intégration JBL Bar 9.1 (jbl_bar_91), puis choisissez son lecteur multimédia dans l'éditeur de la carte.",
  "error.entity_not_found": "{entity} n'existe pas. Barres de son JBL trouvées : {bars}. Choisissez-en une comme entité dans l'éditeur de la carte.",
  "error.not_jbl": "{entity} n'est pas un lecteur multimédia de l'intégration JBL Bar 9.1 (jbl_bar_91). Barres de son JBL trouvées : {bars}. Choisissez-en une comme entité.",
  "error.connection_lost": "La connexion à Home Assistant a été perdue : la commande n'a peut-être pas atteint la barre de son. Réessayez.",
  "svc.refused": "La barre de son a refusé la commande : {error}",
  "svc.unreachable": "La télécommande web de la barre de son est injoignable : {error}",
  "svc.unavailable": "Ce réglage n'est pas disponible pour le moment.",
  "svc.not_reached": "La barre de son n'a pas confirmé le niveau demandé.",
  "svc.busy": "La barre de son exécute encore une autre commande. Réessayez quand elle sera terminée.",
  "svc.bass_offset_range": "La correction des basses va de -3 à +3 dB par pas de 0,5 dB.",
  "svc.unsupported_model": "La télécommande web JBL Bar Toolkit à cette adresse indique maintenant le modèle {model}. Seule la Bar 9.1 (bar91) est prise en charge.",
  "svc.display_one_length": "Choisissez un seul mode parmi « Répéter », « Durée » et « Permanent ».",
  "svc.display_when_on_unsupported": "Cette télécommande web JBL Bar Toolkit ne sait pas attendre que la barre de son soit allumée : mettez-la à jour.",
  "svc.display_duration": "La durée va de 1 seconde à 24 heures.",
  "svc.display_unsupported": "La télécommande web de la barre de son n'affiche pas encore de messages. Mettez à jour JBL Bar Toolkit sur la barre de son.",
  "svc.timer_duration": "La durée va de 1 seconde à 12 heures.",
  "svc.timer_ring": "La durée de sonnerie va de 3 secondes à 5 minutes.",
  "svc.timer_not_found": "Aucun minuteur nommé {name} n'est en cours.",
  "svc.timer_which": "Donnez le nom ou l'identifiant du minuteur, ou choisissez tous.",
  "svc.timer_unsupported": "La télécommande web de la barre de son n'a pas encore de minuteurs. Mettez à jour JBL Bar Toolkit sur la barre de son.",
  "svc.timer_extend_duration": "Le temps ajouté va de 1 seconde à 1 heure.",
  "svc.timer_none_running": "Aucun minuteur n'est en cours.",
  "svc.timer_extend_unsupported": "La télécommande web de la barre de son ne sait pas encore ajouter du temps à un minuteur. Mettez à jour JBL Bar Toolkit sur la barre de son.",
  "svc.restart_unsupported": "La télécommande web de la barre de son ne sait pas encore la redémarrer. Mettez à jour JBL Bar Toolkit sur la barre de son.",
  "svc.not_a_recent": "{entity} n'est pas un minuteur ou un message récent.",
  "config.invalid": "Configuration non valide.",
  "config.entity": "entity doit être le lecteur multimédia de la JBL Bar 9.1 (par exemple media_player.jbl_bar_9_1), reçu « {value} ».",
  "config.tabs_list": "tabs doit être une liste parmi : {allowed}.",
  "config.unknown_tab": "Onglet inconnu {value} dans tabs. Valeurs possibles : {allowed}.",
  "config.unknown_default_tab": "default_tab inconnu « {value} ». Valeurs possibles : {allowed}.",
  "config.layouts_map": "layouts doit associer un onglet à une disposition, par exemple layouts: {sound: mixer}.",
  "config.unknown_layout": "Disposition « {value} » inconnue pour l'onglet {tab}. Valeurs possibles : {allowed}.",
  "busy.generic": "La barre de son est occupée",
  "busy.running": "{action}…",
  "busy.from_remote": "(depuis la page web)",
  "action.power": "Mise en marche ou arrêt de la barre de son",
  "action.volume_up": "Augmentation du volume",
  "action.volume_down": "Baisse du volume",
  "action.mute": "Activation ou coupure du son",
  "action.input_tv": "Passage sur TV",
  "action.input_hdmi": "Passage sur HDMI",
  "action.input_bluetooth": "Passage sur Bluetooth",
  "action.media_play": "Lancement de la lecture",
  "action.media_pause": "Mise en pause",
  "action.media_stop": "Arrêt de la lecture",
  "action.media_next": "Piste suivante",
  "action.media_previous": "Piste précédente",
  "action.bass_next": "Réglage du niveau des basses",
  "action.center_next": "Réglage du canal central",
  "action.atmos_next": "Réglage de la hauteur Atmos",
  "action.rear_next": "Réglage des enceintes arrière",
  "action.night_toggle": "Changement du mode nuit",
  "action.smart": "Passage en mode Smart",
  "action.standard": "Passage en mode Standard",
  "action.eq_apply": "Application de l'égaliseur avant",
  "action.eq_reset": "Réinitialisation de l'égaliseur avant",
  "action.av_sync_set": "Réglage de la synchronisation audio",
  "action.bluetooth_pair": "Lancement de l'appairage Bluetooth",
  "action.sub_pair": "Appairage du caisson de basses",
  "action.calibrate": "Calibrage du son surround",
  "action.bar91.bass-offset.set": "Réglage de la correction des basses",
  "action.bar91.display-clock.set": "Mise à jour de l'horloge de l'afficheur",
  "action.bar91.timer.start": "Démarrage d'un minuteur",
  "action.bar91.timer.cancel": "Arrêt d'un minuteur",
  "action.bar91.timer.extend": "Ajout de temps à un minuteur",
  "action.bar91.display-message.show": "Affichage d'un message",
  "action.bar91.display-message.cancel": "Effacement d'un message",
  "action.bar91.system.reboot": "Redémarrage de la barre de son",
  "action.unknown": "Exécution de {action}",
  "editor.entity": "Barre de son (lecteur multimédia)",
  "editor.name": "Nom",
  "editor.name_helper": "Laissez vide pour utiliser le nom de l'appareil.",
  "editor.compact": "Compact (Accueil seulement, sans onglets)",
  "editor.keep_height": "Garder la hauteur de l'onglet par défaut (les autres onglets défilent à l'intérieur)",
  "editor.logo": "Image du logo (URL, ou none pour le badge dessiné)",
  "editor.tabs": "Onglets visibles",
  "editor.default_tab": "Onglet par défaut",
  "editor.advanced": "Avancé",
  "editor.layouts": "Disposition des onglets",
  "layout.home.classic": "Classique",
  "layout.home.remote": "Télécommande",
  "layout.home.media": "Lecteur multimédia",
  "layout.sound.classic": "Classique",
  "layout.sound.mixer": "Table de mixage",
  "layout.sound.cards": "Cartes",
  "layout.timers.classic": "Classique",
  "layout.timers.kitchen": "Minuteur de cuisine",
  "layout.timers.compact": "Compact",
  "layout.system.list": "Liste",
  "layout.system.map": "Carte des appareils",
  "layout.system.health": "État du système",
  "editor.recent": "Afficher les minuteurs et messages récents avec plusieurs barres de son",
  "editor.recent_helper": "Les boutons des minuteurs et messages récents ne sont liés à aucune barre de son : ils appartiennent à la première barre de son JBL chargée par Home Assistant. Activez cette option uniquement sur la carte de cette barre.",
  "editor.loading": "Chargement de l'éditeur…"
}, ja = {
  en: {
    "room.label": "Speakers",
    "room.rear_left": "Rear left",
    "room.rear_right": "Rear right",
    "room.bar": "Soundbar",
    "room.subwoofer": "Subwoofer",
    "room.bass": "Bass {level}/5",
    "room.rears_detached": "Rears detached",
    "room.rears_docked": "Rears docked",
    "room.battery_low": "Low battery",
    source: "Source",
    source_other: "Now playing from {source}",
    volume: "Volume",
    volume_down: "Volume down",
    volume_off: "Off",
    volume_up: "Volume up",
    mute: "Mute",
    mute_name: "Mute",
    unmute: "Unmute",
    muted: "Muted",
    smart_mode: "Smart mode",
    standard_mode: "Standard mode",
    night: "Night",
    pure_voice: "PureVoice",
    feedback_tone: "Tones",
    bass_boost: "Bass boost",
    moment: "Moment",
    deep_sleep: "Deep sleep",
    now_playing: "Now playing",
    via: "via {app}",
    previous: "Previous",
    play: "Play",
    pause: "Pause",
    stop: "Stop",
    next: "Next",
    standby_hint: "The soundbar is in standby. Turn it on to change the source or the volume.",
    power: "Power",
    reason_unreachable: "The soundbar is unreachable.",
    mode_unavailable: "{name} is unavailable right now."
  },
  uk: {
    "room.label": "Колонки",
    "room.rear_left": "Ліва задня",
    "room.rear_right": "Права задня",
    "room.bar": "Саундбар",
    "room.subwoofer": "Сабвуфер",
    "room.bass": "Баси {level}/5",
    "room.rears_detached": "Задні колонки зняті",
    "room.rears_docked": "Задні колонки на саундбарі",
    "room.battery_low": "Батарея сідає",
    source: "Джерело",
    source_other: "Зараз грає з {source}",
    volume: "Гучність",
    volume_down: "Тихіше",
    volume_off: "Вимкнено",
    volume_up: "Голосніше",
    mute: "Вимкнути звук",
    mute_name: "Без звуку",
    unmute: "Увімкнути звук",
    muted: "Звук вимкнено",
    smart_mode: "Режим Smart",
    standard_mode: "Режим Standard",
    night: "Нічний",
    pure_voice: "PureVoice",
    feedback_tone: "Сигнали",
    bass_boost: "Підсилення басів",
    moment: "Moment",
    deep_sleep: "Глибокий сон",
    now_playing: "Зараз грає",
    via: "через {app}",
    previous: "Попередній",
    play: "Відтворити",
    pause: "Пауза",
    stop: "Стоп",
    next: "Наступний",
    standby_hint: "Саундбар у режимі очікування. Увімкніть його, щоб змінити джерело чи гучність.",
    power: "Живлення",
    reason_unreachable: "Саундбар не на зв'язку.",
    mode_unavailable: "{name}: зараз недоступно."
  },
  fr: {
    "room.label": "Enceintes",
    "room.rear_left": "Arrière gauche",
    "room.rear_right": "Arrière droite",
    "room.bar": "Barre de son",
    "room.subwoofer": "Caisson de basses",
    "room.bass": "Basses {level}/5",
    "room.rears_detached": "Enceintes arrière détachées",
    "room.rears_docked": "Enceintes arrière sur la barre",
    "room.battery_low": "Batterie faible",
    source: "Source",
    source_other: "Lecture depuis {source}",
    volume: "Volume",
    volume_down: "Baisser le volume",
    volume_off: "Éteint",
    volume_up: "Monter le volume",
    mute: "Couper le son",
    mute_name: "Sourdine",
    unmute: "Rétablir le son",
    muted: "Son coupé",
    smart_mode: "Mode Smart",
    standard_mode: "Mode Standard",
    night: "Nuit",
    pure_voice: "PureVoice",
    feedback_tone: "Bips",
    bass_boost: "Basses boostées",
    moment: "Moment",
    deep_sleep: "Veille profonde",
    now_playing: "En cours de lecture",
    via: "via {app}",
    previous: "Précédent",
    play: "Lecture",
    pause: "Pause",
    stop: "Arrêt",
    next: "Suivant",
    standby_hint: "La barre de son est en veille. Allumez-la pour changer de source ou de volume.",
    power: "Marche/Arrêt",
    reason_unreachable: "La barre de son est injoignable.",
    mode_unavailable: "{name} : indisponible pour le moment."
  }
}, Aa = {
  en: {
    broadcast: "Broadcast",
    broadcast_off: "Off",
    broadcast_mono: "Mono",
    broadcast_stereo: "Stereo",
    sleep_timer: "Sleep timer (min)",
    sleep_timer_off: "Off",
    empty: "This soundbar does not report any sound settings.",
    db: "{value} dB",
    ms: "{value} ms",
    bass: "Bass",
    center: "Center",
    center_original: "Original",
    atmos: "Atmos height",
    atmos_low: "Low",
    atmos_mid: "Mid",
    atmos_high: "High",
    rear: "Rear speakers",
    rear_low: "Low",
    rear_mid: "Mid",
    rear_high: "High",
    rear_muted: "Mute",
    rear_docked_hint: "Take both rear speakers off the soundbar to change their level.",
    rear_unknown_hint: "The soundbar does not say whether the rear speakers are docked, so their level cannot change now.",
    audio_sync: "Audio sync",
    audio_sync_less: "Less audio delay",
    audio_sync_more: "More audio delay",
    audio_sync_source_hint: "Audio sync works only with the TV or HDMI input.",
    audio_sync_standby_hint: "Turn the soundbar on to adjust audio sync.",
    audio_sync_slow: "The soundbar is re-syncing the audio. This can take up to a minute.",
    eq: "Front EQ",
    eq_preset: "Preset",
    eq_custom: "Custom",
    eq_reset: "Reset EQ",
    eq_band_label: "Front EQ {band}",
    band_0: "125 Hz",
    band_1: "500 Hz",
    band_2: "2 kHz",
    band_3: "4 kHz",
    band_4: "8 kHz",
    preset_original: "Original",
    preset_less_bass: "Less bass",
    preset_clear_dialogue: "Clear dialogue",
    preset_softer_treble: "Softer treble",
    preset_warm: "Warm",
    preset_bright: "Bright",
    preset_vocal_focus: "Vocal focus",
    "status.active": "Active",
    "status.waiting": "Waiting",
    "status.off": "Off",
    "status.reset_needed": "Reset needed",
    "status.updating": "Updating",
    "status.ready": "Ready",
    "status.unavailable": "Unavailable",
    bass_offset: "Bass offset",
    bass_offset_less: "Less bass",
    bass_offset_more: "More bass",
    // Short option texts for narrow strips (only where the label is too long).
    atmos_mid_short: "Mid",
    rear_mid_short: "Mid",
    // Why a control is disabled.
    reason_unreachable: "The soundbar is unreachable.",
    reason_standby: "Turn the soundbar on to change this.",
    reason_unavailable: "The soundbar does not report this setting right now.",
    reason_preset_applying: "The preset is being applied. The EQ unlocks once it is set.",
    reason_bands_sending: "The EQ bands are still being sent. Pick a preset once they are set."
  },
  uk: {
    broadcast: "Трансляція",
    broadcast_off: "Вимк.",
    broadcast_mono: "Моно",
    broadcast_stereo: "Стерео",
    sleep_timer: "Таймер сну (хв)",
    sleep_timer_off: "Вимк.",
    empty: "Цей саундбар не повідомляє жодних налаштувань звуку.",
    db: "{value} дБ",
    ms: "{value} мс",
    bass: "Баси",
    center: "Центр",
    center_original: "Оригінал",
    atmos: "Висота Atmos",
    atmos_low: "Низько",
    atmos_mid: "Середньо",
    atmos_high: "Високо",
    rear: "Задні колонки",
    rear_low: "Тихо",
    rear_mid: "Середньо",
    rear_high: "Гучно",
    rear_muted: "Вимк.",
    rear_docked_hint: "Зніміть обидві задні колонки із саундбара, щоб змінити їхній рівень.",
    rear_unknown_hint: "Саундбар не повідомляє, чи задні колонки стоять на ньому, тому їхній рівень зараз змінити не можна.",
    audio_sync: "Синхронізація звуку",
    audio_sync_less: "Зменшити затримку звуку",
    audio_sync_more: "Збільшити затримку звуку",
    audio_sync_source_hint: "Синхронізація звуку працює лише з входом TV або HDMI.",
    audio_sync_standby_hint: "Увімкніть саундбар, щоб налаштувати синхронізацію звуку.",
    audio_sync_slow: "Саундбар заново синхронізує звук. Це може тривати до хвилини.",
    eq: "Фронтальний еквалайзер",
    eq_preset: "Пресет",
    eq_custom: "Власний",
    eq_reset: "Скинути еквалайзер",
    eq_band_label: "Фронтальний еквалайзер {band}",
    band_0: "125 Гц",
    band_1: "500 Гц",
    band_2: "2 кГц",
    band_3: "4 кГц",
    band_4: "8 кГц",
    preset_original: "Оригінал",
    preset_less_bass: "Менше басів",
    preset_clear_dialogue: "Чіткі діалоги",
    preset_softer_treble: "М'якші високі",
    preset_warm: "Теплий",
    preset_bright: "Яскравий",
    preset_vocal_focus: "Акцент на голосі",
    "status.active": "Працює",
    "status.waiting": "Чекає",
    "status.off": "Вимкнено",
    "status.reset_needed": "Потрібне скидання",
    "status.updating": "Оновлюється",
    "status.ready": "Готовий",
    "status.unavailable": "Недоступний",
    bass_offset: "Корекція басів",
    bass_offset_less: "Менше басів",
    bass_offset_more: "Більше басів",
    atmos_mid_short: "Серед.",
    rear_mid_short: "Серед.",
    reason_unreachable: "Саундбар не на зв'язку.",
    reason_standby: "Увімкніть саундбар, щоб змінити це налаштування.",
    reason_unavailable: "Саундбар зараз не повідомляє це налаштування.",
    reason_preset_applying: "Пресет застосовується. Еквалайзер розблокується, щойно він встановиться.",
    reason_bands_sending: "Смуги еквалайзера ще надсилаються. Виберіть пресет, щойно вони встановляться."
  },
  fr: {
    broadcast: "Diffusion",
    broadcast_off: "Désactivée",
    broadcast_mono: "Mono",
    broadcast_stereo: "Stéréo",
    sleep_timer: "Minuterie de veille (min)",
    sleep_timer_off: "Désactivée",
    empty: "Cette barre de son n'indique aucun réglage du son.",
    db: "{value} dB",
    ms: "{value} ms",
    bass: "Basses",
    center: "Centre",
    center_original: "Original",
    atmos: "Hauteur Atmos",
    atmos_low: "Basse",
    atmos_mid: "Moyenne",
    atmos_high: "Haute",
    rear: "Enceintes arrière",
    rear_low: "Bas",
    rear_mid: "Moyen",
    rear_high: "Fort",
    rear_muted: "Coupé",
    rear_docked_hint: "Détachez les deux enceintes arrière de la barre de son pour changer leur niveau.",
    rear_unknown_hint: "La barre de son n'indique pas si les enceintes arrière sont attachées : leur niveau ne peut pas être changé pour l'instant.",
    audio_sync: "Synchronisation audio",
    audio_sync_less: "Réduire le décalage audio",
    audio_sync_more: "Augmenter le décalage audio",
    audio_sync_source_hint: "La synchronisation audio ne fonctionne qu'avec l'entrée TV ou HDMI.",
    audio_sync_standby_hint: "Allumez la barre de son pour régler la synchronisation audio.",
    audio_sync_slow: "La barre de son resynchronise le son. Cela peut prendre jusqu'à une minute.",
    eq: "Égaliseur avant",
    eq_preset: "Préréglage",
    eq_custom: "Personnalisé",
    eq_reset: "Réinitialiser l'égaliseur",
    eq_band_label: "Égaliseur avant {band}",
    band_0: "125 Hz",
    band_1: "500 Hz",
    band_2: "2 kHz",
    band_3: "4 kHz",
    band_4: "8 kHz",
    preset_original: "Original",
    preset_less_bass: "Moins de basses",
    preset_clear_dialogue: "Dialogues clairs",
    preset_softer_treble: "Aigus adoucis",
    preset_warm: "Chaud",
    preset_bright: "Brillant",
    preset_vocal_focus: "Voix en avant",
    "status.active": "Actif",
    "status.waiting": "En attente",
    "status.off": "Désactivé",
    "status.reset_needed": "Réinitialisation requise",
    "status.updating": "Mise à jour",
    "status.ready": "Prêt",
    "status.unavailable": "Indisponible",
    bass_offset: "Correction des basses",
    bass_offset_less: "Moins de basses",
    bass_offset_more: "Plus de basses",
    atmos_mid_short: "Moy.",
    rear_mid_short: "Moyen",
    reason_unreachable: "La barre de son est injoignable.",
    reason_standby: "Allumez la barre de son pour modifier ce réglage.",
    reason_unavailable: "La barre de son n'indique pas ce réglage pour l'instant.",
    reason_preset_applying: "Le préréglage est en cours d'application. L'égaliseur se débloque une fois celui-ci appliqué.",
    reason_bands_sending: "Les bandes de l'égaliseur sont encore en cours d'envoi. Choisissez un préréglage une fois qu'elles sont appliquées."
  }
}, Sa = {
  en: {
    timers_title: "Timers",
    unavailable: "Timers can't be read while the soundbar is unreachable.",
    no_timers: "No timer is running.",
    unnamed: "Timer",
    ringing: "Time's up!",
    stop: "Stop",
    stop_label: "Stop {name}",
    add_minute: "+1 min",
    add_minute_label: "Add 1 minute to {name}",
    cancel_timer: "Cancel {name}",
    ends_at: "ends at {time}",
    countdown_on_bar: "Time left shown on the bar",
    sound_off: "Silent",
    sound_unless_tv: "Rings unless you're watching TV",
    sound_always: "Rings",
    stop_all: "Stop all",
    stop_all_title: "Stop all timers?",
    stop_all_message: "Every running and ringing timer on the soundbar stops.",
    start: "Start a timer",
    quick_min: "{n} min",
    quick_label: "Start a {n}-minute timer",
    custom: "Custom",
    custom_label: "Custom timer",
    name: "Name (optional)",
    name_preview: "On the bar: {text}",
    name_hint: "Letters, digits, space and - . ' only. Each running timer needs its own name.",
    minutes: "Minutes",
    sound: "Sound",
    sound_opt_off: "Off",
    sound_opt_unless_tv: "Not on TV",
    sound_opt_always: "Always",
    show_time_left: "Show time left on the bar",
    start_button: "Start",
    close_form: "Close",
    err_unnamed_running: "A timer without a name is already running. Open Custom and give the new timer a name, or stop the running one first.",
    err_name_taken: "A timer named {name} is already running. Pick another name.",
    err_too_many: "The soundbar runs at most {max} timers. Stop one first.",
    err_minutes: "Enter whole minutes from 1 to {max} (12 hours).",
    err_name_chars: "The bar can't show these characters: {chars}. Use letters, digits, space and - . ' only.",
    recent_timers: "Recent timers",
    recent_messages: "Recent messages",
    recent_hint: "Tap to start again. Long-press or × to forget.",
    forget: "Forget {label}",
    restart_label: "Start {label} again",
    messages_title: "Messages on the display",
    messages_unavailable: "Messages can't be read while the soundbar is unreachable.",
    no_messages: "No message on the display.",
    msg_showing: "On display",
    msg_waiting: "Waiting",
    msg_held: "Waits for the bar",
    msg_passes_one: "{count} pass left",
    msg_passes_few: "{count} passes left",
    msg_passes_many: "{count} passes left",
    msg_passes_other: "{count} passes left",
    msg_until: "until {time}",
    msg_forever: "until cleared",
    msg_held_for: "for {length} once the bar is on",
    msg_when_on: "when the bar is on",
    clear_message: "Clear {text}",
    clear_all: "Clear all",
    clear_all_title: "Clear all messages?",
    clear_all_message: "Every message on the display is removed. Timers keep running.",
    compose: "New message",
    text: "Text",
    text_placeholder: "Hello",
    counter: "{n}/{max}",
    preview_label: "Preview on the display",
    msg_bad_chars: "The display can't show these characters: {chars}. Use letters A–Z, digits, space and - . ' only.",
    msg_too_long: "The display shows {max} characters; this text has {n} in capitals. Shorten it.",
    mode: "How long to show it",
    mode_repeat: "Repeat",
    mode_duration: "Timed",
    mode_forever: "Until cleared",
    repeat_times_one: "{count} time",
    repeat_times_few: "{count} times",
    repeat_times_many: "{count} times",
    repeat_times_other: "{count} times",
    repeat_less: "Fewer times",
    repeat_more: "More times",
    duration: "Show for",
    len_min: "{n} min",
    len_h: "{n} h",
    len_h_min: "{h} h {m} min",
    clear_on_key: "Clear by remote key",
    when_on: "When the bar is on",
    when_on_hint: "In standby the message waits and shows when the bar turns on.",
    when_on_unsupported: "This remote cannot hold a message until the bar is on, so that option is hidden now. Send the message again; update the JBL Bar Toolkit on the bar to get the option back.",
    msg_too_long_live: "Longer than the {max} characters the display shows.",
    send: "Send",
    clock_title: "Clock on the display",
    clock: "Clock",
    clock_when: "Shows",
    clock_standby: "In standby",
    clock_always: "Always",
    cancel_short: "Cancel",
    clear_short: "Clear",
    forget_short: "Forget",
    reason_unreachable: "The soundbar is unreachable.",
    reason_no_text: "Type a text first.",
    reason_clock_unknown: "The clock's state is unknown.",
    reason_clock_when_unavailable: 'The "Shows" setting is unavailable.',
    reason_repeat_min: "The message shows at least once.",
    reason_repeat_max: "The message repeats at most {max} times."
  },
  uk: {
    timers_title: "Таймери",
    unavailable: "Таймери не видно, поки саундбар не на зв'язку.",
    no_timers: "Жоден таймер не запущено.",
    unnamed: "Таймер",
    ringing: "Час вийшов!",
    stop: "Зупинити",
    stop_label: "Зупинити {name}",
    add_minute: "+1 хв",
    add_minute_label: "Додати 1 хвилину до {name}",
    cancel_timer: "Скасувати {name}",
    ends_at: "завершиться о {time}",
    countdown_on_bar: "Залишок часу видно на дисплеї",
    sound_off: "Без звуку",
    sound_unless_tv: "Дзвонить, якщо ви не дивитеся TV",
    sound_always: "Дзвонить",
    stop_all: "Зупинити всі",
    stop_all_title: "Зупинити всі таймери?",
    stop_all_message: "Зупиняться всі таймери на саундбарі, і ті, що йдуть, і ті, що дзвонять.",
    start: "Запустити таймер",
    quick_min: "{n} хв",
    quick_label: "Запустити таймер на {n} хв",
    custom: "Свій",
    custom_label: "Свій таймер",
    name: "Назва (необов'язково)",
    name_preview: "На дисплеї: {text}",
    name_hint: "Лише латинські літери, цифри, пробіл і - . '. Кожен запущений таймер потребує власної назви.",
    minutes: "Хвилини",
    sound: "Звук",
    sound_opt_off: "Вимк.",
    sound_opt_unless_tv: "Крім TV",
    sound_opt_always: "Завжди",
    show_time_left: "Показувати залишок часу на дисплеї",
    start_button: "Запустити",
    close_form: "Закрити",
    err_unnamed_running: "Таймер без назви вже запущено. Відкрийте «Свій» і дайте новому таймеру назву або спершу зупиніть запущений.",
    err_name_taken: "Таймер {name} уже запущено. Виберіть іншу назву.",
    err_too_many: "Саундбар тримає не більше {max} таймерів. Спершу зупиніть один із них.",
    err_minutes: "Введіть ціле число хвилин від 1 до {max} (12 годин).",
    err_name_chars: "Дисплей не покаже такі символи: {chars}. Використовуйте лише латинські літери, цифри, пробіл і - . '",
    recent_timers: "Нещодавні таймери",
    recent_messages: "Нещодавні повідомлення",
    recent_hint: "Натисніть, щоб запустити знову. Утримуйте або натисніть ×, щоб забути.",
    forget: "Забути {label}",
    restart_label: "Запустити {label} знову",
    messages_title: "Повідомлення на дисплеї",
    messages_unavailable: "Повідомлення не видно, поки саундбар не на зв'язку.",
    no_messages: "На дисплеї немає повідомлень.",
    msg_showing: "На дисплеї",
    msg_waiting: "У черзі",
    msg_held: "Чекає на ввімкнення",
    msg_passes_one: "залишився {count} показ",
    msg_passes_few: "залишилося {count} покази",
    msg_passes_many: "залишилося {count} показів",
    msg_passes_other: "залишилося {count} показу",
    msg_until: "до {time}",
    msg_forever: "доки не приберуть",
    msg_held_for: "{length} після ввімкнення саундбара",
    msg_when_on: "коли саундбар увімкнений",
    clear_message: "Прибрати «{text}»",
    clear_all: "Прибрати всі",
    clear_all_title: "Прибрати всі повідомлення?",
    clear_all_message: "Усі повідомлення зникнуть із дисплея. Таймери працюватимуть далі.",
    compose: "Нове повідомлення",
    text: "Текст",
    text_placeholder: "Hello",
    counter: "{n}/{max}",
    preview_label: "Так це виглядатиме на дисплеї",
    msg_bad_chars: "Дисплей не покаже такі символи: {chars}. Використовуйте лише латинські літери, цифри, пробіл і - . '",
    msg_too_long: "Дисплей вміщує {max} символів, а цей текст великими літерами має {n}. Скоротіть його.",
    mode: "Скільки показувати",
    mode_repeat: "Повтори",
    mode_duration: "Час",
    mode_forever: "Постійно",
    repeat_times_one: "{count} раз",
    repeat_times_few: "{count} рази",
    repeat_times_many: "{count} разів",
    repeat_times_other: "{count} разу",
    repeat_less: "Менше разів",
    repeat_more: "Більше разів",
    duration: "Показувати",
    len_min: "{n} хв",
    len_h: "{n} год",
    len_h_min: "{h} год {m} хв",
    clear_on_key: "Прибрати кнопкою пульта",
    when_on: "Коли саундбар увімкнений",
    when_on_hint: "У режимі очікування повідомлення чекає і з'явиться, щойно саундбар увімкнеться.",
    when_on_unsupported: "Цей веб-пульт не вміє притримати повідомлення до ввімкнення саундбара, тож цей параметр приховано. Надішліть повідомлення ще раз; щоб повернути параметр, оновіть JBL Bar Toolkit на саундбарі.",
    msg_too_long_live: "Довше за {max} символів, які вміщує дисплей.",
    send: "Надіслати",
    clock_title: "Годинник на дисплеї",
    clock: "Годинник",
    clock_when: "Коли показувати",
    clock_standby: "У режимі очікування",
    clock_always: "Завжди",
    cancel_short: "Скасувати",
    clear_short: "Прибрати",
    forget_short: "Забути",
    reason_unreachable: "Саундбар не на зв'язку.",
    reason_no_text: "Спершу введіть текст.",
    reason_clock_unknown: "Невідомо, чи увімкнений годинник.",
    reason_clock_when_unavailable: "Налаштування «Коли показувати» недоступне.",
    reason_repeat_min: "Повідомлення показується щонайменше один раз.",
    reason_repeat_max: "Повідомлення можна повторити щонайбільше {max} разів."
  },
  fr: {
    timers_title: "Minuteurs",
    unavailable: "Impossible de lire les minuteurs tant que la barre de son est injoignable.",
    no_timers: "Aucun minuteur en cours.",
    unnamed: "Minuteur",
    ringing: "Temps écoulé !",
    stop: "Arrêter",
    stop_label: "Arrêter {name}",
    add_minute: "+1 min",
    add_minute_label: "Ajouter 1 minute à {name}",
    cancel_timer: "Annuler {name}",
    ends_at: "fin à {time}",
    countdown_on_bar: "Temps restant affiché sur l'afficheur",
    sound_off: "Silencieux",
    sound_unless_tv: "Sonne sauf si vous regardez la TV",
    sound_always: "Sonne",
    stop_all: "Tout arrêter",
    stop_all_title: "Arrêter tous les minuteurs ?",
    stop_all_message: "Tous les minuteurs de la barre de son s'arrêtent, en cours ou en train de sonner.",
    start: "Lancer un minuteur",
    quick_min: "{n} min",
    quick_label: "Lancer un minuteur de {n} min",
    custom: "Perso",
    custom_label: "Minuteur perso",
    name: "Nom (facultatif)",
    name_preview: "Sur l'afficheur : {text}",
    name_hint: "Lettres, chiffres, espace et - . ' uniquement. Chaque minuteur en cours doit avoir son propre nom.",
    minutes: "Minutes",
    sound: "Son",
    sound_opt_off: "Aucun",
    sound_opt_unless_tv: "Sauf TV",
    sound_opt_always: "Toujours",
    show_time_left: "Afficher le temps restant sur l'afficheur",
    start_button: "Lancer",
    close_form: "Fermer",
    err_unnamed_running: "Un minuteur sans nom tourne déjà. Ouvrez « Perso » et donnez un nom au nouveau minuteur, ou arrêtez d'abord celui en cours.",
    err_name_taken: "Un minuteur nommé {name} tourne déjà. Choisissez un autre nom.",
    err_too_many: "La barre de son gère au plus {max} minuteurs. Arrêtez-en un d'abord.",
    err_minutes: "Saisissez un nombre entier de minutes entre 1 et {max} (12 heures).",
    err_name_chars: "L'afficheur ne peut pas montrer ces caractères : {chars}. Utilisez uniquement lettres, chiffres, espace et - . '",
    recent_timers: "Minuteurs récents",
    recent_messages: "Messages récents",
    recent_hint: "Touchez pour relancer. Appui long ou × pour oublier.",
    forget: "Oublier {label}",
    restart_label: "Relancer {label}",
    messages_title: "Messages sur l'afficheur",
    messages_unavailable: "Impossible de lire les messages tant que la barre de son est injoignable.",
    no_messages: "Aucun message sur l'afficheur.",
    msg_showing: "Affiché",
    msg_waiting: "En attente",
    msg_held: "Attend l'allumage",
    msg_passes_one: "encore {count} passage",
    msg_passes_few: "encore {count} passages",
    msg_passes_many: "encore {count} passages",
    msg_passes_other: "encore {count} passages",
    msg_until: "jusqu'à {time}",
    msg_forever: "jusqu'à effacement",
    msg_held_for: "{length} une fois la barre de son allumée",
    msg_when_on: "quand la barre de son est allumée",
    clear_message: "Effacer « {text} »",
    clear_all: "Tout effacer",
    clear_all_title: "Effacer tous les messages ?",
    clear_all_message: "Tous les messages disparaissent de l'afficheur. Les minuteurs continuent.",
    compose: "Nouveau message",
    text: "Texte",
    text_placeholder: "Bonjour",
    counter: "{n}/{max}",
    preview_label: "Aperçu sur l'afficheur",
    msg_bad_chars: "L'afficheur ne peut pas montrer ces caractères : {chars}. Utilisez uniquement lettres A–Z, chiffres, espace et - . '",
    msg_too_long: "L'afficheur montre {max} caractères ; ce texte en compte {n} en majuscules. Raccourcissez-le.",
    mode: "Durée d'affichage",
    mode_repeat: "Répéter",
    mode_duration: "Durée",
    mode_forever: "Permanent",
    repeat_times_one: "{count} fois",
    repeat_times_few: "{count} fois",
    repeat_times_many: "{count} fois",
    repeat_times_other: "{count} fois",
    repeat_less: "Moins de fois",
    repeat_more: "Plus de fois",
    duration: "Afficher",
    len_min: "{n} min",
    len_h: "{n} h",
    len_h_min: "{h} h {m} min",
    clear_on_key: "Effacer par une touche",
    when_on: "Quand la barre de son est allumée",
    when_on_hint: "En veille, le message attend et s'affiche dès que la barre de son s'allume.",
    when_on_unsupported: "Cette télécommande web ne sait pas garder un message jusqu'à l'allumage de la barre de son : l'option est masquée. Renvoyez le message ; mettez à jour JBL Bar Toolkit sur la barre de son pour la retrouver.",
    msg_too_long_live: "Plus long que les {max} caractères de l'afficheur.",
    send: "Envoyer",
    clock_title: "Horloge sur l'afficheur",
    clock: "Horloge",
    clock_when: "Affichage",
    clock_standby: "En veille",
    clock_always: "Toujours",
    cancel_short: "Annuler",
    clear_short: "Effacer",
    forget_short: "Oublier",
    reason_unreachable: "La barre de son est injoignable.",
    reason_no_text: "Saisissez d'abord un texte.",
    reason_clock_unknown: "L'état de l'horloge est inconnu.",
    reason_clock_when_unavailable: "Le réglage « Affichage » est indisponible.",
    reason_repeat_min: "Le message s'affiche au moins une fois.",
    reason_repeat_max: "Le message se répète au plus {max} fois."
  }
}, Ta = {
  en: {
    audio_format: "Audio format",
    firmware: "Firmware",
    play_medium: "Playing from",
    power_on_time: "Powered on",
    playback_time: "Played",
    hours: "{value} h",
    empty: "This soundbar reports no system information.",
    status: "Status",
    percent: "{value}%",
    turn_on_first: "Turn the soundbar on first.",
    unavailable: "Not available right now.",
    "battery.title": "Rear speaker battery low",
    "battery.left": "Rear left: {level}",
    "battery.right": "Rear right: {level}",
    "battery.fix": "Put both rear speakers back on the ends of the soundbar: they charge while docked. Detach them again for surround sound once they are charged.",
    "battery.charging": "The rear speakers are on the soundbar and charging.",
    cpu: "CPU",
    memory: "Memory",
    temperature: "Temperature",
    wifi: "Wi-Fi",
    wifi_signal: "Wi-Fi signal",
    "wifi.excellent": "Excellent",
    "wifi.good": "Good",
    "wifi.fair": "Fair",
    "wifi.weak": "Weak",
    uptime: "Uptime",
    "uptime.days": "{days} d {hours} h",
    "uptime.hours": "{hours} h {minutes} min",
    "uptime.minutes": "{minutes} min",
    mode_after_standby: "After standby",
    mode_after_standby_hint: "The sound mode the soundbar uses when it wakes up from standby.",
    "disabled.summary": "{names}: turned off in Home Assistant",
    "disabled.how": "These sensors are disabled by default. To show one, open Settings → Devices & services → JBL Bar 9.1 and the soundbar's device page. Under Diagnostic, open the entities that are not shown, pick the sensor, open its settings (gear icon), turn on Enabled and select Update. It appears here after about 30 seconds.",
    "bt.title": "Bluetooth",
    "bt.no_device": "No device connected",
    "bt.connected": "Connected",
    "bt.not_connected": "Not connected",
    "bt.pair": "Pair a device",
    "bt.switch": "Switch to Bluetooth",
    "bt.needs_source": "Pairing works only while Bluetooth is the source.",
    "bt.pairing_hint": "The soundbar is ready to pair. Open the Bluetooth settings on your phone or tablet and pick the soundbar in the list.",
    "cal.title": "Surround calibration",
    "cal.idle": "Not running",
    "cal.step_starting": "Step {step} starting…",
    "cal.starting_in": "Starting in {seconds} s…",
    "cal.measuring": "Measuring…",
    "cal.step1_done": "Step 1 done",
    "cal.done": "Calibration done",
    "cal.failed": "Failed",
    "cal.cancelled": "Cancelled",
    "cal.start": "Start calibration",
    "cal.start_step2": "Start step 2",
    "cal.retry": "Try again",
    "cal.running": "Measuring…",
    "cal.hint_step1": "Step 1: put both rear speakers near your listening position. Keep the room quiet: the soundbar measures for about 35 seconds.",
    "cal.hint_step2": "Step 2: put the rear speakers where they will stay, behind or beside you. Keep the room quiet: the soundbar measures for about 35 seconds.",
    "cal.hint_running": "Keep the room quiet until the soundbar finishes (about 35 seconds).",
    "cal.needs_undock": "Detach both rear speakers from the soundbar first.",
    "cal.wait_sub": "Wait until subwoofer pairing ends.",
    "sub.title": "Subwoofer",
    "sub.connected": "Connected",
    "sub.not_connected": "Not connected",
    "sub.reconnecting": "Reconnecting",
    "sub.pairing": "Pairing",
    "sub.no_status": "No recent status",
    "sub.pair": "Pair subwoofer",
    "sub.pairing_hint": "Now hold the pairing button on the subwoofer until its light flashes white quickly. The soundbar waits up to 3 minutes.",
    "sub.wait_cal": "Wait until the calibration ends.",
    "restart.title": "Restart",
    "restart.button": "Restart soundbar",
    "restart.hint": "Use this when the soundbar stops responding.",
    "restart.confirm_title": "Restart the soundbar?",
    "restart.confirm_message": "It stops playing, switches off and starts again. Home Assistant cannot reach it until it is back.",
    "restart.confirm": "Restart"
  },
  uk: {
    audio_format: "Формат аудіо",
    firmware: "Прошивка",
    play_medium: "Грає з",
    power_on_time: "Увімкнено",
    playback_time: "Відтворено",
    hours: "{value} год",
    empty: "Цей саундбар не передає системної інформації.",
    status: "Стан",
    percent: "{value}%",
    turn_on_first: "Спершу увімкніть саундбар.",
    unavailable: "Зараз недоступно.",
    "battery.title": "Задні колонки розряджаються",
    "battery.left": "Ліва задня: {level}",
    "battery.right": "Права задня: {level}",
    "battery.fix": "Поставте обидві задні колонки на краї саундбара: вони заряджаються, коли стоять на ньому. Коли зарядяться, зніміть їх знову для об'ємного звуку.",
    "battery.charging": "Задні колонки стоять на саундбарі й заряджаються.",
    cpu: "Процесор",
    memory: "Пам'ять",
    temperature: "Температура",
    wifi: "Wi-Fi",
    wifi_signal: "Сигнал Wi-Fi",
    "wifi.excellent": "Відмінний",
    "wifi.good": "Добрий",
    "wifi.fair": "Середній",
    "wifi.weak": "Слабкий",
    uptime: "Час роботи",
    "uptime.days": "{days} д {hours} год",
    "uptime.hours": "{hours} год {minutes} хв",
    "uptime.minutes": "{minutes} хв",
    mode_after_standby: "Після очікування",
    mode_after_standby_hint: "Режим звуку, у якому саундбар прокидається з режиму очікування.",
    "disabled.summary": "{names}: вимкнено в Home Assistant",
    "disabled.how": "Ці датчики типово вимкнені. Щоб показати датчик, відкрийте «Налаштування» → «Пристрої та служби» → JBL Bar 9.1 і сторінку саундбара. У блоці «Діагностика» розгорніть приховані сутності, виберіть датчик, відкрийте його налаштування (шестерня), увімкніть «Увімкнено» й натисніть «Оновити». Він з'явиться тут приблизно за 30 секунд.",
    "bt.title": "Bluetooth",
    "bt.no_device": "Немає підключеного пристрою",
    "bt.connected": "Підключено",
    "bt.not_connected": "Не підключено",
    "bt.pair": "Сполучити пристрій",
    "bt.switch": "Перейти на Bluetooth",
    "bt.needs_source": "Сполучення працює, лише коли джерело — Bluetooth.",
    "bt.pairing_hint": "Саундбар готовий до сполучення. Відкрийте налаштування Bluetooth на телефоні чи планшеті й виберіть саундбар у списку.",
    "cal.title": "Калібрування об'ємного звуку",
    "cal.idle": "Не виконується",
    "cal.step_starting": "Починається крок {step}…",
    "cal.starting_in": "Старт за {seconds} с…",
    "cal.measuring": "Вимірювання…",
    "cal.step1_done": "Крок 1 виконано",
    "cal.done": "Калібрування завершено",
    "cal.failed": "Не вдалося",
    "cal.cancelled": "Скасовано",
    "cal.start": "Почати калібрування",
    "cal.start_step2": "Почати крок 2",
    "cal.retry": "Спробувати ще раз",
    "cal.running": "Вимірювання…",
    "cal.hint_step1": "Крок 1: поставте обидві задні колонки біля місця, де ви слухаєте. У кімнаті має бути тихо: саундбар вимірює близько 35 секунд.",
    "cal.hint_step2": "Крок 2: поставте задні колонки туди, де вони стоятимуть, — позаду або обабіч вас. У кімнаті має бути тихо: саундбар вимірює близько 35 секунд.",
    "cal.hint_running": "Не шуміть, доки саундбар не закінчить (близько 35 секунд).",
    "cal.needs_undock": "Спершу зніміть обидві задні колонки із саундбара.",
    "cal.wait_sub": "Зачекайте, доки закінчиться сполучення сабвуфера.",
    "sub.title": "Сабвуфер",
    "sub.connected": "Підключено",
    "sub.not_connected": "Не підключено",
    "sub.reconnecting": "Перепідключення",
    "sub.pairing": "Сполучення",
    "sub.no_status": "Немає свіжих даних",
    "sub.pair": "Сполучити сабвуфер",
    "sub.pairing_hint": "Тепер утримуйте кнопку сполучення на сабвуфері, доки його індикатор не почне швидко блимати білим. Саундбар чекає до 3 хвилин.",
    "sub.wait_cal": "Зачекайте, доки закінчиться калібрування.",
    "restart.title": "Перезапуск",
    "restart.button": "Перезапустити саундбар",
    "restart.hint": "Знадобиться, якщо саундбар перестав відповідати.",
    "restart.confirm_title": "Перезапустити саундбар?",
    "restart.confirm_message": "Він перестане грати, вимкнеться й увімкнеться знову. Home Assistant не бачитиме його, доки він не запуститься.",
    "restart.confirm": "Перезапустити"
  },
  fr: {
    audio_format: "Format audio",
    firmware: "Micrologiciel",
    play_medium: "Lecture depuis",
    power_on_time: "Allumée",
    playback_time: "Lecture",
    hours: "{value} h",
    empty: "Cette barre de son ne transmet aucune information système.",
    status: "État",
    percent: "{value} %",
    turn_on_first: "Allumez d'abord la barre de son.",
    unavailable: "Indisponible pour le moment.",
    "battery.title": "Batterie des enceintes arrière faible",
    "battery.left": "Arrière gauche : {level}",
    "battery.right": "Arrière droite : {level}",
    "battery.fix": "Remettez les deux enceintes arrière aux extrémités de la barre de son : elles se rechargent quand elles y sont fixées. Détachez-les de nouveau pour le son surround une fois chargées.",
    "battery.charging": "Les enceintes arrière sont sur la barre de son et se rechargent.",
    cpu: "Processeur",
    memory: "Mémoire",
    temperature: "Température",
    wifi: "Wi-Fi",
    wifi_signal: "Signal Wi-Fi",
    "wifi.excellent": "Excellent",
    "wifi.good": "Bon",
    "wifi.fair": "Moyen",
    "wifi.weak": "Faible",
    uptime: "Allumée depuis",
    "uptime.days": "{days} j {hours} h",
    "uptime.hours": "{hours} h {minutes} min",
    "uptime.minutes": "{minutes} min",
    mode_after_standby: "Après la veille",
    mode_after_standby_hint: "Le mode sonore que la barre de son reprend en sortant de veille.",
    "disabled.summary": "{names} : désactivé dans Home Assistant",
    "disabled.how": "Ces capteurs sont désactivés par défaut. Pour en afficher un, ouvrez « Paramètres » → « Appareils et services » → JBL Bar 9.1, puis la page de l'appareil. Sous « Diagnostic », dépliez les entités masquées, choisissez le capteur, ouvrez ses paramètres (roue dentée), activez l'option « Activé » et choisissez « Mettre à jour ». Il apparaît ici au bout d'environ 30 secondes.",
    "bt.title": "Bluetooth",
    "bt.no_device": "Aucun appareil connecté",
    "bt.connected": "Connecté",
    "bt.not_connected": "Non connecté",
    "bt.pair": "Appairer un appareil",
    "bt.switch": "Passer en Bluetooth",
    "bt.needs_source": "L'appairage ne fonctionne que lorsque la source est Bluetooth.",
    "bt.pairing_hint": "La barre de son est prête pour l'appairage. Ouvrez les réglages Bluetooth de votre téléphone ou tablette et choisissez la barre de son dans la liste.",
    "cal.title": "Calibrage du surround",
    "cal.idle": "Inactif",
    "cal.step_starting": "Début de l'étape {step}…",
    "cal.starting_in": "Démarrage dans {seconds} s…",
    "cal.measuring": "Mesure en cours…",
    "cal.step1_done": "Étape 1 terminée",
    "cal.done": "Calibrage terminé",
    "cal.failed": "Échec",
    "cal.cancelled": "Annulé",
    "cal.start": "Lancer le calibrage",
    "cal.start_step2": "Lancer l'étape 2",
    "cal.retry": "Réessayer",
    "cal.running": "Mesure en cours…",
    "cal.hint_step1": "Étape 1 : placez les deux enceintes arrière près de votre place d'écoute. Gardez le silence : la barre de son mesure pendant environ 35 secondes.",
    "cal.hint_step2": "Étape 2 : placez les enceintes arrière à leur emplacement définitif, derrière ou à côté de vous. Gardez le silence : la barre de son mesure pendant environ 35 secondes.",
    "cal.hint_running": "Gardez le silence jusqu'à la fin de la mesure (environ 35 secondes).",
    "cal.needs_undock": "Détachez d'abord les deux enceintes arrière de la barre de son.",
    "cal.wait_sub": "Attendez la fin de l'appairage du caisson de basses.",
    "sub.title": "Caisson de basses",
    "sub.connected": "Connecté",
    "sub.not_connected": "Non connecté",
    "sub.reconnecting": "Reconnexion",
    "sub.pairing": "Appairage",
    "sub.no_status": "Pas d'état récent",
    "sub.pair": "Appairer le caisson de basses",
    "sub.pairing_hint": "Maintenez maintenant le bouton d'appairage du caisson de basses jusqu'à ce que son voyant clignote rapidement en blanc. La barre de son attend jusqu'à 3 minutes.",
    "sub.wait_cal": "Attendez la fin du calibrage.",
    "restart.title": "Redémarrage",
    "restart.button": "Redémarrer la barre de son",
    "restart.hint": "À utiliser quand la barre de son ne répond plus.",
    "restart.confirm_title": "Redémarrer la barre de son ?",
    "restart.confirm_message": "Elle arrête la lecture, s'éteint puis redémarre. Home Assistant ne peut plus la joindre jusqu'à son retour.",
    "restart.confirm": "Redémarrer"
  }
}, La = {
  en: {
    map: "Your speakers",
    tap_hint: "Tap a device to pair or calibrate it.",
    no_device: "No device",
    calibration: "Calibration",
    charging: "Charging",
    details: "Details",
    unreachable: "The soundbar is unreachable.",
    metrics: "Diagnostics",
    "metric.cpu": "CPU {value}",
    "metric.memory": "RAM {value}",
    "metric.wifi": "Wi-Fi {value}",
    "metric.uptime": "up {value}",
    "metric.mode_after_standby": "after standby: {value}",
    restart: "Restart soundbar…"
  },
  uk: {
    map: "Ваші колонки",
    tap_hint: "Торкніться пристрою, щоб сполучити чи відкалібрувати його.",
    no_device: "Немає пристрою",
    calibration: "Калібрування",
    charging: "Заряджається",
    details: "Докладніше",
    unreachable: "Саундбар не на зв'язку.",
    metrics: "Діагностика",
    "metric.cpu": "ЦП {value}",
    "metric.memory": "ОЗП {value}",
    "metric.wifi": "Wi-Fi {value}",
    "metric.uptime": "працює {value}",
    "metric.mode_after_standby": "після очікування: {value}",
    restart: "Перезапустити саундбар…"
  },
  fr: {
    map: "Vos enceintes",
    tap_hint: "Touchez un appareil pour l'appairer ou le calibrer.",
    no_device: "Aucun appareil",
    calibration: "Calibrage",
    charging: "En charge",
    details: "Détails",
    unreachable: "La barre de son est injoignable.",
    metrics: "Diagnostic",
    "metric.cpu": "CPU {value}",
    "metric.memory": "RAM {value}",
    "metric.wifi": "Wi-Fi {value}",
    "metric.uptime": "actif depuis {value}",
    "metric.mode_after_standby": "après veille : {value}",
    restart: "Redémarrer la barre de son…"
  }
}, za = {
  en: {
    add: "Add",
    use_bt: "Use BT",
    pair: "Pair",
    start: "Start",
    step2: "Step 2",
    retry: "Retry",
    charging_title: "Rear speakers charging",
    offline_title: "Soundbar offline",
    offline_note: "Actions come back when it reconnects."
  },
  uk: {
    add: "Додати",
    use_bt: "На Bluetooth",
    pair: "Сполучити",
    start: "Почати",
    step2: "Крок 2",
    retry: "Повторити",
    charging_title: "Задні колонки заряджаються",
    offline_title: "Саундбар не на зв'язку",
    offline_note: "Дії стануть доступні, щойно він знову підключиться."
  },
  fr: {
    add: "Ajouter",
    use_bt: "Passer en BT",
    pair: "Appairer",
    start: "Lancer",
    step2: "Étape 2",
    retry: "Réessayer",
    charging_title: "Enceintes arrière en charge",
    offline_title: "Barre de son injoignable",
    offline_note: "Les actions reviendront dès sa reconnexion."
  }
}, Ma = {
  en: {
    all_good: "All good",
    all_good_sub: "Nothing needs your attention right now.",
    attention_one: "{count} thing needs attention",
    attention_few: "{count} things need attention",
    attention_many: "{count} things need attention",
    attention_other: "{count} things need attention",
    offline_sub: "The soundbar is unreachable, so these values may be out of date.",
    actions_offline: "Actions come back when the soundbar is reachable again.",
    diagnostics: "Diagnostics"
  },
  uk: {
    all_good: "Усе гаразд",
    all_good_sub: "Зараз нічого не потребує вашої уваги.",
    attention_one: "Потребує уваги: {count}",
    attention_few: "Потребує уваги: {count}",
    attention_many: "Потребує уваги: {count}",
    attention_other: "Потребує уваги: {count}",
    offline_sub: "Саундбар не на зв'язку, тож ці дані можуть бути застарілими.",
    actions_offline: "Дії знову стануть доступні, щойно саундбар повернеться на зв'язок.",
    diagnostics: "Діагностика"
  },
  fr: {
    all_good: "Tout va bien",
    all_good_sub: "Rien ne demande votre attention pour l'instant.",
    attention_one: "{count} point à vérifier",
    attention_few: "{count} points à vérifier",
    attention_many: "{count} points à vérifier",
    attention_other: "{count} points à vérifier",
    offline_sub: "La barre de son est injoignable : ces valeurs ne sont peut-être plus à jour.",
    actions_offline: "Les actions reviendront dès que la barre de son sera de nouveau joignable.",
    diagnostics: "Diagnostic"
  }
}, Ea = {
  en: {
    side_left: "L",
    side_right: "R",
    on: "On",
    off: "Off",
    apply: "Turn on"
  },
  uk: {
    side_left: "Л",
    side_right: "П",
    on: "Увімкнено",
    off: "Вимкнено",
    apply: "Увімкнути"
  },
  fr: {
    side_left: "G",
    side_right: "D",
    on: "Activé",
    off: "Désactivé",
    apply: "Activer"
  }
}, Oa = {
  en: {
    standby: "Standby",
    rear_left_short: "L",
    rear_right_short: "R"
  },
  uk: {
    standby: "Режим очікування",
    rear_left_short: "Л",
    rear_right_short: "П"
  },
  fr: {
    standby: "En veille",
    rear_left_short: "G",
    rear_right_short: "D"
  }
}, Ba = {
  en: {
    console: "Sound mixer",
    levels: "Levels",
    db: "dB",
    short_bass: "Bass",
    short_center: "Center",
    short_atmos: "Atmos",
    short_rear: "Rear",
    short_bass_offset: "Bass ±",
    // Band names for the narrow strips: the unit is written once, in the scale. Shortened level
    // values come from the model (SoundLevelOption.shortLabel).
    hz: "Hz",
    band_0: "125",
    band_1: "500",
    band_2: "2k",
    band_3: "4k",
    band_4: "8k"
  },
  uk: {
    console: "Мікшер звуку",
    levels: "Рівні",
    db: "дБ",
    short_bass: "Баси",
    short_center: "Центр",
    short_atmos: "Atmos",
    short_rear: "Задні",
    short_bass_offset: "Баси ±",
    hz: "Гц",
    band_0: "125",
    band_1: "500",
    band_2: "2к",
    band_3: "4к",
    band_4: "8к"
  },
  fr: {
    console: "Table de mixage",
    levels: "Niveaux",
    db: "dB",
    short_bass: "Basses",
    short_center: "Centre",
    short_atmos: "Atmos",
    short_rear: "Arrière",
    short_bass_offset: "Basses ±",
    hz: "Hz",
    band_0: "125",
    band_1: "500",
    band_2: "2k",
    band_3: "4k",
    band_4: "8k"
  }
}, Ca = {
  en: {
    less: "{name}: lower",
    more: "{name}: higher",
    previous: "{name}: previous option",
    next: "{name}: next option",
    level_of: "Level {value} of {total}",
    sending: "Sending to the soundbar",
    eq_hint: "Drag the points to shape the sound."
  },
  uk: {
    less: "{name}: менше",
    more: "{name}: більше",
    previous: "{name}: попередній варіант",
    next: "{name}: наступний варіант",
    level_of: "Рівень {value} з {total}",
    sending: "Надсилається на саундбар",
    eq_hint: "Перетягуйте точки, щоб налаштувати звук."
  },
  fr: {
    less: "{name} : moins",
    more: "{name} : plus",
    previous: "{name} : option précédente",
    next: "{name} : option suivante",
    level_of: "Niveau {value} sur {total}",
    sending: "Envoi à la barre de son",
    eq_hint: "Faites glisser les points pour régler le son."
  }
}, Pa = {
  en: {
    next: "Next up",
    also_running: "Also running",
    idle_hint: "Pick a time below to start one.",
    min: "min",
    display: "Display",
    display_hint: "Messages and clock",
    messages_count_one: "{count} message",
    messages_count_few: "{count} messages",
    messages_count_many: "{count} messages",
    messages_count_other: "{count} messages"
  },
  uk: {
    next: "Найближчий",
    also_running: "Також запущено",
    idle_hint: "Виберіть час нижче, щоб запустити таймер.",
    min: "хв",
    display: "Дисплей",
    display_hint: "Повідомлення й годинник",
    messages_count_one: "{count} повідомлення",
    messages_count_few: "{count} повідомлення",
    messages_count_many: "{count} повідомлень",
    messages_count_other: "{count} повідомлення"
  },
  fr: {
    next: "À suivre",
    also_running: "Également en cours",
    idle_hint: "Choisissez une durée ci-dessous pour en lancer un.",
    min: "min",
    display: "Afficheur",
    display_hint: "Messages et horloge",
    messages_count_one: "{count} message",
    messages_count_few: "{count} messages",
    messages_count_many: "{count} messages",
    messages_count_other: "{count} messages"
  }
}, Ra = {
  en: {
    tabs_label: "Timers, messages and clock",
    tab_timers: "Timers",
    tab_messages: "Messages",
    tab_clock: "Clock",
    ringing_now: "a timer is ringing",
    list_count: "Active: {count}",
    clock_explain: "Shows the time on the front display, like 18 54, when nothing else is on it: messages, timers and the bar's own screens come first.",
    clock_when_explain: "In standby: only while the bar is in standby. Always: also while it is on, in place of the source's name."
  },
  uk: {
    tabs_label: "Таймери, повідомлення й годинник",
    tab_timers: "Таймери",
    tab_messages: "Повідомлення",
    tab_clock: "Годинник",
    ringing_now: "таймер дзвонить",
    list_count: "Активні: {count}",
    clock_explain: "Показує час на дисплеї саундбара, наприклад 18 54, коли на ньому нічого іншого немає: повідомлення, таймери й власні екрани саундбара мають перевагу.",
    clock_when_explain: "У режимі очікування: лише поки саундбар у режимі очікування. Завжди: також коли він увімкнений, замість назви джерела."
  },
  fr: {
    tabs_label: "Minuteurs, messages et horloge",
    tab_timers: "Minuteurs",
    tab_messages: "Messages",
    tab_clock: "Horloge",
    ringing_now: "un minuteur sonne",
    list_count: "Actifs : {count}",
    clock_explain: "Affiche l'heure sur l'afficheur, par exemple 18 54, quand rien d'autre n'y apparaît : les messages, les minuteurs et les écrans de la barre de son passent avant.",
    clock_when_explain: "En veille : seulement quand la barre de son est en veille. Toujours : aussi quand elle est allumée, à la place du nom de la source."
  }
}, qa = ["en", "uk", "fr"], Na = { en: _a, uk: $a, fr: ka }, Ua = {
  home: ja,
  sound: Aa,
  timers: Sa,
  system: Ta,
  system_map: La,
  system_list: za,
  system_health: Ma,
  home_remote: Ea,
  home_media: Oa,
  sound_mixer: Ba,
  sound_cards: Ca,
  timers_kitchen: Pa,
  timers_compact: Ra
}, An = /* @__PURE__ */ new Map();
function rs(t) {
  const e = An.get(t);
  if (e) return e;
  const n = { ...Na[t] };
  for (const [s, a] of Object.entries(Ua))
    for (const [i, r] of Object.entries(a[t])) n[`${s}.${i}`] = r;
  return An.set(t, n), n;
}
function os(t) {
  const e = (t ?? "").toLowerCase().split(/[-_]/)[0];
  return qa.includes(e) ? e : "en";
}
function ls(t) {
  return os(t?.locale?.language ?? t?.language);
}
const Sn = /* @__PURE__ */ new Map();
function Da(t, e) {
  let n = Sn.get(t);
  return n || (n = new Intl.PluralRules(t), Sn.set(t, n)), n.select(e);
}
function Tn(t, e, n) {
  const s = rs(t);
  if (n !== void 0) {
    const a = s[`${e}_${Da(t, n)}`] ?? s[`${e}_other`];
    if (a !== void 0) return a;
  }
  return s[e];
}
function Ha(t, e, n) {
  const s = typeof n?.count == "number" ? n.count : void 0;
  let a = Tn(t, e, s);
  return a === void 0 && t !== "en" && (a = Tn("en", e, s)), a === void 0 ? e : n ? a.replace(/\{(\w+)\}/g, (i, r) => r in n ? String(n[r]) : i) : a;
}
function xe(t) {
  return (e, n) => Ha(t, e, n);
}
const L = ["home", "sound", "timers", "system"], oe = {
  home: ["classic", "remote", "media"],
  sound: ["classic", "mixer", "cards"],
  timers: ["classic", "kitchen", "compact"],
  system: ["list", "map", "health"]
}, we = {
  media_player: "media_player",
  // select
  bass: "select",
  center: "select",
  atmos: "select",
  rear: "select",
  eq_preset: "select",
  broadcast: "select",
  sleep_timer: "select",
  display_clock_when: "select",
  // number (the five eq_band numbers are in BarEntities.eqBands)
  audio_sync: "number",
  bass_offset: "number",
  // switch
  night: "switch",
  smart_mode: "switch",
  pure_voice: "switch",
  deep_sleep: "switch",
  feedback_tone: "switch",
  display_clock: "switch",
  // button
  standard_mode: "button",
  bluetooth_pairing: "button",
  calibrate: "button",
  sub_pair: "button",
  clear_messages: "button",
  restart: "button",
  bass_boost: "button",
  moment: "button",
  // sensor
  sound_mode: "sensor",
  bluetooth_device: "sensor",
  bluetooth_audio: "sensor",
  cpu: "sensor",
  memory: "sensor",
  temperature: "sensor",
  wifi_signal: "sensor",
  uptime: "sensor",
  rear_battery_left: "sensor",
  rear_battery_right: "sensor",
  audio_format: "sensor",
  play_medium: "sensor",
  power_on_time: "sensor",
  playback_time: "sensor",
  calibration: "sensor",
  subwoofer: "sensor",
  mode_after_standby: "sensor",
  front_eq_status: "sensor",
  timers: "sensor",
  next_timer: "sensor",
  messages: "sensor",
  // binary_sensor
  rear_docked: "binary_sensor",
  atmos_active: "binary_sensor",
  bluetooth_connected: "binary_sensor",
  command_running: "binary_sensor",
  timer_ringing: "binary_sensor",
  // event
  timer_events: "event",
  message_events: "event",
  // notify
  display: "notify"
}, Ee = "jbl-bar-card", Et = "jbl-bar-card-editor", Ot = (t) => typeof t == "string" && L.includes(t);
function Ia() {
  let t;
  try {
    const e = document.querySelector("home-assistant");
    t = e?.hass?.locale?.language ?? e?.hass?.language ?? document.documentElement.lang;
  } catch {
    t = void 0;
  }
  return xe(os(t));
}
function Va(t, e = xe("en")) {
  const n = L.join(", ");
  if (!t || typeof t != "object") throw new Error(e("config.invalid"));
  if (t.entity !== void 0 && t.entity !== null && (typeof t.entity != "string" || !t.entity.startsWith("media_player.")))
    throw new Error(e("config.entity", { value: String(t.entity) }));
  let s = [...L];
  if (t.tabs !== void 0) {
    if (!Array.isArray(t.tabs)) throw new Error(e("config.tabs_list", { allowed: n }));
    const r = t.tabs.filter((l) => !Ot(l));
    if (r.length) throw new Error(e("config.unknown_tab", { value: r.join(", "), allowed: n }));
    s = L.filter((l) => t.tabs.includes(l)), s.length || (s = ["home"]);
  }
  if (t.default_tab !== void 0 && !Ot(t.default_tab))
    throw new Error(e("config.unknown_default_tab", { value: String(t.default_tab), allowed: n }));
  const a = t.default_tab && s.includes(t.default_tab) ? t.default_tab : s[0], i = Ga(t.layouts, e);
  return {
    type: t.type,
    entity: t.entity || void 0,
    name: typeof t.name == "string" && t.name.trim() ? t.name.trim() : void 0,
    tabs: s,
    default_tab: a,
    compact: t.compact === !0,
    keep_height: t.keep_height === !0,
    logo: typeof t.logo == "string" && t.logo.trim() ? t.logo.trim() : void 0,
    recent: t.recent === !0,
    layouts: i
  };
}
function Ga(t, e = xe("en")) {
  const n = Object.fromEntries(L.map((s) => [s, oe[s][0]]));
  if (t == null) return n;
  if (typeof t != "object" || Array.isArray(t)) throw new Error(e("config.layouts_map"));
  for (const [s, a] of Object.entries(t)) {
    if (!Ot(s))
      throw new Error(e("config.unknown_tab", { value: s, allowed: L.join(", ") }));
    if (a == null || a === "") continue;
    const i = oe[s];
    if (typeof a != "string" || !i.includes(a))
      throw new Error(e("config.unknown_layout", { tab: s, value: String(a), allowed: i.join(", ") }));
    n[s] = a;
  }
  return n;
}
const G = "jbl_bar_91", ge = "jbl_bar", Jt = [G, ge], Fa = 100, Ka = 3, Ja = {
  night_mode: "night",
  calibration: "calibrate",
  rear_volume: "rear"
}, Wa = { options: ["1", "2", "3"], labels: { 1: "low", 2: "mid", 3: "high" } };
function Qa(t, e) {
  const n = t?.match(/(\d+)\s*Hz\s*$/i)?.[1] ?? e.match(/_(\d+)hz(?:_\d+)?$/)?.[1];
  if (!n) return t ?? e;
  const s = Number(n);
  return s >= 1e3 ? `${s / 1e3} kHz` : `${s} Hz`;
}
const Ln = (t) => {
  const e = t.match(/^([\d.]+)\s*(k?)Hz$/);
  return e ? Number(e[1]) * (e[2] ? 1e3 : 1) : Number.MAX_SAFE_INTEGER;
};
function Ya(t, e) {
  return t.entities?.[e]?.platform;
}
const cs = 8, ds = 4, ot = (t, e) => Array.from({ length: e }, (n, s) => `button.${t}_${s + 1}`), Xa = ot("jbl_timer_line", cs), Za = ot("jbl_message_line", cs), ei = ot("jbl_recent_timer", ds), ti = ot("jbl_recent_message", ds), ni = {
  display_clock: "switch.jbl_display_clock",
  display_clock_when: "select.jbl_display_clock_when"
}, Wt = (t) => t.slice(0, t.indexOf(".")), us = (t) => Object.values(t.entities ?? {});
function qe(t) {
  return us(t).filter((e) => e.platform !== void 0 && Jt.includes(e.platform) && Wt(e.entity_id) === "media_player").map((e) => e.entity_id);
}
function si(t, e) {
  return e ? t.states[e] || t.entities?.[e] ? e : void 0 : qe(t)[0];
}
function ai(t, e) {
  const n = (i) => {
    switch (i) {
      case "125":
        return 0;
      case "500":
        return 1;
      case "2":
        return 2;
      case "4":
        return 3;
      case "8":
        return 4;
      default:
        return;
    }
  }, s = t?.match(/(?:^|\s)(125|500) Hz$|(?:^|\s)([248]) kHz$/);
  if (s) return n(s[1] ?? s[2]);
  const a = e.match(/_(125|500)_hz(?:_\d+)?$|_([248])_khz(?:_\d+)?$/);
  if (a) return n(a[1] ?? a[2]);
}
function zn(t) {
  const e = t?.match(/_eq_band_([0-4])$/);
  return e ? Number(e[1]) : void 0;
}
function ii(t, e, n = {}) {
  const s = us(t), a = qe(t), i = t.entities?.[e]?.device_id, r = {
    media_player: e,
    device_id: i,
    eqBands: [void 0, void 0, void 0, void 0, void 0],
    eqBandsGuessed: [],
    timerLines: [],
    messageLines: [],
    recentTimers: [],
    recentMessages: [],
    multipleBars: a.length > 1
  };
  if (Ya(t, e) === ge) return oi(t, s, r);
  const l = i ? s.filter((b) => b.platform === G && b.device_id === i) : [], u = [];
  for (const b of l) {
    const f = b.translation_key, v = Wt(b.entity_id);
    if (f === "eq_band" && v === "number") {
      u.push(b.entity_id);
      continue;
    }
    if (!f || !(f in we)) continue;
    const x = f;
    we[x] !== v || r[x] || (r[x] = b.entity_id);
  }
  const c = n.bandHints ?? {}, p = [];
  for (const b of u) {
    const f = c[b] ?? ai(t.states[b]?.attributes.friendly_name, b);
    f !== void 0 && r.eqBands[f] === void 0 ? r.eqBands[f] = b : p.push(b);
  }
  for (const b of p) {
    const f = r.eqBands.findIndex((v) => v === void 0);
    if (f < 0) break;
    r.eqBands[f] = b, r.eqBandsGuessed.push(b);
  }
  const h = a.length <= 1;
  if (h)
    for (const [b, f] of Object.entries(ni))
      !r[b] && t.states[f] && (r[b] = f);
  if (h || n.includeUnregistered) {
    const b = (f) => f.filter((v) => t.states[v] !== void 0);
    r.timerLines = b(Xa), r.messageLines = b(Za), r.recentTimers = b(ei), r.recentMessages = b(ti);
  }
  return r;
}
function ri(t, e) {
  const n = t.devices?.[e], s = [...(n?.identifiers ?? []).map((a) => a[1]), n?.name ?? "", n?.name_by_user ?? ""].join(" ").toLowerCase();
  if (/rear_left|\bleft\b/.test(s)) return "left";
  if (/rear_right|\bright\b/.test(s)) return "right";
}
function oi(t, e, n) {
  const s = n.device_id;
  if (n.platform = ge, n.volumeMax = Fa, n.volumeStep = Ka, !s) return n;
  const a = e.filter((c) => c.platform === ge && c.device_id === s), i = [];
  let r, l;
  for (const c of a) {
    const p = c.translation_key, h = Wt(c.entity_id);
    if (!p) continue;
    if (p === "eq_band" && h === "number") {
      i.push({ id: c.entity_id, label: Qa(t.states[c.entity_id]?.attributes.friendly_name, c.entity_id) });
      continue;
    }
    p === "atmos" && h === "button" && (r = c.entity_id), p === "atmos_level" && h === "sensor" && (l = c.entity_id);
    const b = p === "bass" && h === "button" ? "bass_boost" : Ja[p] ?? p;
    !(b in we) || we[b] !== h || n[b] || (n[b] = c.entity_id);
  }
  const u = Object.values(t.devices ?? {}).filter((c) => c.via_device_id === s);
  for (const c of u) {
    const p = ri(t, c.id);
    for (const h of e.filter((b) => b.platform === ge && b.device_id === c.id))
      h.translation_key === "rear_battery" && p && (n[`rear_battery_${p}`] ??= h.entity_id), h.translation_key === "rear_docked" && (p === "left" || !n.rear_docked) && (n.rear_docked = h.entity_id);
  }
  return r && l && (n.atmos = l, n.cycles = { [l]: { button: r, ...Wa } }), i.sort((c, p) => Ln(c.label) - Ln(p.label)), n.eqBands = i.map((c) => c.id), n.eqBandLabels = i.map((c) => c.label), n;
}
function li(t) {
  const e = /* @__PURE__ */ new Set();
  for (const [n, s] of Object.entries(t))
    n in we && typeof s == "string" && e.add(s);
  for (const n of Object.values(t.cycles ?? {})) e.add(n.button);
  for (const n of t.eqBands) n && e.add(n);
  for (const n of [t.timerLines, t.messageLines, t.recentTimers, t.recentMessages])
    for (const s of n) e.add(s);
  return [...e];
}
async function ci(t, e) {
  const n = {};
  if (!e.length) return n;
  try {
    const s = await t.callWS({
      type: "config/entity_registry/get_entries",
      entity_ids: e
    });
    for (const a of e) {
      const i = zn(s?.[a]?.unique_id);
      i !== void 0 && (n[a] = i);
    }
    return n;
  } catch {
  }
  for (const s of e)
    try {
      const a = await t.callWS({ type: "config/entity_registry/get", entity_id: s }), i = zn(a?.unique_id);
      i !== void 0 && (n[s] = i);
    } catch {
    }
  return n;
}
const ps = 20;
function D(t) {
  return t === void 0 || t === "" || t === "unknown" || t === "unavailable";
}
function Y(t, e, n) {
  const s = t?.attributes[e];
  return typeof s == "number" && Number.isFinite(s) ? s : n;
}
function Oe(t, e) {
  const n = t?.attributes[e];
  return typeof n == "string" && n.trim() ? n : void 0;
}
function Qt(t, e) {
  const n = t?.attributes.options;
  if (Array.isArray(n)) {
    const s = n.filter((a) => typeof a == "string");
    if (s.length) return s;
  }
  return [...e];
}
function di(t) {
  if (typeof t == "string" || t === void 0) return { locale: t ?? "en", options: {} };
  switch (t.number_format) {
    case "comma_decimal":
      return { locale: "en-US", options: {} };
    case "decimal_comma":
      return { locale: "de", options: {} };
    case "space_comma":
      return { locale: "fr", options: {} };
    case "system":
      return { locale: void 0, options: {} };
    case "none":
      return { locale: t.language, options: { useGrouping: !1 } };
    default:
      return { locale: t.language, options: {} };
  }
}
function ui(t, e, n) {
  const s = di(t);
  try {
    return new Intl.NumberFormat(s.locale, { ...s.options, ...n }).format(e);
  } catch {
    return String(e);
  }
}
function pi(t, e, n) {
  const s = e instanceof Date ? e : new Date(e);
  if (Number.isNaN(s.getTime())) return "";
  const a = t?.time_format, i = a === "12" ? !0 : a === "24" ? !1 : void 0, r = t?.time_zone === "server" && n ? n : void 0, l = { hour: "2-digit", minute: "2-digit", hour12: i };
  try {
    return new Intl.DateTimeFormat(t?.language ?? "en", { ...l, timeZone: r }).format(s);
  } catch {
    try {
      return new Intl.DateTimeFormat(t?.language ?? "en", l).format(s);
    } catch {
      return `${String(s.getHours()).padStart(2, "0")}:${String(s.getMinutes()).padStart(2, "0")}`;
    }
  }
}
function ms(t) {
  const e = Math.max(0, Math.floor(t)), n = Math.floor(e / 3600), s = Math.floor(e % 3600 / 60), a = String(e % 60).padStart(2, "0");
  return n > 0 ? `${n}:${String(s).padStart(2, "0")}:${a}` : `${s}:${a}`;
}
function R(t) {
  if (D(t)) return;
  const e = Number(t);
  return Number.isFinite(e) ? e : void 0;
}
const bs = 2e4;
class mi {
  constructor() {
    this.entries = /* @__PURE__ */ new Map();
  }
  start(e, n) {
    const s = this.entries.get(e) ?? { inflight: 0 };
    s.inflight += 1, s.value = n, s.until = void 0, s.deadline = void 0, this.entries.set(e, s);
  }
  /**
   * A call finished. Returns the deadline (ms epoch) when the key keeps waiting for `until`,
   * so the caller can schedule a re-check.
   */
  finish(e, n, s, a, i = bs, r = Date.now()) {
    const l = this.entries.get(e);
    if (l && (l.inflight = Math.max(0, l.inflight - 1), !(l.inflight > 0))) {
      if (n && a && s && !Mn(a, s))
        return l.until = a, l.deadline = r + i, l.deadline;
      this.entries.delete(e);
    }
  }
  /** Drop keys whose `until` now holds or whose deadline passed. Returns true when something changed. */
  refresh(e, n = Date.now()) {
    let s = !1;
    for (const [a, i] of this.entries)
      i.inflight > 0 || !i.until || (e && Mn(i.until, e) || i.deadline !== void 0 && n >= i.deadline) && (this.entries.delete(a), s = !0);
    return s;
  }
  isPending(e) {
    return this.entries.has(e);
  }
  value(e) {
    return this.entries.get(e)?.value;
  }
  /** The earliest deadline of a key waiting for its `until`, if any. */
  nextDeadline() {
    let e;
    for (const n of this.entries.values())
      n.inflight > 0 || n.deadline === void 0 || (e === void 0 || n.deadline < e) && (e = n.deadline);
    return e;
  }
  get size() {
    return this.entries.size;
  }
  clear() {
    this.entries.clear();
  }
}
function Mn(t, e) {
  try {
    return t(e);
  } catch {
    return !0;
  }
}
const Yt = 32, be = 31, ue = {
  PAUSE: 1,
  PREVIOUS_TRACK: 16,
  NEXT_TRACK: 32,
  STOP: 4096,
  PLAY: 16384
}, En = ["TV", "HDMI", "Bluetooth"], hs = ["off", "unless_tv", "always"], fs = {
  À: "A",
  Â: "A",
  Ä: "A",
  Á: "A",
  Ã: "A",
  Å: "A",
  Æ: "AE",
  Ç: "C",
  É: "E",
  È: "E",
  Ê: "E",
  Ë: "E",
  Î: "I",
  Ï: "I",
  Í: "I",
  Ì: "I",
  Ñ: "N",
  Ô: "O",
  Ö: "O",
  Ó: "O",
  Ò: "O",
  Õ: "O",
  Ø: "O",
  Œ: "OE",
  Û: "U",
  Ü: "U",
  Ú: "U",
  Ù: "U",
  Ÿ: "Y",
  Ý: "Y",
  ß: "SS",
  "’": "'",
  "‘": "'",
  "–": "-",
  "—": "-"
}, bi = new RegExp(`[${Object.keys(fs).join("")}]`, "g"), gs = /[A-Z0-9 .'-]/;
function Ne(t) {
  return t.toUpperCase().replace(bi, (e) => fs[e] ?? e).trim().split(/\s+/).join(" ");
}
function hi(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of Ne(t))
    gs.test(n) || e.add(n);
  return [...e];
}
const yt = 3;
function vs(t) {
  if (t === yt) return { code: yt, connectionLost: !0 };
  if (typeof t == "string") return { message: t, connectionLost: !1 };
  if (!t || typeof t != "object") return { message: t === void 0 ? void 0 : String(t), connectionLost: !1 };
  const e = t, n = e.error && typeof e.error == "object" ? e.error : void 0, s = (c) => e[c] ?? n?.[c], a = (c) => typeof c == "string" && c ? c : void 0, i = s("code"), r = typeof i == "string" || typeof i == "number" ? i : void 0, l = s("translation_placeholders"), u = {};
  if (l && typeof l == "object")
    for (const [c, p] of Object.entries(l)) u[c] = String(p);
  return {
    message: a(e.message) ?? a(n?.message) ?? a(e.error),
    code: r,
    translationDomain: a(s("translation_domain")),
    translationKey: a(s("translation_key")),
    placeholders: u,
    connectionLost: r === yt && (n !== void 0 || e.type === "result")
  };
}
class fi {
  constructor(e, n, s = Yt, a = {}, i = () => e) {
    this.hass = e, this.mediaPlayer = n, this.volumeMax = s, this.cycles = a, this.latestHass = i;
  }
  run(e, n, s, a) {
    return this.hass.callService(e, n, s, a, !1, !1);
  }
  bar(e, n, s = {}) {
    return this.run(e, n, s, { entity_id: this.mediaPlayer });
  }
  /* ---- media_player ---- */
  turnOn() {
    return this.bar("media_player", "turn_on");
  }
  turnOff() {
    return this.bar("media_player", "turn_off");
  }
  volumeUp() {
    return this.bar("media_player", "volume_up");
  }
  volumeDown() {
    return this.bar("media_player", "volume_down");
  }
  /** Set the volume on the bar's own 0..32 scale (the integration steps there one action at a time). */
  setVolume(e) {
    const n = Math.min(this.volumeMax, Math.max(0, Math.round(e)));
    return this.bar("media_player", "volume_set", { volume_level: n / this.volumeMax });
  }
  mute(e) {
    return this.bar("media_player", "volume_mute", { is_volume_muted: e });
  }
  selectSource(e) {
    return this.bar("media_player", "select_source", { source: e });
  }
  mediaPlay() {
    return this.bar("media_player", "media_play");
  }
  mediaPause() {
    return this.bar("media_player", "media_pause");
  }
  mediaStop() {
    return this.bar("media_player", "media_stop");
  }
  mediaNext() {
    return this.bar("media_player", "media_next_track");
  }
  mediaPrevious() {
    return this.bar("media_player", "media_previous_track");
  }
  /* ---- generic entity services ---- */
  selectOption(e, n) {
    const s = this.cycles[e];
    return s ? this.stepTo(e, s, n) : this.run("select", "select_option", { option: n }, { entity_id: e });
  }
  /**
   * Reach `option` on a level that only has a "next level" button: press it once per step,
   * waiting for the level sensor to move before the next press (the bar runs one key at a time).
   */
  async stepTo(e, n, s) {
    const a = n.options.indexOf(s);
    if (a < 0) throw new Error(`Unknown level: ${s}`);
    for (let i = 0; i < n.options.length; i++) {
      const r = this.latestHass().states[e]?.state;
      if (n.options.indexOf(r ?? "") === a) return;
      await this.press(n.button), await this.waitFor(() => this.latestHass().states[e]?.state !== r, 6e3);
    }
  }
  waitFor(e, n) {
    return new Promise((s) => {
      const a = Date.now(), i = () => {
        e() || Date.now() - a > n ? s() : setTimeout(i, 200);
      };
      i();
    });
  }
  setNumber(e, n) {
    return this.run("number", "set_value", { value: n }, { entity_id: e });
  }
  setSwitch(e, n) {
    return this.run("switch", n ? "turn_on" : "turn_off", {}, { entity_id: e });
  }
  press(e) {
    return this.run("button", "press", {}, { entity_id: e });
  }
  /* ---- jbl_bar_91 entity services (target: the media_player) ---- */
  displayMessage(e) {
    if ([e.repeat !== void 0, e.duration !== void 0, e.forever === !0].filter(Boolean).length > 1)
      return Promise.reject(new Error("Choose only one of repeat, duration or until cancelled."));
    const s = { message: e.message };
    return e.id && (s.id = e.id), e.repeat !== void 0 && (s.repeat = e.repeat), e.duration !== void 0 && (s.duration = e.duration), e.forever && (s.forever = !0), e.clear_on_key !== void 0 && (s.clear_on_key = e.clear_on_key), e.when_on !== void 0 && (s.when_on = e.when_on), e.keep_in_recent !== void 0 && (s.keep_in_recent = e.keep_in_recent), this.bar(G, "display_message", s);
  }
  /** Stop one message ("default" = the unnamed one), or every message without an id. */
  displayCancel(e) {
    return this.bar(G, "display_cancel", e ? { id: e } : {});
  }
  timerStart(e) {
    const n = { duration: e.duration }, s = e.name?.trim();
    return s && (n.name = s), e.show_time_left !== void 0 && (n.show_time_left = e.show_time_left), n.sound = e.sound ?? "off", n.sound !== "off" && (e.sound_volume !== void 0 && (n.sound_volume = e.sound_volume), e.ring_for !== void 0 && (n.ring_for = e.ring_for)), e.keep_in_recent !== void 0 && (n.keep_in_recent = e.keep_in_recent), this.bar(G, "timer_start", n);
  }
  timerCancel(e) {
    return this.bar(G, "timer_cancel", { ...e });
  }
  /** Add time (default 1 min) to a timer; without a selector, to the next timer to end. */
  timerExtend(e, n) {
    const s = { ...e ?? {} };
    return n !== void 0 && (s.duration = n), this.bar(G, "timer_extend", s);
  }
  /** Drop a recent timer/message: target is button.jbl_recent_timer_N or button.jbl_recent_message_N. */
  forgetRecent(e) {
    return this.run(G, "forget_recent", {}, { entity_id: e });
  }
}
function gi(t, e, n) {
  const s = vs(t);
  if (s.connectionLost) return e("error.connection_lost");
  if (s.translationKey && (!s.translationDomain || s.translationDomain === G)) {
    const a = `svc.${s.translationKey}`, i = e(a, s.placeholders);
    if (i !== a) return i;
  }
  if (s.translationKey && s.translationDomain && typeof n?.localize == "function")
    try {
      const a = n.localize(`component.${s.translationDomain}.exceptions.${s.translationKey}.message`, s.placeholders);
      if (a) return a;
    } catch {
    }
  return s.message ? s.message : s.code !== void 0 ? String(s.code) : String(t);
}
const vi = O`
  :host {
    --jbl-accent: var(--jbl-bar-accent, #d85a30);
    --jbl-accent-rgb: var(--jbl-bar-accent-rgb, 216, 90, 48);
    /* Fill behind white text (white on #b4441e is 5.5:1; on #d85a30 only 3.9:1). */
    --jbl-accent-fill: var(--jbl-bar-accent-fill, #b4441e);
    /* Accent-coloured text on the card: darker in light themes, lighter in dark ones (>= 4.5:1). */
    --jbl-accent-text: var(--jbl-bar-accent-text, #b4441e);
    --jbl-on-accent: #fff;
    --jbl-text: var(--primary-text-color, #212121);
    --jbl-muted: var(--secondary-text-color, #727272);
    --jbl-disabled: var(--disabled-text-color, #bdbdbd);
    --jbl-border: var(--divider-color, rgba(127, 127, 127, 0.24));
    --jbl-surface: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
    --jbl-card-bg: var(--ha-card-background, var(--card-background-color, #fff));
    /* An opaque surface: glass themes make --ha-card-background (and sometimes card-background-color) translucent. */
    --jbl-solid-bg: var(--primary-background-color, #fff);
    --jbl-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
    --jbl-radius-sm: 8px;
    --jbl-error: var(--error-color, #db4437);
    --jbl-warning: var(--warning-color, #ffa600);
    --jbl-success: var(--success-color, #43a047);
    --jbl-info: var(--info-color, #039be5);
    --jbl-gap: 12px;
    display: block;
    container-type: inline-size;
    color: var(--jbl-text);
  }

  button {
    font: inherit;
    color: inherit;
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 2px;
  }
  :host([dark]) {
    --jbl-accent-text: var(--jbl-bar-accent-text, #e8794f);
  }
  ha-icon {
    --mdc-icon-size: 20px;
    display: inline-flex;
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 16px;
  }
  .section:first-child {
    margin-top: 0;
  }
  .section-title {
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--jbl-muted);
    display: flex;
    align-items: center;
    gap: 8px;
    justify-content: space-between;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .hint {
    font-size: 0.85rem;
    color: var(--jbl-muted);
    line-height: 1.35;
  }
  .muted {
    color: var(--jbl-muted);
  }
  /* Read by screen readers only. */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }
  /* Warnings: text in the text colour (the warning orange is ~2:1 on white), marked by an orange sign. */
  .warn-text {
    color: var(--jbl-text);
    font-weight: 500;
  }
  .warn-text::before {
    content: "\\26A0\\FE0E  ";
    color: var(--jbl-warning);
  }

  /* Segmented control */
  .seg {
    display: flex;
    width: 100%;
    border: 1px solid var(--jbl-border);
    border-radius: 999px;
    padding: 3px;
    gap: 2px;
    box-sizing: border-box;
    background: var(--jbl-surface);
  }
  .seg button {
    flex: 1 1 0;
    min-width: 0;
    border: 0;
    background: transparent;
    border-radius: 999px;
    padding: 7px 6px;
    cursor: pointer;
    font-size: 0.9rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: background 120ms ease, color 120ms ease;
  }
  .seg button:hover:not(:disabled):not(.active) {
    background: rgba(var(--jbl-accent-rgb), 0.12);
  }
  .seg button.active {
    background: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
    font-weight: 500;
  }
  .seg button:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .seg button.active:disabled {
    background: rgba(var(--jbl-accent-rgb), 0.45);
    color: var(--jbl-on-accent);
  }
  /* Narrow cards: labels wrap and the buttons flow onto a second row instead of being cut off. */
  @container (max-width: 420px) {
    .seg {
      flex-wrap: wrap;
      border-radius: 16px;
    }
    .seg button {
      flex: 1 1 auto;
      min-width: min-content;
      white-space: normal;
      overflow: visible;
      text-overflow: clip;
      line-height: 1.2;
      border-radius: 13px;
    }
  }

  /* Pending state on the control the user touched */
  .pending {
    animation: jbl-pulse 1.1s ease-in-out infinite;
  }
  .seg button.pending:not(.active) {
    box-shadow: inset 0 0 0 2px var(--jbl-accent);
  }
  @keyframes jbl-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.55;
    }
  }

  /* Chips and switch chips */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1px solid var(--jbl-border);
    background: var(--jbl-card-bg);
    border-radius: 999px;
    padding: 6px 12px;
    cursor: pointer;
    font-size: 0.9rem;
    max-width: 100%;
    box-sizing: border-box;
  }
  .chip > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .chip.on {
    border-color: var(--jbl-accent);
    background: rgba(var(--jbl-accent-rgb), 0.12);
  }
  .chip:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .switch-knob {
    position: relative;
    width: 28px;
    height: 16px;
    border-radius: 999px;
    background: rgba(127, 127, 127, 0.45);
    flex: none;
    transition: background 120ms ease;
  }
  .switch-knob::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    transition: transform 120ms ease;
  }
  .on > .switch-knob,
  [aria-checked="true"] > .switch-knob {
    background: var(--jbl-accent);
  }
  .on > .switch-knob::after,
  [aria-checked="true"] > .switch-knob::after {
    transform: translateX(12px);
  }

  /* Buttons */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border: 1px solid var(--jbl-border);
    background: var(--jbl-card-bg);
    border-radius: var(--jbl-radius-sm);
    padding: 7px 12px;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 500;
  }
  .btn.small {
    padding: 4px 8px;
    font-size: 0.8rem;
  }
  .btn.primary {
    background: var(--jbl-accent-fill);
    border-color: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
  }
  .btn.danger {
    border-color: var(--jbl-error);
    color: var(--jbl-error);
  }
  .btn.danger.filled {
    background: var(--jbl-error);
    color: #fff;
  }
  .btn.ghost {
    border-color: transparent;
    background: transparent;
  }
  .btn:disabled {
    cursor: default;
    opacity: 0.5;
  }
  .icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 50%;
    border: 1px solid var(--jbl-border);
    background: var(--jbl-card-bg);
    cursor: pointer;
    padding: 0;
  }
  .icon-btn.plain {
    border-color: transparent;
    background: transparent;
  }
  .icon-btn.on {
    background: var(--jbl-accent-fill);
    border-color: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
  }
  .icon-btn:disabled {
    cursor: default;
    opacity: 0.45;
  }

  /* Stepper */
  .stepper {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border: 1px solid var(--jbl-border);
    border-radius: 999px;
    padding: 2px;
  }
  .stepper button {
    width: 32px;
    height: 32px;
    border: 0;
    border-radius: 50%;
    background: var(--jbl-surface);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
  .stepper button:disabled {
    cursor: default;
    opacity: 0.4;
  }
  .stepper-value {
    min-width: 64px;
    text-align: center;
    font-variant-numeric: tabular-nums;
    font-weight: 500;
  }

  /* Tiles */
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(88px, 1fr));
    gap: 8px;
  }
  .tile {
    background: var(--jbl-surface);
    border-radius: var(--jbl-radius-sm);
    padding: 10px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .tile-label {
    font-size: 0.75rem;
    color: var(--jbl-muted);
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .tile-label ha-icon {
    --mdc-icon-size: 16px;
  }
  .tile-value {
    font-size: 1.15rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Badges */
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 999px;
    padding: 2px 8px;
    font-size: 0.75rem;
    font-weight: 500;
    background: var(--jbl-surface);
    color: var(--jbl-muted);
    white-space: nowrap;
  }
  .badge.ok {
    background: rgba(67, 160, 71, 0.15);
    color: var(--jbl-success);
  }
  .badge.warn {
    background: rgba(255, 166, 0, 0.16);
    color: var(--jbl-text);
    box-shadow: inset 0 0 0 1px var(--jbl-warning);
  }
  .badge.err {
    background: rgba(219, 68, 55, 0.14);
    color: var(--jbl-error);
  }
  .badge.info {
    background: rgba(var(--jbl-accent-rgb), 0.14);
    color: var(--jbl-accent-text);
  }

  /* Lists */
  .list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .list-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-surface);
    min-width: 0;
  }
  .list-item .grow {
    flex: 1 1 auto;
    min-width: 0;
  }

  /* Native slider */
  input[type="range"].slider {
    width: 100%;
    accent-color: var(--jbl-accent);
    margin: 0;
    cursor: pointer;
  }
  input[type="range"].slider:disabled {
    cursor: default;
    opacity: 0.5;
  }

  /* Form fields */
  .field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .field > label {
    font-size: 0.8rem;
    color: var(--jbl-muted);
  }
  .field input[type="text"],
  .field input[type="number"],
  .field select,
  select.select {
    font: inherit;
    color: var(--jbl-text);
    background: var(--jbl-card-bg);
    border: 1px solid var(--jbl-border);
    border-radius: var(--jbl-radius-sm);
    padding: 7px 10px;
    min-width: 0;
    box-sizing: border-box;
    /* The opened list follows Home Assistant's dark/light mode, not the browser's white default. */
    color-scheme: light;
  }
  :host([dark]) .field select,
  :host([dark]) select.select {
    color-scheme: dark;
  }
  .field select option,
  select.select option {
    background-color: var(--dropdown-background-color, var(--primary-background-color, var(--jbl-card-bg)));
    color: var(--dropdown-text-color, var(--jbl-text));
  }

  /* Spinner */
  .spinner {
    width: 14px;
    height: 14px;
    flex: none;
    border-radius: 50%;
    border: 2px solid rgba(var(--jbl-accent-rgb), 0.3);
    border-top-color: var(--jbl-accent);
    animation: jbl-spin 0.8s linear infinite;
  }
  @keyframes jbl-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .pending,
    .spinner {
      animation-duration: 2.4s;
    }
  }

  /* Hover: a soft shadow under anything clickable, the same look as the other dashboard cards. */
  .icon-btn,
  .btn,
  .chip,
  .seg button {
    transition: box-shadow 160ms ease, background 120ms ease, color 120ms ease, border-color 160ms ease,
      transform 100ms ease;
  }
  .icon-btn:hover:not(:disabled),
  .btn:hover:not(:disabled),
  .chip:hover:not(:disabled) {
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(var(--jbl-accent-rgb), 0.45);
  }
  .seg button:hover:not(:disabled):not(.active) {
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
  }
  .icon-btn.on:not(:disabled),
  .chip.on:not(:disabled) {
    box-shadow: 0 4px 14px rgba(var(--jbl-accent-rgb), 0.35);
  }
  .icon-btn.on:hover:not(:disabled),
  .chip.on:hover:not(:disabled) {
    box-shadow: 0 6px 20px rgba(var(--jbl-accent-rgb), 0.5);
  }
  .icon-btn:active:not(:disabled),
  .btn:active:not(:disabled),
  .chip:active:not(:disabled) {
    transform: scale(0.96);
  }

  /* Native slider when it cannot be used (bar in standby): a quiet track without a thumb. */
  input[type="range"].slider:disabled {
    opacity: 1;
    accent-color: var(--jbl-disabled);
    filter: grayscale(1);
  }
  input[type="range"].slider:disabled::-webkit-slider-thumb {
    visibility: hidden;
  }
  input[type="range"].slider:disabled::-moz-range-thumb {
    visibility: hidden;
  }
`, yi = O`
  /* A fixed height (grid rows in a sections view) keeps the card at that height: the content
     scrolls inside it rather than spilling over the cards below. With rows: auto, 100% of an
     auto-height parent is auto, so nothing changes. */
  :host {
    display: block;
    height: 100%;
  }
  ha-card {
    position: relative;
    overflow: hidden;
    padding: 16px;
    box-sizing: border-box;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  /* The header and the tabs stay in place; only the tab's content scrolls when the card is
     shorter than it. */
  .shell {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  /* keep_height: away from the default tab the card keeps the height it had there. Set on the
     host, not on ha-card, so a theme transition on ha-card does not animate the change. */
  :host([locked]) {
    height: var(--jbl-locked-height);
  }
  :host([compact]) ha-card {
    padding: 12px;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
  .badge-jbl {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: linear-gradient(160deg, rgba(255, 255, 255, 0.16), rgba(0, 0, 0, 0.12)), var(--jbl-accent-fill);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18), 0 4px 14px rgba(var(--jbl-accent-rgb), 0.35);
    color: var(--jbl-on-accent);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  /* A logo image from the config fills the badge. */
  .badge-jbl.img {
    background: none;
    box-shadow: none;
    overflow: hidden;
  }
  .badge-jbl img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  /* Vector lettering: stays sharp at any zoom or device pixel ratio. */
  .badge-jbl svg {
    display: block;
    width: 30px;
    height: 14px;
    overflow: visible;
  }
  .badge-jbl text {
    fill: currentColor;
    font-family: "Arial Black", "Helvetica Neue", Arial, sans-serif;
    font-weight: 900;
    font-size: 14px;
    letter-spacing: -0.4px;
    text-rendering: geometricPrecision;
  }
  .titles {
    flex: 1 1 auto;
    min-width: 0;
    cursor: pointer;
    display: block;
    background: none;
    border: 0;
    padding: 0;
    margin: 0;
    text-align: start;
    font: inherit;
    color: inherit;
    border-radius: 4px;
  }
  .titles > span {
    display: block;
  }
  .name {
    font-size: 1.1rem;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .subtitle {
    font-size: 0.85rem;
    color: var(--jbl-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* Off: a plain button. Only an "on" bar gets the accent and the glow. */
  .power {
    width: 42px;
    height: 42px;
    color: var(--jbl-muted);
    box-shadow: none;
  }
  .power:hover:not(:disabled) {
    color: var(--jbl-accent);
    border-color: rgba(var(--jbl-accent-rgb), 0.55);
    box-shadow: 0 4px 14px rgba(var(--jbl-accent-rgb), 0.3);
  }
  .power.on {
    background: var(--jbl-accent-fill);
    border-color: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
    box-shadow: 0 6px 20px rgba(var(--jbl-accent-rgb), 0.55);
  }
  .power.on:not(:disabled) {
    box-shadow: 0 6px 20px rgba(var(--jbl-accent-rgb), 0.55);
  }
  .power.on:hover:not(:disabled) {
    box-shadow: 0 8px 26px rgba(var(--jbl-accent-rgb), 0.7);
  }

  .tabs {
    display: flex;
    gap: 4px;
    margin: 14px -4px 0;
    border-bottom: 1px solid var(--jbl-border);
  }
  .tab {
    flex: 1 1 0;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background: none;
    border: 0;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    padding: 8px 4px;
    cursor: pointer;
    color: var(--jbl-muted);
    font-size: 0.9rem;
  }
  .tab .tab-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tab {
    border-radius: 10px 10px 0 0;
    transition: background 140ms ease, color 140ms ease, box-shadow 160ms ease, border-color 160ms ease;
  }
  .tab:hover {
    color: var(--jbl-text, var(--primary-text-color));
    background: rgba(var(--jbl-accent-rgb), 0.1);
    border-bottom-color: rgba(var(--jbl-accent-rgb), 0.55);
    box-shadow: 0 -6px 16px rgba(0, 0, 0, 0.25);
  }
  .tab:focus-visible {
    outline: 2px solid rgba(var(--jbl-accent-rgb), 0.6);
    outline-offset: -2px;
  }
  .tab[aria-selected="true"] {
    color: var(--jbl-accent-text);
    border-bottom-color: var(--jbl-accent);
    font-weight: 500;
  }
  .tab[aria-selected="true"]:hover {
    color: var(--jbl-accent-text);
    border-bottom-color: var(--jbl-accent);
    background: rgba(var(--jbl-accent-rgb), 0.14);
  }
  @container (max-width: 360px) {
    .tab .tab-label {
      display: none;
    }
  }

  /* The scroller reaches the card's sides and bottom (the card's padding moves inside it), so
     glows and shadows near the edge are not cut off. Sideways it never scrolls. */
  .content {
    flex: 1 1 auto;
    min-height: 0;
    margin: 10px -16px -16px;
    padding: 4px 16px 16px;
    overflow-x: hidden;
    overflow-y: auto;
  }
  :host([compact]) .content {
    margin: 10px -12px -12px;
    padding: 4px 12px 12px;
  }

  .strip {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
    padding: 8px 10px;
    border-radius: var(--jbl-radius-sm);
    font-size: 0.85rem;
    line-height: 1.3;
  }
  .strip .grow {
    flex: 1 1 auto;
    min-width: 0;
  }
  .strip.busy {
    background: rgba(var(--jbl-accent-rgb), 0.1);
  }
  .strip.error {
    background: rgba(219, 68, 55, 0.12);
    color: var(--jbl-text);
  }
  .strip.error ha-icon {
    color: var(--jbl-error);
  }
  .strip.offline {
    background: rgba(255, 166, 0, 0.14);
  }
  .strip .icon-btn {
    width: 28px;
    height: 28px;
  }
  /* An error shown next to the control that failed. */
  .strip.error.inline {
    margin-top: 0;
  }

  .overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 2;
  }
  .dialog {
    /* The pop-up surface comes from the theme: --card-popup-background, then the theme's
       dialog surface. Without either it stays opaque: a solid base under the card colour,
       because glass themes make --ha-card-background translucent. */
    background: var(
      --card-popup-background,
      var(
        --ha-dialog-surface-background,
        linear-gradient(var(--card-background-color, transparent), var(--card-background-color, transparent)) var(--jbl-solid-bg)
      )
    );
    -webkit-backdrop-filter: var(--card-popup-backdrop-filter, var(--ha-dialog-surface-backdrop-filter, none));
    backdrop-filter: var(--card-popup-backdrop-filter, var(--ha-dialog-surface-backdrop-filter, none));
    color: var(--jbl-text);
    border-radius: var(--jbl-radius);
    padding: 16px;
    max-width: 360px;
    width: 100%;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .dialog h3 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 500;
  }
  .dialog p {
    margin: 0;
    color: var(--jbl-muted);
    line-height: 1.4;
  }
  .dialog .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
  }

  .warning {
    padding: 8px 0;
    line-height: 1.4;
  }
`, xi = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 128" role="img" aria-label="Soundbar without its rear speakers">
  <defs>
    <linearGradient id="jbc-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a7a7d"/>
      <stop offset="0.08" stop-color="#6a6a6d"/>
      <stop offset="0.55" stop-color="#5b5b5e"/>
      <stop offset="0.86" stop-color="#4e4e51"/>
      <stop offset="1" stop-color="#3f3f42"/>
    </linearGradient>
    <linearGradient id="jbc-sheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.4" stop-color="#fff" stop-opacity="0.06"/>
      <stop offset="0.62" stop-color="#fff" stop-opacity="0.11"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="jbc-base" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#353538"/>
      <stop offset="1" stop-color="#232325"/>
    </linearGradient>
    <linearGradient id="jbc-cap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4b4b4e"/>
      <stop offset="1" stop-color="#2c2c2e"/>
    </linearGradient>
    <linearGradient id="jbc-grille" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#58585b"/>
      <stop offset="1" stop-color="#4c4c4f"/>
    </linearGradient>
    <pattern id="jbc-holes" width="3" height="3" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="0.75" fill="#000" fill-opacity="0.28"/>
    </pattern>
    <radialGradient id="jbc-shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#000" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="390" cy="118" rx="396" ry="9" fill="url(#jbc-shadow)"/>
  <rect x="4" y="8" width="772" height="106" rx="9" fill="url(#jbc-base)"/>
  <rect x="4" y="4" width="772" height="98" rx="9" fill="url(#jbc-body)"/>
  <rect x="4" y="4" width="772" height="98" rx="9" fill="url(#jbc-sheen)"/>
  <path d="M12 5.5 H768" stroke="#fff" stroke-opacity="0.22" stroke-width="1.2"/>
  <g fill="url(#jbc-cap)" stroke="#8a8a8d" stroke-opacity="0.45" stroke-width="0.8">
    <rect x="4" y="4" width="11" height="98" rx="5"/>
    <rect x="765" y="4" width="11" height="98" rx="5"/>
  </g>
  <g fill="#1d1d1f">
    <rect x="7.5" y="44" width="4" height="18" rx="2"/>
    <rect x="768.5" y="44" width="4" height="18" rx="2"/>
  </g>
  <g fill="url(#jbc-grille)" stroke="#000" stroke-opacity="0.18" stroke-width="1">
    <rect x="24" y="13" width="128" height="78" rx="14"/>
    <rect x="628" y="13" width="128" height="78" rx="14"/>
  </g>
  <g fill="url(#jbc-holes)">
    <rect x="24" y="13" width="128" height="78" rx="14"/>
    <rect x="628" y="13" width="128" height="78" rx="14"/>
  </g>
  <rect x="342" y="38" width="96" height="15" rx="7.5" fill="#4a4a4d" stroke="#9a9a9e" stroke-opacity="0.55" stroke-width="1"/>
  <g stroke="#c9c9cc" stroke-width="1.3" fill="none" stroke-linecap="round">
    <path d="M354.6 42.4 a3.6 3.6 0 1 0 2.8 0"/>
    <path d="M356 41 V44.6"/>
    <path d="M374 45.5 H381"/>
    <path d="M396 45.5 H403 M399.5 42 V49"/>
    <circle cx="423" cy="45.5" r="3.6"/>
    <circle cx="423" cy="45.5" r="1.2"/>
  </g>
  <text x="390" y="73" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="700" letter-spacing="0.6" fill="#bdbdc0" fill-opacity="0.8">JBL</text>
  <path d="M12 101.5 H768" stroke="#000" stroke-opacity="0.35" stroke-width="1"/>
</svg>
`, wi = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 128" role="img" aria-label="Soundbar with both rear speakers docked">
  <defs>
    <linearGradient id="jbd-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a7a7d"/>
      <stop offset="0.08" stop-color="#6a6a6d"/>
      <stop offset="0.55" stop-color="#5b5b5e"/>
      <stop offset="0.86" stop-color="#4e4e51"/>
      <stop offset="1" stop-color="#3f3f42"/>
    </linearGradient>
    <linearGradient id="jbd-sheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.35" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="0.6" stop-color="#fff" stop-opacity="0.11"/>
      <stop offset="0.8" stop-color="#fff" stop-opacity="0.03"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="jbd-base" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#353538"/>
      <stop offset="1" stop-color="#232325"/>
    </linearGradient>
    <linearGradient id="jbd-grille" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#58585b"/>
      <stop offset="1" stop-color="#4c4c4f"/>
    </linearGradient>
    <pattern id="jbd-holes" width="3" height="3" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="0.75" fill="#000" fill-opacity="0.28"/>
    </pattern>
    <radialGradient id="jbd-shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#000" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="530" cy="118" rx="540" ry="9" fill="url(#jbd-shadow)"/>
  <rect x="4" y="8" width="1052" height="106" rx="24" fill="url(#jbd-base)"/>
  <rect x="4" y="4" width="1052" height="98" rx="24" fill="url(#jbd-body)"/>
  <rect x="4" y="4" width="1052" height="98" rx="24" fill="url(#jbd-sheen)"/>
  <path d="M28 5.5 H1032" stroke="#fff" stroke-opacity="0.22" stroke-width="1.2" fill="none"/>
  <g fill="url(#jbd-grille)" stroke="#000" stroke-opacity="0.18" stroke-width="1">
    <rect x="16" y="13" width="118" height="78" rx="16"/>
    <rect x="926" y="13" width="118" height="78" rx="16"/>
    <rect x="160" y="13" width="128" height="78" rx="14"/>
    <rect x="772" y="13" width="128" height="78" rx="14"/>
  </g>
  <g fill="url(#jbd-holes)">
    <rect x="16" y="13" width="118" height="78" rx="16"/>
    <rect x="926" y="13" width="118" height="78" rx="16"/>
    <rect x="160" y="13" width="128" height="78" rx="14"/>
    <rect x="772" y="13" width="128" height="78" rx="14"/>
  </g>
  <g stroke="#2b2b2d" stroke-width="2.2" fill="none">
    <path d="M146 5 V101"/>
    <path d="M914 5 V101"/>
  </g>
  <g stroke="#8a8a8d" stroke-opacity="0.6" stroke-width="0.8" fill="none">
    <path d="M148.2 6 V100"/>
    <path d="M916.2 6 V100"/>
  </g>
  <rect x="482" y="38" width="96" height="15" rx="7.5" fill="#4a4a4d" stroke="#9a9a9e" stroke-opacity="0.55" stroke-width="1"/>
  <g stroke="#c9c9cc" stroke-width="1.3" fill="none" stroke-linecap="round">
    <path d="M494.6 42.4 a3.6 3.6 0 1 0 2.8 0"/>
    <path d="M496 41 V44.6"/>
    <path d="M514 45.5 H521"/>
    <path d="M536 45.5 H543 M539.5 42 V49"/>
    <circle cx="563" cy="45.5" r="3.6"/>
    <circle cx="563" cy="45.5" r="1.2"/>
  </g>
  <text x="530" y="73" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="700" letter-spacing="0.6" fill="#bdbdc0" fill-opacity="0.8">JBL</text>
  <path d="M28 101.5 H1032" stroke="#000" stroke-opacity="0.35" stroke-width="1"/>
</svg>
`, _i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 116" role="img" aria-label="Left rear speaker">
  <defs>
    <linearGradient id="jrl-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a7a7d"/>
      <stop offset="0.1" stop-color="#69696c"/>
      <stop offset="0.6" stop-color="#5a5a5d"/>
      <stop offset="1" stop-color="#454548"/>
    </linearGradient>
    <linearGradient id="jrl-base" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#353538"/>
      <stop offset="1" stop-color="#202022"/>
    </linearGradient>
    <linearGradient id="jrl-grille" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5a5d"/>
      <stop offset="1" stop-color="#4c4c4f"/>
    </linearGradient>
    <linearGradient id="jrl-side" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#3a3a3d"/>
      <stop offset="1" stop-color="#2a2a2c"/>
    </linearGradient>
    <pattern id="jrl-holes" width="3" height="3" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="0.75" fill="#000" fill-opacity="0.28"/>
    </pattern>
    <radialGradient id="jrl-shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#000" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="75" cy="107" rx="74" ry="7" fill="url(#jrl-shadow)"/>
  <rect x="3" y="10" width="144" height="94" rx="20" fill="url(#jrl-base)"/>
  <rect x="3" y="3" width="144" height="88" rx="20" fill="url(#jrl-body)"/>
  <path d="M22 4.5 H128" stroke="#fff" stroke-opacity="0.22" stroke-width="1.2"/>
  <rect x="12" y="11" width="112" height="72" rx="15" fill="url(#jrl-grille)" stroke="#000" stroke-opacity="0.18"/>
  <rect x="12" y="11" width="112" height="72" rx="15" fill="url(#jrl-holes)"/>
  <rect x="131" y="12" width="13" height="70" rx="5" fill="url(#jrl-side)"/>
  <rect x="134.5" y="36" width="7" height="22" rx="3.5" fill="#1f1f21" stroke="#a0a0a4" stroke-opacity="0.5" stroke-width="0.8"/>
  <circle cx="138" cy="42" r="1.6" fill="#a0a0a4" fill-opacity="0.7"/>
  <path d="M20 90.5 H130" stroke="#000" stroke-opacity="0.35"/>
</svg>
`, $i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 116" role="img" aria-label="Right rear speaker">
  <defs>
    <linearGradient id="jrr-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a7a7d"/>
      <stop offset="0.1" stop-color="#69696c"/>
      <stop offset="0.6" stop-color="#5a5a5d"/>
      <stop offset="1" stop-color="#454548"/>
    </linearGradient>
    <linearGradient id="jrr-base" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#353538"/>
      <stop offset="1" stop-color="#202022"/>
    </linearGradient>
    <linearGradient id="jrr-grille" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a5a5d"/>
      <stop offset="1" stop-color="#4c4c4f"/>
    </linearGradient>
    <linearGradient id="jrr-side" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#3a3a3d"/>
      <stop offset="1" stop-color="#2a2a2c"/>
    </linearGradient>
    <pattern id="jrr-holes" width="3" height="3" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="0.75" fill="#000" fill-opacity="0.28"/>
    </pattern>
    <radialGradient id="jrr-shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#000" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="75" cy="107" rx="74" ry="7" fill="url(#jrr-shadow)"/>
  <rect x="3" y="10" width="144" height="94" rx="20" fill="url(#jrr-base)"/>
  <rect x="3" y="3" width="144" height="88" rx="20" fill="url(#jrr-body)"/>
  <path d="M22 4.5 H128" stroke="#fff" stroke-opacity="0.22" stroke-width="1.2"/>
  <rect x="26" y="11" width="112" height="72" rx="15" fill="url(#jrr-grille)" stroke="#000" stroke-opacity="0.18"/>
  <rect x="26" y="11" width="112" height="72" rx="15" fill="url(#jrr-holes)"/>
  <rect x="6" y="12" width="13" height="70" rx="5" fill="url(#jrr-side)"/>
  <rect x="8.5" y="36" width="7" height="22" rx="3.5" fill="#1f1f21" stroke="#a0a0a4" stroke-opacity="0.5" stroke-width="0.8"/>
  <circle cx="12" cy="42" r="1.6" fill="#a0a0a4" fill-opacity="0.7"/>
  <path d="M20 90.5 H130" stroke="#000" stroke-opacity="0.35"/>
</svg>
`, ki = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 400" role="img" aria-label="Wireless subwoofer">
  <defs>
    <linearGradient id="jsw-top" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#a9a9ac"/>
      <stop offset="0.5" stop-color="#bdbdc0"/>
      <stop offset="1" stop-color="#8e8e91"/>
    </linearGradient>
    <linearGradient id="jsw-front" x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0" stop-color="#727275"/>
      <stop offset="0.4" stop-color="#5c5c5f"/>
      <stop offset="0.8" stop-color="#4b4b4e"/>
      <stop offset="1" stop-color="#3e3e41"/>
    </linearGradient>
    <linearGradient id="jsw-front-sheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0.13"/>
      <stop offset="0.12" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="0.6" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.1"/>
    </linearGradient>
    <linearGradient id="jsw-side" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#47474a"/>
      <stop offset="1" stop-color="#29292b"/>
    </linearGradient>
    <radialGradient id="jsw-shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#000" stop-opacity="0.4"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="146" cy="380" rx="136" ry="12" fill="url(#jsw-shadow)"/>
  <path d="M232 60 L262 22 Q268 15 268 25 V320 Q268 327 263 333 L240 361 Q232 370 232 358 Z" fill="url(#jsw-side)"/>
  <path d="M22 52 L54 14 Q57 11 63 11 H258 Q271 11 264 20 L238 50 Q236 52 228 52 Z" fill="url(#jsw-top)"/>
  <path d="M10 64 Q10 52 22 52 H220 Q232 52 232 64 V354 Q232 366 220 366 H22 Q10 366 10 354 Z" fill="url(#jsw-front)"/>
  <path d="M10 64 Q10 52 22 52 H220 Q232 52 232 64 V354 Q232 366 220 366 H22 Q10 366 10 354 Z" fill="url(#jsw-front-sheen)"/>
  <path d="M14 57 Q16 52.6 22 52.6 H222 Q229 52.6 231 57" stroke="#d6d6d9" stroke-opacity="0.85" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M232.5 58 L262 22" stroke="#a6a6aa" stroke-opacity="0.8" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M60 12.2 H258" stroke="#e8e8eb" stroke-opacity="0.45" stroke-width="1"/>
  <path d="M232 66 V354" stroke="#000" stroke-opacity="0.22" stroke-width="1.5"/>
  <text x="121" y="340" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="700" letter-spacing="0.8" fill="#c4c4c7" fill-opacity="0.75">JBL</text>
  <g fill="#1e1e20">
    <rect x="34" y="364" width="20" height="16" rx="5"/>
    <rect x="190" y="364" width="20" height="16" rx="5"/>
    <rect x="250" y="328" width="12" height="14" rx="4"/>
  </g>
  <g fill="#3a3a3d">
    <rect x="34" y="364" width="20" height="4" rx="2"/>
    <rect x="190" y="364" width="20" height="4" rx="2"/>
  </g>
</svg>
`, ji = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 310" role="img" aria-label="Wireless subwoofer lying on its side">
  <!-- Same palette and finish as bar-docked.svg / bar-center.svg so the set looks like one system. -->
  <defs>
    <radialGradient id="jsc-shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#000" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="jsc-body-sheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.16"/>
      <stop offset="0.3" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="0.75" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.25"/>
    </linearGradient>
    <linearGradient id="jsc-rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a7a7d"/>
      <stop offset="0.08" stop-color="#6a6a6d"/>
      <stop offset="0.55" stop-color="#5b5b5e"/>
      <stop offset="0.86" stop-color="#4e4e51"/>
      <stop offset="1" stop-color="#3f3f42"/>
    </linearGradient>
    <linearGradient id="jsc-grille" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#58585b"/>
      <stop offset="1" stop-color="#4c4c4f"/>
    </linearGradient>
    <linearGradient id="jsc-sheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.35" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="0.6" stop-color="#fff" stop-opacity="0.11"/>
      <stop offset="0.8" stop-color="#fff" stop-opacity="0.03"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <pattern id="jsc-holes" width="3" height="3" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="0.75" fill="#000" fill-opacity="0.28"/>
    </pattern>
  </defs>
  <ellipse cx="180" cy="290" rx="150" ry="12" fill="url(#jsc-shadow)"/>
  <g>
    <rect x="34.0" y="34.0" width="196.0" height="190.0" rx="64.0" fill="rgb(63,63,66)"/>
    <rect x="36.9" y="35.9" width="196.4" height="190.4" rx="64.1" fill="rgb(64,64,67)"/>
    <rect x="39.8" y="37.7" width="196.7" height="190.7" rx="64.3" fill="rgb(66,66,69)"/>
    <rect x="42.7" y="39.6" width="197.1" height="191.1" rx="64.4" fill="rgb(67,67,70)"/>
    <rect x="45.6" y="41.4" width="197.5" height="191.5" rx="64.6" fill="rgb(69,69,72)"/>
    <rect x="48.4" y="43.3" width="197.9" height="191.9" rx="64.7" fill="rgb(70,70,73)"/>
    <rect x="51.3" y="45.1" width="198.2" height="192.2" rx="64.9" fill="rgb(72,72,75)"/>
    <rect x="54.2" y="47.0" width="198.6" height="192.6" rx="65.0" fill="rgb(74,74,77)"/>
    <rect x="57.1" y="48.8" width="199.0" height="193.0" rx="65.2" fill="rgb(75,75,78)"/>
    <rect x="60.0" y="50.7" width="199.3" height="193.3" rx="65.3" fill="rgb(77,77,80)"/>
    <rect x="62.9" y="52.5" width="199.7" height="193.7" rx="65.5" fill="rgb(78,78,81)"/>
    <rect x="65.8" y="54.4" width="200.1" height="194.1" rx="65.6" fill="rgb(80,80,83)"/>
    <rect x="68.7" y="56.2" width="200.4" height="194.4" rx="65.8" fill="rgb(82,82,85)"/>
    <rect x="71.6" y="58.1" width="200.8" height="194.8" rx="65.9" fill="rgb(83,83,86)"/>
    <rect x="74.4" y="59.9" width="201.2" height="195.2" rx="66.1" fill="rgb(85,85,88)"/>
    <rect x="77.3" y="61.8" width="201.6" height="195.6" rx="66.2" fill="rgb(86,86,89)"/>
    <rect x="80.2" y="63.6" width="201.9" height="195.9" rx="66.4" fill="rgb(88,88,91)"/>
    <rect x="83.1" y="65.5" width="202.3" height="196.3" rx="66.5" fill="rgb(90,90,93)"/>
    <rect x="86.0" y="67.3" width="202.7" height="196.7" rx="66.7" fill="rgb(91,91,94)"/>
    <rect x="88.9" y="69.2" width="203.0" height="197.0" rx="66.8" fill="rgb(93,93,96)"/>
    <rect x="91.8" y="71.0" width="203.4" height="197.4" rx="67.0" fill="rgb(94,94,97)"/>
    <rect x="94.7" y="72.9" width="203.8" height="197.8" rx="67.1" fill="rgb(96,96,99)"/>
    <rect x="97.6" y="74.7" width="204.1" height="198.1" rx="67.3" fill="rgb(98,98,101)"/>
    <rect x="100.4" y="76.6" width="204.5" height="198.5" rx="67.4" fill="rgb(99,99,102)"/>
    <rect x="103.3" y="78.4" width="204.9" height="198.9" rx="67.6" fill="rgb(101,101,104)"/>
    <rect x="106.2" y="80.3" width="205.3" height="199.3" rx="67.7" fill="rgb(102,102,105)"/>
    <rect x="109.1" y="82.1" width="205.6" height="199.6" rx="67.9" fill="rgb(104,104,107)"/>
    <rect x="112.0" y="84.0" width="206.0" height="200.0" rx="68.0" fill="rgb(106,106,109)"/>
  </g>
  <path d="M98 34 H166 Q230 34 230 98 L318 152 V150 Q318 84 250 84 H180 Q112 84 112 150 L34 98 Q34 34 98 34 Z" fill="url(#jsc-body-sheen)"/>
  <path d="M96 35.5 H168 Q214 35.5 226 64" stroke="#fff" stroke-opacity="0.22" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <!-- front: rim like the bar body, grille like the bar's speaker grilles -->
  <rect x="112" y="84" width="206" height="200" rx="68" fill="url(#jsc-rim)"/>
  <rect x="112" y="84" width="206" height="200" rx="68" fill="url(#jsc-sheen)"/>
  <rect x="120" y="92" width="190" height="184" rx="61" fill="url(#jsc-grille)" stroke="#000" stroke-opacity="0.18" stroke-width="1"/>
  <rect x="120" y="92" width="190" height="184" rx="61" fill="url(#jsc-holes)"/>
  <path d="M140 86 H290" stroke="#fff" stroke-opacity="0.22" stroke-width="1.2" fill="none"/>
</svg>
`, pe = (t) => `data:image/svg+xml,${encodeURIComponent(t.trim())}`, H = {
  barCenter: pe(xi),
  barDocked: pe(wi),
  rearLeft: pe(_i),
  rearRight: pe($i),
  subwoofer: pe(ki),
  /** The JBL Bar 1300MK2 / 1300XMK2 subwoofer: a rounded tube lying on its side, grille at the front. */
  subwooferCompact: pe(ji)
}, S = {
  /** Shared with the card header's power button: both show and block the same pending command. */
  power: "header.power",
  source: "home.source",
  volume: "home.volume",
  mute: "home.mute",
  smart: "home.smart_mode",
  standard: "home.standard_mode",
  night: "home.night",
  pureVoice: "home.pure_voice",
  feedbackTone: "home.feedback_tone",
  bassBoost: "home.bass_boost",
  moment: "home.moment",
  deepSleep: "home.deep_sleep",
  playback: "home.playback"
}, Ai = /* @__PURE__ */ new Set(["off", "unavailable", "unknown", "standby"]);
function Bt(t) {
  return t !== void 0 && !Ai.has(t.state);
}
const Si = 3e4;
function xt(t, e, n = Yt) {
  const s = t.states[e]?.attributes.volume_level;
  return typeof s == "number" ? Math.round(s * n) : void 0;
}
function ys(t, e) {
  if (t === void 0) return "mdi:battery-unknown";
  const n = Math.min(100, Math.max(0, Math.floor(t / 10) * 10));
  return e ? n < 10 ? "mdi:battery-charging-outline" : `mdi:battery-charging-${n}` : n >= 100 ? "mdi:battery" : n < 10 ? "mdi:battery-outline" : `mdi:battery-${n}`;
}
function Ti(t) {
  const e = t.stateOf(t.entities.media_player), n = e?.state === "off", s = n ? t.t("home.standby_hint") : void 0, a = Ei(t);
  return {
    standby: n,
    standbyHint: s,
    power: e ? xs(t) : void 0,
    room: Li(t),
    source: zi(t, s),
    volume: Mi(t, s),
    modes: a,
    playback: Ci(t)
  };
}
function Xt(t) {
  return t.barUnavailable ? t.t("home.reason_unreachable") : void 0;
}
function xs(t) {
  const e = t.entities.media_player, n = Bt(t.stateOf(e)), s = t.pendingValue(S.power) ?? n, a = t.t(s ? "header.power_off" : "header.power_on");
  return {
    kind: "switch",
    id: "power",
    key: S.power,
    label: a,
    name: t.t("home.power"),
    icon: "mdi:power",
    on: s,
    enabled: !t.barUnavailable,
    pending: t.isPending(S.power),
    reason: Xt(t),
    run: () => {
      t.isPending(S.power) || t.call(S.power, () => n ? t.services.turnOff() : t.services.turnOn(), {
        value: !n,
        until: (i) => Bt(i.states[e]) === !n,
        timeoutMs: Si
      });
    }
  };
}
function Li(t) {
  const { entities: e, t: n } = t, s = t.stateOf(e.rear_docked)?.state, a = s === "on", i = s === "on" || s === "off", r = t.stateOf(e.bass)?.state, l = r && /^[1-5]$/.test(r) ? r : void 0, u = !!(e.rear_battery_left || e.rear_battery_right || e.rear_docked), c = (b) => {
    const f = b === "left" ? e.rear_battery_left : e.rear_battery_right, v = R(t.stateOf(f)?.state), x = v !== void 0 && v < ps, j = n(`home.room.rear_${b}`);
    return {
      side: b,
      entity: f,
      level: v,
      low: x,
      name: j,
      label: `${j}${v !== void 0 ? ` ${Math.round(v)}%` : ""}`,
      batteryIcon: ys(v, a),
      batteryText: f ? v !== void 0 ? `${Math.round(v)}%` : n("common.unknown") : void 0,
      batteryTitle: x ? n("home.room.battery_low") : "",
      image: b === "left" ? H.rearLeft : H.rearRight,
      open: () => t.moreInfo(f)
    };
  }, p = n("home.room.subwoofer"), h = l ? n("home.room.bass", { level: l }) : void 0;
  return {
    label: n("home.room.label"),
    docked: a,
    dockKnown: i,
    dockText: i ? n(a ? "home.room.rears_docked" : "home.room.rears_detached") : void 0,
    barName: n("home.room.bar"),
    hasRears: u,
    showRearPictures: u && !a,
    barImage: a ? H.barDocked : H.barCenter,
    rears: u ? [c("left"), c("right")] : [],
    sub: {
      // JBL One bars have no bass level; their sub opens the Bass boost key instead.
      entity: e.bass ?? e.bass_boost,
      name: p,
      bassLevel: l,
      bassText: h,
      label: h ? `${p}, ${h}` : p,
      enabled: !!(e.bass ?? e.bass_boost),
      image: e.platform === "jbl_bar" ? H.subwooferCompact : H.subwoofer,
      open: () => t.moreInfo(e.bass ?? e.bass_boost)
    }
  };
}
function zi(t, e) {
  const n = t.stateOf(t.entities.media_player);
  if (!n) return;
  const s = Array.isArray(n.attributes.source_list) ? n.attributes.source_list.filter((p) => En.includes(p)) : [...En], a = typeof n.attributes.source == "string" ? n.attributes.source : void 0, i = t.pendingValue(S.source), r = t.barOn, l = a && !s.includes(a) ? a : void 0, u = t.entities.media_player, c = (p) => {
    p === a && i === void 0 || t.call(S.source, () => t.services.selectSource(p), {
      value: p,
      until: (h) => h.states[u]?.attributes.source === p
    });
  };
  return {
    title: t.t("home.source"),
    options: s.map((p) => ({
      value: p,
      label: p,
      active: p === a,
      pending: i === p,
      enabled: r,
      select: () => c(p)
    })),
    current: a,
    otherText: l ? t.t("home.source_other", { source: l }) : void 0,
    enabled: r,
    reason: r ? void 0 : e
  };
}
function Mi(t, e) {
  const n = t.stateOf(t.entities.media_player);
  if (!n) return;
  const s = t.entities.media_player, a = t.local("home", () => ({})), i = t.entities.volumeMax ?? Yt, r = t.entities.volumeStep ?? 1, l = xt(t.hass, s, i), u = t.pendingValue(S.volume);
  (!t.barOn || l === void 0) && (a.dragVolume = void 0);
  const c = a.dragVolume ?? u ?? l, p = n.attributes.is_volume_muted === !0, h = t.isPending(S.mute), b = t.barOn, f = b ? void 0 : e, v = t.isPending(S.volume), x = ($) => {
    const A = t.pendingValue(S.volume) ?? l;
    if (A === void 0) return;
    const m = Math.min(i, Math.max(0, A + $ * r));
    m !== A && t.call(S.volume, () => $ > 0 ? t.services.volumeUp() : t.services.volumeDown(), {
      value: m,
      until: (g) => {
        const y = xt(g, s, i);
        return y !== void 0 && ($ > 0 ? y >= m : y <= m);
      }
    });
  }, j = t.pendingValue(S.mute) ?? p, w = t.t(j ? "home.unmute" : "home.mute");
  return {
    title: t.t("home.volume"),
    max: i,
    current: l,
    shown: c,
    shownText: c !== void 0 ? String(c) : t.t("common.unknown"),
    pending: v,
    off: !b,
    offText: t.t("home.volume_off"),
    muted: p,
    mutedText: p ? t.t("home.muted") : void 0,
    down: {
      id: "volume_down",
      key: S.volume,
      label: t.t("home.volume_down"),
      icon: "mdi:minus",
      enabled: b && c !== void 0 && c > 0,
      pending: v,
      reason: f,
      run: () => x(-1)
    },
    up: {
      id: "volume_up",
      key: S.volume,
      label: t.t("home.volume_up"),
      icon: "mdi:plus",
      enabled: b && c !== void 0 && c < i,
      pending: v,
      reason: f,
      run: () => x(1)
    },
    mute: {
      kind: "switch",
      id: "mute",
      key: S.mute,
      label: w,
      name: t.t("home.mute_name"),
      icon: j ? "mdi:volume-off" : "mdi:volume-high",
      on: j,
      enabled: b,
      pending: h,
      reason: f,
      run: () => {
        t.isPending(S.mute) || t.call(S.mute, () => t.services.mute(!p), {
          value: !p,
          until: ($) => $.states[s]?.attributes.is_volume_muted === !0 == !p
        });
      }
    },
    slider: {
      min: 0,
      max: i,
      step: r,
      value: c ?? 0,
      enabled: b && l !== void 0,
      label: t.t("home.volume"),
      preview: ($) => {
        a.dragVolume = $, t.requestUpdate();
      },
      commit: ($) => {
        if (a.dragVolume = void 0, $ === l && u === void 0) {
          t.requestUpdate();
          return;
        }
        t.call(S.volume, () => t.services.setVolume($), {
          value: $,
          until: (A) => {
            const m = xt(A, s, i);
            return m !== void 0 && Math.abs(m - $) < r;
          },
          timeoutMs: 6e4
        });
      }
    },
    reason: f
  };
}
function Zt(t, e) {
  const n = t.stateOf(t.entities.media_player)?.state === "off";
  return Xt(t) ?? (n ? t.t("home.standby_hint") : t.t("home.mode_unavailable", { name: e }));
}
function Be(t, e, n, s, a, i) {
  const r = t.stateOf(s), l = r?.state === "on" || r?.state === "off", u = r?.state === "on", c = t.pendingValue(n);
  return {
    kind: "switch",
    id: e,
    key: n,
    label: a,
    name: a,
    icon: i,
    on: c ?? u,
    enabled: l,
    pending: t.isPending(n),
    reason: l ? void 0 : Zt(t, a),
    run: () => {
      t.isPending(n) || t.call(n, () => t.services.setSwitch(s, !u), {
        value: !u,
        until: (p) => p.states[s]?.state === (u ? "off" : "on")
      });
    }
  };
}
function Ei(t) {
  const { entities: e, t: n } = t;
  let s;
  if (e.smart_mode)
    s = Be(t, "smart_mode", S.smart, e.smart_mode, n("home.smart_mode"), "mdi:auto-fix");
  else if (e.standard_mode) {
    const r = e.standard_mode, l = n("home.standard_mode"), u = t.isAvailable(r);
    s = {
      kind: "button",
      id: "standard_mode",
      key: S.standard,
      label: l,
      icon: "mdi:auto-fix",
      enabled: u,
      pending: t.isPending(S.standard),
      reason: u ? void 0 : Zt(t, l),
      run: () => {
        t.isPending(S.standard) || t.call(S.standard, () => t.services.press(r));
      }
    };
  }
  const a = e.night ? Be(t, "night", S.night, e.night, n("home.night"), "mdi:weather-night") : void 0, i = Oi(t);
  if (!(!s && !a && !i.length))
    return { smart: s, night: a, extra: i.length ? i : void 0 };
}
function On(t, e, n, s, a, i) {
  const r = t.isAvailable(s) && t.barOn;
  return {
    kind: "button",
    id: e,
    key: n,
    label: a,
    icon: i,
    enabled: r,
    pending: t.isPending(n),
    reason: r ? void 0 : Xt(t) ?? Zt(t, a),
    run: () => {
      t.isPending(n) || t.call(n, () => t.services.press(s));
    }
  };
}
function Oi(t) {
  const { entities: e, t: n } = t, s = [];
  return e.pure_voice && s.push(Be(t, "pure_voice", S.pureVoice, e.pure_voice, n("home.pure_voice"), "mdi:account-voice")), e.feedback_tone && s.push(Be(t, "feedback_tone", S.feedbackTone, e.feedback_tone, n("home.feedback_tone"), "mdi:volume-source")), e.bass_boost && s.push(On(t, "bass_boost", S.bassBoost, e.bass_boost, n("home.bass_boost"), "mdi:waveform")), e.moment && s.push(On(t, "moment", S.moment, e.moment, n("home.moment"), "mdi:play-box-multiple")), e.deep_sleep && s.push(Be(t, "deep_sleep", S.deepSleep, e.deep_sleep, n("home.deep_sleep"), "mdi:power-sleep")), s;
}
const Bi = {
  previous: "mdi:skip-previous",
  play: "mdi:play",
  pause: "mdi:pause",
  stop: "mdi:stop",
  next: "mdi:skip-next"
};
function Ci(t) {
  const e = t.stateOf(t.entities.media_player);
  if (!e || !t.barOn) return;
  const n = Number(e.attributes.supported_features ?? 0), s = (b) => (n & b) === b, a = e.state === "playing", i = [];
  s(ue.PREVIOUS_TRACK) && i.push("previous"), a && s(ue.PAUSE) ? i.push("pause") : s(ue.PLAY) ? i.push("play") : s(ue.PAUSE) && i.push("pause"), s(ue.STOP) && i.push("stop"), s(ue.NEXT_TRACK) && i.push("next");
  const r = typeof e.attributes.media_title == "string" ? e.attributes.media_title : "", l = typeof e.attributes.media_artist == "string" ? e.attributes.media_artist : "", u = typeof e.attributes.app_name == "string" ? e.attributes.app_name : "";
  if (!i.length && !r && !l) return;
  const c = t.services, p = (b) => {
    switch (b) {
      case "previous":
        return c.mediaPrevious();
      case "play":
        return c.mediaPlay();
      case "pause":
        return c.mediaPause();
      case "stop":
        return c.mediaStop();
      case "next":
        return c.mediaNext();
    }
  }, h = t.pendingValue(S.playback);
  return {
    title: r || l,
    subtitle: [r ? l : "", u ? t.t("home.via", { app: u }) : ""].filter(Boolean).join(" · "),
    hasInfo: !!(r || l),
    trackTitle: r || void 0,
    artist: l || void 0,
    app: u || void 0,
    actions: i.map((b) => ({
      id: b,
      action: b,
      key: S.playback,
      label: t.t(`home.${b}`),
      icon: Bi[b],
      primary: b === "play" || b === "pause",
      enabled: !0,
      pending: h === b,
      run: () => {
        t.call(S.playback, () => p(b), { value: b });
      }
    }))
  };
}
function ws(t, e) {
  return o`
    <div class="home">
      ${Pi(e.room)}
      ${e.standbyHint ? o`<div class="hint standby">${e.standbyHint}</div>` : d}
      ${Ri(e.source)} ${qi(e.volume)} ${Ui(e)} ${Ni(e)}
    </div>
  `;
}
function Pi(t) {
  const e = (r) => t.rears.find((l) => l.side === r), n = (r) => r ? o`
          <div class="pic-cell ${r.side}" aria-hidden="true" @click=${r.open}>
            <img class="pic rear-pic" src=${r.image} alt="" />
          </div>
        ` : d, s = (r) => r ? o`
          <button
            class="spk rear ${r.side} ${r.low ? "low" : ""}"
            @click=${r.open}
            ?disabled=${!r.entity}
            aria-label=${r.label}
            title=${r.name}
          >
            ${r.batteryText !== void 0 ? o`<span class="batt" title=${r.batteryTitle}>
                  <ha-icon .icon=${r.batteryIcon}></ha-icon>${r.batteryText}</span
                >` : d}
          </button>
        ` : d, a = t.dockText ? o`<span class="dock-label">${t.dockText}</span>` : o`<span class="spk-name">${t.barName}</span>`, { sub: i } = t;
  return o`
    <div class="room ${t.docked ? "docked" : ""} ${t.hasRears ? "" : "no-rears"}" role="group" aria-label=${t.label}>
      ${t.showRearPictures ? n(e("left")) : d}
      <div class="pic-cell bar" aria-hidden="true">
        <img class="pic bar-pic" src=${t.barImage} alt="" />
      </div>
      ${t.showRearPictures ? n(e("right")) : d}
      <div class="pic-cell sub" aria-hidden="true" @click=${i.open}>
        <img class="pic sub-pic" src=${i.image} alt="" />
      </div>
      ${s(e("left"))}
      <div class="bar-label">${a}</div>
      ${s(e("right"))}
      <button class="spk sub" @click=${i.open} ?disabled=${!i.enabled} aria-label=${i.label}>
        <span class="spk-name">${i.name}</span>
        ${i.bassText ? o`<span class="bass">${i.bassText}</span>` : d}
      </button>
    </div>
  `;
}
function Ri(t) {
  return t ? o`
    <div class="section">
      <div class="section-title">${t.title}</div>
      <div class="seg" role="radiogroup" aria-label=${t.title}>
        ${t.options.map(
    (e) => o`
            <button
              role="radio"
              aria-checked=${String(e.active)}
              class="${e.active ? "active" : ""} ${e.pending ? "pending" : ""}"
              ?disabled=${!e.enabled}
              @click=${e.select}
            >
              ${e.label}
            </button>
          `
  )}
      </div>
      ${t.otherText ? o`<div class="hint">${t.otherText}</div>` : d}
    </div>
  ` : o``;
}
function qi(t) {
  if (!t) return o``;
  const { down: e, up: n, mute: s, slider: a } = t;
  return o`
    <div class="section">
      <div class="section-title">
        <span>${t.title}</span>
        ${t.mutedText ? o`<span class="badge warn">${t.mutedText}</span>` : d}
      </div>
      <div class="volume">
        <button class="icon-btn" ?disabled=${!e.enabled} @click=${e.run} aria-label=${e.label} title=${e.label}>
          <ha-icon .icon=${e.icon}></ha-icon>
        </button>
        <div class="vol-number ${t.pending ? "pending" : ""} ${t.muted ? "is-muted" : ""} ${t.off ? "is-off" : ""}" aria-live="polite">
          ${t.off ? o`<span class="vol-off"><ha-icon icon="mdi:power-sleep"></ha-icon>${t.offText}</span>` : o`${t.shownText}<span class="vol-max">/${t.max}</span>`}
        </div>
        <button class="icon-btn" ?disabled=${!n.enabled} @click=${n.run} aria-label=${n.label} title=${n.label}>
          <ha-icon .icon=${n.icon}></ha-icon>
        </button>
        <button
          class="icon-btn mute ${s.on ? "on" : ""} ${s.pending ? "pending" : ""}"
          ?disabled=${!s.enabled}
          aria-pressed=${String(s.on)}
          aria-label=${s.name}
          title=${s.label}
          aria-busy=${s.pending ? "true" : "false"}
          @click=${s.run}
        >
          <ha-icon .icon=${s.icon}></ha-icon>
        </button>
      </div>
      <input
        class="slider"
        type="range"
        min=${a.min}
        max=${a.max}
        step=${a.step}
        .value=${String(t.off ? a.min : a.value)}
        ?disabled=${!a.enabled}
        aria-label=${a.label}
        @input=${(i) => a.preview(Number(i.target.value))}
        @change=${(i) => a.commit(Number(i.target.value))}
      />
    </div>
  `;
}
function wt(t) {
  return t ? t.kind === "button" ? o`<button class="chip ${t.pending ? "pending" : ""}" ?disabled=${!t.enabled} @click=${t.run}>
      <ha-icon .icon=${t.icon}></ha-icon><span>${t.label}</span>
    </button>` : o`
    <button
      class="chip ${t.on ? "on" : ""} ${t.pending ? "pending" : ""}"
      role="switch"
      aria-checked=${String(t.on)}
      ?disabled=${!t.enabled}
      aria-busy=${t.pending ? "true" : "false"}
      @click=${t.run}
    >
      <ha-icon .icon=${t.icon}></ha-icon>
      <span>${t.label}</span>
      <span class="switch-knob" aria-hidden="true"></span>
    </button>
  ` : d;
}
function Ni(t) {
  if (!t.modes) return o``;
  const { smart: e, night: n } = t.modes, s = [
    ...new Set(
      [e, n, ...t.modes.extra ?? []].flatMap((a) => a && !a.enabled && a.reason && a.reason !== t.standbyHint ? [a.reason] : [])
    )
  ];
  return o`<div class="section">
    <div class="chips">${wt(e)}${wt(n)}${(t.modes.extra ?? []).map((a) => wt(a))}</div>
    ${s.map((a) => o`<div class="hint mode-reason">${a}</div>`)}
  </div>`;
}
function Ui(t) {
  const e = t.playback;
  return e ? o`
    <div class="section playback">
      ${e.hasInfo ? o`<div class="now-playing">
            <div class="np-title">${e.title}</div>
            <div class="np-sub">${e.subtitle}</div>
          </div>` : d}
      ${e.actions.length ? o`<div class="row transport">
            ${e.actions.map(
    (n) => o`<button
                class="icon-btn ${n.primary ? "on big" : ""} ${n.pending ? "pending" : ""}"
                aria-label=${n.label}
                title=${n.label}
                @click=${n.run}
              >
                <ha-icon .icon=${n.icon}></ha-icon>
              </button>`
  )}
          </div>` : d}
    </div>
  ` : o``;
}
const Di = O`
  .room {
    display: grid;
    grid-template-columns: minmax(0, 0.62fr) minmax(0, 2.6fr) minmax(0, 0.62fr) minmax(64px, 0.85fr);
    grid-template-areas:
      "lpic bar rpic subpic"
      "left lbl right sub";
    column-gap: 6px;
    row-gap: 6px;
    padding: 4px 0 2px;
  }
  .room.docked,
  .room.no-rears {
    grid-template-areas:
      "bar bar bar subpic"
      "left lbl right sub";
  }
  .pic-cell {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    min-width: 0;
    cursor: pointer;
  }
  .pic-cell.left {
    grid-area: lpic;
  }
  .pic-cell.right {
    grid-area: rpic;
  }
  .pic-cell.bar {
    grid-area: bar;
    cursor: default;
  }
  .pic-cell.sub {
    grid-area: subpic;
  }
  .pic {
    display: block;
    width: 100%;
    height: auto;
    user-select: none;
    -webkit-user-drag: none;
  }
  .sub-pic {
    max-width: 72px;
  }
  .spk {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1px;
    padding: 0;
    min-width: 0;
    align-self: start;
    border: none;
    border-radius: var(--jbl-radius-sm);
    background: none;
    color: inherit;
    font: inherit;
    font-size: 0.8rem;
    cursor: pointer;
  }
  .spk:disabled {
    cursor: default;
  }
  .spk:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 2px;
  }
  .spk.left {
    grid-area: left;
  }
  .spk.right {
    grid-area: right;
  }
  .room.docked .spk.left {
    justify-self: start;
  }
  .room.docked .spk.right {
    justify-self: end;
  }
  .spk.sub {
    grid-area: sub;
  }
  .bar-label {
    grid-area: lbl;
    min-width: 0;
    text-align: center;
    line-height: 1.2;
  }
  .spk-name {
    color: var(--jbl-muted);
    max-width: 100%;
    text-align: center;
    line-height: 1.2;
    font-size: 0.75rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .batt {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .batt ha-icon {
    --mdc-icon-size: 16px;
  }
  .spk.low .batt {
    color: var(--jbl-text);
    font-weight: 600;
  }
  .spk.low .batt ha-icon {
    color: var(--jbl-warning);
  }
  .bass {
    font-weight: 500;
    color: var(--jbl-accent-text);
    white-space: nowrap;
  }
  .dock-label {
    font-size: 0.75rem;
    color: var(--jbl-muted);
    overflow-wrap: anywhere;
  }
  .standby {
    margin-top: 12px;
  }
  .volume {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .vol-number {
    flex: 1 1 auto;
    text-align: center;
    font-size: 2.4rem;
    font-weight: 300;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .vol-number.is-muted {
    color: var(--jbl-muted);
    text-decoration: line-through;
    text-decoration-thickness: 2px;
  }
  .vol-number.is-off {
    font-size: 1rem;
    font-weight: 400;
    color: var(--jbl-muted);
  }
  .vol-off {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 14px;
    border-radius: 999px;
    border: 1px solid var(--jbl-border);
    background: rgba(127, 127, 127, 0.08);
  }
  .vol-off ha-icon {
    --mdc-icon-size: 18px;
  }
  .vol-max {
    font-size: 0.9rem;
    color: var(--jbl-muted);
    margin-left: 2px;
  }
  .now-playing {
    min-width: 0;
  }
  .np-title {
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .np-sub {
    font-size: 0.85rem;
    color: var(--jbl-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .transport {
    justify-content: center;
  }
  .transport .big {
    width: 44px;
    height: 44px;
  }
`, Hi = {
  TV: "mdi:television",
  HDMI: "mdi:video-input-hdmi",
  Bluetooth: "mdi:bluetooth"
};
function Ii(t, e) {
  const n = e.standbyHint;
  return o`
    <div class="home-remote">
      ${Vi(t, e.room)}
      ${n ? o`<div class="hint standby-hint" role="status">${n}</div>` : d}
      ${Gi(e.source, n)}
      ${e.volume || e.modes ? Fi(t, e, n) : d}
      ${Ji(e.playback)}
    </div>
  `;
}
function Ue(t, e) {
  return !t.enabled && t.reason && t.reason !== e ? o`<div class="hint reason">${t.reason}</div>` : d;
}
function Vi(t, e) {
  const n = (r) => e.rears.find((l) => l.side === r), s = (r) => r ? o`<img class="pic rear-pic ${r.side}" src=${r.image} alt="" />` : d, a = (r) => r && r.batteryText !== void 0 ? o`
          <button
            class="pill rear ${r.side} ${r.low ? "low" : ""}"
            ?disabled=${!r.entity}
            aria-label=${r.batteryTitle ? `${r.label}, ${r.batteryTitle}` : r.label}
            title=${r.batteryTitle ? `${r.name} · ${r.batteryTitle}` : r.name}
            @click=${r.open}
          >
            <span class="side-letter" aria-hidden="true">${t.t(`home_remote.side_${r.side}`)}</span>
            <ha-icon .icon=${r.batteryIcon}></ha-icon>
            <span class="num">${r.batteryText}</span>
          </button>
        ` : d, { sub: i } = e;
  return o`
    <div class="room" role="group" aria-label=${e.label}>
      <div class="pics ${e.showRearPictures ? "apart" : ""}" aria-hidden="true">
        ${e.showRearPictures ? s(n("left")) : d}
        <img class="pic bar-pic" src=${e.barImage} alt="" />
        ${e.showRearPictures ? s(n("right")) : d}
        <img class="pic sub-pic" src=${i.image} alt="" />
      </div>
      <div class="room-info">
        <div class="pills">
          ${a(n("left"))} ${a(n("right"))}
          ${i.enabled ? o`<button class="pill sub" aria-label=${i.label} title=${i.name} @click=${i.open}>
                <ha-icon .icon=${"mdi:speaker"}></ha-icon>
                <span class="num">${i.bassText ?? i.name}</span>
              </button>` : d}
        </div>
        <div class="dock">${e.dockText ?? e.barName}</div>
      </div>
    </div>
  `;
}
function Gi(t, e) {
  return t ? o`
    <div class="sources-block">
      <div class="sources" role="radiogroup" aria-label=${t.title}>
        ${t.options.map(
    (n) => o`
            <button
              class="key source ${n.active ? "active" : ""} ${n.pending ? "pending" : ""}"
              role="radio"
              aria-checked=${String(n.active)}
              aria-busy=${n.pending ? "true" : "false"}
              ?disabled=${!n.enabled}
              @click=${n.select}
            >
              <span class="round" aria-hidden="true">
                <ha-icon .icon=${Hi[n.value] ?? "mdi:import"}></ha-icon>
                ${n.pending ? o`<span class="spinner"></span>` : d}
              </span>
              <span class="key-label">${n.label}</span>
            </button>
          `
  )}
      </div>
      ${t.otherText ? o`<div class="hint other">${t.otherText}</div>` : d}
      ${Ue(t, e)}
    </div>
  ` : d;
}
function Fi(t, e, n) {
  const { volume: s, modes: a, power: i } = e;
  return o`
    <div class="deck ${s ? "" : "no-volume"}">
      ${s ? Ki(s) : d}
      <div class="deck-side">
        ${i || s ? o`<div class="keys-row">
              ${i ? Bn(i, "power-key") : d}${s ? Bn(s.mute, "mute") : d}
            </div>` : d}
        ${i ? Ue(i, n) : d}
        ${a ? o`<div class="tiles-col">${_t(t, a.smart, n)}${_t(t, a.night, n)}${(a.extra ?? []).map((r) => _t(t, r, n))}</div>` : d}
      </div>
    </div>
    ${s ? Ue({ enabled: s.up.enabled || s.down.enabled, reason: s.reason }, n) : d}
  `;
}
function Ki(t) {
  const { up: e, down: n } = t, s = t.shown !== void 0 ? t.shown / t.max : 0, a = (i, r) => o`
    <button
      class="rock ${r}"
      ?disabled=${!i.enabled}
      aria-label=${i.label}
      title=${i.label}
      aria-busy=${i.pending ? "true" : "false"}
      @click=${i.run}
    >
      <ha-icon .icon=${i.icon}></ha-icon>
    </button>
  `;
  return o`
    <div
      class="rocker ${t.muted ? "is-muted" : ""} ${t.pending ? "busy" : ""}"
      role="group"
      aria-label=${t.title}
      style="--level: ${s}"
    >
      ${a(e, "up")}
      <div class="readout">
        <span class="vol ${t.pending ? "pending" : ""}" aria-live="polite">
          <span class="sr-only">${t.title} </span>${t.shownText}<span class="vol-max" aria-hidden="true">/${t.max}</span>
        </span>
        <span class="meter" aria-hidden="true"><span class="meter-fill"></span></span>
        ${t.mutedText ? o`<span class="muted-tag">${t.mutedText}</span>` : d}
      </div>
      ${a(n, "down")}
    </div>
  `;
}
function Bn(t, e) {
  return o`
    <button
      class="key ${e} ${t.on ? "on" : ""} ${t.pending ? "pending" : ""}"
      title=${t.label}
      ?disabled=${!t.enabled}
      aria-pressed=${String(t.on)}
      aria-busy=${t.pending ? "true" : "false"}
      @click=${t.run}
    >
      <span class="round big" aria-hidden="true">
        <ha-icon .icon=${t.icon}></ha-icon>
        ${t.pending ? o`<span class="spinner"></span>` : d}
      </span>
      <span class="key-label">${t.name}</span>
    </button>
  `;
}
function _t(t, e, n) {
  if (!e) return d;
  const s = e.kind === "switch" ? t.t(e.on ? "home_remote.on" : "home_remote.off") : t.t("home_remote.apply"), a = o`
    <span class="tile-icon" aria-hidden="true"><ha-icon .icon=${e.icon}></ha-icon></span>
    <span class="tile-text">
      <span class="tile-name">${e.label}</span>
      <span class="tile-state" aria-hidden=${e.kind === "switch" ? "true" : "false"}>${s}</span>
    </span>
    ${e.pending ? o`<span class="spinner" aria-hidden="true"></span>` : d}
  `, i = e.kind === "switch" ? o`<button
          class="mode ${e.id} ${e.on ? "on" : ""} ${e.pending ? "pending" : ""}"
          role="switch"
          aria-checked=${String(e.on)}
          aria-busy=${e.pending ? "true" : "false"}
          ?disabled=${!e.enabled}
          @click=${e.run}
        >
          ${a}
        </button>` : o`<button
          class="mode ${e.id} ${e.pending ? "pending" : ""}"
          aria-busy=${e.pending ? "true" : "false"}
          ?disabled=${!e.enabled}
          @click=${e.run}
        >
          ${a}
        </button>`;
  return o`${i}${Ue(e, n)}`;
}
function Ji(t) {
  return t ? o`
    <div class="playback">
      ${t.hasInfo ? o`<div class="np" aria-live="polite" title=${t.subtitle ? `${t.title} · ${t.subtitle}` : t.title}>
            <ha-icon .icon=${"mdi:music-note"} aria-hidden="true"></ha-icon>
            <span class="np-title">${t.title}</span>
            ${t.subtitle ? o`<span class="np-sub">${t.subtitle}</span>` : d}
          </div>` : d}
      ${t.actions.length ? o`<div class="transport">
            ${t.actions.map(
    (e) => o`<button
                class="round t-key ${e.id} ${e.primary ? "primary big" : ""} ${e.pending ? "pending" : ""}"
                ?disabled=${!e.enabled}
                aria-label=${e.label}
                title=${e.label}
                aria-busy=${e.pending ? "true" : "false"}
                @click=${e.run}
              >
                <ha-icon .icon=${e.icon}></ha-icon>
              </button>`
  )}
          </div>` : d}
      ${t.actions.map((e) => Ue(e, void 0))}
    </div>
  ` : d;
}
const Wi = O`
  .home-remote {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .home-remote button {
    -webkit-tap-highlight-color: transparent;
  }
  .home-remote .standby-hint,
  .home-remote .reason {
    text-align: center;
  }
  .home-remote .reason {
    margin-top: -8px;
  }

  .home-remote .room {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 12px;
    border-radius: 999px;
    background: var(--jbl-surface);
    min-width: 0;
  }
  .home-remote .pics {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    flex: none;
  }
  .home-remote .pic {
    display: block;
    height: auto;
    user-select: none;
    -webkit-user-drag: none;
  }
  .home-remote .bar-pic {
    width: 84px;
  }
  .home-remote .pics.apart .bar-pic {
    width: 64px;
  }
  .home-remote .rear-pic {
    width: 14px;
  }
  .home-remote .sub-pic {
    width: 22px;
    margin-left: 4px;
  }
  .home-remote .room-info {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .home-remote .pills {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  .home-remote .pill {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    border: 1px solid var(--jbl-border);
    background: var(--jbl-card-bg);
    border-radius: 999px;
    padding: 4px 9px 4px 7px;
    font-size: 0.75rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    cursor: pointer;
    min-height: 32px;
    box-sizing: border-box;
    color: var(--jbl-text);
  }
  .home-remote .pill ha-icon {
    --mdc-icon-size: 14px;
    color: var(--jbl-muted);
  }
  .home-remote .pill .side-letter {
    color: var(--jbl-muted);
    font-weight: 600;
    margin-right: 1px;
  }
  .home-remote .pill.low {
    border-color: var(--jbl-warning);
  }
  .home-remote .pill.low ha-icon {
    color: var(--jbl-warning);
  }
  .home-remote .pill.low .num {
    font-weight: 700;
  }
  .home-remote .pill.low .num::before {
    content: "\\26A0\\FE0E";
    color: var(--jbl-warning);
    margin-right: 2px;
  }
  .home-remote .pill.sub .num {
    color: var(--jbl-accent-text);
  }
  .home-remote .pill:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .home-remote .dock {
    font-size: 0.72rem;
    color: var(--jbl-muted);
    padding-left: 4px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .home-remote .key {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-width: 0;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    border-radius: var(--jbl-radius-sm);
  }
  .home-remote .round {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 56px;
    height: 56px;
    flex: none;
    padding: 0;
    border-radius: 50%;
    border: 1px solid var(--jbl-border);
    background: var(--jbl-surface);
    color: var(--jbl-text);
    cursor: pointer;
    transition: background 120ms ease, border-color 120ms ease, transform 80ms ease;
  }
  .home-remote .round ha-icon {
    --mdc-icon-size: 26px;
  }
  .home-remote .round.big {
    width: 68px;
    height: 68px;
  }
  .home-remote .round.big ha-icon {
    --mdc-icon-size: 30px;
  }
  .home-remote .round .spinner {
    position: absolute;
    top: -2px;
    right: -2px;
    background: var(--jbl-card-bg);
  }
  .home-remote .key:hover:not(:disabled) .round,
  .home-remote button.round:hover:not(:disabled) {
    border-color: var(--jbl-accent);
  }
  .home-remote .key:active:not(:disabled) .round,
  .home-remote button.round:active:not(:disabled) {
    transform: scale(0.94);
  }
  .home-remote .key.active .round,
  .home-remote .key.on .round,
  .home-remote button.round.primary {
    background: var(--jbl-accent-fill);
    border-color: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
  }
  .home-remote .key.pending:not(.active) .round {
    box-shadow: 0 0 0 2px var(--jbl-accent);
  }
  .home-remote .key-label {
    font-size: 0.8rem;
    line-height: 1.2;
    text-align: center;
    max-width: 100%;
    overflow-wrap: anywhere;
  }
  .home-remote .key.active .key-label {
    color: var(--jbl-accent-text);
    font-weight: 600;
  }
  .home-remote .key:disabled,
  .home-remote button.round:disabled {
    cursor: default;
  }
  .home-remote .key:disabled .round,
  .home-remote button.round:disabled {
    opacity: 0.45;
  }
  .home-remote .key:disabled .key-label {
    color: var(--jbl-disabled);
  }

  .home-remote .sources-block {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .home-remote .sources {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    justify-items: center;
  }
  .home-remote .other {
    text-align: center;
  }

  .home-remote .deck {
    display: grid;
    grid-template-columns: 92px minmax(0, 1fr);
    gap: 16px;
    align-items: stretch;
  }
  .home-remote .deck.no-volume {
    grid-template-columns: minmax(0, 1fr);
  }
  .home-remote .deck-side {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: space-between;
    gap: 12px;
    min-width: 0;
  }
  .home-remote .keys-row {
    display: flex;
    justify-content: space-around;
    align-items: flex-start;
    gap: 8px;
  }

  .home-remote .rocker {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    min-height: 236px;
    border-radius: 46px;
    border: 1px solid var(--jbl-border);
    background: var(--jbl-surface);
    overflow: hidden;
  }
  .home-remote .meter {
    display: block;
    width: 56px;
    max-width: 80%;
    height: 4px;
    border-radius: 2px;
    background: var(--jbl-border);
    overflow: hidden;
    margin: 2px 0 4px;
  }
  .home-remote .meter-fill {
    display: block;
    height: 100%;
    width: calc(var(--level, 0) * 100%);
    background: var(--jbl-accent);
    border-radius: 2px;
    transition: width 160ms ease;
  }
  .home-remote .rocker.is-muted .meter-fill {
    background: var(--jbl-muted);
  }
  .home-remote .rock {
    flex: 1 1 0;
    min-height: 72px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 0;
    background: transparent;
    cursor: pointer;
    padding: 0;
    border-radius: 46px;
  }
  .home-remote .rock ha-icon {
    --mdc-icon-size: 32px;
  }
  .home-remote .rock:hover:not(:disabled) {
    background: rgba(var(--jbl-accent-rgb), 0.12);
  }
  .home-remote .rock:active:not(:disabled) {
    background: rgba(var(--jbl-accent-rgb), 0.24);
  }
  .home-remote .rock:focus-visible {
    outline-offset: -4px;
  }
  .home-remote .rock:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .home-remote .readout {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 4px 4px;
    border-top: 1px solid var(--jbl-border);
    border-bottom: 1px solid var(--jbl-border);
  }
  .home-remote .vol {
    font-size: 2.6rem;
    font-weight: 300;
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
  }
  .home-remote .vol-max {
    font-size: 0.85rem;
    color: var(--jbl-muted);
    margin-left: 1px;
  }
  .home-remote .rocker.is-muted .vol {
    color: var(--jbl-muted);
    text-decoration: line-through;
    text-decoration-thickness: 2px;
  }
  .home-remote .muted-tag {
    font-size: 0.68rem;
    font-weight: 600;
    line-height: 1.15;
    text-align: center;
    color: var(--jbl-text);
    background: color-mix(in srgb, var(--jbl-warning) 18%, transparent);
    box-shadow: inset 0 0 0 1px var(--jbl-warning);
    border-radius: 6px;
    padding: 1px 5px;
    max-width: 100%;
    box-sizing: border-box;
    overflow-wrap: anywhere;
  }

  .home-remote .tiles-col {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .home-remote .mode {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 56px;
    box-sizing: border-box;
    padding: 8px 12px 8px 8px;
    border: 1px solid var(--jbl-border);
    border-radius: 16px;
    background: var(--jbl-surface);
    cursor: pointer;
    text-align: start;
    transition: background 120ms ease, border-color 120ms ease;
  }
  .home-remote .mode:hover:not(:disabled) {
    border-color: var(--jbl-accent);
  }
  .home-remote .tile-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: var(--jbl-card-bg);
    color: var(--jbl-muted);
  }
  .home-remote .tile-icon ha-icon {
    --mdc-icon-size: 22px;
  }
  .home-remote .tile-text {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .home-remote .tile-name {
    font-weight: 500;
    line-height: 1.2;
    overflow-wrap: anywhere;
  }
  .home-remote .tile-state {
    font-size: 0.78rem;
    line-height: 1.2;
    color: var(--jbl-muted);
  }
  .home-remote .mode .spinner {
    flex: none;
  }
  .home-remote .mode.on {
    border-color: var(--jbl-accent);
    background: rgba(var(--jbl-accent-rgb), 0.14);
  }
  .home-remote .mode.on .tile-icon {
    background: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
  }
  .home-remote .mode.on .tile-state {
    color: var(--jbl-accent-text);
    font-weight: 500;
  }
  .home-remote .mode:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .home-remote .mode:disabled .tile-icon {
    color: var(--jbl-disabled);
  }

  .home-remote .playback {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 12px;
    border-top: 1px solid var(--jbl-border);
  }
  .home-remote .np {
    display: flex;
    align-items: baseline;
    gap: 6px;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
  }
  .home-remote .np ha-icon {
    --mdc-icon-size: 16px;
    color: var(--jbl-accent-text);
    align-self: center;
    flex: none;
  }
  .home-remote .np-title {
    font-weight: 500;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .home-remote .np-sub {
    flex: 1 1 0;
    min-width: 0;
    font-size: 0.85rem;
    color: var(--jbl-muted);
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .home-remote .transport {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
  }
  .home-remote .t-key {
    width: 52px;
    height: 52px;
  }
  .home-remote .t-key.big {
    width: 64px;
    height: 64px;
  }

  @container (max-width: 340px) {
    .home-remote .deck {
      grid-template-columns: 80px minmax(0, 1fr);
      gap: 12px;
    }
    .home-remote .round {
      width: 52px;
      height: 52px;
    }
    .home-remote .round.big {
      width: 60px;
      height: 60px;
    }
    .home-remote .transport {
      gap: 8px;
    }
    .home-remote .t-key {
      width: 46px;
      height: 46px;
    }
    .home-remote .t-key.big {
      width: 56px;
      height: 56px;
    }
    .home-remote .bar-pic {
      width: 64px;
    }
    .home-remote .pics.apart .bar-pic {
      width: 48px;
    }
    .home-remote .room {
      flex-direction: column;
      gap: 4px;
      padding: 8px 10px 6px;
      border-radius: 20px;
    }
    .home-remote .room-info {
      align-items: center;
      width: 100%;
    }
    .home-remote .pills {
      justify-content: center;
    }
    .home-remote .mode {
      padding: 6px 8px 6px 6px;
      gap: 8px;
    }
    .home-remote .tile-icon {
      width: 32px;
      height: 32px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .home-remote .round,
    .home-remote .meter-fill {
      transition: none;
    }
    .home-remote .key:active .round,
    .home-remote button.round:active {
      transform: none;
    }
  }
`, Te = 135, le = 270, Ct = 200, V = Ct / 2, Le = 80, Cn = 4, Qi = {
  TV: "mdi:television",
  HDMI: "mdi:video-input-hdmi",
  Bluetooth: "mdi:bluetooth"
}, Yi = [
  ["spotify", "mdi:spotify"],
  ["youtube", "mdi:youtube"]
];
function Pt(t) {
  return t ? Qi[t] ?? "mdi:cast-audio" : "mdi:soundbar";
}
function Xi(t) {
  const e = t?.toLowerCase();
  return e ? Yi.find(([n]) => e.startsWith(n))?.[1] : void 0;
}
function $t(t, e = Le) {
  const n = t * Math.PI / 180;
  return { x: V + e * Math.cos(n), y: V + e * Math.sin(n) };
}
const _s = 360 - le;
function Pn(t, e) {
  const n = e.getBoundingClientRect();
  if (!n.width || !n.height) return;
  const s = t.clientX - (n.left + n.width / 2), a = t.clientY - (n.top + n.height / 2);
  return ((Math.atan2(a, s) * 180 / Math.PI - Te) % 360 + 360) % 360;
}
function Zi(t) {
  return t > le + _s / 2 ? t - 360 : t;
}
function er(t, e) {
  const n = ((e - t) % 360 + 540) % 360 - 180, s = t + n;
  return s > 360 ? s - 360 : s < -_s ? s + 360 : s;
}
function Rn(t, e, n) {
  const s = Math.min(le, Math.max(0, t));
  return e + Math.round(s / le * (n - e));
}
function tr(t, e) {
  const n = e.getBoundingClientRect();
  if (!n.width) return !1;
  const s = t.clientX - (n.left + n.width / 2), a = t.clientY - (n.top + n.height / 2);
  return Math.hypot(s, a) >= n.width * 0.3;
}
function nr(t, e) {
  return o`
    <div class="home-media">
      ${sr(t, e)} ${ar(t, e)} ${ir(t, e.volume)} ${rr(e)}
      ${or(e)} ${lr(e)}
    </div>
  `;
}
function sr(t, e) {
  const { room: n } = e, s = n.rears.filter((i) => i.batteryText !== void 0);
  if (!s.length && !n.dockText) return d;
  const a = (i) => o`
    <button
      class="m-batt ${i.low ? "low" : ""}"
      ?disabled=${!i.entity}
      aria-label=${i.batteryTitle ? `${i.label}, ${i.batteryTitle}` : i.label}
      title=${i.batteryTitle || i.name}
      @click=${i.open}
    >
      <ha-icon .icon=${i.batteryIcon}></ha-icon>
      <span class="side">${t.t(`home_media.rear_${i.side}_short`)}</span>
      <span class="level">${i.batteryText}</span>
      ${i.low ? o`<ha-icon class="alert" .icon=${"mdi:alert"}></ha-icon>` : d}
    </button>
  `;
  return o`
    <div class="status" role="group" aria-label=${n.label}>
      <div class="batts">${s.map(a)}</div>
      ${n.dockText ? o`<span class="dock ${n.docked ? "docked" : ""}" role="img" aria-label=${n.dockText} title=${n.dockText}>
            <ha-icon .icon=${n.docked ? "mdi:link-variant" : "mdi:link-variant-off"}></ha-icon>
          </span>` : d}
    </div>
  `;
}
function ar(t, e) {
  const n = e.playback, s = e.source?.current;
  let a, i, r, l, u;
  e.standby ? (a = "m-standby", i = "mdi:power-sleep", r = e.room.barName, l = t.t("home_media.standby"), u = e.standbyHint) : n?.hasInfo ? (a = "track", i = Xi(n.app) ?? Pt(s), r = s ?? t.t("home.now_playing"), l = n.title, u = n.subtitle || void 0) : (a = "source", i = Pt(s), r = e.source?.title, l = s ?? e.room.barName);
  const c = n?.actions ?? [];
  return o`
    <section class="hero ${a}">
      <div class="hero-main">
        <div class="art" aria-hidden="true"><ha-icon .icon=${i}></ha-icon></div>
        <div class="meta" aria-live="polite">
          ${r ? o`<div class="eyebrow">${r}</div>` : d}
          <div class="m-title">${l}</div>
          ${u ? o`<div class="m-sub">${u}</div>` : d}
        </div>
      </div>
      ${c.length ? o`<div class="m-transport">
            ${c.map(
    (p) => o`<button
                class="icon-btn ${p.primary ? "on primary" : ""} ${p.pending ? "pending" : ""}"
                ?disabled=${!p.enabled}
                aria-label=${p.label}
                title=${p.label}
                aria-busy=${p.pending ? "true" : "false"}
                @click=${p.run}
              >
                <ha-icon .icon=${p.icon}></ha-icon>
              </button>`
  )}
          </div>` : d}
    </section>
  `;
}
function ir(t, e) {
  const n = t.local("home_media", () => ({}));
  if (n.drag && !e?.slider.enabled && (n.drag = void 0), !e) return d;
  const { down: s, up: a, mute: i, slider: r } = e, l = r.max - r.min, u = l > 0 ? Math.min(1, Math.max(0, (r.value - r.min) / l)) : 0, c = le * u, p = $t(Te + c), h = (m) => Math.min(r.max, Math.max(r.min, m)), b = () => {
    const m = n.drag;
    m && (n.drag = void 0, r.enabled && r.commit(m.value));
  }, f = (m) => {
    const g = m.currentTarget;
    if (!r.enabled || m.button > 0 || !tr(m, g)) return;
    const y = Pn(m, g);
    if (y === void 0) return;
    m.preventDefault(), g.focus({ preventScroll: !0 }), g.setPointerCapture?.(m.pointerId);
    const _ = Zi(y), T = Rn(_, r.min, r.max);
    n.drag = { pointerId: m.pointerId, pos: _, value: T }, r.preview(T);
  }, v = (m) => {
    const g = n.drag;
    if (!g || g.pointerId !== m.pointerId || g.pos === void 0) return;
    const y = Pn(m, m.currentTarget);
    if (y === void 0) return;
    g.pos = er(g.pos, y);
    const _ = Rn(g.pos, r.min, r.max);
    _ !== g.value && (g.value = _, r.preview(_));
  }, x = (m) => {
    if (n.drag?.pointerId !== m.pointerId) return;
    const g = m.currentTarget;
    g.hasPointerCapture?.(m.pointerId) && g.releasePointerCapture(m.pointerId), b();
  }, j = (m) => {
    if (!r.enabled) return;
    const g = n.drag?.value ?? r.value, y = {
      ArrowUp: g + r.step,
      ArrowRight: g + r.step,
      ArrowDown: g - r.step,
      ArrowLeft: g - r.step,
      PageUp: g + Cn * r.step,
      PageDown: g - Cn * r.step,
      Home: r.min,
      End: r.max
    };
    if (!(m.key in y) || n.drag?.pointerId !== void 0) return;
    m.preventDefault();
    const _ = h(y[m.key]);
    n.drag = { value: _ }, r.preview(_);
  }, w = () => {
    n.drag && n.drag.pointerId === void 0 && b();
  }, $ = [`${e.shownText} / ${e.max}`, e.mutedText].filter(Boolean).join(", "), A = Array.from({ length: 9 }, (m, g) => {
    const y = Te + le * g / 8, _ = $t(y, Le + 13), T = $t(y, Le + 17);
    return he`<line class="tick" x1=${_.x} y1=${_.y} x2=${T.x} y2=${T.y}></line>`;
  });
  return o`
    <section class="dial">
      <button class="icon-btn step" ?disabled=${!s.enabled} @click=${s.run} aria-label=${s.label} title=${s.label}>
        <ha-icon .icon=${s.icon}></ha-icon>
      </button>
      <div class="knob ${e.muted ? "muted" : ""} ${r.enabled ? "" : "off"}">
        <div
          class="ring"
          role="slider"
          tabindex=${r.enabled ? 0 : -1}
          aria-label=${r.label}
          aria-valuemin=${r.min}
          aria-valuemax=${r.max}
          aria-valuenow=${r.value}
          aria-valuetext=${$}
          aria-disabled=${r.enabled ? "false" : "true"}
          aria-busy=${e.pending ? "true" : "false"}
          @pointerdown=${f}
          @pointermove=${v}
          @pointerup=${x}
          @pointercancel=${x}
          @lostpointercapture=${x}
          @keydown=${j}
          @keyup=${w}
          @blur=${b}
        >
          <svg viewBox="0 0 ${Ct} ${Ct}" aria-hidden="true" focusable="false">
            ${A}
            <circle
              class="track"
              cx=${V}
              cy=${V}
              r=${Le}
              pathLength="360"
              stroke-dasharray="${le} 360"
              transform="rotate(${Te} ${V} ${V})"
            ></circle>
            ${c > 0 ? he`<circle
                  class="value ${e.pending ? "pending" : ""}"
                  cx=${V}
                  cy=${V}
                  r=${Le}
                  pathLength="360"
                  stroke-dasharray="${c} 360"
                  transform="rotate(${Te} ${V} ${V})"
                ></circle>` : d}
            ${r.enabled ? he`<circle class="thumb" cx=${p.x} cy=${p.y} r="9"></circle>` : d}
          </svg>
        </div>
        <div class="readout">
          <div class="m-num ${e.pending ? "pending" : ""}" aria-live=${n.drag ? "off" : "polite"}>
            ${e.shownText}${e.shown !== void 0 ? o`<span class="m-max">/${e.max}</span>` : d}
          </div>
          ${e.mutedText ? o`<span class="badge warn">${e.mutedText}</span>` : o`<span class="m-caption">${e.title}</span>`}
        </div>
        <button
          class="icon-btn mute ${i.on ? "on" : ""} ${i.pending ? "pending" : ""}"
          ?disabled=${!i.enabled}
          aria-label=${i.label}
          title=${i.label}
          aria-busy=${i.pending ? "true" : "false"}
          @click=${i.run}
        >
          <ha-icon .icon=${i.icon}></ha-icon>
        </button>
      </div>
      <button class="icon-btn step" ?disabled=${!a.enabled} @click=${a.run} aria-label=${a.label} title=${a.label}>
        <ha-icon .icon=${a.icon}></ha-icon>
      </button>
    </section>
  `;
}
function rr(t) {
  const e = t.source;
  return !e || !e.options.length ? d : o`
    <section class="src">
      <div class="seg" role="radiogroup" aria-label=${e.title}>
        ${e.options.map(
    (n) => o`
            <button
              role="radio"
              aria-checked=${String(n.active)}
              aria-busy=${n.pending ? "true" : "false"}
              class="${n.active ? "active" : ""} ${n.pending ? "pending" : ""}"
              ?disabled=${!n.enabled}
              @click=${n.select}
            >
              <ha-icon .icon=${Pt(n.value)}></ha-icon><span>${n.label}</span>
            </button>
          `
  )}
      </div>
    </section>
  `;
}
function kt(t) {
  return t ? t.kind === "button" ? o`<button
      class="chip ${t.pending ? "pending" : ""}"
      ?disabled=${!t.enabled}
      aria-busy=${t.pending ? "true" : "false"}
      @click=${t.run}
    >
      <ha-icon .icon=${t.icon}></ha-icon><span>${t.label}</span>
    </button>` : o`
    <button
      class="chip ${t.on ? "on" : ""} ${t.pending ? "pending" : ""}"
      role="switch"
      aria-checked=${String(t.on)}
      aria-busy=${t.pending ? "true" : "false"}
      ?disabled=${!t.enabled}
      @click=${t.run}
    >
      <ha-icon .icon=${t.icon}></ha-icon>
      <span>${t.label}</span>
      <span class="switch-knob" aria-hidden="true"></span>
    </button>
  ` : d;
}
function or(t) {
  return t.modes ? o`<div class="modes">${kt(t.modes.smart)}${kt(t.modes.night)}${(t.modes.extra ?? []).map((e) => kt(e))}</div>` : d;
}
function lr(t) {
  const e = [
    t.source,
    t.volume?.down,
    t.volume?.up,
    t.volume?.mute,
    t.volume ? { enabled: t.volume.slider.enabled, reason: t.volume.reason } : void 0,
    t.modes?.smart,
    t.modes?.night,
    ...t.modes?.extra ?? [],
    ...t.playback?.actions ?? []
  ], n = /* @__PURE__ */ new Set([t.standby ? t.standbyHint : void 0]), s = [];
  for (const a of e)
    !a || a.enabled || !a.reason || n.has(a.reason) || (n.add(a.reason), s.push(a.reason));
  return s.length ? o`<div class="reasons">${s.map((a) => o`<div class="hint">${a}</div>`)}</div>` : d;
}
const cr = O`
  .home-media {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .home-media .status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 32px;
  }
  .home-media .batts {
    display: flex;
    flex: none;
    gap: 8px;
  }
  .home-media .m-batt {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    box-sizing: border-box;
    min-height: 32px;
    border: 0;
    border-radius: 999px;
    padding: 3px 10px 3px 7px;
    background: var(--jbl-surface);
    font-size: 0.8rem;
    line-height: 1.2;
    cursor: pointer;
    white-space: nowrap;
  }
  .home-media .m-batt:disabled {
    cursor: default;
  }
  .home-media .m-batt ha-icon {
    --mdc-icon-size: 16px;
    color: var(--jbl-muted);
  }
  .home-media .m-batt .side {
    color: var(--jbl-muted);
  }
  .home-media .m-batt .level {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .home-media .m-batt.low {
    background: rgba(255, 166, 0, 0.16);
    box-shadow: inset 0 0 0 1px var(--jbl-warning);
  }
  .home-media .m-batt.low ha-icon {
    color: var(--jbl-warning);
  }
  .home-media .m-batt.low .level {
    font-weight: 700;
  }
  .home-media .m-batt.low .alert {
    --mdc-icon-size: 14px;
    color: var(--jbl-text);
  }
  .home-media .dock {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    color: var(--jbl-muted);
  }
  .home-media .dock ha-icon {
    --mdc-icon-size: 20px;
  }
  .home-media .dock.docked {
    color: var(--jbl-accent-text);
    background: rgba(var(--jbl-accent-rgb), 0.14);
  }
  .home-media .hero {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: clamp(12px, 3.6cqi, 16px);
    border-radius: var(--jbl-radius);
    background: linear-gradient(140deg, rgba(var(--jbl-accent-rgb), 0.24), rgba(var(--jbl-accent-rgb), 0.05) 75%);
    border: 1px solid rgba(var(--jbl-accent-rgb), 0.28);
    min-width: 0;
  }
  .home-media .hero.m-standby {
    background: var(--jbl-surface);
    border-color: var(--jbl-border);
  }
  .home-media .hero-main {
    display: flex;
    align-items: center;
    gap: clamp(12px, 3.6cqi, 16px);
    min-width: 0;
  }
  .home-media .art {
    flex: none;
    width: clamp(64px, 19cqi, 84px);
    height: clamp(64px, 19cqi, 84px);
    border-radius: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
    box-shadow: 0 8px 20px rgba(var(--jbl-accent-rgb), 0.35);
  }
  .home-media .art ha-icon {
    --mdc-icon-size: clamp(36px, 10.5cqi, 46px);
  }
  .home-media .hero.m-standby .art {
    background: var(--jbl-card-bg);
    color: var(--jbl-muted);
    box-shadow: none;
    border: 1px solid var(--jbl-border);
  }
  .home-media .meta {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .home-media .eyebrow {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--jbl-accent-text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .home-media .hero.m-standby .eyebrow {
    color: var(--jbl-muted);
  }
  .home-media .m-title {
    font-size: 1.3rem;
    font-weight: 500;
    line-height: 1.25;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .home-media .hero.source .m-title {
    font-size: clamp(1.45rem, 6.4cqi, 1.8rem);
    font-weight: 400;
  }
  .home-media .m-sub {
    font-size: 0.88rem;
    color: var(--jbl-muted);
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .home-media .hero.track .m-sub {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .home-media .m-transport {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }
  .home-media .m-transport .icon-btn {
    width: 44px;
    height: 44px;
    background: var(--jbl-card-bg);
  }
  .home-media .m-transport .icon-btn ha-icon {
    --mdc-icon-size: 24px;
  }
  .home-media .m-transport .icon-btn.primary {
    width: 58px;
    height: 58px;
    background: var(--jbl-accent-fill);
    border-color: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
    box-shadow: 0 6px 16px rgba(var(--jbl-accent-rgb), 0.35);
  }
  .home-media .m-transport .icon-btn.primary ha-icon {
    --mdc-icon-size: 32px;
  }

  .home-media .dial {
    display: grid;
    grid-template-columns: auto clamp(150px, 48cqi, 210px) auto;
    justify-content: center;
    align-items: center;
    gap: clamp(8px, 3cqi, 14px);
    margin-top: 4px;
  }
  .home-media .dial .step {
    width: clamp(40px, 10cqi, 46px);
    height: clamp(40px, 10cqi, 46px);
  }
  .home-media .dial .step ha-icon {
    --mdc-icon-size: 24px;
  }
  .home-media .knob {
    position: relative;
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1;
  }
  .home-media .ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    touch-action: none;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }
  .home-media .ring:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 2px;
  }
  .home-media .knob.off .ring {
    cursor: default;
  }
  .home-media .ring svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .home-media .ring .track,
  .home-media .ring .value {
    fill: none;
    stroke-width: 14;
    stroke-linecap: round;
  }
  .home-media .ring .track {
    stroke: var(--jbl-surface);
  }
  .home-media .ring .value {
    stroke: var(--jbl-accent);
  }
  .home-media .knob.muted .ring .value {
    stroke: var(--jbl-muted);
  }
  .home-media .knob.off .ring .value {
    stroke: var(--jbl-disabled);
  }
  .home-media .ring .thumb {
    fill: var(--jbl-card-bg);
    stroke: var(--jbl-accent);
    stroke-width: 4;
  }
  .home-media .knob.muted .ring .thumb {
    stroke: var(--jbl-muted);
  }
  .home-media .ring .tick {
    stroke: var(--jbl-border);
    stroke-width: 2;
    stroke-linecap: round;
  }
  .home-media .readout {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    pointer-events: none;
    padding-bottom: 8%;
  }
  .home-media .m-num {
    font-size: clamp(2.6rem, 12cqi, 3.4rem);
    font-weight: 300;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }
  .home-media .knob.muted .m-num {
    color: var(--jbl-muted);
  }
  .home-media .knob.off .m-num {
    color: var(--jbl-muted);
  }
  .home-media .m-max {
    font-size: 0.95rem;
    color: var(--jbl-muted);
    margin-left: 2px;
    letter-spacing: 0;
  }
  .home-media .m-caption {
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--jbl-muted);
  }
  .home-media .mute {
    position: absolute;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%);
    width: 42px;
    height: 42px;
  }
  .home-media .src .seg button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    font-size: 0.85rem;
    padding: 6px 4px;
  }
  .home-media .src .seg ha-icon {
    --mdc-icon-size: 16px;
    flex: none;
  }
  .home-media .modes {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }
  .home-media .modes .chip {
    min-height: 32px;
    font-size: 0.8rem;
    padding: 4px 10px;
    gap: 5px;
  }
  .home-media .modes .chip.on ha-icon {
    color: var(--jbl-accent-text);
  }
  .home-media .modes .chip ha-icon {
    --mdc-icon-size: 16px;
  }
  .home-media .modes .switch-knob {
    width: 22px;
    height: 12px;
  }
  .home-media .modes .switch-knob::after {
    width: 8px;
    height: 8px;
  }
  .home-media .modes .on > .switch-knob::after,
  .home-media .modes [aria-checked="true"] > .switch-knob::after {
    transform: translateX(10px);
  }

  .home-media .reasons {
    display: flex;
    flex-direction: column;
    gap: 4px;
    text-align: center;
  }
`, dr = {
  classic: ws,
  remote: Ii,
  media: nr
};
function ur(t) {
  return (dr[t.config.layouts.home] ?? ws)(t, Ti(t));
}
const pr = [Di, Wi, cr], F = {
  bass: "sound.bass",
  center: "sound.center",
  atmos: "sound.atmos",
  rear: "sound.rear",
  broadcast: "sound.broadcast",
  sleep_timer: "sound.sleep_timer",
  audioSync: "sound.audio_sync",
  preset: "sound.eq_preset",
  bassOffset: "sound.bass_offset"
};
function Ye(t) {
  return `sound.eq_band.${t}`;
}
const lt = {
  levelMs: 350,
  audioSyncMs: 900,
  eqMs: 400,
  bassOffsetMs: 400
}, mr = [0, 2.4, 4.8, 7.2, 9.6, 12], br = ["bass", "center", "atmos", "rear", "broadcast", "sleep_timer"], hr = {
  bass: ["1", "2", "3", "4", "5"],
  center: ["0", "1", "2", "3", "4", "5"],
  atmos: ["low", "mid", "high"],
  rear: ["low", "mid", "high", "muted"],
  // JBL One bars: speaker broadcast (multi-room) and the sleep timer in minutes.
  broadcast: ["off", "mono", "stereo"],
  sleep_timer: ["0", "15", "30", "45", "60", "90", "120"]
}, fr = [
  "original",
  "less_bass",
  "clear_dialogue",
  "softer_treble",
  "warm",
  "bright",
  "vocal_focus"
], gr = {
  active: "ok",
  waiting: "warn",
  reset_needed: "err",
  updating: "info"
};
function Ve(t, e) {
  const n = t.local(`${e}.queue`, () => ({}));
  return n.ctx = t, n;
}
function ct(t, e, n, s) {
  t.want = e, t.timer !== void 0 && clearTimeout(t.timer), t.timer = setTimeout(() => {
    t.timer = void 0, $s(t, s);
  }, n), t.ctx?.requestUpdate();
}
async function $s(t, e) {
  if (t.inflight !== void 0 || t.want === void 0 || !t.ctx) return;
  const n = t.want;
  t.want = void 0, t.inflight = n;
  try {
    await e(() => t.ctx, n);
  } finally {
    t.inflight = void 0, t.ctx?.requestUpdate();
  }
  t.want !== void 0 && t.timer === void 0 && await $s(t, e);
}
function dt(t, e, n) {
  const s = t.t(e);
  return s === e ? n : s;
}
function en(t) {
  const e = t.replace(/_/g, " ");
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function _e(t, e, n, s) {
  const a = s > 0 ? Math.round((t - e) / s) * s + e : t, i = Math.min(n, Math.max(e, a));
  return Math.round(i * 100) / 100;
}
function tn(t, e, n) {
  const s = t.formatNumber(e, {
    maximumFractionDigits: 1,
    signDisplay: n ? "exceptZero" : "auto"
  });
  return t.t("sound.db", { value: s });
}
function ks(t, e) {
  return { value: e, label: dt(t, `sound.status.${e}`, en(e)), tone: gr[e] ?? "neutral" };
}
const te = (t, e, n) => ({ reason: t.t(n), reasonKind: e });
function ut(t) {
  return t.barUnavailable ? te(t, "unreachable", "sound.reason_unreachable") : t.barOn ? te(t, "unavailable", "sound.reason_unavailable") : te(t, "standby", "sound.reason_standby");
}
const nn = (t, e) => t.local(`${e}.drag`, () => ({})), vr = (t, e) => t.formatNumber(e, { maximumFractionDigits: 1, signDisplay: "exceptZero" });
function yr(t) {
  const e = br.map((i) => $r(t, i)).filter((i) => i !== void 0), n = kr(t), s = Lr(t), a = Ar(t);
  return {
    levels: e,
    audioSync: n,
    eq: a,
    bassOffset: s,
    empty: !e.length && !n && !a && !s,
    emptyText: t.t("sound.empty")
  };
}
function xr(t, e, n) {
  switch (e) {
    case "bass":
      return n;
    case "center": {
      const s = Number(n);
      return Number.isInteger(s) ? String(s + 1) : n;
    }
    case "atmos":
    case "rear":
    case "broadcast":
      return dt(t, `sound.${e}_${n}`, en(n));
    case "sleep_timer":
      return n === "0" ? t.t("sound.sleep_timer_off") : n;
  }
}
function wr(t, e, n, s) {
  return e === "atmos" || e === "rear" ? dt(t, `sound.${e}_${n}_short`, s) : s;
}
function _r(t) {
  const e = t.entities.rear_docked;
  if (!e || t.barUnavailable) return;
  const n = t.stateOf(e)?.state;
  if (n !== "off")
    return te(t, "blocked", n === "on" ? "sound.rear_docked_hint" : "sound.rear_unknown_hint");
}
function $r(t, e) {
  const n = t.entities[e];
  if (!n) return;
  const s = t.stateOf(n), a = t.entities.cycles?.[n], i = a ? a.options : Qt(s, hr[e]), r = (g) => a?.labels[g] ?? (g === "medium" ? "mid" : g), l = s && i.includes(s.state) ? s.state : void 0, u = F[e], c = Ve(t, u), p = nn(t, u), h = c.want ?? t.pendingValue(u), b = h ?? l, f = e === "rear" ? _r(t) : void 0, x = t.isAvailable(n) && f === void 0, j = x ? void 0 : f ?? ut(t);
  x || (p.value = void 0);
  const w = p.value ?? b, $ = (g, y) => {
    const _ = g();
    return y === _.stateOf(n)?.state && !_.isPending(u) ? Promise.resolve() : _.call(u, () => _.services.selectOption(n, y), {
      value: y,
      until: (T) => T.states[n]?.state === y,
      // The integration cycles "<level>_next" with read-back, one action per step.
      timeoutMs: 45e3
    });
  };
  let A;
  if (e === "center" && w !== void 0) {
    const g = mr[i.indexOf(w)];
    g !== void 0 && (A = g === 0 ? t.t("sound.center_original") : tn(t, g, !0));
  }
  const m = (g) => {
    g !== b && ct(c, g, lt.levelMs, $);
  };
  return {
    role: e,
    key: u,
    entity: n,
    label: t.t(`sound.${e}`),
    options: i.map((g) => {
      const y = xr(t, e, r(g));
      return {
        value: g,
        label: y,
        shortLabel: wr(t, e, r(g), y),
        active: g === l,
        pending: h === g && g !== l
      };
    }),
    current: l,
    shown: w,
    shownIndex: w === void 0 ? -1 : i.indexOf(w),
    extra: A,
    enabled: x,
    pending: h !== void 0 && h !== l,
    dragging: p.value !== void 0,
    reason: j?.reason,
    reasonKind: j?.reasonKind,
    choose: m,
    preview: (g) => {
      if (!x || !i.includes(g)) return;
      const y = g === b ? void 0 : g;
      y !== p.value && (p.value = y, t.requestUpdate());
    },
    commit: (g) => {
      const y = p.value !== void 0;
      p.value = void 0, x && i.includes(g) && g !== b ? m(g) : y && t.requestUpdate();
    },
    cancel: () => {
      p.value !== void 0 && (p.value = void 0, t.requestUpdate());
    }
  };
}
function kr(t) {
  const e = t.entities.audio_sync;
  if (!e) return;
  const n = t.stateOf(e), s = t.isAvailable(e), a = Y(n, "min", 0), i = Y(n, "max", 250), r = Y(n, "step", 10), l = F.audioSync, u = Ve(t, l), c = t.isPending(l), p = s ? R(n?.state) : void 0, h = u.want ?? t.pendingValue(l) ?? p, b = s && h !== void 0, f = nn(t, l);
  (!b || c) && (f.value = void 0);
  const v = f.value ?? h, x = (m, g) => {
    const y = m();
    return g === R(y.stateOf(e)?.state) && !y.isPending(l) ? Promise.resolve() : y.call(l, () => y.services.setNumber(e, g), {
      value: g,
      until: (_) => R(_.states[e]?.state) === g,
      // One re-sync session on the bar: up to 75 s per request, plus the busy wait.
      timeoutMs: 9e4
    });
  }, j = (m) => {
    if (h === void 0 || t.isPending(l)) return;
    const g = _e(m, a, i, r);
    g !== h && ct(u, g, lt.audioSyncMs, x);
  };
  let w;
  !s && !t.barUnavailable ? w = t.t(t.barOn ? "sound.audio_sync_source_hint" : "sound.audio_sync_standby_hint") : c && (w = t.t("sound.audio_sync_slow"));
  let $;
  b || (t.barUnavailable ? $ = te(t, "unreachable", "sound.reason_unreachable") : t.barOn ? $ = te(t, "blocked", "sound.audio_sync_source_hint") : $ = te(t, "standby", "sound.audio_sync_standby_hint"));
  const A = c || u.want !== void 0;
  return {
    key: l,
    entity: e,
    label: t.t("sound.audio_sync"),
    min: a,
    max: i,
    step: r,
    current: p,
    value: v,
    valueText: v === void 0 ? t.t("common.unknown") : t.t("sound.ms", { value: t.formatNumber(v) }),
    shortText: v === void 0 ? t.t("common.unknown") : t.formatNumber(v),
    enabled: b,
    reason: $?.reason,
    reasonKind: $?.reasonKind,
    pending: A,
    dragging: f.value !== void 0,
    locked: c,
    hint: w,
    less: {
      key: l,
      label: t.t("sound.audio_sync_less"),
      icon: "mdi:minus",
      enabled: s && h !== void 0 && h > a,
      pending: A,
      reason: $?.reason,
      run: () => {
        h !== void 0 && j(h - r);
      }
    },
    more: {
      key: l,
      label: t.t("sound.audio_sync_more"),
      icon: "mdi:plus",
      enabled: s && h !== void 0 && h < i,
      pending: A,
      reason: $?.reason,
      run: () => {
        h !== void 0 && j(h + r);
      }
    },
    set: j,
    ...js(t, f, b && !c, h, a, i, r, j)
  };
}
function js(t, e, n, s, a, i, r, l) {
  return {
    preview: (u) => {
      if (!n) return;
      const c = _e(u, a, i, r), p = c === s ? void 0 : c;
      p !== e.value && (e.value = p, t.requestUpdate());
    },
    commit: (u) => {
      const c = e.value !== void 0;
      e.value = void 0, c && t.requestUpdate(), l(u);
    },
    cancel: () => {
      e.value !== void 0 && (e.value = void 0, t.requestUpdate());
    }
  };
}
function jr(t) {
  const e = t.stateOf(t.entities.front_eq_status), n = t.stateOf(t.entities.eq_preset);
  let s;
  if (e && !D(e.state))
    s = e.state;
  else {
    const a = Oe(n, "status");
    s = a === "reset_required" ? "reset_needed" : a;
  }
  return { status: s, reason: Oe(e, "reason") ?? Oe(n, "error") };
}
function Ar(t) {
  const { entities: e } = t, n = e.eqBands.some(Boolean);
  if (!e.eq_preset && !e.front_eq_status && !n) return;
  const { status: s, reason: a } = jr(t), i = n ? Tr(t) : [], r = i[0], l = r?.reason !== void 0 && i.every((u) => !u.enabled && u.reason === r.reason) ? r : void 0;
  return {
    title: t.t("sound.eq"),
    status: s ? ks(t, s) : void 0,
    reason: a,
    preset: Sr(t, s),
    bands: i,
    bandsReason: l?.reason,
    bandsReasonKind: l?.reasonKind,
    pending: t.isPending(F.preset) || Ss(t)
  };
}
function qn(t, e, n) {
  t.call(F.preset, () => t.services.selectOption(e, n), {
    value: n,
    until: (s) => s.states[e]?.state === n,
    timeoutMs: 3e4
  });
}
const As = "sound.eq_bands";
function Ss(t) {
  const e = Ve(t, As);
  return e.want !== void 0 || e.inflight !== void 0 || t.entities.eqBands.some((n, s) => t.isPending(Ye(s)));
}
function Sr(t, e) {
  const n = t.entities.eq_preset;
  if (!n) return;
  const s = t.stateOf(n), a = t.isAvailable(n), i = Qt(s, fr), r = s && i.includes(s.state) ? s.state : void 0, l = t.isPending(F.preset), u = t.pendingValue(F.preset) ?? r, c = Ss(t), p = l || c, h = a ? void 0 : ut(t), b = l ? t.t("sound.reason_preset_applying") : void 0;
  return {
    key: F.preset,
    entity: n,
    label: t.t("sound.eq_preset"),
    options: i.map((f) => ({
      value: f,
      label: dt(t, `sound.preset_${f}`, en(f)),
      selected: f === u
    })),
    current: r,
    shown: u,
    placeholder: u === void 0 ? a ? t.t("sound.eq_custom") : t.t("common.unknown") : void 0,
    enabled: a,
    reason: h?.reason,
    reasonKind: h?.reasonKind,
    pending: l,
    busy: p,
    busyReason: b ?? (c ? t.t("sound.reason_bands_sending") : void 0),
    // While a preset is applying (up to 30 s) the control ignores changes: an arrow key on a
    // closed select fires change on every press in Chromium on Windows.
    select: (f) => p || !i.includes(f) || f === u ? !1 : (qn(t, n, f), !0),
    reset: e === "reset_needed" && i.includes("original") ? {
      key: F.preset,
      label: t.t("sound.eq_reset"),
      icon: "mdi:restore",
      enabled: a && !l,
      pending: l,
      reason: h?.reason ?? b,
      run: () => qn(t, n, "original")
    } : void 0
  };
}
function Tr(t) {
  const e = t.local("sound.eq", () => ({ drag: {} })), n = Ve(t, As), s = t.isPending(F.preset), a = async (r, l) => {
    for (const [u, c] of Object.entries(l)) {
      const p = r(), h = Number(u), b = p.entities.eqBands[h];
      b && (c === R(p.stateOf(b)?.state) && !p.isPending(Ye(h)) || await p.call(Ye(h), () => p.services.setNumber(b, c), {
        value: c,
        until: (f) => R(f.states[b]?.state) === c,
        timeoutMs: 3e4
      }));
    }
  }, i = [];
  return t.entities.eqBands.forEach((r, l) => {
    if (!r) return;
    const u = t.stateOf(r), c = t.isAvailable(r), p = Y(u, "min", -6), h = Y(u, "max", 0), b = Y(u, "step", 0.5), f = c ? R(u?.state) : void 0, v = Ye(l), x = n.want?.[l] ?? n.inflight?.[l], j = c && !s;
    let w;
    s ? w = te(t, "busy", "sound.reason_preset_applying") : c || (w = ut(t)), j || delete e.drag[l];
    const $ = e.drag[l] ?? x ?? t.pendingValue(v) ?? f, A = t.entities.eqBandLabels?.[l] ?? t.t(`sound.band_${l}`), m = t.t("common.unknown");
    i.push({
      index: l,
      key: v,
      entity: r,
      label: A,
      ariaLabel: t.t("sound.eq_band_label", { band: A }),
      min: p,
      max: h,
      step: b,
      current: f,
      value: $,
      position: $ ?? h,
      shortText: $ === void 0 ? m : t.formatNumber($, { maximumFractionDigits: 1 }),
      valueText: $ === void 0 ? m : tn(t, $, !1),
      dragging: e.drag[l] !== void 0,
      pending: x !== void 0 || t.isPending(v),
      enabled: j,
      reason: w?.reason,
      reasonKind: w?.reasonKind,
      preview: (g) => {
        j && (e.drag[l] = g, t.requestUpdate());
      },
      commit: (g) => {
        const y = _e(g, p, h, b);
        if (delete e.drag[l], y === f && x === void 0 && !t.isPending(v)) {
          t.requestUpdate();
          return;
        }
        ct(n, { ...n.want ?? {}, [l]: y }, lt.eqMs, a);
      },
      cancel: () => {
        e.drag[l] !== void 0 && (delete e.drag[l], t.requestUpdate());
      }
    });
  }), i;
}
function Lr(t) {
  const e = t.entities.bass_offset;
  if (!e) return;
  const n = t.stateOf(e), s = t.isAvailable(e), a = Y(n, "min", -3), i = Y(n, "max", 3), r = Y(n, "step", 0.5), l = F.bassOffset, u = Ve(t, l), c = s ? R(n?.state) : void 0, p = u.want ?? t.pendingValue(l) ?? c, h = s && p !== void 0, b = h ? void 0 : ut(t), f = nn(t, l);
  h || (f.value = void 0);
  const v = f.value ?? p, x = u.want !== void 0 || t.isPending(l), j = Oe(n, "status"), w = (A, m) => {
    const g = A();
    return m === R(g.stateOf(e)?.state) && !g.isPending(l) ? Promise.resolve() : g.call(l, () => g.services.setNumber(e, m), {
      value: m,
      until: (y) => R(y.states[e]?.state) === m
    });
  }, $ = (A) => {
    if (p === void 0) return;
    const m = _e(A, a, i, r);
    m !== p && ct(u, m, lt.bassOffsetMs, w);
  };
  return {
    key: l,
    entity: e,
    label: t.t("sound.bass_offset"),
    min: a,
    max: i,
    step: r,
    current: c,
    value: v,
    valueText: v === void 0 ? t.t("common.unknown") : tn(t, v, !0),
    shortText: v === void 0 ? t.t("common.unknown") : vr(t, v),
    enabled: h,
    reason: b?.reason,
    reasonKind: b?.reasonKind,
    pending: x,
    dragging: f.value !== void 0,
    less: {
      key: l,
      label: t.t("sound.bass_offset_less"),
      icon: "mdi:minus",
      enabled: s && p !== void 0 && p > a,
      pending: x,
      reason: b?.reason,
      run: () => {
        p !== void 0 && $(p - r);
      }
    },
    more: {
      key: l,
      label: t.t("sound.bass_offset_more"),
      icon: "mdi:plus",
      enabled: s && p !== void 0 && p < i,
      pending: x,
      reason: b?.reason,
      run: () => {
        p !== void 0 && $(p + r);
      }
    },
    set: $,
    ...js(t, f, h, p, a, i, r, $),
    status: j ? ks(t, j) : void 0,
    error: Oe(n, "error")
  };
}
const K = (t) => t ?? d;
const Z = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, pt = (t) => (...e) => ({ _$litDirective$: t, values: e });
let mt = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, n, s) {
    this._$Ct = e, this._$AM = n, this._$Ci = s;
  }
  _$AS(e, n) {
    return this.update(e, n);
  }
  update(e, n) {
    return this.render(...n);
  }
};
const { I: zr } = fa, Nn = (t) => t, Mr = (t) => t.strings === void 0, Un = () => document.createComment(""), Se = (t, e, n) => {
  const s = t._$AA.parentNode, a = e === void 0 ? t._$AB : e._$AA;
  if (n === void 0) {
    const i = s.insertBefore(Un(), a), r = s.insertBefore(Un(), a);
    n = new zr(i, r, t, t.options);
  } else {
    const i = n._$AB.nextSibling, r = n._$AM, l = r !== t;
    if (l) {
      let u;
      n._$AQ?.(t), n._$AM = t, n._$AP !== void 0 && (u = t._$AU) !== r._$AU && n._$AP(u);
    }
    if (i !== a || l) {
      let u = n._$AA;
      for (; u !== i; ) {
        const c = Nn(u).nextSibling;
        Nn(s).insertBefore(u, a), u = c;
      }
    }
  }
  return n;
}, ie = (t, e, n = t) => (t._$AI(e, n), t), Er = {}, sn = (t, e = Er) => t._$AH = e, Or = (t) => t._$AH, jt = (t) => {
  t._$AR(), t._$AA.remove();
};
const B = pt(class extends mt {
  constructor(t) {
    if (super(t), t.type !== Z.PROPERTY && t.type !== Z.ATTRIBUTE && t.type !== Z.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Mr(t)) throw Error("`live` bindings can only contain a single expression");
  }
  render(t) {
    return t;
  }
  update(t, [e]) {
    if (e === q || e === d) return e;
    const n = t.element, s = t.name;
    if (t.type === Z.PROPERTY) {
      if (e === n[s]) return q;
    } else if (t.type === Z.BOOLEAN_ATTRIBUTE) {
      if (!!e === n.hasAttribute(s)) return q;
    } else if (t.type === Z.ATTRIBUTE && n.getAttribute(s) === e + "") return q;
    return sn(t), e;
  }
});
function Ts(t, e) {
  const n = [...e.levels.map(Cr)];
  return e.audioSync && n.push(Pr(e.audioSync)), e.eq ? n.push(Rr(e.eq, e.bassOffset)) : e.bassOffset && n.push(o`<div class="section bass-offset-only">${Ms(e.bassOffset)}</div>`), o`
    <div class="sound">
      ${e.empty ? o`<div class="hint">${e.emptyText}</div>` : n}
    </div>
  `;
}
const Ls = (t) => t.tone === "neutral" ? "" : t.tone, Dn = (t) => t.reasonKind === "blocked" ? t.reason : void 0, Br = (t) => t.replace(/\s*kHz$/, "k").replace(/\s*Hz$/, "");
function Cr(t) {
  return o`
    <div class="section level level-${t.role}">
      <div class="section-title">
        <span>${t.label}</span>${t.extra !== void 0 ? o`<span class="level-extra">${t.extra}</span>` : d}
      </div>
      <div class="seg" role="radiogroup" aria-label=${t.label}>
        ${t.options.map(
    (e) => o`
            <button
              role="radio"
              aria-checked=${String(e.active)}
              class="${e.active ? "active" : ""} ${e.pending ? "pending" : ""}"
              ?disabled=${!t.enabled}
              data-option=${e.value}
              title=${e.label}
              @click=${() => t.choose(e.value)}
            >
              ${e.label}
            </button>
          `
  )}
      </div>
      ${Dn(t) ? o`<div class="hint">${Dn(t)}</div>` : d}
    </div>
  `;
}
function Hn(t, e, n) {
  return o`
    <button
      class=${e}
      ?disabled=${!t.enabled}
      aria-disabled=${K(n === void 0 ? void 0 : n ? "true" : "false")}
      aria-label=${t.label}
      title=${t.label}
      @click=${() => t.run()}
    >
      <ha-icon .icon=${t.icon}></ha-icon>
    </button>
  `;
}
function zs(t, e) {
  return o`
    <div class="stepper ${t.pending ? "pending" : ""}" role="group" aria-label=${t.label}>
      ${Hn(t.less, `${e}-down`, t.locked)}
      <span class="stepper-value" aria-live="polite"> ${t.valueText} </span>
      ${Hn(t.more, `${e}-up`, t.locked)}
    </div>
  `;
}
function Pr(t) {
  return o`
    <div class="section audio-sync">
      <div class="sound-row">
        <span class="sound-row-label">${t.label}</span>
        ${zs(t, "sync")}
      </div>
      ${t.hint ? o`<div class="hint">${t.hint}</div>` : d}
    </div>
  `;
}
function Rr(t, e) {
  return o`
    <div class="section eq">
      <div class="section-title">
        <span>${t.title}</span>
        ${t.status ? o`<span class="badge eq-status ${Ls(t.status)}" aria-live="polite">${t.status.label}</span>` : d}
      </div>
      ${t.reason ? o`<div class="hint eq-reason">${t.reason}</div>` : d}
      ${t.preset ? qr(t.preset) : d} ${t.bands.length ? Nr(t) : d}
      ${e ? Ms(e) : d}
    </div>
  `;
}
function qr(t) {
  const e = "sound-eq-preset", n = (s) => {
    const a = s.target;
    t.select(a.value) || (a.value = t.shown ?? "");
  };
  return o`
    <div class="eq-preset-row">
      <div class="field eq-preset">
        <label for=${e}>${t.label}</label>
        <select
          id=${e}
          class="select ${t.pending ? "pending" : ""}"
          ?disabled=${!t.enabled}
          aria-busy=${t.busy ? "true" : "false"}
          .value=${B(t.shown ?? "")}
          @change=${n}
        >
          ${t.placeholder !== void 0 ? o`<option value="" disabled selected>${t.placeholder}</option>` : d}
          ${t.options.map(
    (s) => o`<option value=${s.value} ?selected=${s.selected}>${s.label}</option>`
  )}
        </select>
      </div>
      ${t.reset ? o`<button class="btn small eq-reset" ?disabled=${!t.reset.enabled} @click=${() => t.reset.run()}>
            ${t.reset.label}
          </button>` : d}
    </div>
  `;
}
function Nr(t) {
  return o`
    <div class="eq-bands" style="--eq-count: ${t.bands.length}" role="group" aria-label=${t.title}>
      ${t.bands.map(
    (e) => o`
          <div class="eq-band ${e.pending ? "pending" : ""}">
            <span class="eq-value">${e.shortText}</span>
            <span class="eq-track">
              <input
                class="slider eq-slider"
                type="range"
                aria-orientation="vertical"
                data-band=${e.index}
                min=${e.min}
                max=${e.max}
                step=${e.step}
                .value=${B(String(e.position))}
                ?disabled=${!e.enabled}
                aria-label=${e.ariaLabel}
                aria-valuetext=${e.valueText}
                @input=${(n) => e.preview(Number(n.target.value))}
                @change=${(n) => e.commit(Number(n.target.value))}
              />
            </span>
            <span class="eq-freq" title=${e.label}>${t.bands.length > 5 ? Br(e.label) : e.label}</span>
          </div>
        `
  )}
    </div>
  `;
}
function Ms(t) {
  return o`
    <div class="bass-offset">
      <div class="sound-row">
        <span class="sound-row-label">
          <span>${t.label}</span>
          ${t.status ? o`<span class="badge offset-status ${Ls(t.status)}">${t.status.label}</span>` : d}
        </span>
        ${zs(t, "offset")}
      </div>
      ${t.error ? o`<div class="hint warn-text offset-error">${t.error}</div>` : d}
    </div>
  `;
}
const Ur = O`
  .sound .level-extra {
    text-transform: none;
    letter-spacing: 0;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
  }
  .sound .section-title .badge {
    text-transform: none;
    letter-spacing: 0;
  }
  .sound-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }
  .sound-row-label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-size: 0.95rem;
  }
  .sound .stepper .stepper-value {
    min-width: 72px;
  }
  .eq-preset-row {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    flex-wrap: wrap;
  }
  .eq-preset {
    flex: 1 1 160px;
  }
  .eq-preset select {
    width: 100%;
  }
  .eq-bands {
    display: grid;
    grid-template-columns: repeat(var(--eq-count, 5), minmax(0, 1fr));
    gap: 4px;
    padding: 10px 4px;
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-surface);
  }
  .eq-band {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  /*
   * A horizontal slider turned by -90deg inside a fixed box: works in every browser (writing-mode
   * on range inputs needs Chromium 124 / Safari 17.4, which older wall-panel tablets lack).
   */
  .eq-track {
    position: relative;
    width: 28px;
    height: 120px;
    flex: none;
  }
  .eq-band input[type="range"].eq-slider {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 120px;
    height: 28px;
    margin: 0;
    transform: translate(-50%, -50%) rotate(-90deg);
  }
  .eq-value {
    font-size: 0.85rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .eq-freq {
    font-size: 0.75rem;
    color: var(--jbl-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
  .bass-offset {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 4px;
  }
`;
function Dr(t, e) {
  return e.empty ? o`<div class="sound-cards hint">${e.emptyText}</div>` : o`
    <div class="sound-cards">
      <div class="sound-cards-grid">
        ${e.levels.map((n) => Ir(t, n))}
        ${e.audioSync ? In(t, e.audioSync, "sync") : d}
        ${e.bassOffset ? In(t, e.bassOffset, "offset") : d}
        ${e.eq ? Fr(t, e.eq) : d}
      </div>
    </div>
  `;
}
const Es = (t) => t.tone === "neutral" ? "" : t.tone;
function Os(t) {
  return t.some((e) => e !== d) ? o`<div class="sound-cards-msg">${t}</div>` : d;
}
function an(t, e) {
  return e ? o`<span class="spinner sound-cards-spinner" role="img" aria-label=${t.t("sound_cards.sending")}></span>` : d;
}
function Rt(t, e, n, s, a, i) {
  return o`
    <button
      class="sound-cards-btn ${n}"
      ?disabled=${!s}
      aria-disabled=${K(i === void 0 ? void 0 : i ? "true" : "false")}
      aria-label=${t}
      title=${t}
      @click=${a}
    >
      <ha-icon .icon=${e}></ha-icon>
    </button>
  `;
}
const Hr = /* @__PURE__ */ new Set(["atmos", "rear"]);
function Ir(t, e) {
  const { options: n, shownIndex: s } = e, a = n.length, i = Hr.has(e.role), r = s >= 0, l = r ? n[s] : void 0, u = t.t("common.unknown");
  let c, p;
  i ? (c = r ? (s - 1 + a) % a : a - 1, p = r ? (s + 1) % a : 0) : (c = r ? s - 1 : -1, p = r && s < a - 1 ? s + 1 : -1);
  const h = e.enabled && a > 1 && c >= 0, b = e.enabled && a > 1 && p >= 0, f = `sound-cards-${e.role}-title`;
  let v, x = d;
  e.role === "bass" ? v = o`${l?.label ?? u}${r ? o`<span class="sound-cards-unit">/${a}</span>` : d}` : e.role === "center" ? (v = o`${e.extra ?? u}`, r && (x = o`<div class="sound-cards-sub">${t.t("sound_cards.level_of", { value: s + 1, total: a })}</div>`)) : v = o`${l?.label ?? u}`;
  const j = t.t(i ? "sound_cards.previous" : "sound_cards.less", { name: e.label }), w = t.t(i ? "sound_cards.next" : "sound_cards.more", { name: e.label });
  return o`
    <section
      class="sound-cards-tile sound-cards-level sound-cards-${e.role} ${e.enabled ? "" : "blocked"}"
      role="group"
      aria-labelledby=${f}
      data-role=${e.role}
    >
      <div class="sound-cards-head">
        <span class="sound-cards-title" id=${f} title=${e.label}>${e.label}</span>
        ${an(t, e.pending)}
      </div>
      <div class="sound-cards-value ${e.pending ? "pending" : ""}" aria-live="polite">${v}</div>
      ${x} ${Os([e.reason ? o`<div class="hint sound-cards-reason">${e.reason}</div>` : d])}
      <div class="sound-cards-controls">
        ${Rt(
    j,
    i ? "mdi:chevron-left" : "mdi:minus",
    "sound-cards-prev",
    h,
    () => e.choose(n[c].value)
  )}
        <span class="sound-cards-pips ${i ? "dots" : "bars"}" aria-hidden="true">
          ${n.map(
    ($, A) => o`<span
                class="sound-cards-pip ${A <= s && !i ? "on" : ""} ${A === s ? "shown" : ""} ${$.active ? "active" : ""} ${$.pending ? "pending" : ""}"
                style=${i ? "" : `height: ${34 + Math.round(A / Math.max(1, a - 1) * 66)}%`}
              ></span>`
  )}
        </span>
        ${Rt(
    w,
    i ? "mdi:chevron-right" : "mdi:plus",
    "sound-cards-next",
    b,
    () => e.choose(n[p].value)
  )}
      </div>
    </section>
  `;
}
function Vr(t) {
  return "status" in t || "error" in t;
}
function Gr(t) {
  const { min: e, max: n, value: s } = t, a = n - e || 1, i = (p) => Math.min(1, Math.max(0, (p - e) / a)), r = e < 0 && n > 0 ? i(0) : 0, l = s === void 0 ? r : i(s), u = Math.min(r, l), c = Math.abs(l - r);
  return o`
    <span class="sound-cards-meter ${s === void 0 ? "unknown" : ""}" aria-hidden="true">
      ${r > 0 ? o`<span class="sound-cards-meter-zero" style="left: ${r * 100}%"></span>` : d}
      <span class="sound-cards-meter-fill" style="left: ${u * 100}%; width: ${c * 100}%"></span>
      ${s !== void 0 ? o`<span class="sound-cards-meter-dot" style="left: ${l * 100}%"></span>` : d}
    </span>
  `;
}
function In(t, e, n) {
  const s = Vr(e) ? e : void 0, a = `sound-cards-${n}-title`, i = (l, u) => Rt(l.label, l.icon, u, l.enabled, () => l.run(), e.locked), r = e.reason ?? e.hint;
  return o`
    <section
      class="sound-cards-tile sound-cards-${n} ${e.locked ? "locked" : ""}"
      role="group"
      aria-labelledby=${a}
    >
      <div class="sound-cards-head">
        <span class="sound-cards-title" id=${a} title=${e.label}>${e.label}</span>
        ${an(t, e.pending)}
        ${s?.status ? o`<span class="badge sound-cards-badge ${Es(s.status)}">${s.status.label}</span>` : d}
      </div>
      <div class="sound-cards-value ${e.pending ? "pending" : ""}" aria-live="polite">${e.valueText}</div>
      ${Os([
    r ? o`<div class="hint sound-cards-reason">${r}</div>` : d,
    s?.error ? o`<div class="hint warn-text sound-cards-error">${s.error}</div>` : d
  ])}
      <div class="sound-cards-controls">
        ${i(e.less, "sound-cards-less")} ${Gr(e)} ${i(e.more, "sound-cards-more")}
      </div>
    </section>
  `;
}
function Fr(t, e) {
  return o`
    <section class="sound-cards-tile sound-cards-eq" role="group" aria-labelledby="sound-cards-eq-title">
      <div class="sound-cards-head">
        <span class="sound-cards-title" id="sound-cards-eq-title" title=${e.title}>${e.title}</span>
        ${an(t, e.pending)}
        ${e.status ? o`<span class="badge sound-cards-badge sound-cards-eq-status ${Es(e.status)}" aria-live="polite"
              >${e.status.label}</span
            >` : d}
      </div>
      ${e.reason ? o`<div class="hint sound-cards-reason sound-cards-eq-reason">${e.reason}</div>` : d}
      ${e.preset ? Kr(e.preset, e.bandsReason) : d} ${e.bands.length ? Wr(t, e) : d}
    </section>
  `;
}
function Kr(t, e) {
  const n = "sound-cards-preset", s = (a) => {
    const i = a.target;
    t.select(i.value) || (i.value = t.shown ?? "");
  };
  return o`
    <div class="sound-cards-preset-row">
      <label class="sound-cards-preset-label" for=${n}>${t.label}</label>
      <select
        id=${n}
        class="select sound-cards-preset ${t.pending ? "pending" : ""}"
        ?disabled=${!t.enabled}
        aria-busy=${t.busy ? "true" : "false"}
        title=${K(t.busy ? t.busyReason : void 0)}
        .value=${B(t.shown ?? "")}
        @change=${s}
      >
        ${t.placeholder !== void 0 ? o`<option value="" disabled selected>${t.placeholder}</option>` : d}
        ${t.options.map((a) => o`<option value=${a.value} ?selected=${a.selected}>${a.label}</option>`)}
      </select>
      ${t.reset ? o`<button
            class="btn small primary sound-cards-reset"
            ?disabled=${!t.reset.enabled}
            @click=${() => t.reset.run()}
          >
            <ha-icon .icon=${t.reset.icon}></ha-icon>${t.reset.label}
          </button>` : d}
    </div>
    ${t.reason && t.reason !== e ? o`<div class="hint sound-cards-reason sound-cards-preset-reason">${t.reason}</div>` : d}
  `;
}
function Jr(t) {
  const e = [{ x: 0, y: t[0].y }, ...t, { x: 100, y: t[t.length - 1].y }], n = e.length, s = e.slice(0, -1).map((l, u) => (e[u + 1].y - l.y) / (e[u + 1].x - l.x || 1)), a = e.map((l, u) => u === 0 ? s[0] : u === n - 1 ? s[n - 2] : s[u - 1] * s[u] <= 0 ? 0 : (s[u - 1] + s[u]) / 2);
  for (let l = 0; l < n - 1; l++) {
    if (s[l] === 0) {
      a[l] = 0, a[l + 1] = 0;
      continue;
    }
    const u = a[l] / s[l], c = a[l + 1] / s[l], p = u * u + c * c;
    if (p > 9) {
      const h = 3 / Math.sqrt(p);
      a[l] = h * u * s[l], a[l + 1] = h * c * s[l];
    }
  }
  const i = (l) => String(Math.round(l * 100) / 100);
  let r = `M ${i(e[0].x)} ${i(e[0].y)}`;
  for (let l = 0; l < n - 1; l++) {
    const u = (e[l + 1].x - e[l].x) / 3;
    r += ` C ${i(e[l].x + u)} ${i(e[l].y + a[l] * u)} ${i(e[l + 1].x - u)} ${i(e[l + 1].y - a[l + 1] * u)} ${i(e[l + 1].x)} ${i(e[l + 1].y)}`;
  }
  return r;
}
function Wr(t, e) {
  const { bands: n } = e, s = n.length, a = Math.max(...n.map((m) => m.max)), i = Math.min(...n.map((m) => m.min)), r = a - i || 1, l = (m) => Math.min(1, Math.max(0, (a - m) / r)), u = n.map((m, g) => ({ x: (g + 0.5) / s * 100, y: l(m.position) * 100 })), c = Jr(u), p = r <= 12 ? 1 : r / 6, h = [];
  for (let m = a; m >= i - 1e-9; m -= p) h.push(Math.round(m * 100) / 100);
  const b = (m) => m === a || m === i || Math.abs(m % 3) < 1e-9, f = (m, g, y) => _e(m.startValue - (g - m.startY) / m.height * r, y.min, y.max, y.step), v = (m) => {
    const g = m.currentTarget, y = g.soundCardsDrag;
    if (!(!y || y.pointerId !== m.pointerId))
      return g.soundCardsDrag = void 0, y;
  }, x = (m) => (g) => {
    const y = g.currentTarget;
    if (!m.enabled || m.value === void 0 || g.button > 0 || y.soundCardsDrag) return;
    const _ = y.closest(".sound-cards-area")?.getBoundingClientRect().height ?? 0;
    if (!(_ <= 0)) {
      g.preventDefault();
      try {
        y.setPointerCapture?.(g.pointerId);
      } catch {
      }
      y.focus({ preventScroll: !0 }), y.soundCardsDrag = { pointerId: g.pointerId, startY: g.clientY, startValue: m.value, height: _ };
    }
  }, j = (m) => (g) => {
    const y = g.currentTarget.soundCardsDrag;
    if (!y || y.pointerId !== g.pointerId) return;
    if (!m.enabled) {
      v(g) && m.cancel();
      return;
    }
    const _ = f(y, g.clientY, m);
    _ !== (y.last ?? y.startValue) && (y.last = _, m.preview(_));
  }, w = (m) => (g) => {
    const y = v(g);
    if (y) {
      try {
        g.currentTarget.releasePointerCapture?.(g.pointerId);
      } catch {
      }
      y.last !== void 0 && (m.enabled ? m.commit(f(y, g.clientY, m)) : m.cancel());
    }
  }, $ = (m) => (g) => {
    v(g) && m.cancel();
  }, A = (m) => (g) => {
    if (!m.enabled) return;
    const y = m.value ?? m.position, _ = m.step * 2, T = {
      ArrowUp: y + m.step,
      ArrowRight: y + m.step,
      ArrowDown: y - m.step,
      ArrowLeft: y - m.step,
      PageUp: y + _,
      PageDown: y - _,
      Home: m.max,
      End: m.min
    };
    if (!(g.key in T)) return;
    g.preventDefault();
    const C = _e(T[g.key], m.min, m.max, m.step);
    C !== y && m.commit(C);
  };
  return o`
    <div class="sound-cards-plot">
      <div class="sound-cards-area">
        <svg class="sound-cards-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          ${h.map(
    (m) => he`<line class="sound-cards-grid-line ${m === 0 ? "zero" : b(m) ? "major" : ""}" x1="0" x2="100"
                y1=${l(m) * 100} y2=${l(m) * 100} vector-effect="non-scaling-stroke"></line>`
  )}
          ${u.map(
    (m) => he`<line class="sound-cards-grid-col" x1=${m.x} x2=${m.x} y1="0" y2="100" vector-effect="non-scaling-stroke"></line>`
  )}
          <path class="sound-cards-fill" d="${c} L 100 100 L 0 100 Z"></path>
          <path class="sound-cards-line" d=${c} vector-effect="non-scaling-stroke"></path>
        </svg>
        ${h.filter(b).map(
    (m) => o`<span class="sound-cards-db" style="top: ${l(m) * 100}%" aria-hidden="true"
              >${t.formatNumber(m, { maximumFractionDigits: 1 })}</span
            >`
  )}
        ${n.map((m, g) => Qr(m, g, s, l(m.position), x, j, w, $, A))}
      </div>
    </div>
    <div class="sound-cards-freqs" style="grid-template-columns: repeat(${s}, minmax(0, 1fr))" aria-hidden="true">
      ${n.map((m) => o`<span class="sound-cards-freq">${m.label}</span>`)}
    </div>
    ${e.bandsReason ? o`<div class="hint sound-cards-reason sound-cards-bands-reason">${e.bandsReason}</div>` : n.some((m) => m.enabled) ? o`<div class="hint sound-cards-eq-hint">${t.t("sound_cards.eq_hint")}</div>` : d}
  `;
}
function Qr(t, e, n, s, a, i, r, l, u) {
  const c = [
    t.enabled ? "" : "disabled",
    t.pending ? "pending" : "",
    t.dragging ? "dragging" : "",
    t.value === void 0 ? "unknown" : ""
  ].join(" ");
  return o`
    <div
      class="sound-cards-col ${c}"
      data-band=${t.index}
      style="left: ${e / n * 100}%; width: ${100 / n}%"
    >
      <span class="sound-cards-tag" style="top: ${s * 100}%" aria-hidden="true">${t.shortText}</span>
      <span
        class="sound-cards-knob"
        style="top: ${s * 100}%"
        role="slider"
        tabindex=${t.enabled ? "0" : "-1"}
        aria-orientation="vertical"
        aria-label=${t.ariaLabel}
        aria-valuemin=${t.min}
        aria-valuemax=${t.max}
        aria-valuenow=${K(t.value)}
        aria-valuetext=${t.valueText}
        aria-disabled=${t.enabled ? "false" : "true"}
        @keydown=${u(t)}
        @pointerdown=${a(t)}
        @pointermove=${i(t)}
        @pointerup=${r(t)}
        @pointercancel=${l(t)}
        @lostpointercapture=${l(t)}
      ></span>
    </div>
  `;
}
const Yr = O`
  .sound-cards-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  /*
   * One column on narrow cards: value on the left, the two buttons on the right with the option
   * pips (or the range meter) under them, so the tiles stay short and the value keeps its width.
   */
  @container (max-width: 340px) {
    .sound-cards-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 8px;
    }
    .sound-cards-tile:not(.sound-cards-eq) {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      column-gap: 6px;
      row-gap: 4px;
      align-items: center;
    }
    .sound-cards-tile:not(.sound-cards-eq) > * {
      grid-column: 1 / -1;
    }
    .sound-cards-tile:not(.sound-cards-eq) > .sound-cards-head {
      grid-row: 1;
    }
    /* The explanation goes under the buttons here: full width, below the pips. */
    .sound-cards-tile:not(.sound-cards-eq) > .sound-cards-msg {
      grid-row: 4;
    }
    .sound-cards-tile:not(.sound-cards-eq) > .sound-cards-value {
      grid-column: 1;
      grid-row: 2;
    }
    .sound-cards-tile:not(.sound-cards-eq) > .sound-cards-sub {
      grid-column: 1;
      grid-row: 3;
      margin-top: 0;
    }
    .sound-cards-tile:not(.sound-cards-eq) > .sound-cards-controls {
      display: contents;
    }
    .sound-cards-prev,
    .sound-cards-less {
      grid-column: 2;
      grid-row: 2;
    }
    .sound-cards-next,
    .sound-cards-more {
      grid-column: 3;
      grid-row: 2;
    }
    .sound-cards-pips,
    .sound-cards-meter {
      grid-column: 2 / 4;
      grid-row: 3;
      align-self: center;
    }
    .sound-cards-pips {
      height: 14px;
      gap: 3px;
    }
    .sound-cards-meter {
      margin: 0 4px;
    }
    .sound-cards-value {
      font-size: 1.4rem;
    }
  }
  .sound-cards-tile {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
    padding: 10px 12px 12px;
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-surface);
    border: 1px solid var(--jbl-border);
    box-sizing: border-box;
  }
  .sound-cards-eq {
    grid-column: 1 / -1;
    gap: 8px;
  }
  .sound-cards-head {
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: 20px;
    flex-wrap: nowrap;
  }
  /* A long title ellipsizes (full text in its title attribute); the badge stays on the line. */
  .sound-cards-title {
    flex: 1 1 0;
    min-width: 0;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--jbl-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sound-cards-badge {
    flex: none;
  }
  .sound-cards-value {
    font-size: 1.6rem;
    line-height: 1.15;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sound-cards-unit {
    font-size: 0.95rem;
    font-weight: 400;
    color: var(--jbl-muted);
    margin-inline-start: 1px;
  }
  .sound-cards-sub {
    font-size: 0.8rem;
    color: var(--jbl-muted);
    margin-top: -4px;
  }
  .sound-cards-tile.blocked .sound-cards-value {
    color: var(--jbl-muted);
  }
  .sound-cards-controls {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: auto;
    padding-top: 2px;
  }
  .sound-cards-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 40px;
    height: 40px;
    padding: 0;
    border-radius: 50%;
    border: 1px solid var(--jbl-border);
    background: var(--jbl-card-bg);
    cursor: pointer;
  }
  .sound-cards-btn:hover:not(:disabled):not([aria-disabled="true"]) {
    border-color: var(--jbl-accent);
    background: rgba(var(--jbl-accent-rgb), 0.12);
  }
  .sound-cards-btn:disabled,
  .sound-cards-btn[aria-disabled="true"] {
    cursor: default;
    opacity: 0.4;
  }
  .sound-cards-msg {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .sound-cards-reason,
  .sound-cards-error {
    font-size: 0.8rem;
  }

  /* Option pips between the buttons: rising bars for bass/center, dots for atmos/rear. */
  .sound-cards-pips {
    flex: 1 1 auto;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 4px;
    height: 18px;
    min-width: 0;
  }
  .sound-cards-pips.dots {
    align-items: center;
    gap: 6px;
  }
  .sound-cards-pip {
    flex: 0 1 8px;
    min-width: 3px;
    border-radius: 2px;
    background: rgba(127, 127, 127, 0.3);
  }
  .sound-cards-pips.dots .sound-cards-pip {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .sound-cards-pip.on,
  .sound-cards-pip.shown {
    background: var(--jbl-accent);
  }
  /* The option the bar confirms, while another one is pending (stepping down, or cycling). */
  .sound-cards-pip.active:not(.shown):not(.on) {
    background: rgba(var(--jbl-accent-rgb), 0.45);
  }
  .sound-cards-pip.pending {
    background: transparent;
    box-shadow: inset 0 0 0 2px var(--jbl-accent);
    animation: jbl-pulse 1.1s ease-in-out infinite;
  }
  .sound-cards-tile.blocked .sound-cards-pip.on {
    background: var(--jbl-disabled);
  }
  /* Greyed out, but the current option stays visible. */
  .sound-cards-tile.blocked .sound-cards-pip.shown {
    background: var(--jbl-muted);
  }
  .sound-cards-tile.blocked .sound-cards-pips.dots .sound-cards-pip.shown {
    width: 10px;
    height: 10px;
  }

  /* Range meter of the steppers. */
  .sound-cards-meter {
    position: relative;
    flex: 1 1 auto;
    height: 4px;
    border-radius: 2px;
    background: rgba(127, 127, 127, 0.3);
    min-width: 24px;
  }
  .sound-cards-meter-fill {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 2px;
    background: var(--jbl-accent);
  }
  .sound-cards-meter-zero {
    position: absolute;
    top: -3px;
    bottom: -3px;
    width: 2px;
    margin-left: -1px;
    background: var(--jbl-muted);
  }
  .sound-cards-meter-dot {
    position: absolute;
    top: 50%;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--jbl-accent);
    transform: translate(-50%, -50%);
  }
  .sound-cards-tile.locked .sound-cards-meter-dot {
    animation: jbl-pulse 1.1s ease-in-out infinite;
  }

  /* Front EQ */
  .sound-cards-preset-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .sound-cards-preset-label {
    font-size: 0.85rem;
    color: var(--jbl-muted);
  }
  .sound-cards-preset {
    flex: 1 1 140px;
  }
  .sound-cards-reset ha-icon {
    --mdc-icon-size: 16px;
  }
  .sound-cards-plot {
    position: relative;
    height: 168px;
    margin-top: 2px;
    border-radius: 6px;
    background: var(--jbl-card-bg);
    border: 1px solid var(--jbl-border);
  }
  .sound-cards-area {
    position: absolute;
    top: 30px;
    bottom: 12px;
    left: 30px;
    right: 8px;
  }
  .sound-cards-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .sound-cards-grid-line {
    stroke: var(--jbl-border);
    stroke-width: 1;
  }
  .sound-cards-grid-line.major {
    stroke: rgba(127, 127, 127, 0.4);
  }
  .sound-cards-grid-line.zero {
    stroke: var(--jbl-muted);
    stroke-dasharray: 3 3;
  }
  .sound-cards-grid-col {
    stroke: var(--jbl-border);
    stroke-width: 1;
    stroke-dasharray: 2 4;
  }
  .sound-cards-fill {
    fill: var(--jbl-accent);
    fill-opacity: 0.16;
    stroke: none;
  }
  .sound-cards-line {
    fill: none;
    stroke: var(--jbl-accent);
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sound-cards-db {
    position: absolute;
    right: calc(100% + 6px);
    transform: translateY(-50%);
    font-size: 0.7rem;
    color: var(--jbl-muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  /*
   * Columns only place the points: they take no pointer input, so a swipe over the graph scrolls
   * the page. Only the knob (with its 44 px hit area) captures touch.
   */
  .sound-cards-col {
    position: absolute;
    top: 0;
    bottom: 0;
    pointer-events: none;
  }
  .sound-cards-tag,
  .sound-cards-knob {
    position: absolute;
    left: 50%;
  }
  .sound-cards-tag {
    transform: translate(-50%, calc(-100% - 12px));
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    background: var(--jbl-card-bg);
    box-shadow: inset 0 0 0 1px var(--jbl-border);
    color: var(--jbl-text);
    pointer-events: none;
  }
  .sound-cards-col.dragging .sound-cards-tag {
    background: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
  }
  .sound-cards-knob {
    width: 18px;
    height: 18px;
    box-sizing: border-box;
    border-radius: 50%;
    background: var(--jbl-accent-fill);
    border: 3px solid var(--jbl-card-bg);
    box-shadow: 0 0 0 1px var(--jbl-accent), 0 1px 3px rgba(0, 0, 0, 0.35);
    transform: translate(-50%, -50%);
    transition: width 100ms ease, height 100ms ease;
    outline: none;
    pointer-events: auto;
    touch-action: none;
    cursor: ns-resize;
  }
  /* A 44 x 44 px transparent hit area around the point. */
  .sound-cards-knob::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 44px;
    height: 44px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    touch-action: none;
  }
  .sound-cards-col:not(.disabled) .sound-cards-knob:hover,
  .sound-cards-col.dragging .sound-cards-knob {
    width: 22px;
    height: 22px;
  }
  .sound-cards-col.pending .sound-cards-knob {
    animation: jbl-pulse 1.1s ease-in-out infinite;
  }
  .sound-cards-col.disabled .sound-cards-knob,
  .sound-cards-col.unknown .sound-cards-knob {
    background: var(--jbl-disabled);
    box-shadow: 0 0 0 1px var(--jbl-border);
  }
  .sound-cards-col.disabled .sound-cards-knob {
    cursor: default;
  }
  /* After the disabled/unknown rules, so an enabled point with an unknown value keeps its ring. */
  .sound-cards-col .sound-cards-knob:focus-visible {
    box-shadow: 0 0 0 1px var(--jbl-accent), 0 0 0 4px rgba(var(--jbl-accent-rgb), 0.45);
  }
  .sound-cards-freqs {
    display: grid;
    margin: -2px 8px 0 30px;
  }
  .sound-cards-freq {
    text-align: center;
    font-size: 0.72rem;
    color: var(--jbl-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sound-cards-eq-hint {
    font-size: 0.75rem;
  }
`;
function Xr(t, e) {
  if (e.empty) return o`<div class="sound-mixer hint">${e.emptyText}</div>`;
  const n = eo(e), s = e.levels.map((i) => io(t, i, n)), a = e.eq !== void 0 || e.bassOffset !== void 0;
  return o`
    <div class="sound-mixer">
      ${s.length || a ? o`
            <div class="sound-mixer-console" role="group" aria-label=${t.t("sound_mixer.console")} @scroll=${Zr}>
              <div class="sound-mixer-desk">
                ${s.length ? o`
                      <div class="sound-mixer-group sound-mixer-levels" role="group" aria-label=${t.t("sound_mixer.levels")}>
                        <div class="sound-mixer-head">
                          <div class="section-title"><span>${t.t("sound_mixer.levels")}</span></div>
                        </div>
                        <div class="sound-mixer-strips">${s.map(qt)}</div>
                      </div>
                    ` : d}
                ${s.length && a ? o`<span class="sound-mixer-divider" aria-hidden="true"></span>` : d}
                ${a ? lo(t, e.eq, e.bassOffset, n) : d}
              </div>
            </div>
          ` : d}
      ${to(n)} ${e.audioSync ? po(e.audioSync) : d}
    </div>
  `;
}
function Zr(t) {
  const e = t.currentTarget, n = e.scrollWidth - e.clientWidth, s = e.scrollLeft;
  e.dataset.scroll = n <= 1 ? "none" : s <= 1 ? "start" : s >= n - 1 ? "end" : "mid";
  const a = e.querySelector(".sound-mixer-eq");
  e.toggleAttribute("data-eq-stuck", a !== null && n > 1 && s > a.offsetLeft + 1);
}
const Bs = "sound-mixer-note-preset";
function eo(t) {
  const e = [], n = { list: e, byReason: /* @__PURE__ */ new Map() };
  for (const p of t.levels)
    p.reason && p.reasonKind === "blocked" && e.push({ id: `sound-mixer-note-${p.role}`, title: p.label, text: p.reason, icon: "mdi:lock-outline" });
  const s = t.eq, a = s?.preset?.reset;
  s && (s.reason || a) && e.push({
    id: "sound-mixer-note-eq",
    title: s.title,
    text: s.reason ?? s.status?.label ?? "",
    icon: "mdi:information-outline",
    action: a
  });
  const i = s?.bands.find((p) => !p.enabled && p.reasonKind === "busy");
  s && i?.reason && e.push({ id: Bs, title: s.title, text: i.reason, icon: "mdi:timer-sand" });
  const r = t.bassOffset;
  r?.error && e.push({ id: "sound-mixer-note-offset", title: r.label, text: r.error, icon: "mdi:alert-outline", warn: !0 });
  const l = [];
  for (const p of t.levels) !p.enabled && p.reasonKind !== "blocked" && l.push({ name: p.label, reason: p.reason });
  if (s) {
    const p = s.bands.filter((f) => !f.enabled && f.reasonKind !== "busy"), h = s.preset, b = h !== void 0 && !h.enabled;
    if (s.bandsReason && p.length === s.bands.length && (!h || b && h.reason === s.bandsReason))
      l.push({ name: s.title, reason: s.bandsReason });
    else {
      b && l.push({ name: h.label, reason: h.reason });
      for (const f of p) l.push({ name: f.ariaLabel, reason: f.reason });
    }
  }
  r && !r.enabled && l.push({ name: r.label, reason: r.reason });
  const u = /* @__PURE__ */ new Map();
  for (const p of l)
    p.reason && u.set(p.reason, [...u.get(p.reason) ?? [], p.name]);
  let c = 0;
  for (const [p, h] of u) {
    const b = `sound-mixer-note-off-${c++}`;
    n.byReason.set(p, b), e.push({ id: b, title: h.join(", "), text: p, icon: "mdi:power-plug-off-outline" });
  }
  return n;
}
const rn = (t, e) => e === void 0 ? void 0 : t.byReason.get(e);
function to(t) {
  return t.list.length ? o`
    <div class="sound-mixer-notes">
      ${t.list.map(
    (e) => o`
          <p class="hint sound-mixer-note ${e.warn ? "is-warn" : ""}" id=${e.id}>
            <ha-icon .icon=${e.icon} aria-hidden="true"></ha-icon>
            <span class="sound-mixer-note-text"><strong>${e.title}:</strong> ${e.text}</span>
            ${e.action ? no(e.action) : d}
          </p>
        `
  )}
    </div>
  ` : d;
}
function no(t) {
  return o`
    <button class="btn small sound-mixer-reset ${t.pending ? "pending" : ""}" ?disabled=${!t.enabled} @click=${() => t.run()}>
      <ha-icon .icon=${t.icon} aria-hidden="true"></ha-icon>${t.label}
    </button>
  `;
}
const on = (t, e, n) => n > e ? (t - e) / (n - e) : 0, so = (t) => t.length > 4;
function Cs(t, e, n) {
  const s = t.t(e);
  return s === e || s.startsWith("sound_mixer.") ? n : s;
}
function Ps(t, e) {
  const n = [];
  for (let s = Math.ceil(t); s <= Math.floor(e); s++) n.push({ p: on(s, t, e), strong: s === 0 });
  return n;
}
function ao(t) {
  const e = t.options.map((s, a) => a), n = t.options.findIndex((s) => s.value === "muted");
  return n > 0 && e.splice(e.indexOf(n), 1).forEach((s) => e.unshift(s)), e;
}
function io(t, e, n) {
  const s = ao(e), a = e.shownIndex >= 0 ? e.options[e.shownIndex] : void 0, i = Math.max(s.length - 1, 0), r = t.t("common.unknown"), l = a?.shortLabel ?? r, u = a?.label ?? r, c = (h) => e.options[s[h]], p = e.reasonKind === "blocked";
  return {
    id: `sound-mixer-${e.role}`,
    cls: `sound-mixer-level sound-mixer-level-${e.role}`,
    name: Cs(t, `sound_mixer.short_${e.role}`, e.label),
    ariaLabel: e.label,
    valueText: l,
    valueTitle: l !== u ? u : void 0,
    subText: e.extra,
    ariaValueText: e.extra ? `${u}, ${e.extra}` : u,
    min: 0,
    max: i,
    step: 1,
    position: Math.max(s.indexOf(e.shownIndex), 0),
    ticks: s.map((h, b) => ({ p: on(b, 0, i), on: e.options[h].active })),
    enabled: e.enabled && s.length > 0,
    pending: e.pending,
    dragging: e.dragging,
    unknown: e.shownIndex < 0,
    blocked: p,
    describedBy: p ? `sound-mixer-note-${e.role}` : rn(n, e.reason),
    data: e.role,
    onInput: (h) => {
      const b = c(h);
      b && e.preview(b.value);
    },
    onCommit: (h) => {
      const b = c(h);
      b ? e.commit(b.value) : e.cancel();
    }
  };
}
function ro(t, e, n) {
  return {
    id: `sound-mixer-band-${e.index}`,
    cls: "sound-mixer-band",
    name: Cs(t, `sound_mixer.band_${e.index}`, e.label),
    ariaLabel: e.ariaLabel,
    valueText: e.shortText,
    ariaValueText: e.valueText,
    min: e.min,
    max: e.max,
    step: e.step,
    position: e.position,
    ticks: Ps(e.min, e.max),
    enabled: e.enabled,
    pending: e.pending,
    dragging: e.dragging,
    describedBy: e.reasonKind === "busy" ? Bs : rn(n, e.reason),
    data: String(e.index),
    onInput: (s) => e.preview(s),
    onCommit: (s) => e.commit(s)
  };
}
function oo(t, e, n) {
  const s = [e.error ? "sound-mixer-note-offset" : void 0, rn(n, e.reason)].filter(Boolean).join(" ");
  return {
    id: "sound-mixer-offset",
    cls: "sound-mixer-offset",
    name: t.t("sound_mixer.short_bass_offset"),
    ariaLabel: e.label,
    // A number only on the strip: the unit is written once, in the scale column.
    valueText: e.shortText,
    ariaValueText: e.valueText,
    min: e.min,
    max: e.max,
    step: e.step,
    position: e.value ?? 0,
    ticks: Ps(e.min, e.max),
    enabled: e.enabled,
    pending: e.pending,
    dragging: e.dragging,
    unknown: e.value === void 0,
    describedBy: s || void 0,
    badge: e.status,
    onInput: (a) => e.preview(a),
    onCommit: (a) => e.commit(a)
  };
}
const Rs = (t) => t.tone === "neutral" ? "" : t.tone;
function qt(t) {
  const e = (i) => Number(i.target.value), n = (i) => t.onInput(e(i)), s = (i) => t.onCommit(e(i)), a = t.unknown ? s : void 0;
  return o`
    <div
      class="sound-mixer-strip ${t.cls} ${t.pending ? "is-pending" : ""} ${t.enabled ? "" : "is-off"} ${t.unknown ? "is-unknown" : ""}"
      data-strip=${K(t.data)}
    >
      <span class="sound-mixer-led" aria-hidden="true">
        ${t.pending ? o`<span class="spinner"></span>` : t.blocked ? o`<ha-icon class="sound-mixer-lock" .icon=${"mdi:lock-outline"}></ha-icon>` : d}
      </span>
      <span
        class="sound-mixer-value ${so(t.valueText) ? "is-long" : ""} ${t.pending ? "pending" : ""} ${t.dragging ? "is-dragging" : ""}"
        title=${K(t.valueTitle)}
        .textContent=${t.valueText}
      ></span>
      <span class="sound-mixer-sub">${t.subText ?? d}</span>
      <span class="sound-mixer-track">
        ${t.ticks.map(
    (i) => o`<span
            class="sound-mixer-tick ${i.strong ? "strong" : ""} ${i.on ? "on" : ""}"
            style="--p: ${i.p}"
          ></span>`
  )}
        <input
          id=${t.id}
          class="sound-mixer-fader"
          type="range"
          aria-orientation="vertical"
          min=${t.min}
          max=${t.max}
          step=${t.step}
          .value=${B(String(t.position))}
          ?disabled=${!t.enabled}
          aria-label=${t.ariaLabel}
          aria-valuetext=${t.ariaValueText}
          aria-describedby=${K(t.describedBy)}
          aria-busy=${t.pending ? "true" : "false"}
          @input=${n}
          @change=${s}
          @click=${K(a)}
        />
      </span>
      <label class="sound-mixer-name" for=${t.id}>${t.name}</label>
      <span class="sound-mixer-foot">
        ${t.badge ? o`<span class="badge sound-mixer-badge ${Rs(t.badge)}" title=${t.badge.label}>${t.badge.label}</span>` : d}
      </span>
    </div>
  `;
}
function lo(t, e, n, s) {
  const a = e?.title ?? n?.label ?? "", i = e?.bands ?? [], r = i[0] ?? n;
  return o`
    <div class="sound-mixer-group sound-mixer-eq" role="group" aria-label=${a}>
      <div class="sound-mixer-head">
        <div class="section-title">
          <span class="sound-mixer-eq-title">${a}</span>
          ${e?.status ? o`<span class="badge sound-mixer-eq-status ${Rs(e.status)}" aria-live="polite">${e.status.label}</span>` : d}
        </div>
        ${e?.preset ? uo(e.preset) : d}
      </div>
      <div class="sound-mixer-strips">
        ${r ? co(t, r.min, r.max, i.length > 0) : d}
        ${i.map((l) => qt(ro(t, l, s)))}
        ${n ? qt(oo(t, n, s)) : d}
      </div>
    </div>
  `;
}
function co(t, e, n, s) {
  const a = [n, Math.round((e + n) / 2), e].filter((i, r, l) => l.indexOf(i) === r);
  return o`
    <div class="sound-mixer-scale" aria-hidden="true">
      <span class="sound-mixer-led"></span>
      <span class="sound-mixer-value">${t.t("sound_mixer.db")}</span>
      <span class="sound-mixer-sub"></span>
      <span class="sound-mixer-track">
        ${a.map(
    (i) => o`<span class="sound-mixer-mark" style="--p: ${on(i, e, n)}">${t.formatNumber(i, { maximumFractionDigits: 1 })}</span>`
  )}
      </span>
      <span class="sound-mixer-name">${s ? t.t("sound_mixer.hz") : d}</span>
      <span class="sound-mixer-foot"></span>
    </div>
  `;
}
function uo(t) {
  const e = "sound-mixer-preset", n = (s) => {
    const a = s.target;
    t.select(a.value) || (a.value = t.shown ?? "");
  };
  return o`
    <div class="sound-mixer-preset">
      <label class="sr-only" for=${e}>${t.label}</label>
      <select
        id=${e}
        class="select ${t.pending ? "pending" : ""}"
        ?disabled=${!t.enabled}
        aria-busy=${t.busy ? "true" : "false"}
        title=${K(t.busy ? t.busyReason : void 0)}
        .value=${B(t.shown ?? "")}
        @change=${n}
      >
        ${t.placeholder !== void 0 ? o`<option value="" disabled selected>${t.placeholder}</option>` : d}
        ${t.options.map((s) => o`<option value=${s.value} ?selected=${s.selected}>${s.label}</option>`)}
      </select>
      ${t.pending ? o`<span class="spinner" aria-hidden="true"></span>` : d}
    </div>
  `;
}
function Vn(t, e, n) {
  return o`
    <button
      class=${e}
      ?disabled=${!t.enabled}
      aria-disabled=${K(n === void 0 ? void 0 : n ? "true" : "false")}
      aria-label=${t.label}
      title=${t.label}
      @click=${() => t.run()}
    >
      <ha-icon .icon=${t.icon}></ha-icon>
    </button>
  `;
}
function po(t) {
  return o`
    <div class="sound-mixer-sync ${t.locked ? "is-locked" : ""}">
      <div class="sound-mixer-sync-row">
        <span class="sound-mixer-sync-label">
          <ha-icon .icon=${"mdi:timer-sync-outline"} aria-hidden="true"></ha-icon>
          <span>${t.label}</span>
        </span>
        <div class="stepper ${t.pending ? "pending" : ""}" role="group" aria-label=${t.label}>
          ${Vn(t.less, "sound-mixer-sync-down", t.locked)}
          <span class="stepper-value" aria-live="polite">${t.valueText}</span>
          ${Vn(t.more, "sound-mixer-sync-up", t.locked)}
        </div>
      </div>
      ${t.reason ?? t.hint ? o`<div class="hint sound-mixer-sync-hint">${t.reason ?? t.hint}</div>` : d}
    </div>
  `;
}
const mo = O`
  .sound-mixer {
    /* The console geometry follows the width of this block (container query below). */
    container-type: inline-size;
    display: flex;
    flex-direction: column;
  }

  /*
   * Console: one row of faders. The default geometry fits a full-width card (the strips add up to
   * 402 px); below that the strips widen to 58 px and the row scrolls sideways with snapping.
   */
  .sound-mixer .sound-mixer-console {
    --sound-mixer-w-bass: 40px;
    --sound-mixer-w-center: 50px;
    --sound-mixer-w-text: 44px;
    --sound-mixer-w-band: 32px;
    --sound-mixer-w-offset: 38px;
    --sound-mixer-w-scale: 18px;
    --sound-mixer-gap: 3px;
    --sound-mixer-travel: 136px;
    /* Fader cap: length along the travel (its centre is where the ticks sit) and colours. */
    --sound-mixer-cap: 16px;
    --sound-mixer-cap-bg: var(--jbl-text);
    --sound-mixer-cap-ring: var(--jbl-card-bg);
    --sound-mixer-groove: var(--jbl-disabled);
    --sound-mixer-tick: var(--jbl-disabled);
    --sound-mixer-fade: 28px;
    position: relative;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x proximity;
    scrollbar-width: thin;
  }
  .sound-mixer .sound-mixer-desk {
    display: flex;
    align-items: stretch;
    gap: var(--sound-mixer-gap);
    width: max-content;
    padding-bottom: 6px;
  }
  .sound-mixer .sound-mixer-group {
    scroll-snap-align: start;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sound-mixer .sound-mixer-head {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
    /* The EQ title, status and preset stay pinned while its bands scroll under them. */
    position: sticky;
    left: 0;
    align-self: flex-start;
    /* The strips set the group's width; the head wraps inside it instead of widening it. */
    width: 0;
    min-width: 100%;
    box-sizing: border-box;
  }
  .sound-mixer .sound-mixer-head .section-title {
    justify-content: flex-start;
    flex-wrap: wrap;
    min-height: 24px;
    row-gap: 4px;
    column-gap: 6px;
  }
  .sound-mixer .sound-mixer-head .badge {
    text-transform: none;
    letter-spacing: 0;
  }
  .sound-mixer .sound-mixer-strips {
    display: flex;
    margin-top: auto;
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-surface);
  }
  .sound-mixer .sound-mixer-divider {
    flex: none;
    width: 2px;
    border-radius: 1px;
    background: var(--jbl-border);
  }

  /* Channel strip: hairline separators between channels, no box of its own. */
  .sound-mixer .sound-mixer-strip,
  .sound-mixer .sound-mixer-scale {
    --sound-mixer-w: var(--sound-mixer-w-band);
    flex: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    width: var(--sound-mixer-w);
    padding: 4px 0 6px;
    box-sizing: border-box;
    scroll-snap-align: start;
  }
  .sound-mixer .sound-mixer-strips > * + * {
    border-left: 1px solid var(--jbl-border);
  }
  .sound-mixer .sound-mixer-level-bass {
    --sound-mixer-w: var(--sound-mixer-w-bass);
  }
  .sound-mixer .sound-mixer-level-center {
    --sound-mixer-w: var(--sound-mixer-w-center);
  }
  .sound-mixer .sound-mixer-level-atmos,
  .sound-mixer .sound-mixer-level-rear {
    --sound-mixer-w: var(--sound-mixer-w-text);
  }
  .sound-mixer .sound-mixer-offset {
    --sound-mixer-w: var(--sound-mixer-w-offset);
  }
  /* EQ strips snap clear of the pinned scale. */
  .sound-mixer .sound-mixer-eq .sound-mixer-strip {
    scroll-margin-left: var(--sound-mixer-w-scale);
  }
  .sound-mixer .sound-mixer-strip.is-pending {
    border-radius: var(--jbl-radius-sm);
    box-shadow: inset 0 0 0 2px rgba(var(--jbl-accent-rgb), 0.55);
  }
  /* The scale is a frozen first column: opaque, above the bands that scroll under it. */
  .sound-mixer .sound-mixer-scale {
    --sound-mixer-w: var(--sound-mixer-w-scale);
    position: sticky;
    left: 0;
    z-index: 1;
    border-radius: var(--jbl-radius-sm) 0 0 var(--jbl-radius-sm);
    background: linear-gradient(var(--jbl-surface), var(--jbl-surface)), var(--jbl-card-bg);
  }
  .sound-mixer .sound-mixer-led {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 14px;
  }
  .sound-mixer .sound-mixer-lock {
    --mdc-icon-size: 14px;
    color: var(--jbl-muted);
  }
  .sound-mixer .sound-mixer-value {
    max-width: calc(100% - 2px);
    font-size: 0.82rem;
    font-weight: 600;
    line-height: 1.2;
    min-height: 1.2em;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sound-mixer .sound-mixer-value.is-long {
    font-size: 0.7rem;
    line-height: 1.4;
  }
  .sound-mixer .sound-mixer-value.is-dragging {
    color: var(--jbl-accent-text);
  }
  .sound-mixer .sound-mixer-scale .sound-mixer-value,
  .sound-mixer .sound-mixer-scale .sound-mixer-name {
    font-size: 0.7rem;
    font-weight: 500;
    line-height: 1.4;
    color: var(--jbl-muted);
  }
  .sound-mixer .sound-mixer-sub {
    max-width: calc(100% - 2px);
    font-size: 0.7rem;
    line-height: 1.2;
    min-height: 1.2em;
    color: var(--jbl-muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sound-mixer .sound-mixer-strip.is-off .sound-mixer-value {
    color: var(--jbl-muted);
  }

  /*
   * Fader: a horizontal range turned by -90deg inside a fixed box (writing-mode on range inputs
   * needs Chromium 124 / Safari 17.4, which older wall-panel tablets lack). Vertical drags belong to
   * the fader, sideways swipes scroll the console.
   */
  .sound-mixer .sound-mixer-track {
    position: relative;
    flex: none;
    width: 100%;
    height: var(--sound-mixer-travel);
    margin: 4px 0;
    touch-action: pan-x;
  }
  .sound-mixer .sound-mixer-tick {
    position: absolute;
    left: 22%;
    right: 22%;
    height: 1px;
    bottom: calc(var(--sound-mixer-cap) / 2 + var(--p) * (100% - var(--sound-mixer-cap)));
    background: linear-gradient(to right, var(--sound-mixer-tick) 0 30%, transparent 30% 70%, var(--sound-mixer-tick) 70%);
    pointer-events: none;
  }
  .sound-mixer .sound-mixer-tick.strong {
    left: 12%;
    right: 12%;
    background: linear-gradient(to right, var(--jbl-muted) 0 34%, transparent 34% 66%, var(--jbl-muted) 66%);
  }
  .sound-mixer .sound-mixer-tick.on {
    left: 12%;
    right: 12%;
    height: 2px;
    background: linear-gradient(to right, var(--jbl-accent) 0 34%, transparent 34% 66%, var(--jbl-accent) 66%);
  }
  .sound-mixer .sound-mixer-mark {
    position: absolute;
    right: 3px;
    bottom: calc(var(--sound-mixer-cap) / 2 + var(--p) * (100% - var(--sound-mixer-cap)));
    transform: translateY(50%);
    font-size: 0.7rem;
    line-height: 1;
    color: var(--jbl-muted);
    font-variant-numeric: tabular-nums;
  }
  .sound-mixer input[type="range"].sound-mixer-fader {
    --sound-mixer-cap-w: min(28px, calc(var(--sound-mixer-w) - 10px));
    position: absolute;
    top: 50%;
    left: 50%;
    width: var(--sound-mixer-travel);
    height: calc(var(--sound-mixer-w) - 4px);
    margin: 0;
    padding: 0;
    transform: translate(-50%, -50%) rotate(-90deg);
    -webkit-appearance: none;
    appearance: none;
    background: transparent;
    cursor: pointer;
  }
  .sound-mixer input[type="range"].sound-mixer-fader:disabled {
    cursor: default;
  }
  .sound-mixer input[type="range"].sound-mixer-fader::-webkit-slider-runnable-track {
    height: 4px;
    border-radius: 2px;
    background: var(--sound-mixer-groove);
  }
  .sound-mixer input[type="range"].sound-mixer-fader::-moz-range-track {
    height: 4px;
    border-radius: 2px;
    background: var(--sound-mixer-groove);
  }
  /* The cap: a solid block with an accent line across it, like a console fader knob. */
  .sound-mixer input[type="range"].sound-mixer-fader::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: var(--sound-mixer-cap);
    height: var(--sound-mixer-cap-w);
    margin-top: calc((4px - var(--sound-mixer-cap-w)) / 2);
    border: 0;
    border-radius: 3px;
    background: linear-gradient(
      to right,
      var(--sound-mixer-cap-bg) 0 40%,
      var(--jbl-accent) 40% 60%,
      var(--sound-mixer-cap-bg) 60%
    );
    box-shadow: 0 0 0 1px var(--sound-mixer-cap-ring);
  }
  .sound-mixer input[type="range"].sound-mixer-fader::-moz-range-thumb {
    width: var(--sound-mixer-cap);
    height: var(--sound-mixer-cap-w);
    border: 0;
    border-radius: 3px;
    background: linear-gradient(
      to right,
      var(--sound-mixer-cap-bg) 0 40%,
      var(--jbl-accent) 40% 60%,
      var(--sound-mixer-cap-bg) 60%
    );
    box-shadow: 0 0 0 1px var(--sound-mixer-cap-ring);
  }
  .sound-mixer input[type="range"].sound-mixer-fader:disabled::-webkit-slider-thumb {
    background: var(--jbl-disabled);
  }
  .sound-mixer input[type="range"].sound-mixer-fader:disabled::-moz-range-thumb {
    background: var(--jbl-disabled);
  }
  /* No reported value: no cap, so the fader does not pretend to sit at the bottom option. */
  .sound-mixer .sound-mixer-strip.is-unknown input[type="range"].sound-mixer-fader::-webkit-slider-thumb {
    opacity: 0;
  }
  .sound-mixer .sound-mixer-strip.is-unknown input[type="range"].sound-mixer-fader::-moz-range-thumb {
    opacity: 0;
  }
  .sound-mixer input[type="range"].sound-mixer-fader:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 0;
    border-radius: 4px;
  }

  .sound-mixer .sound-mixer-name {
    max-width: 100%;
    min-height: 2.3em;
    font-size: 0.7rem;
    line-height: 1.15;
    text-align: center;
    color: var(--jbl-muted);
    overflow-wrap: break-word;
  }
  .sound-mixer .sound-mixer-foot {
    display: flex;
    justify-content: center;
    width: 100%;
    min-height: 18px;
  }
  /* The bass offset status may reach under the empty foot of the band next to it. */
  .sound-mixer .sound-mixer-offset .sound-mixer-foot {
    justify-content: flex-end;
    padding-right: 2px;
    box-sizing: border-box;
  }
  .sound-mixer .sound-mixer-badge {
    flex: none;
    padding: 1px 6px;
    font-size: 0.7rem;
  }

  /* Title, status and preset above the EQ group; the preset gets its own row. */
  .sound-mixer .sound-mixer-preset {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .sound-mixer .sound-mixer-preset select {
    flex: 1 1 auto;
    min-width: 0;
    max-width: 220px;
    padding: 4px 8px;
    font-size: 0.85rem;
  }
  .sound-mixer .sound-mixer-reset ha-icon {
    --mdc-icon-size: 16px;
  }

  /* Reasons under the console */
  .sound-mixer .sound-mixer-notes {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 6px;
  }
  .sound-mixer .sound-mixer-note {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    flex-wrap: wrap;
    margin: 0;
  }
  .sound-mixer .sound-mixer-note-text {
    flex: 1 1 160px;
    min-width: 0;
  }
  .sound-mixer .sound-mixer-reset {
    flex: none;
    margin-left: auto;
  }
  .sound-mixer .sound-mixer-note ha-icon {
    --mdc-icon-size: 16px;
    flex: none;
    margin-top: 1px;
  }
  .sound-mixer .sound-mixer-note strong {
    font-weight: 500;
    color: var(--jbl-text);
  }
  .sound-mixer .sound-mixer-note.is-warn ha-icon {
    color: var(--jbl-warning);
  }

  /* Audio sync: a compact stepper under the console */
  .sound-mixer .sound-mixer-sync {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 10px;
    padding: 4px 4px 4px 10px;
    border-radius: var(--jbl-radius-sm);
    border: 1px solid var(--jbl-border);
  }
  .sound-mixer .sound-mixer-sync-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }
  .sound-mixer .sound-mixer-sync-label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-size: 0.9rem;
  }
  .sound-mixer .sound-mixer-sync-label ha-icon {
    color: var(--jbl-muted);
  }
  .sound-mixer .sound-mixer-sync .stepper button[aria-disabled="true"] {
    cursor: progress;
    opacity: 0.55;
  }
  .sound-mixer .sound-mixer-sync .stepper-value {
    min-width: 60px;
    font-size: 0.9rem;
  }
  .sound-mixer .sound-mixer-sync-hint {
    padding: 0 6px 4px 0;
  }

  /*
   * Cards wider than the console: the strips grow to fill the width instead of leaving an empty
   * gap on the right. Free space goes to the two groups in proportion to their strips (4 levels,
   * 5 bands + bass offset), then equally to the strips of each group; the dB scale stays narrow.
   */
  @container (width >= 402px) {
    .sound-mixer .sound-mixer-desk {
      width: 100%;
    }
    .sound-mixer .sound-mixer-levels {
      flex: 4 1 auto;
    }
    .sound-mixer .sound-mixer-eq {
      flex: 6 1 auto;
    }
    .sound-mixer .sound-mixer-strip {
      flex: 1 0 var(--sound-mixer-w);
      width: auto;
    }
  }

  /* Narrow cards: wider strips, sideways scrolling, an edge fade where faders are hidden. */
  @container (width < 402px) {
    .sound-mixer .sound-mixer-console {
      --sound-mixer-w-bass: 58px;
      --sound-mixer-w-center: 58px;
      --sound-mixer-w-text: 58px;
      --sound-mixer-w-band: 58px;
      --sound-mixer-w-offset: 58px;
      --sound-mixer-w-scale: 26px;
      --sound-mixer-gap: 10px;
      /* At the start (also before the first scroll event): faders hidden on the right. */
      -webkit-mask-image: linear-gradient(to right, #000 calc(100% - var(--sound-mixer-fade)), transparent);
      mask-image: linear-gradient(to right, #000 calc(100% - var(--sound-mixer-fade)), transparent);
    }
    .sound-mixer .sound-mixer-console[data-scroll="mid"]:not([data-eq-stuck]) {
      -webkit-mask-image: linear-gradient(
        to right,
        transparent,
        #000 var(--sound-mixer-fade),
        #000 calc(100% - var(--sound-mixer-fade)),
        transparent
      );
      mask-image: linear-gradient(
        to right,
        transparent,
        #000 var(--sound-mixer-fade),
        #000 calc(100% - var(--sound-mixer-fade)),
        transparent
      );
    }
    .sound-mixer .sound-mixer-console[data-scroll="end"] {
      -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--sound-mixer-fade));
      mask-image: linear-gradient(to right, transparent, #000 var(--sound-mixer-fade));
    }
    /* The pinned scale already covers the bands scrolled away on the left: no fade over it. */
    .sound-mixer .sound-mixer-console[data-scroll="end"][data-eq-stuck],
    .sound-mixer .sound-mixer-console[data-scroll="none"] {
      -webkit-mask-image: none;
      mask-image: none;
    }
    .sound-mixer .sound-mixer-console[data-eq-stuck] .sound-mixer-scale {
      border-radius: 0;
      box-shadow: 1px 0 0 var(--jbl-border);
    }
    .sound-mixer .sound-mixer-eq .sound-mixer-head {
      min-width: min(100%, 260px, 100cqi);
    }
  }
`, bo = {
  classic: Ts,
  mixer: Xr,
  cards: Dr
};
function ho(t) {
  return (bo[t.config.layouts?.sound] ?? Ts)(t, yr(t));
}
const fo = [Ur, mo, Yr], go = 12e4, vo = {
  Connected: { key: "sub.connected", tone: "ok" },
  "Not connected": { key: "sub.not_connected", tone: "err" },
  Reconnecting: { key: "sub.reconnecting", tone: "warn" },
  Pairing: { key: "sub.pairing", tone: "info" }
};
function yo(t) {
  switch (t) {
    case "running":
      return "info";
    case "done1":
    case "done2":
      return "ok";
    case "failed":
      return "err";
    case "cancelled":
      return "warn";
    default:
      return "neutral";
  }
}
function xo(t) {
  switch (Vs(t)) {
    case "excellent":
      return "mdi:wifi-strength-4";
    case "good":
      return "mdi:wifi-strength-3";
    case "fair":
      return "mdi:wifi-strength-2";
    default:
      return "mdi:wifi-strength-1";
  }
}
function wo(t, e) {
  const n = Math.max(0, Math.floor(e)), s = Math.floor(n / 86400), a = Math.floor(n % 86400 / 3600), i = Math.floor(n % 3600 / 60);
  return s > 0 ? t.t("system.uptime.days", { days: s, hours: a }) : a > 0 ? t.t("system.uptime.hours", { hours: a, minutes: i }) : t.t("system.uptime.minutes", { minutes: i });
}
const Je = (t) => Math.min(1, Math.max(0, t));
function Gn(t) {
  return t >= 90 ? "err" : t >= 75 ? "warn" : "ok";
}
function _o(t) {
  const { entities: e, t: n } = t, s = t.local("system", () => ({ step1Done: !1 })), a = n("common.unknown"), i = [], r = t.stateOf(e.rear_docked)?.state === "on", l = [];
  for (const m of ["left", "right"]) {
    const g = m === "left" ? e.rear_battery_left : e.rear_battery_right;
    if (!g) continue;
    const y = R(t.stateOf(g)?.state);
    l.push({ side: m, entity: g, level: y, low: y !== void 0 && y < ps });
  }
  const u = l.filter((m) => m.low);
  for (const m of u) {
    const g = n("system.percent", { value: t.formatNumber(Math.round(m.level)) });
    i.push({ tone: r ? "info" : "warn", text: n(`system.battery.${m.side}`, { level: g }) });
  }
  const c = [], p = (m, g) => {
    const y = R(t.stateOf(m)?.state);
    return y === void 0 ? void 0 : Number(y.toFixed(g));
  };
  if (e.cpu) {
    const m = p(e.cpu, 0);
    c.push({
      key: "cpu",
      entity: e.cpu,
      icon: "mdi:cpu-64-bit",
      label: n("system.cpu"),
      value: m === void 0 ? a : n("system.percent", { value: t.formatNumber(m) }),
      number: m,
      ratio: m === void 0 ? void 0 : Je(m / 100),
      tone: m === void 0 ? void 0 : Gn(m)
    });
  }
  if (e.memory) {
    const m = p(e.memory, 1);
    c.push({
      key: "memory",
      entity: e.memory,
      icon: "mdi:memory",
      label: n("system.memory"),
      value: m === void 0 ? a : n("system.percent", { value: t.formatNumber(m, { maximumFractionDigits: 1 }) }),
      number: m,
      ratio: m === void 0 ? void 0 : Je(m / 100),
      tone: m === void 0 ? void 0 : Gn(m)
    });
  }
  if (e.temperature) {
    const m = p(e.temperature, 1), g = String(t.stateOf(e.temperature)?.attributes.unit_of_measurement ?? "°C"), y = m === void 0 ? void 0 : g.includes("F") ? (m - 32) * 5 / 9 : m;
    c.push({
      key: "temperature",
      entity: e.temperature,
      icon: "mdi:thermometer",
      label: n("system.temperature"),
      value: m === void 0 ? a : `${t.formatNumber(m, { maximumFractionDigits: 1 })} ${g}`,
      number: m,
      ratio: y === void 0 ? void 0 : Je(y / 90),
      tone: y === void 0 ? void 0 : y >= 80 ? "err" : y >= 70 ? "warn" : "ok"
    });
  }
  if (e.wifi_signal) {
    const m = p(e.wifi_signal, 0), g = m === void 0 ? void 0 : Vs(m);
    c.push({
      key: "wifi",
      entity: e.wifi_signal,
      icon: m === void 0 ? "mdi:wifi-strength-outline" : xo(m),
      label: n("system.wifi"),
      value: m === void 0 ? a : `${t.formatNumber(m)} dBm`,
      number: m,
      ratio: m === void 0 ? void 0 : Je((m + 90) / 60),
      tone: g === void 0 ? void 0 : g === "weak" ? "err" : g === "fair" ? "warn" : "ok",
      sub: g === void 0 ? void 0 : n(`system.wifi.${g}`)
    });
  }
  if (e.uptime) {
    const m = il(t.stateOf(e.uptime));
    c.push({
      key: "uptime",
      entity: e.uptime,
      icon: "mdi:timer-outline",
      label: n("system.uptime"),
      value: m === void 0 ? a : wo(t, m),
      number: m
    });
  }
  if (e.mode_after_standby) {
    const m = t.stateOf(e.mode_after_standby)?.state;
    c.push({
      key: "mode_after_standby",
      entity: e.mode_after_standby,
      icon: "mdi:auto-fix",
      label: n("system.mode_after_standby"),
      value: m === "smart" || m === "standard" ? n(`header.mode_${m}`) : D(m) ? a : m,
      title: n("system.mode_after_standby_hint")
    });
  }
  if (e.play_medium) {
    const m = t.stateOf(e.play_medium)?.state;
    c.push({
      key: "play_medium",
      entity: e.play_medium,
      icon: "mdi:play-network-outline",
      label: n("system.play_medium"),
      value: D(m) ? a : m
    });
  }
  const h = e.platform === ge;
  if (h && e.audio_format) {
    const m = t.stateOf(e.audio_format)?.state, g = D(m) ? [] : m.split("/").map((P) => P.trim()).filter(Boolean), y = (P) => /^\d+(\.\d+)?\s*(ch|k?hz|bit)$/i.test(P), _ = g.map(y).lastIndexOf(!1), T = _ >= 0 ? g[_] : g[0], C = g.filter((P, se) => se !== (_ >= 0 ? _ : 0)), z = t.stateOf(e.atmos_active)?.state;
    c.push({
      key: "audio_format",
      entity: e.audio_format,
      icon: "mdi:surround-sound-5-1",
      label: n("system.audio_format"),
      value: T ?? a,
      sub: C.length ? C.join(" · ") : void 0,
      title: D(m) ? void 0 : m,
      tag: z === "on" || z === "off" ? { text: "Atmos", on: z === "on" } : void 0
    });
  }
  const b = (m, g) => {
    const y = e[m];
    if (!y) return;
    const _ = p(y, 0);
    c.push({
      key: m,
      entity: y,
      icon: g,
      label: n(`system.${m}`),
      value: _ === void 0 ? a : n("system.hours", { value: t.formatNumber(_) }),
      number: _
    });
  };
  b("power_on_time", "mdi:power-plug-outline"), b("playback_time", "mdi:music-circle-outline");
  const f = e.device_id ?? t.hass.entities?.[e.media_player]?.device_id, v = h && f ? t.hass.devices?.[f]?.sw_version : void 0;
  v && c.push({
    key: "firmware",
    entity: e.media_player,
    icon: "mdi:chip",
    label: n("system.firmware"),
    value: v
  });
  const x = [
    e.wifi_signal ? void 0 : n("system.wifi_signal"),
    e.uptime ? void 0 : n("system.uptime")
  ].filter((m) => !!m), j = !!(e.cpu || e.memory || e.temperature);
  for (const m of c)
    m.tone === "err" && m.key !== "wifi" && i.push({ tone: "err", text: `${m.label}: ${m.value}` });
  const w = {
    batteries: l,
    lowBatteries: u,
    docked: r,
    batteryAdvice: u.length ? n(r ? "system.battery.charging" : "system.battery.fix") : void 0,
    metrics: c,
    hiddenMetrics: j ? x : [],
    hiddenHow: n("system.disabled.how"),
    issues: i
  };
  if (e.bluetooth_device || e.bluetooth_connected || e.bluetooth_pairing) {
    const m = t.stateOf(e.bluetooth_device)?.state, g = t.stateOf(e.bluetooth_audio)?.state, y = t.stateOf(e.bluetooth_connected)?.state, _ = t.stateOf(e.media_player)?.attributes.source === "Bluetooth", T = e.bluetooth_pairing, C = t.isPending(M.btPair);
    let z;
    T && !t.barUnavailable && (t.barOn ? _ ? t.isAvailable(T) || (z = n("system.unavailable")) : z = n("system.bt.needs_source") : z = n("system.turn_on_first"));
    const P = e.media_player, se = t.isPending(M.btSource);
    w.bluetooth = {
      status: y === "on" ? n("system.bt.connected") : y === "off" ? n("system.bt.not_connected") : a,
      tone: y === "on" ? "ok" : "neutral",
      busy: C,
      entity: e.bluetooth_device ?? e.bluetooth_connected,
      device: D(m) ? void 0 : m,
      audio: D(g) ? void 0 : g,
      connected: y === "on" ? !0 : y === "off" ? !1 : void 0,
      pair: T ? {
        key: M.btPair,
        label: n("system.bt.pair"),
        icon: "mdi:bluetooth-settings",
        enabled: !t.barUnavailable && z === void 0 && !C,
        pending: C,
        reason: z,
        run: () => {
          t.call(M.btPair, () => t.services.press(T)).then((gt) => {
            gt && (s.btPairingSince = Date.now(), t.requestUpdate());
          });
        }
      } : void 0,
      switchSource: T && t.barOn && !_ ? {
        key: M.btSource,
        label: n("system.bt.switch"),
        icon: "mdi:bluetooth",
        enabled: !se,
        pending: se,
        run: () => {
          t.call(M.btSource, () => t.services.selectSource("Bluetooth"), {
            value: "Bluetooth",
            until: (gt) => gt.states[P]?.attributes.source === "Bluetooth"
          });
        }
      } : void 0,
      pairingHint: s.btPairingSince !== void 0 && Date.now() - s.btPairingSince < go && _ ? n("system.bt.pairing_hint") : void 0
    };
  }
  if (e.calibrate || e.calibration) {
    const m = t.stateOf(e.calibration)?.state, g = Nt(m);
    g.kind === "done1" ? s.step1Done = !0 : g.kind === "done2" && (s.step1Done = !1);
    const y = g.kind === "running", _ = e.calibrate, T = t.isPending(M.calibrate), C = t.stateOf(e.rear_docked)?.state, z = t.stateOf(e.subwoofer)?.state === "Pairing";
    let P;
    _ && !t.barUnavailable && !y && !T && (t.barOn ? e.rear_docked && C !== "off" ? P = n("system.cal.needs_undock") : z ? P = n("system.cal.wait_sub") : t.isAvailable(_) || (P = n("system.unavailable")) : P = n("system.turn_on_first"));
    const se = !!_ && !t.barUnavailable && !y && !T && P === void 0;
    w.calibration = {
      kind: g.kind,
      status: g.key !== void 0 ? n(`system.${g.key}`, g.vars) : g.kind === "other" ? m : a,
      tone: yo(g.kind),
      busy: y,
      entity: e.calibration,
      start: _ ? {
        key: M.calibrate,
        label: y ? n("system.cal.running") : s.step1Done ? n("system.cal.start_step2") : g.kind === "failed" ? n("system.cal.retry") : n("system.cal.start"),
        icon: "mdi:play-circle-outline",
        enabled: se,
        pending: T || y,
        reason: P,
        run: () => {
          t.call(M.calibrate, () => t.services.press(_));
        }
      } : void 0,
      guide: y ? n("system.cal.hint_running") : se ? n(s.step1Done ? "system.cal.hint_step2" : "system.cal.hint_step1") : void 0
    }, g.kind === "failed" && i.push({ tone: "err", text: `${n("system.cal.title")}: ${w.calibration.status}` });
  }
  if (e.subwoofer || e.sub_pair) {
    const m = t.stateOf(e.subwoofer)?.state, g = m !== void 0 ? vo[m] : void 0, y = m === "Pairing", _ = e.sub_pair, T = t.isPending(M.subPair), C = Nt(t.stateOf(e.calibration)?.state).kind === "running";
    let z;
    _ && !t.barUnavailable && !y && !T && (t.barOn ? C ? z = n("system.sub.wait_cal") : t.isAvailable(_) || (z = n("system.unavailable")) : z = n("system.turn_on_first")), w.subwoofer = {
      status: g ? n(`system.${g.key}`) : D(m) ? n("system.sub.no_status") : m,
      tone: g?.tone ?? "neutral",
      busy: y,
      entity: e.subwoofer,
      pair: _ ? {
        key: M.subPair,
        label: n("system.sub.pair"),
        icon: "mdi:speaker-wireless",
        enabled: !t.barUnavailable && !y && !T && z === void 0,
        pending: T || y,
        reason: z,
        run: () => {
          t.call(M.subPair, () => t.services.press(_));
        }
      } : void 0,
      pairingHint: y ? n("system.sub.pairing_hint") : void 0
    }, m === "Not connected" && i.push({ tone: "err", text: `${n("system.sub.title")}: ${w.subwoofer.status}` });
  }
  const $ = e.restart;
  if ($) {
    const m = t.isPending(M.restart);
    w.restart = {
      key: M.restart,
      label: n("system.restart.button"),
      icon: "mdi:restart",
      enabled: t.isAvailable($) && !m,
      pending: m,
      danger: !0,
      hint: n("system.restart.hint"),
      run: () => {
        (async () => t.isPending(M.restart) || !await t.confirm({
          title: n("system.restart.confirm_title"),
          message: n("system.restart.confirm_message"),
          confirmLabel: n("system.restart.confirm"),
          destructive: !0
        }) || await t.call(M.restart, () => t.services.press($)))();
      }
    };
  }
  const A = { err: 0, warn: 1, info: 2, ok: 3, neutral: 4 };
  return i.sort((m, g) => A[m.tone] - A[g.tone]), w;
}
const qs = "important", $o = " !" + qs, ko = pt(class extends mt {
  constructor(t) {
    if (super(t), t.type !== Z.ATTRIBUTE || t.name !== "style" || t.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(t) {
    return Object.keys(t).reduce((e, n) => {
      const s = t[n];
      return s == null ? e : e + `${n = n.includes("-") ? n : n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s};`;
    }, "");
  }
  update(t, [e]) {
    const { style: n } = t.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(e)), this.render(e);
    for (const s of this.ft) e[s] == null && (this.ft.delete(s), s.includes("-") ? n.removeProperty(s) : n[s] = null);
    for (const s in e) {
      const a = e[s];
      if (a != null) {
        this.ft.add(s);
        const i = typeof a == "string" && a.endsWith($o);
        s.includes("-") || i ? n.setProperty(s, i ? a.slice(0, -11) : a, i ? qs : "") : n[s] = a;
      }
    }
    return q;
  }
}), jo = {
  ok: "mdi:check-circle-outline",
  info: "mdi:information-outline",
  warn: "mdi:alert-outline",
  err: "mdi:alert-circle-outline",
  neutral: "mdi:information-outline"
};
function Ao(t, e) {
  return !!(e.bluetooth || e.subwoofer || e.calibration || e.restart) || e.metrics.length > 0 || e.batteries.length > 0 || e.hiddenMetrics.length > 0 ? o`<div class="sys-c">
    ${So(t, e)}${Lo(t, e)}${zo(t, e)}${Eo(t, e)}${Oo(t, e)}
  </div>` : o`<div class="sys-c"><p class="hint">${t.t("system.empty")}</p></div>`;
}
function So(t, e) {
  const { t: n } = t, s = e.issues;
  if (t.barUnavailable && !s.length) return d;
  const a = s.some((u) => u.tone !== "info"), i = a ? s[0].tone : "ok", r = a ? n("system_health.attention", { count: s.length }) : n("system_health.all_good"), l = t.barUnavailable ? n("system_health.offline_sub") : s.length ? void 0 : n("system_health.all_good_sub");
  return o`<section class="sys-c-hero tone-${i}">
    <span class="sys-c-hero-icon" aria-hidden="true"><ha-icon .icon=${jo[i]}></ha-icon></span>
    <div class="sys-c-hero-body">
      <div class="sys-c-hero-title" aria-live="polite">${r}</div>
      ${l ? o`<div class="sys-c-hero-sub">${l}</div>` : d}
      ${s.length ? o`<ul class="sys-c-issues">
            ${s.map((u) => o`<li class="tone-${u.tone}"><span class="sys-c-dot" aria-hidden="true"></span>${u.text}</li>`)}
          </ul>` : d}
    </div>
    ${e.batteryAdvice ? o`<div class="sys-c-advice ${e.docked ? "charging" : ""}">
          <ha-icon .icon=${e.docked ? "mdi:battery-charging-30" : "mdi:battery-alert-variant-outline"}></ha-icon>
          <span>${e.batteryAdvice}</span>
        </div>` : d}
  </section>`;
}
function To(t) {
  return [t.bluetooth?.pair, t.bluetooth?.switchSource, t.subwoofer?.pair, t.calibration?.start, t.restart].filter(
    (e) => !!e
  );
}
const Ns = (t, e) => !!t.barUnavailable && !e.enabled && !e.pending && !e.reason;
function Lo(t, e) {
  return To(e).some((n) => Ns(t, n)) ? o`<div class="sys-c-offline">
    <ha-icon .icon=${"mdi:lan-disconnect"} aria-hidden="true"></ha-icon>
    <span>${t.t("system_health.actions_offline")}</span>
  </div>` : d;
}
function zo(t, e) {
  const { t: n } = t, s = [], a = e.bluetooth;
  a && s.push({
    cls: "bluetooth",
    icon: a.connected ? "mdi:bluetooth-connect" : "mdi:bluetooth",
    title: n("system.bt.title"),
    device: a,
    lines: [a.device, a.audio],
    note: a.pairingHint,
    action: a.pair,
    extra: a.switchSource
  });
  const i = e.subwoofer;
  i && s.push({
    cls: "subwoofer",
    icon: "mdi:speaker",
    title: n("system.sub.title"),
    device: i,
    lines: [],
    note: i.pairingHint,
    action: i.pair
  });
  const r = e.calibration;
  if (r && s.push({
    cls: "calibration",
    icon: "mdi:surround-sound",
    title: n("system.cal.title"),
    device: r,
    lines: [],
    note: r.guide,
    action: r.start,
    primary: !0
  }), !s.length) return d;
  let l;
  for (const u of s)
    u.note ? (l && (l.wide = !0), l = void 0, u.wide = !0) : l ? l = void 0 : l = u;
  return l && (l.wide = !0), o`<div class="sys-c-grid">${s.map((u) => Mo(t, u))}</div>`;
}
function Mo(t, e) {
  const { device: n } = e, s = e.lines.filter((l) => !!l), a = n.status !== t.t("common.unknown"), i = e.action && !(e.action.pending && n.busy && e.note) ? e.action : void 0, r = i && !i.enabled && !i.pending;
  return o`<section class="sys-c-card ${e.cls} ${e.wide ? "wide" : ""}" aria-label=${e.title}>
    <div class="sys-c-card-head">
      <span class="sys-c-card-icon" aria-hidden="true"><ha-icon .icon=${e.icon}></ha-icon></span>
      <div class="sys-c-card-titles">
        <div class="sys-c-card-title">${e.title}</div>
        <div class="sys-c-status tone-${n.tone} ${a ? "" : "empty"}" aria-live="polite">
          ${a ? o`${n.busy ? o`<span class="spinner" aria-hidden="true"></span>` : o`<span class="sys-c-dot" aria-hidden="true"></span>`}
                <span class="sys-c-status-text">${n.status}</span>` : d}
        </div>
      </div>
    </div>
    ${s.length ? o`<div class="sys-c-lines">${s.map((l) => o`<div class="sys-c-line">${l}</div>`)}</div>` : d}
    ${e.note ? o`<div class="sys-c-note">${e.note}</div>` : d}
    ${i || e.extra ? o`<div class="sys-c-actions">
          ${i ? r ? Us(t, i, e.extra) : nt(i, e.primary && i.enabled ? "primary" : "main") : d}
          ${e.extra && !r ? nt(e.extra, "link") : d}
        </div>` : d}
  </section>`;
}
function Us(t, e, n) {
  const s = Ns(t, e), a = e.reason ?? (s ? void 0 : t.t("system.unavailable"));
  return o`<div class="sys-c-blocked ${s ? "silent" : ""}" data-key=${e.key}>
    <span class="sys-c-blocked-label"><ha-icon .icon=${e.icon} aria-hidden="true"></ha-icon><span>${e.label}</span></span>
    ${a ? o`<span class="sys-c-reason">${a}</span>` : d}
    ${n ? nt(n, "link") : d}
  </div>`;
}
function nt(t, e) {
  return o`<button
    class="sys-c-btn ${e} ${t.pending ? "pending" : ""}"
    data-key=${t.key}
    aria-disabled=${t.enabled ? "false" : "true"}
    aria-busy=${t.pending ? "true" : "false"}
    @click=${() => {
    t.enabled && t.run();
  }}
  >
    ${t.pending ? o`<span class="spinner" aria-hidden="true"></span>` : o`<ha-icon .icon=${t.icon} aria-hidden="true"></ha-icon>`}
    <span>${t.label}</span>
  </button>`;
}
function Eo(t, e) {
  const n = e.restart;
  if (!n) return d;
  const s = t.t("system.restart.title");
  return o`<section class="sys-c-restart" aria-label=${s}>
    <span class="sys-c-card-icon" aria-hidden="true"><ha-icon .icon=${"mdi:restart"}></ha-icon></span>
    <div class="sys-c-restart-text">
      <div class="sys-c-card-title">${s}</div>
      <div class="sys-c-restart-hint">${n.hint}</div>
    </div>
    ${!n.enabled && !n.pending ? Us(t, n) : nt(n, "danger")}
  </section>`;
}
function Oo(t, e) {
  const { t: n } = t;
  return !e.metrics.length && !e.hiddenMetrics.length ? d : o`<section class="sys-c-diag" aria-label=${n("system_health.diagnostics")}>
    <div class="sys-c-diag-title">${n("system_health.diagnostics")}</div>
    ${e.metrics.length ? o`<div class="sys-c-chips">${e.metrics.map((s) => Bo(t, s))}</div>` : d}
    ${e.hiddenMetrics.length ? o`<details class="sys-c-hidden">
          <summary>${n("system.disabled.summary", { names: e.hiddenMetrics.join(", ") })}</summary>
          <div>${e.hiddenHow}</div>
        </details>` : d}
  </section>`;
}
function Bo(t, e) {
  const n = e.ratio === void 0 ? void 0 : Math.round(e.ratio * 100);
  return o`<button
    class="sys-c-chip ${e.key}"
    title=${e.title ?? e.label}
    @click=${() => t.moreInfo(e.entity)}
  >
    <span class="sys-c-chip-label"><ha-icon .icon=${e.icon}></ha-icon><span>${e.label}</span></span>
    <span class="sys-c-chip-value">${e.value}${e.sub ? o` <span class="sys-c-chip-sub">${e.sub}</span>` : d}</span>
    ${n !== void 0 ? o`<span class="sys-c-gauge tone-${e.tone ?? "neutral"}" aria-hidden="true"
          ><span style=${ko({ width: `${Math.max(n, 3)}%` })}></span
        ></span>` : d}
  </button>`;
}
const Co = O`
  .sys-c {
    display: flex;
    flex-direction: column;
    gap: 12px;
    --sys-c-ok: var(--jbl-success);
    --sys-c-info: var(--jbl-info);
    --sys-c-warn: var(--jbl-warning);
    --sys-c-err: var(--jbl-error);
    --sys-c-neutral: var(--jbl-muted);
    /* Red text that keeps >= 4.5:1 in both themes: nudged towards the theme's text colour. */
    --sys-c-danger-text: color-mix(in srgb, var(--jbl-error) 80%, var(--jbl-text));
  }
  .sys-c .tone-ok {
    --sys-c-tone: var(--sys-c-ok);
  }
  .sys-c .tone-info {
    --sys-c-tone: var(--sys-c-info);
  }
  .sys-c .tone-warn {
    --sys-c-tone: var(--sys-c-warn);
  }
  .sys-c .tone-err {
    --sys-c-tone: var(--sys-c-err);
  }
  .sys-c .tone-neutral {
    --sys-c-tone: var(--sys-c-neutral);
  }
  .sys-c .sys-c-dot {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--sys-c-tone, var(--jbl-muted));
  }

  /* Health hero */
  .sys-c .sys-c-hero {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;
    column-gap: 14px;
    row-gap: 8px;
    padding: 14px 16px;
    border-radius: var(--jbl-radius);
    background: color-mix(in srgb, var(--sys-c-tone) 10%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--sys-c-tone) 28%, transparent);
  }
  .sys-c .sys-c-hero-icon {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    color: var(--sys-c-tone);
    background: color-mix(in srgb, var(--sys-c-tone) 16%, transparent);
  }
  .sys-c .sys-c-hero-icon ha-icon {
    --mdc-icon-size: 26px;
  }
  .sys-c .sys-c-hero-body {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-top: 2px;
  }
  .sys-c .sys-c-hero-title {
    font-size: 1.15rem;
    font-weight: 600;
    line-height: 1.25;
  }
  .sys-c .sys-c-hero-sub {
    font-size: 0.85rem;
    color: var(--jbl-muted);
    line-height: 1.35;
  }
  .sys-c .sys-c-issues {
    list-style: none;
    margin: 2px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
    font-size: 0.9rem;
    font-variant-numeric: tabular-nums;
  }
  .sys-c .sys-c-issues li {
    display: flex;
    align-items: flex-start;
    line-height: 1.35;
    gap: 8px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .sys-c .sys-c-issues li .sys-c-dot {
    margin-top: calc(0.675em - 4px);
  }
  .sys-c .sys-c-advice {
    grid-column: 2;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 8px 10px;
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-card-bg);
    font-size: 0.85rem;
    font-weight: 500;
    line-height: 1.35;
  }
  .sys-c .sys-c-advice > ha-icon {
    flex: none;
    color: var(--jbl-warning);
    --mdc-icon-size: 18px;
  }
  .sys-c .sys-c-advice.charging > ha-icon {
    color: var(--jbl-success);
  }

  /* One shared reason while the bar is unreachable. */
  .sys-c .sys-c-offline {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 0.85rem;
    line-height: 1.35;
    color: var(--jbl-muted);
  }
  .sys-c .sys-c-offline > ha-icon {
    flex: none;
    --mdc-icon-size: 18px;
  }

  /* Device cards: outlined on the card background, so the tab is not a wall of grey boxes. */
  .sys-c .sys-c-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-flow: row;
    gap: 10px;
  }
  .sys-c .sys-c-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
    padding: 12px;
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-card-bg);
    box-shadow: inset 0 0 0 1px var(--jbl-border);
  }
  .sys-c .sys-c-card.wide {
    grid-column: 1 / -1;
  }
  .sys-c .sys-c-card-head {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    min-width: 0;
  }
  .sys-c .sys-c-card-icon {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: var(--jbl-surface);
    color: var(--jbl-accent-text);
  }
  .sys-c .sys-c-card-titles {
    flex: 1 1 auto;
    min-width: 0;
  }
  .sys-c .sys-c-card-title {
    font-weight: 500;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .sys-c .sys-c-status {
    display: flex;
    align-items: flex-start;
    line-height: 1.3;
    gap: 6px;
    margin-top: 2px;
    font-size: 0.85rem;
    min-width: 0;
  }
  .sys-c .sys-c-status.empty {
    display: none;
  }
  /* The tone lives in the dot only; the text keeps full contrast. */
  .sys-c .sys-c-status-text {
    color: var(--jbl-text);
    font-weight: 500;
    overflow-wrap: anywhere;
  }
  .sys-c .sys-c-status.tone-neutral .sys-c-status-text {
    color: var(--jbl-muted);
  }
  /* Dot and spinner sit on the first line when the status wraps. */
  .sys-c .sys-c-status .sys-c-dot {
    margin-top: calc(0.65em - 4px);
  }
  .sys-c .sys-c-status .spinner {
    width: 10px;
    height: 10px;
    box-sizing: border-box;
    margin-top: calc(0.65em - 5px);
  }
  .sys-c .sys-c-lines {
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
  }
  .sys-c .sys-c-line {
    font-size: 0.85rem;
    color: var(--jbl-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sys-c .sys-c-line:first-child {
    color: var(--jbl-text);
  }
  .sys-c .sys-c-note {
    font-size: 0.85rem;
    line-height: 1.4;
    padding: 8px 10px;
    border-radius: var(--jbl-radius-sm);
    background: color-mix(in srgb, var(--jbl-surface) 65%, transparent);
  }
  .sys-c .sys-c-actions {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
  }

  /* Buttons: compact and start-aligned. Only the next step is filled. */
  .sys-c .sys-c-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    min-height: 34px;
    box-sizing: border-box;
    padding: 6px 12px;
    border: 0;
    border-radius: var(--jbl-radius-sm);
    font: inherit;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.2;
    text-align: start;
    cursor: pointer;
    background: transparent;
    color: var(--jbl-accent-text);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--jbl-accent-text) 55%, transparent);
  }
  .sys-c .sys-c-btn > ha-icon,
  .sys-c .sys-c-btn > .spinner {
    flex: none;
    --mdc-icon-size: 18px;
  }
  .sys-c .sys-c-btn > .spinner {
    box-sizing: border-box;
  }
  .sys-c .sys-c-btn > span:last-child {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .sys-c .sys-c-btn:hover:not([aria-disabled="true"]) {
    background: color-mix(in srgb, var(--jbl-accent-text) 10%, transparent);
  }
  .sys-c .sys-c-btn:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 2px;
  }
  .sys-c .sys-c-btn.primary {
    background: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
    box-shadow: none;
  }
  .sys-c .sys-c-btn.primary:hover:not([aria-disabled="true"]) {
    background: color-mix(in srgb, var(--jbl-accent-fill) 88%, black);
  }
  /* Text-style link (Switch to Bluetooth). */
  .sys-c .sys-c-btn.link {
    min-height: 32px;
    padding: 4px 6px;
    margin-inline-start: -6px;
    box-shadow: none;
  }
  .sys-c .sys-c-btn.link > span:last-child {
    text-decoration: underline;
    text-underline-offset: 2px;
  }
  .sys-c .sys-c-btn[aria-disabled="true"] {
    cursor: default;
  }
  .sys-c .sys-c-btn.pending {
    background: transparent;
    color: var(--jbl-text);
    box-shadow: inset 0 0 0 1px var(--jbl-border);
  }
  .sys-c .sys-c-btn.danger {
    min-height: 32px;
    padding: 4px 12px;
    color: var(--sys-c-danger-text);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--jbl-error) 45%, transparent);
  }
  .sys-c .sys-c-btn.danger:hover:not([aria-disabled="true"]),
  .sys-c .sys-c-btn.danger:focus-visible {
    background: color-mix(in srgb, var(--jbl-error) 12%, transparent);
    box-shadow: inset 0 0 0 1px var(--jbl-error);
  }
  .sys-c .sys-c-btn.danger:focus-visible {
    outline-color: var(--jbl-error);
  }
  .sys-c .sys-c-blocked {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    align-self: stretch;
    padding: 7px 10px;
    border-radius: var(--jbl-radius-sm);
    background: color-mix(in srgb, var(--jbl-surface) 65%, transparent);
    font-size: 0.82rem;
    line-height: 1.35;
    color: var(--jbl-muted);
    min-width: 0;
  }
  /* Blocked only because the bar is unreachable: a plain label, the shared line says why. */
  .sys-c .sys-c-blocked.silent {
    padding: 2px 0;
    background: transparent;
  }
  .sys-c .sys-c-blocked.silent .sys-c-blocked-label {
    font-weight: 400;
  }
  .sys-c .sys-c-blocked-label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 500;
    color: var(--jbl-muted);
  }
  .sys-c .sys-c-blocked-label > ha-icon {
    flex: none;
    --mdc-icon-size: 16px;
  }
  .sys-c .sys-c-reason {
    overflow-wrap: anywhere;
  }
  .sys-c .sys-c-blocked .sys-c-btn.link {
    margin-top: 2px;
  }

  /* Restart: a slim row after the device cards, quiet until its red button. */
  .sys-c .sys-c-restart {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    column-gap: 10px;
    row-gap: 8px;
    padding: 8px 12px;
    border-radius: var(--jbl-radius-sm);
    box-shadow: inset 0 0 0 1px var(--jbl-border);
  }
  .sys-c .sys-c-restart .sys-c-card-icon {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    color: var(--jbl-muted);
  }
  .sys-c .sys-c-restart .sys-c-card-icon ha-icon {
    --mdc-icon-size: 20px;
  }
  .sys-c .sys-c-restart-text {
    flex: 1 1 160px;
    min-width: 0;
  }
  .sys-c .sys-c-restart .sys-c-card-title {
    font-size: 0.92rem;
  }
  .sys-c .sys-c-restart-hint {
    font-size: 0.8rem;
    line-height: 1.3;
    color: var(--jbl-muted);
  }
  .sys-c .sys-c-restart > .sys-c-btn,
  .sys-c .sys-c-restart > .sys-c-blocked {
    flex: 0 0 auto;
    margin-inline-start: auto;
  }
  .sys-c .sys-c-restart > .sys-c-blocked {
    align-self: center;
  }

  /* Diagnostics */
  .sys-c .sys-c-diag {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 2px;
  }
  .sys-c .sys-c-diag-title {
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--jbl-muted);
  }
  .sys-c .sys-c-chips {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
  }
  .sys-c .sys-c-chip {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    padding: 8px 10px;
    border: 0;
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-surface);
    color: var(--jbl-text);
    font: inherit;
    text-align: start;
    cursor: pointer;
  }
  .sys-c .sys-c-chip:hover {
    background: color-mix(in srgb, var(--jbl-accent) 10%, var(--jbl-surface));
  }
  .sys-c .sys-c-chip:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 2px;
  }
  .sys-c .sys-c-chip-label {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.72rem;
    line-height: 1.2;
    color: var(--jbl-muted);
    min-width: 0;
  }
  .sys-c .sys-c-chip-label > ha-icon {
    flex: none;
    --mdc-icon-size: 14px;
  }
  .sys-c .sys-c-chip-label > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sys-c .sys-c-chip-value {
    font-size: 0.95rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sys-c .sys-c-chip-sub {
    font-size: 0.75rem;
    font-weight: 400;
    color: var(--jbl-muted);
  }
  .sys-c .sys-c-gauge {
    display: block;
    height: 3px;
    margin-top: 2px;
    border-radius: 2px;
    background: var(--jbl-border);
    overflow: hidden;
  }
  .sys-c .sys-c-gauge > span {
    display: block;
    height: 100%;
    border-radius: 2px;
    background: var(--sys-c-tone, var(--jbl-accent));
  }
  .sys-c .sys-c-hidden {
    font-size: 0.8rem;
    color: var(--jbl-muted);
    line-height: 1.4;
  }
  .sys-c .sys-c-hidden summary {
    cursor: pointer;
    border-radius: 4px;
  }
  .sys-c .sys-c-hidden summary:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 2px;
  }
  .sys-c .sys-c-hidden > div {
    margin-top: 4px;
  }

  /* Narrow cards: one column of device cards. */
  @container (max-width: 359px) {
    .sys-c .sys-c-grid {
      grid-template-columns: minmax(0, 1fr);
    }
    .sys-c .sys-c-hero {
      column-gap: 10px;
      padding: 12px;
    }
    .sys-c .sys-c-advice {
      grid-column: 1 / -1;
    }
    .sys-c .sys-c-hero-icon {
      width: 38px;
      height: 38px;
    }
    .sys-c .sys-c-hero-icon ha-icon {
      --mdc-icon-size: 22px;
    }
  }
`, Po = ["cpu", "memory", "temperature"], Ro = [
  "wifi",
  "uptime",
  "mode_after_standby",
  "play_medium",
  "audio_format",
  "power_on_time",
  "playback_time",
  "firmware"
], Fn = "sys-b-restart-hint";
function qo(t, e) {
  const { t: n } = t;
  return e.label === n("system.cal.start_step2") ? n("system_list.step2") : e.label === n("system.cal.retry") ? n("system_list.retry") : n("system_list.start");
}
function No(t, e) {
  const n = e.metrics.filter((a) => Po.includes(a.key)), s = [
    Do(t),
    Ho(t, e),
    Io(t, e),
    Vo(t, e),
    Go(t, e),
    ...e.metrics.filter((a) => Ro.includes(a.key)).map((a) => Fo(t, a)),
    Jo(t, e),
    Wo(t, e)
  ].filter((a) => a !== d);
  return !n.length && !s.length ? o`<div class="sys-b"><p class="hint">${t.t("system.empty")}</p></div>` : o`<div class="sys-b">
    ${n.length ? o`<div class="sys-b-gauges" role="group" aria-label=${t.t("system.status")}>
          ${n.map((a) => Uo(t, a))}
        </div>` : d}
    ${s.length ? o`<div class="sys-b-list">${s}</div>` : d}
  </div>`;
}
function Uo(t, e) {
  const n = e.ratio ?? 0, s = Math.round(n * 1e3) / 10;
  return o`<button
    class="sys-b-gauge ${e.key} ${e.tone ?? "none"}"
    aria-label=${`${e.label}: ${e.value}`}
    title=${e.title ?? e.label}
    @click=${() => t.moreInfo(e.entity)}
  >
    <span class="sys-b-ring" aria-hidden="true">
      <svg viewBox="0 0 64 64" focusable="false">
        <circle class="sys-b-track" cx="32" cy="32" r="27" pathLength="100"></circle>
        ${e.ratio !== void 0 && s > 0 ? he`<circle class="sys-b-arc" cx="32" cy="32" r="27" pathLength="100" stroke-dasharray="${s} 100"></circle>` : d}
      </svg>
      <span class="sys-b-gauge-value ${e.value.length > 6 ? "long" : ""}">${e.value}</span>
    </span>
    <span class="sys-b-gauge-label" aria-hidden="true">${e.label}</span>
  </button>`;
}
function Ge(t) {
  const e = t.live === !1 ? void 0 : "polite", n = t.sub !== void 0 || !!t.note;
  return o`<span class="sys-b-ico ${t.tone}" aria-hidden="true"><ha-icon .icon=${t.icon}></ha-icon></span>
    <span class="sys-b-title">${t.title}</span>
    <span class="sys-b-trail">${t.trailing ?? d}</span>
    ${n ? o`<span class="sys-b-below">
          ${t.sub !== void 0 ? o`<span class="sys-b-sub" id=${t.subId ?? d} aria-live=${e ?? d}>${t.sub}</span>` : d}
          ${t.note ? o`<span class="sys-b-note" aria-live=${e ?? d}>${t.note}</span>` : d}
        </span>` : d}`;
}
function ln(t, e) {
  return o`<div class="sys-b-row ${t}">${Ge(e)}</div>`;
}
function Ds(t) {
  return o`<span class="sys-b-segs"
    ><span>${t.filter((e) => !!e).map((e) => o`<span class="sys-b-seg">${e}</span>`)}</span
  ></span>`;
}
function cn(t, e) {
  return o`<span class="sys-b-dot ${e}" aria-hidden="true"></span>${Ds(t)}`;
}
const Fe = (t) => t ? o`<span class="spinner" role="img" aria-label=${t}></span>` : o`<span class="spinner" aria-hidden="true"></span>`;
function st(t, e) {
  return t ? t.pending ? Fe(t.label) : t.enabled ? o`<button
    class="sys-b-pill"
    data-key=${t.key}
    aria-label=${t.label}
    title=${t.label}
    @click=${() => {
    t.enabled && t.run();
  }}
  >
    ${e}
  </button>` : d : d;
}
function bt(t, e) {
  if (!(!e || e.enabled || e.pending) && !t.barUnavailable)
    return e.reason ?? t.t("system.unavailable");
}
function Do(t) {
  return t.barUnavailable ? o`<div class="sys-b-row sys-b-offline" role="status">
    ${Ge({
    icon: "mdi:lan-disconnect",
    tone: "neutral",
    title: t.t("system_list.offline_title"),
    sub: t.t("system_list.offline_note"),
    live: !1
  })}
  </div>` : d;
}
function Ho(t, e) {
  if (!e.lowBatteries.length) return d;
  const n = e.lowBatteries.map(
    (s) => t.t(`system.battery.${s.side}`, { level: t.t("system.percent", { value: t.formatNumber(Math.round(s.level)) }) })
  );
  return o`<div class="sys-b-row sys-b-battery ${e.docked ? "charging" : ""}" role=${e.docked ? "status" : "alert"}>
    ${Ge({
    icon: e.docked ? "mdi:battery-charging-30" : "mdi:battery-alert-variant-outline",
    tone: e.docked ? "ok" : "warn",
    title: t.t(e.docked ? "system_list.charging_title" : "system.battery.title"),
    sub: Ds(n),
    note: e.batteryAdvice,
    live: !1
  })}
  </div>`;
}
function Io(t, e) {
  const n = e.bluetooth;
  if (!n) return d;
  const s = n.device ? [n.status, n.device, n.audio] : [n.status, n.connected === !1 ? t.t("system.bt.no_device") : void 0], a = !!(n.pair && !n.pair.enabled && !n.pair.pending), i = bt(t, n.pair), r = n.pair ? a && n.switchSource ? st(n.switchSource, t.t("system_list.use_bt")) : st(n.pair, t.t("system_list.add")) : n.busy ? Fe() : d;
  return ln("sys-b-bt", {
    icon: n.connected ? "mdi:bluetooth-connect" : "mdi:bluetooth",
    tone: n.tone,
    title: t.t("system.bt.title"),
    sub: cn(s, n.tone),
    note: i ?? n.pairingHint,
    trailing: r
  });
}
function Vo(t, e) {
  const n = e.calibration;
  if (!n) return d;
  const s = bt(t, n.start) ?? n.guide, i = !(n.kind === "idle" || n.kind === "unknown") || !s;
  return ln("sys-b-cal", {
    icon: "mdi:surround-sound",
    tone: n.tone,
    title: t.t("system.cal.title"),
    sub: i ? cn([n.status], n.tone) : void 0,
    note: s,
    trailing: n.start ? st(n.start, qo(t, n.start)) : n.busy ? Fe() : d
  });
}
function Go(t, e) {
  const n = e.subwoofer;
  return n ? ln("sys-b-woofer", {
    icon: "mdi:speaker",
    tone: n.tone,
    title: t.t("system.sub.title"),
    sub: cn([n.status], n.tone),
    note: bt(t, n.pair) ?? n.pairingHint,
    trailing: n.pair ? st(n.pair, t.t("system_list.pair")) : n.busy ? Fe() : d
  }) : d;
}
function Fo(t, e) {
  const n = e.key === "mode_after_standby" ? "sys-b-standby" : `sys-b-${e.key}`;
  return o`<button class="sys-b-row sys-b-link ${n}" title=${e.title ?? e.label} @click=${() => t.moreInfo(e.entity)}>
    ${Ge({
    icon: e.icon,
    tone: e.key === "wifi" ? e.tone ?? "neutral" : "neutral",
    title: e.label,
    sub: e.sub,
    trailing: o`<span class="sys-b-value">${Ko(e)}</span>`,
    live: !1
  })}
  </button>`;
}
function Ko(t) {
  const e = t.tag ? o`<span class="sys-b-tag ${t.tag.on ? "on" : ""}">${t.tag.text}</span>` : d;
  return t.tag ? o`${t.value}${e}` : t.value;
}
function Jo(t, e) {
  return e.hiddenMetrics.length ? o`<details class="sys-b-row sys-b-hidden">
    <summary>
      <span class="sys-b-ico neutral" aria-hidden="true"><ha-icon .icon=${"mdi:eye-off-outline"}></ha-icon></span>
      <span class="sys-b-title">${t.t("system.disabled.summary", { names: e.hiddenMetrics.join(", ") })}</span>
      <span class="sys-b-trail"><ha-icon class="sys-b-chev" .icon=${"mdi:chevron-down"}></ha-icon></span>
    </summary>
    <div class="sys-b-note">${e.hiddenHow}</div>
  </details>` : d;
}
function Wo(t, e) {
  const n = e.restart;
  if (!n) return d;
  const s = bt(t, n);
  return o`<button
    class="sys-b-row sys-b-link sys-b-restart ${n.pending ? "pending" : ""}"
    aria-label=${n.label}
    aria-describedby=${Fn}
    aria-disabled=${n.enabled ? "false" : "true"}
    aria-busy=${n.pending ? "true" : "false"}
    @click=${() => {
    n.enabled && n.run();
  }}
  >
    ${Ge({
    icon: n.icon,
    tone: "err",
    title: n.label,
    sub: s ?? n.hint,
    subId: Fn,
    live: !1,
    trailing: n.pending ? Fe() : n.enabled ? o`<ha-icon class="sys-b-chev" .icon=${"mdi:chevron-right"}></ha-icon>` : d
  })}
  </button>`;
}
const Qo = O`
  .sys-b {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  /* ---- Ring gauges ---- */
  .sys-b .sys-b-gauges {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
    gap: 4px;
  }
  .sys-b .sys-b-gauge {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    min-width: 0;
    padding: 6px 2px 4px;
    border: 0;
    border-radius: var(--jbl-radius-sm);
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .sys-b .sys-b-gauge:hover {
    background: var(--jbl-surface);
  }
  .sys-b .sys-b-gauge:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 0;
  }
  .sys-b .sys-b-ring {
    position: relative;
    width: 64px;
    height: 64px;
    flex: none;
  }
  .sys-b .sys-b-ring svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    display: block;
  }
  .sys-b .sys-b-ring circle {
    fill: none;
    stroke-width: 6;
  }
  .sys-b .sys-b-track {
    stroke: var(--jbl-border);
  }
  .sys-b .sys-b-arc {
    stroke: var(--jbl-muted);
    stroke-linecap: round;
    transition: stroke-dasharray 300ms ease;
  }
  .sys-b .sys-b-gauge.ok .sys-b-arc {
    stroke: var(--jbl-success);
  }
  .sys-b .sys-b-gauge.warn .sys-b-arc {
    stroke: var(--jbl-warning);
  }
  .sys-b .sys-b-gauge.err .sys-b-arc {
    stroke: var(--jbl-error);
  }
  .sys-b .sys-b-gauge.info .sys-b-arc {
    stroke: var(--jbl-accent);
  }
  .sys-b .sys-b-gauge-value {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    letter-spacing: -0.01em;
  }
  .sys-b .sys-b-gauge-value.long {
    font-size: 0.7rem;
  }
  .sys-b .sys-b-gauge-label {
    max-width: 100%;
    font-size: 0.75rem;
    color: var(--jbl-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ---- Grouped list ---- */
  .sys-b .sys-b-list {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--jbl-border);
    border-radius: var(--jbl-radius-sm);
    overflow: hidden;
  }
  /*
   * Row: icon | title | trailing on a 30 px first line (icon, pill and title share one centre),
   * then sub and note under the title, spanning under the trailing control too.
   */
  .sys-b .sys-b-row,
  .sys-b .sys-b-hidden > summary {
    position: relative;
    display: grid;
    grid-template-columns: 30px minmax(0, 1fr) auto;
    grid-template-rows: minmax(30px, auto);
    column-gap: 12px;
    row-gap: 0;
    align-items: center;
    padding: 9px 12px;
    box-sizing: border-box;
    width: 100%;
    text-align: start;
    color: inherit;
    font: inherit;
  }
  /* Hairline dividers, inset past the icon. */
  .sys-b .sys-b-row + .sys-b-row::before {
    content: "";
    position: absolute;
    top: 0;
    left: 54px;
    right: 0;
    height: 1px;
    background: var(--jbl-border);
  }
  .sys-b button.sys-b-row {
    border: 0;
    border-radius: 0;
    background: none;
    cursor: pointer;
  }
  .sys-b button.sys-b-row:focus-visible,
  .sys-b .sys-b-hidden > summary:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: -2px;
  }
  .sys-b button.sys-b-row:hover:not([aria-disabled="true"]) {
    background: var(--jbl-surface);
  }

  .sys-b .sys-b-ico {
    grid-row: 1;
    grid-column: 1;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--jbl-surface);
    color: var(--jbl-muted);
  }
  .sys-b .sys-b-ico ha-icon {
    --mdc-icon-size: 18px;
  }
  .sys-b .sys-b-ico.ok {
    background: rgba(67, 160, 71, 0.15);
    color: var(--jbl-success);
  }
  .sys-b .sys-b-ico.info {
    background: rgba(var(--jbl-accent-rgb), 0.15);
    color: var(--jbl-accent-text);
  }
  .sys-b .sys-b-ico.warn {
    background: rgba(255, 166, 0, 0.18);
    color: var(--jbl-warning);
  }
  .sys-b .sys-b-ico.err {
    background: rgba(219, 68, 55, 0.14);
    color: var(--jbl-error);
  }

  .sys-b .sys-b-title {
    grid-row: 1;
    grid-column: 2;
    min-width: 0;
    font-size: 0.95rem;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .sys-b .sys-b-trail {
    grid-row: 1;
    grid-column: 3;
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    min-width: 0;
  }
  .sys-b .sys-b-trail:empty {
    display: none;
  }
  .sys-b .sys-b-below {
    grid-row: 2;
    grid-column: 2 / -1;
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }
  .sys-b .sys-b-sub {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
    font-size: 0.8rem;
    line-height: 1.3;
    color: var(--jbl-muted);
    overflow-wrap: anywhere;
  }
  .sys-b .sys-b-note {
    font-size: 0.8rem;
    line-height: 1.35;
    color: var(--jbl-muted);
  }

  /* Middle-dot segments; the outer box clips the dot of whichever segment starts a line. */
  .sys-b .sys-b-segs {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
  }
  .sys-b .sys-b-segs > span {
    display: flex;
    flex-wrap: wrap;
    margin-inline-start: -14px;
  }
  .sys-b .sys-b-seg {
    position: relative;
    min-width: 0;
    padding-inline-start: 14px;
  }
  .sys-b .sys-b-seg::before {
    content: "·";
    position: absolute;
    inset-inline-start: 5px;
  }

  .sys-b .sys-b-dot {
    flex: none;
    margin-top: 0.4em;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--jbl-disabled);
  }
  .sys-b .sys-b-dot.ok {
    background: var(--jbl-success);
  }
  .sys-b .sys-b-dot.info {
    background: var(--jbl-accent);
  }
  .sys-b .sys-b-dot.warn {
    background: var(--jbl-warning);
  }
  .sys-b .sys-b-dot.err {
    background: var(--jbl-error);
  }

  .sys-b .sys-b-tag {
    margin-inline-start: 6px;
    padding: 1px 7px;
    border-radius: 9px;
    font-size: 0.7rem;
    font-weight: 500;
    border: 1px solid var(--divider-color);
    color: var(--secondary-text-color);
    opacity: 0.75;
    vertical-align: middle;
  }
  .sys-b .sys-b-tag.on {
    border-color: var(--jbl-accent, var(--primary-color));
    color: var(--jbl-accent, var(--primary-color));
    opacity: 1;
  }
  .sys-b .sys-b-value {
    font-size: 0.9rem;
    color: var(--jbl-muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .sys-b .sys-b-chev {
    color: var(--jbl-muted);
    --mdc-icon-size: 20px;
  }

  /* Compact action pill: tonal, so routine actions stay quieter than the red restart row. */
  .sys-b .sys-b-pill {
    flex: none;
    min-height: 30px;
    padding: 4px 14px;
    border-radius: 999px;
    border: 0;
    background: rgba(var(--jbl-accent-rgb), 0.15);
    color: var(--jbl-accent-text);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
  }
  .sys-b .sys-b-pill:hover {
    background: rgba(var(--jbl-accent-rgb), 0.22);
  }
  .sys-b .sys-b-pill:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 2px;
  }

  /* Bar unreachable: one muted row says it for every action. */
  .sys-b .sys-b-offline .sys-b-title {
    color: var(--jbl-muted);
  }

  /* Low battery: the first row, tinted. */
  .sys-b .sys-b-battery {
    background: rgba(255, 166, 0, 0.12);
    box-shadow: inset 3px 0 0 var(--jbl-warning);
  }
  .sys-b .sys-b-battery .sys-b-title {
    font-weight: 600;
  }
  .sys-b .sys-b-battery .sys-b-sub {
    color: var(--jbl-text);
    font-variant-numeric: tabular-nums;
  }
  .sys-b .sys-b-battery .sys-b-note {
    color: var(--jbl-text);
  }
  .sys-b .sys-b-battery.charging {
    background: rgba(67, 160, 71, 0.1);
    box-shadow: inset 3px 0 0 var(--jbl-success);
  }
  .sys-b .sys-b-battery + .sys-b-row::before {
    left: 0;
  }

  /* Hidden diagnostics: a muted row that expands. */
  .sys-b .sys-b-hidden {
    display: block;
    padding: 0;
  }
  .sys-b .sys-b-hidden > summary {
    cursor: pointer;
    list-style: none;
  }
  .sys-b .sys-b-hidden > summary::-webkit-details-marker {
    display: none;
  }
  .sys-b .sys-b-hidden .sys-b-title {
    font-size: 0.85rem;
    color: var(--jbl-muted);
  }
  .sys-b .sys-b-hidden > .sys-b-note {
    padding: 0 12px 10px 54px;
  }
  .sys-b .sys-b-hidden[open] .sys-b-chev {
    transform: rotate(180deg);
  }

  /* Restart: quiet until looked at, then clearly destructive (the only red text in the list). */
  .sys-b .sys-b-restart .sys-b-title {
    color: var(--jbl-error);
    font-weight: 500;
  }
  .sys-b .sys-b-restart[aria-disabled="true"] {
    cursor: default;
  }
  .sys-b .sys-b-restart[aria-disabled="true"] .sys-b-title {
    opacity: 0.6;
  }

  /* Narrow cards: smaller gauges, tighter rows. */
  @container (max-width: 340px) {
    .sys-b .sys-b-ring {
      width: 56px;
      height: 56px;
    }
    .sys-b .sys-b-gauge-value {
      font-size: 0.78rem;
    }
    .sys-b .sys-b-gauge-value.long {
      font-size: 0.62rem;
    }
    .sys-b .sys-b-row,
    .sys-b .sys-b-hidden > summary {
      column-gap: 10px;
      padding: 8px 10px;
    }
    .sys-b .sys-b-row + .sys-b-row::before {
      left: 50px;
    }
    .sys-b .sys-b-hidden > .sys-b-note {
      padding-left: 50px;
    }
    .sys-b .sys-b-pill {
      padding: 4px 10px;
    }
  }
`, Xe = "sys-a-panel";
function Yo(t, e) {
  const n = t.local("system_map", () => ({})), s = [];
  e.bluetooth && s.push("bt"), e.calibration && s.push("cal"), e.subwoofer && s.push("sub");
  const a = e.calibration?.busy ? "cal" : e.subwoofer?.busy ? "sub" : e.bluetooth?.busy || e.bluetooth?.pairingHint ? "bt" : null;
  n.lastAuto !== a && (n.lastAuto = a, n.dismissed = void 0);
  const i = n.open ?? (a !== n.dismissed ? a : null), r = i && s.includes(i) ? i : null, l = (p) => {
    r === p ? (n.open = void 0, n.dismissed = a) : n.open = p, t.requestUpdate();
  }, u = s.length > 0 || e.batteries.length > 0, c = [
    Xo(t, e),
    u ? Zo(t, e, r, l) : d,
    r ? el(t, e, r, () => l(r)) : d,
    u && !r && s.length ? o`<p class="sys-a-taphint">${t.t("system_map.tap_hint")}</p>` : d,
    nl(t, e),
    sl(t, e)
  ].filter((p) => p !== d);
  return o`<div class="sys-a" lang=${t.lang}>${c.length ? c : o`<p class="hint">${t.t("system.empty")}</p>`}</div>`;
}
function Hs(t, e) {
  return e.level === void 0 ? t.t("common.unknown") : t.t("system.percent", { value: t.formatNumber(Math.round(e.level)) });
}
function Xo(t, e) {
  if (!e.lowBatteries.length) return d;
  const { t: n } = t, s = e.docked;
  return o`<div class="sys-a-banner ${s ? "charging" : ""}" role=${s ? "status" : "alert"}>
    <ha-icon .icon=${s ? "mdi:battery-charging-30" : "mdi:battery-alert-variant-outline"}></ha-icon>
    <div class="sys-a-banner-body">
      <div class="sys-a-banner-head">
        <span class="sys-a-banner-title">${n("system.battery.title")}</span>
        ${e.lowBatteries.map(
    (a) => o`<span class="sys-a-banner-level">${n(`system.battery.${a.side}`, { level: Hs(t, a) })}</span>`
  )}
      </div>
      ${e.batteryAdvice ? o`<div class="sys-a-banner-advice">${e.batteryAdvice}</div>` : d}
    </div>
  </div>`;
}
function Kn(t, e) {
  return t.barUnavailable ? t.t("header.unreachable") : e;
}
function Zo(t, e, n, s) {
  const { t: a } = t, { bluetooth: i, calibration: r, subwoofer: l } = e, u = e.docked, p = (e.batteries.length > 0 || !!r) && !u, h = !!r?.busy, b = l ? " sub" : "", f = `minmax(0, 0.62fr) minmax(0, 2.6fr) minmax(0, 0.62fr)${l ? " minmax(min-content, 0.85fr)" : ""}`, v = [
    `--sys-a-r1: "${p ? "lpic bar rpic" : "bar bar bar"}${l ? " subpic" : ""}"`,
    `--sys-a-r2: "left lbl right${b}"`,
    `--sys-a-r2b: "left . right${b}"`,
    `--sys-a-r3: "lbl lbl lbl${l ? " lbl" : ""}"`
  ].join("; "), x = (g) => {
    r ? s("cal") : t.moreInfo(e.batteries.find((y) => y.side === g)?.entity);
  }, j = (g) => o`
    <div class="sys-a-cell sys-a-rear ${g} ${h ? "measuring" : ""}" aria-hidden="true" @click=${() => x(g)}>
      <img class="sys-a-pic" src=${g === "left" ? H.rearLeft : H.rearRight} alt="" />
    </div>
  `, w = (g) => {
    const y = e.batteries.find((T) => T.side === g);
    if (!y) return d;
    const _ = y.low && !u;
    return o`<button
      class="sys-a-batt ${g} ${_ ? "low" : ""} ${u ? "charging" : ""}"
      @click=${() => t.moreInfo(y.entity)}
    >
      <span class="sr-only">${a(`home.room.rear_${g}`)}:</span>
      <ha-icon .icon=${_ ? "mdi:battery-alert-variant-outline" : ys(y.level, u)}></ha-icon>
      <span>${Hs(t, y)}</span>
      ${u ? o`<span class="sr-only">, ${a("system_map.charging")}</span>` : d}
    </button>`;
  }, $ = i?.connected === !0, A = i ? o`<button
          class="sys-a-node sys-a-phone ${$ ? "linked" : ""} ${n === "bt" ? "open" : ""}"
          aria-expanded=${n === "bt" ? "true" : "false"}
          aria-controls=${Xe}
          title=${i.status}
          @click=${() => s("bt")}
        >
          <span class="sys-a-phone-ic" aria-hidden="true">
            <ha-icon .icon=${"mdi:cellphone"}></ha-icon>
            <ha-icon class="sys-a-phone-bt" .icon=${"mdi:bluetooth"}></ha-icon>
          </span>
          <span class="sr-only">${a("system.bt.title")}:</span>
          <span class="sys-a-node-text">${i.device ?? a("system_map.no_device")}</span>
          ${i.busy ? o`<span class="spinner" aria-hidden="true"></span>` : d}
        </button>
        <span class="sys-a-link ${$ ? "solid" : "dashed"}" aria-hidden="true"></span>` : d, m = r ? o`<button
        class="sys-a-node sys-a-cal tone-${r.tone} ${n === "cal" ? "open" : ""}"
        aria-expanded=${n === "cal" ? "true" : "false"}
        aria-controls=${Xe}
        @click=${() => s("cal")}
      >
        ${r.busy ? o`<span class="spinner" aria-hidden="true"></span>` : o`<ha-icon class="sys-a-tone-ic" .icon=${"mdi:surround-sound"}></ha-icon>`}
        <span class="sys-a-cal-text">
          <span class="sys-a-cal-name">${a("system_map.calibration")}<span class="sr-only">:</span></span>
          <span class="sys-a-node-text">${Kn(t, r.status)}</span>
        </span>
      </button>` : o`<span class="sys-a-barname">${a("home.room.bar")}</span>`;
  return o`<div class="sys-a-map ${u ? "docked" : ""}" role="group" aria-label=${a("system_map.map")} style="grid-template-columns: ${f}; ${v}">
    ${p ? j("left") : d}
    <div class="sys-a-cell sys-a-barcell">
      ${A}
      <img class="sys-a-pic sys-a-bar" src=${u ? H.barDocked : H.barCenter} alt="" />
    </div>
    ${p ? j("right") : d}
    ${l ? o`<div class="sys-a-cell sys-a-subpic" aria-hidden="true" @click=${() => s("sub")}>
          <span class="sys-a-subwrap">
            <img class="sys-a-pic" src=${H.subwoofer} alt="" />
            <span class="sys-a-subdot tone-${l.tone} ${l.busy ? "busy" : ""}"></span>
          </span>
        </div>` : d}
    <div class="sys-a-under left">${w("left")}</div>
    <div class="sys-a-under lbl">${m}</div>
    <div class="sys-a-under right">${w("right")}</div>
    ${l ? o`<div class="sys-a-under sub">
          <button
            class="sys-a-node sys-a-sub tone-${l.tone} ${n === "sub" ? "open" : ""}"
            aria-expanded=${n === "sub" ? "true" : "false"}
            aria-controls=${Xe}
            @click=${() => s("sub")}
          >
            ${l.busy ? o`<span class="spinner" aria-hidden="true"></span>` : d}
            <span class="sr-only">${a("system.sub.title")}:</span>
            <span class="sys-a-node-text">${Kn(t, l.status)}</span>
          </button>
        </div>` : d}
  </div>`;
}
function Is(t, e) {
  if (e.reason) return e.reason;
  if (!(e.enabled || e.pending))
    return t.t(t.barUnavailable ? "system_map.unreachable" : "system.unavailable");
}
function We(t, e, n) {
  const s = Is(t, e), a = `sys-a-why-${e.key.replace(/[^\w-]/g, "-")}`, i = !e.enabled && !e.pending;
  return o`<div class="sys-a-act">
    <button
      class="sys-a-btn ${n && e.enabled ? "primary" : ""} ${e.pending ? "pending" : ""} ${i ? "blocked" : ""}"
      data-key=${e.key}
      aria-disabled=${e.enabled ? "false" : "true"}
      aria-busy=${e.pending ? "true" : "false"}
      aria-describedby=${s ? a : d}
      @click=${() => {
    e.enabled && e.run();
  }}
    >
      ${e.pending ? o`<span class="spinner" aria-hidden="true"></span>` : o`<ha-icon .icon=${e.icon}></ha-icon>`}
      <span>${e.label}</span>
    </button>
    ${s ? o`<span class="sys-a-why" id=${a}><ha-icon .icon=${"mdi:information-outline"}></ha-icon><span>${s}</span></span>` : d}
  </div>`;
}
function At(t, e, n) {
  return o`<div class="sys-a-note ${n}" aria-live="polite"><ha-icon .icon=${e}></ha-icon><span>${t}</span></div>`;
}
function St(t, e, n, s, a) {
  return t.barUnavailable ? d : o`<div class="sys-a-status tone-${n}">
    ${s ? o`<span class="spinner" aria-hidden="true"></span>` : o`<span class="sys-a-dot" aria-hidden="true"></span>`}
    <span class="sys-a-status-text" aria-live="polite">${e}</span>
    ${d}
  </div>`;
}
function el(t, e, n, s) {
  const { t: a } = t;
  let i, r, l, u;
  if (n === "bt" && e.bluetooth) {
    const c = e.bluetooth;
    i = a("system.bt.title"), r = "mdi:bluetooth", l = c.entity, u = [
      c.device ? o`<div class="sys-a-device">
            <span class="sys-a-device-name">${c.device}</span>
            ${c.audio ? o`<span class="sys-a-device-sub">${c.audio}</span>` : d}
          </div>` : d,
      St(t, c.status, c.tone, c.busy),
      c.switchSource || c.pair ? o`<div class="sys-a-acts">
            ${c.switchSource ? We(t, c.switchSource, !0) : d}
            ${c.pair ? We(t, c.pair, !c.switchSource) : d}
          </div>` : d,
      c.pairingHint ? At(c.pairingHint, "mdi:cellphone-check", "hint") : d
    ];
  } else if (n === "cal" && e.calibration) {
    const c = e.calibration;
    i = a("system.cal.title"), r = "mdi:surround-sound", l = c.entity, u = [
      St(t, c.status, c.tone, c.busy),
      c.guide ? At(c.guide, c.busy ? "mdi:volume-off" : "mdi:map-marker-radius-outline", "guide") : d,
      // While measuring, the start button would only repeat the status line, so it is left out.
      c.start && !c.busy ? o`<div class="sys-a-acts">${We(t, c.start, !0)}</div>` : d
    ];
  } else if (n === "sub" && e.subwoofer) {
    const c = e.subwoofer;
    i = a("system.sub.title"), r = "mdi:speaker", l = c.entity, u = [
      St(t, c.status, c.tone, c.busy),
      c.pair ? o`<div class="sys-a-acts">${We(t, c.pair, !0)}</div>` : d,
      c.pairingHint ? At(c.pairingHint, "mdi:gesture-tap-hold", "hint") : d
    ];
  } else
    return d;
  return o`<section class="sys-a-panel ${n}" id=${Xe} aria-label=${i}>
    <div class="sys-a-panel-head">
      <ha-icon .icon=${r}></ha-icon>
      <span class="sys-a-panel-title">${i}</span>
      ${l ? o`<button class="sys-a-link-btn" @click=${() => t.moreInfo(l)}>${a("system_map.details")}</button>` : d}
      <button class="sys-a-close" aria-label=${a("common.close")} title=${a("common.close")} @click=${s}>
        <ha-icon .icon=${"mdi:close"}></ha-icon>
      </button>
    </div>
    ${u.filter((c) => c !== d)}
  </section>`;
}
function tl(t, e) {
  switch (e.key) {
    case "cpu":
    case "memory":
    case "wifi":
    case "uptime":
    case "mode_after_standby":
      return t.t(`system_map.metric.${e.key}`, { value: e.value });
    default:
      return e.value;
  }
}
function nl(t, e) {
  const { t: n } = t;
  return !e.metrics.length && !e.hiddenMetrics.length ? d : o`<div class="sys-a-diag">
    ${e.metrics.length ? o`<div class="sys-a-metrics" role="group" aria-label=${n("system_map.metrics")}>
          ${e.metrics.map((s) => {
    const a = `${s.label}: ${s.value}${s.sub ? ` (${s.sub})` : ""}`;
    return o`<button
              class="sys-a-chip ${s.key} tone-${s.tone ?? "none"}"
              title=${s.title ? `${a}. ${s.title}` : a}
              aria-label=${a}
              @click=${() => t.moreInfo(s.entity)}
            >
              <ha-icon .icon=${s.icon}></ha-icon><span>${tl(t, s)}</span>
            </button>`;
  })}
        </div>` : d}
    ${e.hiddenMetrics.length ? o`<details class="sys-a-hidden">
          <summary>${n("system.disabled.summary", { names: e.hiddenMetrics.join(", ") })}</summary>
          <div class="sys-a-hidden-how">${e.hiddenHow}</div>
        </details>` : d}
  </div>`;
}
function sl(t, e) {
  const n = e.restart;
  if (!n) return d;
  const s = Is(t, n);
  return o`<div class="sys-a-foot">
    <span class="sys-a-foot-hint" id="sys-a-restart-hint">${s ?? n.hint}</span>
    <button
      class="sys-a-restart ${n.pending ? "pending" : ""} ${!n.enabled && !n.pending ? "blocked" : ""}"
      data-key=${n.key}
      title=${n.hint}
      aria-disabled=${n.enabled ? "false" : "true"}
      aria-busy=${n.pending ? "true" : "false"}
      aria-describedby="sys-a-restart-hint"
      @click=${() => {
    n.enabled && n.run();
  }}
    >
      ${n.pending ? o`<span class="spinner" aria-hidden="true"></span>` : o`<ha-icon .icon=${n.icon}></ha-icon>`}
      <span>${t.t("system_map.restart")}</span>
    </button>
  </div>`;
}
const al = O`
  .sys-a {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .sys-a .tone-ok {
    --sys-a-tone: var(--jbl-success);
  }
  .sys-a .tone-info {
    --sys-a-tone: var(--jbl-accent);
  }
  .sys-a .tone-warn {
    --sys-a-tone: var(--jbl-warning);
  }
  .sys-a .tone-err {
    --sys-a-tone: var(--jbl-error);
  }
  .sys-a .tone-neutral,
  .sys-a .tone-none {
    --sys-a-tone: var(--jbl-muted);
  }

  /* Low battery banner */
  .sys-a .sys-a-banner {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 12px;
    border-radius: var(--jbl-radius-sm);
    border: 1px solid var(--jbl-warning);
    border-left-width: 4px;
    background: color-mix(in srgb, var(--jbl-warning) 13%, transparent);
  }
  .sys-a .sys-a-banner > ha-icon {
    --mdc-icon-size: 24px;
    color: var(--jbl-warning);
    flex: none;
  }
  .sys-a .sys-a-banner.charging {
    border-color: var(--jbl-success);
    background: color-mix(in srgb, var(--jbl-success) 10%, transparent);
  }
  .sys-a .sys-a-banner.charging > ha-icon {
    color: var(--jbl-success);
  }
  .sys-a .sys-a-banner-body {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    line-height: 1.35;
  }
  .sys-a .sys-a-banner-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 10px;
  }
  .sys-a .sys-a-banner-title {
    font-weight: 600;
  }
  .sys-a .sys-a-banner-level {
    font-size: 0.9rem;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .sys-a .sys-a-banner-advice {
    font-size: 0.85rem;
  }

  /* Map */
  .sys-a .sys-a-map {
    display: grid;
    grid-template-areas: var(--sys-a-r1) var(--sys-a-r2);
    column-gap: 6px;
    row-gap: 8px;
    padding: 14px 12px 12px;
    border-radius: var(--jbl-radius);
    background:
      radial-gradient(120% 70% at 50% 100%, rgba(var(--jbl-accent-rgb), 0.07), transparent 70%),
      var(--jbl-surface);
  }
  .sys-a .sys-a-map.docked {
    grid-template-areas: var(--sys-a-r1) var(--sys-a-r2b) var(--sys-a-r3);
  }
  @container (max-width: 400px) {
    .sys-a .sys-a-map {
      grid-template-areas: var(--sys-a-r1) var(--sys-a-r2b) var(--sys-a-r3);
      padding: 12px 8px 10px;
    }
    .sys-a .sys-a-batt {
      padding: 1px 5px 1px 2px;
    }
    /* A long subwoofer status widens its column; keep the picture small so the bar stays the focus. */
    .sys-a .sys-a-map .sys-a-subwrap {
      max-width: 52px;
    }
    .sys-a .sys-a-map .sys-a-sub {
      font-size: 0.68rem;
      padding: 3px 6px;
    }
    .sys-a .sys-a-under.left {
      justify-content: flex-start;
    }
    .sys-a .sys-a-under.right {
      justify-content: flex-end;
    }
  }
  .sys-a .sys-a-cell {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    min-width: 0;
  }
  .sys-a .sys-a-rear.left {
    grid-area: lpic;
  }
  .sys-a .sys-a-rear.right {
    grid-area: rpic;
  }
  .sys-a .sys-a-rear,
  .sys-a .sys-a-subpic {
    cursor: pointer;
  }
  .sys-a .sys-a-barcell {
    grid-area: bar;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
  }
  .sys-a .sys-a-subpic {
    grid-area: subpic;
  }
  .sys-a .sys-a-pic {
    display: block;
    width: 100%;
    height: auto;
    user-select: none;
    -webkit-user-drag: none;
  }
  .sys-a .sys-a-rear.measuring .sys-a-pic {
    animation: sys-a-glow 1.6s ease-in-out infinite;
  }
  @keyframes sys-a-glow {
    0%,
    100% {
      filter: drop-shadow(0 0 1px rgba(var(--jbl-accent-rgb), 0.5));
    }
    50% {
      filter: drop-shadow(0 0 7px rgba(var(--jbl-accent-rgb), 1));
    }
  }
  .sys-a .sys-a-subwrap {
    position: relative;
    display: block;
    width: 100%;
    max-width: 72px;
  }
  .sys-a .sys-a-subdot {
    position: absolute;
    top: 4px;
    right: 2px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--sys-a-tone);
    box-shadow: 0 0 0 2px var(--jbl-surface);
  }
  .sys-a .sys-a-subdot.busy {
    animation: sys-a-blink 1.1s ease-in-out infinite;
  }
  @keyframes sys-a-blink {
    50% {
      opacity: 0.3;
    }
  }

  /* Labels under the pictures */
  .sys-a .sys-a-under {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    min-width: 0;
  }
  .sys-a .sys-a-under.left {
    grid-area: left;
  }
  .sys-a .sys-a-under.right {
    grid-area: right;
  }
  .sys-a .sys-a-under.lbl {
    grid-area: lbl;
  }
  .sys-a .sys-a-under.sub {
    grid-area: sub;
  }
  .sys-a .sys-a-map.docked .sys-a-under.left {
    justify-content: flex-start;
  }
  .sys-a .sys-a-map.docked .sys-a-under.right {
    justify-content: flex-end;
  }
  .sys-a .sys-a-batt {
    display: inline-flex;
    align-items: center;
    gap: 1px;
    padding: 2px 6px 2px 3px;
    border: 0;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    background: var(--jbl-card-bg);
    cursor: pointer;
  }
  .sys-a .sys-a-batt:hover {
    box-shadow: inset 0 0 0 1px rgba(var(--jbl-accent-rgb), 0.6);
  }
  .sys-a .sys-a-batt ha-icon {
    --mdc-icon-size: 15px;
    color: var(--jbl-muted);
  }
  .sys-a .sys-a-batt.charging ha-icon {
    color: var(--jbl-success);
  }
  .sys-a .sys-a-batt.low {
    background: color-mix(in srgb, var(--jbl-warning) 20%, var(--jbl-card-bg));
    box-shadow: inset 0 0 0 1px var(--jbl-warning);
    font-weight: 600;
  }
  .sys-a .sys-a-batt.low ha-icon {
    color: var(--jbl-warning);
  }
  .sys-a .sys-a-barname {
    font-size: 0.75rem;
    color: var(--jbl-muted);
  }

  /* Device nodes */
  .sys-a .sys-a-node {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid var(--jbl-border);
    background: var(--jbl-card-bg);
    font-size: 0.8rem;
    line-height: 1.2;
    cursor: pointer;
    transition: background 120ms ease, border-color 120ms ease;
  }
  .sys-a .sys-a-node:hover {
    border-color: rgba(var(--jbl-accent-rgb), 0.6);
  }
  .sys-a .sys-a-node.open {
    border-color: var(--jbl-accent);
    background: rgba(var(--jbl-accent-rgb), 0.16);
    box-shadow: 0 0 0 1px var(--jbl-accent);
  }
  .sys-a .sys-a-node ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
  }
  .sys-a .sys-a-node .spinner {
    width: 11px;
    height: 11px;
  }
  .sys-a .sys-a-node-text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sys-a .sys-a-cal {
    border-radius: 12px;
    padding: 4px 12px 4px 8px;
    text-align: start;
  }
  .sys-a .sys-a-cal-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .sys-a .sys-a-cal-name {
    font-size: 0.74rem;
    color: var(--jbl-text);
    opacity: 0.72;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sys-a .sys-a-tone-ic {
    color: var(--sys-a-tone);
  }
  .sys-a .sys-a-phone {
    flex: none;
    padding-left: 6px;
  }
  .sys-a .sys-a-phone-ic {
    position: relative;
    display: inline-flex;
    flex: none;
    color: var(--jbl-muted);
  }
  .sys-a .sys-a-phone.linked .sys-a-phone-ic {
    color: var(--jbl-accent-text);
  }
  .sys-a .sys-a-node .sys-a-phone-bt {
    position: absolute;
    right: -5px;
    bottom: -3px;
    --mdc-icon-size: 11px;
    border-radius: 50%;
    padding: 1px;
    background: var(--jbl-muted);
    color: var(--jbl-card-bg);
  }
  .sys-a .sys-a-node.linked .sys-a-phone-bt {
    background: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
  }
  .sys-a .sys-a-link {
    flex: 1 1 auto;
    min-height: 12px;
    width: 0;
    border-left: 2px solid var(--jbl-accent);
  }
  .sys-a .sys-a-link.dashed {
    border-left: 2px dashed var(--jbl-muted);
    opacity: 0.7;
  }
  .sys-a .sys-a-sub {
    flex-direction: column;
    gap: 2px;
    min-width: 64px;
    max-width: 124px;
    padding: 3px 8px;
    border-radius: 10px;
    font-size: 0.72rem;
    text-align: center;
  }
  /* break-word (not anywhere) keeps the longest word as the min-content width, so the column grows to fit it. */
  .sys-a .sys-a-sub .sys-a-node-text,
  .sys-a .sys-a-cal .sys-a-node-text {
    white-space: normal;
    overflow-wrap: break-word;
    hyphens: auto;
  }

  .sys-a .sys-a-taphint {
    margin: -4px 0 0;
    text-align: center;
    font-size: 0.75rem;
    color: var(--jbl-muted);
  }

  /* Panel */
  .sys-a .sys-a-panel {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: -4px;
    padding: 10px 12px 12px;
    border: 1px solid var(--jbl-border);
    border-top: 2px solid var(--jbl-accent);
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-card-bg);
  }
  .sys-a .sys-a-panel-head {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .sys-a .sys-a-panel-head > ha-icon {
    color: var(--jbl-accent-text);
    flex: none;
  }
  .sys-a .sys-a-panel-title {
    flex: 1 1 auto;
    min-width: 0;
    font-weight: 500;
    line-height: 1.25;
    overflow-wrap: break-word;
  }
  .sys-a .sys-a-link-btn {
    flex: none;
    border: 0;
    background: none;
    padding: 4px 6px;
    border-radius: 6px;
    font-size: 0.8rem;
    color: var(--jbl-accent-text);
    cursor: pointer;
  }
  .sys-a .sys-a-link-btn:hover {
    text-decoration: underline;
  }
  .sys-a .sys-a-close {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: none;
    color: var(--jbl-muted);
    cursor: pointer;
  }
  .sys-a .sys-a-close:hover {
    background: var(--jbl-surface);
  }
  .sys-a .sys-a-device {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .sys-a .sys-a-device-name {
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sys-a .sys-a-device-sub {
    font-size: 0.8rem;
    color: var(--jbl-muted);
  }
  .sys-a .sys-a-status {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
    min-width: 0;
  }
  .sys-a .sys-a-dot {
    width: 9px;
    height: 9px;
    flex: none;
    border-radius: 50%;
    background: var(--sys-a-tone);
  }
  .sys-a .sys-a-status-text {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .sys-a .sys-a-note {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 8px 10px;
    border-radius: var(--jbl-radius-sm);
    font-size: 0.85rem;
    line-height: 1.35;
    background: rgba(var(--jbl-accent-rgb), 0.1);
  }
  .sys-a .sys-a-note > ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
    color: var(--jbl-accent-text);
  }
  .sys-a .sys-a-acts {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .sys-a .sys-a-act {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 10px;
  }
  .sys-a .sys-a-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    min-width: 0;
    padding: 7px 14px;
    border: 1px solid var(--jbl-border);
    border-radius: 999px;
    background: var(--jbl-card-bg);
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
  }
  .sys-a .sys-a-btn > span:not(.spinner) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sys-a .sys-a-btn ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
  }
  .sys-a .sys-a-btn:hover:not([aria-disabled="true"]) {
    border-color: var(--jbl-accent);
  }
  .sys-a .sys-a-btn.primary {
    background: var(--jbl-accent-fill);
    border-color: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
  }
  .sys-a .sys-a-btn.blocked {
    background: transparent;
    border-style: dashed;
    color: var(--jbl-muted);
    cursor: not-allowed;
  }
  .sys-a .sys-a-btn.pending,
  .sys-a .sys-a-restart.pending {
    cursor: progress;
    animation: sys-a-pulse 1.4s ease-in-out infinite;
  }
  @keyframes sys-a-pulse {
    50% {
      opacity: 0.6;
    }
  }
  .sys-a .sys-a-why {
    display: inline-flex;
    align-items: flex-start;
    gap: 4px;
    flex: 1 1 150px;
    min-width: 0;
    font-size: 0.8rem;
    line-height: 1.3;
    color: var(--jbl-text);
  }
  .sys-a .sys-a-why ha-icon {
    --mdc-icon-size: 16px;
    flex: none;
    color: var(--jbl-warning);
  }

  /* Diagnostics strip */
  .sys-a .sys-a-diag {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sys-a .sys-a-metrics {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .sys-a .sys-a-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
    min-height: 28px;
    padding: 4px 10px 4px 7px;
    border: 0;
    border-radius: 999px;
    background: var(--jbl-surface);
    font-size: 0.78rem;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
  }
  .sys-a .sys-a-chip > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sys-a .sys-a-chip ha-icon {
    --mdc-icon-size: 15px;
    flex: none;
    color: var(--jbl-muted);
  }
  .sys-a .sys-a-chip.tone-warn ha-icon,
  .sys-a .sys-a-chip.tone-err ha-icon {
    color: var(--sys-a-tone);
  }
  .sys-a .sys-a-chip.tone-warn,
  .sys-a .sys-a-chip.tone-err {
    box-shadow: inset 0 0 0 1px var(--sys-a-tone);
  }
  .sys-a .sys-a-chip:hover {
    background: rgba(var(--jbl-accent-rgb), 0.12);
  }
  .sys-a .sys-a-hidden {
    font-size: 0.75rem;
    color: var(--jbl-muted);
  }
  .sys-a .sys-a-hidden summary {
    display: flex;
    gap: 4px;
    cursor: pointer;
    width: fit-content;
    max-width: 100%;
    list-style: none;
  }
  .sys-a .sys-a-hidden summary::-webkit-details-marker {
    display: none;
  }
  .sys-a .sys-a-hidden summary::before {
    content: "+";
    flex: none;
    width: 0.7em;
    text-align: center;
  }
  .sys-a .sys-a-hidden[open] summary::before {
    content: "−";
  }
  .sys-a .sys-a-hidden-how {
    margin-top: 4px;
    line-height: 1.4;
  }

  /* Restart footer */
  .sys-a .sys-a-foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 2px 10px;
    margin-top: 4px;
    padding-top: 8px;
    border-top: 1px solid var(--jbl-border);
  }
  .sys-a .sys-a-foot-hint {
    flex: 1 1 140px;
    min-width: 0;
    font-size: 0.75rem;
    line-height: 1.3;
    color: var(--jbl-muted);
  }
  .sys-a .sys-a-restart {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    flex: none;
    max-width: 100%;
    padding: 5px 8px;
    border: 0;
    border-radius: 6px;
    background: none;
    /* Nudged toward the text colour: darker on light themes, lighter on dark ones, for 4.5:1 at this size. */
    color: color-mix(in srgb, var(--jbl-error) 85%, var(--jbl-text));
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
  }
  .sys-a .sys-a-restart ha-icon {
    --mdc-icon-size: 16px;
  }
  .sys-a .sys-a-restart:hover:not([aria-disabled="true"]) {
    background: color-mix(in srgb, var(--jbl-error) 12%, transparent);
  }
  .sys-a .sys-a-restart.blocked {
    color: var(--jbl-muted);
    cursor: not-allowed;
  }

  .sys-a button:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    .sys-a .sys-a-rear.measuring .sys-a-pic {
      animation: none;
      filter: drop-shadow(0 0 5px rgba(var(--jbl-accent-rgb), 0.9));
    }
    .sys-a .sys-a-subdot.busy,
    .sys-a .sys-a-btn.pending,
    .sys-a .sys-a-restart.pending {
      animation: none;
    }
  }
`, M = {
  btPair: "system.bluetooth_pairing",
  btSource: "system.bluetooth_source",
  calibrate: "system.calibrate",
  subPair: "system.sub_pair",
  restart: "system.restart"
};
function il(t) {
  const e = R(t?.state);
  if (e === void 0) return;
  const n = String(t?.attributes.unit_of_measurement ?? "s");
  return e * ({ s: 1, ms: 1e-3, min: 60, h: 3600, d: 86400 }[n] ?? 1);
}
function Vs(t) {
  return t >= -55 ? "excellent" : t >= -67 ? "good" : t >= -75 ? "fair" : "weak";
}
function Nt(t) {
  if (D(t)) return { kind: "unknown" };
  const e = t;
  if (e === "Idle") return { kind: "idle", key: "cal.idle" };
  const n = e.match(/^Step ([12]) starting$/i);
  if (n) return { kind: "running", key: "cal.step_starting", vars: { step: n[1] } };
  const s = e.match(/^Starting in (\d+)/i);
  return s ? { kind: "running", key: "cal.starting_in", vars: { seconds: s[1] } } : e === "Measuring" || /starting/i.test(e) ? { kind: "running", key: "cal.measuring" } : e === "Step 1 done" ? { kind: "done1", key: "cal.step1_done" } : e === "Step 2 done" ? { kind: "done2", key: "cal.done" } : /^failed/i.test(e) ? { kind: "failed", key: "cal.failed" } : e === "Cancelled" ? { kind: "cancelled", key: "cal.cancelled" } : { kind: "other" };
}
function rl(t) {
  const e = _o(t);
  switch (t.config.layouts.system) {
    case "map":
      return Yo(t, e);
    case "health":
      return Ao(t, e);
    default:
      return No(t, e);
  }
}
const ol = [Qo, al, Co], k = {
  start: "timers.start",
  cancel: "timers.cancel.",
  extend: "timers.extend.",
  stopAll: "timers.stop_all",
  recent: "timers.recent.",
  forget: "timers.forget.",
  send: "timers.send",
  clear: "timers.clear.",
  clearAll: "timers.clear_all",
  clock: "timers.clock",
  clockWhen: "timers.clock_when"
}, ll = [1, 5, 10, 15], Jn = 8, Tt = 720, Lt = [1, 5, 15, 30, 60, 120, 240], Ze = 1, ze = 99, cl = 550, dl = 1e3, ul = 5e3, pl = 800, ml = "timers", bl = gs, ve = (t) => typeof t == "string" ? t : "", Ut = (t) => typeof t == "number" && Number.isFinite(t) ? t : null, Gs = (t) => {
  if (typeof t != "string" || !t) return null;
  const e = Date.parse(t);
  return Number.isNaN(e) ? null : e;
};
function De(t) {
  const e = t?.attributes.timers;
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const s of e) {
    if (!s || typeof s != "object") continue;
    const a = s, i = ve(a.id);
    i && n.push({
      id: i,
      name: ve(a.name),
      ringing: a.ringing === !0,
      endsAt: Gs(a.ends_at),
      countdown: a.countdown === !0,
      sound: ve(a.sound) || "off",
      durationS: Ut(a.duration_s)
    });
  }
  return n;
}
function at(t) {
  const e = t?.attributes.messages;
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const s of e) {
    if (!s || typeof s != "object") continue;
    const a = s, i = ve(a.id) || "default", r = a.mode === "duration" || a.mode === "forever" ? a.mode : "passes";
    n.push({
      id: i,
      name: ve(a.name),
      text: ve(a.text),
      mode: r,
      passesLeft: Ut(a.passes_left),
      endsAt: Gs(a.ends_at),
      durationS: Ut(a.duration_s),
      showing: a.showing === !0,
      whenOn: a.when_on === !0,
      held: a.held === !0
    });
  }
  return n;
}
function hl(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of Ne(t)) bl.test(n) || e.add(n);
  return [...e];
}
const fl = /* @__PURE__ */ new Set(["Timer", "Minuteur"]), gl = /* @__PURE__ */ new Set(["until cleared", "jusqu'à effacement"]), vl = /* @__PURE__ */ new Set(["when the bar is on", "à l'allumage"]);
function yl(t, e, n) {
  const s = n.split(" · ");
  return s.length < 2 ? n : s.map((a, i) => {
    if (i === 0) return e === "timer" && fl.has(a) ? t.t("timers.unnamed") : a;
    let r = a.match(/^(\d+) min$/);
    return r ? He(t, Number(r[1])) : (r = a.match(/^(\d+) h$/), r ? He(t, Number(r[1]) * 60) : (r = a.match(/^(\d+) (?:times|fois)$/), r ? t.t("timers.repeat_times", { count: Number(r[1]) }) : gl.has(a) ? t.t("timers.msg_forever") : vl.has(a) ? t.t("timers.msg_when_on") : a));
  }).join(" · ");
}
function He(t, e) {
  const n = Math.max(0, Math.round(e));
  if (n < 60) return t.t("timers.len_min", { n });
  const s = Math.floor(n / 60), a = n % 60;
  return a ? t.t("timers.len_h_min", { h: s, m: a }) : t.t("timers.len_h", { n: s });
}
const xl = ["repeat", "duration", "forever"];
function wl(t) {
  const e = { message: t.text.trim() };
  return t.mode === "repeat" ? e.repeat = Math.min(ze, Math.max(Ze, Math.round(t.repeat))) : t.mode === "duration" ? e.duration = { minutes: t.durationMin } : e.forever = !0, t.clearOnKey && (e.clear_on_key = !0), t.whenOn && (e.when_on = !0), e;
}
const _l = () => ({
  formOpen: !1,
  name: "",
  minutes: "10",
  sound: "unless_tv",
  showLeft: !0,
  text: "",
  // Same defaults as the integration's messages package.
  mode: "forever",
  repeat: 3,
  durationMin: 15,
  clearOnKey: !0,
  whenOn: !1,
  slotGuard: {}
}), dn = (t) => t.local(ml, _l);
function $l(t) {
  const { entities: e } = t;
  return {
    timers: e.timers ? kl(t, e.timers) : void 0,
    messages: e.messages ? Tl(t, e.messages) : void 0,
    clock: e.display_clock ? Ml(t, e.display_clock) : void 0
  };
}
const J = (t) => t.barUnavailable ? t.t("timers.reason_unreachable") : void 0;
function kl(t, e) {
  const { t: n } = t, s = t.isAvailable(e), a = De(t.stateOf(e)), i = async () => {
    await t.confirm({
      title: n("timers.stop_all_title"),
      message: n("timers.stop_all_message"),
      confirmLabel: n("timers.stop_all"),
      destructive: !0
    }) && t.call(k.stopAll, () => t.services.timerCancel({ all: !0 }), {
      until: (l) => De(l.states[e]).length === 0
    });
  };
  return {
    entity: e,
    title: n("timers.timers_title"),
    available: s,
    unavailableText: n("timers.unavailable"),
    emptyText: n("timers.no_timers"),
    timers: a.map((r) => jl(t, r, e)),
    stopAll: a.length > 1 ? {
      key: k.stopAll,
      label: n("timers.stop_all"),
      ariaLabel: n("timers.stop_all"),
      icon: "mdi:stop-circle-outline",
      enabled: !t.barUnavailable,
      pending: t.isPending(k.stopAll),
      reason: J(t),
      danger: !0,
      run: () => {
        i();
      }
    } : void 0,
    start: s ? Al(t, a, e) : void 0,
    recent: Fs(t, "timer")
  };
}
function jl(t, e, n) {
  const { t: s } = t, a = e.name || s("timers.unnamed"), i = k.cancel + e.id, r = k.extend + e.id, l = (f) => !De(f.states[n]).some((v) => v.id === e.id), u = !t.barUnavailable, c = J(t), p = {
    key: i,
    label: e.ringing ? s("timers.stop") : s("timers.cancel_short"),
    ariaLabel: e.ringing ? s("timers.stop_label", { name: a }) : s("timers.cancel_timer", { name: a }),
    icon: e.ringing ? "mdi:stop" : "mdi:close",
    enabled: u,
    pending: t.isPending(i),
    reason: c,
    run: () => {
      t.call(i, () => t.services.timerCancel({ id: e.id }), { until: l });
    }
  }, h = hs.includes(e.sound) ? e.sound : "off", b = {
    id: e.id,
    item: e,
    name: a,
    ringing: e.ringing,
    ringingText: e.ringing ? s("timers.ringing") : void 0,
    endsAt: e.endsAt,
    progressTotal: !e.ringing && e.durationS && e.endsAt !== null ? e.durationS : null,
    endsAtLabel: e.endsAt !== null ? s("timers.ends_at", { time: t.formatTime(e.endsAt) }) : void 0,
    sound: {
      value: h,
      icon: e.sound === "always" ? "mdi:volume-high" : e.sound === "unless_tv" ? "mdi:television-off" : "mdi:volume-off",
      label: s(`timers.sound_${h}`)
    },
    countdownOnBar: e.countdown ? { icon: "mdi:clock-digital", label: s("timers.countdown_on_bar") } : void 0,
    cancel: p
  };
  if (!e.ringing && e.durationS !== null) {
    const f = e.endsAt;
    b.extend = {
      key: r,
      label: s("timers.add_minute"),
      ariaLabel: s("timers.add_minute_label", { name: a }),
      icon: "mdi:plus",
      enabled: u,
      pending: t.isPending(r),
      reason: c,
      run: () => {
        t.call(r, () => t.services.timerExtend({ id: e.id }), {
          value: f,
          until: (v) => {
            const x = De(v.states[n]).find((j) => j.id === e.id);
            return !x || x.endsAt !== f;
          }
        });
      }
    };
  }
  return b;
}
function Al(t, e, n) {
  const { t: s } = t, a = dn(t), i = t.pendingValue(k.start), r = (u, c) => {
    if (t.isPending(k.start)) return Promise.resolve(!1);
    if (e.length >= Jn)
      return t.showError(s("timers.err_too_many", { max: Jn }), k.start), Promise.resolve(!1);
    const p = new Set(e.map((h) => h.id));
    return t.call(k.start, () => t.services.timerStart(c), {
      value: u,
      until: (h) => De(h.states[n]).some((b) => !p.has(b.id))
    });
  }, l = (u) => {
    if (!t.isPending(k.start)) {
      if (e.some((c) => c.name === "")) {
        t.showError(s("timers.err_unnamed_running"), k.start);
        return;
      }
      r(`quick:${u}`, { duration: { minutes: u }, sound: "unless_tv" });
    }
  };
  return {
    label: s("timers.start"),
    quick: ll.map((u) => ({
      // All starts share one pending key; the pending value ("quick:5") tells which button it was.
      key: k.start,
      minutes: u,
      label: s("timers.quick_min", { n: u }),
      ariaLabel: s("timers.quick_label", { n: u }),
      icon: "mdi:timer-play-outline",
      enabled: !t.barUnavailable,
      pending: i === `quick:${u}`,
      reason: J(t),
      run: () => l(u)
    })),
    form: Sl(t, a, e, r),
    errorKey: k.start
  };
}
function Sl(t, e, n, s) {
  const { t: a } = t, i = Ne(e.name), r = hl(e.name), l = (p) => {
    Object.assign(e, p), t.requestUpdate();
  }, u = async () => {
    if (t.isPending(k.start)) return !1;
    const p = Number(e.minutes);
    if (!Number.isInteger(p) || p < 1 || p > Tt)
      return t.showError(a("timers.err_minutes", { max: Tt }), k.start), !1;
    if (r.length)
      return t.showError(a("timers.err_name_chars", { chars: r.join(" ") }), k.start), !1;
    if (n.some((b) => b.name === i))
      return t.showError(i ? a("timers.err_name_taken", { name: i }) : a("timers.err_unnamed_running"), k.start), !1;
    const h = await s("custom", {
      duration: { minutes: p },
      name: e.name.trim() || void 0,
      sound: e.sound,
      show_time_left: e.showLeft
    });
    return h && l({ name: "", formOpen: !1 }), h;
  }, c = r.length ? a("timers.err_name_chars", { chars: r.join(" ") }) : void 0;
  return {
    open: e.formOpen,
    toggleLabel: a("timers.custom"),
    toggleAriaLabel: a("timers.custom_label"),
    toggleIcon: e.formOpen ? "mdi:close" : "mdi:tune-variant",
    toggle: () => l({ formOpen: !e.formOpen }),
    close: () => l({ formOpen: !1 }),
    closeLabel: a("timers.close_form"),
    name: {
      id: "timers-name",
      label: a("timers.name"),
      value: e.name,
      max: be,
      set: (p) => l({ name: p })
    },
    folded: i,
    badChars: r,
    nameHint: c ? { text: c, warn: !0 } : { text: i ? a("timers.name_preview", { text: i }) : a("timers.name_hint"), warn: !1 },
    minutes: {
      id: "timers-minutes",
      label: a("timers.minutes"),
      value: e.minutes,
      min: 1,
      max: Tt,
      set: (p) => {
        e.minutes = p;
      }
    },
    soundLabel: a("timers.sound"),
    sounds: hs.map((p) => ({
      value: p,
      label: a(`timers.sound_opt_${p}`),
      title: a(`timers.sound_${p}`),
      selected: e.sound === p,
      select: () => l({ sound: p })
    })),
    showLeft: {
      on: e.showLeft,
      label: a("timers.show_time_left"),
      icon: "mdi:clock-digital",
      toggle: () => l({ showLeft: !e.showLeft })
    },
    submit: {
      key: k.start,
      label: a("timers.start_button"),
      ariaLabel: a("timers.start_button"),
      icon: "mdi:play",
      enabled: !t.barUnavailable && r.length === 0,
      pending: t.pendingValue(k.start) === "custom",
      reason: J(t) ?? c,
      run: () => {
        u();
      }
    },
    submitForm: u
  };
}
function Fs(t, e) {
  const { t: n } = t, s = (e === "timer" ? t.entities.recentTimers : t.entities.recentMessages).filter((b) => t.isAvailable(b));
  if (!s.length) return;
  const a = dn(t), i = (b, f) => {
    const v = b.states[f];
    return !v || v.state === "unavailable" ? void 0 : String(v.attributes.friendly_name ?? f);
  }, r = (b) => t.isPending(k.forget + b) || t.isPending(k.recent + b), l = (b, f) => {
    const v = Date.now(), x = `${b}:${f}`;
    return (a.slotGuard[x] ?? 0) > v ? !1 : (a.slotGuard[x] = v + pl, !0);
  }, u = (b) => {
    if (r(b) || !l("forget", b)) return;
    const f = i(t.hass, b);
    t.call(k.forget + b, () => t.services.forgetRecent(b), {
      offline: !0,
      until: (v) => i(v, b) !== f
    });
  }, c = (b) => {
    const f = a.suppressClick;
    if (f && (a.suppressClick = void 0, f.id === b && Date.now() - f.at < dl) || r(b) || !l("restart", b)) return;
    const v = i(t.hass, b);
    t.call(k.recent + b, () => t.services.press(b), {
      until: (x) => i(x, b) !== v,
      timeoutMs: ul
    });
  }, p = () => {
    a.pressHandle !== void 0 && clearTimeout(a.pressHandle), a.pressHandle = void 0;
  }, h = (b) => {
    p(), a.pressHandle = setTimeout(() => {
      a.pressHandle = void 0, a.suppressClick = { id: b, at: Date.now() }, u(b);
    }, cl);
  };
  return {
    kind: e,
    title: n(e === "timer" ? "timers.recent_timers" : "timers.recent_messages"),
    hint: n("timers.recent_hint"),
    icon: e === "timer" ? "mdi:timer-refresh-outline" : "mdi:message-reply-text-outline",
    chips: s.map((b) => {
      const f = yl(t, e, String(t.stateOf(b)?.attributes.friendly_name ?? b)), v = r(b);
      return {
        id: b,
        label: f,
        busy: v,
        restart: {
          key: k.recent + b,
          label: f,
          ariaLabel: n("timers.restart_label", { label: f }),
          icon: e === "timer" ? "mdi:timer-refresh-outline" : "mdi:message-reply-text-outline",
          enabled: !t.barUnavailable,
          pending: v,
          reason: J(t),
          run: () => c(b)
        },
        forget: {
          key: k.forget + b,
          label: n("timers.forget_short"),
          ariaLabel: n("timers.forget", { label: f }),
          icon: "mdi:close",
          enabled: !0,
          pending: v,
          run: () => u(b)
        },
        press: {
          onPointerDown: (x) => {
            a.suppressClick = void 0, x.button === 0 && h(b);
          },
          onPointerEnd: p,
          onContextMenu: (x) => {
            x.preventDefault(), p(), u(b);
          }
        }
      };
    }),
    errorKeys: s.flatMap((b) => [k.recent + b, k.forget + b])
  };
}
function Tl(t, e) {
  const { t: n, entities: s } = t, a = t.isAvailable(e), i = at(t.stateOf(e)), r = async () => {
    if (!await t.confirm({
      title: n("timers.clear_all_title"),
      message: n("timers.clear_all_message"),
      confirmLabel: n("timers.clear_all"),
      destructive: !0
    })) return;
    const u = s.clear_messages;
    t.call(k.clearAll, () => u ? t.services.press(u) : t.services.displayCancel(), {
      until: (c) => at(c.states[e]).length === 0
    });
  };
  return {
    entity: e,
    title: n("timers.messages_title"),
    available: a,
    unavailableText: n("timers.messages_unavailable"),
    emptyText: n("timers.no_messages"),
    messages: i.map((l) => Ll(t, l, e)),
    clearAll: i.length ? {
      key: k.clearAll,
      label: n("timers.clear_all"),
      ariaLabel: n("timers.clear_all"),
      icon: "mdi:message-off-outline",
      enabled: !t.barUnavailable,
      pending: t.isPending(k.clearAll),
      reason: J(t),
      danger: !0,
      run: () => {
        r();
      }
    } : void 0,
    compose: a ? zl(t, e) : void 0,
    recent: Fs(t, "message")
  };
}
function Ll(t, e, n) {
  const { t: s } = t, a = k.clear + e.id, i = e.held ? { kind: "held", text: s("timers.msg_held") } : e.showing ? { kind: "showing", text: s("timers.msg_showing") } : { kind: "waiting", text: s("timers.msg_waiting") };
  let r;
  e.mode === "forever" ? r = { kind: "forever", text: s("timers.msg_forever") } : e.mode === "duration" && e.endsAt !== null ? r = { kind: "until", text: s("timers.msg_until", { time: t.formatTime(e.endsAt) }), endsAt: e.endsAt } : e.mode === "duration" && e.durationS !== null ? r = { kind: "held_for", text: s("timers.msg_held_for", { length: He(t, e.durationS / 60) }) } : e.mode === "passes" && e.passesLeft !== null ? r = { kind: "passes", text: s("timers.msg_passes", { count: e.passesLeft }) } : r = { kind: "none", text: "" };
  const l = e.text || e.id;
  return {
    id: e.id,
    item: e,
    label: l,
    name: e.name,
    showing: e.showing,
    status: i,
    icon: e.held ? "mdi:power-sleep" : e.showing ? "mdi:message-text" : "mdi:message-text-clock-outline",
    length: r,
    whenOnText: e.whenOn && !e.held ? s("timers.msg_when_on") : void 0,
    clear: {
      key: a,
      label: s("timers.clear_short"),
      ariaLabel: s("timers.clear_message", { text: l }),
      icon: "mdi:close",
      enabled: !t.barUnavailable,
      pending: t.isPending(a),
      reason: J(t),
      run: () => {
        t.call(a, () => t.services.displayCancel(e.id), {
          until: (u) => !at(u.states[n]).some((c) => c.id === e.id)
        });
      }
    }
  };
}
function zl(t, e) {
  const { t: n } = t, s = dn(t), a = s.text.trim(), i = Ne(a), r = hi(a), l = i.length > be, u = t.isPending(k.send), c = !!a && !r.length && !l && !t.barUnavailable, p = (w) => {
    Object.assign(s, w), t.requestUpdate();
  }, h = async () => {
    if (!c || t.isPending(k.send)) return !1;
    const w = wl({ ...s, whenOn: s.whenOn && !s.whenOnUnsupported }), $ = await t.call(k.send, () => t.services.displayMessage(w), {
      until: (A) => at(A.states[e]).some((m) => m.text === i),
      onError: (A) => {
        if (vs(A).translationKey === "display_when_on_unsupported")
          return s.whenOnUnsupported = !0, s.whenOn = !1, n("timers.when_on_unsupported");
      }
    });
    return $ && p({ text: "" }), $;
  }, b = n("timers.text_placeholder"), f = r.length ? n("timers.msg_bad_chars", { chars: r.join(" ") }) : void 0, v = f ?? (l ? n("timers.msg_too_long", { n: i.length, max: be }) : void 0), x = Lt.includes(s.durationMin) ? [...Lt] : [...Lt, s.durationMin].sort((w, $) => w - $), j = !s.whenOnUnsupported;
  return {
    title: n("timers.compose"),
    text: {
      id: "timers-text",
      label: n("timers.text"),
      value: s.text,
      placeholder: b,
      max: be,
      set: (w) => p({ text: w })
    },
    folded: i,
    preview: i || Ne(b),
    previewEmpty: !i,
    previewLabel: n("timers.preview_label"),
    counter: {
      id: "timers-text-counter",
      text: n("timers.counter", { n: i.length, max: be }),
      warn: l
    },
    badChars: r,
    tooLong: l,
    invalid: r.length > 0 || l,
    warning: v,
    liveStatus: f ?? (l ? n("timers.msg_too_long_live", { max: be }) : ""),
    modeLabel: n("timers.mode"),
    mode: s.mode,
    modes: xl.map((w) => ({
      value: w,
      label: n(`timers.mode_${w}`),
      title: n(`timers.mode_${w}`),
      selected: s.mode === w,
      select: () => p({ mode: w })
    })),
    repeat: {
      value: s.repeat,
      label: n("timers.repeat_times", { count: s.repeat }),
      less: {
        key: "timers.repeat_less",
        label: n("timers.repeat_less"),
        ariaLabel: n("timers.repeat_less"),
        icon: "mdi:minus",
        enabled: s.repeat > Ze,
        pending: !1,
        reason: s.repeat > Ze ? void 0 : n("timers.reason_repeat_min"),
        run: () => p({ repeat: Math.max(Ze, s.repeat - 1) })
      },
      more: {
        key: "timers.repeat_more",
        label: n("timers.repeat_more"),
        ariaLabel: n("timers.repeat_more"),
        icon: "mdi:plus",
        enabled: s.repeat < ze,
        pending: !1,
        reason: s.repeat < ze ? void 0 : n("timers.reason_repeat_max", { max: ze }),
        run: () => p({ repeat: Math.min(ze, s.repeat + 1) })
      }
    },
    duration: {
      id: "timers-duration",
      label: n("timers.duration"),
      options: x.map((w) => ({
        value: w,
        label: He(t, w),
        title: He(t, w),
        selected: w === s.durationMin,
        select: () => p({ durationMin: w })
      })),
      set: (w) => p({ durationMin: w })
    },
    clearOnKey: {
      on: s.clearOnKey,
      label: n("timers.clear_on_key"),
      icon: "mdi:remote",
      toggle: () => p({ clearOnKey: !s.clearOnKey })
    },
    whenOn: j ? {
      on: s.whenOn,
      label: n("timers.when_on"),
      icon: "mdi:power",
      hint: n("timers.when_on_hint"),
      toggle: () => p({ whenOn: !s.whenOn })
    } : void 0,
    whenOnHint: s.whenOn && j ? n("timers.when_on_hint") : void 0,
    send: {
      key: k.send,
      label: n("timers.send"),
      ariaLabel: n("timers.send"),
      icon: "mdi:send",
      enabled: c,
      pending: u,
      reason: c ? void 0 : J(t) ?? v ?? (a ? void 0 : n("timers.reason_no_text")),
      run: () => {
        h();
      }
    },
    sendForm: h,
    errorKey: k.send
  };
}
function Ml(t, e) {
  const { t: n, entities: s } = t, a = t.stateOf(e), i = a?.state === "on" || a?.state === "off", r = a?.state === "on", l = t.pendingValue(k.clock), u = s.display_clock_when, c = t.stateOf(u), p = t.pendingValue(k.clockWhen), h = i && !t.barUnavailable, b = t.isAvailable(u) && !t.barUnavailable, f = b ? void 0 : J(t) ?? n("timers.reason_clock_when_unavailable");
  return {
    entity: e,
    title: n("timers.clock_title"),
    toggle: {
      key: k.clock,
      label: n("timers.clock"),
      ariaLabel: n("timers.clock"),
      icon: "mdi:clock-digital",
      on: l ?? r,
      enabled: h,
      pending: t.isPending(k.clock),
      reason: h ? void 0 : J(t) ?? n("timers.reason_clock_unknown"),
      run: () => {
        !h || t.isPending(k.clock) || t.call(k.clock, () => t.services.setSwitch(e, !r), {
          value: !r,
          until: (v) => v.states[e]?.state === (r ? "off" : "on")
        });
      }
    },
    when: u && c ? {
      label: n("timers.clock_when"),
      options: Qt(c, ["standby", "always"]).map((v) => ({
        value: v,
        label: n(`timers.clock_${v}`),
        title: n(`timers.clock_${v}`),
        /** Shown as chosen (the pending value wins). */
        selected: (p ?? c.state) === v,
        /** aria-checked: the bar's actual state. */
        checked: c.state === v,
        pending: p === v,
        enabled: b,
        reason: f,
        select: () => {
          b && (v === c.state && p === void 0 || t.call(k.clockWhen, () => t.services.selectOption(u, v), {
            value: v,
            until: (x) => x.states[u]?.state === v
          }));
        }
      }))
    } : void 0
  };
}
const Wn = (t, e, n) => {
  const s = /* @__PURE__ */ new Map();
  for (let a = e; a <= n; a++) s.set(t[a], a);
  return s;
}, Q = pt(class extends mt {
  constructor(t) {
    if (super(t), t.type !== Z.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(t, e, n) {
    let s;
    n === void 0 ? n = e : e !== void 0 && (s = e);
    const a = [], i = [];
    let r = 0;
    for (const l of t) a[r] = s ? s(l, r) : r, i[r] = n(l, r), r++;
    return { values: i, keys: a };
  }
  render(t, e, n) {
    return this.dt(t, e, n).values;
  }
  update(t, [e, n, s]) {
    const a = Or(t), { values: i, keys: r } = this.dt(e, n, s);
    if (!Array.isArray(a)) return this.ut = r, i;
    const l = this.ut ??= [], u = [];
    let c, p, h = 0, b = a.length - 1, f = 0, v = i.length - 1;
    for (; h <= b && f <= v; ) if (a[h] === null) h++;
    else if (a[b] === null) b--;
    else if (l[h] === r[f]) u[f] = ie(a[h], i[f]), h++, f++;
    else if (l[b] === r[v]) u[v] = ie(a[b], i[v]), b--, v--;
    else if (l[h] === r[v]) u[v] = ie(a[h], i[v]), Se(t, u[v + 1], a[h]), h++, v--;
    else if (l[b] === r[f]) u[f] = ie(a[b], i[f]), Se(t, a[h], a[b]), b--, f++;
    else if (c === void 0 && (c = Wn(r, f, v), p = Wn(l, h, b)), c.has(l[h])) if (c.has(l[b])) {
      const x = p.get(r[f]), j = x !== void 0 ? a[x] : null;
      if (j === null) {
        const w = Se(t, a[h]);
        ie(w, i[f]), u[f] = w;
      } else u[f] = ie(j, i[f]), Se(t, a[h], j), a[x] = null;
      f++;
    } else jt(a[b]), b--;
    else jt(a[h]), h++;
    for (; f <= v; ) {
      const x = Se(t, u[v + 1]);
      ie(x, i[f]), u[f++] = x;
    }
    for (; h <= b; ) {
      const x = a[h++];
      x !== null && jt(x);
    }
    return this.ut = r, sn(t, u), q;
  }
});
function El(t, e) {
  return o`
    <div class="timers">
      ${e.timers ? Ol(t, e.timers) : d} ${e.messages ? Rl(t, e.messages) : d}
      ${e.clock ? Ul(e.clock) : d}
    </div>
  `;
}
const N = (t) => t ? "pending" : "";
function Ol(t, e) {
  const { timers: n, stopAll: s } = e;
  return o`
    <div class="section timers-list">
      <div class="section-title">
        <span class="title-count">${e.title}${n.length ? o`<span class="badge">${n.length}</span>` : d}</span>
        ${s ? o`<button class="btn small ghost ${N(s.pending)}" ?disabled=${!s.enabled} @click=${s.run}>
              ${s.label}
            </button>` : d}
      </div>
      ${e.available ? n.length ? o`<div class="list">${Q(n, (a) => a.id, Bl)}</div>` : o`<div class="hint">${e.emptyText}</div>` : o`<div class="hint">${e.unavailableText}</div>`}
      ${e.start ? Cl(t, e.start) : d} ${e.recent ? Ks(t, e.recent) : d}
    </div>
  `;
}
function Bl(t) {
  const { cancel: e, extend: n } = t;
  return t.ringing ? o`
      <div class="list-item timer ringing" role="alert">
        <ha-icon class="t-icon bell" .icon=${"mdi:bell-ring"}></ha-icon>
        <div class="grow">
          <div class="t-name">${t.name}</div>
          <div class="t-meta">${t.ringingText}</div>
        </div>
        <button
          class="btn danger filled stop ${N(e.pending)}"
          ?disabled=${!e.enabled}
          aria-label=${e.ariaLabel}
          @click=${e.run}
        >
          <ha-icon .icon=${e.icon}></ha-icon>${e.label}
        </button>
      </div>
    ` : o`
    <div class="list-item timer">
      <ha-icon class="t-icon" .icon=${"mdi:timer-outline"}></ha-icon>
      <div class="grow">
        <div class="t-head">
          <span class="t-name">${t.name}</span>
          <jbl-bar-countdown class="t-left" .kind=${"text"} .endsAt=${t.endsAt}></jbl-bar-countdown>
        </div>
        ${t.progressTotal !== null ? o`<jbl-bar-countdown class="t-progress" .kind=${"progress"} .total=${t.progressTotal} .endsAt=${t.endsAt}
              aria-label=${t.name}></jbl-bar-countdown>` : d}
        <div class="t-meta">
          ${t.endsAtLabel !== void 0 ? o`<span>${t.endsAtLabel}</span>` : d}
          <ha-icon class="meta-icon" .icon=${t.sound.icon} title=${t.sound.label} aria-label=${t.sound.label}></ha-icon>
          ${t.countdownOnBar ? o`<ha-icon
                class="meta-icon"
                .icon=${t.countdownOnBar.icon}
                title=${t.countdownOnBar.label}
                aria-label=${t.countdownOnBar.label}
              ></ha-icon>` : d}
        </div>
      </div>
      ${n ? o`<button
            class="btn small extend ${N(n.pending)}"
            ?disabled=${!n.enabled}
            aria-label=${n.ariaLabel}
            title=${n.ariaLabel}
            @click=${n.run}
          >
            ${n.label}
          </button>` : d}
      <button
        class="icon-btn plain cancel ${N(e.pending)}"
        ?disabled=${!e.enabled}
        aria-label=${e.ariaLabel}
        title=${e.ariaLabel}
        @click=${e.run}
      >
        <ha-icon .icon=${e.icon}></ha-icon>
      </button>
    </div>
  `;
}
function Cl(t, e) {
  const { form: n } = e;
  return o`
    <div class="start">
      <div class="row quick" role="group" aria-label=${e.label}>
        ${e.quick.map(
    (s) => o`<button
            class="btn quick-btn ${N(s.pending)}"
            ?disabled=${!s.enabled}
            aria-label=${s.ariaLabel}
            @click=${s.run}
          >
            ${s.label}
          </button>`
  )}
        <button class="btn quick-btn custom ${n.open ? "primary" : ""}" aria-expanded=${String(n.open)} @click=${n.toggle}>
          ${n.toggleLabel}
        </button>
      </div>
      ${n.open ? Pl(n) : d} ${t.renderError(e.errorKey)}
    </div>
  `;
}
function Pl(t) {
  const { name: e, minutes: n, submit: s } = t;
  return o`
    <form
      class="timer-form form"
      novalidate
      @submit=${(a) => {
    a.preventDefault(), t.submitForm();
  }}
    >
      <div class="field">
        <label for=${e.id}>${e.label}</label>
        <input
          id=${e.id}
          type="text"
          maxlength=${e.max}
          autocomplete="off"
          .value=${B(e.value)}
          @input=${(a) => e.set(a.target.value)}
        />
        <div class="hint ${t.nameHint.warn ? "warn-text" : ""}">${t.nameHint.text}</div>
      </div>
      <div class="form-row">
        <div class="field minutes">
          <label for=${n.id}>${n.label}</label>
          <input
            id=${n.id}
            type="number"
            inputmode="numeric"
            min=${n.min}
            max=${n.max}
            step="1"
            .value=${B(n.value)}
            @input=${(a) => n.set(a.target.value)}
          />
        </div>
        <div class="field grow">
          <label id="timers-sound-label">${t.soundLabel}</label>
          <div class="seg" role="radiogroup" aria-labelledby="timers-sound-label">
            ${t.sounds.map(
    (a) => o`<button
                type="button"
                role="radio"
                aria-checked=${String(a.selected)}
                class=${a.selected ? "active" : ""}
                title=${a.title}
                @click=${a.select}
              >
                ${a.label}
              </button>`
  )}
          </div>
        </div>
      </div>
      <div class="chips">
        <button
          type="button"
          class="chip ${t.showLeft.on ? "on" : ""}"
          role="switch"
          aria-checked=${String(t.showLeft.on)}
          @click=${t.showLeft.toggle}
        >
          <ha-icon .icon=${t.showLeft.icon}></ha-icon><span>${t.showLeft.label}</span>
          <span class="switch-knob" aria-hidden="true"></span>
        </button>
      </div>
      <div class="row actions">
        <button type="button" class="btn ghost" @click=${t.close}>
          ${t.closeLabel}
        </button>
        <button type="submit" class="btn primary ${N(s.pending)}" ?disabled=${!s.enabled}>
          <ha-icon .icon=${s.icon}></ha-icon>${s.label}
        </button>
      </div>
    </form>
  `;
}
function Ks(t, e) {
  return o`
    <div class="recent recent-${e.kind}s">
      <div class="sub-title">${e.title}</div>
      <div class="chips">
        ${Q(
    e.chips,
    (n) => n.id,
    (n) => o`<span class="recent-chip ${N(n.busy)}">
            <button
              class="chip restart"
              ?disabled=${!n.restart.enabled}
              aria-busy=${n.busy ? "true" : "false"}
              title=${n.restart.ariaLabel}
              aria-label=${n.restart.ariaLabel}
              @click=${n.restart.run}
              @pointerdown=${n.press.onPointerDown}
              @pointerup=${n.press.onPointerEnd}
              @pointerleave=${n.press.onPointerEnd}
              @pointercancel=${n.press.onPointerEnd}
              @contextmenu=${n.press.onContextMenu}
            >
              <ha-icon .icon=${n.restart.icon}></ha-icon><span>${n.label}</span>
            </button>
            <button
              class="forget"
              aria-busy=${n.busy ? "true" : "false"}
              title=${n.forget.ariaLabel}
              aria-label=${n.forget.ariaLabel}
              @click=${n.forget.run}
            >
              <ha-icon .icon=${n.forget.icon}></ha-icon>
            </button>
          </span>`
  )}
      </div>
      ${t.renderError(e.errorKeys)}
      <div class="hint">${e.hint}</div>
    </div>
  `;
}
function Rl(t, e) {
  const { messages: n, clearAll: s } = e;
  return o`
    <div class="section messages">
      <div class="section-title">
        <span class="title-count">${e.title}${n.length ? o`<span class="badge">${n.length}</span>` : d}</span>
        ${s ? o`<button
              class="btn small ghost clear-all ${N(s.pending)}"
              ?disabled=${!s.enabled}
              @click=${s.run}
            >
              ${s.label}
            </button>` : d}
      </div>
      ${e.available ? n.length ? o`<div class="list">${Q(n, (a) => a.id, ql)}</div>` : o`<div class="hint">${e.emptyText}</div>` : o`<div class="hint">${e.unavailableText}</div>`}
      ${e.compose ? Nl(t, e.compose) : d} ${e.recent ? Ks(t, e.recent) : d}
    </div>
  `;
}
function ql(t) {
  const { clear: e, length: n } = t, s = n.kind === "until" ? o`${n.text} ·
          <jbl-bar-countdown class="m-left" .kind=${"text"} .endsAt=${n.endsAt}></jbl-bar-countdown>` : n.text;
  return o`
    <div class="list-item message ${t.showing ? "showing" : ""}">
      <ha-icon class="t-icon" .icon=${t.icon}></ha-icon>
      <div class="grow">
        <div class="m-head">
          <span class="m-text">${t.label}</span>
          ${t.name ? o`<span class="m-id muted">(${t.name})</span>` : d}
        </div>
        <div class="t-meta">
          <span class="badge ${t.status.kind === "showing" ? "info" : ""}">${t.status.text}</span>
          ${s ? o`<span class="m-length">${s}</span>` : d}
          ${t.whenOnText ? o`<span>· ${t.whenOnText}</span>` : d}
        </div>
      </div>
      <button
        class="icon-btn plain clear ${N(e.pending)}"
        ?disabled=${!e.enabled}
        aria-label=${e.ariaLabel}
        title=${e.ariaLabel}
        @click=${e.run}
      >
        <ha-icon .icon=${e.icon}></ha-icon>
      </button>
    </div>
  `;
}
function Nl(t, e) {
  const { text: n, counter: s, repeat: a, duration: i, clearOnKey: r, whenOn: l, send: u } = e;
  return o`
    <form
      class="compose form"
      novalidate
      @submit=${(c) => {
    c.preventDefault(), e.sendForm();
  }}
    >
      <div class="sub-title">${e.title}</div>
      <div class="field">
        <div class="label-row">
          <label for=${n.id}>${n.label}</label>
          <span id=${s.id} class="counter ${s.warn ? "warn-text" : ""}">${s.text}</span>
        </div>
        <input
          id=${n.id}
          type="text"
          maxlength=${n.max}
          autocomplete="off"
          placeholder=${n.placeholder}
          aria-describedby=${s.id}
          aria-invalid=${e.invalid ? "true" : "false"}
          .value=${B(n.value)}
          @input=${(c) => n.set(c.target.value)}
        />
      </div>
      <div class="lcd ${e.previewEmpty ? "empty" : ""}" role="img" aria-label=${e.previewLabel} title=${e.previewLabel}>${e.preview}</div>
      ${e.warning ? o`<div class="hint warn-text">${e.warning}</div>` : d}
      <div class="sr-only" role="status">
        ${e.liveStatus}
      </div>
      <div class="seg mode" role="radiogroup" aria-label=${e.modeLabel}>
        ${e.modes.map(
    (c) => o`<button
            type="button"
            role="radio"
            aria-checked=${String(c.selected)}
            class=${c.selected ? "active" : ""}
            title=${c.title}
            @click=${c.select}
          >
            ${c.label}
          </button>`
  )}
      </div>
      ${e.mode === "repeat" ? o`<div class="row mode-detail">
            <div class="stepper">
              <button type="button" ?disabled=${!a.less.enabled} aria-label=${a.less.ariaLabel} title=${a.less.reason ?? a.less.ariaLabel} @click=${a.less.run}>
                <ha-icon .icon=${a.less.icon}></ha-icon>
              </button>
              <span class="stepper-value repeat-value">${a.label}</span>
              <button type="button" ?disabled=${!a.more.enabled} aria-label=${a.more.ariaLabel} title=${a.more.reason ?? a.more.ariaLabel} @click=${a.more.run}>
                <ha-icon .icon=${a.more.icon}></ha-icon>
              </button>
            </div>
          </div>` : e.mode === "duration" ? o`<div class="row mode-detail">
              <label class="muted" for=${i.id}>${i.label}</label>
              <select id=${i.id} class="select" @change=${(c) => i.set(Number(c.target.value))}>
                ${i.options.map((c) => o`<option value=${c.value} ?selected=${c.selected}>${c.label}</option>`)}
              </select>
            </div>` : d}
      <div class="chips">
        <button
          type="button"
          class="chip ${r.on ? "on" : ""}"
          role="switch"
          aria-checked=${String(r.on)}
          @click=${r.toggle}
        >
          <ha-icon .icon=${r.icon}></ha-icon><span>${r.label}</span>
          <span class="switch-knob" aria-hidden="true"></span>
        </button>
        ${l ? o`<button
              type="button"
              class="chip when-on ${l.on ? "on" : ""}"
              role="switch"
              aria-checked=${String(l.on)}
              title=${l.hint ?? ""}
              @click=${l.toggle}
            >
              <ha-icon .icon=${l.icon}></ha-icon><span>${l.label}</span>
              <span class="switch-knob" aria-hidden="true"></span>
            </button>` : d}
      </div>
      ${e.whenOnHint ? o`<div class="hint">${e.whenOnHint}</div>` : d} ${t.renderError(e.errorKey)}
      <div class="row actions">
        <button
          type="submit"
          class="btn primary send ${N(u.pending)}"
          ?disabled=${!u.enabled}
          aria-busy=${u.pending ? "true" : "false"}
        >
          <ha-icon .icon=${u.icon}></ha-icon>${u.label}
        </button>
      </div>
    </form>
  `;
}
function Ul(t) {
  const { toggle: e, when: n } = t;
  return o`
    <div class="section clock">
      <div class="section-title">${t.title}</div>
      <div class="chips">
        <button
          class="chip clock-switch ${e.on ? "on" : ""} ${N(e.pending)}"
          role="switch"
          aria-checked=${String(e.on)}
          ?disabled=${!e.enabled}
          title=${e.reason ?? d}
          @click=${e.run}
        >
          <ha-icon .icon=${e.icon}></ha-icon><span>${e.label}</span>
          <span class="switch-knob" aria-hidden="true"></span>
        </button>
      </div>
      ${n ? o`<div class="clock-when">
            <span class="muted" id="timers-clock-when">${n.label}</span>
            <div class="seg" role="radiogroup" aria-labelledby="timers-clock-when">
              ${n.options.map(
    (s) => o`<button
                  role="radio"
                  aria-checked=${String(s.checked)}
                  class="${s.selected ? "active" : ""} ${N(s.pending)}"
                  ?disabled=${!s.enabled}
                  title=${s.reason ?? s.title}
                  @click=${s.select}
                >
                  ${s.label}
                </button>`
  )}
            </div>
          </div>` : d}
    </div>
  `;
}
const Dl = O`
  .timers .title-count {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .timers .sub-title {
    font-size: 0.8rem;
    color: var(--jbl-muted);
    font-weight: 500;
  }
  .timers .t-icon {
    color: var(--jbl-muted);
    flex: none;
  }
  .timers .t-head,
  .timers .m-head {
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
  }
  .timers .t-name,
  .timers .m-text {
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
    flex: 1 1 auto;
  }
  .timers .m-id {
    flex: none;
    font-size: 0.8rem;
  }
  .timers .t-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 6px;
    font-size: 0.8rem;
    color: var(--jbl-muted);
    margin-top: 2px;
  }
  .timers .meta-icon {
    --mdc-icon-size: 14px;
  }
  jbl-bar-countdown.t-left {
    flex: none;
    font-size: 1.15rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  jbl-bar-countdown.m-left {
    font-variant-numeric: tabular-nums;
  }
  jbl-bar-countdown.t-progress {
    display: block;
    height: 4px;
    margin-top: 4px;
    border-radius: 2px;
    background: rgba(var(--jbl-accent-rgb), 0.15);
    overflow: hidden;
  }
  jbl-bar-countdown.t-progress > .fill {
    display: block;
    height: 100%;
    border-radius: 2px;
    background: var(--jbl-accent);
    transition: width 1s linear;
  }
  .timers .timer.ringing {
    background: rgba(var(--jbl-accent-rgb), 0.14);
    box-shadow: inset 0 0 0 1px var(--jbl-accent);
  }
  .timers .timer.ringing .t-icon,
  .timers .timer.ringing .t-meta {
    color: var(--jbl-accent-text);
    font-weight: 500;
  }
  .timers .bell {
    animation: jbl-ring 1.2s ease-in-out infinite;
    transform-origin: 50% 10%;
  }
  @keyframes jbl-ring {
    0%,
    60%,
    100% {
      transform: rotate(0);
    }
    10%,
    30%,
    50% {
      transform: rotate(14deg);
    }
    20%,
    40% {
      transform: rotate(-14deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .timers .bell {
      animation: none;
    }
  }
  .timers .btn ha-icon {
    --mdc-icon-size: 18px;
  }
  .timers .extend,
  .timers .stop {
    flex: none;
    white-space: nowrap;
  }
  .timers .start {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 4px;
  }
  .timers .quick {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 6px;
  }
  .timers .quick-btn {
    padding: 7px 4px;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .timers .form {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .timers .timer-form {
    padding: 10px;
    border: 1px solid var(--jbl-border);
    border-radius: var(--jbl-radius-sm);
  }
  .timers .form-row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    align-items: flex-end;
  }
  .timers .form-row .minutes {
    width: 84px;
    flex: none;
  }
  .timers .form-row .grow {
    flex: 1 1 180px;
  }
  .timers .field input[type="text"],
  .timers .field input[type="number"] {
    width: 100%;
  }
  .timers .actions {
    justify-content: flex-end;
  }
  .timers .label-row {
    display: flex;
    justify-content: space-between;
    gap: 8px;
  }
  .timers .label-row > label,
  .timers .counter {
    font-size: 0.8rem;
    color: var(--jbl-muted);
  }
  .timers .counter {
    font-variant-numeric: tabular-nums;
  }
  .timers .counter.warn-text {
    color: var(--jbl-text);
  }
  .timers .compose {
    margin-top: 4px;
  }
  .timers .lcd {
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    letter-spacing: 0.08em;
    background: #111;
    color: #ff8a50;
    border-radius: var(--jbl-radius-sm);
    padding: 8px 10px;
    min-height: 1.3em;
    white-space: pre;
    overflow-x: auto;
    text-shadow: 0 0 6px rgba(255, 120, 60, 0.45);
  }
  .timers .lcd.empty {
    opacity: 0.4;
  }
  .timers .mode-detail {
    justify-content: flex-start;
  }
  .timers .repeat-value {
    min-width: 84px;
  }
  .timers .recent {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 4px;
  }
  .timers .recent-chip {
    display: inline-flex;
    align-items: center;
    max-width: 100%;
    border: 1px solid var(--jbl-border);
    border-radius: 999px;
    background: var(--jbl-card-bg);
    box-sizing: border-box;
  }
  .timers .recent-chip .chip {
    border: 0;
    background: transparent;
    min-width: 0;
    padding-right: 4px;
    -webkit-touch-callout: none;
    user-select: none;
  }
  .timers .recent-chip .forget {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 28px;
    height: 28px;
    margin-right: 3px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--jbl-muted);
    cursor: pointer;
  }
  .timers .recent-chip .forget:hover {
    background: var(--jbl-surface);
  }
  .timers .recent-chip .forget ha-icon {
    --mdc-icon-size: 16px;
  }
  .timers .clock-when {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 0.85rem;
  }
  @container (max-width: 340px) {
    .timers .t-icon {
      display: none;
    }
    .timers .quick {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    .timers .quick .custom {
      grid-column: 1 / -1;
    }
  }
`, Hl = ["timers", "messages", "clock"], Il = { timers: "mdi:timer-outline", messages: "mdi:message-text-outline", clock: "mdi:clock-outline" }, zt = (t) => `timers-compact-tab-${t}`, Qn = (t) => `timers-compact-panel-${t}`, $e = (t, e, n) => t.t(`timers_compact.${e}`, n);
function Vl(t, e) {
  const n = Hl.filter((c) => e[c] !== void 0);
  if (!n.length) return o`<div class="timers-compact"></div>`;
  const s = t.local("timers_compact", () => ({ tab: "timers" })), a = n.includes(s.tab) ? s.tab : n[0], i = Fl(t, e, a);
  if (n.length === 1) return o`<div class="timers-compact single">${i}</div>`;
  const r = (c) => {
    s.tab !== c && (s.tab = c, t.requestUpdate());
  }, l = (c) => {
    const p = n.indexOf(a), h = n.length, b = c.key === "ArrowRight" || c.key === "ArrowDown" ? (p + 1) % h : c.key === "ArrowLeft" || c.key === "ArrowUp" ? (p - 1 + h) % h : c.key === "Home" ? 0 : c.key === "End" ? h - 1 : -1;
    b < 0 || (c.preventDefault(), c.currentTarget.querySelector(`#${zt(n[b])}`)?.focus(), r(n[b]));
  }, u = a !== "timers" ? e.timers?.timers.filter((c) => c.ringing) ?? [] : [];
  return o`
    <div class="timers-compact">
      <div class="seg tc-tabs" role="tablist" aria-label=${$e(t, "tabs_label")} @keydown=${l}>
        ${n.map((c) => {
    const p = c === a;
    return o`<button
            id=${zt(c)}
            type="button"
            role="tab"
            class=${p ? "active" : ""}
            aria-selected=${String(p)}
            aria-controls=${Qn(c)}
            tabindex=${p ? "0" : "-1"}
            @click=${() => r(c)}
          >
            <ha-icon class="tc-tab-icon" .icon=${Il[c]} aria-hidden="true"></ha-icon
            ><span class="tc-tab-label">${$e(t, `tab_${c}`)}</span>${Gl(t, e, c)}
          </button>`;
  })}
      </div>
      ${u.length ? o`<div class="tc-list tc-alarms">${Q(u, (c) => c.id, Qs)}</div>` : d}
      <div id=${Qn(a)} class="tc-tabpanel" role="tabpanel" aria-labelledby=${zt(a)}>${i}</div>
    </div>
  `;
}
function Gl(t, e, n) {
  if (n === "timers" && e.timers?.timers.length) {
    const s = e.timers.timers.some((a) => a.ringing);
    return o`<span class="tc-count ${s ? "alarm" : ""}"
      >${s ? o`<ha-icon .icon=${"mdi:bell-ring"} aria-hidden="true"></ha-icon>` : d}${e.timers.timers.length}</span
    >${s ? o`<span class="sr-only">, ${$e(t, "ringing_now")}</span>` : d}`;
  }
  return n === "messages" && e.messages?.messages.length ? o`<span class="tc-count">${e.messages.messages.length}</span>` : d;
}
function Fl(t, e, n) {
  return n === "timers" && e.timers ? Kl(t, e.timers) : n === "messages" && e.messages ? Ql(t, e.messages) : Zl(t, e.clock);
}
const W = (t) => t ? "pending" : "", Ke = (t) => t.pending ? o`<span class="spinner" aria-hidden="true"></span>` : o`<ha-icon .icon=${t.icon}></ha-icon>`, un = (t) => t ? o`<span class="spinner tc-spin" aria-hidden="true"></span>` : d;
function ht(t, e = []) {
  const n = [];
  for (const s of t)
    !s || s.enabled || !s.reason || n.includes(s.reason) || e.includes(s.reason) || n.push(s.reason);
  return n;
}
const ft = (t) => t.length ? o`${t.map((e) => o`<div class="hint tc-reason">${e}</div>`)}` : d;
function Js(t, e, n) {
  return o`<div class="tc-tools">
    <span class="tc-cap tc-count-cap">${$e(t, "list_count", { count: n })}</span>
    <button
      type="button"
      class="tc-tool ${e.danger ? "danger" : ""} ${W(e.pending)}"
      ?disabled=${!e.enabled}
      aria-busy=${e.pending ? "true" : "false"}
      aria-label=${e.ariaLabel}
      @click=${e.run}
    >
      ${Ke(e)}<span>${e.label}</span>
    </button>
  </div>`;
}
function Ws(t, e) {
  return o`<button
    type="button"
    class="tc-x ${e} ${W(t.pending)}"
    ?disabled=${!t.enabled}
    aria-busy=${t.pending ? "true" : "false"}
    aria-label=${t.ariaLabel}
    title=${t.ariaLabel}
    @click=${t.run}
  >
    ${Ke(t)}
  </button>`;
}
function Dt(t, e = "") {
  return o`<button
    type="button"
    class="chip tc-switch ${e} ${t.on ? "on" : ""}"
    role="switch"
    aria-checked=${String(t.on)}
    title=${t.hint ?? t.label}
    @click=${t.toggle}
  >
    <ha-icon .icon=${t.icon}></ha-icon><span>${t.label}</span><span class="switch-knob" aria-hidden="true"></span>
  </button>`;
}
function Kl(t, e) {
  const { timers: n, stopAll: s, start: a, recent: i } = e, r = a?.form, l = ht(
    [
      s,
      ...n.flatMap((u) => [u.cancel, u.extend]),
      ...a?.quick ?? [],
      r?.open ? r.submit : void 0,
      ...i?.chips.map((u) => u.restart) ?? []
    ],
    // The name warning under the form already says why Start is disabled.
    [r?.nameHint.warn ? r.nameHint.text : void 0]
  );
  return o`
    <div class="tc-panel tc-timers">
      ${s ? Js(t, s, n.length) : d} ${ft(l)}
      ${e.available ? n.length ? o`<div class="tc-list">${Q(n, (u) => u.id, Qs)}</div>` : o`<div class="hint tc-empty">${e.emptyText}</div>` : o`<div class="hint tc-empty">${e.unavailableText}</div>`}
      ${a ? Jl(t, a) : d} ${i ? Ys(t, i) : d}
    </div>
  `;
}
function Qs(t) {
  const { cancel: e, extend: n } = t;
  return t.ringing ? o`
      <div class="tc-row tc-timer ringing" role="alert">
        <ha-icon class="tc-bell" .icon=${"mdi:bell-ring"} aria-hidden="true"></ha-icon>
        <span class="tc-name">${t.name}</span>
        <span class="tc-ring-text">${t.ringingText}</span>
        <button
          type="button"
          class="btn danger filled small tc-stop ${W(e.pending)}"
          ?disabled=${!e.enabled}
          aria-busy=${e.pending ? "true" : "false"}
          aria-label=${e.ariaLabel}
          @click=${e.run}
        >
          ${Ke(e)}${e.label}
        </button>
      </div>
    ` : o`
    <div class="tc-row tc-timer">
      <span class="tc-name">${t.name}</span>
      <span class="tc-meta" aria-hidden="true">
        <ha-icon .icon=${t.sound.icon} title=${t.sound.label}></ha-icon>
        ${t.countdownOnBar ? o`<ha-icon .icon=${t.countdownOnBar.icon} title=${t.countdownOnBar.label}></ha-icon>` : d}
      </span>
      <span class="sr-only">${t.sound.label}${t.countdownOnBar ? o`, ${t.countdownOnBar.label}` : d}</span>
      ${t.endsAtLabel !== void 0 ? o`<span class="tc-ends">${t.endsAtLabel}</span>` : d}
      <jbl-bar-countdown class="tc-left" .kind=${"text"} .endsAt=${t.endsAt}></jbl-bar-countdown>
      ${n ? o`<button
            type="button"
            class="tc-extend ${W(n.pending)}"
            ?disabled=${!n.enabled}
            aria-busy=${n.pending ? "true" : "false"}
            aria-label=${n.ariaLabel}
            title=${n.ariaLabel}
            @click=${n.run}
          >
            ${un(n.pending)}${n.label}
          </button>` : d}
      ${Ws(e, "tc-cancel")}
      ${t.progressTotal !== null ? o`<jbl-bar-countdown
            class="tc-progress"
            .kind=${"progress"}
            .total=${t.progressTotal}
            .endsAt=${t.endsAt}
            aria-label=${t.name}
          ></jbl-bar-countdown>` : d}
    </div>
  `;
}
function Jl(t, e) {
  const { form: n } = e;
  return o`
    <div class="tc-start">
      <div class="tc-quick" role="group" aria-label=${e.label}>
        ${e.quick.map(
    (s) => o`<button
            type="button"
            class="tc-q ${W(s.pending)}"
            ?disabled=${!s.enabled}
            aria-busy=${s.pending ? "true" : "false"}
            aria-label=${s.ariaLabel}
            title=${s.ariaLabel}
            @click=${s.run}
          >
            ${un(s.pending)}${s.label}
          </button>`
  )}
        <button
          type="button"
          class="tc-q tc-custom ${n.open ? "on" : ""}"
          aria-expanded=${String(n.open)}
          aria-controls="timers-compact-form"
          aria-label=${n.toggleAriaLabel}
          title=${n.toggleAriaLabel}
          @click=${n.toggle}
        >
          <ha-icon .icon=${n.toggleIcon} aria-hidden="true"></ha-icon><span>${n.toggleLabel}</span>
        </button>
      </div>
      ${n.open ? Wl(n) : d} ${t.renderError(e.errorKey)}
    </div>
  `;
}
function Wl(t) {
  const { name: e, minutes: n, submit: s } = t;
  return o`
    <form
      id="timers-compact-form"
      class="tc-form"
      novalidate
      @submit=${(a) => {
    a.preventDefault(), t.submitForm();
  }}
    >
      <div class="tc-form-grid">
        <div class="field">
          <label for=${e.id}>${e.label}</label>
          <input
            id=${e.id}
            type="text"
            maxlength=${e.max}
            autocomplete="off"
            aria-invalid=${t.badChars.length ? "true" : "false"}
            aria-describedby="timers-compact-name-hint"
            .value=${B(e.value)}
            @input=${(a) => e.set(a.target.value)}
          />
        </div>
        <div class="field">
          <label for=${n.id}>${n.label}</label>
          <input
            id=${n.id}
            type="number"
            inputmode="numeric"
            min=${n.min}
            max=${n.max}
            step="1"
            .value=${B(n.value)}
            @input=${(a) => n.set(a.target.value)}
          />
        </div>
      </div>
      <div id="timers-compact-name-hint" class="tc-fine ${t.nameHint.warn ? "warn-text" : ""}">${t.nameHint.text}</div>
      <div class="tc-form-row">
        <span class="tc-cap" id="timers-compact-sound">${t.soundLabel}</span>
        <div class="seg tc-mini-seg" role="radiogroup" aria-labelledby="timers-compact-sound">
          ${t.sounds.map(
    (a) => o`<button
              type="button"
              role="radio"
              aria-checked=${String(a.selected)}
              class=${a.selected ? "active" : ""}
              title=${a.title}
              @click=${a.select}
            >
              ${a.label}
            </button>`
  )}
        </div>
      </div>
      <div class="tc-form-row tc-form-end">
        ${Dt(t.showLeft)}
        <span class="tc-spacer"></span>
        <button type="button" class="btn ghost small" @click=${t.close}>${t.closeLabel}</button>
        <button
          type="submit"
          class="btn primary small tc-submit ${W(s.pending)}"
          ?disabled=${!s.enabled}
          aria-busy=${s.pending ? "true" : "false"}
        >
          ${Ke(s)}${s.label}
        </button>
      </div>
    </form>
  `;
}
function Ys(t, e) {
  return o`
    <div class="tc-recent tc-recent-${e.kind}s" role="group" aria-labelledby="timers-compact-recent-${e.kind}">
      <div class="tc-cap" id="timers-compact-recent-${e.kind}"><ha-icon .icon=${e.icon} aria-hidden="true"></ha-icon>${e.title}</div>
      <div class="tc-chips">
        ${Q(
    e.chips,
    (n) => n.id,
    (n) => o`<span class="tc-chip ${W(n.busy)}">
            <button
              type="button"
              class="tc-chip-run"
              ?disabled=${!n.restart.enabled}
              aria-busy=${n.busy ? "true" : "false"}
              aria-label=${n.restart.ariaLabel}
              title=${n.restart.ariaLabel}
              @click=${n.restart.run}
              @pointerdown=${n.press.onPointerDown}
              @pointerup=${n.press.onPointerEnd}
              @pointerleave=${n.press.onPointerEnd}
              @pointercancel=${n.press.onPointerEnd}
              @contextmenu=${n.press.onContextMenu}
            >
              ${n.busy ? o`<span class="spinner" aria-hidden="true"></span>` : d}<span>${n.label}</span>
            </button>
            <button
              type="button"
              class="tc-chip-x"
              ?disabled=${!n.forget.enabled}
              aria-busy=${n.busy ? "true" : "false"}
              aria-label=${n.forget.ariaLabel}
              title=${n.forget.ariaLabel}
              @click=${n.forget.run}
            >
              <ha-icon .icon=${n.forget.icon}></ha-icon>
            </button>
          </span>`
  )}
      </div>
      ${t.renderError(e.errorKeys)}
      <div class="tc-fine">${e.hint}</div>
    </div>
  `;
}
function Ql(t, e) {
  const { messages: n, clearAll: s, compose: a, recent: i } = e, r = ht([s, ...n.map((l) => l.clear), ...i?.chips.map((l) => l.restart) ?? []]);
  return o`
    <div class="tc-panel tc-messages">
      ${s ? Js(t, s, n.length) : d} ${ft(r)}
      ${e.available ? n.length ? o`<div class="tc-list">${Q(n, (l) => l.id, Yl)}</div>` : o`<div class="hint tc-empty">${e.emptyText}</div>` : o`<div class="hint tc-empty">${e.unavailableText}</div>`}
      ${a ? Xl(t, a, r) : d} ${i ? Ys(t, i) : d}
    </div>
  `;
}
function Yl(t) {
  const { length: e } = t;
  return o`
    <div class="tc-row tc-message ${t.status.kind}">
      <ha-icon class="tc-msg-icon" .icon=${t.icon} title=${t.status.text} aria-hidden="true"></ha-icon>
      <span class="tc-name">${t.label}${t.name ? o` <span class="tc-id">(${t.name})</span>` : d}</span>
      <span class="tc-status">${t.status.text}</span>
      ${e.text || t.whenOnText ? o`<span class="tc-len"
            >${e.text}${e.kind === "until" ? o` · <jbl-bar-countdown class="tc-msg-left" .kind=${"text"} .endsAt=${e.endsAt}></jbl-bar-countdown>` : d}${t.whenOnText ? o`<ha-icon class="tc-when-on" .icon=${"mdi:power"} title=${t.whenOnText} aria-hidden="true"></ha-icon
                  ><span class="sr-only">, ${t.whenOnText}</span>` : d}</span
          >` : d}
      ${Ws(t.clear, "tc-clear")}
    </div>
  `;
}
function Xl(t, e, n) {
  const { text: s, counter: a, repeat: i, duration: r, clearOnKey: l, whenOn: u, send: c } = e, p = !c.enabled && c.reason && c.reason !== e.warning && !n.includes(c.reason) ? c.reason : void 0;
  return o`
    <form
      class="tc-compose"
      novalidate
      @submit=${(h) => {
    h.preventDefault(), e.sendForm();
  }}
    >
      <div class="tc-compose-head">
        <label class="tc-cap" for=${s.id}>${e.title}</label>
        <div class="tc-lcd ${e.previewEmpty ? "empty" : ""}" role="img" aria-label=${e.previewLabel} title=${e.previewLabel}>${e.preview}</div>
      </div>
      <div class="tc-send-row">
        <div class="tc-input">
          <input
            id=${s.id}
            type="text"
            maxlength=${s.max}
            autocomplete="off"
            placeholder=${s.placeholder}
            aria-describedby=${a.id}
            aria-invalid=${e.invalid ? "true" : "false"}
            .value=${B(s.value)}
            @input=${(h) => s.set(h.target.value)}
          />
          <span id=${a.id} class="tc-counter ${a.warn ? "warn" : ""}">${a.text}</span>
        </div>
        <button
          type="submit"
          class="btn primary tc-send ${W(c.pending)}"
          ?disabled=${!c.enabled}
          aria-busy=${c.pending ? "true" : "false"}
        >
          ${Ke(c)}<span>${c.label}</span>
        </button>
      </div>
      ${e.warning ? o`<div class="tc-fine warn-text">${e.warning}</div>` : d}
      ${p ? o`<div class="tc-fine tc-reason">${p}</div>` : d}
      <div class="sr-only" role="status">${e.liveStatus}</div>
      <div class="seg tc-mini-seg tc-mode" role="radiogroup" aria-label=${e.modeLabel}>
        ${e.modes.map(
    (h) => o`<button
            type="button"
            role="radio"
            aria-checked=${String(h.selected)}
            class=${h.selected ? "active" : ""}
            title=${h.title}
            @click=${h.select}
          >
            ${h.label}
          </button>`
  )}
      </div>
      <div class="tc-options">
        ${e.mode === "repeat" ? o`<div class="stepper tc-stepper">
              <button type="button" ?disabled=${!i.less.enabled} aria-label=${i.less.ariaLabel} title=${i.less.ariaLabel} @click=${i.less.run}>
                <ha-icon .icon=${i.less.icon}></ha-icon>
              </button>
              <span class="stepper-value tc-repeat" aria-live="polite">${i.label}</span>
              <button type="button" ?disabled=${!i.more.enabled} aria-label=${i.more.ariaLabel} title=${i.more.ariaLabel} @click=${i.more.run}>
                <ha-icon .icon=${i.more.icon}></ha-icon>
              </button>
            </div>` : e.mode === "duration" ? o`<span class="tc-duration">
                <label class="tc-cap" for=${r.id}>${r.label}</label>
                <select id=${r.id} class="select" @change=${(h) => r.set(Number(h.target.value))}>
                  ${r.options.map((h) => o`<option value=${h.value} ?selected=${h.selected}>${h.label}</option>`)}
                </select>
              </span>` : d}
        ${Dt(l, "tc-clear-on-key")} ${u ? Dt(u, "tc-when-on-switch") : d}
      </div>
      ${e.mode === "repeat" ? ft(ht([i.less, i.more])) : d}
      ${e.whenOnHint ? o`<div class="tc-fine">${e.whenOnHint}</div>` : d} ${t.renderError(e.errorKey)}
    </form>
  `;
}
function Zl(t, e) {
  const { toggle: n, when: s } = e;
  return o`
    <div class="tc-panel tc-clock">
      <button
        type="button"
        class="tc-clock-switch ${n.on ? "on" : ""} ${W(n.pending)}"
        role="switch"
        aria-checked=${String(n.on)}
        aria-busy=${n.pending ? "true" : "false"}
        aria-describedby="timers-compact-clock-help"
        ?disabled=${!n.enabled}
        @click=${n.run}
      >
        <ha-icon .icon=${n.icon} aria-hidden="true"></ha-icon>
        <span class="tc-clock-label">${n.label}</span>
        ${n.pending ? o`<span class="spinner" aria-hidden="true"></span>` : d}
        <span class="switch-knob" aria-hidden="true"></span>
      </button>
      ${ft(ht([n, ...s?.options ?? []]))}
      <div class="tc-fine" id="timers-compact-clock-help">${$e(t, "clock_explain")}</div>
      ${s ? o`<div class="tc-clock-when">
            <span class="tc-cap" id="timers-compact-clock-when">${s.label}</span>
            <div class="seg tc-mini-seg" role="radiogroup" aria-labelledby="timers-compact-clock-when" aria-describedby="timers-compact-when-help">
              ${s.options.map(
    (a) => o`<button
                  type="button"
                  role="radio"
                  aria-checked=${String(a.checked)}
                  aria-busy=${a.pending ? "true" : "false"}
                  class="${a.selected ? "active" : ""} ${W(a.pending)}"
                  ?disabled=${!a.enabled}
                  title=${a.title}
                  @click=${a.select}
                >
                  ${un(a.pending)}${a.label}
                </button>`
  )}
            </div>
            <div class="tc-fine" id="timers-compact-when-help">${$e(t, "clock_when_explain")}</div>
          </div>` : d}
    </div>
  `;
}
const ec = O`
  .timers-compact {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  /* Always one row: these override the shared narrow .seg rules (which let the buttons wrap). */
  .timers-compact .tc-tabs {
    flex-wrap: nowrap;
    border-radius: 999px;
  }
  .timers-compact .tc-tabs button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    /* Labels: each tab gets its text's width plus an equal share of the rest ("Повідомлення" is long). */
    flex: 1 1 auto;
    min-width: 0;
    min-height: 30px;
    padding: 4px 8px;
    border-radius: 999px;
    font-size: 0.85rem;
    line-height: normal;
    white-space: nowrap;
    overflow: hidden;
  }
  .timers-compact .tc-tab-label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .timers-compact .tc-count {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    flex: none;
    min-width: 18px;
    height: 18px;
    box-sizing: border-box;
    padding: 0 5px;
    justify-content: center;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    background: rgba(var(--jbl-accent-rgb), 0.16);
    color: var(--jbl-accent-text);
  }
  .timers-compact .tc-tabs button.active .tc-count {
    background: color-mix(in srgb, var(--jbl-on-accent) 25%, transparent);
    color: var(--jbl-on-accent);
  }
  .timers-compact .tc-count.alarm {
    background: var(--jbl-error);
    color: var(--jbl-on-accent);
  }
  .timers-compact .tc-tabs button.active .tc-count.alarm {
    background: var(--jbl-on-accent);
    color: var(--jbl-error);
  }
  .timers-compact .tc-tab-icon {
    display: none;
    --mdc-icon-size: 18px;
  }
  .timers-compact .tc-count ha-icon {
    --mdc-icon-size: 12px;
  }

  .timers-compact .tc-panel {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }
  /* The list's header row: the count on the left, Stop all / Clear all on the right. */
  .timers-compact .tc-tools {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: -6px;
    padding-left: 4px;
  }
  .timers-compact .tc-tool {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 28px;
    border: 0;
    background: transparent;
    border-radius: 999px;
    padding: 2px 8px;
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--jbl-muted);
    cursor: pointer;
  }
  .timers-compact .tc-tool ha-icon {
    --mdc-icon-size: 16px;
  }
  .timers-compact .tc-tool.danger {
    color: var(--jbl-error);
  }
  .timers-compact .tc-tool:hover:not(:disabled) {
    background: var(--jbl-surface);
  }
  .timers-compact .tc-tool:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .timers-compact .tc-reason {
    font-size: 0.8rem;
  }
  .timers-compact .tc-empty {
    padding: 4px 2px;
  }
  .timers-compact .tc-fine {
    font-size: 0.75rem;
    color: var(--jbl-muted);
    line-height: 1.35;
  }
  .timers-compact .tc-fine.warn-text {
    color: var(--jbl-text);
  }
  .timers-compact .tc-cap {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--jbl-muted);
  }
  .timers-compact .tc-cap ha-icon {
    --mdc-icon-size: 14px;
  }

  /* Dense rows: one line, hairline separators, a thin progress line along the bottom edge. */
  .timers-compact .tc-list {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--jbl-border);
  }
  .timers-compact .tc-row {
    position: relative;
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: 36px;
    padding: 2px 2px 2px 4px;
    border-bottom: 1px solid var(--jbl-border);
    min-width: 0;
    font-size: 0.9rem;
  }
  /* The name is the row's main information: it keeps a floor, the secondary items give way first. */
  .timers-compact .tc-name {
    flex: 1 1 6em;
    min-width: 6em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 500;
  }
  .timers-compact .tc-meta {
    display: inline-flex;
    gap: 2px;
    flex: none;
    color: var(--jbl-muted);
  }
  .timers-compact .tc-meta ha-icon {
    --mdc-icon-size: 14px;
  }
  .timers-compact .tc-ends {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 0.75rem;
    color: var(--jbl-muted);
    white-space: nowrap;
  }
  .timers-compact jbl-bar-countdown.tc-left {
    flex: none;
    min-width: 3.4em;
    text-align: end;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .timers-compact jbl-bar-countdown.tc-progress {
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    overflow: hidden;
    background: transparent;
  }
  .timers-compact jbl-bar-countdown.tc-progress > .fill {
    display: block;
    height: 100%;
    background: var(--jbl-accent);
    transition: width 1s linear;
  }
  .timers-compact .tc-extend {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    flex: none;
    min-height: 28px;
    box-sizing: border-box;
    border: 1px solid var(--jbl-border);
    background: transparent;
    border-radius: 999px;
    padding: 2px 9px;
    font-size: 0.78rem;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
  }
  .timers-compact .tc-extend:hover:not(:disabled) {
    border-color: var(--jbl-accent);
  }
  .timers-compact .tc-extend:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .timers-compact .tc-x {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 30px;
    height: 30px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--jbl-muted);
    cursor: pointer;
  }
  .timers-compact .tc-x ha-icon {
    --mdc-icon-size: 18px;
  }
  /* × cancels at once: keep it well apart from "+1 min" so a missed tap does not hit it. */
  .timers-compact .tc-extend + .tc-x {
    margin-left: 4px;
  }
  /* A small spinner before a text label while it is pending. */
  .timers-compact .tc-spin {
    width: 10px;
    height: 10px;
  }
  .timers-compact .tc-x:hover:not(:disabled) {
    background: var(--jbl-surface);
    color: var(--jbl-text);
  }
  .timers-compact .tc-x:disabled {
    cursor: default;
    opacity: 0.45;
  }
  .timers-compact .tc-timer.ringing {
    border-bottom-color: transparent;
    border-radius: var(--jbl-radius-sm);
    margin: 2px 0;
    padding-left: 8px;
    background: color-mix(in srgb, var(--jbl-error) 14%, transparent);
    box-shadow: inset 3px 0 0 var(--jbl-error);
  }
  /* Ringing timers shown above the Messages / Clock panels. */
  .timers-compact .tc-alarms {
    border-top: 0;
    margin: -4px 0;
  }
  .timers-compact .tc-bell {
    --mdc-icon-size: 18px;
    flex: none;
    color: var(--jbl-error);
    animation: tc-ring 1.2s ease-in-out infinite;
    transform-origin: 50% 10%;
  }
  .timers-compact .tc-ring-text {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .timers-compact .tc-stop {
    flex: none;
    min-height: 28px;
    padding: 3px 10px;
    gap: 4px;
  }
  .timers-compact .tc-stop ha-icon,
  .timers-compact .tc-submit ha-icon,
  .timers-compact .tc-send ha-icon {
    --mdc-icon-size: 16px;
  }
  @keyframes tc-ring {
    0%,
    60%,
    100% {
      transform: rotate(0);
    }
    10%,
    30%,
    50% {
      transform: rotate(14deg);
    }
    20%,
    40% {
      transform: rotate(-14deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .timers-compact .tc-bell {
      animation: none;
    }
  }

  /* Start: quick minutes and Custom in one row */
  .timers-compact .tc-start {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .timers-compact .tc-quick {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr)) minmax(0, 1.35fr);
    gap: 4px;
  }
  .timers-compact .tc-q {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    min-width: 0;
    min-height: 30px;
    box-sizing: border-box;
    padding: 5px 4px;
    border: 1px solid var(--jbl-border);
    border-radius: 999px;
    background: var(--jbl-card-bg);
    font-size: 0.82rem;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  .timers-compact .tc-q:hover:not(:disabled) {
    border-color: var(--jbl-accent);
  }
  .timers-compact .tc-q:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .timers-compact .tc-q.pending {
    border-color: var(--jbl-accent);
    box-shadow: inset 0 0 0 1px var(--jbl-accent);
  }
  .timers-compact .tc-q.on {
    border-color: var(--jbl-accent);
    background: rgba(var(--jbl-accent-rgb), 0.12);
    color: var(--jbl-accent-text);
  }
  .timers-compact .tc-q ha-icon {
    --mdc-icon-size: 16px;
    flex: none;
  }
  .timers-compact .tc-q > span {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Forms */
  .timers-compact .tc-form,
  .timers-compact .tc-compose {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .timers-compact .tc-form {
    padding: 8px;
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-surface);
  }
  .timers-compact .tc-form-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 76px;
    gap: 6px;
  }
  .timers-compact .tc-form .field > label {
    font-size: 0.72rem;
  }
  .timers-compact .field input[type="text"],
  .timers-compact .field input[type="number"],
  .timers-compact .tc-input input {
    width: 100%;
    padding: 5px 8px;
  }
  .timers-compact .tc-form-row,
  .timers-compact .tc-options {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }
  .timers-compact .tc-spacer {
    flex: 1 1 0;
  }
  .timers-compact .tc-mini-seg {
    width: auto;
    flex: 1 1 auto;
    padding: 2px;
  }
  .timers-compact .tc-mini-seg button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    min-height: 28px;
    padding: 3px 8px;
    font-size: 0.8rem;
  }
  .timers-compact .tc-switch {
    min-height: 28px;
    box-sizing: border-box;
    padding: 3px 8px;
    gap: 5px;
    font-size: 0.8rem;
  }
  .timers-compact .tc-switch ha-icon {
    --mdc-icon-size: 16px;
  }

  /* Recent chips */
  .timers-compact .tc-recent {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 2px;
  }
  .timers-compact .tc-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  .timers-compact .tc-chip {
    display: inline-flex;
    align-items: center;
    max-width: 100%;
    box-sizing: border-box;
    border: 1px solid var(--jbl-border);
    border-radius: 999px;
    background: var(--jbl-card-bg);
    font-size: 0.78rem;
  }
  .timers-compact .tc-chip-run {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    min-height: 28px;
    padding: 2px 2px 2px 10px;
    border: 0;
    background: transparent;
    border-radius: 999px 0 0 999px;
    cursor: pointer;
    -webkit-touch-callout: none;
    user-select: none;
  }
  .timers-compact .tc-chip-run > span:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .timers-compact .tc-chip-run:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .timers-compact .tc-chip-run .spinner {
    width: 10px;
    height: 10px;
  }
  .timers-compact .tc-chip-x {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 28px;
    height: 28px;
    padding: 0;
    margin-right: 1px;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--jbl-muted);
    cursor: pointer;
  }
  .timers-compact .tc-chip-x ha-icon {
    --mdc-icon-size: 14px;
  }
  .timers-compact .tc-chip-x:hover {
    background: var(--jbl-surface);
    color: var(--jbl-text);
  }

  /* Messages */
  .timers-compact .tc-msg-icon {
    --mdc-icon-size: 16px;
    flex: none;
    color: var(--jbl-muted);
  }
  .timers-compact .tc-message.showing .tc-msg-icon {
    color: var(--jbl-accent-text);
  }
  .timers-compact .tc-id {
    font-weight: 400;
    font-size: 0.8rem;
    color: var(--jbl-muted);
  }
  .timers-compact .tc-status {
    flex: none;
    font-size: 0.72rem;
    font-weight: 500;
    padding: 1px 6px;
    border-radius: 999px;
    background: var(--jbl-surface);
    color: var(--jbl-muted);
    white-space: nowrap;
  }
  .timers-compact .tc-message.showing .tc-status {
    background: rgba(var(--jbl-accent-rgb), 0.14);
    color: var(--jbl-accent-text);
  }
  /* The message text wins over its length: the length shrinks first. */
  .timers-compact .tc-message .tc-name {
    flex: 1 1 auto;
  }
  .timers-compact .tc-len {
    flex: 0 20 auto;
    min-width: 3em;
    max-width: 40%;
    /* A block (not flex), so the text itself gets the ellipsis. */
    display: block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 0.75rem;
    color: var(--jbl-muted);
  }
  .timers-compact jbl-bar-countdown.tc-msg-left {
    font-variant-numeric: tabular-nums;
  }
  .timers-compact .tc-when-on {
    --mdc-icon-size: 13px;
    margin-left: 4px;
    vertical-align: -2px;
  }
  .timers-compact .tc-compose {
    margin-top: 2px;
  }
  .timers-compact .tc-compose-head {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .timers-compact .tc-compose-head .tc-cap {
    flex: none;
  }
  /* What the display will show: a strip in the accent colour, aligned to the right of the caption. */
  .timers-compact .tc-lcd {
    flex: 0 1 auto;
    min-width: 0;
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 4px;
    background: var(--jbl-surface);
    box-shadow: inset 0 0 0 1px var(--jbl-border);
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    color: var(--jbl-accent-text);
    white-space: pre;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .timers-compact .tc-lcd.empty {
    color: var(--jbl-muted);
    opacity: 0.6;
  }
  .timers-compact .tc-send-row {
    display: flex;
    gap: 6px;
    align-items: stretch;
  }
  .timers-compact .tc-input {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
  }
  .timers-compact .tc-input input {
    font: inherit;
    color: var(--jbl-text);
    background: var(--jbl-card-bg);
    border: 1px solid var(--jbl-border);
    border-radius: var(--jbl-radius-sm);
    box-sizing: border-box;
    min-width: 0;
    padding-right: 48px;
  }
  .timers-compact .tc-input input[aria-invalid="true"] {
    border-color: var(--jbl-warning);
  }
  .timers-compact .tc-counter {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.72rem;
    font-variant-numeric: tabular-nums;
    color: var(--jbl-muted);
    pointer-events: none;
  }
  .timers-compact .tc-counter.warn {
    color: var(--jbl-text);
    font-weight: 600;
  }
  .timers-compact .tc-send {
    flex: none;
    padding: 5px 12px;
  }
  .timers-compact .tc-stepper button {
    width: 28px;
    height: 28px;
  }
  .timers-compact .tc-stepper ha-icon {
    --mdc-icon-size: 16px;
  }
  .timers-compact .tc-repeat {
    min-width: 64px;
    font-size: 0.82rem;
  }
  .timers-compact .tc-duration {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .timers-compact .tc-duration select {
    padding: 4px 8px;
    font-size: 0.85rem;
  }

  /* Clock */
  .timers-compact .tc-clock-switch {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 8px 10px;
    border: 1px solid var(--jbl-border);
    border-radius: var(--jbl-radius-sm);
    background: var(--jbl-card-bg);
    cursor: pointer;
    text-align: start;
  }
  .timers-compact .tc-clock-switch.on {
    border-color: var(--jbl-accent);
    background: rgba(var(--jbl-accent-rgb), 0.1);
  }
  .timers-compact .tc-clock-switch:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .timers-compact .tc-clock-label {
    flex: 1 1 auto;
    font-weight: 500;
  }
  .timers-compact .tc-clock-when {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 4px;
  }
  .timers-compact .tc-clock-when .tc-mini-seg {
    width: 100%;
  }

  /* Narrow cards: the secondary row items go first, so the name keeps its room. */
  @container (max-width: 420px) {
    .timers-compact .tc-ends {
      display: none;
    }
  }
  /* Icons instead of the labels (the labels stay for screen readers), like the card's own tabs. */
  @container (max-width: 380px) {
    /* Icons and badges only: equal widths. */
    .timers-compact .tc-tabs button {
      flex: 1 1 0;
    }
    .timers-compact .tc-tab-icon {
      display: inline-flex;
    }
    .timers-compact .tc-tab-label {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
  }
  @container (max-width: 360px) {
    /* The sound / on-bar icons stay for screen readers (the sr-only copy next to them). */
    .timers-compact .tc-meta {
      display: none;
    }
    /* The red row, the bell and Stop already say it; "Time's up!" stays for screen readers. */
    .timers-compact .tc-ring-text {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
  }
  @container (max-width: 340px) {
    /* The status pill stays for screen readers only. */
    .timers-compact .tc-status {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
      border: 0;
    }
    .timers-compact .tc-custom ha-icon {
      display: none;
    }
  }
`;
const tc = pt(class extends mt {
  constructor() {
    super(...arguments), this.key = d;
  }
  render(t, e) {
    return this.key = t, e;
  }
  update(t, [e, n]) {
    return e !== this.key && (sn(t), this.key = e), n;
  }
});
function nc(t, e) {
  return o`<div class="timers-kitchen">
    ${e.timers ? ac(t, e.timers) : d} ${uc(t, e.messages, e.clock)}
  </div>`;
}
const E = (t) => t ? "pending" : "", sc = (t) => (t.progressTotal ?? 0) >= 3600 || t.endsAt !== null && t.endsAt - Date.now() >= 36e5, ce = (t) => t ? o`<span class="spinner" aria-hidden="true"></span>` : d;
function I(t, e = []) {
  const n = /* @__PURE__ */ new Set();
  for (const s of t)
    s && !s.enabled && s.reason && !e.includes(s.reason) && n.add(s.reason);
  return n.size ? o`<div class="k-reason hint"><ha-icon .icon=${"mdi:information-outline"}></ha-icon><span>${[...n].join(" ")}</span></div>` : d;
}
function ac(t, e) {
  const [n, ...s] = e.timers, { stopAll: a } = e;
  return o`
    <section class="k-timers" aria-label=${e.title}>
      <div class="k-head">
        <span class="k-title">${e.title}${e.timers.length ? o`<span class="badge">${e.timers.length}</span>` : d}</span>
        ${a ? o`<button
              class="btn small ghost k-stop-all ${E(a.pending)}"
              ?disabled=${!a.enabled}
              aria-busy=${a.pending ? "true" : "false"}
              @click=${a.run}
            >
              <ha-icon .icon=${a.icon}></ha-icon>${a.label}
            </button>` : d}
      </div>
      ${e.available ? n ? o`${tc(n.id, rc(t, n))}${s.length ? oc(t, s) : d}` : ic(t, e) : o`<div class="hint k-unavailable">${e.unavailableText}</div>`}
      ${I([a])}
      ${e.start ? cc(t, e.start) : d} ${e.recent ? Xs(t, e.recent, "k-recent-timers") : d}
    </section>
  `;
}
function ic(t, e) {
  return o`<div class="k-hero k-idle">
    <div class="k-dial idle" aria-hidden="true">
      <span class="k-ring-static"></span>
      <ha-icon class="k-idle-icon" .icon=${"mdi:timer-outline"}></ha-icon>
    </div>
    <div class="k-idle-text">${e.emptyText}</div>
    ${e.start ? o`<div class="hint">${t.t("timers_kitchen.idle_hint")}</div>` : d}
  </div>`;
}
function rc(t, e) {
  const { cancel: n, extend: s } = e;
  return e.ringing ? o`<div class="k-hero ringing" role="alert">
      <div class="k-hero-name">${e.name}</div>
      <div class="k-dial ringing">
        <span class="k-ring-static" aria-hidden="true"></span>
        <div class="k-center">
          <ha-icon class="k-bell" .icon=${"mdi:bell-ring"} aria-hidden="true"></ha-icon>
          <div class="k-ring-text">${e.ringingText}</div>
        </div>
      </div>
      <button
        class="btn danger filled k-stop ${E(n.pending)}"
        ?disabled=${!n.enabled}
        aria-label=${n.ariaLabel}
        aria-busy=${n.pending ? "true" : "false"}
        @click=${n.run}
      >
        ${n.pending ? ce(!0) : o`<ha-icon .icon=${n.icon}></ha-icon>`}${n.label}
      </button>
      ${I([n])}
    </div>` : o`<div class="k-hero">
    <div class="k-eyebrow">${t.t("timers_kitchen.next")}</div>
    <div class="k-hero-name">${e.name}</div>
    <div class="k-dial">
      ${e.progressTotal !== null ? o`<jbl-bar-countdown
            class="k-ring"
            .kind=${"progress"}
            .total=${e.progressTotal}
            .endsAt=${e.endsAt}
            aria-label=${e.name}
          ></jbl-bar-countdown>` : o`<span class="k-ring-static" aria-hidden="true"></span>`}
      <div class="k-center">
        <jbl-bar-countdown class="k-time ${sc(e) ? "hours" : ""}" .kind=${"text"} .endsAt=${e.endsAt}></jbl-bar-countdown>
        ${e.endsAtLabel !== void 0 ? o`<div class="k-ends">${e.endsAtLabel}</div>` : d}
        <div class="k-meta">
          <ha-icon .icon=${e.sound.icon} title=${e.sound.label} aria-label=${e.sound.label} role="img"></ha-icon>
          ${e.countdownOnBar ? o`<ha-icon
                .icon=${e.countdownOnBar.icon}
                title=${e.countdownOnBar.label}
                aria-label=${e.countdownOnBar.label}
                role="img"
              ></ha-icon>` : d}
        </div>
      </div>
    </div>
    <div class="k-hero-actions">
      ${s ? o`<button
            class="btn k-extend ${E(s.pending)}"
            ?disabled=${!s.enabled}
            aria-label=${s.ariaLabel}
            title=${s.ariaLabel}
            aria-busy=${s.pending ? "true" : "false"}
            @click=${s.run}
          >
            ${ce(s.pending)}${s.label}
          </button>` : d}
      <button
        class="btn k-cancel ${E(n.pending)}"
        ?disabled=${!n.enabled}
        aria-label=${n.ariaLabel}
        title=${n.ariaLabel}
        aria-busy=${n.pending ? "true" : "false"}
        @click=${n.run}
      >
        ${n.pending ? ce(!0) : o`<ha-icon .icon=${n.icon}></ha-icon>`}${n.label}
      </button>
    </div>
    ${I([n, s])}
  </div>`;
}
function oc(t, e) {
  return o`<div class="k-others">
    <div class="k-sub">${t.t("timers_kitchen.also_running")}</div>
    <ul class="k-list">
      ${Q(e, (n) => n.id, lc)}
    </ul>
    ${I(e.flatMap((n) => [n.cancel, n.extend]))}
  </div>`;
}
function lc(t) {
  const { cancel: e, extend: n } = t;
  return t.ringing ? o`<li class="k-row ringing">
      <ha-icon class="k-row-icon k-bell" .icon=${"mdi:bell-ring"} aria-hidden="true"></ha-icon>
      <div class="k-row-main" role="alert">
        <span class="k-row-name">${t.name}</span>
        <span class="k-row-ring">${t.ringingText}</span>
      </div>
      <button
        class="btn small danger filled k-row-stop ${E(e.pending)}"
        ?disabled=${!e.enabled}
        aria-label=${e.ariaLabel}
        aria-busy=${e.pending ? "true" : "false"}
        @click=${e.run}
      >
        ${e.label}
      </button>
    </li>` : o`<li class="k-row">
    <div class="k-row-main">
      <div class="k-row-top">
        <span class="k-row-name">${t.name}</span>
        <jbl-bar-countdown class="k-row-left" .kind=${"text"} .endsAt=${t.endsAt}></jbl-bar-countdown>
      </div>
      ${t.progressTotal !== null ? o`<jbl-bar-countdown
            class="k-row-bar"
            .kind=${"progress"}
            .total=${t.progressTotal}
            .endsAt=${t.endsAt}
            aria-label=${t.name}
          ></jbl-bar-countdown>` : d}
    </div>
    ${n ? o`<button
          class="btn small k-row-extend ${E(n.pending)}"
          ?disabled=${!n.enabled}
          aria-label=${n.ariaLabel}
          title=${n.ariaLabel}
          aria-busy=${n.pending ? "true" : "false"}
          @click=${n.run}
        >
          ${n.label}
        </button>` : d}
    <button
      class="icon-btn plain k-row-cancel ${E(e.pending)}"
      ?disabled=${!e.enabled}
      aria-label=${e.ariaLabel}
      title=${e.ariaLabel}
      aria-busy=${e.pending ? "true" : "false"}
      @click=${e.run}
    >
      <ha-icon .icon=${e.icon}></ha-icon>
    </button>
  </li>`;
}
function cc(t, e) {
  const { form: n } = e;
  return o`<div class="k-start">
    <div class="k-sub">${e.label}</div>
    <div class="k-quick" role="group" aria-label=${e.label}>
      ${e.quick.map(
    (s) => o`<button
          class="k-quick-btn ${E(s.pending)}"
          ?disabled=${!s.enabled}
          aria-label=${s.ariaLabel}
          title=${s.ariaLabel}
          aria-busy=${s.pending ? "true" : "false"}
          @click=${s.run}
        >
          <span class="k-disc">${s.pending ? ce(!0) : t.formatNumber(s.minutes)}</span>
          <span class="k-cap">${t.t("timers_kitchen.min")}</span>
        </button>`
  )}
      <button
        class="k-quick-btn k-custom ${n.open ? "open" : ""}"
        aria-expanded=${String(n.open)}
        aria-controls=${n.open ? "k-timer-form" : d}
        aria-label=${n.toggleAriaLabel}
        title=${n.toggleAriaLabel}
        @click=${n.toggle}
      >
        <span class="k-disc"><ha-icon .icon=${n.toggleIcon}></ha-icon></span>
        <span class="k-cap">${n.toggleLabel}</span>
      </button>
    </div>
    ${I(e.quick)} ${n.open ? dc(n) : d} ${t.renderError(e.errorKey)}
  </div>`;
}
function dc(t) {
  const { name: e, minutes: n, submit: s } = t;
  return o`<form
    id="k-timer-form"
    class="k-form"
    novalidate
    @submit=${(a) => {
    a.preventDefault(), t.submitForm();
  }}
  >
    <div class="k-form-row">
      <div class="field k-name">
        <label for=${e.id}>${e.label}</label>
        <input
          id=${e.id}
          type="text"
          maxlength=${e.max}
          autocomplete="off"
          aria-invalid=${t.badChars.length ? "true" : "false"}
          aria-describedby="k-name-hint"
          .value=${B(e.value)}
          @input=${(a) => e.set(a.target.value)}
        />
      </div>
      <div class="field k-minutes">
        <label for=${n.id}>${n.label}</label>
        <input
          id=${n.id}
          type="number"
          inputmode="numeric"
          min=${n.min}
          max=${n.max}
          step="1"
          .value=${B(n.value)}
          @input=${(a) => n.set(a.target.value)}
        />
      </div>
    </div>
    <div id="k-name-hint" class="hint k-name-hint ${t.nameHint.warn ? "warn-text" : ""}">${t.nameHint.text}</div>
    <div class="field">
      <span class="k-label" id="k-sound-label">${t.soundLabel}</span>
      <div class="seg" role="radiogroup" aria-labelledby="k-sound-label">
        ${t.sounds.map(
    (a) => o`<button
            type="button"
            role="radio"
            aria-checked=${String(a.selected)}
            class=${a.selected ? "active" : ""}
            title=${a.title}
            @click=${a.select}
          >
            ${a.label}
          </button>`
  )}
      </div>
    </div>
    <button
      type="button"
      class="chip k-show-left ${t.showLeft.on ? "on" : ""}"
      role="switch"
      aria-checked=${String(t.showLeft.on)}
      @click=${t.showLeft.toggle}
    >
      <ha-icon .icon=${t.showLeft.icon}></ha-icon><span>${t.showLeft.label}</span>
      <span class="switch-knob" aria-hidden="true"></span>
    </button>
    ${I([s], [t.nameHint.text])}
    <div class="k-actions">
      <button type="button" class="btn ghost" @click=${t.close}>${t.closeLabel}</button>
      <button
        type="submit"
        class="btn primary k-submit ${E(s.pending)}"
        ?disabled=${!s.enabled}
        aria-busy=${s.pending ? "true" : "false"}
      >
        ${s.pending ? ce(!0) : o`<ha-icon .icon=${s.icon}></ha-icon>`}${s.label}
      </button>
    </div>
  </form>`;
}
function Xs(t, e, n) {
  return o`<div class="k-recent ${n}">
    <div class="k-sub"><ha-icon .icon=${e.icon}></ha-icon>${e.title}</div>
    <div class="k-chips">
      ${Q(
    e.chips,
    (s) => s.id,
    (s) => o`<span class="k-chip ${E(s.busy)}">
          <button
            class="k-chip-restart"
            ?disabled=${!s.restart.enabled}
            aria-busy=${s.busy ? "true" : "false"}
            title=${s.restart.ariaLabel}
            aria-label=${s.restart.ariaLabel}
            @click=${s.restart.run}
            @pointerdown=${s.press.onPointerDown}
            @pointerup=${s.press.onPointerEnd}
            @pointerleave=${s.press.onPointerEnd}
            @pointercancel=${s.press.onPointerEnd}
            @contextmenu=${s.press.onContextMenu}
          >
            ${s.busy ? ce(!0) : o`<ha-icon .icon=${"mdi:play"}></ha-icon>`}<span>${s.label}</span>
          </button>
          <button
            class="k-chip-forget"
            ?disabled=${!s.forget.enabled}
            aria-busy=${s.busy ? "true" : "false"}
            title=${s.forget.ariaLabel}
            aria-label=${s.forget.ariaLabel}
            @click=${s.forget.run}
          >
            <ha-icon .icon=${s.forget.icon}></ha-icon>
          </button>
        </span>`
  )}
    </div>
    ${I(e.chips.flatMap((s) => [s.restart, s.forget]))} ${t.renderError(e.errorKeys)}
    <div class="hint k-recent-hint">${e.hint}</div>
  </div>`;
}
function uc(t, e, n) {
  if (!e && !n) return d;
  const { t: s } = t, a = e?.messages.length ?? 0;
  return o`<details class="k-display">
    <summary>
      <ha-icon class="k-display-icon" .icon=${"mdi:message-text-clock-outline"}></ha-icon>
      <span class="k-display-titles">
        <span class="k-display-title">${s("timers_kitchen.display")}</span>
        <span class="k-display-hint">${s("timers_kitchen.display_hint")}</span>
      </span>
      ${a ? o`<span class="badge info k-display-count" aria-hidden="true">${a}</span>
            <span class="sr-only">${s("timers_kitchen.messages_count", { count: a })}</span>` : d}
      <ha-icon class="k-chevron" .icon=${"mdi:chevron-down"} aria-hidden="true"></ha-icon>
    </summary>
    <div class="k-display-body">
      ${e ? pc(t, e) : d} ${n ? hc(n) : d}
    </div>
  </details>`;
}
function pc(t, e) {
  const { messages: n, clearAll: s } = e;
  return o`<div class="k-messages">
    <div class="k-head">
      <span class="k-title small">${e.title}</span>
      ${s ? o`<button
            class="btn small ghost k-clear-all ${E(s.pending)}"
            ?disabled=${!s.enabled}
            aria-busy=${s.pending ? "true" : "false"}
            @click=${s.run}
          >
            <ha-icon .icon=${s.icon}></ha-icon>${s.label}
          </button>` : d}
    </div>
    ${e.available ? n.length ? o`<ul class="k-list">
            ${Q(n, (a) => a.id, mc)}
          </ul>` : o`<div class="hint">${e.emptyText}</div>` : o`<div class="hint">${e.unavailableText}</div>`}
    ${I([s, ...n.map((a) => a.clear)])}
    ${e.compose ? bc(t, e.compose) : d} ${e.recent ? Xs(t, e.recent, "k-recent-messages") : d}
  </div>`;
}
function mc(t) {
  const { clear: e, length: n } = t;
  return o`<li class="k-row k-message ${t.showing ? "showing" : ""}">
    <ha-icon class="k-row-icon" .icon=${t.icon}></ha-icon>
    <div class="k-row-main">
      <div class="k-row-top">
        <span class="k-row-name k-msg-text">${t.label}</span>
        ${t.name ? o`<span class="muted k-msg-id">(${t.name})</span>` : d}
      </div>
      <div class="k-row-meta">
        <span class="badge ${t.status.kind === "showing" ? "info" : ""}">${t.status.text}</span>
        ${n.kind === "until" ? o`<span>${n.text} · <jbl-bar-countdown class="k-msg-left" .kind=${"text"} .endsAt=${n.endsAt}></jbl-bar-countdown></span>` : n.text ? o`<span>${n.text}</span>` : d}
        ${t.whenOnText ? o`<span>· ${t.whenOnText}</span>` : d}
      </div>
    </div>
    <button
      class="icon-btn plain k-msg-clear ${E(e.pending)}"
      ?disabled=${!e.enabled}
      aria-label=${e.ariaLabel}
      title=${e.ariaLabel}
      aria-busy=${e.pending ? "true" : "false"}
      @click=${e.run}
    >
      <ha-icon .icon=${e.icon}></ha-icon>
    </button>
  </li>`;
}
function bc(t, e) {
  const { text: n, counter: s, repeat: a, duration: i, clearOnKey: r, whenOn: l, send: u } = e;
  return o`<form
    class="k-compose"
    novalidate
    @submit=${(c) => {
    c.preventDefault(), e.sendForm();
  }}
  >
    <div class="k-sub">${e.title}</div>
    <div class="k-lcd ${e.previewEmpty ? "empty" : ""}" role="img" aria-label=${e.previewLabel} title=${e.previewLabel}>${e.preview}</div>
    <div class="field">
      <div class="k-label-row">
        <label for=${n.id}>${n.label}</label>
        <span id=${s.id} class="k-counter ${s.warn ? "warn-text" : ""}">${s.text}</span>
      </div>
      <input
        id=${n.id}
        type="text"
        maxlength=${n.max}
        autocomplete="off"
        placeholder=${n.placeholder}
        aria-describedby=${s.id}
        aria-invalid=${e.invalid ? "true" : "false"}
        .value=${B(n.value)}
        @input=${(c) => n.set(c.target.value)}
      />
    </div>
    ${e.warning ? o`<div class="hint warn-text k-warning">${e.warning}</div>` : d}
    <div class="sr-only" role="status">${e.liveStatus}</div>
    <div class="seg k-modes" role="radiogroup" aria-label=${e.modeLabel}>
      ${e.modes.map(
    (c) => o`<button
          type="button"
          role="radio"
          aria-checked=${String(c.selected)}
          class=${c.selected ? "active" : ""}
          title=${c.title}
          @click=${c.select}
        >
          ${c.label}
        </button>`
  )}
    </div>
    ${e.mode === "repeat" ? o`<div class="k-mode-detail">
          <div class="stepper">
            <button type="button" ?disabled=${!a.less.enabled} aria-label=${a.less.ariaLabel} title=${a.less.ariaLabel} @click=${a.less.run}>
              <ha-icon .icon=${a.less.icon}></ha-icon>
            </button>
            <span class="stepper-value k-repeat-value" aria-live="polite">${a.label}</span>
            <button type="button" ?disabled=${!a.more.enabled} aria-label=${a.more.ariaLabel} title=${a.more.ariaLabel} @click=${a.more.run}>
              <ha-icon .icon=${a.more.icon}></ha-icon>
            </button>
          </div>
          ${I([a.less, a.more])}
        </div>` : e.mode === "duration" ? o`<div class="k-mode-detail">
            <label class="muted" for=${i.id}>${i.label}</label>
            <select id=${i.id} class="select" @change=${(c) => i.set(Number(c.target.value))}>
              ${i.options.map((c) => o`<option value=${c.value} ?selected=${c.selected}>${c.label}</option>`)}
            </select>
          </div>` : d}
    <div class="chips">
      <button
        type="button"
        class="chip k-clear-on-key ${r.on ? "on" : ""}"
        role="switch"
        aria-checked=${String(r.on)}
        @click=${r.toggle}
      >
        <ha-icon .icon=${r.icon}></ha-icon><span>${r.label}</span>
        <span class="switch-knob" aria-hidden="true"></span>
      </button>
      ${l ? o`<button
            type="button"
            class="chip k-when-on ${l.on ? "on" : ""}"
            role="switch"
            aria-checked=${String(l.on)}
            title=${l.hint ?? ""}
            @click=${l.toggle}
          >
            <ha-icon .icon=${l.icon}></ha-icon><span>${l.label}</span>
            <span class="switch-knob" aria-hidden="true"></span>
          </button>` : d}
    </div>
    ${e.whenOnHint ? o`<div class="hint k-when-on-hint">${e.whenOnHint}</div>` : d} ${t.renderError(e.errorKey)}
    <div class="k-actions k-send-row">
      ${I([u], [e.warning])}
      <button type="submit" class="btn primary k-send ${E(u.pending)}" ?disabled=${!u.enabled} aria-busy=${u.pending ? "true" : "false"}>
        ${u.pending ? ce(!0) : o`<ha-icon .icon=${u.icon}></ha-icon>`}${u.label}
      </button>
    </div>
  </form>`;
}
function hc(t) {
  const { toggle: e, when: n } = t;
  return o`<div class="k-clock">
    <div class="k-head">
      <span class="k-title small">${t.title}</span>
      <button
        class="chip k-clock-switch ${e.on ? "on" : ""} ${E(e.pending)}"
        role="switch"
        aria-checked=${String(e.on)}
        aria-busy=${e.pending ? "true" : "false"}
        ?disabled=${!e.enabled}
        @click=${e.run}
      >
        <ha-icon .icon=${e.icon}></ha-icon><span>${e.label}</span>
        <span class="switch-knob" aria-hidden="true"></span>
      </button>
    </div>
    ${I([e, ...n?.options ?? []])}
    ${n ? o`<div class="k-clock-when">
          <span class="k-label" id="k-clock-when">${n.label}</span>
          <div class="seg" role="radiogroup" aria-labelledby="k-clock-when">
            ${n.options.map(
    (s) => o`<button
                role="radio"
                aria-checked=${String(s.checked)}
                aria-busy=${s.pending ? "true" : "false"}
                class="${s.selected ? "active" : ""} ${E(s.pending)}"
                ?disabled=${!s.enabled}
                title=${s.title}
                @click=${s.select}
              >
                ${s.label}
              </button>`
  )}
          </div>
        </div>` : d}
  </div>`;
}
const fc = es(
  Array.from({ length: 101 }, (t, e) => `.timers-kitchen .k-ring[aria-valuenow="${e}"]{--k-done:${e}}`).join(`
`)
), gc = O`
  .timers-kitchen {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .timers-kitchen ha-icon {
    flex: none;
  }
  .timers-kitchen .k-timers {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .timers-kitchen .k-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-height: 28px;
  }
  .timers-kitchen .k-title {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--jbl-muted);
  }
  .timers-kitchen .k-title.small {
    letter-spacing: 0.02em;
  }
  .timers-kitchen .k-sub {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--jbl-muted);
  }
  .timers-kitchen .k-sub ha-icon {
    --mdc-icon-size: 16px;
  }
  .timers-kitchen .k-label {
    font-size: 0.8rem;
    color: var(--jbl-muted);
  }
  .timers-kitchen .btn ha-icon {
    --mdc-icon-size: 18px;
  }
  .timers-kitchen .k-reason {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    font-size: 0.8rem;
  }
  .timers-kitchen .k-reason ha-icon {
    --mdc-icon-size: 16px;
    margin-top: 1px;
  }

  /* ---- Hero ---- */
  .timers-kitchen .k-hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 14px 12px 16px;
    border-radius: var(--jbl-radius);
    background: var(--jbl-surface);
    text-align: center;
  }
  .timers-kitchen .k-eyebrow {
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--jbl-accent-text);
  }
  .timers-kitchen .k-eyebrow + .k-hero-name {
    margin-top: -6px;
  }
  .timers-kitchen .k-hero-name {
    font-size: 1.35rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .timers-kitchen .k-dial {
    position: relative;
    /* A size container: the countdown inside is sized against the dial, so it stays in the ring. */
    container: k-dial / inline-size;
    width: min(208px, 62cqw);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--jbl-card-bg);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .timers-kitchen .k-ring,
  .timers-kitchen .k-ring-static {
    position: absolute;
    inset: 0;
    display: block;
    border-radius: 50%;
    -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 11px), #000 calc(100% - 10px));
    mask: radial-gradient(farthest-side, transparent calc(100% - 11px), #000 calc(100% - 10px));
  }
  .timers-kitchen .k-ring {
    --k-done: 0;
    background: conic-gradient(
      var(--jbl-accent) 0 calc((100 - var(--k-done)) * 1%),
      rgba(var(--jbl-accent-rgb), 0.16) calc((100 - var(--k-done)) * 1%) 100%
    );
  }
  .timers-kitchen .k-ring > .fill {
    display: none;
  }
  ${fc}
  .timers-kitchen .k-ring-static {
    background: rgba(var(--jbl-accent-rgb), 0.35);
  }
  .timers-kitchen .k-dial.idle .k-ring-static {
    background: var(--jbl-border);
  }
  .timers-kitchen .k-center {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 0 22px;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
  }
  .timers-kitchen .k-time {
    display: block;
    /* cqi of the dial; 48px is the .k-center padding (44px) plus a little air. "59:59" needs about 2.5em. */
    font-size: clamp(1.25rem, calc((100cqi - 48px) / 2.7), 3rem);
    font-weight: 600;
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.01em;
  }
  .timers-kitchen .k-time.hours {
    /* "11:59:59" needs about 4em (tabular digits). */
    font-size: clamp(1rem, calc((100cqi - 48px) / 4.2), 2.25rem);
  }
  .timers-kitchen .k-ends {
    font-size: 0.8rem;
    color: var(--jbl-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
  .timers-kitchen .k-meta {
    display: flex;
    gap: 6px;
    margin-top: 4px;
    color: var(--jbl-muted);
  }
  .timers-kitchen .k-meta ha-icon {
    --mdc-icon-size: 16px;
  }
  .timers-kitchen .k-hero-actions {
    display: flex;
    gap: 8px;
    justify-content: center;
    flex-wrap: wrap;
  }
  .timers-kitchen .k-head .btn,
  .timers-kitchen .k-hero-actions .btn {
    white-space: nowrap;
  }
  .timers-kitchen .k-hero-actions .btn {
    min-width: 104px;
    padding: 9px 14px;
    border-radius: 999px;
  }
  .timers-kitchen .k-extend {
    background: rgba(var(--jbl-accent-rgb), 0.12);
    border-color: rgba(var(--jbl-accent-rgb), 0.45);
    color: var(--jbl-accent-text);
  }

  /* Ringing hero: the alarm colour */
  .timers-kitchen .k-hero.ringing {
    background: color-mix(in srgb, var(--jbl-error) 10%, transparent);
    box-shadow: inset 0 0 0 1px var(--jbl-error);
  }
  .timers-kitchen .k-hero.ringing .k-eyebrow {
    color: var(--jbl-error);
  }
  .timers-kitchen .k-dial.ringing .k-ring-static {
    background: var(--jbl-error);
    animation: k-alarm 1.2s ease-in-out infinite;
  }
  .timers-kitchen .k-bell {
    --mdc-icon-size: 48px;
    color: var(--jbl-error);
    animation: k-ring 1.2s ease-in-out infinite;
    transform-origin: 50% 10%;
  }
  .timers-kitchen .k-ring-text {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--jbl-error);
  }
  .timers-kitchen .k-stop {
    min-width: min(220px, 100%);
    padding: 12px 20px;
    font-size: 1.05rem;
    border-radius: 999px;
  }
  .timers-kitchen .k-stop ha-icon {
    --mdc-icon-size: 22px;
  }
  @keyframes k-alarm {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.45;
    }
  }
  @keyframes k-ring {
    0%,
    60%,
    100% {
      transform: rotate(0);
    }
    10%,
    30%,
    50% {
      transform: rotate(14deg);
    }
    20%,
    40% {
      transform: rotate(-14deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .timers-kitchen .k-bell,
    .timers-kitchen .k-dial.ringing .k-ring-static {
      animation: none;
    }
  }

  /* Idle hero */
  .timers-kitchen .k-idle .k-dial {
    width: min(120px, 40cqw);
    box-shadow: none;
  }
  .timers-kitchen .k-idle-icon {
    --mdc-icon-size: 40px;
    color: var(--jbl-muted);
  }
  .timers-kitchen .k-idle-text {
    font-weight: 500;
  }

  /* ---- Lists (other timers, messages) ---- */
  .timers-kitchen .k-others {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .timers-kitchen .k-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .timers-kitchen .k-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 6px 8px 12px;
    border-radius: var(--jbl-radius-sm);
    border: 1px solid var(--jbl-border);
    min-width: 0;
  }
  .timers-kitchen .k-row-main {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .timers-kitchen .k-row-top {
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
  }
  .timers-kitchen .k-row-name {
    flex: 0 1 auto;
    min-width: 0;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .timers-kitchen .k-row-left {
    flex: none;
    margin-left: auto;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .timers-kitchen .k-row-bar {
    display: block;
    height: 3px;
    border-radius: 2px;
    background: rgba(var(--jbl-accent-rgb), 0.15);
    overflow: hidden;
  }
  .timers-kitchen .k-row-bar > .fill {
    display: block;
    height: 100%;
    background: var(--jbl-accent);
    transition: width 1s linear;
  }
  .timers-kitchen .k-row-icon {
    color: var(--jbl-muted);
  }
  .timers-kitchen .k-row.ringing {
    border-color: var(--jbl-error);
    background: color-mix(in srgb, var(--jbl-error) 8%, transparent);
  }
  .timers-kitchen .k-row.ringing .k-bell {
    --mdc-icon-size: 20px;
  }
  .timers-kitchen .k-row-ring {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--jbl-error);
  }
  .timers-kitchen .k-row-extend,
  .timers-kitchen .k-row-stop {
    flex: none;
    white-space: nowrap;
    border-radius: 999px;
  }
  .timers-kitchen .k-row-cancel {
    width: 32px;
    height: 32px;
  }
  .timers-kitchen .k-row-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 6px;
    font-size: 0.8rem;
    color: var(--jbl-muted);
  }
  .timers-kitchen .k-msg-id {
    flex: none;
    font-size: 0.8rem;
  }
  .timers-kitchen .k-msg-left {
    font-variant-numeric: tabular-nums;
  }
  .timers-kitchen .k-message.showing {
    border-color: rgba(var(--jbl-accent-rgb), 0.5);
  }

  /* ---- Quick start ---- */
  .timers-kitchen .k-start {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .timers-kitchen .k-quick {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 6px;
  }
  .timers-kitchen .k-quick-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    min-width: 0;
    padding: 2px 0;
    border: 0;
    background: none;
    cursor: pointer;
    border-radius: 12px;
  }
  .timers-kitchen .k-disc {
    display: flex;
    align-items: center;
    justify-content: center;
    width: min(64px, 100%);
    aspect-ratio: 1;
    border-radius: 50%;
    border: 2px solid rgba(var(--jbl-accent-rgb), 0.5);
    background: rgba(var(--jbl-accent-rgb), 0.1);
    color: var(--jbl-accent-text);
    font-size: 1.45rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    box-sizing: border-box;
    transition: background 120ms ease, transform 120ms ease;
  }
  .timers-kitchen .k-disc ha-icon {
    --mdc-icon-size: 24px;
  }
  .timers-kitchen .k-disc .spinner {
    width: 20px;
    height: 20px;
  }
  .timers-kitchen .k-quick-btn:hover:not(:disabled) .k-disc {
    background: rgba(var(--jbl-accent-rgb), 0.2);
  }
  .timers-kitchen .k-quick-btn:active:not(:disabled) .k-disc {
    transform: scale(0.95);
  }
  .timers-kitchen .k-quick-btn.pending .k-disc {
    background: var(--jbl-accent-fill);
    border-color: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
  }
  .timers-kitchen .k-quick-btn:disabled {
    cursor: default;
    opacity: 0.45;
  }
  .timers-kitchen .k-custom .k-disc {
    border-style: dashed;
    border-color: var(--jbl-border);
    background: transparent;
    color: var(--jbl-text);
  }
  .timers-kitchen .k-custom.open .k-disc {
    border-style: solid;
    border-color: var(--jbl-accent-fill);
    background: var(--jbl-accent-fill);
    color: var(--jbl-on-accent);
  }
  .timers-kitchen .k-cap {
    font-size: 0.75rem;
    color: var(--jbl-muted);
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ---- Custom form ---- */
  .timers-kitchen .k-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px;
    border-radius: var(--jbl-radius-sm);
    border: 1px solid rgba(var(--jbl-accent-rgb), 0.4);
    background: rgba(var(--jbl-accent-rgb), 0.05);
  }
  .timers-kitchen .k-form-row {
    display: flex;
    gap: 8px;
    align-items: flex-end;
  }
  .timers-kitchen .k-name {
    flex: 1 1 auto;
  }
  .timers-kitchen .k-minutes {
    flex: none;
    width: 84px;
  }
  .timers-kitchen .field input[type="text"],
  .timers-kitchen .field input[type="number"] {
    width: 100%;
  }
  .timers-kitchen .k-name-hint {
    margin-top: -4px;
    font-size: 0.8rem;
  }
  .timers-kitchen .k-show-left {
    align-self: flex-start;
  }
  .timers-kitchen .k-actions {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
  }
  .timers-kitchen .k-submit,
  .timers-kitchen .k-send {
    border-radius: 999px;
    padding: 8px 18px;
  }

  /* ---- Recent chips ---- */
  .timers-kitchen .k-recent {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .timers-kitchen .k-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .timers-kitchen .k-chip {
    display: inline-flex;
    align-items: center;
    max-width: 100%;
    border-radius: 999px;
    background: var(--jbl-surface);
    border: 1px solid var(--jbl-border);
    box-sizing: border-box;
  }
  .timers-kitchen .k-chip-restart {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    padding: 7px 4px 7px 10px;
    border: 0;
    border-radius: 999px 0 0 999px;
    background: transparent;
    cursor: pointer;
    font-size: 0.85rem;
    -webkit-touch-callout: none;
    user-select: none;
  }
  .timers-kitchen .k-chip-restart > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .timers-kitchen .k-chip-restart ha-icon {
    --mdc-icon-size: 16px;
    color: var(--jbl-accent-text);
  }
  .timers-kitchen .k-chip-restart:disabled {
    cursor: default;
    color: var(--jbl-disabled);
  }
  .timers-kitchen .k-chip-forget {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 28px;
    height: 28px;
    margin-right: 3px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--jbl-muted);
    cursor: pointer;
  }
  .timers-kitchen .k-chip-forget:hover {
    background: var(--jbl-border);
  }
  .timers-kitchen .k-chip-forget ha-icon {
    --mdc-icon-size: 16px;
  }
  .timers-kitchen .k-recent-hint {
    font-size: 0.75rem;
  }

  /* ---- Display (collapsible) ---- */
  .timers-kitchen .k-display {
    border: 1px solid var(--jbl-border);
    border-radius: var(--jbl-radius-sm);
  }
  .timers-kitchen .k-display > summary {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    cursor: pointer;
    list-style: none;
    border-radius: var(--jbl-radius-sm);
  }
  .timers-kitchen .k-display > summary::-webkit-details-marker {
    display: none;
  }
  .timers-kitchen .k-display > summary:focus-visible {
    outline: 2px solid var(--jbl-accent);
    outline-offset: 2px;
  }
  .timers-kitchen .k-display > summary:hover {
    background: var(--jbl-surface);
  }
  .timers-kitchen .k-display-icon {
    color: var(--jbl-accent-text);
  }
  .timers-kitchen .k-display-titles {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .timers-kitchen .k-display-title {
    font-weight: 500;
  }
  .timers-kitchen .k-display-hint {
    font-size: 0.8rem;
    color: var(--jbl-muted);
    overflow-wrap: anywhere;
  }
  .timers-kitchen .k-chevron {
    color: var(--jbl-muted);
    transition: transform 160ms ease;
  }
  .timers-kitchen .k-display[open] .k-chevron {
    transform: rotate(180deg);
  }
  .timers-kitchen .k-display[open] > summary {
    border-bottom: 1px solid var(--jbl-border);
    border-radius: var(--jbl-radius-sm) var(--jbl-radius-sm) 0 0;
  }
  .timers-kitchen .k-display-body {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 12px;
  }
  .timers-kitchen .k-messages,
  .timers-kitchen .k-compose,
  .timers-kitchen .k-clock {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .timers-kitchen .k-clock {
    padding-top: 12px;
    border-top: 1px solid var(--jbl-border);
  }
  .timers-kitchen .k-lcd {
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    letter-spacing: 0.08em;
    background: #111;
    color: #ff8a50;
    border-radius: var(--jbl-radius-sm);
    padding: 8px 10px;
    min-height: 1.3em;
    white-space: pre;
    overflow-x: auto;
    text-shadow: 0 0 6px rgba(255, 120, 60, 0.45);
  }
  .timers-kitchen .k-lcd.empty {
    color: rgba(255, 138, 80, 0.45);
    text-shadow: none;
  }
  .timers-kitchen .k-label-row {
    display: flex;
    justify-content: space-between;
    gap: 8px;
  }
  .timers-kitchen .k-label-row > label,
  .timers-kitchen .k-counter {
    font-size: 0.8rem;
    color: var(--jbl-muted);
  }
  .timers-kitchen .k-counter {
    font-variant-numeric: tabular-nums;
  }
  .timers-kitchen .k-counter.warn-text {
    color: var(--jbl-text);
  }
  .timers-kitchen .k-mode-detail {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .timers-kitchen .k-repeat-value {
    min-width: 84px;
  }
  .timers-kitchen .k-send-row {
    flex-wrap: wrap;
  }
  .timers-kitchen .k-send-row .k-reason {
    flex: 1 1 140px;
  }
  .timers-kitchen .k-clock-when {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  @container (max-width: 340px) {
    .timers-kitchen .k-quick {
      gap: 4px;
    }
    .timers-kitchen .k-disc {
      font-size: 1.2rem;
      border-width: 1.5px;
    }
    .timers-kitchen .k-hero {
      padding: 12px 8px 14px;
    }
    .timers-kitchen .k-hero-actions .btn {
      min-width: 0;
      flex: 1 1 0;
    }
    .timers-kitchen .k-minutes {
      width: 72px;
    }
    .timers-kitchen .k-message .k-row-icon {
      display: none;
    }
  }
`, Yn = "jbl-bar-countdown";
class vc extends HTMLElement {
  constructor() {
    super(...arguments), this._endsAt = NaN, this._total = null, this._kind = "text";
  }
  set endsAt(e) {
    const n = e ?? NaN;
    n === this._endsAt || Number.isNaN(n) && Number.isNaN(this._endsAt) || (this._endsAt = n, this.refresh());
  }
  get endsAt() {
    return Number.isNaN(this._endsAt) ? null : this._endsAt;
  }
  /** Full length in seconds (progress only). */
  set total(e) {
    e !== this._total && (this._total = e, this.refresh());
  }
  get total() {
    return this._total;
  }
  set kind(e) {
    e !== this._kind && (this._kind = e, this._fill = void 0, this.textContent = "", this.refresh());
  }
  get kind() {
    return this._kind;
  }
  connectedCallback() {
    this.refresh();
  }
  disconnectedCallback() {
    this._clear();
  }
  /** Whole seconds left (rounded up, never negative). */
  secondsLeft(e = Date.now()) {
    return Number.isNaN(this._endsAt) ? 0 : Math.max(0, Math.ceil((this._endsAt - e) / 1e3));
  }
  /** Repaint now and schedule the next repaint at the next whole second. */
  refresh() {
    this._clear();
    const e = Date.now(), n = Number.isNaN(this._endsAt) ? 0 : this._endsAt - e;
    if (this._kind === "progress") {
      this._fill || (this._fill = document.createElement("span"), this._fill.className = "fill", this.replaceChildren(this._fill));
      const s = this._total ?? 0, a = s > 0 ? Math.min(1, Math.max(0, 1 - n / (s * 1e3))) : 0, i = Math.round(a * 1e3) / 10;
      this._fill.style.width = `${i}%`, this.setAttribute("role", "progressbar"), this.setAttribute("aria-valuemin", "0"), this.setAttribute("aria-valuemax", "100"), this.setAttribute("aria-valuenow", String(Math.round(i)));
    } else {
      const s = Number.isNaN(this._endsAt) ? "" : ms(this.secondsLeft(e));
      this.textContent !== s && (this.textContent = s);
    }
    if (n > 0 && this.isConnected) {
      const s = n % 1e3 || 1e3;
      this._handle = setTimeout(() => this.refresh(), s + 10);
    }
  }
  _clear() {
    this._handle !== void 0 && clearTimeout(this._handle), this._handle = void 0;
  }
}
customElements.get(Yn) || customElements.define(Yn, vc);
function yc(t) {
  const e = $l(t);
  switch (t.config.layouts.timers) {
    case "kitchen":
      return nc(t, e);
    case "compact":
      return Vl(t, e);
    default:
      return El(t, e);
  }
}
const xc = [Dl, gc, ec];
var wc = Object.defineProperty, pn = (t, e, n, s) => {
  for (var a = void 0, i = t.length - 1, r; i >= 0; i--)
    (r = t[i]) && (a = r(e, n, a) || a);
  return a && wc(e, n, a), a;
};
async function _c() {
  if (customElements.get("ha-form")) return !0;
  try {
    await window.loadCardHelpers?.(), await customElements.get("hui-entities-card")?.getConfigElement?.();
  } catch {
  }
  if (customElements.get("ha-form")) return !0;
  const t = new Promise((e) => setTimeout(() => e(!1), 4e3));
  return Promise.race([customElements.whenDefined("ha-form").then(() => !0), t]);
}
function $c(t) {
  const e = { ...t };
  for (const [s, a] of Object.entries(e))
    (a === void 0 || a === "" || a === null) && delete e[s];
  if (e.compact === !1 && delete e.compact, e.keep_height === !1 && delete e.keep_height, e.layouts && typeof e.layouts == "object") {
    const s = Object.fromEntries(
      Object.entries(e.layouts).filter(
        ([a, i]) => L.includes(a) && typeof i == "string" && i !== oe[a][0]
      )
    );
    Object.keys(s).length ? e.layouts = s : delete e.layouts;
  }
  if (e.recent === !1 && delete e.recent, Array.isArray(e.tabs)) {
    let s = L.filter((a) => e.tabs.includes(a));
    s.length || (s = ["home"]), s.length === L.length ? delete e.tabs : e.tabs = s;
  }
  const n = e.tabs ?? [...L];
  return e.default_tab !== void 0 && (!n.includes(e.default_tab) || e.default_tab === n[0]) && delete e.default_tab, e;
}
const mn = class mn extends fe {
  setConfig(e) {
    this._config = { ...e };
  }
  connectedCallback() {
    super.connectedCallback(), this._haForm === void 0 && _c().then((e) => {
      this._haForm = e;
    });
  }
  _schema(e, n, s) {
    const a = L.map((r) => ({ value: r, label: e(`tab.${r}`) })), i = a.filter((r) => s.includes(r.value));
    return [
      { name: "entity", selector: { entity: { filter: { integration: G, domain: "media_player" } } } },
      { name: "name", selector: { text: {} } },
      { name: "compact", selector: { boolean: {} } },
      ...n ? [] : [
        { name: "tabs", selector: { select: { multiple: !0, mode: "list", options: a } } },
        { name: "default_tab", selector: { select: { mode: "dropdown", options: i } } },
        { name: "keep_height", selector: { boolean: {} } }
      ],
      {
        type: "expandable",
        name: "layouts",
        title: e("editor.layouts"),
        schema: (n ? ["home"] : s).map((r) => ({
          name: r,
          selector: {
            select: {
              mode: "dropdown",
              options: oe[r].map((l) => ({ value: l, label: e(`layout.${r}.${l}`) }))
            }
          }
        }))
      },
      {
        type: "expandable",
        name: "",
        title: e("editor.advanced"),
        flatten: !0,
        schema: [
          { name: "logo", selector: { text: {} } },
          { name: "recent", selector: { boolean: {} } }
        ]
      }
    ];
  }
  _update(e) {
    if (!this._config) return;
    const n = $c({ ...this._config, ...e });
    this._config = n, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: n }, bubbles: !0, composed: !0 }));
  }
  render() {
    if (!this.hass || !this._config) return d;
    const e = xe(ls(this.hass));
    if (this._haForm === void 0) return o`<div class="loading">${e("editor.loading")}</div>`;
    const n = this._config.tabs?.length ? L.filter((r) => this._config.tabs.includes(r)) : [...L], s = this._config.default_tab && n.includes(this._config.default_tab) ? this._config.default_tab : n[0], a = Object.fromEntries(
      L.map((r) => [r, this._config.layouts?.[r] ?? oe[r][0]])
    ), i = { ...this._config, tabs: n, default_tab: s, layouts: a };
    return this._haForm ? o`<ha-form
        .hass=${this.hass}
        .data=${i}
        .schema=${this._schema(e, this._config.compact === !0, n)}
        .computeLabel=${(r) => r.title ? r.title : L.includes(r.name) ? e(`tab.${r.name}`) : e(`editor.${r.name}`)}
        .computeHelper=${(r) => r.name === "name" ? e("editor.name_helper") : r.name === "recent" ? e("editor.recent_helper") : void 0}
        @value-changed=${(r) => this._update(r.detail.value)}
      ></ha-form>` : this._renderNative(e, i);
  }
  /** Plain HTML form for when ha-form cannot be loaded (very old or future HA, demo page). */
  _renderNative(e, n) {
    const s = qe(this.hass), a = n.tabs ?? [...L], i = (r, l) => {
      const u = l ? [...a, r] : a.filter((c) => c !== r);
      this._update({ tabs: L.filter((c) => u.includes(c)) });
    };
    return o`<div class="native">
      <label
        >${e("editor.entity")}
        <select @change=${(r) => this._update({ entity: r.target.value || void 0 })}>
          <option value="" ?selected=${!n.entity}>—</option>
          ${s.map((r) => o`<option value=${r} ?selected=${n.entity === r}>${r}</option>`)}
        </select>
      </label>
      <label
        >${e("editor.name")}
        <input
          type="text"
          .value=${n.name ?? ""}
          placeholder=${e("editor.name_helper")}
          @change=${(r) => this._update({ name: r.target.value })}
        />
      </label>
      <label class="check"
        ><input
          type="checkbox"
          .checked=${n.compact === !0}
          @change=${(r) => this._update({ compact: r.target.checked })}
        />${e("editor.compact")}</label
      >
      ${n.compact ? d : o`<label class="check"
            ><input
              type="checkbox"
              .checked=${n.keep_height === !0}
              @change=${(r) => this._update({ keep_height: r.target.checked })}
            />${e("editor.keep_height")}</label
          >`}
      ${n.compact ? d : o`<fieldset>
              <legend>${e("editor.tabs")}</legend>
              ${L.map(
      (r) => o`<label class="check"
                    ><input
                      type="checkbox"
                      .checked=${a.includes(r)}
                      @change=${(l) => i(r, l.target.checked)}
                    />${e(`tab.${r}`)}</label
                  >`
    )}
            </fieldset>
            <label
              >${e("editor.default_tab")}
              <select @change=${(r) => this._update({ default_tab: r.target.value })}>
                ${a.map(
      (r) => o`<option value=${r} ?selected=${(n.default_tab ?? a[0]) === r}>${e(`tab.${r}`)}</option>`
    )}
              </select>
            </label>`}
      <fieldset>
        <legend>${e("editor.layouts")}</legend>
        ${(n.compact ? ["home"] : a).map(
      (r) => o`<label
              >${e(`tab.${r}`)}
              <select
                @change=${(l) => this._update({ layouts: { ...n.layouts, [r]: l.target.value } })}
              >
                ${oe[r].map(
        (l) => o`<option value=${l} ?selected=${(n.layouts?.[r] ?? oe[r][0]) === l}>
                      ${e(`layout.${r}.${l}`)}
                    </option>`
      )}
              </select>
            </label>`
    )}
      </fieldset>
      <label class="check"
        ><input
          type="checkbox"
          .checked=${n.recent === !0}
          @change=${(r) => this._update({ recent: r.target.checked })}
        />${e("editor.recent")}</label
      >
      <div class="helper">${e("editor.recent_helper")}</div>
    </div>`;
  }
};
mn.styles = O`
    .loading,
    .helper {
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .native {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .native label {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .native label.check {
      flex-direction: row;
      align-items: center;
      gap: 8px;
    }
    .native select,
    .native input[type="text"] {
      font: inherit;
      padding: 6px 8px;
    }
    fieldset {
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
  `;
let ke = mn;
pn([
  Ie({ attribute: !1 })
], ke.prototype, "hass");
pn([
  ne()
], ke.prototype, "_config");
pn([
  ne()
], ke.prototype, "_haForm");
customElements.get(Et) || customElements.define(Et, ke);
var kc = Object.defineProperty, X = (t, e, n, s) => {
  for (var a = void 0, i = t.length - 1, r; i >= 0; i--)
    (r = t[i]) && (a = r(e, n, a) || a);
  return a && kc(e, n, a), a;
};
const Mt = {
  home: { icon: "mdi:home-outline", render: ur },
  sound: { icon: "mdi:tune-vertical", render: ho },
  timers: { icon: "mdi:timer-outline", render: yc },
  system: { icon: "mdi:cog-outline", render: rl }
}, Xn = 2e4, bn = class bn extends fe {
  constructor() {
    super(...arguments), this.compact = !1, this.preview = !1, this._tab = "home", this._errors = [], this._pendingVersion = 0, this._bandHints = {}, this._pending = new mi(), this._local = /* @__PURE__ */ new Map(), this._errorSeq = 0, this._tickWanted = !1, this._timeouts = /* @__PURE__ */ new Set(), this._bandLookups = /* @__PURE__ */ new Set(), this._watched = [], this._claimed = /* @__PURE__ */ new Set(), this._claiming = /* @__PURE__ */ new Set(), this._dialogFocused = !1;
  }
  /* ---------------- Lovelace API ---------------- */
  setConfig(e) {
    const n = Va(e, Ia()), s = this._config;
    this._config = n, this.compact = n.compact, (!s || s.default_tab !== n.default_tab || !n.tabs.includes(this._tab)) && (this._tab = n.default_tab);
  }
  static getConfigElement() {
    return document.createElement(Et);
  }
  static getStubConfig(e) {
    const n = e ? qe(e)[0] : void 0;
    return n ? { entity: n } : {};
  }
  getCardSize() {
    return this._config?.compact ? 6 : 10;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 12 };
  }
  /* ---------------- Lifecycle ---------------- */
  connectedCallback() {
    if (super.connectedCallback(), this._expireErrors(), this._pending.size) {
      this._pending.refresh(this.hass) && this._pendingVersion++;
      const e = this._pending.nextDeadline();
      e !== void 0 && this._scheduleRecheck(e - Date.now());
    }
    this.requestUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._stopTick();
    for (const e of this._timeouts) clearTimeout(e);
    this._timeouts.clear(), this._heightObserver?.disconnect(), this._observedCard = void 0;
  }
  shouldUpdate(e) {
    if (!this._config) return !1;
    if (!e.has("hass") || e.size > 1) return !0;
    const n = e.get("hass"), s = this.hass;
    return !n || !s || n.entities !== s.entities || n.devices !== s.devices || n.locale !== s.locale || n.themes !== s.themes || n.language !== s.language || this._pending.size && this._pending.refresh(s) || !this._discovered ? !0 : this._watched.some((a) => n.states[a] !== s.states[a]);
  }
  willUpdate(e) {
    e.has("hass") && this._pending.size && this._pending.refresh(this.hass), e.has("hass") && this.toggleAttribute("dark", this.hass?.themes?.darkMode === !0);
  }
  updated(e) {
    if (e.has("_tab")) {
      const n = this.renderRoot.querySelector(".content");
      n && (n.scrollTop = 0);
    }
    if (this._tickWanted ? this._startTick() : this._stopTick(), this._keepHeight(), this._rovingTabindex(), this._dialog && !this._dialogFocused) {
      this._dialogFocused = !0;
      const n = this.renderRoot.querySelector(".dialog");
      n?.querySelector(this._dialog.destructive ? ".btn.cancel" : ".btn.ok")?.focus(), n?.scrollIntoView?.({ block: "nearest" });
    }
  }
  /**
   * keep_height: on the default tab the card takes its natural height, which is remembered; on the
   * other tabs the card keeps that height and their content scrolls inside it (see .content).
   */
  _keepHeight() {
    const e = this._config;
    if (!e?.keep_height || e.compact) {
      this.removeAttribute("locked"), this._heightObserver?.disconnect(), this._observedCard = void 0;
      return;
    }
    if ((e.tabs.includes(this._tab) ? this._tab : e.tabs[0] ?? "home") === e.default_tab) {
      if (this.removeAttribute("locked"), typeof ResizeObserver > "u") {
        this._measureHeight();
        return;
      }
      const s = this.renderRoot.querySelector("ha-card");
      s && s !== this._observedCard && (this._heightObserver ??= new ResizeObserver(() => this._measureHeight()), this._heightObserver.disconnect(), this._heightObserver.observe(s), this._observedCard = s);
    } else this.style.getPropertyValue("--jbl-locked-height") && this.setAttribute("locked", "");
  }
  _measureHeight() {
    if (this.hasAttribute("locked")) return;
    const e = this.renderRoot.querySelector("ha-card")?.getBoundingClientRect().height ?? 0;
    e > 0 && this.style.setProperty("--jbl-locked-height", `${e}px`);
  }
  /** Radio groups (role=radiogroup): only the checked radio is a Tab stop; arrows move (see _onKeydown). */
  _rovingTabindex() {
    for (const e of this.renderRoot.querySelectorAll('[role="radiogroup"]')) {
      const n = Array.from(e.querySelectorAll('[role="radio"]')), s = n.filter((i) => !i.disabled), a = s.find((i) => i.getAttribute("aria-checked") === "true") ?? s[0];
      for (const i of n) i.tabIndex = i === a ? 0 : -1;
    }
  }
  /** Arrow / Home / End keys in radio groups: move to the next radio and select it. */
  _onKeydown(e) {
    const n = e.target?.closest?.('[role="radio"]'), s = n?.closest('[role="radiogroup"]');
    if (!n || !s) return;
    const a = Array.from(s.querySelectorAll('[role="radio"]')).filter((l) => !l.disabled), i = a.indexOf(n);
    if (i < 0) return;
    let r;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        r = (i + 1) % a.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        r = (i - 1 + a.length) % a.length;
        break;
      case "Home":
        r = 0;
        break;
      case "End":
        r = a.length - 1;
        break;
      default:
        return;
    }
    e.preventDefault(), r !== i && (a[r].focus(), a[r].click());
  }
  /* ---------------- Discovery ---------------- */
  _entities(e, n) {
    const s = [
      "button.jbl_timer_line_1",
      "button.jbl_message_line_1",
      "button.jbl_recent_timer_1",
      "button.jbl_recent_message_1",
      "switch.jbl_display_clock"
    ].map((r) => e.states[r] ? "1" : "0").join(""), a = [e.entities, e.devices, n, this._config?.recent, this._bandHints, s];
    if (this._discovered && this._discoveryKey?.every((r, l) => r === a[l])) return this._discovered;
    const i = ii(e, n, {
      bandHints: this._bandHints,
      includeUnregistered: this._config?.recent
    });
    return this._discoveryKey = a, this._discovered = i, this._watched = li(i), this._lookupBands(e, i.eqBandsGuessed), i;
  }
  /** Learn the index of renamed EQ band entities from the registry unique_id (once per entity). */
  _lookupBands(e, n) {
    const s = n.filter((a) => !this._bandLookups.has(a));
    s.length && (s.forEach((a) => this._bandLookups.add(a)), ci(e, s).then((a) => {
      Object.keys(a).length && (this._bandHints = { ...this._bandHints, ...a });
    }));
  }
  /* ---------------- Shared tab services ---------------- */
  _showError(e, n) {
    const s = ++this._errorSeq;
    this._errors = [...this._errors, { id: s, message: e, key: n, expires: Date.now() + Xn }].slice(-3), this._later(() => this._expireErrors(), Xn + 50);
  }
  _dismissError(e) {
    this._errors = this._errors.filter((n) => n.id !== e);
  }
  /** Drop strip errors past their time; errors shown next to their control stay. Re-arms itself. */
  _expireErrors() {
    if (!this._errors.length) return;
    const e = Date.now(), n = this._errors.filter((a) => a.expires > e || a.key !== void 0 && this._claimed.has(a.key));
    n.length !== this._errors.length && (this._errors = n);
    let s;
    for (const a of n) a.expires > e && (s === void 0 || a.expires < s) && (s = a.expires);
    s !== void 0 && this._later(() => this._expireErrors(), s - e + 50);
  }
  _renderInlineError(e, n) {
    const s = Array.isArray(e) ? e : [e];
    for (const i of s) this._claiming.add(i);
    const a = this._errors.filter((i) => i.key !== void 0 && s.includes(i.key));
    return a.length ? o`${a.map((i) => this._renderErrorStrip(i, n, !0))}` : d;
  }
  _scheduleRecheck(e) {
    this._later(() => {
      this._pending.refresh(this.hass) && this._pendingVersion++;
    }, Math.max(0, e) + 50);
  }
  _later(e, n) {
    const s = setTimeout(() => {
      this._timeouts.delete(s), e();
    }, n);
    this._timeouts.add(s);
  }
  async _call(e, n, s, a, i) {
    if (a && !s.offline)
      return this._showError(i("error.bar_unavailable")), !1;
    this._errors.some((c) => c.key === e) && (this._errors = this._errors.filter((c) => c.key !== e)), this._pending.start(e, s.value), this._pendingVersion++;
    let r = !1;
    try {
      await n(), r = !0;
    } catch (c) {
      let p;
      try {
        p = s.onError?.(c) || void 0;
      } catch {
        p = void 0;
      }
      this._showError(p ?? gi(c, i, this.hass), e);
    }
    const l = s.timeoutMs ?? bs;
    return this._pending.finish(e, r, this.hass, s.until, l) !== void 0 && this._scheduleRecheck(l), this._pendingVersion++, r;
  }
  _confirm(e) {
    const n = this._dialog;
    if (this._dialog = void 0, n?.resolve(!1), !n) {
      const s = this.shadowRoot?.activeElement;
      this._dialogOpener = s instanceof HTMLElement ? s : void 0;
    }
    return this._dialogFocused = !1, new Promise((s) => {
      this._dialog = { ...e, resolve: s };
    });
  }
  _closeDialog(e) {
    const n = this._dialog, s = this._dialogOpener;
    this._dialog = void 0, this._dialogOpener = void 0, n?.resolve(e), this.updateComplete.then(() => {
      s?.isConnected && s.focus();
    });
  }
  /** Escape closes the dialog; Tab and Shift+Tab stay inside it. */
  _onDialogKeydown(e) {
    if (e.key === "Escape") {
      e.preventDefault(), e.stopPropagation(), this._closeDialog(!1);
      return;
    }
    if (e.key !== "Tab") return;
    const n = Array.from(this.renderRoot.querySelectorAll(".dialog button:not([disabled])"));
    if (!n.length) return;
    const s = this.shadowRoot?.activeElement, a = s ? n.indexOf(s) : -1;
    e.preventDefault();
    let i;
    e.shiftKey ? i = a <= 0 ? n.length - 1 : a - 1 : i = a < 0 || a >= n.length - 1 ? 0 : a + 1, n[i].focus();
  }
  _moreInfo(e) {
    e && this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: e }, bubbles: !0, composed: !0 }));
  }
  _startTick() {
    this._tickTimer || (this._tickTimer = setInterval(() => this.requestUpdate(), 1e3));
  }
  _stopTick() {
    this._tickTimer && (clearInterval(this._tickTimer), this._tickTimer = void 0);
  }
  /** Build the context every tab renders from. Exposed for tests. */
  buildContext(e, n, s, a) {
    const i = xe(a), r = (f) => {
      if (f)
        return f.includes(".") ? f : f in we ? n[f] : void 0;
    }, l = (f) => {
      const v = r(f);
      return v ? e.states[v] : void 0;
    }, u = e.states[n.media_player], c = !u || u.state === "unavailable", p = l(n.command_running), h = {
      running: p?.state === "on",
      action: typeof p?.attributes.action == "string" ? p.attributes.action : null,
      source: typeof p?.attributes.source == "string" ? p.attributes.source : null
    }, b = new fi(
      e,
      n.media_player,
      n.volumeMax,
      n.cycles,
      () => this.hass ?? e
    );
    return {
      hass: e,
      config: s,
      entities: n,
      services: b,
      lang: a,
      t: i,
      stateOf: l,
      isAvailable: (f) => {
        const v = l(f);
        return v !== void 0 && v.state !== "unavailable";
      },
      barUnavailable: c,
      barOn: Bt(u),
      busy: h,
      now: Date.now(),
      wantTick: () => {
        this._tickWanted = !0;
      },
      call: (f, v, x = {}) => this._call(f, v, x, c, i),
      isPending: (f) => this._pending.isPending(f),
      pendingValue: (f) => this._pending.value(f),
      showError: (f, v) => this._showError(f, v),
      renderError: (f) => this._renderInlineError(f, i),
      confirm: (f) => this._confirm(f),
      local: (f, v) => {
        let x = this._local.get(f);
        return x || (x = v(), this._local.set(f, x)), x;
      },
      requestUpdate: () => this.requestUpdate(),
      moreInfo: (f) => this._moreInfo(f),
      formatNumber: (f, v) => ui(e.locale ?? a, f, v),
      formatTime: (f) => pi(e.locale, f, e.config?.time_zone),
      formatDuration: ms
    };
  }
  /* ---------------- Render ---------------- */
  render() {
    const e = this._config, n = this.hass;
    if (!e || !n) return d;
    this._tickWanted = !1;
    const s = ls(n), a = xe(s), i = si(n, e.entity);
    if (!i) return this._renderWarning(n, a, e.entity);
    if (!this._isJblBar(n, i)) return this._renderWarning(n, a, e.entity, !0);
    const r = this._entities(n, i), l = this.buildContext(n, r, e, s), u = this._visibleTabs(e, r), c = e.compact ? "home" : u.includes(this._tab) ? this._tab : u[0] ?? "home", p = !e.compact && u.length > 1;
    this._claiming = /* @__PURE__ */ new Set();
    const h = (Mt[c] ?? Mt.home).render(l);
    this._claimed = this._claiming;
    const b = this._dialog !== void 0;
    return o`
      <ha-card @keydown=${(f) => this._onKeydown(f)}>
        <div class="shell" ?inert=${b}>
          ${this._renderHeader(l)} ${p ? this._renderTabs(u, c, a) : d}
          ${l.barUnavailable ? o`<div class="strip offline" role="status">
                <ha-icon .icon=${"mdi:lan-disconnect"}></ha-icon><span class="grow">${a("banner.unavailable")}</span>
              </div>` : d}
          ${this._renderBusy(l)} ${this._renderErrors(a)}
          ${p ? o`<div class="content" id="jbl-panel" role="tabpanel" aria-labelledby=${`jbl-tab-${c}`}>${h}</div>` : o`<div class="content">${h}</div>`}
        </div>
        ${this._renderDialog(a)}
      </ha-card>
    `;
  }
  /**
   * A configured entity is drawn only when it is a jbl_bar_91 media player. An entity without a
   * registry entry (YAML or template player) is not one: a real bar always has a unique_id.
   */
  _isJblBar(e, n) {
    const s = e.entities?.[n];
    return s ? !s.platform || Jt.includes(s.platform) : !e.entities || Object.keys(e.entities).length === 0;
  }
  _visibleTabs(e, n) {
    const s = e.tabs.filter((a) => a === "timers" ? !!(n.timers || n.messages || n.display_clock) : !0);
    return s.length ? s : ["home"];
  }
  _renderWarning(e, n, s, a = !1) {
    const i = qe(e), r = i.length ? i.join(", ") : n("common.none"), l = a ? n("error.not_jbl", { entity: s ?? "", bars: r }) : s ? n("error.entity_not_found", { entity: s, bars: r }) : n("error.no_bar");
    return o`<ha-card>
      <div class="strip error warning" role="alert">
        <ha-icon .icon=${"mdi:alert-circle-outline"}></ha-icon><span class="grow">${l}</span>
      </div>
    </ha-card>`;
  }
  _deviceName(e) {
    if (e.config.name) return e.config.name;
    const n = e.entities.device_id ? e.hass.devices?.[e.entities.device_id] : void 0, s = n?.name_by_user || n?.name;
    if (s) return s;
    const a = e.stateOf(e.entities.media_player)?.attributes.friendly_name;
    return typeof a == "string" && a ? a : "JBL Bar 9.1";
  }
  _subtitle(e) {
    const { t: n } = e, s = e.stateOf(e.entities.media_player);
    if (!s || s.state === "unavailable") return n("header.unreachable");
    if (s.state === "off") return n("header.standby");
    const a = [];
    typeof s.attributes.source == "string" && s.attributes.source && a.push(s.attributes.source);
    const i = e.stateOf(e.entities.sound_mode)?.state, r = e.stateOf(e.entities.smart_mode)?.state;
    i === "smart" || i !== "standard" && r === "on" ? a.push(n("header.mode_smart")) : (i === "standard" || r === "off") && a.push(n("header.mode_standard"));
    const l = e.stateOf(e.entities.audio_format)?.state;
    return l && !D(l) ? a.push(l) : e.stateOf(e.entities.atmos_active)?.state === "on" && a.push("Dolby Atmos"), a.join(" · ");
  }
  _renderHeader(e) {
    const { t: n } = e, s = e.entities.media_player, a = xs(e);
    return o`
      <div class="header">
        ${this._config?.logo && this._config.logo !== "none" ? o`<div class="badge-jbl img" aria-hidden="true"><img src=${this._config.logo} alt="" /></div>` : o`<div class="badge-jbl" aria-hidden="true">
              <svg viewBox="0 0 30 14"><text x="15" y="12" text-anchor="middle" textLength="29" lengthAdjust="spacingAndGlyphs">JBL</text></svg>
            </div>`}
        <button type="button" class="titles" title=${n("header.details")} @click=${() => e.moreInfo(s)}>
          <span class="name">${this._deviceName(e)}</span>
          <span class="subtitle">${this._subtitle(e)}</span>
        </button>
        <button
          class="icon-btn power ${a.on ? "on" : ""} ${a.pending ? "pending" : ""}"
          ?disabled=${!a.enabled}
          aria-pressed=${String(a.on)}
          aria-busy=${a.pending ? "true" : "false"}
          aria-label=${a.name}
          title=${a.label}
          @click=${a.run}
        >
          <ha-icon .icon=${a.icon}></ha-icon>
        </button>
      </div>
    `;
  }
  _renderTabs(e, n, s) {
    const a = (r, l) => {
      this._tab = r, l && this.updateComplete.then(() => this.renderRoot.querySelector(`#jbl-tab-${r}`)?.focus());
    };
    return o`
      <div class="tabs" role="tablist" @keydown=${(r) => {
      const l = e.indexOf(n);
      let u;
      switch (r.key) {
        case "ArrowRight":
          u = (l + 1) % e.length;
          break;
        case "ArrowLeft":
          u = (l - 1 + e.length) % e.length;
          break;
        case "Home":
          u = 0;
          break;
        case "End":
          u = e.length - 1;
          break;
        default:
          return;
      }
      r.preventDefault(), a(e[u], !0);
    }}>
        ${e.map(
      (r) => o`
            <button
              class="tab"
              role="tab"
              id=${`jbl-tab-${r}`}
              aria-controls="jbl-panel"
              aria-selected=${String(r === n)}
              tabindex=${r === n ? "0" : "-1"}
              title=${s(`tab.${r}`)}
              @click=${() => a(r, !1)}
            >
              <ha-icon .icon=${Mt[r].icon}></ha-icon><span class="tab-label">${s(`tab.${r}`)}</span>
            </button>
          `
    )}
      </div>
    `;
  }
  _renderBusy(e) {
    if (!e.busy.running) return d;
    const { t: n } = e, s = Nt(e.stateOf(e.entities.calibration)?.state), a = s.kind === "running", i = e.busy.action ?? (a ? "calibrate" : null), r = rs(e.lang), l = i ? r[`action.${i}`] ?? n("action.unknown", { action: i }) : n("busy.generic");
    let u = i ? n("busy.running", { action: l }) : l;
    return a && s.key ? u += ` · ${n(`system.${s.key}`, s.vars)}` : e.busy.source === "remote" && i !== "calibrate" && (u += ` ${n("busy.from_remote")}`), o`<div class="strip busy" role="status" aria-live="polite">
      <span class="spinner" aria-hidden="true"></span>
      <span class="grow">${u}</span>
    </div>`;
  }
  _renderErrorStrip(e, n, s) {
    return o`<div class="strip error ${s ? "inline" : ""}" role="alert">
      <ha-icon .icon=${"mdi:alert-circle-outline"}></ha-icon>
      <span class="grow">${e.message}</span>
      <button
        class="icon-btn plain"
        aria-label=${n("common.dismiss")}
        title=${n("common.dismiss")}
        @click=${() => this._dismissError(e.id)}
      >
        <ha-icon .icon=${"mdi:close"}></ha-icon>
      </button>
    </div>`;
  }
  _renderErrors(e) {
    const n = Date.now(), s = this._errors.filter((a) => (a.key === void 0 || !this._claimed.has(a.key)) && a.expires > n);
    return s.length ? o`${s.map((a) => this._renderErrorStrip(a, e, !1))}` : d;
  }
  _renderDialog(e) {
    const n = this._dialog;
    return n ? o`<div
      class="overlay"
      @click=${(s) => {
      s.target === s.currentTarget && this._closeDialog(!1);
    }}
      @keydown=${(s) => this._onDialogKeydown(s)}
    >
      <div
        class="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="jbl-dialog-title"
        aria-describedby="jbl-dialog-message"
      >
        <h3 id="jbl-dialog-title">${n.title}</h3>
        <p id="jbl-dialog-message">${n.message}</p>
        <div class="actions">
          <button class="btn ghost cancel" @click=${() => this._closeDialog(!1)}>${e("common.cancel")}</button>
          <button class="btn ok ${n.destructive ? "danger filled" : "primary"}" @click=${() => this._closeDialog(!0)}>
            ${n.confirmLabel}
          </button>
        </div>
      </div>
    </div>` : d;
  }
};
bn.styles = [vi, yi, pr, fo, xc, ol];
let U = bn;
X([
  Ie({ attribute: !1 })
], U.prototype, "hass");
X([
  Ie({ type: Boolean, reflect: !0 })
], U.prototype, "compact");
X([
  Ie({ type: Boolean })
], U.prototype, "preview");
X([
  ne()
], U.prototype, "_config");
X([
  ne()
], U.prototype, "_tab");
X([
  ne()
], U.prototype, "_errors");
X([
  ne()
], U.prototype, "_dialog");
X([
  ne()
], U.prototype, "_pendingVersion");
X([
  ne()
], U.prototype, "_bandHints");
customElements.get(Ee) || customElements.define(Ee, U);
window.customCards = window.customCards || [];
window.customCards.some((t) => t.type === Ee) || window.customCards.push({
  type: Ee,
  name: "JBL Bar Card",
  description: "Control a JBL Bar 9.1 or a JBL One bar (e.g. Bar 1300MK2): source, volume, sound, timers, display messages and system status.",
  preview: !0,
  documentationURL: "https://github.com/VahaC/jbl-bar-card",
  getEntitySuggestion: (t, e) => {
    const n = t?.entities?.[e];
    return n?.platform !== void 0 && Jt.includes(n.platform) && e.startsWith("media_player.") ? { config: { type: `custom:${Ee}`, entity: e } } : null;
  }
});
console.info("%c JBL-BAR-CARD %c 0.2.1 ", "background:#d85a30;color:#fff;font-weight:700", "");
export {
  U as JblBarCard,
  Bt as isBarOn
};
