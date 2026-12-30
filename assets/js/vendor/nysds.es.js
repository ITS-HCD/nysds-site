import { LitElement as P, unsafeCSS as E, html as y, nothing as W } from "lit";
import { property as l, state as C, query as fo } from "lit/decorators.js";
import { ifDefined as _ } from "lit/directives/if-defined.js";
import { unsafeHTML as vd } from "lit/directives/unsafe-html.js";
/*!
   * New York State Design System v1.25.0
   * Description: A design system for New York State's digital products.
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
 */
/*!
  * New York State Design System v1.25.0
  * Description: A design system for New York State's digital products.
  * Repository: https://github.com/its-hcd/nysds
  * License: MIT
*/
let _d = 0;
function gd(s) {
  return `${s}-${Date.now()}-${_d++}`;
}
function J(s, e, t) {
  s.dispatchEvent(
    new CustomEvent(e, { detail: t, bubbles: !0, composed: !0 })
  );
}
function ue(s, e) {
  s.dispatchEvent(
    new Event(`nys-${e}`, { bubbles: !0, composed: !0 })
  );
}
function md(s) {
  return s.filter((e) => !!e);
}
const xd = {
  labelledby: "ariaLabelledByElements",
  describedby: "ariaDescribedByElements"
}, wd = {
  labelledby: "aria-label",
  describedby: "aria-description"
};
function Rs(s, e, t) {
  const n = md(t), o = xd[e], r = wd[e], i = s;
  if (o && o in s && (i[o] = n.length ? n : null), !r) return;
  const u = n.map((p) => p.textContent?.trim() ?? "").filter(Boolean).join(" ");
  u ? s.setAttribute(r, u) : s.removeAttribute(r);
}
const gc = (s) => {
  class e extends s {
    get idPrefix() {
      return this.localName || "nys-element";
    }
    ensureId() {
      this.id || (this.id = gd(this.idPrefix));
    }
    connectedCallback() {
      super.connectedCallback(), this.ensureId();
    }
  }
  return e;
}, I = /* @__PURE__ */ gc(P), mc = (s) => {
  class e extends gc(s) {
    constructor() {
      super(...arguments), this.__internals = null;
    }
    get internals() {
      if (this.__internals) return this.__internals;
      if (typeof this.attachInternals == "function")
        try {
          this.__internals = this.attachInternals();
        } catch {
          this.__internals = null;
        }
      return this.__internals;
    }
    get defaultRole() {
      return null;
    }
    setHostAria(n, o) {
      const r = this.internals;
      if (r && n in r) {
        r[n] = o;
        return;
      }
      const i = kd(n);
      o === null ? this.removeAttribute(i) : this.setAttribute(i, o);
    }
    reflectDefaultSemantics() {
      const n = this.defaultRole;
      n && this.setHostAria("role", n);
    }
    connectedCallback() {
      super.connectedCallback(), this.reflectDefaultSemantics();
    }
  }
  return e;
};
function kd(s) {
  if (s === "role") return "role";
  const e = s.replace(/^aria/, "");
  return "aria-" + e.charAt(0).toLowerCase() + e.slice(1);
}
const Cd = /* @__PURE__ */ mc(P), Ed = (s) => {
  const e = class extends mc(s) {
    constructor() {
      super(...arguments), this.__internalValidationMessage = "", this._showError = !1, this._errorSetByComponent = !1;
    }
    get internalValidationMessage() {
      return this.__internalValidationMessage;
    }
    set internalValidationMessage(o) {
      o !== this.__internalValidationMessage && (this.__internalValidationMessage = o, this.requestUpdate("internalValidationMessage"));
    }
    resolvedErrorMessage() {
      return this.errorMessage || this.internalValidationMessage;
    }
    /** Shows error message when true. Set by validation or manually. */
    get showError() {
      return this._showError;
    }
    set showError(o) {
      const r = this._showError;
      this._showError = !!o, this._errorSetByComponent = !1, this.requestUpdate("showError", r);
    }
    get componentErrorShowing() {
      return this._showError && this._errorSetByComponent;
    }
    // Internal validation uses this instead of the showError setter,
    // so a user-set showError is never overwritten.
    setComponentError(o) {
      if (o) {
        if (this._showError) return;
        this.showError = !0, this._errorSetByComponent = !0;
      } else this._errorSetByComponent && (this.showError = !1);
    }
    setFormValue(o) {
      this.internals?.setFormValue(o ?? null);
    }
    setValidityFromState(o, r, i) {
      const u = this.internals;
      if (!u) return;
      const p = Object.values(o).some(Boolean);
      p ? u.setValidity(o, r ?? "Invalid value", i) : u.setValidity({}), this.setHostAria("ariaInvalid", p ? "true" : "false");
    }
    clearValidity() {
      this.internals?.setValidity({}), this.setHostAria("ariaInvalid", "false");
    }
    checkValidity() {
      return this.internals?.checkValidity() ?? !0;
    }
    reportValidity() {
      return this.internals?.reportValidity() ?? !0;
    }
    formResetCallback() {
      this.showError = !1, this.internalValidationMessage = "", this.clearValidity();
    }
  };
  return e.formAssociated = !0, e;
}, Ct = /* @__PURE__ */ Ed(P);
/*!
   * █▄  █  █   █  █▀▀▀█  █▀▀▄  █▀▀▀█
   * █ █ █  █▄▄▄█  ▀▀▀▄▄  █   █ ▀▀▀▄▄
   * █  ▀█    █    █▄▄▄█  █▄▄▀  █▄▄▄█
   *
   * Icon Component v1.25.0
   * Part of the New York State Design System
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
*/
/*!
  * New York State Design System v1.25.0
  * Description: A design system for New York State's digital products.
  * Repository: https://github.com/its-hcd/nysds
  * License: MIT
*/
let $d = 0;
function Sd(s) {
  return `${s}-${Date.now()}-${$d++}`;
}
const Ad = (s) => {
  class e extends s {
    get idPrefix() {
      return this.localName || "nys-element";
    }
    ensureId() {
      this.id || (this.id = Sd(this.idPrefix));
    }
    connectedCallback() {
      super.connectedCallback(), this.ensureId();
    }
  }
  return e;
}, Dd = /* @__PURE__ */ Ad(P), la = globalThis.__nysIconRegistry ??= /* @__PURE__ */ new Map(), ur = globalThis.__nysIconWatchers ??= /* @__PURE__ */ new Map();
let nl = null, ol = null;
async function Ld() {
  return nl || (ol ??= import("./nys-icon.library-wZroun9P-DuwSpydd.js").then(
    (s) => nl = s.default
  ), ol);
}
function Td() {
  if (globalThis.__nysIconDefaultRegistered || la.has("default")) {
    globalThis.__nysIconDefaultRegistered = !0;
    return;
  }
  globalThis.__nysIconDefaultRegistered = !0, la.set("default", {
    resolver: async (s) => {
      if (!s) return;
      const e = (await Ld())[s];
      return e ? { type: "svg", content: e } : void 0;
    }
  });
}
function zd(s) {
  return Td(), la.get(s);
}
function sl(s, e) {
  ur.has(s) || ur.set(s, /* @__PURE__ */ new Set()), ur.get(s).add(e);
}
function rl(s, e) {
  ur.get(s)?.delete(e);
}
/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */
function il(s, e) {
  (e == null || e > s.length) && (e = s.length);
  for (var t = 0, n = Array(e); t < e; t++) n[t] = s[t];
  return n;
}
function Md(s, e) {
  var t = s == null ? null : typeof Symbol < "u" && s[Symbol.iterator] || s["@@iterator"];
  if (Array.isArray(s) && (t == null || t === (typeof Symbol < "u" && [][Symbol.iterator]) || t === []["@@iterator"])) return s;
  if (t != null) {
    var n, o, r, i, u = [], p = !0, b = !1;
    try {
      if (r = (t = t.call(s)).next, e !== 0) for (; !(p = (n = r.call(t)).done) && (u.push(n.value), u.length !== e); p = !0) ;
    } catch (g) {
      b = !0, o = g;
    } finally {
      try {
        if (!p && t.return != null && (i = t.return(), Object(i) !== i)) return;
      } finally {
        if (b) throw o;
      }
    }
    return u;
  }
}
function Id() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function Od(s, e) {
  return Md(s, e) || Rd(s, e) || Id();
}
function Rd(s, e) {
  if (s) {
    if (typeof s == "string") return il(s, e);
    var t = {}.toString.call(s).slice(8, -1);
    return t === "Object" && s.constructor && (t = s.constructor.name), t === "Map" || t === "Set" ? Array.from(s) : t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? il(s, e) : void 0;
  }
}
const xc = Object.entries, Bd = Object.keys, al = Object.setPrototypeOf, Pd = Object.isFrozen, wc = Object.getPrototypeOf, kc = Object.getOwnPropertyDescriptor;
let we = Object.freeze, oe = Object.seal, En = Object.create, Cc = typeof Reflect < "u" && Reflect, hr = Cc.apply, ca = Cc.construct;
we || (we = function(s) {
  return s;
});
oe || (oe = function(s) {
  return s;
});
hr || (hr = function(s, e) {
  for (var t = arguments.length, n = new Array(t > 2 ? t - 2 : 0), o = 2; o < t; o++) n[o - 2] = arguments[o];
  return s.apply(e, n);
});
ca || (ca = function(s) {
  for (var e = arguments.length, t = new Array(e > 1 ? e - 1 : 0), n = 1; n < e; n++) t[n - 1] = arguments[n];
  return new s(...t);
});
const nt = Y(Array.prototype.forEach), Fd = Y(Array.prototype.lastIndexOf), ll = Y(Array.prototype.pop), _s = Y(Array.prototype.push), cl = Y(Array.prototype.slice), Nd = Y(Array.prototype.splice), Eo = Array.isArray, Bi = ba(Set), Pi = Y(Set.prototype.add), gs = Y(Set.prototype.has), qd = Y(Set.prototype.delete), Vd = ba(Map), dl = Y(Map.prototype.get), ul = Y(Map.prototype.set), hn = Y(String.prototype.toLowerCase), Fi = Y(String.prototype.toString), Hd = Y(String.prototype.match), ms = Y(String.prototype.replace), Ni = Y(String.prototype.indexOf), Ud = Y(String.prototype.trim), jd = Y(Number.prototype.toString), Wd = Y(Boolean.prototype.toString), hl = typeof BigInt > "u" ? null : Y(BigInt.prototype.toString), yl = typeof Symbol > "u" ? null : Y(Symbol.prototype.toString), Ve = Y(Object.prototype.hasOwnProperty), xs = Y(Object.prototype.toString), Yd = RegExp.prototype.test, be = function(s, e) {
  return s instanceof RegExp && (s.lastIndex = 0), hr(Yd, s, [e]);
}, Vt = ba(TypeError);
function Y(s) {
  return function(e) {
    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++) n[o - 1] = arguments[o];
    return hr(s, e, n);
  };
}
function ba(s) {
  return function() {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return ca(s, t);
  };
}
function R(s, e) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : hn;
  if (al && al(s, null), !Eo(e)) return s;
  let n = e.length;
  for (; n--; ) {
    let o = e[n];
    if (typeof o == "string") {
      const r = t(o);
      r !== o && (Pd(e) || (e[n] = r), o = r);
    }
    s[o] = !0;
  }
  return s;
}
function Gd(s) {
  for (let e = 0; e < s.length; e++) Ve(s, e) || (s[e] = null);
  return s;
}
function yr(s) {
  const e = En(null);
  for (const n of xc(s)) {
    var t = Od(n, 2);
    const o = t[0], r = t[1];
    Ve(s, o) && (Eo(r) ? e[o] = Gd(r) : r && typeof r == "object" && r.constructor === Object ? e[o] = yr(r) : e[o] = r);
  }
  return e;
}
function Ds(s) {
  const e = En(null), t = Bd(s);
  let n = t.length;
  for (; n--; ) e[t[n]] = s[t[n]];
  return e;
}
function Kd(s) {
  switch (typeof s) {
    case "string":
      return s;
    case "number":
      return jd(s);
    case "boolean":
      return Wd(s);
    case "bigint":
      return hl ? hl(s) : "0";
    case "symbol":
      return yl ? yl(s) : "Symbol()";
    case "undefined":
      return xs(s);
    case "function":
    case "object": {
      if (s === null) return xs(s);
      const e = s, t = xt(e, "toString");
      if (typeof t == "function") {
        const n = t(e);
        return typeof n == "string" ? n : xs(n);
      }
      return xs(s);
    }
    default:
      return xs(s);
  }
}
function xt(s, e) {
  for (; s !== null; ) {
    const n = kc(s, e);
    if (n) {
      if (n.get) return Y(n.get);
      if (typeof n.value == "function") return Y(n.value);
    }
    s = wc(s);
  }
  function t() {
    return null;
  }
  return t;
}
function Zd(s, e) {
  for (; s !== null; ) {
    const t = kc(s, e);
    if (t) return t.get ? Y(t.get) : null;
    s = wc(s);
  }
  return null;
}
function Qd(s) {
  if (!s) return !1;
  try {
    return be(s, ""), !0;
  } catch {
    return !1;
  }
}
const pl = we([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), qi = we([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Vi = we([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), Xd = we([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), Hi = we([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), Jd = we([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), fl = we(["#text"]), bl = we([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Ui = we([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), vl = we([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), Js = we([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), eu = oe(/{{[\w\W]*|^[\w\W]*}}/g), tu = oe(/<%[\w\W]*|^[\w\W]*%>/g), nu = oe(/\${[\w\W]*/g), _l = oe(/{{|}}|\${|<%|%>/), ou = oe(/[^\t\n\f\r ]/), gl = oe(/\u0000/g), su = oe(/^data-[\-\w.\u00B7-\uFFFF]+$/), ru = oe(/^aria-[\-\w]+$/), ml = oe(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), iu = oe(/^(?:\w+script|data):/i), au = oe(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), lu = oe(/^html$/i), cu = oe(/^[a-z][.\w]*(-[.\w]+)+$/i), ji = oe(/<[/\w!]/g), du = oe(/<[/\w]/g), uu = oe(/<[/\w]|^-?>|--!?>|<!-$/g), hu = oe(/<\/no(script|embed|frames)/i), xl = oe(/\/>/i), yu = oe(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), pu = oe(/^[\r\n\t ]+/), U = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, fu = we(R({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), bu = we(R({}, ["textarea", "title"])), vu = we(R({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), _u = function() {
  return typeof window > "u" ? null : window;
}, gu = function(s, e) {
  if (typeof s != "object" || typeof s.createPolicy != "function") return null;
  let t = null;
  const n = "data-tt-policy-suffix";
  e && e.hasAttribute(n) && (t = e.getAttribute(n));
  const o = "dompurify" + (t ? "#" + t : "");
  try {
    return s.createPolicy(o, {
      createHTML(r) {
        return r;
      },
      createScriptURL(r) {
        return r;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + o + " could not be created."), null;
  }
}, wl = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, kn = function(s, e, t, n) {
  return Ve(s, e) && Eo(s[e]) ? R(n.base ? Ds(n.base) : {}, s[e], n.transform) : t;
}, Wi = function(s, e, t) {
  const n = Ve(s, e) ? s[e] : void 0;
  return n && typeof n == "object" ? yr(n) : t;
};
function Ec() {
  let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : _u();
  const e = (c) => Ec(c);
  if (e.version = "3.5.1", e.removed = [], !s || !s.document || s.document.nodeType !== U.document || !s.Element)
    return e.isSupported = !1, e;
  let t = s.document;
  const n = t, o = n.currentScript, r = s.HTMLTemplateElement, i = s.Node, u = s.Element, p = s.NodeFilter, b = s.DOMParser, g = s.MutationObserver, x = s.trustedTypes, k = u.prototype, T = xt(k, "remove"), me = xt(k, "removeChild"), Fe = xt(k, "removeAttributeNode"), St = xt(k, "nextSibling"), Se = xt(k, "childNodes"), ce = xt(k, "parentNode"), Kt = xt(k, "shadowRoot"), Zt = xt(k, "attributes"), Ze = i && i.prototype ? xt(i.prototype, "nodeType") : null, Ne = i && i.prototype ? xt(i.prototype, "nodeName") : null, Pn = i && i.prototype ? xt(i.prototype, "ownerDocument") : null, O = function(c) {
    return Ze ? Ze(c) : c.nodeType;
  }, he = function(c) {
    return Ne ? Ne(c) : c.nodeName;
  }, Fn = Zd(k, "namespaceURI"), At = function(c) {
    return Fn ? Fn(c) : c.namespaceURI;
  }, Ur = function(c) {
    return O(c) === U.element ? Zt(c) : null;
  };
  if (typeof r == "function") {
    const c = t.createElement("template");
    c.content && c.content.ownerDocument && (t = c.content.ownerDocument);
  }
  let q, Qe = "", Nn, qo = !1, Dt = 0;
  const Vo = function() {
    if (Dt > 0) throw Vt('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, Lt = function(c) {
    Vo(), Dt++;
    try {
      return q.createHTML(c);
    } finally {
      Dt--;
    }
  }, Ho = function(c) {
    return q && Yn ? Lt(c) : c;
  }, jr = function(c) {
    Vo(), Dt++;
    try {
      return q.createScriptURL(c);
    } finally {
      Dt--;
    }
  }, Wr = function() {
    return qo || (Nn = gu(x, o), qo = !0), Nn;
  }, Qt = t, qn = Qt.implementation, Yr = Qt.createNodeIterator, Gr = Qt.createDocumentFragment, Kr = Qt.getElementsByTagName, Zr = n.importNode;
  let L = wl();
  e.isSupported = typeof xc == "function" && typeof ce == "function" && qn && qn.createHTMLDocument !== void 0;
  const Qr = eu, Xr = tu, Jr = nu, ei = su, ti = ru, ni = iu, oi = au, si = cu;
  let Uo = ml, $ = null;
  const Vn = R({}, [
    ...pl,
    ...qi,
    ...Vi,
    ...Hi,
    ...fl
  ]);
  let S = null;
  const Hn = R({}, [
    ...bl,
    ...Ui,
    ...vl,
    ...Js
  ]);
  let ye = null, Tt = null, jo = null;
  const Re = Object.seal(En(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let Wo = !0, Un = !0, Yo = !1, jn = !0, Ae = !1, Xe = !0, Je = !1, Xt = !1, Jt = null, en = null, Wn = !1, lt = !1, tn = !1, Yn = !1, Go = !0, Ko = !1;
  const Zo = "user-content-";
  let Gn = !0, Kn = !1, De = null, et = null, ct = !1, tt = null;
  const Qo = R({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let Xo = null;
  const Jo = R({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let es = null;
  const ts = R({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), nn = "http://www.w3.org/1998/Math/MathML", on = "http://www.w3.org/2000/svg", ne = "http://www.w3.org/1999/xhtml";
  let dt = ne, Zn = !1, ns = null;
  const ri = R({}, [
    nn,
    on,
    ne
  ], Fi), ii = we(R({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Qn = null;
  const ai = we(R({}, ["annotation-xml"]));
  let Xn = null;
  const li = we(En(null)), ci = R({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let ut = null;
  const di = ["application/xhtml+xml", "text/html"], ui = "text/html";
  let A = null, zt = null, sn = null;
  const hi = t.createElement("form"), os = function(c) {
    return c instanceof RegExp || c instanceof Function;
  }, rn = function() {
    let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!c || typeof c != "object") && (c = {}), c = yr(c), ut = di.indexOf(c.PARSER_MEDIA_TYPE) === -1 ? ui : c.PARSER_MEDIA_TYPE, A = ut === "application/xhtml+xml" ? Fi : hn, $ = kn(c, "ALLOWED_TAGS", Vn, { transform: A }), S = kn(c, "ALLOWED_ATTR", Hn, { transform: A }), ns = kn(c, "ALLOWED_NAMESPACES", ri, { transform: Fi }), es = kn(c, "ADD_URI_SAFE_ATTR", ts, {
      transform: A,
      base: ts
    }), Xo = kn(c, "ADD_DATA_URI_TAGS", Jo, {
      transform: A,
      base: Jo
    }), tt = kn(c, "FORBID_CONTENTS", Qo, { transform: A }), Tt = kn(c, "FORBID_TAGS", En(null), { transform: A }), jo = kn(c, "FORBID_ATTR", En(null), { transform: A }), ct = Ve(c, "USE_PROFILES") ? c.USE_PROFILES && typeof c.USE_PROFILES == "object" ? yr(c.USE_PROFILES) : c.USE_PROFILES : !1, Wo = c.ALLOW_ARIA_ATTR !== !1, Un = c.ALLOW_DATA_ATTR !== !1, Yo = c.ALLOW_UNKNOWN_PROTOCOLS || !1, jn = c.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Ae = c.SAFE_FOR_TEMPLATES || !1, Xe = c.SAFE_FOR_XML !== !1, Je = c.WHOLE_DOCUMENT || !1, lt = c.RETURN_DOM || !1, tn = c.RETURN_DOM_FRAGMENT || !1, Yn = c.RETURN_TRUSTED_TYPE || !1, Wn = c.FORCE_BODY || !1, Go = c.SANITIZE_DOM !== !1, Ko = c.SANITIZE_NAMED_PROPS || !1, Gn = c.KEEP_CONTENT !== !1, Kn = c.IN_PLACE || !1, Uo = Qd(c.ALLOWED_URI_REGEXP) ? c.ALLOWED_URI_REGEXP : ml, dt = typeof c.NAMESPACE == "string" ? c.NAMESPACE : ne, Qn = Wi(c, "MATHML_TEXT_INTEGRATION_POINTS", ii), Xn = Wi(c, "HTML_INTEGRATION_POINTS", ai);
    const a = Wi(c, "CUSTOM_ELEMENT_HANDLING", li);
    if (ye = En(null), Ve(a, "tagNameCheck") && os(a.tagNameCheck) && (ye.tagNameCheck = a.tagNameCheck), Ve(a, "attributeNameCheck") && os(a.attributeNameCheck) && (ye.attributeNameCheck = a.attributeNameCheck), Ve(a, "allowCustomizedBuiltInElements") && typeof a.allowCustomizedBuiltInElements == "boolean" && (ye.allowCustomizedBuiltInElements = a.allowCustomizedBuiltInElements), oe(ye), Ae && (Un = !1), tn && (lt = !0), ct && ((Ve(c, "ALLOWED_TAGS") || Ve(c, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), $ = R({}, fl), S = En(null), ct.html === !0 && (R($, pl), R(S, bl)), ct.svg === !0 && (R($, qi), R(S, Ui), R(S, Js)), ct.svgFilters === !0 && (R($, Vi), R(S, Ui), R(S, Js)), ct.mathMl === !0 && (R($, Hi), R(S, vl), R(S, Js))), Re.tagCheck = null, Re.attributeCheck = null, Ve(c, "ADD_TAGS") && (typeof c.ADD_TAGS == "function" ? Re.tagCheck = c.ADD_TAGS : Eo(c.ADD_TAGS) && ($ === Vn && ($ = Ds($)), R($, c.ADD_TAGS, A))), Ve(c, "ADD_ATTR") && (typeof c.ADD_ATTR == "function" ? Re.attributeCheck = c.ADD_ATTR : Eo(c.ADD_ATTR) && (S === Hn && (S = Ds(S)), R(S, c.ADD_ATTR, A))), Ve(c, "ADD_FORBID_CONTENTS") && Eo(c.ADD_FORBID_CONTENTS) && (tt === Qo && (tt = Ds(tt)), R(tt, c.ADD_FORBID_CONTENTS, A)), Gn && ($["#text"] = !0), Je && R($, [
      "html",
      "head",
      "body"
    ]), $.table && ($.tbody = !0, delete Tt.tbody), c.TRUSTED_TYPES_POLICY) {
      if (typeof c.TRUSTED_TYPES_POLICY.createHTML != "function") throw Vt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof c.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Vt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const d = q;
      q = c.TRUSTED_TYPES_POLICY;
      try {
        Qe = Lt("");
      } catch (h) {
        throw q = d, h;
      }
    } else c.TRUSTED_TYPES_POLICY === null ? (q = void 0, Qe = "") : (q === void 0 && (q = Wr()), q && typeof Qe == "string" && (Qe = Lt("")));
    zt = we(c);
  }, ss = R({}, [
    ...qi,
    ...Vi,
    ...Xd
  ]), rs = R({}, [...Hi, ...Jd]), yi = function(c, a, d) {
    return a === ne ? c === "svg" : a === nn ? c === "svg" && (d === "annotation-xml" || Qn[d]) : !!ss[c];
  }, pi = function(c, a, d) {
    return a === ne ? c === "math" : a === on ? c === "math" && Xn[d] : !!rs[c];
  }, fi = function(c, a, d) {
    return a === on && !Xn[d] || a === nn && !Qn[d] ? !1 : !rs[c] && (ci[c] || !ss[c]);
  }, bi = function(c) {
    const a = At(c), d = hn(he(c)), h = ce(c);
    let f = dt, v = "template";
    return h && O(h) === U.element && (f = At(h), v = hn(he(h))), ns[a] ? a === on ? yi(d, f, v) : a === nn ? pi(d, f, v) : a === ne ? fi(d, f, v) : ut === "application/xhtml+xml" : !1;
  }, qe = function(c) {
    _s(e.removed, { element: c }), cs(c);
    try {
      ce(c).removeChild(c);
    } catch {
      if (T(c), !ce(c)) throw Vt("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, is = function(c, a, d) {
    try {
      Fe(c, a);
    } catch {
      try {
        c.removeAttribute(d);
      } catch {
      }
    }
  }, vi = function(c) {
    Mt(c);
    const a = Se(c);
    a && nt(cl(a), (d) => {
      try {
        me(c, d);
      } catch {
      }
    }), O(c) === U.element && Jn(c, !1);
  }, ht = function(c, a, d) {
    if (!d) try {
      d = a.getAttributeNode(c);
    } catch {
      d = null;
    }
    if (_s(e.removed, {
      attribute: d || null,
      from: a
    }), d) is(a, d, c);
    else try {
      a.removeAttribute(c);
    } catch {
    }
    if (c === "is")
      if (lt || tn) try {
        qe(a);
      } catch {
      }
      else try {
        a.setAttribute(c, "");
      } catch {
      }
  }, Jn = function(c, a) {
    const d = Zt(c);
    if (d)
      for (let h = d.length - 1; h >= 0; --h) {
        const f = d[h], v = f && f.name;
        typeof v == "string" && !(a && S[A(v)]) && is(c, f, v);
      }
  }, eo = function(c, a) {
    let d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const h = [c];
    for (; h.length > 0; ) {
      const f = h.pop();
      if (a(f) === !1) continue;
      if (d && O(f) === U.element) {
        const m = Kt(f);
        yt(m) && h.push(m);
      }
      const v = Se(f);
      if (v) for (let m = v.length - 1; m >= 0; --m) h.push(v[m]);
    }
  }, Mt = function(c) {
    eo(c, (a) => {
      O(a) === U.element && Jn(a, !0);
    });
  }, to = function(c) {
    const a = [];
    return eo(c, (d) => {
      a.push(d);
    }, !0), a;
  }, _i = function(c) {
    let a = null;
    return g && nt(c, (d) => {
      O(d) === U.element && A(he(d)) === "selectedcontent" && (a = a || new g(() => {
      }), a.observe(d, { childList: !0 }));
    }), a;
  }, gi = function(c) {
    nt(c.takeRecords(), (a) => {
      nt(a.addedNodes, Mt), nt(a.removedNodes, Mt);
    }), c.disconnect();
  }, mi = function(c, a) {
    const d = Bi();
    nt(to(c), (h) => {
      O(h) === U.element && Pi(d, h);
    }), nt(a, (h) => {
      O(h) === U.element && !gs(d, h) && Jn(h, !0);
    });
  }, as = function(c, a) {
    let d = !1;
    return nt(e.removed, (h) => {
      h.element && (d = d || h.element === c, Mt(h.element));
    }), mi(c, a), d;
  }, no = function(c, a) {
    vi(c), as(c, a);
  }, ls = 8, xi = function(c, a) {
    const d = De;
    let h = null;
    const f = () => (h || (h = Bi(), nt(a, (v) => {
      Pi(h, v);
    })), h);
    for (let v = 0; ; v++) {
      const m = to(c), w = [c];
      let z = !1;
      if (nt(m, (xe) => {
        O(xe) === U.documentFragment ? _s(w, xe) : !z && !gs(d, xe) && (z = gs(f(), xe));
      }), !z) return;
      if (v >= ls) throw Vt("the tree kept changing during in-place sanitization; refusing to return it");
      nt(w, (xe, fe) => {
        wi(xe, fe > 0, c, f());
      });
    }
  }, wi = function(c, a, d, h) {
    const f = an(c);
    let v;
    for (; v = f.nextNode(); )
      !gs(h, v) || gs(De, v) || (a && pe(L.uponSanitizeShadowNode, v, null), ro(v, d));
  }, ki = function(c) {
    if (!De) return;
    Pi(De, c);
    const a = dl(et, c);
    if (a !== void 0) {
      if (a >= ls) throw Vt("the tree kept changing during in-place sanitization; refusing to return it");
      ul(et, c, a + 1);
    }
  }, cs = function(c) {
    De && (qd(De, c), dl(et, c) === void 0 && ul(et, c, 0));
  }, ds = function(c, a) {
    return Xe ? c === "patchsrc" ? !0 : c === "for" && a !== "label" && a !== "output" : !1;
  }, Ci = function(c) {
    Xe && eo(c, (a) => {
      const d = O(a);
      if (d === U.processingInstruction || d === U.comment && be(du, a.data)) {
        try {
          T(a);
        } catch {
        }
        return !1;
      }
      if (d === U.element) {
        const h = a, f = A(he(a));
        try {
          h.hasAttribute && h.hasAttribute("patchsrc") && h.removeAttribute("patchsrc"), h.hasAttribute && h.hasAttribute("for") && ds("for", f) && h.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, us = function(c) {
    let a = null, d = null;
    if (Wn) c = "<remove></remove>" + c;
    else {
      const v = Hd(c, pu);
      d = v && v[0];
    }
    ut === "application/xhtml+xml" && dt === ne && (c = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + c + "</body></html>");
    const h = q ? Lt(c) : c;
    if (dt === ne) try {
      a = new b().parseFromString(h, ut);
    } catch {
    }
    if (!a || !a.documentElement) {
      a = qn.createDocument(dt, "template", null);
      try {
        a.documentElement.innerHTML = Zn ? Qe : h;
      } catch {
      }
    }
    const f = a.body || a.documentElement;
    return c && d && f.insertBefore(t.createTextNode(d), f.childNodes[0] || null), dt === ne ? Kr.call(a, Je ? "html" : "body")[0] : Je ? a.documentElement : f;
  }, an = function(c) {
    let a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const d = Pn ? Pn(c) : c.ownerDocument;
    return Yr.call(d || c, c, (a ? 0 : p.SHOW_ELEMENT) | p.SHOW_COMMENT | p.SHOW_TEXT | p.SHOW_PROCESSING_INSTRUCTION | p.SHOW_CDATA_SECTION, null);
  }, ln = function(c) {
    return c = ms(c, Qr, " "), c = ms(c, Xr, " "), c = ms(c, Jr, " "), c;
  }, oo = function(c) {
    var a;
    so(c);
    const d = (a = c.querySelectorAll) === null || a === void 0 ? void 0 : a.call(c, "template");
    d && nt(d, (h) => {
      yt(h.content) && oo(h.content);
    });
  }, Ei = "table,tbody,thead,tfoot,tr,colgroup", $i = R({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), Si = function(c) {
    var a;
    if (ut === "application/xhtml+xml") return;
    const d = (a = c.querySelectorAll) === null || a === void 0 ? void 0 : a.call(c, Ei);
    !d || d.length === 0 || nt(d, (h) => {
      nt(cl(Se(h)), (f) => {
        const v = O(f);
        if (!(v === U.text ? be(ou, f.data) : v === U.element && !$i[hn(he(f))])) return;
        let m = h;
        for (; m && hn(he(m)) !== "table"; ) m = m === c ? null : ce(m);
        const w = m && m !== c ? ce(m) : null;
        if (w) try {
          w.insertBefore(f, m);
        } catch {
        }
      });
    });
  }, so = function(c) {
    Si(c), c.normalize();
    const a = an(c, !0);
    let d = null, h = a.nextNode();
    for (; h; ) {
      let f = h.data;
      if (be(gl, f) && (f = ms(f, gl, ""), h.data = f), be(_l, f) && (f = ln(f), h.data = f), f && O(h) === U.text) {
        if (d) {
          const v = d.data, m = v[v.length - 1] + f[0];
          be(_l, m) && (d.data = ln(v + f[0]));
        }
        d = h;
      }
      h = a.nextNode();
    }
  }, cn = function(c) {
    const a = Ne ? Ne(c) : null;
    return typeof a != "string" || A(a) !== "form" ? !1 : typeof c.nodeName != "string" || typeof c.textContent != "string" || typeof c.removeChild != "function" || c.attributes !== Zt(c) || typeof c.removeAttribute != "function" || typeof c.removeAttributeNode != "function" || typeof c.getAttributeNode != "function" || typeof c.setAttribute != "function" || typeof c.namespaceURI != "string" || typeof c.insertBefore != "function" || typeof c.hasChildNodes != "function" || c.nodeType !== Ze(c) || c.childNodes !== Se(c);
  }, hs = function(c) {
    if (!Ze || typeof c != "object" || c === null) return null;
    try {
      const a = Ze(c);
      return typeof a == "number" ? a : null;
    } catch {
      return null;
    }
  }, yt = function(c) {
    return hs(c) === U.documentFragment;
  }, It = function(c) {
    return hs(c) !== null;
  };
  function pe(c, a, d) {
    c.length !== 0 && nt(c, (h) => {
      h.call(e, a, d, zt);
    });
  }
  const Ai = function(c, a) {
    const d = !!vu[a], h = !!fu[a];
    return !d && !h && !bu[a] || At(c) !== ne ? !1 : d ? c.hasChildNodes() : It(c.firstElementChild) ? !0 : h && typeof c.textContent == "string" && be(ji, c.textContent);
  }, Di = function(c, a, d, h) {
    return !!(Xe && d === U.element && !(a === "body" && ce(c) === h) && c.hasChildNodes() && !It(c.firstElementChild) && be(ji, c.textContent) && be(ji, c.innerHTML) || Xe && d === U.element && Ai(c, a) || d === U.processingInstruction || Xe && d === U.comment && be(uu, c.data));
  }, dn = function(c, a) {
    if (c instanceof RegExp) return be(c, a);
    if (c instanceof Function) {
      for (var d = arguments.length, h = new Array(d > 2 ? d - 2 : 0), f = 2; f < d; f++) h[f - 2] = arguments[f];
      return !!c(a, ...h);
    }
    return !1;
  }, Li = function(c, a, d) {
    if (!Tt[a] && fs(a) && dn(ye.tagNameCheck, a)) return !1;
    if (Gn && !tt[a] && !tt[hn(a)]) {
      const h = ce(c), f = Se(c);
      if (f && h && c !== d) {
        const v = f.length;
        for (let m = v - 1; m >= 0; --m) h.insertBefore(f[m], St(c));
      }
    }
    return qe(c), !0;
  }, ys = function(c, a, d, h) {
    return c.length === 0 ? a : a === d || a === h ? Ds(a) : a;
  }, Ot = function(c, a) {
    return c === a || ce(c) !== null ? !1 : (Kn && Mt(c), cs(c), !0);
  }, Ti = function(c, a) {
    if (ki(c), pe(L.beforeSanitizeElements, c, null), Ot(c, a)) return !0;
    if (cn(c))
      return qe(c), !0;
    const d = A(he(c)), h = O(c);
    if ($ = ys(L.uponSanitizeElement, $, Vn, Jt), pe(L.uponSanitizeElement, c, {
      tagName: d,
      allowedTags: $
    }), Ot(c, a)) return !0;
    if (Di(c, d, h, a))
      return qe(c), !0;
    if ((Tt[d] || !(Re.tagCheck instanceof Function && Re.tagCheck(d)) && !$[d]) && Li(c, d, a)) return !0;
    if (h === U.element && !bi(c) || (d === "noscript" || d === "noembed" || d === "noframes") && be(hu, c.innerHTML))
      return qe(c), !0;
    if (Ae && h === U.text) {
      const f = c.textContent, v = ln(f);
      f !== v && (_s(e.removed, { element: c.cloneNode() }), c.textContent = v);
    }
    return pe(L.afterSanitizeElements, c, null), Ot(c, a);
  }, ps = function(c, a, d) {
    if (jo[a] || ds(a, c) || Go && (a === "id" || a === "name") && (d in t || d in hi)) return !1;
    const h = S[a] || Re.attributeCheck instanceof Function && Re.attributeCheck(a, c);
    if (Un && be(ei, a) || Wo && be(ti, a)) return !0;
    if (!h) return fs(c) && dn(ye.tagNameCheck, c) && dn(ye.attributeNameCheck, a, c) || a === "is" && ye.allowCustomizedBuiltInElements && dn(ye.tagNameCheck, d);
    if (es[a]) return !0;
    const f = ms(d, oi, "");
    return be(Uo, f) || (a === "src" || a === "xlink:href" || a === "href") && c !== "script" && Ni(d, "data:") === 0 && Xo[c] || Yo && !be(ni, f) ? !0 : !d;
  }, zi = R({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), fs = function(c) {
    return !zi[hn(c)] && be(si, c);
  }, Mi = function(c, a, d, h) {
    if (q && typeof x == "object" && typeof x.getAttributeType == "function" && !d) switch (x.getAttributeType(c, a)) {
      case "TrustedHTML":
        return Lt(h);
      case "TrustedScriptURL":
        return jr(h);
    }
    return h;
  }, Ii = function(c, a, d, h) {
    try {
      return d ? c.setAttributeNS(d, a, h) : c.setAttribute(a, h), cn(c) ? (qe(c), !1) : !0;
    } catch {
      return ht(a, c), !1;
    }
  }, bs = function(c, a) {
    return Xe && be(yu, a) ? !0 : hn(c) === "attributename" && Ni(a, "href") !== -1;
  }, Oi = function(c, a) {
    if (pe(L.beforeSanitizeAttributes, c, null), Ot(c, a)) return;
    const d = Ur(c);
    if (!d || cn(c)) return;
    S = ys(L.uponSanitizeAttribute, S, Hn, en);
    const h = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: S,
      forceKeepAttr: void 0
    };
    let f = d.length;
    const v = A(he(c));
    for (; f--; ) {
      const m = d[f];
      if (!m) continue;
      const w = m.name, z = m.namespaceURI, xe = m.value, fe = A(w), Me = xe;
      let H = w === "value" ? Me : Ud(Me), M = !1;
      if (h.attrName = fe, h.attrValue = H, h.keepAttr = !0, h.forceKeepAttr = void 0, pe(L.uponSanitizeAttribute, c, h), H = h.attrValue, Ko && (fe === "id" || fe === "name") && Ni(H, Zo) !== 0 && (ht(w, c, m), H = Zo + H, M = !0), bs(w, H)) {
        ht(w, c, m);
        continue;
      }
      if (!h.forceKeepAttr) {
        if (!h.keepAttr) {
          ht(w, c, m);
          continue;
        }
        if (!jn && be(xl, H)) {
          ht(w, c, m);
          continue;
        }
        if (Ae && (H = ln(H)), !ps(v, fe, H)) {
          ht(w, c, m);
          continue;
        }
        H = Mi(v, fe, z, H), H !== Me && Ii(c, w, z, H) && M && ll(e.removed);
      }
    }
    pe(L.afterSanitizeAttributes, c, null), Ot(c, a);
  }, ro = function(c, a) {
    Ti(c, a), Oi(c, a), yt(c.content) && io(c.content);
  }, io = function(c) {
    let a = null;
    const d = an(c);
    for (pe(L.beforeSanitizeShadowDOM, c, null); a = d.nextNode(); )
      if (pe(L.uponSanitizeShadowNode, a, null), ro(a, c), O(a) === U.element) {
        const h = Kt(a);
        yt(h) && (ao(h), io(h));
      }
    Ae && so(c), pe(L.afterSanitizeShadowDOM, c, null);
  }, ao = function(c) {
    const a = [{
      node: c,
      shadow: null
    }];
    for (; a.length > 0; ) {
      const d = a.pop();
      if (d.shadow) {
        io(d.shadow);
        continue;
      }
      const h = d.node, f = O(h) === U.element, v = Se(h);
      if (v) for (let m = v.length - 1; m >= 0; --m) a.push({
        node: v[m],
        shadow: null
      });
      if (f) {
        const m = Ne ? Ne(h) : null;
        if (typeof m == "string" && A(m) === "template") {
          const w = h.content;
          yt(w) && a.push({
            node: w,
            shadow: null
          });
        }
      }
      if (f) {
        const m = Kt(h);
        yt(m) && a.push({
          node: null,
          shadow: m
        }, {
          node: m,
          shadow: null
        });
      }
    }
  }, Ri = function(c) {
    let a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, d = null, h = null, f = null, v = null;
    if (Zn = !c, Zn && (c = "<!-->"), typeof c != "string" && !It(c) && (c = Kd(c), typeof c != "string"))
      throw Vt("dirty is not a string, aborting");
    if (!e.isSupported) return c;
    Xt ? ($ = Jt, S = en) : rn(a), sn = zt, e.removed = [];
    const m = Kn && typeof c != "string" && It(c);
    let w = [];
    const z = De, xe = et;
    if (m) {
      Ci(c), w = to(c);
      const M = he(c);
      if (typeof M == "string") {
        const de = A(M);
        if (!$[de] || Tt[de])
          throw no(c, w), Vt("root node is forbidden and cannot be sanitized in-place");
      }
      if (cn(c))
        throw no(c, w), Vt("root node is clobbered and cannot be sanitized in-place");
      De = Bi(), et = Vd();
    } else if (It(c)) {
      d = us("<!---->");
      const M = d.ownerDocument;
      h = M.importNode(c, !0);
      const de = h.nodeType === U.element && At(h) === ne;
      de && M.body && h.nodeName === "BODY" ? (M.documentElement.replaceChild(h, M.body), d = h) : de && h.nodeName === "HTML" ? (M.replaceChild(h, M.documentElement), d = h) : d.appendChild(h), ao(d);
    } else {
      if (!lt && !Ae && !Je && c.indexOf("<") === -1) return Ho(c);
      if (d = us(c), !d) return lt ? null : Yn ? Qe : "";
    }
    d && Wn && qe(d.firstChild);
    const fe = m ? c : d;
    let Me = null;
    try {
      m && (Me = _i(w), ao(c));
      const M = an(fe);
      for (; f = M.nextNode(); ) ro(f, fe);
      m && xi(c, w);
    } catch (M) {
      throw m && no(c, w), M;
    } finally {
      Me && gi(Me), De = z, et = xe;
    }
    if (m) {
      if (as(c, w)) throw Vt("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Ae && oo(c), c;
    }
    if (lt) {
      if (Ae && oo(d), tn)
        for (v = Gr.call(d.ownerDocument); d.firstChild; ) v.appendChild(d.firstChild);
      else v = d;
      return (S.shadowroot || S.shadowrootmode) && (v = Zr.call(n, v, !0)), v;
    }
    Ae && so(d);
    let H = Je ? d.outerHTML : d.innerHTML;
    return Je && $["!doctype"] && d.ownerDocument && d.ownerDocument.doctype && d.ownerDocument.doctype.name && be(lu, d.ownerDocument.doctype.name) && (H = "<!DOCTYPE " + d.ownerDocument.doctype.name + `>
` + H), Ho(H);
  };
  return e.sanitize = function(c) {
    let a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const d = sn, h = $, f = S, v = e.removed;
    sn = null;
    try {
      return Ri(c, a);
    } finally {
      sn = d, d && (Xt || rn(d), $ = h, S = f, e.removed = v);
    }
  }, e.setConfig = function() {
    let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    rn(c), Xt = !0, Jt = $, en = S;
  }, e.clearConfig = function() {
    zt = null, Xt = !1, Jt = null, en = null, q = Nn, Qe = "";
  }, e.isValidAttribute = function(c, a, d) {
    zt || rn({});
    const h = A(c), f = A(a);
    return typeof d == "string" && (bs(a, d) || !jn && be(xl, d)) ? !1 : ps(h, f, d);
  }, e.addHook = function(c, a) {
    typeof a == "function" && Ve(L, c) && _s(L[c], a);
  }, e.removeHook = function(c, a) {
    if (Ve(L, c)) {
      if (a !== void 0) {
        const d = Fd(L[c], a);
        return d === -1 ? void 0 : Nd(L[c], d, 1)[0];
      }
      return ll(L[c]);
    }
  }, e.removeHooks = function(c) {
    Ve(L, c) && (L[c] = []);
  }, e.removeAllHooks = function() {
    L = wl();
  }, e;
}
var mu = Ec();
const Yi = /* @__PURE__ */ new Map(), kl = /* @__PURE__ */ new Map();
function $c(s, e) {
  const t = mu.sanitize(s, {
    USE_PROFILES: { svg: !0, svgFilters: !0 },
    FORBID_TAGS: ["script", "use"],
    // <use> can SSRF to external hrefs
    FORBID_ATTR: ["onload", "onerror", "onbegin", "href", "xlink:href"]
  }), n = new DOMParser().parseFromString(t, "image/svg+xml").documentElement;
  if (!(n instanceof SVGElement))
    throw new Error(`Invalid SVG from ${e}`);
  return n;
}
async function xu(s) {
  const e = await fetch(s);
  if (!e.ok)
    throw new Error(`Failed to load icon: ${e.status}`);
  return $c(await e.text(), s);
}
async function Cl(s) {
  return Yi.has(s) || Yi.set(s, xu(s)), (await Yi.get(s)).cloneNode(!0);
}
function wu(s) {
  let e = kl.get(s);
  return e || (e = $c(s, "inline SVG source"), kl.set(s, e)), e.cloneNode(!0);
}
const ku = ":host{display:inline-block;width:fit-content;height:fit-content;--_nys-icon-size: var( --nys-icon-size, .7em );box-sizing:content-box!important;vertical-align:middle}@supports (font-size: 1cap){:host{--_nys-icon-size: var(--nys-icon-size, 1cap)}}.nys-icon--svg{width:var(--_nys-icon-size, 1em);height:var(--_nys-icon-size, 1em);display:block;white-space:nowrap}.nys-icon--xs{width:calc(var(--_nys-icon-size) * .75);height:calc(var(--_nys-icon-size) * .75)}.nys-icon--sm{width:calc(var(--_nys-icon-size) * .875);height:calc(var(--_nys-icon-size) * .875)}.nys-icon--md{width:var(--_nys-icon-size);height:var(--_nys-icon-size)}.nys-icon--lg{width:calc(var(--_nys-icon-size) * 1.125);height:calc(var(--_nys-icon-size) * 1.125)}.nys-icon--xl{width:calc(var(--_nys-icon-size) * 1.25);height:calc(var(--_nys-icon-size) * 1.25)}.nys-icon--2xl{width:calc(var(--_nys-icon-size) * 1.5);height:calc(var(--_nys-icon-size) * 1.5)}.nys-icon--3xl{width:calc(var(--_nys-icon-size) * 1.875);height:calc(var(--_nys-icon-size) * 1.875)}.nys-icon--4xl{width:calc(var(--_nys-icon-size) * 2.25);height:calc(var(--_nys-icon-size) * 2.25)}.nys-icon--5xl{width:calc(var(--_nys-icon-size) * 3);height:calc(var(--_nys-icon-size) * 3)}.nys-icon--12{width:.75rem;height:.75rem}.nys-icon--14{width:.875rem;height:.875rem}.nys-icon--16{width:1rem;height:1rem}.nys-icon--18{width:1.125rem;height:1.125rem}.nys-icon--20{width:1.25rem;height:1.25rem}.nys-icon--24{width:1.5rem;height:1.5rem}.nys-icon--32{width:2rem;height:2rem}.nys-icon--40{width:2.5rem;height:2.5rem}.nys-icon--50{width:3.125rem;height:3.125rem}.nys-icon--flip-horizontal{transform:scaleX(-1)}.nys-icon--flip-vertical{transform:scaleY(-1)}.nys-icon--flip-both{transform:scale(-1)}:host([hidden]){display:none}";
var Cu = Object.defineProperty, In = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Cu(e, t, o), o;
}, ws;
const mn = (ws = class extends Dd {
  constructor() {
    super(...arguments), this.name = "", this.library = "default", this.ariaLabel = "", this.rotate = "0", this.flip = "", this.color = "", this.size = "md", this._svg = null, this._loadSeq = 0, this._loadPromise = null;
  }
  /** Resolves when the current icon load (if any) is complete. */
  get updateComplete() {
    return (async () => {
      const s = await super.updateComplete;
      return await this._loadPromise, s;
    })();
  }
  connectedCallback() {
    super.connectedCallback(), this._reflectHostSemantics(), sl(this.library, this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), rl(this.library, this);
  }
  /** Called by the icon library registry when the current library changes. */
  redraw() {
    this._loadIcon();
  }
  /**
   * Lit calls firstUpdated after the first render, once all reactive
   * properties (including those set from the template) are resolved.
   * This guarantees the initial _loadIcon runs with the correct name
   * and library values, avoiding the race where updated() might not
   * fire for properties that equal their defaults.
   */
  firstUpdated() {
    this._loadIcon();
  }
  updated(s) {
    if (s.has("name") && !ws._validName.test(this.name)) {
      console.warn(`nys-icon: invalid name "${this.name}" \u2014 ignored`), this._svg = null;
      return;
    }
    if (s.has("name") || s.has("library")) {
      if (s.has("library")) {
        const e = s.get("library");
        e && rl(e, this), sl(this.library, this);
      }
      this._loadIcon();
    }
    this._svg && (s.has("ariaLabel") || s.has("rotate") || s.has("flip") || s.has("color") || s.has("size")) ? this._applyAttributes(this._svg) : s.has("ariaLabel") && this._reflectHostSemantics();
  }
  _loadIcon() {
    const s = ++this._loadSeq;
    this._loadPromise = (async () => {
      const e = zd(this.library);
      if (!e || !this.name) {
        this._svg = null;
        return;
      }
      try {
        const t = await e.resolver(this.name);
        if (s !== this._loadSeq) return;
        if (!t) {
          this._svg = null;
          return;
        }
        const n = typeof t == "string" ? await Cl(t) : t.type === "url" ? await Cl(t.href) : wu(t.content);
        if (s !== this._loadSeq) return;
        e.mutator?.(n), this._applyAttributes(n), this._svg = n;
      } catch {
        s === this._loadSeq && (this._svg = null);
      }
    })();
  }
  _applyAttributes(s) {
    s.setAttribute("role", "img"), this.ariaLabel ? (s.setAttribute("aria-label", this.ariaLabel), s.removeAttribute("aria-hidden")) : (s.setAttribute("aria-hidden", "true"), s.removeAttribute("aria-label")), this.rotate && this.rotate !== "0" ? s.style.rotate = `${this.rotate}deg` : s.style.removeProperty("rotate"), s.style.color = this.color || "currentcolor", s.classList.add(`nys-icon--${this.size}`), s.classList.add("nys-icon--svg"), this.flip && s.classList.add(`nys-icon--flip-${this.flip}`), this._reflectHostSemantics();
  }
  /**
   * Reflects the icon's accessible state onto the host:
   * - Labeled icon  -> role="img" + aria-label, no aria-hidden.
   * - Decorative    -> aria-hidden="true", no role/label.
   *
   * These are reflected as host *attributes* (rather than via
   * ElementInternals) on purpose: aria-hidden / role / aria-label in
   * attribute form have universal, consistent assistive-technology support,
   * whereas AT support for these states set through ElementInternals is still
   * uneven across browser/screen-reader combinations. The host role/label
   * therefore depend on runtime state (ariaLabel), so defaultRole stays null.
   */
  _reflectHostSemantics() {
    this.ariaLabel ? (this.setAttribute("role", "img"), this.setAttribute("aria-label", this.ariaLabel), this.removeAttribute("aria-hidden")) : (this.removeAttribute("role"), this.removeAttribute("aria-label"), this.setAttribute("aria-hidden", "true"));
  }
  render() {
    return this._svg ? y`${this._svg}` : null;
  }
}, ws.styles = E(ku), ws._validName = /^[a-zA-Z0-9_-]+$/, ws);
In([
  l({ type: String, reflect: !0 })
], mn.prototype, "name");
In([
  l({ type: String, reflect: !0 })
], mn.prototype, "library");
In([
  l({ type: String })
], mn.prototype, "ariaLabel");
In([
  l({ type: String })
], mn.prototype, "rotate");
In([
  l({ type: String })
], mn.prototype, "flip");
In([
  l({ type: String })
], mn.prototype, "color");
In([
  l({ type: String })
], mn.prototype, "size");
In([
  C()
], mn.prototype, "_svg");
let Eu = mn;
customElements.get("nys-icon") || customElements.define("nys-icon", Eu);
const Sc = ':host{display:block;--_nys-accordion-border-radius: var(--nys-radius-md, 4px);--_nys-accordion-border-width: var(--nys-border-width-md, 2px);--_nys-accordion-border-color: var(--nys-color-neutral-50, #ededed);--_nys-accordion-padding--x: var(--nys-space-250, 20px);--_nys-accordion-padding--y: var(--nys-space-200, 16px);--_nys-accordion-outline-width: var(--nys-border-width-md, 2px);--_nys-accordion-outline-offset: var(--nys-space-2px, 2px);--_nys-accordion-outline-color: var(--nys-color-focus, #004dd1);--_nys-accordion-gap: var(--nys-space-100, 8px);--_nys-accordion-color--header: var( --nys-accordion-color--header, var(--nys-color-text, #1b1b1b) );--_nys-accordion-background-color--header: var( --nys-accordion-background-color--header, var(--nys-color-neutral-50, #ededed) );--_nys-accordion-background-color--header--hover: var( --nys-accordion-background-color--header--hover, var(--nys-color-neutral-100, #d0d0ce) );--_nys-accordionitem-gap: var(--nys-space-200, 16px);--_nys-accordionitem-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-accordionitem-padding: var( --nys-accordionitem-padding, var(--nys-space-200, 16px) var(--nys-space-250, 20px) );--_nys-accordion-content-max-width: var( --nys-accordion-content-max-width, 80ch );--_nys-accordion-font-size: var(--nys-font-size-ui-xl, 20px);--_nys-accordion-font-weight: var(--nys-font-weight-bold, 700);--_nys-accordion-line-height: var(--nys-font-lineheight-ui-xl, 28px);--_nys-accordion-letter-spacing: var(--nys-font-letterspacing-ui-xl, .017px);--_nys-accordion-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) )}:host([hidden]){display:none}::slotted(p),p{margin:0!important}.nys-accordionitem{font-family:var(--_nys-accordion-font-family);font-size:var(--_nys-accordion-font-size);font-weight:var(--_nys-accordion-font-weight);line-height:var(--_nys-accordion-line-height);letter-spacing:var(--_nys-accordion-letter-spacing);display:flex;flex-direction:column}.nys-accordionitem__title{margin:0;font:inherit;color:inherit;display:flex;flex:1;align-self:stretch}.nys-accordionitem__heading{all:unset;color:var(--_nys-accordion-color--header);flex:1;gap:var(--_nys-accordionitem-gap);display:flex;padding:var(--_nys-accordion-padding--y) var(--_nys-accordion-padding--x);align-items:center;align-self:stretch;border-radius:var(--_nys-accordion-border-radius);background-color:var(--_nys-accordion-background-color--header);cursor:pointer;transition:.05s all ease-in-out}.nys-accordionitem__heading:hover{border-radius:var(--_nys-accordion-border-radius);background-color:var(--_nys-accordion-background-color--header--hover)}.nys-accordionitem__heading:focus-visible{outline-offset:var(--_nys-accordion-outline-offset);outline:solid var(--_nys-accordion-outline-width) var(--_nys-accordion-outline-color);position:relative;z-index:1}.nys-accordionitem__heading .nys-accordionitem__heading-title{flex:1}.nys-accordionitem__content{height:0;overflow:hidden;transition:all .3s cubic-bezier(.4,0,.2,1) 0ms;visibility:hidden}.nys-accordionitem__content[hidden]{display:none}.nys-accordionitem__content.expanded{visibility:visible}.nys-accordionitem__content-slot-container{display:flex;flex-direction:column;gap:var(--_nys-accordion-gap);align-self:stretch;padding:var(--_nys-accordionitem-padding);background-color:var(--_nys-accordionitem-background-color)}.nys-accordionitem__content-slot-container-text{max-width:var(--_nys-accordion-content-max-width)}.expand-icon{transition:all .3s cubic-bezier(.4,0,.2,1) 0ms}:host([expanded]) .expand-icon{transform:rotate(180deg)}:host([bordered][expanded]) .nys-accordionitem__heading{border-radius:var(--_nys-accordion-border-radius) var(--_nys-accordion-border-radius) 0 0}:host([bordered]) .nys-accordionitem__content-slot-container{border:var(--_nys-accordion-border-width) solid var(--_nys-accordion-border-color);border-top:none;border-radius:0 0 var(--_nys-accordion-border-radius) var(--_nys-accordion-border-radius)}.nys-accordion{display:flex;flex-direction:column;gap:var(--_nys-accordion-gap)}';
var $u = Object.defineProperty, To = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && $u(e, t, o), o;
};
const Su = "h3", Au = ["h2", "h3", "h4", "h5", "h6"];
function El(s) {
  if (typeof s != "string") return null;
  const e = s.trim().toLowerCase();
  return Au.includes(e) ? e : null;
}
const Ea = class Ea extends I {
  constructor() {
    super(...arguments), this.id = "", this.heading = "", this.headingLevel = void 0, this.expanded = !1, this.bordered = !1;
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback();
  }
  firstUpdated() {
    const e = this.shadowRoot?.querySelector("slot");
    this.expanded && e && e.addEventListener("slotchange", () => {
      this._updateHeight();
    });
  }
  updated(e) {
    (e.has("expanded") || e.has("bordered")) && this._updateHeight();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  /** The item's own level, else the parent accordion's, else `h3`. */
  _resolveHeadingLevel() {
    const e = El(this.headingLevel);
    if (e) return e;
    const t = this.closest("nys-accordion");
    return El(t?.headingLevel) ?? Su;
  }
  _dispatchEvent() {
    this.dispatchEvent(
      new CustomEvent("nys-accordionitem-toggle", {
        detail: { id: this.id, heading: this.heading, expanded: this.expanded },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _handleExpand() {
    this.expanded = !this.expanded, this._updateHeight(), this._dispatchEvent();
  }
  _updateHeight() {
    this._contentContainer && (this.expanded ? requestAnimationFrame(() => {
      const e = this._contentContainer.scrollHeight;
      this._contentContainer.style.height = `${e}px`;
    }) : (this._contentContainer.style.height = "0", this._contentContainer.style.overflow = "hidden"));
  }
  /**
   * Helper Render Functions
   * --------------------------------------------------------------------------
   */
  /** Wraps the toggle button in a real heading, per the WAI-ARIA accordion pattern. */
  _renderHeading(e) {
    const t = "nys-accordionitem__title";
    switch (this._resolveHeadingLevel()) {
      case "h2":
        return y`<h2 class=${t}>${e}</h2>`;
      case "h4":
        return y`<h4 class=${t}>${e}</h4>`;
      case "h5":
        return y`<h5 class=${t}>${e}</h5>`;
      case "h6":
        return y`<h6 class=${t}>${e}</h6>`;
      default:
        return y`<h3 class=${t}>${e}</h3>`;
    }
  }
  render() {
    const e = `${this.id}-content`, t = y`<button
      class="nys-accordionitem__heading"
      type="button"
      @click=${this._handleExpand}
      aria-expanded=${this.expanded ? "true" : "false"}
      aria-controls=${e}
    >
      <span class="nys-accordionitem__heading-title">${this.heading}</span>
      <nys-icon class="expand-icon" name="chevron_down" size="24"></nys-icon>
    </button>`;
    return y`
      <div class="nys-accordionitem">
        ${this._renderHeading(t)}
        <!-- Plain container on purpose: aria-expanded already conveys the
             state, so no region role or extra ARIA is needed. -->
        <div
          id=${e}
          class="nys-accordionitem__content ${this.expanded ? "expanded" : "collapsed"}"
          ?hidden=${!this.expanded}
          @nys-child-resize=${this._updateHeight}
        >
          <div class="nys-accordionitem__content-slot-container">
            <div class="nys-accordionitem__content-slot-container-text">
              <slot></slot>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
Ea.styles = E(Sc);
let pn = Ea;
To([
  l({ type: String, reflect: !0 })
], pn.prototype, "id");
To([
  l({ type: String })
], pn.prototype, "heading");
To([
  l({ type: String, reflect: !0 })
], pn.prototype, "headingLevel");
To([
  l({ type: Boolean, reflect: !0 })
], pn.prototype, "expanded");
To([
  l({ type: Boolean, reflect: !0 })
], pn.prototype, "bordered");
To([
  fo(".nys-accordionitem__content")
], pn.prototype, "_contentContainer");
customElements.get("nys-accordionitem") || customElements.define("nys-accordionitem", pn);
var Du = Object.defineProperty, Ir = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Du(e, t, o), o;
};
const $a = class $a extends I {
  constructor() {
    super(...arguments), this.id = "", this.singleSelect = !1, this.bordered = !1, this.headingLevel = "h3";
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback();
  }
  updated(e) {
    e.has("bordered") && this._applyBordered(), e.has("headingLevel") && this._notifyHeadingLevel();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _getAccordionItems() {
    return (this.shadowRoot?.querySelector("slot")?.assignedElements() || []).filter(
      (n) => n.tagName.toLowerCase() === "nys-accordionitem"
    );
  }
  _onAccordionToggle(e) {
    if (!this.singleSelect) return;
    const t = e.detail.id;
    e.detail.expanded && this._getAccordionItems().forEach((o) => {
      o.id !== t && o.expanded && (o.expanded = !1);
    });
  }
  _applyBordered() {
    this._getAccordionItems().forEach((e) => {
      e.bordered = this.bordered;
    });
  }
  /**
   * Items read the group's `headingLevel` themselves (so an item that sets its
   * own always wins), which means a change here is invisible to them until they
   * re-render. Ask them to.
   */
  _notifyHeadingLevel() {
    this._getAccordionItems().forEach((e) => {
      e.requestUpdate?.();
    });
  }
  render() {
    return y`<div
      class="nys-accordion"
      @nys-accordionitem-toggle=${this._onAccordionToggle}
    >
      <slot></slot>
    </div>`;
  }
};
$a.styles = E(Sc);
let co = $a;
Ir([
  l({ type: String, reflect: !0 })
], co.prototype, "id");
Ir([
  l({ type: Boolean, reflect: !0 })
], co.prototype, "singleSelect");
Ir([
  l({ type: Boolean, reflect: !0 })
], co.prototype, "bordered");
Ir([
  l({ type: String, reflect: !0 })
], co.prototype, "headingLevel");
customElements.get("nys-accordion") || customElements.define("nys-accordion", co);
/*!
   * █▄  █  █   █  █▀▀▀█  █▀▀▄  █▀▀▀█
   * █ █ █  █▄▄▄█  ▀▀▀▄▄  █   █ ▀▀▀▄▄
   * █  ▀█    █    █▄▄▄█  █▄▄▀  █▄▄▄█
   *
   * Button Component v1.25.0
   * Part of the New York State Design System
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
*/
/*!
  * New York State Design System v1.25.0
  * Description: A design system for New York State's digital products.
  * Repository: https://github.com/its-hcd/nysds
  * License: MIT
*/
let Lu = 0;
function Tu(s) {
  return `${s}-${Date.now()}-${Lu++}`;
}
function zu(s, e, t) {
  s.dispatchEvent(
    new CustomEvent(e, { detail: t, bubbles: !0, composed: !0 })
  );
}
function $l(s, e) {
  s.dispatchEvent(
    new Event(`nys-${e}`, { bubbles: !0, composed: !0 })
  );
}
const Mu = (s) => {
  class e extends s {
    get idPrefix() {
      return this.localName || "nys-element";
    }
    ensureId() {
      this.id || (this.id = Tu(this.idPrefix));
    }
    connectedCallback() {
      super.connectedCallback(), this.ensureId();
    }
  }
  return e;
}, Iu = (s) => {
  class e extends Mu(s) {
    constructor() {
      super(...arguments), this.__internals = null;
    }
    get internals() {
      if (this.__internals) return this.__internals;
      if (typeof this.attachInternals == "function")
        try {
          this.__internals = this.attachInternals();
        } catch {
          this.__internals = null;
        }
      return this.__internals;
    }
    get defaultRole() {
      return null;
    }
    setHostAria(n, o) {
      const r = this.internals;
      if (r && n in r) {
        r[n] = o;
        return;
      }
      const i = Ou(n);
      o === null ? this.removeAttribute(i) : this.setAttribute(i, o);
    }
    reflectDefaultSemantics() {
      const n = this.defaultRole;
      n && this.setHostAria("role", n);
    }
    connectedCallback() {
      super.connectedCallback(), this.reflectDefaultSemantics();
    }
  }
  return e;
};
function Ou(s) {
  if (s === "role") return "role";
  const e = s.replace(/^aria/, "");
  return "aria-" + e.charAt(0).toLowerCase() + e.slice(1);
}
const Ru = (s) => {
  const e = class extends Iu(s) {
    constructor() {
      super(...arguments), this.__internalValidationMessage = "", this._showError = !1, this._errorSetByComponent = !1;
    }
    get internalValidationMessage() {
      return this.__internalValidationMessage;
    }
    set internalValidationMessage(t) {
      t !== this.__internalValidationMessage && (this.__internalValidationMessage = t, this.requestUpdate("internalValidationMessage"));
    }
    resolvedErrorMessage() {
      return this.errorMessage || this.internalValidationMessage;
    }
    /** Shows error message when true. Set by validation or manually. */
    get showError() {
      return this._showError;
    }
    set showError(t) {
      const n = this._showError;
      this._showError = !!t, this._errorSetByComponent = !1, this.requestUpdate("showError", n);
    }
    get componentErrorShowing() {
      return this._showError && this._errorSetByComponent;
    }
    // Internal validation uses this instead of the showError setter,
    // so a user-set showError is never overwritten.
    setComponentError(t) {
      if (t) {
        if (this._showError) return;
        this.showError = !0, this._errorSetByComponent = !0;
      } else this._errorSetByComponent && (this.showError = !1);
    }
    setFormValue(t) {
      this.internals?.setFormValue(t ?? null);
    }
    setValidityFromState(t, n, o) {
      const r = this.internals;
      if (!r) return;
      const i = Object.values(t).some(Boolean);
      i ? r.setValidity(t, n ?? "Invalid value", o) : r.setValidity({}), this.setHostAria("ariaInvalid", i ? "true" : "false");
    }
    clearValidity() {
      this.internals?.setValidity({}), this.setHostAria("ariaInvalid", "false");
    }
    checkValidity() {
      return this.internals?.checkValidity() ?? !0;
    }
    reportValidity() {
      return this.internals?.reportValidity() ?? !0;
    }
    formResetCallback() {
      this.showError = !1, this.internalValidationMessage = "", this.clearValidity();
    }
  };
  return e.formAssociated = !0, e;
}, Bu = /* @__PURE__ */ Ru(P), Pu = ':host{--_nys-button-width: fit-content;--_nys-button-height: var(--nys-size-600, 48px);--_nys-button-border-radius: var(--nys-radius-xl, 12px);--_nys-button-padding--y: calc( var(--nys-space-150, 12px) - var(--nys-border-width-md, 2px) );--_nys-button-cursor: pointer;--_nys-button-padding--x: calc( var(--nys-space-250, 20px) - var(--nys-border-width-md, 2px) );--_nys-button-gap: var(--nys-space-100, 8px);--_nys-button-justify-content: center;--_nys-button-border-style: solid;--_nys-button-border-width: var(--nys-border-width-md, 2px);--_nys-button-outline-width: var(--nys-border-width-md, 2px);--_nys-button-outline-offset: var(--nys-space-2px, 2px);--_nys-button-outline-color: var(--nys-color-focus, #004dd1);--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-theme, #154973) );--_nys-button-color: var( --nys-button-color, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-theme-strong, #0e324f) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-theme-stronger, #081b2b) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00);--_nys-button-font-size: var(--nys-font-size-ui-md, 16px);--_nys-button-font-weight: var(--nys-font-weight-semibold, 600);--_nys-button-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-button-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-button-text-decoration: none;display:inline-flex;width:var(--_nys-button-width);vertical-align:middle}:host([size=sm]){--_nys-button-height: var(--nys-size-500, 40px);--_nys-button-padding--y: calc( var(--nys-space-100, 8px) - var(--nys-border-width-md, 2px) );--_nys-button-padding--x: calc( var(--nys-space-200, 16px) - var(--nys-border-width-md, 2px) )}:host([size=lg]){--_nys-button-height: var(--nys-size-700, 56px);--_nys-button-padding--y: calc( var(--nys-space-200, 16px) - var(--nys-border-width-md, 2px) );--_nys-button-padding--x: calc( var(--nys-space-300, 24px) - var(--nys-border-width-md, 2px) )}:host([fullWidth]){width:100%}:host([fullWidth]) .nys-button__linkwrapper{width:100%}:host([fullWidth]) .nys-button{width:100%}:host([variant=filled]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-theme, #154973) );--_nys-button-color: var( --nys-button-color, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-theme-strong, #0e324f) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--hover: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-theme-stronger, #081b2b) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--active: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1)}:host([variant=outline]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-surface, #ffffff) );--_nys-button-color: var(--nys-button-color, var(--nys-color-theme, #154973));--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-theme, #154973) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-theme-weaker, #eff6fb) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-theme, #154973) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-theme, #154973) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-theme-weak, #cddde9) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-theme, #154973) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-theme, #154973) );--_nys-button-background-color--disabled: var(--nys-color-surface, #ffffff);--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-button-border-color--disabled: var(--nys-color-neutral-100, #d0d0ce)}:host([variant=text]){--_nys-button-height: fit-content;--_nys-button-border-radius: var(--nys-radius-md, 4px);--_nys-button-padding--y: var(--nys-space-2px, 2px);--_nys-button-padding--x: 0;--_nys-button-border-width: 0px;--_nys-button-text-decoration: underline;--_nys-button-text-decoration-thickness: var( --nys-font-decoration-thickness-regular, 7% );--_nys-button-text-decoration-thickness--hover: var( --nys-font-decoration-thickness-strong, 14% );--_nys-button-text-decoration-thickness--active: var( --nys-font-decoration-thickness-strong, 14% );--_nys-button-gap: var(--nys-space-50, 4px);--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-color: var(--nys-button-color, var(--nys-color-link, #004dd1));--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-link-strong, #003ba1) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-link-strongest, #002971) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-transparent, #ffffff00 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00)}:host([variant=ghost]){--_nys-button-gap: var(--nys-space-50, 4px);--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-color: var(--nys-button-color, var(--nys-color-text, #1b1b1b));--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-black-transparent-100, #0000001a) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text, #1b1b1b) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-black-transparent-200, #00000033) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text, #1b1b1b) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-transparent, #ffffff00 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00)}:host([variant=filled][inverted]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-surface, #ffffff) );--_nys-button-color: var(--nys-button-color, var(--nys-color-text, #1b1b1b));--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00);--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-neutral-100, #d0d0ce) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text, #1b1b1b) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-neutral-300, #a7a9ab) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text, #1b1b1b) );--_nys-button-background-color--disabled: var(--nys-color-text, #1b1b1b);--_nys-button-color--disabled: var(--nys-color-text-disabled, #62666a)}:host([variant=outline][inverted]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-surface-reverse, #1b1b1b) );--_nys-button-color: var( --nys-button-color, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-ink-reverse, #ffffff) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-surface-reverse, #1b1b1b) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text-reverse-weak, #d0d0ce) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-neutral-100, #d0d0ce) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-surface-reverse, #1b1b1b) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text-reverse-weaker, #bec0c1) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-neutral-300, #a7a9ab) );--_nys-button-background-color--disabled: var( --nys-color-surface-reverse, #1b1b1b );--_nys-button-color--disabled: var( --nys-color-text-reverse-disabled, #62666a );--_nys-button-border-color--disabled: var(--nys-color-neutral-600, #62666a)}:host([variant=text][inverted]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-color: var( --nys-button-color, var(--nys-color-link-reverse, #a7a9ab) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-link-reverse-strong, #ededed) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-reverse-strongest, #ffffff) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-transparent, #ffffff00 );--_nys-button-color--disabled: var( --nys-color-text-reverse-disabled, #62666a );--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00)}:host([variant=ghost][inverted]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-color: var( --nys-button-color, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-white-transparent-200, #ffffff33) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-white-transparent-300, #ffffff4d) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-transparent, #ffffff00 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #62666a);--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00)}:host([inverted]){--_nys-button-outline-color: var(--nys-color-focus-reverse, #7aa5e7)}:host([circle]){--_nys-button-width: var(--_nys-button-height);--_nys-button-border-radius: var(--nys-radius-round, 1776px);--_nys-button-padding--y: 0;--_nys-button-padding--x: 0}:host([circle]) .nys-button{max-width:var(--_nys-button-height);max-height:var(--_nys-button-height)}.nys-button{width:var(--_nys-button-width);min-height:var(--_nys-button-height);border-radius:var(--_nys-button-border-radius);padding:var(--_nys-button-padding--y) var(--_nys-button-padding--x);display:flex;align-items:center;justify-content:var(--_nys-button-justify-content);gap:var(--_nys-button-gap);font-family:var(--_nys-button-font-family);font-size:var(--_nys-button-font-size);font-weight:var(--_nys-button-font-weight);line-height:var(--_nys-button-line-height);text-decoration:var(--_nys-button-text-decoration);box-sizing:border-box;background-color:var(--_nys-button-background-color);color:var(--_nys-button-color);border-color:var(--_nys-button-border-color);border-style:var(--_nys-button-border-style);border-width:var(--_nys-button-border-width);cursor:var(--_nys-button-cursor)}.nys-button:hover{background-color:var(--_nys-button-background-color--hover);color:var(--_nys-button-color--hover);border-color:var(--_nys-button-border-color--hover);text-decoration-thickness:var(--_nys-button-text-decoration-thickness--hover, auto)}.nys-button:active,.nys-button.active{background-color:var(--_nys-button-background-color--active);color:var(--_nys-button-color--active);border-color:var(--_nys-button-border-color--active);text-decoration-thickness:var(--_nys-button-text-decoration-thickness--active, auto)}.nys-button:disabled,a[disabled]{background-color:var(--_nys-button-background-color--disabled);color:var(--_nys-button-color--disabled);border-color:var(--_nys-button-border-color--disabled);--_nys-button-cursor: not-allowed}a[disabled]{pointer-events:none}.nys-button:focus-visible,.active-focus{outline-offset:var(--_nys-button-outline-offset);outline:solid var(--_nys-button-outline-width) var(--_nys-button-outline-color)}.nys-button__text{display:flex;align-items:center;-webkit-user-select:none;user-select:none}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;border:0}:host([hidden]){display:none}';
var Fu = Object.defineProperty, ee = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Fu(e, t, o), o;
};
const da = class extends Bu {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.size = "md", this.fullWidth = !1, this.variant = "filled", this.inverted = !1, this.label = "", this.ariaControls = "", this.ariaExpanded = "", this.ariaCurrent = "", this.prefixIcon = "", this.suffixIcon = "", this.circle = !1, this.icon = "", this.disabled = !1, this.form = null, this.value = "", this.ariaDescription = "", this.type = "button", this.onClick = null, this.href = "", this.target = "_self", this._hasPrefixSlot = !1, this._hasSuffixSlot = !1, this._hasCircleSlot = !1;
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   *
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals). super.connectedCallback() assigns
   * an id when one is not provided (prefix = the element's localName).
   */
  _onPrefixSlotChange(e) {
    const t = e.target;
    this._hasPrefixSlot = t.assignedElements({ flatten: !0 }).length > 0;
  }
  _onSuffixSlotChange(e) {
    const t = e.target;
    this._hasSuffixSlot = t.assignedElements({ flatten: !0 }).length > 0;
  }
  _onCircleSlotChange(e) {
    const t = e.target;
    this._hasCircleSlot = t.assignedElements({ flatten: !0 }).length > 0;
  }
  _manageFormAction() {
    typeof this.onClick == "function" && this.onClick !== null && this.onClick(new Event("click"));
    const e = this.internals?.form;
    if (e)
      switch (this.type) {
        case "submit": {
          const t = this.name !== "" && this.value !== "";
          t && this.setFormValue(this.value);
          try {
            e.requestSubmit();
          } finally {
            t && this.setFormValue(null);
          }
          break;
        }
        case "reset":
          e.reset();
          break;
      }
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _handleFocus() {
    $l(this, "focus");
  }
  _handleBlur() {
    this.shadowRoot?.querySelector(".nys-button")?.classList.remove("active-focus"), $l(this, "blur");
  }
  _handleClick(e) {
    if (this.disabled) {
      e.preventDefault();
      return;
    }
    this._manageFormAction(), zu(this, "nys-click", void 0);
  }
  _handleKeydown(e) {
    if (e.code === "Space" || e.code === "Enter" || e.key === " " || e.key === "Enter") {
      if (this.disabled) return;
      e.preventDefault();
      const t = this.renderRoot.querySelector(".nys-button");
      if (t?.classList.add("active"), setTimeout(() => t?.classList.remove("active"), 150), this.href) {
        const n = this.renderRoot.querySelector(
          "a.nys-button"
        );
        n && n.click();
      } else
        this._handleAnyAttributeFunction(), this._handleClick(e);
    }
  }
  _handleKeyup(e) {
    (e.code === "Space" || e.code === "Enter" || e.key === " " || e.key === "Enter") && this.renderRoot.querySelector(".nys-button")?.classList.remove("active");
  }
  /**
   * Handles inline onclick attributes for keyboard activation.
   *
   * Native clicks execute inline onclick attributes automatically, but
   * keyboard activation of the custom element does not trigger that native
   * behavior. Dispatching a synthetic click lets the browser's own inline
   * event handler mechanism execute any onclick attribute safely without
   * eval() or new Function().
   */
  _handleAnyAttributeFunction() {
    this.click();
  }
  focus(e) {
    const t = this.renderRoot.querySelector(
      this.href ? "a.nys-button" : "button.nys-button"
    );
    t ? t.focus(e) : super.focus(e);
  }
  render() {
    return y`
      ${this.href ? y`
            <div class="nys-button__linkwrapper">
              <a
                class="nys-button"
                name=${_(this.name ? this.name : void 0)}
                ?disabled=${this.disabled}
                aria-disabled="${this.disabled ? "true" : "false"}"
                value=${_(this.value ? this.value : void 0)}
                href=${this.href}
                target=${this.target}
                @click=${this._handleClick}
                @focus="${this._handleFocus}"
                @blur="${this._handleBlur}"
                @keydown="${this._handleKeydown}"
                @keyup="${this._handleKeyup}"
                aria-description=${_(this.ariaDescription || void 0)}
                aria-expanded=${_(this.ariaExpanded || void 0)}
                aria-current=${_(this.ariaCurrent || void 0)}
              >
                <slot
                  name="prefix-icon"
                  @slotchange=${this._onPrefixSlotChange}
                  ?hidden=${!this.prefixIcon && !this._hasPrefixSlot}
                >
                  ${this.prefixIcon ? y`<nys-icon
                        size="16"
                        name=${this.prefixIcon}
                      ></nys-icon>` : ""}
                </slot>
                ${this.circle ? y`<div class="nys-button__text sr-only">
                      ${this.label}
                    </div>` : this.label ? y`<div class="nys-button__text">${this.label}</div>` : y` <slot class="nys-button__default-slot"></slot> `}
                <slot
                  name="suffix-icon"
                  @slotchange=${this._onSuffixSlotChange}
                  ?hidden=${!this.suffixIcon && !this._hasSuffixSlot}
                >
                  ${this.suffixIcon ? y`<nys-icon
                        size="16"
                        name=${this.suffixIcon}
                      ></nys-icon>` : ""}
                </slot>
                <slot
                  name="circle-icon"
                  @slotchange=${this._onCircleSlotChange}
                  ?hidden=${!this.circle || !this.icon && !this._hasCircleSlot}
                >
                  ${this.icon ? y`<nys-icon
                        size=${this.size === "sm" ? "24" : this.size === "lg" ? "40" : "32"}
                        name=${this.icon}
                      ></nys-icon>` : ""}
                </slot>
              </a>
            </div>
          ` : y`
            <button
              class="nys-button"
              name=${_(this.name ? this.name : void 0)}
              ?disabled=${this.disabled}
              form=${_(this.form || void 0)}
              value=${_(this.value ? this.value : void 0)}
              type=${this.type}
              aria-controls=${_(this.ariaControls || void 0)}
              @click=${this._handleClick}
              @focus=${this._handleFocus}
              @blur=${this._handleBlur}
              @keydown=${this._handleKeydown}
              @keyup=${this._handleKeyup}
              aria-description=${_(this.ariaDescription || void 0)}
              aria-expanded=${_(this.ariaExpanded || void 0)}
              aria-current=${_(this.ariaCurrent || void 0)}
            >
              <slot
                name="prefix-icon"
                @slotchange=${this._onPrefixSlotChange}
                ?hidden=${!this.prefixIcon && !this._hasPrefixSlot}
              >
                ${this.prefixIcon ? y`<nys-icon
                      size="16"
                      name=${this.prefixIcon}
                    ></nys-icon>` : ""}
              </slot>
              ${this.circle ? y`<div class="nys-button__text sr-only">
                    ${this.label}
                  </div>` : this.label ? y`<div class="nys-button__text">${this.label}</div>` : y` <slot class="nys-button__default-slot"></slot> `}
              <slot
                name="suffix-icon"
                @slotchange=${this._onSuffixSlotChange}
                ?hidden=${!this.suffixIcon && !this._hasSuffixSlot}
              >
                ${this.suffixIcon ? y`<nys-icon
                      size="16"
                      name=${this.suffixIcon}
                    ></nys-icon>` : ""}
              </slot>
              <slot
                name="circle-icon"
                @slotchange=${this._onCircleSlotChange}
                ?hidden=${!this.circle || !this.icon && !this._hasCircleSlot}
              >
                ${this.icon ? y`<nys-icon
                      size=${this.size === "sm" ? "24" : this.size === "lg" ? "40" : "32"}
                      name=${this.icon}
                    ></nys-icon>` : ""}
              </slot>
            </button>
          `}
    `;
  }
};
da.styles = E(Pu), da.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let Z = da;
ee([
  l({ type: String, reflect: !0 })
], Z.prototype, "id");
ee([
  l({ type: String, reflect: !0 })
], Z.prototype, "name");
ee([
  l({ type: String, reflect: !0 })
], Z.prototype, "size");
ee([
  l({ type: Boolean, reflect: !0 })
], Z.prototype, "fullWidth");
ee([
  l({ type: String, reflect: !0 })
], Z.prototype, "variant");
ee([
  l({ type: Boolean, reflect: !0 })
], Z.prototype, "inverted");
ee([
  l({ type: String })
], Z.prototype, "label");
ee([
  l({ type: String })
], Z.prototype, "ariaControls");
ee([
  l({ type: String })
], Z.prototype, "ariaExpanded");
ee([
  l({ type: String })
], Z.prototype, "ariaCurrent");
ee([
  l({ type: String })
], Z.prototype, "prefixIcon");
ee([
  l({ type: String })
], Z.prototype, "suffixIcon");
ee([
  l({ type: Boolean, reflect: !0 })
], Z.prototype, "circle");
ee([
  l({ type: String })
], Z.prototype, "icon");
ee([
  l({ type: Boolean, reflect: !0 })
], Z.prototype, "disabled");
ee([
  l({ type: String, reflect: !0 })
], Z.prototype, "form");
ee([
  l({ type: String })
], Z.prototype, "value");
ee([
  l({ type: String })
], Z.prototype, "ariaDescription");
ee([
  l({ type: String, reflect: !0 })
], Z.prototype, "type");
ee([
  l({ attribute: !1 })
], Z.prototype, "onClick");
ee([
  l({ type: String })
], Z.prototype, "href");
ee([
  l({ type: String, reflect: !0 })
], Z.prototype, "target");
ee([
  C()
], Z.prototype, "_hasPrefixSlot");
ee([
  C()
], Z.prototype, "_hasSuffixSlot");
ee([
  C()
], Z.prototype, "_hasCircleSlot");
customElements.get("nys-button") || customElements.define("nys-button", Z);
const Nu = ':host{display:block;--_nys-alert-border-width: var(--nys-border-width-lg, 4px);--_nys-alert-border-radius: var(--nys-radius-md, 4px);--_nys-alert-color: var( --nys-alert-color, var(--nys-color-text, var(--nys-color-neutral-900, #1b1b1b)) );--_nys-alert-color--link: var( --nys-alert-color--link, var(--nys-color-link, var(--nys-color-blue-600, #004dd1)) );--_nys-alert-color--link--hover: var( --nys-alert-color--link--hover, var(--nys-color-link-strong, var(--nys-color-blue-700, #003ba1)) );--_nys-alert-color--link--active: var( --nys-alert-color--link--active, var(--nys-color-link-strongest, var(--nys-color-blue-800, #002971)) );--_nys-alert-padding: var(--nys-space-250, 20px);--_nys-alert-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-alert-font-size: var(--nys-font-size-ui-md, 16px);--_nys-alert-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-alert-letter-spacing: var( --nys-font-letterspacing-ui-md, var(--nys-font-letterspacing-400, .044px) );--_nys-alert-font-weight--regular: var(--nys-font-weight-regular, 400);--_nys-alert-font-weight--semibold: var(--nys-font-weight-semibold, 600);--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-base, var(--nys-color-neutral-600, #62666a)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-base-weak, var(--nys-color-neutral-10, #f6f6f6)) );--_nys-alert-gap--icon: var(--nys-space-150, 12px);--_nys-alert-gap--text: var(--nys-space-50, 4px);--_nys-alert-gap--actions: var(--nys-space-150, 12px)}:host([hidden]){display:none}.nys-alert__container{display:flex;background-color:var(--_nys-alert-background-color);border-inline-start:var(--_nys-alert-border-width) solid var(--_nys-alert-border-color);border-radius:var(--_nys-alert-border-radius);color:var(--_nys-alert-color);padding:var(--_nys-alert-padding);font-style:normal;font-family:var(--_nys-alert-font-family);font-size:var(--_nys-alert-font-size);line-height:var(--_nys-alert-line-height);letter-spacing:var(--_nys-alert-letter-spacing);gap:var(--_nys-alert-gap--icon)}p{margin:0}::slotted(p){margin-bottom:0!important}.nys-alert__icon{margin-top:-2px}::slotted(a){color:var(--_nys-alert-color--link)}.nys-alert__texts{display:flex;flex-direction:column;flex:1;gap:var(--_nys-alert-gap--text)}.nys-alert__header{margin:0;font-weight:var(--_nys-alert-font-weight--semibold)}.nys-alert__text{font-weight:var(--_nys-alert-font-weight--regular);margin:0}::slotted(*){font-weight:var(--_nys-alert-font-weight--regular);margin:0}.nys-alert--centered{display:flex;align-items:center}.nys-alert--centered .nys-alert__header{margin-bottom:-3px}.nys-alert--centered div[part=nys-alert__icon]{margin-top:0;display:flex;align-items:center;justify-content:center}.nys-alert__actions{display:flex;gap:var(--_nys-alert-gap--actions);flex-wrap:wrap}.nys-alert__actions nys-button{--_nys-button-padding--y: 0}#dismiss-btn{margin-top:-8px}:host([type=info]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-info, var(--nys-color-blue-600, #004dd1)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-info-weak, var(--nys-color-blue-50, #e5effa)) )}:host([type=success]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-success, var(--nys-color-green-600, #1e752e)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-success-weak, var(--nys-color-green-50, #e8f1ea)) )}:host([type=warning]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-warning, var(--nys-color-yellow-400, #face00)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-warning-weak, var(--nys-color-yellow-50, #fefae5)) )}:host([type=danger]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-danger, var(--nys-color-red-600, #b52c2c)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-danger-weak, var(--nys-color-red-50, #f7eaea)) )}:host([type=emergency]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-emergency, var(--nys-color-red-800, #721c1c)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-emergency, var(--nys-color-red-800, #721c1c)) );--_nys-alert-color: var( --nys-alert-color, var(--nys-color-text-reverse, var(--nys-color-white, #ffffff)) );--_nys-alert-color--link: var( --nys-alert-color--link, var(--nys-color-link-reverse-neutral, var(--nys-color-white, #ffffff)) );--_nys-alert-color--link--hover: var( --nys-alert-color--link--hover, var(--nys-color-link-reverse-neutral, var(--nys-color-white, #ffffff)) );--_nys-alert-color--link--active: var( --nys-alert-color--link--active, var(--nys-color-link-reverse-neutral, var(--nys-color-white, #ffffff)) )}:host([type=emergency]) nys-button{--nys-button-color: var(--_nys-alert-color--link);--nys-button-color--hover: var(--_nys-alert-color--link--hover);--nys-button-color--active: var(--_nys-alert-color--link--active);--_nys-button-text-decoration-thickness--hover: 2px;--_nys-button-text-decoration-thickness--active: 3px}';
var qu = Object.defineProperty, vt = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && qu(e, t, o), o;
};
const Sa = class Sa extends I {
  constructor() {
    super(...arguments), this.id = "", this.heading = "", this.icon = "", this.dismissible = !1, this.duration = 0, this.text = "", this.primaryAction = "", this.secondaryAction = "", this.primaryLabel = "Learn more", this.secondaryLabel = "Dismiss", this.type = "base", this._alertClosed = !1, this._slotHasContent = !0, this._timeoutId = null;
  }
  /**
   * Returns the ARIA role and aria-live setting for the alert's live region based on type.
   * - `warning`/`danger`/`emergency` => role="alert", aria-live="assertive" (urgent, interrupts)
   * - `base`/`info`/`success` => role="status", aria-live="polite" (waits its turn)
   *
   * `aria-live` is set explicitly alongside `role` (rather than relying on the role's implicit
   * live-region semantics) for more consistent behavior across browser/AT combinations.
   */
  get ariaAttributes() {
    const e = this.type === "warning" || this.type === "danger" || this.type === "emergency";
    return {
      role: e ? "alert" : "status",
      ariaLive: e ? "assertive" : "polite"
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.duration > 0 && (this._timeoutId = setTimeout(() => {
      this._closeAlert();
    }, this.duration));
  }
  disconnectedCallback() {
    this._timeoutId && clearTimeout(this._timeoutId), super.disconnectedCallback();
  }
  firstUpdated() {
    this._checkSlotContent();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _resolveIconName() {
    return this.icon || this._checkAltNaming();
  }
  _checkAltNaming() {
    return this.type === "success" ? "check_circle" : this.type === "base" ? "info" : this.type === "danger" ? "error" : this.type === "emergency" ? "emergency_home" : this.type;
  }
  _closeAlert() {
    this._alertClosed = !0, this.dispatchEvent(
      new CustomEvent("nys-close", {
        detail: { id: this.id, type: this.type, label: this.heading },
        bubbles: !0,
        composed: !0
      })
    );
  }
  /**
   * Checks whether the default slot has content.
   * Updates `_slotHasContent` accordingly.
   */
  async _checkSlotContent() {
    const e = this.shadowRoot?.querySelector("slot");
    if (e) {
      const t = e.assignedNodes({ flatten: !0 }).filter(
        (n) => n.nodeType === Node.ELEMENT_NODE || n.nodeType === Node.TEXT_NODE && n.textContent?.trim()
      );
      await Promise.resolve(), this._slotHasContent = t.length > 0;
    } else
      await Promise.resolve(), this._slotHasContent = !1;
  }
  render() {
    const { role: e, ariaLive: t } = this.ariaAttributes;
    return y`
      ${this._alertClosed ? "" : y` <div
            class="nys-alert__container ${this._slotHasContent || this.text?.trim().length > 0 || this.primaryAction || this.secondaryAction ? "" : "nys-alert--centered"}"
          >
            <div part="nys-alert__icon" class="nys-alert__icon">
              <nys-icon
                name="${this._resolveIconName()}"
                size="3xl"
                label="${this.type} icon"
              ></nys-icon>
            </div>
            <div
              class="nys-alert__texts"
              role=${e}
              aria-live=${t}
              aria-atomic="true"
            >
              ${this.heading?.trim() ? y`<p class="nys-alert__header">${this.heading}</p>` : ""}
              ${this._slotHasContent ? y`<slot></slot>` : this.text?.trim().length > 0 ? y`<p class="nys-alert__text">${this.text}</p>` : ""}
              ${this.primaryAction || this.secondaryAction ? y`<div class="nys-alert__actions">
                    ${this.primaryAction ? y`<nys-button
                          variant="text"
                          target="_blank"
                          href=${this.primaryAction}
                          label=${this.primaryLabel}
                          ?inverted=${this.type === "emergency"}
                          id="primary-action"
                        ></nys-button>` : ""}
                    ${this.secondaryAction ? y`<nys-button
                          variant="text"
                          target="_blank"
                          href=${this.secondaryAction}
                          label=${this.secondaryLabel}
                          ?inverted=${this.type === "emergency"}
                          id="secondary-action"
                        ></nys-button>` : ""}
                  </div> ` : ""}
            </div>
            ${this.dismissible ? y` <nys-button
                  id="dismiss-btn"
                  variant="ghost"
                  circle
                  icon="close"
                  size="sm"
                  ?inverted=${this.type === "emergency"}
                  label="${this.heading}, alert, Close"
                  @nys-click=${this._closeAlert}
                  style=${_(
      this.type === "emergency" ? "--_nys-button-outline-color: var(--nys-color-ink-reverse, var(--nys-color-white, #fff));" : void 0
    )}
                ></nys-button>` : ""}
          </div>`}
    `;
  }
};
Sa.styles = E(Nu);
let Ue = Sa;
vt([
  l({ type: String, reflect: !0 })
], Ue.prototype, "id");
vt([
  l({ type: String })
], Ue.prototype, "heading");
vt([
  l({ type: String })
], Ue.prototype, "icon");
vt([
  l({ type: Boolean, reflect: !0 })
], Ue.prototype, "dismissible");
vt([
  l({ type: Number, reflect: !0 })
], Ue.prototype, "duration");
vt([
  l({ type: String })
], Ue.prototype, "text");
vt([
  l({ type: String })
], Ue.prototype, "primaryAction");
vt([
  l({ type: String })
], Ue.prototype, "secondaryAction");
vt([
  l({ type: String })
], Ue.prototype, "primaryLabel");
vt([
  l({ type: String })
], Ue.prototype, "secondaryLabel");
vt([
  l({ type: String, reflect: !0 })
], Ue.prototype, "type");
vt([
  C()
], Ue.prototype, "_alertClosed");
vt([
  C()
], Ue.prototype, "_slotHasContent");
customElements.get("nys-alert") || customElements.define("nys-alert", Ue);
const Vu = ":host{display:inline-block;--_nys-avatar-border-radius: var(--nys-radius-round, 1776px);--_nys-avatar-size: var(--nys-avatar-size, var(--nys-font-size-6xl, 36px));--_nys-avatar-shape: var(--nys-radius-round, 1776px);--_nys-avatar-border-color: var(--nys-color-ink-reverse, #ffffff);--_nys-avatar-border-size: var(--nys-border-width-sm, 1px);--_nys-avatar-width: var(--nys-font-size-6xl, 36px);--_nys-avatar-color: var(--nys-color-theme, #154973);--_nys-avatar-background-color: var(--nys-color-theme-weaker, #eff6fb);--_nys-avatar-outline-color: var(--nys-color-focus, #004dd1);--_nys-avatar-outline-width: var(--nys-border-width-md, 2px);--_nys-avatar-outline-offset: var(--nys-space-2px, 2px)}:host([hidden]){display:none}.nys-avatar{display:inline-block}.nys-avatar__component{display:flex;justify-content:center;align-items:center;border-radius:var(--_nys-avatar-border-radius);width:var(--_nys-avatar-size);height:var(--_nys-avatar-size);font-size:var(--_nys-avatar-size);overflow:hidden;box-sizing:border-box;color:var(--_nys-avatar-color);background-color:var(--_nys-avatar-background-color);border:var(--_nys-avatar-border-size) solid var(--_nys-avatar-border-color);outline-offset:var(--_nys-avatar-outline-offset);transition:all .15s ease-in-out;-webkit-user-select:none;user-select:none}:host([interactive]:not([disabled])) button.nys-avatar__component{appearance:none;border:var(--_nys-avatar-border-size) solid var(--_nys-avatar-border-color);padding:0;cursor:pointer}:host([interactive]:not([disabled])) button.nys-avatar__component:hover{--_nys-avatar-background-color: var(--nys-color-theme-mid, #457aa5);--_nys-avatar-color: var(--nys-color-text-reverse, #ffffff)}:host([interactive]:not([disabled])) button.nys-avatar__component:active{--_nys-avatar-background-color: var(--nys-color-theme-strong, #0e324f);--_nys-avatar-color: var(--nys-color-text-reverse, #ffffff)}:host([interactive]:not([disabled])) button.nys-avatar__component:focus-visible{outline:solid var(--_nys-avatar-outline-width) var(--_nys-avatar-outline-color);outline-offset:var(--_nys-avatar-outline-offset)}:host([disabled]) .nys-avatar__component{--_nys-avatar-color: var(--nys-color-text-disabled, #bec0c1);--_nys-avatar-background-color: var(--nys-color-neutral-10, #f6f6f6);cursor:not-allowed}:host([disabled]) .nys-avatar__component:focus-within{outline:solid var(--_nys-avatar-outline-width) var(--_nys-avatar-outline-color)}div[part=nys-avatar__icon]{display:flex;align-items:center;justify-content:center}.nys-avatar__initials{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:calc(var(--_nys-avatar-width) * .5);font-weight:700;text-transform:uppercase}.nys-avatar__image{width:100%;height:100%;object-fit:cover}.nys-avatar__icon{width:100%;height:100%;fill:currentcolor}";
var Hu = Object.defineProperty, Yt = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Hu(e, t, o), o;
};
const Aa = class Aa extends I {
  constructor() {
    super(...arguments), this.id = "", this.ariaLabel = "", this.image = "", this.initials = "", this.icon = "", this.color = "", this.interactive = !1, this.disabled = !1, this.lazy = !1, this._slotHasContent = !1, this._warnedMissingName = !1;
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback();
  }
  updated(e) {
    super.updated(e), this._warnMissingInteractiveName();
  }
  async _handleSlotChange() {
    const e = this.shadowRoot?.querySelector("slot");
    if (!e) {
      this._slotHasContent = !1;
      return;
    }
    await Promise.resolve();
    const t = e.assignedNodes({ flatten: !0 }).filter(
      (n) => n.nodeType === Node.ELEMENT_NODE || n.nodeType === Node.TEXT_NODE && n.textContent?.trim()
    );
    this._slotHasContent = t.length > 0;
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  /**
   * The label with all whitespace — including the non-breaking space consumers
   * reach for when they want "no label but the prop is required" — collapsed and
   * trimmed. A name made only of blank characters is announced as an empty name,
   * so `" "` and `"&nbsp;"` must resolve to no label at all rather than to a
   * label the user can neither hear nor act on.
   */
  get _cleanAriaLabel() {
    return (this.ariaLabel ?? "").replace(/[\s\u00a0]+/g, " ").trim();
  }
  /**
   * Warns when an interactive avatar has no accessible name.
   *
   * An interactive avatar renders a `<button>`, and a button with no name is
   * unusable by screen reader and voice-control users (WCAG 4.1.2). The component
   * used to paper over this with a captive default name of "Avatar", which told
   * the user nothing ("button, avatar") and hid the mistake from audits (#1093).
   * The name is the author's to supply, so the component surfaces the gap here
   * instead of inventing one. `ariaLabel` deliberately stays optional —
   * decorative avatars are legitimate, and making it required would break the
   * consumers already shipping without it.
   */
  _warnMissingInteractiveName() {
    if (!this.interactive || this._cleanAriaLabel) {
      this._warnedMissingName = !1;
      return;
    }
    this._warnedMissingName || (this._warnedMissingName = !0, console.warn(
      `nys-avatar: interactive avatar "${this.id}" has no accessible name \u2014 set ariaLabel to describe who or what it represents (WCAG 4.1.2).`
    ));
  }
  _colorStyle() {
    if (!this.color) return "";
    const e = this.getContrastForeground() ?? "";
    return `--_nys-avatar-background-color: ${this.color}; --_nys-avatar-color: ${e}; color: ${e}`;
  }
  /**
   * Computes the appropriate foreground color (icon or initials)
   * based on the avatar's background color for sufficient contrast.
   *
   * @returns CSS color string for foreground
   */
  getContrastForeground() {
    const e = "var(--nys-color-ink, #000)", t = "var(--nys-color-ink-reverse, #fff)", n = "var(--nys-color-text, #000)", o = "var(--nys-color-text-reverse, #fff)";
    if (!this.color) return;
    const r = document.createElement("div");
    r.style.color = this.color, document.body.appendChild(r);
    const i = getComputedStyle(r).color;
    document.body.removeChild(r);
    const u = i.match(/\d+/g);
    if (!u) return;
    const p = Number(u[0]), b = Number(u[1]), g = Number(u[2]), k = (0.299 * p + 0.587 * b + 0.114 * g) / 255 < 0.5;
    return this.initials?.length > 0 ? k ? o : n : k ? t : e;
  }
  render() {
    const e = this._cleanAriaLabel, t = this._colorStyle(), n = this.image?.length > 0 ? y`<img
            part="nys-avatar__image"
            class="nys-avatar__image"
            src=${this.image}
            alt=${e || ""}
            loading=${this.lazy ? "lazy" : "eager"}
          />` : this.initials?.length > 0 ? y`<span
              part="nys-avatar__initials"
              class="nys-avatar__initials"
              aria-hidden="true"
              >${this.initials}</span
            >` : y`<div part="nys-avatar__icon">
              <slot @slotchange=${this._handleSlotChange}></slot>
              ${this._slotHasContent ? null : y`<nys-icon
                    aria-hidden="true"
                    name=${this.icon?.length > 0 ? this.icon : "account_circle"}
                  ></nys-icon>`}
            </div>`, o = this.interactive ? y`<button
          part="nys-avatar"
          class="nys-avatar__component"
          style=${_(t || void 0)}
          aria-label=${_(e || void 0)}
          ?disabled=${this.disabled}
        >
          ${n}
        </button>` : y`<div
          part="nys-avatar"
          class="nys-avatar__component"
          style=${_(t || void 0)}
          role=${_(this.image ? void 0 : e ? "img" : void 0)}
          aria-label=${_(this.image ? void 0 : e || void 0)}
          aria-hidden=${_(this.image || e ? void 0 : "true")}
        >
          ${n}
        </div>`;
    return y`
      <div class="nys-avatar">
        <div class="nys-avatar__content">${o}</div>
      </div>
    `;
  }
};
Aa.styles = E(Vu);
let ft = Aa;
Yt([
  l({ type: String, reflect: !0 })
], ft.prototype, "id");
Yt([
  l({ type: String })
], ft.prototype, "ariaLabel");
Yt([
  l({ type: String })
], ft.prototype, "image");
Yt([
  l({ type: String })
], ft.prototype, "initials");
Yt([
  l({ type: String })
], ft.prototype, "icon");
Yt([
  l({ type: String })
], ft.prototype, "color");
Yt([
  l({ type: Boolean, reflect: !0 })
], ft.prototype, "interactive");
Yt([
  l({ type: Boolean, reflect: !0 })
], ft.prototype, "disabled");
Yt([
  l({ type: Boolean, reflect: !0 })
], ft.prototype, "lazy");
Yt([
  C()
], ft.prototype, "_slotHasContent");
customElements.get("nys-avatar") || customElements.define("nys-avatar", ft);
const Uu = ":host{display:block}:host([hidden]){display:none}.nys-backtotop{--_nys-button-border-radius: var(--nys-radius-round, 1776px);--_nys-button-padding--y: var(--nys-space-100, 8px);--_nys-button-padding--x: var(--nys-space-200, 16px);position:fixed;bottom:1rem;right:1rem;z-index:9999;display:none}.left{left:1rem;right:auto}.visible{display:inline-flex}";
var ju = Object.defineProperty, Hs = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && ju(e, t, o), o;
};
const Da = class Da extends I {
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  constructor() {
    super(), this.id = "", this.position = "right", this.visible = !1, this.isMobile = !1, this.forceVisible = !1, this.mediaQuery = null, this._handleScroll = this._handleScroll.bind(this), this._handleResize = this._handleResize.bind(this);
  }
  connectedCallback() {
    super.connectedCallback(), !(typeof window > "u") && (this.mediaQuery = window.matchMedia("(max-width: 480px)"), this.forceVisible = this.hasAttribute("visible"), window.addEventListener("scroll", this._handleScroll), this.mediaQuery.addEventListener("change", this._handleResize), this._handleResize());
  }
  disconnectedCallback() {
    typeof window < "u" && (window.removeEventListener("scroll", this._handleScroll), this.mediaQuery?.removeEventListener("change", this._handleResize)), super.disconnectedCallback();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _handleScroll() {
    if (typeof window > "u" || this.forceVisible) return;
    const e = window.innerHeight, t = document.documentElement.scrollHeight;
    this.visible = t >= e * 4 && window.scrollY > e * 1.5;
  }
  _scrollToTop() {
    if (typeof window > "u") return;
    const t = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches ? "auto" : "smooth";
    if (window.scrollY === 0) {
      window.scrollTo({ top: 0, behavior: t }), this._moveFocusToTop();
      return;
    }
    window.scrollTo({ top: 0, behavior: t });
    const n = () => {
      window.removeEventListener("scroll", n), this._moveFocusToTop();
    };
    window.addEventListener("scroll", n, { once: !0 });
  }
  _moveFocusToTop() {
    document.body.hasAttribute("tabindex") || document.body.setAttribute("tabindex", "-1"), document.body.focus();
  }
  _handleResize() {
    this.mediaQuery && (this.isMobile = this.mediaQuery.matches);
  }
  render() {
    const e = [
      "nys-backtotop",
      this.position,
      this.visible ? "visible" : ""
    ].filter(Boolean).join(" ");
    return y`<nys-button
      prefixIcon="chevron_up"
      variant="outline"
      label="Back to top"
      size="sm"
      class="${e}"
      ?circle=${this.isMobile}
      @nys-click=${this._scrollToTop}
    ></nys-button>`;
  }
};
Da.styles = E(Uu);
let An = Da;
Hs([
  l({ type: String, reflect: !0 })
], An.prototype, "id");
Hs([
  l({ type: String })
], An.prototype, "position");
Hs([
  l({ type: Boolean, reflect: !0 })
], An.prototype, "visible");
Hs([
  C()
], An.prototype, "isMobile");
Hs([
  C()
], An.prototype, "forceVisible");
customElements.get("nys-backtotop") || customElements.define("nys-backtotop", An);
const Wu = '@charset "UTF-8";:host{display:block;--_nys-breadcrumbs-padding: var(--nys-space-150, 12px) var(--nys-space-250, 20px);--_nys-breadcrumbs-gap: var(--nys-space-100, 8px);--_nys-breadcrumbs-background: transparent;--_nys-breadcrumbitem-gap: var(--nys-space-50, 4px);--_nys-breadcrumbitem-color: var(--nys-color-text-weak, #4a4d4f);--_nys-breadcrumbitem-color--focus: var(--nys-color-focus, #004dd1);--_nys-breadcrumbitem-outline-width: var(--nys-border-width-md, 2px);--_nys-breadcrumbitem-outline-radius: var(--nys-radius-md, 4px);--_nys-breadcrumb-gap--ellipsis: var(--nys-space-100, 8px);--_nys-breadcrumb-color--ellipsis: var(--nys-color-text-weak, #4a4d4f);--_nys-breadcrumbs-font-size: var(--nys-font-size-ui-md, 16px);--_nys-breadcrumbs-font-weight: var(--nys-font-weight-semibold, 600);--_nys-breadcrumbs-font-weight--current: var(--nys-font-weight-regular, 400);--_nys-breadcrumbs-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-breadcrumbs-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-breadcrumbs-max-width--content: var( --nys-max-width--content, var(--nys-breadcrumbs-max-width--content, 1280px) )}:host([hidden]){display:none}.nys-breadcrumbs{padding:var(--_nys-breadcrumbs-padding);background:var(--_nys-breadcrumbs-background);display:flex;justify-content:center}.nys-breadcrumbs.nys-breadcrumbs--background-bar{--_nys-breadcrumbs-background: var(--nys-color-theme-faint, #f7fafd)}:host([size=sm]){--_nys-breadcrumbs-font-size: var(--nys-font-size-ui-sm, 14px)}@media(min-width:480px){:host{--_nys-breadcrumbs-padding: var(--nys-space-150, 12px) var(--nys-space-250, 20px)}}@media(min-width:768px){:host{--_nys-breadcrumbs-padding: var(--nys-space-150, 12px) var(--nys-space-400, 32px)}}@media(min-width:1024px){:host{--_nys-breadcrumbs-padding: var(--nys-space-150, 12px) var(--nys-space-400, 32px)}}@media(min-width:1280px){:host{--_nys-breadcrumbs-padding: var(--nys-space-150, 12px) var(--nys-space-800, 64px)}}', Yu = "nys-breadcrumbs:not(#_) ol{padding:0;margin:0;display:flex;align-items:center;justify-content:flex-start;flex-wrap:wrap;gap:var(--_nys-breadcrumbs-gap);list-style:none;max-width:var(--_nys-breadcrumbs-max-width--content);width:100%}nys-breadcrumbs:not(#_) li{margin:0}nys-breadcrumbs:not(#_) .nys-breadcrumbitem{padding:0;display:flex;align-items:center;gap:var(--_nys-breadcrumbitem-gap);color:var(--_nys-breadcrumbitem-color);font-family:var(--_nys-breadcrumbs-font-family);font-size:var(--_nys-breadcrumbs-font-size);font-weight:var(--_nys-breadcrumbs-font-weight--current);line-height:var(--_nys-breadcrumbs-line-height);white-space:nowrap}nys-breadcrumbs:not(#_) .nys-breadcrumbitem.hide{display:none}nys-breadcrumbs:not(#_) .nys-breadcrumbitem a{text-decoration:none;color:var(--_nys-breadcrumbitem-color);font-family:var(--_nys-breadcrumbs-font-family);font-size:var(--_nys-breadcrumbs-font-size);font-weight:var(--_nys-breadcrumbs-font-weight);line-height:var(--_nys-breadcrumbs-line-height)}nys-breadcrumbs:not(#_) .nys-breadcrumbitem a:visited{color:var(--_nys-breadcrumbitem-color)}nys-breadcrumbs:not(#_) .nys-breadcrumbitem a:hover{color:var(--_nys-breadcrumbitem-color);text-decoration-line:underline;text-decoration-style:solid;text-decoration-skip-ink:auto;text-decoration-thickness:14%;text-underline-offset:auto}nys-breadcrumbs:not(#_) .nys-breadcrumbitem a:active{color:var(--nys-color-text);text-decoration-thickness:14%}nys-breadcrumbs:not(#_) .nys-breadcrumbitem a:focus-visible{border-radius:var(--_nys-breadcrumbitem-outline-radius);outline:var(--_nys-breadcrumbitem-outline-width) solid var(--_nys-breadcrumbitem-color--focus);outline-offset:2px}nys-breadcrumbs:not(#_) .nys-breadcrumbitem a[aria-disabled=true]{cursor:not-allowed;color:var(--nys-color-text-disabled, #cec0c1)}nys-breadcrumbs:not(#_) .nys-breadcrumbitem a[aria-disabled=true]:hover{text-decoration:none}nys-breadcrumbs:not(#_) .nys-breadcrumbs__ellipsis{display:flex;gap:var(--_nys-breadcrumb-gap--ellipsis);margin:0;align-items:center;color:var(--_nys-breadcrumb-color--ellipsis)}nys-breadcrumbs:not(#_) .nys-breadcrumbs__ellipsis .ellipsis-btn{border:none;padding:0;background-color:inherit;text-decoration:none;font-family:var(--_nys-breadcrumbs-font-family);font-size:var(--_nys-breadcrumbs-font-size);font-weight:var(--_nys-breadcrumbs-font-weight);line-height:var(--_nys-breadcrumbs-line-height);color:var(--_nys-breadcrumb-color--ellipsis);cursor:pointer}nys-breadcrumbs:not(#_) .nys-breadcrumbs__ellipsis .ellipsis-btn:visited{color:var(--_nys-breadcrumb-color--ellipsis)}nys-breadcrumbs:not(#_) .nys-breadcrumbs__ellipsis .ellipsis-btn:hover{color:var(--_nys-breadcrumb-color--ellipsis);text-decoration-line:underline;text-decoration-style:solid;text-decoration-skip-ink:auto;text-decoration-thickness:7%;text-underline-offset:auto}nys-breadcrumbs:not(#_) .nys-breadcrumbs__ellipsis .ellipsis-btn:active{color:var(--_nys-breadcrumb-color--ellipsis);text-decoration-thickness:14%}nys-breadcrumbs:not(#_) .nys-breadcrumbs__ellipsis .ellipsis-btn:focus{color:var(--_nys-breadcrumb-color--ellipsis)}nys-breadcrumbs:not(#_) .nys-breadcrumbs__ellipsis .ellipsis-btn:focus-visible{border-radius:var(--_nys-breadcrumbitem-outline-radius);outline:var(--_nys-breadcrumbitem-outline-width) solid var(--_nys-breadcrumbitem-color--focus);outline-offset:2px}nys-breadcrumbs:not(#_) .nys-breadcrumbs__ellipsis nys-icon{margin-top:-3px}nys-breadcrumbs:not(#_)[disabled] nys-icon{color:var(--nys-color-text-disabled, #cec0c1)}nys-breadcrumbs:not(#_)[disabled] .nys-breadcrumbs__ellipsis .ellipsis-btn{cursor:not-allowed;opacity:.4;pointer-events:none}nys-breadcrumbs:not(#_)[disabled] .nys-breadcrumbs__ellipsis .ellipsis-btn:hover{text-decoration:none}[dir=rtl] nys-breadcrumbs nys-icon{transform:scaleX(-1)}";
var Gu = Object.defineProperty, bo = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Gu(e, t, o), o;
};
let er = null;
function Ku() {
  er || typeof document > "u" || (er = new CSSStyleSheet(), er.replaceSync(Yu), document.adoptedStyleSheets = [...document.adoptedStyleSheets, er]);
}
const ks = "data-nys-injected", La = class La extends I {
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  constructor() {
    super(), this.id = "", this.ariaLabel = "Breadcrumb", this.size = "md", this.backToParent = !1, this.collapsed = !1, this.backgroundBar = !1, this.disabled = !1, this._collapseThreshold = 5, this._manuallyExpanded = !1, this._mediaQuery = null, this._updateCollapseThreshold = () => {
      const t = this._mediaQuery?.matches ?? window.innerWidth < 768 ? 3 : 5;
      t !== this._collapseThreshold && (this._collapseThreshold = t, this._manuallyExpanded = !1, this._handleSlotChange());
    }, this._boundDisabledClickGuard = (e) => {
      e.target?.closest?.("a")?.getAttribute("aria-disabled") === "true" && e.preventDefault();
    };
  }
  connectedCallback() {
    super.connectedCallback(), Ku(), this._mediaQuery = window.matchMedia("(max-width: 767px)"), this._mediaQuery.addEventListener("change", this._updateCollapseThreshold);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._mediaQuery?.removeEventListener(
      "change",
      this._updateCollapseThreshold
    ), this._mediaQuery = null;
  }
  firstUpdated() {
    const e = this.shadowRoot?.querySelector("slot");
    e?.addEventListener("slotchange", () => this._handleSlotChange()), e?.addEventListener("click", this._boundDisabledClickGuard), this._handleSlotChange();
  }
  updated(e) {
    (e.has("collapsed") || e.has("backToParent") || e.has("disabled")) && this._handleSlotChange();
  }
  _getSlottedOl() {
    return (this.shadowRoot?.querySelector("slot")?.assignedElements({ flatten: !0 }) ?? []).find((n) => n.tagName === "OL") ?? null;
  }
  _getSlottedItems(e) {
    return Array.from(e.children).filter(
      (t) => t.tagName === "LI" && !t.hasAttribute(ks)
    );
  }
  _getAnchor(e) {
    return e.querySelector("a");
  }
  _isCurrentPage(e) {
    return !this._getAnchor(e);
  }
  _createIcon(e, t) {
    const n = document.createElement("nys-icon");
    return n.setAttribute("name", e), n.setAttribute("size", t), n.setAttribute(ks, "true"), n;
  }
  _resetItem(e) {
    e.classList.remove(
      "nys-breadcrumbitem",
      "back-to-parent",
      "hide",
      "intermediate"
    ), e.removeAttribute("aria-current"), e.querySelectorAll(`[${ks}]`).forEach((n) => n.remove());
    const t = this._getAnchor(e);
    t && (t.removeAttribute("aria-disabled"), t.removeAttribute("tabindex"));
  }
  _applyDisabledState(e) {
    this.disabled && (e.setAttribute("aria-disabled", "true"), e.setAttribute("tabindex", "-1"));
  }
  _applyBackToParentStyle(e) {
    e.classList.add("nys-breadcrumbitem", "back-to-parent");
    const t = this._getAnchor(e);
    t && (this._applyDisabledState(t), t.insertAdjacentElement(
      "beforebegin",
      this._createIcon("arrow_back", "16")
    ));
  }
  _applyCrumbStyle(e, t) {
    if (e.classList.add("nys-breadcrumbitem"), t) {
      e.setAttribute("aria-current", "page");
      return;
    }
    const n = this._getAnchor(e);
    n && (this._applyDisabledState(n), n.insertAdjacentElement(
      "afterend",
      this._createIcon("chevron_right", "14")
    ));
  }
  _insertEllipsis(e) {
    const t = document.createElement("li");
    t.classList.add("nys-breadcrumbs__ellipsis"), t.setAttribute(ks, "true");
    const n = document.createElement("a");
    n.classList.add("ellipsis-btn"), n.setAttribute("aria-label", "Show more links"), n.setAttribute("role", "button"), n.setAttribute("href", "#"), n.textContent = "\u2026";
    const o = (r) => {
      r.preventDefault(), this._manuallyExpanded = !0, this.collapsed = !1, this._handleSlotChange(), this._dispatchExpandEvent(), this._moveFocusToFirstExpandCrumb();
    };
    n.addEventListener("click", o), n.addEventListener("keydown", (r) => {
      r.key === " " && o(r);
    }), t.appendChild(n), t.appendChild(this._createIcon("chevron_right", "14")), e.insertAdjacentElement("afterend", t);
  }
  /**
   * Main logic for cloning and handling user slots.
   * New <ol>, <li>, and <a> tags are created and rendered out as crumbs for the breadcrumbs trail.
   */
  _handleSlotChange() {
    const e = this._mediaQuery?.matches ?? window.innerWidth < 768, t = this._getSlottedOl();
    if (!t) return;
    t.querySelectorAll(`li[${ks}]`).forEach((g) => g.remove());
    const n = this._getSlottedItems(t);
    if (n.length === 0) return;
    if (n.forEach((g) => this._resetItem(g)), n.length === 1) {
      this._applyBackToParentStyle(n[0]);
      return;
    }
    if (e && this.backToParent) {
      const x = this._isCurrentPage(n[n.length - 1]) ? n.length - 2 : n.length - 1;
      n.forEach((k, T) => {
        T === x ? this._applyBackToParentStyle(k) : (this._applyCrumbStyle(k, this._isCurrentPage(k)), k.classList.add("hide"));
      });
      return;
    }
    const o = !this._manuallyExpanded && n.length > this._collapseThreshold, r = this.collapsed || o, i = n[n.length - 1], u = this._isCurrentPage(i), p = Math.min(1, n.length - 1), b = Math.min(
      u ? 2 : 1,
      n.length - p
    );
    n.forEach((g, x) => {
      const k = x < p, T = x >= n.length - b, me = k || T, Fe = r && !me;
      this._applyCrumbStyle(g, this._isCurrentPage(g)), Fe && g.classList.add("hide"), me || g.classList.add("intermediate"), x === p - 1 && r && n.length > 2 && this._insertEllipsis(g);
    });
  }
  _moveFocusToFirstExpandCrumb() {
    setTimeout(() => {
      this._getSlottedOl()?.querySelector("li.intermediate")?.querySelector("a")?.focus();
    }, 0);
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _dispatchExpandEvent() {
    this.dispatchEvent(
      new CustomEvent("nys-expand", {
        detail: { id: this.id },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    return y`<nav
      class="nys-breadcrumbs ${this.backgroundBar ? "nys-breadcrumbs--background-bar" : ""}"
      aria-label=${this.ariaLabel || "Breadcrumb"}
    >
      <slot @slotchange=${this._handleSlotChange}></slot>
    </nav>`;
  }
};
La.styles = E(Wu);
let jt = La;
bo([
  l({ type: String, reflect: !0 })
], jt.prototype, "id");
bo([
  l({ type: String })
], jt.prototype, "ariaLabel");
bo([
  l({ type: String, reflect: !0 })
], jt.prototype, "size");
bo([
  l({ type: Boolean })
], jt.prototype, "backToParent");
bo([
  l({ type: Boolean })
], jt.prototype, "collapsed");
bo([
  l({ type: Boolean })
], jt.prototype, "backgroundBar");
bo([
  l({ type: Boolean, reflect: !0 })
], jt.prototype, "disabled");
customElements.get("nys-breadcrumbs") || customElements.define("nys-breadcrumbs", jt);
const Zu = ':host{--_nys-button-width: fit-content;--_nys-button-height: var(--nys-size-600, 48px);--_nys-button-border-radius: var(--nys-radius-xl, 12px);--_nys-button-padding--y: calc( var(--nys-space-150, 12px) - var(--nys-border-width-md, 2px) );--_nys-button-cursor: pointer;--_nys-button-padding--x: calc( var(--nys-space-250, 20px) - var(--nys-border-width-md, 2px) );--_nys-button-gap: var(--nys-space-100, 8px);--_nys-button-justify-content: center;--_nys-button-border-style: solid;--_nys-button-border-width: var(--nys-border-width-md, 2px);--_nys-button-outline-width: var(--nys-border-width-md, 2px);--_nys-button-outline-offset: var(--nys-space-2px, 2px);--_nys-button-outline-color: var(--nys-color-focus, #004dd1);--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-theme, #154973) );--_nys-button-color: var( --nys-button-color, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-theme-strong, #0e324f) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-theme-stronger, #081b2b) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00);--_nys-button-font-size: var(--nys-font-size-ui-md, 16px);--_nys-button-font-weight: var(--nys-font-weight-semibold, 600);--_nys-button-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-button-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-button-text-decoration: none;display:inline-flex;width:var(--_nys-button-width);vertical-align:middle}:host([size=sm]){--_nys-button-height: var(--nys-size-500, 40px);--_nys-button-padding--y: calc( var(--nys-space-100, 8px) - var(--nys-border-width-md, 2px) );--_nys-button-padding--x: calc( var(--nys-space-200, 16px) - var(--nys-border-width-md, 2px) )}:host([size=lg]){--_nys-button-height: var(--nys-size-700, 56px);--_nys-button-padding--y: calc( var(--nys-space-200, 16px) - var(--nys-border-width-md, 2px) );--_nys-button-padding--x: calc( var(--nys-space-300, 24px) - var(--nys-border-width-md, 2px) )}:host([fullWidth]){width:100%}:host([fullWidth]) .nys-button__linkwrapper{width:100%}:host([fullWidth]) .nys-button{width:100%}:host([variant=filled]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-theme, #154973) );--_nys-button-color: var( --nys-button-color, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-theme-strong, #0e324f) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--hover: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-theme-stronger, #081b2b) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--active: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1)}:host([variant=outline]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-surface, #ffffff) );--_nys-button-color: var(--nys-button-color, var(--nys-color-theme, #154973));--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-theme, #154973) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-theme-weaker, #eff6fb) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-theme, #154973) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-theme, #154973) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-theme-weak, #cddde9) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-theme, #154973) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-theme, #154973) );--_nys-button-background-color--disabled: var(--nys-color-surface, #ffffff);--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-button-border-color--disabled: var(--nys-color-neutral-100, #d0d0ce)}:host([variant=text]){--_nys-button-height: fit-content;--_nys-button-border-radius: var(--nys-radius-md, 4px);--_nys-button-padding--y: var(--nys-space-2px, 2px);--_nys-button-padding--x: 0;--_nys-button-border-width: 0px;--_nys-button-text-decoration: underline;--_nys-button-text-decoration-thickness: var( --nys-font-decoration-thickness-regular, 7% );--_nys-button-text-decoration-thickness--hover: var( --nys-font-decoration-thickness-strong, 14% );--_nys-button-text-decoration-thickness--active: var( --nys-font-decoration-thickness-strong, 14% );--_nys-button-gap: var(--nys-space-50, 4px);--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-color: var(--nys-button-color, var(--nys-color-link, #004dd1));--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-link-strong, #003ba1) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-link-strongest, #002971) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-transparent, #ffffff00 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00)}:host([variant=ghost]){--_nys-button-gap: var(--nys-space-50, 4px);--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-color: var(--nys-button-color, var(--nys-color-text, #1b1b1b));--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-black-transparent-100, #0000001a) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text, #1b1b1b) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-black-transparent-200, #00000033) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text, #1b1b1b) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-transparent, #ffffff00 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00)}:host([variant=filled][inverted]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-surface, #ffffff) );--_nys-button-color: var(--nys-button-color, var(--nys-color-text, #1b1b1b));--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00);--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-neutral-100, #d0d0ce) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text, #1b1b1b) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-neutral-300, #a7a9ab) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text, #1b1b1b) );--_nys-button-background-color--disabled: var(--nys-color-text, #1b1b1b);--_nys-button-color--disabled: var(--nys-color-text-disabled, #62666a)}:host([variant=outline][inverted]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-surface-reverse, #1b1b1b) );--_nys-button-color: var( --nys-button-color, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-ink-reverse, #ffffff) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-surface-reverse, #1b1b1b) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text-reverse-weak, #d0d0ce) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-neutral-100, #d0d0ce) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-surface-reverse, #1b1b1b) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text-reverse-weaker, #bec0c1) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-neutral-300, #a7a9ab) );--_nys-button-background-color--disabled: var( --nys-color-surface-reverse, #1b1b1b );--_nys-button-color--disabled: var( --nys-color-text-reverse-disabled, #62666a );--_nys-button-border-color--disabled: var(--nys-color-neutral-600, #62666a)}:host([variant=text][inverted]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-color: var( --nys-button-color, var(--nys-color-link-reverse, #a7a9ab) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-link-reverse-strong, #ededed) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-reverse-strongest, #ffffff) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-transparent, #ffffff00 );--_nys-button-color--disabled: var( --nys-color-text-reverse-disabled, #62666a );--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00)}:host([variant=ghost][inverted]){--_nys-button-background-color: var( --nys-button-background-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-color: var( --nys-button-color, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color: var( --nys-button-border-color, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--hover: var( --nys-button-background-color--hover, var(--nys-color-white-transparent-200, #ffffff33) );--_nys-button-color--hover: var( --nys-button-color--hover, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--hover: var( --nys-button-border-color--hover, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--active: var( --nys-button-background-color--active, var(--nys-color-white-transparent-300, #ffffff4d) );--_nys-button-color--active: var( --nys-button-color--active, var(--nys-color-text-reverse, #ffffff) );--_nys-button-border-color--active: var( --nys-button-border-color--active, var(--nys-color-transparent, #ffffff00) );--_nys-button-background-color--disabled: var( --nys-color-transparent, #ffffff00 );--_nys-button-color--disabled: var(--nys-color-text-disabled, #62666a);--_nys-button-border-color--disabled: var(--nys-color-transparent, #ffffff00)}:host([inverted]){--_nys-button-outline-color: var(--nys-color-focus-reverse, #7aa5e7)}:host([circle]){--_nys-button-width: var(--_nys-button-height);--_nys-button-border-radius: var(--nys-radius-round, 1776px);--_nys-button-padding--y: 0;--_nys-button-padding--x: 0}:host([circle]) .nys-button{max-width:var(--_nys-button-height);max-height:var(--_nys-button-height)}.nys-button{width:var(--_nys-button-width);min-height:var(--_nys-button-height);border-radius:var(--_nys-button-border-radius);padding:var(--_nys-button-padding--y) var(--_nys-button-padding--x);display:flex;align-items:center;justify-content:var(--_nys-button-justify-content);gap:var(--_nys-button-gap);font-family:var(--_nys-button-font-family);font-size:var(--_nys-button-font-size);font-weight:var(--_nys-button-font-weight);line-height:var(--_nys-button-line-height);text-decoration:var(--_nys-button-text-decoration);box-sizing:border-box;background-color:var(--_nys-button-background-color);color:var(--_nys-button-color);border-color:var(--_nys-button-border-color);border-style:var(--_nys-button-border-style);border-width:var(--_nys-button-border-width);cursor:var(--_nys-button-cursor)}.nys-button:hover{background-color:var(--_nys-button-background-color--hover);color:var(--_nys-button-color--hover);border-color:var(--_nys-button-border-color--hover);text-decoration-thickness:var(--_nys-button-text-decoration-thickness--hover, auto)}.nys-button:active,.nys-button.active{background-color:var(--_nys-button-background-color--active);color:var(--_nys-button-color--active);border-color:var(--_nys-button-border-color--active);text-decoration-thickness:var(--_nys-button-text-decoration-thickness--active, auto)}.nys-button:disabled,a[disabled]{background-color:var(--_nys-button-background-color--disabled);color:var(--_nys-button-color--disabled);border-color:var(--_nys-button-border-color--disabled);--_nys-button-cursor: not-allowed}a[disabled]{pointer-events:none}.nys-button:focus-visible,.active-focus{outline-offset:var(--_nys-button-outline-offset);outline:solid var(--_nys-button-outline-width) var(--_nys-button-outline-color)}.nys-button__text{display:flex;align-items:center;-webkit-user-select:none;user-select:none}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;border:0}:host([hidden]){display:none}';
var Qu = Object.defineProperty, te = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Qu(e, t, o), o;
};
const wr = class wr extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.size = "md", this.fullWidth = !1, this.variant = "filled", this.inverted = !1, this.label = "", this.ariaControls = "", this.ariaExpanded = "", this.ariaCurrent = "", this.prefixIcon = "", this.suffixIcon = "", this.circle = !1, this.icon = "", this.disabled = !1, this.form = null, this.value = "", this.ariaDescription = "", this.type = "button", this.onClick = null, this.href = "", this.target = "_self", this._hasPrefixSlot = !1, this._hasSuffixSlot = !1, this._hasCircleSlot = !1;
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   *
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals). super.connectedCallback() assigns
   * an id when one is not provided (prefix = the element's localName).
   */
  _onPrefixSlotChange(e) {
    const t = e.target;
    this._hasPrefixSlot = t.assignedElements({ flatten: !0 }).length > 0;
  }
  _onSuffixSlotChange(e) {
    const t = e.target;
    this._hasSuffixSlot = t.assignedElements({ flatten: !0 }).length > 0;
  }
  _onCircleSlotChange(e) {
    const t = e.target;
    this._hasCircleSlot = t.assignedElements({ flatten: !0 }).length > 0;
  }
  _manageFormAction() {
    typeof this.onClick == "function" && this.onClick !== null && this.onClick(new Event("click"));
    const e = this.internals?.form;
    if (e)
      switch (this.type) {
        case "submit": {
          const t = this.name !== "" && this.value !== "";
          t && this.setFormValue(this.value);
          try {
            e.requestSubmit();
          } finally {
            t && this.setFormValue(null);
          }
          break;
        }
        case "reset":
          e.reset();
          break;
      }
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _handleFocus() {
    ue(this, "focus");
  }
  _handleBlur() {
    this.shadowRoot?.querySelector(".nys-button")?.classList.remove("active-focus"), ue(this, "blur");
  }
  _handleClick(e) {
    if (this.disabled) {
      e.preventDefault();
      return;
    }
    this._manageFormAction(), J(this, "nys-click", void 0);
  }
  _handleKeydown(e) {
    if (e.code === "Space" || e.code === "Enter" || e.key === " " || e.key === "Enter") {
      if (this.disabled) return;
      e.preventDefault();
      const t = this.renderRoot.querySelector(".nys-button");
      if (t?.classList.add("active"), setTimeout(() => t?.classList.remove("active"), 150), this.href) {
        const n = this.renderRoot.querySelector(
          "a.nys-button"
        );
        n && n.click();
      } else
        this._handleAnyAttributeFunction(), this._handleClick(e);
    }
  }
  _handleKeyup(e) {
    (e.code === "Space" || e.code === "Enter" || e.key === " " || e.key === "Enter") && this.renderRoot.querySelector(".nys-button")?.classList.remove("active");
  }
  /**
   * Handles inline onclick attributes for keyboard activation.
   *
   * Native clicks execute inline onclick attributes automatically, but
   * keyboard activation of the custom element does not trigger that native
   * behavior. Dispatching a synthetic click lets the browser's own inline
   * event handler mechanism execute any onclick attribute safely without
   * eval() or new Function().
   */
  _handleAnyAttributeFunction() {
    this.click();
  }
  focus(e) {
    const t = this.renderRoot.querySelector(
      this.href ? "a.nys-button" : "button.nys-button"
    );
    t ? t.focus(e) : super.focus(e);
  }
  render() {
    return y`
      ${this.href ? y`
            <div class="nys-button__linkwrapper">
              <a
                class="nys-button"
                name=${_(this.name ? this.name : void 0)}
                ?disabled=${this.disabled}
                aria-disabled="${this.disabled ? "true" : "false"}"
                value=${_(this.value ? this.value : void 0)}
                href=${this.href}
                target=${this.target}
                @click=${this._handleClick}
                @focus="${this._handleFocus}"
                @blur="${this._handleBlur}"
                @keydown="${this._handleKeydown}"
                @keyup="${this._handleKeyup}"
                aria-description=${_(this.ariaDescription || void 0)}
                aria-expanded=${_(this.ariaExpanded || void 0)}
                aria-current=${_(this.ariaCurrent || void 0)}
              >
                <slot
                  name="prefix-icon"
                  @slotchange=${this._onPrefixSlotChange}
                  ?hidden=${!this.prefixIcon && !this._hasPrefixSlot}
                >
                  ${this.prefixIcon ? y`<nys-icon
                        size="16"
                        name=${this.prefixIcon}
                      ></nys-icon>` : ""}
                </slot>
                ${this.circle ? y`<div class="nys-button__text sr-only">
                      ${this.label}
                    </div>` : this.label ? y`<div class="nys-button__text">${this.label}</div>` : y` <slot class="nys-button__default-slot"></slot> `}
                <slot
                  name="suffix-icon"
                  @slotchange=${this._onSuffixSlotChange}
                  ?hidden=${!this.suffixIcon && !this._hasSuffixSlot}
                >
                  ${this.suffixIcon ? y`<nys-icon
                        size="16"
                        name=${this.suffixIcon}
                      ></nys-icon>` : ""}
                </slot>
                <slot
                  name="circle-icon"
                  @slotchange=${this._onCircleSlotChange}
                  ?hidden=${!this.circle || !this.icon && !this._hasCircleSlot}
                >
                  ${this.icon ? y`<nys-icon
                        size=${this.size === "sm" ? "24" : this.size === "lg" ? "40" : "32"}
                        name=${this.icon}
                      ></nys-icon>` : ""}
                </slot>
              </a>
            </div>
          ` : y`
            <button
              class="nys-button"
              name=${_(this.name ? this.name : void 0)}
              ?disabled=${this.disabled}
              form=${_(this.form || void 0)}
              value=${_(this.value ? this.value : void 0)}
              type=${this.type}
              aria-controls=${_(this.ariaControls || void 0)}
              @click=${this._handleClick}
              @focus=${this._handleFocus}
              @blur=${this._handleBlur}
              @keydown=${this._handleKeydown}
              @keyup=${this._handleKeyup}
              aria-description=${_(this.ariaDescription || void 0)}
              aria-expanded=${_(this.ariaExpanded || void 0)}
              aria-current=${_(this.ariaCurrent || void 0)}
            >
              <slot
                name="prefix-icon"
                @slotchange=${this._onPrefixSlotChange}
                ?hidden=${!this.prefixIcon && !this._hasPrefixSlot}
              >
                ${this.prefixIcon ? y`<nys-icon
                      size="16"
                      name=${this.prefixIcon}
                    ></nys-icon>` : ""}
              </slot>
              ${this.circle ? y`<div class="nys-button__text sr-only">
                    ${this.label}
                  </div>` : this.label ? y`<div class="nys-button__text">${this.label}</div>` : y` <slot class="nys-button__default-slot"></slot> `}
              <slot
                name="suffix-icon"
                @slotchange=${this._onSuffixSlotChange}
                ?hidden=${!this.suffixIcon && !this._hasSuffixSlot}
              >
                ${this.suffixIcon ? y`<nys-icon
                      size="16"
                      name=${this.suffixIcon}
                    ></nys-icon>` : ""}
              </slot>
              <slot
                name="circle-icon"
                @slotchange=${this._onCircleSlotChange}
                ?hidden=${!this.circle || !this.icon && !this._hasCircleSlot}
              >
                ${this.icon ? y`<nys-icon
                      size=${this.size === "sm" ? "24" : this.size === "lg" ? "40" : "32"}
                      name=${this.icon}
                    ></nys-icon>` : ""}
              </slot>
            </button>
          `}
    `;
  }
};
wr.styles = E(Zu), wr.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let N = wr;
te([
  l({ type: String, reflect: !0 })
], N.prototype, "id");
te([
  l({ type: String, reflect: !0 })
], N.prototype, "name");
te([
  l({ type: String, reflect: !0 })
], N.prototype, "size");
te([
  l({ type: Boolean, reflect: !0 })
], N.prototype, "fullWidth");
te([
  l({ type: String, reflect: !0 })
], N.prototype, "variant");
te([
  l({ type: Boolean, reflect: !0 })
], N.prototype, "inverted");
te([
  l({ type: String })
], N.prototype, "label");
te([
  l({ type: String })
], N.prototype, "ariaControls");
te([
  l({ type: String })
], N.prototype, "ariaExpanded");
te([
  l({ type: String })
], N.prototype, "ariaCurrent");
te([
  l({ type: String })
], N.prototype, "prefixIcon");
te([
  l({ type: String })
], N.prototype, "suffixIcon");
te([
  l({ type: Boolean, reflect: !0 })
], N.prototype, "circle");
te([
  l({ type: String })
], N.prototype, "icon");
te([
  l({ type: Boolean, reflect: !0 })
], N.prototype, "disabled");
te([
  l({ type: String, reflect: !0 })
], N.prototype, "form");
te([
  l({ type: String })
], N.prototype, "value");
te([
  l({ type: String })
], N.prototype, "ariaDescription");
te([
  l({ type: String, reflect: !0 })
], N.prototype, "type");
te([
  l({ attribute: !1 })
], N.prototype, "onClick");
te([
  l({ type: String })
], N.prototype, "href");
te([
  l({ type: String, reflect: !0 })
], N.prototype, "target");
te([
  C()
], N.prototype, "_hasPrefixSlot");
te([
  C()
], N.prototype, "_hasSuffixSlot");
te([
  C()
], N.prototype, "_hasCircleSlot");
customElements.get("nys-button") || customElements.define("nys-button", N);
const Xu = ':host{display:inline-flex;--_nys-badge-width: fit-content;--_nys-badge-height: var(--nys-size-600, 48px);--_nys-badge-radius: var(--nys-radius-round, 1776px);--_nys-badge-padding: var(--nys-space-2-px, 2px) var(--nys-space-100, 8px);--_nys-badge-gap: var(--nys-space-50, 4px);--_nys-badge-color: var(--nys-color-ink, #000000);--_nys-badge-background-color: var(--nys-color-base-weak, #f6f6f6);--_nys-badge-border-color: var(--nys-color-base, #62666a);--_nys-badge-border-width: var(--nys-border-width-sm, 1px);--_nys-badge-font-size: var(--nys-font-size-ui-sm, 14px);--_nys-badge-font-weight: var(--nys-font-weight-semibold, 600);--_nys-badge-line-height: var(--nys-font-lineheight-ui-sm, 24px);--_nys-badge-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-badge-prefix-font-weight: var(--nys-font-weight-regular, 400)}:host([hidden]){display:none}:host([size=sm]){--_nys-badge-font-size: var(--nys-font-size-ui-xs, 12px);--_nys-badge-line-height: var(--nys-font-lineheight-ui-xs, 20px)}:host([intent=base]){--_nys-badge-background-color: var(--nys-color-base-weak, #f6f6f6);--_nys-badge-border-color: var(--nys-color-base, #62666a)}:host([intent=danger]),:host([intent=error]){--_nys-badge-background-color: var(--nys-color-danger-weak, #f7eaea);--_nys-badge-border-color: var(--nys-color-danger-strong, #721c1c)}:host([intent=emergency]){--_nys-badge-background-color: var(--nys-color-emergency, #721c1c);--_nys-badge-border-color: var(--nys-color-danger-strong, #721c1c);--_nys-badge-color: var(--nys-color-white, #ffffff)}:host([intent=emergency]) .nys-badge{--nys-icon-color: var(--nys-color-white, #ffffff)}:host([intent=info]){--_nys-badge-background-color: var(--nys-color-info-weak, #e5effa);--_nys-badge-border-color: var(--nys-color-info-strong, #002971)}:host([intent=success]){--_nys-badge-background-color: var(--nys-color-success-weak, #e8f1ea);--_nys-badge-border-color: var(--nys-color-success-strong, #0f3d18)}:host([intent=warning]){--_nys-badge-background-color: var(--nys-color-warning-weak, #fefae5);--_nys-badge-border-color: var(--nys-color-warning-strong, #6a5700)}:host([strong]){--_nys-badge-background-color: var(--_nys-badge-border-color);--_nys-badge-color: var(--nys-color-white, #ffffff)}:host([strong]) .nys-badge{--nys-icon-color: var(--nys-color-white, #ffffff)}:host([strong][intent=info]){--_nys-badge-border-color: var(--nys-color-info, #004dd1)}:host([strong][intent=success]){--_nys-badge-border-color: var(--nys-color-success, #1e752e)}:host([strong][intent=danger]),:host([strong][intent=error]){--_nys-badge-border-color: var(--nys-color-danger, #b52c2c)}:host([strong][intent=emergency]){--_nys-badge-border-color: var(--nys-color-emergency, #721c1c)}:host([strong][intent=warning]){--_nys-badge-border-color: var(--nys-color-warning, #face00);--_nys-badge-color: var(--nys-color-ink, #000000)}:host([strong][intent=warning]) .nys-badge{--nys-icon-color: var(--nys-color-ink, #000000)}.nys-badge{display:flex;width:fit-content;align-items:center;justify-content:center;gap:var(--_nys-badge-gap);padding:var(--_nys-badge-padding);border:var(--_nys-badge-border-width) solid var(--_nys-badge-border-color);background-color:var(--_nys-badge-background-color);color:var(--_nys-badge-color);border-radius:var(--_nys-badge-radius);font-family:var(--_nys-badge-font-family);font-size:var(--_nys-badge-font-size);font-weight:var(--_nys-badge-font-weight);line-height:var(--_nys-badge-line-height);cursor:default;--nys-icon-color: var(--_nys-badge-border-color)}.nys-badge__prefix{font-weight:var(--_nys-badge-prefix-font-weight)}.nys-badge__sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}';
var Ju = Object.defineProperty, Et = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Ju(e, t, o), o;
}, Ut;
const _t = (Ut = class extends I {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.size = "md", this.intent = "base", this.prefixLabel = "", this.label = "", this.srText = "", this.strong = !1, this.prefixIcon = null, this.suffixIcon = null, this._hasPrefixSlot = !1, this._hasSuffixSlot = !1;
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback();
  }
  /**
   * Resolves the screen-reader-only text describing the badge's semantic intent.
   * Returns null when no intent description should be announced.
   */
  resolveIntentSrText() {
    return this.srText ? null : Ut.INTENT_SR_TEXT[this.intent] ?? null;
  }
  /**
   * Resolves which icon should be rendered.
   * @param icon The icon property value (string or boolean)
   * @returns Icon name or null if no icon should be rendered
   */
  resolveIcon(e) {
    return e === !0 || e === "" ? Ut.DEFAULT_ICONS[this.intent] ?? "info" : typeof e == "string" && e.trim() !== "" && e !== "false" ? e : null;
  }
  _onPrefixSlotChange(e) {
    const t = e.target;
    this._hasPrefixSlot = t.assignedElements({ flatten: !0 }).length > 0;
  }
  _onSuffixSlotChange(e) {
    const t = e.target;
    this._hasSuffixSlot = t.assignedElements({ flatten: !0 }).length > 0;
  }
  render() {
    const e = this.resolveIcon(this.prefixIcon), t = this.resolveIcon(this.suffixIcon), n = this.resolveIntentSrText();
    return y`
      <mark class="nys-badge">
        <slot
          name="prefix-icon"
          @slotchange=${this._onPrefixSlotChange}
          ?hidden=${!e && !this._hasPrefixSlot}
        >
          ${e ? y`<nys-icon size="16" name=${e}></nys-icon>` : ""}
        </slot>
        ${this.prefixLabel ? y`<div class="nys-badge__prefix">${this.prefixLabel}</div>` : ""}
        <div class="nys-badge__label">
          ${n ? y`<span class="nys-badge__sr-only"
                >${n + ": "}</span
              >` : ""}
          ${this.label}
          ${this.srText ? y`<span class="nys-badge__sr-only"
                >${": " + this.srText}</span
              >` : ""}
        </div>

        <slot
          name="suffix-icon"
          @slotchange=${this._onSuffixSlotChange}
          ?hidden=${!t && !this._hasSuffixSlot}
        >
          ${t ? y`<nys-icon size="16" name=${t}></nys-icon>` : ""}
        </slot>
      </mark>
    `;
  }
}, Ut.styles = E(Xu), Ut.DEFAULT_ICONS = {
  base: "info",
  info: "info",
  success: "check_circle",
  warning: "warning",
  danger: "error",
  error: "error",
  emergency: "emergency_home"
}, Ut.INTENT_SR_TEXT = {
  info: "Info",
  success: "Success",
  warning: "Warning",
  danger: "Danger",
  error: "Danger",
  emergency: "Emergency"
}, Ut);
Et([
  l({
    type: String,
    reflect: !0,
    converter: {
      toAttribute: (s) => s || void 0
    }
  })
], _t.prototype, "id");
Et([
  l({
    type: String,
    reflect: !0,
    converter: {
      toAttribute: (s) => s || void 0
    }
  })
], _t.prototype, "name");
Et([
  l({ type: String, reflect: !0 })
], _t.prototype, "size");
Et([
  l({ type: String, reflect: !0 })
], _t.prototype, "intent");
Et([
  l({ type: String })
], _t.prototype, "prefixLabel");
Et([
  l({ type: String })
], _t.prototype, "label");
Et([
  l({ type: String })
], _t.prototype, "srText");
Et([
  l({ type: Boolean, reflect: !0 })
], _t.prototype, "strong");
Et([
  l({ type: String })
], _t.prototype, "prefixIcon");
Et([
  l({ type: String })
], _t.prototype, "suffixIcon");
Et([
  C()
], _t.prototype, "_hasPrefixSlot");
Et([
  C()
], _t.prototype, "_hasSuffixSlot");
let eh = _t;
customElements.get("nys-badge") || customElements.define("nys-badge", eh);
const th = '@charset "UTF-8";:host{--_nys-card-width: 100%;--_nys-card-height: var( --nys-card-height, fit-content );--_nys-card-border-radius: var(--nys-radius-xl, 12px);--_nys-card-border-radius--media: 0;--_nys-card-border-color: var(--nys-color-neutral-200, #bec0c1);--_nys-card-padding--t: var(--nys-space-200, 16px);--_nys-card-padding--x: var(--nys-space-300, 24px);--_nys-card-padding--b: var(--nys-space-250, 20px);--_nys-card-padding-bottom--preheading: var(--nys-space-150, 12px);--_nys-card-background-color: var(--nys-color-surface, #ffffff);--_nys-card-gap: var(--nys-space-100, 8px);--_nys-card-padding--media-inset: var(--nys-space-300, 24px);--_nys-card-size--media-accent: var(--nys-space-800, 64px);--_nys-card-offset--media-accent: var(--nys-space-300, 24px);--_nys-card-border-radius--media-accent: var(--nys-radius-xxl, 16px);--_nys-card-background-color--media-accent: var(--nys-color-accent, #face00);--_nys-card-cursor: pointer;--_nys-card-border-color--hover: var(--nys-color-neutral-700, #4a4d4f);--_nys-card-border-color--active: var(--nys-color-neutral-900, #1b1b1b);--_nys-card-outline-color: var(--nys-color-focus, #004dd1);--_nys-card-outline-width: var(--nys-border-width-md, 2px);--_nys-card-outline-offset: var(--nys-space-2px, 2px);--_nys-card-color: var(--nys-color-text-weak, #4a4d4f);--_nys-card-font-family: var(--nys-font-family-ui, "Proxima Nova");--_nys-card-font-style: normal;--_nys-card-font-weight: 400;--_nys-card-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-card-letter-spacing: var(--nys-font-letterspacing-ui-md, .044px);--_nys-card-font-size--preheading: var( --nys-card-font-size--preheading, var(--nys-font-size-ui-sm, 14px) );--_nys-card-line-height--preheading: var( --nys-card-line-height--preheading, var(--nys-font-lineheight-ui-sm, 24px) );--_nys-card-font-size--heading: var( --nys-card-font-size--heading, var(--nys-font-size-h4, 22px) );--_nys-card-line-height--heading: var( --nys-card-line-height--heading, var(--nys-font-lineheight-h4, 32px) );--_nys-card-font-size--subheading: var( --nys-card-font-size--subheading, var(--nys-font-size-ui-md, 16px) );--_nys-card-line-height--subheading: var( --nys-card-line-height--subheading, var(--nys-font-lineheight-ui-md, 24px) );--_nys-card-font-size--description: var( --nys-card-font-size--description, var(--nys-font-size-ui-sm, 14px) );--_nys-card-line-height--description: var( --nys-card-line-height--description, var(--nys-font-lineheight-ui-sm, 24px) );display:block;width:var(--_nys-card-width);max-width:100%}:host([hidden]){display:none}:host([inset]){--_nys-card-border-radius--media: var(--nys-radius-md, 4px)}:host([inset]) .nys-card__media-container{padding:var(--_nys-card-padding--media-inset) var(--_nys-card-padding--media-inset) 0}:host([inset]) .nys-card--media-accent{inset-inline-end:calc(var(--_nys-card-offset--media-accent) + var(--_nys-card-padding--media-inset))}:host([elevated]) .nys-card{box-shadow:var(--nys-shadow-raised)}:host([size=sm]){--_nys-card-font-size--preheading: var(--nys-font-size-ui-xs, 12px);--_nys-card-line-height--preheading: var(--nys-font-lineheight-ui-xs, 20px);--_nys-card-font-size--heading: var(--nys-font-size-h6, 18px);--_nys-card-line-height--heading: var(--nys-font-lineheight-h6, 28px);--_nys-card-font-size--subheading: var(--nys-font-size-ui-sm, 14px);--_nys-card-line-height--subheading: var(--nys-font-lineheight-ui-sm, 24px);--_nys-card-font-size--description: var(--nys-font-size-ui-xs, 12px);--_nys-card-line-height--description: var(--nys-font-lineheight-ui-xs, 20px)}:host([size=lg]){--_nys-card-font-size--preheading: var(--nys-font-size-ui-md, 16px);--_nys-card-line-height--preheading: var(--nys-font-lineheight-ui-md, 24px);--_nys-card-font-size--heading: var(--nys-font-size-h2, 28px);--_nys-card-line-height--heading: var(--nys-font-lineheight-h2, 36px);--_nys-card-font-size--subheading: var(--nys-font-size-ui-lg, 18px);--_nys-card-line-height--subheading: var(--nys-font-lineheight-ui-lg, 28px);--_nys-card-font-size--description: var(--nys-font-size-ui-md, 16px);--_nys-card-line-height--description: var(--nys-font-lineheight-ui-md, 24px);--_nys-card-gap: var(--nys-space-150, 12px)}.nys-card{color:var(--_nys-card-color);font-family:var(--_nys-card-font-family);font-size:var(--_nys-card-font-size--description);font-style:var(--_nys-card-font-style);font-weight:var(--_nys-card-font-weight);line-height:var(--_nys-card-line-height);letter-spacing:var(--_nys-card-letter-spacing);width:100%;height:var(--_nys-card-height);display:flex;flex-direction:column;align-items:start;justify-content:center;border-radius:var(--_nys-card-border-radius);border:var(--nys-border-width-sm, 1px) solid var(--_nys-card-border-color);background-color:var(--_nys-card-background-color);overflow:hidden}.nys-card__media-container{position:relative;box-sizing:border-box;width:100%;height:fit-content}.nys-card__media-container ::slotted([slot=media]){display:block;max-width:100%;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:var(--_nys-card-border-radius--media)}.nys-card__media-container .nys-card--media-accent{position:absolute;inset-inline-end:var(--_nys-card-offset--media-accent);bottom:var(--_nys-card-offset--media-accent);width:var(--_nys-card-size--media-accent);height:var(--_nys-card-size--media-accent);overflow:hidden;background-color:var(--_nys-card-background-color--media-accent);border-radius:var(--_nys-card-border-radius--media-accent);display:flex;justify-content:center;flex-direction:column;align-items:center;color:var(--nys-color-text);font-family:var(--nys-font-family-ui, "Proxima Nova");font-style:normal;font-weight:700}.nys-card__media-container .nys-card--media-accent[hidden]{display:none}.nys-card__media-container .nys-card--media-accent-month{padding:0;margin:0;font-size:var(--nys-font-size-ui-md, 16px);line-height:var(--nys-font-size-ui-md, 16px);letter-spacing:var(--nys-font-letterspacing-ui-md, .044px)}.nys-card__media-container .nys-card--media-accent-day{padding:0;margin:0;font-size:var(--nys-font-size-ui-xl, 20px);line-height:var(--nys-font-size-ui-xl, 20px);letter-spacing:var(--nys-font-letterspacing-ui-xl, .017px)}.nys-card__main-content{margin:var(--_nys-card-padding--t) var(--_nys-card-padding--x) var(--_nys-card-padding--b);display:flex;flex-direction:column;gap:var(--_nys-card-gap);flex:1 1 auto;width:-webkit-fill-available;width:-moz-available;width:fill-available}.nys-card__preheading{padding:0;margin:0;color:var(--nys-color-text-weak, #4a4d4f);font-family:var(--nys-font-family-ui, "Proxima Nova");font-size:var(--_nys-card-font-size--preheading);font-style:normal;font-weight:700;line-height:var(--_nys-card-line-height--preheading);letter-spacing:var(--nys-font-letterspacing-ui-md, .044px)}.nys-card__preheading-slot{display:flex;flex-direction:row;padding-bottom:var(--_nys-card-padding-bottom--preheading)}.nys-card__preheading-slot[hidden]{display:none}.nys-card__heading{padding:0;margin:0;color:var(--nys-color-text);font-family:var(--nys-font-family-heading, "Proxima Nova");font-size:var(--_nys-card-font-size--heading);font-style:normal;font-weight:700;line-height:var(--_nys-card-line-height--heading);letter-spacing:var(--nys-font-letterspacing-h2, .013px)}.nys-card__subheading{padding:0;margin:0;overflow:hidden;color:var(--nys-color-text-weak, #4a4d4f);text-overflow:ellipsis;font-family:var(--nys-font-family-ui, "Proxima Nova");font-size:var(--_nys-card-font-size--subheading);font-style:normal;font-weight:600;line-height:var(--_nys-card-line-height--subheading);letter-spacing:var(--nys-font-letterspacing-ui-lg, .028px)}.nys-card__description{padding:0;margin:0;color:var(--nys-color-text-weak, #4a4d4f);font-family:var(--nys-font-family-ui, "Proxima Nova");font-size:var(--_nys-card-font-size--description);font-style:normal;font-weight:400;line-height:var(--_nys-card-line-height--description);letter-spacing:var(--nys-font-letterspacing-ui-md, .044px)}.nys-card__footer{display:contents}.nys-card--clickable{appearance:none;padding:0;text-align:start;text-decoration:none;cursor:var(--_nys-card-cursor)}.nys-card--clickable:hover{border-color:var(--_nys-card-border-color--hover)}.nys-card--clickable:active{border-color:var(--_nys-card-border-color--active)}.nys-card--clickable:focus-visible{outline:solid var(--_nys-card-outline-width) var(--_nys-card-outline-color);outline-offset:var(--_nys-card-outline-offset)}::slotted([slot=preheading]){display:flex;flex-direction:row}::slotted([slot=footer]){width:-webkit-fill-available;width:-moz-available;width:fill-available;display:flex;flex-direction:row;margin:0 var(--_nys-card-padding--x) var(--nys-space-300)}';
var nh = Object.defineProperty, We = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && nh(e, t, o), o;
};
const Ta = class Ta extends I {
  constructor() {
    super(...arguments), this.id = "", this.size = "md", this.preheading = "", this.heading = "", this.headingLevel = "h2", this.subheading = "", this.description = "", this.inset = !1, this.elevated = !1, this.href = "", this.target = "_self", this.onClick = null, this._hasMedia = !1, this._hasPreheadingSlot = !1, this._accentMonth = "", this._accentDay = "";
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  // A card is interactive when it has somewhere to go or something to run:
  // `href` makes it a link, a click handler makes it a button. `onclick` is the
  // native handler, set by an inline `onclick="…"` attribute on the host.
  get isClickable() {
    return !!this.href || !!this.onClick || !!this.onclick;
  }
  renderHeading() {
    return this.heading ? {
      h1: y`<h1 class="nys-card__heading">${this.heading}</h1>`,
      h2: y`<h2 class="nys-card__heading">${this.heading}</h2>`,
      h3: y`<h3 class="nys-card__heading">${this.heading}</h3>`,
      h4: y`<h4 class="nys-card__heading">${this.heading}</h4>`,
      h5: y`<h5 class="nys-card__heading">${this.heading}</h5>`,
      h6: y`<h6 class="nys-card__heading">${this.heading}</h6>`
    }[this.headingLevel] : "";
  }
  // The accent's two lines live in the light DOM, so the shadow stylesheet
  // cannot reach them. Read their text instead and render it into the badge,
  // where the month and day styles apply: first line is the month, second the day.
  readMediaAccent(e) {
    const t = e.assignedElements({ flatten: !0 }), n = t.length > 1 ? t : Array.from(t[0]?.children ?? []);
    this._accentMonth = n[0]?.textContent?.trim() ?? "", this._accentDay = n[1]?.textContent?.trim() ?? "";
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  hasSlotContent(e) {
    return e.target.assignedNodes({ flatten: !0 }).length > 0;
  }
  handleMediaSlotChange(e) {
    this._hasMedia = this.hasSlotContent(e);
  }
  handlePreheadingSlotChange(e) {
    this._hasPreheadingSlot = this.hasSlotContent(e);
  }
  handleMediaAccentSlotChange(e) {
    this.readMediaAccent(e.target);
  }
  handleClick(e) {
    this.onClick?.(e), this.dispatchEvent(
      new Event("nys-click", { bubbles: !0, composed: !0 })
    );
  }
  handleFocus() {
    this.dispatchEvent(
      new Event("nys-focus", { bubbles: !0, composed: !0 })
    );
  }
  handleBlur() {
    this.dispatchEvent(
      new Event("nys-blur", { bubbles: !0, composed: !0 })
    );
  }
  render() {
    const e = !!(this._accentMonth || this._accentDay), t = !!this.preheading && !this._hasPreheadingSlot, n = y`
      <div class="nys-card__media-container" ?hidden=${!this._hasMedia}>
        <slot
          name="media"
          class="nys-card__media"
          @slotchange=${this.handleMediaSlotChange}
        ></slot>
        <div class="nys-card--media-accent" ?hidden=${!e}>
          <p class="nys-card--media-accent-month">${this._accentMonth}</p>
          <p class="nys-card--media-accent-day">${this._accentDay}</p>
        </div>
        <div class="nys-card__media-accent-source" hidden>
          <slot
            name="media-accent"
            @slotchange=${this.handleMediaAccentSlotChange}
          ></slot>
        </div>
      </div>
      <div class="nys-card__main-content">
        <div>
          ${t ? y`<p class="nys-card__preheading">${this.preheading}</p>` : ""}
          <slot
            name="preheading"
            class="nys-card__preheading-slot"
            ?hidden=${!this._hasPreheadingSlot}
            @slotchange=${this.handlePreheadingSlotChange}
          ></slot>
          ${this.renderHeading()}
          ${this.subheading ? y`<p class="nys-card__subheading">${this.subheading}</p>` : ""}
        </div>
        ${this.description ? y`<p class="nys-card__description">${this.description}</p>` : ""}
        <slot></slot>
      </div>
      <slot name="footer" class="nys-card__footer"></slot>
    `;
    return this.isClickable ? this.href ? y`<a
        class="nys-card nys-card--clickable"
        href=${this.href}
        target=${this.target}
        @click=${this.handleClick}
        @focus=${this.handleFocus}
        @blur=${this.handleBlur}
        >${n}</a
      >` : y`<button
      class="nys-card nys-card--clickable"
      type="button"
      @click=${this.handleClick}
      @focus=${this.handleFocus}
      @blur=${this.handleBlur}
    >
      ${n}
    </button>` : y`<div class="nys-card">${n}</div>`;
  }
};
Ta.styles = E(th);
let Le = Ta;
We([
  l({ type: String, reflect: !0 })
], Le.prototype, "id");
We([
  l({ type: String, reflect: !0 })
], Le.prototype, "size");
We([
  l({ type: String })
], Le.prototype, "preheading");
We([
  l({ type: String })
], Le.prototype, "heading");
We([
  l({ type: String, reflect: !0 })
], Le.prototype, "headingLevel");
We([
  l({ type: String })
], Le.prototype, "subheading");
We([
  l({ type: String })
], Le.prototype, "description");
We([
  l({ type: Boolean })
], Le.prototype, "inset");
We([
  l({ type: Boolean, reflect: !0 })
], Le.prototype, "elevated");
We([
  l({ type: String })
], Le.prototype, "href");
We([
  l({ type: String, reflect: !0 })
], Le.prototype, "target");
We([
  l({ attribute: !1 })
], Le.prototype, "onClick");
We([
  C()
], Le.prototype, "_hasMedia");
We([
  C()
], Le.prototype, "_hasPreheadingSlot");
We([
  C()
], Le.prototype, "_accentMonth");
We([
  C()
], Le.prototype, "_accentDay");
customElements.get("nys-card") || customElements.define("nys-card", Le);
/*!
   * █▄  █  █   █  █▀▀▀█  █▀▀▄  █▀▀▀█
   * █ █ █  █▄▄▄█  ▀▀▀▄▄  █   █ ▀▀▀▄▄
   * █  ▀█    █    █▄▄▄█  █▄▄▀  █▄▄▄█
   *
   * Tooltip Component v1.25.0
   * Part of the New York State Design System
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
*/
/*!
  * New York State Design System v1.25.0
  * Description: A design system for New York State's digital products.
  * Repository: https://github.com/its-hcd/nysds
  * License: MIT
*/
let oh = 0;
function sh(s) {
  return `${s}-${Date.now()}-${oh++}`;
}
const rh = (s) => {
  class e extends s {
    get idPrefix() {
      return this.localName || "nys-element";
    }
    ensureId() {
      this.id || (this.id = sh(this.idPrefix));
    }
    connectedCallback() {
      super.connectedCallback(), this.ensureId();
    }
  }
  return e;
}, ih = /* @__PURE__ */ rh(P), ah = `:host{--_nys-tooltip-color: var(--nys-color-text-reverse, #ffffff);--_nys-tooltip-background-color: var(--nys-color-ink, #1b1b1b);--_nys-tooltip-border-radius: var(--nys-radius-md, 4px);--_nys-tooltip-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-tooltip-font-size: var(--nys-font-size-ui-sm, 14px);--_nys-tooltip-letter-spacing: var(--nys-font-letterspacing-ui-sm, .044px);--_nys-tooltip-line-height: var(--nys-font-lineheight-ui-sm, 24px)}.nys-tooltip__content{position:fixed;top:0;left:0;max-width:400px;width:max-content;max-height:120px;padding:var(--nys-space-50, 4px) var(--nys-space-100, 8px);background-color:var(--_nys-tooltip-background-color);border-radius:var(--_nys-tooltip-border-radius);cursor:auto;z-index:1}.nys-tooltip__inner{color:var(--_nys-tooltip-color);font-family:var(--_nys-tooltip-font-family);font-size:var(--_nys-tooltip-font-size);font-weight:400;line-height:var(--_nys-tooltip-line-height);letter-spacing:var(--_nys-tooltip-letter-spacing);white-space:normal;overflow-wrap:anywhere;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:4;line-clamp:4;-webkit-box-orient:vertical}.nys-tooltip__arrow{position:absolute;width:14px;height:6px;background:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="15" height="6" viewBox="0 0 15 6" fill="none"><path d="M8.15079 5.44218C7.7763 5.76317 7.2237 5.76317 6.84921 5.44218L0.5 0H14.5L8.15079 5.44218Z" fill="%231B1B1B"/></svg>') no-repeat center}.nys-tooltip__content[active]{display:block}.fade-out{opacity:0;transition:opacity .2s ease-out}@media(prefers-reduced-motion:reduce){.fade-out{transition:none}}:host([position=top]) .nys-tooltip__arrow{top:100%;left:var(--arrow-offset-x, 50%);transform:translate(-50%)}:host([position=bottom]) .nys-tooltip__arrow{bottom:100%;left:var(--arrow-offset-x, 50%);transform:translate(-50%) rotate(180deg)}:host([position=left]) .nys-tooltip__arrow{left:100%;top:50%;transform:translateY(-50%) rotate(-90deg);margin-left:-4px}:host([position=right]) .nys-tooltip__arrow{right:100%;top:50%;transform:translateY(-50%) rotate(90deg);margin-right:-4px}:host([inverted]) .nys-tooltip__content{--_nys-tooltip-color: var(--nys-color-text, #1b1b1b);--_nys-tooltip-background-color: var(--nys-color-ink-reverse, #ffffff)}:host([inverted]) .nys-tooltip__arrow{background:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="15" height="6" viewBox="0 0 15 6" fill="none"><path d="M8.15079 5.44218C7.7763 5.76317 7.2237 5.76317 6.84921 5.44218L0.5 0H14.5L8.15079 5.44218Z" fill="white"/></svg>') no-repeat center}@media(max-width:400px){.nys-tooltip__content{max-width:calc(100vw - 2rem)}}`;
var lh = Object.defineProperty, ch = Object.getOwnPropertyDescriptor, zo = (s, e, t, n) => {
  for (var o = n > 1 ? void 0 : n ? ch(e, t) : e, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = (n ? i(e, t, o) : i(o)) || o);
  return n && o && lh(e, t, o), o;
};
const Ac = class extends ih {
  /**
   * Lifecycle Methods
   * --------------------------------------------------------------------------
   */
  constructor() {
    super(), this.id = "", this.text = "", this.inverted = !1, this.for = "", this._active = !1, this._userHasSetPosition = !1, this._originalUserPosition = null, this._internallyUpdatingPosition = !1, this._hideTimeout = null, this._position = null, this._resizeObserver = null, this._showTooltip = () => {
      if (this._active = !0, this._addScrollListeners(), this._userHasSetPosition && this._originalUserPosition && this._doesPositionFit(this._originalUserPosition)) {
        this.position = this._originalUserPosition, this.updateComplete.then(() => {
          this._userPositionTooltip();
        });
        return;
      }
      this._autoPositionTooltip();
    }, this._handleBlurOrMouseLeave = () => {
      const e = this._getReferenceElement(), t = this.shadowRoot?.querySelector(
        ".nys-tooltip__content"
      );
      e !== document.activeElement && (!e || !t || this._triggerFadeOut(t));
    }, this._cancelFadeOut = () => {
      const e = this.shadowRoot?.querySelector(
        ".nys-tooltip__content"
      ), t = this._getReferenceElement();
      if (!e || !t) return;
      const n = e.matches(":hover"), o = t.matches(":hover"), r = document.activeElement === t;
      !n && !o && !r || (this._hideTimeout && (clearTimeout(this._hideTimeout), this._hideTimeout = null), e.classList.remove("fade-out"), this._active = !0);
    }, this._handleScrollOrResize = () => {
      !this._active || this._hideTimeout || this._showTooltip();
    }, this._handleEscapeKey = (e) => {
      if (e.key === "Escape" && this._active) {
        this._active = !1, this._removeScrollListeners();
        const t = this.shadowRoot?.querySelector(
          ".nys-tooltip__content"
        );
        t && this._resetTooltipPositioningStyles(t);
      }
    };
  }
  get position() {
    return this._position;
  }
  set position(e) {
    const t = this._position;
    this._position = e, this.requestUpdate("position", t), this._internallyUpdatingPosition || (this._userHasSetPosition = e !== null, this._originalUserPosition = e);
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this._handleEscapeKey);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    const e = this._getReferenceElement(), t = this.shadowRoot?.querySelector(".nys-tooltip__content");
    e && t && (e.removeEventListener("mouseenter", this._showTooltip), e.removeEventListener("mouseenter", this._cancelFadeOut), e.removeEventListener("mouseleave", this._handleBlurOrMouseLeave), e.removeEventListener("focusin", this._showTooltip), e.removeEventListener("focusout", this._handleBlurOrMouseLeave), t.removeEventListener("mouseenter", this._cancelFadeOut), t.removeEventListener("mouseleave", this._handleBlurOrMouseLeave)), window.removeEventListener("keydown", this._handleEscapeKey);
  }
  async firstUpdated() {
    await this.updateComplete;
    const e = this._getReferenceElement(), t = this.shadowRoot?.querySelector(".nys-tooltip__content");
    !e || !t || (this.applyInverseTransform(), this._associateTrigger(e), this._applyTooltipPropToFormComponent(e), (e.tagName.toLowerCase() === "nys-button" || e.tagName.toLowerCase() === "nys-icon") && (this._applyFocusBehavior(e), e.addEventListener("mouseenter", this._showTooltip), e.addEventListener("mouseenter", this._cancelFadeOut), e.addEventListener("mouseleave", this._handleBlurOrMouseLeave), e.addEventListener("focusin", this._showTooltip), e.addEventListener("focusout", this._handleBlurOrMouseLeave), t.addEventListener("mouseenter", this._cancelFadeOut), t.addEventListener("mouseleave", this._handleBlurOrMouseLeave)));
  }
  updated(e) {
    super.updated(e);
    const t = this._getReferenceElement();
    t && (this._positionStartingBase(), e.has("text") && (this._applyTooltipPropToFormComponent(t), this._active && this.updateComplete.then(() => this._showTooltip())));
  }
  _triggerFadeOut(e) {
    !e || this._hideTimeout || (e.classList.add("fade-out"), this._hideTimeout = window.setTimeout(() => {
      this._active = !1, this._removeScrollListeners(), this._positionStartingBase(), this._resetTooltipPositioningStyles(e), e.classList.remove("fade-out"), this._hideTimeout = null;
    }, 200));
  }
  // Listen to window scroll so a focus tooltip can auto position even when user move across the page
  _addScrollListeners() {
    window.addEventListener("scroll", this._handleScrollOrResize, !0), this._resizeObserver = new ResizeObserver(() => {
      this._handleScrollOrResize();
    }), this._resizeObserver.observe(document.documentElement);
  }
  _removeScrollListeners() {
    window.removeEventListener("scroll", this._handleScrollOrResize, !0), this._resizeObserver?.disconnect(), this._resizeObserver = null;
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _getReferenceElement() {
    const e = this.for;
    if (!e) return null;
    let t = document.getElementById(e);
    if (t) return t;
    const n = (o) => {
      for (const r of Array.from(o.querySelectorAll("*"))) {
        const i = r.shadowRoot;
        if (i) {
          const u = i.getElementById(e);
          if (u) return u;
          const p = n(i);
          if (p) return p;
        }
      }
      return null;
    };
    return n(document);
  }
  /**
   * Programmatically associates the trigger with the tooltip via
   * `aria-describedby`, per the WAI-ARIA Tooltip pattern. The tooltip bubble
   * (`.nys-tooltip__content`) carries `role="tooltip"` and `id={this.id}`, so we
   * point the trigger's `aria-describedby` at that id. Preserves any existing
   * `aria-describedby` tokens the consumer already set, and avoids duplicates.
   */
  _associateTrigger(e) {
    if (!this.text?.trim()) return;
    const t = (e.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    t.includes(this.id) || (t.push(this.id), e.setAttribute("aria-describedby", t.join(" ")));
  }
  // We need to pass `ariaLabel` or `ariaDescription` to the nys-components so they can announce both their label and the tooltip's text
  async _passAria(e) {
    const t = e.tagName.toLowerCase();
    t === "nys-icon" ? e.setAttribute("ariaLabel", `Hint: ${this.text}`) : t === "nys-button" && e.setAttribute("ariaDescription", `Hint: ${this.text}`);
  }
  /**
   * In React, the reference element found is often the native HTML element within the nys-component.
   * Therefore, this function accounts for the closest NYS component ancestor that supports a tooltip prop.
   */
  _applyTooltipPropToFormComponent(e) {
    const t = e.tagName.toLowerCase();
    if (t.startsWith("nys-")) {
      if (t === "nys-button" || t === "nys-icon") {
        this._applyFocusBehavior(e), this._passAria(e);
        return;
      }
      "tooltip" in e && (e.tooltip = this.text);
    }
  }
  // Applies focus behavior to an otherwise non focus element (i.e. nys-icon is non focusable by default)
  async _applyFocusBehavior(e) {
    if (e.style.cursor = "pointer", e.tagName.toLowerCase() === "nys-icon") {
      "updateComplete" in e && await e.updateComplete;
      const t = e.shadowRoot?.querySelector("svg");
      t && t.setAttribute("tabindex", "0");
    }
  }
  /**
   * Checks if the tooltip fits inside the viewport on the given side of the trigger.
   * Used for auto-positioning. Ignores text overflow for now.
   */
  _doesPositionFit(e) {
    const t = this._getReferenceElement(), n = this.shadowRoot?.querySelector(".nys-tooltip__content");
    if (!t || !n || e == null) return;
    const o = t.getBoundingClientRect(), r = n.getBoundingClientRect(), i = 8, u = {
      top: o.top - i,
      left: o.left - i,
      bottom: window.innerHeight - o.bottom - i,
      right: window.innerWidth - o.right - i
    };
    return {
      top: u.top >= r.height,
      bottom: u.bottom >= r.height,
      left: u.left >= r.width,
      right: u.right >= r.width
    }[e];
  }
  _userPositionTooltip() {
    const e = this.shadowRoot?.querySelector(
      ".nys-tooltip__content"
    ), t = this._getReferenceElement();
    e && t && (this._positionTooltipElement(t, e, this.position), this._shiftTooltipIntoViewport(e));
  }
  // Calculates the best placement based on available space (flips placement if it doesn't fit)
  async _autoPositionTooltip() {
    const e = this._getReferenceElement(), t = this.shadowRoot?.querySelector(
      ".nys-tooltip__content"
    );
    if (!e || !t) return;
    const n = e.getBoundingClientRect(), o = 8, r = {
      top: n.top - o,
      left: n.left - o,
      bottom: window.innerHeight - n.bottom - o,
      right: window.innerWidth - n.right - o
    };
    let i = [
      "top",
      "bottom",
      "right",
      "left"
    ];
    if (this._userHasSetPosition && this._originalUserPosition) {
      const b = this._originalUserPosition;
      b === "left" ? i = ["left", "right", "top", "bottom"] : b === "right" ? i = ["right", "left", "top", "bottom"] : b === "top" ? i = ["top", "bottom", "right", "left"] : b === "bottom" && (i = ["bottom", "top", "right", "left"]);
    }
    for (const b of i)
      if (this._doesPositionFit(b)) {
        this._setInternalPosition(b), await this.updateComplete, this._positionTooltipElement(e, t, b), this._shiftTooltipIntoViewport(t);
        return;
      }
    let u = "top", p = r.top;
    for (const b of i)
      r[b] > p && (p = r[b], u = b);
    this._setInternalPosition(u), await this.updateComplete, this._positionTooltipElement(e, t, u), this._shiftTooltipIntoViewport(t);
  }
  _positionStartingBase() {
    const e = this.shadowRoot?.querySelector(
      ".nys-tooltip__content"
    );
    e && (e.style.top = "0px", e.style.left = "0px");
  }
  _positionTooltipElement(e, t, n) {
    const o = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = 8;
    let u = 0, p = 0;
    switch (n) {
      case "top":
        u = o.top - r.height - i, p = o.left + o.width / 2 - r.width / 2;
        break;
      case "bottom":
        u = o.bottom + i, p = o.left + o.width / 2 - r.width / 2;
        break;
      case "left":
        u = o.top + o.height / 2 - r.height / 2, p = o.left - r.width - i;
        break;
      case "right":
        u = o.top + o.height / 2 - r.height / 2, p = o.right + i;
        break;
      default:
        u = o.top - r.height - i, p = o.left + o.width / 2 - r.width / 2;
        break;
    }
    t.style.top = `${u}px`, t.style.left = `${p}px`;
  }
  // In some iframes (like Storybook's) or embedded containers , parent elements may have CSS transforms applied, creating a new coordinate context.
  // This function removes such transforms to prevent them from affecting tooltip positioning calculations.
  applyInverseTransform() {
    document.querySelectorAll('div[scale="1"]').forEach((e) => {
      e.style.transform = "none";
    });
  }
  _setInternalPosition(e) {
    this._internallyUpdatingPosition = !0, this.position = e, this._internallyUpdatingPosition = !1;
  }
  // Determines if text of tooltip over-extends outside of viewport edge and adjust tooltip for horizontal overflow
  _shiftTooltipIntoViewport(e) {
    const t = this._getReferenceElement();
    if (!t) return;
    const n = t.getBoundingClientRect(), o = e.getBoundingClientRect(), r = n.left + n.width / 2, i = o.left < 0, u = o.right > window.innerWidth;
    i ? (e.style.left = "10px", e.style.transform = "none") : u && (e.style.right = "0px", e.style.left = "auto", e.style.transform = "none");
    const p = e.getBoundingClientRect(), b = (r - p.left) / p.width, g = Math.max(0, Math.min(1, b)) * 100;
    e.style.setProperty("--arrow-offset-x", `${g}%`);
  }
  // Reposition tooltip back to original set position (e.g. top, left, bottom, right) to avoid positioning issue base on last position
  _resetTooltipPositioningStyles(e) {
    e.style.left = "", e.style.right = "", e.style.top = "", e.style.transform = "", e.style.removeProperty("--arrow-offset-x");
  }
  render() {
    return y`
      <div class="nys-tooltip__main">
        ${this.text?.trim() ? y`<div
              id=${this.id}
              class="nys-tooltip__content"
              role="tooltip"
              aria-hidden=${this._active && !this._hideTimeout ? "false" : "true"}
              ?active=${this._active}
              style="visibility: ${this._active ? "visible" : "hidden"}; "
            >
              <div class="nys-tooltip__inner">${this.text}</div>
              <span class="nys-tooltip__arrow"></span>
            </div>` : ""}
      </div>
    `;
  }
};
Ac.styles = E(ah);
let vo = Ac;
zo([
  l({ type: String, reflect: !0 })
], vo.prototype, "id", 2);
zo([
  l({ type: String })
], vo.prototype, "text", 2);
zo([
  l({ type: Boolean, reflect: !0 })
], vo.prototype, "inverted", 2);
zo([
  l({ type: String })
], vo.prototype, "for", 2);
zo([
  C()
], vo.prototype, "_active", 2);
zo([
  l({ type: String, reflect: !0 })
], vo.prototype, "position", 1);
customElements.get("nys-tooltip") || customElements.define("nys-tooltip", vo);
/*!
   * █▄  █  █   █  █▀▀▀█  █▀▀▄  █▀▀▀█
   * █ █ █  █▄▄▄█  ▀▀▀▄▄  █   █ ▀▀▀▄▄
   * █  ▀█    █    █▄▄▄█  █▄▄▀  █▄▄▄█
   *
   * Label Component v1.25.0
   * Part of the New York State Design System
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
*/
const dh = ':host{display:block;--_nys-label-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-label-font-weight: var(--nys-font-weight-semibold, 600);--_nys-label-font-size: var(--nys-font-size-ui-md, 16px);--_nys-label-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-label-letter-spacing: var(--nys-font-letterspacing-ui-md, .044px);--_nys-label-color: var(--nys-color-text, #1b1b1b);--_nys-label-cursor: normal;--_nys-description-font-weight: var(--nys-font-weight-regular, 400);--_nys-description-font-style: normal;--_nys-description-font-color: var(--nys-color-text-weak, #4a4d4f);--_nys-required-font-color: var(--nys-color-danger, #b52c2c);--_nys-optional-font-weight: var(--nys-font-weight-regular, 400);--_nys-optional-font-color: var(--nys-color-text-weak, #4a4d4f);--_nys-label-gap: var(--nys-space-4px, 4px)}:host([hidden]){display:none}p{margin:0}.nys-label{display:flex;flex-direction:column;align-items:flex-start;font-family:var(--_nys-label-font-family);font-size:var(--_nys-label-font-size);line-height:var(--_nys-label-line-height);letter-spacing:var(--_nys-label-letter-spacing)}.nys-label *{cursor:var(--_nys-label-cursor)}.nys-label__label{display:flex;gap:var(--_nys-label-gap);text-align:start;font-weight:var(--_nys-label-font-weight);color:var(--_nys-label-color)}.nys-label__description{text-align:start;font-weight:var(--_nys-description-font-weight);font-style:var(--_nys-description-font-style);color:var(--_nys-description-font-color)}.nys-label__required{display:contents;font-weight:var(--_nys-label-font-weight);color:var(--_nys-required-font-color)}.nys-label__optional{display:contents;font-weight:var(--_nys-optional-font-weight);color:var(--_nys-optional-font-color)}.nys-label__tooltip-wrapper{display:flex;gap:2px;align-items:center}.nys-label.invert .nys-label__label,.nys-label.invert .nys-label__description,.nys-label.invert .nys-label__optional{color:var(--nys-color-text-reverse, #ffffff)}.nys-label.invert .nys-label__tooltip-icon{color:var(--nys-color-ink-reverse, #ffffff)}';
var uh = Object.defineProperty, Mo = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && uh(e, t, o), o;
};
let hh = 0;
const Dc = class extends P {
  constructor() {
    super(...arguments), this.id = "", this.label = "", this.description = "", this.flag = "", this.inverted = !1, this.tooltip = "", this._labelInternals = typeof this.attachInternals == "function" ? this.attachInternals() : null;
  }
  get _hasDescription() {
    const e = this.querySelector('[slot="description"]');
    return !!this.description || !!e;
  }
  connectedCallback() {
    super.connectedCallback(), this.id || (this.id = `nys-label-${Date.now()}-${hh++}`);
  }
  updated() {
    this._labelInternals && (this._labelInternals.ariaLabel = this.label || null);
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  /**
   * While most components don't need to listen for this event.
   * Special components like "nys-fileinput" and "nys-toggle" need to listen for label to execute their specific functionalities.
   */
  _dispatchLabelClick() {
    this.dispatchEvent(
      new CustomEvent("nys-label-click", { bubbles: !0, composed: !0 })
    );
  }
  render() {
    return y`
      <div class="nys-label ${this.inverted ? "invert" : ""}">
        <div class="nys-label__tooltip-wrapper">
          <label class="nys-label__label" @click=${this._dispatchLabelClick}
            >${this.label}
            ${this.flag === "required" ? y`<div class="nys-label__required" aria-hidden="true">
                  *
                </div>` : ""}
            ${this.flag === "optional" ? y`<div class="nys-label__optional">(Optional)</div>` : ""}</label
          >
          ${this.tooltip ? y`<nys-tooltip
                  text="${this.tooltip}"
                  position="top"
                  focusable
                  ?inverted=${this.inverted}
                  for="tooltip-icon-${this.id}"
                >
                </nys-tooltip>
                <nys-icon
                  id="tooltip-icon-${this.id}"
                  name="info"
                  size="3xl"
                ></nys-icon> ` : ""}
        </div>
        ${this._hasDescription ? y`<p
              class="nys-label__description"
              @click=${this._dispatchLabelClick}
            >
              <slot name="description">${this.description}</slot>
            </p>` : ""}
      </div>
    `;
  }
};
Dc.styles = E(dh);
let _o = Dc;
Mo([
  l({ type: String, reflect: !0 })
], _o.prototype, "id");
Mo([
  l({ type: String })
], _o.prototype, "label");
Mo([
  l({ type: String })
], _o.prototype, "description");
Mo([
  l({ type: String })
], _o.prototype, "flag");
Mo([
  l({ type: Boolean, reflect: !0 })
], _o.prototype, "inverted");
Mo([
  l({ type: String })
], _o.prototype, "tooltip");
customElements.get("nys-label") || customElements.define("nys-label", _o);
/*!
   * █▄  █  █   █  █▀▀▀█  █▀▀▄  █▀▀▀█
   * █ █ █  █▄▄▄█  ▀▀▀▄▄  █   █ ▀▀▀▄▄
   * █  ▀█    █    █▄▄▄█  █▄▄▀  █▄▄▄█
   *
   * Error message Component v1.25.0
   * Part of the New York State Design System
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
*/
const yh = ':host{display:block;--_nys-errormessage-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-errormessage-font-weight: var(--nys-font-weight-regular, 400);--_nys-errormessage-font-size: var(--nys-font-size-ui-md, 16px);--_nys-errormessage-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-errormessage-letter-spacing: var( --nys-font-letterspacing-ui-md, .044px );--_nys-errormessage-color: var(--nys-color-danger, #b52c2c);--_nys-errormessage-gap: var(--nys-space-100, 8px);--_nys-errormessage-padding--divider: var(--nys-space-50, 4px);--_nys-errormessage-width--divider: var(--nys-border-width-sm, 1px);--_nys-errormessage-margin-top: 0}:host([hidden]){display:none}.nys-errormessage{display:flex;align-items:center;gap:var(--_nys-errormessage-gap);font-family:var(--_nys-errormessage-font-family);font-weight:var(--_nys-errormessage-font-weight);font-size:var(--_nys-errormessage-font-size);line-height:var(--_nys-errormessage-line-height);letter-spacing:var(--_nys-errormessage-letter-spacing);color:var(--_nys-errormessage-color);margin-top:var(--_nys-errormessage-margin-top)}.nys-errormessage[showDivider]{padding-top:var(--_nys-errormessage-padding--divider);margin-top:var(--_nys-errormessage-padding--divider);border-top:var(--_nys-errormessage-width--divider) solid var(--_nys-errormessage-color)}nys-icon{margin-top:-2px}';
var ph = Object.defineProperty, Or = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && ph(e, t, o), o;
};
let fh = 0;
const Lc = class extends P {
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  constructor() {
    super(), this.id = "", this.showError = !1, this.errorMessage = "", this.showDivider = !1, this._errInternals = typeof this.attachInternals == "function" ? this.attachInternals() : null, this.id || (this.id = `nys-errormessage-${Date.now()}-${fh++}`);
  }
  updated() {
    this._errInternals && (this._errInternals.ariaLabel = this.errorMessage || null);
  }
  render() {
    return y`<div
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      class="nys-errormessage__region"
    >
      ${this.showError ? y`<div class="nys-errormessage" ?showDivider=${this.showDivider}>
            <nys-icon name="error" size="2xl"></nys-icon>
            ${this.errorMessage}
          </div>` : ""}
    </div>`;
  }
};
Lc.styles = E(yh);
let Us = Lc;
Or([
  l({ type: String, reflect: !0 })
], Us.prototype, "id");
Or([
  l({ type: Boolean })
], Us.prototype, "showError");
Or([
  l({ type: String })
], Us.prototype, "errorMessage");
Or([
  l({ type: Boolean, reflect: !0 })
], Us.prototype, "showDivider");
customElements.get("nys-errormessage") || customElements.define("nys-errormessage", Us);
const Tc = ':host{display:block;--_nys-checkbox-size: var(--nys-size-400, 32px);--_nys-checkbox-border-radius: var(--nys-radius-md, 4px);--_nys-checkbox-border-width: var(--nys-border-width-md, 2px);--_nys-checkbox-outline-color: var(--nys-color-focus, #004dd1);--_nys-checkbox-outline-width: var(--nys-border-width-md, 2px);--_nys-checkbox-outline-offset: var(--nys-space-2px, 2px);--_nys-checkbox-gap: var(--nys-space-150, 12px);--_nys-checkboxgroup-gap: var(--nys-space-200, 16px);--_nys-checkbox-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-checkbox-font-size: var(--nys-font-size-ui-md, 16px);--_nys-checkbox-font-weight: var(--nys-font-weight-regular, 400);--_nys-checkbox-font-weight--standalone: var(--nys-font-weight-semibold, 600);--_nys-checkbox-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-checkbox-color: var( --nys-color-ink, var(--nys-color-neutral-900, #1b1b1b) );--_nys-checkbox-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-checkbox-border-color: var(--nys-color-neutral-600, #62666a);--_nys-checkbox-background-color--hover: var(--nys-color-neutral-50, #ededed);--_nys-checkbox-border-color--hover: var(--nys-color-ink, #1b1b1b);--_nys-checkbox-background-color--active: var( --nys-color-neutral-100, #d0d0ce );--_nys-checkbox-border-color--active: var(--nys-color-ink, #1b1b1b);--_nys-checkbox-background-color--checked: var(--nys-color-theme, #154973);--_nys-checkbox-border-color--checked: var(--nys-color-theme, #154973);--_nys-checkbox-background-color--checked--hover: var( --nys-color-theme-strong, #0e324f );--_nys-checkbox-border-color--checked--hover: var( --nys-color-theme-strong, #0e324f );--_nys-checkbox-background-color--checked--active: var( --nys-color-theme-stronger, #081b2b );--_nys-checkbox-border-color--checked--active: var( --nys-color-theme-stronger, #081b2b );--_nys-checkbox-background-color--disabled: var( --nys-color-ink-reverse, #f0f0f0 );--_nys-checkbox-border-color--disabled: var(--nys-color-neutral-400, #757575);--_nys-checkbox-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-checkbox-background-color--checked--disabled: var( --nys-color-neutral-100, #d0d0ce );--_nys-checkbox-border-color--checked--disabled: var( --nys-color-neutral-100, #d0d0ce )}:host([hidden]){display:none}:host([size=sm]){--_nys-checkbox-size: var(--nys-size-300, 24px);--_nys-checkbox-border-radius: var(--nys-radius-sm, 2px);--_nys-checkboxgroup-gap: var(--nys-space-100, 8px);--_nys-checkbox-gap: var(--nys-space-100, 8px)}:host([size=md]){--_nys-checkbox-size: var(--nys-size-400, 32px);--_nys-checkbox-border-radius: var(--nys-radius-md, 4px)}:host([tile]){--_nys-checkbox-border-width--tile: var(--nys-border-width-sm, 1px);--_nys-checkbox-border-radius--tile: var(--nys-radius-md, 4px);--_nys-checkbox-border-color--tile: var(--nys-color-neutral-100, #d0d0ce);--_nys-checkbox-background-color--tile: var(--nys-color-ink-reverse, #ffffff);--_nys-checkbox-padding--x--tile: var(--nys-space-250, 20px);--_nys-checkbox-padding--y--tile: var(--nys-space-200, 16px);--_nys-checkbox-border-color--tile--hover: var( --nys-color-neutral-700, #4a4d4f );--_nys-checkbox-background-color--tile--hover: var( --nys-color-ink-reverse, #ffffff );--_nys-checkbox-border-color--tile--active: var( --nys-color-neutral-900, #1b1b1b );--_nys-checkbox-background-color--tile--active: var( --nys-color-ink-reverse, #ffffff );--_nys-checkbox-border-color--tile--checked: var( --nys-color-theme-mid, #457aa5 );--_nys-checkbox-background-color--tile--checked: var( --nys-color-theme-faint, #f7fafd );--_nys-checkbox-background-color--tile--disabled: var( --nys-color-ink-reverse, #f0f0f0 );--_nys-checkbox-border-color--tile--disabled: var( --nys-color-neutral-100, #d0d0ce )}:host([tile][size=sm]){--_nys-checkbox-padding--x--tile: var(--nys-space-200, 16px);--_nys-checkbox-padding--y--tile: var(--nys-space-150, 12px)}:host([tile][showError]){--_nys-checkbox-border-color--tile: var(--nys-color-danger, #b52c2c);--_nys-checkbox-border-color--tile--hover: var(--nys-color-danger, #b52c2c);--_nys-checkbox-border-color--tile--active: var(--nys-color-danger, #b52c2c);--_nys-checkbox-border-color--tile--checked: var(--nys-color-danger, #b52c2c)}.single-error-message{--_nys-errormessage-margin-top: var(--nys-space-50, 4px)}.nys-checkboxgroup{display:flex;flex-direction:column;gap:var(--nys-space-200, 16px);font-family:var(--_nys-checkbox-font-family);font-size:var(--_nys-checkbox-font-size);line-height:var(--_nys-checkbox-line-height)}.nys-checkboxgroup__content{display:flex;flex-direction:column;gap:var(--_nys-checkboxgroup-gap)}.nys-checkbox{display:flex;flex-direction:column;border-radius:var(--_nys-checkbox-border-radius--tile);border:var(--_nys-checkbox-border-width--tile) solid var(--_nys-checkbox-border-color--tile);background:var(--_nys-checkbox-background-color--tile);padding:var(--_nys-checkbox-padding--y--tile) var(--_nys-checkbox-padding--x--tile)}.nys-checkbox .nys-checkbox__main-container{display:flex;font-family:var(--_nys-checkbox-font-family);font-size:var(--_nys-checkbox-font-size);line-height:var(--_nys-checkbox-line-height);align-items:center;gap:var(--_nys-checkbox-gap)}.nys-checkbox .nys-checkbox__main-container.has-description{align-items:flex-start}.nys-checkbox__checkbox-wrapper{position:relative;display:flex;justify-content:center;align-items:center;max-height:var(--_nys-checkbox-size)}.nys-checkbox__icon{position:absolute;top:50%;inset-inline-start:50%;transform:translate(-50%,-50%);pointer-events:none;color:var(--nys-color-ink-reverse, #ffffff)}.nys-checkbox__checkbox{appearance:none;background-repeat:no-repeat;background-position:center;width:var(--_nys-checkbox-size);min-width:var(--_nys-checkbox-size);min-height:var(--_nys-checkbox-size);height:var(--_nys-checkbox-size);max-width:var(--_nys-checkbox-size);max-height:var(--_nys-checkbox-size);border:solid var(--_nys-checkbox-border-width) var(--_nys-checkbox-border-color);background-color:var(--_nys-checkbox-background-color);border-radius:var(--_nys-checkbox-border-radius);outline-offset:var(--_nys-checkbox-outline-offset);outline:none;margin:0}.nys-checkbox:hover,.nys-checkbox:hover *{cursor:pointer}.nys-checkbox__checkbox:not(:disabled):checked{background-color:var(--_nys-checkbox-background-color--checked);border-color:var(--_nys-checkbox-border-color--checked)}:host([tile]) .nys-checkbox:has(.nys-checkbox__checkbox:not(:disabled):checked){border-color:var(--_nys-checkbox-border-color--tile--checked);background-color:var(--_nys-checkbox-background-color--tile--checked)}.nys-checkbox__checkbox:disabled:checked{background-color:var(--_nys-checkbox-background-color--checked--disabled);border-color:var(--_nys-checkbox-border-color--checked--disabled)}:host([tile]) .nys-checkbox:has(.nys-checkbox__checkbox:disabled:checked){border-color:var(--_nys-checkbox-border-color--tile--disabled);background-color:var(--_nys-checkbox-background-color--tile--disabled)}.nys-checkbox__checkbox:disabled{background-color:var(--_nys-checkbox-background-color--disabled);border-color:var(--_nys-checkbox-border-color--disabled);cursor:not-allowed}.nys-checkbox:has(.nys-checkbox__checkbox:disabled) *{color:var(--_nys-checkbox-color--disabled);cursor:not-allowed;--_nys-label-cursor: not-allowed;--_nys-label-color: var(--_nys-checkbox-color--disabled)}:host([tile]) .nys-checkbox:has(.nys-checkbox__checkbox:disabled){background-color:var(--_nys-checkbox-background-color--disabled);border-color:var(--_nys-checkbox-border-color--disabled);cursor:not-allowed}.nys-checkbox:hover .nys-checkbox__checkbox:not(:disabled):not(:checked),.nys-checkbox__checkbox:hover:not(:disabled):not(:checked){background-color:var(--_nys-checkbox-background-color--hover);border-color:var(--_nys-checkbox-border-color--hover)}:host([tile]) .nys-checkbox:hover:has(.nys-checkbox__checkbox:not(:disabled):not(:checked)){border-color:var(--_nys-checkbox-border-color--tile--hover);background-color:var(--_nys-checkbox-background-color--tile--hover);outline:solid var(--_nys-checkbox-border-width--tile) var(--_nys-checkbox-border-color--tile--hover)}.nys-checkbox:hover .nys-checkbox__checkbox:not(:disabled):checked,.nys-checkbox__checkbox:hover:not(:disabled):checked{border-color:var(--_nys-checkbox-border-color--checked--hover);background-color:var(--_nys-checkbox-background-color--checked--hover)}:host([tile]) .nys-checkbox:hover:has(.nys-checkbox__checkbox:not(:disabled):checked){outline:solid var(--_nys-checkbox-border-width--tile) var(--_nys-checkbox-border-color--tile--checked)}.nys-checkbox:active .nys-checkbox__checkbox:not(:disabled):not(:checked),.nys-checkbox__checkbox:active:not(:disabled):not(:checked){background-color:var(--_nys-checkbox-background-color--active);border-color:var(--_nys-checkbox-border-color--active)}:host([tile]) .nys-checkbox:has(.nys-checkbox__checkbox:active:not(:disabled):not(:checked)){border-color:var(--_nys-checkbox-border-color--tile--active);background-color:var(--_nys-checkbox-background-color--tile--active);outline:solid var(--_nys-checkbox-border-width--tile) var(--_nys-checkbox-border-color--tile--active)}.nys-checkbox:active .nys-checkbox__checkbox:not(:disabled):checked,.nys-checkbox__checkbox:active:not(:disabled):checked{border-color:var(--_nys-checkbox-border-color--checked--active);background-color:var(--_nys-checkbox-background-color--checked--active)}:host(:not([tile])) .nys-checkbox__checkbox:focus{outline:solid var(--_nys-checkbox-outline-width) var(--_nys-checkbox-outline-color)}:host([tile]) .nys-checkbox:has(*:focus-visible),:host([tile][showError]) .nys-checkbox:has(*:focus){outline:solid var(--_nys-checkbox-border-width--tile) var(--_nys-checkbox-outline-color)!important;border-color:var(--_nys-checkbox-outline-color)!important}:host(:not([tile])) .nys-checkbox__main-container>nys-label{--_nys-label-font-weight: var(--_nys-checkbox-font-weight)}:host(:not([tile])) .nys-checkbox__main-container>nys-label.standalone{--_nys-label-font-weight: var(--_nys-checkbox-font-weight--standalone)}:host([tile]) .nys-checkbox__main-container>nys-label{--_nys-description-font-style: normal}.nys-checkbox__required{color:var(--nys-color-danger, #b52c2c)}.nys-checkbox__requiredwrapper{display:flex;gap:3px}fieldset{all:unset;display:contents}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;border:0}.nys-checkbox__other-container{display:flex;padding-inline-start:calc(var(--_nys-checkbox-size) + var(--_nys-checkbox-gap))}';
var bh = Object.defineProperty, vh = Object.getOwnPropertyDescriptor, Ye = (s, e, t, n) => {
  for (var o = n > 1 ? void 0 : n ? vh(e, t) : e, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = (n ? i(e, t, o) : i(o)) || o);
  return n && o && bh(e, t, o), o;
};
const kr = class kr extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.required = !1, this.optional = !1, this.label = "", this.description = "", this.tile = !1, this.tooltip = "", this.form = null, this.size = "md", this.errorMessage = "", this._value = [], this._syncingValueFromChildren = !1, this._slottedDescriptionText = "", this._hasOtherError = !1, this._otherErrorCheckbox = null, this._hasSharedNames = !1, this._handleFocusIn = (e) => {
      const t = e.relatedTarget;
      (!t || !this.contains(t)) && ue(this, "focus");
    }, this._handleFocusOut = (e) => {
      const t = e.relatedTarget;
      (!t || !this.contains(t)) && ue(this, "blur");
    };
  }
  get value() {
    return this._value;
  }
  set value(e) {
    const t = this._value;
    this._value = Array.isArray(e) ? [...e] : [], this._syncingValueFromChildren || this._applyValueToChildren(), this.requestUpdate("value", t);
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("nys-change", this._handleCheckboxChange), this.addEventListener("nys-other-input", this._handleOtherInput), this.addEventListener("invalid", this._handleInvalid), this.addEventListener("nys-error", this._handleChildError), this.addEventListener("nys-error-clear", this._handleChildErrorClear), this.addEventListener("focusin", this._handleFocusIn), this.addEventListener("focusout", this._handleFocusOut);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("nys-change", this._handleCheckboxChange), this.removeEventListener("nys-other-input", this._handleOtherInput), this.removeEventListener("invalid", this._handleInvalid), this.removeEventListener("nys-error", this._handleChildError), this.removeEventListener("nys-error-clear", this._handleChildErrorClear), this.removeEventListener("focusin", this._handleFocusIn), this.removeEventListener("focusout", this._handleFocusOut);
  }
  firstUpdated() {
    this._setGroupExist(), this._updateCheckboxSize(), this._updateCheckboxTile(), this._updateCheckboxShowError();
  }
  updated(e) {
    e.has("required") && this.required && this._setupCheckboxRequired(), e.has("size") && this._updateCheckboxSize(), e.has("tile") && this._updateCheckboxTile(), e.has("showError") && this._updateCheckboxShowError(), e.has("form") && this._updateCheckboxForm();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _hasAtLeastOneChecked() {
    return Array.from(this.querySelectorAll("nys-checkbox")).some(
      (e) => e.checked
    );
  }
  _setGroupExist() {
    const e = Array.from(
      this.querySelectorAll("nys-checkbox")
    );
    this._hasSharedNames = this._checkSharedNames(e), e.forEach((t) => {
      t.groupExist = this._hasSharedNames;
    });
  }
  // Initial update on checkbox required attribute
  async _setupCheckboxRequired() {
    const e = this.querySelector("nys-checkbox"), t = e ? await e.getInputElement() : null;
    this.internalValidationMessage = "This field is required", this.setValidityFromState(
      { valueMissing: !0 },
      this.resolvedErrorMessage(),
      t || this
    );
  }
  // Updates the required attribute of each checkbox in the group
  async _manageRequire() {
    if (!this.required) {
      this.clearValidity(), this.internalValidationMessage = "", this.setComponentError(!1);
      return;
    }
    const e = Array.from(
      this.querySelectorAll("nys-checkbox")
    ), t = this._hasAtLeastOneChecked(), n = e ? await e[0].getInputElement().catch(() => null) : null;
    this.clearValidity(), this.internalValidationMessage = "", this.setComponentError(!1), t ? this._hasOtherError && this._otherErrorCheckbox && (this._setCustomOtherError(), this.setComponentError(!0)) : this._hasOtherError ? (this._setCustomOtherError(), this.setComponentError(!0)) : (this.internalValidationMessage = "You must make a selection to proceed.", this.setValidityFromState(
      { valueMissing: !0 },
      this.resolvedErrorMessage(),
      n ?? this
    ), this.setComponentError(!0));
  }
  _setCustomOtherError() {
    const t = this._otherErrorCheckbox?.shadowRoot?.querySelector("nys-textinput") || this._otherErrorCheckbox;
    this.internalValidationMessage = "Please complete this field.", this.setValidityFromState(
      { customError: !0 },
      this.resolvedErrorMessage(),
      t
    );
  }
  // Updates the size of each checkbox in the group
  _updateCheckboxSize() {
    this.querySelectorAll("nys-checkbox").forEach((t) => {
      t.setAttribute("size", this.size);
    });
  }
  _updateCheckboxTile() {
    this.querySelectorAll("nys-checkbox").forEach((t) => {
      this.tile ? t.toggleAttribute("tile", !0) : t.removeAttribute("tile");
    });
  }
  _updateCheckboxShowError() {
    this.querySelectorAll("nys-checkbox").forEach((t) => {
      this.showError ? t.setAttribute("showError", "") : t.removeAttribute("showError");
    });
  }
  _updateCheckboxForm() {
    this.querySelectorAll("nys-checkbox").forEach((t) => {
      this.showError && this.form !== null ? t.setAttribute("form", this.form) : t.removeAttribute("form");
    });
  }
  // Get the slotted text contents so native VO can attempt to announce it within the legend in the fieldset
  _getSlotDescriptionForAria() {
    const t = this.shadowRoot?.querySelector(
      'slot[name="description"]'
    )?.assignedNodes({ flatten: !0 }) || [];
    this._slottedDescriptionText = t.map((n) => n.textContent?.trim()).filter(Boolean).join(", ");
  }
  // This callback is automatically called when the parent form is reset.
  formResetCallback() {
    this.querySelectorAll("nys-checkbox").forEach((t) => {
      t.formResetCallback();
    }), this.setFormValue(""), this._setValueFromChildren([]), this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this.requestUpdate();
  }
  async _handleInvalid(e) {
    if (e.preventDefault(), this.internals?.validity.customError) {
      const r = Array.from(
        this.querySelectorAll("nys-checkbox")
      ).find(
        (i) => i.other && i.checked
      );
      if (r) {
        const i = r.shadowRoot?.querySelector("nys-textinput");
        if (i) {
          await i.updateComplete, i.focus();
          return;
        }
      }
    }
    this.setComponentError(!0), await this._manageRequire();
    const t = this.querySelector("nys-checkbox"), n = t ? await t.getInputElement() : null;
    if (n) {
      const o = this.internals?.form;
      o ? Array.from(o.elements).find((u) => {
        if (u.tagName.toLowerCase() === "nys-checkboxgroup") {
          if (Array.from(
            this.querySelectorAll("nys-checkbox")
          ).filter(
            (g) => g.checked
          ).length === 0)
            return u;
        } else
          return typeof u.checkValidity == "function" && !u.checkValidity();
      }) === this && n.focus() : n.focus();
    }
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  // Similar to how native forms handle multiple same-name fields, we group the selected values into a list for FormData.
  _handleCheckboxChange(e) {
    if (e.target === this) return;
    const t = Array.from(
      this.querySelectorAll("nys-checkbox")
    ), n = t.filter((o) => o.checked).map((o) => o.value);
    if (this._hasSharedNames) {
      const o = e, { name: r } = o.detail;
      this.name = r, this.setFormValue(n.join(", "));
    }
    this._setValueFromChildren(n), this._checkOtherInputs(t), this._hasOtherError || this._manageRequire(), J(this, "nys-change", {
      id: this.id,
      name: this.name,
      value: [...n]
    });
  }
  async _handleChildError(e) {
    e.stopPropagation();
    const { sourceCheckbox: t } = e.detail;
    t && (this._hasOtherError = !0, this._otherErrorCheckbox = t, this.setComponentError(!0), this._setCustomOtherError());
  }
  _handleChildErrorClear(e) {
    const n = e.detail?.sourceCheckbox;
    this._otherErrorCheckbox && n !== this._otherErrorCheckbox || (this._hasOtherError = !1, this._otherErrorCheckbox = null, this.clearValidity(), this.internalValidationMessage = "", this.setComponentError(!1), this.required && !this._hasAtLeastOneChecked() && this._manageRequire());
  }
  _handleOtherInput() {
    const t = Array.from(
      this.querySelectorAll("nys-checkbox")
    ).filter((n) => n.checked).map((n) => n.value);
    this._setValueFromChildren(t), this.setFormValue(t.join(", "));
  }
  /**
   * Set `value` from the children's checked state without pushing the same
   * state back down (and without firing `nys-change`).
   */
  _setValueFromChildren(e) {
    this._syncingValueFromChildren = !0, this.value = e, this._syncingValueFromChildren = !1;
  }
  /**
   * Apply a programmatically set `value` to the child checkboxes and the form
   * value. Setting `checked` on a child never fires its `nys-change` (only
   * user interaction does), so no change events echo back.
   */
  _applyValueToChildren() {
    const e = Array.from(
      this.querySelectorAll("nys-checkbox")
    );
    e.length !== 0 && (e.forEach((t) => {
      t.checked = this._value.includes(t.value);
    }), this._hasSharedNames && this.setFormValue(this._value.join(", ")));
  }
  /**
   * Derive `value` from the checked children. Runs off the default slot's
   * `slotchange`, so it covers first render and dynamically added checkboxes
   * without scheduling a second update cycle.
   */
  _handleDefaultSlotChange() {
    const e = Array.from(
      this.querySelectorAll("nys-checkbox")
    );
    this._setValueFromChildren(
      e.filter((t) => t.checked).map((t) => t.value)
    );
  }
  async _checkOtherInputs(e) {
    for (const t of e)
      if (t.checked && t.other) {
        const n = t.value.trim();
        if (!t._hasUserInteracted)
          continue;
        if (!n || n === "") {
          this._hasOtherError = !0, this._otherErrorCheckbox = t, this._setCustomOtherError(), this.setComponentError(!0);
          return;
        }
      }
    this._hasOtherError && (this._hasOtherError = !1, this._otherErrorCheckbox = null, this.required ? this._manageRequire() : (this.clearValidity(), this.internalValidationMessage = "", this.setComponentError(!1)));
  }
  /** Drupal-like naming support **/
  _checkSharedNames(e) {
    if (e.length === 0) return !1;
    const t = e[0].name;
    return e.every((n) => n.name === t);
  }
  render() {
    return y`
      <fieldset
        aria-labelledby=${_(
      this.label ? this.id + "--label" : void 0
    )}
        aria-label=${_(
      this.label ? void 0 : `${this._slottedDescriptionText || this.description || ""}`.trim() || void 0
    )}
        class="nys-checkboxgroup"
      >
        <nys-label
          id="${this.id}--label"
          label=${this.label}
          description=${this.description}
          flag=${this.required ? "required" : this.optional ? "optional" : ""}
          tooltip=${this.tooltip}
        >
          <slot
            name="description"
            slot="description"
            @slotchange=${this._getSlotDescriptionForAria}
            >${this.description}</slot
          >
        </nys-label>
        <div class="nys-checkboxgroup__content">
          <slot @slotchange=${this._handleDefaultSlotChange}></slot>
        </div>
        <nys-errormessage
          id=${this.id + "--error"}
          ?showError=${this.showError}
          errorMessage=${this.resolvedErrorMessage()}
          .showDivider=${!this.tile}
        ></nys-errormessage>
      </fieldset>
    `;
  }
};
kr.styles = E(Tc), kr.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let Te = kr;
Ye([
  l({ type: String, reflect: !0 })
], Te.prototype, "id", 2);
Ye([
  l({ type: String, reflect: !0 })
], Te.prototype, "name", 2);
Ye([
  l({ type: Boolean, reflect: !0 })
], Te.prototype, "required", 2);
Ye([
  l({ type: Boolean, reflect: !0 })
], Te.prototype, "optional", 2);
Ye([
  l({ type: String })
], Te.prototype, "label", 2);
Ye([
  l({ type: String })
], Te.prototype, "description", 2);
Ye([
  l({ type: Boolean, reflect: !0 })
], Te.prototype, "tile", 2);
Ye([
  l({ type: String })
], Te.prototype, "tooltip", 2);
Ye([
  l({ type: String, reflect: !0 })
], Te.prototype, "form", 2);
Ye([
  l({ type: String, reflect: !0 })
], Te.prototype, "size", 2);
Ye([
  l({ type: String })
], Te.prototype, "errorMessage", 2);
Ye([
  l({ type: Boolean, reflect: !0, noAccessor: !0 })
], Te.prototype, "showError", 2);
Ye([
  l({ attribute: !1 })
], Te.prototype, "value", 1);
Ye([
  C()
], Te.prototype, "_slottedDescriptionText", 2);
Ye([
  C()
], Te.prototype, "_hasOtherError", 2);
Ye([
  C()
], Te.prototype, "_otherErrorCheckbox", 2);
customElements.get("nys-checkboxgroup") || customElements.define("nys-checkboxgroup", Te);
/*!
   * █▄  █  █   █  █▀▀▀█  █▀▀▄  █▀▀▀█
   * █ █ █  █▄▄▄█  ▀▀▀▄▄  █   █ ▀▀▀▄▄
   * █  ▀█    █    █▄▄▄█  █▄▄▀  █▄▄▄█
   *
   * Textinput Component v1.25.0
   * Part of the New York State Design System
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
*/
/*!
  * New York State Design System v1.25.0
  * Description: A design system for New York State's digital products.
  * Repository: https://github.com/its-hcd/nysds
  * License: MIT
*/
let _h = 0;
function gh(s) {
  return `${s}-${Date.now()}-${_h++}`;
}
function Sl(s, e, t) {
  s.dispatchEvent(
    new CustomEvent(e, { detail: t, bubbles: !0, composed: !0 })
  );
}
function Al(s, e) {
  s.dispatchEvent(
    new Event(`nys-${e}`, { bubbles: !0, composed: !0 })
  );
}
const mh = (s) => {
  class e extends s {
    get idPrefix() {
      return this.localName || "nys-element";
    }
    ensureId() {
      this.id || (this.id = gh(this.idPrefix));
    }
    connectedCallback() {
      super.connectedCallback(), this.ensureId();
    }
  }
  return e;
}, xh = (s) => {
  class e extends mh(s) {
    constructor() {
      super(...arguments), this.__internals = null;
    }
    get internals() {
      if (this.__internals) return this.__internals;
      if (typeof this.attachInternals == "function")
        try {
          this.__internals = this.attachInternals();
        } catch {
          this.__internals = null;
        }
      return this.__internals;
    }
    get defaultRole() {
      return null;
    }
    setHostAria(n, o) {
      const r = this.internals;
      if (r && n in r) {
        r[n] = o;
        return;
      }
      const i = wh(n);
      o === null ? this.removeAttribute(i) : this.setAttribute(i, o);
    }
    reflectDefaultSemantics() {
      const n = this.defaultRole;
      n && this.setHostAria("role", n);
    }
    connectedCallback() {
      super.connectedCallback(), this.reflectDefaultSemantics();
    }
  }
  return e;
};
function wh(s) {
  if (s === "role") return "role";
  const e = s.replace(/^aria/, "");
  return "aria-" + e.charAt(0).toLowerCase() + e.slice(1);
}
const kh = (s) => {
  const e = class extends xh(s) {
    constructor() {
      super(...arguments), this.__internalValidationMessage = "", this._showError = !1, this._errorSetByComponent = !1;
    }
    get internalValidationMessage() {
      return this.__internalValidationMessage;
    }
    set internalValidationMessage(t) {
      t !== this.__internalValidationMessage && (this.__internalValidationMessage = t, this.requestUpdate("internalValidationMessage"));
    }
    resolvedErrorMessage() {
      return this.errorMessage || this.internalValidationMessage;
    }
    /** Shows error message when true. Set by validation or manually. */
    get showError() {
      return this._showError;
    }
    set showError(t) {
      const n = this._showError;
      this._showError = !!t, this._errorSetByComponent = !1, this.requestUpdate("showError", n);
    }
    get componentErrorShowing() {
      return this._showError && this._errorSetByComponent;
    }
    // Internal validation uses this instead of the showError setter,
    // so a user-set showError is never overwritten.
    setComponentError(t) {
      if (t) {
        if (this._showError) return;
        this.showError = !0, this._errorSetByComponent = !0;
      } else this._errorSetByComponent && (this.showError = !1);
    }
    setFormValue(t) {
      this.internals?.setFormValue(t ?? null);
    }
    setValidityFromState(t, n, o) {
      const r = this.internals;
      if (!r) return;
      const i = Object.values(t).some(Boolean);
      i ? r.setValidity(t, n ?? "Invalid value", o) : r.setValidity({}), this.setHostAria("ariaInvalid", i ? "true" : "false");
    }
    clearValidity() {
      this.internals?.setValidity({}), this.setHostAria("ariaInvalid", "false");
    }
    checkValidity() {
      return this.internals?.checkValidity() ?? !0;
    }
    reportValidity() {
      return this.internals?.reportValidity() ?? !0;
    }
    formResetCallback() {
      this.showError = !1, this.internalValidationMessage = "", this.clearValidity();
    }
  };
  return e.formAssociated = !0, e;
}, Ch = /* @__PURE__ */ kh(P), Eh = '@charset "UTF-8";:host{display:block;--_nys-textinput-width: 100%;--_nys-textinput-height: var(--nys-size-500, 40px);--_nys-textinput-border-radius: var(--nys-radius-md, 4px);--_nys-textinput-border-width: var(--nys-border-width-sm, 1px);--_nys-textinput-border-color: var(--nys-color-neutral-400, #909395);--_nys-textinput-color: var( --nys-color-text, var(--nys-color-neutral-900, #1b1b1b) );--_nys-textinput-color--placeholder: var( --nys-color-text-weaker, var(--nys-color-neutral-500, #797c7f) );--_nys-textinput-padding: var(--nys-space-100, 8px);--_nys-textinput-gap: var(--nys-space-50, 4px);--_nys-textinput-background-color: var( --nys-color-ink-reverse, var(--nys-color-white, #ffffff) );--_nys-textinput-outline-color--hover: var(--nys-color-neutral-900, #1b1b1b);--_nys-textinput-outline-width: var(--nys-border-width-sm, 1px);--_nys-textinput-outline-color--focus: var(--nys-color-focus, #004dd1);--_nys-textinput-background-color--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-textinput-border-color--disabled: var( --nys-color-neutral-200, #bec0c1 );--_nys-textinput-color--disabled: var( --nys-color-text-disabled, var(--nys-color-neutral-200, #bec0c1) );--_nys-textinput-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-textinput-font-size: var(--nys-font-size-ui-md, 16px);--_nys-textinput-font-weight: var(--nys-font-weight-regular, 400);--_nys-textinput-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-textinput-letter-spacing: var( --nys-font-letterspacing-ui-md, var(--nys-font-letterspacing-400, .044px) )}:host([hidden]){display:none}:host([width=sm]){--_nys-textinput-width: var(--nys-form-width-sm, 88px)}:host([width=md]){--_nys-textinput-width: var(--nys-form-width-md, 200px)}:host([width=lg]){--_nys-textinput-width: var(--nys-form-width-lg, 384px)}:host([width=full]){--_nys-textinput-width: 100%;flex:1}:host([showError]){--_nys-textinput-border-color: var(--nys-color-danger, #b52c2c)}:host([inverted]){--_nys-textinput-outline-color--focus: var( --nys-color-focus-reverse, #7aa5e7 )}.nys-textinput{font-weight:var(--_nys-textinput-font-weight);font-family:var(--_nys-textinput-font-family);font-size:var(--_nys-textinput-font-size);line-height:var(--_nys-textinput-line-height);letter-spacing:var(--_nys-textinput-letter-spacing);color:var(--_nys-textinput-color);gap:var(--_nys-textinput-gap);display:flex;flex-direction:column}.nys-textinput__mask-overlay{position:absolute;margin:calc(var(--_nys-textinput-padding) + var(--_nys-textinput-border-width));color:var(--nys-color-text-weaker, #797c7f);display:inline;overflow:hidden;white-space:nowrap;font:inherit;letter-spacing:normal}.nys-textinput__input{color:var(--_nys-textinput-color);border-radius:var(--_nys-textinput-border-radius);border:solid var(--_nys-textinput-border-color) var(--_nys-textinput-border-width);outline:transparent solid var(--_nys-textinput-outline-width);padding:var(--_nys-textinput-padding);width:100%;height:var(--_nys-textinput-height);box-sizing:border-box;background-color:transparent;position:relative;font:inherit}.nys-textinput__input[type=search]::-webkit-search-cancel-button,.nys-textinput__input[type=search]::-webkit-search-decoration{appearance:none;display:none}.nys-textinput__input::placeholder{color:var(--_nys-textinput-color--placeholder)}.nys-textinput__buttoncontainer{width:var(--_nys-textinput-width);max-width:100%;display:flex}.nys-textinput__buttoncontainer.has-end-button .nys-textinput__input{border-start-end-radius:0;border-end-end-radius:0;border-inline-end:none}.nys-textinput__buttoncontainer.has-start-button .nys-textinput__input{border-start-start-radius:0;border-end-start-radius:0;border-inline-start:none}.nys-textinput__container{position:relative;display:flex;align-items:center;width:100%;background-color:var(--_nys-textinput-background-color);border-radius:var(--_nys-textinput-border-radius)}.nys-textinput__container:has(.inline-icon) .nys-textinput__input{padding-inline-end:var(--nys-space-500, 40px)}::slotted(nys-button){--_nys-button-height: var(--_nys-textinput-height);--_nys-button-border-radius: var(--_nys-textinput-border-radius);--_nys-button-background-color--disabled: var( --_nys-textinput-background-color--disabled );--_nys-button-border-color--disabled: var(--_nys-textinput-color--disabled);--_nys-button-color--disabled: var(--_nys-textinput-color--disabled);--_nys-button-border-width: var(--_nys-textinput-border-width);z-index:1}.nys-textinput__buttoncontainer.has-start-button ::slotted(nys-button),.nys-textinput__buttoncontainer.has-end-button:dir(rtl) ::slotted(nys-button){--_nys-button-border-radius: var(--_nys-textinput-border-radius) 0 0 var(--_nys-textinput-border-radius)}.nys-textinput__buttoncontainer.has-end-button ::slotted(nys-button),.nys-textinput__buttoncontainer.has-start-button:dir(rtl) ::slotted(nys-button){--_nys-button-border-radius: 0 var(--_nys-textinput-border-radius) var(--_nys-textinput-border-radius) 0}.inline-icon{position:absolute;inset-inline-end:var(--nys-space-50, 4px);top:50%;transform:translateY(-50%);cursor:pointer;color:var(--_nys-textinput-color--icon);--nys-button-background-color: var(--_nys-textinput-background-color);--nys-button-background-color--hover: var(--_nys-textinput-background-color);--nys-button-background-color--active: var(--_nys-textinput-background-color);--_nys-button-outline-focus: calc(var(--_nys-button-outline-width) * -1);--_nys-button-padding--y: var(--nys-space-50, 4px);--_nys-button-padding--x: var(--nys-space-50, 4px);--_nys-button-height: var(--nys-size-300, 32px);--_nys-button-width: var(--nys-size-400, 32px)}.nys-textinput__input:hover:not(:disabled):not(:focus):not([readonly]){outline-color:var(--_nys-textinput-outline-color--hover);border-color:var(--_nys-textinput-outline-color--hover)}.nys-textinput__input:focus:not([readonly]){outline-color:var(--_nys-textinput-outline-color--focus);border-color:var(--_nys-textinput-outline-color--focus);caret-color:var(--_nys-textinput-outline-color--focus)}.nys-textinput__input:disabled,.nys-textinput__input:disabled::placeholder,.nys-textinput__input:disabled+.eye-icon{background-color:var(--_nys-textinput-background-color--disabled);border-color:var(--_nys-textinput-border-color--disabled);color:var(--_nys-textinput-color--disabled);cursor:not-allowed}';
var $h = Object.defineProperty, Q = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && $h(e, t, o), o;
};
const ua = class extends Ch {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.type = "text", this.label = "", this.description = "", this.placeholder = "", this.value = "", this.disabled = !1, this.readonly = !1, this.required = !1, this.optional = !1, this.tooltip = "", this.form = null, this.pattern = "", this.maxlength = null, this.ariaLabel = "", this.width = "full", this.step = null, this.min = null, this.max = null, this.inverted = !1, this.autocomplete = "", this.errorMessage = "", this.showPassword = !1, this._hasUserInteracted = !1, this._maskPatterns = {
      tel: "(___) ___-____"
    };
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("invalid", this._handleInvalid);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("invalid", this._handleInvalid);
  }
  async firstUpdated() {
    this._setValue();
  }
  // Ensure the "width" property is valid after updates
  async updated(e) {
    if (e.has("value") && this._setValue(), e.has("disabled") && (this._validateButtonSlot("startButton"), this._validateButtonSlot("endButton")), e.has("type")) {
      const t = this._maskPatterns[this.type], n = this._inputEl;
      if (n)
        if (t)
          this.maxlength === null && (n.maxLength = t.length), this._updateOverlay(n.value, t);
        else {
          this.maxlength === null && n.removeAttribute("maxLength");
          const o = this.shadowRoot?.querySelector(
            ".nys-textinput__mask-overlay"
          );
          o && (o.textContent = "");
        }
    }
    if (e.has("readonly") || e.has("required")) {
      const t = this._inputEl;
      t && (t.required = this.required && !this.readonly), this._manageRequire();
    }
  }
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  _setValue() {
    this.setFormValue(this.value), this._manageRequire();
  }
  _manageRequire() {
    const e = this._inputEl;
    if (!e) return;
    const t = this.resolvedErrorMessage() || "This field is required";
    this.required && (!this.value || this.value?.trim() === "") ? this.setValidityFromState({ valueMissing: !0 }, t, e) : (this.clearValidity(), this._hasUserInteracted = !1);
  }
  _setValidityMessage(e = "") {
    const t = this._inputEl;
    t && (this.internalValidationMessage = e, e ? (this.setComponentError(!0), this.setValidityFromState(
      { customError: !0 },
      this.resolvedErrorMessage(),
      t
    )) : (this.setComponentError(!1), this.clearValidity()));
  }
  _validate() {
    const e = this._inputEl;
    if (!e) return;
    const t = e.validity;
    let n = "";
    t.valueMissing ? n = "This field is required" : t.typeMismatch ? n = "Invalid format for this type" : t.patternMismatch ? n = "Invalid format" : t.tooShort ? n = `Value is too short. Minimum length is ${e.minLength}` : t.tooLong ? n = `Value is too long. Maximum length is ${e.maxLength}` : t.rangeUnderflow ? n = `Value must be at least ${e.min}` : t.rangeOverflow ? n = `Value must be at most ${e.max}` : t.stepMismatch ? n = "Invalid step value" : n = e.validationMessage, this._setValidityMessage(n);
  }
  // This callback is automatically called when the parent form is reset.
  formResetCallback() {
    this.value = "";
    const e = this._inputEl;
    e && (e.value = ""), this.setFormValue(""), this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this.showPassword = !1;
    const t = this._maskPatterns[this.type];
    t && this._updateOverlay("", t), this.requestUpdate();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  // This helper function is called to perform the element's native validation.
  checkValidity() {
    const e = this._inputEl;
    return e ? e.checkValidity() : !0;
  }
  _handleInvalid(e) {
    e.preventDefault(), this._hasUserInteracted = !0, this._validate();
    const t = this._inputEl;
    if (t) {
      const n = this.internals?.form;
      n ? Array.from(n.elements).find(
        (o) => typeof o.checkValidity == "function" && !o.checkValidity()
      ) === this && t.focus() : t.focus();
    }
  }
  _togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
  _clearSearch() {
    this.value = "";
    const e = this._inputEl;
    e && (e.value = "", e.focus()), this.setFormValue(""), this._hasUserInteracted && this._validate(), this._emitInput();
  }
  _updateOverlay(e, t) {
    const n = this.shadowRoot?.querySelector(
      ".nys-textinput__mask-overlay"
    );
    if (!n) return;
    const o = e, r = t.slice(o.length);
    n.textContent = o + r;
  }
  _applyMask(e, t) {
    const n = e.replace(/\D/g, "");
    let o = "";
    if (this.type === "tel")
      return n.length > 0 && (o = "(" + n.substring(0, 3)), n.length >= 4 && (o += ") " + n.substring(3, 6)), n.length > 6 && (o += "-" + n.substring(6, 10)), o;
    let r = 0;
    for (let i = 0; i < t.length; i++)
      if (t[i] === "_" || t[i].match(/[d9]/i))
        if (r < n.length)
          o += n[r++];
        else
          break;
      else
        o += t[i];
    return o;
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  // Handle input event to check pattern validity
  _handleInput(e) {
    const t = e.target;
    let n = t.value;
    const o = this._maskPatterns[this.type];
    o && (n = this._applyMask(n, o), t.value = n, this._updateOverlay(n, o)), this.value = n, this.setFormValue(this.value), this._hasUserInteracted && this._validate(), this._emitInput();
  }
  // Single dispatch site for nys-input, so it fires exactly once per input.
  _emitInput() {
    Sl(this, "nys-input", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  // Handle native change: the value is committed, on blur or Enter.
  _handleChange() {
    Sl(this, "nys-change", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  // Handle focus event
  _handleFocus() {
    Al(this, "focus");
  }
  // Handle blur event
  _handleBlur() {
    this._hasUserInteracted || (this._hasUserInteracted = !0), this._validate(), Al(this, "blur");
  }
  _validateButtonSlot(e) {
    const t = this.shadowRoot?.querySelector(
      'slot[name="' + e + '"]'
    ), n = this.shadowRoot?.querySelector(
      ".nys-textinput__buttoncontainer"
    );
    if (!t || !n) return;
    const o = t.assignedElements();
    let r = !1;
    o.forEach((i) => {
      i instanceof HTMLElement && i.tagName.toLowerCase() === "nys-button" && !r ? (r = !0, i.setAttribute("size", "sm"), i.setAttribute("variant", "primary"), this.disabled ? i.setAttribute("disabled", "true") : i.removeAttribute("disabled")) : (console.warn(
        "The '" + e + "' slot only accepts a single <nys-button> element. Removing invalid or extra node:",
        i
      ), i.remove());
    }), e === "startButton" ? n.classList.toggle("has-start-button", r) : e === "endButton" && n.classList.toggle("has-end-button", r);
  }
  render() {
    return y`
      <div class="nys-textinput">
        <nys-label
          id="${this.id}--label"
          label=${this.label}
          description=${this.description}
          flag=${this.required && !this.readonly ? "required" : this.optional ? "optional" : ""}
          tooltip=${this.tooltip}
          ?inverted=${this.inverted}
        >
          <slot name="description" slot="description">${this.description}</slot>
        </nys-label>
        <div class="nys-textinput__buttoncontainer">
          <slot
            name="startButton"
            @slotchange=${() => this._validateButtonSlot("startButton")}
          ></slot>
          <div class="nys-textinput__container">
            ${this._maskPatterns[this.type] ? y`<span class="nys-textinput__mask-overlay"></span>` : W}
            <input
              class="nys-textinput__input"
              type=${this.type === "password" ? this.showPassword ? "text" : "password" : this.type}
              name=${this.name}
              id=${this.id + "--native"}
              ?disabled=${this.disabled}
              ?required=${this.required && !this.readonly}
              ?readonly=${this.readonly}
              aria-labelledby=${_(
      this.label ? this.id + "--label" : void 0
    )}
              aria-label=${_(
      !this.label && this.ariaLabel ? this.ariaLabel : void 0
    )}
              aria-required=${this.required}
              aria-disabled="${this.disabled}"
              aria-invalid=${this.showError ? "true" : "false"}
              aria-errormessage=${this.id + "--error"}
              aria-describedby=${_(
      this.showError ? this.id + "--error" : void 0
    )}
              .value=${this.value}
              placeholder=${_(
      this.placeholder ? this.placeholder : void 0
    )}
              pattern=${_(this.pattern ? this.pattern : void 0)}
              min=${_(this.min !== null ? this.min : void 0)}
              maxlength=${_(
      this.maxlength !== null ? this.maxlength : void 0
    )}
              step=${_(this.step !== null ? this.step : void 0)}
              max=${_(this.max !== null ? this.max : void 0)}
              autocomplete=${_(this.autocomplete || void 0)}
              form=${_(this.form || void 0)}
              @input=${this._handleInput}
              @change=${this._handleChange}
              @focus="${this._handleFocus}"
              @blur="${this._handleBlur}"
            />
            ${this.type === "password" ? y` <nys-button
                  class="inline-icon"
                  id="password-toggle"
                  ariaLabel="password toggle"
                  variant="ghost"
                  circle
                  size="sm"
                  @nys-click=${() => !this.disabled && this._togglePasswordVisibility()}
                >
                  <nys-icon
                    slot="circle-icon"
                    size="2xl"
                    name=${this.showPassword ? "visibility_off" : "visibility"}
                    label=${this.showPassword ? "hide password" : "show password"}
                  ></nys-icon>
                </nys-button>` : W}
            ${this.type === "search" && this.value && !this.disabled && !this.readonly ? y` <nys-button
                  class="inline-icon"
                  id="search-clear"
                  label="clear search"
                  variant="ghost"
                  circle
                  size="sm"
                  @nys-click=${() => this._clearSearch()}
                >
                  <nys-icon
                    slot="circle-icon"
                    size="2xl"
                    name="close"
                  ></nys-icon>
                </nys-button>` : W}
          </div>
          <slot
            name="endButton"
            @slotchange=${() => this._validateButtonSlot("endButton")}
          ></slot>
        </div>
        <nys-errormessage
          id=${this.id + "--error"}
          ?showError=${this.showError}
          errorMessage=${this.resolvedErrorMessage()}
        ></nys-errormessage>
      </div>
    `;
  }
};
ua.styles = E(Eh), ua.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let V = ua;
Q([
  l({ type: String, reflect: !0 })
], V.prototype, "id");
Q([
  l({ type: String, reflect: !0 })
], V.prototype, "name");
Q([
  l({ type: String, reflect: !0 })
], V.prototype, "type");
Q([
  l({ type: String })
], V.prototype, "label");
Q([
  l({ type: String })
], V.prototype, "description");
Q([
  l({ type: String })
], V.prototype, "placeholder");
Q([
  l({ type: String })
], V.prototype, "value");
Q([
  l({ type: Boolean, reflect: !0 })
], V.prototype, "disabled");
Q([
  l({ type: Boolean, reflect: !0 })
], V.prototype, "readonly");
Q([
  l({ type: Boolean, reflect: !0 })
], V.prototype, "required");
Q([
  l({ type: Boolean, reflect: !0 })
], V.prototype, "optional");
Q([
  l({ type: String })
], V.prototype, "tooltip");
Q([
  l({ type: String, reflect: !0 })
], V.prototype, "form");
Q([
  l({ type: String })
], V.prototype, "pattern");
Q([
  l({ type: Number })
], V.prototype, "maxlength");
Q([
  l({ type: String })
], V.prototype, "ariaLabel");
Q([
  l({ type: String, reflect: !0 })
], V.prototype, "width");
Q([
  l({ type: Number })
], V.prototype, "step");
Q([
  l({ type: Number })
], V.prototype, "min");
Q([
  l({ type: Number })
], V.prototype, "max");
Q([
  l({ type: Boolean, reflect: !0 })
], V.prototype, "inverted");
Q([
  l({ type: String })
], V.prototype, "autocomplete");
Q([
  l({ type: String })
], V.prototype, "errorMessage");
Q([
  l({ type: Boolean, reflect: !0, noAccessor: !0 })
], V.prototype, "showError");
Q([
  fo("input")
], V.prototype, "_inputEl");
Q([
  C()
], V.prototype, "showPassword");
customElements.get("nys-textinput") || customElements.define("nys-textinput", V);
var Sh = Object.defineProperty, Ee = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Sh(e, t, o), o;
};
const Cr = class Cr extends Ct {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.required = !1, this.label = "", this.description = "", this.id = "", this.name = "", this.value = "", this.form = null, this.errorMessage = "", this.groupExist = !1, this.tile = !1, this.tooltip = "", this.size = "md", this.other = !1, this.showOtherError = !1, this.labelledby = "", this.hideLabel = !1, this._mobileQuery = window.matchMedia("(max-width: 479px)"), this.isMobile = this._mobileQuery.matches, this._hasUserInteracted = !1, this._manageLabelClick = () => {
      const e = this.shadowRoot?.querySelector(
        ".nys-checkbox__main-container"
      ), t = this.shadowRoot?.querySelector("input");
      !e || !t || e.addEventListener("click", (n) => {
        n.target.tagName.toLowerCase() !== "input" && (this.disabled || (t.click(), t.focus()));
      });
    }, this._handleMobileQuery = () => {
      this.isMobile = this._mobileQuery.matches;
    };
  }
  // need this flag for "eager mode"
  async getInputElement() {
    return await this.updateComplete, this.shadowRoot?.querySelector("input") || null;
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("invalid", this._handleInvalid), this.addEventListener("blur", this._handleBlur), this._mobileQuery.addEventListener("change", this._handleMobileQuery);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("invalid", this._handleInvalid), this.removeEventListener("blur", this._handleBlur), this._mobileQuery.removeEventListener("change", this._handleMobileQuery);
  }
  firstUpdated() {
    this._setValue(), this._manageRequire(), this._manageLabelClick(), this.labelledby && this._syncExternalLabel();
  }
  willUpdate(e) {
    if (e.has("labelledby") && !this.labelledby) {
      const t = this.shadowRoot?.querySelector("input");
      t && Rs(t, "labelledby", []);
    }
    (e.has("checked") || e.has("value")) && !this.groupExist && this.setFormValue(this.checked ? this.value : null), e.has("required") && this.required && !this.checked && (this.internalValidationMessage = "This field is required");
  }
  updated(e) {
    e.has("labelledby") && this.labelledby && this._syncExternalLabel(), e.has("required") && this._manageRequire();
  }
  /**
   * Point the native <input> at a light-DOM element that IDREF attributes cannot
   * reach across the shadow boundary. associateControlRefs sets the control's own
   * ariaLabelledByElements (honored in Chromium) plus a string aria-label fallback
   * for engines that do not yet resolve element references.
   *
   * Only ever called with an external labelledby set: with no external target the
   * native input keeps the internal same-root aria-labelledby IDREF that render()
   * emits, and must not be touched.
   */
  _syncExternalLabel() {
    const e = this.shadowRoot?.querySelector("input");
    if (!e) return;
    const t = this.getRootNode().getElementById(
      this.labelledby
    );
    Rs(e, "labelledby", [t]);
  }
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  _setValue() {
    this.groupExist || this.setFormValue(this.checked ? this.value : null);
  }
  _manageRequire() {
    const e = this.shadowRoot?.querySelector("input");
    e && (this.required && !this.checked ? this.setValidityFromState(
      { valueMissing: !0 },
      this.resolvedErrorMessage(),
      e
    ) : this.clearValidity());
  }
  _setValidityMessage(e = "") {
    const t = this.shadowRoot?.querySelector("input");
    t && (this.setComponentError(!!e), this.internalValidationMessage = e, e ? this.setValidityFromState(
      { customError: !0 },
      this.resolvedErrorMessage(),
      t
    ) : this.clearValidity());
  }
  _validate() {
    const e = this.shadowRoot?.querySelector("input");
    if (!e) return;
    const t = e.validity;
    let n = "";
    t.valueMissing && (n = "This field is required"), this._setValidityMessage(n);
  }
  // Called automatically when the parent form is reset
  formResetCallback() {
    this.checked = !1, this.setFormValue(null);
    const e = this.shadowRoot?.querySelector("input");
    e && (e.checked = !1), this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this.requestUpdate();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  // This helper function is called to perform the element's native validation.
  checkValidity() {
    if (this.required && !this.checked)
      return !1;
    const e = this.shadowRoot?.querySelector("input");
    return e ? e.checkValidity() : !0;
  }
  _handleInvalid(e) {
    e.preventDefault(), this.setComponentError(!0), this._validate();
    const t = this.shadowRoot?.querySelector("input");
    if (t) {
      const n = this.internals?.form;
      n ? Array.from(n.elements).find(
        (i) => typeof i.checkValidity == "function" && !i.checkValidity()
      ) === this && t.focus() : t.focus();
    }
  }
  get _hasDescription() {
    const e = this.querySelector('[slot="description"]');
    return !!this.description || !!e;
  }
  get _isStandalone() {
    return this.parentElement?.tagName.toLowerCase() !== "nys-checkboxgroup";
  }
  _emitChangeEvent() {
    J(this, "nys-change", {
      id: this.id,
      checked: this.checked,
      name: this.name,
      value: this.value
    });
  }
  _emitOtherInputEvent() {
    J(this, "nys-other-input", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  // Handle checkbox change event
  async _handleChange(e) {
    const { checked: t } = e.target, n = this.checked;
    this.checked = t, this.groupExist || this.setFormValue(this.checked ? this.value : null), this.other && n && !t && (this.showOtherError = !1, this._hasUserInteracted = !1, this._dispatchClearError()), this._validate(), this._emitChangeEvent();
  }
  _handleFocus() {
    ue(this, "focus");
  }
  _handleBlur() {
    ue(this, "blur"), this.other && this.checked && (this._hasUserInteracted = !0, this._validateOtherAndEmitError());
  }
  _handleTextInputBlur() {
    this._hasUserInteracted = !0, this._validateOtherAndEmitError();
  }
  async _handleKeydown(e) {
    e.code === "Space" && (e.preventDefault(), this.disabled || (this.checked = !this.checked, this.setFormValue(this.checked ? this.value : null), await this.updateComplete, this._validate(), this._emitChangeEvent()));
  }
  _handleTextInput(e) {
    let n = e.target.value;
    this.value = n, this._hasUserInteracted && this._validateOtherAndEmitError(), this._emitOtherInputEvent();
  }
  _validateOtherAndEmitError() {
    if (!this.other) return;
    if (!this.checked || !this._hasUserInteracted) {
      this.showOtherError = !1, this._dispatchClearError();
      return;
    }
    const e = this.value.trim() === "";
    this.showOtherError = e, e ? J(this, "nys-error", {
      id: this.id,
      name: this.name,
      type: "other",
      message: "Please enter a value for this option.",
      sourceCheckbox: this
    }) : this._dispatchClearError();
  }
  _dispatchClearError() {
    J(this, "nys-error-clear", {
      sourceCheckbox: this
    });
  }
  render() {
    return y`
      <div class="nys-checkbox">
        <div
          class="nys-checkbox__main-container ${this._hasDescription ? "has-description" : ""}"
        >
          <div class="nys-checkbox__checkbox-wrapper">
            <input
              id=${this.id + "--native"}
              class="nys-checkbox__checkbox"
              type="checkbox"
              name="${_(this.name ? this.name : void 0)}"
              .checked=${this.checked}
              ?disabled=${this.disabled}
              .value=${this.value}
              ?required="${this.required}"
              form=${_(this.form || void 0)}
              aria-checked="${this.checked}"
              aria-disabled="${this.disabled ? "true" : "false"}"
              aria-required="${this.required}"
              aria-invalid=${this.showError ? "true" : "false"}
              aria-errormessage=${this.id + "--error"}
              aria-describedby=${_(
      this.showError ? this.id + "--error" : void 0
    )}
              @change="${this._handleChange}"
              @focus="${this._handleFocus}"
              @keydown="${this._handleKeydown}"
              aria-labelledby=${_(
      !this.labelledby && (this.label || this.other) ? this.id + "--label" : void 0
    )}
            />
            ${this.checked ? y`<nys-icon
                  name="check"
                  size="${this.size === "md" ? "4xl" : this.size === "sm" ? "2xl" : "4xl"}"
                  class="nys-checkbox__icon"
                ></nys-icon>` : ""}
          </div>
          ${this.hideLabel || this.labelledby || !(this.label || this.other) ? W : y`<nys-label
                id="${this.id}--label"
                tooltip=${this.tooltip}
                label="${this.label || (this.other ? "Other" : "")}"
                description=${_(this.description || void 0)}
                flag=${_(this.required ? "required" : void 0)}
                class=${this._isStandalone ? "standalone" : ""}
              >
                <slot name="description" slot="description"
                  >${this.description}</slot
                >
              </nys-label>`}
        </div>
        <div class="nys-checkbox__other-container">
          ${this.other && this.checked ? y`
                <nys-textinput
                  .value=${this.value}
                  id=${"radiobutton-other-" + this.id}
                  @nys-input=${this._handleTextInput}
                  @nys-blur=${this._handleTextInputBlur}
                  ariaLabel="Other"
                  aria-invalid=${this.showOtherError ? "true" : "false"}
                  width=${this.isMobile ? "full" : "md"}
                  ?disabled=${this.disabled}
                ></nys-textinput>
              ` : ""}
        </div>
      </div>
      ${this.parentElement?.tagName.toLowerCase() !== "nys-checkboxgroup" ? y`<nys-errormessage
            id=${this.id + "--error"}
            class="single-error-message"
            ?showError=${this.showError}
            errorMessage=${this.resolvedErrorMessage()}
            .showDivider=${!this.tile}
          ></nys-errormessage>` : ""}
    `;
  }
};
Cr.styles = E(Tc), Cr.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let se = Cr;
Ee([
  l({ type: Boolean, reflect: !0 })
], se.prototype, "checked");
Ee([
  l({ type: Boolean, reflect: !0 })
], se.prototype, "disabled");
Ee([
  l({ type: Boolean, reflect: !0 })
], se.prototype, "required");
Ee([
  l({ type: String })
], se.prototype, "label");
Ee([
  l({ type: String })
], se.prototype, "description");
Ee([
  l({ type: String, reflect: !0 })
], se.prototype, "id");
Ee([
  l({ type: String, reflect: !0 })
], se.prototype, "name");
Ee([
  l({ type: String })
], se.prototype, "value");
Ee([
  l({ type: String, reflect: !0 })
], se.prototype, "form");
Ee([
  l({ type: String })
], se.prototype, "errorMessage");
Ee([
  l({ type: Boolean, reflect: !0, noAccessor: !0 })
], se.prototype, "showError");
Ee([
  C()
], se.prototype, "groupExist");
Ee([
  l({ type: Boolean, reflect: !0 })
], se.prototype, "tile");
Ee([
  l({ type: String })
], se.prototype, "tooltip");
Ee([
  l({ type: String, reflect: !0 })
], se.prototype, "size");
Ee([
  l({ type: Boolean, reflect: !0 })
], se.prototype, "other");
Ee([
  l({ type: Boolean })
], se.prototype, "showOtherError");
Ee([
  l({ type: String })
], se.prototype, "labelledby");
Ee([
  l({ type: Boolean })
], se.prototype, "hideLabel");
Ee([
  C()
], se.prototype, "isMobile");
customElements.get("nys-checkbox") || customElements.define("nys-checkbox", se);
const Ah = ':host{display:block;--_nys-combobox-width: 100%;--_nys-combobox-height: var(--nys-size-500, 40px);--_nys-combobox-border-radius: var(--nys-radius-md, 4px);--_nys-combobox-border-width: var(--nys-border-width-sm, 1px);--_nys-combobox-border-color: var(--nys-color-neutral-400, #909395);--_nys-combobox-color: var( --nys-color-text, var(--nys-color-neutral-900, #1b1b1b) );--_nys-combobox-padding: var(--nys-space-100, 8px) var(--nys-space-150, 12px);--_nys-combobox-gap: var(--nys-space-50, 4px);--_nys-combobox-background-color: var( --nys-color-ink-reverse, var(--nys-color-white, #ffffff) );--_nys-combobox-outline-color--hover: var(--nys-color-neutral-900, #1b1b1b);--_nys-combobox-outline-width: var(--nys-border-width-sm, 1px);--_nys-combobox-outline-color--focus: var(--nys-color-focus, #004dd1);--_nys-combobox-background-color--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-combobox-border-color--disabled: var(--nys-color-neutral-200, #bec0c1);--_nys-combobox-color--disabled: var( --nys-color-text-disabled, var(--nys-color-neutral-200, #bec0c1) );--_nys-combobox-background-color--dropdown: var( --nys-color-ink-reverse, var(--nys-color-white, #ffffff) );--_nys-combobox-border-color--dropdown: var(--nys-color-neutral-400, #909395);--_nys-combobox-shadow--dropdown: var( --nys-shadow-lg, 0 4px 8px rgba(0, 0, 0, .1) );--_nys-combobox-max-height--dropdown: var(--nys-size-3000, 300px);--_nys-combobox-padding--option: var(--nys-space-100, 8px) var(--nys-space-150, 12px);--_nys-combobox-background-color--option--hover: var( --nys-color-neutral-10, #f6f6f6 );--_nys-combobox-background-color--option--active: var( --nys-color-neutral-50, #ededed );--_nys-combobox-background-color--option--disabled: var( --nys-color-white, #ffffff );--_nys-combobox-color--option--disabled: var( --nys-color-text-disabled, #bec0c1 );--_nys-combobox-background-color--option--selected: var( --nys-theme-weaker, #eff6fb );--_nys-combobox-border-color--option--selected: var( --nys-color-theme-mid, #457aa5 );--_nys-combobox-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-combobox-font-size: var(--nys-font-size-ui-md, 16px);--_nys-combobox-font-weight: var(--nys-font-weight-regular, 400);--_nys-combobox-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-combobox-letter-spacing: var( --nys-font-letterspacing-ui-md, var(--nys-font-letterspacing-400, .044px) )}:host([hidden]){display:none}:host([width=sm]){--_nys-combobox-width: var(--nys-form-width-sm, 88px)}:host([width=md]){--_nys-combobox-width: var(--nys-form-width-md, 200px)}:host([width=lg]){--_nys-combobox-width: var(--nys-form-width-lg, 384px)}:host([width=full]){--_nys-combobox-width: 100%;flex:1}:host([showError]){--_nys-combobox-border-color: var(--nys-color-danger, #b52c2c)}:host([inverted]){--_nys-combobox-outline-color--focus: var(--nys-color-focus-reverse, #7aa5e7)}.nys-combobox{font-weight:var(--_nys-combobox-font-weight);font-family:var(--_nys-combobox-font-family);font-size:var(--_nys-combobox-font-size);line-height:var(--_nys-combobox-line-height);letter-spacing:var(--_nys-combobox-letter-spacing);color:var(--_nys-combobox-color);gap:var(--_nys-combobox-gap);display:flex;flex-direction:column;position:relative}.nys-combobox__container{width:var(--_nys-combobox-width);max-width:100%;position:relative}.nys-combobox__input-wrapper{position:relative;display:flex;align-items:center;background-color:var(--_nys-combobox-background-color);border-radius:var(--_nys-combobox-border-radius)}.nys-combobox__input{color:var(--_nys-combobox-color);border-radius:var(--_nys-combobox-border-radius);border:solid var(--_nys-combobox-border-color) var(--_nys-combobox-border-width);outline-color:transparent;outline-width:var(--_nys-combobox-outline-width);outline-style:solid;padding:var(--_nys-combobox-padding);padding-inline-end:calc(var(--nys-size-400, 32px) + var(--nys-space-100, 8px));width:100%;height:var(--_nys-combobox-height);box-sizing:border-box;-webkit-box-sizing:border-box;-moz-box-sizing:border-box;background-color:transparent;font:inherit;cursor:text}.nys-combobox__input:not(:placeholder-shown){padding-inline-end:calc(var(--nys-size-400, 32px) * 2 + var(--nys-space-100, 8px))}.nys-combobox__input:hover:not(:disabled):not(:focus):not([readonly]){outline-color:var(--_nys-combobox-outline-color--hover);border-color:var(--_nys-combobox-outline-color--hover)}.nys-combobox__input:focus:not([readonly]){outline-color:var(--_nys-combobox-outline-color--focus);border-color:var(--_nys-combobox-outline-color--focus);caret-color:var(--_nys-combobox-outline-color--focus)}.nys-combobox__input:disabled{background-color:var(--_nys-combobox-background-color--disabled);border-color:var(--_nys-combobox-border-color--disabled);color:var(--_nys-combobox-color--disabled);cursor:not-allowed}.nys-combobox__buttons{display:flex;position:absolute;inset-inline-end:var(--nys-space-150, 12px);gap:var(--nys-space-150, 12px)}.nys-combobox__buttons nys-button{--_nys-button-padding--y: var(--nys-space-50, 4px);--_nys-button-padding--x: var(--nys-space-50, 4px);--_nys-button-height: var(--nys-size-300, 32px);--_nys-button-width: var(--nys-size-400, 32px)}.nys-combobox__buttons .nys-combobox__chevron{border-inline-start:solid var(--nys-color-neutral-200, #bec0c1) var(--nys-border-width-sm, 1px);padding-inline-start:var(--nys-space-150, 12px)}.nys-combobox__listbox{position:absolute;inset-inline-start:0;inset-inline-end:0;top:calc(100% + var(--nys-space-50, 4px));background-color:var(--_nys-combobox-background-color--dropdown);border:solid var(--_nys-combobox-border-color--dropdown) var(--_nys-combobox-border-width);border-radius:var(--_nys-combobox-border-radius);box-shadow:var(--_nys-combobox-shadow--dropdown);max-height:min(var(--_nys-combobox-max-height--dropdown),var(--_nys-combobox-available-height, 100vh));overflow-y:auto;z-index:1000;box-sizing:border-box}.nys-combobox__listbox--above{top:auto;bottom:calc(100% + var(--nys-space-50, 4px))}.nys-combobox__option{padding:var(--_nys-combobox-padding--option);cursor:pointer;-webkit-user-select:none;user-select:none;transition:background-color .15s ease;border-bottom:var(--nys-border-width-sm, 1px) solid var(--nys-color-neutral-50, #ededed);background-color:var(--_nys-combobox-background-color)}.nys-combobox__option:hover:not([disabled]):not(.nys-combobox__option--selected){background-color:var(--_nys-combobox-background-color--option--hover)}.nys-combobox__option:active:not([disabled]):not(.nys-combobox__option--selected){background-color:var(--_nys-combobox-background-color--option--active)}.nys-combobox__option--selected:not([disabled]){background-color:var(--_nys-combobox-background-color--option--selected);border:var(--_nys-combobox-border-color--option--selected) solid 1px}.nys-combobox__option--focused:not([disabled]):not(:hover){outline:var(--_nys-combobox-outline-color--focus) solid 2px;outline-offset:-2px}.nys-combobox__option[disabled]{background-color:var(--_nys-combobox-background-color--option--disabled);color:var(--_nys-combobox-color--option--disabled);cursor:not-allowed}.nys-combobox__optgroup{padding:var(--nys-space-100, 8px) var(--nys-space-150, 12px);border-bottom:var(--nys-border-width-sm, 1px) solid var(--nys-color-neutral-50, #ededed);-webkit-user-select:none;user-select:none;color:var(--nys-color-text);font-family:var(--nys-font-family-ui, "Proxima Nova");font-size:var(--nys-font-size-ui-md, 16px);font-style:normal;font-weight:700;line-height:var(--nys-font-lineheight-ui-md, 24px);letter-spacing:var(--nys-font-letterspacing-ui-md, .044px)}.nys-combobox__optgroup~.nys-combobox__option{padding-inline-start:var(--nys-space-300, 24px)}.nys-combobox__no-results{background-color:var(--_nys-combobox-background-color);padding:var(--_nys-combobox-padding--option);color:var(--_nys-combobox-color);cursor:not-allowed}.nys-combobox__listbox::-webkit-scrollbar{width:var(--nys-space-100, 8px)}.nys-combobox__listbox::-webkit-scrollbar-track{background:var(--nys-color-neutral-50, #eeeeee);border-radius:var(--_nys-combobox-border-radius)}.nys-combobox__listbox::-webkit-scrollbar-thumb{background:var(--nys-color-neutral-300, #a7a9ab);border-radius:var(--_nys-combobox-border-radius)}.nys-combobox__listbox::-webkit-scrollbar-thumb:hover{background:var(--nys-color-neutral-400, #909395)}';
var Dh = Object.defineProperty, le = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Dh(e, t, o), o;
};
const Er = class Er extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.label = "", this.description = "", this.value = "", this.disabled = !1, this.required = !1, this.optional = !1, this.tooltip = "", this.form = null, this.width = "full", this.inverted = !1, this.errorMessage = "", this._isOpen = !1, this._filterText = "", this._highlightedIndex = -1, this._options = [], this._filteredOptions = [], this._dropdownAbove = !1, this._announcement = "", this._hasUserInteracted = !1, this._selectedLabel = "", this._defaultValue = "", this._hasResolvedSlottedValue = !1, this._handleDocumentClick = (e) => {
      e.target === this || this.shadowRoot?.contains(e.target) || this._closeDropdown();
    };
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("invalid", this._handleInvalid), document.addEventListener("click", this._handleDocumentClick);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("invalid", this._handleInvalid), document.removeEventListener("click", this._handleDocumentClick);
  }
  firstUpdated() {
    this._setValue(), this._defaultValue = this.value;
  }
  // Derive display state from `value` before rendering, not after, so Lit
  // doesn't have to schedule a second update (see lit.dev/msg/change-in-update).
  willUpdate(e) {
    if (e.has("value")) {
      const t = this._options.find((n) => n.value === this.value);
      this._selectedLabel = t ? t.label : "", this._filterText = this._selectedLabel;
    }
    (!this.hasUpdated || e.has("value") || e.has("required")) && (this.internalValidationMessage = this._isRequiredMissing() ? "This field is required" : "");
  }
  updated(e) {
    e.has("value") && this._setValue(), e.has("required") && !e.has("value") && this._manageRequire(), e.has("_isOpen") && this._isOpen && this.updateComplete.then(() => {
      this._positionDropdown(), this._scrollToHighlighted();
    });
  }
  /**
   * Slot handling
   * --------------------------------------------------------------------------
   */
  _handleSlotChange() {
    const e = this.shadowRoot?.querySelector(
      'slot:not([name="description"])'
    );
    if (!e) return;
    const t = e.assignedElements({ flatten: !0 }), n = [];
    let o = "";
    if (t.forEach((r) => {
      if (r.tagName === "OPTION") {
        const i = r;
        n.push({
          value: i.value,
          label: i.textContent?.trim() || i.value,
          disabled: i.disabled
        }), i.selected && !o && (o = i.value);
      } else if (r.tagName === "OPTGROUP") {
        const i = r, u = i.label;
        Array.from(i.children).forEach((p) => {
          if (p.tagName === "OPTION") {
            const b = p;
            n.push({
              value: b.value,
              label: b.textContent?.trim() || b.value,
              disabled: b.disabled || i.disabled,
              group: u
            }), b.selected && !o && (o = b.value);
          }
        });
      }
    }), this._options = n, this._filteredOptions = n, this._hasResolvedSlottedValue || (this._hasResolvedSlottedValue = !0, !this.value && o && (this.value = o), this._defaultValue = this.value), this.value) {
      const r = this._options.find((i) => i.value === this.value);
      r && (this._selectedLabel = r.label, this._filterText = r.label);
    }
  }
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  _setValue() {
    this.setFormValue(this.value), this._manageRequire();
  }
  _isRequiredMissing() {
    return this.required && (!this.value || this.value?.trim() === "");
  }
  _manageRequire() {
    this._isRequiredMissing() ? this.setValidityFromState(
      { valueMissing: !0 },
      this.resolvedErrorMessage(),
      this._input
    ) : (this.clearValidity(), this._hasUserInteracted = !1);
  }
  _setValidityMessage(e = "") {
    this.internalValidationMessage = e, e ? (this.setComponentError(!0), this.setValidityFromState(
      { customError: !0 },
      this.resolvedErrorMessage(),
      this._input
    )) : (this.setComponentError(!1), this.clearValidity());
  }
  _validate() {
    if (!this._input) return;
    const e = this._input.validity;
    let t = "";
    const n = this._input && this.value && !this._options.some((o) => o.value === this.value);
    e.valueMissing || n ? t = "This field is required" : t = this._input.validationMessage, this._setValidityMessage(t);
  }
  formResetCallback() {
    this.value = this._defaultValue, this._filterText = this._defaultValue ? this._options.find((e) => e.value === this._defaultValue)?.label ?? "" : "", this._selectedLabel = this._filterText, this._input && (this._input.value = this._filterText), this.setFormValue(this.value), this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this.requestUpdate();
  }
  checkValidity() {
    return this._input ? this._input.checkValidity() : !0;
  }
  _handleInvalid(e) {
    if (e.preventDefault(), this._hasUserInteracted = !0, this._validate(), this._input) {
      const t = this.internals?.form;
      t ? Array.from(t.elements).find(
        (r) => typeof r.checkValidity == "function" && !r.checkValidity()
      ) === this && this._input.focus() : this._input.focus();
    }
  }
  /**
   * Dropdown positioning
   * --------------------------------------------------------------------------
   */
  _positionDropdown() {
    if (!this._listbox || !this._input) return;
    const e = this._listbox, t = "--_nys-combobox-available-height", n = 4, o = 8, r = 80;
    e.style.removeProperty(t);
    const i = e.offsetHeight, u = this._input.getBoundingClientRect(), p = window.innerHeight - u.bottom - n - o, b = u.top - n - o, g = i > p && b > p, x = g ? b : p;
    this._dropdownAbove = g, i > x && e.style.setProperty(
      t,
      `${Math.max(x, r)}px`
    );
  }
  /**
   * Filtering
   * --------------------------------------------------------------------------
   */
  _filterOptions(e) {
    if (!e) {
      this._filteredOptions = this._options;
      return;
    }
    const t = e.toLowerCase();
    this._filteredOptions = this._options.filter(
      (n) => n.label.toLowerCase().includes(t)
    );
  }
  /**
   * Keyboard navigation
   * --------------------------------------------------------------------------
   */
  _scrollToHighlighted() {
    if (!this._listbox || this._highlightedIndex < 0) return;
    const e = this._listbox.querySelector(
      `[data-index="${this._highlightedIndex}"]`
    );
    e && e.scrollIntoView({ block: "nearest" });
  }
  _handleKeyDown(e) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault(), this._isOpen ? this._moveHighlight(1) : this._openDropdown();
        break;
      case "ArrowUp":
        e.preventDefault(), this._isOpen ? this._moveHighlight(-1) : this._openDropdown();
        break;
      case "Enter":
        e.preventDefault(), this._isOpen && this._highlightedIndex >= 0 && this._selectOption(this._filteredOptions[this._highlightedIndex]);
        break;
      case "Escape":
        e.preventDefault(), this._closeDropdown(), this._filterText = this._selectedLabel;
        break;
      case "Tab":
        this._isOpen && (this._closeDropdown(), this._filterText = this._selectedLabel);
        break;
    }
  }
  _moveHighlight(e) {
    if (this._filteredOptions.filter((x) => !x.disabled).length === 0) return;
    let n = this._highlightedIndex + e;
    for (n < 0 ? n = this._filteredOptions.length - 1 : n >= this._filteredOptions.length && (n = 0); this._filteredOptions[n]?.disabled; )
      n += e, n < 0 && (n = this._filteredOptions.length - 1), n >= this._filteredOptions.length && (n = 0);
    this._highlightedIndex = n, this._scrollToHighlighted();
    const o = this._filteredOptions[n], r = this._filteredOptions[n - e], i = this._filteredOptions.filter(
      (x) => !x.disabled
    ), u = i.findIndex((x) => x.value === o.value) + 1, p = o.value === this.value ? "selected" : "unselected", g = o.group && o.group !== r?.group ? `${o.group}, ` : "";
    this._announcement = `${g} ${o.label} ${u} of ${i.length}, ${p}`;
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _handleInput(e) {
    const t = e.target;
    this._filterText = t.value, this._filterOptions(this._filterText), this._isOpen || this._openDropdown(), this._highlightedIndex = 0;
    const n = this._filteredOptions.filter((o) => !o.disabled).length;
    this._announcement = n > 0 ? `${n} options available` : "No results found", this.updateComplete.then(() => this._positionDropdown()), this._hasUserInteracted && this._validate(), J(this, "nys-input", {
      id: this.id,
      name: this.name,
      value: this.value,
      query: this._filterText
    });
  }
  _handleFocus() {
    ue(this, "focus");
  }
  _handleBlur(e) {
    const t = e.relatedTarget;
    t && this._listbox?.contains(t) || ((!this.value || this._filterText !== this._selectedLabel) && (this._filterText = this._selectedLabel, this._filterOptions("")), this._closeDropdown(), this._hasUserInteracted || (this._hasUserInteracted = !0), this._validate(), ue(this, "blur"));
  }
  _handleIconClick() {
    this.disabled || (this._isOpen ? this._closeDropdown() : (this._input.focus(), this._openDropdown()));
  }
  _handleClearClick(e) {
    e.stopPropagation(), this.value = "", this._filterText = "", this._selectedLabel = "", this._filterOptions(""), this.setFormValue(""), this._closeDropdown(), this._input.focus(), this._handleChange();
  }
  _handleOptionClick(e) {
    e.disabled || this._selectOption(e);
  }
  _handleOptionMouseEnter(e) {
    this._highlightedIndex = e;
  }
  _selectOption(e) {
    this.value = e.value, this._selectedLabel = e.label, this._filterText = e.label, this.setFormValue(this.value), this._input.focus(), this._closeDropdown(), this._filterOptions(""), this._setValidityMessage(""), this._hasUserInteracted && this._validate(), this._handleChange();
  }
  _handleChange() {
    J(this, "nys-change", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  _openDropdown() {
    this._isOpen = !0, this._highlightedIndex = this._filteredOptions.findIndex(
      (e) => e.value === this.value
    ), this._highlightedIndex < 0 && (this._highlightedIndex = 0);
  }
  _closeDropdown() {
    this._isOpen = !1, this._highlightedIndex = -1;
  }
  /**
   * Render helpers
   * --------------------------------------------------------------------------
   */
  _renderOptions() {
    let e = "";
    const t = [];
    return this._filteredOptions.forEach((n, o) => {
      n.group && n.group !== e && (e = n.group, t.push(y`
          <div class="nys-combobox__optgroup" role="presentation">
            ${n.group}
          </div>
        `));
      const r = o === this._highlightedIndex, i = n.value === this.value;
      t.push(y`
        <div
          class="nys-combobox__option ${r ? "nys-combobox__option--focused" : ""} ${i ? "nys-combobox__option--selected" : ""}"
          role="option"
          id="${this.id}--option-${o}"
          data-index="${o}"
          aria-selected="${i}"
          aria-disabled="${n.disabled || !1}"
          ?disabled=${n.disabled}
          @click=${() => this._handleOptionClick(n)}
          @mouseenter=${() => this._handleOptionMouseEnter(o)}
        >
          ${n.label}
        </div>
      `);
    }), t.length === 0 ? y`
        <div class="nys-combobox__no-results" role="option">
          No results found
        </div>
      ` : t;
  }
  render() {
    return y`
      <div class="nys-combobox">
        <nys-label
          id="${this.id}--label"
          label=${this.label}
          description=${this.description}
          flag=${this.required ? "required" : this.optional ? "optional" : ""}
          tooltip=${this.tooltip}
          ?inverted=${this.inverted}
        >
          <slot name="description" slot="description">${this.description}</slot>
        </nys-label>
        <div
          class="nys-combobox__container ${this._isOpen ? "nys-combobox__container--open" : ""}"
        >
          <div class="nys-combobox__input-wrapper">
            <input
              class="nys-combobox__input"
              type="text"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded="${this._isOpen}"
              aria-controls="${this.id}--listbox"
              aria-activedescendant="${this._highlightedIndex >= 0 ? `${this.id}--option-${this._highlightedIndex}` : ""}"
              name=${this.name}
              id=${this.id + "--native"}
              ?disabled=${this.disabled}
              ?required=${this.required}
              aria-required=${this.required}
              aria-disabled="${this.disabled}"
              aria-labelledby=${_(
      this.label ? this.id + "--label" : void 0
    )}
              aria-label=${_(
      !this.label && this.description ? this.description : void 0
    )}
              aria-invalid=${this.showError ? "true" : "false"}
              aria-errormessage=${this.id + "--error"}
              aria-describedby=${_(
      this.showError ? this.id + "--error" : void 0
    )}
              .value=${this._filterText}
              form=${_(this.form || void 0)}
              @input=${this._handleInput}
              @focus="${this._handleFocus}"
              @blur="${this._handleBlur}"
              @keydown="${this._handleKeyDown}"
            />
            <div class="nys-combobox__buttons">
              ${this.value ? y`
                    <nys-button
                      class="nys-combobox__clear"
                      label="Clear selection"
                      variant="ghost"
                      size="sm"
                      circle
                      @nys-click=${this._handleClearClick}
                      ?disabled=${this.disabled}
                    >
                      <nys-icon
                        slot="suffix-icon"
                        size="20"
                        name="close"
                      ></nys-icon>
                    </nys-button>
                  ` : ""}
              <nys-button
                class="nys-combobox__chevron"
                label="Toggle dropdown"
                variant="ghost"
                size="sm"
                circle
                @nys-click=${this._handleIconClick}
                ?disabled=${this.disabled}
              >
                <nys-icon
                  slot="suffix-icon"
                  size="20"
                  name="chevron_down"
                ></nys-icon>
              </nys-button>
            </div>
          </div>
          ${this._isOpen ? y`
                <div
                  class="nys-combobox__listbox ${this._dropdownAbove ? "nys-combobox__listbox--above" : ""}"
                  id="${this.id}--listbox"
                  role="listbox"
                  tabindex="-1"
                >
                  ${this._renderOptions()}
                </div>
              ` : ""}
        </div>
        <slot
          style="display: none;"
          @slotchange=${this._handleSlotChange}
        ></slot>
        <nys-errormessage
          id=${this.id + "--error"}
          ?showError=${this.showError}
          errorMessage=${this.resolvedErrorMessage()}
        ></nys-errormessage>
        <div
          aria-live="polite"
          aria-atomic="true"
          style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;"
        >
          ${this._announcement}
        </div>
      </div>
    `;
  }
};
Er.styles = E(Ah), Er.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let G = Er;
le([
  l({ type: String, reflect: !0 })
], G.prototype, "id");
le([
  l({ type: String, reflect: !0 })
], G.prototype, "name");
le([
  l({ type: String })
], G.prototype, "label");
le([
  l({ type: String })
], G.prototype, "description");
le([
  l({ type: String })
], G.prototype, "value");
le([
  l({ type: Boolean, reflect: !0 })
], G.prototype, "disabled");
le([
  l({ type: Boolean, reflect: !0 })
], G.prototype, "required");
le([
  l({ type: Boolean, reflect: !0 })
], G.prototype, "optional");
le([
  l({ type: String })
], G.prototype, "tooltip");
le([
  l({ type: String, reflect: !0 })
], G.prototype, "form");
le([
  l({ type: String, reflect: !0 })
], G.prototype, "width");
le([
  l({ type: Boolean, reflect: !0 })
], G.prototype, "inverted");
le([
  l({ type: String })
], G.prototype, "errorMessage");
le([
  l({ type: Boolean, reflect: !0, noAccessor: !0 })
], G.prototype, "showError");
le([
  C()
], G.prototype, "_isOpen");
le([
  C()
], G.prototype, "_filterText");
le([
  C()
], G.prototype, "_highlightedIndex");
le([
  C()
], G.prototype, "_options");
le([
  C()
], G.prototype, "_filteredOptions");
le([
  C()
], G.prototype, "_dropdownAbove");
le([
  C()
], G.prototype, "_announcement");
le([
  fo("input")
], G.prototype, "_input");
le([
  fo(".nys-combobox__listbox")
], G.prototype, "_listbox");
customElements.get("nys-combobox") || customElements.define("nys-combobox", G);
const Lh = ':host{display:block;--_nys-datepicker-width: fit-content;--_nys-datepicker-width--input: var(--nys-form-width-md, 200px);--_nys-datepicker-gap: var(--nys-space-100, 8px);--_nys-datepicker-height: var(--nys-size-600, 48px);--_nys-datepicker-radius: var(--nys-radius-xl, 12px);--_nys-datepicker-color: var( --nys-color-text, var(--nys-color-neutral-900, #1b1b1b) );--_nys-datepicker-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-datepicker-space-sm: var(--nys-space-50, 4px);--_nys-datepicker-space-md: var(--nys-space-100, 8px);--_nys-datepicker-space-lg: var(--nys-space-150, 12px);--_nys-datepicker-border-width: var(--nys-border-width-sm, 1px);--_nys-datepicker-border-color: var(--nys-color-neutral-400, #909395);--_nys-datepicker-border-radius: var(--nys-radius-md, 4px);--_nys-datepicker-outline-color--hover: var(--nys-color-neutral-900, #1b1b1b);--_nys-datepicker-outline-color--focus: var(--nys-color-focus, #004dd1);--_nys-datepicker-font-size: var(--nys-font-size-ui-md, 16px);--_nys-datepicker-font-weight: var(--nys-font-weight-regular, 400);--_nys-datepicker-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-datepicker-letterspacing: var(--nys-font-letterspacing-ui-md, .044px);--_nys-datepicker-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-datepicker-text-color: var(--nys-color-text, #1b1b1b);--_nys-datepicker-text-disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-datepicker-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-datepicker-background-color--button--active: var( --nys-color-gray-100, #d0d0ce );--_nys-datepicker-padding--calendar: var(--nys-space-200, 16px);--_nys-datepicker-color--calendar--weekends: var( --nys-color-text-weaker, #797c7f );--_nys-datepicker-gap--calendar-row: var(--nys-space-2-px, 2px);--_nys-datepicker-font-size--date: var(--nys-font-size-ui-sm, 14px);--_nys-datepicker-background-color--date--hover: var( --nys-color-neutral-50, #ededed );--_nys-datepicker-background-color--date--active: var( --nys-color-neutral-100, #d0d0ce );--_nys-datepicker-background-color--date--selected: var( --nys-color-info-weak, #e5effa );--_nys-datepicker-focus-ring--date: var(--nys-color-link, #004dd1);--_nys-datepicker-color--date: var(--nys-color-text, #1b1b1b);--_nys-datepicker-color--date--hover: var(--nys-color-text, #1b1b1b);--_nys-datepicker-color--date--selected: var(--nys-color-info, #004dd1);--_nys-datepicker-color--date--disabled: var( --nys-color-text-disabled, #bec0c1 );--_nys-datepicker-border-color--date--disabled: var( --nys-color-neutral-200, #bec0c1 );--_nys-datepicker-background-color--navigation--hover: var( --nys-color-neutral-10, #f6f6f6 );--_nys-datepicker-background-color--navigation--pressed: var( --nys-color-neutral-50, #ededed );--_nys-datepicker-background-color--navigation--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-datepicker-color--navigation--hover: var( --nys-color-neutral-900, #1b1b1b );--_nys-datepicker-color--navigation--pressed: var( --nys-color-neutral-900, #1b1b1b );--_nys-datepicker-color--navigation--disabled: var( --nys-color-neutral-200, #bec0c1 );--_nys-datepicker-box-shadow-border--navigation: inset 0 0 0 1px var(--nys-color-neutral-900, #1b1b1b)}:host([hidden]){display:none}:host([width=lg]){--_nys-datepicker-width--input: var(--nys-form-width-lg, 384px)}:host([width=full]){--_nys-datepicker-width--input: 100%}:host([showError]){--_nys-datepicker-border-color: var(--nys-color-danger, #b52c2c)}:host([inverted]){--_nys-datepicker-outline-color--focus: var( --nys-color-focus-reverse, #7aa5e7 )}.nys-datepicker--container{position:relative;display:flex;flex-direction:column;gap:var(--_nys-datepicker-space-sm);font-family:var(--_nys-datepicker-font-family);font-size:var(--_nys-datepicker-font-size);font-weight:var(--_nys-datepicker-font-weight);line-height:var(--_nys-datepicker-line-height);width:100%}.nys-datepicker--container .nys-datepicker--input-container{position:relative;width:var(--_nys-datepicker-width--input);display:flex;cursor:pointer}.nys-datepicker--container .nys-datepicker--input-container.disabled #calendar-button{cursor:not-allowed;color:var(--_nys-datepicker-color--date--disabled)}.nys-datepicker--container .nys-datepicker--input-container .nys-datepicker--input{cursor:text;text-align:start;font-family:var(--_nys-datepicker-font-family);font-size:var(--_nys-datepicker-font-size);flex:1;height:24px;outline:transparent solid 1px;border-radius:var(--_nys-datepicker-border-radius);border:var(--_nys-datepicker-border-width) solid var(--_nys-datepicker-border-color);background-color:var(--_nys-datepicker-background-color);padding:var(--_nys-datepicker-space-md) var(--_nys-datepicker-space-md) var(--_nys-datepicker-space-md) var(--_nys-datepicker-space-lg);color:var(--_nys-datepicker-color)}.nys-datepicker--container .nys-datepicker--input-container .nys-datepicker--input:hover{outline-color:var(--_nys-datepicker-outline-color--hover);border-color:var(--_nys-datepicker-outline-color--hover)}.nys-datepicker--container .nys-datepicker--input-container .nys-datepicker--input:focus{outline-color:var(--_nys-datepicker-outline-color--focus);border-color:var(--_nys-datepicker-outline-color--focus)}.nys-datepicker--container .nys-datepicker--input-container .nys-datepicker--input:disabled{border:var(--_nys-datepicker-border-width) solid var(--_nys-datepicker-color--navigation--disabled);cursor:not-allowed;color:var(--_nys-datepicker-color--disabled)}.nys-datepicker--container .nys-datepicker--input-container .nys-datepicker--input::-webkit-date-and-time-value{text-align:start}.nys-datepicker--container .nys-datepicker--input-container input[type=date]::-webkit-inner-spin-button,.nys-datepicker--container .nys-datepicker--input-container input[type=date]::-webkit-calendar-picker-indicator{display:none;appearance:none}.nys-datepicker--container .nys-datepicker--input-container #calendar-button{display:flex;align-items:center;justify-content:center;padding:var(--_nys-datepicker-space-sm);border-radius:var(--_nys-datepicker-border-radius);border:var(--_nys-datepicker-border-width) solid var(--_nys-datepicker-background-color);outline:transparent solid 1px;background-color:var(--_nys-datepicker-background-color);position:absolute;top:50%;right:var(--_nys-datepicker-space-sm);transform:translateY(-50%);cursor:pointer}.nys-datepicker--container .nys-datepicker--input-container #calendar-button:hover{outline-color:var(--_nys-datepicker-background-color--date--hover);border-color:var(--_nys-datepicker-background-color--date--hover);background:var(--_nys-datepicker-background-color--date--hover)}.nys-datepicker--container .nys-datepicker--input-container #calendar-button:active{outline-color:var(--_nys-datepicker-background-color--button--active);border-color:var(--_nys-datepicker-background-color--button--active);background:var(--_nys-datepicker-background-color--button--active)}.nys-datepicker--container .nys-datepicker--input-container #calendar-button:focus:not(:active):not(:disabled){outline-color:var(--_nys-datepicker-outline-color--focus);border-color:var(--_nys-datepicker-outline-color--focus)}.nys-datepicker--container .wc-datepicker--container{display:flex;width:fit-content}.nys-datepicker--container .wc-datepicker--container *{flex:1}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;border:0}wc-datepicker{display:none;padding:var(--_nys-datepicker-padding--calendar);border-radius:var(--_nys-datepicker-border-radius);border:var(--_nys-datepicker-border-width) solid var(--nys-color-neutral-100, #d0d0ce);background-color:var(--_nys-datepicker-background-color);box-shadow:0 4px 6px -1px var(--nys-color-black-transparent-100, rgba(27, 27, 27, .1)),0 4px 6px -1px var(--nys-color-black-transparent-50, rgba(27, 27, 27, .01));color:var(--_nys-datepicker-text-color);margin-bottom:3px}wc-datepicker.active{display:flex;flex-direction:column-reverse;position:absolute;z-index:1}wc-datepicker .position-top{box-shadow:0 -4px 6px -1px var(--nys-color-black-transparent-100, rgba(27, 27, 27, .1)),0 -4px 6px -1px var(--nys-color-black-transparent-50, rgba(27, 27, 27, .01))}wc-datepicker *,wc-datepicker *:before,wc-datepicker *:after{margin:0;box-sizing:border-box}.wc-datepicker{display:block;width:min-content;font-family:var(--_nys-datepicker-font-family);font-size:var(--_nys-datepicker-font-size--date);font-weight:400;line-height:var(--_nys-datepicker-line-height);letter-spacing:var(--_nys-datepicker-letterspacing)}.wc-datepicker__header{display:flex;align-items:center;gap:var(--_nys-datepicker-space-sm)}.wc-datepicker__current-month{display:flex;flex-grow:1;gap:var(--_nys-datepicker-space-sm)}.wc-datepicker__month-select,.wc-datepicker__year-select{display:flex;align-items:center;font-size:var(--_nys-datepicker-font-size);font-family:var(--_nys-datepicker-font-family);padding:var(--_nys-datepicker-space-md) var(--_nys-datepicker-space-lg);border:solid var(--_nys-datepicker-border-width) var(--_nys-datepicker-border-color);border-radius:.25rem;color:var(--_nys-datepicker-color);background-color:var(--_nys-datepicker-background-color);line-height:var(--_nys-datepicker-line-height)}.wc-datepicker__month-select:hover:not(:disabled),.wc-datepicker__year-select:hover:not(:disabled){border:var(--_nys-datepicker-border-width) solid var(--_nys-datepicker-color--navigation--hover);background-color:var(--_nys-datepicker-background-color--navigation--hover);box-shadow:var(--_nys-datepicker-box-shadow-border--navigation)}.wc-datepicker__month-select:active:not(:disabled),.wc-datepicker__month-select[aria-pressed=true],.wc-datepicker__year-select:active:not(:disabled),.wc-datepicker__year-select[aria-pressed=true]{border:var(--_nys-datepicker-border-width) solid var(--_nys-datepicker-color--navigation--pressed);background-color:var(--_nys-datepicker-background-color--navigation--pressed);box-shadow:var(--_nys-datepicker-box-shadow-border--navigation)}.wc-datepicker__month-select:disabled,.wc-datepicker__month-select[aria-disabled=true],.wc-datepicker__year-select:disabled,.wc-datepicker__year-select[aria-disabled=true]{border:var(--_nys-datepicker-border-width) solid var(--_nys-datepicker-color--navigation--disabled);background-color:var(--_nys-datepicker-background-color--navigation--disabled);color:var(--_nys-datepicker-color--disabled)}.wc-datepicker .month-wrapper{position:relative;width:135px;display:flex;align-items:center;align-self:stretch}.wc-datepicker .month-wrapper #wc-month-dropdown-icon{position:absolute;right:10px;top:50%;transform:translateY(-50%);pointer-events:none}.wc-datepicker__month-select{width:100%;max-width:100%;flex-grow:1;cursor:pointer;appearance:none;text-overflow:ellipsis;padding-right:var(--nys-space-400, 32px)}.wc-datepicker__month-select>*{width:91px;height:24px}.wc-datepicker__year-select{border:solid var(--_nys-datepicker-border-width) var(--_nys-datepicker-border-color);border-radius:.25rem;padding-right:var(--_nys-datepicker-space-sm);max-width:5rem}.wc-datepicker__previous-month-button,.wc-datepicker__next-month-button,.wc-datepicker__previous-year-button,.wc-datepicker__next-year-button{display:inline-flex;width:40px;max-width:40px;max-height:42px;padding:var(--_nys-datepicker-space-lg);justify-content:center;align-items:center;border:solid var(--_nys-datepicker-border-width) var(--_nys-datepicker-border-color);border-radius:.25rem;color:var(--_nys-datepicker-color--date);background-color:var(--_nys-datepicker-background-color);cursor:pointer}.wc-datepicker__previous-month-button:hover:not(:disabled),.wc-datepicker__next-month-button:hover:not(:disabled),.wc-datepicker__previous-year-button:hover:not(:disabled),.wc-datepicker__next-year-button:hover:not(:disabled){background-color:var(--_nys-datepicker-background-color--navigation--hover);box-shadow:var(--_nys-datepicker-box-shadow-border--navigation);border:var(--_nys-datepicker-border-width) solid var(--_nys-datepicker-color--navigation--hover)}.wc-datepicker__previous-month-button:active:not(:disabled),.wc-datepicker__previous-month-button[aria-pressed=true],.wc-datepicker__next-month-button:active:not(:disabled),.wc-datepicker__next-month-button[aria-pressed=true],.wc-datepicker__previous-year-button:active:not(:disabled),.wc-datepicker__previous-year-button[aria-pressed=true],.wc-datepicker__next-year-button:active:not(:disabled),.wc-datepicker__next-year-button[aria-pressed=true]{background-color:var(--_nys-datepicker-background-color--navigation--pressed);box-shadow:var(--_nys-datepicker-box-shadow-border--navigation);border:var(--_nys-datepicker-border-width) solid var(--_nys-datepicker-color--navigation--pressed)}.wc-datepicker__previous-month-button:disabled,.wc-datepicker__previous-month-button[aria-disabled=true],.wc-datepicker__previous-month-button--disabled,.wc-datepicker__next-month-button:disabled,.wc-datepicker__next-month-button[aria-disabled=true],.wc-datepicker__next-month-button--disabled,.wc-datepicker__previous-year-button:disabled,.wc-datepicker__previous-year-button[aria-disabled=true],.wc-datepicker__previous-year-button--disabled,.wc-datepicker__next-year-button:disabled,.wc-datepicker__next-year-button[aria-disabled=true],.wc-datepicker__next-year-button--disabled{cursor:not-allowed;background-color:var(--_nys-datepicker-background-color--navigation--disabled);border:var(--_nys-datepicker-border-width) solid var(--_nys-datepicker-color--navigation--disabled);color:var(--_nys-datepicker-color--disabled)}.wc-datepicker__calendar{width:100%;table-layout:fixed;border-collapse:collapse}.wc-datepicker__weekday{padding:var(--_nys-datepicker-padding--calendar) 0 var(--_nys-datepicker-space-sm) 0;min-width:var(--nys-size-500, 40px);font-weight:600;aspect-ratio:1}.wc-datepicker__weekday>span{width:42.3px;height:24px;display:flex;justify-content:center;align-items:center}.wc-datepicker__weekday[aria-label=Saturday],.wc-datepicker__weekday[aria-label=Sunday]{color:var(--_nys-datepicker-color--calendar--weekends)}.wc-datepicker__date{padding:var(--_nys-datepicker-space-md);text-align:center;cursor:pointer;border-radius:var(--nys-radius-lg)}.wc-datepicker__date:focus,.wc-datepicker__date:focus-visible{outline:none}.wc-datepicker__date:focus{box-shadow:inset 0 0 0 2px var(--_nys-datepicker-focus-ring--date)}.wc-datepicker__date:hover:not(.wc-datepicker__date--selected):not(:active){color:var(--_nys-datepicker-color--date--hover);background-color:var(--_nys-datepicker-background-color--date--hover)}.wc-datepicker__date:active{color:var(--_nys-datepicker-color--date--hover);background-color:var(--_nys-datepicker-background-color--date--active)}.wc-datepicker__date>*{display:flex;justify-content:center;align-items:center;aspect-ratio:1;width:24.3px;height:24px}.wc-datepicker__date--today{font-weight:600;color:var(--_nys-datepicker-color--date--selected)}.wc-datepicker__date--today>*{font-style:normal;text-decoration-line:underline}.wc-datepicker__date--selected{text-decoration-line:none;background-color:var(--_nys-datepicker-background-color--date--selected);color:var(--_nys-datepicker-color--date--selected)}.wc-datepicker__date--selected>*{font-weight:600}.wc-datepicker__date--disabled{color:var(--_nys-datepicker-color--date--disabled);cursor:default}.wc-datepicker__date--disabled:not(.wc-datepicker__date--disabled--selected,.wc-datepicker__date--disabled--in-range):hover{background-color:transparent}.wc-datepicker__date.wc-datepicker__date--overflowing{color:var(--_nys-datepicker-text-disabled)}.wc-datepicker__date.wc-datepicker__date--overflowing:hover,.wc-datepicker__date.wc-datepicker__date--overflowing:active{color:var(--_nys-datepicker-color)}.wc-datepicker--button-container{display:flex;padding-top:var(--_nys-datepicker-space-lg);align-items:flex-end;gap:var(--_nys-datepicker-padding--calendar);align-self:stretch}.wc-datepicker tr.wc-datepicker__calendar-row.sc-wc-datepicker{display:flex;align-items:center;gap:var(--_nys-datepicker-gap--calendar-row);align-self:stretch}', xo = {
  allRenderFn: !1,
  cmpDidLoad: !0,
  cmpDidUnload: !1,
  cmpDidUpdate: !0,
  cmpDidRender: !0,
  cmpWillLoad: !0,
  cmpWillUpdate: !0,
  cmpWillRender: !0,
  connectedCallback: !0,
  disconnectedCallback: !0,
  element: !0,
  event: !0,
  hasRenderFn: !0,
  lifecycle: !0,
  hostListener: !0,
  hostListenerTargetWindow: !0,
  hostListenerTargetDocument: !0,
  hostListenerTargetBody: !0,
  hostListenerTargetParent: !1,
  hostListenerTarget: !0,
  member: !0,
  method: !0,
  mode: !0,
  observeAttribute: !0,
  prop: !0,
  propMutable: !0,
  reflect: !0,
  scoped: !0,
  shadowDom: !0,
  slot: !0,
  cssAnnotations: !0,
  state: !0,
  style: !0,
  svg: !0,
  updatable: !0,
  vdomAttribute: !0,
  vdomXlink: !0,
  vdomClass: !0,
  vdomFunctional: !0,
  vdomKey: !0,
  vdomListener: !0,
  vdomRef: !0,
  vdomPropOrAttr: !0,
  vdomRender: !0,
  vdomStyle: !0,
  vdomText: !0,
  watchCallback: !0,
  taskQueue: !0,
  hotModuleReplacement: !1,
  isDebug: !1,
  isDev: !1,
  isTesting: !1,
  hydrateServerSide: !1,
  hydrateClientSide: !1,
  lifecycleDOMEvents: !1,
  lazyLoad: !1,
  profile: !1,
  slotRelocation: !0,
  appendChildSlotFix: !1,
  cloneNodeFix: !1,
  hydratedAttribute: !1,
  hydratedClass: !0,
  safari10: !1,
  scriptDataOpts: !1,
  scopedSlotTextContentFix: !1,
  shadowDomShim: !1,
  slotChildNodesFix: !1,
  invisiblePrehydration: !0,
  propBoolean: !0,
  propNumber: !0,
  propString: !0,
  cssVarShim: !1,
  constructableCSS: !0,
  cmpShouldUpdate: !0,
  devTools: !1,
  dynamicImportShim: !1,
  shadowDelegatesFocus: !0,
  initializeNextTick: !1,
  asyncLoading: !1,
  asyncQueue: !1,
  transformTagName: !1,
  attachStyles: !0
};
let wo, zc, Rr, Mc = !1, pr = !1, va = !1, pt = !1, Dl = null, ha = !1;
const uo = (s, e = "") => () => {
}, Ll = "http://www.w3.org/1999/xlink", Tl = {}, Th = "http://www.w3.org/2000/svg", zh = "http://www.w3.org/1999/xhtml", Mh = (s) => s != null, _a = (s) => (s = typeof s, s === "object" || s === "function");
function Ih(s) {
  var e, t, n;
  return (n = (t = (e = s.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || t === void 0 ? void 0 : t.getAttribute("content")) !== null && n !== void 0 ? n : void 0;
}
const D = (s, e, ...t) => {
  let n = null, o = null, r = null, i = !1, u = !1;
  const p = [], b = (x) => {
    for (let k = 0; k < x.length; k++)
      n = x[k], Array.isArray(n) ? b(n) : n != null && typeof n != "boolean" && ((i = typeof s != "function" && !_a(n)) && (n = String(n)), i && u ? p[p.length - 1].$text$ += n : p.push(i ? fr(null, n) : n), u = i);
  };
  if (b(t), e) {
    e.key && (o = e.key), e.name && (r = e.name);
    {
      const x = e.className || e.class;
      x && (e.class = typeof x != "object" ? x : Object.keys(x).filter((k) => x[k]).join(" "));
    }
  }
  if (typeof s == "function")
    return s(e === null ? {} : e, p, Rh);
  const g = fr(s, null);
  return g.$attrs$ = e, p.length > 0 && (g.$children$ = p), g.$key$ = o, g.$name$ = r, g;
}, fr = (s, e) => {
  const t = {
    $flags$: 0,
    $tag$: s,
    $text$: e,
    $elm$: null,
    $children$: null
  };
  return t.$attrs$ = null, t.$key$ = null, t.$name$ = null, t;
}, Ic = {}, Oh = (s) => s && s.$tag$ === Ic, Rh = {
  forEach: (s, e) => s.map(zl).forEach(e),
  map: (s, e) => s.map(zl).map(e).map(Bh)
}, zl = (s) => ({
  vattrs: s.$attrs$,
  vchildren: s.$children$,
  vkey: s.$key$,
  vname: s.$name$,
  vtag: s.$tag$,
  vtext: s.$text$
}), Bh = (s) => {
  if (typeof s.vtag == "function") {
    const t = Object.assign({}, s.vattrs);
    return s.vkey && (t.key = s.vkey), s.vname && (t.name = s.vname), D(s.vtag, t, ...s.vchildren || []);
  }
  const e = fr(s.vtag, s.vtext);
  return e.$attrs$ = s.vattrs, e.$children$ = s.vchildren, e.$key$ = s.vkey, e.$name$ = s.vname, e;
}, Ph = (s) => hy.map((e) => e(s)).find((e) => !!e), Fh = (s, e) => s != null && !_a(s) ? e & 4 ? s === "false" ? !1 : s === "" || !!s : e & 2 ? parseFloat(s) : e & 1 ? String(s) : s : s, Nh = (s) => s, Ml = (s, e, t) => {
  const n = Nh(s);
  return {
    emit: (o) => qh(n, e, {
      bubbles: !0,
      composed: !0,
      cancelable: !0,
      detail: o
    })
  };
}, qh = (s, e, t) => {
  const n = je.ce(e, t);
  return s.dispatchEvent(n), n;
}, Il = /* @__PURE__ */ new WeakMap(), Vh = (s, e, t) => {
  let n = vr.get(s);
  by && t ? (n = n || new CSSStyleSheet(), typeof n == "string" ? n = e : n.replaceSync(e)) : n = e, vr.set(s, n);
}, Hh = (s, e, t, n) => {
  var o;
  let r = Oc(e, t);
  const i = vr.get(r);
  if (s = s.nodeType === 11 ? s : Bt, i)
    if (typeof i == "string") {
      s = s.head || s;
      let u = Il.get(s), p;
      if (u || Il.set(s, u = /* @__PURE__ */ new Set()), !u.has(r)) {
        {
          p = Bt.createElement("style"), p.innerHTML = i;
          const b = (o = je.$nonce$) !== null && o !== void 0 ? o : Ih(Bt);
          b != null && p.setAttribute("nonce", b), s.insertBefore(p, s.querySelector("link"));
        }
        u && u.add(r);
      }
    } else s.adoptedStyleSheets.includes(i) || (s.adoptedStyleSheets = [...s.adoptedStyleSheets, i]);
  return r;
}, Uh = (s) => {
  const e = s.$cmpMeta$, t = s.$hostElement$, n = e.$flags$, o = uo("attachStyles", e.$tagName$), r = Hh(t.shadowRoot ? t.shadowRoot : t.getRootNode(), e, s.$modeName$);
  n & 10 && (t["s-sc"] = r, t.classList.add(r + "-h"), n & 2 && t.classList.add(r + "-s")), o();
}, Oc = (s, e) => "sc-" + (e && s.$flags$ & 32 ? s.$tagName$ + "-" + e : s.$tagName$), Ol = (s, e, t, n, o, r) => {
  if (t !== n) {
    let i = Fl(s, e), u = e.toLowerCase();
    if (e === "class") {
      const p = s.classList, b = Rl(t), g = Rl(n);
      p.remove(...b.filter((x) => x && !g.includes(x))), p.add(...g.filter((x) => x && !b.includes(x)));
    } else if (e === "style") {
      for (const p in t)
        (!n || n[p] == null) && (p.includes("-") ? s.style.removeProperty(p) : s.style[p] = "");
      for (const p in n)
        (!t || n[p] !== t[p]) && (p.includes("-") ? s.style.setProperty(p, n[p]) : s.style[p] = n[p]);
    } else if (e !== "key")
      if (e === "ref")
        n && n(s);
      else if (!s.__lookupSetter__(e) && e[0] === "o" && e[1] === "n")
        e[2] === "-" ? e = e.slice(3) : Fl(Pr, u) ? e = u.slice(2) : e = u[2] + e.slice(3), t && je.rel(s, e, t, !1), n && je.ael(s, e, n, !1);
      else {
        const p = _a(n);
        if ((i || p && n !== null) && !o)
          try {
            if (s.tagName.includes("-"))
              s[e] = n;
            else {
              const g = n ?? "";
              e === "list" ? i = !1 : (t == null || s[e] != g) && (s[e] = g);
            }
          } catch {
          }
        let b = !1;
        u !== (u = u.replace(/^xlink\:?/, "")) && (e = u, b = !0), n == null || n === !1 ? (n !== !1 || s.getAttribute(e) === "") && (b ? s.removeAttributeNS(Ll, e) : s.removeAttribute(e)) : (!i || r & 4 || o) && !p && (n = n === !0 ? "" : n, b ? s.setAttributeNS(Ll, e, n) : s.setAttribute(e, n));
      }
  }
}, jh = /\s/, Rl = (s) => s ? s.split(jh) : [], Rc = (s, e, t, n) => {
  const o = e.$elm$.nodeType === 11 && e.$elm$.host ? e.$elm$.host : e.$elm$, r = s && s.$attrs$ || Tl, i = e.$attrs$ || Tl;
  for (n in r)
    n in i || Ol(o, n, r[n], void 0, t, e.$flags$);
  for (n in i)
    Ol(o, n, r[n], i[n], t, e.$flags$);
}, br = (s, e, t, n) => {
  const o = e.$children$[t];
  let r = 0, i, u, p;
  if (Mc || (va = !0, o.$tag$ === "slot" && (wo && n.classList.add(wo + "-s"), o.$flags$ |= o.$children$ ? (
    // slot element has fallback content
    2
  ) : (
    // slot element does not have fallback content
    1
  ))), o.$text$ !== null)
    i = o.$elm$ = Bt.createTextNode(o.$text$);
  else if (o.$flags$ & 1)
    i = o.$elm$ = Bt.createTextNode("");
  else {
    if (pt || (pt = o.$tag$ === "svg"), i = o.$elm$ = Bt.createElementNS(pt ? Th : zh, o.$flags$ & 2 ? "slot-fb" : o.$tag$), pt && o.$tag$ === "foreignObject" && (pt = !1), Rc(null, o, pt), Mh(wo) && i["s-si"] !== wo && i.classList.add(i["s-si"] = wo), o.$children$)
      for (r = 0; r < o.$children$.length; ++r)
        u = br(s, o, r, i), u && i.appendChild(u);
    o.$tag$ === "svg" ? pt = !1 : i.tagName === "foreignObject" && (pt = !0);
  }
  return i["s-hn"] = Rr, o.$flags$ & 3 && (i["s-sr"] = !0, i["s-cr"] = zc, i["s-sn"] = o.$name$ || "", p = s && s.$children$ && s.$children$[t], p && p.$tag$ === o.$tag$ && s.$elm$ && Bs(s.$elm$, !1)), i;
}, Bs = (s, e) => {
  je.$flags$ |= 1;
  const t = s.childNodes;
  for (let n = t.length - 1; n >= 0; n--) {
    const o = t[n];
    o["s-hn"] !== Rr && o["s-ol"] && (Fc(o).insertBefore(o, ga(o)), o["s-ol"].remove(), o["s-ol"] = void 0, va = !0), e && Bs(o, e);
  }
  je.$flags$ &= -2;
}, Bc = (s, e, t, n, o, r) => {
  let i = s["s-cr"] && s["s-cr"].parentNode || s, u;
  for (i.shadowRoot && i.tagName === Rr && (i = i.shadowRoot); o <= r; ++o)
    n[o] && (u = br(null, t, o, s), u && (n[o].$elm$ = u, i.insertBefore(u, ga(e))));
}, Pc = (s, e, t, n, o) => {
  for (; e <= t; ++e)
    (n = s[e]) && (o = n.$elm$, Vc(n), pr = !0, o["s-ol"] ? o["s-ol"].remove() : Bs(o, !0), o.remove());
}, Wh = (s, e, t, n) => {
  let o = 0, r = 0, i = 0, u = 0, p = e.length - 1, b = e[0], g = e[p], x = n.length - 1, k = n[0], T = n[x], me, Fe;
  for (; o <= p && r <= x; )
    if (b == null)
      b = e[++o];
    else if (g == null)
      g = e[--p];
    else if (k == null)
      k = n[++r];
    else if (T == null)
      T = n[--x];
    else if (tr(b, k))
      ko(b, k), b = e[++o], k = n[++r];
    else if (tr(g, T))
      ko(g, T), g = e[--p], T = n[--x];
    else if (tr(b, T))
      (b.$tag$ === "slot" || T.$tag$ === "slot") && Bs(b.$elm$.parentNode, !1), ko(b, T), s.insertBefore(b.$elm$, g.$elm$.nextSibling), b = e[++o], T = n[--x];
    else if (tr(g, k))
      (b.$tag$ === "slot" || T.$tag$ === "slot") && Bs(g.$elm$.parentNode, !1), ko(g, k), s.insertBefore(g.$elm$, b.$elm$), g = e[--p], k = n[++r];
    else {
      for (i = -1, u = o; u <= p; ++u)
        if (e[u] && e[u].$key$ !== null && e[u].$key$ === k.$key$) {
          i = u;
          break;
        }
      i >= 0 ? (Fe = e[i], Fe.$tag$ !== k.$tag$ ? me = br(e && e[r], t, i, s) : (ko(Fe, k), e[i] = void 0, me = Fe.$elm$), k = n[++r]) : (me = br(e && e[r], t, r, s), k = n[++r]), me && Fc(b.$elm$).insertBefore(me, ga(b.$elm$));
    }
  o > p ? Bc(s, n[x + 1] == null ? null : n[x + 1].$elm$, t, n, r, x) : r > x && Pc(e, o, p);
}, tr = (s, e) => s.$tag$ === e.$tag$ ? s.$tag$ === "slot" ? s.$name$ === e.$name$ : s.$key$ === e.$key$ : !1, ga = (s) => s && s["s-ol"] || s, Fc = (s) => (s["s-ol"] ? s["s-ol"] : s).parentNode, ko = (s, e) => {
  const t = e.$elm$ = s.$elm$, n = s.$children$, o = e.$children$, r = e.$tag$, i = e.$text$;
  let u;
  i === null ? (pt = r === "svg" ? !0 : r === "foreignObject" ? !1 : pt, r === "slot" || Rc(s, e, pt), n !== null && o !== null ? Wh(t, n, e, o) : o !== null ? (s.$text$ !== null && (t.textContent = ""), Bc(t, null, e, o, 0, o.length - 1)) : n !== null && Pc(n, 0, n.length - 1), pt && r === "svg" && (pt = !1)) : (u = t["s-cr"]) ? u.parentNode.textContent = i : s.$text$ !== i && (t.data = i);
}, Nc = (s) => {
  const e = s.childNodes;
  let t, n, o, r, i, u;
  for (n = 0, o = e.length; n < o; n++)
    if (t = e[n], t.nodeType === 1) {
      if (t["s-sr"]) {
        for (i = t["s-sn"], t.hidden = !1, r = 0; r < o; r++)
          if (u = e[r].nodeType, e[r]["s-hn"] !== t["s-hn"] || i !== "") {
            if (u === 1 && i === e[r].getAttribute("slot")) {
              t.hidden = !0;
              break;
            }
          } else if (u === 1 || u === 3 && e[r].textContent.trim() !== "") {
            t.hidden = !0;
            break;
          }
      }
      Nc(t);
    }
}, Rt = [], qc = (s) => {
  let e, t, n, o, r, i, u = 0;
  const p = s.childNodes, b = p.length;
  for (; u < b; u++) {
    if (e = p[u], e["s-sr"] && (t = e["s-cr"]) && t.parentNode)
      for (n = t.parentNode.childNodes, o = e["s-sn"], i = n.length - 1; i >= 0; i--)
        t = n[i], !t["s-cn"] && !t["s-nr"] && t["s-hn"] !== e["s-hn"] && (Bl(t, o) ? (r = Rt.find((g) => g.$nodeToRelocate$ === t), pr = !0, t["s-sn"] = t["s-sn"] || o, r ? r.$slotRefNode$ = e : Rt.push({
          $slotRefNode$: e,
          $nodeToRelocate$: t
        }), t["s-sr"] && Rt.map((g) => {
          Bl(g.$nodeToRelocate$, t["s-sn"]) && (r = Rt.find((x) => x.$nodeToRelocate$ === t), r && !g.$slotRefNode$ && (g.$slotRefNode$ = r.$slotRefNode$));
        })) : Rt.some((g) => g.$nodeToRelocate$ === t) || Rt.push({
          $nodeToRelocate$: t
        }));
    e.nodeType === 1 && qc(e);
  }
}, Bl = (s, e) => s.nodeType === 1 ? s.getAttribute("slot") === null && e === "" || s.getAttribute("slot") === e : s["s-sn"] === e ? !0 : e === "", Vc = (s) => {
  s.$attrs$ && s.$attrs$.ref && s.$attrs$.ref(null), s.$children$ && s.$children$.map(Vc);
}, Yh = (s, e) => {
  const t = s.$hostElement$, n = s.$cmpMeta$, o = s.$vnode$ || fr(null, null), r = Oh(e) ? e : D(null, null, e);
  Rr = t.tagName, n.$attrsToReflect$ && (r.$attrs$ = r.$attrs$ || {}, n.$attrsToReflect$.map(([i, u]) => r.$attrs$[u] = t[i])), r.$tag$ = null, r.$flags$ |= 4, s.$vnode$ = r, r.$elm$ = o.$elm$ = t.shadowRoot || t, wo = t["s-sc"], zc = t["s-cr"], Mc = (n.$flags$ & 1) !== 0, pr = !1, ko(o, r);
  {
    if (je.$flags$ |= 1, va) {
      qc(r.$elm$);
      let i, u, p, b, g, x, k = 0;
      for (; k < Rt.length; k++)
        i = Rt[k], u = i.$nodeToRelocate$, u["s-ol"] || (p = Bt.createTextNode(""), p["s-nr"] = u, u.parentNode.insertBefore(u["s-ol"] = p, u));
      for (k = 0; k < Rt.length; k++)
        if (i = Rt[k], u = i.$nodeToRelocate$, i.$slotRefNode$) {
          for (b = i.$slotRefNode$.parentNode, g = i.$slotRefNode$.nextSibling, p = u["s-ol"]; p = p.previousSibling; )
            if (x = p["s-nr"], x && x["s-sn"] === u["s-sn"] && b === x.parentNode && (x = x.nextSibling, !x || !x["s-nr"])) {
              g = x;
              break;
            }
          (!g && b !== u.parentNode || u.nextSibling !== g) && u !== g && (!u["s-hn"] && u["s-ol"] && (u["s-hn"] = u["s-ol"].parentNode.nodeName), b.insertBefore(u, g));
        } else
          u.nodeType === 1 && (u.hidden = !0);
    }
    pr && Nc(r.$elm$), je.$flags$ &= -2, Rt.length = 0;
  }
}, Gh = (s, e) => {
}, Hc = (s, e) => (s.$flags$ |= 16, Gh(s, s.$ancestorComponent$), gy(() => Kh(s, e))), Kh = (s, e) => {
  const t = s.$hostElement$, n = uo("scheduleUpdate", s.$cmpMeta$.$tagName$), o = t;
  let r;
  return e ? r = $o(o, "componentWillLoad") : r = $o(o, "componentWillUpdate"), r = Pl(r, () => $o(o, "componentWillRender")), n(), Pl(r, () => Zh(s, o, e));
}, Zh = async (s, e, t) => {
  const n = s.$hostElement$, o = uo("update", s.$cmpMeta$.$tagName$);
  n["s-rc"], t && Uh(s);
  const r = uo("render", s.$cmpMeta$.$tagName$);
  Qh(s, e, n), r(), o(), Xh(s);
}, Qh = (s, e, t) => {
  try {
    Dl = e, e = e.render && e.render(), s.$flags$ &= -17, s.$flags$ |= 2, (xo.hasRenderFn || xo.reflect) && (xo.vdomRender || xo.reflect) && (xo.hydrateServerSide || Yh(s, e));
  } catch (u) {
    js(u, s.$hostElement$);
  }
  return Dl = null, null;
}, Xh = (s) => {
  const e = s.$cmpMeta$.$tagName$, t = s.$hostElement$, n = uo("postUpdate", e), o = t;
  s.$ancestorComponent$, $o(o, "componentDidRender"), s.$flags$ & 64 ? ($o(o, "componentDidUpdate"), n()) : (s.$flags$ |= 64, $o(o, "componentDidLoad"), n());
}, $o = (s, e, t) => {
  if (s && s[e])
    try {
      return s[e](t);
    } catch (n) {
      js(n);
    }
}, Pl = (s, e) => s && s.then ? s.then(e) : e(), Jh = (s, e) => Br(s).$instanceValues$.get(e), ey = (s, e, t, n) => {
  const o = Br(s), r = s, i = o.$instanceValues$.get(e), u = o.$flags$, p = r;
  t = Fh(t, n.$members$[e][0]);
  const b = Number.isNaN(i) && Number.isNaN(t);
  if (t !== i && !b) {
    o.$instanceValues$.set(e, t);
    {
      if (n.$watchers$ && u & 128) {
        const x = n.$watchers$[e];
        x && x.map((k) => {
          try {
            p[k](t, i, e);
          } catch (T) {
            js(T, r);
          }
        });
      }
      if ((u & 18) === 2) {
        if (p.componentShouldUpdate && p.componentShouldUpdate(t, i, e) === !1)
          return;
        Hc(o, !1);
      }
    }
  }
}, ty = (s, e, t) => {
  if (e.$members$) {
    s.watchers && (e.$watchers$ = s.watchers);
    const n = Object.entries(e.$members$), o = s.prototype;
    n.map(([r, [i]]) => {
      (i & 31 || i & 32) && Object.defineProperty(o, r, {
        get() {
          return Jh(this, r);
        },
        set(u) {
          ey(this, r, u, e);
        },
        configurable: !0,
        enumerable: !0
      });
    });
    {
      const r = /* @__PURE__ */ new Map();
      o.attributeChangedCallback = function(i, u, p) {
        je.jmp(() => {
          const b = r.get(i);
          if (this.hasOwnProperty(b))
            p = this[b], delete this[b];
          else if (o.hasOwnProperty(b) && typeof this[b] == "number" && this[b] == p)
            return;
          this[b] = p === null && typeof this[b] == "boolean" ? !1 : p;
        });
      }, s.observedAttributes = n.filter(
        ([i, u]) => u[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, u]) => {
        const p = u[1] || i;
        return r.set(p, i), u[0] & 512 && e.$attrsToReflect$.push([i, p]), p;
      });
    }
  }
  return s;
}, ny = async (s, e, t, n, o) => {
  if ((e.$flags$ & 32) === 0 && (o = s.constructor, e.$flags$ |= 32, customElements.whenDefined(t.$tagName$).then(() => e.$flags$ |= 128), o.style)) {
    let i = o.style;
    typeof i != "string" && (i = i[e.$modeName$ = Ph(s)]);
    const u = Oc(t, e.$modeName$);
    if (!vr.has(u)) {
      const p = uo("registerStyles", t.$tagName$);
      Vh(u, i, !!(t.$flags$ & 1)), p();
    }
  }
  e.$ancestorComponent$, Hc(e, !0);
}, oy = (s) => {
}, sy = (s) => {
  if ((je.$flags$ & 1) === 0) {
    const e = Br(s), t = e.$cmpMeta$, n = uo("connectedCallback", t.$tagName$);
    e.$flags$ & 1 ? (Uc(s, e, t.$listeners$), oy(e.$lazyInstance$)) : (e.$flags$ |= 1, t.$flags$ & 12 && ry(s), t.$members$ && Object.entries(t.$members$).map(([o, [r]]) => {
      if (r & 31 && s.hasOwnProperty(o)) {
        const i = s[o];
        delete s[o], s[o] = i;
      }
    }), ny(s, e, t)), n();
  }
}, ry = (s) => {
  const e = s["s-cr"] = Bt.createComment("");
  e["s-cn"] = !0, s.insertBefore(e, s.firstChild);
}, iy = (s) => {
  if ((je.$flags$ & 1) === 0) {
    const e = Br(s);
    e.$rmListeners$ && (e.$rmListeners$.map((t) => t()), e.$rmListeners$ = void 0);
  }
}, ay = (s, e) => {
  const t = {
    $flags$: e[0],
    $tagName$: e[1]
  };
  t.$members$ = e[2], t.$listeners$ = e[3], t.$watchers$ = s.$watchers$, t.$attrsToReflect$ = [];
  const n = s.prototype.connectedCallback, o = s.prototype.disconnectedCallback;
  return Object.assign(s.prototype, {
    __registerHost() {
      uy(this, t);
    },
    connectedCallback() {
      sy(this), n && n.call(this);
    },
    disconnectedCallback() {
      iy(this), o && o.call(this);
    },
    __attachShadow() {
      this.attachShadow({
        mode: "open",
        delegatesFocus: !!(t.$flags$ & 16)
      });
    }
  }), s.is = t.$tagName$, ty(s, t);
}, Uc = (s, e, t, n) => {
  t && t.map(([o, r, i]) => {
    const u = cy(s, o), p = ly(e, i), b = dy(o);
    je.ael(u, r, p, b), (e.$rmListeners$ = e.$rmListeners$ || []).push(() => je.rel(u, r, p, b));
  });
}, ly = (s, e) => (t) => {
  try {
    xo.lazyLoad || s.$hostElement$[e](t);
  } catch (n) {
    js(n);
  }
}, cy = (s, e) => e & 4 ? Bt : e & 8 ? Pr : e & 16 ? Bt.body : s, dy = (s) => py ? {
  passive: (s & 1) !== 0,
  capture: (s & 2) !== 0
} : (s & 2) !== 0, jc = /* @__PURE__ */ new WeakMap(), Br = (s) => jc.get(s), uy = (s, e) => {
  const t = {
    $flags$: 0,
    $hostElement$: s,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return Uc(s, t, e.$listeners$), jc.set(s, t);
}, Fl = (s, e) => e in s, js = (s, e) => (0, console.error)(s, e), vr = /* @__PURE__ */ new Map(), hy = [], Pr = typeof window < "u" ? window : {}, Bt = Pr.document || { head: {} }, yy = Pr.HTMLElement || class {
}, je = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (s) => s(),
  raf: (s) => requestAnimationFrame(s),
  ael: (s, e, t, n) => s.addEventListener(e, t, n),
  rel: (s, e, t, n) => s.removeEventListener(e, t, n),
  ce: (s, e) => new CustomEvent(s, e)
}, py = /* @__PURE__ */ (() => {
  let s = !1;
  try {
    Bt.addEventListener("e", null, Object.defineProperty({}, "passive", {
      get() {
        s = !0;
      }
    }));
  } catch {
  }
  return s;
})(), fy = (s) => Promise.resolve(s), by = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Nl = [], Wc = [], vy = (s, e) => (t) => {
  s.push(t), ha || (ha = !0, e && je.$flags$ & 4 ? _y(ya) : je.raf(ya));
}, ql = (s) => {
  for (let e = 0; e < s.length; e++)
    try {
      s[e](performance.now());
    } catch (t) {
      js(t);
    }
  s.length = 0;
}, ya = () => {
  ql(Nl), ql(Wc), (ha = Nl.length > 0) && je.raf(ya);
}, _y = (s) => fy().then(s), gy = /* @__PURE__ */ vy(Wc, !0);
function Ts(s, e) {
  const t = new Date(s);
  return t.setDate(t.getDate() + e), t;
}
function Yc(s, e) {
  let t = s.getDay() - e;
  return t < 0 && (t = 7 + t), Is(s, t);
}
function my(s, e) {
  const t = Yc(s, e);
  return Ts(t, 6);
}
function xy(s, e, t) {
  const n = [], o = zs(s), r = o.getDay() === 0 ? 7 : o.getDay(), i = Co(s), u = i.getDay() === 0 ? 7 : i.getDay(), p = t === 1 ? 7 : t - 1, b = [], g = [];
  {
    let T = (7 - t + r) % 7, me = _r(o);
    for (; T > 0; )
      b.push(me), me = _r(me), T -= 1;
    b.reverse();
    let St = (7 - u + p) % 7, Se = Ms(i);
    for (; St > 0; )
      g.push(Se), Se = Ms(Se), St -= 1;
  }
  let x = o;
  for (; x.getMonth() === s.getMonth(); )
    n.push(x), x = Ms(x);
  return [...b, ...n, ...g];
}
function zs(s) {
  return Ie(/* @__PURE__ */ new Date(`${String(Kc(s)).padStart(4, "0")}-${String(Gc(s)).padStart(2, "0")}-01`));
}
function mt(s) {
  if (s instanceof Date)
    return `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, "0")}-${String(s.getDate()).padStart(2, "0")}`;
}
function Co(s) {
  const e = zs(s);
  return e.setMonth(e.getMonth() + 1), e.setDate(e.getDate() - 1), e;
}
function Gc(s) {
  return s.getMonth() + 1;
}
function wy(s) {
  return new Array(12).fill(void 0).map((e, t) => {
    const n = Ie(/* @__PURE__ */ new Date(`2006-${String(t + 1).padStart(2, "0")}-01`));
    return Intl.DateTimeFormat(s, {
      month: "long"
    }).format(n);
  });
}
function Ms(s) {
  return Ts(s, 1);
}
function Gi(s) {
  const e = new Date(s);
  return e.setDate(1), e.setMonth(e.getMonth() + 1), e;
}
function Vl(s) {
  const e = new Date(s);
  return e.setFullYear(e.getFullYear() + 1), e;
}
function _r(s) {
  return Is(s, 1);
}
function Ki(s) {
  const e = new Date(s);
  return e.setDate(1), e.setMonth(e.getMonth() - 1), e;
}
function Hl(s) {
  const e = new Date(s);
  return e.setFullYear(e.getFullYear() - 1), e;
}
function ky(s, e) {
  return new Array(7).fill(void 0).map((t, n) => (s + n) % 7 + 1).map((t) => {
    const n = Ie(/* @__PURE__ */ new Date(`2006-01-0${t}`));
    return [
      Intl.DateTimeFormat(e, {
        weekday: "short"
      }).format(n).slice(0, 3),
      Intl.DateTimeFormat(e, {
        weekday: "long"
      }).format(n)
    ];
  });
}
function Kc(s) {
  return s.getFullYear();
}
function Ul(s, e) {
  if (!s || !e || !e.from || !e.to)
    return !1;
  const t = e.from < e.to ? e.from : e.to, n = e.from < e.to ? e.to : e.from;
  return s >= t && s <= n;
}
function un(s, e) {
  return !s || !e ? !1 : s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth() && s.getDate() === e.getDate();
}
function Ie(s) {
  const e = new Date(s);
  return e.setMinutes(e.getMinutes() + e.getTimezoneOffset()), e;
}
function Is(s, e) {
  const t = new Date(s);
  return t.setDate(t.getDate() - e), t;
}
const Cy = ".visually-hidden.sc-wc-datepicker{position:absolute;overflow:hidden;width:1px;height:1px;white-space:nowrap;clip:rect(0 0 0 0);clip-path:inset(50%)}", Ey = {
  clearButton: "Clear value",
  dateDeselected: "deselected",
  dateSelected: "selected",
  datesSelected: "{count} dates selected",
  monthSelect: "Select month",
  nextMonthButton: "Next month",
  nextYearButton: "Next year",
  picker: "Choose date",
  previousMonthButton: "Previous month",
  previousYearButton: "Previous year",
  todayButton: "Show today",
  yearSelect: "Select year"
}, $y = /* @__PURE__ */ ay(class extends yy {
  constructor() {
    super(), this.__registerHost(), this.selectDate = Ml(this, "selectDate"), this.changeMonth = Ml(this, "changeMonth"), this.disabled = !1, this.disableDate = () => !1, this.elementClassName = "wc-datepicker", this.firstDayOfWeek = 0, this.goToRangeStartOnSelect = !0, this.labels = Ey, this.locale = navigator?.language || "en-US", this.maxSearchDays = 365, this.navigateWeeks = !1, this.showClearButton = !1, this.showMonthStepper = !0, this.showTodayButton = !1, this.showYearStepper = !1, this.startDate = mt(/* @__PURE__ */ new Date()), this.pendingClick = !1, this.init = () => {
      this.currentDate = this.startDate ? Ie(new Date(this.startDate)) : /* @__PURE__ */ new Date(), this.updateWeekdays(), this.handleMinDate(), this.handleMaxDate();
    }, this.getAvailableDate = (s, e) => {
      let t, n = !1;
      switch (e) {
        case "previousDay":
          t = _r(s);
          break;
        case "nextDay":
          t = Ms(s);
          break;
        case "previousSameWeekDay":
          t = Is(s, 7);
          break;
        case "nextSameWeekDay":
          t = Ts(s, 7);
          break;
        case "firstOfWeek":
          t = Yc(s, this.firstDayOfWeek);
          break;
        case "lastOfWeek":
          t = my(s, this.firstDayOfWeek);
          break;
        case "firstOfMonth":
          t = zs(s);
          break;
        case "lastOfMonth":
          t = Co(s);
          break;
        case "previousMonth":
          t = Ki(s);
          break;
        case "nextMonth":
          t = Gi(s);
          break;
        case "previousYear":
          t = Hl(s);
          break;
        case "nextYear":
          t = Vl(s);
          break;
      }
      for (; this.disableDate(t) && !n; ) {
        switch (e) {
          case "previousDay":
          case "lastOfWeek":
          case "lastOfMonth":
            t = _r(t);
            break;
          case "nextDay":
          case "firstOfWeek":
          case "firstOfMonth":
          case "previousMonth":
          case "nextMonth":
          case "previousYear":
          case "nextYear":
            t = Ms(t);
            break;
          case "previousSameWeekDay":
            t = Is(t, 7);
            break;
          case "nextSameWeekDay":
            t = Ts(t, 7);
            break;
        }
        switch (e) {
          case "firstOfMonth":
          case "lastOfMonth":
          case "previousYear":
          case "nextYear":
            n = t.getMonth() !== s.getMonth();
            break;
          case "previousMonth":
            n = t.getMonth() !== s.getMonth() - 1;
            break;
          case "nextMonth":
            n = t.getMonth() !== s.getMonth() + 1;
            break;
          default:
            n = !Ul(t, {
              from: Is(s, this.maxSearchDays),
              to: Ts(s, this.maxSearchDays)
            });
            break;
        }
      }
      return n ? s : t;
    }, this.nextMonth = () => {
      this.updateCurrentDate(Gi(this.currentDate));
    }, this.nextYear = () => {
      this.updateCurrentDate(Vl(this.currentDate));
    }, this.previousMonth = () => {
      this.updateCurrentDate(Ki(this.currentDate));
    }, this.previousYear = () => {
      this.updateCurrentDate(Hl(this.currentDate));
    }, this.showToday = () => {
      this.updateCurrentDate(/* @__PURE__ */ new Date());
    }, this.clear = () => {
      this.value = void 0, this.lastToggle = void 0, this.selectDate.emit(void 0);
    }, this.onClick = (s) => {
      if (this.disabled)
        return;
      this.pendingClick = !1;
      const e = s.target.closest("[data-date]");
      if (!e)
        return;
      const t = Ie(new Date(e.dataset.date));
      this.isDateDisabled(t) || (this.updateCurrentDate(t), this.onSelectDate(t));
    }, this.onMonthSelect = (s) => {
      const e = +s.target.value - 1, t = this.currentDate.getDate(), n = new Date(this.currentDate.getFullYear(), e, 1), o = Co(n).getDate(), r = Math.min(t, o), i = new Date(this.currentDate.getFullYear(), e, r);
      this.updateCurrentDate(this.clampDateToRange(i));
    }, this.onYearSelect = (s) => {
      let e = +s.target.value;
      const t = s.target;
      isNaN(e) ? (e = (/* @__PURE__ */ new Date()).getFullYear(), t.value = String(e)) : e < 0 ? (e = 0, t.value = String(e)) : e > 9999 && (e = 9999, t.value = String(e));
      const n = this.getMinDate(), o = this.getMaxDate(), r = n?.getFullYear(), i = o?.getFullYear(), b = Math.max(r ?? 0, Math.min(i ?? 9999, e));
      b !== e && (t.value = String(b)), e = b;
      const g = this.currentDate.getDate(), x = this.currentDate.getMonth(), k = /* @__PURE__ */ new Date();
      k.setFullYear(e, x, 1);
      const T = Co(k).getDate(), me = Math.min(g, T), Fe = /* @__PURE__ */ new Date();
      Fe.setFullYear(e, x, me), this.updateCurrentDate(this.clampDateToRange(Fe));
    }, this.onKeyDown = (s) => {
      this.disabled || (s.code === "ArrowLeft" ? (s.preventDefault(), this.updateCurrentDate(this.getAvailableDate(this.currentDate, "previousDay"), !0)) : s.code === "ArrowRight" ? (s.preventDefault(), this.updateCurrentDate(this.getAvailableDate(this.currentDate, "nextDay"), !0)) : s.code === "ArrowUp" ? (s.preventDefault(), this.updateCurrentDate(this.getAvailableDate(this.currentDate, "previousSameWeekDay"), !0)) : s.code === "ArrowDown" ? (s.preventDefault(), this.updateCurrentDate(this.getAvailableDate(this.currentDate, "nextSameWeekDay"), !0)) : s.code === "PageUp" ? (s.preventDefault(), s.shiftKey ? this.updateCurrentDate(this.getAvailableDate(this.currentDate, "previousYear"), !0) : this.updateCurrentDate(this.getAvailableDate(this.currentDate, "previousMonth"), !0)) : s.code === "PageDown" ? (s.preventDefault(), s.shiftKey ? this.updateCurrentDate(this.getAvailableDate(this.currentDate, "nextYear"), !0) : this.updateCurrentDate(this.getAvailableDate(this.currentDate, "nextMonth"), !0)) : s.code === "Home" ? (s.preventDefault(), this.updateCurrentDate(this.getAvailableDate(this.currentDate, this.navigateWeeks ? "firstOfWeek" : "firstOfMonth"), !0)) : s.code === "End" ? (s.preventDefault(), this.updateCurrentDate(this.getAvailableDate(this.currentDate, this.navigateWeeks ? "lastOfWeek" : "lastOfMonth"), !0)) : (s.code === "Space" || s.code === "Enter") && (s.preventDefault(), this.isDateDisabled(this.currentDate) || this.onSelectDate(this.currentDate)));
    }, this.onMouseEnter = (s) => {
      if (this.disabled)
        return;
      const e = Ie(new Date(s.target.closest("td").dataset.date));
      this.hoveredDate = e;
    }, this.onMouseLeave = () => {
      this.hoveredDate = void 0;
    }, this.onMouseDown = () => {
      this.pendingClick = !0;
    }, this.onFocus = (s) => {
      if (this.pendingClick)
        return;
      const e = Ie(new Date(s.target.dataset.date));
      un(e, this.currentDate) || this.updateCurrentDate(e);
    };
  }
  componentWillLoad() {
    this.init();
  }
  watchFirstDayOfWeek() {
    this.updateWeekdays();
  }
  watchLocale() {
    this.locale || (this.locale = navigator?.language || "en-US"), this.updateWeekdays();
  }
  watchRange() {
    this.value = void 0, this.lastToggle = void 0, this.selectDate.emit(void 0);
  }
  watchSelectionMode() {
    this.value = void 0, this.lastToggle = void 0, this.selectDate.emit(void 0);
  }
  watchStartDate() {
    this.currentDate = this.startDate ? Ie(new Date(this.startDate)) : /* @__PURE__ */ new Date();
  }
  watchValue() {
    this.value && (Array.isArray(this.value) && this.value.length === 0 || (Array.isArray(this.value) ? this.currentDate = this.mode === "multiple" ? this.value[this.value.length - 1] : this.value.length > 1 && !this.goToRangeStartOnSelect ? this.value[1] : this.value[0] : this.value instanceof Date && (this.currentDate = this.value)));
  }
  handleMinDate() {
    this.minDate && this.currentDate < Ie(new Date(this.minDate)) && (this.currentDate = Ie(new Date(this.minDate)));
  }
  handleMaxDate() {
    this.maxDate && this.currentDate > Ie(new Date(this.maxDate)) && (this.currentDate = Ie(new Date(this.maxDate)));
  }
  componentDidRender() {
    this.moveFocusAfterMonthChanged && (this.focusDate(this.currentDate), this.moveFocusAfterMonthChanged = !1);
  }
  updateWeekdays() {
    this.weekdays = ky(this.firstDayOfWeek === 0 ? 7 : this.firstDayOfWeek, this.locale);
  }
  getClassName(s) {
    return s ? `${this.elementClassName}__${s}` : this.elementClassName;
  }
  getCalendarRows() {
    const s = xy(this.currentDate, !0, this.firstDayOfWeek === 0 ? 7 : this.firstDayOfWeek), e = [];
    for (let t = 0; t < s.length; t += 7) {
      const n = s.slice(t, t + 7);
      e.push(n);
    }
    return e;
  }
  getTitle() {
    if (this.value) {
      if (this.mode === "range" && Array.isArray(this.value)) {
        const s = Intl.DateTimeFormat(this.locale, {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(this.value[0]), e = this.value[1] ? Intl.DateTimeFormat(this.locale, {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(this.value[1]) : void 0;
        return e ? `${s} - ${e}` : s;
      } else if (this.mode === "single" && this.value instanceof Date)
        return Intl.DateTimeFormat(this.locale, {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(this.value);
    }
  }
  getLiveRegionText() {
    if (this.mode === "multiple") {
      if (this.lastToggle) {
        const e = Intl.DateTimeFormat(this.locale, {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(this.lastToggle.date), t = this.lastToggle.action === "selected" ? this.labels.dateSelected : this.labels.dateDeselected, n = Array.isArray(this.value) ? this.value.length : 0, o = this.labels.datesSelected.replace(/\{count\}/g, String(n));
        return `${e} ${t}. ${o}`;
      }
      const s = Array.isArray(this.value) ? this.value.length : 0;
      if (s > 0)
        return this.labels.datesSelected.replace(/\{count\}/g, String(s));
    } else
      return this.getTitle();
  }
  getGridTitle() {
    return Intl.DateTimeFormat(this.locale, {
      month: "long",
      year: "numeric"
    }).format(this.currentDate);
  }
  focusDate(s) {
    var e;
    (e = this.el.querySelector(`[data-date="${mt(s)}"]`)) === null || e === void 0 || e.focus();
  }
  updateCurrentDate(s, e) {
    const t = s.getMonth(), n = s.getFullYear();
    if (n > 9999 || n < 0)
      return;
    (t !== this.currentDate.getMonth() || n !== this.currentDate.getFullYear()) && (this.changeMonth.emit({
      month: Gc(s),
      year: Kc(s),
      day: s.getDate()
    }), e && (this.moveFocusAfterMonthChanged = !0)), this.currentDate = s, e && this.focusDate(this.currentDate);
  }
  onSelectDate(s) {
    var e;
    if (!this.isDateDisabled(s))
      if (this.mode === "range") {
        const t = Array.isArray(this.value) ? this.value : [], n = t[0] === void 0 || t.length === 2 ? [s] : [t[0], s];
        n.length === 2 && n[0] > n[1] && n.reverse();
        const o = n[1] === void 0 ? [mt(n[0])] : [mt(n[0]), mt(n[1])];
        this.value = n, this.selectDate.emit(o);
      } else if (this.mode === "multiple") {
        const t = mt(s), n = Array.isArray(this.value) ? [...this.value] : [], o = n.findIndex((r) => mt(r) === t);
        o >= 0 ? (n.splice(o, 1), this.lastToggle = { action: "deselected", date: s }) : (n.push(s), this.lastToggle = { action: "selected", date: s }), n.sort((r, i) => r.getTime() - i.getTime()), this.value = n, this.selectDate.emit(n.map((r) => mt(r)));
      } else {
        if (this.value instanceof Date && ((e = this.value) === null || e === void 0 ? void 0 : e.getTime()) === s.getTime())
          return;
        this.value = s, this.selectDate.emit(mt(s));
      }
  }
  get isPreviousMonthDisabled() {
    if (!this.minDate)
      return !1;
    const s = Ki(this.currentDate), e = Ie(new Date(this.minDate));
    return Co(s) < e;
  }
  get isNextMonthDisabled() {
    if (!this.maxDate)
      return !1;
    const s = Gi(this.currentDate), e = Ie(new Date(this.maxDate));
    return zs(s) > e;
  }
  getMinDate() {
    if (this.minDate)
      return Ie(new Date(this.minDate));
  }
  getMaxDate() {
    if (this.maxDate)
      return Ie(new Date(this.maxDate));
  }
  isMonthOutOfRange(s, e) {
    const t = new Date(s, e, 1), n = zs(t), o = Co(t), r = this.getMinDate(), i = this.getMaxDate();
    return !!(r && o < r || i && n > i);
  }
  clampDateToRange(s) {
    const e = this.getMinDate(), t = this.getMaxDate();
    return e && s < e ? e : t && s > t ? t : s;
  }
  get mode() {
    return this.selectionMode !== void 0 ? this.selectionMode : this.range ? "range" : "single";
  }
  isDateDisabled(s) {
    if (this.disableDate(s))
      return !0;
    const e = this.minDate && s < Ie(new Date(this.minDate)), t = this.maxDate && s > Ie(new Date(this.maxDate));
    return !!(e || t);
  }
  render() {
    var s, e, t, n;
    const o = this.showTodayButton || this.showClearButton, r = this.mode === "multiple" && Array.isArray(this.value) ? new Set(this.value.map((i) => mt(i))) : null;
    return D(Ic, null, D("div", { "aria-disabled": String(this.disabled), "aria-label": this.labels.picker, class: {
      [this.getClassName()]: !0,
      [`${this.getClassName()}--disabled`]: this.disabled
    }, role: "group" }, D("div", { class: this.getClassName("header") }, D("span", { "aria-atomic": "true", "aria-live": "polite", class: "visually-hidden" }, this.getLiveRegionText()), this.showYearStepper && D("button", { "aria-label": this.labels.previousYearButton, class: this.getClassName("previous-year-button"), disabled: this.disabled, innerHTML: this.previousYearButtonContent || void 0, onClick: this.previousYear, type: "button" }, D("slot", { name: "button-year-prev" }, D("svg", { fill: "none", height: "24", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "2", stroke: "currentColor", viewBox: "0 0 24 24", width: "24" }, D("polyline", { points: "11 17 6 12 11 7" }), D("polyline", { points: "18 17 13 12 18 7" })))), this.showMonthStepper && D("button", { "aria-label": this.labels.previousMonthButton, class: {
      [this.getClassName("previous-month-button")]: !0,
      [this.getClassName("next-month-button--disabled")]: this.isPreviousMonthDisabled
    }, disabled: this.disabled || this.isPreviousMonthDisabled, innerHTML: this.previousMonthButtonContent || void 0, onClick: this.previousMonth, type: "button" }, D("slot", { name: "button-month-prev" }, D("svg", { fill: "none", height: "24", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "2", stroke: "currentColor", viewBox: "0 0 24 24", width: "24" }, D("polyline", { points: "15 18 9 12 15 6" })))), D("span", { class: this.getClassName("current-month") }, D("select", { title: this.labels.monthSelect, "aria-label": this.labels.monthSelect, class: this.getClassName("month-select"), disabled: this.disabled, onChange: this.onMonthSelect }, wy(this.locale).map((i, u) => D("option", { key: i, disabled: this.isMonthOutOfRange(this.currentDate.getFullYear(), u), selected: this.currentDate.getMonth() === u, value: u + 1 }, i))), D("input", { title: this.labels.yearSelect, "aria-label": this.labels.yearSelect, class: this.getClassName("year-select"), disabled: this.disabled, max: (e = (s = this.getMaxDate()) === null || s === void 0 ? void 0 : s.getFullYear()) !== null && e !== void 0 ? e : 9999, maxLength: 4, min: (n = (t = this.getMinDate()) === null || t === void 0 ? void 0 : t.getFullYear()) !== null && n !== void 0 ? n : 1, onChange: this.onYearSelect, type: "number", value: this.currentDate.getFullYear() })), this.showMonthStepper && D("button", { "aria-label": this.labels.nextMonthButton, class: {
      [this.getClassName("next-month-button")]: !0,
      [this.getClassName("next-month-button--disabled")]: this.isNextMonthDisabled
    }, disabled: this.disabled || this.isNextMonthDisabled, innerHTML: this.nextMonthButtonContent || void 0, onClick: this.nextMonth, type: "button" }, D("slot", { name: "button-month-next" }, D("svg", { fill: "none", height: "24", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "2", stroke: "currentColor", viewBox: "0 0 24 24", width: "24" }, D("polyline", { points: "9 18 15 12 9 6" })))), this.showYearStepper && D("button", { "aria-label": this.labels.nextYearButton, class: this.getClassName("next-year-button"), disabled: this.disabled, innerHTML: this.nextYearButtonContent || void 0, onClick: this.nextYear, type: "button" }, D("slot", { name: "button-year-next" }, D("svg", { fill: "none", height: "24", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "2", stroke: "currentColor", viewBox: "0 0 24 24", width: "24" }, D("polyline", { points: "13 17 18 12 13 7" }), D("polyline", { points: "6 17 11 12 6 7" }))))), D("div", { class: this.getClassName("body") }, D("table", { class: this.getClassName("calendar"), onKeyDown: this.onKeyDown, role: "grid", "aria-label": this.getGridTitle(), "aria-multiselectable": this.mode === "range" || this.mode === "multiple" ? "true" : "false" }, D("thead", { class: this.getClassName("calendar-header") }, D("tr", { class: this.getClassName("weekday-row") }, this.weekdays.map((i) => D("th", { "aria-label": i[1], abbr: i[1], class: this.getClassName("weekday"), key: i[0], scope: "col" }, D("span", null, i[0]))))), D("tbody", null, this.getCalendarRows().map((i) => {
      const u = `row-${i[0].getMonth()}-${i[0].getDate()}`;
      return D("tr", { class: this.getClassName("calendar-row"), key: u }, i.map((p) => {
        var b, g, x, k, T;
        const me = un(p, this.currentDate), Fe = p.getMonth() !== this.currentDate.getMonth(), St = r ? r.has(mt(p)) : Array.isArray(this.value) ? this.mode === "range" && (un(p, this.value[0]) || un(p, this.value[1])) : un(p, this.value), Se = this.mode === "range" ? Ul(p, {
          from: (b = this.value) === null || b === void 0 ? void 0 : b[0],
          to: ((g = this.value) === null || g === void 0 ? void 0 : g[1]) || this.hoveredDate || this.currentDate
        }) : !1, ce = this.mode === "range" && (!((x = this.value) === null || x === void 0) && x[0]) ? [
          (k = this.value) === null || k === void 0 ? void 0 : k[0],
          ((T = this.value) === null || T === void 0 ? void 0 : T[1]) || this.hoveredDate
        ].sort((Fn, At) => Fn - At) : [], Kt = this.mode === "range" && un(ce[0], p), Zt = this.mode === "range" && un(ce[1], p), Ze = un(p, /* @__PURE__ */ new Date()), Ne = this.isDateDisabled(p), Pn = `cell-${p.getMonth()}-${p.getDate()}`, O = {
          [this.getClassName("date")]: !0,
          [this.getClassName("date--current")]: me,
          [this.getClassName("date--disabled")]: Ne,
          [this.getClassName("date--overflowing")]: Fe,
          [this.getClassName("date--today")]: Ze,
          [this.getClassName("date--selected")]: St,
          [this.getClassName("date--in-range")]: Se,
          [this.getClassName("date--start")]: Kt,
          [this.getClassName("date--end")]: Zt
        }, he = St ? "strong" : Ze ? "em" : "span";
        return D("td", { "aria-disabled": String(Ne), "aria-selected": St ? "true" : void 0, "aria-current": Ze ? "date" : St ? "true" : void 0, class: O, "data-date": mt(p), key: Pn, onClick: this.onClick, onMouseDown: this.onMouseDown, onMouseEnter: this.onMouseEnter, onMouseLeave: this.onMouseLeave, onFocus: this.onFocus, role: "gridcell", tabIndex: un(p, this.currentDate) && !this.disabled ? 0 : -1 }, D(he, { "aria-hidden": "true" }, p.getDate()), D("span", { class: "visually-hidden" }, Intl.DateTimeFormat(this.locale, {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(p)));
      }));
    })))), o && D("div", { class: this.getClassName("footer") }, this.showTodayButton && D("button", { class: this.getClassName("today-button"), disabled: this.disabled, onClick: this.showToday, type: "button" }, D("slot", { name: "button-today" }, this.labels.todayButton)), this.showClearButton && D("button", { class: this.getClassName("clear-button"), disabled: this.disabled, onClick: this.clear, type: "button" }, D("slot", { name: "button-clear" }, this.labels.clearButton)))));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return {
      firstDayOfWeek: ["watchFirstDayOfWeek"],
      locale: ["watchLocale"],
      range: ["watchRange"],
      selectionMode: ["watchSelectionMode"],
      startDate: ["watchStartDate"],
      value: ["watchValue"],
      minDate: ["handleMinDate"],
      maxDate: ["handleMaxDate"]
    };
  }
  static get style() {
    return Cy;
  }
}, [6, "wc-datepicker", {
  disabled: [4],
  disableDate: [16],
  elementClassName: [1, "element-class-name"],
  firstDayOfWeek: [2, "first-day-of-week"],
  goToRangeStartOnSelect: [4, "go-to-range-start-on-select"],
  range: [4],
  selectionMode: [1, "selection-mode"],
  labels: [16],
  locale: [1],
  maxDate: [1, "max-date"],
  maxSearchDays: [2, "max-search-days"],
  minDate: [1, "min-date"],
  navigateWeeks: [4, "navigate-weeks"],
  nextMonthButtonContent: [1, "next-month-button-content"],
  nextYearButtonContent: [1, "next-year-button-content"],
  previousMonthButtonContent: [1, "previous-month-button-content"],
  previousYearButtonContent: [1, "previous-year-button-content"],
  showClearButton: [4, "show-clear-button"],
  showMonthStepper: [4, "show-month-stepper"],
  showTodayButton: [4, "show-today-button"],
  showYearStepper: [4, "show-year-stepper"],
  startDate: [1, "start-date"],
  value: [1040],
  currentDate: [32],
  hoveredDate: [32],
  lastToggle: [32],
  weekdays: [32]
}]), Sy = $y;
var Ay = Object.defineProperty, ge = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Ay(e, t, o), o;
};
customElements.get("wc-datepicker") || customElements.define("wc-datepicker", Sy);
var lo;
const re = (lo = class extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.width = "full", this.hideTodayButton = !1, this.hideClearButton = !1, this.disabled = !1, this.required = !1, this.optional = !1, this.form = null, this.tooltip = "", this.type = "date", this.label = "", this.description = "", this.startDate = "", this.minDate = "", this.maxDate = "", this.inverted = !1, this.errorMessage = "", this.value = void 0, this.datepickerIsOpen = !1, this.DATEPICKER_GAP = 4, this._hasUserInteracted = !1, this._dirtySinceCommit = !1, this._onKeydownEsc = (e) => {
      e.key !== "Escape" || e.code !== "Escape" || this.datepickerIsOpen && (e.preventDefault(), e.stopPropagation(), this._closeCalendar(), this._focusInput());
    }, this._handleScrollReposition = () => {
      this.datepickerIsOpen && this._positionDatepicker();
    };
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("invalid", this._handleInvalid), this.addEventListener("focusin", this._handleFocus), this.addEventListener("focusout", this._handleBlur), this.addEventListener("keydown", this._onKeydownEsc);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._stopDatepickerPositioning(), this.removeEventListener("invalid", this._handleInvalid), this.removeEventListener("focusin", this._handleFocus), this.removeEventListener("focusout", this._handleBlur), this.removeEventListener("keydown", this._onKeydownEsc);
  }
  async firstUpdated() {
    this._setValue(this.value), !(this._shouldUseNativeDatepicker() || !await this._whenWcDatepickerReady()) && (setTimeout(() => this._replaceButtonSVG(), 0), setTimeout(() => this._addMonthDropdownIcon(), 0), setTimeout(() => this._handleDateChange(), 0), setTimeout(() => this._onDocumentClick(), 0));
  }
  // Normalize `value` and derive the required message before rendering, not
  // after, so the writes _setValue()/_manageRequire() make in updated() are
  // no-ops and Lit doesn't schedule a second update
  // (see lit.dev/msg/change-in-update).
  willUpdate(e) {
    super.willUpdate(e), e.has("value") && (this.value ? typeof this.value == "string" && (this.value = this._parseLocalDate(this.value)) : this.value = void 0), (!this.hasUpdated || e.has("value") || e.has("required")) && (this.internalValidationMessage = this.required && !this.value ? "This field is required." : "");
  }
  updated(e) {
    if (super.updated(e), e.has("value")) {
      const t = e.get("value"), n = this.value;
      !n && t !== n ? (this.setFormValue(""), this._manageRequire()) : n && this._setValue(n);
    }
    e.has("required") && !e.has("value") && this._manageRequire();
  }
  async _whenWcDatepickerReady() {
    await customElements.whenDefined("wc-datepicker");
    const e = this.shadowRoot?.querySelector(
      "wc-datepicker"
    );
    return e ? ("updateComplete" in e && await e.updateComplete, await new Promise((t) => requestAnimationFrame(t)), e) : null;
  }
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  /**
   * Form helper methods:
   * - _setValue: set internal value and trigger validation
   * - _manageRequire: handle required state
   * - _validate: actively validate and show errors
   * - checkValidity: passive boolean check without UI
   * - _setValidityMessage: sync validation message with UI and internals
   * - _handleInvalid: handle form invalid event and focus first invalid field
   */
  _setValue(e) {
    if (!e) {
      this.value = void 0, this.setFormValue(""), this._manageRequire();
      return;
    }
    const t = e instanceof Date ? e : this._parseLocalDate(e), n = [
      t.getFullYear(),
      String(t.getMonth() + 1).padStart(2, "0"),
      String(t.getDate()).padStart(2, "0")
    ].join("-");
    this.value = t, this.setFormValue(n);
    const o = this.shadowRoot?.querySelector("input");
    o && (o.value = n);
    const r = this.shadowRoot?.querySelector("wc-datepicker");
    r && (r.value = t), this._manageRequire();
  }
  // Called to internally set the initial internalElement required flag.
  _manageRequire() {
    const e = this.shadowRoot?.querySelector("input");
    if (!e) return;
    this.required && !this.value ? (this.internalValidationMessage = "This field is required.", this.setValidityFromState(
      { valueMissing: !0 },
      this.resolvedErrorMessage(),
      e
    )) : (this.internalValidationMessage = "", this.clearValidity());
  }
  /**
   * Actively validates the component:
   * - Updates internal validity state
   * - Updates UI (e.g. showError)
   * - Called on blur/change or form submission
   */
  _validate() {
    const e = this.shadowRoot?.querySelector("input");
    if (!e) return;
    this._manageRequire();
    let t = "";
    e.validity.valueMissing ? t = "This field is required." : t = e.validationMessage, this._setValidityMessage(t);
  }
  /**
   * Passive check of validity:
   * - Returns true/false
   * - Does NOT update UI or show errors
   * - Used in form submission checks
   */
  checkValidity() {
    const e = this.shadowRoot?.querySelector("input");
    return e ? e.checkValidity() : !0;
  }
  // Sets custom validity message
  _setValidityMessage(e = "") {
    const t = this.shadowRoot?.querySelector("input");
    t && (this.internalValidationMessage = e, e ? (this.setComponentError(!0), this.setValidityFromState(
      { customError: !0 },
      this.resolvedErrorMessage(),
      t
    )) : (this.setComponentError(!1), this.clearValidity()));
  }
  // Handles native 'invalid' events
  _handleInvalid(e) {
    e.preventDefault(), this._hasUserInteracted = !0, this._validate();
    const t = this.shadowRoot?.querySelector("input");
    if (t) {
      const n = this.internals?.form;
      n ? Array.from(n.elements).find(
        (i) => typeof i.checkValidity == "function" && !i.checkValidity()
      ) === this && t.focus() : t.focus();
    }
  }
  formResetCallback() {
    this.value = void 0, this.setFormValue("");
    const e = this.shadowRoot?.querySelector("input");
    e && (e.value = ""), this._dirtySinceCommit = !1, this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this.requestUpdate();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  /**
   * Replaces the default wc-datepicker month navigation buttons
   * with NYS icon components for previous and next month.
   */
  _replaceButtonSVG() {
    const e = this.shadowRoot?.querySelector("wc-datepicker");
    if (!e) return;
    const t = e.querySelector(
      ".wc-datepicker__next-month-button"
    ), n = e.querySelector(
      ".wc-datepicker__previous-month-button"
    );
    !t || !n || (n.innerHTML = `
    <nys-icon name="arrow_back" size="18"></nys-icon>
  `, t.innerHTML = `
    <nys-icon name="arrow_forward" size="18"></nys-icon>
  `);
  }
  _addMonthDropdownIcon() {
    const e = this.shadowRoot?.querySelector("wc-datepicker");
    if (!e) return;
    const t = e.querySelector(
      ".wc-datepicker__month-select"
    );
    if (t && !t.parentElement?.classList.contains("month-wrapper")) {
      const n = document.createElement("span");
      n.className = "month-wrapper", t.parentNode?.insertBefore(n, t), n.appendChild(t);
      const o = document.createElement("nys-icon");
      o.setAttribute("name", "chevron_down"), o.setAttribute("id", "wc-month-dropdown-icon"), o.setAttribute("size", "20"), n.appendChild(o);
    }
  }
  // Creates a Date at local midnight to avoid UTC timezone shifting
  _parseLocalDate(e) {
    const [t, n, o] = e.split("-").map(Number);
    return new Date(t, n - 1, o);
  }
  _setTodayDate() {
    const e = /* @__PURE__ */ new Date();
    e.setHours(0, 0, 0, 0), this._setValue(e);
  }
  async _setFocusOnTodayDate(e = !1) {
    if (this.minDate) {
      const i = /* @__PURE__ */ new Date();
      i.setHours(0, 0, 0, 0);
      const u = this._parseLocalDate(this.minDate);
      if (i < u) return;
    }
    const t = /* @__PURE__ */ new Date();
    t.setHours(0, 0, 0, 0);
    const n = [
      t.getFullYear(),
      String(t.getMonth() + 1).padStart(2, "0"),
      String(t.getDate()).padStart(2, "0")
    ].join("-"), o = this.shadowRoot?.querySelector("wc-datepicker");
    if (!o) return;
    const r = o.querySelector(
      `td[data-date="${n}"]`
    );
    r && (e || r.focus());
  }
  _isOutOfRange(e) {
    if (this.minDate) {
      const t = this._parseLocalDate(this.minDate);
      if (e < t) return !0;
    }
    if (this.maxDate) {
      const t = this._parseLocalDate(this.maxDate);
      if (e > t) return !0;
    }
    return !1;
  }
  // The current value normalized to a YYYY-MM-DD string (local time, no UTC
  // shift). Empty string when no date is set. This is the shape nys-change
  // always carries, regardless of whether `value` holds a Date or a string.
  _valueAsString() {
    return this.value ? typeof this.value == "string" ? this.value : [
      this.value.getFullYear(),
      String(this.value.getMonth() + 1).padStart(2, "0"),
      String(this.value.getDate()).padStart(2, "0")
    ].join("-") : "";
  }
  _dispatchInputEvent() {
    J(this, "nys-input", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  // Commit the current value: fires nys-change and clears the dirty flag so
  // a later blur doesn't re-commit the same selection.
  _dispatchChangeEvent() {
    this._dirtySinceCommit = !1, J(this, "nys-change", {
      id: this.id,
      name: this.name,
      value: this._valueAsString()
    });
  }
  _closeCalendar() {
    this.shadowRoot?.querySelector("wc-datepicker")?.classList.remove("active"), this.datepickerIsOpen = !1, this._stopDatepickerPositioning(), this.removeEventListener("keydown", this._handleFocusTrap);
  }
  // We need to return focus to input after the calendar closes
  _focusInput() {
    this.shadowRoot?.querySelector("input")?.focus();
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _handleInputKeydown(e) {
    this.disabled || this._shouldUseNativeDatepicker() || ((e.key == " " || e.code == "Space") && (e.preventDefault(), this._openDatepicker()), (e.key === "Escape" || e.code === "Escape") && (e.preventDefault(), this._closeCalendar()), (e.key === "Enter" || e.code === "Enter") && this.datepickerIsOpen && this._closeCalendar());
  }
  // Fires nys-focus only when focus enters the component from outside;
  // internal focus moves (input <-> calendar popup) don't re-fire it.
  _handleFocus(e) {
    const t = e.relatedTarget;
    t && (this.contains(t) || this.shadowRoot?.contains(t)) || ue(this, "focus");
  }
  _handleBlur(e) {
    const t = e.relatedTarget;
    t && (this.contains(t) || this.shadowRoot?.contains(t)) || this.datepickerIsOpen && !t || (this._hasUserInteracted || (this._hasUserInteracted = !0), this._closeCalendar(), this._validate(), this._dirtySinceCommit && this._dispatchChangeEvent(), ue(this, "blur"), this.removeEventListener("keydown", this._handleFocusTrap));
  }
  // For when users click outside of the datepicker, we remove the calendar popup
  _onDocumentClick() {
    if (this._shouldUseNativeDatepicker()) return;
    const e = (t) => {
      const n = t.composedPath(), o = this.shadowRoot?.querySelector(
        ".nys-datepicker--input-container"
      ), r = this.shadowRoot?.querySelector(
        ".wc-datepicker--container"
      ), i = this.shadowRoot?.querySelector("wc-datepicker");
      o && n.includes(o) || r && n.includes(r) || i && n.includes(i) || i?.classList.remove("active");
    };
    document.addEventListener("click", e);
  }
  _toggleDatepicker() {
    if (this.disabled) return;
    if (this._shouldUseNativeDatepicker()) {
      const n = this.shadowRoot?.querySelector(
        "input"
      );
      n && n.focus();
      return;
    }
    const t = this.shadowRoot?.querySelector("wc-datepicker")?.classList.toggle("active");
    this.datepickerIsOpen = !!t, t ? (this.value || this._setFocusOnTodayDate(), this._startDatepickerPositioning(), this.addEventListener("keydown", this._handleFocusTrap)) : (this._stopDatepickerPositioning(), this.removeEventListener("keydown", this._handleFocusTrap));
  }
  _openDatepicker() {
    if (this.disabled || this._shouldUseNativeDatepicker()) return;
    const e = this.shadowRoot?.querySelector("wc-datepicker");
    e && (this.value || this._setFocusOnTodayDate(!0), e?.classList.add("active"), this.datepickerIsOpen = !0, this._startDatepickerPositioning(), this.addEventListener("keydown", this._handleFocusTrap));
  }
  _handleDateChange() {
    const e = this.shadowRoot?.querySelector("wc-datepicker");
    e && (e.addEventListener("selectDate", (t) => {
      const n = t.detail, o = this._parseLocalDate(n);
      if (this._isOutOfRange(o)) {
        e.classList.add("active");
        return;
      }
      this._setValue(o), this._validate(), this._dispatchInputEvent(), this._dispatchChangeEvent(), this._closeCalendar();
    }), e.addEventListener("click", (t) => {
      const n = t.target?.closest(
        "td[data-date]"
      );
      if (!n) return;
      const o = n.getAttribute("data-date");
      if (!o) return;
      const r = this._parseLocalDate(o);
      this._isOutOfRange(r) || this._closeCalendar();
    }));
  }
  _handleTodayClick() {
    if (this.disabled) return;
    const e = /* @__PURE__ */ new Date();
    e.setHours(0, 0, 0, 0), !this._isOutOfRange(e) && (this._setTodayDate(), this._hasUserInteracted = !0, this._validate(), this._dispatchInputEvent(), this._dispatchChangeEvent(), this._closeCalendar());
  }
  _handleClearClick() {
    if (this.disabled) return;
    this.value = void 0, this.setFormValue("");
    const e = this.shadowRoot?.querySelector("input");
    e && (e.value = ""), this._hasUserInteracted = !0, this._validate(), this._dispatchInputEvent(), this._dispatchChangeEvent();
  }
  _handleInputChange(e) {
    const t = e.target;
    if (!t) return;
    const n = this._getValidDateFromInput(t.value);
    if (!n) {
      t.value || (this.value !== void 0 && (this._dirtySinceCommit = !0), this.value = void 0, this.setFormValue(""), this._hasUserInteracted && this._validate());
      return;
    }
    t.value !== this._valueAsString() && (this._dirtySinceCommit = !0), this._setValue(n), this._hasUserInteracted && this._validate(), this._dispatchInputEvent();
  }
  _getValidDateFromInput(e) {
    const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
    return !n || Number(n[1]) < 1e3 ? null : this._parseLocalDate(e);
  }
  _handleFocusTrap(e) {
    if (!this.datepickerIsOpen || e.key !== "Tab") return;
    const t = [
      "button:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "[tabindex]:not([tabindex='-1'])"
    ], n = [], o = this.shadowRoot?.querySelector(
      ".nys-datepicker--input"
    );
    o && !o.disabled && n.push(o);
    const r = this.shadowRoot?.querySelector(
      "#calendar-button"
    );
    r && !r.disabled && n.push(r);
    const i = this.shadowRoot?.querySelector(
      ".wc-datepicker--container"
    );
    if (i && (i.querySelectorAll("nys-button").forEach((g) => {
      n.push(g);
    }), n.push(
      ...Array.from(
        i.querySelectorAll(t.join(","))
      ).filter((g) => g.offsetParent !== null)
    )), n.length === 0) return;
    const u = n[0], p = n[n.length - 1], b = this.shadowRoot?.activeElement;
    e.shiftKey ? b === u && (e.preventDefault(), p.focus()) : b === p && (e.preventDefault(), u.focus());
  }
  _isSafari() {
    const e = navigator.userAgent;
    return /Safari/.test(e) && !/Chrome|Chromium|Edg/.test(e);
  }
  /**
   * Determines whether the current device uses a coarse pointer.
   * A coarse pointer usually means touch-based input where precise pointing
   * is not expected, such as fingers on phones and most tablets.
   *
   * Note: This is not a guarantee of a mobile device.
   * Some non-mobile devices may also report a coarse pointer,
   * and some mobile devices may not.
   *
   * @returns `true` if the device reports a coarse pointer, otherwise `false`.
   */
  _isMobile() {
    return window.matchMedia("(pointer: coarse)").matches;
  }
  _shouldUseNativeDatepicker() {
    return this._isSafari() || this._isMobile();
  }
  /**
   * Auto-Positioning
   * --------------------------------------------------------------------------
   * Opens the calendar below the input by default. If there isn't enough
   * room below (and there's more room above), it opens above instead.
   */
  _positionDatepicker() {
    const e = this.shadowRoot?.querySelector("wc-datepicker"), t = this.shadowRoot?.querySelector(
      ".nys-datepicker--input-container"
    ), n = this.shadowRoot?.querySelector(
      ".nys-datepicker--container"
    );
    if (!e || !t || !n) return;
    e.classList.remove("position-top"), e.style.top = "";
    const o = e?.getBoundingClientRect();
    if (window.innerHeight - o?.bottom < this.DATEPICKER_GAP) {
      const i = t.getBoundingClientRect(), u = n.getBoundingClientRect(), p = i.top - u.top - o.height - this.DATEPICKER_GAP;
      e.style.top = `${p}px`, e.classList.add("position-top");
    }
  }
  _startDatepickerPositioning() {
    this._positionDatepicker(), window.addEventListener("scroll", this._handleScrollReposition, !0);
  }
  _stopDatepickerPositioning() {
    window.removeEventListener("scroll", this._handleScrollReposition, !0);
  }
  render() {
    const e = this._shouldUseNativeDatepicker();
    return y` <div class="nys-datepicker--container">
        <nys-label
          id="${this.id}--label"
          label=${this.label}
          description=${this.description}
          flag=${this.required ? "required" : this.optional ? "optional" : ""}
          tooltip=${this.tooltip}
          ?inverted=${this.inverted}
        ></nys-label>
        <div
          class="nys-datepicker--input-container ${this.disabled ? "disabled" : ""}"
        >
          <input
            id=${this.id}
            class="nys-datepicker--input"
            type="date"
            min=${_(this.minDate || void 0)}
            max=${this.maxDate || "9999-12-31"}
            ?required=${this.required}
            .value=${this.value instanceof Date ? this.value.toISOString().split("T")[0] : this.value || ""}
            ?disabled=${this.disabled}
            aria-labelledby=${_(
      this.label ? this.id + "--label" : void 0
    )}
            aria-label=${_(
      !this.label && this.ariaLabel ? this.ariaLabel : void 0
    )}
            aria-disabled=${_(this.disabled ? "true" : void 0)}
            aria-required=${_(this.required ? "true" : void 0)}
            aria-invalid=${this.showError ? "true" : "false"}
            aria-errormessage=${this.id + "--error"}
            aria-describedby=${_(
      this.showError ? this.id + "--error" : void 0
    )}
            @click=${this._openDatepicker}
            @input=${this._handleInputChange}
            @blur=${this._handleBlur}
            @keydown=${this._handleInputKeydown}
          />
          ${e ? null : y`
                <button
                  id="calendar-button"
                  @click=${this._toggleDatepicker}
                  tabindex=${this.disabled ? "-1" : "0"}
                  ?disabled=${this.disabled}
                  aria-label="Open calendar"
                  aria-haspopup="dialog"
                  aria-controls="wc-datepicker-popup"
                  aria-expanded=${this.datepickerIsOpen ? "true" : "false"}
                >
                  <nys-icon name="calendar_month" size="24"></nys-icon>
                </button>
              `}
        </div>

        <div class="wc-datepicker--container">
          <wc-datepicker
            id="wc-datepicker-popup"
            locale="en-US"
            .value=${this.value instanceof Date ? this.value : this.value ? this._parseLocalDate(this.value) : void 0}
            ?disabled=${this.disabled}
            start-date=${_(this.startDate ? this.startDate : void 0)}
            min-date=${_(this.minDate || void 0)}
            max-date=${_(this.maxDate || void 0)}
            role="dialog"
            aria-modal=${this.datepickerIsOpen ? "true" : "false"}
          >
            ${!this.hideTodayButton || !this.hideClearButton ? y`
                  <div class="wc-datepicker--button-container">
                    ${this.hideTodayButton ? null : y`
                          <nys-button
                            label="Today"
                            size="sm"
                            fullWidth
                            variant="outline"
                            ?disabled=${this.disabled}
                            @nys-click=${this._handleTodayClick}
                          ></nys-button>
                        `}
                    ${this.hideClearButton ? null : y`
                          <nys-button
                            label="Clear"
                            size="sm"
                            fullWidth
                            variant="outline"
                            ?disabled=${this.disabled}
                            @nys-click=${this._handleClearClick}
                          ></nys-button>
                        `}
                  </div>
                ` : null}
          </wc-datepicker>
        </div>
      </div>
      <nys-errormessage
        id=${this.id + "--error"}
        ?showError=${this.showError}
        errorMessage=${this.resolvedErrorMessage()}
      ></nys-errormessage>`;
  }
}, lo.styles = E(Lh), lo.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
}, lo);
ge([
  l({ type: String, reflect: !0 })
], re.prototype, "id");
ge([
  l({ type: String, reflect: !0 })
], re.prototype, "name");
ge([
  l({ type: String, reflect: !0 })
], re.prototype, "width");
ge([
  l({ type: Boolean })
], re.prototype, "hideTodayButton");
ge([
  l({ type: Boolean })
], re.prototype, "hideClearButton");
ge([
  l({ type: Boolean, reflect: !0 })
], re.prototype, "disabled");
ge([
  l({ type: Boolean, reflect: !0 })
], re.prototype, "required");
ge([
  l({ type: Boolean, reflect: !0 })
], re.prototype, "optional");
ge([
  l({ type: String, reflect: !0 })
], re.prototype, "form");
ge([
  l({ type: String })
], re.prototype, "tooltip");
ge([
  l({ type: String })
], re.prototype, "type");
ge([
  l({ type: String })
], re.prototype, "label");
ge([
  l({ type: String })
], re.prototype, "description");
ge([
  l({ type: String })
], re.prototype, "startDate");
ge([
  l({ type: String })
], re.prototype, "minDate");
ge([
  l({ type: String })
], re.prototype, "maxDate");
ge([
  l({ type: Boolean, reflect: !0 })
], re.prototype, "inverted");
ge([
  l({ type: String })
], re.prototype, "errorMessage");
ge([
  l({ type: Boolean, reflect: !0, noAccessor: !0 })
], re.prototype, "showError");
ge([
  l({
    type: Object,
    converter: {
      fromAttribute: (s) => s ? re.prototype._parseLocalDate(s) : void 0,
      toAttribute: (s) => s ? typeof s == "string" ? s : s.toISOString().split("T")[0] : ""
    }
  })
], re.prototype, "value");
ge([
  C()
], re.prototype, "datepickerIsOpen");
let Dy = re;
customElements.get("nys-datepicker") || customElements.define("nys-datepicker", Dy);
const Ly = ":host{display:block;--_nys-divider-size: var(--nys-size-1px, 1px);--_nys-divider-color: var(--nys-color-neutral-500, #797c7f);--_nys-divider-width: 100%}:host([hidden]){display:none}:host([inverted]){--_nys-divider-color: var(--nys-color-ink-reverse, #ffffff)}:host([subtle]){--_nys-divider-color: var(--nys-color-neutral-100, #e4e5e6)}.nys-divider{width:var(--_nys-divider-width);height:var(--_nys-divider-size);background-color:var(--_nys-divider-color);flex:1 0 0;margin:0;border:none}";
var Ty = Object.defineProperty, Zc = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Ty(e, t, o), o;
};
const za = class za extends Cd {
  constructor() {
    super(...arguments), this.inverted = !1, this.subtle = !1;
  }
  /**
   * The host element IS the separator, so reflect role="separator" onto the host
   * via internals. A horizontal separator's implicit aria-orientation is
   * "horizontal", which matches this component, so no explicit orientation is set.
   */
  get defaultRole() {
    return "separator";
  }
  connectedCallback() {
    super.connectedCallback();
  }
  render() {
    return y`<hr
      class="nys-divider"
      role="presentation"
      aria-hidden="true"
    />`;
  }
};
za.styles = E(Ly);
let Ps = za;
Zc([
  l({ type: Boolean, reflect: !0 })
], Ps.prototype, "inverted");
Zc([
  l({ type: Boolean, reflect: !0 })
], Ps.prototype, "subtle");
customElements.get("nys-divider") || customElements.define("nys-divider", Ps);
const Qc = ':host{--_nys-dropdownmenu-width: 180px;--_nys-dropdownmenu-height: 100%;--_nys-dropdownmenu-radius: var(--nys-radius-md, 4px);--_nys-dropdownmenu-border-width: var(--nys-border-width-sm, 1px);--_nys-dropdownmenu-border-color: var(--nys-color-neutral-100, #d0d0ce);--_nys-dropdownmenu-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-dropdownmenu-boxshadow-color-100: var( --nys-color-black-transparent-100, rgba(27, 27, 27, .1) );--_nys-dropdownmenu-boxshadow-color-50: var( --nys-color-black-transparent-50, rgba(27, 27, 27, .01) );--_nys-dropdownmenu-gap: var(--nys-space-2px, 2px);--_nys-dropdownmenu-padding: var(--nys-space-100, 8px);--_nys-dropdownmenu-font-size: var(--nys-font-size-ui-md, 16px);--_nys-dropdownmenu-font-weight: var(font-weight: 400);--_nys-dropdownmenu-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-dropdownmenu-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-dropdownmenuitem-color: var(--nys-color-text, #1b1b1b);--_nys-dropdownmenuitem-gap: var(--nys-space-100, 8px);--_nys-dropdownmenuitem-padding: var(--nys-space-200, 16px) var(--nys-space-100, 8px);--_nys-dropdownmenuitem-border-radius: var(--nys-radius-md, 4px);--_nys-dropdownmenuitem-background-color: var(--nys-color-white, #ffffff);--_nys-dropdownmenuitem-background-color--hover: var( --nys-color-neutral-10, #f6f6f6 );--_nys-dropdownmenuitem-background-color--active: var( --nys-color-neutral-50, #ededed );--_nys-dropdownmenuitem-color--disabled: var( --nys-color-text-disabled, #bec0c1 );--_nys-dropdownmenuitem-outline-width: var(--nys-border-width-md, 2px);--_nys-dropdownmenuitem-outline-color: var(--nys-color-focus, #004dd1)}:host(nys-dropdownmenuitem){display:block}:host(nys-dropdownmenuitem[hidden]){display:none}.nys-dropdownmenu{position:fixed;top:0;left:0;z-index:1776}.nys-dropdownmenu.active ul{display:flex}.nys-dropdownmenu ul{display:none;align-items:flex-start;flex-direction:column;gap:var(--_nys-dropdownmenu-gap);width:var(--_nys-dropdownmenu-width);height:var(--_nys-dropdownmenu-height);border-radius:var(--_nys-dropdownmenu-radius);border:var(--_nys-dropdownmenu-border-width) solid var(--_nys-dropdownmenu-border-color);background-color:var(--_nys-dropdownmenu-background-color);box-shadow:0 4px 6px -1px var(--_nys-dropdownmenu-boxshadow-color-100),0 4px 6px -1px var(--_nys-dropdownmenu-boxshadow-color-50);padding:var(--_nys-dropdownmenu-padding);font-family:var(--_nys-dropdownmenu-font-family);font-size:var(--_nys-dropdownmenu-font-size);font-weight:var(--_nys-dropdownmenu-font-weight);line-height:var(--_nys-dropdownmenu-line-height);overflow:hidden;margin:0}.nys-dropdownmenuitem{list-style:none;width:var(--_nys-dropdownmenu-width);padding:0;margin:0}.nys-dropdownmenuitem a,.nys-dropdownmenuitem button{display:flex;gap:var(--_nys-dropdownmenuitem-gap);padding:var(--_nys-dropdownmenuitem-padding);border-radius:var(--_nys-dropdownmenuitem-border-radius);background-color:var(--_nys-dropdownmenuitem-background-color);width:100%;box-sizing:border-box;text-decoration:none;text-wrap:wrap;color:var(--_nys-dropdownmenuitem-color);transition:.05s ease-in-out all;border:none;font-family:var(--_nys-dropdownmenu-font-family);font-size:var(--_nys-dropdownmenu-font-size);font-weight:var(--_nys-dropdownmenu-font-weight);line-height:var(--_nys-dropdownmenu-line-height);cursor:pointer}.nys-dropdownmenuitem a nys-icon,.nys-dropdownmenuitem button nys-icon{margin-top:2.5px}.nys-dropdownmenuitem a:hover:not(.disabled):not([aria-disabled=true]),.nys-dropdownmenuitem button:hover:not(.disabled):not([aria-disabled=true]){background-color:var(--_nys-dropdownmenuitem-background-color--hover)}.nys-dropdownmenuitem a:active:not(.disabled):not([aria-disabled=true]),.nys-dropdownmenuitem button:active:not(.disabled):not([aria-disabled=true]){background-color:var(--_nys-dropdownmenuitem-background-color--active)}.nys-dropdownmenuitem a:focus-visible:not(.disabled):not([aria-disabled=true]):not([focus-ring-false]),.nys-dropdownmenuitem button:focus-visible:not(.disabled):not([aria-disabled=true]):not([focus-ring-false]){position:relative;outline:var(--_nys-dropdownmenuitem-outline-width) solid var(--_nys-dropdownmenuitem-outline-color)}.nys-dropdownmenuitem a.disabled,.nys-dropdownmenuitem a[aria-disabled=true],.nys-dropdownmenuitem button.disabled,.nys-dropdownmenuitem button[aria-disabled=true]{color:var(--_nys-dropdownmenuitem-color--disabled);pointer-events:none;cursor:default}';
var zy = Object.defineProperty, Io = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && zy(e, t, o), o;
};
const $r = class $r extends I {
  constructor() {
    super(...arguments), this.label = "", this.href = "", this.disabled = !1, this.target = "_self", this.prefixIcon = "", this.suffixIcon = "";
  }
  /** Divider setting for the item.
   * Update: commenting out, perhaps implementing at a future date.
   */
  // @property({ type: String }) divider = "";
  // super.connectedCallback() (NysElement) auto-assigns this.id when
  // one is not provided (prefix = localName, i.e. "nys-dropdownmenuitem-<ts>-<n>").
  // role="menuitem" intentionally stays on the inner <a>/<button>, so this
  // component keeps defaultRole = null and does not move a role onto the host.
  connectedCallback() {
    super.connectedCallback();
  }
  _handleClick(e) {
    if (this.disabled) {
      e.preventDefault();
      return;
    }
    this.dispatchEvent(
      new CustomEvent("nys-click", {
        bubbles: !0,
        composed: !0,
        detail: {
          id: this.id,
          label: this.label,
          ...this.href && { href: this.href }
        }
      })
    );
  }
  _renderIcon(e) {
    return e ? y`<nys-icon size="16" name=${e}></nys-icon>` : "";
  }
  render() {
    const e = !!this.href;
    return y`<li class="nys-dropdownmenuitem" role="presentation">
      ${e ? y` <a
            class=${this.disabled ? "disabled" : ""}
            href=${this.disabled ? "" : this.href}
            role="menuitem"
            aria-disabled="${this.disabled ? "true" : "false"}"
            aria-label=${this.label}
            tabindex=${this.disabled ? "-1" : "0"}
            @click="${this._handleClick}"
            target="${this.target}"
          >
            ${this._renderIcon(this.prefixIcon)} ${this.label}
            ${this._renderIcon(this.suffixIcon)}</a
          >` : y`
            <button
              class=${this.disabled ? "disabled" : ""}
              type="button"
              role="menuitem"
              aria-disabled="${this.disabled ? "true" : "false"}"
              aria-label=${this.label}
              tabindex=${this.disabled ? "-1" : "0"}
              ?disabled=${this.disabled}
              @click="${this._handleClick}"
            >
              ${this._renderIcon(this.prefixIcon)} ${this.label}
              ${this._renderIcon(this.suffixIcon)}
            </button>
          `}
    </li>`;
  }
};
$r.styles = E(Qc), $r.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let fn = $r;
Io([
  l({ type: String })
], fn.prototype, "label");
Io([
  l({ type: String })
], fn.prototype, "href");
Io([
  l({ type: Boolean, reflect: !0 })
], fn.prototype, "disabled");
Io([
  l({ type: String })
], fn.prototype, "target");
Io([
  l({ type: String })
], fn.prototype, "prefixIcon");
Io([
  l({ type: String })
], fn.prototype, "suffixIcon");
customElements.get("nys-dropdownmenuitem") || customElements.define("nys-dropdownmenuitem", fn);
var My = Object.defineProperty, Fr = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && My(e, t, o), o;
};
const Ma = class Ma extends I {
  /**
   * Lifecycle Methods
   * --------------------------------------------------------------------------
   */
  constructor() {
    super(), this.for = "", this.showDropdown = !1, this.label = "", this.position = null, this._trigger = null, this._menuElement = null, this._ariaTarget = null, this._lastFocusedIndex = 0, this.GAP = 4, this._resizeObserver = null, this._wiredFor = null, this._toggleDropdown = async () => {
      this.showDropdown = !this.showDropdown, this._ariaTarget?.setAttribute("aria-expanded", String(this.showDropdown)), this.showDropdown ? (window.addEventListener("scroll", this._handleWindowScroll, !0), this._resizeObserver = new ResizeObserver(() => {
        this.showDropdown && this._positionMenu();
      }), this._resizeObserver.observe(document.documentElement), document.addEventListener("click", this._handleDocumentClick), this._menuElement = this.shadowRoot?.querySelector(
        ".nys-dropdownmenu"
      ), this._menuElement.addEventListener("keydown", this._handleMenuKeydown), await this.updateComplete, this._positionMenu(), this._focusOnItem(this._lastFocusedIndex)) : (window.removeEventListener("scroll", this._handleWindowScroll, !0), document.removeEventListener("click", this._handleDocumentClick), this._menuElement.removeEventListener(
        "keydown",
        this._handleMenuKeydown
      ), this._resizeObserver?.disconnect(), this._resizeObserver = null);
    }, this._handleDocumentClick = (e) => {
      if (!this.showDropdown) return;
      const t = e?.composedPath(), n = t.includes(this), o = this._trigger && t.includes(this._trigger);
      !n && !o && this._closeDropdown();
    }, this._handleTriggerKeydown = (e) => {
      e.defaultPrevented || e.key === "Escape" && this.showDropdown && (e.preventDefault(), this._closeDropdown());
    }, this._handleMenuKeydown = (e) => {
      const t = this._getMenuItems(), n = t.indexOf(document.activeElement);
      switch (e.key) {
        case "Escape":
          e.preventDefault(), this._closeDropdown();
          break;
        case "ArrowDown":
        case "ArrowRight":
          e.preventDefault();
          const o = n < t.length - 1 ? n + 1 : 0;
          this._lastFocusedIndex = o, t[o].focus();
          break;
        case "ArrowUp":
        case "ArrowLeft":
          e.preventDefault();
          const r = n > 0 ? n - 1 : t.length - 1;
          this._lastFocusedIndex = r, t[r].focus();
          break;
        case "Tab":
          n >= t.length - 1 && !e.shiftKey && this._closeDropdown();
          break;
      }
    }, this._handleWindowScroll = () => {
      this.showDropdown && this._positionMenu();
    };
  }
  // super.connectedCallback() (NysElement) auto-assigns this.id when
  // one is not provided (prefix = localName, i.e. "nys-dropdownmenu-<ts>-<n>").
  // The menu/menuitem roles intentionally stay on the inner <ul>/items, so this
  // component keeps defaultRole = null and does not move a role onto the host.
  connectedCallback() {
    super.connectedCallback();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
  }
  async firstUpdated() {
    await this.updateComplete, this.applyInverseTransform(), this._handleMenuClick();
  }
  // `for` is wired here rather than once in firstUpdated: under SSR (e.g.
  // Next.js) the wrapper element upgrades with `for` still at its default
  // ("") — the real value only arrives afterward as a property set by the
  // framework wrapper — so wiring once in firstUpdated would silently wire
  // nothing and the menu would never open. Re-wiring on every `for` change
  // (including the first, since `updated()` also runs after the initial
  // render) picks up that later-arriving value; the id-comparison guard
  // keeps unrelated updates from re-wiring the same trigger.
  updated(e) {
    e.has("for") && this.for !== this._wiredFor && (this._disconnectTrigger(), this.for && this.updateComplete.then(() => this._connectTrigger()));
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _findTrigger() {
    const e = this.for;
    if (!e) return null;
    let t = document.getElementById(e);
    if (t) return t;
    const n = (o) => {
      for (const r of Array.from(o.querySelectorAll("*"))) {
        const i = r.shadowRoot;
        if (i) {
          const u = i.getElementById(e);
          if (u) return u;
          const p = n(i);
          if (p) return p;
        }
      }
      return null;
    };
    return n(document);
  }
  _connectTrigger() {
    const e = this._findTrigger();
    if (!e) return;
    this._trigger = e, this._wiredFor = this.for;
    const t = e.tagName.toLowerCase() === "nys-button" ? e.shadowRoot?.querySelector("button") ?? e : e;
    t.setAttribute("aria-haspopup", "menu"), t.setAttribute("aria-expanded", "false"), this._ariaTarget = t, this._trigger.addEventListener("click", this._toggleDropdown), this._trigger.addEventListener("keydown", this._handleTriggerKeydown);
  }
  // Undoes _connectTrigger: removes the listeners and aria wiring from
  // whatever trigger is currently connected, and closes the menu if it was
  // open against that trigger. Called before wiring a new trigger (`for`
  // changed) so a stale trigger never keeps listening.
  _disconnectTrigger() {
    this.showDropdown && this._closeDropdown(), this._trigger && (this._trigger.removeEventListener("click", this._toggleDropdown), this._trigger.removeEventListener("keydown", this._handleTriggerKeydown)), this._ariaTarget && (this._ariaTarget.removeAttribute("aria-haspopup"), this._ariaTarget.removeAttribute("aria-expanded")), this._trigger = null, this._ariaTarget = null, this._wiredFor = null;
  }
  _closeDropdown() {
    this.showDropdown = !1, this._ariaTarget?.setAttribute("aria-expanded", "false"), this._trigger?.focus();
  }
  _getMenuItems() {
    return (this.shadowRoot?.querySelector("slot")?.assignedElements({ flatten: !0 }) || []).filter(
      (n) => n && !n.hasAttribute("disabled")
    );
  }
  async _focusOnItem(e = 0) {
    await new Promise((o) => requestAnimationFrame(o));
    const t = this._getMenuItems(), n = t[Math.min(e, t.length - 1)];
    n && n.focus();
  }
  // In some iframes (like Storybook's) or embedded containers , parent elements may have CSS transforms applied, creating a new coordinate context.
  // This function removes such transforms to prevent them from affecting tooltip positioning calculations.
  applyInverseTransform() {
    document.querySelectorAll('div[scale="1"]').forEach((e) => {
      e.style.transform = "none";
    });
  }
  /**
   * Position Logic
   * --------------------------------------------------------------------------
   */
  /**
   * The controller function for positioning the dropdown menu.
   * The logic diverts to if user sets position or we auto position the dropdown menu
   */
  _positionMenu() {
    if (!this._trigger || (this._menuElement = this.shadowRoot?.querySelector(
      ".nys-dropdownmenu"
    ), !this._menuElement)) return;
    const e = this.position ? this._setUserPosition(this.position) : this._autoPosition(), t = this._calculateCoordinates(e);
    this._applyPosition(t);
  }
  _setUserPosition(e) {
    const t = this._checkSpaceAvailable(), n = this._menuElement.getBoundingClientRect();
    return this._checkPositionFits(
      e,
      t,
      n
    ) ? e : this._findBestAlternative(e, t, n);
  }
  /**
   * Auto Positioning of the dropdown menu relies on the best surrounding space available
   * to select the desirable position.
   */
  _autoPosition() {
    const e = this._checkSpaceAvailable(), t = this._menuElement.getBoundingClientRect(), n = "bottom-end";
    return this._checkPositionFits(n, e, t) ? n : this._findBestAlternative(n, e, t);
  }
  /**
   * Checks if the dropdown menu fits inside the viewport on the given side of the trigger.
   * Overrides user set position for auto-positioning if user's desire space is not available
   */
  _checkSpaceAvailable() {
    if (!this._trigger)
      return { top: 0, bottom: 0, start: 0, end: 0 };
    const e = this._trigger.getBoundingClientRect(), t = window.innerWidth, n = window.innerHeight;
    return {
      top: e.top,
      bottom: n - e.bottom,
      start: e.left,
      end: t - e.right
    };
  }
  _checkPositionFits(e, t, n) {
    const o = n.width, r = n.height, [i, u] = e.split("-"), p = i === "bottom" ? t.bottom >= r + this.GAP : t.top >= r + this.GAP, b = u === "start" ? t.end >= o : t.start >= o;
    return p && b;
  }
  /**
   * This position is called for when user's set position didn't fit OR auto positioning when default position doesn't fit
   * We look for the best alternative positions in order of preference base on the set position (e.g. bottom-start => bottom-end).
   * @param userPosition
   * @param space
   * @param menuRect
   */
  _findBestAlternative(e, t, n) {
    const [o, r] = e.split("-"), i = [
      `${o === "bottom" ? "top" : "bottom"}-${r}`,
      // Flip vertical
      `${o}-${r === "start" ? "end" : "start"}`,
      // Flip horizontal
      `${o === "bottom" ? "top" : "bottom"}-${r === "start" ? "end" : "start"}`
      // Flip both
    ];
    for (const u of i)
      if (this._checkPositionFits(u, t, n))
        return u;
    return this._findMostAvailableSpace(t);
  }
  _findMostAvailableSpace(e) {
    const t = e.bottom >= e.top ? "bottom" : "top", n = e.start >= e.end ? "start" : "end";
    return `${t}-${n}`;
  }
  /**
   * A valid ideal position has been chosen.
   * This function calculates the coordinate of the trigger to properly position the dropdown menu.
   * @param position
   * @returns
   */
  _calculateCoordinates(e) {
    if (!this._trigger || !this._menuElement)
      return { top: 0, left: 0 };
    const t = this._trigger.getBoundingClientRect(), n = this._menuElement.getBoundingClientRect(), [o, r] = e.split("-");
    let i = 0, u = 0;
    return o === "bottom" ? i = t.bottom + this.GAP : i = t.top - n.height - this.GAP, r === "start" ? u = t.left : u = t.right - n.width, { top: i, left: u };
  }
  _applyPosition(e) {
    this._menuElement && (this._menuElement.style.top = `${e.top}px`, this._menuElement.style.left = `${e.left}px`);
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _handleMenuClick() {
    this.addEventListener("nys-click", (e) => {
      const t = this._getMenuItems(), n = e.detail?.id, o = t.findIndex((r) => r.id === n);
      o !== -1 && (this._lastFocusedIndex = o), this._closeDropdown();
    });
  }
  render() {
    return y`<div
      class="nys-dropdownmenu ${this.showDropdown ? "active" : ""}"
      for=${this.for}
      ?hidden=${!this.showDropdown}
    >
      <ul role="menu" aria-label=${this.label || "Menu"}>
        <slot></slot>
      </ul>
    </div>`;
  }
};
Ma.styles = E(Qc);
let ho = Ma;
Fr([
  l({ type: String, reflect: !0 })
], ho.prototype, "for");
Fr([
  l({ type: Boolean })
], ho.prototype, "showDropdown");
Fr([
  l({ type: String })
], ho.prototype, "label");
Fr([
  l({ type: String, reflect: !0 })
], ho.prototype, "position");
customElements.get("nys-dropdownmenu") || customElements.define("nys-dropdownmenu", ho);
const Iy = ':host{display:block;--_nys-errormessage-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-errormessage-font-weight: var(--nys-font-weight-regular, 400);--_nys-errormessage-font-size: var(--nys-font-size-ui-md, 16px);--_nys-errormessage-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-errormessage-letter-spacing: var( --nys-font-letterspacing-ui-md, .044px );--_nys-errormessage-color: var(--nys-color-danger, #b52c2c);--_nys-errormessage-gap: var(--nys-space-100, 8px);--_nys-errormessage-padding--divider: var(--nys-space-50, 4px);--_nys-errormessage-width--divider: var(--nys-border-width-sm, 1px);--_nys-errormessage-margin-top: 0}:host([hidden]){display:none}.nys-errormessage{display:flex;align-items:center;gap:var(--_nys-errormessage-gap);font-family:var(--_nys-errormessage-font-family);font-weight:var(--_nys-errormessage-font-weight);font-size:var(--_nys-errormessage-font-size);line-height:var(--_nys-errormessage-line-height);letter-spacing:var(--_nys-errormessage-letter-spacing);color:var(--_nys-errormessage-color);margin-top:var(--_nys-errormessage-margin-top)}.nys-errormessage[showDivider]{padding-top:var(--_nys-errormessage-padding--divider);margin-top:var(--_nys-errormessage-padding--divider);border-top:var(--_nys-errormessage-width--divider) solid var(--_nys-errormessage-color)}nys-icon{margin-top:-2px}';
var Oy = Object.defineProperty, Nr = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Oy(e, t, o), o;
};
let Ry = 0;
const Ia = class Ia extends P {
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  constructor() {
    super(), this.id = "", this.showError = !1, this.errorMessage = "", this.showDivider = !1, this._errInternals = typeof this.attachInternals == "function" ? this.attachInternals() : null, this.id || (this.id = `nys-errormessage-${Date.now()}-${Ry++}`);
  }
  updated() {
    this._errInternals && (this._errInternals.ariaLabel = this.errorMessage || null);
  }
  render() {
    return y`<div
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      class="nys-errormessage__region"
    >
      ${this.showError ? y`<div class="nys-errormessage" ?showDivider=${this.showDivider}>
            <nys-icon name="error" size="2xl"></nys-icon>
            ${this.errorMessage}
          </div>` : ""}
    </div>`;
  }
};
Ia.styles = E(Iy);
let yo = Ia;
Nr([
  l({ type: String, reflect: !0 })
], yo.prototype, "id");
Nr([
  l({ type: Boolean })
], yo.prototype, "showError");
Nr([
  l({ type: String })
], yo.prototype, "errorMessage");
Nr([
  l({ type: Boolean, reflect: !0 })
], yo.prototype, "showDivider");
customElements.get("nys-errormessage") || customElements.define("nys-errormessage", yo);
async function By(s, e) {
  if (!e || e.trim() === "") return !0;
  const t = e.toLowerCase().split(",").map((r) => r.trim()), n = s.name.toLowerCase(), o = n.includes(".") ? n.split(".").pop() : "";
  for (const r of t)
    if (r.startsWith(".") && r.slice(1) === o || r.endsWith("/*") && s.type.startsWith(r.slice(0, -1)) || s.type === r)
      return !0;
  return !1;
}
const Py = ':host{display:block;--_nys-fileitem-border-radius: var(--nys-radius-md, 4px);--_nys-fileitem-padding: var(--nys-space-100, 8px) var(--nys-space-200, 16px);--_nys-fileitem-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-fileitem-border-color: var(--nys-color-neutral-100, #d0d0ce);--_nys-fileitem-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-fileitem-font-size: var(--nys-font-size-ui-md, 16px);--_nys-fileitem-font-weight: var(--nys-font-weight-regular, 400);--_nys-fileitem-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-fileitem-letter-spacing: var(--nys-font-letterspacing-ui-md, .044px);--_nys-fileitem-background-color--progress: var( --nys-color-neutral-50, #ededed );--_nys-fileitem-background-color--progress--fill: var( --nys-color-info, #004dd1 )}:host([hidden]){display:none}.file-item{position:relative;border-radius:var(--_nys-fileitem-border-radius);border-width:var(--nys-border-width-sm, 1px);border-style:solid;border-color:var(--_nys-fileitem-border-color);background-color:var(--_nys-fileitem-background-color)}.file-item.error{--_nys-fileitem-border-color: var(--nys-color-danger, #b52c2c)}.file-item__main{display:flex;place-items:center center;gap:var(--_nys-fileinput-gap);padding:var(--_nys-fileitem-padding);height:56px;box-sizing:border-box}.file-item__info{display:flex;flex-direction:column;flex:1;min-width:0;font-family:var(--_nys-fileitem-font-family);font-size:var(--_nys-fileitem-font-size);font-style:normal;font-weight:var(--_nys-fileitem-font-weight);line-height:var(--_nys-fileitem-line-height);letter-spacing:var(--_nys-fileitem-letter-spacing)}.file-item__info-name{display:flex;max-width:100%;overflow:hidden;white-space:nowrap;align-items:center}.file-item__info-name-start{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex-shrink:1;min-width:0}.file-item p{margin:0}.file-item__error{color:var(--nys-color-danger, #b52c2c);text-overflow:ellipsis;font-weight:700}progress{position:absolute;bottom:0;display:flex;width:100%;height:6px;border-radius:var(--nys-radius-round, 1776px);background:var(--_nys-fileitem-background-color--progress--fill);overflow:hidden;appearance:none}progress::-moz-progress-bar{background-color:var(--_nys-fileitem-background-color--progress)}progress::-webkit-progress-value{background-color:var(--_nys-fileitem-background-color--progress--fill)}progress::-webkit-progress-bar{background-color:var(--_nys-fileitem-background-color--progress)}.file-icon[name=progress_activity]{animation:spin 1s linear infinite}.file-icon[name=error]{color:var(--nys-color-danger, #b52c2c)}@keyframes spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}';
var Fy = Object.defineProperty, Ws = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Fy(e, t, o), o;
};
const Sr = class Sr extends I {
  constructor() {
    super(...arguments), this.filename = "", this.status = "pending", this.progress = 0, this.errorMessage = "", this.fieldLabel = "";
  }
  /**
   * True when this item is actually in an error state. `aria-invalid` reflects
   * this rather than being hardcoded, so a healthy item is never announced as
   * invalid.
   */
  get _isInvalid() {
    return this.status === "error" || !!this.errorMessage;
  }
  /** True only when the error element is rendered, so the IDREF can resolve. */
  get _hasErrorText() {
    return !!this.errorMessage;
  }
  /**
   * Stable id of the element that holds the error text. `aria-errormessage` and
   * `aria-describedby` take an IDREF, so they must point at this — never at the
   * message text itself. Derived from the host id (auto-generated by NysElement)
   * rather than the filename, which is not id-safe and not stable.
   */
  get _errorId() {
    return `${this.id}--error`;
  }
  /** Accessible name for the remove button. Includes the field label from `nys-fileinput` when set. */
  get _removeAriaLabel() {
    const e = `Remove file: ${this.filename}`;
    return this.fieldLabel ? `${e} from ${this.fieldLabel}` : e;
  }
  _handleRemove() {
    const e = { filename: this.filename };
    J(this, "nys-file-remove", e), J(this, "nys-fileRemove", e);
  }
  splitFilename(e) {
    const t = e.lastIndexOf("."), n = t !== -1 ? e.slice(t) : "", o = t !== -1 ? e.slice(0, t) : e, r = o.slice(0, o.length - 3), i = o.slice(-3);
    return { startPart: r, endPart: i, extension: n };
  }
  render() {
    const { startPart: e, endPart: t, extension: n } = this.splitFilename(this.filename);
    return y`
      <div
        class="file-item ${this.status}"
        aria-busy=${this.status === "processing" ? "true" : "false"}
        aria-label="You have selected ${this.filename}"
        aria-invalid=${this._isInvalid ? "true" : "false"}
        aria-errormessage=${_(
      this._hasErrorText ? this._errorId : void 0
    )}
        aria-describedby=${_(
      this._hasErrorText ? this._errorId : void 0
    )}
      >
        <div class="file-item__main" role="group">
          <nys-icon
            class="file-icon"
            name=${this.status === "processing" ? "progress_activity" : this.status === "error" ? "error" : "attach_file"}
            size="2xl"
          ></nys-icon>
          <div class="file-item__info">
            <div class="file-item__info-name">
              <span class="file-item__info-name-start">${e}</span>
              <span class="file-item__info-name-end"
                >${t}${n}</span
              >
            </div>
            ${this.errorMessage ? y`<p
                  class="file-item__error"
                  role="alert"
                  aria-live="assertive"
                  id=${this._errorId}
                >
                  ${this.errorMessage}
                </p>` : null}
          </div>
          <nys-button
            circle
            icon="close"
            label=${this._removeAriaLabel}
            size="sm"
            variant="ghost"
            @nys-click=${this._handleRemove}
          ></nys-button>
        </div>
        ${this.status === "processing" ? y`<div class="file-item__progress-container">
              <progress
                value=${this.progress}
                max="100"
                aria-label=${this.fieldLabel ? `Upload progress for ${this.filename} in ${this.fieldLabel}` : `Upload progress for ${this.filename}`}
              ></progress>
            </div>` : null}
      </div>
    `;
  }
};
Sr.styles = E(Py), Sr.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let Dn = Sr;
Ws([
  l({ type: String })
], Dn.prototype, "filename");
Ws([
  l({ type: String })
], Dn.prototype, "status");
Ws([
  l({ type: Number })
], Dn.prototype, "progress");
Ws([
  l({ type: String })
], Dn.prototype, "errorMessage");
Ws([
  l({ type: String })
], Dn.prototype, "fieldLabel");
customElements.get("nys-fileitem") || customElements.define("nys-fileitem", Dn);
const Ny = ':host{display:block;--_nys-fileinput-gap: var(--nys-space-100, 8px);--_nys-fileinput-font-size: var(--nys-font-size-ui-md, 16px);--_nys-fileinput-font-weight: var(--nys-font-weight-semibold, 600);--_nys-fileinput-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-fileinput-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-fileinput-background-color--dropzone: var( --nys-color-ink-reverse, #ffffff );--_nys-fileinput-background-color--dropzone--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-fileinput-background-color--dropzone--active: var( --nys-color-theme-faint, #f7fafd );--_nys-fileinput-border-radius--dropzone: var( --nys-radius-lg, var(--nys-space-100, 8px) );--_nys-fileinput-border-style: dashed;--_nys-fileinput-border-color: var(--nys-color-neutral-200, #bec0c1);--_nys-fileinput-border-width: var(--nys-border-width-sm, 1px)}:host([hidden]){display:none}.nys-fileinput{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:var(--_nys-fileinput-gap);font-family:var(--_nys-fileinput-font-family);font-size:var(--_nys-fileinput-font-size);font-weight:var(--_nys-fileinput-font-weight);line-height:var(--_nys-fileinput-line-height)}:host([width=lg]) .nys-fileinput{max-width:var(--nys-form-width-lg, 384px)}ul{list-style-type:none;padding:0;margin:0;width:100%;display:flex;flex-direction:column;gap:var(--_nys-fileinput-gap)}.nys-fileinput__dropzone{display:flex;padding:var(--nys-space-400, 32px) var(--nys-space-200, 16px);justify-content:center;align-items:center;gap:12px;align-self:stretch;border-radius:var(--_nys-fileinput-border-radius--dropzone);outline:var(--_nys-fileinput-border-width) var(--_nys-fileinput-border-style) var(--_nys-fileinput-border-color);background-color:var(--_nys-fileinput-background-color--dropzone);transition:all 60ms ease-in-out}.nys-fileinput__dropzone:hover{cursor:pointer;--_nys-fileinput-border-width: var(--nys-border-width-md, 2px);--_nys-fileinput-border-color: var(--nys-color-neutral-700, #4a4d4f)}.nys-fileinput__dropzone.drag-active{--_nys-fileinput-border-width: var(--nys-border-width-md, 2px);--_nys-fileinput-border-color: var(--nys-color-theme, #154973);--_nys-fileinput-border-style: solid}.nys-fileinput__dropzone.error{--_nys-fileinput-border-color: var(--nys-color-danger, #b52c2c)}.nys-fileinput__dropzone.error:hover{--_nys-fileinput-border-width: var(--nys-border-width-md, 2px);--_nys-fileinput-border-color: var(--nys-color-emergency, #721c1c)}.nys-fileinput__dropzone.disabled{cursor:not-allowed;--_nys-fileinput-border-color: var(--nys-color-neutral-300, #a7a9ab);--_nys-fileinput-border-width: var(--nys-border-width-sm, 1px);background-color:var(--_nys-fileinput-background-color--dropzone--disabled);color:var(--_nys-fileinput-color--dropzone--disabled)}progress{display:flex;width:100%;height:6px;border-radius:var(--nys-radius-round, 1776px);background-color:var(--_nys-fileinput-progress-background);overflow:hidden;appearance:none;border:none}progress::-moz-progress-bar{background-color:var(--_nys-fileinput-progress-background)}progress::-webkit-progress-value{background-color:var(--_nys-fileinput-progress-background)}progress::-webkit-progress-bar{background-color:var(--_nys-fileinput-progress-background)}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;border:0}';
var qy = Object.defineProperty, Vy = Object.getOwnPropertyDescriptor, Oe = (s, e, t, n) => {
  for (var o = n > 1 ? void 0 : n ? Vy(e, t) : e, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = (n ? i(e, t, o) : i(o)) || o);
  return n && o && qy(e, t, o), o;
};
const Ar = class Ar extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.label = "", this.description = "", this.multiple = !1, this.form = null, this.tooltip = "", this.accept = "", this.disabled = !1, this.required = !1, this.optional = !1, this.dropzone = !1, this.width = "full", this.inverted = !1, this.errorMessage = "", this._selectedFiles = [], this._dragActive = !1;
  }
  get files() {
    return this._selectedFiles.map((e) => e.file);
  }
  set files(e) {
    this._selectedFiles = [];
    const t = this.renderRoot?.querySelector(
      ".hidden-file-input"
    );
    t && (t.value = ""), (e ?? []).forEach((n) => this._saveSelectedFiles(n)), this._setValue(), this._validate(), this.requestUpdate();
  }
  get value() {
    return this._selectedFiles[0]?.file ?? null;
  }
  set value(e) {
    this.files = e ? [e] : [];
  }
  /**
   * Programmatically set the selection and await async validation/processing.
   * Same as assigning `files`, but resolves once every file has finished its
   * magic-byte validation and read — use when you need to read `checkValidity()`
   * or the settled selection immediately after.
   */
  async setFiles(e) {
    this._selectedFiles = [];
    const t = this.renderRoot?.querySelector(
      ".hidden-file-input"
    );
    t && (t.value = "");
    for (const n of e ?? [])
      await this._saveSelectedFiles(n);
    this._setValue(), this._validate(), this.requestUpdate();
  }
  get _isDropDisabled() {
    return this.disabled || !this.multiple && this._selectedFiles.length > 0;
  }
  get _innerNysButton() {
    return this.renderRoot.querySelector(
      '[name="file-btn"]'
    )?.shadowRoot?.querySelector(
      "button"
    );
  }
  get _selectionSummary() {
    const e = this._selectedFiles;
    if (e.length === 0)
      return [this.label, this.description].filter(Boolean).join(" ");
    const t = e.length === 1 ? `You have selected ${e[0].file.name}.` : `You have selected ${e.length} files: ${e.map((o) => o.file.name).join(", ")}.`;
    return e.some((o) => o.status === "error") ? `${t} One or more files are invalid.` : t;
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("invalid", this._handleInvalid);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("invalid", this._handleInvalid);
  }
  firstUpdated() {
    this._setValue();
  }
  // Derive the required message before rendering, not after, so the write
  // _manageRequire() makes from firstUpdated()/updated() is a no-op and Lit
  // doesn't schedule a second update (see lit.dev/msg/change-in-update).
  willUpdate(e) {
    (!this.hasUpdated || e.has("required")) && (this.internalValidationMessage = this.required && this._selectedFiles.length == 0 ? "Please upload a file." : "");
  }
  updated(e) {
    this._syncControlErrorAssociation(), e.has("required") && this._manageRequire();
  }
  /**
   * Sets the accessible description of the "Choose file" button.
   *
   * The real button lives inside <nys-button>'s shadow root, so a normal
   * aria-describedby id can't reach elements out here. Instead we link the
   * elements directly with associateControlRefs. The description is built, in
   * order, from: the dropzone hint, the selected-files summary, and the error
   * message. An aria-description string is also set for browsers that ignore
   * element references.
   */
  async _syncControlErrorAssociation() {
    const e = this.renderRoot?.querySelector('[name="file-btn"]');
    if (!e) return;
    customElements.get("nys-button") || await customElements.whenDefined("nys-button"), await e.updateComplete;
    const t = this._innerNysButton;
    if (!t) return;
    const n = this.showError ? this.renderRoot?.querySelector(
      "nys-errormessage"
    ) : null, o = this.dropzone && !this._dragActive ? this.renderRoot?.querySelector(
      ".nys-fileinput__dropzone-hint"
    ) : null, r = this._selectedFiles.length > 0 ? this.renderRoot?.querySelector(
      ".nys-fileinput__selection"
    ) : null;
    t.setAttribute("aria-invalid", n ? "true" : "false"), Rs(t, "describedby", [
      o,
      r,
      n
    ]);
    const i = this.resolvedErrorMessage(), u = [
      o?.textContent?.trim() || void 0,
      r?.textContent?.trim() || void 0,
      n && i ? i : void 0
    ].filter((b) => !!b);
    u.length ? t.setAttribute("aria-description", u.join(" ")) : t.removeAttribute("aria-description");
    const p = t;
    "ariaErrorMessageElements" in t && (p.ariaErrorMessageElements = n ? [n] : null);
  }
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  _setValue() {
    if (this.multiple) {
      const e = this._selectedFiles.map((t) => t.file);
      if (e.length > 0) {
        const t = new FormData();
        e.forEach((n) => {
          t.append(this.name, n);
        }), this.setFormValue(t);
      } else
        this.setFormValue(null);
    } else {
      const e = this._selectedFiles[0]?.file || null;
      this.setFormValue(e);
    }
    this._manageRequire();
  }
  // Called to internally set the initial internalElement required flag.
  _manageRequire() {
    const e = this.shadowRoot?.querySelector("input");
    if (!e) return;
    this.required && this._selectedFiles.length == 0 ? (this.internalValidationMessage = "Please upload a file.", this.setValidityFromState(
      { valueMissing: !0 },
      this.resolvedErrorMessage(),
      e
    )) : (this.internalValidationMessage = "", this.clearValidity());
  }
  _setValidityMessage(e = "", t = e !== "") {
    const n = this.shadowRoot?.querySelector("input");
    n && (this.internalValidationMessage = e, this.setComponentError(t), e ? this.setValidityFromState(
      { customError: !0 },
      this.resolvedErrorMessage(),
      n
    ) : this.clearValidity());
  }
  _validate() {
    const e = this._selectedFiles.some(
      (o) => o.status === "error"
    ), t = this.required && this._selectedFiles.length === 0;
    let n = "";
    t ? n = "Please upload a file." : e && (n = "One or more files are invalid."), this._setValidityMessage(n, t);
  }
  // This helper function is called to perform the element's native validation.
  checkValidity() {
    const e = this.shadowRoot?.querySelector("input");
    return e ? e.checkValidity() : !0;
  }
  // Called automatically when the parent form is reset
  formResetCallback() {
    this._selectedFiles = [];
    const e = this.shadowRoot?.querySelector(
      ".hidden-file-input"
    );
    e && (e.value = ""), this.setFormValue(null), this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this.requestUpdate();
  }
  _handleInvalid(e) {
    e.preventDefault(), this._validate();
    const t = this._innerNysButton;
    if (t) {
      const n = this.internals?.form;
      n ? Array.from(n.elements).find(
        (i) => typeof i.checkValidity == "function" && !i.checkValidity()
      ) === this && (t.focus(), t.classList.add("active-focus")) : (t.focus(), t.classList.add("active-focus"));
    }
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  // Store the files to be displayed
  async _saveSelectedFiles(e) {
    if (this._selectedFiles.some(
      (o) => o.file.name == e.name
    ) || !this.multiple && this._selectedFiles.length >= 1) return;
    const n = {
      file: e,
      progress: 0,
      status: "pending"
    };
    return this._selectedFiles.push(n), await this._processFile(n), this._setValue(), this._validate(), n;
  }
  // Read the contents of stored files, this will indicate loading progress of the uploaded files
  async _processFile(e) {
    e.status = "processing";
    try {
      if (!await By(e.file, this.accept)) {
        e.status = "error", e.errorMsg = "File type is invalid.", this.requestUpdate();
        return;
      }
      const n = new FileReader();
      n.onprogress = (o) => {
        if (o.lengthComputable) {
          const r = Math.round(o.loaded * 100 / o.total);
          e.progress = r, this.requestUpdate();
        }
      }, n.onload = () => {
        e.progress = 100, e.status = "done", this.requestUpdate();
      }, n.onerror = () => {
        e.status = "error", e.errorMsg = "Failed to load file.", this.requestUpdate();
      }, n.readAsArrayBuffer(e.file);
    } catch {
      e.status = "error", e.errorMsg = "Error validating file.", this.requestUpdate();
    }
  }
  // True when the node is part of this component: its shadow DOM or its
  // slotted light-DOM content (e.g. a link in the description slot).
  _containsFocus(e) {
    return !!e && (this.renderRoot.contains(e) || this.contains(e));
  }
  // Fire nys-focus only when focus enters the component from outside, not when
  // it moves between internal controls. Uses focusin (bubbles) since focus
  // does not.
  _handleFocusIn(e) {
    this._containsFocus(e.relatedTarget) || ue(this, "focus");
  }
  // Fire nys-blur only when focus leaves the whole component, not when it
  // moves between internal controls (the button, remove buttons, etc.).
  // Uses focusout (bubbles) since blur does not.
  _handleBlur(e) {
    this._containsFocus(e.relatedTarget) || (this._validate(), ue(this, "blur"));
  }
  _dispatchChangeEvent(e) {
    J(this, "nys-change", {
      id: this.id,
      name: this.name,
      files: this.files,
      items: this._selectedFiles,
      changedFiles: e
    });
  }
  _openFileDialog() {
    this.renderRoot.querySelector(
      ".hidden-file-input"
    )?.click();
  }
  _handlePostFileSelectionFocus() {
    if (this.multiple) {
      const e = this._innerNysButton;
      e && e.focus();
    } else
      this._focusFirstFileItemIfSingleMode();
  }
  async _focusFirstFileItemIfSingleMode() {
    if (!this.multiple) {
      await this.updateComplete;
      const t = this.renderRoot.querySelector(
        "nys-fileitem"
      )?.shadowRoot?.querySelector(
        ".file-item"
      );
      t && (t.setAttribute("tabindex", "-1"), t.focus());
    }
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  // Access the selected files & add new files to the internal list via the hidden <input type="file">
  async _handleFileChange(e) {
    const n = e.target.files, o = n ? Array.from(n) : [], r = await this._addFiles(o);
    this.requestUpdate(), r.length && this._dispatchChangeEvent(r), this._handlePostFileSelectionFocus();
  }
  _handleFileRemove(e) {
    const t = e.detail.filename, n = this._selectedFiles.find(
      (o) => o.file.name === t
    );
    if (this._selectedFiles = this._selectedFiles.filter(
      (o) => o.file.name !== t
    ), this._selectedFiles.length === 0) {
      const o = this.shadowRoot?.querySelector(
        "input"
      );
      o && (o.value = "");
    }
    this._setValue(), this._validate(), this.requestUpdate(), n && this._dispatchChangeEvent([n]);
  }
  _onDragOver(e) {
    this.disabled || (e.stopPropagation(), e.preventDefault(), this._dragActive || (this._dragActive = !0, this.requestUpdate()));
  }
  // Mostly used for styling purpose
  _onDragLeave(e) {
    this.disabled || (e.stopPropagation(), e.preventDefault(), e.currentTarget === e.target && (this._dragActive = !1, this.requestUpdate()));
  }
  async _onDrop(e) {
    if (this.disabled) return;
    e.preventDefault(), this._dragActive = !1, this.requestUpdate();
    const t = e.dataTransfer?.files;
    if (!t) return;
    const n = Array.from(t), o = this.multiple ? n : [n[0]], r = await this._addFiles(o);
    this.requestUpdate(), r.length && this._dispatchChangeEvent(r);
  }
  async _addFiles(e) {
    return (await Promise.all(
      e.map((n) => this._saveSelectedFiles(n))
    )).filter(
      (n) => n !== void 0
    );
  }
  render() {
    return y`<div
      class="nys-fileinput"
      @nys-file-remove=${this._handleFileRemove}
      @focusin=${this._handleFocusIn}
      @focusout=${this._handleBlur}
    >
      <nys-label
        id="${this.id}--label"
        label=${this.label}
        description=${this.description}
        flag=${this.required ? "required" : this.optional ? "optional" : ""}
        tooltip=${this.tooltip}
        ?inverted=${this.inverted}
        @nys-label-click=${this._openFileDialog}
      >
        <slot name="description" slot="description">${this.description}</slot>
      </nys-label>

      <input
        id=${this.id + "--native"}
        class="hidden-file-input"
        tabindex="-1"
        type="file"
        name=${this.name}
        accept=${this.accept}
        form=${_(this.form || void 0)}
        ?multiple=${this.multiple}
        ?required=${this.required}
        ?disabled=${this.disabled || !this.multiple && this._selectedFiles.length > 0}
        aria-labelledby=${_(
      this.label ? this.id + "--label" : void 0
    )}
        aria-label=${_(
      !this.label && this.ariaLabel ? this.ariaLabel : void 0
    )}
        aria-disabled="${this.disabled}"
        aria-hidden="true"
        @change=${this._handleFileChange}
        hidden
      />

      ${this.dropzone ? y`<div
            class="nys-fileinput__dropzone
            ${this._dragActive ? "drag-active" : ""}
            ${this._isDropDisabled ? "disabled" : ""}
            ${this.showError && !this._isDropDisabled ? "error" : ""}"
            @click=${this._isDropDisabled ? null : (e) => {
      e.target.closest("nys-button") || this._openFileDialog();
    }}
            @dragover=${this._isDropDisabled ? null : this._onDragOver}
            @dragleave=${this._isDropDisabled ? null : this._onDragLeave}
            @drop=${this._isDropDisabled ? null : this._onDrop}
          >
            ${this._dragActive ? y`<p>Drop file to upload</p>` : y` <nys-button
                    id="choose-files-btn-drag"
                    name="file-btn"
                    label=${this.multiple ? "Choose files" : "Choose file"}
                    variant="outline"
                    ?disabled=${this._isDropDisabled}
                    @nys-click="${(e) => {
      e.preventDefault(), e.stopPropagation(), this._openFileDialog();
    }}"
                  ></nys-button>
                  <p
                    id="${this.id}--dropzone-hint"
                    class="nys-fileinput__dropzone-hint"
                  >
                    or drag here
                  </p>`}
          </div>` : y`<nys-button
            id="choose-files-btn"
            name="file-btn"
            label=${this.multiple ? "Choose files" : "Choose file"}
            variant="outline"
            ?disabled=${this.disabled || !this.multiple && this._selectedFiles.length > 0}
            @nys-click=${this._openFileDialog}
          ></nys-button>`}
      ${this._selectedFiles.length > 0 ? y`<span class="nys-fileinput__selection sr-only">
            ${this._selectionSummary}
          </span>` : W}
      ${this.showError ? y`
            <nys-errormessage
              id=${this.id + "--error"}
              ?showError=${this.showError}
              errorMessage=${this.resolvedErrorMessage()}
            ></nys-errormessage>
          ` : W}
      ${this._selectedFiles.length > 0 ? y`
            <ul>
              ${this._selectedFiles.map(
      (e) => y`<li>
                    <nys-fileitem
                      filename=${e.file.name}
                      fieldLabel=${this.label || this.ariaLabel || ""}
                      status=${e.status}
                      progress=${e.progress}
                      errorMessage=${e.errorMsg || ""}
                    ></nys-fileitem>
                  </li>`
    )}
            </ul>
          ` : W}
    </div>`;
  }
};
Ar.styles = E(Ny), Ar.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let _e = Ar;
Oe([
  l({ type: String, reflect: !0 })
], _e.prototype, "id", 2);
Oe([
  l({ type: String, reflect: !0 })
], _e.prototype, "name", 2);
Oe([
  l({ type: String })
], _e.prototype, "label", 2);
Oe([
  l({ type: String })
], _e.prototype, "description", 2);
Oe([
  l({ type: Boolean })
], _e.prototype, "multiple", 2);
Oe([
  l({ type: String, reflect: !0 })
], _e.prototype, "form", 2);
Oe([
  l({ type: String })
], _e.prototype, "tooltip", 2);
Oe([
  l({ type: String })
], _e.prototype, "accept", 2);
Oe([
  l({ type: Boolean, reflect: !0 })
], _e.prototype, "disabled", 2);
Oe([
  l({ type: Boolean, reflect: !0 })
], _e.prototype, "required", 2);
Oe([
  l({ type: Boolean, reflect: !0 })
], _e.prototype, "optional", 2);
Oe([
  l({ type: Boolean })
], _e.prototype, "dropzone", 2);
Oe([
  l({ type: String, reflect: !0 })
], _e.prototype, "width", 2);
Oe([
  l({ type: Boolean, reflect: !0 })
], _e.prototype, "inverted", 2);
Oe([
  l({ type: String })
], _e.prototype, "errorMessage", 2);
Oe([
  l({ type: Boolean, reflect: !0, noAccessor: !0 })
], _e.prototype, "showError", 2);
Oe([
  l({ attribute: !1 })
], _e.prototype, "files", 1);
Oe([
  l({ attribute: !1 })
], _e.prototype, "value", 1);
customElements.get("nys-fileinput") || customElements.define("nys-fileinput", _e);
const Hy = `<svg xmlns="http://www.w3.org/2000/svg" width="91" height="55" viewBox="0 0 91 55" fill="none">
  <path d="M55.1158 7.50499L58.2905 12.6494V7.5189C58.2905 7.5189 58.6487 7.26356 59.5098 7.26356C60.3708 7.26356 60.7378 7.5189 60.7378 7.5189V16.4327C60.7378 16.4327 60.3942 16.689 59.5215 16.689C58.6487 16.689 58.3295 16.4605 58.3295 16.4605L55.1421 11.3171V16.4337C55.1421 16.4337 54.7848 16.69 53.9111 16.69C53.0374 16.69 52.7065 16.4337 52.7065 16.4337V7.51989C52.7065 7.51989 53.0384 7.26456 53.9248 7.26456C54.8112 7.26456 55.1148 7.50697 55.1148 7.50697L55.1158 7.50499Z" fill="white"/>
  <path d="M67.2209 12.5948H64.9063V14.8709H68.2538C68.2538 14.8709 68.5047 15.1531 68.5047 15.772C68.5047 16.391 68.2538 16.688 68.2538 16.688H62.4589V7.26257H67.9892C67.9892 7.26257 68.2538 7.54572 68.2538 8.17859C68.2538 8.81146 67.9892 9.09362 67.9892 9.09362H64.9063V10.7637H67.2209C67.2209 10.7637 67.4728 11.0598 67.4728 11.6787C67.4728 12.2977 67.2209 12.5948 67.2209 12.5948Z" fill="white"/>
  <path d="M71.4802 16.4327L68.9791 7.5189C68.9791 7.5189 69.3491 7.26356 70.2101 7.26356C71.0711 7.26356 71.4275 7.5189 71.4275 7.5189L72.6839 12.0434C72.7766 12.3802 72.8166 12.6365 72.8557 12.7845C72.8557 12.7428 72.9221 12.3663 73.0011 12.0573L74.0984 7.5189C74.0984 7.5189 74.5211 7.26356 75.1176 7.26356C75.7141 7.26356 76.084 7.5189 76.084 7.5189L77.3004 12.7845C77.3004 12.6623 77.3795 12.3255 77.4586 12.0573L78.756 7.5189C78.7686 7.5189 79.1132 7.26356 79.9596 7.26356C80.806 7.26356 81.1897 7.5189 81.1897 7.5189L78.6496 16.4327C78.6496 16.4327 78.2922 16.6751 77.4859 16.689C76.5468 16.689 76.2158 16.4327 76.2158 16.4327L75.223 12.2987C75.1449 11.9887 75.0902 11.6529 75.0785 11.5844L74.9184 12.2987L73.9266 16.4327C73.9266 16.4327 73.583 16.689 72.7092 16.689C71.8355 16.689 71.4802 16.4327 71.4802 16.4327Z" fill="white"/>
  <path d="M54.3485 19.2195L55.4331 21.1579C55.804 21.8176 56.0022 22.5587 56.0285 22.6521C56.0559 22.5587 56.2404 21.8315 56.624 21.1579L57.735 19.2195C57.735 19.2195 58.0659 18.9771 58.8723 18.9771C59.786 18.9771 60.1697 19.2861 60.1697 19.2861L57.2449 24.4295V28.1453C57.2449 28.1453 56.9013 28.4026 56.0276 28.4026C55.1539 28.4026 54.8239 28.1453 54.8239 28.1453V24.3898L51.8991 19.2871C51.8991 19.2871 52.2965 18.9781 53.2082 18.9781C53.9892 18.9781 54.3465 19.2205 54.3465 19.2205L54.3485 19.2195Z" fill="white"/>
  <path d="M64.6017 28.497C61.4788 28.497 60.117 26.6381 60.117 23.7033C60.117 20.7684 61.4798 18.8827 64.6017 18.8827C67.7237 18.8827 69.0865 20.7674 69.0865 23.7033C69.0865 26.6391 67.711 28.497 64.6017 28.497ZM64.6017 26.6778C65.9235 26.6778 66.6391 25.4667 66.6391 23.7033C66.6391 21.9398 65.9235 20.7138 64.6017 20.7138C63.2799 20.7138 62.5653 21.9398 62.5653 23.7033C62.5653 25.4667 63.2789 26.6778 64.6017 26.6778Z" fill="white"/>
  <path d="M72.844 28.1463C72.844 28.1463 72.4867 28.4036 71.6129 28.4036C70.7392 28.4036 70.4083 28.1463 70.4083 28.1463V19.3546C70.4083 19.3546 71.4011 18.8837 73.2266 18.8837C75.9913 18.8837 77.275 19.9607 77.275 21.8454C77.275 23.7301 75.8722 24.4563 75.7004 24.4712L77.8432 28.0936C77.5796 28.2675 76.8523 28.4026 76.3623 28.4026C75.7267 28.4026 75.225 28.1741 75.225 28.1741L73.6113 25.3068C73.5175 25.1041 73.3858 24.9561 73.1612 24.9561H72.844V28.1463ZM73.5322 20.7148C73.1349 20.7148 72.844 20.7952 72.844 20.7952V23.138H73.5049C74.4694 23.138 74.8413 22.4514 74.8413 21.9269C74.8413 21.2403 74.3786 20.7148 73.5322 20.7148Z" fill="white"/>
  <path d="M87.211 28.0787C87.211 28.0787 86.5901 28.4026 85.5836 28.4026C84.7236 28.4026 84.3663 28.1741 84.3663 28.1741L81.2317 23.8384V28.1463C81.2317 28.1463 80.9007 28.4036 80.027 28.4036C79.1533 28.4036 78.797 28.1463 78.797 28.1463V19.2344C78.797 19.2344 79.1533 18.9781 80.027 18.9781C80.9007 18.9781 81.2317 19.2344 81.2317 19.2344V23.4221L84.2618 19.2205C84.2618 19.2205 84.6182 18.9781 85.4782 18.9781C86.4701 18.9781 86.8684 19.3139 86.8684 19.3139L83.9045 23.4221L87.212 28.0797L87.211 28.0787Z" fill="white"/>
  <path d="M58.9806 31.3374C59.1515 32.1988 58.7014 32.8853 58.1987 33.0602C57.7096 32.7244 56.9296 32.4273 56.1096 32.4273C55.2895 32.4273 54.8122 32.7502 54.8122 33.2082C54.8122 33.6394 55.1958 33.7874 56.214 34.1252L57.4841 34.5415C58.8479 34.9985 59.6933 35.7 59.6933 37.1803C59.6933 38.8911 58.5823 40.2105 55.8831 40.2105C53.9912 40.2105 52.8256 39.5637 52.4029 39.1335C52.2711 38.5007 52.6137 37.7059 53.1057 37.4505C53.5284 37.7744 54.7848 38.3934 56.0676 38.3934C56.8359 38.3934 57.2596 38.1112 57.2596 37.5986C57.2596 37.2359 57.034 37.0064 56.5049 36.8306L54.3758 36.1719C53.2365 35.8073 52.3775 34.9737 52.3775 33.6126C52.3775 31.6732 53.6729 30.5973 56.0676 30.5973C57.5895 30.5973 58.4779 31.0145 58.9806 31.3374Z" fill="white"/>
  <path d="M60.3542 32.5227C60.3542 32.5227 60.1023 32.2534 60.1023 31.6067C60.1023 30.9599 60.3542 30.6906 60.3542 30.6906H67.5382C67.5382 30.6906 67.7901 30.9738 67.7901 31.6067C67.7901 32.2395 67.5382 32.5227 67.5382 32.5227H65.1562V39.8608C65.1562 39.8608 64.8136 40.1161 63.9525 40.1161C63.0915 40.1161 62.7088 39.8608 62.7088 39.8608V32.5227H60.3542Z" fill="white"/>
  <path d="M72.7502 30.9341L76.3232 39.8201C76.3232 39.8201 75.9659 40.1171 75.0658 40.1171C74.2321 40.1171 73.9032 39.8747 73.9032 39.8747L73.254 38.3258H69.8538L69.2446 39.8747C69.2446 39.8747 68.901 40.1171 68.081 40.1171C67.1819 40.1171 66.7972 39.8201 66.7972 39.8201L70.3702 30.9341C70.3702 30.9341 70.7002 30.6916 71.5592 30.6916C72.4183 30.6916 72.7502 30.9341 72.7502 30.9341ZM70.5674 36.5216H72.5394L71.8775 34.9051C71.7457 34.5822 71.5729 33.9226 71.5583 33.855C71.5329 33.9226 71.3337 34.5822 71.2156 34.9051L70.5674 36.5216Z" fill="white"/>
  <path d="M75.5949 32.5227C75.5949 32.5227 75.3431 32.2534 75.3431 31.6067C75.3431 30.9599 75.5949 30.6906 75.5949 30.6906H82.779C82.779 30.6906 83.0298 30.9738 83.0298 31.6067C83.0298 32.2395 82.779 32.5227 82.779 32.5227H80.397V39.8608C80.397 39.8608 80.0543 40.1161 79.1933 40.1161C78.3323 40.1161 77.9496 39.8608 77.9496 39.8608V32.5227H75.5949Z" fill="white"/>
  <path d="M88.9047 36.0228H86.5891V38.299H89.9356C89.9356 38.299 90.1875 38.5821 90.1875 39.2001C90.1875 39.8181 89.9356 40.1161 89.9356 40.1161H84.1408V30.6897H89.6711C89.6711 30.6897 89.9356 30.9728 89.9356 31.6057C89.9356 32.2385 89.6711 32.5217 89.6711 32.5217H86.5882V34.1908H88.9038C88.9038 34.1908 89.1547 34.4879 89.1547 35.1078C89.1547 35.7278 88.9038 36.0219 88.9038 36.0219L88.9047 36.0228Z" fill="white"/>
  <path d="M51.7107 54.9999C51.577 54.9999 51.4335 54.974 51.2939 54.8965C51.085 54.7803 50.9395 54.5876 50.8858 54.3551C50.8233 54.0868 50.8936 53.7868 51.082 53.5116L51.1426 53.4202C51.2041 53.3268 51.2685 53.2354 51.3407 53.1519C51.4218 53.0595 51.5047 52.995 51.5741 52.9493C51.5243 52.6691 51.5418 52.4267 51.5682 52.2061C51.5877 52.0233 51.6346 51.8683 51.6726 51.7451C51.6892 51.6925 51.7058 51.6388 51.7185 51.5812C51.8201 51.145 51.8855 50.7397 51.9206 50.3453C51.9528 49.9916 51.947 49.9846 51.8864 49.9061C51.7 49.6707 51.3847 49.5018 51.0498 49.3229C50.8878 49.2365 50.7286 49.1491 50.5754 49.0557C49.607 48.4536 48.6376 47.8505 47.6701 47.2465L47.3294 47.0339C47.2513 46.9862 47.1147 46.9156 46.9516 46.8282C45.8817 46.2659 45.172 45.8526 45.0539 45.2595C45.0363 45.173 44.9465 44.9644 44.884 44.864C44.8411 44.8611 44.7307 44.8521 44.6546 44.8471C44.3032 44.8183 43.7711 44.7726 43.3484 44.3196C43.2635 44.2272 43.1786 44.1408 43.1005 44.0583C42.5098 43.4443 42.0003 42.9148 41.9329 41.5993C41.9241 41.4275 41.9251 41.2506 41.928 41.0728C41.9339 40.5283 41.927 40.1836 41.7103 39.962C41.6078 39.8567 41.435 39.7862 41.2349 39.7037C40.9889 39.6034 40.7097 39.4881 40.45 39.2686C40.37 39.2 40.2792 39.1007 40.1776 38.9854C40.0712 38.8602 39.9082 38.6724 39.7969 38.6337C38.974 38.3436 37.986 38.3178 36.96 38.3178L3.07245 38.2909C2.85964 38.2909 2.66927 38.3138 2.48477 38.3347C2.07378 38.3823 1.60812 38.437 1.2313 38.0962C0.866192 37.7664 0.815429 37.2607 0.814452 36.8076L0.8125 34.3993C0.8125 34.2722 0.847644 34.147 0.913051 34.0387C1.22544 33.529 1.83265 33.2558 2.3686 33.0144C2.56872 32.924 2.77666 32.8316 2.88795 32.7571C3.17593 32.5623 3.43561 32.302 3.7109 32.0248C3.91688 31.8182 4.13068 31.6046 4.36887 31.4059C4.69786 31.1317 5.07078 30.931 5.43296 30.7372C5.74535 30.5703 6.03821 30.4124 6.24127 30.2395C6.38575 30.1173 6.49216 29.9146 6.61906 29.6792C6.75476 29.4238 6.90998 29.1337 7.15208 28.8804C7.41273 28.6081 7.7427 28.4194 8.03263 28.2535C8.69744 27.871 8.68182 27.8322 8.57736 27.5769C8.52855 27.4577 8.48072 27.3553 8.43972 27.2639C8.24447 26.8357 8.07754 26.4681 8.19078 25.7051C8.2025 25.6306 8.21616 25.5521 8.22983 25.4706C8.25619 25.3325 8.30305 25.0772 8.27571 25.0037C8.27571 25.0037 8.26204 24.9927 8.23471 24.9778C8.21128 24.9659 8.12928 24.9669 8.06875 24.9679C7.87448 24.9659 7.51914 24.9768 7.2497 24.6689C6.98124 24.3629 6.99686 23.9555 7.03982 23.6356C7.08179 23.3127 7.06032 23.1051 7.03982 22.9223C6.95684 22.1453 7.21358 21.7817 8.10097 21.424C10.7524 20.351 12.901 19.9884 14.8613 20.2805C14.9775 20.2974 15.1356 20.2656 15.3182 20.2269C15.5944 20.1702 15.9351 20.1017 16.312 20.1752L18.3952 20.5766C19.2475 20.7415 19.6653 20.9054 20.3047 21.4995C20.6327 21.8046 20.7655 21.7718 21.3327 21.5661C21.6168 21.4638 21.9399 21.3485 22.3323 21.2949C22.9727 21.2084 23.5731 21.2661 24.153 21.3227C24.4136 21.3475 24.6762 21.3734 24.9408 21.3843C25.2356 21.3952 25.6085 21.2561 25.9717 21.121C26.1318 21.0614 26.2889 21.0028 26.4412 20.9541C26.78 20.8468 27.0973 20.7991 27.4038 20.7514C27.5551 20.7266 27.7064 20.7037 27.8607 20.6729C27.8714 20.6531 27.8821 20.6332 27.8939 20.6113C27.9417 20.5249 27.9944 20.4345 28.0598 20.3411C28.3419 19.9497 28.7471 19.7003 29.0722 19.4966L29.2078 19.4122C29.5564 19.1916 29.8629 18.9879 30.105 18.7386C30.5423 18.2796 31.1232 18.3114 31.5108 18.3312C31.6455 18.3392 31.8495 18.3481 31.91 18.3223C32.1678 18.207 31.9413 17.3993 31.8065 16.9165C31.7119 16.5777 31.6299 16.2846 31.6133 16.0183C31.5664 15.2642 31.9764 14.7317 32.3064 14.3045C32.5651 13.9687 32.7213 13.7481 32.7164 13.5355C32.7164 13.4948 32.7027 13.4382 32.6851 13.3845C32.4587 13.4948 32.0955 13.6369 31.6796 13.4421C31.0129 13.1302 30.6468 12.0264 30.8508 11.3985C31.0197 10.8779 31.54 10.5421 31.9198 10.2957L32.0565 10.2053C32.3806 9.98471 32.7242 9.79792 33.0542 9.6181C33.5159 9.36873 33.9513 9.13227 34.2949 8.82726C34.4404 8.69711 34.5761 8.56994 34.7089 8.44376C35.0076 8.1626 35.3161 7.8715 35.6792 7.61319C35.7056 7.5188 35.728 7.34096 35.7437 7.22571C35.7729 7.00714 35.8022 6.78062 35.8803 6.5849C36.2513 5.64304 37.1592 4.90884 37.9597 4.25908C38.2252 4.04448 38.4771 3.84081 38.6743 3.65602C38.7992 3.53878 38.9222 3.42055 39.0452 3.30332C39.6388 2.73701 40.2509 2.15084 40.9967 1.68289C41.601 1.30536 42.3898 0.833439 43.1249 0.552274C44.0972 0.1807 44.5579 0.208518 45.4766 0.262168L45.6474 0.27111C47.3607 0.371455 49.1384 0.32476 50.8575 0.281045C51.7205 0.258194 52.5796 0.235343 53.4347 0.230376C53.6651 0.230376 54.0156 0.185667 54.3836 0.138972C55.6078 -0.0140291 56.994 -0.188888 57.7818 0.503592C58.1118 0.792705 58.2924 1.19806 58.3031 1.67594C58.311 2.05248 58.1567 2.33464 58.0435 2.54129C58.0064 2.60686 57.9527 2.7082 57.9458 2.74297C57.9488 2.73205 57.9849 2.78768 58.0103 2.82742C58.1362 3.01718 58.3686 3.37088 58.2748 3.89843C58.2397 4.10111 58.1811 4.3167 58.1216 4.53528C58.0464 4.81147 57.9693 5.09761 57.9624 5.31419C57.9498 5.69073 57.6335 5.99376 57.2703 5.97289C56.9013 5.95998 56.6104 5.64603 56.6231 5.26849C56.6367 4.89195 56.7392 4.50944 56.831 4.17264C56.8788 3.9948 56.9276 3.82094 56.9569 3.65502C56.9481 3.65502 56.9218 3.62323 56.8993 3.58746C56.791 3.42254 56.6065 3.14535 56.6065 2.73701C56.6065 2.36345 56.7607 2.08328 56.873 1.87862C56.9072 1.81702 56.9589 1.72462 56.9657 1.69084C56.9608 1.58354 56.9267 1.55274 56.9072 1.53685C56.5694 1.23979 55.2544 1.40372 54.5496 1.49313C54.1386 1.5438 53.752 1.59348 53.4435 1.59547C52.5971 1.60043 51.7439 1.62229 50.8907 1.64315C49.1442 1.68886 47.3382 1.73654 45.5722 1.63421L45.3985 1.62328C44.5345 1.57162 44.3022 1.55871 43.5964 1.82894C42.9618 2.07235 42.2101 2.5244 41.7006 2.84431C41.0699 3.23973 40.533 3.75338 39.9648 4.29683C39.8379 4.41804 39.712 4.53925 39.5831 4.65947C39.3479 4.87804 39.0794 5.09661 38.7953 5.32611C38.1237 5.87056 37.3642 6.48555 37.1231 7.09457C37.1065 7.14425 37.085 7.30221 37.0713 7.40753C37.0147 7.84666 36.9424 8.3931 36.5041 8.69016C36.1927 8.90277 35.9145 9.16704 35.6187 9.44523C35.4771 9.57935 35.3317 9.71546 35.1774 9.85257C34.7186 10.2629 34.1924 10.548 33.6838 10.8222C33.3675 10.9931 33.0698 11.1541 32.8033 11.3369C32.7554 11.3707 32.6978 11.4064 32.6373 11.4462C32.5114 11.5276 32.2332 11.7065 32.1346 11.8217C32.1424 11.8992 32.1726 12.0115 32.2117 12.1009C32.3757 12.0214 32.6041 11.924 32.8804 11.9459C33.6633 12.0135 34.0401 12.8937 34.0558 13.4988C34.0743 14.2191 33.677 14.7337 33.3587 15.145C33.0971 15.4868 32.9351 15.7074 32.9487 15.9319C32.9565 16.0511 33.0288 16.3114 33.0932 16.5419C33.3314 17.3933 33.7746 18.978 32.4479 19.5701C32.0965 19.7281 31.7314 19.7082 31.4375 19.6933C31.3126 19.6864 31.1046 19.6764 31.047 19.7023C30.7171 20.051 30.3227 20.3113 29.9166 20.5706L29.7692 20.663C29.5212 20.816 29.2654 20.976 29.1405 21.1488C29.1083 21.1935 29.0819 21.2412 29.0585 21.2859C28.9345 21.5085 28.7256 21.884 28.174 21.9993C27.9827 22.04 27.7943 22.0708 27.6059 22.0996C27.3364 22.1414 27.0807 22.1811 26.8386 22.2566C26.7087 22.2993 26.5711 22.35 26.4334 22.4017C25.9697 22.5745 25.4435 22.7732 24.8871 22.7474C24.5981 22.7355 24.3131 22.7087 24.027 22.6808C23.4989 22.6282 22.9981 22.5805 22.511 22.6481C22.2572 22.6828 22.0258 22.7653 21.7817 22.8537C21.1716 23.0733 20.3369 23.3733 19.4046 22.508C18.9927 22.1265 18.8267 22.049 18.1473 21.9178L16.065 21.5164C15.942 21.4936 15.775 21.5264 15.5818 21.5651C15.3289 21.6168 15.0136 21.6784 14.6719 21.6297C12.9508 21.3724 11.0218 21.7112 8.59689 22.6928C8.49829 22.7325 8.42703 22.7643 8.37431 22.7891C8.39579 22.9779 8.42312 23.2491 8.39091 23.6217C8.53343 23.6416 8.69353 23.6843 8.86047 23.7737C9.81228 24.2834 9.63461 25.256 9.5487 25.724C9.53601 25.7876 9.52528 25.8511 9.51551 25.9127C9.4628 26.2694 9.49501 26.3429 9.65511 26.6917C9.70392 26.798 9.75664 26.9162 9.81326 27.0543C10.3941 28.4681 9.28415 29.1039 8.68865 29.4447C8.46705 29.5719 8.23764 29.701 8.11268 29.8331C7.99944 29.9524 7.89987 30.1372 7.79541 30.3329C7.62945 30.6448 7.44104 30.9975 7.10522 31.2847C6.79088 31.5529 6.41894 31.7536 6.05871 31.9454C5.74144 32.1153 5.44077 32.2762 5.21623 32.464C5.02782 32.6219 4.84527 32.8048 4.65295 32.9985C4.34252 33.3085 4.02524 33.6294 3.62499 33.8976C3.41901 34.0347 3.17203 34.147 2.9104 34.2652C2.69661 34.3606 2.33443 34.5225 2.14992 34.6626L2.15383 36.8096C2.15383 36.8881 2.15578 36.9527 2.15871 37.0023C2.21533 36.9974 2.27586 36.9904 2.32662 36.9835C2.5287 36.9606 2.77959 36.9308 3.06952 36.9308L36.9581 36.9566C38.0573 36.9566 39.2141 36.9884 40.2304 37.3471C40.6755 37.5021 40.9801 37.8538 41.1812 38.0853C41.2281 38.1399 41.2681 38.1896 41.3052 38.2234C41.4018 38.3048 41.5551 38.3674 41.7328 38.441C42.0129 38.5562 42.3615 38.7003 42.6572 39.0043C43.2811 39.6411 43.2713 40.4469 43.2645 41.0927C43.2606 41.2417 43.2606 41.3897 43.2664 41.5328C43.3084 42.3326 43.5261 42.5581 44.0532 43.1055C44.1372 43.1929 44.2251 43.2853 44.3188 43.3847C44.3842 43.4542 44.5287 43.4701 44.761 43.491C45.0412 43.5138 45.3897 43.5417 45.6953 43.7751C46.0291 44.0275 46.2546 44.5888 46.3376 44.8809C46.5455 45.0846 47.2777 45.4711 47.5647 45.6211C47.7639 45.7264 47.9298 45.8158 48.0265 45.8754L48.3672 46.088C49.3346 46.6891 50.3011 47.2922 51.2705 47.8943C51.3993 47.9727 51.533 48.0463 51.6707 48.1188C52.0924 48.3443 52.5698 48.6006 52.9291 49.0567C53.3215 49.5544 53.2942 50.0045 53.259 50.4029C53.3156 50.2936 53.3781 50.1893 53.4513 50.0879C53.5841 49.8982 53.7393 49.7541 53.877 49.626C54.0136 49.4998 54.1073 49.4104 54.1396 49.3388C54.1132 49.2772 54.0527 49.1739 54.0117 49.1034C53.8487 48.8232 53.6271 48.4387 53.7315 47.9857C53.7725 47.8108 53.8789 47.6588 54.0283 47.5634C54.0849 47.5276 54.205 47.4591 54.3631 47.3717C54.5818 47.2495 55.1373 46.9405 55.475 46.71C54.9723 45.5913 55.1392 44.2163 55.2886 42.9843C55.3345 42.6038 55.3784 42.2451 55.3989 41.9222C55.4204 41.5467 55.7337 41.2606 56.1076 41.2834C56.4776 41.3063 56.7588 41.6301 56.7353 42.0057C56.7148 42.3693 56.667 42.7498 56.6182 43.1522C56.4776 44.3166 56.3165 45.637 56.833 46.3911C56.954 46.5669 56.994 46.7895 56.9452 47.0021C56.8417 47.4502 56.3898 47.7879 55.1958 48.4606C55.352 48.7308 55.5395 49.0904 55.4731 49.5167C55.4623 49.5812 55.4487 49.6428 55.4321 49.7015C55.766 49.5793 56.1154 49.464 56.4845 49.3577C57.8775 48.9543 59.3409 48.7745 61.225 48.7745C62.0587 48.7745 62.8006 48.5053 63.5874 48.2211C64.2103 47.9946 64.8546 47.7621 65.576 47.6508C66.1852 47.5555 66.5005 47.7562 66.7728 47.9688C66.8636 48.0403 66.93 48.09 67.0442 48.1357C67.3625 48.2619 67.7325 48.2211 68.1601 48.1754C68.5925 48.1277 69.0836 48.0731 69.5844 48.2042C69.8821 48.2837 70.09 48.5579 70.0861 48.8709C70.0744 50.0571 68.5076 50.5459 67.7549 50.7814L67.0384 51.0099C66.4985 51.1848 65.9567 51.3586 65.41 51.5176C65.1631 51.5881 64.918 51.6587 64.672 51.7223C64.3889 51.7948 64.099 51.9597 63.7944 52.1316C63.481 52.3094 63.1579 52.4922 62.786 52.6174C62.1426 52.83 61.4837 52.9413 60.6471 52.9761C60.4069 52.987 60.1746 53.0943 59.9295 53.2056C59.5674 53.3735 59.1154 53.5801 58.6107 53.4132C58.3949 53.3864 57.5534 53.6775 57.1502 53.8196C56.832 53.9289 56.5577 54.0242 56.3419 54.0759C55.598 54.2528 54.8415 54.3918 54.1103 54.527L53.5968 54.6223C53.1516 54.7058 52.7035 54.7922 52.2613 54.8926L52.2076 54.9085C52.0797 54.9482 51.9021 55.0038 51.7078 55.0038L51.7107 54.9999ZM53.0735 51.6746C53.0569 51.7471 53.0403 51.8196 53.0237 51.8941C53.0032 51.9806 52.9788 52.064 52.9544 52.1455C52.9281 52.2359 52.9066 52.3055 52.8988 52.3651C52.8793 52.5379 52.8773 52.6313 52.8978 52.7247C52.9495 52.9791 52.9388 53.1907 52.8949 53.3645C53.0482 53.3347 53.2024 53.3049 53.3566 53.2751L53.875 53.1808C54.5896 53.0486 55.3296 52.9125 56.0412 52.7436C56.1906 52.7078 56.4483 52.6194 56.7217 52.525C57.7721 52.1604 58.4994 51.9359 59.0295 52.1127C59.0646 52.1058 59.2559 52.0173 59.3828 51.9597C59.7001 51.8137 60.0945 51.6328 60.5924 51.611C61.3021 51.5812 61.8498 51.4908 62.372 51.3169C62.622 51.2345 62.8748 51.0914 63.1442 50.9374C63.5123 50.7298 63.892 50.5142 64.3469 50.3969C64.5793 50.3373 64.8136 50.2707 65.0459 50.2042C65.5789 50.0482 66.11 49.8773 66.6362 49.7064L67.1253 49.5514C66.9388 49.5246 66.7504 49.4779 66.56 49.4014C66.2672 49.2862 66.0836 49.1411 65.9616 49.0457C65.9313 49.0229 65.906 48.999 65.8757 48.9812C65.8737 48.9851 65.8405 48.9851 65.7781 48.9941C65.1845 49.0855 64.6281 49.2862 64.0394 49.4998C63.1794 49.8107 62.293 50.1326 61.2279 50.1326C59.4717 50.1326 58.1235 50.2966 56.8535 50.6642C55.7142 50.992 54.7868 51.3984 54.0166 51.9031C53.7901 52.0521 53.5001 52.0481 53.2776 51.8951C53.1917 51.8365 53.1214 51.76 53.0735 51.6716V51.6746Z" fill="white"/>
  <path d="M67.6348 51.8019C67.6348 51.8019 67.6173 51.782 67.6173 51.7303C67.6173 51.6787 67.6348 51.6588 67.6348 51.6588H68.5564C68.5564 51.6588 68.5749 51.6806 68.5749 51.7303C68.5749 51.78 68.5564 51.8019 68.5564 51.8019H68.1932V52.9205C68.1932 52.9205 68.1659 52.9404 68.0976 52.9404C68.0292 52.9404 67.998 52.9205 67.998 52.9205V51.8019H67.6348Z" fill="white"/>
  <path d="M69.4282 52.8659C69.4135 52.8748 69.3891 52.8858 69.3471 52.8858C69.3178 52.8858 69.2837 52.8798 69.27 52.8659L68.9889 52.1476C68.9723 52.1088 68.9459 52.0323 68.944 52.0214C68.944 52.0264 68.9371 52.1277 68.9332 52.1565L68.8815 52.9205C68.8815 52.9205 68.8561 52.9404 68.7858 52.9404C68.7155 52.9404 68.6862 52.9205 68.6862 52.9205L68.7839 51.6787C68.7839 51.6787 68.8112 51.6588 68.8776 51.6588C68.9518 51.6588 68.9781 51.6787 68.9781 51.6787L69.3042 52.5162L69.3471 52.6533C69.3481 52.6473 69.3774 52.5559 69.392 52.5162L69.7181 51.6787C69.7181 51.6787 69.7464 51.6588 69.8206 51.6588C69.886 51.6588 69.9124 51.6787 69.9124 51.6787L70.01 52.9205C70.01 52.9205 69.9807 52.9404 69.9104 52.9404C69.8401 52.9404 69.8167 52.9205 69.8167 52.9205L69.763 52.1546L69.7523 52.0194C69.7523 52.0194 69.722 52.1148 69.7093 52.1456L69.4282 52.8659Z" fill="white"/>
</svg>`, Uy = ':host{display:block;--_nys-globalheader-color: var( --nys-color-text-reverse, var(--nys-color-white, #ffffff) );--_nys-globalheader-link-color: var( --nys-color-link-reverse-neutral, var(--nys-color-white, #ffffff) );--_nys-globalheader-background-color: var( --nys-color-theme, var(--nys-color-state-blue-700, #154973) );--_nys-globalheader-gap: var(--nys-space-150, 12px);--_nys-globalheader-padding--gutter: var(--nys-space-250, 20px) var(--nys-space-250, 20px) var(--nys-space-200, 16px);--_nys-globalheader-font-family--menu: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-globalheader-line-height: normal;--_nys-globalheader-letter-spacing: normal;--_nys-globalheader-font-weight: var(--nys-font-weight-semibold, 600);--_nys-globalheader-max-width--content: var( --nys-max-width--content, var(--nys-globalheader-max-width--content, 1280px) );--_nys-globalheader-gap--text: var(--nys-space-100, 8px);--_nys-globalheader-font-size--heading: var( --nys-font-size-agency-xl, var(--nys-font-size-2xl, 22px) );--_nys-globalheader-font-size--subheading: var( --nys-font-size-agency-md, var(--nys-font-size-md, 16px) );--_nys-globalheader-font-family--headings: var( --nys-font-family-agency, "D Sari", Arial, sans-serif );--_nys-globalheader-line-height--menu: var(--nys-font-lineheight-ui-md, 24px);--_nys-globalheader-letter-spacing--menu: var( --nys-font-letterspacing-ui-md, var(--nys-font-letterspacing-400, .044px) );--_nys-globalheader-text-decoration-thickness--menu: var(--nys-size-2px, 2px);--_nys-globalheader-link-padding: var(--nys-space-300, 24px) var(--nys-space-200, 16px);--_nys-globalheader-font-size--menu-btn: var(--nys-font-size-ui-xs, 12px);--_nys-globalheader-line-height--menu-btn: var( --nys-font-lineheight-ui-xs, 20px );--_nys-globalheader-letter-spacing--menu-btn: var( --nys-font-letterspacing-ui-xs, .057px );--_nys-globalheader-border-color--menu: var(--nys-color-theme-mid, #457aa5);--_nys-globalheader-background-color--menu--hover: var( --nys-color-theme-strong, #0e324f );--_nys-globalheader-background-color--menu--active: var( --nys-color-theme-stronger, #081b2b )}:host([hidden]){display:none}a{color:var(--_nys-globalheader-color);text-decoration:none;font-family:var(--_nys-globalheader-font-family--menu);font-style:normal;font-weight:400;line-height:var(--_nys-globalheader-line-height--menu);letter-spacing:var(--_nys-globalheader-letter-spacing--menu)}::slotted([slot=user-actions]){display:flex;align-items:center;margin-inline-start:auto;--_nys-button-outline-color: var( --nys-color-ink-reverse, var(--nys-color-white, #ffffff) )}.nys-globalheader{position:relative;display:flex;padding:var(--_nys-globalheader-padding--gutter);background-color:var(--_nys-globalheader-background-color);color:var(--_nys-globalheader-color);width:100%;min-height:76px;box-sizing:border-box}a#nys-globalheader__logolink{outline-offset:var(--nys-space-2px, 2px);outline-color:var(--nys-color-ink-reverse, #ffffff);margin:auto 0}.nys-globalheader__logo svg{vertical-align:top;width:auto}.nys-globalheader__main-container{display:flex;margin:auto;gap:var(--_nys-globalheader-gap);max-width:var(--_nys-globalheader-max-width--content);width:100%}@media(min-width:1024px){.nys-globalheader__main-container{align-items:center}}.nys-globalheader__name-container{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:var(--_nys-globalheader-gap--text)}.nys-globalheader__name{margin:0;color:var(--_nys-globalheader-color);font-family:var(--_nys-globalheader-font-family--headings);font-size:var(--_nys-globalheader-font-size--heading);font-style:normal;font-weight:var(--_nys-globalheader-font-weight);line-height:var(--_nys-globalheader-line-height);letter-spacing:var(--_nys-globalheader-letter-spacing);overflow-wrap:break-word}.nys-globalheader__agencyName{font-size:var(--_nys-globalheader-font-size--subheading)}.nys-globalheader__agencyName.main{font-size:var(--_nys-globalheader-font-size--heading)}.nys-globalheader__name-container-link{display:flex;flex-direction:column;justify-content:center}.nys-globalheader__button-container{display:flex;justify-content:center;align-items:center}.nys-globalheader__mobile-menu-button{flex-direction:column;gap:3px;width:50px;height:50px;background-color:var(--_nys-globalheader-background-color);border:none;cursor:pointer;display:flex;justify-content:center;align-items:center;padding:0;color:var(--_nys-globalheader-color)}.nys-globalheader__mobile-menu-button-text{font-size:var(--_nys-globalheader-font-size--menu-btn);line-height:var(--_nys-globalheader-line-height--menu-btn);letter-spacing:var(--_nys-globalheader-letter-spacing--menu-btn)}@media(min-width:768px){:host{--_nys-globalheader-padding--gutter: var(--nys-space-250, 20px) var(--nys-size-400, 32px) var(--nys-size-200, 16px)}}@media(min-width:1024px){.nys-globalheader__button-container{display:none}:host{--_nys-globalheader-gap: var(--nys-space-500, 40px);--_nys-globalheader-padding--gutter: var(--nys-space-50, 4px) var(--nys-size-400, 32px) 0}}@media(min-width:1280px){:host{--_nys-globalheader-padding--gutter: var(--nys-space-50, 4px) var(--nys-space-800, 64px) 0}}', jy = '@charset "UTF-8";nys-globalheader:not(#_)>ul{list-style-type:none;padding:0;margin:0}nys-globalheader:not(#_)>ul li{display:block;margin:0;padding:0;box-sizing:border-box}nys-globalheader:not(#_)>ul a{color:var(--_nys-globalheader-color);text-decoration:none;font-family:var(--_nys-globalheader-font-family--menu);font-style:normal;font-weight:400;line-height:var(--_nys-globalheader-line-height--menu);letter-spacing:var(--_nys-globalheader-letter-spacing--menu)}nys-globalheader:not(#_)>ul a:visited{color:var(--_nys-globalheader-color)}nys-globalheader:not(#_)>ul a:hover,nys-globalheader:not(#_)>ul a:focus-visible{color:var(--_nys-globalheader-color);text-decoration:underline;text-decoration-style:solid;text-decoration-skip-ink:auto;text-decoration-thickness:7%;text-underline-offset:auto;text-underline-position:from-font}nys-globalheader:not(#_)>ul a:focus{color:var(--_nys-globalheader-color)}nys-globalheader:not(#_)>ul a:active{color:var(--_nys-globalheader-color);text-decoration-thickness:var(--_nys-globalheader-text-decoration-thickness--menu)}nys-globalheader:not(#_)>ul li.active a{color:var(--_nys-globalheader-color);font-weight:700}nys-globalheader:not(#_)>ul li.active a:hover{text-decoration:none}@media not (min-width:1024px){nys-globalheader:not(#_)>ul{display:none}nys-globalheader:not(#_)[mobile-menu-open]>ul{display:flex;flex-direction:column;position:absolute;z-index:10;top:100%;left:0;width:fit-content;background-color:var(--_nys-globalheader-background-color)}nys-globalheader:not(#_)[mobile-menu-open]>ul li:first-child a{border-top:1px solid var(--_nys-globalheader-color)}nys-globalheader:not(#_)[mobile-menu-open]>ul li a{display:flex;padding:24px;align-items:center;gap:8px;align-self:stretch;border-bottom:1px solid var(--_nys-globalheader-border-color--menu);background-color:var(--_nys-globalheader-background-color)}nys-globalheader:not(#_)[mobile-menu-open]>ul li a:hover,nys-globalheader:not(#_)[mobile-menu-open]>ul li a:focus-visible{color:var(--_nys-globalheader-color);background-color:var(--_nys-globalheader-background-color--menu--hover)}nys-globalheader:not(#_)[mobile-menu-open]>ul li a:active{color:var(--_nys-globalheader-color);background-color:var(--_nys-globalheader-background-color--menu--active)}nys-globalheader:not(#_)[mobile-menu-open]>ul li.active a{border-left:8px solid var(--nys-color-theme-weak, #cddde9);border-bottom:1px solid var(--_nys-globalheader-border-color--menu)}}@media(min-width:1024px){nys-globalheader:not(#_)>ul{display:flex;flex-flow:row wrap;align-items:center}nys-globalheader:not(#_)>ul li{display:flex;align-items:center;padding:var(--_nys-globalheader-link-padding)}nys-globalheader:not(#_)>ul li.active{border-bottom:8px solid var(--nys-color-theme-weak, #cddde9)}nys-globalheader:not(#_)>ul li.active a{margin-bottom:calc(-1 * var(--nys-space-100, 8px))}}';
var Wy = Object.defineProperty, go = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Wy(e, t, o), o;
};
let nr = null;
function Yy() {
  nr || typeof document > "u" || (nr = new CSSStyleSheet(), nr.replaceSync(jy), document.adoptedStyleSheets = [...document.adoptedStyleSheets, nr]);
}
const Gy = "[aria-current]:not([aria-current='false'])", jl = (s) => s.matches(Gy), Ky = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex^="-"])'
].join(", "), Zy = ".nys-globalheader__mobile-menu-button", Qy = "(min-width: 1024px)", Xy = "Site", Jy = (s) => s.getClientRects().length > 0, Oa = class Oa extends I {
  constructor() {
    super(...arguments), this.appName = "", this.agencyName = "", this.homepageLink = "", this.nysLogo = !1, this.landmarkLabel = "", this._isMobileMenuOpen = !1, this._hasLinkContent = !1, this._authorSetsCurrent = !1, this._desktopMedia = window.matchMedia(Qy), this._boundClickOutside = (e) => {
      if (!this._isMobileMenuOpen) return;
      e.composedPath().includes(this) || this._setMobileMenuOpen(!1);
    }, this._boundLinkClick = (e) => {
      if (this._authorSetsCurrent) return;
      const t = e.target.closest("a");
      if (!t) return;
      this._getAssignedLinks().forEach((o) => {
        const r = o === t;
        o.closest("li")?.classList.toggle("active", r), r ? o.setAttribute("aria-current", "page") : o.removeAttribute("aria-current");
      });
    }, this._boundBreakpointChange = (e) => {
      e.matches && this._setMobileMenuOpen(!1);
    }, this._boundKeyDown = (e) => {
      if (this._isMobileMenuOpen) {
        if (e.key === "Escape") {
          e.preventDefault(), this._setMobileMenuOpen(!1, !0);
          return;
        }
        e.key === "Tab" && this._trapMobileMenuFocus(e);
      }
    };
  }
  /**
   * Lifecycle Methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback(), Yy(), document.addEventListener("click", this._boundClickOutside), document.addEventListener("keydown", this._boundKeyDown), this._desktopMedia.addEventListener("change", this._boundBreakpointChange);
  }
  firstUpdated() {
    this.shadowRoot?.querySelector("slot")?.addEventListener("slotchange", () => this._handleListSlotChange()), this._handleListSlotChange(), this._navSlot?.addEventListener("click", this._boundLinkClick);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("click", this._boundClickOutside), document.removeEventListener("keydown", this._boundKeyDown), this._desktopMedia.removeEventListener(
      "change",
      this._boundBreakpointChange
    );
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  get _navSlot() {
    return this.shadowRoot?.querySelector('slot:not([name="user-actions"])') ?? null;
  }
  _getAssignedLinks() {
    const e = this._navSlot;
    return e ? e.assignedElements({ flatten: !0 }).flatMap((t) => Array.from(t.querySelectorAll("a"))) : [];
  }
  _highlightActiveLink() {
    const e = this._getAssignedLinks();
    if (this._authorSetsCurrent = e.some((o) => jl(o)), this._authorSetsCurrent) {
      e.forEach((o) => {
        o.closest("li")?.classList.toggle("active", jl(o));
      });
      return;
    }
    const t = window.location.pathname.replace(/\/+$/, "") || "/";
    let n = {
      a: null,
      length: 0
    };
    e.forEach((o) => {
      const r = this._normalizePath(o.getAttribute("href"));
      r && (r === "/" && t === "/" ? n = { a: o, length: 1 } : t.startsWith(r) && r.length > n.length && (n = { a: o, length: r.length }));
    }), e.forEach((o) => {
      const r = o === n.a;
      o.closest("li")?.classList.toggle("active", r), r ? o.setAttribute("aria-current", "page") : o.removeAttribute("aria-current");
    });
  }
  // Gets called when the slot content changes and directly appends the slotted elements into the shadow DOM
  async _handleListSlotChange() {
    const e = this._getAssignedLinks();
    this._highlightActiveLink(), await this.updateComplete, this._hasLinkContent = e.length > 0;
  }
  // Normalize paths so that links like "name", "/name/", and "/" match window.location.pathname.
  // This ensures consistent active-link behavior regardless of how hrefs are written.
  _normalizePath(e) {
    if (!e) return null;
    try {
      return new URL(e, window.location.origin).pathname.replace(/\/+$/, "") || "/";
    } catch {
      return null;
    }
  }
  _setMobileMenuOpen(e, t = !1) {
    this._isMobileMenuOpen = e, this.toggleAttribute("mobile-menu-open", e), !e && t && this.updateComplete.then(() => this._menuButton?.focus());
  }
  _toggleMobileMenu() {
    this._setMobileMenuOpen(!this._isMobileMenuOpen);
  }
  get _menuButton() {
    return this.shadowRoot?.querySelector(Zy) ?? null;
  }
  /**
   * Toggle first, then the menu's own links — the tab order a sighted keyboard
   * user sees, so the trap cycles in the order the menu reads.
   */
  _focusableMenuElements() {
    const e = this._navSlot, t = e ? e.assignedElements({ flatten: !0 }).flatMap(
      (n) => Array.from(n.querySelectorAll(Ky))
    ) : [];
    return [this._menuButton, ...t].filter(
      (n) => !!n && Jy(n)
    );
  }
  /**
   * The focused element, but only when it is one of the menu's own stops.
   *
   * `document.activeElement` reports the host for anything focused inside this
   * shadow root (the toggle button) or the links in the lightDOM.
   */
  _activeMenuElement(e) {
    let t = document.activeElement;
    return t === this && (t = this.shadowRoot?.activeElement), t && e.includes(t) ? t : null;
  }
  /**
   * Keeps Tab / Shift+Tab inside the open mobile menu (#1101).
   *
   * The open menu covers the page, so tabbing out of it silently moves focus to
   * content the user cannot see (WCAG 2.4.3, 2.1.2). Wrapping at both ends keeps
   * every stop reachable, and Escape (handled alongside this) is the documented
   * way out.
   */
  _trapMobileMenuFocus(e) {
    const t = this._focusableMenuElements();
    if (t.length === 0) return;
    const n = t[0], o = t[t.length - 1], r = this._activeMenuElement(t);
    if (!r) {
      e.preventDefault(), (e.shiftKey ? o : n).focus();
      return;
    }
    e.shiftKey && r === n ? (e.preventDefault(), o.focus()) : !e.shiftKey && r === o && (e.preventDefault(), n.focus());
  }
  _renderBrandMark() {
    return this.nysLogo ? y`${this._getNysLogo()}` : "";
  }
  _getNysLogo() {
    const n = new DOMParser().parseFromString(Hy, "image/svg+xml").documentElement;
    return n.id = "nys-unavheader__logo", n;
  }
  /**
   * Id of the element that names the banner landmark, or undefined when this
   * header carries no title to point at.
   *
   * The documented pairing puts this header below `nys-unavheader`, which leaves a
   * page with two `banner` landmarks. Naming each one keeps landmark navigation
   * useful instead of announcing "banner, banner" (axe `landmark-unique`). The name
   * references the visible title rather than repeating it in an `aria-label`, so it
   * cannot drift out of sync and is translated along with the rest of the page.
   */
  get _bannerLabelledBy() {
    if (!this._landmarkLabelOverride) {
      if (this.appName?.trim()) return `${this.id}-appname`;
      if (this.agencyName?.trim()) return `${this.id}-agencyname`;
    }
  }
  /** The author's landmark name, or undefined when they gave none. */
  get _landmarkLabelOverride() {
    return this.landmarkLabel?.trim() || void 0;
  }
  /**
   * Literal name for the banner: the author's override, or the "Site" default when
   * there is no visible title to reference. Undefined whenever `_bannerLabelledBy`
   * has something to point at, so the landmark never carries both.
   */
  get _bannerLabel() {
    return this._landmarkLabelOverride ? this._landmarkLabelOverride : this._bannerLabelledBy ? void 0 : Xy;
  }
  _renderNames() {
    const e = !!this.appName?.trim(), t = !!this.agencyName?.trim();
    return y`<div class="nys-globalheader__name-container">
      ${e ? y`<div
            id="${this.id}-appname"
            class="nys-globalheader__appName nys-globalheader__name"
          >
            ${this.appName}
          </div>` : W}
      ${t ? y`<div
            id="${this.id}-agencyname"
            class="nys-globalheader__agencyName nys-globalheader__name ${e ? "" : "main"}"
          >
            ${this.agencyName}
          </div>` : W}
    </div>`;
  }
  render() {
    return y`
      <header
        class="nys-globalheader"
        aria-labelledby=${_(this._bannerLabelledBy)}
        aria-label=${_(this._bannerLabel)}
      >
        <div class="nys-globalheader__main-container">
          ${this._hasLinkContent ? y` <div class="nys-globalheader__button-container">
                <button
                  class="nys-globalheader__mobile-menu-button"
                  aria-expanded="${this._isMobileMenuOpen}"
                  aria-controls="${this.id}-nav"
                  @click="${this._toggleMobileMenu}"
                >
                  <nys-icon
                    name="${this._isMobileMenuOpen ? "close" : "menu"}"
                    size="32"
                    label="${this._isMobileMenuOpen ? "close" : "menu"} icon"
                  ></nys-icon>
                  <span class="nys-globalheader__mobile-menu-button-text"
                    >${this._isMobileMenuOpen ? "CLOSE" : "MENU"}</span
                  >
                </button>
              </div>` : ""}
          ${this._renderBrandMark()}
          ${this.homepageLink?.trim() ? y`<a
                class="nys-globalheader__name-container-link"
                href=${this.homepageLink?.trim()}
              >
                ${this._renderNames()}
              </a>` : this._renderNames()}
          <nav
            id="${this.id}-nav"
            class="nys-globalheader__content"
            aria-label="Primary"
            ?hidden="${!this._hasLinkContent}"
          >
            <slot @slotchange="${this._handleListSlotChange}"></slot>
          </nav>
          <slot name="user-actions"></slot>
        </div>
      </header>
    `;
  }
};
Oa.styles = E(Uy);
let Wt = Oa;
go([
  l({ type: String })
], Wt.prototype, "appName");
go([
  l({ type: String })
], Wt.prototype, "agencyName");
go([
  l({ type: String })
], Wt.prototype, "homepageLink");
go([
  l({ type: Boolean })
], Wt.prototype, "nysLogo");
go([
  l({ type: String })
], Wt.prototype, "landmarkLabel");
go([
  C()
], Wt.prototype, "_isMobileMenuOpen");
go([
  C()
], Wt.prototype, "_hasLinkContent");
customElements.get("nys-globalheader") || customElements.define("nys-globalheader", Wt);
/*!
   * █▄  █  █   █  █▀▀▀█  █▀▀▄  █▀▀▀█
   * █ █ █  █▄▄▄█  ▀▀▀▄▄  █   █ ▀▀▀▄▄
   * █  ▀█    █    █▄▄▄█  █▄▄▀  █▄▄▄█
   *
   * Divider Component v1.25.0
   * Part of the New York State Design System
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
*/
/*!
  * New York State Design System v1.25.0
  * Description: A design system for New York State's digital products.
  * Repository: https://github.com/its-hcd/nysds
  * License: MIT
*/
let ep = 0;
function tp(s) {
  return `${s}-${Date.now()}-${ep++}`;
}
const np = (s) => {
  class e extends s {
    get idPrefix() {
      return this.localName || "nys-element";
    }
    ensureId() {
      this.id || (this.id = tp(this.idPrefix));
    }
    connectedCallback() {
      super.connectedCallback(), this.ensureId();
    }
  }
  return e;
}, op = (s) => {
  class e extends np(s) {
    constructor() {
      super(...arguments), this.__internals = null;
    }
    get internals() {
      if (this.__internals) return this.__internals;
      if (typeof this.attachInternals == "function")
        try {
          this.__internals = this.attachInternals();
        } catch {
          this.__internals = null;
        }
      return this.__internals;
    }
    get defaultRole() {
      return null;
    }
    setHostAria(n, o) {
      const r = this.internals;
      if (r && n in r) {
        r[n] = o;
        return;
      }
      const i = sp(n);
      o === null ? this.removeAttribute(i) : this.setAttribute(i, o);
    }
    reflectDefaultSemantics() {
      const n = this.defaultRole;
      n && this.setHostAria("role", n);
    }
    connectedCallback() {
      super.connectedCallback(), this.reflectDefaultSemantics();
    }
  }
  return e;
};
function sp(s) {
  if (s === "role") return "role";
  const e = s.replace(/^aria/, "");
  return "aria-" + e.charAt(0).toLowerCase() + e.slice(1);
}
const rp = /* @__PURE__ */ op(P), ip = ":host{display:block;--_nys-divider-size: var(--nys-size-1px, 1px);--_nys-divider-color: var(--nys-color-neutral-500, #797c7f);--_nys-divider-width: 100%}:host([hidden]){display:none}:host([inverted]){--_nys-divider-color: var(--nys-color-ink-reverse, #ffffff)}:host([subtle]){--_nys-divider-color: var(--nys-color-neutral-100, #e4e5e6)}.nys-divider{width:var(--_nys-divider-width);height:var(--_nys-divider-size);background-color:var(--_nys-divider-color);flex:1 0 0;margin:0;border:none}";
var ap = Object.defineProperty, Xc = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && ap(e, t, o), o;
};
const Jc = class extends rp {
  constructor() {
    super(...arguments), this.inverted = !1, this.subtle = !1;
  }
  /**
   * The host element IS the separator, so reflect role="separator" onto the host
   * via internals. A horizontal separator's implicit aria-orientation is
   * "horizontal", which matches this component, so no explicit orientation is set.
   */
  get defaultRole() {
    return "separator";
  }
  connectedCallback() {
    super.connectedCallback();
  }
  render() {
    return y`<hr
      class="nys-divider"
      role="presentation"
      aria-hidden="true"
    />`;
  }
};
Jc.styles = E(ip);
let ma = Jc;
Xc([
  l({ type: Boolean, reflect: !0 })
], ma.prototype, "inverted");
Xc([
  l({ type: Boolean, reflect: !0 })
], ma.prototype, "subtle");
customElements.get("nys-divider") || customElements.define("nys-divider", ma);
const lp = ':host{display:block;--_nys-globalfooter-color: var( --nys-color-text, var(--nys-color-neutral-900, #1b1b1b) );--_nys-globalfooter-background-color: var( --nys-color-theme-weaker, var(--nys-color-state-blue-50, #eff6fb) );--_nys-globalfooter-gap: var(--nys-space-300, 24px);--_nys-globalfooter-gap--heading-container: var(--nys-space-150, 12px);--_nys-globalfooter-padding--y: var(--nys-space-400, 32px);--_nys-globalfooter-padding--gutter: var(--nys-gutter-sm, 20px);--_nys-globalfooter-font-size--agency: var( --nys-font-size-agency-xl, var(--nys-font-size-2xl, 22px) );--_nys-globalfooter-font-size--link: var( --nys-font-size-body-md, var(--nys-font-size-md, 16px) );--_nys-globalfooter-line-height--agency: normal;--_nys-globalfooter-font-weight--regular: var(--nys-font-weight-regular, 400);--_nys-globalfooter-font-weight--semibold: var( --nys-font-weight-semibold, 600 );--_nys-globalfooter-max-width--content: var( --nys-max-width--content, var(--nys-globalfooter-max-width--content, 1280px) );--_nys-globalfooter-font-family--agency: var( --nys-font-family-agency, "D Sari", Arial, sans-serif );--_nys-globalfooter-column-gap: var(--nys-space-400, 32px);--_nys-globalfooter-row-gap: var(--nys-space-400, 32px);--_nys-globalfooter-line-height--link: var(--nys-font-lineheight-ui-md, 24px);--_nys-globalfooter-letter-spacing: var( --nys-font-letterspacing-ui-md, var(--nys-font-letterspacing-400, .044px) );--_nys-globalfooter-font-family--link: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-globalfooter-text-decoration-thickness: var(--nys-size-2px, 2px);--_nys-globalfooter-background--divider: var(--nys-color-theme, #154973);--_nys-globalfooter-margin--divider: var(--nys-space-50, 4px)}:host([hidden]){display:none}.nys-globalfooter{display:flex;padding:var(--_nys-globalfooter-padding--y) var(--_nys-globalfooter-padding--gutter);background-color:var(--_nys-globalfooter-background-color);color:var(--_nys-globalfooter-color);width:100%;box-sizing:border-box}.nys-globalfooter .nys-globalfooter__main-container{display:flex;flex-direction:column;margin:auto;gap:var(--_nys-globalfooter-gap);width:100%;max-width:var(--_nys-globalfooter-max-width--content)}.nys-globalfooter .nys-globalfooter__main-container .nys-globalfooter__heading-container{display:flex;flex-direction:column;gap:var(--_nys-globalfooter-gap--heading-container)}.nys-globalfooter .nys-globalfooter__main-container .nys-globalfooter__heading-container a{color:inherit;text-decoration:none;cursor:pointer}.nys-globalfooter .nys-globalfooter__main-container .nys-globalfooter__heading-container a:hover .nys-globalfooter__name,.nys-globalfooter .nys-globalfooter__main-container .nys-globalfooter__heading-container a:focus .nys-globalfooter__name{text-decoration:underline}.nys-globalfooter .nys-globalfooter__main-container .nys-globalfooter__heading-container a:focus-visible{outline:var(--nys-size-2px, 2px) solid var(--_nys-globalfooter-background--divider);outline-offset:var(--nys-space-50, 4px)}.nys-globalfooter .nys-globalfooter__main-container .nys-globalfooter__heading-container .nys-globalfooter__name{text-align:start;margin:0;color:var(--_nys-globalfooter-color);font-family:var(--_nys-globalfooter-font-family--agency);font-size:var(--_nys-globalfooter-font-size--agency);font-style:normal;font-weight:var(--_nys-globalfooter-font-weight--semibold);line-height:var(--_nys-globalfooter-line-height--agency);letter-spacing:normal}.nys-globalfooter .nys-globalfooter__main-container .nys-globalfooter__heading-container .nys-globalfooter__subheading{margin:0}.nys-globalfooter__content{width:100%}@media(min-width:768px){.nys-globalfooter__content ul{flex-direction:row}.nys-globalfooter__content ul li:has(span~ul){flex:1 0 205px}:host{--_nys-globalfooter-padding--gutter: var(--nys-gutter-lg, 32px);--_nys-globalfooter-row-gap: var(--nys-space-600, 48px)}}@media(min-width:1280px){:host{--_nys-globalfooter-padding--gutter: var(--nys-gutter-xl, 64px)}}', cp = "nys-globalfooter:not(#_) ul{list-style-type:none;padding:0;margin:0;display:flex;flex-flow:column wrap;gap:var(--_nys-globalfooter-row-gap) var(--_nys-globalfooter-column-gap)}nys-globalfooter:not(#_) li{margin:0;padding:0}nys-globalfooter:not(#_) a,nys-globalfooter:not(#_) span{color:var(--_nys-globalfooter-color);text-decoration:none;font-family:var(--_nys-globalfooter-font-family--link);font-size:var(--_nys-globalfooter-font-size--link);font-style:normal;font-weight:var(--_nys-globalfooter-font-weight--semibold);line-height:var(--_nys-globalfooter-line-height--link);letter-spacing:var(--_nys-globalfooter-letter-spacing)}nys-globalfooter:not(#_) ul li>span+ul li a{font-weight:var(--_nys-globalfooter-font-weight--regular)}nys-globalfooter:not(#_) a:visited{color:var(--_nys-globalfooter-color)}nys-globalfooter:not(#_) a:hover{color:var(--_nys-globalfooter-color);text-decoration:underline}nys-globalfooter:not(#_) a:focus,nys-globalfooter:not(#_) a:focus-visible{color:var(--_nys-globalfooter-color);text-decoration:none}nys-globalfooter:not(#_) a:active{text-decoration:underline;color:var(--_nys-globalfooter-color);text-decoration-thickness:var(--_nys-globalfooter-text-decoration-thickness)}nys-globalfooter:not(#_) ul li:has(span~ul){flex:1;display:flex;flex-direction:column}nys-globalfooter:not(#_) ul:has(li>span~ul){--_nys-globalfooter-column-gap: var(--nys-space-500, 40px)}nys-globalfooter:not(#_) ul li>span~ul{display:flex;flex-direction:column;gap:var(--nys-space-200, 16px)}nys-globalfooter:not(#_) .divider{margin-top:var(--_nys-globalfooter-margin--divider);margin-bottom:var(--nys-space-300, 24px)}@media(min-width:768px){nys-globalfooter:not(#_) ul{flex-direction:row}nys-globalfooter:not(#_) ul li:has(span~ul){flex:1 0 205px}}";
var dp = Object.defineProperty, Oo = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && dp(e, t, o), o;
};
const up = "Site";
let or = null;
function hp() {
  or || typeof document > "u" || (or = new CSSStyleSheet(), or.replaceSync(cp), document.adoptedStyleSheets = [...document.adoptedStyleSheets, or]);
}
const Ra = class Ra extends I {
  constructor() {
    super(...arguments), this.id = "", this.agencyName = "", this.agencySubheading = "", this.homepageLink = "", this.landmarkLabel = "", this.slotHasContent = !0;
  }
  /**
   * Lifecycle Methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback(), hp();
  }
  firstUpdated() {
    this.shadowRoot?.querySelector("slot")?.addEventListener("slotchange", () => this._handleSlotChange()), this._handleSlotChange();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  // Gets called when the slot content changes.
  // Slotted elements stay in the light DOM (styled via adoptLightStyles) and projected in the <slot>.
  async _handleSlotChange() {
    const e = this.shadowRoot?.querySelector("slot");
    if (!e) return;
    const t = e?.assignedNodes({ flatten: !0 }).filter((r) => r.nodeType === Node.ELEMENT_NODE);
    await Promise.resolve(), this.slotHasContent = t.length > 0;
    const n = this.shadowRoot?.querySelector(
      ".nys-globalfooter__content"
    ), o = t?.some(
      (r) => r.tagName === "H4"
    );
    this.classList.toggle("columns", o), this.classList.toggle("small", !o), n?.classList.toggle("columns", o), n?.classList.toggle("small", !o), t.forEach((r) => {
      (r.tagName === "SPAN" ? [r] : Array.from(r.querySelectorAll("span"))).forEach((u) => {
        if (u.nextElementSibling?.tagName !== "NYS-DIVIDER") {
          const p = document.createElement("nys-divider");
          p.classList.add("divider"), u.insertAdjacentElement("afterend", p);
        }
      });
    });
  }
  /**
   * Id of the heading that names the contentinfo landmark, or undefined when no
   * agency name was given.
   *
   * The documented pairing puts this footer above `nys-unavfooter`, which leaves a
   * page with two `contentinfo` landmarks. Pointing at the visible heading rather
   * than repeating the agency name in an `aria-label` keeps the two in sync and lets
   * the name be translated along with the rest of the page.
   */
  get _contentinfoLabelledBy() {
    if (!this._landmarkLabelOverride)
      return this.agencyName?.trim() ? `${this.id}-name` : void 0;
  }
  /** The author's landmark name, or undefined when they gave none. */
  get _landmarkLabelOverride() {
    return this.landmarkLabel?.trim() || void 0;
  }
  /**
   * Literal name for the contentinfo: the author's override, or the "Site"
   * default when there is no agency heading to reference. Undefined whenever
   * `_contentinfoLabelledBy` has something to point at, so the landmark never
   * carries both.
   */
  get _contentinfoLabel() {
    return this._landmarkLabelOverride ? this._landmarkLabelOverride : this._contentinfoLabelledBy ? void 0 : up;
  }
  render() {
    const e = y`<h2
      id="${this.id}-name"
      class="nys-globalfooter__name"
    >
      ${this.agencyName}
    </h2>`;
    return y`
      <footer
        class="nys-globalfooter"
        aria-labelledby=${_(this._contentinfoLabelledBy)}
        aria-label=${_(this._contentinfoLabel)}
      >
        <div class="nys-globalfooter__main-container">
          <div class="nys-globalfooter__heading-container">
            ${this.homepageLink?.trim() ? y`<a href=${this.homepageLink?.trim()}>${e}</a>` : e}
            ${this.agencySubheading ? y`<p class="nys-globalfooter__subheading">
                  ${this.agencySubheading}
                </p>` : W}
          </div>
          ${this.slotHasContent ? y`<div class="nys-globalfooter__content">
                <slot @slotchange="${this._handleSlotChange}"></slot>
              </div>` : ""}
        </div>
      </footer>
    `;
  }
};
Ra.styles = E(lp);
let bn = Ra;
Oo([
  l({ type: String, reflect: !0 })
], bn.prototype, "id");
Oo([
  l({ type: String })
], bn.prototype, "agencyName");
Oo([
  l({ type: String })
], bn.prototype, "agencySubheading");
Oo([
  l({ type: String })
], bn.prototype, "homepageLink");
Oo([
  l({ type: String })
], bn.prototype, "landmarkLabel");
Oo([
  C()
], bn.prototype, "slotHasContent");
customElements.get("nys-globalfooter") || customElements.define("nys-globalfooter", bn);
const Fs = globalThis.__nysIconRegistry ??= /* @__PURE__ */ new Map(), So = globalThis.__nysIconWatchers ??= /* @__PURE__ */ new Map();
let Zi = null, Wl = null;
async function yp() {
  return Zi || (Wl ??= import("./nys-icon.library-z9T60opZ.js").then(
    (s) => Zi = s.default
  ), Wl);
}
function pp() {
  if (globalThis.__nysIconDefaultRegistered || Fs.has("default")) {
    globalThis.__nysIconDefaultRegistered = !0;
    return;
  }
  globalThis.__nysIconDefaultRegistered = !0, Fs.set("default", {
    resolver: async (s) => {
      if (!s) return;
      const t = (await yp())[s];
      return t ? { type: "svg", content: t } : void 0;
    }
  });
}
function uv(s, e) {
  Fs.set(s, e), So.get(s)?.forEach((t) => t.redraw());
}
function hv(s) {
  Fs.delete(s), So.get(s)?.forEach((e) => e.redraw());
}
function fp(s) {
  return pp(), Fs.get(s);
}
function Yl(s, e) {
  So.has(s) || So.set(s, /* @__PURE__ */ new Set()), So.get(s).add(e);
}
function Gl(s, e) {
  So.get(s)?.delete(e);
}
/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */
function Kl(s, e) {
  (e == null || e > s.length) && (e = s.length);
  for (var t = 0, n = Array(e); t < e; t++) n[t] = s[t];
  return n;
}
function bp(s, e) {
  var t = s == null ? null : typeof Symbol < "u" && s[Symbol.iterator] || s["@@iterator"];
  if (Array.isArray(s) && (t == null || t === (typeof Symbol < "u" && [][Symbol.iterator]) || t === []["@@iterator"])) return s;
  if (t != null) {
    var n, o, r, i, u = [], p = !0, b = !1;
    try {
      if (r = (t = t.call(s)).next, e !== 0) for (; !(p = (n = r.call(t)).done) && (u.push(n.value), u.length !== e); p = !0) ;
    } catch (g) {
      b = !0, o = g;
    } finally {
      try {
        if (!p && t.return != null && (i = t.return(), Object(i) !== i)) return;
      } finally {
        if (b) throw o;
      }
    }
    return u;
  }
}
function vp() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function _p(s, e) {
  return bp(s, e) || gp(s, e) || vp();
}
function gp(s, e) {
  if (s) {
    if (typeof s == "string") return Kl(s, e);
    var t = {}.toString.call(s).slice(8, -1);
    return t === "Object" && s.constructor && (t = s.constructor.name), t === "Map" || t === "Set" ? Array.from(s) : t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Kl(s, e) : void 0;
  }
}
const ed = Object.entries, mp = Object.keys, Zl = Object.setPrototypeOf, xp = Object.isFrozen, td = Object.getPrototypeOf, nd = Object.getOwnPropertyDescriptor;
let ke = Object.freeze, ie = Object.seal, $n = Object.create, od = typeof Reflect < "u" && Reflect, gr = od.apply, pa = od.construct;
ke || (ke = function(e) {
  return e;
});
ie || (ie = function(e) {
  return e;
});
gr || (gr = function(e, t) {
  for (var n = arguments.length, o = new Array(n > 2 ? n - 2 : 0), r = 2; r < n; r++) o[r - 2] = arguments[r];
  return e.apply(t, o);
});
pa || (pa = function(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++) n[o - 1] = arguments[o];
  return new e(...n);
});
const ot = K(Array.prototype.forEach), wp = K(Array.prototype.lastIndexOf), Ql = K(Array.prototype.pop), Cs = K(Array.prototype.push), Xl = K(Array.prototype.slice), kp = K(Array.prototype.splice), Ao = Array.isArray, Qi = xa(Set), Xi = K(Set.prototype.add), Es = K(Set.prototype.has), Cp = K(Set.prototype.delete), Ep = xa(Map), Jl = K(Map.prototype.get), ec = K(Map.prototype.set), yn = K(String.prototype.toLowerCase), Ji = K(String.prototype.toString), $p = K(String.prototype.match), $s = K(String.prototype.replace), ea = K(String.prototype.indexOf), Sp = K(String.prototype.trim), Ap = K(Number.prototype.toString), Dp = K(Boolean.prototype.toString), tc = typeof BigInt > "u" ? null : K(BigInt.prototype.toString), nc = typeof Symbol > "u" ? null : K(Symbol.prototype.toString), He = K(Object.prototype.hasOwnProperty), Ss = K(Object.prototype.toString), Lp = RegExp.prototype.test, ve = function(e, t) {
  return e instanceof RegExp && (e.lastIndex = 0), gr(Lp, e, [t]);
}, Ht = xa(TypeError);
function K(s) {
  return function(e) {
    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++) n[o - 1] = arguments[o];
    return gr(s, e, n);
  };
}
function xa(s) {
  return function() {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return pa(s, t);
  };
}
function B(s, e) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : yn;
  if (Zl && Zl(s, null), !Ao(e)) return s;
  let n = e.length;
  for (; n--; ) {
    let o = e[n];
    if (typeof o == "string") {
      const r = t(o);
      r !== o && (xp(e) || (e[n] = r), o = r);
    }
    s[o] = !0;
  }
  return s;
}
function Tp(s) {
  for (let e = 0; e < s.length; e++) He(s, e) || (s[e] = null);
  return s;
}
function mr(s) {
  const e = $n(null);
  for (const n of ed(s)) {
    var t = _p(n, 2);
    const o = t[0], r = t[1];
    He(s, o) && (Ao(r) ? e[o] = Tp(r) : r && typeof r == "object" && r.constructor === Object ? e[o] = mr(r) : e[o] = r);
  }
  return e;
}
function Ls(s) {
  const e = $n(null), t = mp(s);
  let n = t.length;
  for (; n--; ) e[t[n]] = s[t[n]];
  return e;
}
function zp(s) {
  switch (typeof s) {
    case "string":
      return s;
    case "number":
      return Ap(s);
    case "boolean":
      return Dp(s);
    case "bigint":
      return tc ? tc(s) : "0";
    case "symbol":
      return nc ? nc(s) : "Symbol()";
    case "undefined":
      return Ss(s);
    case "function":
    case "object": {
      if (s === null) return Ss(s);
      const e = s, t = wt(e, "toString");
      if (typeof t == "function") {
        const n = t(e);
        return typeof n == "string" ? n : Ss(n);
      }
      return Ss(s);
    }
    default:
      return Ss(s);
  }
}
function wt(s, e) {
  for (; s !== null; ) {
    const n = nd(s, e);
    if (n) {
      if (n.get) return K(n.get);
      if (typeof n.value == "function") return K(n.value);
    }
    s = td(s);
  }
  function t() {
    return null;
  }
  return t;
}
function Mp(s, e) {
  for (; s !== null; ) {
    const t = nd(s, e);
    if (t) return t.get ? K(t.get) : null;
    s = td(s);
  }
  return null;
}
function Ip(s) {
  if (!s) return !1;
  try {
    return ve(s, ""), !0;
  } catch {
    return !1;
  }
}
const oc = ke([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), ta = ke([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), na = ke([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), Op = ke([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), oa = ke([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), Rp = ke([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), sc = ke(["#text"]), rc = ke([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), sa = ke([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), ic = ke([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), sr = ke([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), Bp = ie(/{{[\w\W]*|^[\w\W]*}}/g), Pp = ie(/<%[\w\W]*|^[\w\W]*%>/g), Fp = ie(/\${[\w\W]*/g), ac = ie(/{{|}}|\${|<%|%>/), Np = ie(/[^\t\n\f\r ]/), lc = ie(/\u0000/g), qp = ie(/^data-[\-\w.\u00B7-\uFFFF]+$/), Vp = ie(/^aria-[\-\w]+$/), cc = ie(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Hp = ie(/^(?:\w+script|data):/i), Up = ie(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), jp = ie(/^html$/i), Wp = ie(/^[a-z][.\w]*(-[.\w]+)+$/i), ra = ie(/<[/\w!]/g), Yp = ie(/<[/\w]/g), Gp = ie(/<[/\w]|^-?>|--!?>|<!-$/g), Kp = ie(/<\/no(script|embed|frames)/i), dc = ie(/\/>/i), Zp = ie(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Qp = ie(/^[\r\n\t ]+/), j = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, Xp = ke(B({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Jp = ke(B({}, ["textarea", "title"])), ef = ke(B({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), tf = function() {
  return typeof window > "u" ? null : window;
}, nf = function(e, t) {
  if (typeof e != "object" || typeof e.createPolicy != "function") return null;
  let n = null;
  const o = "data-tt-policy-suffix";
  t && t.hasAttribute(o) && (n = t.getAttribute(o));
  const r = "dompurify" + (n ? "#" + n : "");
  try {
    return e.createPolicy(r, {
      createHTML(i) {
        return i;
      },
      createScriptURL(i) {
        return i;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + r + " could not be created."), null;
  }
}, uc = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, Cn = function(e, t, n, o) {
  return He(e, t) && Ao(e[t]) ? B(o.base ? Ls(o.base) : {}, e[t], o.transform) : n;
}, ia = function(e, t, n) {
  const o = He(e, t) ? e[t] : void 0;
  return o && typeof o == "object" ? mr(o) : n;
};
function sd() {
  let s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : tf();
  const e = (c) => sd(c);
  if (e.version = "3.5.1", e.removed = [], !s || !s.document || s.document.nodeType !== j.document || !s.Element)
    return e.isSupported = !1, e;
  let t = s.document;
  const n = t, o = n.currentScript, r = s.HTMLTemplateElement, i = s.Node, u = s.Element, p = s.NodeFilter, b = s.DOMParser, g = s.MutationObserver, x = s.trustedTypes, k = u.prototype, T = wt(k, "remove"), me = wt(k, "removeChild"), Fe = wt(k, "removeAttributeNode"), St = wt(k, "nextSibling"), Se = wt(k, "childNodes"), ce = wt(k, "parentNode"), Kt = wt(k, "shadowRoot"), Zt = wt(k, "attributes"), Ze = i && i.prototype ? wt(i.prototype, "nodeType") : null, Ne = i && i.prototype ? wt(i.prototype, "nodeName") : null, Pn = i && i.prototype ? wt(i.prototype, "ownerDocument") : null, O = function(a) {
    return Ze ? Ze(a) : a.nodeType;
  }, he = function(a) {
    return Ne ? Ne(a) : a.nodeName;
  }, Fn = Mp(k, "namespaceURI"), At = function(a) {
    return Fn ? Fn(a) : a.namespaceURI;
  }, Ur = function(a) {
    return O(a) === j.element ? Zt(a) : null;
  };
  if (typeof r == "function") {
    const c = t.createElement("template");
    c.content && c.content.ownerDocument && (t = c.content.ownerDocument);
  }
  let q, Qe = "", Nn, qo = !1, Dt = 0;
  const Vo = function() {
    if (Dt > 0) throw Ht('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, Lt = function(a) {
    Vo(), Dt++;
    try {
      return q.createHTML(a);
    } finally {
      Dt--;
    }
  }, Ho = function(a) {
    return q && Yn ? Lt(a) : a;
  }, jr = function(a) {
    Vo(), Dt++;
    try {
      return q.createScriptURL(a);
    } finally {
      Dt--;
    }
  }, Wr = function() {
    return qo || (Nn = nf(x, o), qo = !0), Nn;
  }, Qt = t, qn = Qt.implementation, Yr = Qt.createNodeIterator, Gr = Qt.createDocumentFragment, Kr = Qt.getElementsByTagName, Zr = n.importNode;
  let L = uc();
  e.isSupported = typeof ed == "function" && typeof ce == "function" && qn && qn.createHTMLDocument !== void 0;
  const Qr = Bp, Xr = Pp, Jr = Fp, ei = qp, ti = Vp, ni = Hp, oi = Up, si = Wp;
  let Uo = cc, $ = null;
  const Vn = B({}, [
    ...oc,
    ...ta,
    ...na,
    ...oa,
    ...sc
  ]);
  let S = null;
  const Hn = B({}, [
    ...rc,
    ...sa,
    ...ic,
    ...sr
  ]);
  let ye = null, Tt = null, jo = null;
  const Re = Object.seal($n(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let Wo = !0, Un = !0, Yo = !1, jn = !0, Ae = !1, Xe = !0, Je = !1, Xt = !1, Jt = null, en = null, Wn = !1, lt = !1, tn = !1, Yn = !1, Go = !0, Ko = !1;
  const Zo = "user-content-";
  let Gn = !0, Kn = !1, De = null, et = null, ct = !1, tt = null;
  const Qo = B({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let Xo = null;
  const Jo = B({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let es = null;
  const ts = B({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), nn = "http://www.w3.org/1998/Math/MathML", on = "http://www.w3.org/2000/svg", ne = "http://www.w3.org/1999/xhtml";
  let dt = ne, Zn = !1, ns = null;
  const ri = B({}, [
    nn,
    on,
    ne
  ], Ji), ii = ke(B({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Qn = null;
  const ai = ke(B({}, ["annotation-xml"]));
  let Xn = null;
  const li = ke($n(null)), ci = B({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let ut = null;
  const di = ["application/xhtml+xml", "text/html"], ui = "text/html";
  let A = null, zt = null, sn = null;
  const hi = t.createElement("form"), os = function(a) {
    return a instanceof RegExp || a instanceof Function;
  }, rn = function() {
    let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!a || typeof a != "object") && (a = {}), a = mr(a), ut = di.indexOf(a.PARSER_MEDIA_TYPE) === -1 ? ui : a.PARSER_MEDIA_TYPE, A = ut === "application/xhtml+xml" ? Ji : yn, $ = Cn(a, "ALLOWED_TAGS", Vn, { transform: A }), S = Cn(a, "ALLOWED_ATTR", Hn, { transform: A }), ns = Cn(a, "ALLOWED_NAMESPACES", ri, { transform: Ji }), es = Cn(a, "ADD_URI_SAFE_ATTR", ts, {
      transform: A,
      base: ts
    }), Xo = Cn(a, "ADD_DATA_URI_TAGS", Jo, {
      transform: A,
      base: Jo
    }), tt = Cn(a, "FORBID_CONTENTS", Qo, { transform: A }), Tt = Cn(a, "FORBID_TAGS", $n(null), { transform: A }), jo = Cn(a, "FORBID_ATTR", $n(null), { transform: A }), ct = He(a, "USE_PROFILES") ? a.USE_PROFILES && typeof a.USE_PROFILES == "object" ? mr(a.USE_PROFILES) : a.USE_PROFILES : !1, Wo = a.ALLOW_ARIA_ATTR !== !1, Un = a.ALLOW_DATA_ATTR !== !1, Yo = a.ALLOW_UNKNOWN_PROTOCOLS || !1, jn = a.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Ae = a.SAFE_FOR_TEMPLATES || !1, Xe = a.SAFE_FOR_XML !== !1, Je = a.WHOLE_DOCUMENT || !1, lt = a.RETURN_DOM || !1, tn = a.RETURN_DOM_FRAGMENT || !1, Yn = a.RETURN_TRUSTED_TYPE || !1, Wn = a.FORCE_BODY || !1, Go = a.SANITIZE_DOM !== !1, Ko = a.SANITIZE_NAMED_PROPS || !1, Gn = a.KEEP_CONTENT !== !1, Kn = a.IN_PLACE || !1, Uo = Ip(a.ALLOWED_URI_REGEXP) ? a.ALLOWED_URI_REGEXP : cc, dt = typeof a.NAMESPACE == "string" ? a.NAMESPACE : ne, Qn = ia(a, "MATHML_TEXT_INTEGRATION_POINTS", ii), Xn = ia(a, "HTML_INTEGRATION_POINTS", ai);
    const d = ia(a, "CUSTOM_ELEMENT_HANDLING", li);
    if (ye = $n(null), He(d, "tagNameCheck") && os(d.tagNameCheck) && (ye.tagNameCheck = d.tagNameCheck), He(d, "attributeNameCheck") && os(d.attributeNameCheck) && (ye.attributeNameCheck = d.attributeNameCheck), He(d, "allowCustomizedBuiltInElements") && typeof d.allowCustomizedBuiltInElements == "boolean" && (ye.allowCustomizedBuiltInElements = d.allowCustomizedBuiltInElements), ie(ye), Ae && (Un = !1), tn && (lt = !0), ct && ((He(a, "ALLOWED_TAGS") || He(a, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), $ = B({}, sc), S = $n(null), ct.html === !0 && (B($, oc), B(S, rc)), ct.svg === !0 && (B($, ta), B(S, sa), B(S, sr)), ct.svgFilters === !0 && (B($, na), B(S, sa), B(S, sr)), ct.mathMl === !0 && (B($, oa), B(S, ic), B(S, sr))), Re.tagCheck = null, Re.attributeCheck = null, He(a, "ADD_TAGS") && (typeof a.ADD_TAGS == "function" ? Re.tagCheck = a.ADD_TAGS : Ao(a.ADD_TAGS) && ($ === Vn && ($ = Ls($)), B($, a.ADD_TAGS, A))), He(a, "ADD_ATTR") && (typeof a.ADD_ATTR == "function" ? Re.attributeCheck = a.ADD_ATTR : Ao(a.ADD_ATTR) && (S === Hn && (S = Ls(S)), B(S, a.ADD_ATTR, A))), He(a, "ADD_FORBID_CONTENTS") && Ao(a.ADD_FORBID_CONTENTS) && (tt === Qo && (tt = Ls(tt)), B(tt, a.ADD_FORBID_CONTENTS, A)), Gn && ($["#text"] = !0), Je && B($, [
      "html",
      "head",
      "body"
    ]), $.table && ($.tbody = !0, delete Tt.tbody), a.TRUSTED_TYPES_POLICY) {
      if (typeof a.TRUSTED_TYPES_POLICY.createHTML != "function") throw Ht('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof a.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Ht('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const h = q;
      q = a.TRUSTED_TYPES_POLICY;
      try {
        Qe = Lt("");
      } catch (f) {
        throw q = h, f;
      }
    } else a.TRUSTED_TYPES_POLICY === null ? (q = void 0, Qe = "") : (q === void 0 && (q = Wr()), q && typeof Qe == "string" && (Qe = Lt("")));
    zt = ke(a);
  }, ss = B({}, [
    ...ta,
    ...na,
    ...Op
  ]), rs = B({}, [...oa, ...Rp]), yi = function(a, d, h) {
    return d === ne ? a === "svg" : d === nn ? a === "svg" && (h === "annotation-xml" || Qn[h]) : !!ss[a];
  }, pi = function(a, d, h) {
    return d === ne ? a === "math" : d === on ? a === "math" && Xn[h] : !!rs[a];
  }, fi = function(a, d, h) {
    return d === on && !Xn[h] || d === nn && !Qn[h] ? !1 : !rs[a] && (ci[a] || !ss[a]);
  }, bi = function(a) {
    const d = At(a), h = yn(he(a)), f = ce(a);
    let v = dt, m = "template";
    return f && O(f) === j.element && (v = At(f), m = yn(he(f))), ns[d] ? d === on ? yi(h, v, m) : d === nn ? pi(h, v, m) : d === ne ? fi(h, v, m) : ut === "application/xhtml+xml" : !1;
  }, qe = function(a) {
    Cs(e.removed, { element: a }), cs(a);
    try {
      ce(a).removeChild(a);
    } catch {
      if (T(a), !ce(a)) throw Ht("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, is = function(a, d, h) {
    try {
      Fe(a, d);
    } catch {
      try {
        a.removeAttribute(h);
      } catch {
      }
    }
  }, vi = function(a) {
    Mt(a);
    const d = Se(a);
    d && ot(Xl(d), (h) => {
      try {
        me(a, h);
      } catch {
      }
    }), O(a) === j.element && Jn(a, !1);
  }, ht = function(a, d, h) {
    if (!h) try {
      h = d.getAttributeNode(a);
    } catch {
      h = null;
    }
    if (Cs(e.removed, {
      attribute: h || null,
      from: d
    }), h) is(d, h, a);
    else try {
      d.removeAttribute(a);
    } catch {
    }
    if (a === "is")
      if (lt || tn) try {
        qe(d);
      } catch {
      }
      else try {
        d.setAttribute(a, "");
      } catch {
      }
  }, Jn = function(a, d) {
    const h = Zt(a);
    if (h)
      for (let f = h.length - 1; f >= 0; --f) {
        const v = h[f], m = v && v.name;
        typeof m == "string" && !(d && S[A(m)]) && is(a, v, m);
      }
  }, eo = function(a, d) {
    let h = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const f = [a];
    for (; f.length > 0; ) {
      const v = f.pop();
      if (d(v) === !1) continue;
      if (h && O(v) === j.element) {
        const w = Kt(v);
        yt(w) && f.push(w);
      }
      const m = Se(v);
      if (m) for (let w = m.length - 1; w >= 0; --w) f.push(m[w]);
    }
  }, Mt = function(a) {
    eo(a, (d) => {
      O(d) === j.element && Jn(d, !0);
    });
  }, to = function(a) {
    const d = [];
    return eo(a, (h) => {
      d.push(h);
    }, !0), d;
  }, _i = function(a) {
    let d = null;
    return g && ot(a, (h) => {
      O(h) === j.element && A(he(h)) === "selectedcontent" && (d = d || new g(() => {
      }), d.observe(h, { childList: !0 }));
    }), d;
  }, gi = function(a) {
    ot(a.takeRecords(), (d) => {
      ot(d.addedNodes, Mt), ot(d.removedNodes, Mt);
    }), a.disconnect();
  }, mi = function(a, d) {
    const h = Qi();
    ot(to(a), (f) => {
      O(f) === j.element && Xi(h, f);
    }), ot(d, (f) => {
      O(f) === j.element && !Es(h, f) && Jn(f, !0);
    });
  }, as = function(a, d) {
    let h = !1;
    return ot(e.removed, (f) => {
      f.element && (h = h || f.element === a, Mt(f.element));
    }), mi(a, d), h;
  }, no = function(a, d) {
    vi(a), as(a, d);
  }, ls = 8, xi = function(a, d) {
    const h = De;
    let f = null;
    const v = () => (f || (f = Qi(), ot(d, (m) => {
      Xi(f, m);
    })), f);
    for (let m = 0; ; m++) {
      const w = to(a), z = [a];
      let xe = !1;
      if (ot(w, (fe) => {
        O(fe) === j.documentFragment ? Cs(z, fe) : !xe && !Es(h, fe) && (xe = Es(v(), fe));
      }), !xe) return;
      if (m >= ls) throw Ht("the tree kept changing during in-place sanitization; refusing to return it");
      ot(z, (fe, Me) => {
        wi(fe, Me > 0, a, v());
      });
    }
  }, wi = function(a, d, h, f) {
    const v = an(a);
    let m;
    for (; m = v.nextNode(); )
      !Es(f, m) || Es(De, m) || (d && pe(L.uponSanitizeShadowNode, m, null), ro(m, h));
  }, ki = function(a) {
    if (!De) return;
    Xi(De, a);
    const d = Jl(et, a);
    if (d !== void 0) {
      if (d >= ls) throw Ht("the tree kept changing during in-place sanitization; refusing to return it");
      ec(et, a, d + 1);
    }
  }, cs = function(a) {
    De && (Cp(De, a), Jl(et, a) === void 0 && ec(et, a, 0));
  }, ds = function(a, d) {
    return Xe ? a === "patchsrc" ? !0 : a === "for" && d !== "label" && d !== "output" : !1;
  }, Ci = function(a) {
    Xe && eo(a, (d) => {
      const h = O(d);
      if (h === j.processingInstruction || h === j.comment && ve(Yp, d.data)) {
        try {
          T(d);
        } catch {
        }
        return !1;
      }
      if (h === j.element) {
        const f = d, v = A(he(d));
        try {
          f.hasAttribute && f.hasAttribute("patchsrc") && f.removeAttribute("patchsrc"), f.hasAttribute && f.hasAttribute("for") && ds("for", v) && f.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, us = function(a) {
    let d = null, h = null;
    if (Wn) a = "<remove></remove>" + a;
    else {
      const m = $p(a, Qp);
      h = m && m[0];
    }
    ut === "application/xhtml+xml" && dt === ne && (a = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + a + "</body></html>");
    const f = q ? Lt(a) : a;
    if (dt === ne) try {
      d = new b().parseFromString(f, ut);
    } catch {
    }
    if (!d || !d.documentElement) {
      d = qn.createDocument(dt, "template", null);
      try {
        d.documentElement.innerHTML = Zn ? Qe : f;
      } catch {
      }
    }
    const v = d.body || d.documentElement;
    return a && h && v.insertBefore(t.createTextNode(h), v.childNodes[0] || null), dt === ne ? Kr.call(d, Je ? "html" : "body")[0] : Je ? d.documentElement : v;
  }, an = function(a) {
    let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const h = Pn ? Pn(a) : a.ownerDocument;
    return Yr.call(h || a, a, (d ? 0 : p.SHOW_ELEMENT) | p.SHOW_COMMENT | p.SHOW_TEXT | p.SHOW_PROCESSING_INSTRUCTION | p.SHOW_CDATA_SECTION, null);
  }, ln = function(a) {
    return a = $s(a, Qr, " "), a = $s(a, Xr, " "), a = $s(a, Jr, " "), a;
  }, oo = function(a) {
    var d;
    so(a);
    const h = (d = a.querySelectorAll) === null || d === void 0 ? void 0 : d.call(a, "template");
    h && ot(h, (f) => {
      yt(f.content) && oo(f.content);
    });
  }, Ei = "table,tbody,thead,tfoot,tr,colgroup", $i = B({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), Si = function(a) {
    var d;
    if (ut === "application/xhtml+xml") return;
    const h = (d = a.querySelectorAll) === null || d === void 0 ? void 0 : d.call(a, Ei);
    !h || h.length === 0 || ot(h, (f) => {
      ot(Xl(Se(f)), (v) => {
        const m = O(v);
        if (!(m === j.text ? ve(Np, v.data) : m === j.element && !$i[yn(he(v))])) return;
        let w = f;
        for (; w && yn(he(w)) !== "table"; ) w = w === a ? null : ce(w);
        const z = w && w !== a ? ce(w) : null;
        if (z) try {
          z.insertBefore(v, w);
        } catch {
        }
      });
    });
  }, so = function(a) {
    Si(a), a.normalize();
    const d = an(a, !0);
    let h = null, f = d.nextNode();
    for (; f; ) {
      let v = f.data;
      if (ve(lc, v) && (v = $s(v, lc, ""), f.data = v), ve(ac, v) && (v = ln(v), f.data = v), v && O(f) === j.text) {
        if (h) {
          const m = h.data, w = m[m.length - 1] + v[0];
          ve(ac, w) && (h.data = ln(m + v[0]));
        }
        h = f;
      }
      f = d.nextNode();
    }
  }, cn = function(a) {
    const d = Ne ? Ne(a) : null;
    return typeof d != "string" || A(d) !== "form" ? !1 : typeof a.nodeName != "string" || typeof a.textContent != "string" || typeof a.removeChild != "function" || a.attributes !== Zt(a) || typeof a.removeAttribute != "function" || typeof a.removeAttributeNode != "function" || typeof a.getAttributeNode != "function" || typeof a.setAttribute != "function" || typeof a.namespaceURI != "string" || typeof a.insertBefore != "function" || typeof a.hasChildNodes != "function" || a.nodeType !== Ze(a) || a.childNodes !== Se(a);
  }, hs = function(a) {
    if (!Ze || typeof a != "object" || a === null) return null;
    try {
      const d = Ze(a);
      return typeof d == "number" ? d : null;
    } catch {
      return null;
    }
  }, yt = function(a) {
    return hs(a) === j.documentFragment;
  }, It = function(a) {
    return hs(a) !== null;
  };
  function pe(c, a, d) {
    c.length !== 0 && ot(c, (h) => {
      h.call(e, a, d, zt);
    });
  }
  const Ai = function(a, d) {
    const h = !!ef[d], f = !!Xp[d];
    return !h && !f && !Jp[d] || At(a) !== ne ? !1 : h ? a.hasChildNodes() : It(a.firstElementChild) ? !0 : f && typeof a.textContent == "string" && ve(ra, a.textContent);
  }, Di = function(a, d, h, f) {
    return !!(Xe && h === j.element && !(d === "body" && ce(a) === f) && a.hasChildNodes() && !It(a.firstElementChild) && ve(ra, a.textContent) && ve(ra, a.innerHTML) || Xe && h === j.element && Ai(a, d) || h === j.processingInstruction || Xe && h === j.comment && ve(Gp, a.data));
  }, dn = function(a, d) {
    if (a instanceof RegExp) return ve(a, d);
    if (a instanceof Function) {
      for (var h = arguments.length, f = new Array(h > 2 ? h - 2 : 0), v = 2; v < h; v++) f[v - 2] = arguments[v];
      return !!a(d, ...f);
    }
    return !1;
  }, Li = function(a, d, h) {
    if (!Tt[d] && fs(d) && dn(ye.tagNameCheck, d)) return !1;
    if (Gn && !tt[d] && !tt[yn(d)]) {
      const f = ce(a), v = Se(a);
      if (v && f && a !== h) {
        const m = v.length;
        for (let w = m - 1; w >= 0; --w) f.insertBefore(v[w], St(a));
      }
    }
    return qe(a), !0;
  }, ys = function(a, d, h, f) {
    return a.length === 0 ? d : d === h || d === f ? Ls(d) : d;
  }, Ot = function(a, d) {
    return a === d || ce(a) !== null ? !1 : (Kn && Mt(a), cs(a), !0);
  }, Ti = function(a, d) {
    if (ki(a), pe(L.beforeSanitizeElements, a, null), Ot(a, d)) return !0;
    if (cn(a))
      return qe(a), !0;
    const h = A(he(a)), f = O(a);
    if ($ = ys(L.uponSanitizeElement, $, Vn, Jt), pe(L.uponSanitizeElement, a, {
      tagName: h,
      allowedTags: $
    }), Ot(a, d)) return !0;
    if (Di(a, h, f, d))
      return qe(a), !0;
    if ((Tt[h] || !(Re.tagCheck instanceof Function && Re.tagCheck(h)) && !$[h]) && Li(a, h, d)) return !0;
    if (f === j.element && !bi(a) || (h === "noscript" || h === "noembed" || h === "noframes") && ve(Kp, a.innerHTML))
      return qe(a), !0;
    if (Ae && f === j.text) {
      const v = a.textContent, m = ln(v);
      v !== m && (Cs(e.removed, { element: a.cloneNode() }), a.textContent = m);
    }
    return pe(L.afterSanitizeElements, a, null), Ot(a, d);
  }, ps = function(a, d, h) {
    if (jo[d] || ds(d, a) || Go && (d === "id" || d === "name") && (h in t || h in hi)) return !1;
    const f = S[d] || Re.attributeCheck instanceof Function && Re.attributeCheck(d, a);
    if (Un && ve(ei, d) || Wo && ve(ti, d)) return !0;
    if (!f) return fs(a) && dn(ye.tagNameCheck, a) && dn(ye.attributeNameCheck, d, a) || d === "is" && ye.allowCustomizedBuiltInElements && dn(ye.tagNameCheck, h);
    if (es[d]) return !0;
    const v = $s(h, oi, "");
    return ve(Uo, v) || (d === "src" || d === "xlink:href" || d === "href") && a !== "script" && ea(h, "data:") === 0 && Xo[a] || Yo && !ve(ni, v) ? !0 : !h;
  }, zi = B({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), fs = function(a) {
    return !zi[yn(a)] && ve(si, a);
  }, Mi = function(a, d, h, f) {
    if (q && typeof x == "object" && typeof x.getAttributeType == "function" && !h) switch (x.getAttributeType(a, d)) {
      case "TrustedHTML":
        return Lt(f);
      case "TrustedScriptURL":
        return jr(f);
    }
    return f;
  }, Ii = function(a, d, h, f) {
    try {
      return h ? a.setAttributeNS(h, d, f) : a.setAttribute(d, f), cn(a) ? (qe(a), !1) : !0;
    } catch {
      return ht(d, a), !1;
    }
  }, bs = function(a, d) {
    return Xe && ve(Zp, d) ? !0 : yn(a) === "attributename" && ea(d, "href") !== -1;
  }, Oi = function(a, d) {
    if (pe(L.beforeSanitizeAttributes, a, null), Ot(a, d)) return;
    const h = Ur(a);
    if (!h || cn(a)) return;
    S = ys(L.uponSanitizeAttribute, S, Hn, en);
    const f = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: S,
      forceKeepAttr: void 0
    };
    let v = h.length;
    const m = A(he(a));
    for (; v--; ) {
      const w = h[v];
      if (!w) continue;
      const z = w.name, xe = w.namespaceURI, fe = w.value, Me = A(z), H = fe;
      let M = z === "value" ? H : Sp(H), de = !1;
      if (f.attrName = Me, f.attrValue = M, f.keepAttr = !0, f.forceKeepAttr = void 0, pe(L.uponSanitizeAttribute, a, f), M = f.attrValue, Ko && (Me === "id" || Me === "name") && ea(M, Zo) !== 0 && (ht(z, a, w), M = Zo + M, de = !0), bs(z, M)) {
        ht(z, a, w);
        continue;
      }
      if (!f.forceKeepAttr) {
        if (!f.keepAttr) {
          ht(z, a, w);
          continue;
        }
        if (!jn && ve(dc, M)) {
          ht(z, a, w);
          continue;
        }
        if (Ae && (M = ln(M)), !ps(m, Me, M)) {
          ht(z, a, w);
          continue;
        }
        M = Mi(m, Me, xe, M), M !== H && Ii(a, z, xe, M) && de && Ql(e.removed);
      }
    }
    pe(L.afterSanitizeAttributes, a, null), Ot(a, d);
  }, ro = function(a, d) {
    Ti(a, d), Oi(a, d), yt(a.content) && io(a.content);
  }, io = function(a) {
    let d = null;
    const h = an(a);
    for (pe(L.beforeSanitizeShadowDOM, a, null); d = h.nextNode(); )
      if (pe(L.uponSanitizeShadowNode, d, null), ro(d, a), O(d) === j.element) {
        const f = Kt(d);
        yt(f) && (ao(f), io(f));
      }
    Ae && so(a), pe(L.afterSanitizeShadowDOM, a, null);
  }, ao = function(a) {
    const d = [{
      node: a,
      shadow: null
    }];
    for (; d.length > 0; ) {
      const h = d.pop();
      if (h.shadow) {
        io(h.shadow);
        continue;
      }
      const f = h.node, v = O(f) === j.element, m = Se(f);
      if (m) for (let w = m.length - 1; w >= 0; --w) d.push({
        node: m[w],
        shadow: null
      });
      if (v) {
        const w = Ne ? Ne(f) : null;
        if (typeof w == "string" && A(w) === "template") {
          const z = f.content;
          yt(z) && d.push({
            node: z,
            shadow: null
          });
        }
      }
      if (v) {
        const w = Kt(f);
        yt(w) && d.push({
          node: null,
          shadow: w
        }, {
          node: w,
          shadow: null
        });
      }
    }
  }, Ri = function(a) {
    let d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, h = null, f = null, v = null, m = null;
    if (Zn = !a, Zn && (a = "<!-->"), typeof a != "string" && !It(a) && (a = zp(a), typeof a != "string"))
      throw Ht("dirty is not a string, aborting");
    if (!e.isSupported) return a;
    Xt ? ($ = Jt, S = en) : rn(d), sn = zt, e.removed = [];
    const w = Kn && typeof a != "string" && It(a);
    let z = [];
    const xe = De, fe = et;
    if (w) {
      Ci(a), z = to(a);
      const de = he(a);
      if (typeof de == "string") {
        const vs = A(de);
        if (!$[vs] || Tt[vs])
          throw no(a, z), Ht("root node is forbidden and cannot be sanitized in-place");
      }
      if (cn(a))
        throw no(a, z), Ht("root node is clobbered and cannot be sanitized in-place");
      De = Qi(), et = Ep();
    } else if (It(a)) {
      h = us("<!---->");
      const de = h.ownerDocument;
      f = de.importNode(a, !0);
      const vs = f.nodeType === j.element && At(f) === ne;
      vs && de.body && f.nodeName === "BODY" ? (de.documentElement.replaceChild(f, de.body), h = f) : vs && f.nodeName === "HTML" ? (de.replaceChild(f, de.documentElement), h = f) : h.appendChild(f), ao(h);
    } else {
      if (!lt && !Ae && !Je && a.indexOf("<") === -1) return Ho(a);
      if (h = us(a), !h) return lt ? null : Yn ? Qe : "";
    }
    h && Wn && qe(h.firstChild);
    const Me = w ? a : h;
    let H = null;
    try {
      w && (H = _i(z), ao(a));
      const de = an(Me);
      for (; v = de.nextNode(); ) ro(v, Me);
      w && xi(a, z);
    } catch (de) {
      throw w && no(a, z), de;
    } finally {
      H && gi(H), De = xe, et = fe;
    }
    if (w) {
      if (as(a, z)) throw Ht("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Ae && oo(a), a;
    }
    if (lt) {
      if (Ae && oo(h), tn)
        for (m = Gr.call(h.ownerDocument); h.firstChild; ) m.appendChild(h.firstChild);
      else m = h;
      return (S.shadowroot || S.shadowrootmode) && (m = Zr.call(n, m, !0)), m;
    }
    Ae && so(h);
    let M = Je ? h.outerHTML : h.innerHTML;
    return Je && $["!doctype"] && h.ownerDocument && h.ownerDocument.doctype && h.ownerDocument.doctype.name && ve(jp, h.ownerDocument.doctype.name) && (M = "<!DOCTYPE " + h.ownerDocument.doctype.name + `>
` + M), Ho(M);
  };
  return e.sanitize = function(c) {
    let a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const d = sn, h = $, f = S, v = e.removed;
    sn = null;
    try {
      return Ri(c, a);
    } finally {
      sn = d, d && (Xt || rn(d), $ = h, S = f, e.removed = v);
    }
  }, e.setConfig = function() {
    let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    rn(c), Xt = !0, Jt = $, en = S;
  }, e.clearConfig = function() {
    zt = null, Xt = !1, Jt = null, en = null, q = Nn, Qe = "";
  }, e.isValidAttribute = function(c, a, d) {
    zt || rn({});
    const h = A(c), f = A(a);
    return typeof d == "string" && (bs(a, d) || !jn && ve(dc, d)) ? !1 : ps(h, f, d);
  }, e.addHook = function(c, a) {
    typeof a == "function" && He(L, c) && Cs(L[c], a);
  }, e.removeHook = function(c, a) {
    if (He(L, c)) {
      if (a !== void 0) {
        const d = wp(L[c], a);
        return d === -1 ? void 0 : kp(L[c], d, 1)[0];
      }
      return Ql(L[c]);
    }
  }, e.removeHooks = function(c) {
    He(L, c) && (L[c] = []);
  }, e.removeAllHooks = function() {
    L = uc();
  }, e;
}
var of = sd();
const Os = /* @__PURE__ */ new Map(), fa = /* @__PURE__ */ new Map();
function rd(s, e) {
  const t = of.sanitize(s, {
    USE_PROFILES: { svg: !0, svgFilters: !0 },
    FORBID_TAGS: ["script", "use"],
    // <use> can SSRF to external hrefs
    FORBID_ATTR: ["onload", "onerror", "onbegin", "href", "xlink:href"]
  }), r = new DOMParser().parseFromString(t, "image/svg+xml").documentElement;
  if (!(r instanceof SVGElement))
    throw new Error(`Invalid SVG from ${e}`);
  return r;
}
async function sf(s) {
  const e = await fetch(s);
  if (!e.ok)
    throw new Error(`Failed to load icon: ${e.status}`);
  return rd(await e.text(), s);
}
async function hc(s) {
  return Os.has(s) || Os.set(s, sf(s)), (await Os.get(s)).cloneNode(!0);
}
function rf(s) {
  let e = fa.get(s);
  return e || (e = rd(s, "inline SVG source"), fa.set(s, e)), e.cloneNode(!0);
}
function yv(s) {
  s ? Os.delete(s) : (Os.clear(), fa.clear());
}
const af = ":host{display:inline-block;width:fit-content;height:fit-content;--_nys-icon-size: var( --nys-icon-size, .7em );box-sizing:content-box!important;vertical-align:middle}@supports (font-size: 1cap){:host{--_nys-icon-size: var(--nys-icon-size, 1cap)}}.nys-icon--svg{width:var(--_nys-icon-size, 1em);height:var(--_nys-icon-size, 1em);display:block;white-space:nowrap}.nys-icon--xs{width:calc(var(--_nys-icon-size) * .75);height:calc(var(--_nys-icon-size) * .75)}.nys-icon--sm{width:calc(var(--_nys-icon-size) * .875);height:calc(var(--_nys-icon-size) * .875)}.nys-icon--md{width:var(--_nys-icon-size);height:var(--_nys-icon-size)}.nys-icon--lg{width:calc(var(--_nys-icon-size) * 1.125);height:calc(var(--_nys-icon-size) * 1.125)}.nys-icon--xl{width:calc(var(--_nys-icon-size) * 1.25);height:calc(var(--_nys-icon-size) * 1.25)}.nys-icon--2xl{width:calc(var(--_nys-icon-size) * 1.5);height:calc(var(--_nys-icon-size) * 1.5)}.nys-icon--3xl{width:calc(var(--_nys-icon-size) * 1.875);height:calc(var(--_nys-icon-size) * 1.875)}.nys-icon--4xl{width:calc(var(--_nys-icon-size) * 2.25);height:calc(var(--_nys-icon-size) * 2.25)}.nys-icon--5xl{width:calc(var(--_nys-icon-size) * 3);height:calc(var(--_nys-icon-size) * 3)}.nys-icon--12{width:.75rem;height:.75rem}.nys-icon--14{width:.875rem;height:.875rem}.nys-icon--16{width:1rem;height:1rem}.nys-icon--18{width:1.125rem;height:1.125rem}.nys-icon--20{width:1.25rem;height:1.25rem}.nys-icon--24{width:1.5rem;height:1.5rem}.nys-icon--32{width:2rem;height:2rem}.nys-icon--40{width:2.5rem;height:2.5rem}.nys-icon--50{width:3.125rem;height:3.125rem}.nys-icon--flip-horizontal{transform:scaleX(-1)}.nys-icon--flip-vertical{transform:scaleY(-1)}.nys-icon--flip-both{transform:scale(-1)}:host([hidden]){display:none}";
var lf = Object.defineProperty, On = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && lf(e, t, o), o;
}, Sn;
const xn = (Sn = class extends I {
  constructor() {
    super(...arguments), this.name = "", this.library = "default", this.ariaLabel = "", this.rotate = "0", this.flip = "", this.color = "", this.size = "md", this._svg = null, this._loadSeq = 0, this._loadPromise = null;
  }
  /** Resolves when the current icon load (if any) is complete. */
  get updateComplete() {
    return (async () => {
      const e = await super.updateComplete;
      return await this._loadPromise, e;
    })();
  }
  connectedCallback() {
    super.connectedCallback(), this._reflectHostSemantics(), Yl(this.library, this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), Gl(this.library, this);
  }
  /** Called by the icon library registry when the current library changes. */
  redraw() {
    this._loadIcon();
  }
  /**
   * Lit calls firstUpdated after the first render, once all reactive
   * properties (including those set from the template) are resolved.
   * This guarantees the initial _loadIcon runs with the correct name
   * and library values, avoiding the race where updated() might not
   * fire for properties that equal their defaults.
   */
  firstUpdated() {
    this._loadIcon();
  }
  updated(e) {
    if (e.has("name") && !Sn._validName.test(this.name)) {
      console.warn(`nys-icon: invalid name "${this.name}" \u2014 ignored`), this._svg = null;
      return;
    }
    if (e.has("name") || e.has("library")) {
      if (e.has("library")) {
        const t = e.get("library");
        t && Gl(t, this), Yl(this.library, this);
      }
      this._loadIcon();
    }
    this._svg && (e.has("ariaLabel") || e.has("rotate") || e.has("flip") || e.has("color") || e.has("size")) ? this._applyAttributes(this._svg) : e.has("ariaLabel") && this._reflectHostSemantics();
  }
  _loadIcon() {
    const e = ++this._loadSeq;
    this._loadPromise = (async () => {
      const t = fp(this.library);
      if (!t || !this.name) {
        this._svg = null;
        return;
      }
      try {
        const n = await t.resolver(this.name);
        if (e !== this._loadSeq) return;
        if (!n) {
          this._svg = null;
          return;
        }
        const o = typeof n == "string" ? await hc(n) : n.type === "url" ? await hc(n.href) : rf(n.content);
        if (e !== this._loadSeq) return;
        t.mutator?.(o), this._applyAttributes(o), this._svg = o;
      } catch {
        e === this._loadSeq && (this._svg = null);
      }
    })();
  }
  _applyAttributes(e) {
    e.setAttribute("role", "img"), this.ariaLabel ? (e.setAttribute("aria-label", this.ariaLabel), e.removeAttribute("aria-hidden")) : (e.setAttribute("aria-hidden", "true"), e.removeAttribute("aria-label")), this.rotate && this.rotate !== "0" ? e.style.rotate = `${this.rotate}deg` : e.style.removeProperty("rotate"), e.style.color = this.color || "currentcolor", e.classList.add(`nys-icon--${this.size}`), e.classList.add("nys-icon--svg"), this.flip && e.classList.add(`nys-icon--flip-${this.flip}`), this._reflectHostSemantics();
  }
  /**
   * Reflects the icon's accessible state onto the host:
   * - Labeled icon  -> role="img" + aria-label, no aria-hidden.
   * - Decorative    -> aria-hidden="true", no role/label.
   *
   * These are reflected as host *attributes* (rather than via
   * ElementInternals) on purpose: aria-hidden / role / aria-label in
   * attribute form have universal, consistent assistive-technology support,
   * whereas AT support for these states set through ElementInternals is still
   * uneven across browser/screen-reader combinations. The host role/label
   * therefore depend on runtime state (ariaLabel), so defaultRole stays null.
   */
  _reflectHostSemantics() {
    this.ariaLabel ? (this.setAttribute("role", "img"), this.setAttribute("aria-label", this.ariaLabel), this.removeAttribute("aria-hidden")) : (this.removeAttribute("role"), this.removeAttribute("aria-label"), this.setAttribute("aria-hidden", "true"));
  }
  render() {
    return this._svg ? y`${this._svg}` : null;
  }
}, Sn.styles = E(af), Sn._validName = /^[a-zA-Z0-9_-]+$/, Sn);
On([
  l({ type: String, reflect: !0 })
], xn.prototype, "name");
On([
  l({ type: String, reflect: !0 })
], xn.prototype, "library");
On([
  l({ type: String })
], xn.prototype, "ariaLabel");
On([
  l({ type: String })
], xn.prototype, "rotate");
On([
  l({ type: String })
], xn.prototype, "flip");
On([
  l({ type: String })
], xn.prototype, "color");
On([
  l({ type: String })
], xn.prototype, "size");
On([
  C()
], xn.prototype, "_svg");
let cf = xn;
customElements.get("nys-icon") || customElements.define("nys-icon", cf);
const df = '@charset "UTF-8";:host{--_nys-iconlistitem-gap: var(--nys-space-150, 12px);--_nys-iconlistitem-align-items: center;--_nys-iconlistitem-font-family: var( --nys-font-family-ui, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif );--_nys-iconlistitem-font-size: var(--nys-font-size-ui-lg, 18px);--_nys-iconlistitem-font-style: normal;--_nys-iconlistitem-font-weight: 600;--_nys-iconlistitem-line-height: var( --nys-font-lineheight-ui-lg, 28px );--_nys-iconlistitem-letter-spacing: var( --nys-font-letterspacing-ui-lg, .028px );--_nys-iconlistitem-color: var(--nys-color-text, #1b1b1b);--_nys-iconlistitem-color--divider: var(--nys-color-neutral-100, #d0d0ce);--_nys-iconlistitem-width--divider: var(--nys-size-1px, 1px);--_nys-iconlistitem-spacing--divider: var(--nys-space-150, 12px);--_nys-iconlistitem-padding--icon: var(--nys-space-50, 4px);display:block}:host([data-has-secondary]){--_nys-iconlistitem-align-items: flex-start}:host([inverted]){--_nys-iconlistitem-color: var(--nys-color-text-reverse, #ffffff);--_nys-iconlistitem-color--divider: var(--nys-color-text-reverse, #ffffff)}.nys-iconlistitem{display:flex;gap:var(--_nys-iconlistitem-gap);align-items:var(--_nys-iconlistitem-align-items);padding-bottom:var(--_nys-iconlistitem-spacing--divider)}:host([divider]) .nys-iconlistitem{padding-bottom:var(--_nys-iconlistitem-spacing--divider);margin-bottom:var(--_nys-iconlistitem-spacing--divider);border-bottom:var(--_nys-iconlistitem-width--divider) solid var(--_nys-iconlistitem-color--divider)}.nys-iconlistitem__icon{padding:var(--_nys-iconlistitem-padding--icon);color:var(--_nys-iconlistitem-color)}.nys-iconlistitem__label{display:flex;flex-direction:column;font-family:var(--_nys-iconlistitem-font-family);font-size:var(--_nys-iconlistitem-font-size);font-style:var(--_nys-iconlistitem-font-style);font-weight:var(--_nys-iconlistitem-font-weight);line-height:var(--_nys-iconlistitem-line-height);letter-spacing:var(--_nys-iconlistitem-letter-spacing);color:var(--_nys-iconlistitem-color)}:host([hidden]){display:none}';
var uf = Object.defineProperty, wa = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && uf(e, t, o), o;
};
const Ba = class Ba extends I {
  constructor() {
    super(...arguments), this.icon = "", this.divider = !1, this.inverted = !1;
  }
  connectedCallback() {
    super.connectedCallback(), !this.hasAttribute("role") && this.parentElement?.tagName.toLowerCase() === "nys-iconlist" && this.setAttribute("role", "listitem");
  }
  _handleSecondarySlotChange(e) {
    const n = e.target.assignedNodes({ flatten: !0 }).length > 0;
    this.toggleAttribute("data-has-secondary", n);
  }
  render() {
    return y`
      <div class="nys-iconlistitem">
        ${this.icon ? y`<nys-icon
              name=${this.icon}
              size="20"
              class="nys-iconlistitem__icon"
            ></nys-icon>` : W}
        <div class="nys-iconlistitem__label">
          <slot></slot>
          <slot
            name="secondary"
            @slotchange=${this._handleSecondarySlotChange}
          ></slot>
        </div>
      </div>
    `;
  }
};
Ba.styles = E(df);
let Do = Ba;
wa([
  l({ type: String })
], Do.prototype, "icon");
wa([
  l({ type: Boolean, reflect: !0 })
], Do.prototype, "divider");
wa([
  l({ type: Boolean, reflect: !0 })
], Do.prototype, "inverted");
customElements.get("nys-iconlistitem") || customElements.define("nys-iconlistitem", Do);
const hf = "nys-iconlist{--_nys-iconlist-width: 100%;display:block;width:var(--_nys-iconlist-width)}nys-iconlist>:not(nys-iconlistitem){display:none}nys-iconlist[hidden]{display:none}";
var yf = Object.defineProperty, ka = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && yf(e, t, o), o;
};
let rr = null;
function pf() {
  rr || typeof document > "u" || (rr = new CSSStyleSheet(), rr.replaceSync(hf), document.adoptedStyleSheets = [...document.adoptedStyleSheets, rr]);
}
function ff() {
  return new Promise((s) => {
    typeof requestIdleCallback == "function" ? requestIdleCallback(() => s(), { timeout: 300 }) : typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => requestAnimationFrame(() => s())) : s();
  });
}
class qr extends I {
  constructor() {
    super(...arguments), this.id = "", this.divider = !1, this.inverted = !1, this._childObserver = new MutationObserver(() => {
      this._syncDividers(), this._syncInverted();
    }), this._warnedChildren = /* @__PURE__ */ new WeakSet(), this._firstUpdatePending = !0;
  }
  // The host must not be a shadow host: Chrome ≥150 demotes role="listitem"
  // on elements slotted into a shadow-host list, so the items have to be
  // direct DOM children of the element carrying role="list".
  createRenderRoot() {
    return this;
  }
  async scheduleUpdate() {
    this._firstUpdatePending && (this._firstUpdatePending = !1, await ff()), super.scheduleUpdate();
  }
  connectedCallback() {
    super.connectedCallback(), pf(), this.hasAttribute("role") || this.setAttribute("role", "list"), this._childObserver.observe(this, { childList: !0 }), this._syncDividers(), this._syncInverted();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._childObserver.disconnect();
  }
  firstUpdated(e) {
    super.firstUpdated(e), this.hasAttribute("role") || this.setAttribute("role", "list"), this._syncDividers();
  }
  updated(e) {
    super.updated(e), e.has("divider") && this._syncDividers(), e.has("inverted") && this._syncInverted();
  }
  _syncInverted() {
    Array.from(this.children).filter(
      (t) => t.tagName.toLowerCase() === "nys-iconlistitem"
    ).forEach((t) => {
      t.toggleAttribute("inverted", this.inverted);
    });
  }
  _syncDividers() {
    const e = Array.from(this.children).filter(
      (t) => t.tagName.toLowerCase() === "nys-iconlistitem"
    );
    Array.from(this.children).forEach((t) => {
      t.tagName.toLowerCase() !== "nys-iconlistitem" && !this._warnedChildren.has(t) && (this._warnedChildren.add(t), console.warn(
        `nys-iconlist: <${t.tagName.toLowerCase()}> is not a <nys-iconlistitem> and will be hidden (display: none), removing it from the accessibility tree. Only <nys-iconlistitem> elements are supported as children.`,
        t
      ));
    }), e.forEach((t, n) => {
      t.toggleAttribute("divider", this.divider && n < e.length - 1);
    });
  }
}
ka([
  l({ type: String, reflect: !0 })
], qr.prototype, "id");
ka([
  l({ type: Boolean, reflect: !0 })
], qr.prototype, "divider");
ka([
  l({ type: Boolean, reflect: !0 })
], qr.prototype, "inverted");
customElements.get("nys-iconlist") || customElements.define("nys-iconlist", qr);
const bf = ':host{display:block;--_nys-label-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-label-font-weight: var(--nys-font-weight-semibold, 600);--_nys-label-font-size: var(--nys-font-size-ui-md, 16px);--_nys-label-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-label-letter-spacing: var(--nys-font-letterspacing-ui-md, .044px);--_nys-label-color: var(--nys-color-text, #1b1b1b);--_nys-label-cursor: normal;--_nys-description-font-weight: var(--nys-font-weight-regular, 400);--_nys-description-font-style: normal;--_nys-description-font-color: var(--nys-color-text-weak, #4a4d4f);--_nys-required-font-color: var(--nys-color-danger, #b52c2c);--_nys-optional-font-weight: var(--nys-font-weight-regular, 400);--_nys-optional-font-color: var(--nys-color-text-weak, #4a4d4f);--_nys-label-gap: var(--nys-space-4px, 4px)}:host([hidden]){display:none}p{margin:0}.nys-label{display:flex;flex-direction:column;align-items:flex-start;font-family:var(--_nys-label-font-family);font-size:var(--_nys-label-font-size);line-height:var(--_nys-label-line-height);letter-spacing:var(--_nys-label-letter-spacing)}.nys-label *{cursor:var(--_nys-label-cursor)}.nys-label__label{display:flex;gap:var(--_nys-label-gap);text-align:start;font-weight:var(--_nys-label-font-weight);color:var(--_nys-label-color)}.nys-label__description{text-align:start;font-weight:var(--_nys-description-font-weight);font-style:var(--_nys-description-font-style);color:var(--_nys-description-font-color)}.nys-label__required{display:contents;font-weight:var(--_nys-label-font-weight);color:var(--_nys-required-font-color)}.nys-label__optional{display:contents;font-weight:var(--_nys-optional-font-weight);color:var(--_nys-optional-font-color)}.nys-label__tooltip-wrapper{display:flex;gap:2px;align-items:center}.nys-label.invert .nys-label__label,.nys-label.invert .nys-label__description,.nys-label.invert .nys-label__optional{color:var(--nys-color-text-reverse, #ffffff)}.nys-label.invert .nys-label__tooltip-icon{color:var(--nys-color-ink-reverse, #ffffff)}';
var vf = Object.defineProperty, Ro = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && vf(e, t, o), o;
};
let _f = 0;
const Pa = class Pa extends P {
  constructor() {
    super(...arguments), this.id = "", this.label = "", this.description = "", this.flag = "", this.inverted = !1, this.tooltip = "", this._labelInternals = typeof this.attachInternals == "function" ? this.attachInternals() : null;
  }
  get _hasDescription() {
    const e = this.querySelector('[slot="description"]');
    return !!this.description || !!e;
  }
  connectedCallback() {
    super.connectedCallback(), this.id || (this.id = `nys-label-${Date.now()}-${_f++}`);
  }
  updated() {
    this._labelInternals && (this._labelInternals.ariaLabel = this.label || null);
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  /**
   * While most components don't need to listen for this event.
   * Special components like "nys-fileinput" and "nys-toggle" need to listen for label to execute their specific functionalities.
   */
  _dispatchLabelClick() {
    this.dispatchEvent(
      new CustomEvent("nys-label-click", { bubbles: !0, composed: !0 })
    );
  }
  render() {
    return y`
      <div class="nys-label ${this.inverted ? "invert" : ""}">
        <div class="nys-label__tooltip-wrapper">
          <label class="nys-label__label" @click=${this._dispatchLabelClick}
            >${this.label}
            ${this.flag === "required" ? y`<div class="nys-label__required" aria-hidden="true">
                  *
                </div>` : ""}
            ${this.flag === "optional" ? y`<div class="nys-label__optional">(Optional)</div>` : ""}</label
          >
          ${this.tooltip ? y`<nys-tooltip
                  text="${this.tooltip}"
                  position="top"
                  focusable
                  ?inverted=${this.inverted}
                  for="tooltip-icon-${this.id}"
                >
                </nys-tooltip>
                <nys-icon
                  id="tooltip-icon-${this.id}"
                  name="info"
                  size="3xl"
                ></nys-icon> ` : ""}
        </div>
        ${this._hasDescription ? y`<p
              class="nys-label__description"
              @click=${this._dispatchLabelClick}
            >
              <slot name="description">${this.description}</slot>
            </p>` : ""}
      </div>
    `;
  }
};
Pa.styles = E(bf);
let vn = Pa;
Ro([
  l({ type: String, reflect: !0 })
], vn.prototype, "id");
Ro([
  l({ type: String })
], vn.prototype, "label");
Ro([
  l({ type: String })
], vn.prototype, "description");
Ro([
  l({ type: String })
], vn.prototype, "flag");
Ro([
  l({ type: Boolean, reflect: !0 })
], vn.prototype, "inverted");
Ro([
  l({ type: String })
], vn.prototype, "tooltip");
customElements.get("nys-label") || customElements.define("nys-label", vn);
const gf = ':host{display:block;--_nys-modal-width: 439px;--_nys-modal-min-width: 320px;--_nys-modal-border-radius: var(--nys-radius-lg, 8px);--_nys-modal-border-color: var(--nys-color-neutral-200, #bec0c1);--_nys-modal-border-width: 1px;--_nys-modal-background-color: var(--nys-color-surface, #ffffff);--_nys-modal-margin: var(--nys-space-250, 20px);--_nys-modal-padding: var(--nys-space-300, 24px);--_nys-modal-gap: var(--nys-space-200, 16px);--_nys-modal-background-color--overlay: var( --nys-color-black-transparent-700, rgba(27, 27, 27, .7) );--_nys-modal-gap--header: var(--nys-space-100, 8px);--_nys-modal-gap--footer: var(--nys-space-250, 20px);--_nys-modal-font-size: var( --nys-font-size-body-md, var(--nys-font-size-md, 16px) );--_nys-modal-font-size--subheader: var( --nys-font-size-body-lg, var(--nys-font-size-lg, 18px) );--_nys-modal-font-weight--header: var(--nys-font-weight-bold, 700);--_nys-modal-font-weight--subheader: var(--nys-font-weight-semibold, 600);--_nys-modal-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-modal-line-height--subheader: var(--nys-font-lineheight-body-lg, 28px);--_nys-modal-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) )}:host([hidden]){display:none}*{box-sizing:border-box}::slotted(*){max-width:100%;box-sizing:border-box}.nys-modal_body ::slotted(p){margin:0}.nys-modal_body ::slotted(:not(:first-child)){margin-top:var(--nys-space-200, 16px)}h2,p{flex:1;margin:0}.nys-modal-dialog{width:100%;height:100%;max-width:none;max-height:none;padding:0;border:0;background:transparent;color:inherit;overflow:visible}.nys-modal-dialog::backdrop{background:transparent}.nys-modal-overlay{position:fixed;top:0;left:0;width:100vw;height:100vh;display:flex;align-items:center;justify-content:center;z-index:1000;background:var(--_nys-modal-background-color--overlay)}.nys-modal{display:flex;flex-direction:column;max-height:calc(100vh - 2 * var(--_nys-modal-margin));margin:var(--_nys-modal-margin);padding:var(--_nys-modal-padding);gap:var(--_nys-modal-gap);width:var(--_nys-modal-width);border-radius:var(--_nys-modal-border-radius);border:var(--_nys-modal-border-width) solid var(--_nys-modal-border-color);font-family:var(--_nys-modal-font-family);font-size:var(--_nys-modal-font-size);line-height:var(--_nys-modal-line-height);background:var(--_nys-modal-background-color);position:relative;z-index:10000}.nys-modal_header{display:flex;flex-direction:column;align-items:flex-start;gap:var(--_nys-modal-gap--header)}.nys-modal_header p{font-size:var(--_nys-modal-font-size--subheader);font-weight:var(--_nys-modal-font-weight--subheader);line-height:var(--_nys-modal-line-height--subheader)}.nys-modal_header-inner{display:flex;align-items:center;justify-content:space-between;width:100%;font-weight:var(--_nys-modal-font-weight--header)}.nys-modal_body{display:flex;flex-direction:column;align-items:flex-start;min-height:0}.nys-modal_body-inner{overflow:auto;width:100%;max-height:100%}.nys-modal_body.hidden{display:none}.nys-modal_footer ::slotted(*){display:flex;flex-direction:column-reverse;justify-content:center;gap:var(--_nys-modal-gap--footer);align-self:stretch}.nys-modal_footer.hidden ::slotted(*){display:none}@media(min-width:480px){.nys-modal_footer ::slotted(*){flex-direction:row;justify-content:flex-end;align-items:center}.nys-modal{--_nys-modal-width: 439px}}@media(min-width:768px){.nys-modal{--_nys-modal-width: 600px}}@media(min-width:1024px){.nys-modal{--_nys-modal-width: 752px}}@media(min-width:1280px){.nys-modal{--_nys-modal-width: 840px}}';
var mf = Object.defineProperty, Rn = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && mf(e, t, o), o;
};
const Fa = class Fa extends I {
  /**
   * Lifecycle Methods
   * --------------------------------------------------------------------------
   */
  constructor() {
    super(), this.id = "", this.heading = "", this.ariaLabel = "", this.subheading = "", this.open = !1, this.mandatory = !1, this._actionButtonSlot = null, this._prevFocusedElement = null, this._originalHtmlOverflow = null, this._originalBodyOverflow = null, this._mobileMedia = window.matchMedia("(max-width: 480px)"), this.hasBodySlots = !1, this.hasActionSlots = !1, this._handleCancel = (e) => {
      this.mandatory && e.preventDefault();
    }, this._handleDialogClose = () => {
      this.open && (this.mandatory ? this._showDialog() : this._closeModal());
    }, this._handleBodySlotChange = async () => {
      const e = this.shadowRoot?.querySelector("slot");
      e && (this.hasBodySlots = e.assignedNodes({ flatten: !0 }).some(
        (t) => t.nodeType === Node.ELEMENT_NODE || t.textContent?.trim()
      ));
    }, this._updateSlottedButtonWidth = () => {
      if (!this._actionButtonSlot) return;
      const e = this._mobileMedia.matches;
      this._actionButtonSlot.assignedElements().forEach((t) => {
        t.querySelectorAll("nys-button").forEach((n) => {
          e ? n?.setAttribute("fullWidth", "") : n?.removeAttribute("fullWidth");
        });
      });
    }, this._handleKeydown = (e) => {
      if (this.open && (e.key === "Escape" && !this.mandatory && (e.preventDefault(), this._closeModal()), e.key === "Tab")) {
        const t = this.shadowRoot?.querySelector(".nys-modal");
        if (!t) return;
        const n = 'a[href], area[href], button:not([disabled]), details, iframe, object, input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [contentEditable="true"], [tabindex]:not([tabindex^="-"])', o = [], r = t.querySelector("nys-button");
        r && o.push(r);
        const i = Array.from(t.querySelectorAll("slot"));
        for (const u of i) {
          const p = u.assignedElements({ flatten: !0 });
          for (const b of p)
            b instanceof HTMLElement && b.matches(n) && o.push(b), b.querySelectorAll("nys-button").forEach(
              (g) => {
                o.push(g);
              }
            );
        }
        if (o.length > 0) {
          const u = o[0], p = o[o.length - 1];
          let b = document.activeElement, g = o.indexOf(
            b
          );
          if (e.shiftKey) {
            e.preventDefault();
            let x = g - 1;
            x < 0 && (x = o.length - 1), o[x].focus();
          } else
            b === p && (e.preventDefault(), u.focus());
        }
      }
    };
  }
  // Bound reference so the same function is used for both add/removeEventListener.
  // (Previously two distinct arrow wrappers were used, so the listener was never
  // actually removed on disconnect — a leak that left stale handlers firing.)
  // private _boundHandleKeydown = (e: KeyboardEvent) => this._handleKeydown(e);
  connectedCallback() {
    super.connectedCallback(), this._mobileMedia.addEventListener(
      "change",
      this._updateSlottedButtonWidth
    ), window.addEventListener("keydown", this._handleKeydown);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._restoreBodyScroll(), this._mobileMedia.removeEventListener(
      "change",
      this._updateSlottedButtonWidth
    ), window.removeEventListener("keydown", this._handleKeydown);
  }
  async updated(e) {
    const t = e.get("open");
    e.has("open") && (this.open ? (this._savePrevFocused(), this._hideBodyScroll(), this._showDialog(), this._dispatchOpenEvent(), this._focusOnModal()) : t && (this._restorePrevFocused(), this._restoreBodyScroll(), this._dispatchCloseEvent()));
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _showDialog() {
    const e = this.shadowRoot?.querySelector("dialog");
    e?.isConnected && !e.open && e.showModal();
  }
  _hideBodyScroll() {
    this._originalBodyOverflow === null && (this._originalBodyOverflow = document.body.style.overflow), this._originalHtmlOverflow === null && (this._originalHtmlOverflow = document.documentElement.style.overflow), document.body.style.overflow = "hidden", document.documentElement.style.overflow = "hidden";
  }
  _restoreBodyScroll() {
    this._originalBodyOverflow !== null && (document.body.style.overflow = this._originalBodyOverflow, this._originalBodyOverflow = null), this._originalHtmlOverflow !== null && (document.documentElement.style.overflow = this._originalHtmlOverflow, this._originalHtmlOverflow = null);
  }
  _savePrevFocused() {
    this._prevFocusedElement = document.activeElement;
  }
  _focusOnModal() {
    this.shadowRoot?.querySelector(".nys-modal")?.focus();
  }
  async _restorePrevFocused() {
    this._prevFocusedElement?.focus(), this._prevFocusedElement = null;
  }
  // Determines whether we hide the action buttons slot container based on if user put in action buttons
  async _handleActionSlotChange() {
    const e = this.shadowRoot?.querySelector(
      'slot[name="actions"]'
    );
    e && (this.hasActionSlots = e.assignedNodes({ flatten: !0 }).some(
      (t) => t.nodeType === Node.ELEMENT_NODE || t.textContent?.trim()
    ), this._actionButtonSlot = e, this._updateSlottedButtonWidth());
  }
  _dispatchOpenEvent() {
    this.dispatchEvent(
      new CustomEvent("nys-open", {
        detail: { id: this.id },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _dispatchCloseEvent() {
    this.dispatchEvent(
      new CustomEvent("nys-close", {
        detail: { id: this.id },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _getAriaDescribedBy() {
    const e = [];
    return this.subheading && e.push(`${this.id}-subheading`), this.hasBodySlots && e.push(`${this.id}-desc`), e.join(" ");
  }
  _closeModal() {
    this.open = !1;
  }
  render() {
    const e = !!this.heading?.trim(), t = e ? `${this.id}-heading` : void 0, n = e ? void 0 : this.ariaLabel?.trim() || void 0, o = this._getAriaDescribedBy() || void 0;
    return this.open ? y`<dialog
          class="nys-modal-dialog"
          aria-labelledby="${_(t)}"
          aria-label="${_(n)}"
          aria-describedby="${_(o)}"
          @cancel=${this._handleCancel}
          @close=${this._handleDialogClose}
        >
          <div class="nys-modal-overlay">
            <div class="nys-modal" tabindex="-1">
              <div class="nys-modal_header">
                <div class="nys-modal_header-inner">
                  ${e ? y`<h2 id="${this.id}-heading">${this.heading}</h2>` : ""}
                  ${this.mandatory ? "" : y`<nys-button
                        id="dismiss-modal"
                        circle
                        icon="close"
                        variant="ghost"
                        label="Close this window"
                        @nys-click=${this._closeModal}
                      ></nys-button>`}
                </div>
                ${this.subheading ? y`<p id="${this.id}-subheading">${this.subheading}</p>` : ""}
              </div>
              <div
                id="${this.id}-desc"
                class="nys-modal_body ${this.hasBodySlots ? "" : "hidden"}"
              >
                <div class="nys-modal_body-inner">
                  <slot @slotchange=${this._handleBodySlotChange}></slot>
                </div>
              </div>
              <div
                class="nys-modal_footer ${this.hasActionSlots ? "" : "hidden"}"
              >
                <slot
                  name="actions"
                  @slotchange=${this._handleActionSlotChange}
                ></slot>
              </div>
            </div>
          </div>
        </dialog>` : "";
  }
};
Fa.styles = E(gf);
let Pt = Fa;
Rn([
  l({ type: String, reflect: !0 })
], Pt.prototype, "id");
Rn([
  l({ type: String })
], Pt.prototype, "heading");
Rn([
  l({ type: String })
], Pt.prototype, "ariaLabel");
Rn([
  l({ type: String })
], Pt.prototype, "subheading");
Rn([
  l({ type: Boolean, reflect: !0 })
], Pt.prototype, "open");
Rn([
  l({ type: Boolean, reflect: !0 })
], Pt.prototype, "mandatory");
Rn([
  C()
], Pt.prototype, "hasBodySlots");
Rn([
  C()
], Pt.prototype, "hasActionSlots");
customElements.get("nys-modal") || customElements.define("nys-modal", Pt);
const xf = ':host{display:block;--_nys-onthispage-gap: var(--nys-space-150, 12px);--_nys-onthispage-border-radius: var(--nys-radius-round, 1776px);--_nys-onthispage-border-radius--item: var(--nys-radius-sm, 2px);--_nys-onthispage-padding-block--item: var(--nys-space-100, 8px);--_nys-onthispage-padding-inline-start--item: var(--nys-space-200, 16px);--_nys-onthispage-padding-inline-end--item: var(--nys-space-4px, 4px);--_nys-onthispage-border-width--item: var(--nys-size-50, 4px);--_nys-onthispage-border-color--item: var(--nys-color-neutral-50, #ededed);--_nys-onthispage-border-color--item--hover: var( --nys-color-neutral-50, #ededed );--_nys-onthispage-border-color--item--pressed: var( --nys-color-neutral-100, #d0d0ce );--_nys-onthispage-border-color--item--active: var(--nys-color-theme, #154973);--_nys-onthispage-background-color--item--hover: var( --nys-color-neutral-10, #f6f6f6 );--_nys-onthispage-background-color--item--pressed: var( --nys-color-neutral-50, #ededed );--_nys-onthispage-color--item: var(--nys-color-text-weak, #4a4d4f);--_nys-onthispage-color--item--hover: var(--nys-color-text, #1b1b1b);--_nys-onthispage-color--item--pressed: var(--nys-color-text, #1b1b1b);--_nys-onthispage-color--item-target: var(--nys-color-theme, #154973);--_nys-onthispage-color--item-target--hover: var( --nys-color-theme-strong, #0e324f );--_nys-onthispage-color--item-target--pressed: var( --nys-color-theme-stronger, #081b2b );--_nys-onthispage-outline-color--focus: var(--nys-color-focus, #004dd1);--_nys-onthispage-outline-width--focus: var(--nys-border-width-md, 2px);--_nys-onthispage-outline-offset--focus: var(--nys-space-25, 2px);--_nys-onthispage-font-size--header: var(--nys-font-size-ui-md, 16px);--_nys-onthispage-font-weight--header: var(--nys-font-weight-bold, 700);--_nys-onthispage-font-weight: var(--nys-font-weight-regular, 400);--_nys-onthispage-font-weight--active: var(--nys-font-weight-semibold, 600);--_nys-onthispage-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-onthispage-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) )}:host([hidden]){display:none}@media(min-width:480px){:host(:not([disablesticky])){position:sticky;top:var(--_nys-onthispage-offset, 80px)}}.nys-onthispage{flex-direction:column;width:var(--_nys-onthispage-width);height:var(--_nys-onthispage-height);border-radius:var(--_nys-onthispage-border-radius);padding:var(--_nys-onthispage-padding);display:flex;align-items:flex-start;justify-content:center;gap:var(--_nys-onthispage-gap);font-family:var(--_nys-onthispage-font-family);font-size:var(--_nys-onthispage-font-size);font-weight:var(--_nys-onthispage-font-weight);line-height:var(--_nys-onthispage-line-height)}.nys-onthispage .nys-onthispage__heading{margin:0;font-weight:var(--_nys-onthispage-font-weight--header);font-size:var(--_nys-onthispage-font-size)}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list{position:relative;margin:0;padding:0;list-style-type:none}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list:before{content:"";width:var(--_nys-onthispage-border-width--item);background-color:var(--_nys-onthispage-border-color--item);border-radius:var(--_nys-onthispage-border-radius);top:0;bottom:0;inset-inline-start:0;position:absolute}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link{display:block;padding-block:var(--_nys-onthispage-padding-block--item);padding-inline:var(--_nys-onthispage-padding-inline-start--item) var(--_nys-onthispage-padding-inline-end--item);text-decoration:none;color:var(--_nys-onthispage-color--item);border-radius:var(--_nys-onthispage-border-radius--item);position:relative}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link:hover:before{content:"";width:var(--_nys-onthispage-border-width--item);background-color:var(--_nys-onthispage-border-color--item--hover);border-radius:var(--_nys-onthispage-border-radius);top:0;bottom:0;inset-inline-start:0;position:absolute}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link:hover{background-color:var(--_nys-onthispage-background-color--item--hover);color:var(--_nys-onthispage-color--item--hover);text-decoration-line:underline;text-decoration-thickness:8%;text-underline-position:from-font}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link:active:before{content:"";width:var(--_nys-onthispage-border-width--item);background-color:var(--_nys-onthispage-border-color--item--pressed);border-radius:var(--_nys-onthispage-border-radius);top:0;bottom:0;inset-inline-start:0;position:absolute}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link:active{background-color:var(--_nys-onthispage-background-color--item--pressed);color:var(--_nys-onthispage-color--item--pressed)}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link:focus-visible{outline:solid var(--_nys-onthispage-outline-width--focus) var(--_nys-onthispage-outline-color--focus);outline-offset:var(--_nys-onthispage-outline-offset--focus)}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link.active:before{content:"";width:var(--_nys-onthispage-border-width--item);background-color:var(--_nys-onthispage-border-color--item--active);border-radius:var(--_nys-onthispage-border-radius);top:0;bottom:0;inset-inline-start:0;position:absolute}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link.active{color:var(--_nys-onthispage-color--item-target);font-weight:var(--_nys-onthispage-font-weight--active)}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link.active:hover{color:var(--_nys-onthispage-color--item-target--hover);--_nys-onthispage-border-color--item--active: var( --nys-color-theme-strong, #0e324f );text-decoration-line:none}.nys-onthispage .nys-onthispage__nav .nys-onthispage__list .nys-onthispage__item .nys-onthispage__link.active:active{color:var(--_nys-onthispage-color--item-target--pressed);--_nys-onthispage-border-color--item--active: var( --nys-color-theme-stronger, #081b2b )}';
var wf = Object.defineProperty, Gt = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && wf(e, t, o), o;
};
const Na = class Na extends I {
  constructor() {
    super(...arguments), this.id = "", this.headingTracker = "h2", this.heading = "On this page", this.scope = "main", this.disableSticky = !1, this.offset = 80, this.disableSmoothScroll = !1, this.hashBehavior = "none", this._items = [], this._activeId = null, this._scrollFrame = 0, this._rebuildFrame = 0, this._holdingActive = !1, this._holdTimer = 0, this._scheduleRebuild = () => {
      this._rebuildFrame || (this._rebuildFrame = requestAnimationFrame(() => {
        this._rebuildFrame = 0, this._rebuild();
      }));
    }, this._rebuild = () => {
      const e = this._getScope(), t = /^h[2-6]$/.test(this.headingTracker) ? this.headingTracker : "h2", n = e ? Array.from(
        e.querySelectorAll(t)
      ).filter((u) => this._isTrackable(u)) : [], o = new Set(n.map((u) => u.id).filter(Boolean)), r = n.map((u) => {
        const p = (u.textContent ?? "").replace(/\s+/g, " ").trim();
        if (!u.id) {
          const b = this._slugify(p);
          let g = b, x = 2;
          for (; o.has(g) || document.getElementById?.(g); )
            g = `${b}-${x++}`;
          u.id = g, o.add(g);
        }
        return { id: u.id, label: p, el: u };
      });
      r.length === this._items.length && r.every((u, p) => u.id === this._items[p].id && u.label === this._items[p].label && u.el === this._items[p].el) || (this._items = r, this._applyScrollMargin(), this._computeActive());
    }, this._onScroll = () => {
      if (this._holdingActive) {
        this._holdActive();
        return;
      }
      this._scrollFrame || (this._scrollFrame = requestAnimationFrame(() => {
        this._scrollFrame = 0, this._computeActive();
      }));
    };
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Automatic id generation is provided by NysElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("scroll", this._onScroll, { passive: !0 }), window.addEventListener("resize", this._onScroll, { passive: !0 }), this._observer = new MutationObserver(this._scheduleRebuild), this._observer.observe(document.body, {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: ["hidden"]
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("scroll", this._onScroll), window.removeEventListener("resize", this._onScroll), this._observer?.disconnect(), cancelAnimationFrame(this._scrollFrame), cancelAnimationFrame(this._rebuildFrame), clearTimeout(this._holdTimer);
  }
  /**
   * "willUpdate" - derive state BEFORE rendering.
   *
   * Anything computed from another property — a `@state`, a formatted label, a
   * filtered list — belongs here. Setting a reactive property in `updated()`
   * lands after the render finished, so Lit has to schedule a second one and
   * warns about it (see https://lit.dev/msg/change-in-update).
   *
   * Reserve `updated()` for work that needs the rendered DOM: measuring
   * layout, syncing a native element, or `ElementInternals` calls.
   */
  willUpdate(e) {
    (e.has("scope") || e.has("headingTracker")) && this._rebuild(), e.has("offset") && (this.style.setProperty("--_nys-onthispage-offset", `${this.offset}px`), this._applyScrollMargin(), this._computeActive());
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _getScope() {
    try {
      return document.querySelector(this.scope);
    } catch {
      return null;
    }
  }
  /**
   * Checks if the header element is trackable:
   * Meaning the element doesn't contain hidden data attribute, or is hidden, or is inside an accordion.
   * Visibility must be true.
   *
   * @returns {boolean} True if the element is trackable
   */
  _isTrackable(e) {
    return e.closest("[data-nys-onthispage-ignore], nys-accordion, [hidden]") ? !1 : e.getClientRects().length > 0 && !!e.textContent?.trim();
  }
  // "How to apply!" -> "how-to-apply". Falls back to "section" if nothing is left.
  _slugify(e) {
    return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
  }
  _applyScrollMargin() {
    for (const { el: e } of this._items)
      e.style.scrollMarginTop = `${this.offset}px`;
  }
  /**
   * Active item = the last tracked heading with the top edge at or above the trigger line. Not "nearest to top" since that would flicker at the boundaries
   */
  _computeActive() {
    let e = null;
    for (const n of this._items)
      if (n.el.getBoundingClientRect().top <= this.offset + 1)
        e = n.id;
      else
        break;
    window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 && this._items.length && (e = this._items[this._items.length - 1].id), e !== this._activeId && (this._activeId = e);
  }
  /**
   * Keeps the clicked link active until scrolling has been idle for 150ms.
   */
  _holdActive() {
    this._holdingActive = !0, clearTimeout(this._holdTimer), this._holdTimer = window.setTimeout(() => {
      this._holdingActive = !1;
    }, 150);
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _handleClick(e, t, n) {
    e.preventDefault(), this._activeId = t.id, this._holdActive();
    const o = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    t.el.scrollIntoView({
      behavior: this.disableSmoothScroll || o ? "auto" : "smooth"
    }), t.el.hasAttribute("tabindex") || (t.el.setAttribute("tabindex", "-1"), t.el.addEventListener(
      "blur",
      () => t.el.removeAttribute("tabindex"),
      { once: !0 }
    )), t.el.focus({ preventScroll: !0 }), this.hashBehavior === "hash" ? history.pushState(null, "", `#${t.id}`) : this.hashBehavior === "replace" && history.replaceState(null, "", `#${t.id}`), J(this, "nys-click", {
      id: t.id,
      label: t.label,
      index: n
    });
  }
  render() {
    if (this._items.length < 2) return W;
    const e = `${this.id}--heading`;
    return y`
      <div class="nys-onthispage">
        <h2 id="${e}" class="nys-onthispage__heading">
          ${this.heading}
        </h2>
        <nav class="nys-onthispage__nav" aria-labelledby="${e}">
          <ul class="nys-onthispage__list">
            ${this._items.map((t, n) => {
      const o = this._activeId === t.id;
      return y`
                <li class="nys-onthispage__item ${o ? "active" : ""}">
                  <a
                    class="nys-onthispage__link ${o ? "active" : ""}"
                    href="#${t.id}"
                    data-text=${t.label}
                    aria-current=${_(o ? "location" : void 0)}
                    @click=${(r) => this._handleClick(r, t, n)}
                    >${t.label}</a
                  >
                </li>
              `;
    })}
          </ul>
        </nav>
      </div>
    `;
  }
};
Na.styles = E(xf);
let bt = Na;
Gt([
  l({ type: String, reflect: !0 })
], bt.prototype, "id");
Gt([
  l({ type: String })
], bt.prototype, "headingTracker");
Gt([
  l({ type: String })
], bt.prototype, "heading");
Gt([
  l({ type: String })
], bt.prototype, "scope");
Gt([
  l({ type: Boolean, reflect: !0 })
], bt.prototype, "disableSticky");
Gt([
  l({ type: Number })
], bt.prototype, "offset");
Gt([
  l({ type: Boolean, reflect: !0 })
], bt.prototype, "disableSmoothScroll");
Gt([
  l({ type: String })
], bt.prototype, "hashBehavior");
Gt([
  C()
], bt.prototype, "_items");
Gt([
  C()
], bt.prototype, "_activeId");
customElements.get("nys-onthispage") || customElements.define("nys-onthispage", bt);
const kf = ':host{display:block;--_nys-pagination-width: fit-content;--_nys-pagination-height: var(--nys-size-500, 40px);--_nys-pagination-radius: var(--nys-radius-xl, 12px);--_nys-pagination-gap: var(--nys-space-100, 8px);--_nys-pagination-font-size: var(--nys-font-size-ui-md, 16px);--_nys-pagination-font-weight: var(--nys-font-weight-semibold, 600);--_nys-pagination-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-pagination-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) )}:host([hidden]){display:none}.nys-pagination{width:var(--_nys-pagination-width);height:var(--_nys-pagination-height);border-radius:var(--_nys-pagination-radius);display:flex;align-items:center;justify-content:center;gap:var(--_nys-pagination-gap);font-family:var(--_nys-pagination-font-family);font-size:var(--_nys-pagination-font-size);font-weight:var(--_nys-pagination-font-weight);line-height:var(--_nys-pagination-line-height)}nys-button{--_nys-button-height: var(--_nys-pagination-height);--_nys-button-border-width: var(--nys-border-width-sm, 1px);--_nys-button-border-radius: var(--nys-radius-md, 4px);--_nys-button-padding--x: var(--nys-space-200, 16px)}nys-button[variant=outline]{--nys-button-background-color: var(--nys-color-ink-reverse, #ffffff);--nys-button-background-color--hover: var(--nys-color-neutral-10, #f6f6f6);--nys-button-background-color--active: var(--nys-color-neutral-50, #ededed);--nys-button-border-color: var(--nys-color-neutral-200, #bec0c1);--nys-button-border-color--hover: var(--nys-color-neutral-600, #62666a);--nys-button-border-color--active: var(--nys-color-neutral-900, #1b1b1b);--nys-button-color: var(--nys-color-link, #004dd1);--nys-button-color--hover: var(--nys-color-link-strong, #003ba1);--nys-button-color--active: var(--nys-color-link-strong, #003ba1)}nys-button[variant=filled]{--nys-button-background-color: var(--nys-color-link, #004dd1);--nys-button-background-color--hover: var(--nys-color-link-strong, #003ba1);--nys-button-background-color--active: var( --nys-color-link-strongest, #002971 );--nys-button-border-color: var(--nys-color-link, #004dd1);--nys-button-border-color--hover: var(--nys-color-link-strong, #003ba1);--nys-button-border-color--active: var(--nys-color-link-strongest, #002971);--nys-button-color: var(--nys-color-ink-reverse, #ffffff);--nys-button-color--hover: var(--nys-color-ink-reverse, #ffffff);--nys-button-color--active: var(--nys-color-ink-reverse, #ffffff)}nys-button#previous,nys-button#next,nys-button#previous--mobile,nys-button#next--mobile{--nys-button-color: var(--nys-color-text, #1b1b1b);--nys-button-color--hover: var(--nys-color-text, #1b1b1b);--nys-button-color--active: var(--nys-color-text, #1b1b1b);--_nys-button-padding--x: var(--nys-space-150, 12px)}nys-button#previous--mobile,nys-button#next--mobile{display:none}.nys-pagination__ellipsis{box-sizing:border-box;display:flex;align-items:center;justify-content:center;height:var(--_nys-pagination-height);padding-inline:var(--nys-space-2px, 2px);color:var(--nys-color-text, #1b1b1b)}:host([currentPage="3"]) #first-spacer,:host([_twoBeforeLast]) #last-spacer{display:none}@media(min-width:0)and (max-width:767px){nys-button#prev-page,nys-button#next-page{display:none}:host([currentPage="3"]) #first-spacer,:host([_twoBeforeLast]) #last-spacer{display:flex}nys-button#previous--mobile,nys-button#next--mobile{display:block}nys-button#previous,nys-button#next{display:none}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}';
var Cf = Object.defineProperty, Ys = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Cf(e, t, o), o;
};
const qa = class qa extends I {
  /**
   * Lifecycle Methods
   * --------------------------------------------------------------------------
   */
  constructor() {
    super(), this.id = "", this.name = "", this.currentPage = 1, this.totalPages = 1, this._twoBeforeLast = !1, this._focusKeyBeforeUpdate = null, this._focusRestoreToken = 0;
  }
  willUpdate(e) {
    if (this.totalPages < 1 && (this.totalPages = 1), e.has("currentPage") || e.has("totalPages")) {
      const t = this._clampPage(this.currentPage);
      t !== this.currentPage && (this.currentPage = t);
      const n = this.currentPage === this.totalPages - 2;
      n !== this._twoBeforeLast && (this._twoBeforeLast = n);
    }
    this._focusKeyBeforeUpdate = this._focusKeyOf(
      this.shadowRoot?.activeElement ?? null
    );
  }
  updated() {
    const e = this._focusKeyBeforeUpdate;
    this._focusKeyBeforeUpdate = null, e && this._restoreFocus(e);
  }
  connectedCallback() {
    super.connectedCallback();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _clampPage(e) {
    return e < 1 ? 1 : e > this.totalPages ? this.totalPages : e;
  }
  /**
   * Stable identity for a control in the shadow root, one that survives a re-render.
   *
   * DOM position is not that identity: the window of visible page numbers slides as the
   * user pages through, and Lit reuses the element sitting at a given position, so the
   * button under the user's focus silently starts navigating to a different page. Page
   * buttons are therefore identified by the page they navigate to, and the fixed
   * Previous/Next controls by their id.
   */
  _focusKeyOf(e) {
    if (!e) return null;
    const t = e.getAttribute("data-page");
    return t ? `page:${t}` : e.id ? `control:${e.id}` : null;
  }
  /** Resolve a focus key back to the control that now carries that identity. */
  _controlForKey(e) {
    const t = this.shadowRoot;
    if (!t) return null;
    const n = e.indexOf(":"), o = e.slice(0, n), r = e.slice(n + 1);
    return o === "page" ? t.querySelector(`nys-button[data-page="${r}"]`) : t.getElementById(r);
  }
  /**
   * A control has to be both enabled and rendered to take focus. `getClientRects()`
   * covers the responsive rules that swap the desktop Previous/Next for their
   * icon-only mobile twins, and hide the page neighbors on narrow screens.
   */
  _isFocusable(e) {
    return !!e && !e.hasAttribute("disabled") && e.getClientRects().length > 0;
  }
  /**
   * Where focus goes when the control the user was on is gone or has just been
   * disabled: the current page's button. It is always rendered, it is never disabled,
   * and it announces the page the user just landed on.
   */
  _fallbackFocusTarget() {
    const e = this.shadowRoot;
    if (!e) return null;
    const t = e.querySelector(
      `nys-button[data-page="${this.currentPage}"]`
    );
    return this._isFocusable(t) ? t : Array.from(
      e.querySelectorAll("nys-button")
    ).find((o) => this._isFocusable(o)) ?? null;
  }
  /**
   * Keep keyboard focus on the control the user was operating.
   *
   * Two things pull focus out from under them otherwise. Reaching the first or last page
   * disables Previous/Next while it still holds focus, which drops focus to `<body>` and
   * ends the keyboard journey. And activating a page slides the window of page numbers,
   * so the button that keeps focus by DOM position is now a different, non-current page.
   */
  async _restoreFocus(e) {
    const t = this.shadowRoot;
    if (!t) return;
    const n = Array.from(t.querySelectorAll("nys-button")), o = ++this._focusRestoreToken;
    if (await Promise.allSettled(
      n.map((u) => u.updateComplete)
    ), o !== this._focusRestoreToken || !this.isConnected) return;
    const r = this._controlForKey(e), i = this._isFocusable(r) ? r : this._fallbackFocusTarget();
    i && i !== t.activeElement && i.focus();
  }
  renderPageButtons() {
    const e = [], t = (p, b) => {
      const g = p === this.currentPage;
      e.push(y`
        <nys-button
          label=${String(p)}
          ariaCurrent=${_(g ? "page" : void 0)}
          data-page=${p}
          id=${_(b)}
          variant=${g ? "filled" : "outline"}
          size="sm"
          @nys-click="${() => this._handlePageClick(p)}"
        ></nys-button>
      `);
    }, n = (p) => {
      e.push(
        y`<span class="nys-pagination__ellipsis" id=${p} aria-hidden="true"
          >...</span
        >`
      );
    }, r = this.totalPages, i = this.currentPage - 1, u = this.currentPage + 1;
    return t(1), this.currentPage > 2 && n("first-spacer"), i > 1 && t(i, "prev-page"), this.currentPage !== 1 && this.currentPage !== r && t(this.currentPage, "current-page"), u < r && t(u, "next-page"), this.currentPage < r - 1 && n("last-spacer"), r > 1 && t(r), e;
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _handlePageClick(e) {
    this.currentPage = this._clampPage(e), this.dispatchEvent(
      new CustomEvent("nys-change", {
        detail: { page: this.currentPage },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    return this.totalPages <= 1 ? null : y`<nav class="nys-pagination" aria-label="Pagination">
      <nys-button
        id="previous"
        label="Previous"
        prefixIcon="chevron_left"
        variant="outline"
        size="sm"
        ?disabled=${this.currentPage === 1}
        @nys-click="${() => this._handlePageClick(this.currentPage - 1)}"
      ></nys-button>
      <nys-button
        id="previous--mobile"
        prefixIcon="chevron_left"
        variant="outline"
        size="sm"
        ?disabled=${this.currentPage === 1}
        @nys-click="${() => this._handlePageClick(this.currentPage - 1)}"
        ><span class="sr-only">Previous Page</span></nys-button
      >
      ${this.renderPageButtons()}
      <nys-button
        id="next"
        label="Next"
        suffixIcon="chevron_right"
        variant="outline"
        size="sm"
        ?disabled=${this.currentPage === this.totalPages}
        @nys-click="${() => this._handlePageClick(this.currentPage + 1)}"
      ></nys-button>
      <nys-button
        id="next--mobile"
        suffixIcon="chevron_right"
        variant="outline"
        size="sm"
        ?disabled=${this.currentPage === this.totalPages}
        @nys-click="${() => this._handlePageClick(this.currentPage + 1)}"
        ><span class="sr-only">Next Page</span></nys-button
      >
    </nav>`;
  }
  /****************** 🪡 in the Haystack Release ******/
  /****************** designsystem@its.ny.gov ********/
};
qa.styles = E(kf);
let Ln = qa;
Ys([
  l({ type: String, reflect: !0 })
], Ln.prototype, "id");
Ys([
  l({ type: String, reflect: !0 })
], Ln.prototype, "name");
Ys([
  l({ type: Number, reflect: !0 })
], Ln.prototype, "currentPage");
Ys([
  l({ type: Number, reflect: !0 })
], Ln.prototype, "totalPages");
Ys([
  l({ type: Boolean, reflect: !0 })
], Ln.prototype, "_twoBeforeLast");
customElements.get("nys-pagination") || customElements.define("nys-pagination", Ln);
const Ef = '@charset "UTF-8";:host{display:block;--_nys-processlist-gap: var(--nys-space-150, 12px);--_nys-processlist-theme--step: var(--nys-color-theme, #154973);--_nys-processlist-theme--connector: var(--nys-color-theme-weak, #cddde9);--_nys-processlist-color--step: var(--_nys-processlist-theme--step);--_nys-processlist-background-color--step: var(--nys-color-surface, #ffffff);--_nys-processlist-border-color--step: var(--_nys-processlist-theme--step);--_nys-processlist-color--connector: var(--_nys-processlist-theme--connector);--_nys-processlist-width--connector: var(--nys-size-2px, 2px);--_nys-processlist-size--step: var(--nys-size-400, 32px);--_nys-processlistitem-min-height: var(--nys-space-600, 48px);--_nys-processlistitem-gap: var(--nys-space-250, 20px);--_nys-processlistitem-padding-top: var(--nys-space-50, 4px);--_nys-processlistitem-font-family: var(--nys-font-family-ui, "Proxima Nova");--_nys-processlistitem-font-size: var(--nys-font-size-ui-lg, 18px);--_nys-processlistitem-font-weight: 600;--_nys-processlistitem-line-height: var(--nys-font-lineheight-ui-lg, 28px);--_nys-processlistitem-letter-spacing: var( --nys-font-letterspacing-ui-lg, .028px );--_nys-processlistitem-font-size--description: var( --nys-font-size-ui-md, 16px );--_nys-processlistitem-font-weight--description: var( --nys-font-weight-regular, 400 );--_nys-processlistitem-line-height--description: var( --nys-font-lineheight-ui-md, 24px );--_nys-processlistitem-letter-spacing--description: var( --nys-font-letterspacing-ui-md, .044px );--_nys-processlistitem-color--label: var(--nys-color-text, #1b1b1b);--_nys-processlistitem-color--description: var( --nys-color-text-weak, #4a4d4f );--_nys-processlistitem-gap--text: var(--nys-space-4px, 4px)}.nys-processlistitem{display:flex;gap:var(--_nys-processlist-gap)}.nys-processlistitem__stepwrapper{min-height:var(--_nys-processlistitem-min-height);display:flex;align-items:center;flex-direction:column}.nys-processlistitem__step{min-width:var(--_nys-processlist-size--step);width:var(--_nys-processlist-size--step);max-width:var(--_nys-processlist-size--step);min-height:var(--_nys-processlist-size--step);height:var(--_nys-processlist-size--step);max-height:var(--_nys-processlist-size--step);display:flex;align-items:center;justify-content:center;color:var(--_nys-processlist-color--step);background-color:var(--_nys-processlist-background-color--step);border:solid var(--nys-size-1px) var(--_nys-processlist-border-color--step);border-radius:var(--nys-radius-round);text-align:center;font-family:var(--_nys-processlistitem-font-family);font-size:var(--_nys-processlistitem-font-size);font-style:normal;font-weight:var(--_nys-processlistitem-font-weight);line-height:var(--_nys-processlistitem-line-height);letter-spacing:var(--_nys-processlistitem-letter-spacing)}.nys-processlistitem__connector{flex:1 1 0;min-height:0;background-color:var(--_nys-processlist-color--connector);width:var(--_nys-processlist-width--connector)}:host(:last-of-type) .nys-processlistitem__connector{display:none}.nys-processlistitem__content{width:100%;margin-bottom:var(--_nys-processlistitem-gap);padding-top:var(--_nys-processlistitem-padding-top);display:flex;flex-direction:column;align-items:flex-start;gap:var(--_nys-processlistitem-gap--text);font-family:var(--_nys-processlistitem-font-family);font-style:normal;text-align:start}.nys-processlistitem__label{color:var(--_nys-processlistitem-color--label);font-size:var(--_nys-processlistitem-font-size);font-weight:var(--_nys-processlistitem-font-weight);line-height:var(--_nys-processlistitem-line-height);letter-spacing:var(--_nys-processlistitem-letter-spacing)}.nys-processlistitem__description{margin:0;color:var(--_nys-processlistitem-color--description);font-size:var(--_nys-processlistitem-font-size--description);font-weight:var(--_nys-processlistitem-font-weight--description);line-height:var(--_nys-processlistitem-line-height--description);letter-spacing:var(--_nys-processlistitem-letter-spacing--description)}:host([hidden]){display:none}';
var $f = Object.defineProperty, Ca = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && $f(e, t, o), o;
};
const Va = class Va extends I {
  constructor() {
    super(...arguments), this.label = "", this.description = "", this._step = 1;
  }
  /**
   * A description is shown when either the property or the slot has content, so an item with
   * neither renders no empty paragraph.
   */
  get _hasDescription() {
    return !!this.description || !!this.querySelector('[slot="description"]');
  }
  /**
   * Sets the rendered step number.
   * @internal Called by `<nys-processlist>`; not intended for direct use.
   */
  setStep(e) {
    this._step = e;
  }
  connectedCallback() {
    super.connectedCallback(), !this.hasAttribute("role") && this.parentElement?.tagName.toLowerCase() === "nys-processlist" && this.setAttribute("role", "listitem");
  }
  render() {
    return y`
      <div class="nys-processlistitem">
        <!-- Not aria-hidden: role="list" carries no ordering, so the rendered
             number is the only thing conveying sequence to assistive tech. -->
        <div class="nys-processlistitem__stepwrapper">
          <div class="nys-processlistitem__step">${this._step}</div>
          <div class="nys-processlistitem__connector" part="connector"></div>
        </div>
        <div class="nys-processlistitem__content">
          <div class="nys-processlistitem__label">${this.label}</div>
          ${this._hasDescription ? y`<p class="nys-processlistitem__description">
                <slot name="description">${this.description}</slot>
              </p>` : ""}
        </div>
      </div>
    `;
  }
};
Va.styles = E(Ef);
let Lo = Va;
Ca([
  l({ type: String })
], Lo.prototype, "label");
Ca([
  l({ type: String })
], Lo.prototype, "description");
Ca([
  C()
], Lo.prototype, "_step");
customElements.get("nys-processlistitem") || customElements.define("nys-processlistitem", Lo);
const Sf = 'nys-processlist{display:block;max-width:784px}nys-processlist>:not(nys-processlistitem){display:none}nys-processlist[strong]>nys-processlistitem{--_nys-processlist-color--step: var(--nys-color-surface, #ffffff);--_nys-processlist-background-color--step: var( --_nys-processlist-theme--step )}nys-processlist[neutral]>nys-processlistitem{--_nys-processlist-theme--step: var(--nys-color-neutral-600, #62666a);--_nys-processlist-theme--connector: var(--nys-color-neutral-100, #d0d0ce)}nys-processlist[strong][neutral]>nys-processlistitem{--_nys-processlist-theme--connector: var(--nys-color-neutral-200, #bec0c1)}nys-processlist[size=sm]>nys-processlistitem{--_nys-processlistitem-font-family: var(--nys-font-family-ui, "Proxima Nova");--_nys-processlistitem-font-size: var(--nys-font-size-ui-sm, 14px);--_nys-processlistitem-font-weight: 600;--_nys-processlistitem-line-height: var(--nys-font-lineheight-ui-sm, 24px);--_nys-processlistitem-letter-spacing: var( --p-type-unpublished-font-letterspacing-ui-sm, .044px );--_nys-processlist-size--step: var(--nys-size-300, 24px);--_nys-processlistitem-padding-top: var(--nys-space-1px, 1px);--_nys-processlistitem-font-size--description: var( --nys-font-size-ui-sm, 14px );--_nys-processlistitem-line-height--description: var( --nys-font-lineheight-ui-sm, 24px );--_nys-processlistitem-letter-spacing--description: var( --nys-font-letterspacing-ui-sm, .044px )}nys-processlist[hidden]{display:none}';
var Af = Object.defineProperty, Gs = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Af(e, t, o), o;
};
let ir = null;
function Df() {
  ir || typeof document > "u" || (ir = new CSSStyleSheet(), ir.replaceSync(Sf), document.adoptedStyleSheets = [...document.adoptedStyleSheets, ir]);
}
function Lf() {
  return new Promise((s) => {
    typeof requestIdleCallback == "function" ? requestIdleCallback(() => s(), { timeout: 300 }) : typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => requestAnimationFrame(() => s())) : s();
  });
}
class Bo extends I {
  constructor() {
    super(...arguments), this.id = "", this.strong = !1, this.neutral = !1, this.size = "md", this.initialStep = 1, this._childObserver = new MutationObserver(() => this._syncSteps()), this._warnedChildren = /* @__PURE__ */ new WeakSet(), this._firstUpdatePending = !0;
  }
  // The host must not be a shadow host: Chrome ≥150 demotes role="listitem"
  // on elements slotted into a shadow-host list, so the items have to be
  // direct DOM children of the element carrying role="list".
  createRenderRoot() {
    return this;
  }
  async scheduleUpdate() {
    this._firstUpdatePending && (this._firstUpdatePending = !1, await Lf()), super.scheduleUpdate();
  }
  connectedCallback() {
    super.connectedCallback(), Df(), this._childObserver.observe(this, { childList: !0 });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._childObserver.disconnect();
  }
  firstUpdated(e) {
    super.firstUpdated(e), this.hasAttribute("role") || this.setAttribute("role", "list"), this._syncSteps();
  }
  updated(e) {
    super.updated(e), e.has("initialStep") && this._syncSteps();
  }
  // Ordering lives on the list, not the item, so numbers stay correct when
  // items are added, removed, or reordered.
  _syncSteps() {
    const e = Array.from(this.children).filter(
      (n) => n.tagName.toLowerCase() === "nys-processlistitem"
    );
    Array.from(this.children).forEach((n) => {
      n.tagName.toLowerCase() !== "nys-processlistitem" && !this._warnedChildren.has(n) && (this._warnedChildren.add(n), console.warn(
        `nys-processlist: <${n.tagName.toLowerCase()}> is not a <nys-processlistitem> and will be hidden (display: none), removing it from the accessibility tree. Only <nys-processlistitem> elements are supported as children.`,
        n
      ));
    });
    const t = Number.isFinite(this.initialStep) && this.initialStep >= 1 ? Math.floor(this.initialStep) : 1;
    e.forEach((n, o) => {
      n.setStep(o + t);
    });
  }
}
Gs([
  l({ type: String, reflect: !0 })
], Bo.prototype, "id");
Gs([
  l({ type: Boolean, reflect: !0 })
], Bo.prototype, "strong");
Gs([
  l({ type: Boolean, reflect: !0 })
], Bo.prototype, "neutral");
Gs([
  l({ type: String, reflect: !0 })
], Bo.prototype, "size");
Gs([
  l({ type: Number, reflect: !0 })
], Bo.prototype, "initialStep");
customElements.get("nys-processlist") || customElements.define("nys-processlist", Bo);
const Tf = `nys-radiobutton{display:block;--_nys-radiobutton-size: var(--nys-size-400, 32px);--_nys-radiobutton-border-radius: var(--nys-radius-md, 4px);--_nys-radiobutton-border-width: var(--nys-border-width-md, 2px);--_nys-radiobutton-outline-color: var(--nys-color-focus, #004dd1);--_nys-radiobutton-outline-width: var(--nys-border-width-md, 2px);--_nys-radiobutton-outline-offset: var(--nys-space-2px, 2px);--_nys-radiobutton-gap: var(--nys-space-150, 12px);--_nys-radiogroup-gap: var(--nys-space-200, 16px);--_nys-radiobutton-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-radiobutton-font-size: var(--nys-font-size-ui-md, 16px);--_nys-radiobutton-font-weight--label: var(--nys-font-weight-regular, 400);--_nys-radiobutton-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-radiobutton-color: var( --nys-color-text, var(--nys-color-neutral-900, #1b1b1b) );--_nys-radiobutton-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-radiobutton-border-color: var(--nys-color-neutral-600, #62666a);--_nys-radiobutton-background-color--hover: var( --nys-color-neutral-50, #ededed );--_nys-radiobutton-border-color--hover: var(--nys-color-ink, #1b1b1b);--_nys-radiobutton-background-color--active: var( --nys-color-neutral-100, #d0d0ce );--_nys-radiobutton-border-color--active: var(--nys-color-ink, #1b1b1b);--_nys-radiobutton-background-color--checked: var(--nys-color-theme, #154973);--_nys-radiobutton-background-color--disabled: var( --nys-color-ink-reverse, #f0f0f0 );--_nys-radiobutton-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-radiobutton-border-color--disabled: var( --nys-color-neutral-100, #d0d0ce );--_nys-radiobutton-background-color--checked--disabled: var( --nys-color-neutral-100, #d0d0ce );--_nys-radiobutton-border-color--checked--disabled: var( --nys-color-neutral-100, #d0d0ce )}nys-radiobutton[hidden]{display:none}nys-radiobutton[size=sm]{--_nys-radiobutton-size: var(--nys-size-300, 24px);--_nys-radiobutton-border-radius: var(--nys-radius-sm, 2px);--_nys-radiogroup-gap: var(--nys-space-100, 8px);--_nys-radiobutton-gap: var(--nys-space-100, 8px)}nys-radiobutton[size=md]{--_nys-radiobutton-size: var(--nys-size-400, 32px);--_nys-radiobutton-border-radius: var(--nys-radius-md, 4px);--_nys-radiogroup-gap: var(--nys-space-200, 16px);--_nys-radiobutton-gap: var(--nys-space-150, 12px)}nys-radiobutton[tile]{--_nys-radiobutton-font-weight--label: var(--nys-font-weight-semibold, 600);--_nys-radiobutton-border-width--tile: var(--nys-border-width-sm, 1px);--_nys-radiobutton-border-radius--tile: var(--nys-radius-md, 4px);--_nys-radiobutton-border-color--tile: var(--nys-color-neutral-100, #d0d0ce);--_nys-radiobutton-background-color--tile: var( --nys-color-ink-reverse, #ffffff );--_nys-radiobutton-padding--x--tile: var(--nys-space-250, 20px);--_nys-radiobutton-padding--y--tile: var(--nys-space-200, 16px);--_nys-radiobutton-border-color--tile--hover: var( --nys-color-neutral-700, #4a4d4f );--_nys-radiobutton-background-color--tile--hover: var( --nys-color-ink-reverse, #ffffff );--_nys-radiobutton-border-color--tile--active: var( --nys-color-neutral-900, #1b1b1b );--_nys-radiobutton-background-color--tile--active: var( --nys-color-ink-reverse, #ffffff );--_nys-radiobutton-border-color--tile--checked: var( --nys-color-theme-mid, #457aa5 );--_nys-radiobutton-background-color--tile--checked: var( --nys-color-theme-faint, #f7fafd );--_nys-radiobutton-border-color--tile--disabled: var( --nys-color-neutral-100, #d0d0ce );--_nys-radiobutton-background-color--tile--disabled: var( --nys-color-ink-reverse, #ffffff )}nys-radiobutton[tile][size=sm]{--_nys-radiobutton-padding--x--tile: var(--nys-space-200, 16px);--_nys-radiobutton-padding--y--tile: var(--nys-space-150, 12px)}.nys-radiogroup{display:flex;flex-direction:column;gap:var(--nys-space-200, 16px);font-family:var(--_nys-radiobutton-font-family);font-size:var(--_nys-radiobutton-font-size);line-height:var(--_nys-radiobutton-line-height)}.nys-radiogroup legend{margin-bottom:var(--nys-space-200, 16px)}.nys-radiogroup__content{gap:var(--_nys-radiogroup-gap);display:flex;flex-direction:column}.nys-radiobutton{display:flex;flex-direction:column;font-family:var(--_nys-radiobutton-font-family);font-size:var(--_nys-radiobutton-font-size);line-height:var(--_nys-radiobutton-line-height);border-radius:var(--_nys-radiobutton-border-radius--tile);border:var(--_nys-radiobutton-border-width--tile) solid var(--_nys-radiobutton-border-color--tile);background-color:var(--_nys-radiobutton-background-color--tile);padding:var(--_nys-radiobutton-padding--y--tile) var(--_nys-radiobutton-padding--x--tile)}.nys-radiobutton__radio{appearance:none;width:var(--_nys-radiobutton-size);height:var(--_nys-radiobutton-size);min-width:var(--_nys-radiobutton-size);min-height:var(--_nys-radiobutton-size);max-width:var(--_nys-radiobutton-size);max-height:var(--_nys-radiobutton-size);border:solid var(--_nys-radiobutton-border-width) var(--_nys-radiobutton-border-color);border-radius:100%;background-size:contain;outline-offset:var(--_nys-radiobutton-outline-offset);outline:none;margin:0 0 auto;box-sizing:border-box}.nys-radiobutton:hover,.nys-radiobutton:hover *{cursor:pointer}.nys-radiobutton__radio:not(:disabled):checked{background-image:url('data:image/svg+xml;utf8,<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11" r="11" stroke="white" stroke-width="6"/></svg>');background-color:var(--_nys-radiobutton-background-color--checked)}nys-radiobutton[tile] .nys-radiobutton:has(.nys-radiobutton__radio:not(:disabled):checked){border-color:var(--_nys-radiobutton-border-color--tile--checked);background-color:var(--_nys-radiobutton-background-color--tile--checked)}nys-radiobutton[tile] .nys-radiobutton:has(.nys-radiobutton__radio:not(:disabled):checked:hover){cursor:default}.nys-radiobutton__radio:disabled:checked{background-image:url('data:image/svg+xml;utf8,<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11" r="11" stroke="white" stroke-width="6"/></svg>');border-color:var(--_nys-radiobutton-border-color--checked--disabled);background-color:var(--_nys-radiobutton-background-color--checked--disabled)}nys-radiobutton[tile] .nys-radiobutton:has(.nys-radiobutton__radio:disabled){border-color:var(--_nys-radiobutton-border-color--tile--disabled);background-color:var(--_nys-radiobutton-background-color--tile--disabled)}.nys-radiobutton__radio:disabled{background-color:var(--_nys-radiobutton-background-color--disabled);border-color:var(--_nys-radiobutton-border-color--disabled);cursor:not-allowed}.nys-radiobutton__radio:hover:not(:disabled):not(:checked),.nys-radiobutton:hover .nys-radiobutton__radio:not(:disabled):not(:checked){border-color:var(--_nys-radiobutton-border-color--hover);background-color:var(--_nys-radiobutton-background-color--hover)}nys-radiobutton[tile] .nys-radiobutton:hover:has(.nys-radiobutton__radio:not(:disabled):not(:checked)){border-color:var(--_nys-radiobutton-border-color--tile--hover);background-color:var(--_nys-radiobutton-background-color--tile--hover);outline:solid var(--_nys-radiobutton-border-width--tile) var(--_nys-radiobutton-border-color--tile--hover)}.nys-radiobutton__radio:active:not(:disabled):not(:checked),.nys-radiobutton:active .nys-radiobutton__radio:not(:disabled):not(:checked){border-color:var(--_nys-radiobutton-border-color--active);background-color:var(--_nys-radiobutton-background-color--active)}nys-radiobutton[tile] .nys-radiobutton:active:has(.nys-radiobutton__radio:not(:disabled):not(:checked)){border-color:var(--_nys-radiobutton-border-color--tile--active);background-color:var(--_nys-radiobutton-background-color--tile--active);outline:solid var(--_nys-radiobutton-border-width--tile) var(--_nys-radiobutton-border-color--tile--active)}nys-radiobutton:focus-visible{outline:none}nys-radiobutton:focus-visible .nys-radiobutton__radio{outline:solid var(--_nys-radiobutton-outline-width) var(--_nys-radiobutton-outline-color)}.nys-radiobutton__radio:focus-visible,.nys-radiobutton__radio--force-outline{outline:solid var(--_nys-radiobutton-outline-width) var(--_nys-radiobutton-outline-color);outline-offset:var(--_nys-radiobutton-outline-offset)}.nys-radiobutton__main-container{display:flex;align-items:center}.nys-radiobutton__other-container{display:flex;padding-inline-start:calc(var(--_nys-radiobutton-size) + var(--_nys-radiobutton-gap))}.nys-radiobutton__main-container>nys-label{--_nys-label-font-weight: var(--_nys-radiobutton-font-weight--label);display:flex;padding-inline-start:var(--_nys-radiobutton-gap)}nys-radiobutton[tile] .nys-radiobutton__main-container>nys-label{--_nys-description-font-style: normal}.nys-radiobutton:has(.nys-radiobutton__radio:disabled) .nys-radiobutton__main-container>nys-label,.nys-radiobutton:has(.nys-radiobutton__radio:disabled) .nys-radiobutton__main-container>nys-label *{cursor:not-allowed;--_nys-label-cursor: not-allowed;--_nys-label-color: var(--_nys-radiobutton-color--disabled);--_nys-description-color: var(--_nys-radiobutton-color--disabled);color:var(--_nys-radiobutton-color--disabled)}`;
var zf = Object.defineProperty, Ge = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && zf(e, t, o), o;
};
let ar = null;
function Mf() {
  ar || typeof document > "u" || (ar = new CSSStyleSheet(), ar.replaceSync(Tf), document.adoptedStyleSheets = [...document.adoptedStyleSheets, ar]);
}
function If() {
  return new Promise((s) => {
    typeof requestIdleCallback == "function" ? requestIdleCallback(() => s(), { timeout: 300 }) : typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => requestAnimationFrame(() => s())) : s();
  });
}
class Be extends Ct {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.required = !1, this.label = "", this.description = "", this.id = "", this.name = "", this.value = "", this.form = null, this.size = "md", this.tile = !1, this.other = !1, this.showOtherError = !1, this.labelledby = "", this.hideLabel = !1, this._firstUpdatePending = !0, this._handleInvalid = () => {
      this._inputEl?.classList.add("nys-radiobutton__radio--force-outline");
    }, this._handleFocusOut = () => {
      this._inputEl?.classList.remove("nys-radiobutton__radio--force-outline");
    }, this._handleWrapperClick = (e) => {
      this.disabled || e.target === this._inputEl || this._inputEl?.click();
    };
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  createRenderRoot() {
    return this;
  }
  async scheduleUpdate() {
    this._firstUpdatePending && (this._firstUpdatePending = !1, await If()), super.scheduleUpdate();
  }
  connectedCallback() {
    super.connectedCallback(), Mf();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("invalid", this._handleInvalid);
  }
  firstUpdated() {
    this._isGrouped() || (this._updateGroupValidity(), this._forwardDescriptionSlot());
  }
  updated(e) {
    e.has("checked") && this.setHostAria("ariaChecked", String(this.checked)), e.has("disabled") && this.setHostAria("ariaDisabled", String(this.disabled)), e.has("required") && this.setHostAria("ariaRequired", String(this.required)), (e.has("checked") || e.has("value") || e.has("disabled")) && this.setFormValue(null), (e.has("checked") || e.has("required") || e.has("disabled")) && this._updateGroupValidity(), e.has("description") && (this._isGrouped() || this._forwardDescriptionSlot());
  }
  /**
   * Public validation API (Form Association)
   * --------------------------------------------------------------------------
   */
  get validity() {
    return this.internals?.validity;
  }
  get validationMessage() {
    return this.internals?.validationMessage ?? "";
  }
  // Check if any radios in the individual "name" group is checked.
  _isGroupChecked() {
    return this._getGroupMembers().some((e) => e.checked);
  }
  // Invalid only when required AND no member of the group is checked.
  // Grouped instances defer to nys-radiogroup.
  _updateValidity() {
    this._isGrouped() || !this._inputEl || (this.required && !this.disabled && !this._isGroupChecked() ? (this.internalValidationMessage = "Please select an option.", this.setValidityFromState(
      { valueMissing: !0 },
      this.resolvedErrorMessage(),
      this._inputEl
    )) : (this.internalValidationMessage = "", this.clearValidity()));
  }
  _updateGroupValidity() {
    this._isGrouped() || this._getGroupMembers().forEach((e) => e._updateValidity());
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _isGrouped() {
    return !!this.closest("nys-radiogroup");
  }
  _getGroupMembers() {
    const e = this.getRootNode();
    return Array.from(
      e.querySelectorAll(
        `nys-radiobutton[name="${this.name}"]`
      )
    ).filter((n) => !n.closest("nys-radiogroup"));
  }
  // Unchecks every group member except the one just selected
  _uncheckOtherRadios(e) {
    this._getGroupMembers().filter((t) => t !== e).forEach((t) => t.checked = !1);
  }
  focus(e) {
    this._inputEl?.focus(e);
  }
  _forwardDescriptionSlot() {
    const e = this.querySelector('[slot="description"]'), t = this.querySelector("nys-label");
    e && t && t.appendChild(e);
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  async _handleChange() {
    this.checked || this.disabled || (this._inputEl?.classList.remove("nys-radiobutton__radio--force-outline"), this.checked = !0, this._isGrouped() || this._uncheckOtherRadios(this), J(this, "nys-change", {
      id: this.id,
      checked: this.checked,
      name: this.name,
      value: this.value
    }));
  }
  // Note to self:
  // Theoretically this function is no longer needed with the new change. But account for future revamp to "eat our own dog food"
  // within the radiogroup, we may need this function to keep track of navigation into the "other option". So keeping function until then.
  async _handleKeydown(e) {
    if (this._isGrouped()) return;
    const t = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key];
    if (t === void 0 || this.closest("nys-radiogroup")) return;
    e.preventDefault();
    const n = this._getGroupMembers().filter((i) => !i.disabled);
    if (n.length <= 1) return;
    const o = (n.indexOf(this) + t + n.length) % n.length, r = n[o];
    r.checked = !0, this._uncheckOtherRadios(r), await r.updateComplete, r.focus();
  }
  /** The text the internal `<nys-label>` shows, and the last-resort name. */
  get _labelText() {
    return this.label || (this.other ? "Other" : "");
  }
  /**
   * This component renders into the light DOM (see createRenderRoot), so the
   * native <input>, the internal <nys-label>, and any external labelling element
   * all share one tree scope: a plain aria-labelledby IDREF resolves natively and
   * needs none of the cross-shadow machinery (associateControlRefs) that
   * nys-checkbox requires.
   *
   * When the referenced element is a <nys-label>, its text lives in ITS shadow
   * root; the reference still names the input because nys-label mirrors `label`
   * onto its host via ElementInternals.ariaLabel — do not remove that mirror.
   * That mirror is also why the internal label must NOT be aria-hidden: the name
   * is read from the element the user can see, which is the whole point.
   */
  get _hasExternalLabel() {
    return !!this.labelledby;
  }
  // The internal <nys-label> is dropped when hidden, when an external label
  // supersedes it, or when there is nothing to label with. `nothing` (not a
  // boolean) so lit never renders the literal string "false".
  get _renderInternalLabel() {
    return !this.hideLabel && !this._hasExternalLabel && !!this._labelText;
  }
  /** Id of the internal `<nys-label>`, which is also what names the input. */
  get _internalLabelId() {
    return `${this.id}-label`;
  }
  /**
   * The `aria-labelledby` IDREF for the native input, resolved in priority order:
   * an author-supplied `labelledby` first, then the visible internal label.
   *
   * Naming the input from the element the user can actually see is what keeps the
   * accessible name and the visible text identical (WCAG 2.5.3 Label in Name).
   * The old path built a separate `aria-label` string from the same `label` prop,
   * which is a copy that can drift and that voice-control users cannot rely on
   * (#1820). This component renders into the light DOM, so a plain IDREF resolves
   * natively in one tree scope.
   */
  get _labelledById() {
    if (this._hasExternalLabel) return this.labelledby;
    if (this._renderInternalLabel) return this._internalLabelId;
  }
  /**
   * Last-resort accessible name, used only when `hideLabel` suppressed the visible
   * label and no external `labelledby` was given. There is no element left to point
   * at, and a nameless radio is worse than a duplicated string.
   */
  get _fallbackAriaLabel() {
    return this._labelledById ? void 0 : this._labelText || void 0;
  }
  render() {
    return y`
      <div class="nys-radiobutton" @click=${this._handleWrapperClick}>
        <div class="nys-radiobutton__main-container">
          <input
            id="input-${this.id}"
            type="radio"
            class="nys-radiobutton__radio"
            name="${_(
      this.name && !this._isGrouped() ? this.name : void 0
    )}"
            .checked=${this.checked}
            ?disabled=${this.disabled}
            .value=${this.value}
            ?required="${this.required}"
            form=${_(this.form || void 0)}
            @change="${this._handleChange}"
            @keydown="${this._handleKeydown}"
            @blur="${this._handleFocusOut}"
            aria-labelledby=${_(this._labelledById)}
            aria-label=${_(this._fallbackAriaLabel)}
          />
          ${this._renderInternalLabel ? y`<nys-label
                id="${this._internalLabelId}"
                label="${this._labelText}"
                description=${_(this.description || void 0)}
              >
              </nys-label>` : W}
        </div>
      </div>
    `;
  }
}
Ge([
  l({ type: Boolean, reflect: !0 })
], Be.prototype, "checked");
Ge([
  l({ type: Boolean, reflect: !0 })
], Be.prototype, "disabled");
Ge([
  l({ type: Boolean, reflect: !0 })
], Be.prototype, "required");
Ge([
  l({ type: String })
], Be.prototype, "label");
Ge([
  l({ type: String })
], Be.prototype, "description");
Ge([
  l({ type: String, reflect: !0 })
], Be.prototype, "id");
Ge([
  l({ type: String, reflect: !0 })
], Be.prototype, "name");
Ge([
  l({ type: String })
], Be.prototype, "value");
Ge([
  l({ type: String, reflect: !0 })
], Be.prototype, "form");
Ge([
  l({ type: String, reflect: !0 })
], Be.prototype, "size");
Ge([
  l({ type: Boolean, reflect: !0 })
], Be.prototype, "tile");
Ge([
  l({ type: Boolean, reflect: !0 })
], Be.prototype, "other");
Ge([
  l({ type: Boolean })
], Be.prototype, "showOtherError");
Ge([
  l({ type: String })
], Be.prototype, "labelledby");
Ge([
  l({ type: Boolean })
], Be.prototype, "hideLabel");
Ge([
  fo("input")
], Be.prototype, "_inputEl");
customElements.get("nys-radiobutton") || customElements.define("nys-radiobutton", Be);
const Of = `:host{display:block;--_nys-radiobutton-size: var(--nys-size-400, 32px);--_nys-radiobutton-border-radius: var(--nys-radius-md, 4px);--_nys-radiobutton-border-width: var(--nys-border-width-md, 2px);--_nys-radiobutton-outline-color: var(--nys-color-focus, #004dd1);--_nys-radiobutton-outline-width: var(--nys-border-width-md, 2px);--_nys-radiobutton-outline-offset: var(--nys-space-2px, 2px);--_nys-radiobutton-gap: var(--nys-space-150, 12px);--_nys-radiogroup-gap: var(--nys-space-200, 16px);--_nys-radiobutton-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-radiobutton-font-size: var(--nys-font-size-ui-md, 16px);--_nys-radiobutton-font-weight--label: var(--nys-font-weight-regular, 400);--_nys-radiobutton-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-radiobutton-color: var( --nys-color-text, var(--nys-color-neutral-900, #1b1b1b) );--_nys-radiobutton-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-radiobutton-border-color: var(--nys-color-neutral-600, #62666a);--_nys-radiobutton-background-color--hover: var( --nys-color-neutral-50, #ededed );--_nys-radiobutton-border-color--hover: var(--nys-color-ink, #1b1b1b);--_nys-radiobutton-background-color--active: var( --nys-color-neutral-100, #d0d0ce );--_nys-radiobutton-border-color--active: var(--nys-color-ink, #1b1b1b);--_nys-radiobutton-background-color--checked: var(--nys-color-theme, #154973);--_nys-radiobutton-background-color--disabled: var( --nys-color-ink-reverse, #f0f0f0 );--_nys-radiobutton-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-radiobutton-border-color--disabled: var( --nys-color-neutral-100, #d0d0ce );--_nys-radiobutton-background-color--checked--disabled: var( --nys-color-neutral-100, #d0d0ce );--_nys-radiobutton-border-color--checked--disabled: var( --nys-color-neutral-100, #d0d0ce )}:host([hidden]){display:none}:host([size=sm]){--_nys-radiobutton-size: var(--nys-size-300, 24px);--_nys-radiobutton-border-radius: var(--nys-radius-sm, 2px);--_nys-radiogroup-gap: var(--nys-space-100, 8px);--_nys-radiobutton-gap: var(--nys-space-100, 8px)}:host([size=md]){--_nys-radiobutton-size: var(--nys-size-400, 32px);--_nys-radiobutton-border-radius: var(--nys-radius-md, 4px);--_nys-radiogroup-gap: var(--nys-space-200, 16px);--_nys-radiobutton-gap: var(--nys-space-150, 12px)}:host([tile]){--_nys-radiobutton-font-weight--label: var(--nys-font-weight-semibold, 600);--_nys-radiobutton-border-width--tile: var(--nys-border-width-sm, 1px);--_nys-radiobutton-border-radius--tile: var(--nys-radius-md, 4px);--_nys-radiobutton-border-color--tile: var(--nys-color-neutral-100, #d0d0ce);--_nys-radiobutton-background-color--tile: var( --nys-color-ink-reverse, #ffffff );--_nys-radiobutton-padding--x--tile: var(--nys-space-250, 20px);--_nys-radiobutton-padding--y--tile: var(--nys-space-200, 16px);--_nys-radiobutton-border-color--tile--hover: var( --nys-color-neutral-700, #4a4d4f );--_nys-radiobutton-background-color--tile--hover: var( --nys-color-ink-reverse, #ffffff );--_nys-radiobutton-border-color--tile--active: var( --nys-color-neutral-900, #1b1b1b );--_nys-radiobutton-background-color--tile--active: var( --nys-color-ink-reverse, #ffffff );--_nys-radiobutton-border-color--tile--checked: var( --nys-color-theme-mid, #457aa5 );--_nys-radiobutton-background-color--tile--checked: var( --nys-color-theme-faint, #f7fafd );--_nys-radiobutton-border-color--tile--disabled: var( --nys-color-neutral-100, #d0d0ce );--_nys-radiobutton-background-color--tile--disabled: var( --nys-color-ink-reverse, #ffffff )}:host([tile][size=sm]){--_nys-radiobutton-padding--x--tile: var(--nys-space-200, 16px);--_nys-radiobutton-padding--y--tile: var(--nys-space-150, 12px)}:host([tile][showError]){--_nys-radiobutton-border-color--tile: var(--nys-color-danger, #b52c2c);--_nys-radiobutton-border-color--tile--hover: var( --nys-color-danger, #b52c2c );--_nys-radiobutton-border-color--tile--active: var( --nys-color-danger, #b52c2c );--_nys-radiobutton-border-color--tile--checked: var( --nys-color-danger, #b52c2c )}.nys-radiogroup{display:flex;flex-direction:column;gap:var(--nys-space-200, 16px);font-family:var(--_nys-radiobutton-font-family);font-size:var(--_nys-radiobutton-font-size);line-height:var(--_nys-radiobutton-line-height)}.nys-radiogroup legend{margin-bottom:var(--nys-space-200, 16px)}.nys-radiogroup__content{gap:var(--_nys-radiogroup-gap);display:flex;flex-direction:column}.nys-radiobutton{display:flex;flex-direction:column;font-family:var(--_nys-radiobutton-font-family);font-size:var(--_nys-radiobutton-font-size);line-height:var(--_nys-radiobutton-line-height);border-radius:var(--_nys-radiobutton-border-radius--tile);border:var(--_nys-radiobutton-border-width--tile) solid var(--_nys-radiobutton-border-color--tile);background-color:var(--_nys-radiobutton-background-color--tile);padding:var(--_nys-radiobutton-padding--y--tile) var(--_nys-radiobutton-padding--x--tile)}.nys-radiobutton__radio{appearance:none;width:var(--_nys-radiobutton-size);height:var(--_nys-radiobutton-size);min-width:var(--_nys-radiobutton-size);min-height:var(--_nys-radiobutton-size);max-width:var(--_nys-radiobutton-size);max-height:var(--_nys-radiobutton-size);border:solid var(--_nys-radiobutton-border-width) var(--_nys-radiobutton-border-color);background-color:var(--_nys-radiobutton-background-color);border-radius:100%;background-repeat:no-repeat;background-position:center;background-size:contain;outline-offset:var(--_nys-radiobutton-outline-offset);outline:none;margin:0 0 auto;box-sizing:border-box}.nys-radiobutton:hover,.nys-radiobutton:hover *{cursor:pointer}.nys-radiobutton__radio:not(:disabled):checked{background-image:url('data:image/svg+xml;utf8,<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11" r="11" stroke="white" stroke-width="6"/></svg>');background-color:var(--_nys-radiobutton-background-color--checked)}:host([tile]) .nys-radiobutton:has(.nys-radiobutton__radio:not(:disabled):checked){border-color:var(--_nys-radiobutton-border-color--tile--checked);background-color:var(--_nys-radiobutton-background-color--tile--checked)}:host([tile]) .nys-radiobutton:has(.nys-radiobutton__radio:not(:disabled):checked:hover){cursor:default}.nys-radiobutton__radio:disabled:checked{background-image:url('data:image/svg+xml;utf8,<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11" r="11" stroke="white" stroke-width="6"/></svg>');border-color:var(--_nys-radiobutton-border-color--checked--disabled);background-color:var(--_nys-radiobutton-background-color--checked--disabled)}:host([tile]) .nys-radiobutton:has(.nys-radiobutton__radio:disabled){border-color:var(--_nys-radiobutton-border-color--tile--disabled);background-color:var(--_nys-radiobutton-background-color--tile--disabled)}.nys-radiobutton__radio:disabled{background-color:var(--_nys-radiobutton-background-color--disabled);border-color:var(--_nys-radiobutton-border-color--disabled);cursor:not-allowed}.nys-radiobutton__radio:hover:not(:disabled):not(:checked),.nys-radiobutton:hover .nys-radiobutton__radio:not(:disabled):not(:checked){border-color:var(--_nys-radiobutton-border-color--hover);background-color:var(--_nys-radiobutton-background-color--hover)}:host([tile]) .nys-radiobutton:hover:has(.nys-radiobutton__radio:not(:disabled):not(:checked)){border-color:var(--_nys-radiobutton-border-color--tile--hover);background-color:var(--_nys-radiobutton-background-color--tile--hover);outline:solid var(--_nys-radiobutton-border-width--tile) var(--_nys-radiobutton-border-color--tile--hover)}.nys-radiobutton__radio:active:not(:disabled):not(:checked),.nys-radiobutton:active .nys-radiobutton__radio:not(:disabled):not(:checked){border-color:var(--_nys-radiobutton-border-color--active);background-color:var(--_nys-radiobutton-background-color--active)}:host([tile]) .nys-radiobutton:active:has(.nys-radiobutton__radio:not(:disabled):not(:checked)){border-color:var(--_nys-radiobutton-border-color--tile--active);background-color:var(--_nys-radiobutton-background-color--tile--active);outline:solid var(--_nys-radiobutton-border-width--tile) var(--_nys-radiobutton-border-color--tile--active)}:host(:focus-visible){outline:none}:host(:focus-visible) .nys-radiobutton__radio{outline:solid var(--_nys-radiobutton-outline-width) var(--_nys-radiobutton-outline-color)}.nys-radiobutton__radio:focus-visible,.nys-radiobutton__radio--invalid-focus{outline:solid var(--_nys-radiobutton-outline-width) var(--_nys-radiobutton-outline-color);outline-offset:var(--_nys-radiobutton-outline-offset)}.nys-radiobutton__main-container{display:flex;align-items:center}.nys-radiobutton__other-container{display:flex;padding-inline-start:calc(var(--_nys-radiobutton-size) + var(--_nys-radiobutton-gap))}.nys-radiobutton__main-container>nys-label{--_nys-label-font-weight: var(--_nys-radiobutton-font-weight--label);display:flex;padding-inline-start:var(--_nys-radiobutton-gap)}:host([tile]) .nys-radiobutton__main-container>nys-label{--_nys-description-font-style: normal}.nys-radiobutton:has(.nys-radiobutton__radio:disabled) .nys-radiobutton__main-container>nys-label,.nys-radiobutton:has(.nys-radiobutton__radio:disabled) .nys-radiobutton__main-container>nys-label *{cursor:not-allowed;--_nys-label-cursor: not-allowed;--_nys-label-color: var(--_nys-radiobutton-color--disabled);--_nys-description-color: var(--_nys-radiobutton-color--disabled);color:var(--_nys-radiobutton-color--disabled)}fieldset{all:unset;display:contents}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;border:0}`;
var Rf = Object.defineProperty, Bf = Object.getOwnPropertyDescriptor, Pe = (s, e, t, n) => {
  for (var o = n > 1 ? void 0 : n ? Bf(e, t) : e, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = (n ? i(e, t, o) : i(o)) || o);
  return n && o && Rf(e, t, o), o;
};
const Dr = class Dr extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.required = !1, this.optional = !1, this.label = "", this.description = "", this.tile = !1, this.tooltip = "", this.form = null, this.size = "md", this.errorMessage = "", this._showOtherError = !1, this._value = null, this._syncingValueFromChildren = !1, this._slottedDescriptionText = "", this._radios = [], this.isMobile = !1, this._hasUserInteracted = !1, this._handleMobileQuery = () => {
      this.isMobile = this._mobileQuery.matches;
    }, this._handleRadiobtnClick = (e, t) => {
      const n = this.shadowRoot?.querySelector(
        `#input-${e.id}`
      );
      e.disabled || t.target === n || n?.click();
    }, this._handleHostFocusIn = (e) => {
      this._containsFocus(e.relatedTarget) || ue(this, "focus");
    }, this._handleHostFocusOut = (e) => {
      this._containsFocus(e.relatedTarget) || ue(this, "blur");
    };
  }
  get value() {
    return this._value ?? "";
  }
  set value(e) {
    const t = this._value ?? "";
    this._value = e === "" || e == null ? null : e, this._syncingValueFromChildren || this._applyValueToChildren(), this.requestUpdate("value", t);
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals). super.connectedCallback()
   * assigns an id (prefix = localName) when one is not provided.
   */
  // The host is the semantic grouping element: expose role="radiogroup" on the
  // host's accessibility node via the shared ReflectsAriaMixin instead of a
  // hand-attached ElementInternals.
  get defaultRole() {
    return "radiogroup";
  }
  connectedCallback() {
    super.connectedCallback(), this._mobileQuery = window.matchMedia("(max-width: 479px)"), this.isMobile = this._mobileQuery.matches, this._mobileQuery.addEventListener("change", this._handleMobileQuery), this.addEventListener("invalid", this._handleInvalid), this.addEventListener("focusin", this._handleHostFocusIn), this.addEventListener("focusout", this._handleHostFocusOut), this._childObserver = new MutationObserver(() => {
      this._radios = this._getAllRadios(), this.requestUpdate();
    }), this._childObserver.observe(this, { childList: !0 });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("invalid", this._handleInvalid), this.removeEventListener("focusin", this._handleHostFocusIn), this.removeEventListener("focusout", this._handleHostFocusOut), this._mobileQuery.removeEventListener("change", this._handleMobileQuery), this._childObserver?.disconnect();
  }
  async firstUpdated() {
    await this.updateComplete, this._radios = this._getAllRadios(), this._syncValueFromChildren(), this._setValue(), this._setRadioButtonRequire(), this._updateRadioButtonsSize(), this._getSlotDescriptionForAria(), this._initializeChildAttributes(), this._updateGroupTabIndex();
  }
  // Derive the required message before rendering, not after, so the write
  // _manageRequire() makes from updated() is a no-op and Lit doesn't schedule
  // a second update (see lit.dev/msg/change-in-update).
  willUpdate(e) {
    (e.has("required") || e.has("value")) && !this.componentErrorShowing && this.querySelector("nys-radiobutton") && (this.internalValidationMessage = this.required && !this._value ? "Please select an option." : "");
  }
  updated(e) {
    (e.has("required") || e.has("value")) && (this.componentErrorShowing || this._manageRequire()), e.has("size") && this._updateRadioButtonsSize(), this._updateGroupTabIndex(), this._forwardRadioDescriptions();
  }
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  _setValue() {
    this.setFormValue(this._value);
  }
  /**
   * Set `value` from a child selection without pushing the same state back
   * down (and without firing `nys-change`).
   */
  _setValueFromChild(e) {
    this._syncingValueFromChildren = !0, this.value = e ?? "", this._syncingValueFromChildren = !1;
  }
  /**
   * Apply a programmatically set `value` to the child radiobuttons and the
   * form value. Setting `checked` on a child never fires `nys-change` (only
   * user interaction does), so no change events echo back.
   */
  _applyValueToChildren() {
    this._getAllRadios().forEach((e) => {
      e.checked = this._value !== null && e.value === this._value;
    }), this.setFormValue(this._value);
  }
  /**
   * Derive `value` from the currently checked child. Runs off the default
   * slot's `slotchange`, so it covers first render and dynamically added
   * radios without scheduling work inside the update cycle.
   */
  _syncValueFromChildren() {
    const e = this._getAllRadios().find(
      (t) => t.checked || t.hasAttribute("checked")
    );
    this._setValueFromChild(e ? e.value : null);
  }
  _setRadioButtonRequire() {
    this.querySelectorAll("nys-radiobutton").forEach((t, n) => {
      this.required && n === 0 && t.setAttribute("required", "required");
    });
  }
  async _manageRequire() {
    const t = Array.from(this.querySelectorAll("nys-radiobutton"))[0];
    if (t) {
      const n = this.shadowRoot?.querySelector(
        `#input-${t.id}`
      );
      this.required && !this._value ? (this.internalValidationMessage = "Please select an option.", this.setValidityFromState(
        { valueMissing: !0 },
        this.resolvedErrorMessage(),
        n ?? t
        // pass the custom element, not shadow input
      )) : (this.setComponentError(!1), this.internalValidationMessage = "", this.clearValidity());
    }
  }
  // checkValidity()/reportValidity() come from NysFormControlElement and
  // consult ElementInternals, matching the sibling form controls. The
  // internals validity is kept current by _manageRequire and
  // _validateOtherAndEmitError.
  _getAllRadios() {
    return Array.from(
      this.querySelectorAll("nys-radiobutton")
    );
  }
  _updateGroupTabIndex() {
    const e = this._getAllRadios(), t = e.find((n) => n.checked && !n.disabled) || e.find((n) => !n.disabled);
    e.forEach((n) => {
      const o = this.shadowRoot?.querySelector(
        `#input-${n.id}`
      );
      o && (o.tabIndex = n === t ? 0 : -1);
    });
  }
  // This callback is automatically called when the parent form is reset.
  formResetCallback() {
    this.querySelectorAll("nys-radiobutton").forEach((t) => {
      t.checked = !1;
    }), this._setValueFromChild(null), this.setFormValue(null), this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this._hasUserInteracted = !1, this.requestUpdate();
  }
  _handleSlotChange() {
    this._radios = Array.from(this.querySelectorAll("nys-radiobutton")), this._syncValueFromChildren(), this.requestUpdate();
  }
  // Apply ARIA & initial tabindex to each child radio
  _initializeChildAttributes() {
    this._getAllRadios().forEach((t) => {
      t.getAttribute("tabindex") !== "-1" && t.setAttribute("tabindex", "-1");
    });
  }
  _updateRadioButtonsSize() {
    this.querySelectorAll("nys-radiobutton").forEach((t) => {
      t.getAttribute("size") !== this.size && t.setAttribute("size", this.size);
    });
  }
  _selectRadio(e) {
    if (e.checked || e.disabled) return;
    this._getAllRadios().forEach((n) => {
      n.checked = !1;
    }), e.checked = !0, this._showOtherError = !1, this._hasUserInteracted = !1, this.name = e.name, this._setValueFromChild(e.value), this.setFormValue(e.value), this.internalValidationMessage = "", this.clearValidity(), this.setComponentError(!1), this._updateGroupTabIndex(), this.requestUpdate(), J(this, "nys-change", {
      id: e.id,
      checked: e.checked,
      name: e.name,
      value: e.value
    });
  }
  // Get the slotted text contents so native VO can attempt to announce it within the legend in the fieldset
  _getSlotDescriptionForAria() {
    const t = this.shadowRoot?.querySelector(
      'slot[name="description"]'
    )?.assignedNodes({ flatten: !0 }) || [];
    this._slottedDescriptionText = t.map((n) => n.textContent?.trim()).filter(Boolean).join(", ");
  }
  _forwardRadioDescriptions() {
    this._radios.forEach((e) => {
      const t = e.querySelector(
        ':scope > [slot="description"]'
      );
      if (!t) return;
      const n = this.shadowRoot?.querySelector(`#${e.id}-label`);
      n && t.parentElement !== n && n.appendChild(t);
    });
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  async _handleInvalid(e) {
    e.preventDefault();
    const n = this._getAllRadios().find((r) => r.other && r.checked);
    if (n && n.value.trim() === "") {
      this.setComponentError(!0), this._hasUserInteracted = !0, this._validateOtherAndEmitError(n), await this.updateComplete;
      const r = this.shadowRoot?.querySelector("nys-textinput");
      if (r) {
        await r.updateComplete, r.focus();
        return;
      }
    }
    this.setComponentError(!0), await this._manageRequire();
    const o = this._getAllRadios().find(
      (r) => !r.disabled
    );
    if (o) {
      const r = () => {
        const u = this.shadowRoot?.querySelector(
          `#input-${o.id}`
        );
        u?.focus(), u?.classList.add("nys-radiobutton__radio--invalid-focus");
      }, i = this.internals?.form;
      i ? Array.from(i.elements).find((b) => {
        if (b.tagName.toLowerCase() === "nys-radiogroup") {
          const g = b, x = Array.from(
            g.querySelectorAll("nys-radiobutton")
          );
          return g.required && !x.some((k) => k.checked);
        }
        return typeof b.checkValidity == "function" && !b.checkValidity();
      }) === this && r() : r();
    }
  }
  // Arrow / Space / Enter navigation at group level
  async _handleKeyDown(e) {
    if (![
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      " ",
      "Enter"
    ].includes(e.key) || (e.key === "ArrowLeft" || e.key === "ArrowRight") && e.composedPath().some((g) => g.tagName === "NYS-TEXTINPUT"))
      return;
    e.preventDefault();
    const n = this._getAllRadios().filter((b) => !b.disabled), o = e.target, r = n.find(
      (b) => this.shadowRoot?.querySelector(`#input-${b.id}`) === o
    ) || n.find((b) => b.checked) || n[0];
    let i = 0;
    ["ArrowUp", "ArrowLeft"].includes(e.key) ? i = -1 : ["ArrowDown", "ArrowRight"].includes(e.key) && (i = 1);
    let u = n.indexOf(r) + i;
    u < 0 && (u = n.length - 1), u >= n.length && (u = 0);
    const p = n[u];
    this._selectRadio(p), await this.updateComplete, this._updateGroupTabIndex(), this.shadowRoot?.querySelector(`#input-${p.id}`)?.focus();
  }
  _handleTextInput(e, t) {
    const n = t.target;
    e.value = n.value, this._setValueFromChild(n.value), this.setFormValue(n.value), this._hasUserInteracted && this._validateOtherAndEmitError(e), J(this, "nys-other-input", {
      id: e.id,
      name: e.name,
      value: e.value
    });
  }
  _handleTextInputBlur(e) {
    this._hasUserInteracted = !0, this._validateOtherAndEmitError(e);
  }
  _validateOtherAndEmitError(e) {
    if (!e.other) return;
    if (!e.checked || !this._hasUserInteracted) {
      this._showOtherError = !1;
      return;
    }
    const t = e.value.trim() === "";
    this._showOtherError = t;
    const n = this.shadowRoot?.querySelector(
      `#input-${e.id}`
    );
    t ? (this.internalValidationMessage = "Please enter a value for this option.", this.setValidityFromState(
      {
        customError: !0
      },
      this.resolvedErrorMessage(),
      n ?? e
    ), this.setComponentError(!0)) : (this.internalValidationMessage = "", this.clearValidity(), this.setComponentError(!1));
  }
  _handleOtherKeydown(e) {
    (e.key == "Space" || e.key === " ") && e.stopPropagation();
  }
  _handleGroupFocusout(e) {
    const t = e.relatedTarget;
    if (t && this.shadowRoot?.contains(t)) return;
    const n = this._getAllRadios().find(
      (o) => o.other && o.checked
    );
    n && n.value.trim() === "" && (this._hasUserInteracted = !0, this._validateOtherAndEmitError(n));
  }
  /** True when `node` is inside this group, including its shadow DOM. */
  _containsFocus(e) {
    return !!e && (e === this || this.contains(e) || !!this.shadowRoot?.contains(e));
  }
  _handleRadiobtnFocus(e) {
    e.dispatchEvent(
      new CustomEvent("nys-focus", { bubbles: !0, composed: !0 })
    );
  }
  _handleRadiobtnBlur(e) {
    this.shadowRoot?.querySelector(
      `#input-${e.id}`
    )?.classList.remove("nys-radiobutton__radio--invalid-focus"), e.dispatchEvent(
      new CustomEvent("nys-blur", { bubbles: !0, composed: !0 })
    );
  }
  render() {
    return y` <slot
        style="display:none"
        @slotchange=${this._handleSlotChange}
      ></slot>
      <fieldset
        aria-label="${this.label}${this._slottedDescriptionText ? ` ${this._slottedDescriptionText}` : this.description ? ` ${this.description}` : ""}"
        role="radiogroup"
        aria-required=${this.required ? "true" : "false"}
        class="nys-radiogroup"
        @focusout=${this._handleGroupFocusout}
      >
        <legend>
          <nys-label
            label=${this.label}
            description=${this.description}
            flag=${this.required ? "required" : this.optional ? "optional" : ""}
            tooltip=${this.tooltip}
          >
            <slot name="description" slot="description"
              >${this.description}</slot
            >
          </nys-label>
        </legend>
        <div class="nys-radiogroup__content" @keydown=${this._handleKeyDown}>
          ${this._radios.map(
      (e, t) => y`
              <div
                class="nys-radiobutton"
                @click=${(n) => this._handleRadiobtnClick(e, n)}
              >
                <div class="nys-radiobutton__main-container">
                  <!-- <span class="nys-radiobutton__radio" tabindex="-1"></span> -->
                  <input
                    id="input-${e.id}"
                    type="radio"
                    class="nys-radiobutton__radio"
                    name="${_(e.name || void 0)}"
                    .checked=${e.checked}
                    ?disabled=${e.disabled}
                    .value=${e.value}
                    ?required=${this.required && t === 0}
                    form=${_(e.form || void 0)}
                    aria-labelledby=${_(
        e.label || e.other ? `${e.id}-label` : void 0
      )}
                    aria-invalid=${this.showError ? "true" : "false"}
                    aria-errormessage=${`${this.id}--error`}
                    aria-describedby=${_(
        this.showError ? `${this.id}--error` : void 0
      )}
                    @change=${() => this._selectRadio(e)}
                    @focus=${() => this._handleRadiobtnFocus(e)}
                    @blur=${() => this._handleRadiobtnBlur(e)}
                  />
                  ${(e.label || e.other) && y`<nys-label
                    id="${e.id}-label"
                    label="${e.label || (e.other ? "Other" : "")}"
                    description=${_(e.description || void 0)}
                  >
                  </nys-label>`}
                </div>
                <div class="nys-radiobutton__other-container">
                  ${e.other && e.checked ? y`
                        <nys-textinput
                          .value=${e.value}
                          id=${"radiobutton-other-" + e.id}
                          @nys-input=${(n) => this._handleTextInput(e, n)}
                          @nys-blur=${() => this._handleTextInputBlur(e)}
                          @keydown=${this._handleOtherKeydown}
                          @nys-focus=${() => e.classList.remove("focused")}
                          ariaLabel="Other"
                          aria-invalid=${e.showOtherError || this._showOtherError ? "true" : "false"}
                          width=${this.isMobile ? "full" : "md"}
                          ?disabled=${e.disabled}
                        ></nys-textinput>
                      ` : ""}
                </div>
              </div>
            `
    )}
        </div>
        <nys-errormessage
          id="${this.id}--error"
          ?showError=${this.showError}
          errorMessage=${this.resolvedErrorMessage()}
          .showDivider=${!this.tile}
        ></nys-errormessage>
      </fieldset>`;
  }
};
Dr.styles = E(Of), Dr.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let Ce = Dr;
Pe([
  l({ type: String, reflect: !0 })
], Ce.prototype, "id", 2);
Pe([
  l({ type: String, reflect: !0 })
], Ce.prototype, "name", 2);
Pe([
  l({ type: Boolean, reflect: !0 })
], Ce.prototype, "required", 2);
Pe([
  l({ type: Boolean, reflect: !0 })
], Ce.prototype, "optional", 2);
Pe([
  l({ type: String })
], Ce.prototype, "label", 2);
Pe([
  l({ type: String })
], Ce.prototype, "description", 2);
Pe([
  l({ type: Boolean, reflect: !0 })
], Ce.prototype, "tile", 2);
Pe([
  l({ type: String })
], Ce.prototype, "tooltip", 2);
Pe([
  l({ type: String, reflect: !0 })
], Ce.prototype, "form", 2);
Pe([
  l({ type: String, reflect: !0 })
], Ce.prototype, "size", 2);
Pe([
  l({ type: String })
], Ce.prototype, "errorMessage", 2);
Pe([
  l({ type: Boolean, reflect: !0, noAccessor: !0 })
], Ce.prototype, "showError", 2);
Pe([
  C()
], Ce.prototype, "_showOtherError", 2);
Pe([
  l({ attribute: !1 })
], Ce.prototype, "value", 1);
Pe([
  C()
], Ce.prototype, "_slottedDescriptionText", 2);
Pe([
  C()
], Ce.prototype, "_radios", 2);
Pe([
  C()
], Ce.prototype, "isMobile", 2);
customElements.get("nys-radiogroup") || customElements.define("nys-radiogroup", Ce);
var Pf = Object.defineProperty, Ks = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Pf(e, t, o), o;
};
class Tn extends P {
  constructor() {
    super(...arguments), this.disabled = !1, this.selected = !1, this.value = "", this.label = "", this.hidden = !1;
  }
  firstUpdated() {
    const e = this.shadowRoot?.querySelector("slot");
    e && e.addEventListener("slotchange", () => {
      const t = e.assignedNodes({ flatten: !0 });
      t.length > 0 && (this.label = t[0].textContent?.trim() || "");
    });
  }
  render() {
    return y`
      <option
        ?disabled=${this.disabled}
        ?selected=${this.selected}
        value=${this.value}
        label=${this.label}
        ?hidden=${this.hidden}
      >
        <slot>${this.label}</slot>
      </option>
    `;
  }
}
Ks([
  l({ type: Boolean, reflect: !0 })
], Tn.prototype, "disabled");
Ks([
  l({ type: Boolean, reflect: !0 })
], Tn.prototype, "selected");
Ks([
  l({ type: String })
], Tn.prototype, "value");
Ks([
  l({ type: String })
], Tn.prototype, "label");
Ks([
  l({ type: Boolean, reflect: !0 })
], Tn.prototype, "hidden");
customElements.get("nys-option") || customElements.define("nys-option", Tn);
const Ff = ':host{display:block;--_nys-select-width: 100%;--_nys-select-height: var(--nys-size-500, 40px);--_nys-select-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-select-font-size: var(--nys-font-size-ui-md, 16px);--_nys-select-font-weight: var(--nys-font-weight-regular, 400);--_nys-select-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-select-gap: var(--nys-space-50, 4px);--_nys-select-border-radius: var(--nys-radius-md, 4px);--_nys-select-padding: var(--nys-space-100, 8px) var(--nys-space-400, 32px) var(--nys-space-100, 8px) var(--nys-space-100, 8px);--_nys-select-color: var(--nys-color-text, #1b1b1b);--_nys-select-color--error: var( --nys-color-danger, var(--nys-color-red-600, #b52c2c) );--_nys-select-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-select-background-color--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-select-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-select-border-width: var(--nys-border-width-sm, 1px);--_nys-select-border-color: var(--nys-color-neutral-400, #909395);--_nys-select-border-color--hover: var(--nys-color-neutral-900, #1b1b1b);--_nys-select-border-color--focus: var(--nys-color-focus, #004dd1);--_nys-select-border-color--disabled: var(--nys-color-neutral-200, #bec0c1);--_nys-select-border-default: var(--nys-border-width-sm, 1px) solid var(--nys-color-neutral-400, #909395)}:host([hidden]){display:none}:host([inverted]){--_nys-select-border-color--focus: var(--nys-color-focus-reverse, #7aa5e7)}.nys-select{display:flex;flex-direction:column;gap:var(--_nys-select-gap);font-family:var(--_nys-select-font-family)}.nys-select__select{color:var(--_nys-select-color);font-weight:var(--_nys-select-font-weight);font-family:var(--_nys-select-font-family);border-radius:var(--_nys-select-border-radius);border:solid var(--_nys-select-border-width) var(--_nys-select-border-color);font-size:var(--_nys-select-font-size);padding:var(--_nys-select-padding);width:var(--_nys-select-width);height:var(--_nys-select-height);max-width:100%;text-indent:1px;background:var(--_nys-select-background-color);appearance:none;text-overflow:ellipsis}.nys-select__selectwrapper{position:relative;display:inline-block;width:var(--_nys-select-width);max-width:100%}.nys-select__icon{color:var(--_nys-select-color);position:absolute;right:10px;top:50%;transform:translateY(-50%);pointer-events:none}:host([width=sm]){--_nys-select-width: var(--nys-select-form-width-sm, 88px)}:host([width=md]){--_nys-select-width: var(--nys-select-form-width-md, 200px)}:host([width=lg]){--_nys-select-width: var(--nys-select-form-width-lg, 384px)}:host([width=full]){--_nys-select-width: 100%;flex:1}.nys-select__select:hover:not(:disabled){cursor:pointer;border-color:var(--_nys-select-border-color--hover);outline:solid var(--_nys-select-border-width) var(--_nys-select-border-color--hover)}.nys-select__select:focus{border-color:var(--_nys-select-border-color--focus);outline:solid var(--_nys-select-border-width) var(--_nys-select-border-color--focus)}.nys-select__select:disabled{background-color:var(--_nys-select-background-color--disabled);border-color:var(--_nys-select-border-color--disabled);cursor:not-allowed;color:var(--_nys-select-color--disabled)}.nys-select__select:disabled~.nys-select__icon{color:var(--_nys-select-color--disabled)}:host([showError]){--_nys-select-border-default: var(--nys-border-width-sm, 1px) solid var(--_nys-select-color--error)}';
var Nf = Object.defineProperty, Ke = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Nf(e, t, o), o;
};
const Lr = class Lr extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.label = "", this.description = "", this.ariaLabel = "", this.value = "", this.disabled = !1, this.required = !1, this.optional = !1, this._placeholderToggled = !1, this.tooltip = "", this.form = null, this.inverted = !1, this.showError = !1, this.errorMessage = "", this.width = "full", this._hasUserInteracted = !1;
  }
  /** True while a placeholder option is rendered, including a blank one. */
  get _hasPlaceholder() {
    return this.placeholder != null;
  }
  // need this flag for "eager mode"
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("invalid", this._handleInvalid);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("invalid", this._handleInvalid);
  }
  firstUpdated() {
    this._setValue();
  }
  _handleSlotChange() {
    const e = this.shadowRoot?.querySelector(
      'slot:not([name="description"])'
    ), t = this.shadowRoot?.querySelector("select");
    if (!e || !t) return;
    if (Array.from(t.children).forEach((i) => {
      i.hasAttribute("data-native") || i.remove();
    }), e.assignedElements({ flatten: !0 }).forEach((i) => {
      if (i instanceof Tn) {
        const u = document.createElement("option");
        u.value = i.value, u.textContent = i.label || i.textContent?.trim() || "", u.disabled = i.disabled, u.defaultSelected = i.selected, u.selected = i.selected, t.appendChild(u);
        return;
      }
      if (i.tagName === "OPTION") {
        const u = i, p = u.cloneNode(!0);
        p.disabled = u.disabled, p.selected = u.selected, t.appendChild(p);
        return;
      }
      if (i.tagName === "OPTGROUP") {
        const u = document.createElement("optgroup");
        u.label = i.label, i.disabled && (u.disabled = !0), Array.from(i.children).forEach((p) => {
          if (p instanceof Tn) {
            const b = document.createElement("option");
            b.value = p.value, b.textContent = p.label || p.textContent?.trim() || "", b.disabled = p.disabled, b.defaultSelected = p.selected, b.selected = p.selected, u.appendChild(b);
          } else if (p.tagName === "OPTION") {
            const b = p.cloneNode(!0);
            u.appendChild(b);
          }
        }), t.appendChild(u);
        return;
      }
    }), !!this.value && Array.from(t.options).some((i) => i.value === this.value)) {
      t.value = this.value;
      return;
    }
    const r = Array.from(t.options).find((i) => i.selected);
    r && (this.value = r.value, this.setFormValue(this.value));
  }
  /**
   * The value a native `<select>` resets to: the option marked `selected` in
   * markup, else the first enabled option (the placeholder option, when rendered).
   */
  _getDefaultValue() {
    const e = this.shadowRoot?.querySelector("select");
    if (!e) return "";
    const t = Array.from(e.options);
    return (t.find((o) => o.defaultSelected) ?? t.find((o) => !o.disabled && !o.closest("optgroup[disabled]")))?.value ?? "";
  }
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  _setValue() {
    this.setFormValue(this.value), this._manageRequire();
  }
  _manageRequire() {
    const e = this.shadowRoot?.querySelector("select");
    if (!e) return;
    this.required && !this.value ? (this.internalValidationMessage = "This field is required.", this.setValidityFromState(
      { valueMissing: !0 },
      this.resolvedErrorMessage(),
      e
    )) : (this.internalValidationMessage = "", this.clearValidity(), this._hasUserInteracted = !1);
  }
  _setValidityMessage(e = "") {
    const t = this.shadowRoot?.querySelector("select");
    t && (this.showError = !!e, this.internalValidationMessage = e, e ? this.setValidityFromState(
      { customError: !0 },
      this.resolvedErrorMessage(),
      t
    ) : this.clearValidity());
  }
  _validate() {
    const e = this.shadowRoot?.querySelector("select");
    if (!e) return;
    let t = e.validationMessage;
    this._manageRequire(), this._setValidityMessage(t);
  }
  // This callback is automatically called when the parent form is reset.
  formResetCallback() {
    this.value = this._getDefaultValue();
    const e = this.shadowRoot?.querySelector("select");
    e && (e.value = this.value), this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this.requestUpdate();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  // This helper function is called to perform the element's native validation.
  checkValidity() {
    const e = this.shadowRoot?.querySelector("select");
    return e ? e.checkValidity() : !0;
  }
  _handleInvalid(e) {
    e.preventDefault(), this._hasUserInteracted = !0, this._validate(), this.showError = !0;
    const t = this.shadowRoot?.querySelector("select");
    if (t) {
      const n = this.internals?.form;
      n ? Array.from(n.elements).find(
        (i) => typeof i.checkValidity == "function" && !i.checkValidity()
      ) === this && t.focus() : t.focus();
    }
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  // Handle change event to bubble up selected value
  _handleChange(e) {
    const t = e.target;
    this.value = t.value, this.setFormValue(this.value), this.required && this.value && (this.showError = !1, this.internalValidationMessage = "", this.clearValidity()), this._hasUserInteracted && this._validate(), J(this, "nys-change", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  // Handle focus event
  _handleFocus() {
    ue(this, "focus");
  }
  // Handle blur event
  _handleBlur() {
    this._hasUserInteracted || (this._hasUserInteracted = !0), this._validate(), ue(this, "blur");
  }
  // Derive the required message before rendering, not after, so the write
  // _manageRequire() makes from firstUpdated()/updated() is a no-op and Lit
  // doesn't schedule a second update (see lit.dev/msg/change-in-update).
  willUpdate(e) {
    super.willUpdate(e), this._placeholderToggled = this.hasUpdated && e.has("placeholder") && e.get("placeholder") != null !== this._hasPlaceholder, (!this.hasUpdated || e.has("value") || e.has("required")) && (this.internalValidationMessage = this.required && !this.value ? "This field is required." : "");
  }
  // Check if the current value matches any option, and if so, set it as selected
  updated(e) {
    if (super.updated(e), e.has("value")) {
      const t = this.shadowRoot?.querySelector("select");
      t && (t.value = this.value), this._setValue();
    }
    e.has("required") && !e.has("value") && this._manageRequire(), this._placeholderToggled && this.updateComplete.then(() => {
      this.value = this._getDefaultValue();
    });
  }
  render() {
    return y`
      <div class="nys-select">
        <nys-label
          id="${this.id}--label"
          label=${this.label}
          description=${this.description}
          flag=${this.required ? "required" : this.optional ? "optional" : ""}
          tooltip=${this.tooltip}
          ?inverted=${this.inverted}
        >
          <slot name="description" slot="description">${this.description}</slot>
        </nys-label>
        <div class="nys-select__selectwrapper">
          <select
            class="nys-select__select"
            name=${this.name}
            id=${this.id + "--native"}
            form=${_(this.form || void 0)}
            ?disabled=${this.disabled}
            ?required=${this.required}
            aria-disabled="${this.disabled}"
            aria-labelledby=${_(
      this.label ? this.id + "--label" : void 0
    )}
            aria-label=${_(
      !this.label && this.ariaLabel ? this.ariaLabel : void 0
    )}
            aria-invalid=${this.showError ? "true" : "false"}
            aria-errormessage=${this.id + "--error"}
            aria-describedby=${_(
      this.showError ? this.id + "--error" : void 0
    )}
            .value=${this.value}
            @focus="${this._handleFocus}"
            @blur="${this._handleBlur}"
            @change="${this._handleChange}"
          >
            ${this._hasPlaceholder ? y`<option data-native value="">${this.placeholder}</option>` : W}
          </select>
          <slot
            style="display: none;"
            @slotchange=${this._handleSlotChange}
          ></slot>
          <nys-icon
            name="chevron_down"
            size="2xl"
            class="nys-select__icon"
          ></nys-icon>
        </div>
        <nys-errormessage
          id=${this.id + "--error"}
          ?showError=${this.showError}
          errorMessage=${this.resolvedErrorMessage()}
        ></nys-errormessage>
      </div>
    `;
  }
};
Lr.styles = E(Ff), Lr.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let ze = Lr;
Ke([
  l({ type: String, reflect: !0 })
], ze.prototype, "id");
Ke([
  l({ type: String, reflect: !0 })
], ze.prototype, "name");
Ke([
  l({ type: String })
], ze.prototype, "label");
Ke([
  l({ type: String })
], ze.prototype, "description");
Ke([
  l({ type: String })
], ze.prototype, "ariaLabel");
Ke([
  l({ type: String })
], ze.prototype, "value");
Ke([
  l({ type: Boolean, reflect: !0 })
], ze.prototype, "disabled");
Ke([
  l({ type: Boolean, reflect: !0 })
], ze.prototype, "required");
Ke([
  l({ type: Boolean, reflect: !0 })
], ze.prototype, "optional");
Ke([
  l({ type: String, reflect: !0 })
], ze.prototype, "placeholder");
Ke([
  l({ type: String })
], ze.prototype, "tooltip");
Ke([
  l({ type: String, reflect: !0 })
], ze.prototype, "form");
Ke([
  l({ type: Boolean, reflect: !0 })
], ze.prototype, "inverted");
Ke([
  l({ type: Boolean, reflect: !0 })
], ze.prototype, "showError");
Ke([
  l({ type: String })
], ze.prototype, "errorMessage");
Ke([
  l({ type: String, reflect: !0 })
], ze.prototype, "width");
customElements.get("nys-select") || customElements.define("nys-select", ze);
const qf = '@charset "UTF-8";:host{display:block;--_nys-skipnav-padding--y: var(--nys-space-100, 8px);--_nys-skipnav-padding--x: var(--nys-space-200, 16px);--_nys-skipnav-gap: var(--nys-space-100, 8px);--_nys-skipnav-border-width: var(--nys-border-width-md, 2px);--_nys-skipnav-border-color: var(--nys-color-link, #004dd1);--_nys-skipnav-border-radius: var(--nys-radius-sm, 2px);--_nys-skipnav-outline-width: var(--nys-border-width-md, 2px);--_nys-skipnav-outline-offset: var(--nys-space-2px, 2px);--_nys-skipnav-outline-color: var(--nys-color-focus, #004dd1);--_nys-skipnav-font-size: var(--nys-font-size-ui-md, 16px);--_nys-skipnav-font-weight: var(--nys-font-weight-semibold, 600);--_nys-skipnav-letter-spacing: var(--nys-font-letterspacing-ui-md, .044px);--_nys-skipnav-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-skipnav-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-skipnav-color: var(--nys-color-link, #004dd1);--_nys-skipnav-background-color: var(--nys-color-surface, #ffffff)}:host([hidden]){display:none}.nys-skipnav__link{position:absolute;left:auto;top:-4.8rem;display:inline-flex;padding:var(--_nys-skipnav-padding--y) var(--_nys-skipnav-padding--x);align-items:flex-end;gap:var(--_nys-skipnav-gap);background:var(--_nys-skipnav-background-color);color:var(--_nys-skipnav-color);border:var(--_nys-skipnav-border-width) solid var(--_nys-skipnav-border-color);border-radius:var(--_nys-skipnav-border-radius);font-family:var(--_nys-skipnav-font-family);font-size:var(--_nys-skipnav-font-size);font-style:normal;font-weight:var(--_nys-skipnav-font-weight);line-height:var(--_nys-skipnav-line-height);letter-spacing:var(--_nys-skipnav-letter-spacing);text-decoration-line:underline;text-decoration-style:solid;text-decoration-skip-ink:auto;text-decoration-thickness:7%;text-underline-offset:auto;text-underline-position:from-font;z-index:100;transition:.15s ease-in-out}.nys-skipnav__link:focus,.nys-skipnav__link.show{top:0;left:auto}.nys-skipnav__link:focus-visible{outline:solid var(--_nys-skipnav-outline-width) var(--_nys-skipnav-outline-color);outline-offset:var(--_nys-skipnav-outline-offset)}';
var Vf = Object.defineProperty, id = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Vf(e, t, o), o;
};
const Ha = class Ha extends I {
  constructor() {
    super(), this.id = "", this.href = "";
  }
  // super.connectedCallback() (NysElement) auto-assigns a unique id
  // (prefix = localName) when one is not provided. The accessible "skip link"
  // role lives on the inner native <a> element, so defaultRole stays null and no
  // role is reflected onto the host.
  connectedCallback() {
    super.connectedCallback();
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _handleFocus() {
    this.shadowRoot?.querySelector(".nys-skipnav__link")?.classList.add("show");
  }
  _handleBlur() {
    this.shadowRoot?.querySelector(".nys-skipnav__link")?.classList.remove("show");
  }
  _handleClick(e) {
    const t = (this.href || "#main-content").replace("#", ""), n = document.getElementById(t);
    n && (e.preventDefault(), n.setAttribute("tabindex", "-1"), n.focus(), n.style.outline = "none");
  }
  render() {
    return y`
      <div class="nys-skipnav">
        <a
          href=${this.href ? this.href : "#main-content"}
          tabindex="0"
          class="nys-skipnav__link"
          @focus="${this._handleFocus}"
          @blur="${this._handleBlur}"
          @click="${this._handleClick}"
        >
          Skip to main content
        </a>
      </div>
    `;
  }
};
Ha.styles = E(qf);
let Ns = Ha;
id([
  l({ type: String, reflect: !0 })
], Ns.prototype, "id");
id([
  l({ type: String })
], Ns.prototype, "href");
customElements.get("nys-skipnav") || customElements.define("nys-skipnav", Ns);
const ad = ':host{display:block;--_nys-stepper-font-size: var(--nys-font-size-ui-md, 16px);--_nys-stepper-font-weight: var(--nys-font-weight-semibold, 600);--_nys-stepper-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-stepper-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-step-color: var(--nys-color-text, #1b1b1b);--_nys-stepper-background-color: var(--nys-color-surface-raised, #f6f6f6)}:host([hidden]){display:none}.nys-stepper{font-family:var(--_nys-stepper-font-family);font-size:var(--_nys-stepper-font-size);font-weight:var(--_nys-stepper-font-weight);line-height:var(--_nys-stepper-line-height);display:flex;flex-direction:column;counter-reset:step;background-color:var(--_nys-stepper-background-color);max-width:100%;height:100%}.nys-stepper__header{display:flex;flex-direction:column;padding:var(--nys-space-400, 32px) var(--nys-space-400, 32px) var(--nys-space-150, 12px)}::slotted(div[slot=actions]){display:flex;flex-wrap:wrap;justify-content:flex-start;gap:var(--nys-space-100, 8px);margin-bottom:var(--nys-space-300, 24px)}.nys-stepper__counter{display:none;text-decoration:underline;text-decoration-style:solid;text-decoration-skip-ink:auto;text-decoration-thickness:7%;text-underline-offset:auto;text-underline-position:from-font;color:var(--nys-color-text, #1b1b1b);text-overflow:ellipsis;font-family:var(--nys-font-family-ui, "Proxima Nova");font-size:var(--nys-font-size-ui-md, 16px);font-style:normal;font-weight:400;line-height:var(--nys-font-size-ui-md, 16px);cursor:pointer;width:fit-content}.nys-stepper__steps{list-style:none;margin:0;display:flex;flex-direction:column;padding:var(--nys-space-150, 12px) var(--nys-space-400, 32px) var(--nys-space-400, 32px);overflow-y:scroll;height:fit-content;height:-moz-available;scrollbar-width:none;background:linear-gradient(var(--nys-color-surface-raised, #f6f6f6) 30%,rgba(255,255,255,0)) center top,linear-gradient(rgba(255,255,255,0),var(--nys-color-surface-raised, #f6f6f6) 70%) center bottom,linear-gradient(to bottom,#63636333,#0000) top,linear-gradient(to top,#63636333,#0000) bottom;background-repeat:no-repeat;background-size:100% 40px,100% 40px,100% 14px,100% 14px;background-attachment:local,local,scroll,scroll;background-color:var(--nys-color-surface-raised, #f6f6f6)}.nys-step{position:relative;counter-increment:step;display:flex;flex-direction:column}.nys-step__contentwrapper{appearance:none;-webkit-appearance:none;background:none;border:none;margin:0;padding:0;font:inherit;color:inherit;text-align:inherit;display:flex;flex-direction:row;align-items:center;gap:var(--nys-space-150, 12px);cursor:default;width:fit-content}.nys-step__contentwrapper:focus-visible{outline:solid var(--nys-color-focus, #004dd1) var(--nys-border-width-md, 2px);outline-offset:var(--nys-space-2px, 2px);border-radius:var(--nys-radius-md, 4px)}.nys-step__linewrapper{width:24px;display:flex;justify-content:center}.nys-step__line{width:var(--nys-size-1px, 1px);height:var(--nys-size-300, 24px);border-radius:var(--nys-radius-round, 1776px);background:var(--nys-color-black-transparent-200, rgba(27, 27, 27, .2));margin:var(--nys-space-100, 8px) 0}.nys-step__number{border-radius:var(--nys-radius-round, 1776px);border:var(--nys-size-1px, 1px) solid var(--nys-color-neutral-400, #909395);background:var(--nys-color-white-transparent-900, rgba(255, 255, 255, .9));width:var(--nys-size-300, 24px);min-width:var(--nys-size-300, 24px);max-width:var(--nys-size-300, 24px);height:var(--nys-size-300, 24px);min-height:var(--nys-size-300, 24px);max-height:var(--nys-size-300, 24px);display:flex;align-items:center;justify-content:center;text-align:center;color:var(--nys-color-text, #1b1b1b)}:host([previous]) .nys-step__number,:host([previous]) .nys-step__line,:host([current]) .nys-step__number,:host([current]) .nys-step__line{background-color:var(--nys-color-theme-stronger, #081b2b);color:var(--nys-color-text-reverse, #ffffff);border-color:var(--nys-color-theme-stronger, #081b2b)}:host([selected]) .nys-step__number{background-color:var(--nys-color-theme, #154973);color:var(--nys-color-text-reverse, #ffffff);border-color:var(--nys-color-theme, #154973);outline:var(--nys-size-50, 4px) solid var(--nys-color-theme-weak, #cddde9)}:host([first]) .nys-step__linewrapper{display:none!important}.nys-step__content{display:flex;flex-direction:column;gap:var(--nys-space-100, 8px)}.nys-step__label{color:var(--_nys-step-color);font-family:var(--_nys-stepper-font-family);font-size:var(--_nys-stepper-font-size);font-weight:var(--_nys-stepper-font-weight);line-height:var(--_nys-stepper-line-height);line-height:var(--nys-font-size-ui-md, 16px);letter-spacing:var(--nys-font-letterspacing-ui-md, .044px);text-decoration-style:solid;text-decoration-skip-ink:auto;text-decoration-thickness:var(7%, 1.12px);text-underline-offset:auto}:host([current]) .nys-step__label,:host([previous]) .nys-step__label{text-decoration-line:underline}:host([current]) .nys-step__contentwrapper,:host([previous]) .nys-step__contentwrapper{cursor:pointer}:host([selected]) .nys-step__label{font-weight:700;text-decoration-line:none}:host([selected]) .nys-step__contentwrapper{cursor:default}:host([selected]) .nys-step__contentwrapper:focus-visible{outline-offset:6px}@media(max-width:1023px){.nys-stepper{max-width:1023px;width:100%}.nys-stepper__header{flex-direction:row-reverse;justify-content:space-between;padding:var(--nys-space-150, 12px);gap:var(--nys-space-200, 16px)}.nys-stepper__headertext{flex:1 1 0;min-width:0}::slotted(div[slot=actions]){margin-bottom:0;min-width:0;justify-content:end}.nys-stepper__counter{display:block}.nys-stepper__steps{flex-direction:row;gap:var(--nys-space-2px, 2px);padding:0}.nys-stepper__steps slot::slotted(*){flex:1}.nys-step__number{border-radius:0;border:none;background-color:var(--nys-color-neutral-200, #bec0c1);height:var(--nys-size-100, 8px);min-height:var(--nys-size-100, 8px);max-height:var(--nys-size-100, 8px);width:100%;min-width:100%;max-width:100%;color:transparent}:host([previous]) .nys-step__number,:host([current]) .nys-step__number{background-color:var(--nys-color-neutral-900, #1b1b1b);color:transparent}:host([selected]) .nys-step__number{background-color:var(--nys-color-theme-mid, #457aa5);outline:none}.nys-step__content,.nys-step__linewrapper{display:none}.nys-step__contentwrapper{cursor:default;pointer-events:none;width:auto}:host([isCompactExpanded]) .nys-step__content,:host([isCompactExpanded]) .nys-step__linewrapper{display:flex}:host([isCompactExpanded]) .nys-stepper__header{padding-bottom:var(--nys-space-250, 20px)}:host([isCompactExpanded]) .nys-stepper__steps{width:-webkit-fill-available;width:-moz-available;z-index:9999;overflow-y:auto;flex-direction:column;gap:0;padding:var(--nys-space-150, 12px) var(--nys-space-400, 32px) var(--nys-space-400, 32px)}:host([isCompactExpanded]) .nys-stepper__steps slot::slotted(*){flex:none}:host([isCompactExpanded]) .nys-step__number{border-radius:var(--nys-radius-round, 1776px);border:1px solid var(--nys-color-neutral-400, #909395);background:var(--nys-color-white-transparent-900, rgba(255, 255, 255, .9));width:var(--nys-space-300, 24px);min-width:var(--nys-space-300, 24px);max-width:var(--nys-space-300, 24px);height:var(--nys-space-300, 24px);min-height:var(--nys-space-300, 24px);max-height:var(--nys-space-300, 24px);color:var(--nys-color-text, #1b1b1b)}:host([isCompactExpanded][previous]) .nys-step__number,:host([isCompactExpanded][previous]) .nys-step__line,:host([isCompactExpanded][current]) .nys-step__number,:host([isCompactExpanded][current]) .nys-step__line{background:var(--nys-color-theme-stronger, #081b2b);color:var(--nys-color-text-reverse, #ffffff);border-color:var(--nys-color-theme-stronger, #081b2b)}:host([isCompactExpanded][selected]) .nys-step__number{background:var(--nys-color-theme, #154973);color:var(--nys-color-text-reverse, #ffffff);border-color:var(--nys-color-theme, #154973);outline:4px solid var(--nys-color-theme-weak, #cddde9)}:host([isCompactExpanded]) .nys-step__contentwrapper{pointer-events:all}}';
var Hf = Object.defineProperty, Bn = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Hf(e, t, o), o;
};
const Ua = class Ua extends I {
  constructor() {
    super(...arguments), this.selected = !1, this.current = !1, this.label = "", this.href = "", this.previous = !1, this.isCompactExpanded = !1, this.stepNumber = 0;
  }
  /** A step is navigable (focusable + activatable) when it is the displayed,
   * current, or a previously-reached step. Future steps are inert. */
  get _navigable() {
    return this.selected || this.current || this.hasAttribute("previous");
  }
  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------
  /**
   * Sets `role="listitem"` on the host so the parent stepper's `<ol>` (which
   * only ever slots `<nys-step>` elements, never real `<li>`s) still forms a
   * valid ARIA list. This is what lets assistive technology announce each
   * step's position and count. Uses a plain attribute (not ElementInternals)
   * so `getAttribute("role")` keeps working for existing consumers/tests,
   * matching the convention used by `<nys-tab>`.
   */
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "listitem");
  }
  _handleActivate(e) {
    typeof this.onClick == "function" && this.onClick(e);
    const t = new CustomEvent("nys-step-click", {
      bubbles: !0,
      composed: !0,
      cancelable: !0,
      detail: { href: this.href, label: this.label }
    });
    (this.hasAttribute("previous") || this.current) && !this.selected && (this.dispatchEvent(t), !t.defaultPrevented && this.href && (window.location.href = this.href));
  }
  render() {
    const e = this._navigable, t = this.stepNumber ? `${this.label}, step ${this.stepNumber}` : `${this.label} Step`, n = y`
      <div class="nys-step__number" aria-hidden="true">${this.stepNumber}</div>
      <div class="nys-step__content">
        <div class="nys-step__label">${this.label}</div>
      </div>
    `;
    return y`
      <div class="nys-step">
        <div class="nys-step__linewrapper">
          <div class="nys-step__line"></div>
        </div>
        ${e ? y`
              <button
                type="button"
                class="nys-step__contentwrapper"
                @click=${this._handleActivate}
                aria-label=${t}
                aria-current=${_(this.current ? "step" : void 0)}
              >
                ${n}
              </button>
            ` : y`
              <div
                class="nys-step__contentwrapper"
                aria-label=${t}
              >
                ${n}
              </div>
            `}
      </div>
    `;
  }
};
Ua.styles = E(ad);
let Ft = Ua;
Bn([
  l({ type: Boolean, reflect: !0 })
], Ft.prototype, "selected");
Bn([
  l({ type: Boolean, reflect: !0 })
], Ft.prototype, "current");
Bn([
  l({ type: String })
], Ft.prototype, "label");
Bn([
  l({ type: String })
], Ft.prototype, "href");
Bn([
  l({ type: Boolean, reflect: !0 })
], Ft.prototype, "previous");
Bn([
  l({ type: Boolean })
], Ft.prototype, "isCompactExpanded");
Bn([
  l({ attribute: !1 })
], Ft.prototype, "onClick");
Bn([
  l({ type: Number })
], Ft.prototype, "stepNumber");
customElements.get("nys-step") || customElements.define("nys-step", Ft);
var Uf = Object.defineProperty, Zs = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Uf(e, t, o), o;
};
const ja = class ja extends I {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.label = "", this._counterText = "initial", this.isCompactExpanded = !1, this._stepsNumbered = !1, this._onStepClick = async (e) => {
      const t = e.composedPath().find(
        (i) => i instanceof HTMLElement && i.tagName.toLowerCase() === "nys-step"
      );
      if (!t) return;
      const n = Array.from(this.querySelectorAll("nys-step")), o = n.findIndex(
        (i) => i.hasAttribute("current")
      ), r = n.indexOf(t);
      o !== -1 && r > o || t.hasAttribute("selected") || (n.forEach((i) => i.removeAttribute("selected")), t.setAttribute("selected", ""), this._updateCounter(), this.isCompactExpanded = !1);
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("nys-step-click", this._onStepClick), requestAnimationFrame(() => this._validateSteps());
  }
  disconnectedCallback() {
    this.removeEventListener("nys-step-click", this._onStepClick), super.disconnectedCallback();
  }
  _validateSteps() {
    Array.from(this.children).forEach((e) => {
      const t = e instanceof HTMLElement && e.tagName.toLowerCase() === "nys-step", n = e instanceof HTMLElement && e.hasAttribute("slot") && e.getAttribute("slot") === "actions";
      !t && !n && (console.warn(
        "Only <nys-step> elements or the <div slot='actions'> container are allowed as direct children of <nys-stepper>. Removing:",
        e
      ), e.remove());
    });
  }
  _validateButtonSlot(e) {
    const n = e.target.assignedElements();
    if (n.length !== 1 || n[0].tagName.toLowerCase() !== "div") {
      console.warn(
        "The 'actions' slot must have exactly one <div> as a direct child."
      );
      return;
    }
    const o = n[0];
    Array.from(o.children).forEach((r) => {
      r instanceof HTMLElement && r.tagName.toLowerCase() === "nys-button" ? (r.setAttribute("size", "sm"), r.hasAttribute("fullWidth") && (r.style.flex = "1 1 0")) : (console.warn(
        "The <div> inside 'actions' slot only accepts <nys-button> elements. Removing invalid node:",
        r
      ), r.remove());
    });
  }
  _updateCounter() {
    let e;
    if (this.isCompactExpanded)
      e = "Back to Form", this.style.height = "-webkit-fit-content", this.style.height = "-moz-fit-content", this.style.height = "fit-content";
    else {
      this.style.height = "auto";
      const t = this.querySelectorAll("nys-step"), n = Array.from(t).findIndex(
        (r) => r.hasAttribute("selected")
      ), o = t.length;
      e = n >= 0 ? `Step ${n + 1} of ${o}` : `Step 1 of ${o}`;
    }
    e !== this._counterText && (this._counterText = e);
  }
  willUpdate() {
    const e = this.querySelectorAll("nys-step");
    this._stepsNumbered || (e.forEach((r, i) => {
      r.stepNumber = i + 1;
    }), this._stepsNumbered = !0);
    let t = !1, n = !1, o = !1;
    e.forEach((r, i) => {
      r.current && (o ? r.current = !1 : o = !0), i === 0 ? r.setAttribute("first", "") : r.removeAttribute("first"), r.current ? (t = !0, r.previous = !1) : t ? r.previous = !1 : r.previous = !0, r.selected && (t || n ? r.selected = !1 : n = !0), this.isCompactExpanded ? r.setAttribute("isCompactExpanded", "") : r.removeAttribute("isCompactExpanded");
    }), n || (o ? e.forEach((r) => {
      r.current && !n && (r.setAttribute("selected", ""), n = !0);
    }) : e.length > 0 && (e[0].setAttribute("current", ""), e[0].setAttribute("selected", ""))), this._updateCounter();
  }
  _toggleCompact() {
    this.isCompactExpanded = !this.isCompactExpanded;
  }
  _handleCounterKeydown(e) {
    (e.key === " " || e.key === "Enter") && (e.preventDefault(), this._toggleCompact());
  }
  render() {
    return y`
      <div class="nys-stepper" name=${this.name}>
        <div class="nys-stepper__header">
          <slot name="actions" @slotchange=${this._validateButtonSlot}></slot>
          <div class="nys-stepper__headertext">
            <div class="nys-stepper__label">${this.label}</div>
            <div
              class="nys-stepper__counter"
              @click=${this._toggleCompact}
              @keydown=${this._handleCounterKeydown}
              role="button"
              tabindex="0"
              aria-label=${this.isCompactExpanded ? "Collapse step navigation to view the form" : `Expand step navigation. You are on ${this._counterText}`}
              aria-expanded=${this.isCompactExpanded ? "true" : "false"}
            >
              ${this._counterText}
            </div>
          </div>
        </div>
        <nav
          class="nys-stepper__nav"
          aria-label=${this.label?.trim() ? `${this.label} progress` : "Progress"}
        >
          <ol class="nys-stepper__steps" role="list">
            <slot></slot>
          </ol>
        </nav>
      </div>
    `;
  }
};
ja.styles = E(ad);
let zn = ja;
Zs([
  l({ type: String, reflect: !0 })
], zn.prototype, "id");
Zs([
  l({ type: String, reflect: !0 })
], zn.prototype, "name");
Zs([
  l({ type: String })
], zn.prototype, "label");
Zs([
  C()
], zn.prototype, "_counterText");
Zs([
  l({ type: Boolean, reflect: !0 })
], zn.prototype, "isCompactExpanded");
customElements.get("nys-stepper") || customElements.define("nys-stepper", zn);
const ld = ':host{--_nys-tabgroup-gap: var(--nys-space-100, 8px);--_nys-tabgroup-padding: var(--nys-space-50, 4px);--_nys-tabgroup-background-color: var(--nys-color-surface, #ffffff);--_nys-tab-border-width: 3px;--_nys-tab-border-radius: var(--nys-radius-md, 4px);--_nys-tab-border-color: var(--nys-color-neutral-50);--_nys-tab-border-color--hover: var(--nys-color-theme-weak, #cddde9);--_nys-tab-border-color--active: var(--nys-color-theme-mid, #457aa5);--_nys-tab-border-color--disabled: var(--_nys-tab-border-color);--_nys-tab-border-color--selected: var(--nys-color-theme, #154973);--_nys-tab-border-color--selected--hover: var( --nys-color-theme-strong, #0e324f );--_nys-tab-border-color--selected--active: var( --nys-color-theme-stronger, #081b2b );--_nys-tab-background-color: var(--nys-color-surface, #ffffff);--_nys-tab-background-color--hover: var(--nys-color-theme-weaker, #eff6fb);--_nys-tab-background-color--active: var(--nys-color-theme-weak, #cddde9);--_nys-tab-background-color--disabled: var(--_nys-tab-background-color);--_nys-tab-background-color--selected: var(--nys-color-neutral-10, #f6f6f6);--_nys-tab-color: var(--nys-color-text-weak, #4a4d4f);--_nys-tab-color--selected: var(--nys-color-text, #1b1b1b);--_nys-tab-color--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-tab-padding--x: var(--nys-space-150, 12px);--_nys-tab-padding--y: var(--nys-space-200, 16px);--_nys-tabpanel-padding: var(--nys-space-400, 32px);--_nys-tabpanel-max-height: var(--nys-tabpanel-max-height)}:host(nys-tabgroup){display:block}:host(nys-tab){display:inline-flex}:host([hidden]){display:none}.nys-tab{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;cursor:pointer;appearance:none;-webkit-appearance:none;padding:var(--_nys-tab-padding--y) var(--_nys-tab-padding--x);border-color:var(--_nys-tab-border-color);border-style:none none solid;border-width:var(--_nys-tab-border-width);border-radius:var(--_nys-tab-border-radius) var(--_nys-tab-border-radius) 0 0;background-color:var(--_nys-tab-background-color);color:var(--_nys-tab-color);font-family:var(--nys-font-family-ui, var(--nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif));font-size:var(--nys-font-size-ui-md, 16px);font-weight:var(--nys-font-weight-semibold, 600);line-height:var(--nys-size-200, 16px);text-decoration:none}:host(:not([disabled])) .nys-tab:hover{background-color:var(--_nys-tab-background-color--hover);border-color:var(--_nys-tab-border-color--hover);color:var(--_nys-tab-color)}:host(:not([disabled])) .nys-tab:active{background-color:var(--_nys-tab-background-color--active);border-color:var(--_nys-tab-border-color--active);color:var(--_nys-tab-color)}:host([disabled]) .nys-tab{background-color:var(--_nys-tab-background-color--disabled);border-color:var(--_nys-tab-border-color--disabled);color:var(--_nys-tab-color--disabled);cursor:not-allowed;pointer-events:auto}:host(:focus-visible){outline:none}:host(:focus-visible) .nys-tab{outline:solid var(--nys-border-width-md, 2px) var(--nys-color-focus, #004dd1);outline-offset:var(--nys-space-2px, 2px)}:host([selected]) .nys-tab{background-color:var(--_nys-tab-background-color--selected);border-color:var(--_nys-tab-border-color--selected);color:var(--_nys-tab-color--selected)}:host([selected]:not([disabled])) .nys-tab:hover{border-color:var(--_nys-tab-border-color--selected--hover)}:host([selected]:not([disabled])) .nys-tab:active{border-color:var(--_nys-tab-border-color--selected--active)}.nys-tabgroup{background-color:var(--_nys-tabgroup-background-color)}.nys-tabgroup__tabs-container{position:relative}.nys-tabgroup__tabs-container .scroll-shadow{position:absolute;top:50%;transform:translateY(-50%);z-index:2;opacity:0;pointer-events:none;transition:opacity .2s;height:calc(var(--nys-space-600, 48px) + var(--_nys-tab-border-width));width:var(--nys-space-200, 16px)}.nys-tabgroup__tabs-container .scroll-shadow--left{left:0;background-image:linear-gradient(to left,transparent,var(--nys-color-neutral-100, #d0d0ce))}.nys-tabgroup__tabs-container .scroll-shadow--right{right:0;background-image:linear-gradient(to right,transparent,var(--nys-color-neutral-100, #d0d0ce))}.nys-tabgroup__tabs-container .scroll-shadow.is-visible{opacity:1}.nys-tabgroup__tabs-container .nys-tabgroup__tabs-background{position:absolute;inset:0;margin:var(--_nys-tabgroup-padding);border-bottom:solid var(--_nys-tab-border-color) var(--_nys-tab-border-width)}.nys-tabgroup__tabs-container .nys-tabgroup__tabs{position:relative;display:flex;gap:var(--_nys-tabgroup-gap);overflow-x:auto;white-space:nowrap;-ms-overflow-style:none;scrollbar-width:none;padding:var(--_nys-tabgroup-padding)}.nys-tabgroup__tabs-container .nys-tabgroup__tabs::-webkit-scrollbar{display:none}.nys-tabgroup__tabs-container .nys-tabgroup__tabs slot{display:contents}';
var jf = Object.defineProperty, Vr = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && jf(e, t, o), o;
};
const Wa = class Wa extends I {
  constructor() {
    super(...arguments), this.id = "", this.label = "", this.selected = !1, this.disabled = !1, this._onKeydown = (e) => {
      this.disabled || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), this._handleClick());
    }, this._onFocus = () => {
      this.dispatchEvent(
        new CustomEvent("nys-tab-focus", {
          bubbles: !0,
          composed: !0,
          detail: { id: this.id }
        })
      );
    }, this._onBlur = () => {
      this.dispatchEvent(
        new CustomEvent("nys-tab-blur", {
          bubbles: !0,
          composed: !0,
          detail: { id: this.id }
        })
      );
    }, this._onClick = () => {
      this._handleClick();
    };
  }
  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------
  /**
   * Sets `role="tab"` and `tabindex="-1"` on the host (the element that AT
   * will read and that receives keyboard focus). Attaches host-level listeners
   * for keydown, focus, blur, and click so that interaction events work
   * correctly on the host element itself.
   *
   * Click is handled at the host level so iOS VoiceOver double-tap (which
   * dispatches `click` directly on the host because of `role="tab"`, bypassing
   * shadow-DOM children) activates the tab. Normal taps land on the inner
   * `<span>` and bubble up to this listener.
   *
   * `<nys-tabgroup>` overrides `tabindex` to `"0"` on the selected tab.
   */
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "tab"), this.setAttribute("tabindex", "-1"), this.hasAttribute("aria-selected") || this.setAttribute("aria-selected", this.selected ? "true" : "false"), this.addEventListener("keydown", this._onKeydown), this.addEventListener("focus", this._onFocus), this.addEventListener("blur", this._onBlur), this.addEventListener("click", this._onClick);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("keydown", this._onKeydown), this.removeEventListener("focus", this._onFocus), this.removeEventListener("blur", this._onBlur), this.removeEventListener("click", this._onClick);
  }
  /**
   * Keeps `aria-disabled` on the host in sync with the `disabled` property so
   * AT perceives the disabled state on the element it actually focuses.
   */
  updated(e) {
    e.has("disabled") && (this.disabled ? this.setAttribute("aria-disabled", "true") : this.removeAttribute("aria-disabled"));
  }
  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------
  /**
   * Focuses the host element. The host carries `role="tab"` and `tabindex`,
   * so it is the correct element for AT to land on.
   */
  focus(e) {
    super.focus(e);
  }
  /**
   * Focuses the host then dispatches `nys-tab-select`. Called from both the
   * click handler and the keydown handler.
   */
  _handleClick() {
    this.disabled || (this.focus(), this.dispatchEvent(
      new CustomEvent("nys-tab-select", {
        bubbles: !0,
        composed: !0,
        detail: { id: this.id, label: this.label }
      })
    ));
  }
  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  render() {
    return y`<span class="nys-tab">${this.label}</span>`;
  }
};
Wa.styles = E(ld);
let po = Wa;
Vr([
  l({ type: String, reflect: !0 })
], po.prototype, "id");
Vr([
  l({ type: String })
], po.prototype, "label");
Vr([
  l({ type: Boolean, reflect: !0 })
], po.prototype, "selected");
Vr([
  l({ type: Boolean, reflect: !0 })
], po.prototype, "disabled");
customElements.get("nys-tab") || customElements.define("nys-tab", po);
var Wf = Object.defineProperty, cd = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Wf(e, t, o), o;
};
const Ya = class Ya extends I {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this._updateScrollShadows = () => {
      const { scrollLeft: e, scrollWidth: t, clientWidth: n } = this._tabsEl, o = e > 0, r = e + n < t;
      this._shadowLeft.classList.toggle("is-visible", o), this._shadowRight.classList.toggle("is-visible", r);
    }, this._syncChildren = () => {
      const e = this._getTabs(), t = Array.from(this.children).filter(
        (i) => i.tagName.toLowerCase() === "nys-tabpanel"
      );
      e.forEach((i) => {
        i.getAttribute("slot") !== "tab" && i.setAttribute("slot", "tab");
      }), t.forEach((i) => {
        i.getAttribute("slot") !== "panel" && i.setAttribute("slot", "panel");
      });
      const n = this._pairPanels(e, t), o = e.findIndex(
        (i) => i.hasAttribute("selected")
      ), r = o !== -1 ? o : 0;
      this._applySelection(e, n, r);
    }, this._handleWheel = (e) => {
      e.deltaY !== 0 && (e.preventDefault(), this._tabsEl.scrollLeft += e.deltaY);
    };
  }
  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------
  /**
   * Called when the element is inserted into the document.
   * Auto-generates a unique `id` if one was not provided.
   */
  connectedCallback() {
    super.connectedCallback();
  }
  /**
   * Called after the element's shadow DOM has been rendered for the first time.
   *
   * Caches references to the tab list and scroll-shadow elements, performs an
   * initial scroll-shadow evaluation, and attaches:
   * - A `scroll` event listener on `_tabsEl` to update shadows on scroll.
   * - A `ResizeObserver` on `_tabsEl` to update shadows when the container
   *   is resized.
   */
  firstUpdated() {
    const e = this.shadowRoot;
    this._tabsEl = e.querySelector(".nys-tabgroup__tabs"), this._shadowLeft = e.querySelector(".scroll-shadow--left"), this._shadowRight = e.querySelector(".scroll-shadow--right"), this._updateScrollShadows(), this._tabsEl.addEventListener("scroll", this._updateScrollShadows), this._tabsEl.addEventListener("wheel", this._handleWheel, {
      passive: !1
    }), this._resizeObserver = new ResizeObserver(
      () => this._updateScrollShadows()
    ), this._resizeObserver.observe(this._tabsEl);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._tabsEl?.removeEventListener("scroll", this._updateScrollShadows), this._tabsEl?.removeEventListener("wheel", this._handleWheel), this._resizeObserver?.disconnect(), this._resizeObserver = void 0;
  }
  /**
   * Returns all `<nys-tab>` light-DOM children in DOM order.
   *
   * Tabs are projected into the shadow-DOM tablist via the `tab` slot but
   * remain light-DOM children of the group, so they stay reachable by consumer
   * CSS and JavaScript.
   *
   * @returns An array of `HTMLElement` references to every `<nys-tab>` child.
   */
  _getTabs() {
    return Array.from(this.children).filter(
      (e) => e.tagName.toLowerCase() === "nys-tab"
    );
  }
  /**
   * Returns the `<nys-tabpanel>` light-DOM children ordered to align with
   * `_getTabs()` — i.e. `panels[i]` is the panel paired with `tabs[i]`.
   *
   * Pairing honors explicit `aria-labelledby` references first, then falls
   * back to source order for the remaining panels. See {@link _pairPanels}.
   *
   * @returns An array of `HTMLElement` references to every `<nys-tabpanel>`,
   *   in tab-paired order.
   */
  _getPanels() {
    const e = Array.from(this.children).filter(
      (t) => t.tagName.toLowerCase() === "nys-tabpanel"
    );
    return this._pairPanels(this._getTabs(), e);
  }
  /**
   * Orders `panels` to align 1:1 with `tabs`.
   *
   * A panel is paired with a tab when its `aria-labelledby` matches that tab's
   * `id`; explicit references win over position. Panels without a reference
   * fill the remaining tab slots in source order. Any panels whose reference
   * does not resolve to a tab are appended at the end.
   *
   * Idempotent: after `_applySelection` writes `aria-labelledby` onto every
   * panel, re-running this yields the same order.
   *
   * @param tabs - Ordered `<nys-tab>` elements.
   * @param panels - `<nys-tabpanel>` elements in source order.
   * @returns The panels reordered to tab-paired order.
   */
  _pairPanels(e, t) {
    const n = /* @__PURE__ */ new Map(), o = [];
    t.forEach((i) => {
      const u = i.getAttribute("aria-labelledby");
      u ? n.set(u, i) : o.push(i);
    });
    const r = [];
    return e.forEach((i) => {
      i.id && n.has(i.id) ? (r.push(n.get(i.id)), n.delete(i.id)) : o.length > 0 && r.push(o.shift());
    }), n.forEach((i) => r.push(i)), r;
  }
  /**
   * Single source of truth for ARIA wiring, `tabindex`, and panel visibility.
   *
   * For each index `i`:
   * - Sets `selected` / removes `selected` attribute on `tabs[i]`.
   * - Sets `aria-controls` on `tabs[i]` to the `id` of `panels[i]`.
   * - Sets `aria-labelledby` on `panels[i]` to the `id` of `tabs[i]`.
   * - Removes `hidden` from `panels[selectedIndex]`; adds it to all others.
   *
   * Must be called any time the selected tab changes (initial render and
   * subsequent user interactions).
   *
   * @param tabs - Ordered array of `<nys-tab>` elements to update.
   * @param panels - Ordered array of `<nys-tabpanel>` elements to update.
   *   Must be the same length as `tabs` for correct pairing.
   * @param selectedIndex - Zero-based index of the tab/panel pair to activate.
   * @returns void
   */
  _applySelection(e, t, n) {
    e.forEach((o, r) => {
      const i = r === n, u = t[r];
      o.setAttribute("aria-selected", i ? "true" : "false"), o.setAttribute("tabindex", i ? "0" : "-1"), u?.id && o.setAttribute("aria-controls", u.id), i ? o.setAttribute("selected", "") : o.removeAttribute("selected");
    }), t.forEach((o, r) => {
      const i = r === n, u = e[r];
      u && o.setAttribute("aria-labelledby", u.id), i ? o.removeAttribute("hidden") : o.setAttribute("hidden", "");
    });
  }
  /**
   * Handles the `nys-tab-select` custom event bubbled up from a child
   * `<nys-tab>`.
   *
   * Resolves the originating `<nys-tab>` via `composedPath()` (required
   * because the event crosses shadow DOM boundaries), determines its index
   * among the current tab list, and delegates to `_applySelection`.
   *
   * @param e - The `Event` (cast to `CustomEvent`) dispatched by `<nys-tab>`.
   * @returns void
   */
  _handleTabSelect(e) {
    const t = e.composedPath().find(
      (i) => i.tagName?.toLowerCase() === "nys-tab"
    );
    if (!t) return;
    const n = this._getTabs(), o = this._getPanels(), r = n.indexOf(t);
    r !== -1 && this._applySelection(n, o, r);
  }
  /**
   * Implements the
   * {@link https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ ARIA Tabs Pattern}
   * keyboard interaction for a horizontal tablist:
   * - `ArrowRight` — moves focus to the next enabled tab (wraps).
   * - `ArrowLeft` — moves focus to the previous enabled tab (wraps).
   * - `Home` — moves focus to the first enabled tab.
   * - `End` — moves focus to the last enabled tab.
   *
   * Handled keys call `preventDefault()` so they don't trigger the browser's
   * default behavior (e.g. Home/End scrolling the page) — WCAG 2.1.1 Keyboard.
   *
   * Focus is moved without changing selection; Enter / Space on the newly
   * focused tab (handled by `<nys-tab>._onKeydown`) confirm selection.
   *
   * The currently focused tab is resolved via `composedPath()` because focus
   * may sit on a shadow-DOM descendant of `<nys-tab>` rather than the host
   * itself.
   *
   * Disabled tabs are excluded from navigation and will never receive focus
   * via arrow keys.
   *
   * @param e - The `KeyboardEvent` from the tablist `keydown` listener.
   * @returns void
   */
  _handleKeydown(e) {
    const t = this._getTabs().filter((i) => !i.hasAttribute("disabled"));
    if (t.length === 0) return;
    const n = e.composedPath().find(
      (i) => i.tagName?.toLowerCase() === "nys-tab"
    ), o = n ? t.indexOf(n) : -1;
    if (o === -1) return;
    let r = o;
    switch (e.key) {
      case "ArrowLeft":
        r = (o - 1 + t.length) % t.length;
        break;
      case "ArrowRight":
        r = (o + 1) % t.length;
        break;
      case "Home":
        r = 0;
        break;
      case "End":
        r = t.length - 1;
        break;
      default:
        return;
    }
    e.preventDefault(), r !== o && t[r].focus?.();
  }
  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  render() {
    return y`
      <div class="nys-tabgroup" @nys-tab-select=${this._handleTabSelect}>
        <div class="nys-tabgroup__tabs-container">
          <div class="nys-tabgroup__tabs-background"></div>
          <div class="scroll-shadow scroll-shadow--left"></div>
          <div
            class="nys-tabgroup__tabs"
            role="tablist"
            aria-orientation="horizontal"
            aria-label=${this.name}
            @keydown=${this._handleKeydown}
          >
            <slot name="tab" @slotchange=${this._syncChildren}></slot>
          </div>
          <div class="scroll-shadow scroll-shadow--right"></div>
        </div>
        <div class="nys-tabgroup__panels">
          <slot name="panel" @slotchange=${this._syncChildren}></slot>
        </div>
        <slot @slotchange=${this._syncChildren}></slot>
      </div>
    `;
  }
};
Ya.styles = E(ld);
let qs = Ya;
cd([
  l({ type: String, reflect: !0 })
], qs.prototype, "id");
cd([
  l({ type: String })
], qs.prototype, "name");
customElements.get("nys-tabgroup") || customElements.define("nys-tabgroup", qs);
const Yf = ":host{display:block}:host([hidden]){display:none}", Gf = "nys-tabpanel{box-sizing:border-box;padding:var(--_nys-tabpanel-padding);background-color:var(--_nys-tabpanel-background-color);max-height:var(--_nys-tabpanel-max-height);overflow-y:auto}";
var Kf = Object.defineProperty, Zf = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Kf(e, t, o), o;
};
let lr = null;
function Qf() {
  lr || typeof document > "u" || (lr = new CSSStyleSheet(), lr.replaceSync(Gf), document.adoptedStyleSheets = [...document.adoptedStyleSheets, lr]);
}
const Ga = class Ga extends I {
  constructor() {
    super(...arguments), this.id = "";
  }
  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------
  connectedCallback() {
    super.connectedCallback(), Qf(), this.setAttribute("role", "tabpanel"), this.setAttribute("tabindex", "0");
  }
  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  render() {
    return y`<slot></slot>`;
  }
};
Ga.styles = E(Yf);
let xr = Ga;
Zf([
  l({ type: String, reflect: !0 })
], xr.prototype, "id");
customElements.get("nys-tabpanel") || customElements.define("nys-tabpanel", xr);
const Xf = ':host{display:block;--_nys-table-width: 100%;--_nys-table-radius: var(--nys-radius-xl, 12px);--_nys-table-padding: var(--nys-space-100, 8px);--_nys-table-border-color: transparent;--_nys-table-border-width: 0;--_nys-table-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", Helvetica, Arial, sans-serif ) );--_nys-table-font-size: var(--nys-font-size-ui-md, 16px);--_nys-table-font-weight: var(--nys-font-weight-regular, 400);--_nys-table-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-table-font-weight--th: 700;--_nys-table-padding--caption: var(--nys-space-250, 20px) var(--nys-space-150, 12px);--_nys-table-font-size--caption: var(--nys-font-size-ui-lg, 18px);--_nys-table-font-weight--caption: var(--nys-font-weight-bold, 700);--_nys-table-padding--cell--x: var(--nys-space-150, 12px);--_nys-table-padding--cell--y: var( --nys-table-padding--cell--y, var(--nys-space-200, 16px) );--_nys-table-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-table-background-color--striped: var(--nys-color-neutral-10, #f6f6f6);--_nys-table-color--code: var(--nys-color-red-600, #b52c2c);--_nys-table-background-color--code: var(--nys-color-neutral-10, #f6f6f6)}:host([bordered]){--_nys-table-border-color: var(--nys-color-neutral-100, #d0d0ce);--_nys-table-border-width: var(--nys-space-1px, 1px)}:host([download]){display:flex;flex-direction:column;gap:var(--nys-space-150, 12px)}:host([hidden]){display:none}.nys-table{width:var(--_nys-table-width)}', Jf = 'nys-table table{width:var(--_nys-table-width);border-collapse:collapse;background-color:var(--_nys-table-background-color);font:var(--_nys-table-font-weight) var(--_nys-table-font-size)/var(--_nys-table-line-height) var(--_nys-table-font-family)}nys-table caption{padding:var(--_nys-table-padding--caption);font-size:var(--_nys-table-font-size--caption);font-weight:var(--_nys-table-font-weight--caption);text-align:start}nys-table caption div{display:flex;justify-content:space-between;align-items:center}nys-table td{padding:var(--_nys-table-padding--cell--y) var(--_nys-table-padding--cell--x);border:var(--_nys-table-border-width) solid var(--_nys-table-border-color)}nys-table td code{color:var(--_nys-table-color--code);background-color:var(--_nys-table-background-color--code);padding:var(--nys-space-1px) var(--nys-space-2px);border-radius:var(--nys-radius-md)}nys-table th{border:var(--_nys-table-border-width) solid var(--_nys-table-border-color);overflow:hidden;text-overflow:ellipsis;padding:var(--_nys-table-padding--cell--y) var(--_nys-table-padding--cell--x);text-align:start;font-weight:var(--_nys-table-font-weight--th)}nys-table th:has(nys-button){padding:0}nys-table th nys-button{margin:0;width:-moz-available;width:-webkit-fill-available;width:fill-available;justify-content:space-between;--_nys-button-border-width: 0;--_nys-button-border-radius: 0;--_nys-button-padding--x: var(--_nys-table-padding--cell--x);--_nys-button-justify-content: space-between;--_nys-button-outline-offset: -2px}nys-table th.nys-table__sortedcolumn{background-color:var(--nys-color-theme-weak, #cddde9)}nys-table td.nys-table__sortedcolumn{position:relative;z-index:0}nys-table td.nys-table__sortedcolumn:after{content:"";position:absolute;inset:0;background-color:var(--nys-color-theme, #154973);opacity:.1;pointer-events:none;z-index:-1}nys-table[striped] tbody tr:nth-child(odd){background-color:var(--_nys-table-background-color--striped)}nys-table[sortable] th{cursor:pointer}nys-table .sr-only{border:0!important;clip-path:inset(50%)!important;height:1px!important;overflow:hidden!important;margin:-1px!important;padding:0!important;position:absolute!important;width:1px!important;white-space:nowrap!important}';
var eb = Object.defineProperty, wn = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && eb(e, t, o), o;
};
let cr = null;
function tb() {
  cr || typeof document > "u" || (cr = new CSSStyleSheet(), cr.replaceSync(Jf), document.adoptedStyleSheets = [...document.adoptedStyleSheets, cr]);
}
const Ka = class Ka extends I {
  /**************** Lifecycle Methods ****************/
  constructor() {
    super(), this.id = "", this.name = "", this.striped = !1, this.sortable = !1, this.bordered = !1, this.download = "", this._sortColumn = null, this._sortDirection = "none", this._captionText = "", this._observer = null, this._enhancing = !1;
  }
  connectedCallback() {
    super.connectedCallback(), tb();
  }
  firstUpdated() {
    this._setupMutationObserver(), this._handleSlotChange();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._observer?.disconnect();
  }
  willUpdate() {
    const e = Array.from(this.children).find(
      (o) => o.tagName === "TABLE"
    );
    if (!e) return;
    const n = e.querySelector("caption")?.textContent?.trim() ?? "";
    this._captionText !== n && (this._captionText = n);
  }
  /******************** Functions ********************/
  // Returns the real slotted <table>. It stays a light-DOM child of the host
  // (projected through the <slot>, never cloned), so it remains reachable by
  // consumer CSS/JS and any embedded components stay interactive.
  _getSlottedTable() {
    return (this.shadowRoot?.querySelector(
      "slot"
    )?.assignedElements({ flatten: !0 }) ?? []).find((n) => n.tagName === "TABLE");
  }
  _observeTable(e) {
    this._observer?.observe(e, {
      childList: !0,
      subtree: !0,
      characterData: !0
    });
  }
  // Runs `fn` (which mutates the slotted table) with the MutationObserver
  // detached, then re-attaches it. Because we now enhance the real table in
  // place, our own writes would otherwise re-trigger the observer and loop.
  _withObserverPaused(e, t) {
    if (this._enhancing) {
      t();
      return;
    }
    this._enhancing = !0, this._observer?.disconnect();
    try {
      t();
    } finally {
      this._observeTable(e), this._enhancing = !1;
    }
  }
  _handleSlotChange() {
    const e = this._getSlottedTable();
    !e || this._enhancing || this._withObserverPaused(e, () => {
      this._normalizeTableDOM(e), this._applyHeaderScopes(e), this.sortable && this._addSortIcons(e);
    });
  }
  _setupMutationObserver() {
    this._observer = new MutationObserver(() => this._handleSlotChange());
    const e = this._getSlottedTable();
    e && this._observeTable(e);
  }
  _normalizeTableDOM(e) {
    const t = e.querySelector("thead"), n = e.querySelector("tbody");
    if (t && n) return;
    const o = e.querySelector(
      "caption"
    ), r = Array.from(e.querySelectorAll("tr"));
    if (r.length === 0) return;
    const i = document.createElement("thead"), u = document.createElement("tbody"), p = r.findIndex((b) => b.querySelector("th"));
    if (p === -1)
      r.forEach((b) => u.appendChild(b));
    else {
      const b = r[p];
      i.appendChild(b), r.forEach((g, x) => {
        x !== p && u.appendChild(g);
      });
    }
    if (e.innerHTML = "", o && e.appendChild(o), this.sortable) {
      const b = document.createElement("span");
      if (b.setAttribute("class", "sr-only"), b.textContent = "Column headers with buttons are sortable.", o)
        o.appendChild(b);
      else {
        const g = document.createElement("caption");
        g.appendChild(b), e.appendChild(g);
      }
    }
    e.appendChild(i), e.appendChild(u);
  }
  /**
   * Adds scope="col" to every column-header cell in the table head. Header cells
   * inside the body (row headers) are left untouched so authors can still mark
   * them scope="row" themselves; we only set a scope where one is missing.
   */
  _applyHeaderScopes(e) {
    e.querySelectorAll("thead th").forEach((n) => {
      n.hasAttribute("scope") || n.setAttribute("scope", "col");
    });
  }
  _addSortIcons(e) {
    const t = Array.from(e.querySelectorAll("thead th"));
    t.length !== 0 && t.forEach((n, o) => {
      if (n.querySelector("nys-button[part='sort-button']")) return;
      const r = n.textContent?.trim();
      if (!r) return;
      n.textContent = "";
      const i = document.createElement("nys-button");
      i.setAttribute("part", "sort-button"), i.setAttribute("variant", "ghost"), i.setAttribute("label", r), i.setAttribute("fullWidth", "true");
      const u = document.createElement("nys-icon");
      u.setAttribute("slot", "suffix-icon"), u.setAttribute("name", "height"), u.setAttribute("size", "24"), u.setAttribute("color", "var(--nys-color-text-weak, #4a4d4f)"), i.appendChild(u), i.addEventListener("nys-click", (p) => {
        p.stopPropagation(), this._onSortClick(o, e);
      }), n.appendChild(i);
    });
  }
  _updateSortIcons(e) {
    e.querySelectorAll("thead th").forEach((n, o) => {
      const r = n.querySelector("nys-button[part='sort-button']"), i = r?.querySelector(
        "nys-icon[slot='suffix-icon']"
      );
      if (!(!r || !i))
        if (o === this._sortColumn)
          switch (n.classList.add("nys-table__sortedcolumn"), this._sortDirection) {
            case "asc":
              i.setAttribute("name", "straight"), i.setAttribute("color", "var(--nys-color-ink, #1b1b1b)"), i.style.transform = "rotate(0deg)", n.setAttribute("aria-sort", "ascending");
              break;
            case "desc":
              i.setAttribute("name", "straight"), i.setAttribute("color", "var(--nys-color-ink, #1b1b1b)"), i.style.transform = "rotate(180deg)", n.setAttribute("aria-sort", "descending");
              break;
          }
        else
          n.classList.remove("nys-table__sortedcolumn"), i.setAttribute("name", "height"), i.setAttribute("color", "var(--nys-color-text-weak, #4a4d4f)"), i.style.transform = "", n.removeAttribute("aria-sort");
    });
  }
  _onSortClick(e, t) {
    const o = Array.from(t.querySelectorAll("thead th"))[e]?.querySelector("nys-button[part='sort-button']")?.getAttribute("label") ?? "", r = this._sortColumn !== e ? "asc" : this._sortDirection === "asc" ? "desc" : "asc";
    this._emitColumnSortEvent(
      e,
      o,
      r
    ) || (this._sortColumn = e, this._sortDirection = r, this._withObserverPaused(t, () => {
      this._updateSortIcons(t), this._sortTable(t, e, r);
    }));
  }
  _sortTable(e, t, n) {
    const o = e.querySelector("tbody");
    if (!o) return;
    const r = Array.from(o.querySelectorAll("tr")), i = (u) => u.replace(/,/g, "");
    r.sort((u, p) => {
      const b = u.children[t]?.textContent?.trim() ?? "", g = p.children[t]?.textContent?.trim() ?? "", x = Number(i(b)), k = Number(i(g));
      let T;
      return !isNaN(x) && !isNaN(k) ? T = x - k : T = b.localeCompare(g), n === "asc" ? T : -T;
    }), r.forEach((u) => o.appendChild(u)), this._updateSortedColumnStyles(e);
  }
  _updateSortedColumnStyles(e) {
    e.querySelectorAll("tbody tr").forEach((n) => {
      Array.from(n.children).forEach((o, r) => {
        r === this._sortColumn ? o.classList.add("nys-table__sortedcolumn") : o.classList.remove("nys-table__sortedcolumn");
      });
    });
  }
  downloadFile() {
    const e = document.createElement("a");
    e.href = this.download, e.download = this.download.split("/").pop() || "table-data.csv", document.body.appendChild(e), e.click(), document.body.removeChild(e);
  }
  /****************** Event Handlers ******************/
  /**
   * Dispatches the `nys-column-sort` custom event.
   *
   * @param columnIndex - Zero-based index of the sorted column.
   * @param columnLabel - The text label of the sorted column header.
   * @param sortDirection - The new sort direction: "asc", "desc", or "none".
   */
  _emitColumnSortEvent(e, t, n) {
    const o = new CustomEvent("nys-column-sort", {
      detail: { columnIndex: e, columnLabel: t, sortDirection: n },
      bubbles: !0,
      composed: !0,
      cancelable: !0
    });
    return this.dispatchEvent(o), o.defaultPrevented;
  }
  /****************** Render ******************/
  render() {
    return y`
      <div class="nys-table">
        <slot @slotchange=${this._handleSlotChange}></slot>
      </div>
      ${this.download ? y` <nys-button
            id="${this.id}-download-button"
            label=${this._captionText ? `Download ${this._captionText}` : "Download table"}
            size="sm"
            variant="outline"
            prefixIcon="download"
            @nys-click=${this.downloadFile}
          ></nys-button>` : ""}
    `;
  }
};
Ka.styles = E(Xf);
let kt = Ka;
wn([
  l({ type: String, reflect: !0 })
], kt.prototype, "id");
wn([
  l({ type: String, reflect: !0 })
], kt.prototype, "name");
wn([
  l({ type: Boolean, reflect: !0 })
], kt.prototype, "striped");
wn([
  l({ type: Boolean, reflect: !0 })
], kt.prototype, "sortable");
wn([
  l({ type: Boolean, reflect: !0 })
], kt.prototype, "bordered");
wn([
  l({ type: String, reflect: !0 })
], kt.prototype, "download");
wn([
  C()
], kt.prototype, "_sortColumn");
wn([
  C()
], kt.prototype, "_sortDirection");
wn([
  C()
], kt.prototype, "_captionText");
customElements.get("nys-table") || customElements.define("nys-table", kt);
const nb = ':host{display:block;--_nys-textarea-width: 100%;--_nys-textarea-border-radius: var(--nys-radius-md, 4px);--_nys-textarea-border-width: var(--nys-border-width-sm, 1px);--_nys-textarea-border-color: var(--nys-color-neutral-400, #909395);--_nys-textarea-padding: var(--nys-space-200, 16px);--_nys-textarea-gap: var(--nys-space-50, 4px);--_nys-textarea-color: var(--nys-color-ink, #1b1b1b);--_nys-textarea-color--placeholder: var( --nys-color-text-weaker, var(--nys-color-neutral-500, #797c7f) );--_nys-textarea-outline-color--hover: var(--nys-color-neutral-900, #1b1b1b);--_nys-textarea-outline-width: var(--nys-border-width-sm, 1px);--_nys-textarea-outline-color--focus: var(--nys-color-focus, #004dd1);--_nys-textarea-background-color--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-textarea-border-color--disabled: var(--nys-color-neutral-200, #bec0c1);--_nys-textarea-color--disabled: var( --nys-color-text-disabled, var(--nys-color-neutral-200, #bec0c1) );--_nys-textarea-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-textarea-font-size: var(--nys-font-size-ui-md, 16px);--_nys-textarea-font-weight: var(--nys-font-weight-regular, 400);--_nys-textarea-line-height: var(--nys-font-lineheight-ui-md, 24px);--nys-textarea-letterspacing-ui: var( --nys-font-letterspacing-ui-md, var(--nys-font-letterspacing-400, .044px) )}:host([hidden]){display:none}:host([width=sm]){--_nys-textarea-width: var(--nys-form-width-sm, 88px)}:host([width=md]){--_nys-textarea-width: var(--nys-form-width-md, 200px)}:host([width=lg]){--_nys-textarea-width: var(--nys-form-width-lg, 384px)}:host([width=full]){--_nys-textarea-width: 100%;flex:1}:host([showError]){--_nys-textarea-border-color: var(--nys-color-danger, #b52c2c)}:host([inverted]){--_nys-textarea-outline-color--focus: var(--nys-color-focus-reverse, #7aa5e7)}.nys-textarea{font-weight:var(--_nys-textarea-font-weight);font-family:var(--_nys-textarea-font-family);line-height:var(--_nys-textarea-line-height);letter-spacing:var(--nys-textarea-letterspacing-ui);color:var(--_nys-textarea-color);gap:var(--_nys-textarea-gap);display:flex;flex-direction:column}.nys-textarea__textarea{color:var(--_nys-textarea-color);font-size:var(--_nys-textarea-font-size);font-family:var(--_nys-textarea-font-family);border-radius:var(--_nys-textarea-border-radius);border:solid var(--_nys-textarea-border-color) var(--_nys-textarea-border-width);padding:var(--_nys-textarea-padding);width:var(--_nys-textarea-width);line-height:var(--_nys-textarea-line-height);max-width:var(--_nys-textarea-width);box-sizing:border-box}.nys-textarea__textarea::placeholder{color:var(--_nys-textarea-color--placeholder)}.nys-textarea__textarea.none{resize:none}.nys-textarea__textarea:hover:not(:disabled):not(:focus):not([readonly]){outline:solid var(--_nys-textarea-outline-width) var(--_nys-textarea-outline-color--hover);border-color:var(--_nys-textarea-outline-color--hover)}.nys-textarea__textarea:focus:not([readonly]){outline:solid var(--_nys-textarea-outline-width) var(--_nys-textarea-outline-color--focus);border-color:var(--_nys-textarea-outline-color--focus);caret-color:var(--_nys-textarea-outline-color--focus)}.nys-textarea__textarea:disabled,.nys-textarea__textarea:disabled::placeholder{background-color:var(--_nys-textarea-background-color--disabled);border-color:var(--_nys-textarea-border-color--disabled);color:var(--_nys-textarea-color--disabled);cursor:not-allowed}';
var ob = Object.defineProperty, $e = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && ob(e, t, o), o;
};
const Tr = class Tr extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.label = "", this.description = "", this.placeholder = "", this.value = "", this.disabled = !1, this.readonly = !1, this.required = !1, this.optional = !1, this.tooltip = "", this.inverted = !1, this.form = null, this.maxlength = null, this.width = "full", this.rows = 4, this.resize = "vertical", this.errorMessage = "", this.ariaLabel = "", this._hasUserInteracted = !1;
  }
  // need this flag for "eager mode"
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("invalid", this._handleInvalid);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("invalid", this._handleInvalid);
  }
  firstUpdated() {
    this._setValue();
  }
  willUpdate(e) {
    e.has("rows") && this.rows == null && (this.rows = 4), (!this.hasUpdated || e.has("value") || e.has("required") || e.has("readonly")) && (this.internalValidationMessage = this.required && !this.value ? "This field is required" : "");
  }
  async updated(e) {
    if (await Promise.resolve(), e.has("value") && this._setValue(), e.has("readonly") || e.has("required")) {
      const t = this.shadowRoot?.querySelector("textarea");
      t && (t.required = this.required && !this.readonly), this._manageRequire();
    }
  }
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  _setValue() {
    this.setFormValue(this.value), this._manageRequire();
  }
  _manageRequire() {
    const e = this.shadowRoot?.querySelector("textarea");
    if (!e) return;
    this.required && !this.value ? (this.internalValidationMessage = "This field is required", this.setValidityFromState(
      { valueMissing: !0 },
      this.resolvedErrorMessage(),
      e
    )) : (this.internalValidationMessage = "", this.clearValidity(), this._hasUserInteracted = !1);
  }
  _setValidityMessage(e = "") {
    const t = this.shadowRoot?.querySelector("textarea");
    t && (this.internalValidationMessage = e, e ? (this.setComponentError(!0), this.setValidityFromState(
      { customError: !0 },
      this.resolvedErrorMessage(),
      t
    )) : (this.setComponentError(!1), this.clearValidity()));
  }
  _validate() {
    const e = this.shadowRoot?.querySelector("textarea");
    if (!e) return;
    let t = e.validationMessage;
    this._setValidityMessage(t);
  }
  // This callback is automatically called when the parent form is reset.
  formResetCallback() {
    this.value = "";
    const e = this.shadowRoot?.querySelector("textarea");
    e && (e.value = "", e.setAttribute("aria-invalid", "false")), this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this.requestUpdate();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  // This helper function is called to perform the element's native validation.
  checkValidity() {
    const e = this.shadowRoot?.querySelector("textarea");
    return e ? e.checkValidity() : !0;
  }
  _handleInvalid(e) {
    e.preventDefault(), this._hasUserInteracted = !0, this._validate();
    const t = this.shadowRoot?.querySelector("textarea");
    if (t) {
      const n = this.internals?.form;
      n ? Array.from(n.elements).find(
        (i) => typeof i.checkValidity == "function" && !i.checkValidity()
      ) === this && t.focus() : t.focus();
    }
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  // Handle input event to check pattern validity
  _handleInput(e) {
    const t = e.target;
    this.value = t.value, this.setFormValue(this.value), this._hasUserInteracted && this._validate(), J(this, "nys-input", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  // Handle native change (value committed on blur after edits)
  _handleChange(e) {
    const t = e.target;
    this.value = t.value, J(this, "nys-change", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  // Handle focus event
  _handleFocus() {
    ue(this, "focus");
  }
  // Handle blur event
  _handleBlur() {
    this._hasUserInteracted || (this._hasUserInteracted = !0), this._validate(), ue(this, "blur");
  }
  _handleSelect(e) {
    const t = e.target;
    this.value = t.value, J(this, "nys-select", {
      id: this.id,
      value: this.value
    });
  }
  _handleSelectionChange(e) {
    const t = e.target;
    this.value = t.value, J(
      this,
      "nys-selectionchange",
      {
        id: this.id,
        value: this.value
      }
    );
  }
  render() {
    return y`
      <div class="nys-textarea">
        <nys-label
          id="${this.id}--label"
          label=${this.label}
          description=${this.description}
          flag=${this.required && !this.readonly ? "required" : this.optional ? "optional" : ""}
          tooltip=${this.tooltip}
          ?inverted=${this.inverted}
        >
          <slot name="description" slot="description">${this.description}</slot>
        </nys-label>
        <textarea
          class="nys-textarea__textarea ${this.resize}"
          name=${this.name}
          id=${this.id}
          .value=${this.value}
          ?disabled=${this.disabled}
          ?required=${this.required && !this.readonly}
          ?readonly=${this.readonly}
          aria-disabled=${_(this.disabled ? "true" : void 0)}
          aria-required=${_(this.required ? "true" : void 0)}
          aria-labelledby=${_(
      this.label ? this.id + "--label" : void 0
    )}
          aria-label=${_(
      !this.label && this.ariaLabel ? this.ariaLabel : void 0
    )}
          aria-description=${_(this.description || void 0)}
          aria-invalid=${this.showError ? "true" : "false"}
          aria-errormessage=${this.id + "--error"}
          aria-describedby=${_(
      this.showError ? this.id + "--error" : void 0
    )}
          placeholder=${_(
      this.placeholder ? this.placeholder : void 0
    )}
          maxlength=${_(this.maxlength ?? void 0)}
          .rows=${this.rows}
          form=${_(this.form || void 0)}
          @input=${this._handleInput}
          @change=${this._handleChange}
          @focus="${this._handleFocus}"
          @blur="${this._handleBlur}"
          @select="${this._handleSelect}"
          @selectionchange="${this._handleSelectionChange}"
        ></textarea>
        <nys-errormessage
          id=${this.id + "--error"}
          ?showError=${this.showError}
          errorMessage=${this.resolvedErrorMessage()}
        ></nys-errormessage>
      </div>
    `;
  }
};
Tr.styles = E(nb), Tr.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let ae = Tr;
$e([
  l({ type: String, reflect: !0 })
], ae.prototype, "id");
$e([
  l({ type: String, reflect: !0 })
], ae.prototype, "name");
$e([
  l({ type: String })
], ae.prototype, "label");
$e([
  l({ type: String })
], ae.prototype, "description");
$e([
  l({ type: String })
], ae.prototype, "placeholder");
$e([
  l({ type: String })
], ae.prototype, "value");
$e([
  l({ type: Boolean, reflect: !0 })
], ae.prototype, "disabled");
$e([
  l({ type: Boolean, reflect: !0 })
], ae.prototype, "readonly");
$e([
  l({ type: Boolean, reflect: !0 })
], ae.prototype, "required");
$e([
  l({ type: Boolean, reflect: !0 })
], ae.prototype, "optional");
$e([
  l({ type: String })
], ae.prototype, "tooltip");
$e([
  l({ type: Boolean, reflect: !0 })
], ae.prototype, "inverted");
$e([
  l({ type: String, reflect: !0 })
], ae.prototype, "form");
$e([
  l({ type: Number })
], ae.prototype, "maxlength");
$e([
  l({ type: String, reflect: !0 })
], ae.prototype, "width");
$e([
  l({ type: Number })
], ae.prototype, "rows");
$e([
  l({ type: String, reflect: !0 })
], ae.prototype, "resize");
$e([
  l({ type: String })
], ae.prototype, "errorMessage");
$e([
  l({ type: Boolean, reflect: !0, noAccessor: !0 })
], ae.prototype, "showError");
$e([
  l({ type: String })
], ae.prototype, "ariaLabel");
customElements.get("nys-textarea") || customElements.define("nys-textarea", ae);
const sb = '@charset "UTF-8";:host{display:block;--_nys-textinput-width: 100%;--_nys-textinput-height: var(--nys-size-500, 40px);--_nys-textinput-border-radius: var(--nys-radius-md, 4px);--_nys-textinput-border-width: var(--nys-border-width-sm, 1px);--_nys-textinput-border-color: var(--nys-color-neutral-400, #909395);--_nys-textinput-color: var( --nys-color-text, var(--nys-color-neutral-900, #1b1b1b) );--_nys-textinput-color--placeholder: var( --nys-color-text-weaker, var(--nys-color-neutral-500, #797c7f) );--_nys-textinput-padding: var(--nys-space-100, 8px);--_nys-textinput-gap: var(--nys-space-50, 4px);--_nys-textinput-background-color: var( --nys-color-ink-reverse, var(--nys-color-white, #ffffff) );--_nys-textinput-outline-color--hover: var(--nys-color-neutral-900, #1b1b1b);--_nys-textinput-outline-width: var(--nys-border-width-sm, 1px);--_nys-textinput-outline-color--focus: var(--nys-color-focus, #004dd1);--_nys-textinput-background-color--disabled: var( --nys-color-neutral-10, #f6f6f6 );--_nys-textinput-border-color--disabled: var( --nys-color-neutral-200, #bec0c1 );--_nys-textinput-color--disabled: var( --nys-color-text-disabled, var(--nys-color-neutral-200, #bec0c1) );--_nys-textinput-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-textinput-font-size: var(--nys-font-size-ui-md, 16px);--_nys-textinput-font-weight: var(--nys-font-weight-regular, 400);--_nys-textinput-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-textinput-letter-spacing: var( --nys-font-letterspacing-ui-md, var(--nys-font-letterspacing-400, .044px) )}:host([hidden]){display:none}:host([width=sm]){--_nys-textinput-width: var(--nys-form-width-sm, 88px)}:host([width=md]){--_nys-textinput-width: var(--nys-form-width-md, 200px)}:host([width=lg]){--_nys-textinput-width: var(--nys-form-width-lg, 384px)}:host([width=full]){--_nys-textinput-width: 100%;flex:1}:host([showError]){--_nys-textinput-border-color: var(--nys-color-danger, #b52c2c)}:host([inverted]){--_nys-textinput-outline-color--focus: var( --nys-color-focus-reverse, #7aa5e7 )}.nys-textinput{font-weight:var(--_nys-textinput-font-weight);font-family:var(--_nys-textinput-font-family);font-size:var(--_nys-textinput-font-size);line-height:var(--_nys-textinput-line-height);letter-spacing:var(--_nys-textinput-letter-spacing);color:var(--_nys-textinput-color);gap:var(--_nys-textinput-gap);display:flex;flex-direction:column}.nys-textinput__mask-overlay{position:absolute;margin:calc(var(--_nys-textinput-padding) + var(--_nys-textinput-border-width));color:var(--nys-color-text-weaker, #797c7f);display:inline;overflow:hidden;white-space:nowrap;font:inherit;letter-spacing:normal}.nys-textinput__input{color:var(--_nys-textinput-color);border-radius:var(--_nys-textinput-border-radius);border:solid var(--_nys-textinput-border-color) var(--_nys-textinput-border-width);outline:transparent solid var(--_nys-textinput-outline-width);padding:var(--_nys-textinput-padding);width:100%;height:var(--_nys-textinput-height);box-sizing:border-box;background-color:transparent;position:relative;font:inherit}.nys-textinput__input[type=search]::-webkit-search-cancel-button,.nys-textinput__input[type=search]::-webkit-search-decoration{appearance:none;display:none}.nys-textinput__input::placeholder{color:var(--_nys-textinput-color--placeholder)}.nys-textinput__buttoncontainer{width:var(--_nys-textinput-width);max-width:100%;display:flex}.nys-textinput__buttoncontainer.has-end-button .nys-textinput__input{border-start-end-radius:0;border-end-end-radius:0;border-inline-end:none}.nys-textinput__buttoncontainer.has-start-button .nys-textinput__input{border-start-start-radius:0;border-end-start-radius:0;border-inline-start:none}.nys-textinput__container{position:relative;display:flex;align-items:center;width:100%;background-color:var(--_nys-textinput-background-color);border-radius:var(--_nys-textinput-border-radius)}.nys-textinput__container:has(.inline-icon) .nys-textinput__input{padding-inline-end:var(--nys-space-500, 40px)}::slotted(nys-button){--_nys-button-height: var(--_nys-textinput-height);--_nys-button-border-radius: var(--_nys-textinput-border-radius);--_nys-button-background-color--disabled: var( --_nys-textinput-background-color--disabled );--_nys-button-border-color--disabled: var(--_nys-textinput-color--disabled);--_nys-button-color--disabled: var(--_nys-textinput-color--disabled);--_nys-button-border-width: var(--_nys-textinput-border-width);z-index:1}.nys-textinput__buttoncontainer.has-start-button ::slotted(nys-button),.nys-textinput__buttoncontainer.has-end-button:dir(rtl) ::slotted(nys-button){--_nys-button-border-radius: var(--_nys-textinput-border-radius) 0 0 var(--_nys-textinput-border-radius)}.nys-textinput__buttoncontainer.has-end-button ::slotted(nys-button),.nys-textinput__buttoncontainer.has-start-button:dir(rtl) ::slotted(nys-button){--_nys-button-border-radius: 0 var(--_nys-textinput-border-radius) var(--_nys-textinput-border-radius) 0}.inline-icon{position:absolute;inset-inline-end:var(--nys-space-50, 4px);top:50%;transform:translateY(-50%);cursor:pointer;color:var(--_nys-textinput-color--icon);--nys-button-background-color: var(--_nys-textinput-background-color);--nys-button-background-color--hover: var(--_nys-textinput-background-color);--nys-button-background-color--active: var(--_nys-textinput-background-color);--_nys-button-outline-focus: calc(var(--_nys-button-outline-width) * -1);--_nys-button-padding--y: var(--nys-space-50, 4px);--_nys-button-padding--x: var(--nys-space-50, 4px);--_nys-button-height: var(--nys-size-300, 32px);--_nys-button-width: var(--nys-size-400, 32px)}.nys-textinput__input:hover:not(:disabled):not(:focus):not([readonly]){outline-color:var(--_nys-textinput-outline-color--hover);border-color:var(--_nys-textinput-outline-color--hover)}.nys-textinput__input:focus:not([readonly]){outline-color:var(--_nys-textinput-outline-color--focus);border-color:var(--_nys-textinput-outline-color--focus);caret-color:var(--_nys-textinput-outline-color--focus)}.nys-textinput__input:disabled,.nys-textinput__input:disabled::placeholder,.nys-textinput__input:disabled+.eye-icon{background-color:var(--_nys-textinput-background-color--disabled);border-color:var(--_nys-textinput-border-color--disabled);color:var(--_nys-textinput-color--disabled);cursor:not-allowed}';
var rb = Object.defineProperty, X = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && rb(e, t, o), o;
};
const zr = class zr extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.type = "text", this.label = "", this.description = "", this.placeholder = "", this.value = "", this.disabled = !1, this.readonly = !1, this.required = !1, this.optional = !1, this.tooltip = "", this.form = null, this.pattern = "", this.maxlength = null, this.ariaLabel = "", this.width = "full", this.step = null, this.min = null, this.max = null, this.inverted = !1, this.autocomplete = "", this.errorMessage = "", this.showPassword = !1, this._hasUserInteracted = !1, this._maskPatterns = {
      tel: "(___) ___-____"
    };
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals).
   */
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("invalid", this._handleInvalid);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("invalid", this._handleInvalid);
  }
  async firstUpdated() {
    this._setValue();
  }
  // Ensure the "width" property is valid after updates
  async updated(e) {
    if (e.has("value") && this._setValue(), e.has("disabled") && (this._validateButtonSlot("startButton"), this._validateButtonSlot("endButton")), e.has("type")) {
      const t = this._maskPatterns[this.type], n = this._inputEl;
      if (n)
        if (t)
          this.maxlength === null && (n.maxLength = t.length), this._updateOverlay(n.value, t);
        else {
          this.maxlength === null && n.removeAttribute("maxLength");
          const o = this.shadowRoot?.querySelector(
            ".nys-textinput__mask-overlay"
          );
          o && (o.textContent = "");
        }
    }
    if (e.has("readonly") || e.has("required")) {
      const t = this._inputEl;
      t && (t.required = this.required && !this.readonly), this._manageRequire();
    }
  }
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  _setValue() {
    this.setFormValue(this.value), this._manageRequire();
  }
  _manageRequire() {
    const e = this._inputEl;
    if (!e) return;
    const t = this.resolvedErrorMessage() || "This field is required";
    this.required && (!this.value || this.value?.trim() === "") ? this.setValidityFromState({ valueMissing: !0 }, t, e) : (this.clearValidity(), this._hasUserInteracted = !1);
  }
  _setValidityMessage(e = "") {
    const t = this._inputEl;
    t && (this.internalValidationMessage = e, e ? (this.setComponentError(!0), this.setValidityFromState(
      { customError: !0 },
      this.resolvedErrorMessage(),
      t
    )) : (this.setComponentError(!1), this.clearValidity()));
  }
  _validate() {
    const e = this._inputEl;
    if (!e) return;
    const t = e.validity;
    let n = "";
    t.valueMissing ? n = "This field is required" : t.typeMismatch ? n = "Invalid format for this type" : t.patternMismatch ? n = "Invalid format" : t.tooShort ? n = `Value is too short. Minimum length is ${e.minLength}` : t.tooLong ? n = `Value is too long. Maximum length is ${e.maxLength}` : t.rangeUnderflow ? n = `Value must be at least ${e.min}` : t.rangeOverflow ? n = `Value must be at most ${e.max}` : t.stepMismatch ? n = "Invalid step value" : n = e.validationMessage, this._setValidityMessage(n);
  }
  // This callback is automatically called when the parent form is reset.
  formResetCallback() {
    this.value = "";
    const e = this._inputEl;
    e && (e.value = ""), this.setFormValue(""), this.showError = !1, this.internalValidationMessage = "", this.clearValidity(), this.showPassword = !1;
    const t = this._maskPatterns[this.type];
    t && this._updateOverlay("", t), this.requestUpdate();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  // This helper function is called to perform the element's native validation.
  checkValidity() {
    const e = this._inputEl;
    return e ? e.checkValidity() : !0;
  }
  _handleInvalid(e) {
    e.preventDefault(), this._hasUserInteracted = !0, this._validate();
    const t = this._inputEl;
    if (t) {
      const n = this.internals?.form;
      n ? Array.from(n.elements).find(
        (i) => typeof i.checkValidity == "function" && !i.checkValidity()
      ) === this && t.focus() : t.focus();
    }
  }
  _togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
  _clearSearch() {
    this.value = "";
    const e = this._inputEl;
    e && (e.value = "", e.focus()), this.setFormValue(""), this._hasUserInteracted && this._validate(), this._emitInput();
  }
  _updateOverlay(e, t) {
    const n = this.shadowRoot?.querySelector(
      ".nys-textinput__mask-overlay"
    );
    if (!n) return;
    const o = e, r = t.slice(o.length);
    n.textContent = o + r;
  }
  _applyMask(e, t) {
    const n = e.replace(/\D/g, "");
    let o = "";
    if (this.type === "tel")
      return n.length > 0 && (o = "(" + n.substring(0, 3)), n.length >= 4 && (o += ") " + n.substring(3, 6)), n.length > 6 && (o += "-" + n.substring(6, 10)), o;
    let r = 0;
    for (let i = 0; i < t.length; i++)
      if (t[i] === "_" || t[i].match(/[d9]/i))
        if (r < n.length)
          o += n[r++];
        else
          break;
      else
        o += t[i];
    return o;
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  // Handle input event to check pattern validity
  _handleInput(e) {
    const t = e.target;
    let n = t.value;
    const o = this._maskPatterns[this.type];
    o && (n = this._applyMask(n, o), t.value = n, this._updateOverlay(n, o)), this.value = n, this.setFormValue(this.value), this._hasUserInteracted && this._validate(), this._emitInput();
  }
  // Single dispatch site for nys-input, so it fires exactly once per input.
  _emitInput() {
    J(this, "nys-input", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  // Handle native change: the value is committed, on blur or Enter.
  _handleChange() {
    J(this, "nys-change", {
      id: this.id,
      name: this.name,
      value: this.value
    });
  }
  // Handle focus event
  _handleFocus() {
    ue(this, "focus");
  }
  // Handle blur event
  _handleBlur() {
    this._hasUserInteracted || (this._hasUserInteracted = !0), this._validate(), ue(this, "blur");
  }
  _validateButtonSlot(e) {
    const t = this.shadowRoot?.querySelector(
      'slot[name="' + e + '"]'
    ), n = this.shadowRoot?.querySelector(
      ".nys-textinput__buttoncontainer"
    );
    if (!t || !n) return;
    const o = t.assignedElements();
    let r = !1;
    o.forEach((i) => {
      i instanceof HTMLElement && i.tagName.toLowerCase() === "nys-button" && !r ? (r = !0, i.setAttribute("size", "sm"), i.setAttribute("variant", "primary"), this.disabled ? i.setAttribute("disabled", "true") : i.removeAttribute("disabled")) : (console.warn(
        "The '" + e + "' slot only accepts a single <nys-button> element. Removing invalid or extra node:",
        i
      ), i.remove());
    }), e === "startButton" ? n.classList.toggle("has-start-button", r) : e === "endButton" && n.classList.toggle("has-end-button", r);
  }
  render() {
    return y`
      <div class="nys-textinput">
        <nys-label
          id="${this.id}--label"
          label=${this.label}
          description=${this.description}
          flag=${this.required && !this.readonly ? "required" : this.optional ? "optional" : ""}
          tooltip=${this.tooltip}
          ?inverted=${this.inverted}
        >
          <slot name="description" slot="description">${this.description}</slot>
        </nys-label>
        <div class="nys-textinput__buttoncontainer">
          <slot
            name="startButton"
            @slotchange=${() => this._validateButtonSlot("startButton")}
          ></slot>
          <div class="nys-textinput__container">
            ${this._maskPatterns[this.type] ? y`<span class="nys-textinput__mask-overlay"></span>` : W}
            <input
              class="nys-textinput__input"
              type=${this.type === "password" ? this.showPassword ? "text" : "password" : this.type}
              name=${this.name}
              id=${this.id + "--native"}
              ?disabled=${this.disabled}
              ?required=${this.required && !this.readonly}
              ?readonly=${this.readonly}
              aria-labelledby=${_(
      this.label ? this.id + "--label" : void 0
    )}
              aria-label=${_(
      !this.label && this.ariaLabel ? this.ariaLabel : void 0
    )}
              aria-required=${this.required}
              aria-disabled="${this.disabled}"
              aria-invalid=${this.showError ? "true" : "false"}
              aria-errormessage=${this.id + "--error"}
              aria-describedby=${_(
      this.showError ? this.id + "--error" : void 0
    )}
              .value=${this.value}
              placeholder=${_(
      this.placeholder ? this.placeholder : void 0
    )}
              pattern=${_(this.pattern ? this.pattern : void 0)}
              min=${_(this.min !== null ? this.min : void 0)}
              maxlength=${_(
      this.maxlength !== null ? this.maxlength : void 0
    )}
              step=${_(this.step !== null ? this.step : void 0)}
              max=${_(this.max !== null ? this.max : void 0)}
              autocomplete=${_(this.autocomplete || void 0)}
              form=${_(this.form || void 0)}
              @input=${this._handleInput}
              @change=${this._handleChange}
              @focus="${this._handleFocus}"
              @blur="${this._handleBlur}"
            />
            ${this.type === "password" ? y` <nys-button
                  class="inline-icon"
                  id="password-toggle"
                  ariaLabel="password toggle"
                  variant="ghost"
                  circle
                  size="sm"
                  @nys-click=${() => !this.disabled && this._togglePasswordVisibility()}
                >
                  <nys-icon
                    slot="circle-icon"
                    size="2xl"
                    name=${this.showPassword ? "visibility_off" : "visibility"}
                    label=${this.showPassword ? "hide password" : "show password"}
                  ></nys-icon>
                </nys-button>` : W}
            ${this.type === "search" && this.value && !this.disabled && !this.readonly ? y` <nys-button
                  class="inline-icon"
                  id="search-clear"
                  label="clear search"
                  variant="ghost"
                  circle
                  size="sm"
                  @nys-click=${() => this._clearSearch()}
                >
                  <nys-icon
                    slot="circle-icon"
                    size="2xl"
                    name="close"
                  ></nys-icon>
                </nys-button>` : W}
          </div>
          <slot
            name="endButton"
            @slotchange=${() => this._validateButtonSlot("endButton")}
          ></slot>
        </div>
        <nys-errormessage
          id=${this.id + "--error"}
          ?showError=${this.showError}
          errorMessage=${this.resolvedErrorMessage()}
        ></nys-errormessage>
      </div>
    `;
  }
};
zr.styles = E(sb), zr.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let F = zr;
X([
  l({ type: String, reflect: !0 })
], F.prototype, "id");
X([
  l({ type: String, reflect: !0 })
], F.prototype, "name");
X([
  l({ type: String, reflect: !0 })
], F.prototype, "type");
X([
  l({ type: String })
], F.prototype, "label");
X([
  l({ type: String })
], F.prototype, "description");
X([
  l({ type: String })
], F.prototype, "placeholder");
X([
  l({ type: String })
], F.prototype, "value");
X([
  l({ type: Boolean, reflect: !0 })
], F.prototype, "disabled");
X([
  l({ type: Boolean, reflect: !0 })
], F.prototype, "readonly");
X([
  l({ type: Boolean, reflect: !0 })
], F.prototype, "required");
X([
  l({ type: Boolean, reflect: !0 })
], F.prototype, "optional");
X([
  l({ type: String })
], F.prototype, "tooltip");
X([
  l({ type: String, reflect: !0 })
], F.prototype, "form");
X([
  l({ type: String })
], F.prototype, "pattern");
X([
  l({ type: Number })
], F.prototype, "maxlength");
X([
  l({ type: String })
], F.prototype, "ariaLabel");
X([
  l({ type: String, reflect: !0 })
], F.prototype, "width");
X([
  l({ type: Number })
], F.prototype, "step");
X([
  l({ type: Number })
], F.prototype, "min");
X([
  l({ type: Number })
], F.prototype, "max");
X([
  l({ type: Boolean, reflect: !0 })
], F.prototype, "inverted");
X([
  l({ type: String })
], F.prototype, "autocomplete");
X([
  l({ type: String })
], F.prototype, "errorMessage");
X([
  l({ type: Boolean, reflect: !0, noAccessor: !0 })
], F.prototype, "showError");
X([
  fo("input")
], F.prototype, "_inputEl");
X([
  C()
], F.prototype, "showPassword");
customElements.get("nys-textinput") || customElements.define("nys-textinput", F);
const ib = ':host{display:block;--_nys-toggle-width: var(--nys-font-size-8xl, 44px);--_nys-toggle-height: var(--nys-size-300, 24px);--_nys-toggle-border-radius: var(--nys-radius-round, 1776px);--_nys-toggle-border-width: var(--nys-border-width-md, 2px);--_nys-toggle-size--knob: var(--nys-font-size-lg, 18px);--_nys-toggle-margin--knob: calc( (var(--_nys-toggle-height) - var(--_nys-toggle-size--knob)) / 2 );--_nys-toggle-transform--translateX: calc( var(--_nys-toggle-width) - var(--_nys-toggle-size--knob) - var( --_nys-toggle-margin--knob ) - 2px );--_nys-toggle-gap: var(--nys-space-150, 12px);--_nys-toggle-transition-duration: .3s;--_nys-toggle-outline-color: var(--nys-color-focus, #004dd1);--_nys-toggle-outline-width: var(--nys-border-width-md, 2px);--_nys-toggle-background-color: var(--nys-color-neutral-500, #797c7f);--_nys-toggle-background-color--disabled: var( --nys-color-neutral-100, #d0d0ce );--_nys-toggle-background-color--checked: var(--nys-color-theme, #154973);--_nys-toggle-background-color--hover: var(--nys-color-neutral-600, #62666a);--_nys-toggle-background-color--active: var(--nys-color-neutral-700, #4a4d4f);--_nys-toggle-background-color--checked--hover: var( --nys-color-theme-strong, #0e324f );--_nys-toggle-background-color--checked--active: var( --nys-color-theme-stronger, #081b2b );--_nys-toggle-color-ink-reverse: var(--nys-color-ink-reverse, #ffffff);--_nys-toggle-color--disabled: var(--nys-color-neutral-500, #797c7f)}:host([hidden]){display:none}:host([inverted]){--_nys-toggle-outline-color: var(--nys-color-focus-reverse, #7aa5e7)}.nys-toggle__content{display:flex;gap:var(--_nys-toggle-gap)}.nys-toggle__content nys-label{--_nys-label-font-weight: var(--nys-font-weight-semibold, 600)}.nys-toggle__content:has(input:disabled) nys-label{--_nys-label-color: var(--_nys-toggle-color--disabled);cursor:not-allowed}.nys-toggle__toggle{position:relative;display:inline-block;width:var(--_nys-toggle-width);min-width:var(--_nys-toggle-width);max-width:var(--_nys-toggle-width);height:var(--_nys-toggle-height);min-height:var(--_nys-toggle-height);max-height:var(--_nys-toggle-height)}.nys-toggle__toggle input{opacity:0;width:0;height:0}.nys-toggle__toggle input:checked+.slider{background-color:var(--_nys-toggle-background-color--checked)}.nys-toggle__toggle input:checked+.slider:hover{background-color:var(--_nys-toggle-background-color--checked--hover)}.nys-toggle__toggle input:checked+.slider:hover .knob .toggle-icon{color:var(--_nys-toggle-background-color--checked--hover)}.nys-toggle__toggle input:checked+.slider .knob{transform:translate(var(--_nys-toggle-transform--translateX))}.nys-toggle__toggle input:checked+.slider .knob .toggle-icon{color:var(--_nys-toggle-background-color--checked)}.nys-toggle__toggle input:active:not(:disabled)+.slider{background-color:var(--_nys-toggle-background-color--active);outline:solid var(--_nys-toggle-outline-width) var(--_nys-toggle-outline-color)}.nys-toggle__toggle input:active:not(:disabled)+.slider .knob .toggle-icon{color:var(--_nys-toggle-background-color--active)}.nys-toggle__toggle input:active:not(:disabled)+.slider:checked{background-color:var(--_nys-toggle-background-color--checked--active)}.nys-toggle__toggle input:active:not(:disabled)+.slider:checked .knob .toggle-icon{color:var(--_nys-toggle-background-color--checked--active)}.nys-toggle__toggle input:focus+.slider{outline:solid var(--_nys-toggle-outline-width) var(--_nys-toggle-outline-color)}.nys-toggle__toggle input:disabled+.slider{background-color:var(--_nys-toggle-background-color--disabled);cursor:not-allowed}.nys-toggle__toggle input:disabled+.slider:hover{background-color:var(--_nys-toggle-background-color--disabled)}.nys-toggle__toggle input:disabled+.slider .knob .toggle-icon{color:var(--_nys-toggle-background-color--disabled)}.slider{position:absolute;cursor:pointer;border-radius:var(--_nys-toggle-border-radius);outline-offset:var(--_nys-toggle-border-width);width:var(--_nys-toggle-width);inset:0;background-color:var(--_nys-toggle-background-color);display:flex;align-items:center}.slider:hover{background-color:var(--_nys-toggle-background-color--hover)}.slider:hover .knob .toggle-icon{color:var(--_nys-toggle-background-color--hover)}.knob{content:"";height:var(--_nys-toggle-size--knob);width:var(--_nys-toggle-size--knob);margin:var(--_nys-toggle-margin--knob);border-radius:var(--nys-radius-round, 1776px);background-color:var(--_nys-toggle-color-ink-reverse);transition:all var(--_nys-toggle-transition-duration) cubic-bezier(.27,.2,.25,1.51);overflow:hidden;display:flex;align-items:center;justify-content:center}.toggle-icon{position:absolute;color:var(--_nys-toggle-background-color)}:host([size=sm]){--_nys-toggle-width: var(--nys-size-450, 36px);--_nys-toggle-height: var(--nys-size-250, 20px);--_nys-toggle-size--knob: var(--nys-size-200, 16px);--_nys-toggle-gap: var(--nys-space-100, 8px)}:host([size=sm]) .toggle-icon{font-size:var(--nys-font-size-body-xs, 12px)}@supports not (font-size: 1cap){:host([size=sm]) .toggle-icon{font-size:var(--nys-font-size-body-xs, 12px)}}:host([size=md]){--_nys-toggle-width: var(--nys-size-500, 44px);--_nys-toggle-height: var(--nys-size-300, 24px);--_nys-toggle-size--knob: var(--nys-size-250, 20px)}:host([size=md]) .toggle-icon{font-size:var(--nys-font-size-body-sm, 14px)}@supports not (font-size: 1cap){:host([size=md]) .toggle-icon{font-size:calc(var(--nys-font-size-body-sm, 14px) - 1px)}}@media(prefers-reduced-motion:reduce){:host{--_nys-toggle-transition-duration: 0s}}';
var ab = Object.defineProperty, Nt = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && ab(e, t, o), o;
};
const Mr = class Mr extends Ct {
  constructor() {
    super(...arguments), this.id = "", this.name = "", this.value = "", this.label = "", this.description = "", this.form = null, this.checked = !1, this.disabled = !1, this.noIcon = !1, this.inverted = !1, this.size = "md";
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   * Form association, ElementInternals, and id generation are provided by
   * NysFormControlElement (@nysds/internals). super.connectedCallback() assigns
   * an id (prefix = localName) when one is not provided.
   */
  /**
   * Form Integration
   * --------------------------------------------------------------------------
   */
  // Update the internals whenever `checked` or `value` changes. This is an
  // ElementInternals side effect, not derived reactive state, so it belongs in
  // updated() (it sets no reactive property, so no second update is scheduled).
  updated(e) {
    (e.has("checked") || e.has("value")) && this.setFormValue(this.checked ? this.value : null);
  }
  formResetCallback() {
    this.checked = !1, this.setFormValue(this.checked ? this.value : null), this.requestUpdate();
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _emitChangeEvent() {
    J(this, "nys-change", {
      id: this.id,
      name: this.name,
      checked: this.checked,
      value: this.value
    });
  }
  // Handle focus event
  _handleFocus() {
    ue(this, "focus");
  }
  // Handle blur event
  _handleBlur() {
    ue(this, "blur");
  }
  _handleClick() {
    this.disabled || (this.checked = !this.checked, this._emitChangeEvent());
  }
  _handleSliderClick(e) {
    e.stopPropagation(), this._handleClick();
  }
  _handleKeyDown(e) {
    !this.disabled && (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.checked = !this.checked, this._emitChangeEvent());
  }
  render() {
    return y`
      <div class="nys-toggle">
        <div class="nys-toggle__content">
          <div class="nys-toggle__toggle">
            <input
              id=${this.id}
              type="checkbox"
              name="${_(this.name ? this.name : void 0)}"
              .value=${this.value}
              form=${_(this.form || void 0)}
              .checked=${this.checked}
              ?disabled=${this.disabled}
              role="switch"
              aria-checked="${this.checked ? "true" : "false"}"
              aria-disabled="${this.disabled ? "true" : "false"}"
              aria-labelledby=${_(
      this.label ? this.id + "--label" : void 0
    )}
              aria-label=${_(this.label ? void 0 : "Toggle switch")}
              @click=${this._handleClick}
              @focus=${this._handleFocus}
              @blur=${this._handleBlur}
              @keydown=${this._handleKeyDown}
            />
            <span class="slider" @click=${this._handleSliderClick}>
              <div class="knob">
                ${this.noIcon ? "" : y`<nys-icon
                      class="toggle-icon"
                      name="${this.checked ? "check" : "close"}"
                      size="2xl"
                    ></nys-icon>`}
              </div>
            </span>
          </div>
          ${this.label && y`<nys-label
            id="${this.id}--label"
            label=${this.label}
            description=${_(this.description || void 0)}
            ?inverted=${this.inverted}
            @nys-label-click=${this._handleClick}
          >
            <slot name="description" slot="description"
              >${this.description}</slot
            >
          </nys-label> `}
        </div>
      </div>
    `;
  }
};
Mr.styles = E(ib), Mr.shadowRootOptions = {
  ...P.shadowRootOptions,
  delegatesFocus: !0
};
let rt = Mr;
Nt([
  l({ type: String, reflect: !0 })
], rt.prototype, "id");
Nt([
  l({ type: String, reflect: !0 })
], rt.prototype, "name");
Nt([
  l({ type: String })
], rt.prototype, "value");
Nt([
  l({ type: String })
], rt.prototype, "label");
Nt([
  l({ type: String })
], rt.prototype, "description");
Nt([
  l({ type: String, reflect: !0 })
], rt.prototype, "form");
Nt([
  l({ type: Boolean, reflect: !0 })
], rt.prototype, "checked");
Nt([
  l({ type: Boolean, reflect: !0 })
], rt.prototype, "disabled");
Nt([
  l({ type: Boolean })
], rt.prototype, "noIcon");
Nt([
  l({ type: Boolean, reflect: !0 })
], rt.prototype, "inverted");
Nt([
  l({ type: String, reflect: !0 })
], rt.prototype, "size");
customElements.get("nys-toggle") || customElements.define("nys-toggle", rt);
const lb = `:host{--_nys-tooltip-color: var(--nys-color-text-reverse, #ffffff);--_nys-tooltip-background-color: var(--nys-color-ink, #1b1b1b);--_nys-tooltip-border-radius: var(--nys-radius-md, 4px);--_nys-tooltip-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-tooltip-font-size: var(--nys-font-size-ui-sm, 14px);--_nys-tooltip-letter-spacing: var(--nys-font-letterspacing-ui-sm, .044px);--_nys-tooltip-line-height: var(--nys-font-lineheight-ui-sm, 24px)}.nys-tooltip__content{position:fixed;top:0;left:0;max-width:400px;width:max-content;max-height:120px;padding:var(--nys-space-50, 4px) var(--nys-space-100, 8px);background-color:var(--_nys-tooltip-background-color);border-radius:var(--_nys-tooltip-border-radius);cursor:auto;z-index:1}.nys-tooltip__inner{color:var(--_nys-tooltip-color);font-family:var(--_nys-tooltip-font-family);font-size:var(--_nys-tooltip-font-size);font-weight:400;line-height:var(--_nys-tooltip-line-height);letter-spacing:var(--_nys-tooltip-letter-spacing);white-space:normal;overflow-wrap:anywhere;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:4;line-clamp:4;-webkit-box-orient:vertical}.nys-tooltip__arrow{position:absolute;width:14px;height:6px;background:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="15" height="6" viewBox="0 0 15 6" fill="none"><path d="M8.15079 5.44218C7.7763 5.76317 7.2237 5.76317 6.84921 5.44218L0.5 0H14.5L8.15079 5.44218Z" fill="%231B1B1B"/></svg>') no-repeat center}.nys-tooltip__content[active]{display:block}.fade-out{opacity:0;transition:opacity .2s ease-out}@media(prefers-reduced-motion:reduce){.fade-out{transition:none}}:host([position=top]) .nys-tooltip__arrow{top:100%;left:var(--arrow-offset-x, 50%);transform:translate(-50%)}:host([position=bottom]) .nys-tooltip__arrow{bottom:100%;left:var(--arrow-offset-x, 50%);transform:translate(-50%) rotate(180deg)}:host([position=left]) .nys-tooltip__arrow{left:100%;top:50%;transform:translateY(-50%) rotate(-90deg);margin-left:-4px}:host([position=right]) .nys-tooltip__arrow{right:100%;top:50%;transform:translateY(-50%) rotate(90deg);margin-right:-4px}:host([inverted]) .nys-tooltip__content{--_nys-tooltip-color: var(--nys-color-text, #1b1b1b);--_nys-tooltip-background-color: var(--nys-color-ink-reverse, #ffffff)}:host([inverted]) .nys-tooltip__arrow{background:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="15" height="6" viewBox="0 0 15 6" fill="none"><path d="M8.15079 5.44218C7.7763 5.76317 7.2237 5.76317 6.84921 5.44218L0.5 0H14.5L8.15079 5.44218Z" fill="white"/></svg>') no-repeat center}@media(max-width:400px){.nys-tooltip__content{max-width:calc(100vw - 2rem)}}`;
var cb = Object.defineProperty, db = Object.getOwnPropertyDescriptor, Po = (s, e, t, n) => {
  for (var o = n > 1 ? void 0 : n ? db(e, t) : e, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = (n ? i(e, t, o) : i(o)) || o);
  return n && o && cb(e, t, o), o;
};
const Za = class Za extends I {
  /**
   * Lifecycle Methods
   * --------------------------------------------------------------------------
   */
  constructor() {
    super(), this.id = "", this.text = "", this.inverted = !1, this.for = "", this._active = !1, this._userHasSetPosition = !1, this._originalUserPosition = null, this._internallyUpdatingPosition = !1, this._hideTimeout = null, this._position = null, this._resizeObserver = null, this._showTooltip = () => {
      if (this._active = !0, this._addScrollListeners(), this._userHasSetPosition && this._originalUserPosition && this._doesPositionFit(this._originalUserPosition)) {
        this.position = this._originalUserPosition, this.updateComplete.then(() => {
          this._userPositionTooltip();
        });
        return;
      }
      this._autoPositionTooltip();
    }, this._handleBlurOrMouseLeave = () => {
      const e = this._getReferenceElement(), t = this.shadowRoot?.querySelector(
        ".nys-tooltip__content"
      );
      e !== document.activeElement && (!e || !t || this._triggerFadeOut(t));
    }, this._cancelFadeOut = () => {
      const e = this.shadowRoot?.querySelector(
        ".nys-tooltip__content"
      ), t = this._getReferenceElement();
      if (!e || !t) return;
      const n = e.matches(":hover"), o = t.matches(":hover"), r = document.activeElement === t;
      !n && !o && !r || (this._hideTimeout && (clearTimeout(this._hideTimeout), this._hideTimeout = null), e.classList.remove("fade-out"), this._active = !0);
    }, this._handleScrollOrResize = () => {
      !this._active || this._hideTimeout || this._showTooltip();
    }, this._handleEscapeKey = (e) => {
      if (e.key === "Escape" && this._active) {
        this._active = !1, this._removeScrollListeners();
        const t = this.shadowRoot?.querySelector(
          ".nys-tooltip__content"
        );
        t && this._resetTooltipPositioningStyles(t);
      }
    };
  }
  get position() {
    return this._position;
  }
  set position(e) {
    const t = this._position;
    this._position = e, this.requestUpdate("position", t), this._internallyUpdatingPosition || (this._userHasSetPosition = e !== null, this._originalUserPosition = e);
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this._handleEscapeKey);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    const e = this._getReferenceElement(), t = this.shadowRoot?.querySelector(".nys-tooltip__content");
    e && t && (e.removeEventListener("mouseenter", this._showTooltip), e.removeEventListener("mouseenter", this._cancelFadeOut), e.removeEventListener("mouseleave", this._handleBlurOrMouseLeave), e.removeEventListener("focusin", this._showTooltip), e.removeEventListener("focusout", this._handleBlurOrMouseLeave), t.removeEventListener("mouseenter", this._cancelFadeOut), t.removeEventListener("mouseleave", this._handleBlurOrMouseLeave)), window.removeEventListener("keydown", this._handleEscapeKey);
  }
  async firstUpdated() {
    await this.updateComplete;
    const e = this._getReferenceElement(), t = this.shadowRoot?.querySelector(".nys-tooltip__content");
    !e || !t || (this.applyInverseTransform(), this._associateTrigger(e), this._applyTooltipPropToFormComponent(e), (e.tagName.toLowerCase() === "nys-button" || e.tagName.toLowerCase() === "nys-icon") && (this._applyFocusBehavior(e), e.addEventListener("mouseenter", this._showTooltip), e.addEventListener("mouseenter", this._cancelFadeOut), e.addEventListener("mouseleave", this._handleBlurOrMouseLeave), e.addEventListener("focusin", this._showTooltip), e.addEventListener("focusout", this._handleBlurOrMouseLeave), t.addEventListener("mouseenter", this._cancelFadeOut), t.addEventListener("mouseleave", this._handleBlurOrMouseLeave)));
  }
  updated(e) {
    super.updated(e);
    const t = this._getReferenceElement();
    t && (this._positionStartingBase(), e.has("text") && (this._applyTooltipPropToFormComponent(t), this._active && this.updateComplete.then(() => this._showTooltip())));
  }
  _triggerFadeOut(e) {
    !e || this._hideTimeout || (e.classList.add("fade-out"), this._hideTimeout = window.setTimeout(() => {
      this._active = !1, this._removeScrollListeners(), this._positionStartingBase(), this._resetTooltipPositioningStyles(e), e.classList.remove("fade-out"), this._hideTimeout = null;
    }, 200));
  }
  // Listen to window scroll so a focus tooltip can auto position even when user move across the page
  _addScrollListeners() {
    window.addEventListener("scroll", this._handleScrollOrResize, !0), this._resizeObserver = new ResizeObserver(() => {
      this._handleScrollOrResize();
    }), this._resizeObserver.observe(document.documentElement);
  }
  _removeScrollListeners() {
    window.removeEventListener("scroll", this._handleScrollOrResize, !0), this._resizeObserver?.disconnect(), this._resizeObserver = null;
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _getReferenceElement() {
    const e = this.for;
    if (!e) return null;
    let t = document.getElementById(e);
    if (t) return t;
    const n = (o) => {
      for (const r of Array.from(o.querySelectorAll("*"))) {
        const i = r.shadowRoot;
        if (i) {
          const u = i.getElementById(e);
          if (u) return u;
          const p = n(i);
          if (p) return p;
        }
      }
      return null;
    };
    return n(document);
  }
  /**
   * Programmatically associates the trigger with the tooltip via
   * `aria-describedby`, per the WAI-ARIA Tooltip pattern. The tooltip bubble
   * (`.nys-tooltip__content`) carries `role="tooltip"` and `id={this.id}`, so we
   * point the trigger's `aria-describedby` at that id. Preserves any existing
   * `aria-describedby` tokens the consumer already set, and avoids duplicates.
   */
  _associateTrigger(e) {
    if (!this.text?.trim()) return;
    const t = (e.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    t.includes(this.id) || (t.push(this.id), e.setAttribute("aria-describedby", t.join(" ")));
  }
  // We need to pass `ariaLabel` or `ariaDescription` to the nys-components so they can announce both their label and the tooltip's text
  async _passAria(e) {
    const t = e.tagName.toLowerCase();
    t === "nys-icon" ? e.setAttribute("ariaLabel", `Hint: ${this.text}`) : t === "nys-button" && e.setAttribute("ariaDescription", `Hint: ${this.text}`);
  }
  /**
   * In React, the reference element found is often the native HTML element within the nys-component.
   * Therefore, this function accounts for the closest NYS component ancestor that supports a tooltip prop.
   */
  _applyTooltipPropToFormComponent(e) {
    const t = e.tagName.toLowerCase();
    if (t.startsWith("nys-")) {
      if (t === "nys-button" || t === "nys-icon") {
        this._applyFocusBehavior(e), this._passAria(e);
        return;
      }
      "tooltip" in e && (e.tooltip = this.text);
    }
  }
  // Applies focus behavior to an otherwise non focus element (i.e. nys-icon is non focusable by default)
  async _applyFocusBehavior(e) {
    if (e.style.cursor = "pointer", e.tagName.toLowerCase() === "nys-icon") {
      "updateComplete" in e && await e.updateComplete;
      const n = e.shadowRoot?.querySelector("svg");
      n && n.setAttribute("tabindex", "0");
    }
  }
  /**
   * Checks if the tooltip fits inside the viewport on the given side of the trigger.
   * Used for auto-positioning. Ignores text overflow for now.
   */
  _doesPositionFit(e) {
    const t = this._getReferenceElement(), n = this.shadowRoot?.querySelector(".nys-tooltip__content");
    if (!t || !n || e == null) return;
    const o = t.getBoundingClientRect(), r = n.getBoundingClientRect(), i = 8, u = {
      top: o.top - i,
      left: o.left - i,
      bottom: window.innerHeight - o.bottom - i,
      right: window.innerWidth - o.right - i
    };
    return {
      top: u.top >= r.height,
      bottom: u.bottom >= r.height,
      left: u.left >= r.width,
      right: u.right >= r.width
    }[e];
  }
  _userPositionTooltip() {
    const e = this.shadowRoot?.querySelector(
      ".nys-tooltip__content"
    ), t = this._getReferenceElement();
    e && t && (this._positionTooltipElement(t, e, this.position), this._shiftTooltipIntoViewport(e));
  }
  // Calculates the best placement based on available space (flips placement if it doesn't fit)
  async _autoPositionTooltip() {
    const e = this._getReferenceElement(), t = this.shadowRoot?.querySelector(
      ".nys-tooltip__content"
    );
    if (!e || !t) return;
    const n = e.getBoundingClientRect(), o = 8, r = {
      top: n.top - o,
      left: n.left - o,
      bottom: window.innerHeight - n.bottom - o,
      right: window.innerWidth - n.right - o
    };
    let i = [
      "top",
      "bottom",
      "right",
      "left"
    ];
    if (this._userHasSetPosition && this._originalUserPosition) {
      const b = this._originalUserPosition;
      b === "left" ? i = ["left", "right", "top", "bottom"] : b === "right" ? i = ["right", "left", "top", "bottom"] : b === "top" ? i = ["top", "bottom", "right", "left"] : b === "bottom" && (i = ["bottom", "top", "right", "left"]);
    }
    for (const b of i)
      if (this._doesPositionFit(b)) {
        this._setInternalPosition(b), await this.updateComplete, this._positionTooltipElement(e, t, b), this._shiftTooltipIntoViewport(t);
        return;
      }
    let u = "top", p = r.top;
    for (const b of i)
      r[b] > p && (p = r[b], u = b);
    this._setInternalPosition(u), await this.updateComplete, this._positionTooltipElement(e, t, u), this._shiftTooltipIntoViewport(t);
  }
  _positionStartingBase() {
    const e = this.shadowRoot?.querySelector(
      ".nys-tooltip__content"
    );
    e && (e.style.top = "0px", e.style.left = "0px");
  }
  _positionTooltipElement(e, t, n) {
    const o = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = 8;
    let u = 0, p = 0;
    switch (n) {
      case "top":
        u = o.top - r.height - i, p = o.left + o.width / 2 - r.width / 2;
        break;
      case "bottom":
        u = o.bottom + i, p = o.left + o.width / 2 - r.width / 2;
        break;
      case "left":
        u = o.top + o.height / 2 - r.height / 2, p = o.left - r.width - i;
        break;
      case "right":
        u = o.top + o.height / 2 - r.height / 2, p = o.right + i;
        break;
      default:
        u = o.top - r.height - i, p = o.left + o.width / 2 - r.width / 2;
        break;
    }
    t.style.top = `${u}px`, t.style.left = `${p}px`;
  }
  // In some iframes (like Storybook's) or embedded containers , parent elements may have CSS transforms applied, creating a new coordinate context.
  // This function removes such transforms to prevent them from affecting tooltip positioning calculations.
  applyInverseTransform() {
    document.querySelectorAll('div[scale="1"]').forEach((e) => {
      e.style.transform = "none";
    });
  }
  _setInternalPosition(e) {
    this._internallyUpdatingPosition = !0, this.position = e, this._internallyUpdatingPosition = !1;
  }
  // Determines if text of tooltip over-extends outside of viewport edge and adjust tooltip for horizontal overflow
  _shiftTooltipIntoViewport(e) {
    const t = this._getReferenceElement();
    if (!t) return;
    const n = t.getBoundingClientRect(), o = e.getBoundingClientRect(), r = n.left + n.width / 2, i = o.left < 0, u = o.right > window.innerWidth;
    i ? (e.style.left = "10px", e.style.transform = "none") : u && (e.style.right = "0px", e.style.left = "auto", e.style.transform = "none");
    const p = e.getBoundingClientRect(), b = (r - p.left) / p.width, g = Math.max(0, Math.min(1, b)) * 100;
    e.style.setProperty("--arrow-offset-x", `${g}%`);
  }
  // Reposition tooltip back to original set position (e.g. top, left, bottom, right) to avoid positioning issue base on last position
  _resetTooltipPositioningStyles(e) {
    e.style.left = "", e.style.right = "", e.style.top = "", e.style.transform = "", e.style.removeProperty("--arrow-offset-x");
  }
  render() {
    return y`
      <div class="nys-tooltip__main">
        ${this.text?.trim() ? y`<div
              id=${this.id}
              class="nys-tooltip__content"
              role="tooltip"
              aria-hidden=${this._active && !this._hideTimeout ? "false" : "true"}
              ?active=${this._active}
              style="visibility: ${this._active ? "visible" : "hidden"}; "
            >
              <div class="nys-tooltip__inner">${this.text}</div>
              <span class="nys-tooltip__arrow"></span>
            </div>` : ""}
      </div>
    `;
  }
};
Za.styles = E(lb);
let _n = Za;
Po([
  l({ type: String, reflect: !0 })
], _n.prototype, "id", 2);
Po([
  l({ type: String })
], _n.prototype, "text", 2);
Po([
  l({ type: Boolean, reflect: !0 })
], _n.prototype, "inverted", 2);
Po([
  l({ type: String })
], _n.prototype, "for", 2);
Po([
  C()
], _n.prototype, "_active", 2);
Po([
  l({ type: String, reflect: !0 })
], _n.prototype, "position", 1);
customElements.get("nys-tooltip") || customElements.define("nys-tooltip", _n);
/*!
   * █▄  █  █   █  █▀▀▀█  █▀▀▄  █▀▀▀█
   * █ █ █  █▄▄▄█  ▀▀▀▄▄  █   █ ▀▀▀▄▄
   * █  ▀█    █    █▄▄▄█  █▄▄▀  █▄▄▄█
   *
   * Alert Component v1.25.0
   * Part of the New York State Design System
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
*/
/*!
  * New York State Design System v1.25.0
  * Description: A design system for New York State's digital products.
  * Repository: https://github.com/its-hcd/nysds
  * License: MIT
*/
let ub = 0;
function hb(s) {
  return `${s}-${Date.now()}-${ub++}`;
}
const yb = (s) => {
  class e extends s {
    get idPrefix() {
      return this.localName || "nys-element";
    }
    ensureId() {
      this.id || (this.id = hb(this.idPrefix));
    }
    connectedCallback() {
      super.connectedCallback(), this.ensureId();
    }
  }
  return e;
}, pb = /* @__PURE__ */ yb(P), fb = ':host{display:block;--_nys-alert-border-width: var(--nys-border-width-lg, 4px);--_nys-alert-border-radius: var(--nys-radius-md, 4px);--_nys-alert-color: var( --nys-alert-color, var(--nys-color-text, var(--nys-color-neutral-900, #1b1b1b)) );--_nys-alert-color--link: var( --nys-alert-color--link, var(--nys-color-link, var(--nys-color-blue-600, #004dd1)) );--_nys-alert-color--link--hover: var( --nys-alert-color--link--hover, var(--nys-color-link-strong, var(--nys-color-blue-700, #003ba1)) );--_nys-alert-color--link--active: var( --nys-alert-color--link--active, var(--nys-color-link-strongest, var(--nys-color-blue-800, #002971)) );--_nys-alert-padding: var(--nys-space-250, 20px);--_nys-alert-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-alert-font-size: var(--nys-font-size-ui-md, 16px);--_nys-alert-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-alert-letter-spacing: var( --nys-font-letterspacing-ui-md, var(--nys-font-letterspacing-400, .044px) );--_nys-alert-font-weight--regular: var(--nys-font-weight-regular, 400);--_nys-alert-font-weight--semibold: var(--nys-font-weight-semibold, 600);--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-base, var(--nys-color-neutral-600, #62666a)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-base-weak, var(--nys-color-neutral-10, #f6f6f6)) );--_nys-alert-gap--icon: var(--nys-space-150, 12px);--_nys-alert-gap--text: var(--nys-space-50, 4px);--_nys-alert-gap--actions: var(--nys-space-150, 12px)}:host([hidden]){display:none}.nys-alert__container{display:flex;background-color:var(--_nys-alert-background-color);border-inline-start:var(--_nys-alert-border-width) solid var(--_nys-alert-border-color);border-radius:var(--_nys-alert-border-radius);color:var(--_nys-alert-color);padding:var(--_nys-alert-padding);font-style:normal;font-family:var(--_nys-alert-font-family);font-size:var(--_nys-alert-font-size);line-height:var(--_nys-alert-line-height);letter-spacing:var(--_nys-alert-letter-spacing);gap:var(--_nys-alert-gap--icon)}p{margin:0}::slotted(p){margin-bottom:0!important}.nys-alert__icon{margin-top:-2px}::slotted(a){color:var(--_nys-alert-color--link)}.nys-alert__texts{display:flex;flex-direction:column;flex:1;gap:var(--_nys-alert-gap--text)}.nys-alert__header{margin:0;font-weight:var(--_nys-alert-font-weight--semibold)}.nys-alert__text{font-weight:var(--_nys-alert-font-weight--regular);margin:0}::slotted(*){font-weight:var(--_nys-alert-font-weight--regular);margin:0}.nys-alert--centered{display:flex;align-items:center}.nys-alert--centered .nys-alert__header{margin-bottom:-3px}.nys-alert--centered div[part=nys-alert__icon]{margin-top:0;display:flex;align-items:center;justify-content:center}.nys-alert__actions{display:flex;gap:var(--_nys-alert-gap--actions);flex-wrap:wrap}.nys-alert__actions nys-button{--_nys-button-padding--y: 0}#dismiss-btn{margin-top:-8px}:host([type=info]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-info, var(--nys-color-blue-600, #004dd1)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-info-weak, var(--nys-color-blue-50, #e5effa)) )}:host([type=success]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-success, var(--nys-color-green-600, #1e752e)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-success-weak, var(--nys-color-green-50, #e8f1ea)) )}:host([type=warning]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-warning, var(--nys-color-yellow-400, #face00)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-warning-weak, var(--nys-color-yellow-50, #fefae5)) )}:host([type=danger]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-danger, var(--nys-color-red-600, #b52c2c)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-danger-weak, var(--nys-color-red-50, #f7eaea)) )}:host([type=emergency]){--_nys-alert-border-color: var( --nys-alert-border-color, var(--nys-color-emergency, var(--nys-color-red-800, #721c1c)) );--_nys-alert-background-color: var( --nys-alert-background-color, var(--nys-color-emergency, var(--nys-color-red-800, #721c1c)) );--_nys-alert-color: var( --nys-alert-color, var(--nys-color-text-reverse, var(--nys-color-white, #ffffff)) );--_nys-alert-color--link: var( --nys-alert-color--link, var(--nys-color-link-reverse-neutral, var(--nys-color-white, #ffffff)) );--_nys-alert-color--link--hover: var( --nys-alert-color--link--hover, var(--nys-color-link-reverse-neutral, var(--nys-color-white, #ffffff)) );--_nys-alert-color--link--active: var( --nys-alert-color--link--active, var(--nys-color-link-reverse-neutral, var(--nys-color-white, #ffffff)) )}:host([type=emergency]) nys-button{--nys-button-color: var(--_nys-alert-color--link);--nys-button-color--hover: var(--_nys-alert-color--link--hover);--nys-button-color--active: var(--_nys-alert-color--link--active);--_nys-button-text-decoration-thickness--hover: 2px;--_nys-button-text-decoration-thickness--active: 3px}';
var bb = Object.defineProperty, gt = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && bb(e, t, o), o;
};
const dd = class extends pb {
  constructor() {
    super(...arguments), this.id = "", this.heading = "", this.icon = "", this.dismissible = !1, this.duration = 0, this.text = "", this.primaryAction = "", this.secondaryAction = "", this.primaryLabel = "Learn more", this.secondaryLabel = "Dismiss", this.type = "base", this._alertClosed = !1, this._slotHasContent = !0, this._timeoutId = null;
  }
  /**
   * Returns the ARIA role and aria-live setting for the alert's live region based on type.
   * - `warning`/`danger`/`emergency` => role="alert", aria-live="assertive" (urgent, interrupts)
   * - `base`/`info`/`success` => role="status", aria-live="polite" (waits its turn)
   *
   * `aria-live` is set explicitly alongside `role` (rather than relying on the role's implicit
   * live-region semantics) for more consistent behavior across browser/AT combinations.
   */
  get ariaAttributes() {
    const e = this.type === "warning" || this.type === "danger" || this.type === "emergency";
    return {
      role: e ? "alert" : "status",
      ariaLive: e ? "assertive" : "polite"
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.duration > 0 && (this._timeoutId = setTimeout(() => {
      this._closeAlert();
    }, this.duration));
  }
  disconnectedCallback() {
    this._timeoutId && clearTimeout(this._timeoutId), super.disconnectedCallback();
  }
  firstUpdated() {
    this._checkSlotContent();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _resolveIconName() {
    return this.icon || this._checkAltNaming();
  }
  _checkAltNaming() {
    return this.type === "success" ? "check_circle" : this.type === "base" ? "info" : this.type === "danger" ? "error" : this.type === "emergency" ? "emergency_home" : this.type;
  }
  _closeAlert() {
    this._alertClosed = !0, this.dispatchEvent(
      new CustomEvent("nys-close", {
        detail: { id: this.id, type: this.type, label: this.heading },
        bubbles: !0,
        composed: !0
      })
    );
  }
  /**
   * Checks whether the default slot has content.
   * Updates `_slotHasContent` accordingly.
   */
  async _checkSlotContent() {
    const e = this.shadowRoot?.querySelector("slot");
    if (e) {
      const t = e.assignedNodes({ flatten: !0 }).filter(
        (n) => n.nodeType === Node.ELEMENT_NODE || n.nodeType === Node.TEXT_NODE && n.textContent?.trim()
      );
      await Promise.resolve(), this._slotHasContent = t.length > 0;
    } else
      await Promise.resolve(), this._slotHasContent = !1;
  }
  render() {
    const { role: e, ariaLive: t } = this.ariaAttributes;
    return y`
      ${this._alertClosed ? "" : y` <div
            class="nys-alert__container ${this._slotHasContent || this.text?.trim().length > 0 || this.primaryAction || this.secondaryAction ? "" : "nys-alert--centered"}"
          >
            <div part="nys-alert__icon" class="nys-alert__icon">
              <nys-icon
                name="${this._resolveIconName()}"
                size="3xl"
                label="${this.type} icon"
              ></nys-icon>
            </div>
            <div
              class="nys-alert__texts"
              role=${e}
              aria-live=${t}
              aria-atomic="true"
            >
              ${this.heading?.trim() ? y`<p class="nys-alert__header">${this.heading}</p>` : ""}
              ${this._slotHasContent ? y`<slot></slot>` : this.text?.trim().length > 0 ? y`<p class="nys-alert__text">${this.text}</p>` : ""}
              ${this.primaryAction || this.secondaryAction ? y`<div class="nys-alert__actions">
                    ${this.primaryAction ? y`<nys-button
                          variant="text"
                          target="_blank"
                          href=${this.primaryAction}
                          label=${this.primaryLabel}
                          ?inverted=${this.type === "emergency"}
                          id="primary-action"
                        ></nys-button>` : ""}
                    ${this.secondaryAction ? y`<nys-button
                          variant="text"
                          target="_blank"
                          href=${this.secondaryAction}
                          label=${this.secondaryLabel}
                          ?inverted=${this.type === "emergency"}
                          id="secondary-action"
                        ></nys-button>` : ""}
                  </div> ` : ""}
            </div>
            ${this.dismissible ? y` <nys-button
                  id="dismiss-btn"
                  variant="ghost"
                  circle
                  icon="close"
                  size="sm"
                  ?inverted=${this.type === "emergency"}
                  label="${this.heading}, alert, Close"
                  @nys-click=${this._closeAlert}
                  style=${_(
      this.type === "emergency" ? "--_nys-button-outline-color: var(--nys-color-ink-reverse, var(--nys-color-white, #fff));" : void 0
    )}
                ></nys-button>` : ""}
          </div>`}
    `;
  }
};
dd.styles = E(fb);
let at = dd;
gt([
  l({ type: String, reflect: !0 })
], at.prototype, "id");
gt([
  l({ type: String })
], at.prototype, "heading");
gt([
  l({ type: String })
], at.prototype, "icon");
gt([
  l({ type: Boolean, reflect: !0 })
], at.prototype, "dismissible");
gt([
  l({ type: Number, reflect: !0 })
], at.prototype, "duration");
gt([
  l({ type: String })
], at.prototype, "text");
gt([
  l({ type: String })
], at.prototype, "primaryAction");
gt([
  l({ type: String })
], at.prototype, "secondaryAction");
gt([
  l({ type: String })
], at.prototype, "primaryLabel");
gt([
  l({ type: String })
], at.prototype, "secondaryLabel");
gt([
  l({ type: String, reflect: !0 })
], at.prototype, "type");
gt([
  C()
], at.prototype, "_alertClosed");
gt([
  C()
], at.prototype, "_slotHasContent");
customElements.get("nys-alert") || customElements.define("nys-alert", at);
const vb = `<svg xmlns="http://www.w3.org/2000/svg" width="91" height="55" viewBox="0 0 91 55" fill="none">
  <path d="M55.1158 7.50499L58.2905 12.6494V7.5189C58.2905 7.5189 58.6487 7.26356 59.5098 7.26356C60.3708 7.26356 60.7378 7.5189 60.7378 7.5189V16.4327C60.7378 16.4327 60.3942 16.689 59.5215 16.689C58.6487 16.689 58.3295 16.4605 58.3295 16.4605L55.1421 11.3171V16.4337C55.1421 16.4337 54.7848 16.69 53.9111 16.69C53.0374 16.69 52.7065 16.4337 52.7065 16.4337V7.51989C52.7065 7.51989 53.0384 7.26456 53.9248 7.26456C54.8112 7.26456 55.1148 7.50697 55.1148 7.50697L55.1158 7.50499Z" fill="#457AA5"/>
  <path d="M67.2209 12.5948H64.9063V14.8709H68.2538C68.2538 14.8709 68.5047 15.1531 68.5047 15.772C68.5047 16.391 68.2538 16.688 68.2538 16.688H62.4589V7.26257H67.9892C67.9892 7.26257 68.2538 7.54572 68.2538 8.17859C68.2538 8.81146 67.9892 9.09362 67.9892 9.09362H64.9063V10.7637H67.2209C67.2209 10.7637 67.4728 11.0598 67.4728 11.6787C67.4728 12.2977 67.2209 12.5948 67.2209 12.5948Z" fill="#457AA5"/>
  <path d="M71.4802 16.4327L68.9791 7.5189C68.9791 7.5189 69.3491 7.26356 70.2101 7.26356C71.0711 7.26356 71.4275 7.5189 71.4275 7.5189L72.6839 12.0434C72.7766 12.3802 72.8166 12.6365 72.8557 12.7845C72.8557 12.7428 72.9221 12.3663 73.0011 12.0573L74.0984 7.5189C74.0984 7.5189 74.5211 7.26356 75.1176 7.26356C75.7141 7.26356 76.084 7.5189 76.084 7.5189L77.3004 12.7845C77.3004 12.6623 77.3795 12.3255 77.4586 12.0573L78.756 7.5189C78.7686 7.5189 79.1132 7.26356 79.9596 7.26356C80.806 7.26356 81.1897 7.5189 81.1897 7.5189L78.6496 16.4327C78.6496 16.4327 78.2922 16.6751 77.4859 16.689C76.5468 16.689 76.2158 16.4327 76.2158 16.4327L75.223 12.2987C75.1449 11.9887 75.0902 11.6529 75.0785 11.5844L74.9184 12.2987L73.9266 16.4327C73.9266 16.4327 73.583 16.689 72.7092 16.689C71.8355 16.689 71.4802 16.4327 71.4802 16.4327Z" fill="#457AA5"/>
  <path d="M54.3485 19.2195L55.4331 21.1579C55.804 21.8176 56.0022 22.5587 56.0285 22.6521C56.0559 22.5587 56.2404 21.8315 56.624 21.1579L57.735 19.2195C57.735 19.2195 58.0659 18.9771 58.8723 18.9771C59.786 18.9771 60.1697 19.2861 60.1697 19.2861L57.2449 24.4295V28.1453C57.2449 28.1453 56.9013 28.4026 56.0276 28.4026C55.1539 28.4026 54.8239 28.1453 54.8239 28.1453V24.3898L51.8991 19.2871C51.8991 19.2871 52.2965 18.9781 53.2082 18.9781C53.9892 18.9781 54.3465 19.2205 54.3465 19.2205L54.3485 19.2195Z" fill="#457AA5"/>
  <path d="M64.6017 28.497C61.4788 28.497 60.117 26.6381 60.117 23.7033C60.117 20.7684 61.4798 18.8827 64.6017 18.8827C67.7237 18.8827 69.0865 20.7674 69.0865 23.7033C69.0865 26.6391 67.711 28.497 64.6017 28.497ZM64.6017 26.6778C65.9235 26.6778 66.6391 25.4667 66.6391 23.7033C66.6391 21.9398 65.9235 20.7138 64.6017 20.7138C63.2799 20.7138 62.5653 21.9398 62.5653 23.7033C62.5653 25.4667 63.2789 26.6778 64.6017 26.6778Z" fill="#457AA5"/>
  <path d="M72.844 28.1463C72.844 28.1463 72.4867 28.4036 71.6129 28.4036C70.7392 28.4036 70.4083 28.1463 70.4083 28.1463V19.3546C70.4083 19.3546 71.4011 18.8837 73.2266 18.8837C75.9913 18.8837 77.275 19.9607 77.275 21.8454C77.275 23.7301 75.8722 24.4563 75.7004 24.4712L77.8432 28.0936C77.5796 28.2675 76.8523 28.4026 76.3623 28.4026C75.7267 28.4026 75.225 28.1741 75.225 28.1741L73.6113 25.3068C73.5175 25.1041 73.3858 24.9561 73.1612 24.9561H72.844V28.1463ZM73.5322 20.7148C73.1349 20.7148 72.844 20.7952 72.844 20.7952V23.138H73.5049C74.4694 23.138 74.8413 22.4514 74.8413 21.9269C74.8413 21.2403 74.3786 20.7148 73.5322 20.7148Z" fill="#457AA5"/>
  <path d="M87.211 28.0787C87.211 28.0787 86.5901 28.4026 85.5836 28.4026C84.7236 28.4026 84.3663 28.1741 84.3663 28.1741L81.2317 23.8384V28.1463C81.2317 28.1463 80.9007 28.4036 80.027 28.4036C79.1533 28.4036 78.797 28.1463 78.797 28.1463V19.2344C78.797 19.2344 79.1533 18.9781 80.027 18.9781C80.9007 18.9781 81.2317 19.2344 81.2317 19.2344V23.4221L84.2618 19.2205C84.2618 19.2205 84.6182 18.9781 85.4782 18.9781C86.4701 18.9781 86.8684 19.3139 86.8684 19.3139L83.9045 23.4221L87.212 28.0797L87.211 28.0787Z" fill="#457AA5"/>
  <path d="M58.9806 31.3374C59.1515 32.1988 58.7014 32.8853 58.1987 33.0602C57.7096 32.7244 56.9296 32.4273 56.1096 32.4273C55.2895 32.4273 54.8122 32.7502 54.8122 33.2082C54.8122 33.6394 55.1958 33.7874 56.214 34.1252L57.4841 34.5415C58.8479 34.9985 59.6933 35.7 59.6933 37.1803C59.6933 38.8911 58.5823 40.2105 55.8831 40.2105C53.9912 40.2105 52.8256 39.5637 52.4029 39.1335C52.2711 38.5007 52.6137 37.7059 53.1057 37.4505C53.5284 37.7744 54.7848 38.3934 56.0676 38.3934C56.8359 38.3934 57.2596 38.1112 57.2596 37.5986C57.2596 37.2359 57.034 37.0064 56.5049 36.8306L54.3758 36.1719C53.2365 35.8073 52.3775 34.9737 52.3775 33.6126C52.3775 31.6732 53.6729 30.5973 56.0676 30.5973C57.5895 30.5973 58.4779 31.0145 58.9806 31.3374Z" fill="#457AA5"/>
  <path d="M60.3542 32.5227C60.3542 32.5227 60.1023 32.2534 60.1023 31.6067C60.1023 30.9599 60.3542 30.6906 60.3542 30.6906H67.5382C67.5382 30.6906 67.7901 30.9738 67.7901 31.6067C67.7901 32.2395 67.5382 32.5227 67.5382 32.5227H65.1562V39.8608C65.1562 39.8608 64.8136 40.1161 63.9525 40.1161C63.0915 40.1161 62.7088 39.8608 62.7088 39.8608V32.5227H60.3542Z" fill="#457AA5"/>
  <path d="M72.7502 30.9341L76.3232 39.8201C76.3232 39.8201 75.9659 40.1171 75.0658 40.1171C74.2321 40.1171 73.9032 39.8747 73.9032 39.8747L73.254 38.3258H69.8538L69.2446 39.8747C69.2446 39.8747 68.901 40.1171 68.081 40.1171C67.1819 40.1171 66.7972 39.8201 66.7972 39.8201L70.3702 30.9341C70.3702 30.9341 70.7002 30.6916 71.5592 30.6916C72.4183 30.6916 72.7502 30.9341 72.7502 30.9341ZM70.5674 36.5216H72.5394L71.8775 34.9051C71.7457 34.5822 71.5729 33.9226 71.5583 33.855C71.5329 33.9226 71.3337 34.5822 71.2156 34.9051L70.5674 36.5216Z" fill="#457AA5"/>
  <path d="M75.5949 32.5227C75.5949 32.5227 75.3431 32.2534 75.3431 31.6067C75.3431 30.9599 75.5949 30.6906 75.5949 30.6906H82.779C82.779 30.6906 83.0298 30.9738 83.0298 31.6067C83.0298 32.2395 82.779 32.5227 82.779 32.5227H80.397V39.8608C80.397 39.8608 80.0543 40.1161 79.1933 40.1161C78.3323 40.1161 77.9496 39.8608 77.9496 39.8608V32.5227H75.5949Z" fill="#457AA5"/>
  <path d="M88.9047 36.0228H86.5891V38.299H89.9356C89.9356 38.299 90.1875 38.5821 90.1875 39.2001C90.1875 39.8181 89.9356 40.1161 89.9356 40.1161H84.1408V30.6897H89.6711C89.6711 30.6897 89.9356 30.9728 89.9356 31.6057C89.9356 32.2385 89.6711 32.5217 89.6711 32.5217H86.5882V34.1908H88.9038C88.9038 34.1908 89.1547 34.4879 89.1547 35.1078C89.1547 35.7278 88.9038 36.0219 88.9038 36.0219L88.9047 36.0228Z" fill="#457AA5"/>
  <path d="M51.7107 54.9999C51.577 54.9999 51.4335 54.974 51.2939 54.8965C51.085 54.7803 50.9395 54.5876 50.8858 54.3551C50.8233 54.0868 50.8936 53.7868 51.082 53.5116L51.1426 53.4202C51.2041 53.3268 51.2685 53.2354 51.3407 53.1519C51.4218 53.0595 51.5047 52.995 51.5741 52.9493C51.5243 52.6691 51.5418 52.4267 51.5682 52.2061C51.5877 52.0233 51.6346 51.8683 51.6726 51.7451C51.6892 51.6925 51.7058 51.6388 51.7185 51.5812C51.8201 51.145 51.8855 50.7397 51.9206 50.3453C51.9528 49.9916 51.947 49.9846 51.8864 49.9061C51.7 49.6707 51.3847 49.5018 51.0498 49.3229C50.8878 49.2365 50.7286 49.1491 50.5754 49.0557C49.607 48.4536 48.6376 47.8505 47.6701 47.2465L47.3294 47.0339C47.2513 46.9862 47.1147 46.9156 46.9516 46.8282C45.8817 46.2659 45.172 45.8526 45.0539 45.2595C45.0363 45.173 44.9465 44.9644 44.884 44.864C44.8411 44.8611 44.7307 44.8521 44.6546 44.8471C44.3032 44.8183 43.7711 44.7726 43.3484 44.3196C43.2635 44.2272 43.1786 44.1408 43.1005 44.0583C42.5098 43.4443 42.0003 42.9148 41.9329 41.5993C41.9241 41.4275 41.9251 41.2506 41.928 41.0728C41.9339 40.5283 41.927 40.1836 41.7103 39.962C41.6078 39.8567 41.435 39.7862 41.2349 39.7037C40.9889 39.6034 40.7097 39.4881 40.45 39.2686C40.37 39.2 40.2792 39.1007 40.1776 38.9854C40.0712 38.8602 39.9082 38.6724 39.7969 38.6337C38.974 38.3436 37.986 38.3178 36.96 38.3178L3.07245 38.2909C2.85964 38.2909 2.66927 38.3138 2.48477 38.3347C2.07378 38.3823 1.60812 38.437 1.2313 38.0962C0.866192 37.7664 0.815429 37.2607 0.814452 36.8076L0.8125 34.3993C0.8125 34.2722 0.847644 34.147 0.913051 34.0387C1.22544 33.529 1.83265 33.2558 2.3686 33.0144C2.56872 32.924 2.77666 32.8316 2.88795 32.7571C3.17593 32.5623 3.43561 32.302 3.7109 32.0248C3.91688 31.8182 4.13068 31.6046 4.36887 31.4059C4.69786 31.1317 5.07078 30.931 5.43296 30.7372C5.74535 30.5703 6.03821 30.4124 6.24127 30.2395C6.38575 30.1173 6.49216 29.9146 6.61906 29.6792C6.75476 29.4238 6.90998 29.1337 7.15208 28.8804C7.41273 28.6081 7.7427 28.4194 8.03263 28.2535C8.69744 27.871 8.68182 27.8322 8.57736 27.5769C8.52855 27.4577 8.48072 27.3553 8.43972 27.2639C8.24447 26.8357 8.07754 26.4681 8.19078 25.7051C8.2025 25.6306 8.21616 25.5521 8.22983 25.4706C8.25619 25.3325 8.30305 25.0772 8.27571 25.0037C8.27571 25.0037 8.26204 24.9927 8.23471 24.9778C8.21128 24.9659 8.12928 24.9669 8.06875 24.9679C7.87448 24.9659 7.51914 24.9768 7.2497 24.6689C6.98124 24.3629 6.99686 23.9555 7.03982 23.6356C7.08179 23.3127 7.06032 23.1051 7.03982 22.9223C6.95684 22.1453 7.21358 21.7817 8.10097 21.424C10.7524 20.351 12.901 19.9884 14.8613 20.2805C14.9775 20.2974 15.1356 20.2656 15.3182 20.2269C15.5944 20.1702 15.9351 20.1017 16.312 20.1752L18.3952 20.5766C19.2475 20.7415 19.6653 20.9054 20.3047 21.4995C20.6327 21.8046 20.7655 21.7718 21.3327 21.5661C21.6168 21.4638 21.9399 21.3485 22.3323 21.2949C22.9727 21.2084 23.5731 21.2661 24.153 21.3227C24.4136 21.3475 24.6762 21.3734 24.9408 21.3843C25.2356 21.3952 25.6085 21.2561 25.9717 21.121C26.1318 21.0614 26.2889 21.0028 26.4412 20.9541C26.78 20.8468 27.0973 20.7991 27.4038 20.7514C27.5551 20.7266 27.7064 20.7037 27.8607 20.6729C27.8714 20.6531 27.8821 20.6332 27.8939 20.6113C27.9417 20.5249 27.9944 20.4345 28.0598 20.3411C28.3419 19.9497 28.7471 19.7003 29.0722 19.4966L29.2078 19.4122C29.5564 19.1916 29.8629 18.9879 30.105 18.7386C30.5423 18.2796 31.1232 18.3114 31.5108 18.3312C31.6455 18.3392 31.8495 18.3481 31.91 18.3223C32.1678 18.207 31.9413 17.3993 31.8065 16.9165C31.7119 16.5777 31.6299 16.2846 31.6133 16.0183C31.5664 15.2642 31.9764 14.7317 32.3064 14.3045C32.5651 13.9687 32.7213 13.7481 32.7164 13.5355C32.7164 13.4948 32.7027 13.4382 32.6851 13.3845C32.4587 13.4948 32.0955 13.6369 31.6796 13.4421C31.0129 13.1302 30.6468 12.0264 30.8508 11.3985C31.0197 10.8779 31.54 10.5421 31.9198 10.2957L32.0565 10.2053C32.3806 9.98471 32.7242 9.79792 33.0542 9.6181C33.5159 9.36873 33.9513 9.13227 34.2949 8.82726C34.4404 8.69711 34.5761 8.56994 34.7089 8.44376C35.0076 8.1626 35.3161 7.8715 35.6792 7.61319C35.7056 7.5188 35.728 7.34096 35.7437 7.22571C35.7729 7.00714 35.8022 6.78062 35.8803 6.5849C36.2513 5.64304 37.1592 4.90884 37.9597 4.25908C38.2252 4.04448 38.4771 3.84081 38.6743 3.65602C38.7992 3.53878 38.9222 3.42055 39.0452 3.30332C39.6388 2.73701 40.2509 2.15084 40.9967 1.68289C41.601 1.30536 42.3898 0.833439 43.1249 0.552274C44.0972 0.1807 44.5579 0.208518 45.4766 0.262168L45.6474 0.27111C47.3607 0.371455 49.1384 0.32476 50.8575 0.281045C51.7205 0.258194 52.5796 0.235343 53.4347 0.230376C53.6651 0.230376 54.0156 0.185667 54.3836 0.138972C55.6078 -0.0140291 56.994 -0.188888 57.7818 0.503592C58.1118 0.792705 58.2924 1.19806 58.3031 1.67594C58.311 2.05248 58.1567 2.33464 58.0435 2.54129C58.0064 2.60686 57.9527 2.7082 57.9458 2.74297C57.9488 2.73205 57.9849 2.78768 58.0103 2.82742C58.1362 3.01718 58.3686 3.37088 58.2748 3.89843C58.2397 4.10111 58.1811 4.3167 58.1216 4.53528C58.0464 4.81147 57.9693 5.09761 57.9624 5.31419C57.9498 5.69073 57.6335 5.99376 57.2703 5.97289C56.9013 5.95998 56.6104 5.64603 56.6231 5.26849C56.6367 4.89195 56.7392 4.50944 56.831 4.17264C56.8788 3.9948 56.9276 3.82094 56.9569 3.65502C56.9481 3.65502 56.9218 3.62323 56.8993 3.58746C56.791 3.42254 56.6065 3.14535 56.6065 2.73701C56.6065 2.36345 56.7607 2.08328 56.873 1.87862C56.9072 1.81702 56.9589 1.72462 56.9657 1.69084C56.9608 1.58354 56.9267 1.55274 56.9072 1.53685C56.5694 1.23979 55.2544 1.40372 54.5496 1.49313C54.1386 1.5438 53.752 1.59348 53.4435 1.59547C52.5971 1.60043 51.7439 1.62229 50.8907 1.64315C49.1442 1.68886 47.3382 1.73654 45.5722 1.63421L45.3985 1.62328C44.5345 1.57162 44.3022 1.55871 43.5964 1.82894C42.9618 2.07235 42.2101 2.5244 41.7006 2.84431C41.0699 3.23973 40.533 3.75338 39.9648 4.29683C39.8379 4.41804 39.712 4.53925 39.5831 4.65947C39.3479 4.87804 39.0794 5.09661 38.7953 5.32611C38.1237 5.87056 37.3642 6.48555 37.1231 7.09457C37.1065 7.14425 37.085 7.30221 37.0713 7.40753C37.0147 7.84666 36.9424 8.3931 36.5041 8.69016C36.1927 8.90277 35.9145 9.16704 35.6187 9.44523C35.4771 9.57935 35.3317 9.71546 35.1774 9.85257C34.7186 10.2629 34.1924 10.548 33.6838 10.8222C33.3675 10.9931 33.0698 11.1541 32.8033 11.3369C32.7554 11.3707 32.6978 11.4064 32.6373 11.4462C32.5114 11.5276 32.2332 11.7065 32.1346 11.8217C32.1424 11.8992 32.1726 12.0115 32.2117 12.1009C32.3757 12.0214 32.6041 11.924 32.8804 11.9459C33.6633 12.0135 34.0401 12.8937 34.0558 13.4988C34.0743 14.2191 33.677 14.7337 33.3587 15.145C33.0971 15.4868 32.9351 15.7074 32.9487 15.9319C32.9565 16.0511 33.0288 16.3114 33.0932 16.5419C33.3314 17.3933 33.7746 18.978 32.4479 19.5701C32.0965 19.7281 31.7314 19.7082 31.4375 19.6933C31.3126 19.6864 31.1046 19.6764 31.047 19.7023C30.7171 20.051 30.3227 20.3113 29.9166 20.5706L29.7692 20.663C29.5212 20.816 29.2654 20.976 29.1405 21.1488C29.1083 21.1935 29.0819 21.2412 29.0585 21.2859C28.9345 21.5085 28.7256 21.884 28.174 21.9993C27.9827 22.04 27.7943 22.0708 27.6059 22.0996C27.3364 22.1414 27.0807 22.1811 26.8386 22.2566C26.7087 22.2993 26.5711 22.35 26.4334 22.4017C25.9697 22.5745 25.4435 22.7732 24.8871 22.7474C24.5981 22.7355 24.3131 22.7087 24.027 22.6808C23.4989 22.6282 22.9981 22.5805 22.511 22.6481C22.2572 22.6828 22.0258 22.7653 21.7817 22.8537C21.1716 23.0733 20.3369 23.3733 19.4046 22.508C18.9927 22.1265 18.8267 22.049 18.1473 21.9178L16.065 21.5164C15.942 21.4936 15.775 21.5264 15.5818 21.5651C15.3289 21.6168 15.0136 21.6784 14.6719 21.6297C12.9508 21.3724 11.0218 21.7112 8.59689 22.6928C8.49829 22.7325 8.42703 22.7643 8.37431 22.7891C8.39579 22.9779 8.42312 23.2491 8.39091 23.6217C8.53343 23.6416 8.69353 23.6843 8.86047 23.7737C9.81228 24.2834 9.63461 25.256 9.5487 25.724C9.53601 25.7876 9.52528 25.8511 9.51551 25.9127C9.4628 26.2694 9.49501 26.3429 9.65511 26.6917C9.70392 26.798 9.75664 26.9162 9.81326 27.0543C10.3941 28.4681 9.28415 29.1039 8.68865 29.4447C8.46705 29.5719 8.23764 29.701 8.11268 29.8331C7.99944 29.9524 7.89987 30.1372 7.79541 30.3329C7.62945 30.6448 7.44104 30.9975 7.10522 31.2847C6.79088 31.5529 6.41894 31.7536 6.05871 31.9454C5.74144 32.1153 5.44077 32.2762 5.21623 32.464C5.02782 32.6219 4.84527 32.8048 4.65295 32.9985C4.34252 33.3085 4.02524 33.6294 3.62499 33.8976C3.41901 34.0347 3.17203 34.147 2.9104 34.2652C2.69661 34.3606 2.33443 34.5225 2.14992 34.6626L2.15383 36.8096C2.15383 36.8881 2.15578 36.9527 2.15871 37.0023C2.21533 36.9974 2.27586 36.9904 2.32662 36.9835C2.5287 36.9606 2.77959 36.9308 3.06952 36.9308L36.9581 36.9566C38.0573 36.9566 39.2141 36.9884 40.2304 37.3471C40.6755 37.5021 40.9801 37.8538 41.1812 38.0853C41.2281 38.1399 41.2681 38.1896 41.3052 38.2234C41.4018 38.3048 41.5551 38.3674 41.7328 38.441C42.0129 38.5562 42.3615 38.7003 42.6572 39.0043C43.2811 39.6411 43.2713 40.4469 43.2645 41.0927C43.2606 41.2417 43.2606 41.3897 43.2664 41.5328C43.3084 42.3326 43.5261 42.5581 44.0532 43.1055C44.1372 43.1929 44.2251 43.2853 44.3188 43.3847C44.3842 43.4542 44.5287 43.4701 44.761 43.491C45.0412 43.5138 45.3897 43.5417 45.6953 43.7751C46.0291 44.0275 46.2546 44.5888 46.3376 44.8809C46.5455 45.0846 47.2777 45.4711 47.5647 45.6211C47.7639 45.7264 47.9298 45.8158 48.0265 45.8754L48.3672 46.088C49.3346 46.6891 50.3011 47.2922 51.2705 47.8943C51.3993 47.9727 51.533 48.0463 51.6707 48.1188C52.0924 48.3443 52.5698 48.6006 52.9291 49.0567C53.3215 49.5544 53.2942 50.0045 53.259 50.4029C53.3156 50.2936 53.3781 50.1893 53.4513 50.0879C53.5841 49.8982 53.7393 49.7541 53.877 49.626C54.0136 49.4998 54.1073 49.4104 54.1396 49.3388C54.1132 49.2772 54.0527 49.1739 54.0117 49.1034C53.8487 48.8232 53.6271 48.4387 53.7315 47.9857C53.7725 47.8108 53.8789 47.6588 54.0283 47.5634C54.0849 47.5276 54.205 47.4591 54.3631 47.3717C54.5818 47.2495 55.1373 46.9405 55.475 46.71C54.9723 45.5913 55.1392 44.2163 55.2886 42.9843C55.3345 42.6038 55.3784 42.2451 55.3989 41.9222C55.4204 41.5467 55.7337 41.2606 56.1076 41.2834C56.4776 41.3063 56.7588 41.6301 56.7353 42.0057C56.7148 42.3693 56.667 42.7498 56.6182 43.1522C56.4776 44.3166 56.3165 45.637 56.833 46.3911C56.954 46.5669 56.994 46.7895 56.9452 47.0021C56.8417 47.4502 56.3898 47.7879 55.1958 48.4606C55.352 48.7308 55.5395 49.0904 55.4731 49.5167C55.4623 49.5812 55.4487 49.6428 55.4321 49.7015C55.766 49.5793 56.1154 49.464 56.4845 49.3577C57.8775 48.9543 59.3409 48.7745 61.225 48.7745C62.0587 48.7745 62.8006 48.5053 63.5874 48.2211C64.2103 47.9946 64.8546 47.7621 65.576 47.6508C66.1852 47.5555 66.5005 47.7562 66.7728 47.9688C66.8636 48.0403 66.93 48.09 67.0442 48.1357C67.3625 48.2619 67.7325 48.2211 68.1601 48.1754C68.5925 48.1277 69.0836 48.0731 69.5844 48.2042C69.8821 48.2837 70.09 48.5579 70.0861 48.8709C70.0744 50.0571 68.5076 50.5459 67.7549 50.7814L67.0384 51.0099C66.4985 51.1848 65.9567 51.3586 65.41 51.5176C65.1631 51.5881 64.918 51.6587 64.672 51.7223C64.3889 51.7948 64.099 51.9597 63.7944 52.1316C63.481 52.3094 63.1579 52.4922 62.786 52.6174C62.1426 52.83 61.4837 52.9413 60.6471 52.9761C60.4069 52.987 60.1746 53.0943 59.9295 53.2056C59.5674 53.3735 59.1154 53.5801 58.6107 53.4132C58.3949 53.3864 57.5534 53.6775 57.1502 53.8196C56.832 53.9289 56.5577 54.0242 56.3419 54.0759C55.598 54.2528 54.8415 54.3918 54.1103 54.527L53.5968 54.6223C53.1516 54.7058 52.7035 54.7922 52.2613 54.8926L52.2076 54.9085C52.0797 54.9482 51.9021 55.0038 51.7078 55.0038L51.7107 54.9999ZM53.0735 51.6746C53.0569 51.7471 53.0403 51.8196 53.0237 51.8941C53.0032 51.9806 52.9788 52.064 52.9544 52.1455C52.9281 52.2359 52.9066 52.3055 52.8988 52.3651C52.8793 52.5379 52.8773 52.6313 52.8978 52.7247C52.9495 52.9791 52.9388 53.1907 52.8949 53.3645C53.0482 53.3347 53.2024 53.3049 53.3566 53.2751L53.875 53.1808C54.5896 53.0486 55.3296 52.9125 56.0412 52.7436C56.1906 52.7078 56.4483 52.6194 56.7217 52.525C57.7721 52.1604 58.4994 51.9359 59.0295 52.1127C59.0646 52.1058 59.2559 52.0173 59.3828 51.9597C59.7001 51.8137 60.0945 51.6328 60.5924 51.611C61.3021 51.5812 61.8498 51.4908 62.372 51.3169C62.622 51.2345 62.8748 51.0914 63.1442 50.9374C63.5123 50.7298 63.892 50.5142 64.3469 50.3969C64.5793 50.3373 64.8136 50.2707 65.0459 50.2042C65.5789 50.0482 66.11 49.8773 66.6362 49.7064L67.1253 49.5514C66.9388 49.5246 66.7504 49.4779 66.56 49.4014C66.2672 49.2862 66.0836 49.1411 65.9616 49.0457C65.9313 49.0229 65.906 48.999 65.8757 48.9812C65.8737 48.9851 65.8405 48.9851 65.7781 48.9941C65.1845 49.0855 64.6281 49.2862 64.0394 49.4998C63.1794 49.8107 62.293 50.1326 61.2279 50.1326C59.4717 50.1326 58.1235 50.2966 56.8535 50.6642C55.7142 50.992 54.7868 51.3984 54.0166 51.9031C53.7901 52.0521 53.5001 52.0481 53.2776 51.8951C53.1917 51.8365 53.1214 51.76 53.0735 51.6716V51.6746Z" fill="#154973"/>
  <path d="M67.6348 51.8019C67.6348 51.8019 67.6173 51.782 67.6173 51.7303C67.6173 51.6787 67.6348 51.6588 67.6348 51.6588H68.5564C68.5564 51.6588 68.5749 51.6806 68.5749 51.7303C68.5749 51.78 68.5564 51.8019 68.5564 51.8019H68.1932V52.9205C68.1932 52.9205 68.1659 52.9404 68.0976 52.9404C68.0292 52.9404 67.998 52.9205 67.998 52.9205V51.8019H67.6348Z" fill="#154973"/>
  <path d="M69.4282 52.8659C69.4135 52.8748 69.3891 52.8858 69.3471 52.8858C69.3178 52.8858 69.2837 52.8798 69.27 52.8659L68.9889 52.1476C68.9723 52.1088 68.9459 52.0323 68.944 52.0214C68.944 52.0264 68.9371 52.1277 68.9332 52.1565L68.8815 52.9205C68.8815 52.9205 68.8561 52.9404 68.7858 52.9404C68.7155 52.9404 68.6862 52.9205 68.6862 52.9205L68.7839 51.6787C68.7839 51.6787 68.8112 51.6588 68.8776 51.6588C68.9518 51.6588 68.9781 51.6787 68.9781 51.6787L69.3042 52.5162L69.3471 52.6533C69.3481 52.6473 69.3774 52.5559 69.392 52.5162L69.7181 51.6787C69.7181 51.6787 69.7464 51.6588 69.8206 51.6588C69.886 51.6588 69.9124 51.6787 69.9124 51.6787L70.01 52.9205C70.01 52.9205 69.9807 52.9404 69.9104 52.9404C69.8401 52.9404 69.8167 52.9205 69.8167 52.9205L69.763 52.1546L69.7523 52.0194C69.7523 52.0194 69.722 52.1148 69.7093 52.1456L69.4282 52.8659Z" fill="#154973"/>
</svg>`, _b = '@charset "UTF-8";:host{display:block;--_nys-unavheader-padding--gutter: var(--nys-gutter-xs, 20px);--_nys-unavheader-background-color: var( --nys-color-surface, var(--nys-color-white, #ffffff) );--_nys-unavheader-color: var( --nys-color-text, var(--nys-color-neutral-900, #1b1b1b) );--_nys-unavheader-max-width--content: var( --nys-max-width--content, var(--nys-unavheader-max-width--content, 1280px) );--_nys-unavheader-background-color--section-raised: var( --nys-color-surface-raised, var(--nys-color-neutral-10, #f6f6f6) );--_nys-unavheader-background-color--language-dropdown: var( --nys-color-surface, #ffffff );--_nys-unavheader-border-color--language-dropdown: var( --nys-color-neutral-100, #d0d0ce );--_nys-unavheader-border-radius--language-dropdown: var(--nys-radius-md, 4px);font-size:var(--nys-font-size-ui-md, 16px);font-weight:var(--nys-font-weight-semibold, 600);line-height:var(--nys-font-lineheight-ui-md, 24px);font-family:var(--nys-font-family-ui, var(--nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif))}:host([hidden]){display:none}.nys-unavheader{display:flex;flex-direction:column}.nys-unavheader>*{padding:0 var(--_nys-unavheader-padding--gutter)}.nys-unavheader__alert.wrapper{order:3;background-color:var(--_nys-unavheader-alert-background-color)}.nys-unavheader__alert.wrapper[data-type=info]{--_nys-unavheader-alert-background-color: var(--nys-color-info, #004dd1);--_nys-alert-color: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--hover: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--active: var(--nys-color-ink-reverse, #ffffff)}.nys-unavheader__alert.wrapper[data-type=success]{--_nys-unavheader-alert-background-color: var(--nys-color-success, #1e752e);--_nys-alert-color: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--hover: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--active: var(--nys-color-ink-reverse, #ffffff)}.nys-unavheader__alert.wrapper[data-type=warning]{--_nys-unavheader-alert-background-color: var(--nys-color-warning, #face00);--_nys-alert-color: var(--nys-color-ink, #1b1b1b);--_nys-alert-color--link: var(--nys-color-ink, #1b1b1b);--_nys-alert-color--link--hover: var(--nys-color-ink, #1b1b1b);--_nys-alert-color--link--active: var(--nys-color-ink, #1b1b1b)}.nys-unavheader__alert.wrapper[data-type=danger]{--_nys-unavheader-alert-background-color: var(--nys-color-danger, #b52c2c);--_nys-alert-color: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--hover: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--active: var(--nys-color-ink-reverse, #ffffff)}.nys-unavheader__alert.wrapper[data-type=emergency]{--_nys-unavheader-alert-background-color: var( --nys-color-emergency, #721c1c );--_nys-alert-color: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--hover: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--active: var(--nys-color-ink-reverse, #ffffff)}.nys-unavheader__alert.wrapper[data-type=base]{--_nys-unavheader-alert-background-color: var(--nys-color-base, #62666a);--_nys-alert-color: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--hover: var(--nys-color-ink-reverse, #ffffff);--_nys-alert-color--link--active: var(--nys-color-ink-reverse, #ffffff)}.nys-unavheader__alert.wrapper nys-alert{--_nys-alert-background-color: var( --_nys-unavheader-alert-background-color );--_nys-alert-border-radius: 0;--_nys-alert-border-width: 0;--_nys-alert-padding: var(--nys-space-250, 20px) 0;display:block;max-width:var(--_nys-unavheader-max-width--content);margin:0 auto}.nys-unavheader__alert-text{font-weight:var(--nys-font-weight-regular, 400)}.nys-unavheader__main.wrapper{background-color:var(--_nys-unavheader-background-color)}.nys-unavheader__main.content{display:flex;align-items:center;justify-content:space-between;gap:var(--nys-space-300, 24px);padding-top:var(--nys-space-100, 8px);padding-bottom:var(--nys-space-100, 8px)}.nys-unavheader__spacer{flex:1}.nys-unavheader__trustbar.wrapper{background-color:var(--nys-color-neutral-100, #d0d0ce);padding-top:var(--nys-space-100, 8px);padding-bottom:var(--nys-space-100, 8px)}.nys-unavheader__trustbar.wrapper>.content,.nys-unavheader__trustbar.wrapper>.content *{cursor:pointer}.nys-unavheader__trustbar.inline,.nys-unavheader__trustbar.inline #nys-unavheader__official{background-color:transparent;cursor:default}.nys-unavheader__trustbar>.content,.nys-unavheader__trustbar.inline{display:flex;align-items:center;gap:var(--nys-space-100, 8px);height:fit-content;font-size:var(--nys-font-size-ui-xs, 12px);font-weight:var(--nys-font-weight-regular, 400);line-height:var(--nys-font-lineheight-ui-xs, 20px);font-family:var(--nys-font-family-ui, var(--nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif))}a#nys-unavheader__logolink{outline-offset:var(--nys-space-2px, 2px)}.nys-unavheader__logo svg{vertical-align:top;height:var(--nys-size-500, 40px);width:auto}#nys-unavheader__know,#nys-unavheader__know--inline{width:max-content;display:flex;align-items:center;cursor:pointer;gap:var(--nys-space-50, 4px);--_nys-button-padding--x: var(--nys-space-50, 4px);--_nys-button-padding--y: var(--nys-space-2px, 2px);--_nys-button-height: var(--nys-font-lineheight-ui-xs, 20px);--_nys-button-border-radius: var(--nys-radius-md, 4px);--_nys-button-border-width: 0px;--_nys-button-font-size: var(--nys-font-size-ui-xs, 12px);--_nys-button-font-weight: var(--nys-font-weight-regular, 400);--_nys-button-line-height: var(--nys-font-lineheight-ui-xs, 20px);--_nys-button-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) )}.hide{display:none}.nys-unavheader__trustpanel.wrapper.show{background-color:var(--_nys-unavheader-background-color--section-raised);display:flex;padding-top:var(--nys-space-400, 32px);padding-bottom:var(--nys-space-400, 32px)}.nys-unavheader__messagewrapper{display:flex;gap:var(--nys-space-400, 32px)}.nys-unavheader__trustpanel.content{display:flex;flex-direction:row-reverse}.nys-unavheader__trustcontentmessage{flex:1;display:flex;flex-direction:column;gap:var(--nys-space-100, 8px);font-family:var(--nys-font-family-ui, "Proxima Nova");font-size:var(--nys-font-size-ui-sm, 14px);font-style:normal;font-weight:400;line-height:var(--nys-font-lineheight-ui-sm, 24px);letter-spacing:var(--nys-font-letterspacing-ui-sm, .044px)}.nys-unavheader__searchdropdown.wrapper{background-color:var(--_nys-unavheader-background-color--section-raised);padding-top:var(--nys-space-250, 20px);padding-bottom:var(--nys-space-250, 20px)}.nys-unavheader__trustpanel.wrapper>.content,.nys-unavheader__main.wrapper>.content,.nys-unavheader__trustbar>.content,.nys-unavheader__searchdropdown.wrapper>.content,.nys-unavheader__disclaimer.wrapper>.content{max-width:var(--_nys-unavheader-max-width--content);margin:0 auto}.nys-unavheader__disclaimer.wrapper{background-color:var(--_nys-unavheader-background-color--section-raised)}.nys-unavheader__disclaimer.wrapper nys-alert{--_nys-alert-background-color: var( --_nys-unavheader-background-color--section-raised );--_nys-alert-border-radius: 0;--_nys-alert-border-width: 0;--_nys-alert-border-color: transparent;--_nys-alert-padding: var(--nys-space-250, 20px) 0;display:block;max-width:var(--_nys-unavheader-max-width--content);margin:0 auto}.nys-unavheader__search{max-width:var(--nys-form-width-md, 200px);transition:max-width .5s ease;--_nys-textinput-gap: 0px}.nys-unavheader__search:focus{width:var(--nys-form-width-lg, 384px);max-width:var(--nys-form-width-lg, 384px)}#nys-unavheader__translate--desktop,#nys-unavheader__translate--mobile,#nys-unavheader__searchbutton{--nys-button-color: var(--nys-color-state-blue-700, #154973);--nys-button-color--hover: var(--nys-color-state-blue-700, #154973);--nys-button-color--active: var(--nys-color-state-blue-700, #154973);--_nys-button-border-width: 0px}.nys-unavheader__iconbutton{--_nys-button-width: var(--nys-size-400, 32px);--_nys-button-height: var(--nys-size-400, 32px);--_nys-button-padding--y: 0;--_nys-button-padding--x: 0}.nys-unavheader__translatewrapper{position:relative}.nys-unavheader__languagelist.show{position:absolute;inset-inline-end:0;display:flex;flex-direction:column;min-width:fit-content;width:max-content;z-index:99999;background-color:var(--_nys-unavheader-background-color--language-dropdown);border:var(--_nys-unavheader-border-color--language-dropdown) solid var(--nys-border-width-md, 2px);border-radius:var(--_nys-unavheader-border-radius--language-dropdown);color:var(--nys-color-state-blue-700, #154973);margin-top:var(--nys-space-150, 12px)}.nys-unavheader__languagelink{--_nys-button-padding: var(--nys-space-200, 16px) var(--nys-space-250, 20px);--nys-button-color: var(--nys-color-state-blue-700, #154973);--nys-button-color--hover: var(--nys-color-state-blue-800, #0e324f);--nys-button-color--active: var(--nys-color-state-blue-900, #081b2b);--_nys-button-border-radius: 0;--_nys-button-justify-content: start;--_nys-button-outline-width: var(--nys-border-width-md, 2px);--_nys-button-outline-offset: calc(-1 * var(--nys-border-width-md, 2px))}@media(min-width:0)and (max-width:479px){:host{--_nys-unavheader-padding--gutter: var(--nys-gutter-xs, 20px)}#nys-unavheader__know{--_nys-button-padding--x: 0px;--_nys-button-padding--y: 0px;--_nys-button-height: var(--nys-space-200, 16px)}.nys-unavheader__trustbar>.content{flex-direction:column;align-items:flex-start;gap:0;line-height:16px}.nys-unavheader__trustbar.wrapper{padding-top:var(--nys-space-50, 4px);padding-bottom:var(--nys-space-50, 4px)}.nys-unavheader__trustbar.inline{display:none}.nys-unavheader__messagewrapper{flex-direction:column}#nys-unavheader__translate--desktop,#nys-unavheader__searchbar{display:none}}@media(min-width:480px)and (max-width:767px){:host{--_nys-unavheader-padding--gutter: var(--nys-gutter-sm, 20px)}.nys-unavheader__trustbar.inline{display:none}.nys-unavheader__messagewrapper{flex-direction:column}#nys-unavheader__translate--desktop,#nys-unavheader__searchbar{display:none}}@media(min-width:768px)and (max-width:1023px){:host{--_nys-unavheader-padding--gutter: var(--nys-gutter-md, 32px)}.nys-unavheader__trustbar.wrapper,#nys-unavheader__translate--desktop,#nys-unavheader__searchbar{display:none}.nys-unavheader__trustpanel.wrapper.show{order:2}}@media(min-width:1024px)and (max-width:1279px){:host{--_nys-unavheader-padding--gutter: var(--nys-gutter-lg, 32px)}.nys-unavheader__trustbar.wrapper,#nys-unavheader__translate--mobile,#nys-unavheader__searchbutton[circle],.nys-unavheader__searchdropdown.wrapper{display:none}.nys-unavheader__languagelist.show{margin-top:var(--nys-space-100, 8px)}.nys-unavheader__trustpanel.wrapper.show{order:2}}@media(min-width:1280px){:host{--_nys-unavheader-padding--gutter: var(--nys-gutter-xl, 64px)}.nys-unavheader__trustbar.wrapper,#nys-unavheader__translate--mobile,#nys-unavheader__searchbutton[circle],.nys-unavheader__searchdropdown.wrapper{display:none}.nys-unavheader__languagelist.show{margin-top:var(--nys-space-100, 8px)}.nys-unavheader__trustpanel.wrapper.show{order:2}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}';
var gb = Object.defineProperty, $t = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && gb(e, t, o), o;
};
const mb = "https://alerts-cta.static-assets.ny.gov/alerts.json", xb = "https://alerts-cta-dev.static-assets.ny.gov/alerts.json", wb = "https://alerts-cta-stage.static-assets.ny.gov/alerts.json", kb = "data-environment", Cb = () => {
  const s = document.body?.getAttribute(kb)?.trim().toLowerCase();
  return s === "dev" ? xb : s === "stage" ? wb : mb;
}, Eb = {
  high: "emergency",
  medium: "warning",
  low: "info",
  // Feed authors may also use the design system's own vocabulary
  emergency: "emergency",
  danger: "danger",
  warning: "warning",
  success: "success",
  info: "info",
  base: "base"
}, $b = {
  virus: "coronavirus",
  coronavirus: "coronavirus",
  snow: "ac_unit",
  snowflake: "ac_unit",
  winter: "ac_unit",
  ac_unit: "ac_unit",
  wind: "air",
  air: "air",
  sun: "clear_day",
  heat: "clear_day",
  clear_day: "clear_day",
  rain: "rainy",
  flood: "rainy",
  rainy: "rainy",
  alert: "warning",
  warning: "warning",
  emergency: "emergency_home",
  emergency_home: "emergency_home",
  error: "error",
  info: "info",
  notifications: "notifications",
  schedule: "schedule",
  location_on: "location_on"
}, Sb = (s) => s?.trim().toLowerCase() === "on", yc = "nys-unavheader__languagelist", Ab = "Translate", aa = "nys-unavheader__languagelink", As = [
  "nys-unavheader__translate--desktop",
  "nys-unavheader__translate--mobile"
], Db = (s) => s.shadowRoot?.querySelector(".nys-button") ?? s, Lb = {
  zh: "zh-Hans",
  "zh-traditional": "zh-Hant"
}, pc = (s) => Lb[s] ?? s, fc = "New York State", Tb = [
  { code: "en", label: "English", nativeText: "English" },
  {
    code: "es",
    label: "Espa\xF1ol",
    nativeText: "Spanish",
    disclaimer: 'Las traducciones autom\xE1ticas no son perfectas y no pretenden reemplazar a los traductores humanos. Es posible que algunas p\xE1ginas o parte del contenido no est\xE9n traducidos de forma precisa debido a las limitaciones del software de traducci\xF3n. <a href="https://ny.gov/web-translation-services">Lea la exenci\xF3n de responsabilidad completa</a>'
  },
  {
    code: "zh-cn",
    label: "\u4E2D\u6587",
    nativeText: "Chinese",
    disclaimer: '\u81EA\u52D5\u7FFB\u8B6F\u4E26\u4E0D\u5B8C\u7F8E\u3001\u4E5F\u4E0D\u662F\u70BA\u4E86\u53D6\u4EE3\u4EBA\u5DE5\u7FFB\u8B6F\u3002\u7531\u65BC\u7FFB\u8B6F\u8EDF\u9AD4\u9650\u5236\u3001\u67D0\u4E9B\u9801\u9762\u6216\u5167\u5BB9\u53EF\u80FD\u7121\u6CD5\u6E96\u78BA\u7FFB\u8B6F\u3002<a href="https://ny.gov/web-translation-services">\u95B1\u8B80\u5B8C\u6574\u7684\u514D\u8CAC\u8072\u660E</a>'
  },
  {
    code: "zh-hk",
    label: "\u7E41\u9AD4\u4E2D\u6587",
    nativeText: "Traditional Chinese",
    disclaimer: '\u81EA\u52D5\u7FFB\u8B6F\u4E26\u4E0D\u5B8C\u7F8E\u3001\u4E5F\u4E0D\u662F\u70BA\u4E86\u53D6\u4EE3\u4EBA\u5DE5\u7FFB\u8B6F\u3002\u7531\u65BC\u7FFB\u8B6F\u8EDF\u9AD4\u9650\u5236\u3001\u67D0\u4E9B\u9801\u9762\u6216\u5167\u5BB9\u53EF\u80FD\u7121\u6CD5\u6E96\u78BA\u7FFB\u8B6F\u3002<a href="https://ny.gov/web-translation-services">\u95B1\u8B80\u5B8C\u6574\u7684\u514D\u8CAC\u8072\u660E</a>'
  },
  {
    code: "yi",
    label: "\u05D9\u05D9\u05D3\u05D9\u05E9",
    nativeText: "Yiddish",
    disclaimer: '\u05E7\u05D9\u05D9\u05DF \u05D0\u05D9\u05D9\u05DF \u05D0\u05D5\u05D9\u05D8\u05D0\u05DE\u05D0\u05D8\u05D9\u05E9\u05E2 \u05D0\u05D9\u05D1\u05E2\u05E8\u05D6\u05E2\u05E6\u05D5\u05E0\u05D2 \u05D0\u05D9\u05D6 \u05E0\u05D9\u05E9\u05D8 \u05D0\u05D9\u05E0\u05D2\u05D0\u05E0\u05E6\u05DF \u05E4\u05D0\u05E8\u05DC\u05E2\u05E1\u05DC\u05D9\u05DA, \u05D0\u05D5\u05DF \u05E2\u05E1 \u05D0\u05D9\u05D6 \u05E0\u05D9\u05E9\u05D8 \u05D2\u05E2\u05DE\u05D0\u05DB\u05D8 \u05E6\u05D5 \u05E2\u05E8\u05D6\u05E2\u05E6\u05DF \u05D0 \u05DE\u05E2\u05E0\u05D8\u05E9\u05DC\u05D9\u05DB\u05E2 \u05D0\u05D9\u05D1\u05E2\u05E8\u05D6\u05E2\u05E6\u05E2\u05E8. \u05D8\u05D9\u05D9\u05DC \u05D1\u05DC\u05E2\u05D8\u05E2\u05E8 \u05D0\u05D3\u05E2\u05E8 \u05D0\u05D9\u05E0\u05D4\u05D0\u05DC\u05D8 \u05D6\u05E2\u05E0\u05E2\u05DF \u05DE\u05E2\u05D2\u05DC\u05D9\u05DA \u05E0\u05D9\u05E9\u05D8 \u05E4\u05D5\u05E0\u05E7\u05D8\u05DC\u05D9\u05DA \u05D0\u05D9\u05D1\u05E2\u05E8\u05D2\u05E2\u05D6\u05E2\u05E6\u05D8 \u05E6\u05D5\u05DC\u05D9\u05D1 \u05D3\u05D9 \u05D1\u05D0\u05D2\u05E8\u05E2\u05E0\u05D9\u05E6\u05D8\u05E2 \u05DE\u05E2\u05D2\u05DC\u05D9\u05DB\u05E7\u05D9\u05D9\u05D8\u05DF \u05E4\u05D5\u05DF \u05D3\u05D9 \u05D0\u05D9\u05D1\u05E2\u05E8\u05D6\u05E2\u05E6\u05D5\u05E0\u05D2 \u05D8\u05E2\u05DB\u05E0\u05D0\u05DC\u05D0\u05D2\u05D9\u05E2. <a href="https://ny.gov/web-translation-services">\u05DC\u05D9\u05D9\u05E2\u05E0\u05D8 \u05D3\u05D9 \u05E4\u05D5\u05DC\u05E2 \u05D0\u05D5\u05D9\u05E1\u05E7\u05DC\u05D0\u05E8\u05D5\u05E0\u05D2</a>'
  },
  {
    code: "ru",
    label: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
    nativeText: "Russian",
    disclaimer: '\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043F\u0435\u0440\u0435\u0432\u043E\u0434 \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0431\u0435\u0437\u0443\u043F\u0440\u0435\u0447\u043D\u044B\u043C \u0438 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u0447\u0438\u043A\u0430-\u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430. \u041D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0438\u043B\u0438 \u0438\u0445 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043C\u043E\u0433\u0443\u0442 \u0431\u044B\u0442\u044C \u043F\u0435\u0440\u0435\u0432\u0435\u0434\u0435\u043D\u044B \u043D\u0435\u0442\u043E\u0447\u043D\u043E \u0438\u0437-\u0437\u0430 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u0439 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u043E\u0433\u043E \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u0430. <a href="https://ny.gov/web-translation-services">\u041E\u0437\u043D\u0430\u043A\u043E\u043C\u044C\u0442\u0435\u0441\u044C \u0441 \u043F\u043E\u043B\u043D\u044B\u043C \u0442\u0435\u043A\u0441\u0442\u043E\u043C \u043E\u0442\u043A\u0430\u0437\u0430 \u043E\u0442 \u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0441\u0442\u0438</a>'
  },
  {
    code: "bn",
    label: "\u09AC\u09BE\u0982\u09B2\u09BE",
    nativeText: "Bengali",
    disclaimer: '\u0995\u09CB\u09A8 \u09B8\u09CD\u09AC\u09AF\u09BC\u0982\u0995\u09CD\u09B0\u09BF\u09AF\u09BC \u0985\u09A8\u09C1\u09AC\u09BE\u09A6 \u09A8\u09BF\u0996\u09C1\u0981\u0924 \u09A8\u09AF\u09BC, \u09A8\u09BE \u098F\u09B0 \u0989\u09A6\u09CD\u09A6\u09C7\u09B6\u09CD\u09AF \u09AE\u09BE\u09A8\u09C1\u09B7 \u0985\u09A8\u09C1\u09AC\u09BE\u09A6\u0995\u09A6\u09C7\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B8\u09CD\u09A5\u09BE\u09AA\u09A8 \u0995\u09B0\u09BE\u0964 \u0985\u09A8\u09C1\u09AC\u09BE\u09A6 \u09B8\u09AB\u09CD\u099F\u0993\u09AF\u09BC\u09CD\u09AF\u09BE\u09B0\u09C7\u09B0 \u09B8\u09C0\u09AE\u09BE\u09AC\u09A6\u09CD\u09A7\u09A4\u09BE\u09B0 \u0995\u09BE\u09B0\u09A3\u09C7 \u0995\u09BF\u099B\u09C1 \u09AA\u09C3\u09B7\u09CD\u09A0\u09BE \u09AC\u09BE \u09AC\u09BF\u09B7\u09AF\u09BC\u09AC\u09B8\u09CD\u09A4\u09C1 \u09B8\u09A0\u09BF\u0995\u09AD\u09BE\u09AC\u09C7 \u0985\u09A8\u09C1\u09AC\u09BE\u09A6 \u09A8\u09BE\u0993 \u0995\u09B0\u09BE \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 <a href="https://ny.gov/web-translation-services">\u0627\u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09A6\u09BE\u09DF-\u09AA\u09B0\u09BF\u09A4\u09CD\u09AF\u09BE\u0997\u0995\u09BE\u09B0\u09C0 \u09AC\u09BF\u099C\u09CD\u099E\u09AA\u09CD\u09A4\u09BF\u099F\u09BF \u09AA\u09A1\u09BC\u09C1\u09A8</a>'
  },
  {
    code: "ko",
    label: "\uD55C\uAD6D\uC5B4",
    nativeText: "Korean",
    disclaimer: '\uC790\uB3D9 \uBC88\uC5ED\uC740 \uC644\uBCBD\uD558\uC9C0 \uC54A\uC73C\uBA70, \uBC88\uC5ED\uAC00\uB97C \uB300\uCCB4\uD558\uAE30 \uC704\uD574 \uC758\uB3C4\uB41C \uAC83\uB3C4 \uC544\uB2D9\uB2C8\uB2E4. \uBC88\uC5ED \uC18C\uD504\uD2B8\uC6E8\uC5B4\uC758 \uD55C\uACC4\uB85C \uC778\uD574 \uC77C\uBD80 \uD398\uC774\uC9C0 \uB610\uB294 \uB0B4\uC6A9\uC774 \uC815\uD655\uD558\uAC8C \uBC88\uC5ED\uB418\uC9C0 \uC54A\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4 <a href="https://ny.gov/web-translation-services">\uBA74\uCC45 \uC870\uD56D \uC804\uBB38 \uC77D\uAE30</a>'
  },
  {
    code: "ht",
    label: "Krey\xF2l Ayisyen",
    nativeText: "Haitian Creole",
    disclaimer: 'Okenn tradiksyon otomatik pa paf\xE8, ni pa gen entansyon pou ranplase tradikt\xE8 imen. Gen k\xE8k paj oswa kontni ki ka pa tradui av\xE8k presizyon ak\xF2z limit nan lojisy\xE8l tradiksyon an. <a href="https://ny.gov/web-translation-services">Li Tout Avi sou Dechaj Responsabilite a</a>'
  },
  {
    code: "it",
    label: "Italiano",
    nativeText: "Italian",
    disclaimer: 'Nessuna traduzione automatica \xE8 perfetta, n\xE9 \xE8 destinata a sostituire i traduttori umani. Alcune pagine o contenuti potrebbero non essere tradotti accuratamente a causa delle limitazioni del software di traduzione. <a href="https://ny.gov/web-translation-services">Leggere l\u2019intera liberatoria</a>'
  },
  {
    code: "ar",
    label: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
    nativeText: "Arabic",
    disclaimer: '\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0627\u0644\u0622\u0644\u064A\u0629 \u0644\u0627 \u062A\u0643\u0648\u0646 \u0645\u062B\u0627\u0644\u064A\u0629 \u0628\u0623\u064A \u062D\u0627\u0644 \u0645\u0646 \u0627\u0644\u0623\u062D\u0648\u0627\u0644\u060C \u0648\u0644\u0627 \u064A\u0642\u0635\u062F \u0628\u0647\u0627 \u0623\u0646 \u062A\u062D\u0644 \u0645\u062D\u0644 \u0627\u0644\u0645\u062A\u0631\u062C\u0645\u064A\u0646 \u0645\u0646 \u0628\u0646\u064A \u0627\u0644\u0628\u0634\u0631. \u0642\u062F \u062A\u0643\u0648\u0646 \u062A\u0631\u062C\u0645\u0629 \u0628\u0639\u0636 \u0627\u0644\u0645\u062D\u062A\u0648\u064A\u0627\u062A \u0623\u0648 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u063A\u064A\u0631 \u062F\u0642\u064A\u0642\u0629 \u0628\u0633\u0628\u0628 \u0645\u062D\u062F\u062F\u0627\u062A \u0628\u0631\u0645\u062C\u064A\u0629 \u0627\u0644\u062A\u0631\u062C\u0645\u0629. <a href="https://ny.gov/web-translation-services">\u0627\u0642\u0631\u0623 \u0628\u064A\u0627\u0646 \u0625\u062E\u0644\u0627\u0621 \u0627\u0644\u0645\u0633\u0624\u0648\u0644\u064A\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644</a>'
  },
  {
    code: "pl",
    label: "Polski",
    nativeText: "Polish",
    disclaimer: '\u017Badne t\u0142umaczenie automatyczne nie jest doskona\u0142e, ani te\u017C nie ma na celu zast\u0105pienia t\u0142umacze\u0144 wykonywanych przez ludzi. Niekt\xF3re strony lub tre\u015Bci mog\u0105 by\u0107 niedok\u0142adnie przet\u0142umaczone z powodu ogranicze\u0144 oprogramowania do wykonywania t\u0142umacze\u0144 <a href="https://ny.gov/web-translation-services">Przeczytaj pe\u0142n\u0105 klauzul\u0119 wy\u0142\u0105czenia odpowiedzialno\u015Bci</a>'
  },
  {
    code: "fr",
    label: "Fran\xE7ais",
    nativeText: "French",
    disclaimer: `Aucune traduction automatique n'est parfaite, ni n'est destin\xE9e \xE0 remplacer les traducteurs humains. Certaines pages ou du contenu peuvent ne pas \xEAtre traduits exactement en raison des limitations du logiciel de traduction. <a href="https://ny.gov/web-translation-services">Lire enti\xE8rement la clause de non-responsabilit\xE9</a>`
  },
  {
    code: "ur",
    label: "\u0627\u0631\u062F\u0648",
    nativeText: "Urdu",
    disclaimer: '\u06A9\u0648\u0626\u06CC \u0628\u06BE\u06CC \u062E\u0648\u062F \u06A9\u0627\u0631 \u062A\u0631\u062C\u0645\u06C1 \u0628\u0627\u0644\u06A9\u0644 \u062F\u0631\u0633\u062A \u0646\u06C1\u06CC\u06BA \u06C1\u0648\u062A\u0627 \u06C1\u06D2\u060C \u0646\u06C1 \u06C1\u06CC \u0627\u0633 \u06A9\u0627 \u0645\u0642\u0635\u062F \u0627\u0646\u0633\u0627\u0646\u06CC \u062A\u0631\u062C\u0645\u06C1 \u0646\u06AF\u0627\u0631\u0648\u06BA \u06A9\u06CC \u062C\u06AF\u06C1 \u0644\u06CC\u0646\u0627 \u06C1\u0648\u062A\u0627 \u06C1\u06D2\u06D4 \u0645\u0645\u06A9\u0646 \u06C1\u06D2 \u06A9\u06C1 \u062A\u0631\u062C\u0645\u06C1 \u0633\u0627\u0641\u0679 \u0648\u06CC\u0626\u0631 \u06A9\u06CC \u0645\u062D\u062F\u0648\u062F \u0635\u0644\u0627\u062D\u06CC\u062A\u0648\u06BA \u06A9\u06CC \u0648\u062C\u06C1 \u0633\u06D2 \u06A9\u0686\u06BE \u0635\u0641\u062D\u0627\u062A \u06CC\u0627 \u0645\u0648\u0627\u062F \u06A9\u0627 \u062A\u0631\u062C\u0645\u06C1 \u0628\u0627\u0644\u06A9\u0644 \u062F\u0631\u0633\u062A \u0646\u06C1 \u06C1\u0648 \u067E\u0627\u0626\u06D2\u06D4 <a href="https://ny.gov/web-translation-services">\u0645\u06A9\u0645\u0644 \u0628\u0631\u0627\u0621\u062A \u0646\u0627\u0645\u06C1 \u067E\u0691\u06BE\u06CC\u06BA</a>'
  }
], Qa = class Qa extends I {
  constructor() {
    super(...arguments), this._trustbarVisible = !1, this._searchDropdownVisible = !1, this._languageVisible = !1, this._isSearchFocused = !1, this._translateDisclaimer = null, this.hideTranslate = !1, this.hideSearch = !1, this.searchUrl = "", this.translateKey = "", this.landmarkLabel = fc, this.languages = Tb, this._translateTrigger = As[0], this._activeOption = 0, this._openWithFocus = null, this._alerts = [], this._alertRequest = null;
  }
  /**
   * Lifecycle Methods
   * --------------------------------------------------------------------------
   * connectedCallback is inherited from NysElement, which assigns an
   * auto-generated host id (prefix "nys-unavheader") when none is provided. The
   * banner landmark intentionally lives on the inner <header> element, so this
   * component keeps defaultRole = null and does not move a role onto the host.
   */
  connectedCallback() {
    super.connectedCallback(), this._loadAlerts(), this._initLocalize();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._alertRequest?.abort(), this._alertRequest = null;
  }
  updated(e) {
    if (super.updated(e), this.hideTranslate || ((e.has("translateKey") || e.has("hideTranslate")) && this._initLocalize(), this._syncLanguageMenuAria(), !e.has("_languageVisible"))) return;
    if (!this._languageVisible) {
      this._openWithFocus = null, this._activeOption = 0;
      return;
    }
    const t = this._openWithFocus;
    this._openWithFocus = null, t && this._focusOption(t === "first" ? 0 : -1);
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _getNysLogo() {
    return new DOMParser().parseFromString(vb, "image/svg+xml").documentElement;
  }
  _toggleTrustbar(e) {
    if (this._trustbarVisible = !this._trustbarVisible, this._trustbarVisible && (this._languageVisible = !1, this._searchDropdownVisible = !1), e === "no focus") return;
    if (e === "nys-unavheader__know--inline" || !e) {
      const n = this._trustbarVisible ? "nys-unavheader__closetrustbar" : "nys-unavheader__know--inline";
      this.updateComplete.then(() => {
        this.shadowRoot?.getElementById(n)?.focus();
      });
    }
  }
  _toggleLanguageList(e) {
    e && (this._translateTrigger = e), this._languageVisible = !this._languageVisible, this._languageVisible && (this._openWithFocus ??= "first", this._trustbarVisible = !1, this._searchDropdownVisible = !1);
  }
  /**
   * Closes the menu and puts focus back on the trigger. The open list is the only
   * thing keeping the language buttons focusable, so closing it while focus sits on
   * one would drop focus to the top of the page (WCAG 2.4.3).
   */
  _closeLanguageList() {
    this._languageVisible && (this._languageVisible = !1, this.updateComplete.then(() => {
      (this.shadowRoot?.getElementById(this._translateTrigger) ?? this.shadowRoot?.getElementById(As[1]))?.focus();
    }));
  }
  /**
   * `nys-button` renders the real `<button>` inside its own shadow root, so an
   * `aria-expanded` written on the host never reaches the element that carries the
   * button role — assistive tech was never told the translate menu collapses. Mirror
   * the state onto the inner control, the same way `nys-dropdownmenu` does for its
   * trigger (WCAG 4.1.2).
   */
  /*
    // See Aaron's PR comment
    // Given the current HTML shape, menu is an invalid value for aria-haspopup, and there is no valid option.
    // It can be removed with zero effect on user experience.
    private async _syncTranslateTriggerAria() {
      for (const id of TRANSLATE_TRIGGER_IDS) {
        const trigger = this.shadowRoot?.getElementById(
          id,
        ) as ButtonElement | null;
        if (!trigger) continue;
  
        // The inner button only exists once nys-button has rendered. aria-expanded
        // and aria-controls travel through nys-button's ariaExpanded/ariaControls
        // props; only aria-haspopup has no prop equivalent yet.
        await trigger.updateComplete;
        innerControl(trigger).setAttribute("aria-haspopup", "menu");
      }
    }
    */
  /** The language options, in the order they are rendered. */
  _languageOptions() {
    return Array.from(
      this.shadowRoot?.querySelectorAll(
        `.${aa}`
      ) ?? []
    );
  }
  /**
   * Menu semantics for the options, and the same shadow-root problem as the trigger:
   * `role="menuitem"` and the tab stop have to land on the real `<button>`, not on
   * the `nys-button` host. The hosts carry `role="presentation"` in the template so
   * they don't sit between the menu and its items in the accessibility tree.
   */
  async _syncLanguageMenuAria() {
    const e = this._languageOptions();
    e.length && (this._activeOption > e.length - 1 && (this._activeOption = 0), await Promise.all(e.map((t) => t.updateComplete)), e.forEach((t, n) => {
      Db(t).setAttribute(
        "tabindex",
        n === this._activeOption ? "0" : "-1"
      );
    }));
  }
  /**
   * Moves both focus and the tab stop to an option, wrapping at either end. Index
   * -1 is the last option, so "previous from the first" and "End" are the same call.
   */
  async _focusOption(e) {
    const t = this._languageOptions();
    if (!t.length) return;
    const n = t.length;
    this._activeOption = (e % n + n) % n, await this._syncLanguageMenuAria(), t[this._activeOption]?.focus();
  }
  /**
   * The navigation target for a language option's `href`, or `undefined` when
   * the option isn't a link — Localize handles that case via `setLanguage`
   * from a click on a plain button instead.
   *
   * Only an explicit per-language `url` makes an option a link, and it always
   * wins, even with a `translateKey` configured. There is no other fallback.
   */
  _languageHref(e) {
    return e.url || void 0;
  }
  _initLocalize() {
    if (this.hideTranslate || !this.translateKey)
      return;
    const e = () => {
      typeof window.Localize < "u" && (window.Localize.initialize({
        key: this.translateKey,
        cdnBase: "cdn.localizeapi.com/api/lib/",
        rememberLanguage: !0,
        autoApprove: !0,
        enableLanguageDirections: !0,
        languageDirections: [
          { language: "ar", direction: "rtl" },
          { language: "ur", direction: "rtl" },
          { language: "yi", direction: "rtl" }
        ]
      }), window.Localize?.hideWidget?.());
    };
    if (typeof window.Localize < "u")
      e();
    else {
      let t = document.getElementById(
        "nys-localize-api"
      );
      t || (t = document.createElement("script"), t.id = "nys-localize-api", t.src = "https://cdn.localizeapi.com/localize.js", document.head.appendChild(t)), t.addEventListener("load", e);
    }
  }
  _toggleSearchDropdown() {
    this._searchDropdownVisible = !this._searchDropdownVisible, this._searchDropdownVisible && (this._trustbarVisible = !1, this._languageVisible = !1);
  }
  /**
   * Shows, replaces, or removes the translation disclaimer banner for the
   * given language code.
   *
   * Called only from `_handleLanguageSelect`, i.e. only as the direct result of
   * a user clicking a language in the dropdown. Deliberately not wired to
   * Localize's own "setLanguage" event, which also fires for reasons that
   * aren't a user picking a language on this page load — restoring a
   * remembered language chief among them — and the disclaimer must not appear
   * unprompted.
   */
  _updateTranslateDisclaimer(e) {
    const t = this.languages.find(
      (o) => o.code.toLowerCase() === e.toLowerCase()
    ), n = document.body.querySelector(
      "nys-alert[data-translate-disclaimer=true]"
    );
    n && n.remove(), e !== "en" && t?.disclaimer ? this._translateDisclaimer = t.disclaimer : this._translateDisclaimer = null;
  }
  _handleLanguageSelect(e, t) {
    this._closeLanguageList();
    const n = new CustomEvent("nys-language-select", {
      bubbles: !0,
      composed: !0,
      cancelable: !0,
      detail: { language: t }
    });
    if (this.dispatchEvent(n), n.defaultPrevented) {
      e.preventDefault();
      return;
    }
    if (this._languageHref(t))
      return;
    this.translateKey && typeof window.Localize < "u" && window.Localize.setLanguage(t.code), this._updateTranslateDisclaimer(t.code);
    const o = localStorage.getItem("ljs-views");
    o && parseInt(
      o,
      10
    ) <= 1 && this._updateTranslateDisclaimer(t.code);
  }
  /**
   * Keyboard model for the translate menu (APG menu button):
   * - on the trigger: Down/Up open the menu on its first/last option, Enter/Space
   *   open it on the first option, Escape closes it
   * - in the menu: Down/Up step and wrap, Home/End jump to either end, Enter/Space
   *   pick the option (native `<button>` activation), Escape closes the menu and
   *   returns focus to the trigger
   *
   * Type-ahead is deliberately left out. Each label is written in its own script, so
   * matching typed characters would mean transliteration plus an IME to be usable —
   * "e" finds nothing in "Español" for anyone who would need it. The pattern lists
   * type-ahead as optional.
   */
  _handleTranslateKeydown(e) {
    const t = e.target;
    if (t) {
      if (e.key === "Escape") {
        if (!this._languageVisible) return;
        e.stopPropagation(), this._closeLanguageList();
        return;
      }
      As.includes(t.id) ? this._handleTriggerKeydown(e, t.id) : t.classList.contains(aa) && this._handleOptionKeydown(e);
    }
  }
  _handleTriggerKeydown(e, t) {
    switch (e.key) {
      case "ArrowDown":
      case "ArrowUp": {
        e.preventDefault();
        const n = e.key === "ArrowDown" ? "first" : "last";
        this._languageVisible ? this._focusOption(n === "first" ? 0 : -1) : (this._openWithFocus = n, this._toggleLanguageList(t));
        break;
      }
      case "Enter":
      case " ":
      case "Spacebar":
        this._openWithFocus = this._languageVisible ? null : "first";
        break;
    }
  }
  _handleOptionKeydown(e) {
    const t = this._languageOptions().indexOf(e.target);
    if (!(t < 0))
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault(), this._focusOption(t + 1);
          break;
        case "ArrowUp":
          e.preventDefault(), this._focusOption(t - 1);
          break;
        case "Home":
          e.preventDefault(), this._focusOption(0);
          break;
        case "End":
          e.preventDefault(), this._focusOption(-1);
          break;
      }
  }
  /**
   * Focus leaving the menu closes it — that is what Tab and Shift+Tab do under the
   * menu button pattern, and it also covers clicking away. Closing without touching
   * focus is the point here: the browser is already moving it somewhere else.
   */
  _handleTranslateFocusout(e) {
    if (!this._languageVisible) return;
    const t = e.currentTarget, n = e.relatedTarget;
    if (n && t.contains(n)) return;
    if (n) {
      this._languageVisible = !1;
      return;
    }
    const o = e.target;
    this.updateComplete.then(() => {
      o.isConnected && (this._languageVisible = !1);
    });
  }
  _handleSearchFocus() {
    this._isSearchFocused = !0, this._trustbarVisible = !1, this._languageVisible = !1;
  }
  _handleSearchBlur() {
    this._isSearchFocused = !1;
  }
  _handleSearchKeyup(e) {
    if (e.key === "Escape" && (this._handleSearchBlur(), e.target.blur()), e.key === "Enter") {
      const t = e.target.value?.trim();
      t !== "" && this._handleSearch(t);
    }
  }
  _handleSearchButton(e) {
    const n = (this.shadowRoot?.getElementById(
      e
    )).value?.trim();
    n !== "" && this._handleSearch(n);
  }
  _handleSearch(e) {
    const t = new CustomEvent("nys-search-submit", {
      bubbles: !0,
      composed: !0,
      cancelable: !0,
      detail: { query: e }
    });
    this.dispatchEvent(t), t.defaultPrevented || (this.searchUrl ? window.location.href = `${this.searchUrl}${encodeURIComponent(e)}` : window.location.href = `https://search.its.ny.gov/search/search.html?q=${encodeURIComponent(e)}+inurl:${window.location.hostname}&site=default_collection`);
  }
  async _loadAlerts() {
    if (typeof fetch != "function") return;
    this._alertRequest?.abort();
    const e = new AbortController();
    this._alertRequest = e;
    const t = await this._readFeed(e);
    if (!t) return;
    const n = Array.isArray(t.alert) ? t.alert : t.alert ? [t.alert] : [];
    this._alerts = n.filter((o) => Sb(o?.status));
  }
  /** Fetches the alert feed. Resolves to null on any failure. */
  async _readFeed(e) {
    try {
      const t = await fetch(Cb(), {
        signal: e.signal,
        credentials: "omit",
        // An alert that is switched off must go away everywhere on the next page
        // load, so never read (or write) the HTTP cache for this
        cache: "no-store"
      });
      if (!t.ok)
        throw new Error(`Responded with ${t.status}`);
      const n = await t.json();
      return e.signal.aborted ? null : n;
    } catch {
      return null;
    }
  }
  /** Feed severity → `nys-alert` type. */
  _alertType(e) {
    return Eb[e?.trim().toLowerCase() ?? ""] ?? "info";
  }
  /**
   * Feed icon name → `nys-icon` name. Unknown names resolve to "", which leaves
   * `nys-alert` to draw the default icon for the alert's type.
   */
  _alertIcon(e) {
    const t = e?.trim().toLowerCase().replace(/\s+/g, "_");
    return t && $b[t] || "";
  }
  /**
   * One full-bleed band per published alert, so alerts of different severities keep
   * their own background instead of sharing one. The body is slotted rather than
   * passed as `text`/`primaryAction` so the link can carry the feed's `linkAriaLabel`.
   */
  _renderAlerts() {
    return this._alerts.map((e) => this._renderAlert(e));
  }
  _renderAlert(e) {
    if (!e.headline?.trim() && !e.description?.trim()) return W;
    const t = this._alertType(e.severity), n = this._alertIcon(e.icon), o = e.linkTitle?.trim() || "Learn more";
    return y`
      <div class="nys-unavheader__alert wrapper" data-type=${t}>
        <nys-alert
          class="content"
          type=${t}
          heading=${e.headline ?? ""}
          icon=${n}
        >
          ${e.description ? y`<p class="nys-unavheader__alert-text">
                ${e.description}
              </p>` : W}
          ${e.link ? y`<a
                class="nys-unavheader__alert-link"
                href=${e.link}
                aria-label=${e.linkAriaLabel?.trim() || W}
                >${o}</a
              >` : W}
        </nys-alert>
      </div>
    `;
  }
  /**
   * The banner's accessible name. A blank override would put the page back where
   * #1795 found it — two unnamed banners — so it falls back to the default.
   */
  get _landmarkLabel() {
    return this.landmarkLabel?.trim() || fc;
  }
  get _locale() {
    return document.documentElement.lang || new Intl.Locale(navigator.language).language;
  }
  _renderTranslateDisclaimer() {
    return this._translateDisclaimer ? y`
      <div class="nys-unavheader__disclaimer wrapper">
        <nys-alert
          class="content"
          notranslate
          dismissible
          data-translate-disclaimer="true"
          @nys-close=${() => {
      this._translateDisclaimer = null;
    }}
        >
          ${vd(this._translateDisclaimer)}
        </nys-alert>
      </div>
    ` : W;
  }
  render() {
    return y`
      <header class="nys-unavheader" aria-label=${this._landmarkLabel}>
        <div
          class="nys-unavheader__trustbar wrapper"
          @click="${(e) => {
      e.target.closest("nys-button") || this._toggleTrustbar("no focus");
    }}"
        >
          <div class="content">
            <span class="nys-unavheader__official"
              >An official website of New York State</span
            >
            <nys-button
              id="nys-unavheader__know"
              label="Here's how you know"
              variant="text"
              size="sm"
              ariaControls="nys-unavheader__trustpanel"
              ariaExpanded="${this._trustbarVisible}"
              @nys-click="${(e) => {
      e.preventDefault(), e.stopPropagation(), this._toggleTrustbar("nys-unavheader__know");
    }}"
            >
              <nys-icon
                slot="suffix-icon"
                size="12"
                name="${this._trustbarVisible ? "chevron_up" : "chevron_down"}"
              ></nys-icon>
            </nys-button>
          </div>
        </div>
        <div
          id="nys-unavheader__trustpanel"
          class="nys-unavheader__trustpanel wrapper ${this._trustbarVisible ? "show" : "hide"}"
        >
          <div class="nys-unavheader__trustpanel content">
            <nys-button
              id="nys-unavheader__closetrustbar"
              class="nys-unavheader__iconbutton"
              variant="ghost"
              circle
              icon="close"
              size="sm"
              label="Close this notice"
              ariaControls="nys-unavheader__trustpanel"
              ariaExpanded="${this._trustbarVisible}"
              @nys-click="${() => this._toggleTrustbar("nys-unavheader__know--inline")}"
            ></nys-button>
            <div class="nys-unavheader__messagewrapper">
              <div
                class="nys-unavheader__trustcontentmessage"
                id="trust_official"
              >
                <nys-icon size="3xl" name="account_balance_filled"></nys-icon>
                <span><b>Official websites use ny.gov</b></span>
                <span
                  >A <b>ny.gov</b> website belongs to an official New York State
                  government organization.</span
                >
              </div>
              <div
                class="nys-unavheader__trustcontentmessage"
                id="trust_secure"
              >
                <nys-icon size="3xl" name="lock_filled"></nys-icon>
                <span><b>Secure ny.gov websites use HTTPS</b></span>
                <span
                  >A <b>lock icon</b> or <b>https://</b> means you've safely
                  connected to the ny.gov website. Share sensitive information
                  only on official, secure websites.</span
                >
              </div>
            </div>
          </div>
        </div>
        <div class="nys-unavheader__main wrapper" id="nys-universal-navigation">
          <div class="nys-unavheader__main content">
            <a
              href="https://www.ny.gov"
              id="nys-unavheader__logolink"
              aria-label="Visit the NY.gov homepage"
            >
              <div class="nys-unavheader__logo">${this._getNysLogo()}</div></a
            >
            <div class="nys-unavheader__trustbar inline">
              <span id="nys-unavheader__official"
                >An official website of New York State</span
              >
              <nys-button
                id="nys-unavheader__know--inline"
                label="Here's how you know"
                ariaControls="nys-unavheader__trustpanel"
                ariaExpanded="${this._trustbarVisible}"
                variant="text"
                size="sm"
                @nys-click="${() => this._toggleTrustbar("nys-unavheader__know--inline")}"
              >
                <nys-icon
                  slot="suffix-icon"
                  size="12"
                  name="${this._trustbarVisible ? "chevron_up" : "chevron_down"}"
                ></nys-icon>
              </nys-button>
            </div>
            <div class="nys-unavheader__spacer"></div>
            ${this.hideTranslate ? null : y`<div
                  class="nys-unavheader__translatewrapper"
                  @keydown=${this._handleTranslateKeydown}
                  @focusout=${this._handleTranslateFocusout}
                >
                  <nys-button
                    variant="ghost"
                    circle
                    label="Translate"
                    ariaControls="${yc}"
                    ariaExpanded="${this._languageVisible}"
                    id="nys-unavheader__translate--mobile"
                    class="nys-unavheader__iconbutton"
                    @nys-click=${() => this._toggleLanguageList(As[1])}
                  >
                    <nys-icon
                      slot="circle-icon"
                      name="language"
                      size="16"
                    ></nys-icon>
                  </nys-button>
                  ${this._isSearchFocused ? null : y`<!-- See Aaron's PR comment; 'ariaControls' removed, and nys-button role changed from presentation to listitem -->
                        <nys-button
                          variant="ghost"
                          label="Translate"
                          ariaExpanded="${this._languageVisible}"
                          size="sm"
                          prefixIcon="language"
                          suffixIcon=${this._languageVisible ? "chevron_up" : "chevron_down"}
                          id="nys-unavheader__translate--desktop"
                          @nys-click="${() => this._toggleLanguageList(As[0])}"
                        ></nys-button>`}
                  <div
                    id="${yc}"
                    role="list"
                    aria-label="${Ab}"
                    class="nys-unavheader__languagelist ${this._languageVisible ? "show" : "hide"}"
                  >
                    ${this.languages.map((e) => {
      const t = pc(e.code) === document.documentElement.lang;
      return y` <nys-button
                        role="listitem"
                        variant="ghost"
                        fullWidth
                        class="${aa}"
                        href=${_(this._languageHref(e))}
                        @click="${(n) => this._handleLanguageSelect(n, e)}"
                      >
                        <span lang="${pc(e.code)}" notranslate
                          >${e.label}</span
                        >
                        ${t || !e.nativeText ? W : y`<span class="sr-only" lang="${this._locale}"
                              >${e.nativeText}</span
                            >`}
                      </nys-button>`;
    })}
                  </div>
                </div>`}
            ${this.hideSearch ? null : y`
                  <nys-button
                    variant="ghost"
                    circle
                    label="Search"
                    ariaControls="nys-unavheader__searchdropdown"
                    ariaExpanded="${this._searchDropdownVisible}"
                    id="nys-unavheader__searchbutton"
                    class="nys-unavheader__iconbutton"
                    @nys-click=${this._toggleSearchDropdown}
                  >
                    <nys-icon
                      slot="circle-icon"
                      name="search"
                      size="16"
                    ></nys-icon>
                  </nys-button>
                  <nys-textinput
                    class="nys-unavheader__search"
                    id="nys-unavheader__searchbar"
                    placeholder="Search"
                    type="search"
                    @focus="${this._handleSearchFocus}"
                    @blur="${this._handleSearchBlur}"
                    @keyup="${this._handleSearchKeyup}"
                  >
                    <nys-button
                      id="nys-unavheader__searchbar--button"
                      slot="endButton"
                      type="submit"
                      prefixIcon="search"
                      @nys-click=${() => {
      this._handleSearchButton("nys-unavheader__searchbar");
    }}
                      ><span class="sr-only">Search</span></nys-button
                    >
                  </nys-textinput>
                `}
          </div>
        </div>
        <div
          id="nys-unavheader__searchdropdown"
          class="nys-unavheader__searchdropdown wrapper ${this._searchDropdownVisible ? "show" : "hide"}"
        >
          <div class="content">
            <nys-textinput
              class="nys-unavheader__search"
              id="nys-unavheader__searchbardropdown"
              placeholder="Search"
              type="search"
              @focus="${this._handleSearchFocus}"
              @blur="${this._handleSearchBlur}"
              @keyup="${this._handleSearchKeyup}"
            >
              <nys-button
                id="nys-unavheader__searchbardropdown--button"
                slot="endButton"
                type="submit"
                prefixIcon="search"
                @nys-click=${() => {
      this._handleSearchButton("nys-unavheader__searchbardropdown");
    }}
                ><span class="sr-only">Search</span></nys-button
              ></nys-textinput
            >
          </div>
        </div>
        ${this._renderAlerts()} ${this._renderTranslateDisclaimer()}
      </header>
    `;
  }
};
Qa.styles = E(_b);
let st = Qa;
$t([
  C()
], st.prototype, "_trustbarVisible");
$t([
  C()
], st.prototype, "_searchDropdownVisible");
$t([
  C()
], st.prototype, "_languageVisible");
$t([
  C()
], st.prototype, "_isSearchFocused");
$t([
  C()
], st.prototype, "_translateDisclaimer");
$t([
  l({ type: Boolean })
], st.prototype, "hideTranslate");
$t([
  l({ type: Boolean })
], st.prototype, "hideSearch");
$t([
  l({ type: String })
], st.prototype, "searchUrl");
$t([
  l({ type: String })
], st.prototype, "translateKey");
$t([
  l({ type: String })
], st.prototype, "landmarkLabel");
$t([
  l({ type: Array })
], st.prototype, "languages");
$t([
  C()
], st.prototype, "_alerts");
customElements.get("nys-unavheader") || customElements.define("nys-unavheader", st);
const zb = `<svg xmlns="http://www.w3.org/2000/svg" width="91" height="55" viewBox="0 0 91 55" fill="none">
  <path d="M55.1158 7.50499L58.2905 12.6494V7.5189C58.2905 7.5189 58.6487 7.26356 59.5098 7.26356C60.3708 7.26356 60.7378 7.5189 60.7378 7.5189V16.4327C60.7378 16.4327 60.3942 16.689 59.5215 16.689C58.6487 16.689 58.3295 16.4605 58.3295 16.4605L55.1421 11.3171V16.4337C55.1421 16.4337 54.7848 16.69 53.9111 16.69C53.0374 16.69 52.7065 16.4337 52.7065 16.4337V7.51989C52.7065 7.51989 53.0384 7.26456 53.9248 7.26456C54.8112 7.26456 55.1148 7.50697 55.1148 7.50697L55.1158 7.50499Z" fill="white"/>
  <path d="M67.2209 12.5948H64.9063V14.8709H68.2538C68.2538 14.8709 68.5047 15.1531 68.5047 15.772C68.5047 16.391 68.2538 16.688 68.2538 16.688H62.4589V7.26257H67.9892C67.9892 7.26257 68.2538 7.54572 68.2538 8.17859C68.2538 8.81146 67.9892 9.09362 67.9892 9.09362H64.9063V10.7637H67.2209C67.2209 10.7637 67.4728 11.0598 67.4728 11.6787C67.4728 12.2977 67.2209 12.5948 67.2209 12.5948Z" fill="white"/>
  <path d="M71.4802 16.4327L68.9791 7.5189C68.9791 7.5189 69.3491 7.26356 70.2101 7.26356C71.0711 7.26356 71.4275 7.5189 71.4275 7.5189L72.6839 12.0434C72.7766 12.3802 72.8166 12.6365 72.8557 12.7845C72.8557 12.7428 72.9221 12.3663 73.0011 12.0573L74.0984 7.5189C74.0984 7.5189 74.5211 7.26356 75.1176 7.26356C75.7141 7.26356 76.084 7.5189 76.084 7.5189L77.3004 12.7845C77.3004 12.6623 77.3795 12.3255 77.4586 12.0573L78.756 7.5189C78.7686 7.5189 79.1132 7.26356 79.9596 7.26356C80.806 7.26356 81.1897 7.5189 81.1897 7.5189L78.6496 16.4327C78.6496 16.4327 78.2922 16.6751 77.4859 16.689C76.5468 16.689 76.2158 16.4327 76.2158 16.4327L75.223 12.2987C75.1449 11.9887 75.0902 11.6529 75.0785 11.5844L74.9184 12.2987L73.9266 16.4327C73.9266 16.4327 73.583 16.689 72.7092 16.689C71.8355 16.689 71.4802 16.4327 71.4802 16.4327Z" fill="white"/>
  <path d="M54.3485 19.2195L55.4331 21.1579C55.804 21.8176 56.0022 22.5587 56.0285 22.6521C56.0559 22.5587 56.2404 21.8315 56.624 21.1579L57.735 19.2195C57.735 19.2195 58.0659 18.9771 58.8723 18.9771C59.786 18.9771 60.1697 19.2861 60.1697 19.2861L57.2449 24.4295V28.1453C57.2449 28.1453 56.9013 28.4026 56.0276 28.4026C55.1539 28.4026 54.8239 28.1453 54.8239 28.1453V24.3898L51.8991 19.2871C51.8991 19.2871 52.2965 18.9781 53.2082 18.9781C53.9892 18.9781 54.3465 19.2205 54.3465 19.2205L54.3485 19.2195Z" fill="white"/>
  <path d="M64.6017 28.497C61.4788 28.497 60.117 26.6381 60.117 23.7033C60.117 20.7684 61.4798 18.8827 64.6017 18.8827C67.7237 18.8827 69.0865 20.7674 69.0865 23.7033C69.0865 26.6391 67.711 28.497 64.6017 28.497ZM64.6017 26.6778C65.9235 26.6778 66.6391 25.4667 66.6391 23.7033C66.6391 21.9398 65.9235 20.7138 64.6017 20.7138C63.2799 20.7138 62.5653 21.9398 62.5653 23.7033C62.5653 25.4667 63.2789 26.6778 64.6017 26.6778Z" fill="white"/>
  <path d="M72.844 28.1463C72.844 28.1463 72.4867 28.4036 71.6129 28.4036C70.7392 28.4036 70.4083 28.1463 70.4083 28.1463V19.3546C70.4083 19.3546 71.4011 18.8837 73.2266 18.8837C75.9913 18.8837 77.275 19.9607 77.275 21.8454C77.275 23.7301 75.8722 24.4563 75.7004 24.4712L77.8432 28.0936C77.5796 28.2675 76.8523 28.4026 76.3623 28.4026C75.7267 28.4026 75.225 28.1741 75.225 28.1741L73.6113 25.3068C73.5175 25.1041 73.3858 24.9561 73.1612 24.9561H72.844V28.1463ZM73.5322 20.7148C73.1349 20.7148 72.844 20.7952 72.844 20.7952V23.138H73.5049C74.4694 23.138 74.8413 22.4514 74.8413 21.9269C74.8413 21.2403 74.3786 20.7148 73.5322 20.7148Z" fill="white"/>
  <path d="M87.211 28.0787C87.211 28.0787 86.5901 28.4026 85.5836 28.4026C84.7236 28.4026 84.3663 28.1741 84.3663 28.1741L81.2317 23.8384V28.1463C81.2317 28.1463 80.9007 28.4036 80.027 28.4036C79.1533 28.4036 78.797 28.1463 78.797 28.1463V19.2344C78.797 19.2344 79.1533 18.9781 80.027 18.9781C80.9007 18.9781 81.2317 19.2344 81.2317 19.2344V23.4221L84.2618 19.2205C84.2618 19.2205 84.6182 18.9781 85.4782 18.9781C86.4701 18.9781 86.8684 19.3139 86.8684 19.3139L83.9045 23.4221L87.212 28.0797L87.211 28.0787Z" fill="white"/>
  <path d="M58.9806 31.3374C59.1515 32.1988 58.7014 32.8853 58.1987 33.0602C57.7096 32.7244 56.9296 32.4273 56.1096 32.4273C55.2895 32.4273 54.8122 32.7502 54.8122 33.2082C54.8122 33.6394 55.1958 33.7874 56.214 34.1252L57.4841 34.5415C58.8479 34.9985 59.6933 35.7 59.6933 37.1803C59.6933 38.8911 58.5823 40.2105 55.8831 40.2105C53.9912 40.2105 52.8256 39.5637 52.4029 39.1335C52.2711 38.5007 52.6137 37.7059 53.1057 37.4505C53.5284 37.7744 54.7848 38.3934 56.0676 38.3934C56.8359 38.3934 57.2596 38.1112 57.2596 37.5986C57.2596 37.2359 57.034 37.0064 56.5049 36.8306L54.3758 36.1719C53.2365 35.8073 52.3775 34.9737 52.3775 33.6126C52.3775 31.6732 53.6729 30.5973 56.0676 30.5973C57.5895 30.5973 58.4779 31.0145 58.9806 31.3374Z" fill="white"/>
  <path d="M60.3542 32.5227C60.3542 32.5227 60.1023 32.2534 60.1023 31.6067C60.1023 30.9599 60.3542 30.6906 60.3542 30.6906H67.5382C67.5382 30.6906 67.7901 30.9738 67.7901 31.6067C67.7901 32.2395 67.5382 32.5227 67.5382 32.5227H65.1562V39.8608C65.1562 39.8608 64.8136 40.1161 63.9525 40.1161C63.0915 40.1161 62.7088 39.8608 62.7088 39.8608V32.5227H60.3542Z" fill="white"/>
  <path d="M72.7502 30.9341L76.3232 39.8201C76.3232 39.8201 75.9659 40.1171 75.0658 40.1171C74.2321 40.1171 73.9032 39.8747 73.9032 39.8747L73.254 38.3258H69.8538L69.2446 39.8747C69.2446 39.8747 68.901 40.1171 68.081 40.1171C67.1819 40.1171 66.7972 39.8201 66.7972 39.8201L70.3702 30.9341C70.3702 30.9341 70.7002 30.6916 71.5592 30.6916C72.4183 30.6916 72.7502 30.9341 72.7502 30.9341ZM70.5674 36.5216H72.5394L71.8775 34.9051C71.7457 34.5822 71.5729 33.9226 71.5583 33.855C71.5329 33.9226 71.3337 34.5822 71.2156 34.9051L70.5674 36.5216Z" fill="white"/>
  <path d="M75.5949 32.5227C75.5949 32.5227 75.3431 32.2534 75.3431 31.6067C75.3431 30.9599 75.5949 30.6906 75.5949 30.6906H82.779C82.779 30.6906 83.0298 30.9738 83.0298 31.6067C83.0298 32.2395 82.779 32.5227 82.779 32.5227H80.397V39.8608C80.397 39.8608 80.0543 40.1161 79.1933 40.1161C78.3323 40.1161 77.9496 39.8608 77.9496 39.8608V32.5227H75.5949Z" fill="white"/>
  <path d="M88.9047 36.0228H86.5891V38.299H89.9356C89.9356 38.299 90.1875 38.5821 90.1875 39.2001C90.1875 39.8181 89.9356 40.1161 89.9356 40.1161H84.1408V30.6897H89.6711C89.6711 30.6897 89.9356 30.9728 89.9356 31.6057C89.9356 32.2385 89.6711 32.5217 89.6711 32.5217H86.5882V34.1908H88.9038C88.9038 34.1908 89.1547 34.4879 89.1547 35.1078C89.1547 35.7278 88.9038 36.0219 88.9038 36.0219L88.9047 36.0228Z" fill="white"/>
  <path d="M51.7107 54.9999C51.577 54.9999 51.4335 54.974 51.2939 54.8965C51.085 54.7803 50.9395 54.5876 50.8858 54.3551C50.8233 54.0868 50.8936 53.7868 51.082 53.5116L51.1426 53.4202C51.2041 53.3268 51.2685 53.2354 51.3407 53.1519C51.4218 53.0595 51.5047 52.995 51.5741 52.9493C51.5243 52.6691 51.5418 52.4267 51.5682 52.2061C51.5877 52.0233 51.6346 51.8683 51.6726 51.7451C51.6892 51.6925 51.7058 51.6388 51.7185 51.5812C51.8201 51.145 51.8855 50.7397 51.9206 50.3453C51.9528 49.9916 51.947 49.9846 51.8864 49.9061C51.7 49.6707 51.3847 49.5018 51.0498 49.3229C50.8878 49.2365 50.7286 49.1491 50.5754 49.0557C49.607 48.4536 48.6376 47.8505 47.6701 47.2465L47.3294 47.0339C47.2513 46.9862 47.1147 46.9156 46.9516 46.8282C45.8817 46.2659 45.172 45.8526 45.0539 45.2595C45.0363 45.173 44.9465 44.9644 44.884 44.864C44.8411 44.8611 44.7307 44.8521 44.6546 44.8471C44.3032 44.8183 43.7711 44.7726 43.3484 44.3196C43.2635 44.2272 43.1786 44.1408 43.1005 44.0583C42.5098 43.4443 42.0003 42.9148 41.9329 41.5993C41.9241 41.4275 41.9251 41.2506 41.928 41.0728C41.9339 40.5283 41.927 40.1836 41.7103 39.962C41.6078 39.8567 41.435 39.7862 41.2349 39.7037C40.9889 39.6034 40.7097 39.4881 40.45 39.2686C40.37 39.2 40.2792 39.1007 40.1776 38.9854C40.0712 38.8602 39.9082 38.6724 39.7969 38.6337C38.974 38.3436 37.986 38.3178 36.96 38.3178L3.07245 38.2909C2.85964 38.2909 2.66927 38.3138 2.48477 38.3347C2.07378 38.3823 1.60812 38.437 1.2313 38.0962C0.866192 37.7664 0.815429 37.2607 0.814452 36.8076L0.8125 34.3993C0.8125 34.2722 0.847644 34.147 0.913051 34.0387C1.22544 33.529 1.83265 33.2558 2.3686 33.0144C2.56872 32.924 2.77666 32.8316 2.88795 32.7571C3.17593 32.5623 3.43561 32.302 3.7109 32.0248C3.91688 31.8182 4.13068 31.6046 4.36887 31.4059C4.69786 31.1317 5.07078 30.931 5.43296 30.7372C5.74535 30.5703 6.03821 30.4124 6.24127 30.2395C6.38575 30.1173 6.49216 29.9146 6.61906 29.6792C6.75476 29.4238 6.90998 29.1337 7.15208 28.8804C7.41273 28.6081 7.7427 28.4194 8.03263 28.2535C8.69744 27.871 8.68182 27.8322 8.57736 27.5769C8.52855 27.4577 8.48072 27.3553 8.43972 27.2639C8.24447 26.8357 8.07754 26.4681 8.19078 25.7051C8.2025 25.6306 8.21616 25.5521 8.22983 25.4706C8.25619 25.3325 8.30305 25.0772 8.27571 25.0037C8.27571 25.0037 8.26204 24.9927 8.23471 24.9778C8.21128 24.9659 8.12928 24.9669 8.06875 24.9679C7.87448 24.9659 7.51914 24.9768 7.2497 24.6689C6.98124 24.3629 6.99686 23.9555 7.03982 23.6356C7.08179 23.3127 7.06032 23.1051 7.03982 22.9223C6.95684 22.1453 7.21358 21.7817 8.10097 21.424C10.7524 20.351 12.901 19.9884 14.8613 20.2805C14.9775 20.2974 15.1356 20.2656 15.3182 20.2269C15.5944 20.1702 15.9351 20.1017 16.312 20.1752L18.3952 20.5766C19.2475 20.7415 19.6653 20.9054 20.3047 21.4995C20.6327 21.8046 20.7655 21.7718 21.3327 21.5661C21.6168 21.4638 21.9399 21.3485 22.3323 21.2949C22.9727 21.2084 23.5731 21.2661 24.153 21.3227C24.4136 21.3475 24.6762 21.3734 24.9408 21.3843C25.2356 21.3952 25.6085 21.2561 25.9717 21.121C26.1318 21.0614 26.2889 21.0028 26.4412 20.9541C26.78 20.8468 27.0973 20.7991 27.4038 20.7514C27.5551 20.7266 27.7064 20.7037 27.8607 20.6729C27.8714 20.6531 27.8821 20.6332 27.8939 20.6113C27.9417 20.5249 27.9944 20.4345 28.0598 20.3411C28.3419 19.9497 28.7471 19.7003 29.0722 19.4966L29.2078 19.4122C29.5564 19.1916 29.8629 18.9879 30.105 18.7386C30.5423 18.2796 31.1232 18.3114 31.5108 18.3312C31.6455 18.3392 31.8495 18.3481 31.91 18.3223C32.1678 18.207 31.9413 17.3993 31.8065 16.9165C31.7119 16.5777 31.6299 16.2846 31.6133 16.0183C31.5664 15.2642 31.9764 14.7317 32.3064 14.3045C32.5651 13.9687 32.7213 13.7481 32.7164 13.5355C32.7164 13.4948 32.7027 13.4382 32.6851 13.3845C32.4587 13.4948 32.0955 13.6369 31.6796 13.4421C31.0129 13.1302 30.6468 12.0264 30.8508 11.3985C31.0197 10.8779 31.54 10.5421 31.9198 10.2957L32.0565 10.2053C32.3806 9.98471 32.7242 9.79792 33.0542 9.6181C33.5159 9.36873 33.9513 9.13227 34.2949 8.82726C34.4404 8.69711 34.5761 8.56994 34.7089 8.44376C35.0076 8.1626 35.3161 7.8715 35.6792 7.61319C35.7056 7.5188 35.728 7.34096 35.7437 7.22571C35.7729 7.00714 35.8022 6.78062 35.8803 6.5849C36.2513 5.64304 37.1592 4.90884 37.9597 4.25908C38.2252 4.04448 38.4771 3.84081 38.6743 3.65602C38.7992 3.53878 38.9222 3.42055 39.0452 3.30332C39.6388 2.73701 40.2509 2.15084 40.9967 1.68289C41.601 1.30536 42.3898 0.833439 43.1249 0.552274C44.0972 0.1807 44.5579 0.208518 45.4766 0.262168L45.6474 0.27111C47.3607 0.371455 49.1384 0.32476 50.8575 0.281045C51.7205 0.258194 52.5796 0.235343 53.4347 0.230376C53.6651 0.230376 54.0156 0.185667 54.3836 0.138972C55.6078 -0.0140291 56.994 -0.188888 57.7818 0.503592C58.1118 0.792705 58.2924 1.19806 58.3031 1.67594C58.311 2.05248 58.1567 2.33464 58.0435 2.54129C58.0064 2.60686 57.9527 2.7082 57.9458 2.74297C57.9488 2.73205 57.9849 2.78768 58.0103 2.82742C58.1362 3.01718 58.3686 3.37088 58.2748 3.89843C58.2397 4.10111 58.1811 4.3167 58.1216 4.53528C58.0464 4.81147 57.9693 5.09761 57.9624 5.31419C57.9498 5.69073 57.6335 5.99376 57.2703 5.97289C56.9013 5.95998 56.6104 5.64603 56.6231 5.26849C56.6367 4.89195 56.7392 4.50944 56.831 4.17264C56.8788 3.9948 56.9276 3.82094 56.9569 3.65502C56.9481 3.65502 56.9218 3.62323 56.8993 3.58746C56.791 3.42254 56.6065 3.14535 56.6065 2.73701C56.6065 2.36345 56.7607 2.08328 56.873 1.87862C56.9072 1.81702 56.9589 1.72462 56.9657 1.69084C56.9608 1.58354 56.9267 1.55274 56.9072 1.53685C56.5694 1.23979 55.2544 1.40372 54.5496 1.49313C54.1386 1.5438 53.752 1.59348 53.4435 1.59547C52.5971 1.60043 51.7439 1.62229 50.8907 1.64315C49.1442 1.68886 47.3382 1.73654 45.5722 1.63421L45.3985 1.62328C44.5345 1.57162 44.3022 1.55871 43.5964 1.82894C42.9618 2.07235 42.2101 2.5244 41.7006 2.84431C41.0699 3.23973 40.533 3.75338 39.9648 4.29683C39.8379 4.41804 39.712 4.53925 39.5831 4.65947C39.3479 4.87804 39.0794 5.09661 38.7953 5.32611C38.1237 5.87056 37.3642 6.48555 37.1231 7.09457C37.1065 7.14425 37.085 7.30221 37.0713 7.40753C37.0147 7.84666 36.9424 8.3931 36.5041 8.69016C36.1927 8.90277 35.9145 9.16704 35.6187 9.44523C35.4771 9.57935 35.3317 9.71546 35.1774 9.85257C34.7186 10.2629 34.1924 10.548 33.6838 10.8222C33.3675 10.9931 33.0698 11.1541 32.8033 11.3369C32.7554 11.3707 32.6978 11.4064 32.6373 11.4462C32.5114 11.5276 32.2332 11.7065 32.1346 11.8217C32.1424 11.8992 32.1726 12.0115 32.2117 12.1009C32.3757 12.0214 32.6041 11.924 32.8804 11.9459C33.6633 12.0135 34.0401 12.8937 34.0558 13.4988C34.0743 14.2191 33.677 14.7337 33.3587 15.145C33.0971 15.4868 32.9351 15.7074 32.9487 15.9319C32.9565 16.0511 33.0288 16.3114 33.0932 16.5419C33.3314 17.3933 33.7746 18.978 32.4479 19.5701C32.0965 19.7281 31.7314 19.7082 31.4375 19.6933C31.3126 19.6864 31.1046 19.6764 31.047 19.7023C30.7171 20.051 30.3227 20.3113 29.9166 20.5706L29.7692 20.663C29.5212 20.816 29.2654 20.976 29.1405 21.1488C29.1083 21.1935 29.0819 21.2412 29.0585 21.2859C28.9345 21.5085 28.7256 21.884 28.174 21.9993C27.9827 22.04 27.7943 22.0708 27.6059 22.0996C27.3364 22.1414 27.0807 22.1811 26.8386 22.2566C26.7087 22.2993 26.5711 22.35 26.4334 22.4017C25.9697 22.5745 25.4435 22.7732 24.8871 22.7474C24.5981 22.7355 24.3131 22.7087 24.027 22.6808C23.4989 22.6282 22.9981 22.5805 22.511 22.6481C22.2572 22.6828 22.0258 22.7653 21.7817 22.8537C21.1716 23.0733 20.3369 23.3733 19.4046 22.508C18.9927 22.1265 18.8267 22.049 18.1473 21.9178L16.065 21.5164C15.942 21.4936 15.775 21.5264 15.5818 21.5651C15.3289 21.6168 15.0136 21.6784 14.6719 21.6297C12.9508 21.3724 11.0218 21.7112 8.59689 22.6928C8.49829 22.7325 8.42703 22.7643 8.37431 22.7891C8.39579 22.9779 8.42312 23.2491 8.39091 23.6217C8.53343 23.6416 8.69353 23.6843 8.86047 23.7737C9.81228 24.2834 9.63461 25.256 9.5487 25.724C9.53601 25.7876 9.52528 25.8511 9.51551 25.9127C9.4628 26.2694 9.49501 26.3429 9.65511 26.6917C9.70392 26.798 9.75664 26.9162 9.81326 27.0543C10.3941 28.4681 9.28415 29.1039 8.68865 29.4447C8.46705 29.5719 8.23764 29.701 8.11268 29.8331C7.99944 29.9524 7.89987 30.1372 7.79541 30.3329C7.62945 30.6448 7.44104 30.9975 7.10522 31.2847C6.79088 31.5529 6.41894 31.7536 6.05871 31.9454C5.74144 32.1153 5.44077 32.2762 5.21623 32.464C5.02782 32.6219 4.84527 32.8048 4.65295 32.9985C4.34252 33.3085 4.02524 33.6294 3.62499 33.8976C3.41901 34.0347 3.17203 34.147 2.9104 34.2652C2.69661 34.3606 2.33443 34.5225 2.14992 34.6626L2.15383 36.8096C2.15383 36.8881 2.15578 36.9527 2.15871 37.0023C2.21533 36.9974 2.27586 36.9904 2.32662 36.9835C2.5287 36.9606 2.77959 36.9308 3.06952 36.9308L36.9581 36.9566C38.0573 36.9566 39.2141 36.9884 40.2304 37.3471C40.6755 37.5021 40.9801 37.8538 41.1812 38.0853C41.2281 38.1399 41.2681 38.1896 41.3052 38.2234C41.4018 38.3048 41.5551 38.3674 41.7328 38.441C42.0129 38.5562 42.3615 38.7003 42.6572 39.0043C43.2811 39.6411 43.2713 40.4469 43.2645 41.0927C43.2606 41.2417 43.2606 41.3897 43.2664 41.5328C43.3084 42.3326 43.5261 42.5581 44.0532 43.1055C44.1372 43.1929 44.2251 43.2853 44.3188 43.3847C44.3842 43.4542 44.5287 43.4701 44.761 43.491C45.0412 43.5138 45.3897 43.5417 45.6953 43.7751C46.0291 44.0275 46.2546 44.5888 46.3376 44.8809C46.5455 45.0846 47.2777 45.4711 47.5647 45.6211C47.7639 45.7264 47.9298 45.8158 48.0265 45.8754L48.3672 46.088C49.3346 46.6891 50.3011 47.2922 51.2705 47.8943C51.3993 47.9727 51.533 48.0463 51.6707 48.1188C52.0924 48.3443 52.5698 48.6006 52.9291 49.0567C53.3215 49.5544 53.2942 50.0045 53.259 50.4029C53.3156 50.2936 53.3781 50.1893 53.4513 50.0879C53.5841 49.8982 53.7393 49.7541 53.877 49.626C54.0136 49.4998 54.1073 49.4104 54.1396 49.3388C54.1132 49.2772 54.0527 49.1739 54.0117 49.1034C53.8487 48.8232 53.6271 48.4387 53.7315 47.9857C53.7725 47.8108 53.8789 47.6588 54.0283 47.5634C54.0849 47.5276 54.205 47.4591 54.3631 47.3717C54.5818 47.2495 55.1373 46.9405 55.475 46.71C54.9723 45.5913 55.1392 44.2163 55.2886 42.9843C55.3345 42.6038 55.3784 42.2451 55.3989 41.9222C55.4204 41.5467 55.7337 41.2606 56.1076 41.2834C56.4776 41.3063 56.7588 41.6301 56.7353 42.0057C56.7148 42.3693 56.667 42.7498 56.6182 43.1522C56.4776 44.3166 56.3165 45.637 56.833 46.3911C56.954 46.5669 56.994 46.7895 56.9452 47.0021C56.8417 47.4502 56.3898 47.7879 55.1958 48.4606C55.352 48.7308 55.5395 49.0904 55.4731 49.5167C55.4623 49.5812 55.4487 49.6428 55.4321 49.7015C55.766 49.5793 56.1154 49.464 56.4845 49.3577C57.8775 48.9543 59.3409 48.7745 61.225 48.7745C62.0587 48.7745 62.8006 48.5053 63.5874 48.2211C64.2103 47.9946 64.8546 47.7621 65.576 47.6508C66.1852 47.5555 66.5005 47.7562 66.7728 47.9688C66.8636 48.0403 66.93 48.09 67.0442 48.1357C67.3625 48.2619 67.7325 48.2211 68.1601 48.1754C68.5925 48.1277 69.0836 48.0731 69.5844 48.2042C69.8821 48.2837 70.09 48.5579 70.0861 48.8709C70.0744 50.0571 68.5076 50.5459 67.7549 50.7814L67.0384 51.0099C66.4985 51.1848 65.9567 51.3586 65.41 51.5176C65.1631 51.5881 64.918 51.6587 64.672 51.7223C64.3889 51.7948 64.099 51.9597 63.7944 52.1316C63.481 52.3094 63.1579 52.4922 62.786 52.6174C62.1426 52.83 61.4837 52.9413 60.6471 52.9761C60.4069 52.987 60.1746 53.0943 59.9295 53.2056C59.5674 53.3735 59.1154 53.5801 58.6107 53.4132C58.3949 53.3864 57.5534 53.6775 57.1502 53.8196C56.832 53.9289 56.5577 54.0242 56.3419 54.0759C55.598 54.2528 54.8415 54.3918 54.1103 54.527L53.5968 54.6223C53.1516 54.7058 52.7035 54.7922 52.2613 54.8926L52.2076 54.9085C52.0797 54.9482 51.9021 55.0038 51.7078 55.0038L51.7107 54.9999ZM53.0735 51.6746C53.0569 51.7471 53.0403 51.8196 53.0237 51.8941C53.0032 51.9806 52.9788 52.064 52.9544 52.1455C52.9281 52.2359 52.9066 52.3055 52.8988 52.3651C52.8793 52.5379 52.8773 52.6313 52.8978 52.7247C52.9495 52.9791 52.9388 53.1907 52.8949 53.3645C53.0482 53.3347 53.2024 53.3049 53.3566 53.2751L53.875 53.1808C54.5896 53.0486 55.3296 52.9125 56.0412 52.7436C56.1906 52.7078 56.4483 52.6194 56.7217 52.525C57.7721 52.1604 58.4994 51.9359 59.0295 52.1127C59.0646 52.1058 59.2559 52.0173 59.3828 51.9597C59.7001 51.8137 60.0945 51.6328 60.5924 51.611C61.3021 51.5812 61.8498 51.4908 62.372 51.3169C62.622 51.2345 62.8748 51.0914 63.1442 50.9374C63.5123 50.7298 63.892 50.5142 64.3469 50.3969C64.5793 50.3373 64.8136 50.2707 65.0459 50.2042C65.5789 50.0482 66.11 49.8773 66.6362 49.7064L67.1253 49.5514C66.9388 49.5246 66.7504 49.4779 66.56 49.4014C66.2672 49.2862 66.0836 49.1411 65.9616 49.0457C65.9313 49.0229 65.906 48.999 65.8757 48.9812C65.8737 48.9851 65.8405 48.9851 65.7781 48.9941C65.1845 49.0855 64.6281 49.2862 64.0394 49.4998C63.1794 49.8107 62.293 50.1326 61.2279 50.1326C59.4717 50.1326 58.1235 50.2966 56.8535 50.6642C55.7142 50.992 54.7868 51.3984 54.0166 51.9031C53.7901 52.0521 53.5001 52.0481 53.2776 51.8951C53.1917 51.8365 53.1214 51.76 53.0735 51.6716V51.6746Z" fill="white"/>
  <path d="M67.6348 51.8019C67.6348 51.8019 67.6173 51.782 67.6173 51.7303C67.6173 51.6787 67.6348 51.6588 67.6348 51.6588H68.5564C68.5564 51.6588 68.5749 51.6806 68.5749 51.7303C68.5749 51.78 68.5564 51.8019 68.5564 51.8019H68.1932V52.9205C68.1932 52.9205 68.1659 52.9404 68.0976 52.9404C68.0292 52.9404 67.998 52.9205 67.998 52.9205V51.8019H67.6348Z" fill="white"/>
  <path d="M69.4282 52.8659C69.4135 52.8748 69.3891 52.8858 69.3471 52.8858C69.3178 52.8858 69.2837 52.8798 69.27 52.8659L68.9889 52.1476C68.9723 52.1088 68.9459 52.0323 68.944 52.0214C68.944 52.0264 68.9371 52.1277 68.9332 52.1565L68.8815 52.9205C68.8815 52.9205 68.8561 52.9404 68.7858 52.9404C68.7155 52.9404 68.6862 52.9205 68.6862 52.9205L68.7839 51.6787C68.7839 51.6787 68.8112 51.6588 68.8776 51.6588C68.9518 51.6588 68.9781 51.6787 68.9781 51.6787L69.3042 52.5162L69.3471 52.6533C69.3481 52.6473 69.3774 52.5559 69.392 52.5162L69.7181 51.6787C69.7181 51.6787 69.7464 51.6588 69.8206 51.6588C69.886 51.6588 69.9124 51.6787 69.9124 51.6787L70.01 52.9205C70.01 52.9205 69.9807 52.9404 69.9104 52.9404C69.8401 52.9404 69.8167 52.9205 69.8167 52.9205L69.763 52.1546L69.7523 52.0194C69.7523 52.0194 69.722 52.1148 69.7093 52.1456L69.4282 52.8659Z" fill="white"/>
</svg>`, Mb = '@charset "UTF-8";:host{display:block;--_nys-unavfooter-color: var( --nys-color-link-reverse-neutral, var(--nys-color-white, #ffffff) );--_nys-unavfooter-background-color: var(--nys-color-surface-reverse, #1b1b1b);--_nys-unavfooter-gap: var(--nys-space-200, 16px);--_nys-unavfooter-padding: var(--nys-space-250, 20px);--_nys-unavfooter-padding--gutter: var(--nys-gutter-sm, 20px);--_nys-unavfooter-font-size: var( --nys-font-size-body-md, var(--nys-font-size-md, 16px) );--_nys-unavfooter-font-weight: var(--nys-font-weight-semibold, 600);--_nys-unavfooter-max-width--content: var( --nys-max-width--content, var(--nys-unavfooter-max-width--content, 1280px) );--_nys-unavfooter-row-gap: var(--nys-space-250, 20px);--_nys-unavfooter-column-gap: var(--nys-space-600, 48px);--_nys-unavfooter-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-unavfooter-letter-spacing: var( --nys-font-letterspacing-ui-md, var(--nys-font-letterspacing-400, .044px) );--_nys-unavfooter-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-unavfooter-text-decoration-thickness: var(--nys-size-2px, 2px);box-sizing:border-box}:host([hidden]){display:none}*,*:before,*:after{box-sizing:inherit}ul{list-style-type:none;padding:0;margin:0}li{margin:0;padding:0}a{color:var(--_nys-unavfooter-color);text-decoration:none;font-family:var(--_nys-unavfooter-font-family);font-size:var(--_nys-unavfooter-font-size);font-style:normal;font-weight:var(--_nys-unavfooter-font-weight);line-height:var(--_nys-unavfooter-line-height);letter-spacing:var(--_nys-unavfooter-letter-spacing);text-decoration-style:solid;text-decoration-skip-ink:auto;text-decoration-thickness:7%;text-underline-offset:auto;text-underline-position:from-font}a:hover{text-decoration-line:underline}a:active{text-decoration-thickness:var(--_nys-unavfooter-text-decoration-thickness)}.nys-unavfooter{background-color:var(--_nys-unavfooter-background-color);width:100%;padding:var(--_nys-unavfooter-padding) var(--_nys-unavfooter-padding--gutter)}.nys-unavfooter__cta{display:flex;margin-left:auto;align-items:center;justify-content:flex-end;box-sizing:border-box;gap:var(--nys-space-200, 16px);color:var(--nys-color-ink-reverse, #ffffff);margin-inline-start:var(--nys-space-200, 16px);flex-direction:column;--nys-button-background-color: var(--nys-color-ink-reverse, #ffffff);--nys-button-background-color--hover: var(--nys-color-accent, #face00);--nys-button-background-color--active: var(--nys-color-accent, #face00);--nys-button-color: var(--nys-color-ink, #1b1b1b);--nys-button-color--hover: var(--nys-color-ink, #1b1b1b);--nys-button-color--active: var(--nys-color-ink, #1b1b1b)}@media(min-width:768px){.nys-unavfooter__cta{flex-direction:row}}.nys-unavfooter__cta-text{margin:0;font-weight:var(--nys-font-weight-regular, 400)}.nys-unavfooter__main-container{display:flex;max-width:var(--_nys-unavfooter-max-width--content);margin:auto;flex-direction:column;gap:var(--nys-space-400, 32px)}@media(min-width:1023px){.nys-unavfooter__main-container{flex-direction:row;justify-content:space-between}}.nys-unavfooter__container_menu{display:flex;flex-direction:column;justify-content:space-between;align-items:center;width:100%;max-width:var(--_nys-unavfooter-max-width--content);gap:var(--_nys-unavfooter-gap)}.nys-unavfooter__logo a{display:flex;align-items:center;line-height:0}.nys-unavfooter__content{display:flex;align-items:center}.nys-unavfooter__content ul{display:flex;justify-content:center;gap:var(--_nys-unavfooter-row-gap) var(--_nys-unavfooter-column-gap);flex-wrap:wrap}@media(min-width:768px){.nys-unavfooter__container_menu{flex-direction:row;justify-content:center}.nys-unavfooter__content ul{justify-content:flex-start}:host{--_nys-unavfooter-padding--gutter: var(--nys-gutter-lg, 32px);--_nys-unavfooter-column-gap: var(--nys-space-600, 48px);--_nys-unavfooter-gap-spacing: var(--nys-space-800, 64px)}}@media(min-width:1280px){:host{--_nys-unavfooter-padding--gutter: var(--nys-gutter-xl, 64px)}}';
var Ib = Object.defineProperty, ud = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Ib(e, t, o), o;
};
const bc = "New York State", Ob = "https://alerts-cta.static-assets.ny.gov/cta.json", Rb = "https://alerts-cta-dev.static-assets.ny.gov/cta.json", Bb = "https://alerts-cta-stage.static-assets.ny.gov/cta.json", Pb = "data-environment", Fb = () => {
  const s = document.body?.getAttribute(Pb)?.trim().toLowerCase();
  return s === "dev" ? Rb : s === "stage" ? Bb : Ob;
}, Nb = (s) => s?.trim().toLowerCase() === "on", vc = "nys-unavfooter__cta-button", Xa = class Xa extends I {
  constructor() {
    super(...arguments), this.landmarkLabel = bc, this._cta = null, this._ctaRequest = null;
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback(), this._loadCta();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._ctaRequest?.abort(), this._ctaRequest = null;
  }
  updated(e) {
    super.updated(e), this._syncCtaButtonAria();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _getNysLogo() {
    const n = new DOMParser().parseFromString(zb, "image/svg+xml").documentElement;
    return n.setAttribute("aria-hidden", "true"), n.setAttribute("focusable", "false"), n;
  }
  /**
   * The contentinfo's accessible name. A blank override would put the page back
   * where #1795 found it — two unnamed contentinfo landmarks — so it falls back
   * to the default.
   */
  get _landmarkLabel() {
    return this.landmarkLabel?.trim() || bc;
  }
  /**
   * Statewide CTA
   * --------------------------------------------------------------------------
   * Content comes from the CTA feed, never from the consuming page, so the same
   * call to action renders identically everywhere it is shown. A missing,
   * malformed, or unreachable feed leaves the footer untouched — a CTA failing
   * to load must never take a site's navigation down with it.
   */
  async _loadCta() {
    if (typeof fetch != "function") return;
    this._ctaRequest?.abort();
    const e = new AbortController();
    this._ctaRequest = e;
    const t = await this._readCtaFeed(e, Fb());
    !t?.cta || !Nb(t.cta.status) || (this._cta = t.cta);
  }
  /** Fetches the CTA feed. Resolves to null on any failure. */
  async _readCtaFeed(e, t) {
    try {
      const n = await fetch(t, {
        signal: e.signal,
        credentials: "omit",
        // A CTA that is switched off must go away everywhere on the next page
        // load, so never read (or write) the HTTP cache for this
        cache: "no-store"
      });
      if (!n.ok)
        throw new Error(`Responded with ${n.status}`);
      const o = await n.json();
      return e.signal.aborted ? null : o;
    } catch {
      return null;
    }
  }
  /**
   * `nys-button` has no `ariaLabel` prop, and the host itself carries no role
   * (ARIA placed there never reaches the real control) — so a `textAria` that
   * differs from the button's visible `buttonText` has to be written directly
   * onto the real inner `<button>`/`<a>` once nys-button renders, the same way
   * `nys-unavheader` syncs ARIA onto its own buttons.
   */
  async _syncCtaButtonAria() {
    const e = this._cta?.textAria?.trim();
    if (!e) return;
    const t = this.shadowRoot?.getElementById(vc);
    if (!t) return;
    await t.updateComplete, (t.shadowRoot?.querySelector(".nys-button") ?? t).setAttribute("aria-label", e);
  }
  _renderCta() {
    if (!this._cta) return W;
    const { buttonText: e, description: t, link: n } = this._cta;
    return y`
      <div class="nys-unavfooter__cta">
        ${e?.trim() ? y`<nys-button
              id="${vc}"
              class="nys-unavfooter__cta-button"
              label="${e}"
              href="${_(n || void 0)}"
            ></nys-button>` : W}
        ${t ? y`<p class="nys-unavfooter__cta-text">${t}</p>` : W}
      </div>
    `;
  }
  render() {
    return y`
      <footer class="nys-unavfooter" aria-label=${this._landmarkLabel}>
        <div class="nys-unavfooter__main-container">
          <div class="nys-unavfooter__container_menu">
            <div class="nys-unavfooter__logo">
              <a
                href="https://www.ny.gov"
                target="_blank"
                rel="noopener noreferrer"
                id="nys-unavheader__logolink"
                aria-label="New York State home page (opens in a new tab)"
                >${this._getNysLogo()}</a
              >
            </div>
            <nav class="nys-unavfooter__content" aria-label="New York State">
              <ul>
                <li>
                  <a href="https://www.ny.gov/state-agencies">State Agencies</a>
                </li>
                <li>
                  <a href="https://www.ny.gov/mobileapps">Mobile Apps</a>
                </li>
                <li><a href="https://www.ny.gov/counties">Counties</a></li>
                <li>
                  <a href="https://www.ny.gov/services-and-benefits"
                    >Services & Benefits</a
                  >
                </li>
                <li>
                  <a href="https://www.ny.gov/visit-and-explore"
                    >Explore New York</a
                  >
                </li>
              </ul>
            </nav>
          </div>
          ${this._renderCta()}
        </div>
      </footer>
    `;
  }
};
Xa.styles = E(Mb);
let Vs = Xa;
ud([
  l({ type: String })
], Vs.prototype, "landmarkLabel");
ud([
  C()
], Vs.prototype, "_cta");
customElements.get("nys-unavfooter") || customElements.define("nys-unavfooter", Vs);
const hd = ':host{--_nys-verticalnav-color: var(--nys-color-text, #1b1b1b);--_nys-verticalnav-color--accordion: var(--nys-color-text-weak, #4a4d4f);--_nys-verticalnav-background-color: var(--nys-color-surface, #ffffff);--_nys-verticalnav-border-color: var(--nys-color-neutral-50, #bec0c1);--_nys-verticalnav-font-size: var(--nys-font-size-ui-md, 16px);--_nys-verticalnav-font-size--header: var(--nys-font-size-ui-lg, 18px);--_nys-verticalnav-font-weight--header: var(--nys-font-weight-bold, 700);--_nys-verticalnav-font-weight--header-accordion: var( --nys-font-weight-semibold, 600 );--_nys-verticalnav-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-verticalnav-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-verticalnav-trigger--hover: var(--nys-color-neutral-10, #f6f6f6);--_nys-verticalnav-trigger--active: var(--nys-color-neutral-50, #ededed);--_nys-verticalnav-trigger--disabled: var(--nys-color-text-disabled, #bec0c1);--_nys-verticalnav-trigger--focus: var(--nys-color-focus, #004dd1);--_nys-verticalnav-trigger--current: var(--nys-color-theme-faint, #f7fafd);--_nys-verticalnav-trigger--current--hover: var( --nys-color-theme-weaker, #eff6fb );--_nys-verticalnav-trigger--current--active: var( --nys-color-theme-weak, #cddde9 );display:flex;flex-direction:column;height:100%}nys-accordion{--nys-accordionitem-padding: var(--nys-space-100, 8px) var(--nys-space-150, 12px);--nys-accordion-content-max-width: 100%}.nys-verticalnav{display:flex;flex-direction:column;background-color:var(--_nys-verticalnav-background-color);font-family:var(--_nys-verticalnav-font-family);font-size:var(--_nys-verticalnav-font-size);font-weight:var(--_nys-verticalnav-font-weight);line-height:var(--_nys-verticalnav-line-height);padding:0;width:auto;flex:1 1 auto;box-sizing:border-box}@media(min-width:1024px){.nys-verticalnav{max-width:249px;min-width:204px;width:100%;border-right:2px solid var(--_nys-verticalnav-border-color);gap:10px}}.nys-verticalnav .nys-verticalnav__heading{color:var(--_nys-verticalnav-color);border-top:none;font-size:var(--_nys-verticalnav-font-size--header);font-weight:var(--_nys-verticalnav-font-weight--header);text-transform:none;margin:0;margin-left:var(--nys-space-150, 12px)}.nys-verticalnavgroup__trigger{display:flex;align-items:center;justify-content:space-between;width:100%;padding:var(--nys-space-100, 8px) var(--nys-space-200, 16px) var(--nys-space-100, 8px) var(--nys-space-150, 12px);background-color:transparent;border:none;cursor:pointer;color:var(--_nys-verticalnav-color--accordion);font-family:var(--_nys-verticalnav-font-family);font-size:var(--_nys-verticalnav-font-size);font-weight:var(--_nys-verticalnav-font-weight--header-accordion);line-height:var(--_nys-verticalnav-line-height);text-align:start;gap:var(--nys-space-100, 8px)}.nys-verticalnavgroup__trigger:not(:disabled):hover{background-color:var(--_nys-verticalnav-trigger--hover)}.nys-verticalnavgroup__trigger:not(:disabled):active{background-color:var(--_nys-verticalnav-trigger--active)}.nys-verticalnavgroup__trigger:focus-visible{outline:var(--nys-border-width-md, 2px) solid var(--_nys-verticalnav-trigger--focus);outline-offset:-2px}.nys-verticalnavgroup__trigger:disabled{color:var(--_nys-verticalnav-trigger--disabled)}.nys-verticalnavgroup__label{min-width:0;overflow-wrap:break-word}.nys-verticalnavgroup__chevron{transition:transform .3s cubic-bezier(.4,0,.2,1) 0ms}@media(prefers-reduced-motion:reduce){.nys-verticalnavgroup__chevron{transition:none}}.nys-verticalnavgroup__items{display:block;visibility:hidden;height:0;overflow:hidden;--_nys-verticalnav-link-indent: var(--nys-space-300, 24px)}:host([expanded]) .nys-verticalnavgroup__items{visibility:visible;height:auto}:host([disabled]) .nys-verticalnavgroup__trigger:disabled{color:var(--_nys-verticalnav-trigger--disabled);cursor:not-allowed}:host([expanded]) .nys-verticalnavgroup__chevron{transform:rotate(180deg)}:host([expanded]) .nys-verticalnavgroup__items{display:block}:host([active]:not([expanded])) .nys-verticalnavgroup__trigger{background-color:var(--_nys-verticalnav-trigger--current)}:host([active]:not([expanded])) .nys-verticalnavgroup__trigger:hover{background-color:var(--_nys-verticalnav-trigger--current--hover)}:host([active]:not([expanded])) .nys-verticalnavgroup__trigger:active{background-color:var(--_nys-verticalnav-trigger--current--active)}:host([hidden]){display:none}', qb = 'nys-verticalnav{--_nys-verticalnav-font-size: var(--nys-font-size-ui-md, 16px);--_nys-verticalnav-font-size--header: var(--nys-font-size-ui-lg, 18px);--_nys-verticalnav-font-size--subheader: var(--nys-font-size-ui-sm, 14px);--_nys-verticalnav-font-weight: var(--nys-font-weight-semibold, 600);--_nys-verticalnav-font-weight--group-links: var( --nys-font-weight-regular, 400 );--_nys-verticalnav-font-weight--subheader: var(--nys-font-weight-bold, 700);--_nys-verticalnav-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-verticalnav-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) )}nys-verticalnav ul{list-style-type:none;padding:0;margin:0;display:flex;flex-direction:column;gap:var(--nys-space-100, 8px)}@media(min-width:1024px){nys-verticalnav ul{gap:0}}nys-verticalnav ul ul{display:flex;flex-direction:column}nys-verticalnav ul li{display:flex;flex-direction:column;margin:0}nys-verticalnav ul a{color:var(--nys-color-text-weak, #4a4d4f);display:flex;padding:var(--nys-space-100, 8px) var(--nys-space-100, 8px) var(--nys-space-100, 8px) var(--nys-space-150, 12px);text-decoration:none;font-family:var(--_nys-verticalnav-font-family);font-size:var(--_nys-verticalnav-font-size);font-weight:var(--_nys-verticalnav-font-weight);line-height:var(--_nys-verticalnav-line-height)}nys-verticalnav ul a:not([aria-disabled=true]):hover{color:var(--nys-color-text, #1b1b1b);background-color:var(--nys-color-neutral-10, #f6f6f6);text-decoration:none}nys-verticalnav ul a:not([aria-disabled=true]):active{background-color:var(--nys-color-neutral-50, #ededed)}nys-verticalnav ul a:focus-visible{outline:var(--nys-border-width-md, 2px) solid var(--nys-color-focus, #004dd1);outline-offset:-2px}nys-verticalnav ul a:focus{color:var(--nys-color-text, #1b1b1b);text-decoration:none}nys-verticalnav ul a[aria-disabled=true]{color:var(--nys-color-text-disabled, #bec0c1);cursor:not-allowed;text-decoration:none}nys-verticalnav ul a[aria-current=page]{color:var(--nys-color-theme, #154973);background-color:var(--nys-color-theme-faint, #f7fafd);border-left:var(--nys-border-width-lg, 4px) solid var(--nys-color-theme, #154973);font-weight:var(--nys-font-weight-semibold, 600)}nys-verticalnav ul a[aria-current=page]:not(:disabled):hover{color:var(--nys-color-theme-strong, #0e324f);background-color:var(--nys-color-theme-weaker, #eff6fb)}nys-verticalnav ul a[aria-current=page]:not(:disabled):active{color:var(--nys-color-theme-stronger, #081b2b);background-color:var(--nys-color-theme-weak, #cddde9)}nys-verticalnav ul li :is(h1,h2,h3,h4,h5,h6){font-family:var(--_nys-verticalnav-font-family);font-size:var(--_nys-verticalnav-font-size--subheader);font-weight:var(--_nys-verticalnav-font-weight--subheader);line-height:var(--_nys-verticalnav-line-height);padding:var(--nys-space-250, 20px) var(--nys-space-100, 8px) var(--nys-space-100, 8px) var(--nys-space-150, 12px);margin:0;text-transform:uppercase;color:var(--nys-color-text, #1b1b1b)}nys-verticalnavgroup ul{gap:0}nys-verticalnavgroup ul li{margin-bottom:0}nys-verticalnavgroup ul li a{color:var(--nys-color-text, #1b1b1b);padding:var(--nys-space-100, 8px) var(--nys-space-100, 8px) var(--nys-space-100, 8px) var(--nys-space-300, 24px);font-family:var(--_nys-verticalnav-font-family);font-size:var(--_nys-verticalnav-font-size);font-weight:var(--_nys-verticalnav-font-weight--group-links);line-height:var(--_nys-verticalnav-line-height)}@media(max-width:1023px){nys-verticalnav ul>li:not(:last-child){border-bottom:var(--nys-size-1px, 1px) solid var(--nys-color-neutral-100, #e4e5e6)}nys-verticalnav ul>li:not(:last-child) a{margin-bottom:var(--nys-space-100, 8px)}nys-verticalnav nys-verticalnavgroup ul>li:not(:last-child){border-bottom:none}}';
var Vb = Object.defineProperty, Qs = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Vb(e, t, o), o;
};
const Ja = class Ja extends I {
  constructor() {
    super(...arguments), this.id = "", this.label = "", this.expanded = !1, this.disabled = !1, this.active = !1;
  }
  // Ids come from NysElement (prefix = localName, shape
  // "nys-verticalnavgroup-<ts>-<n>"). The previous local counter generated ids
  // prefixed "nys-verticalnav-" from a counter that started at 0 independently of
  // the nav's, so a group and a nav created in the same millisecond could collide
  // and the group's aria-controls could resolve to the wrong element.
  _toggle() {
    this.disabled || (this.expanded = !this.expanded, this.dispatchEvent(
      new CustomEvent("nys-child-resize", {
        bubbles: !0,
        composed: !0
      })
    ), this.dispatchEvent(
      new CustomEvent("nys-verticalnavgroup-toggle", {
        detail: { id: this.id, label: this.label, expanded: this.expanded },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  render() {
    const e = `${this.id}-content`;
    return y`
      <button
        class="nys-verticalnavgroup__trigger"
        @click=${this._toggle}
        aria-controls=${e}
        aria-expanded=${this.expanded}
        ?disabled=${this.disabled}
      >
        <span class="nys-verticalnavgroup__label">${this.label}</span>
        <nys-icon
          name="chevron_down"
          class="nys-verticalnavgroup__chevron"
          size="16"
        ></nys-icon>
      </button>
      <div class="nys-verticalnavgroup__items" id=${e}>
        <slot></slot>
      </div>
    `;
  }
};
Ja.styles = E(hd);
let Mn = Ja;
Qs([
  l({ type: String, reflect: !0 })
], Mn.prototype, "id");
Qs([
  l({ type: String })
], Mn.prototype, "label");
Qs([
  l({ type: Boolean, reflect: !0 })
], Mn.prototype, "expanded");
Qs([
  l({ type: Boolean, reflect: !0 })
], Mn.prototype, "disabled");
Qs([
  l({ type: Boolean, reflect: !0 })
], Mn.prototype, "active");
customElements.get("nys-verticalnavgroup") || customElements.define("nys-verticalnavgroup", Mn);
/*!
   * █▄  █  █   █  █▀▀▀█  █▀▀▄  █▀▀▀█
   * █ █ █  █▄▄▄█  ▀▀▀▄▄  █   █ ▀▀▀▄▄
   * █  ▀█    █    █▄▄▄█  █▄▄▀  █▄▄▄█
   *
   * Accordion Component v1.25.0
   * Part of the New York State Design System
   * Repository: https://github.com/its-hcd/nysds
   * License: MIT
*/
/*!
  * New York State Design System v1.25.0
  * Description: A design system for New York State's digital products.
  * Repository: https://github.com/its-hcd/nysds
  * License: MIT
*/
let Hb = 0;
function Ub(s) {
  return `${s}-${Date.now()}-${Hb++}`;
}
const jb = (s) => {
  class e extends s {
    get idPrefix() {
      return this.localName || "nys-element";
    }
    ensureId() {
      this.id || (this.id = Ub(this.idPrefix));
    }
    connectedCallback() {
      super.connectedCallback(), this.ensureId();
    }
  }
  return e;
}, yd = /* @__PURE__ */ jb(P), pd = ':host{display:block;--_nys-accordion-border-radius: var(--nys-radius-md, 4px);--_nys-accordion-border-width: var(--nys-border-width-md, 2px);--_nys-accordion-border-color: var(--nys-color-neutral-50, #ededed);--_nys-accordion-padding--x: var(--nys-space-250, 20px);--_nys-accordion-padding--y: var(--nys-space-200, 16px);--_nys-accordion-outline-width: var(--nys-border-width-md, 2px);--_nys-accordion-outline-offset: var(--nys-space-2px, 2px);--_nys-accordion-outline-color: var(--nys-color-focus, #004dd1);--_nys-accordion-gap: var(--nys-space-100, 8px);--_nys-accordion-color--header: var( --nys-accordion-color--header, var(--nys-color-text, #1b1b1b) );--_nys-accordion-background-color--header: var( --nys-accordion-background-color--header, var(--nys-color-neutral-50, #ededed) );--_nys-accordion-background-color--header--hover: var( --nys-accordion-background-color--header--hover, var(--nys-color-neutral-100, #d0d0ce) );--_nys-accordionitem-gap: var(--nys-space-200, 16px);--_nys-accordionitem-background-color: var(--nys-color-ink-reverse, #ffffff);--_nys-accordionitem-padding: var( --nys-accordionitem-padding, var(--nys-space-200, 16px) var(--nys-space-250, 20px) );--_nys-accordion-content-max-width: var( --nys-accordion-content-max-width, 80ch );--_nys-accordion-font-size: var(--nys-font-size-ui-xl, 20px);--_nys-accordion-font-weight: var(--nys-font-weight-bold, 700);--_nys-accordion-line-height: var(--nys-font-lineheight-ui-xl, 28px);--_nys-accordion-letter-spacing: var(--nys-font-letterspacing-ui-xl, .017px);--_nys-accordion-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) )}:host([hidden]){display:none}::slotted(p),p{margin:0!important}.nys-accordionitem{font-family:var(--_nys-accordion-font-family);font-size:var(--_nys-accordion-font-size);font-weight:var(--_nys-accordion-font-weight);line-height:var(--_nys-accordion-line-height);letter-spacing:var(--_nys-accordion-letter-spacing);display:flex;flex-direction:column}.nys-accordionitem__title{margin:0;font:inherit;color:inherit;display:flex;flex:1;align-self:stretch}.nys-accordionitem__heading{all:unset;color:var(--_nys-accordion-color--header);flex:1;gap:var(--_nys-accordionitem-gap);display:flex;padding:var(--_nys-accordion-padding--y) var(--_nys-accordion-padding--x);align-items:center;align-self:stretch;border-radius:var(--_nys-accordion-border-radius);background-color:var(--_nys-accordion-background-color--header);cursor:pointer;transition:.05s all ease-in-out}.nys-accordionitem__heading:hover{border-radius:var(--_nys-accordion-border-radius);background-color:var(--_nys-accordion-background-color--header--hover)}.nys-accordionitem__heading:focus-visible{outline-offset:var(--_nys-accordion-outline-offset);outline:solid var(--_nys-accordion-outline-width) var(--_nys-accordion-outline-color);position:relative;z-index:1}.nys-accordionitem__heading .nys-accordionitem__heading-title{flex:1}.nys-accordionitem__content{height:0;overflow:hidden;transition:all .3s cubic-bezier(.4,0,.2,1) 0ms;visibility:hidden}.nys-accordionitem__content[hidden]{display:none}.nys-accordionitem__content.expanded{visibility:visible}.nys-accordionitem__content-slot-container{display:flex;flex-direction:column;gap:var(--_nys-accordion-gap);align-self:stretch;padding:var(--_nys-accordionitem-padding);background-color:var(--_nys-accordionitem-background-color)}.nys-accordionitem__content-slot-container-text{max-width:var(--_nys-accordion-content-max-width)}.expand-icon{transition:all .3s cubic-bezier(.4,0,.2,1) 0ms}:host([expanded]) .expand-icon{transform:rotate(180deg)}:host([bordered][expanded]) .nys-accordionitem__heading{border-radius:var(--_nys-accordion-border-radius) var(--_nys-accordion-border-radius) 0 0}:host([bordered]) .nys-accordionitem__content-slot-container{border:var(--_nys-accordion-border-width) solid var(--_nys-accordion-border-color);border-top:none;border-radius:0 0 var(--_nys-accordion-border-radius) var(--_nys-accordion-border-radius)}.nys-accordion{display:flex;flex-direction:column;gap:var(--_nys-accordion-gap)}';
var Wb = Object.defineProperty, Fo = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Wb(e, t, o), o;
};
const Yb = "h3", Gb = ["h2", "h3", "h4", "h5", "h6"];
function _c(s) {
  if (typeof s != "string") return null;
  const e = s.trim().toLowerCase();
  return Gb.includes(e) ? e : null;
}
const fd = class extends yd {
  constructor() {
    super(...arguments), this.id = "", this.heading = "", this.headingLevel = void 0, this.expanded = !1, this.bordered = !1;
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback();
  }
  firstUpdated() {
    const e = this.shadowRoot?.querySelector("slot");
    this.expanded && e && e.addEventListener("slotchange", () => {
      this._updateHeight();
    });
  }
  updated(e) {
    (e.has("expanded") || e.has("bordered")) && this._updateHeight();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  /** The item's own level, else the parent accordion's, else `h3`. */
  _resolveHeadingLevel() {
    const e = _c(this.headingLevel);
    if (e) return e;
    const t = this.closest("nys-accordion");
    return _c(t?.headingLevel) ?? Yb;
  }
  _dispatchEvent() {
    this.dispatchEvent(
      new CustomEvent("nys-accordionitem-toggle", {
        detail: { id: this.id, heading: this.heading, expanded: this.expanded },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _handleExpand() {
    this.expanded = !this.expanded, this._updateHeight(), this._dispatchEvent();
  }
  _updateHeight() {
    this._contentContainer && (this.expanded ? requestAnimationFrame(() => {
      const e = this._contentContainer.scrollHeight;
      this._contentContainer.style.height = `${e}px`;
    }) : (this._contentContainer.style.height = "0", this._contentContainer.style.overflow = "hidden"));
  }
  /**
   * Helper Render Functions
   * --------------------------------------------------------------------------
   */
  /** Wraps the toggle button in a real heading, per the WAI-ARIA accordion pattern. */
  _renderHeading(e) {
    const t = "nys-accordionitem__title";
    switch (this._resolveHeadingLevel()) {
      case "h2":
        return y`<h2 class=${t}>${e}</h2>`;
      case "h4":
        return y`<h4 class=${t}>${e}</h4>`;
      case "h5":
        return y`<h5 class=${t}>${e}</h5>`;
      case "h6":
        return y`<h6 class=${t}>${e}</h6>`;
      default:
        return y`<h3 class=${t}>${e}</h3>`;
    }
  }
  render() {
    const e = `${this.id}-content`, t = y`<button
      class="nys-accordionitem__heading"
      type="button"
      @click=${this._handleExpand}
      aria-expanded=${this.expanded ? "true" : "false"}
      aria-controls=${e}
    >
      <span class="nys-accordionitem__heading-title">${this.heading}</span>
      <nys-icon class="expand-icon" name="chevron_down" size="24"></nys-icon>
    </button>`;
    return y`
      <div class="nys-accordionitem">
        ${this._renderHeading(t)}
        <!-- Plain container on purpose: aria-expanded already conveys the
             state, so no region role or extra ARIA is needed. -->
        <div
          id=${e}
          class="nys-accordionitem__content ${this.expanded ? "expanded" : "collapsed"}"
          ?hidden=${!this.expanded}
          @nys-child-resize=${this._updateHeight}
        >
          <div class="nys-accordionitem__content-slot-container">
            <div class="nys-accordionitem__content-slot-container-text">
              <slot></slot>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
fd.styles = E(pd);
let mo = fd;
Fo([
  l({ type: String, reflect: !0 })
], mo.prototype, "id");
Fo([
  l({ type: String })
], mo.prototype, "heading");
Fo([
  l({ type: String, reflect: !0 })
], mo.prototype, "headingLevel");
Fo([
  l({ type: Boolean, reflect: !0 })
], mo.prototype, "expanded");
Fo([
  l({ type: Boolean, reflect: !0 })
], mo.prototype, "bordered");
Fo([
  fo(".nys-accordionitem__content")
], mo.prototype, "_contentContainer");
customElements.get("nys-accordionitem") || customElements.define("nys-accordionitem", mo);
var Kb = Object.defineProperty, Hr = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Kb(e, t, o), o;
};
const bd = class extends yd {
  constructor() {
    super(...arguments), this.id = "", this.singleSelect = !1, this.bordered = !1, this.headingLevel = "h3";
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback();
  }
  updated(e) {
    e.has("bordered") && this._applyBordered(), e.has("headingLevel") && this._notifyHeadingLevel();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _getAccordionItems() {
    return (this.shadowRoot?.querySelector("slot")?.assignedElements() || []).filter(
      (e) => e.tagName.toLowerCase() === "nys-accordionitem"
    );
  }
  _onAccordionToggle(e) {
    if (!this.singleSelect) return;
    const t = e.detail.id;
    e.detail.expanded && this._getAccordionItems().forEach((n) => {
      n.id !== t && n.expanded && (n.expanded = !1);
    });
  }
  _applyBordered() {
    this._getAccordionItems().forEach((e) => {
      e.bordered = this.bordered;
    });
  }
  /**
   * Items read the group's `headingLevel` themselves (so an item that sets its
   * own always wins), which means a change here is invisible to them until they
   * re-render. Ask them to.
   */
  _notifyHeadingLevel() {
    this._getAccordionItems().forEach((e) => {
      e.requestUpdate?.();
    });
  }
  render() {
    return y`<div
      class="nys-accordion"
      @nys-accordionitem-toggle=${this._onAccordionToggle}
    >
      <slot></slot>
    </div>`;
  }
};
bd.styles = E(pd);
let Xs = bd;
Hr([
  l({ type: String, reflect: !0 })
], Xs.prototype, "id");
Hr([
  l({ type: Boolean, reflect: !0 })
], Xs.prototype, "singleSelect");
Hr([
  l({ type: Boolean, reflect: !0 })
], Xs.prototype, "bordered");
Hr([
  l({ type: String, reflect: !0 })
], Xs.prototype, "headingLevel");
customElements.get("nys-accordion") || customElements.define("nys-accordion", Xs);
var Zb = Object.defineProperty, No = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Zb(e, t, o), o;
};
let dr = null;
function Qb() {
  dr || typeof document > "u" || (dr = new CSSStyleSheet(), dr.replaceSync(qb), document.adoptedStyleSheets = [...document.adoptedStyleSheets, dr]);
}
const el = class el extends I {
  constructor() {
    super(...arguments), this.id = "", this.heading = "Page navigation", this.hideHeading = !1, this.headingLevel = "h2", this.expanded = !1, this._isMobile = !1, this._mediaQuery = null, this._handleAccordionToggle = (e) => {
      this.expanded = e.detail.expanded, this.dispatchEvent(
        new CustomEvent("nys-verticalnav-toggle", {
          detail: { id: this.id, expanded: this.expanded },
          bubbles: !0,
          composed: !0
        })
      );
    }, this._handleResize = (e) => {
      this._isMobile = e.matches;
    }, this._handleSlotChange = () => {
      this._applyActiveState();
    }, this._handleHeaderSlotChange = () => {
      this._syncNavLabel();
    };
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  connectedCallback() {
    super.connectedCallback(), Qb(), this._mediaQuery = window.matchMedia("(max-width: 1023px)") ?? null, this._isMobile = this._mediaQuery.matches ?? !1, this._mediaQuery.addEventListener("change", this._handleResize);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._mediaQuery?.removeEventListener("change", this._handleResize);
  }
  updated() {
    this._syncNavLabel();
  }
  /**
   * Public API for controlling the mobile accordion from outside the component
   * --------------------------------------------------------------------------
   */
  open() {
    this.expanded = !0;
  }
  close() {
    this.expanded = !1;
  }
  toggle() {
    this.expanded = !this.expanded;
  }
  /**
   * The element a consumer supplied to the `header` slot, or null when the slot is
   * empty (in which case the generated heading renders as the slot's fallback).
   */
  _slottedHeader() {
    return (this.shadowRoot?.querySelector(
      'slot[name="header"]'
    )?.assignedElements({ flatten: !1 }) ?? [])[0] ?? null;
  }
  /**
   * Give the <nav> landmark an accessible name.
   *
   * The generated heading is the header slot's FALLBACK content, so it does not
   * exist once a consumer fills that slot — an `aria-labelledby` IDREF pointing at
   * it would dangle and leave the landmark unnamed (WCAG 4.1.2 / 2.4.1). When the
   * slot is filled, the name comes from the consumer's heading, which lives in the
   * light DOM and cannot be reached by an IDREF from inside the shadow root:
   * `associateControlRefs` sets the nav's own `ariaLabelledByElements` (element
   * references may point into an enclosing scope) plus a string fallback for engines
   * that do not yet honor them. The `heading` property is the intended name, so it
   * overrides the fallback string derived from the slotted content's full text.
   *
   * When the slot is empty the same-root IDREF to the generated heading is used, and
   * a hidden heading falls back to `aria-label`. All of this is applied imperatively
   * (never as template bindings) so Lit cannot fight the attributes written here.
   */
  _syncNavLabel() {
    const e = this.shadowRoot?.querySelector("nav");
    if (!e) return;
    const t = this._slottedHeader();
    if (t) {
      e.removeAttribute("aria-labelledby"), Rs(e, "labelledby", [t]), this.heading && e.setAttribute("aria-label", this.heading);
      return;
    }
    Rs(e, "labelledby", []);
    const n = this.shadowRoot?.querySelector(
      ".nys-verticalnav__heading"
    );
    n && !this.hideHeading ? (e.setAttribute("aria-labelledby", n.id), e.removeAttribute("aria-label")) : (e.removeAttribute("aria-labelledby"), e.setAttribute("aria-label", this.heading));
  }
  _applyActiveState() {
    this.querySelectorAll('a[aria-disabled="true"]:not([href])').forEach(
      (e) => {
        e.hasAttribute("role") || e.setAttribute("role", "link"), e.hasAttribute("tabindex") || e.setAttribute("tabindex", "0");
      }
    ), this.querySelectorAll("nys-verticalnavgroup").forEach((e) => {
      e.querySelector('a[aria-current="page"]') && (e.setAttribute("expanded", ""), e.setAttribute("active", ""));
    });
  }
  /**
   * Helper Render Functions
   * --------------------------------------------------------------------------
   */
  _renderHeading() {
    if (this.hideHeading) return y``;
    const e = `${this.id}-heading`, t = {
      h1: y`<h1 id=${e} class="nys-verticalnav__heading">
        ${this.heading}
      </h1>`,
      h2: y`<h2 id=${e} class="nys-verticalnav__heading">
        ${this.heading}
      </h2>`,
      h3: y`<h3 id=${e} class="nys-verticalnav__heading">
        ${this.heading}
      </h3>`,
      h4: y`<h4 id=${e} class="nys-verticalnav__heading">
        ${this.heading}
      </h4>`,
      h5: y`<h5 id=${e} class="nys-verticalnav__heading">
        ${this.heading}
      </h5>`,
      h6: y`<h6 id=${e} class="nys-verticalnav__heading">
        ${this.heading}
      </h6>`
    };
    return y`<slot name="header" @slotchange=${this._handleHeaderSlotChange}>
      ${t[this.headingLevel]}
    </slot>`;
  }
  // The <nav> landmark's accessible name is applied imperatively in
  // _syncNavLabel(); see the note there on why it is not bound in the template.
  renderContentDesktop() {
    return y` <nav class="nys-verticalnav nys-verticalnav--desktop">
      ${this._renderHeading()}
      <slot @slotchange=${this._handleSlotChange}></slot>
      <slot name="footer"></slot>
    </nav>`;
  }
  /**
   * The heading level for the mobile disclosure trigger.
   *
   * Below 1024px the navigation heading IS the accordion trigger, so it has to
   * land at the same outline position the desktop heading occupies — otherwise
   * the nav's place in the outline changes with the viewport. `nys-accordion`
   * runs h2-h6 (a disclosure trigger is never a page title), so the one level
   * this nav offers that it does not, `h1`, maps to the next valid level.
   */
  _accordionHeadingLevel() {
    return this.headingLevel === "h1" ? "h2" : this.headingLevel;
  }
  renderContentMobile() {
    return y` <nav class="nys-verticalnav nys-verticalnav--mobile">
      <nys-accordion bordered>
        <nys-accordionitem
          id="${this.id}-accordion"
          heading="${this.heading}"
          headingLevel="${this._accordionHeadingLevel()}"
          ?expanded=${this.expanded}
          @nys-accordionitem-toggle=${this._handleAccordionToggle}
        >
          <!-- The header slot is rendered here too: omitting it below 1024px made a
          consumer's custom header vanish entirely (WCAG 1.3.1). No fallback heading
          is needed — the accordion's own header already shows the heading text. -->
          <slot
            name="header"
            @slotchange=${this._handleHeaderSlotChange}
          ></slot>
          <slot @slotchange=${this._handleSlotChange}></slot>
          <slot name="footer"></slot>
        </nys-accordionitem>
      </nys-accordion>
    </nav>`;
  }
  render() {
    return this._isMobile ? this.renderContentMobile() : this.renderContentDesktop();
  }
};
el.styles = E(hd);
let gn = el;
No([
  l({ type: String, reflect: !0 })
], gn.prototype, "id");
No([
  l({ type: String, reflect: !0 })
], gn.prototype, "heading");
No([
  l({ type: Boolean, reflect: !0 })
], gn.prototype, "hideHeading");
No([
  l({ type: String, reflect: !0 })
], gn.prototype, "headingLevel");
No([
  l({ type: Boolean, reflect: !0 })
], gn.prototype, "expanded");
No([
  C()
], gn.prototype, "_isMobile");
customElements.get("nys-verticalnav") || customElements.define("nys-verticalnav", gn);
const Xb = '@charset "UTF-8";:host{--_nys-video-width: fit-content;--_nys-video-height: var(--nys-size-600, 48px);--_nys-video-radius: var(--nys-radius-lg, 8px);--_nys-video-padding: var(--nys-space-100, 8px);--_nys-video-gap: var(--nys-space-100, 8px);--_nys-video-font-size: var(--nys-font-size-ui-md, 16px);--_nys-video-font-weight: var(--nys-font-weight-semibold, 600);--_nys-video-line-height: var(--nys-font-lineheight-ui-md, 24px);--_nys-video-font-family: var( --nys-font-family-ui, var( --nys-font-family-sans, "Proxima Nova", "Helvetica Neue", "Helvetica", "Arial", sans-serif ) );--_nys-video-background-color--play-button: var( --nys-color-black-transparent-600, rgba(27, 27, 27, .6) );--_nys-video-outline-color--play-button: var(--nys-color-focus, #004dd1);--_nys-video-outline-width--play-button: 3.5px;--_nys-video-svg-color--play-button: var( --nys-color-white-transparent-400, rgba(255, 255, 255, .4) );--_nys-video-color--title-text: var(--nys-color-text-reverse, #ffffff);--_nys-video-background-color--title-text: var( --nys-color-ink, var(--nys-color-neutral-900, #1b1b1b) );--_nys-video-padding--title-text: var(--nys-space-250, 20px);display:block;width:100%;max-width:675px}:host([size=full]){max-width:none}:host([size=sm]){min-width:320px;max-width:439px}:host([size=full]) .nys-video .nys-video__title-text{position:absolute;bottom:0;--_nys-video-background-color--title-text: var( --nys-color-black-transparent-900, rgba(27, 27, 27, .9) )}@media(min-width:480px){.nys-video:not(.nys-video--sm):not(.nys-video--md) .nys-video__title-text{position:absolute;bottom:0;--_nys-video-background-color--title-text: var( --nys-color-black-transparent-900, rgba(27, 27, 27, .9) )}}.nys-video{border-radius:var(--_nys-video-radius);display:flex;flex-direction:column;position:relative;overflow:hidden}.nys-video .nys-video__ratio-box{aspect-ratio:16/9;position:relative}.nys-video .nys-video__ratio-box iframe,.nys-video .nys-video__ratio-box .nys-video__thumbnail{position:absolute;top:0;left:0;width:100%;height:100%;display:block;border:none}.nys-video .nys-video__ratio-box .nys-video__thumbnail{padding:0;background-color:transparent}.nys-video .nys-video__ratio-box .nys-video__thumbnail img{width:100%;height:100%;object-fit:cover}.nys-video .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon{position:absolute;inset:0;width:100%;height:100%;padding:0;border:none;background-color:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center}.nys-video .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon .nys-video__play-badge{width:96px;height:96px;background-color:var(--_nys-video-background-color--play-button);border-radius:50%;display:flex;align-items:center;justify-content:center}.nys-video .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon svg{display:flex;margin-left:10px}.nys-video .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon:focus-visible{outline:var(--_nys-video-outline-width--play-button) solid var(--_nys-video-outline-color--play-button);outline-offset:calc(-1 * var(--_nys-video-outline-width--play-button))}.nys-video .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon:hover{--_nys-video-background-color--play-button: var( --nys-color-black-transparent-700, rgba(27, 27, 27, .7) )}.nys-video .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon:active{--_nys-video-background-color--play-button: var( --nys-color-black-transparent-800, rgba(27, 27, 27, .8) )}.nys-video .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon:disabled{cursor:not-allowed}.nys-video--disabled .nys-video__ratio-box{cursor:not-allowed}.nys-video--disabled .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon,.nys-video--disabled .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon:hover,.nys-video--disabled .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon:active{--_nys-video-background-color--play-button: var( --nys-color-black-transparent-200, rgba(27, 27, 27, .2) )}.nys-video--disabled .nys-video__ratio-box .nys-video__thumbnail .nys-video__play-icon svg{fill:var(--_nys-video-svg-color--play-button)}.nys-video .nys-video__title-text{width:100%;padding:var(--_nys-video-padding--title-text);background-color:var(--_nys-video-background-color--title-text);box-sizing:border-box;color:var(--_nys-video-color--title-text);display:flex;justify-content:start;font-family:var(--_nys-video-font-family);font-size:var(--_nys-video-font-size);font-weight:var(--_nys-video-font-weight);line-height:var(--_nys-video-line-height)}.nys-video .nys-video__title-text p{margin:0}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;border:0}:host([hidden]){display:none}';
var Jb = Object.defineProperty, qt = (s, e, t, n) => {
  for (var o = void 0, r = s.length - 1, i; r >= 0; r--)
    (i = s[r]) && (o = i(e, t, o) || o);
  return o && Jb(e, t, o), o;
};
const tl = class tl extends I {
  constructor() {
    super(...arguments), this.id = "", this.titleText = "", this.videourl = "", this.size = "", this.loading = "lazy", this.starttime = 0, this.thumbnail = null, this.autoplay = !1, this.disabled = !1, this._playerActive = !1, this._announcement = "", this._adPlaying = !1;
  }
  /**
   * Lifecycle methods
   * --------------------------------------------------------------------------
   */
  // super.connectedCallback() (NysElement) assigns an auto-generated
  // id (prefix = localName) when one is not provided. The assertive live region
  // stays on the inner .nys-video__announcer element so only playback/ad state is
  // announced; the host carries no role (defaultRole stays null) — the <iframe>
  // and the play <button> carry their own semantics.
  connectedCallback() {
    super.connectedCallback(), this.autoplay && this._announceVideoVO();
  }
  /**
   * Functions
   * --------------------------------------------------------------------------
   */
  _isValidYouTubeUrl() {
    return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/.test(
      this.videourl
    );
  }
  _getVideoId() {
    const e = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([^?&]+)/, t = this.videourl.match(e);
    return t ? t[1] : null;
  }
  _getThumbnailUrl() {
    return this.thumbnail ? this.thumbnail : `https://img.youtube.com/vi/${this._getVideoId()}/maxresdefault.jpg`;
  }
  _getEmbedUrl() {
    const e = this._getVideoId();
    if (!e) return null;
    const t = new URLSearchParams({
      autoplay: "1",
      enablejsapi: "1",
      ...this.autoplay && { mute: "1" },
      ...this.starttime > 0 && { start: String(this.starttime) }
    });
    return `https://www.youtube.com/embed/${e}?${t}`;
  }
  /**
   * Because I need to know if Youtube ADs are playing, I need to call YT's API.
   * Hence, the YT API setup below. The VO has 2 types of announcements:
   * - "Advertisement is playing"
   * - "Video is playing"
   *
   * YT IFrame Player API: https://developers.google.com/youtube/iframe_api_reference
   */
  _announceVideoVO() {
    const e = () => {
      this.updateComplete.then(() => {
        const t = this.shadowRoot?.querySelector("iframe");
        t && new window.YT.Player(t, {
          events: {
            onStateChange: (n) => {
              this._adPlaying || n.data === window.YT.PlayerState.PLAYING && (this._announcement = this.autoplay ? "Video is playing, muted" : "Video is playing", setTimeout(() => this._announcement = "", 1e3));
            },
            // // NOTE: onAdStateChange is not officially documented by YouTube.
            // It is a real event fired by the IFrame player, discovered through community reverse-engineering
            onAdStateChange: (n) => {
              this._adPlaying = n.data === window.YT.PlayerState.PLAYING, this._adPlaying && (this._announcement = "Advertisement is playing", setTimeout(() => this._announcement = "", 1e3));
            }
          }
        });
      });
    };
    if (window.YT?.Player)
      e();
    else {
      if (!document.getElementById("yt-iframe-api")) {
        const t = document.createElement("script");
        t.id = "yt-iframe-api", t.src = "https://www.youtube.com/iframe_api", document.head.appendChild(t);
      }
      window.onYouTubeIframeAPIReady = e;
    }
  }
  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */
  _handleThumbnailClick() {
    this.disabled || (this._playerActive = !0, this.updateComplete.then(() => {
      const e = this.shadowRoot?.querySelector("iframe");
      e && e.addEventListener(
        "load",
        () => {
          e.focus();
        },
        { once: !0 }
      );
    }), this._announceVideoVO());
  }
  /**
   * Render Helpers
   * --------------------------------------------------------------------------
   */
  _renderAnnouncer() {
    return y`
      <div
        aria-live="assertive"
        aria-atomic="true"
        class="nys-video__announcer sr-only"
      >
        ${this._announcement}
      </div>
    `;
  }
  _renderPlayIcon() {
    return this.disabled ? y`<svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="31"
          height="35"
          viewBox="0 0 31 35"
          fill="none"
        >
          <path
            d="M29.4221 15.7357L2.568 0.231711C1.42656 -0.426849 0 0.396831 0 1.71395V32.7229C0 34.041 1.42656 34.8647 2.568 34.2052L29.4221 18.7012C30.5635 18.0426 30.5635 16.3952 29.4221 15.7357Z"
            fill="white"
            fill-opacity="0.4"
          />
        </svg>` : y`<svg
          aria-hidden="true"
          width="31"
          height="35"
          viewBox="0 0 31 35"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M29.4221 15.7357L2.568 0.231711C1.42656 -0.426849 0 0.396831 0 1.71395V32.7229C0 34.041 1.42656 34.8647 2.568 34.2052L29.4221 18.7012C30.5635 18.0426 30.5635 16.3952 29.4221 15.7357Z"
            fill="white"
          />
        </svg>`;
  }
  render() {
    if (!this._isValidYouTubeUrl())
      return y``;
    const e = this._getEmbedUrl();
    if (!e) return y``;
    const t = this.size || "md";
    return !this._playerActive && !this.autoplay ? y`
        <div
          class="nys-video nys-video--${t} ${this.disabled ? "nys-video--disabled" : ""}"
        >
          ${this._renderAnnouncer()}
          <div class="nys-video__ratio-box">
            <div class="nys-video__thumbnail">
              <img src=${this._getThumbnailUrl()} alt="" />
              <button
                class="nys-video__play-icon"
                aria-label="Play ${this.titleText}"
                ?disabled=${this.disabled}
                @click=${this._handleThumbnailClick}
              >
                <span class="nys-video__play-badge">
                  ${this._renderPlayIcon()}
                </span>
              </button>
            </div>
          </div>
          ${this.titleText && y`<div class="nys-video__title-text">
            <p>${this.titleText}</p>
          </div>`}
        </div>
      ` : y`<div class="nys-video nys-video--${t}">
      ${this._renderAnnouncer()}
      <div class="nys-video__ratio-box">
        <iframe
          tabindex="0"
          src=${e}
          title=${this.titleText}
          aria-label=${this.titleText}
          loading=${this.loading}
          allowfullscreen
          frameborder="0"
          allow="accelerometer;autoplay;clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        ></iframe>
      </div>
    </div>`;
  }
};
tl.styles = E(Xb);
let it = tl;
qt([
  l({ type: String, reflect: !0 })
], it.prototype, "id");
qt([
  l({ type: String, reflect: !0 })
], it.prototype, "titleText");
qt([
  l({ type: String })
], it.prototype, "videourl");
qt([
  l({ type: String, reflect: !0 })
], it.prototype, "size");
qt([
  l({ type: String })
], it.prototype, "loading");
qt([
  l({ type: Number })
], it.prototype, "starttime");
qt([
  l({ type: String })
], it.prototype, "thumbnail");
qt([
  l({ type: Boolean })
], it.prototype, "autoplay");
qt([
  l({ type: Boolean, reflect: !0 })
], it.prototype, "disabled");
qt([
  C()
], it.prototype, "_playerActive");
qt([
  C()
], it.prototype, "_announcement");
customElements.get("nys-video") || customElements.define("nys-video", it);
export {
  mb as NYS_ALERT_URL,
  xb as NYS_ALERT_URL_DEV,
  wb as NYS_ALERT_URL_STAGE,
  Ob as NYS_CTA_URL,
  Rb as NYS_CTA_URL_DEV,
  Bb as NYS_CTA_URL_STAGE,
  co as NysAccordion,
  pn as NysAccordionItem,
  Ue as NysAlert,
  ft as NysAvatar,
  An as NysBacktotop,
  eh as NysBadge,
  jt as NysBreadcrumbs,
  N as NysButton,
  Le as NysCard,
  se as NysCheckbox,
  Te as NysCheckboxgroup,
  G as NysCombobox,
  Dy as NysDatepicker,
  Ps as NysDivider,
  ho as NysDropdownMenu,
  fn as NysDropdownMenuItem,
  yo as NysErrorMessage,
  Dn as NysFileItem,
  _e as NysFileinput,
  bn as NysGlobalFooter,
  Wt as NysGlobalHeader,
  cf as NysIcon,
  qr as NysIconlist,
  Do as NysIconlistitem,
  vn as NysLabel,
  Pt as NysModal,
  bt as NysOnthispage,
  Tn as NysOption,
  Ln as NysPagination,
  Bo as NysProcesslist,
  Lo as NysProcesslistitem,
  Be as NysRadiobutton,
  Ce as NysRadiogroup,
  ze as NysSelect,
  Ns as NysSkipnav,
  Ft as NysStep,
  zn as NysStepper,
  po as NysTab,
  qs as NysTabgroup,
  kt as NysTable,
  xr as NysTabpanel,
  ae as NysTextarea,
  F as NysTextinput,
  rt as NysToggle,
  _n as NysTooltip,
  Vs as NysUnavFooter,
  st as NysUnavHeader,
  gn as NysVerticalnav,
  Mn as NysVerticalnavGroup,
  it as NysVideo,
  yv as clearIconCache,
  fp as getIconLibrary,
  uv as registerIconLibrary,
  hv as unregisterIconLibrary
};
//# sourceMappingURL=nysds.es.js.map
