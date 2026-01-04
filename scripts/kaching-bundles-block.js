var qv = Object.defineProperty, Co = (wt) => {
  throw TypeError(wt);
}, Vv = (wt, Ct, Et) => Ct in wt ? qv(wt, Ct, { enumerable: !0, configurable: !0, writable: !0, value: Et }) : wt[Ct] = Et, Ut = (wt, Ct, Et) => Vv(wt, typeof Ct != "symbol" ? Ct + "" : Ct, Et), ii = (wt, Ct, Et) => Ct.has(wt) || Co("Cannot " + Et), H = (wt, Ct, Et) => (ii(wt, Ct, "read from private field"), Et ? Et.call(wt) : Ct.get(wt)), lt = (wt, Ct, Et) => Ct.has(wt) ? Co("Cannot add the same private member more than once") : Ct instanceof WeakSet ? Ct.add(wt) : Ct.set(wt, Et), Ue = (wt, Ct, Et, ul) => (ii(wt, Ct, "write to private field"), Ct.set(wt, Et), Et), $t = (wt, Ct, Et) => (ii(wt, Ct, "access private method"), Et);
(function(wt) {
  var Ct, Et, ul, Sa, Jn, Nr, ea, Ba, xn, ta, Dn, un, ra, Ia, Aa, Zr, si, Ca, cl, Fr, vr, xa, zr, qn, Er, Pr, sr, Yr, cn, dn, Kr, Vn, gn, dl, gl, fr, oi, ui, Da, qa, vl, Xr, wr, na, Va, fl, pl, ci, aa, Wr, vn, hl, Fa, di, gi;
  typeof window != "undefined" && ((ul = (Et = (Ct = window.__svelte) != null ? Ct : window.__svelte = {}).v) != null ? ul : Et.v = /* @__PURE__ */ new Set()).add("5");
  const Wa = "[!", fn = {}, Yt = Symbol(), xo = !1;
  var la = Array.isArray, Do = Array.prototype.indexOf, bl = Array.from, Ma = Object.keys, pn = Object.defineProperty, hn = Object.getOwnPropertyDescriptor, vi = Object.getOwnPropertyDescriptors, fi = Object.prototype, qo = Array.prototype, La = Object.getPrototypeOf, pi = Object.isExtensible;
  const bn = () => {
  };
  function Vo(t) {
    return t();
  }
  function Ga(t) {
    for (var r = 0; r < t.length; r++) t[r]();
  }
  const ia = 16, Oa = 32, hi = 64, Sr = 256, ml = 512, tr = 1024, Qr = 2048, mn = 4096, Mr = 8192, Fn = 16384, kl = 32768, sa = 65536, Fo = 1 << 17, bi = 1 << 19, _l = 1 << 21, Wo = 1 << 22, kn = 1 << 23, jr = Symbol("$state"), mi = Symbol("legacy props"), Mo = Symbol(""), yl = new class extends Error {
    constructor() {
      super(...arguments), Ut(this, "name", "StaleReactionError"), Ut(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
    }
  }();
  function ki(t) {
    throw new Error("https://svelte.dev/e/lifecycle_outside_component");
  }
  function oa(t) {
    console.warn("https://svelte.dev/e/hydration_mismatch");
  }
  let Je, Ne = !1;
  function nr(t) {
    Ne = t;
  }
  function Qt(t) {
    if (t === null) throw oa(), fn;
    return Je = t;
  }
  function Lr() {
    return Qt(Ir(Je));
  }
  function P(t) {
    if (Ne) {
      if (Ir(Je) !== null) throw oa(), fn;
      Je = t;
    }
  }
  function Pl(t = 1) {
    if (Ne) {
      for (var r = t, n = Je; r--; ) n = Ir(n);
      Je = n;
    }
  }
  function Ta(t = !0) {
    for (var r = 0, n = Je; ; ) {
      if (n.nodeType === 8) {
        var a = n.data;
        if (a === "]") {
          if (r === 0) return n;
          r -= 1;
        } else a !== "[" && a !== Wa || (r += 1);
      }
      var s = Ir(n);
      t && n.remove(), n = s;
    }
  }
  function _i(t) {
    if (!t || t.nodeType !== 8) throw oa(), fn;
    return t.data;
  }
  function yi(t) {
    return t === this.v;
  }
  function Na(t, r) {
    return t != t ? r == r : t !== r || t !== null && typeof t == "object" || typeof t == "function";
  }
  function Lo(t, r) {
    return t !== r;
  }
  function Pi(t) {
    return !Na(t, this.v);
  }
  let Wn = !1;
  const Go = [];
  function wl(t, r = !1, n = !1) {
    return za(t, /* @__PURE__ */ new Map(), "", Go, null, n);
  }
  function za(t, r, n, a, s = null, u = !1) {
    if (typeof t == "object" && t !== null) {
      var o = r.get(t);
      if (o !== void 0) return o;
      if (t instanceof Map) return new Map(t);
      if (t instanceof Set) return new Set(t);
      if (la(t)) {
        var i = Array(t.length);
        r.set(t, i), s !== null && r.set(s, i);
        for (var l = 0; l < t.length; l += 1) {
          var d = t[l];
          l in t && (i[l] = za(d, r, n, a, null, u));
        }
        return i;
      }
      if (La(t) === fi) {
        for (var c in i = {}, r.set(t, i), s !== null && r.set(s, i), t) i[c] = za(t[c], r, n, a, null, u);
        return i;
      }
      if (t instanceof Date) return structuredClone(t);
      if (typeof t.toJSON == "function" && !u) return za(t.toJSON(), r, n, a, t);
    }
    if (t instanceof EventTarget) return t;
    try {
      return structuredClone(t);
    } catch {
      return t;
    }
  }
  let xt = null;
  function Mn(t) {
    xt = t;
  }
  function ua(t) {
    return wi().get(t);
  }
  function ca(t, r) {
    return wi().set(t, r), r;
  }
  function $e(t, r = !1, n) {
    xt = { p: xt, c: null, e: null, s: t, x: null, l: Wn && !r ? { s: null, u: null, $: [] } : null };
  }
  function Ze(t) {
    var r = xt, n = r.e;
    if (n !== null) for (var a of (r.e = null, n)) Yi(a);
    return t !== void 0 && (r.x = t), xt = r.p, t != null ? t : {};
  }
  function Ln() {
    return !Wn || xt !== null && xt.l === null;
  }
  function wi(t) {
    var r;
    return xt === null && ki(), (r = xt.c) != null ? r : xt.c = new Map((function(n) {
      let a = n.p;
      for (; a !== null; ) {
        const s = a.c;
        if (s !== null) return s;
        a = a.p;
      }
      return null;
    })(xt) || void 0);
  }
  const Oo = typeof requestIdleCallback == "undefined" ? (t) => setTimeout(t, 1) : requestIdleCallback;
  let Hr = [], Gn = [];
  function Si() {
    var t = Hr;
    Hr = [], Ga(t);
  }
  function Bi() {
    var t = Gn;
    Gn = [], Ga(t);
  }
  function To() {
    return Hr.length > 0 || Gn.length > 0;
  }
  function _n(t) {
    if (Hr.length === 0 && !da) {
      var r = Hr;
      queueMicrotask(() => {
        r === Hr && Si();
      });
    }
    Hr.push(t);
  }
  function No() {
    Hr.length > 0 && Si(), Gn.length > 0 && Bi();
  }
  const zo = /* @__PURE__ */ new WeakMap();
  function Ii(t) {
    var r = it;
    if (r === null) return ct.f |= kn, t;
    if ((r.f & kl) === 0) {
      if (!(128 & r.f)) throw !r.parent && t instanceof Error && Ai(t), t;
      r.b.error(t);
    } else On(t, r);
  }
  function On(t, r) {
    for (; r !== null; ) {
      if (128 & r.f) try {
        return void r.b.error(t);
      } catch (n) {
        t = n;
      }
      r = r.parent;
    }
    throw t instanceof Error && Ai(t), t;
  }
  function Ai(t) {
    const r = zo.get(t);
    r && (pn(t, "message", { value: r.message }), pn(t, "stack", { value: r.stack }));
  }
  const Sl = /* @__PURE__ */ new Set();
  let Xt = null, Bl = /* @__PURE__ */ new Set(), yn = [], Ea = null, Il = !1, da = !1;
  Sa = /* @__PURE__ */ new WeakMap(), Jn = /* @__PURE__ */ new WeakMap(), Nr = /* @__PURE__ */ new WeakMap(), ea = /* @__PURE__ */ new WeakMap(), Ba = /* @__PURE__ */ new WeakMap(), xn = /* @__PURE__ */ new WeakMap(), ta = /* @__PURE__ */ new WeakMap(), Dn = /* @__PURE__ */ new WeakMap(), un = /* @__PURE__ */ new WeakMap(), ra = /* @__PURE__ */ new WeakMap(), Ia = /* @__PURE__ */ new WeakMap(), Aa = /* @__PURE__ */ new WeakMap(), Zr = /* @__PURE__ */ new WeakSet(), si = function(t) {
    var r;
    t.f ^= tr;
    for (var n = t.first; n !== null; ) {
      var a = n.f, s = !!(96 & a);
      if (!(s && (a & tr) !== 0 || (a & Mr) !== 0 || this.skipped_effects.has(n)) && n.fn !== null) {
        s ? n.f ^= tr : 4 & a ? H(this, un).push(n) : (a & tr) === 0 && ((a & Wo) !== 0 ? ((r = n.b) != null && r.is_pending() ? H(this, ta) : H(this, xn)).push(n) : Ra(n) && ((n.f & ia) !== 0 && H(this, ra).push(n), En(n)));
        var u = n.first;
        if (u !== null) {
          n = u;
          continue;
        }
      }
      var o = n.parent;
      for (n = n.next; n === null && o !== null; ) n = o.next, o = o.parent;
    }
  }, Ca = function(t) {
    for (const r of t)
      ((r.f & Qr) !== 0 ? H(this, Ia) : H(this, Aa)).push(r), ir(r, tr);
    t.length = 0;
  }, cl = function() {
    if (!H(this, Ba)) for (const t of H(this, Jn)) t();
    H(this, Jn).clear();
  };
  let Pn = class li {
    constructor() {
      lt(this, Zr), Ut(this, "current", /* @__PURE__ */ new Map()), lt(this, Sa, /* @__PURE__ */ new Map()), lt(this, Jn, /* @__PURE__ */ new Set()), lt(this, Nr, 0), lt(this, ea, null), lt(this, Ba, !1), lt(this, xn, []), lt(this, ta, []), lt(this, Dn, []), lt(this, un, []), lt(this, ra, []), lt(this, Ia, []), lt(this, Aa, []), Ut(this, "skipped_effects", /* @__PURE__ */ new Set());
    }
    process(r) {
      var n;
      yn = [];
      for (const u of r) $t(this, Zr, si).call(this, u);
      if (H(this, xn).length === 0 && H(this, Nr) === 0) {
        $t(this, Zr, cl).call(this);
        var a = H(this, Dn), s = H(this, un);
        Ue(this, Dn, []), Ue(this, un, []), Ue(this, ra, []), Xt = null, xi(a), xi(s), Xt === null ? Xt = this : Sl.delete(this), (n = H(this, ea)) == null || n.resolve();
      } else $t(this, Zr, Ca).call(this, H(this, Dn)), $t(this, Zr, Ca).call(this, H(this, un)), $t(this, Zr, Ca).call(this, H(this, ra));
      for (const u of H(this, xn)) En(u);
      for (const u of H(this, ta)) En(u);
      Ue(this, xn, []), Ue(this, ta, []);
    }
    capture(r, n) {
      H(this, Sa).has(r) || H(this, Sa).set(r, n), this.current.set(r, r.v);
    }
    activate() {
      Xt = this;
    }
    deactivate() {
      Xt = null;
      for (const r of Bl) if (Bl.delete(r), r(), Xt !== null) break;
    }
    neuter() {
      Ue(this, Ba, !0);
    }
    flush() {
      yn.length > 0 ? Ci() : $t(this, Zr, cl).call(this), Xt === this && (H(this, Nr) === 0 && Sl.delete(this), this.deactivate());
    }
    increment() {
      Ue(this, Nr, H(this, Nr) + 1);
    }
    decrement() {
      if (Ue(this, Nr, H(this, Nr) - 1), H(this, Nr) === 0) {
        for (const r of H(this, Ia)) ir(r, Qr), Tn(r);
        for (const r of H(this, Aa)) ir(r, mn), Tn(r);
        Ue(this, Dn, []), Ue(this, un, []), this.flush();
      } else this.deactivate();
    }
    add_callback(r) {
      H(this, Jn).add(r);
    }
    settled() {
      var r, n, a;
      return ((r = H(this, ea)) != null ? r : Ue(this, ea, { promise: new Promise((s, u) => {
        n = s, a = u;
      }), resolve: n, reject: a })).promise;
    }
    static ensure() {
      if (Xt === null) {
        const r = Xt = new li();
        Sl.add(Xt), da || li.enqueue(() => {
          Xt === r && r.flush();
        });
      }
      return Xt;
    }
    static enqueue(r) {
      _n(r);
    }
  };
  function m(t) {
    var r = da;
    da = !0;
    try {
      for (; ; ) {
        if (No(), yn.length === 0 && !To() && (Xt == null || Xt.flush(), yn.length === 0)) return void (Ea = null);
        Ci();
      }
    } finally {
      da = r;
    }
  }
  function Ci() {
    var t = zn;
    Il = !0;
    try {
      var r = 0;
      for (Ki(!0); yn.length > 0; ) {
        var n = Pn.ensure();
        r++ > 1e3 && Eo(), n.process(yn), en.clear();
      }
    } finally {
      Il = !1, Ki(t), Ea = null;
    }
  }
  function Eo() {
    try {
      (function() {
        throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
      })();
    } catch (t) {
      On(t, Ea);
    }
  }
  let Jr = null;
  function xi(t) {
    var r = t.length;
    if (r !== 0) {
      for (var n = 0; n < r; ) {
        var a = t[n++];
        if (!(24576 & a.f) && Ra(a) && (Jr = [], En(a), a.deps === null && a.first === null && a.nodes_start === null && (a.teardown === null && a.ac === null ? Ui(a) : a.fn = null), (Jr == null ? void 0 : Jr.length) > 0)) {
          en.clear();
          for (const s of Jr) En(s);
          Jr = [];
        }
      }
      Jr = null;
    }
  }
  function Tn(t) {
    for (var r = Ea = t; r.parent !== null; ) {
      var n = (r = r.parent).f;
      if (Il && r === it && (n & ia) !== 0) return;
      if (96 & n) {
        if ((n & tr) === 0) return;
        r.f ^= tr;
      }
    }
    yn.push(r);
  }
  function Yo(t) {
    let r, n = 0, a = tn(0);
    return () => {
      ct === null || Cr || (e(a), Qa(() => (n === 0 && (r = Ot(() => t(() => rn(a)))), n += 1, () => {
        _n(() => {
          n -= 1, n === 0 && (r == null || r(), r = void 0, rn(a));
        });
      })));
    };
  }
  class Qo {
    constructor(r, n, a) {
      lt(this, fr), Ut(this, "parent"), lt(this, Fr, !1), lt(this, vr), lt(this, xa, Ne ? Je : null), lt(this, zr), lt(this, qn), lt(this, Er), lt(this, Pr, null), lt(this, sr, null), lt(this, Yr, null), lt(this, cn, null), lt(this, dn, 0), lt(this, Kr, 0), lt(this, Vn, !1), lt(this, gn, null), lt(this, dl, () => {
        H(this, gn) && Nn(H(this, gn), H(this, dn));
      }), lt(this, gl, Yo(() => (Ue(this, gn, tn(H(this, dn))), () => {
        Ue(this, gn, null);
      }))), Ue(this, vr, r), Ue(this, zr, n), Ue(this, qn, a), this.parent = it.b, Ue(this, Fr, !!H(this, zr).pending), Ue(this, Er, an(() => {
        if (it.b = this, Ne) {
          const s = H(this, xa);
          Lr(), s.nodeType === 8 && s.data === Wa ? $t(this, fr, ui).call(this) : $t(this, fr, oi).call(this);
        } else {
          try {
            Ue(this, Pr, Ht(() => a(H(this, vr))));
          } catch (s) {
            this.error(s);
          }
          H(this, Kr) > 0 ? $t(this, fr, qa).call(this) : Ue(this, Fr, !1);
        }
      }, 589952)), Ne && Ue(this, vr, Je);
    }
    is_pending() {
      return H(this, Fr) || !!this.parent && this.parent.is_pending();
    }
    has_pending_snippet() {
      return !!H(this, zr).pending;
    }
    update_pending_count(r) {
      $t(this, fr, vl).call(this, r), Ue(this, dn, H(this, dn) + r), Bl.add(H(this, dl));
    }
    get_effect_pending() {
      return H(this, gl).call(this), e(H(this, gn));
    }
    error(r) {
      var n = H(this, zr).onerror;
      let a = H(this, zr).failed;
      if (H(this, Vn) || !n && !a) throw r;
      H(this, Pr) && (Zt(H(this, Pr)), Ue(this, Pr, null)), H(this, sr) && (Zt(H(this, sr)), Ue(this, sr, null)), H(this, Yr) && (Zt(H(this, Yr)), Ue(this, Yr, null)), Ne && (Qt(H(this, xa)), Pl(), Qt(Ta()));
      var s = !1, u = !1;
      const o = () => {
        s ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (s = !0, u && (function() {
          throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
        })(), Pn.ensure(), Ue(this, dn, 0), H(this, Yr) !== null && ln(H(this, Yr), () => {
          Ue(this, Yr, null);
        }), Ue(this, Fr, this.has_pending_snippet()), Ue(this, Pr, $t(this, fr, Da).call(this, () => (Ue(this, Vn, !1), Ht(() => H(this, qn).call(this, H(this, vr)))))), H(this, Kr) > 0 ? $t(this, fr, qa).call(this) : Ue(this, Fr, !1));
      };
      var i = ct;
      try {
        rr(null), u = !0, n == null || n(r, o), u = !1;
      } catch (l) {
        On(l, H(this, Er) && H(this, Er).parent);
      } finally {
        rr(i);
      }
      a && _n(() => {
        Ue(this, Yr, $t(this, fr, Da).call(this, () => {
          Ue(this, Vn, !0);
          try {
            return Ht(() => {
              a(H(this, vr), () => r, () => o);
            });
          } catch (l) {
            return On(l, H(this, Er).parent), null;
          } finally {
            Ue(this, Vn, !1);
          }
        }));
      });
    }
  }
  function Di(t, r, n) {
    const a = Ln() ? ga : Al;
    if (r.length !== 0) {
      var s = Xt, u = it, o = (function() {
        var l = it, d = ct, c = xt, g = Xt, b = Ne;
        if (b) var v = Je;
        return function() {
          Gr(l), rr(d), Mn(c), g == null || g.activate(), b && (nr(!0), Qt(v));
        };
      })(), i = Ne;
      Promise.all(r.map((l) => jo(l))).then((l) => {
        s == null || s.activate(), o();
        try {
          n([...t.map(a), ...l]);
        } catch (d) {
          (u.f & Fn) === 0 && On(d, u);
        }
        i && nr(!1), s == null || s.deactivate(), qi();
      }).catch((l) => {
        On(l, u);
      });
    } else n(t.map(a));
  }
  function qi() {
    Gr(null), rr(null), Mn(null);
  }
  function ga(t) {
    var r = 2050, n = ct !== null && 2 & ct.f ? ct : null;
    return it === null || n !== null && (n.f & Sr) !== 0 ? r |= Sr : it.f |= bi, { ctx: xt, deps: null, effects: null, equals: yi, f: r, fn: t, reactions: null, rv: 0, v: Yt, wv: 0, parent: n != null ? n : it, ac: null };
  }
  function jo(t, r) {
    let n = it;
    n === null && (function() {
      throw new Error("https://svelte.dev/e/async_derived_orphan");
    })();
    var a = n.b, s = void 0, u = tn(Yt), o = null, i = !ct;
    return (function(l) {
      Ar(4718592, l, !0);
    })(() => {
      var l;
      try {
        var d = t();
        o && Promise.resolve(d).catch(() => {
        });
      } catch (w) {
        d = Promise.reject(w);
      }
      var c = () => d;
      s = (l = o == null ? void 0 : o.then(c, c)) != null ? l : Promise.resolve(d), o = s;
      var g = Xt, b = a.is_pending();
      i && (a.update_pending_count(1), b || g.increment());
      const v = (w, h = void 0) => {
        o = null, b || g.activate(), h ? h !== yl && (u.f |= kn, Nn(u, h)) : ((u.f & kn) !== 0 && (u.f ^= kn), Nn(u, w)), i && (a.update_pending_count(-1), b || g.decrement()), qi();
      };
      if (s.then(v, (w) => v(null, w || "unknown")), g) return () => {
        queueMicrotask(() => g.neuter());
      };
    }), new Promise((l) => {
      (function d(c) {
        function g() {
          c === s ? l(u) : d(s);
        }
        c.then(g, g);
      })(s);
    });
  }
  function f(t) {
    const r = ga(t);
    return Hi(r), r;
  }
  function Al(t) {
    const r = ga(t);
    return r.equals = Pi, r;
  }
  function Vi(t) {
    var r = t.effects;
    if (r !== null) {
      t.effects = null;
      for (var n = 0; n < r.length; n += 1) Zt(r[n]);
    }
  }
  function Cl(t) {
    var r, n = it;
    Gr((function(a) {
      for (var s = a.parent; s !== null; ) {
        if (!(2 & s.f)) return s;
        s = s.parent;
      }
      return null;
    })(t));
    try {
      Vi(t), r = ns(t);
    } finally {
      Gr(n);
    }
    return r;
  }
  function Fi(t) {
    var r = Cl(t);
    t.equals(r) || (t.v = r, t.wv = ts()), wn || ir(t, !sn && (t.f & Sr) === 0 || t.deps === null ? tr : mn);
  }
  Fr = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakMap(), xa = /* @__PURE__ */ new WeakMap(), zr = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), Er = /* @__PURE__ */ new WeakMap(), Pr = /* @__PURE__ */ new WeakMap(), sr = /* @__PURE__ */ new WeakMap(), Yr = /* @__PURE__ */ new WeakMap(), cn = /* @__PURE__ */ new WeakMap(), dn = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ new WeakMap(), Vn = /* @__PURE__ */ new WeakMap(), gn = /* @__PURE__ */ new WeakMap(), dl = /* @__PURE__ */ new WeakMap(), gl = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakSet(), oi = function() {
    try {
      Ue(this, Pr, Ht(() => H(this, qn).call(this, H(this, vr))));
    } catch (t) {
      this.error(t);
    }
    Ue(this, Fr, !1);
  }, ui = function() {
    const t = H(this, zr).pending;
    t && (Ue(this, sr, Ht(() => t(H(this, vr)))), Pn.enqueue(() => {
      Ue(this, Pr, $t(this, fr, Da).call(this, () => (Pn.ensure(), Ht(() => H(this, qn).call(this, H(this, vr)))))), H(this, Kr) > 0 ? $t(this, fr, qa).call(this) : (ln(H(this, sr), () => {
        Ue(this, sr, null);
      }), Ue(this, Fr, !1));
    }));
  }, Da = function(t) {
    var r = it, n = ct, a = xt;
    Gr(H(this, Er)), rr(H(this, Er)), Mn(H(this, Er).ctx);
    try {
      return t();
    } catch (s) {
      return Ii(s), null;
    } finally {
      Gr(r), rr(n), Mn(a);
    }
  }, qa = function() {
    const t = H(this, zr).pending;
    H(this, Pr) !== null && (Ue(this, cn, document.createDocumentFragment()), (function(r, n) {
      for (var a = r.nodes_start, s = r.nodes_end; a !== null; ) {
        var u = a === s ? null : Ir(a);
        n.append(a), a = u;
      }
    })(H(this, Pr), H(this, cn))), H(this, sr) === null && Ue(this, sr, Ht(() => t(H(this, vr))));
  }, vl = function(t) {
    var r;
    this.has_pending_snippet() ? (Ue(this, Kr, H(this, Kr) + t), H(this, Kr) === 0 && (Ue(this, Fr, !1), H(this, sr) && ln(H(this, sr), () => {
      Ue(this, sr, null);
    }), H(this, cn) && (H(this, vr).before(H(this, cn)), Ue(this, cn, null)))) : this.parent && $t(r = this.parent, fr, vl).call(r, t);
  };
  const en = /* @__PURE__ */ new Map();
  function tn(t, r) {
    return { f: 0, v: t, reactions: null, equals: yi, rv: 0, wv: 0 };
  }
  function qe(t, r) {
    const n = tn(t);
    return Hi(n), n;
  }
  function xl(t, r = !1, n = !0) {
    var a, s;
    const u = tn(t);
    return r || (u.equals = Pi), Wn && n && xt !== null && xt.l !== null && ((s = (a = xt.l).s) != null ? s : a.s = []).push(u), u;
  }
  function U(t, r, n = !1) {
    return ct !== null && (!Cr || (ct.f & Fo) !== 0) && Ln() && 4325394 & ct.f && !(pr != null && pr.includes(t)) && (function() {
      throw new Error("https://svelte.dev/e/state_unsafe_mutation");
    })(), Nn(t, n ? rt(r) : r);
  }
  function Nn(t, r) {
    if (!t.equals(r)) {
      var n = t.v;
      wn ? en.set(t, r) : en.set(t, n), t.v = r, Pn.ensure().capture(t, n), 2 & t.f && ((t.f & Qr) !== 0 && Cl(t), ir(t, (t.f & Sr) === 0 ? tr : mn)), t.wv = ts(), Wi(t, Qr), !Ln() || it === null || (it.f & tr) === 0 || 96 & it.f || (hr === null ? (function(a) {
        hr = a;
      })([t]) : hr.push(t));
    }
    return r;
  }
  function rn(t) {
    U(t, t.v + 1);
  }
  function Wi(t, r) {
    var n = t.reactions;
    if (n !== null) for (var a = Ln(), s = n.length, u = 0; u < s; u++) {
      var o = n[u], i = o.f;
      if (a || o !== it) {
        var l = (i & Qr) === 0;
        l && ir(o, r), 2 & i ? Wi(o, mn) : l && ((i & ia) !== 0 && Jr !== null && Jr.push(o), Tn(o));
      }
    }
  }
  function rt(t) {
    if (typeof t != "object" || t === null || jr in t) return t;
    const r = La(t);
    if (r !== fi && r !== qo) return t;
    var n = /* @__PURE__ */ new Map(), a = la(t), s = qe(0), u = Rr, o = (i) => {
      if (Rr === u) return i();
      var l = ct, d = Rr;
      rr(null), es(u);
      var c = i();
      return rr(l), es(d), c;
    };
    return a && n.set("length", qe(t.length)), new Proxy(t, { defineProperty(i, l, d) {
      "value" in d && d.configurable !== !1 && d.enumerable !== !1 && d.writable !== !1 || (function() {
        throw new Error("https://svelte.dev/e/state_descriptors_fixed");
      })();
      var c = n.get(l);
      return c === void 0 ? c = o(() => {
        var g = qe(d.value);
        return n.set(l, g), g;
      }) : U(c, d.value, !0), !0;
    }, deleteProperty(i, l) {
      var d = n.get(l);
      if (d === void 0) {
        if (l in i) {
          const c = o(() => qe(Yt));
          n.set(l, c), rn(s);
        }
      } else U(d, Yt), rn(s);
      return !0;
    }, get(i, l, d) {
      var c;
      if (l === jr) return t;
      var g = n.get(l), b = l in i;
      if (g !== void 0 || b && !((c = hn(i, l)) != null && c.writable) || (g = o(() => qe(rt(b ? i[l] : Yt))), n.set(l, g)), g !== void 0) {
        var v = e(g);
        return v === Yt ? void 0 : v;
      }
      return Reflect.get(i, l, d);
    }, getOwnPropertyDescriptor(i, l) {
      var d = Reflect.getOwnPropertyDescriptor(i, l);
      if (d && "value" in d) {
        var c = n.get(l);
        c && (d.value = e(c));
      } else if (d === void 0) {
        var g = n.get(l), b = g == null ? void 0 : g.v;
        if (g !== void 0 && b !== Yt) return { enumerable: !0, configurable: !0, value: b, writable: !0 };
      }
      return d;
    }, has(i, l) {
      var d;
      if (l === jr) return !0;
      var c = n.get(l), g = c !== void 0 && c.v !== Yt || Reflect.has(i, l);
      return (c !== void 0 || it !== null && (!g || (d = hn(i, l)) != null && d.writable)) && (c === void 0 && (c = o(() => qe(g ? rt(i[l]) : Yt)), n.set(l, c)), e(c) === Yt) ? !1 : g;
    }, set(i, l, d, c) {
      var g, b = n.get(l), v = l in i;
      if (a && l === "length") for (var w = d; w < b.v; w += 1) {
        var h = n.get(w + "");
        h !== void 0 ? U(h, Yt) : w in i && (h = o(() => qe(Yt)), n.set(w + "", h));
      }
      b === void 0 ? v && !((g = hn(i, l)) != null && g.writable) || (U(b = o(() => qe(void 0)), rt(d)), n.set(l, b)) : (v = b.v !== Yt, U(b, o(() => rt(d))));
      var y = Reflect.getOwnPropertyDescriptor(i, l);
      if (y != null && y.set && y.set.call(c, d), !v) {
        if (a && typeof l == "string") {
          var I = n.get("length"), D = Number(l);
          Number.isInteger(D) && D >= I.v && U(I, D + 1);
        }
        rn(s);
      }
      return !0;
    }, ownKeys(i) {
      e(s);
      var l = Reflect.ownKeys(i).filter((g) => {
        var b = n.get(g);
        return b === void 0 || b.v !== Yt;
      });
      for (var [d, c] of n) c.v === Yt || d in i || l.push(d);
      return l;
    }, setPrototypeOf() {
      (function() {
        throw new Error("https://svelte.dev/e/state_prototype_fixed");
      })();
    } });
  }
  function Mi(t) {
    try {
      if (t !== null && typeof t == "object" && jr in t) return t[jr];
    } catch {
    }
    return t;
  }
  function Ro(t, r) {
    return Object.is(Mi(t), Mi(r));
  }
  var Li, Gi, Oi, Ti;
  function Dl() {
    if (Li === void 0) {
      Li = window, Gi = /Firefox/.test(navigator.userAgent);
      var t = Element.prototype, r = Node.prototype, n = Text.prototype;
      Oi = hn(r, "firstChild").get, Ti = hn(r, "nextSibling").get, pi(t) && (t.__click = void 0, t.__className = void 0, t.__attributes = null, t.__style = void 0, t.__e = void 0), pi(n) && (n.__t = void 0);
    }
  }
  function Br(t = "") {
    return document.createTextNode(t);
  }
  function lr(t) {
    return Oi.call(t);
  }
  function Ir(t) {
    return Ti.call(t);
  }
  function S(t, r) {
    if (!Ne) return lr(t);
    var n = lr(Je);
    if (n === null) n = Je.appendChild(Br());
    else if (r && n.nodeType !== 3) {
      var a = Br();
      return n == null || n.before(a), Qt(a), a;
    }
    return Qt(n), n;
  }
  function se(t, r = !1) {
    if (!Ne) {
      var n = lr(t);
      return n instanceof Comment && n.data === "" ? Ir(n) : n;
    }
    if (r && (Je == null ? void 0 : Je.nodeType) !== 3) {
      var a = Br();
      return Je == null || Je.before(a), Qt(a), a;
    }
    return Je;
  }
  function W(t, r = 1, n = !1) {
    let a = Ne ? Je : t;
    for (var s; r--; ) s = a, a = Ir(a);
    if (!Ne) return a;
    if (n && (a == null ? void 0 : a.nodeType) !== 3) {
      var u = Br();
      return a === null ? s == null || s.after(u) : a.before(u), Qt(u), u;
    }
    return Qt(a), a;
  }
  function Ni(t) {
    t.textContent = "";
  }
  function Uo(t, r) {
    if (r) {
      const n = document.body;
      t.autofocus = !0, _n(() => {
        document.activeElement === n && t.focus();
      });
    }
  }
  let zi = !1;
  function ql(t) {
    var r = ct, n = it;
    rr(null), Gr(null);
    try {
      return t();
    } finally {
      rr(r), Gr(n);
    }
  }
  function Ei(t) {
    it === null && ct === null && (function() {
      throw new Error("https://svelte.dev/e/effect_orphan");
    })(), ct !== null && (ct.f & Sr) !== 0 && it === null && (function() {
      throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
    })(), wn && (function() {
      throw new Error("https://svelte.dev/e/effect_in_teardown");
    })();
  }
  function Ar(t, r, n, a = !0) {
    var s, u = it;
    u !== null && (u.f & Mr) !== 0 && (t |= Mr);
    var o = { ctx: xt, deps: null, nodes_start: null, nodes_end: null, f: t | Qr, first: null, fn: r, last: null, next: null, parent: u, b: u && u.b, prev: null, teardown: null, transitions: null, wv: 0, ac: null };
    if (n) try {
      En(o), o.f |= kl;
    } catch (d) {
      throw Zt(o), d;
    }
    else r !== null && Tn(o);
    if (a) {
      var i = o;
      if (n && i.deps === null && i.teardown === null && i.nodes_start === null && i.first === i.last && (i.f & bi) === 0 && (i = i.first), i !== null && (i.parent = u, u !== null && (function(d, c) {
        var g = c.last;
        g === null ? c.last = c.first = d : (g.next = d, d.prev = g, c.last = d);
      })(i, u), ct !== null && 2 & ct.f && (t & hi) === 0)) {
        var l = ct;
        ((s = l.effects) != null ? s : l.effects = []).push(i);
      }
    }
    return o;
  }
  function Vl(t) {
    const r = Ar(8, null, !1);
    return ir(r, tr), r.teardown = t, r;
  }
  function Xe(t) {
    var r;
    Ei();
    var n = it.f;
    if (!(!ct && (n & Oa) !== 0 && (n & kl) === 0)) return Yi(t);
    var a = xt;
    ((r = a.e) != null ? r : a.e = []).push(t);
  }
  function Yi(t) {
    return Ar(1048580, t, !1);
  }
  function nn(t) {
    return Ei(), Ar(1048584, t, !0);
  }
  function Ya(t) {
    return Ar(4, t, !1);
  }
  function Qa(t, r = 0) {
    return Ar(8 | r, t, !0);
  }
  function we(t, r = [], n = []) {
    Di(r, n, (a) => {
      Ar(8, () => t(...a.map(e)), !0);
    });
  }
  function an(t, r = 0) {
    return Ar(ia | r, t, !0);
  }
  function Ht(t, r = !0) {
    return Ar(524320, t, !0, r);
  }
  function Qi(t) {
    var r = t.teardown;
    if (r !== null) {
      const n = wn, a = ct;
      Xi(!0), rr(null);
      try {
        r.call(null);
      } finally {
        Xi(n), rr(a);
      }
    }
  }
  function ji(t, r = !1) {
    var n = t.first;
    for (t.first = t.last = null; n !== null; ) {
      const s = n.ac;
      s !== null && ql(() => {
        s.abort(yl);
      });
      var a = n.next;
      (n.f & hi) !== 0 ? n.parent = null : Zt(n, r), n = a;
    }
  }
  function Zt(t, r = !0) {
    var n = !1;
    (r || 262144 & t.f) && t.nodes_start !== null && t.nodes_end !== null && (Ri(t.nodes_start, t.nodes_end), n = !0), ji(t, r && !n), Ua(t, 0), ir(t, Fn);
    var a = t.transitions;
    if (a !== null) for (const u of a) u.stop();
    Qi(t);
    var s = t.parent;
    s !== null && s.first !== null && Ui(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes_start = t.nodes_end = t.ac = null;
  }
  function Ri(t, r) {
    for (; t !== null; ) {
      var n = t === r ? null : Ir(t);
      t.remove(), t = n;
    }
  }
  function Ui(t) {
    var r = t.parent, n = t.prev, a = t.next;
    n !== null && (n.next = a), a !== null && (a.prev = n), r !== null && (r.first === t && (r.first = a), r.last === t && (r.last = n));
  }
  function ln(t, r) {
    var n = [];
    Fl(t, n, !0), $i(n, () => {
      Zt(t), r && r();
    });
  }
  function $i(t, r) {
    var n = t.length;
    if (n > 0) {
      var a = () => --n || r();
      for (var s of t) s.out(a);
    } else r();
  }
  function Fl(t, r, n) {
    if ((t.f & Mr) === 0) {
      if (t.f ^= Mr, t.transitions !== null) for (const u of t.transitions) (u.is_global || n) && r.push(u);
      for (var a = t.first; a !== null; ) {
        var s = a.next;
        Fl(a, r, ((a.f & sa) !== 0 || (a.f & Oa) !== 0) && n), a = s;
      }
    }
  }
  function ja(t) {
    Zi(t, !0);
  }
  function Zi(t, r) {
    if ((t.f & Mr) !== 0) {
      t.f ^= Mr, (t.f & tr) === 0 && (ir(t, Qr), Tn(t));
      for (var n = t.first; n !== null; ) {
        var a = n.next;
        Zi(n, ((n.f & sa) !== 0 || (n.f & Oa) !== 0) && r), n = a;
      }
      if (t.transitions !== null) for (const s of t.transitions) (s.is_global || r) && s.in();
    }
  }
  let zn = !1;
  function Ki(t) {
    zn = t;
  }
  let wn = !1;
  function Xi(t) {
    wn = t;
  }
  let ct = null, Cr = !1;
  function rr(t) {
    ct = t;
  }
  let it = null;
  function Gr(t) {
    it = t;
  }
  let pr = null;
  function Hi(t) {
    ct !== null && (pr === null ? pr = [t] : pr.push(t));
  }
  let ar = null, or = 0, hr = null, Ji = 1, va = 0, Rr = va;
  function es(t) {
    Rr = t;
  }
  let sn = !1;
  function ts() {
    return ++Ji;
  }
  function Ra(t) {
    var r, n, a = t.f;
    if ((a & Qr) !== 0) return !0;
    if ((a & mn) !== 0) {
      var s = t.deps, u = (a & Sr) !== 0;
      if (s !== null) {
        var o, i, l = (a & ml) !== 0, d = u && it !== null && !sn, c = s.length;
        if ((l || d) && (it === null || (it.f & Fn) === 0)) {
          var g = t, b = g.parent;
          for (o = 0; o < c; o++) i = s[o], !l && ((r = i == null ? void 0 : i.reactions) != null && r.includes(g)) || ((n = i.reactions) != null ? n : i.reactions = []).push(g);
          l && (g.f ^= ml), d && b !== null && (b.f & Sr) === 0 && (g.f ^= Sr);
        }
        for (o = 0; o < c; o++) if (Ra(i = s[o]) && Fi(i), i.wv > t.wv) return !0;
      }
      u && (it === null || sn) || ir(t, tr);
    }
    return !1;
  }
  function rs(t, r, n = !0) {
    var a = t.reactions;
    if (a !== null && !(pr != null && pr.includes(t))) for (var s = 0; s < a.length; s++) {
      var u = a[s];
      2 & u.f ? rs(u, r, !1) : r === u && (n ? ir(u, Qr) : (u.f & tr) !== 0 && ir(u, mn), Tn(u));
    }
  }
  function ns(t) {
    var r, n, a = ar, s = or, u = hr, o = ct, i = sn, l = pr, d = xt, c = Cr, g = Rr, b = t.f;
    ar = null, or = 0, hr = null, sn = (b & Sr) !== 0 && (Cr || !zn || ct === null), ct = 96 & b ? null : t, pr = null, Mn(t.ctx), Cr = !1, Rr = ++va, t.ac !== null && (ql(() => {
      t.ac.abort(yl);
    }), t.ac = null);
    try {
      t.f |= _l;
      var v = (0, t.fn)(), w = t.deps;
      if (ar !== null) {
        var h;
        if (Ua(t, or), w !== null && or > 0) for (w.length = or + ar.length, h = 0; h < ar.length; h++) w[or + h] = ar[h];
        else t.deps = w = ar;
        if (!sn || 2 & b && t.reactions !== null) for (h = or; h < w.length; h++) ((n = (r = w[h]).reactions) != null ? n : r.reactions = []).push(t);
      } else w !== null && or < w.length && (Ua(t, or), w.length = or);
      if (Ln() && hr !== null && !Cr && w !== null && !(6146 & t.f)) for (h = 0; h < hr.length; h++) rs(hr[h], t);
      return o !== null && o !== t && (va++, hr !== null && (u === null ? u = hr : u.push(...hr))), (t.f & kn) !== 0 && (t.f ^= kn), v;
    } catch (y) {
      return Ii(y);
    } finally {
      t.f ^= _l, ar = a, or = s, hr = u, ct = o, sn = i, pr = l, Mn(d), Cr = c, Rr = g;
    }
  }
  function $o(t, r) {
    let n = r.reactions;
    if (n !== null) {
      var a = Do.call(n, t);
      if (a !== -1) {
        var s = n.length - 1;
        s === 0 ? n = r.reactions = null : (n[a] = n[s], n.pop());
      }
    }
    n === null && 2 & r.f && (ar === null || !ar.includes(r)) && (ir(r, mn), 768 & r.f || (r.f ^= ml), Vi(r), Ua(r, 0));
  }
  function Ua(t, r) {
    var n = t.deps;
    if (n !== null) for (var a = r; a < n.length; a++) $o(t, n[a]);
  }
  function En(t) {
    var r = t.f;
    if ((r & Fn) === 0) {
      ir(t, tr);
      var n = it, a = zn;
      it = t, zn = !0;
      try {
        (r & ia) !== 0 ? (function(u) {
          for (var o = u.first; o !== null; ) {
            var i = o.next;
            (o.f & Oa) === 0 && Zt(o), o = i;
          }
        })(t) : ji(t), Qi(t);
        var s = ns(t);
        t.teardown = typeof s == "function" ? s : null, t.wv = Ji;
      } finally {
        zn = a, it = n;
      }
    }
  }
  async function as() {
    await Promise.resolve(), m();
  }
  function e(t) {
    var r, n = !!(2 & t.f);
    if (ct === null || Cr) {
      if (n && t.deps === null && t.effects === null) {
        var a = t, s = a.parent;
        s !== null && (s.f & Sr) === 0 && (a.f ^= Sr);
      }
    } else if (!(it !== null && (it.f & Fn) !== 0) && !(pr != null && pr.includes(t))) {
      var u = ct.deps;
      if ((ct.f & _l) !== 0) t.rv < va && (t.rv = va, ar === null && u !== null && u[or] === t ? or++ : ar === null ? ar = [t] : sn && ar.includes(t) || ar.push(t));
      else {
        ((r = ct.deps) != null ? r : ct.deps = []).push(t);
        var o = t.reactions;
        o === null ? t.reactions = [ct] : o.includes(ct) || o.push(ct);
      }
    }
    if (wn) {
      if (en.has(t)) return en.get(t);
      if (n) {
        var i = (a = t).v;
        return ((a.f & tr) === 0 && a.reactions !== null || ls(a)) && (i = Cl(a)), en.set(a, i), i;
      }
    } else n && Ra(a = t) && Fi(a);
    if ((t.f & kn) !== 0) throw t.v;
    return t.v;
  }
  function ls(t) {
    if (t.v === Yt) return !0;
    if (t.deps === null) return !1;
    for (const r of t.deps)
      if (en.has(r) || 2 & r.f && ls(r)) return !0;
    return !1;
  }
  function Ot(t) {
    var r = Cr;
    try {
      return Cr = !0, t();
    } finally {
      Cr = r;
    }
  }
  const Zo = -7169;
  function ir(t, r) {
    t.f = t.f & Zo | r;
  }
  function is(t) {
    if (typeof t == "object" && t && !(t instanceof EventTarget)) {
      if (jr in t) Wl(t);
      else if (!Array.isArray(t)) for (let r in t) {
        const n = t[r];
        typeof n == "object" && n && jr in n && Wl(n);
      }
    }
  }
  function Wl(t, r = /* @__PURE__ */ new Set()) {
    if (!(typeof t != "object" || t === null || t instanceof EventTarget || r.has(t))) {
      r.add(t), t instanceof Date && t.getTime();
      for (let a in t) try {
        Wl(t[a], r);
      } catch {
      }
      const n = La(t);
      if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
        const a = vi(n);
        for (let s in a) {
          const u = a[s].get;
          if (u) try {
            u.call(t);
          } catch {
          }
        }
      }
    }
  }
  const ss = /* @__PURE__ */ new Set(), Ml = /* @__PURE__ */ new Set();
  function os(t, r, n, a = {}) {
    function s(u) {
      if (a.capture || fa.call(r, u), !u.cancelBubble) return ql(() => n == null ? void 0 : n.call(this, u));
    }
    return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? _n(() => {
      r.addEventListener(t, s, a);
    }) : r.addEventListener(t, s, a), s;
  }
  function xr(t) {
    for (var r = 0; r < t.length; r++) ss.add(t[r]);
    for (var n of Ml) n(t);
  }
  let us = null;
  function fa(t) {
    var r, n = this, a = n.ownerDocument, s = t.type, u = ((r = t.composedPath) == null ? void 0 : r.call(t)) || [], o = u[0] || t.target;
    us = t;
    var i = 0, l = us === t && t.__root;
    if (l) {
      var d = u.indexOf(l);
      if (d !== -1 && (n === document || n === window)) return void (t.__root = n);
      var c = u.indexOf(n);
      if (c === -1) return;
      d <= c && (i = d);
    }
    if ((o = u[i] || t.target) !== n) {
      pn(t, "currentTarget", { configurable: !0, get: () => o || a });
      var g = ct, b = it;
      rr(null), Gr(null);
      try {
        for (var v, w = []; o !== null; ) {
          var h = o.assignedSlot || o.parentNode || o.host || null;
          try {
            var y = o["__" + s];
            if (y != null && (!o.disabled || t.target === o)) if (la(y)) {
              var [I, ...D] = y;
              I.apply(o, [t, ...D]);
            } else y.call(o, t);
          } catch (C) {
            v ? w.push(C) : v = C;
          }
          if (t.cancelBubble || h === n || h === null) break;
          o = h;
        }
        if (v) {
          for (let C of w) queueMicrotask(() => {
            throw C;
          });
          throw v;
        }
      } finally {
        t.__root = n, delete t.currentTarget, rr(g), Gr(b);
      }
    }
  }
  function Ll(t) {
    var r = document.createElement("template");
    return r.innerHTML = t.replaceAll("<!>", "<!---->"), r.content;
  }
  function ur(t, r) {
    var n = it;
    n.nodes_start === null && (n.nodes_start = t, n.nodes_end = r);
  }
  function A(t, r) {
    var n, a = !!(1 & r), s = !!(2 & r), u = !t.startsWith("<!>");
    return () => {
      if (Ne) return ur(Je, null), Je;
      n === void 0 && (n = Ll(u ? t : "<!>" + t), a || (n = lr(n)));
      var o = s || Gi ? document.importNode(n, !0) : n.cloneNode(!0);
      return a ? ur(lr(o), o.lastChild) : ur(o, o), o;
    };
  }
  function Ko(t, r, n = "svg") {
    var a, s = `<${n}>${t.startsWith("<!>") ? "<!>" + t : t}</${n}>`;
    return () => {
      if (Ne) return ur(Je, null), Je;
      if (!a) {
        var u = Ll(s);
        a = lr(lr(u));
      }
      var o = a.cloneNode(!0);
      return ur(o, o), o;
    };
  }
  function $a(t, r) {
    return Ko(t, 0, "svg");
  }
  function pa(t = "") {
    if (!Ne) {
      var r = Br(t + "");
      return ur(r, r), r;
    }
    var n = Je;
    return n.nodeType !== 3 && (n.before(n = Br()), Qt(n)), ur(n, n), n;
  }
  function Be() {
    if (Ne) return ur(Je, null), Je;
    var t = document.createDocumentFragment(), r = document.createComment(""), n = Br();
    return t.append(r, n), ur(r, n), t;
  }
  function p(t, r) {
    if (Ne) return it.nodes_end = Je, void Lr();
    t !== null && t.before(r);
  }
  function Xo(t) {
    return t.endsWith("capture") && t !== "gotpointercapture" && t !== "lostpointercapture";
  }
  const Ho = ["beforeinput", "click", "change", "dblclick", "contextmenu", "focusin", "focusout", "input", "keydown", "keyup", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "pointerdown", "pointermove", "pointerout", "pointerover", "pointerup", "touchend", "touchmove", "touchstart"];
  function Jo(t) {
    return Ho.includes(t);
  }
  const eu = { formnovalidate: "formNoValidate", ismap: "isMap", nomodule: "noModule", playsinline: "playsInline", readonly: "readOnly", defaultvalue: "defaultValue", defaultchecked: "defaultChecked", srcobject: "srcObject", novalidate: "noValidate", allowfullscreen: "allowFullscreen", disablepictureinpicture: "disablePictureInPicture", disableremoteplayback: "disableRemotePlayback" };
  function tu(t) {
    var r;
    return t = t.toLowerCase(), (r = eu[t]) != null ? r : t;
  }
  const ru = ["touchstart", "touchmove"];
  function nu(t) {
    return ru.includes(t);
  }
  const au = ["textarea", "script", "style", "title"];
  function Tt(t, r) {
    var n, a = r == null ? "" : typeof r == "object" ? r + "" : r;
    a !== ((n = t.__t) != null ? n : t.__t = t.nodeValue) && (t.__t = a, t.nodeValue = a + "");
  }
  function cs(t, r) {
    return ds(t, r);
  }
  function lu(t, r) {
    var n;
    Dl(), r.intro = (n = r.intro) != null && n;
    const a = r.target, s = Ne, u = Je;
    try {
      for (var o = lr(a); o && (o.nodeType !== 8 || o.data !== "["); ) o = Ir(o);
      if (!o) throw fn;
      nr(!0), Qt(o);
      const i = ds(t, { ...r, anchor: o });
      return nr(!1), i;
    } catch (i) {
      if (i instanceof Error && i.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw i;
      return i !== fn && console.warn("Failed to hydrate: ", i), r.recover === !1 && (function() {
        throw new Error("https://svelte.dev/e/hydration_failed");
      })(), Dl(), Ni(a), nr(!1), cs(t, r);
    } finally {
      nr(s), Qt(u);
    }
  }
  const Yn = /* @__PURE__ */ new Map();
  function ds(t, { target: r, anchor: n, props: a = {}, events: s, context: u, intro: o = !0 }) {
    Dl();
    var i = /* @__PURE__ */ new Set(), l = (g) => {
      for (var b = 0; b < g.length; b++) {
        var v = g[b];
        if (!i.has(v)) {
          i.add(v);
          var w = nu(v);
          r.addEventListener(v, fa, { passive: w });
          var h = Yn.get(v);
          h === void 0 ? (document.addEventListener(v, fa, { passive: w }), Yn.set(v, 1)) : Yn.set(v, h + 1);
        }
      }
    };
    l(bl(ss)), Ml.add(l);
    var d = void 0, c = (function(g) {
      Pn.ensure();
      const b = Ar(524352, g, !0);
      return (v = {}) => new Promise((w) => {
        v.outro ? ln(b, () => {
          Zt(b), w(void 0);
        }) : (Zt(b), w(void 0));
      });
    })(() => {
      var g = n != null ? n : r.appendChild(Br());
      return (function(b, v, w) {
        new Qo(b, v, w);
      })(g, { pending: () => {
      } }, (b) => {
        if (u && ($e({}), xt.c = u), s && (a.$$events = s), Ne && ur(b, null), d = t(b, a) || {}, Ne && (it.nodes_end = Je, Je === null || Je.nodeType !== 8 || Je.data !== "]")) throw oa(), fn;
        u && Ze();
      }), () => {
        var b;
        for (var v of i) {
          r.removeEventListener(v, fa);
          var w = Yn.get(v);
          --w === 0 ? (document.removeEventListener(v, fa), Yn.delete(v)) : Yn.set(v, w);
        }
        Ml.delete(l), g !== n && ((b = g.parentNode) == null || b.removeChild(g));
      };
    });
    return Gl.set(d, c), d;
  }
  let Gl = /* @__PURE__ */ new WeakMap();
  function gs(t, r, ...n) {
    var a, s = t, u = bn;
    an(() => {
      u !== (u = r()) && (a && (Zt(a), a = null), a = Ht(() => u(s, ...n)));
    }, sa), Ne && (s = Je);
  }
  function Qn(t) {
    var r, n, a;
    xt === null && ki(), Wn && xt.l !== null ? (r = xt, a = r.l, (n = a.u) != null ? n : a.u = { a: [], b: [], m: [] }).m.push(t) : Xe(() => {
      const s = Ot(t);
      if (typeof s == "function") return s;
    });
  }
  function M(t, r, n = !1) {
    Ne && Lr();
    var a = t, s = null, u = null, o = Yt, i = !1;
    const l = (g, b = !0) => {
      i = !0, c(b, g);
    };
    function d() {
      var g = o ? s : u, b = o ? u : s;
      g && ja(g), b && ln(b, () => {
        o ? u = null : s = null;
      });
    }
    const c = (g, b) => {
      if (o === (o = g)) return;
      let v = !1;
      if (Ne) {
        const h = _i(a) === Wa;
        !!o === h && (Qt(a = Ta()), nr(!1), v = !0);
      }
      var w = a;
      o ? s != null || (s = b && Ht(() => b(w))) : u != null || (u = b && Ht(() => b(w))), d(), v && nr(!0);
    };
    an(() => {
      i = !1, r(l), i || c(null, null);
    }, n ? sa : 0), Ne && (a = Je);
  }
  function Me(t, r, n) {
    Ne && Lr();
    var a, s, u = t, o = Yt, i = Ln() ? Lo : Na;
    function l() {
      a && ln(a), a = s;
    }
    an(() => {
      if (i(o, o = r())) {
        var d = u;
        s = Ht(() => n(d)), l();
      }
    }), Ne && (u = Je);
  }
  function ha(t, r) {
    return r;
  }
  function jt(t, r, n, a, s, u = null) {
    var o = t, i = { flags: r, items: /* @__PURE__ */ new Map(), first: null };
    if (4 & r) {
      var l = t;
      o = Ne ? Qt(lr(l)) : l.appendChild(Br());
    }
    Ne && Lr();
    var d, c, g = null, b = !1, v = /* @__PURE__ */ new Map(), w = Al(() => {
      var y = n();
      return la(y) ? y : y == null ? [] : bl(y);
    });
    function h() {
      (function(y, I, D, C, V, z, L, ue, te) {
        var j, N, de, fe, Z, ee, ce, le, X, _, E = !!(8 & L), R = !!(3 & L), x = I.length, q = D.items, F = D.first, T = F, K = null, Y = [], Q = [];
        if (E) for (_ = 0; _ < x; _ += 1) le = ue(ce = I[_], _), (X = q.get(le)) !== void 0 && ((j = X.a) == null || j.measure(), (ee != null ? ee : ee = /* @__PURE__ */ new Set()).add(X));
        for (_ = 0; _ < x; _ += 1) if (le = ue(ce = I[_], _), (X = q.get(le)) !== void 0) {
          if (R && iu(X, ce, _, L), (X.e.f & Mr) !== 0 && (ja(X.e), E && ((N = X.a) == null || N.unfix(), (ee != null ? ee : ee = /* @__PURE__ */ new Set()).delete(X))), X !== T) {
            if (Z !== void 0 && Z.has(X)) {
              if (Y.length < Q.length) {
                var oe, ie = Q[0];
                K = ie.prev;
                var pe = Y[0], $ = Y[Y.length - 1];
                for (oe = 0; oe < Y.length; oe += 1) Ol(Y[oe], ie, V);
                for (oe = 0; oe < Q.length; oe += 1) Z.delete(Q[oe]);
                Or(D, pe.prev, $.next), Or(D, K, pe), Or(D, $, ie), T = ie, K = $, _ -= 1, Y = [], Q = [];
              } else Z.delete(X), Ol(X, T, V), Or(D, X.prev, X.next), Or(D, X, K === null ? D.first : K.next), Or(D, K, X), K = X;
              continue;
            }
            for (Y = [], Q = []; T !== null && T.k !== le; ) (T.e.f & Mr) === 0 && (Z != null ? Z : Z = /* @__PURE__ */ new Set()).add(T), Q.push(T), T = T.next;
            if (T === null) continue;
            X = T;
          }
          Y.push(X), K = X, T = X.next;
        } else {
          var G = C.get(le);
          if (G !== void 0) {
            C.delete(le), q.set(le, G);
            var ve = K ? K.next : T;
            Or(D, K, G), Or(D, G, ve), Ol(G, ve, V), K = G;
          } else
            K = vs(T ? T.e.nodes_start : V, D, K, K === null ? D.first : K.next, ce, le, _, z, L, te);
          q.set(le, K), Y = [], Q = [], T = K.next;
        }
        if (T !== null || Z !== void 0) {
          for (var J = Z === void 0 ? [] : bl(Z); T !== null; ) (T.e.f & Mr) === 0 && J.push(T), T = T.next;
          var ke = J.length;
          if (ke > 0) {
            var Se = 4 & L && x === 0 ? V : null;
            if (E) {
              for (_ = 0; _ < ke; _ += 1) (de = J[_].a) == null || de.measure();
              for (_ = 0; _ < ke; _ += 1) (fe = J[_].a) == null || fe.fix();
            }
            (function(ye, Ae, Ee) {
              for (var _t = ye.items, et = [], re = Ae.length, Ve = 0; Ve < re; Ve++) Fl(Ae[Ve].e, et, !0);
              var We = re > 0 && et.length === 0 && Ee !== null;
              if (We) {
                var Pe = Ee.parentNode;
                Ni(Pe), Pe.append(Ee), _t.clear(), Or(ye, Ae[0].prev, Ae[re - 1].next);
              }
              $i(et, () => {
                for (var Fe = 0; Fe < re; Fe++) {
                  var ze = Ae[Fe];
                  We || (_t.delete(ze.k), Or(ye, ze.prev, ze.next)), Zt(ze.e, !We);
                }
              });
            })(D, J, Se);
          }
        }
        E && _n(() => {
          var ye;
          if (ee !== void 0) for (X of ee) (ye = X.a) == null || ye.apply();
        });
        for (var ae of (y.first = D.first && D.first.e, y.last = K && K.e, C.values())) Zt(ae.e);
        C.clear();
      })(c, d, i, v, o, s, r, a, n), u !== null && (d.length === 0 ? g ? ja(g) : g = Ht(() => u(o)) : g !== null && ln(g, () => {
        g = null;
      }));
    }
    an(() => {
      c != null || (c = it);
      var y = (d = e(w)).length;
      if (b && y === 0) return;
      b = y === 0;
      let I = !1;
      if (Ne && _i(o) === Wa != (y === 0) && (Qt(o = Ta()), nr(!1), I = !0), Ne) {
        for (var D, C = null, V = 0; V < y; V++) {
          if (Je.nodeType === 8 && Je.data === "]") {
            o = Je, I = !0, nr(!1);
            break;
          }
          var z = d[V], L = a(z, V);
          D = vs(Je, i, C, null, z, L, V, s, r, n), i.items.set(L, D), C = D;
        }
        y > 0 && Qt(Ta());
      }
      Ne ? y === 0 && u && (g = Ht(() => u(o))) : h(), I && nr(!0), e(w);
    }), Ne && (o = Je);
  }
  function iu(t, r, n, a) {
    1 & a && Nn(t.v, r), 2 & a ? Nn(t.i, n) : t.i = n;
  }
  function vs(t, r, n, a, s, u, o, i, l, d, c) {
    var g = 1 & l ? 16 & l ? tn(s) : xl(s, !1, !1) : s, b = 2 & l ? tn(o) : o, v = { i: b, v: g, k: u, a: null, e: null, prev: n, next: a };
    try {
      return t === null && document.createDocumentFragment().append(t = Br()), v.e = Ht(() => i(t, g, b, d), Ne), v.e.prev = n && n.e, v.e.next = a && a.e, n === null ? c || (r.first = v) : (n.next = v, n.e.next = v.e), a !== null && (a.prev = v, a.e.prev = v.e), v;
    } finally {
    }
  }
  function Ol(t, r, n) {
    for (var a = t.next ? t.next.e.nodes_start : n, s = r ? r.e.nodes_start : n, u = t.e.nodes_start; u !== null && u !== a; ) {
      var o = Ir(u);
      s.before(u), u = o;
    }
  }
  function Or(t, r, n) {
    r === null ? t.first = n : (r.next = n, r.e.next = n && n.e), n !== null && (n.prev = r, n.e.prev = r && r.e);
  }
  function _e(t, r, n = !1, a = !1, s = !1) {
    var u = t, o = "";
    we(() => {
      var i, l = it;
      if (o !== (o = (i = r()) != null ? i : "")) {
        if (l.nodes_start !== null && (Ri(l.nodes_start, l.nodes_end), l.nodes_start = l.nodes_end = null), o !== "") {
          if (Ne) {
            Je.data;
            for (var d = Lr(), c = d; d !== null && (d.nodeType !== 8 || d.data !== ""); ) c = d, d = Ir(d);
            if (d === null) throw oa(), fn;
            return ur(Je, c), void (u = Qt(d));
          }
          var g = o + "";
          n ? g = `<svg>${g}</svg>` : a && (g = `<math>${g}</math>`);
          var b = Ll(g);
          if ((n || a) && (b = lr(b)), ur(lr(b), b.lastChild), n || a) for (; lr(b); ) u.before(lr(b));
          else u.before(b);
        }
      } else Ne && Lr();
    });
  }
  function fs(t, r, n, a, s) {
    var u;
    Ne && Lr();
    var o = (u = r.$$slots) == null ? void 0 : u[n], i = !1;
    o === !0 && (o = r.children, i = !0), o === void 0 || o(t, i ? () => a : a);
  }
  function su(t, r, n, a, s, u) {
    let o = Ne;
    var i, l;
    Ne && Lr();
    var d = null;
    Ne && Je.nodeType === 1 && (d = Je, Lr());
    var c, g = Ne ? Je : t;
    an(() => {
      const b = r() || null;
      var v = b === "svg" ? "http://www.w3.org/2000/svg" : null;
      b !== i && (c && (b === null ? ln(c, () => {
        c = null, l = null;
      }) : b === l ? ja(c) : Zt(c)), b && b !== l && (c = Ht(() => {
        if (ur(d = Ne ? d : v ? document.createElementNS(v, b) : document.createElement(b), d), a) {
          Ne && (h = b, au.includes(h)) && d.append(document.createComment(""));
          var w = Ne ? lr(d) : d.appendChild(Br());
          Ne && (w === null ? nr(!1) : Qt(w)), a(d, w);
        }
        var h;
        it.nodes_end = d, g.before(d);
      })), (i = b) && (l = i));
    }, sa), o && (nr(!0), Qt(g));
  }
  function ps(t, r, n) {
    Ya(() => {
      var a = Ot(() => r(t, n == null ? void 0 : n()) || {});
      if (n && (a != null && a.update)) {
        var s = !1, u = {};
        Qa(() => {
          var o = n();
          is(o), s && Na(u, o) && (u = o, a.update(o));
        }), s = !0;
      }
      if (a != null && a.destroy) return () => a.destroy();
    });
  }
  function ou(t, r) {
    var n, a = void 0;
    an(() => {
      a !== (a = r()) && (n && (Zt(n), n = null), a && (n = Ht(() => {
        Ya(() => a(t));
      })));
    });
  }
  function hs(t) {
    var r, n, a = "";
    if (typeof t == "string" || typeof t == "number") a += t;
    else if (typeof t == "object") if (Array.isArray(t)) {
      var s = t.length;
      for (r = 0; r < s; r++) t[r] && (n = hs(t[r])) && (a && (a += " "), a += n);
    } else for (n in t) t[n] && (a && (a += " "), a += n);
    return a;
  }
  function Za(t) {
    return typeof t == "object" ? (function() {
      for (var r, n, a = 0, s = "", u = arguments.length; a < u; a++) (r = arguments[a]) && (n = hs(r)) && (s && (s += " "), s += n);
      return s;
    })(t) : t != null ? t : "";
  }
  const bs = [...` 	
\r\f \v\uFEFF`];
  function ms(t, r = !1) {
    var n = r ? " !important;" : ";", a = "";
    for (var s in t) {
      var u = t[s];
      u != null && u !== "" && (a += " " + s + ": " + u + n);
    }
    return a;
  }
  function Tl(t) {
    return t[0] !== "-" || t[1] !== "-" ? t.toLowerCase() : t;
  }
  function Wt(t, r, n, a, s, u) {
    var o = t.__className;
    if (Ne || o !== n || o === void 0) {
      var i = (function(c, g, b) {
        var v = c == null ? "" : "" + c;
        if (g && (v = v ? v + " " + g : g), b) {
          for (var w in b) if (b[w]) v = v ? v + " " + w : w;
          else if (v.length) for (var h = w.length, y = 0; (y = v.indexOf(w, y)) >= 0; ) {
            var I = y + h;
            y !== 0 && !bs.includes(v[y - 1]) || I !== v.length && !bs.includes(v[I]) ? y = I : v = (y === 0 ? "" : v.substring(0, y)) + v.substring(I + 1);
          }
        }
        return v === "" ? null : v;
      })(n, a, u);
      Ne && i === t.getAttribute("class") || (i == null ? t.removeAttribute("class") : r ? t.className = i : t.setAttribute("class", i)), t.__className = n;
    } else if (u && s !== u) for (var l in u) {
      var d = !!u[l];
      s != null && d === !!s[l] || t.classList.toggle(l, d);
    }
    return u;
  }
  function Nl(t, r = {}, n, a) {
    for (var s in n) {
      var u = n[s];
      r[s] !== u && (n[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, u, a));
    }
  }
  function Rt(t, r, n, a) {
    var s = t.__style;
    if (Ne || s !== r) {
      var u = (function(o, i) {
        if (i) {
          var l, d, c = "";
          if (Array.isArray(i) ? (l = i[0], d = i[1]) : l = i, o) {
            o = String(o).replaceAll(/\s*\/\*.*?\*\/\s*/g, "").trim();
            var g = !1, b = 0, v = !1, w = [];
            l && w.push(...Object.keys(l).map(Tl)), d && w.push(...Object.keys(d).map(Tl));
            var h = 0, y = -1;
            const V = o.length;
            for (var I = 0; I < V; I++) {
              var D = o[I];
              if (v ? D === "/" && o[I - 1] === "*" && (v = !1) : g ? g === D && (g = !1) : D === "/" && o[I + 1] === "*" ? v = !0 : D === '"' || D === "'" ? g = D : D === "(" ? b++ : D === ")" && b--, !v && g === !1 && b === 0) {
                if (D === ":" && y === -1) y = I;
                else if (D === ";" || I === V - 1) {
                  if (y !== -1) {
                    var C = Tl(o.substring(h, y).trim());
                    w.includes(C) || (D !== ";" && I++, c += " " + o.substring(h, I).trim() + ";");
                  }
                  h = I + 1, y = -1;
                }
              }
            }
          }
          return l && (c += ms(l)), d && (c += ms(d, !0)), (c = c.trim()) === "" ? null : c;
        }
        return o == null ? null : String(o);
      })(r, a);
      Ne && u === t.getAttribute("style") || (u == null ? t.removeAttribute("style") : t.style.cssText = u), t.__style = r;
    } else a && (Array.isArray(a) ? (Nl(t, n == null ? void 0 : n[0], a[0]), Nl(t, n == null ? void 0 : n[1], a[1], "important")) : Nl(t, n, a));
    return a;
  }
  function jn(t, r, n = !1) {
    if (t.multiple) {
      if (r == null) return;
      if (!la(r)) return void console.warn("https://svelte.dev/e/select_multiple_invalid_value");
      for (var a of t.options) a.selected = r.includes(ks(a));
    } else {
      for (a of t.options)
        if (Ro(ks(a), r)) return void (a.selected = !0);
      n && r === void 0 || (t.selectedIndex = -1);
    }
  }
  function Ka(t) {
    var r = new MutationObserver(() => {
      jn(t, t.__value);
    });
    r.observe(t, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["value"] }), Vl(() => {
      r.disconnect();
    });
  }
  function ks(t) {
    return "__value" in t ? t.__value : t.value;
  }
  const ba = Symbol("class"), ma = Symbol("style"), _s = Symbol("is custom element"), ys = Symbol("is html");
  function Sn(t) {
    if (Ne) {
      var r, n = !1, a = () => {
        if (!n) {
          if (n = !0, t.hasAttribute("value")) {
            var s = t.value;
            Ie(t, "value", null), t.value = s;
          }
          if (t.hasAttribute("checked")) {
            var u = t.checked;
            Ie(t, "checked", null), t.checked = u;
          }
        }
      };
      t.__on_r = a, r = a, Gn.length === 0 && Oo(Bi), Gn.push(r), zi || (zi = !0, document.addEventListener("reset", (s) => {
        Promise.resolve().then(() => {
          var u;
          if (!s.defaultPrevented) for (const o of s.target.elements) (u = o.__on_r) == null || u.call(o);
        });
      }, { capture: !0 }));
    }
  }
  function Rn(t, r) {
    var n = Xa(t);
    n.value !== (n.value = r != null ? r : void 0) && (t.value !== r || r === 0 && t.nodeName === "PROGRESS") && (t.value = r != null ? r : "");
  }
  function ka(t, r) {
    var n = Xa(t);
    n.checked !== (n.checked = r != null ? r : void 0) && (t.checked = r);
  }
  function uu(t, r) {
    r ? t.hasAttribute("selected") || t.setAttribute("selected", "") : t.removeAttribute("selected");
  }
  function Ie(t, r, n, a) {
    var s = Xa(t);
    Ne && (s[r] = t.getAttribute(r), r === "src" || r === "srcset" || r === "href" && t.nodeName === "LINK") || s[r] !== (s[r] = n) && (r === "loading" && (t[Mo] = n), n == null ? t.removeAttribute(r) : typeof n != "string" && ws(t).includes(r) ? t[r] = n : t.setAttribute(r, n));
  }
  function cu(t, r, n = [], a = [], s, u = !1, o = !1) {
    Di(n, a, (i) => {
      var l = void 0, d = {}, c = t.nodeName === "SELECT", g = !1;
      if (an(() => {
        var v = r(...i.map(e)), w = (function(y, I, D, C, V = !1) {
          if (Ne && V && y.tagName === "INPUT") {
            var z = y;
            (z.type === "checkbox" ? "defaultChecked" : "defaultValue") in D || Sn(z);
          }
          var L = Xa(y), ue = L[_s], te = !L[ys];
          let j = Ne && ue;
          j && nr(!1);
          var N = I || {}, de = y.tagName === "OPTION";
          for (var fe in I) fe in D || (D[fe] = null);
          D.class ? D.class = Za(D.class) : D[ba] && (D.class = null), D[ma] && (D.style != null || (D.style = null));
          var Z = ws(y);
          for (const E in D) {
            let R = D[E];
            if (de && E === "value" && R == null) y.value = y.__value = "", N[E] = R;
            else if (E !== "class") if (E !== "style") {
              var ee = N[E];
              if (R !== ee || R === void 0 && y.hasAttribute(E)) {
                N[E] = R;
                var ce = E[0] + E[1];
                if (ce !== "$$") if (ce === "on") {
                  const x = {}, q = "$$" + E;
                  let F = E.slice(2);
                  var le = Jo(F);
                  if (Xo(F) && (F = F.slice(0, -7), x.capture = !0), !le && ee) {
                    if (R != null) continue;
                    y.removeEventListener(F, N[q], x), N[q] = null;
                  }
                  if (R != null) if (le) y[`__${F}`] = R, xr([F]);
                  else {
                    let T = function(K) {
                      N[E].call(this, K);
                    };
                    N[q] = os(F, y, T, x);
                  }
                  else le && (y[`__${F}`] = void 0);
                } else if (E === "style") Ie(y, E, R);
                else if (E === "autofocus") Uo(y, !!R);
                else if (ue || E !== "__value" && (E !== "value" || R == null)) if (E === "selected" && de) uu(y, R);
                else {
                  var X = E;
                  te || (X = tu(X));
                  var _ = X === "defaultValue" || X === "defaultChecked";
                  if (R != null || ue || _) _ || Z.includes(X) && (ue || typeof R != "string") ? (y[X] = R, X in L && (L[X] = Yt)) : typeof R != "function" && Ie(y, X, R);
                  else if (L[E] = null, X === "value" || X === "checked") {
                    let x = y;
                    const q = I === void 0;
                    if (X === "value") {
                      let F = x.defaultValue;
                      x.removeAttribute(X), x.defaultValue = F, x.value = x.__value = q ? F : null;
                    } else {
                      let F = x.defaultChecked;
                      x.removeAttribute(X), x.defaultChecked = F, x.checked = !!q && F;
                    }
                  } else y.removeAttribute(E);
                }
                else y.value = y.__value = R;
              }
            } else Rt(y, R, I == null ? void 0 : I[ma], D[ma]), N[E] = R, N[ma] = D[ma];
            else Wt(y, y.namespaceURI === "http://www.w3.org/1999/xhtml", R, C, I == null ? void 0 : I[ba], D[ba]), N[E] = R, N[ba] = D[ba];
          }
          return j && nr(!0), N;
        })(t, l, v, s, u, o);
        g && c && "value" in v && jn(t, v.value);
        for (let y of Object.getOwnPropertySymbols(d)) v[y] || Zt(d[y]);
        for (let y of Object.getOwnPropertySymbols(v)) {
          var h = v[y];
          y.description !== "@attach" || l && h === l[y] || (d[y] && Zt(d[y]), d[y] = Ht(() => ou(t, () => h))), w[y] = h;
        }
        l = w;
      }), c) {
        var b = t;
        Ya(() => {
          jn(b, l.value, !0), Ka(b);
        });
      }
      g = !0;
    });
  }
  function Xa(t) {
    var r;
    return (r = t.__attributes) != null ? r : t.__attributes = { [_s]: t.nodeName.includes("-"), [ys]: t.namespaceURI === "http://www.w3.org/1999/xhtml" };
  }
  var Ps = /* @__PURE__ */ new Map();
  function ws(t) {
    var r, n = t.getAttribute("is") || t.nodeName, a = Ps.get(n);
    if (a) return a;
    Ps.set(n, a = []);
    for (var s = t, u = Element.prototype; u !== s; ) {
      for (var o in r = vi(s)) r[o].set && a.push(o);
      s = La(s);
    }
    return a;
  }
  function Ss(t, r) {
    return t === r || (t == null ? void 0 : t[jr]) === r;
  }
  function Bs(t, r) {
    if (t.l.s) for (const n of t.l.s) e(n);
    r();
  }
  function Is(t, r, n) {
    if (t == null) return r(void 0), bn;
    const a = Ot(() => t.subscribe(r, n));
    return a.unsubscribe ? () => a.unsubscribe() : a;
  }
  const Un = [];
  function Bn(t, r = bn) {
    let n = null;
    const a = /* @__PURE__ */ new Set();
    function s(o) {
      if (Na(t, o) && (t = o, n)) {
        const i = !Un.length;
        for (const l of a) l[1](), Un.push(l, t);
        if (i) {
          for (let l = 0; l < Un.length; l += 2) Un[l][0](Un[l + 1]);
          Un.length = 0;
        }
      }
    }
    function u(o) {
      s(o(t));
    }
    return { set: s, update: u, subscribe: function(o, i = bn) {
      const l = [o, i];
      return a.add(l), a.size === 1 && (n = r(s, u) || bn), o(t), () => {
        a.delete(l), a.size === 0 && n && (n(), n = null);
      };
    } };
  }
  let As, Ha = !1, zl = Symbol();
  function De(t, r, n) {
    var a;
    const s = (a = n[r]) != null ? a : n[r] = { store: null, source: xl(void 0), unsubscribe: bn };
    if (s.store !== t && !(zl in n)) if (s.unsubscribe(), s.store = t != null ? t : null, t == null) s.source.v = void 0, s.unsubscribe = bn;
    else {
      var u = !0;
      s.unsubscribe = Is(t, (o) => {
        u ? s.source.v = o : U(s.source, o);
      }), u = !1;
    }
    return t && zl in n ? (function(o) {
      let i;
      return Is(o, (l) => i = l)(), i;
    })(t) : e(s.source);
  }
  function Bt() {
    const t = {};
    return [t, function() {
      Vl(() => {
        for (var r in t)
          t[r].unsubscribe();
        pn(t, zl, { enumerable: !1, value: !0 });
      });
    }];
  }
  function k(t, r, n, a) {
    var s, u, o, i, l = !Wn || !!(2 & n), d = !!(8 & n), c = !!(16 & n), g = a, b = !0, v = () => (b && (b = !1, g = c ? Ot(a) : a), g);
    if (d) {
      var w = jr in t || mi in t;
      o = (u = (s = hn(t, r)) == null ? void 0 : s.set) != null ? u : w && r in t ? (z) => t[r] = z : void 0;
    }
    var h, y = !1;
    if (d ? [i, y] = (function(z) {
      var L = Ha;
      try {
        return Ha = !1, [z(), Ha];
      } finally {
        Ha = L;
      }
    })(() => t[r]) : i = t[r], i === void 0 && a !== void 0 && (i = v(), o && (l && (function() {
      throw new Error("https://svelte.dev/e/props_invalid_value");
    })(), o(i))), h = l ? () => {
      var z = t[r];
      return z === void 0 ? v() : (b = !0, z);
    } : () => {
      var z = t[r];
      return z !== void 0 && (g = void 0), z === void 0 ? g : z;
    }, l && !(4 & n)) return h;
    if (o) {
      var I = t.$$legacy;
      return function(z, L) {
        return arguments.length > 0 ? (l && L && !I && !y || o(L ? h() : z), z) : h();
      };
    }
    var D = !1, C = (1 & n ? ga : Al)(() => (D = !1, h()));
    d && e(C);
    var V = it;
    return function(z, L) {
      if (arguments.length > 0) {
        const ue = L ? e(C) : l && d ? rt(z) : z;
        return U(C, ue), D = !0, g !== void 0 && (g = ue), z;
      }
      return wn && D || (V.f & Fn) !== 0 ? C.v : e(C);
    };
  }
  class du {
    constructor(r) {
      var n, a;
      lt(this, Xr), lt(this, wr);
      var s = /* @__PURE__ */ new Map(), u = (i, l) => {
        var d = xl(l, !1, !1);
        return s.set(i, d), d;
      };
      const o = new Proxy({ ...r.props || {}, $$events: {} }, { get(i, l) {
        var d;
        return e((d = s.get(l)) != null ? d : u(l, Reflect.get(i, l)));
      }, has(i, l) {
        var d;
        return l === mi || (e((d = s.get(l)) != null ? d : u(l, Reflect.get(i, l))), Reflect.has(i, l));
      }, set(i, l, d) {
        var c;
        return U((c = s.get(l)) != null ? c : u(l, d), d), Reflect.set(i, l, d);
      } });
      Ue(this, wr, (r.hydrate ? lu : cs)(r.component, { target: r.target, anchor: r.anchor, props: o, context: r.context, intro: (n = r.intro) != null && n, recover: r.recover })), (a = r == null ? void 0 : r.props) != null && a.$$host && r.sync !== !1 || m(), Ue(this, Xr, o.$$events);
      for (const i of Object.keys(H(this, wr))) i !== "$set" && i !== "$destroy" && i !== "$on" && pn(this, i, { get() {
        return H(this, wr)[i];
      }, set(l) {
        H(this, wr)[i] = l;
      }, enumerable: !0 });
      H(this, wr).$set = (i) => {
        Object.assign(o, i);
      }, H(this, wr).$destroy = () => {
        (function(i, l) {
          const d = Gl.get(i);
          d ? (Gl.delete(i), d(l)) : Promise.resolve();
        })(H(this, wr));
      };
    }
    $set(r) {
      H(this, wr).$set(r);
    }
    $on(r, n) {
      H(this, Xr)[r] = H(this, Xr)[r] || [];
      const a = (...s) => n.call(this, ...s);
      return H(this, Xr)[r].push(a), () => {
        H(this, Xr)[r] = H(this, Xr)[r].filter((s) => s !== a);
      };
    }
    $destroy() {
      H(this, wr).$destroy();
    }
  }
  function Ja(t, r, n, a) {
    var s;
    const u = (s = n[t]) == null ? void 0 : s.type;
    if (r = u === "Boolean" && typeof r != "boolean" ? r != null : r, !a || !n[t]) return r;
    if (a === "toAttribute") switch (u) {
      case "Object":
      case "Array":
        return r == null ? null : JSON.stringify(r);
      case "Boolean":
        return r ? "" : null;
      case "Number":
        return r == null ? null : r;
      default:
        return r;
    }
    else switch (u) {
      case "Object":
      case "Array":
        return r && JSON.parse(r);
      case "Boolean":
      default:
        return r;
      case "Number":
        return r != null ? +r : r;
    }
  }
  function Ye(t, r, n, a, s, u) {
    let o = class extends As {
      constructor() {
        super(t, n, s), this.$$p_d = r;
      }
      static get observedAttributes() {
        return Ma(r).map((i) => (r[i].attribute || i).toLowerCase());
      }
    };
    return Ma(r).forEach((i) => {
      pn(o.prototype, i, { get() {
        return this.$$c && i in this.$$c ? this.$$c[i] : this.$$d[i];
      }, set(l) {
        var d;
        l = Ja(i, l, r), this.$$d[i] = l;
        var c = this.$$c;
        c && ((d = hn(c, i)) != null && d.get ? c[i] = l : c.$set({ [i]: l }));
      } });
    }), a.forEach((i) => {
      pn(o.prototype, i, { get() {
        var l;
        return (l = this.$$c) == null ? void 0 : l[i];
      } });
    }), u && (o = u(o)), t.element = o, o;
  }
  Xr = /* @__PURE__ */ new WeakMap(), wr = /* @__PURE__ */ new WeakMap(), typeof HTMLElement == "function" && (As = class extends HTMLElement {
    constructor(t, r, n) {
      super(), Ut(this, "$$ctor"), Ut(this, "$$s"), Ut(this, "$$c"), Ut(this, "$$cn", !1), Ut(this, "$$d", {}), Ut(this, "$$r", !1), Ut(this, "$$p_d", {}), Ut(this, "$$l", {}), Ut(this, "$$l_u", /* @__PURE__ */ new Map()), Ut(this, "$$me"), this.$$ctor = t, this.$$s = r, n && this.attachShadow({ mode: "open" });
    }
    addEventListener(t, r, n) {
      if (this.$$l[t] = this.$$l[t] || [], this.$$l[t].push(r), this.$$c) {
        const a = this.$$c.$on(t, r);
        this.$$l_u.set(r, a);
      }
      super.addEventListener(t, r, n);
    }
    removeEventListener(t, r, n) {
      if (super.removeEventListener(t, r, n), this.$$c) {
        const a = this.$$l_u.get(r);
        a && (a(), this.$$l_u.delete(r));
      }
    }
    async connectedCallback() {
      if (this.$$cn = !0, !this.$$c) {
        let r = function(s) {
          return (u) => {
            const o = document.createElement("slot");
            s !== "default" && (o.name = s), p(u, o);
          };
        };
        if (await Promise.resolve(), !this.$$cn || this.$$c) return;
        const n = {}, a = (function(s) {
          const u = {};
          return s.childNodes.forEach((o) => {
            u[o.slot || "default"] = !0;
          }), u;
        })(this);
        for (const s of this.$$s) s in a && (s !== "default" || this.$$d.children ? n[s] = r(s) : (this.$$d.children = r(s), n.default = !0));
        for (const s of this.attributes) {
          const u = this.$$g_p(s.name);
          u in this.$$d || (this.$$d[u] = Ja(u, s.value, this.$$p_d, "toProp"));
        }
        for (const s in this.$$p_d) s in this.$$d || this[s] === void 0 || (this.$$d[s] = this[s], delete this[s]);
        this.$$c = (t = { component: this.$$ctor, target: this.shadowRoot || this, props: { ...this.$$d, $$slots: n, $$host: this } }, new du(t)), this.$$me = (function(s) {
          Pn.ensure();
          const u = Ar(524352, s, !0);
          return () => {
            Zt(u);
          };
        })(() => {
          Qa(() => {
            var s;
            this.$$r = !0;
            for (const u of Ma(this.$$c)) {
              if (!((s = this.$$p_d[u]) != null && s.reflect)) continue;
              this.$$d[u] = this.$$c[u];
              const o = Ja(u, this.$$d[u], this.$$p_d, "toAttribute");
              o == null ? this.removeAttribute(this.$$p_d[u].attribute || u) : this.setAttribute(this.$$p_d[u].attribute || u, o);
            }
            this.$$r = !1;
          });
        });
        for (const s in this.$$l) for (const u of this.$$l[s]) {
          const o = this.$$c.$on(s, u);
          this.$$l_u.set(u, o);
        }
        this.$$l = {};
      }
      var t;
    }
    attributeChangedCallback(t, r, n) {
      var a;
      this.$$r || (t = this.$$g_p(t), this.$$d[t] = Ja(t, n, this.$$p_d, "toProp"), (a = this.$$c) == null || a.$set({ [t]: this.$$d[t] }));
    }
    disconnectedCallback() {
      this.$$cn = !1, Promise.resolve().then(() => {
        !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
      });
    }
    $$g_p(t) {
      return Ma(this.$$p_d).find((r) => this.$$p_d[r].attribute === t || !this.$$p_d[r].attribute && r.toLowerCase() === t) || t;
    }
  });
  var gu = A("<span> </span>"), vu = A("<div></div>");
  function In(t, r) {
    $e(r, !0);
    const n = k(r, "product", 7), a = k(r, "class", 7, ""), s = f(() => n().options.map((i) => i.name));
    var u = { get product() {
      return n();
    }, set product(i) {
      n(i), m();
    }, get class() {
      return a();
    }, set class(i = "") {
      a(i), m();
    } }, o = vu();
    return jt(o, 21, () => e(s), ha, (i, l) => {
      var d = gu(), c = S(d, !0);
      P(d), we(() => Tt(c, e(l))), p(i, d);
    }), P(o), we(() => Wt(o, 1, Za(["kaching-bundles__bar-variant-names", a()]))), p(t, o), Ze(u);
  }
  function br(t) {
    const r = { bold: "bold", light: "300", medium: "500", regular: "normal" };
    for (const n in r) if (t.includes(n)) return r[n];
    return "normal";
  }
  function mr(t) {
    return t.includes("italic") ? "italic" : "normal";
  }
  function Te(t) {
    return `rgba(${t.red}, ${t.green}, ${t.blue}, ${t.alpha})`;
  }
  function cr(t) {
    return Object.entries(t).reduce((r, [n, a]) => (a && r.push(`--${n}:${a}`), r), []).join(";");
  }
  function Cs(t) {
    const { colors: r, fonts: n, cornerRadius: a, spacing: s, imageSize: u, imageCornerRadius: o, bundleBarsPerRow: i, dealBars: l } = t, d = r.border || r.primary, c = Math.min(l.length, i ? parseInt(i) : 3).toString();
    return cr({ "block-title-color": Te(r.title), "block-title-font-size": n.blockTitle.size + "px", "block-title-font-weight": br(n.blockTitle.style), "block-title-font-style": mr(n.blockTitle.style), "block-spacing": s == null ? void 0 : s.toString(), "bar-border-radius": (a || 0) + "px", "bar-background-color": Te(r.background), "bar-selected-background-color": Te(r.selectedBackground || r.background), "bar-border-color": Te({ ...d, alpha: 0.3 * d.alpha }), "bar-selected-border-color": Te(d), "block-block-title-color": Te(r.blockTitle || r.title), "bar-title-color": Te(r.title), "bar-title-font-size": n.title.size + "px", "bar-title-font-weight": br(n.title.style), "bar-title-font-style": mr(n.title.style), "bar-subtitle-color": Te(r.subtitle), "bar-subtitle-font-size": n.subtitle.size + "px", "bar-subtitle-font-weight": br(n.subtitle.style), "bar-subtitle-font-style": mr(n.subtitle.style), "bar-price-color": Te(r.price || r.title), "bar-full-price-color": Te(r.fullPrice || r.subtitle), "bar-label-border-top-radius": (a ? a - 1 : 0) + "px", "bar-label-background-color": Te(r.labelBackground), "bar-label-color": Te(r.label), "bar-label-font-size": n.label.size + "px", "bar-label-font-weight": br(n.label.style), "bar-label-font-style": mr(n.label.style), "bar-most-popular-background-color": Te(r.badgeBackground), "bar-most-popular-color": Te(r.badgeText), "bar-variant-select-border-radius": (a || 0) / 2 + "px", "bar-image-size": (u || 48) + "px", "bar-image-border-radius": (o || 0) + "px", "kaching-bundle-products-image-border-radius": (a || 0) / 2 + "px", "kaching-bundles-unit-label-font-size": n.unitLabel ? n.unitLabel.size + "px" : null, "kaching-bundles-unit-label-font-weight": n.unitLabel ? br(n.unitLabel.style) : null, "kaching-bundles-unit-label-font-style": n.unitLabel ? mr(n.unitLabel.style) : null, "bundle-bars-per-row": c });
  }
  Ye(In, { product: {}, class: {} }, [], [], !0);
  const xs = { aliceblue: [240, 248, 255], antiquewhite: [250, 235, 215], aqua: [0, 255, 255], aquamarine: [127, 255, 212], azure: [240, 255, 255], beige: [245, 245, 220], bisque: [255, 228, 196], black: [0, 0, 0], blanchedalmond: [255, 235, 205], blue: [0, 0, 255], blueviolet: [138, 43, 226], brown: [165, 42, 42], burlywood: [222, 184, 135], cadetblue: [95, 158, 160], chartreuse: [127, 255, 0], chocolate: [210, 105, 30], coral: [255, 127, 80], cornflowerblue: [100, 149, 237], cornsilk: [255, 248, 220], crimson: [220, 20, 60], cyan: [0, 255, 255], darkblue: [0, 0, 139], darkcyan: [0, 139, 139], darkgoldenrod: [184, 134, 11], darkgray: [169, 169, 169], darkgreen: [0, 100, 0], darkgrey: [169, 169, 169], darkkhaki: [189, 183, 107], darkmagenta: [139, 0, 139], darkolivegreen: [85, 107, 47], darkorange: [255, 140, 0], darkorchid: [153, 50, 204], darkred: [139, 0, 0], darksalmon: [233, 150, 122], darkseagreen: [143, 188, 143], darkslateblue: [72, 61, 139], darkslategray: [47, 79, 79], darkslategrey: [47, 79, 79], darkturquoise: [0, 206, 209], darkviolet: [148, 0, 211], deeppink: [255, 20, 147], deepskyblue: [0, 191, 255], dimgray: [105, 105, 105], dimgrey: [105, 105, 105], dodgerblue: [30, 144, 255], firebrick: [178, 34, 34], floralwhite: [255, 250, 240], forestgreen: [34, 139, 34], fuchsia: [255, 0, 255], gainsboro: [220, 220, 220], ghostwhite: [248, 248, 255], gold: [255, 215, 0], goldenrod: [218, 165, 32], gray: [128, 128, 128], green: [0, 128, 0], greenyellow: [173, 255, 47], grey: [128, 128, 128], honeydew: [240, 255, 240], hotpink: [255, 105, 180], indianred: [205, 92, 92], indigo: [75, 0, 130], ivory: [255, 255, 240], khaki: [240, 230, 140], lavender: [230, 230, 250], lavenderblush: [255, 240, 245], lawngreen: [124, 252, 0], lemonchiffon: [255, 250, 205], lightblue: [173, 216, 230], lightcoral: [240, 128, 128], lightcyan: [224, 255, 255], lightgoldenrodyellow: [250, 250, 210], lightgray: [211, 211, 211], lightgreen: [144, 238, 144], lightgrey: [211, 211, 211], lightpink: [255, 182, 193], lightsalmon: [255, 160, 122], lightseagreen: [32, 178, 170], lightskyblue: [135, 206, 250], lightslategray: [119, 136, 153], lightslategrey: [119, 136, 153], lightsteelblue: [176, 196, 222], lightyellow: [255, 255, 224], lime: [0, 255, 0], limegreen: [50, 205, 50], linen: [250, 240, 230], magenta: [255, 0, 255], maroon: [128, 0, 0], mediumaquamarine: [102, 205, 170], mediumblue: [0, 0, 205], mediumorchid: [186, 85, 211], mediumpurple: [147, 112, 219], mediumseagreen: [60, 179, 113], mediumslateblue: [123, 104, 238], mediumspringgreen: [0, 250, 154], mediumturquoise: [72, 209, 204], mediumvioletred: [199, 21, 133], midnightblue: [25, 25, 112], mintcream: [245, 255, 250], mistyrose: [255, 228, 225], moccasin: [255, 228, 181], navajowhite: [255, 222, 173], navy: [0, 0, 128], oldlace: [253, 245, 230], olive: [128, 128, 0], olivedrab: [107, 142, 35], orange: [255, 165, 0], orangered: [255, 69, 0], orchid: [218, 112, 214], palegoldenrod: [238, 232, 170], palegreen: [152, 251, 152], paleturquoise: [175, 238, 238], palevioletred: [219, 112, 147], papayawhip: [255, 239, 213], peachpuff: [255, 218, 185], peru: [205, 133, 63], pink: [255, 192, 203], plum: [221, 160, 221], powderblue: [176, 224, 230], purple: [128, 0, 128], rebeccapurple: [102, 51, 153], red: [255, 0, 0], rosybrown: [188, 143, 143], royalblue: [65, 105, 225], saddlebrown: [139, 69, 19], salmon: [250, 128, 114], sandybrown: [244, 164, 96], seagreen: [46, 139, 87], seashell: [255, 245, 238], sienna: [160, 82, 45], silver: [192, 192, 192], skyblue: [135, 206, 235], slateblue: [106, 90, 205], slategray: [112, 128, 144], slategrey: [112, 128, 144], snow: [255, 250, 250], springgreen: [0, 255, 127], steelblue: [70, 130, 180], tan: [210, 180, 140], teal: [0, 128, 128], thistle: [216, 191, 216], tomato: [255, 99, 71], turquoise: [64, 224, 208], violet: [238, 130, 238], wheat: [245, 222, 179], white: [255, 255, 255], whitesmoke: [245, 245, 245], yellow: [255, 255, 0], yellowgreen: [154, 205, 50] }, fu = (t) => {
    const r = t.replace(/[^a-zA-Z]+/g, "").toLowerCase();
    if (!(r in xs)) return;
    const n = xs[r];
    return { red: n[0], green: n[1], blue: n[2], alpha: 1 };
  }, pu = (t, r) => ({ red: Math.max(0, t.red - Math.round(t.red * r)), green: Math.max(0, t.green - Math.round(t.green * r)), blue: Math.max(0, t.blue - Math.round(t.blue * r)), alpha: t.alpha });
  var hu = A("<div></div>");
  function el(t, r) {
    $e(r, !0);
    let n = k(r, "color", 7), a = k(r, "image", 7), s = k(r, "size", 7), u = k(r, "shape", 7), o = k(r, "unavailable", 7, !1);
    const i = f(() => n() ? (function(b) {
      b = b.replace(/^#/, "");
      let v = parseInt(b, 16);
      return { red: v >> 16 & 255, green: v >> 8 & 255, blue: 255 & v, alpha: 1 };
    })(n()) : null), l = f(() => {
      let b = { "kaching-swatch-size": `${s() - 2}px` };
      const v = { rounded: 20, circle: 50 }[u()];
      return v && (b = { ...b, "kaching-swatch-border-radius": `${v}%` }), a() ? b = { ...b, "kaching-swatch-image-url": `url(${a()})` } : e(i) && (b = { ...b, "kaching-swatch-color": Te(e(i)), "kaching-swatch-border-color": Te(pu(e(i), 0.1)) }), cr(b);
    });
    var d = { get color() {
      return n();
    }, set color(b) {
      n(b), m();
    }, get image() {
      return a();
    }, set image(b) {
      a(b), m();
    }, get size() {
      return s();
    }, set size(b) {
      s(b), m();
    }, get shape() {
      return u();
    }, set shape(b) {
      u(b), m();
    }, get unavailable() {
      return o();
    }, set unavailable(b = !1) {
      o(b), m();
    } }, c = hu();
    let g;
    return we((b) => {
      g = Wt(c, 1, "kaching-bundles__swatch", null, g, b), Rt(c, e(l));
    }, [() => ({ "kaching-bundles__swatch--unavailable": o() })]), p(t, c), Ze(d);
  }
  function Mt(t, r) {
    $e(r, !0);
    let n = k(r, "element", 7, "button"), a = k(r, "class", 7), s = k(r, "onclick", 7), u = k(r, "data-value", 7), o = k(r, "title", 7), i = k(r, "aria-label", 7), l = k(r, "disabled", 7, !1);
    function d(v) {
      !l() && (v.key === "Enter" || v.key === " ") && (v.preventDefault(), v.currentTarget.click());
    }
    function c(v) {
      var w;
      if (l()) return v.preventDefault(), void v.stopPropagation();
      (w = s()) == null || w(v);
    }
    var g = { get element() {
      return n();
    }, set element(v = "button") {
      n(v), m();
    }, get class() {
      return a();
    }, set class(v) {
      a(v), m();
    }, get onclick() {
      return s();
    }, set onclick(v) {
      s(v), m();
    }, get "data-value"() {
      return u();
    }, set "data-value"(v) {
      u(v), m();
    }, get title() {
      return o();
    }, set title(v) {
      o(v), m();
    }, get "aria-label"() {
      return i();
    }, set "aria-label"(v) {
      i(v), m();
    }, get disabled() {
      return l();
    }, set disabled(v = !1) {
      l(v), m();
    } }, b = Be();
    return su(se(b), n, 0, (v, w) => {
      cu(v, () => ({ role: "button", tabindex: l() ? -1 : 0, class: a(), onclick: c, "data-value": u(), title: o(), "aria-label": i(), onkeydown: d }));
      var h = Be();
      fs(se(h), r, "default", {}), p(w, h);
    }), p(t, b), Ze(g);
  }
  Ye(el, { color: {}, image: {}, size: {}, shape: {}, unavailable: {} }, [], [], !0), Ye(Mt, { element: {}, class: {}, onclick: {}, "data-value": {}, title: {}, "aria-label": {}, disabled: {} }, ["default"], [], !0);
  const Ds = "translations", tl = (t = {}) => {
    const r = Bn(qs(t));
    return ca(Ds, r), { translate: r, setTranslations: (n) => {
      r.set(qs(n));
    } };
  }, Gt = () => {
    const t = ua(Ds);
    if (!t) throw new Error("getTranslations must be called within a component tree that has setupTranslations initialized");
    return t;
  }, qs = (t) => (r) => t[r] || r;
  function Vs(t) {
    return String.fromCharCode(64 + t);
  }
  async function Ur(t, r, n = {}, a = !0) {
    a && await as();
    const s = new CustomEvent(r, { detail: n, bubbles: !0, cancelable: !0, composed: !0 });
    t.dispatchEvent(s);
  }
  function Nt(t) {
    return Number(t.split("/").pop());
  }
  function _a(t) {
    const r = t.variants.filter((n) => n.availableForSale);
    return r.length > 0 ? { ...t, variants: r } : t;
  }
  var bu = A("<span> <!></span>"), mu = A("<span> </span>"), ku = A("<!> <!>", 1), _u = A("<span> <!></span>"), yu = A("<span> </span>"), Pu = A("<!> <!>", 1), wu = A('<div class="kaching-bundles__swatch-dropdown__options"></div>'), Su = A('<div class="kaching-bundles__swatch-dropdown kaching-bundles-option"><!> <!></div>');
  function Fs(t, r) {
    $e(r, !0);
    const n = () => De(b, "$translate", a), [a, s] = Bt();
    let u = k(r, "option", 7), o = k(r, "swatchSize", 7), i = k(r, "swatchShape", 7), l = k(r, "value", 7), d = k(r, "onChange", 7), c = qe(!1), g = f(() => u().optionValues.find((z) => z.name === l()) || u().optionValues[0]);
    const b = Gt();
    function v() {
      U(c, !1);
    }
    function w(z, L) {
      const ue = (te) => {
        z.contains(te.target) || L();
      };
      return document.addEventListener("click", ue, !0), { destroy() {
        document.removeEventListener("click", ue, !0);
      } };
    }
    var h = { get option() {
      return u();
    }, set option(z) {
      u(z), m();
    }, get swatchSize() {
      return o();
    }, set swatchSize(z) {
      o(z), m();
    }, get swatchShape() {
      return i();
    }, set swatchShape(z) {
      i(z), m();
    }, get value() {
      return l();
    }, set value(z) {
      l(z), m();
    }, get onChange() {
      return d();
    }, set onChange(z) {
      d(z), m();
    } }, y = Su(), I = S(y);
    Mt(I, { element: "span", class: "kaching-bundles__bar-variant-select", onclick: function(z) {
      U(c, !e(c)), z.preventDefault();
    }, children: (z, L) => {
      var ue = ku(), te = se(ue);
      el(te, { get color() {
        return e(g).swatch.color;
      }, get image() {
        return e(g).swatch.image;
      }, get size() {
        return o();
      }, get shape() {
        return i();
      }, get unavailable() {
        return e(g).unavailable;
      } }), Me(W(te, 2), () => e(g).name, (j) => {
        var N = Be(), de = se(N), fe = (ee) => {
          var ce = bu(), le = S(ce);
          _e(W(le), () => n()("system.unavailable_option_value")), P(ce), we(() => {
            var X;
            return Tt(le, `${(X = e(g).name) != null ? X : ""} - `);
          }), p(ee, ce);
        }, Z = (ee) => {
          var ce = mu(), le = S(ce, !0);
          P(ce), we(() => Tt(le, e(g).name)), p(ee, ce);
        };
        M(de, (ee) => {
          e(g).unavailable ? ee(fe) : ee(Z, !1);
        }), p(j, N);
      }), p(z, ue);
    }, $$slots: { default: !0 } });
    var D = W(I, 2), C = (z) => {
      var L = wu();
      jt(L, 21, () => u().optionValues, (ue) => ue.name, (ue, te) => {
        Mt(ue, { element: "span", class: "kaching-bundles__swatch-dropdown__option kaching-bundles-option-value", get "data-value"() {
          return e(te).name;
        }, onclick: () => (function(j) {
          l(j), U(c, !1);
          try {
            const N = u().optionValues.find((de) => de.name === j);
            N != null && N.unavailable && Ur(document.body, "kaching-unavailable-option-value-selected", { swatch: "dropdown" });
          } catch (N) {
            console.error(N);
          }
          d()(l());
        })(e(te).name), children: (j, N) => {
          var de = Pu(), fe = se(de);
          {
            let le = f(() => 1.333 * o());
            el(fe, { get color() {
              return e(te).swatch.color;
            }, get image() {
              return e(te).swatch.image;
            }, get size() {
              return e(le);
            }, get shape() {
              return i();
            }, get unavailable() {
              return e(te).unavailable;
            } });
          }
          var Z = W(fe, 2), ee = (le) => {
            var X = _u(), _ = S(X);
            _e(W(_), () => n()("system.unavailable_option_value")), P(X), we(() => {
              var E;
              return Tt(_, `${(E = e(te).name) != null ? E : ""} - `);
            }), p(le, X);
          }, ce = (le) => {
            var X = yu(), _ = S(X, !0);
            P(X), we(() => Tt(_, e(te).name)), p(le, X);
          };
          M(Z, (le) => {
            e(te).unavailable ? le(ee) : le(ce, !1);
          }), p(j, de);
        }, $$slots: { default: !0 } });
      }), P(L), p(z, L);
    };
    M(D, (z) => {
      e(c) && z(C);
    }), P(y), ps(y, (z, L) => w == null ? void 0 : w(z, L), () => v), we(() => {
      Ie(y, "data-name", u().name), Ie(y, "data-value", l());
    }), p(t, y);
    var V = Ze(h);
    return s(), V;
  }
  function Bu(t, r, n) {
    try {
      const a = r().optionValues.find((s) => s.name === t.target.value);
      a != null && a.unavailable && Ur(document.body, "kaching-unavailable-option-value-selected", { swatch: "default" });
    } catch (a) {
      console.error(a);
    }
    n()(t.target.value);
  }
  Ye(Fs, { option: {}, swatchSize: {}, swatchShape: {}, value: {}, onChange: {} }, [], [], !0);
  var Iu = A(" <!>", 1), Au = A('<option class="kaching-bundles-option-value"><!></option>'), Cu = A('<select class="kaching-bundles__bar-variant-select kaching-bundles-option"></select>');
  function Ws(t, r) {
    $e(r, !0);
    const [n, a] = Bt();
    let s = k(r, "option", 7), u = k(r, "value", 7), o = k(r, "onChange", 7);
    const i = Gt();
    var l, d = { get option() {
      return s();
    }, set option(b) {
      s(b), m();
    }, get value() {
      return u();
    }, set value(b) {
      u(b), m();
    }, get onChange() {
      return o();
    }, set onChange(b) {
      o(b), m();
    } }, c = Cu();
    c.__change = [Bu, s, o], jt(c, 21, () => s().optionValues, (b) => b.name, (b, v) => {
      var w = Au(), h = S(w), y = (C) => {
        var V = Iu(), z = se(V);
        _e(W(z), () => De(i, "$translate", n)("system.unavailable_option_value")), we(() => {
          var L;
          return Tt(z, `${(L = e(v).name) != null ? L : ""} - `);
        }), p(C, V);
      }, I = (C) => {
        var V = pa();
        we(() => Tt(V, e(v).name)), p(C, V);
      };
      M(h, (C) => {
        e(v).unavailable ? C(y) : C(I, !1);
      }), P(w);
      var D = {};
      we(() => {
        var C;
        Ie(w, "data-value", e(v).name), D !== (D = e(v).name) && (w.value = (C = w.__value = e(v).name) != null ? C : "");
      }), p(b, w);
    }), P(c), Ka(c), we(() => {
      var b;
      Ie(c, "data-name", s().name), Ie(c, "data-value", u()), l !== (l = u()) && (c.value = (b = c.__value = u()) != null ? b : "", jn(c, u()));
    }), p(t, c);
    var g = Ze(d);
    return a(), g;
  }
  xr(["change"]), Ye(Ws, { option: {}, value: {}, onChange: {} }, [], [], !0);
  var xu = A('<div class="kaching-bundles__swatch-buttons kaching-bundles-option"></div>');
  function Ms(t, r) {
    $e(r, !0);
    let n = k(r, "option", 7), a = k(r, "swatchSize", 7), s = k(r, "swatchShape", 7), u = k(r, "value", 7), o = k(r, "onChange", 7);
    var i = { get option() {
      return n();
    }, set option(d) {
      n(d), m();
    }, get swatchSize() {
      return a();
    }, set swatchSize(d) {
      a(d), m();
    }, get swatchShape() {
      return s();
    }, set swatchShape(d) {
      s(d), m();
    }, get value() {
      return u();
    }, set value(d) {
      u(d), m();
    }, get onChange() {
      return o();
    }, set onChange(d) {
      o(d), m();
    } }, l = xu();
    return jt(l, 21, () => n().optionValues, (d) => d.name, (d, c) => {
      {
        let g = f(() => ["kaching-bundles__swatch-buttons__button", "kaching-bundles-option-value", e(c).name === u() && "kaching-bundles__swatch-buttons__button--selected"]);
        Mt(d, { element: "span", get class() {
          return e(g);
        }, get title() {
          return e(c).name;
        }, get "data-value"() {
          return e(c).name;
        }, onclick: () => (function(b) {
          u(b);
          try {
            const v = n().optionValues.find((w) => w.name === b);
            v != null && v.unavailable && Ur(document.body, "kaching-unavailable-option-value-selected", { swatch: "buttons" });
          } catch (v) {
            console.error(v);
          }
          o()(u());
        })(e(c).name), children: (b, v) => {
          el(b, { get color() {
            return e(c).swatch.color;
          }, get image() {
            return e(c).swatch.image;
          }, get size() {
            return a();
          }, get shape() {
            return s();
          }, get unavailable() {
            return e(c).unavailable;
          } });
        }, $$slots: { default: !0 } });
      }
    }), P(l), we(() => {
      Ie(l, "data-name", n().name), Ie(l, "data-value", u());
    }), p(t, l), Ze(i);
  }
  function Ls(t, r) {
    $e(r, !0);
    let n = k(r, "value", 7), a = k(r, "option", 7), s = k(r, "swatchSize", 7, 18), u = k(r, "swatchShape", 7, "circle"), o = k(r, "swatchType", 7), i = k(r, "onChange", 7);
    function l(w) {
      i()({ position: a().position, value: w });
    }
    var d = { get value() {
      return n();
    }, set value(w) {
      n(w), m();
    }, get option() {
      return a();
    }, set option(w) {
      a(w), m();
    }, get swatchSize() {
      return s();
    }, set swatchSize(w = 18) {
      s(w), m();
    }, get swatchShape() {
      return u();
    }, set swatchShape(w = "circle") {
      u(w), m();
    }, get swatchType() {
      return o();
    }, set swatchType(w) {
      o(w), m();
    }, get onChange() {
      return i();
    }, set onChange(w) {
      i(w), m();
    } }, c = Be(), g = se(c), b = (w) => {
      Fs(w, { get option() {
        return a();
      }, get swatchSize() {
        return s();
      }, get swatchShape() {
        return u();
      }, get value() {
        return n();
      }, onChange: l });
    }, v = (w) => {
      var h = Be(), y = se(h), I = (C) => {
        Ms(C, { get option() {
          return a();
        }, get swatchSize() {
          return s();
        }, get swatchShape() {
          return u();
        }, get value() {
          return n();
        }, onChange: l });
      }, D = (C) => {
        Ws(C, { get option() {
          return a();
        }, get value() {
          return n();
        }, onChange: l });
      };
      M(y, (C) => {
        o() === "colorButtons" || o() === "imageButtons" || o() === "productImageButtons" ? C(I) : C(D, !1);
      }, !0), p(w, h);
    };
    return M(g, (w) => {
      o() === "colorDropdown" || o() === "imageDropdown" || o() === "productImageDropdown" || o() === "mixedDropdown" ? w(b) : w(v, !1);
    }), p(t, c), Ze(d);
  }
  Ye(Ms, { option: {}, swatchSize: {}, swatchShape: {}, value: {}, onChange: {} }, [], [], !0), Ye(Ls, { value: {}, option: {}, swatchSize: {}, swatchShape: {}, swatchType: {}, onChange: {} }, [], [], !0);
  const Gs = "mediaImages", El = (t = []) => {
    const r = Bn(Os(t));
    return ca(Gs, r), { getMediaImageUrl: r, setMediaImages: (n) => {
      r.set(Os(n));
    } };
  }, Dr = () => {
    const t = ua(Gs);
    if (!t) throw new Error("getMediaImages must be called within a component tree that has setupMediaImages initialized");
    return t;
  }, Os = (t) => (r) => {
    if (!r) return;
    const n = t.find((a) => a.gid === r);
    return n == null ? void 0 : n.url;
  }, Ts = "config", rl = (t) => {
    const r = Bn(t);
    return ca(Ts, r), { config: r, setConfig: (n) => {
      r.set(n);
    } };
  }, kr = () => {
    const t = ua(Ts);
    if (!t) throw new Error("getConfig must be called within a component tree that has setupConfig initialized");
    return t;
  }, Ns = "swatchSettings", Yl = (t) => {
    const r = Bn(t);
    return ca(Ns, r), { swatchSettings: r, setSwatchSettings: (n) => {
      r.set(n);
    } };
  };
  var Du = A('<img alt="" class="kaching-bundles__bar-variant-image"/>'), qu = A('<div class="kaching-bundles__bar-variant-number"><span>#</span> <span> </span></div>'), Vu = A('<div class="kaching-bundles__invalid-variant-error"><!></div>'), Fu = A('<div><div class="kaching-bundles__bar-variant__content"><!> <div class="kaching-bundles__bar-variant-selects"></div></div> <!></div>');
  function _r(t, r) {
    $e(r, !0);
    const n = () => De(I, "$swatchSettings", s), a = () => De(y, "$config", s), [s, u] = Bt();
    let o = k(r, "product", 7), i = k(r, "selectedVariantId", 7), l = k(r, "number", 7, void 0), d = k(r, "showImage", 7, !1), c = k(r, "forceDropdown", 7, !1), g = k(r, "hideUnavailable", 7, !1), b = k(r, "onChange", 7), v = k(r, "onOptionChange", 7);
    const w = Gt(), h = Dr(), y = kr(), I = (() => {
      const q = ua(Ns);
      if (!q) throw new Error("getSwatchSettings must be called within a component tree that has setupSwatchSettings initialized");
      return q;
    })();
    let D = f(() => o().variants.find((q) => q.id === i())), C = qe(rt([]));
    Xe(() => {
      U(C, e(D) ? [...e(D).options] : [], !0);
    });
    let V = f(() => {
      return q = o(), F = e(C), T = n().swatchOptions, K = De(h, "$getMediaImageUrl", s), Y = c(), Q = g(), q.options.map((oe) => ({ name: oe.name, position: oe.position, swatchType: ue(oe, T, Y), optionValues: oe.optionValues.map((ie) => {
        const pe = N(oe.position, ie.name, F, q);
        if (a().featureFlags.hide_missing_variants && pe.length === 0) return null;
        const $ = !pe.some((G) => G.availableForSale);
        return Q && $ ? null : { name: ie.name, unavailable: $, swatch: te(oe, ie, T, K, F, q) };
      }).filter((ie) => ie !== null) }));
      var q, F, T, K, Y, Q;
    }), z = f(() => {
      var q;
      return d() ? ((q = e(D)) == null ? void 0 : q.image) || o().image : null;
    });
    function L({ position: q, value: F }) {
      const T = e(C)[q - 1];
      e(C)[q - 1] = F;
      let K = o().variants.find((Y) => e(C).every((Q, oe) => Y.options[oe] === Q));
      if (!K && a().featureFlags.hide_missing_variants) {
        const Y = N(q, F, e(C), o());
        if (Y.length > 0) {
          let Q = Y[0], oe = -1;
          const ie = e(C).slice(q);
          for (const pe of Y) {
            let $ = 0;
            for (let G = 0; G < ie.length; G++) pe.options[q + G] === ie[G] && ($ += ie.length - G);
            $ > oe && (oe = $, Q = pe);
          }
          K = Q, U(C, [...K.options], !0);
        }
      }
      K && (b()(K.id), v() && v()(q, F, T));
    }
    function ue(q, F, T) {
      var K;
      const Y = (K = F.find((Q) => Q.name === q.defaultName)) == null ? void 0 : K.swatchType;
      if (Y && Y !== "default") return T ? (function(Q) {
        switch (Q) {
          case "colorButtons":
            return "colorDropdown";
          case "imageButtons":
            return "imageDropdown";
          case "productImageButtons":
            return "productImageDropdown";
          default:
            return Q;
        }
      })(Y) : Y;
      if (!a().featureFlags.native_swatches_disabled) {
        for (const Q of q.optionValues) if (Q.swatch.image || Q.swatch.color) return "mixedDropdown";
      }
      return "default";
    }
    function te(q, F, T, K, Y, Q) {
      var oe, ie;
      const pe = a().featureFlags.native_swatches_disabled ? null : F.swatch, $ = T.find((G) => G.name === q.defaultName);
      if (!$ || $.swatchType === "default") return pe || { color: null, image: null };
      if ($.swatchType === "colorButtons" || $.swatchType === "colorDropdown")
        return { color: j((oe = $.colors.find((G) => G.name === F.defaultName)) == null ? void 0 : oe.color) || (pe == null ? void 0 : pe.color) || j(fu(F.defaultName)) || null, image: null };
      if ($.swatchType === "imageButtons" || $.swatchType === "imageDropdown") {
        const G = K(((ie = $.images.find((ve) => ve.name === F.defaultName)) == null ? void 0 : ie.mediaImageGID) || null);
        return { color: (pe == null ? void 0 : pe.color) || null, image: G || (pe == null ? void 0 : pe.image) || null };
      }
      if ($.swatchType === "productImageDropdown" || $.swatchType === "productImageButtons") {
        const G = q.position - 1, ve = Q.variants.filter((Se) => Se.image && Se.options[G] === F.name);
        let J = ve[0], ke = 0;
        for (const Se of ve) {
          let ae = 0;
          for (let ye = 0; ye < G; ye++) Se.options[ye] === Y[ye] && ae++;
          ae > ke && (ke = ae, J = Se);
        }
        return { color: null, image: (J == null ? void 0 : J.image) || null };
      }
      return { color: null, image: null };
    }
    function j(q) {
      if (!q) return;
      const { red: F, green: T, blue: K } = q;
      return `#${F.toString(16).padStart(2, "0")}${T.toString(16).padStart(2, "0")}${K.toString(16).padStart(2, "0")}`;
    }
    function N(q, F, T, K) {
      const Y = q - 1, Q = T.slice(0, Y);
      return K.variants.filter((oe) => oe.options[Y] === F && Q.every((ie, pe) => oe.options[pe] === ie));
    }
    var de = { get product() {
      return o();
    }, set product(q) {
      o(q), m();
    }, get selectedVariantId() {
      return i();
    }, set selectedVariantId(q) {
      i(q), m();
    }, get number() {
      return l();
    }, set number(q = void 0) {
      l(q), m();
    }, get showImage() {
      return d();
    }, set showImage(q = !1) {
      d(q), m();
    }, get forceDropdown() {
      return c();
    }, set forceDropdown(q = !1) {
      c(q), m();
    }, get hideUnavailable() {
      return g();
    }, set hideUnavailable(q = !1) {
      g(q), m();
    }, get onChange() {
      return b();
    }, set onChange(q) {
      b(q), m();
    }, get onOptionChange() {
      return v();
    }, set onOptionChange(q) {
      v(q), m();
    } }, fe = Fu();
    let Z;
    var ee = S(fe), ce = S(ee), le = (q) => {
      var F = Du();
      we(() => Ie(F, "src", e(z))), p(q, F);
    }, X = (q) => {
      var F = Be(), T = se(F), K = (Y) => {
        var Q = qu(), oe = W(S(Q), 2), ie = S(oe, !0);
        P(oe), P(Q), we(() => Tt(ie, l())), p(Y, Q);
      };
      M(T, (Y) => {
        l() && Y(K);
      }, !0), p(q, F);
    };
    M(ce, (q) => {
      e(z) ? q(le) : q(X, !1);
    });
    var _ = W(ce, 2);
    jt(_, 21, () => e(V), (q) => q.name, (q, F) => {
      Ls(q, { get option() {
        return e(F);
      }, get swatchSize() {
        return n().swatchSize;
      }, get swatchShape() {
        return n().swatchShape;
      }, get swatchType() {
        return e(F).swatchType;
      }, get value() {
        return e(C)[e(F).position - 1];
      }, onChange: L });
    }), P(_), P(ee);
    var E = W(ee, 2), R = (q) => {
      var F = Vu();
      _e(S(F), () => De(w, "$translate", s)("system.invalid_variant")), P(F), p(q, F);
    };
    M(E, (q) => {
      e(D) && e(D).availableForSale || q(R);
    }), P(fe), we((q) => Z = Wt(fe, 1, "kaching-bundles__bar-variant", null, Z, q), [() => ({ "kaching-bundles__bar-variant--invalid": !e(D) || !e(D).availableForSale })]), p(t, fe);
    var x = Ze(de);
    return u(), x;
  }
  Ye(_r, { product: {}, selectedVariantId: {}, number: {}, showImage: {}, forceDropdown: {}, hideUnavailable: {}, onChange: {}, onOptionChange: {} }, [], [], !0);
  var Wu = A('<a target="_blank"><!></a>'), Mu = A("<div><!></div>");
  function $r(t, r) {
    $e(r, !0);
    const n = k(r, "url", 7), a = k(r, "children", 7), s = k(r, "class", 7);
    var u = { get url() {
      return n();
    }, set url(c) {
      n(c), m();
    }, get children() {
      return a();
    }, set children(c) {
      a(c), m();
    }, get class() {
      return s();
    }, set class(c) {
      s(c), m();
    } }, o = Be(), i = se(o), l = (c) => {
      var g = Wu();
      gs(S(g), a), P(g), we(() => {
        Ie(g, "href", n()), Wt(g, 1, Za(s()));
      }), p(c, g);
    }, d = (c) => {
      var g = Mu();
      gs(S(g), a), P(g), we(() => Wt(g, 1, Za(s()))), p(c, g);
    };
    return M(i, (c) => {
      n() ? c(l) : c(d, !1);
    }), p(t, o), Ze(u);
  }
  function An(t, r) {
    var n;
    if (!r) return t.price;
    const a = t.sellingPlans.find((s) => s.id === r.id);
    return (n = a == null ? void 0 : a.price) != null ? n : t.price;
  }
  function Lu(t, r) {
    const n = r.priceAdjustment;
    if (!n) return t;
    switch (n.type) {
      case "percentage":
        return t * (1 - n.value / 100);
      case "fixed_amount":
        return t - n.value;
      case "price":
        return n.value;
    }
  }
  Ye($r, { url: {}, children: {}, class: {} }, [], [], !0);
  const dr = (t, r, n) => Gu(t, r, n) || Ou(t, r), Gu = (t, r, n) => {
    if (n && r.sellingPlans.length !== 0) return r.sellingPlans.some((a) => a.id === n) ? t.sellingPlans.find((a) => a.id === n) : t.sellingPlans.find((a) => a.id === r.sellingPlans[0].id);
  }, Ou = (t, r) => {
    if (!t.requiresSellingPlan || r.sellingPlans.length === 0) return;
    const n = r.sellingPlans[0].id;
    return t.sellingPlans.find((a) => a.id === n);
  };
  function $n({ discountType: t, discountValue: r, discountQuantity: n, variantQuantities: a, currencyRate: s, priceRounding: u, sellingPlan: o }) {
    const i = (function({ discountType: c, discountValue: g, discountQuantity: b, variantQuantities: v, currencyRate: w, sellingPlan: h }) {
      const y = v.map(({ variant: C, quantity: V }) => An(C, h) * V), I = y.reduce((C, V) => C + V, 0), D = v.map(({ quantity: C }) => C).reduce((C, V) => C + V, 0);
      if (c === "specific") {
        let C = 100 * Number(g) * w;
        if (D > Number(b)) {
          const L = C / Number(b);
          C = Math.ceil(L * D);
        }
        const V = C / D;
        let z = 0;
        for (const { variant: L, quantity: ue } of v) {
          if (h && L.sellingPlans.some((te) => te.id === h.id) && h.priceAdjustment) {
            z += Lu(V, h) * ue;
            continue;
          }
          z += V * ue;
        }
        return Math.min(z, I);
      }
      if (c === "percentage") {
        const C = I * (100 - Number(g)) / 100;
        return Math.ceil(C);
      }
      return c === "amount" ? I - Math.round(100 * Number(g)) * w * D : I;
    })({ discountType: t, discountValue: r, discountQuantity: n, variantQuantities: a, currencyRate: s, sellingPlan: o }), l = a.map(({ variant: c, quantity: g }) => u != null && u.v2 ? An(c, o) * g : c.price * g).reduce((c, g) => c + g, 0), d = a.map(({ quantity: c }) => c).reduce((c, g) => c + g, 0);
    if (u && (t !== "default" || u.v2)) {
      if (u.perItem) {
        const c = nl(i / d, u.precision) * d;
        return u.v2 && Math.round(c) > Math.round(l) && i / d > 100 ? nl(i / d - 100, u.precision) * d : c < l ? c : i;
      }
      {
        const c = nl(i, u.precision);
        return u.v2 && Math.round(c) > Math.round(l) && i > 100 ? nl(i - 100, u.precision) : c < l ? c : i;
      }
    }
    return i;
  }
  function zs(t, r, n, a, s) {
    return $n({ discountType: t.discountType, discountValue: t.discountValue, discountQuantity: t.quantity, variantQuantities: r, currencyRate: n, priceRounding: a, sellingPlan: s });
  }
  function Es(t, r, n) {
    const a = [...r].sort((o, i) => o.variant.price - i.variant.price);
    let s = 0, u = a.reduce((o, i) => o + i.quantity, 0) >= t.buyQuantity + t.getQuantity ? t.getQuantity : 0;
    for (const { variant: o, quantity: i } of a) {
      const l = Math.min(i, u);
      s += An(o, n) * (i - l), u -= l;
    }
    return s;
  }
  function Ql(t, r, n, a, s) {
    return t.bundleProducts.filter(({ productGID: u }) => u).map((u) => {
      const o = r[u.id];
      if (!o) return 0;
      const i = dr(o.product, o.variant, s == null ? void 0 : s.id);
      return $n({ discountType: u.discountType, discountValue: u.discountValue, discountQuantity: u.quantity, variantQuantities: [o], currencyRate: n, priceRounding: a, sellingPlan: i });
    }).reduce((u, o) => u + o, 0);
  }
  function nl(t, r = ".00") {
    switch (r) {
      case ".99":
        return t > 99 ? 100 * Math.ceil(t / 100) - 1 : t;
      case ".95":
        return t > 95 ? 100 * Math.ceil(t / 100) - 5 : t;
      case ".90":
        return t > 90 ? 100 * Math.ceil(t / 100) - 10 : t;
      case ".x9":
        return t > 9 ? 10 * Math.ceil(t / 10) - 1 : t;
      case ".x0":
        return 10 * Math.ceil(t / 10);
      default:
        return 100 * Math.ceil(t / 100);
    }
  }
  const Ys = "priceFormatter", al = (t = "{{amount}}", r) => {
    const n = Bn(Qs(t, r));
    return ca(Ys, n), { formatPrice: n, setMoneyFormat: (a, s) => {
      n.set(Qs(a, s));
    } };
  }, yr = () => {
    const t = ua(Ys);
    if (!t) throw new Error("getPriceFormatter must be called within a component tree that has setupPriceFormatter initialized");
    return t;
  }, Qs = (t, r) => (n) => Tu(n, t, r), Tu = (t, r, n) => {
    const a = ((l, d) => d ? l.includes("amount_no_decimals") ? l : l.replace(/\{\{.+\}\}/g, "{{ amount_no_decimals }}") : l)(r, n), s = { amount: (l) => l.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), amount_no_decimal: (l) => l.toLocaleString("en-US", { maximumFractionDigits: 0 }), amount_no_decimals: (l) => l.toLocaleString("en-US", { maximumFractionDigits: 0 }), amount_with_comma_separator: (l) => l.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), amount_no_decimals_with_comma_separator: (l) => l.toLocaleString("de-DE", { maximumFractionDigits: 0 }), amount_with_apostrophe_separator: (l) => l.toLocaleString("de-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), amount_no_decimals_with_space_separator: (l) => l.toLocaleString("fr-FR", { maximumFractionDigits: 0 }).replace(/\s/g, " "), amount_with_space_separator: (l) => l.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\s/g, " "), amount_with_period_and_space_separator: (l) => l.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\s/g, " ").replace(",", ".") }, u = /{{\s*(\w+)\s*}}/, o = a.match(u), i = (s[o ? o[1] : "amount"] || s.amount)(t / 100);
    return a.replace(u, i);
  }, js = ({ totalFullPrice: t, totalDiscountedPrice: r, dealBar: n, legacySavedPercentage: a }) => {
    if (a && n && (n.dealBarType === "quantity-break" || !n.dealBarType) && n.discountType === "percentage") return `${Math.round(Number(n.discountValue))}%`;
    let s = (t - r) / t * 100;
    return s = Math.round(100 * s) / 100, `${Math.round(s)}%`;
  }, Rs = ({ priceFormatter: t, totalFullPrice: r, totalDiscountedPrice: n }) => t(r - n), Us = ({ product: t }) => t == null ? void 0 : t.title, $s = ({ dealBar: t, quantity: r }) => {
    if ((t == null ? void 0 : t.dealBarType) !== "bxgy") return;
    const n = t.buyQuantity + t.getQuantity;
    return (Math.floor(r / n) * t.getQuantity).toString();
  }, Nu = { saved_percentage: js, saved_total: Rs, saved_amount: ({ priceFormatter: t, totalFullPrice: r, totalDiscountedPrice: n, quantity: a }) => t((r - n) / a), product: Us, new_total: ({ priceFormatter: t, totalDiscountedPrice: r }) => t(r), new_price: ({ priceFormatter: t, totalDiscountedPrice: r, quantity: n }) => t(r / n), original_total: ({ priceFormatter: t, totalFullPrice: r }) => t(r), original_price: ({ priceFormatter: t, totalFullPrice: r, quantity: n }) => t(r / n), quantity: ({ quantity: t }) => t.toString(), buy_quantity: ({ dealBar: t, quantity: r }) => {
    const n = $s({ dealBar: t, quantity: r });
    if (n !== void 0) return (r - parseInt(n)).toString();
  }, get_quantity: $s, metafield: ({ product: t }) => (t == null ? void 0 : t.metafields.text) || void 0, metafield2: ({ product: t }) => (t == null ? void 0 : t.metafields.text2) || void 0, metafield3: ({ product: t }) => (t == null ? void 0 : t.metafields.text3) || void 0, metafield4: ({ product: t }) => (t == null ? void 0 : t.metafields.text4) || void 0, "product.title": Us, "deal_bar.discount_percentage": js, "deal_bar.discount_amount": Rs }, qr = ({ priceFormatter: t, product: r, totalFullPrice: n, totalDiscountedPrice: a, quantity: s, dealBar: u, legacySavedPercentage: o = !1 }) => (i) => {
    if (!i) return i;
    const l = (({ priceFormatter: d, product: c, totalFullPrice: g, totalDiscountedPrice: b, quantity: v, dealBar: w, legacySavedPercentage: h }) => (y) => {
      if (c && y.match(/^product\.metafields/)) return ((D, C) => {
        if (!C.legacyMetafields) return;
        const V = D.match(/^product\.metafields\.([a-zA-Z0-9_.]+)\.([a-zA-Z0-9_.]+)/);
        if (!V) return;
        const [z, L, ue] = V;
        return L && ue && L === "kaching_bundles" && (ue === "text" || ue === "text2") && C.legacyMetafields[L] && C.legacyMetafields[L][ue] || void 0;
      })(y, c);
      const I = Nu[y];
      return I ? I({ priceFormatter: d, product: c, totalFullPrice: g, totalDiscountedPrice: b, quantity: v, dealBar: w, legacySavedPercentage: h }) : void 0;
    })({ priceFormatter: t, product: r, totalFullPrice: n, totalDiscountedPrice: a, quantity: s, dealBar: u, legacySavedPercentage: o });
    return i.replace(/{{\s*([a-zA-Z0-9_.]*)\s*}}/g, (d, c) => l(c) || "");
  };
  var zu = A('<img class="kaching-bundles__choose-product__product-image" alt=""/>'), Eu = A('<span class="kaching-bundles__choose-product__product-title"> </span>'), Yu = A('<span class="kaching-bundles__choose-product__subtitle"><!></span>'), Qu = A('<div class="kaching-bundles__choose-product__product-price"><!></div>'), ju = A('<div class="kaching-bundles__choose-product__product-compare-at-price"><!></div>'), Ru = A("<div><!> <!></div>"), Uu = A('<div class="kaching-bundles__choose-product__product"><div class="kaching-bundles__choose-product__product-container"><!> <div class="kaching-bundles__choose-product__product-content"><!> <!> <div class="kaching-bundles__choose-product__product-price-container"><!> <!></div> <!></div></div> <!></div>');
  function Zs(t, r) {
    var n;
    $e(r, !0);
    const a = () => De(w, "$config", o), s = () => De(v, "$formatPrice", o), u = () => De(b, "$translate", o), [o, i] = Bt(), l = k(r, "product", 7), d = k(r, "dealBlock", 7), c = k(r, "dealBar", 7), g = k(r, "onChoose", 7), b = Gt(), v = yr(), w = kr();
    let h = qe(rt(((n = l().variants.find((Y) => Y.availableForSale)) == null ? void 0 : n.id) || l().variants[0].id));
    const y = f(() => l().variants.find((Y) => Y.id === e(h)) || l().variants[0]), I = f(() => e(y).image || l().image), D = f(() => d().priceRounding ? { perItem: !0, precision: d().priceRoundingPrecision, v2: a().featureFlags.price_rounding_v2 || !1 } : void 0), C = f(() => c().dealBarType === "bxgy" ? e(y).price : $n({ discountType: c().discountType, discountValue: c().discountValue, discountQuantity: 1, variantQuantities: [{ variant: e(y), quantity: 1 }], currencyRate: a().currencyRate, priceRounding: e(D) })), V = f(() => (function(Y, Q) {
      return Y.useProductCompareAtPrice && Q.compareAtPrice ? Math.max(Q.price, Q.compareAtPrice) : Q.price;
    })(d(), e(y))), z = f(() => l().url ? `${l().url}?variant=${e(h)}` : void 0), L = f(() => qr({ priceFormatter: s(), product: l(), totalFullPrice: e(V), totalDiscountedPrice: e(C), quantity: 1 })), ue = f(() => e(L)(u()(d().chooseProductModal.subtitle || ""))), te = f(() => d().chooseProductModal.buttonText);
    function j(Y) {
      U(h, Y, !0);
    }
    var N = { get product() {
      return l();
    }, set product(Y) {
      l(Y), m();
    }, get dealBlock() {
      return d();
    }, set dealBlock(Y) {
      d(Y), m();
    }, get dealBar() {
      return c();
    }, set dealBar(Y) {
      c(Y), m();
    }, get onChoose() {
      return g();
    }, set onChoose(Y) {
      g(Y), m();
    } }, de = Uu(), fe = S(de), Z = S(fe), ee = (Y) => {
      $r(Y, { get url() {
        return e(z);
      }, class: "kaching-bundles__choose-product__product-image-link", children: (Q, oe) => {
        var ie = zu();
        Ie(ie, "width", 100), Ie(ie, "height", 100), we(() => Ie(ie, "src", e(I))), p(Q, ie);
      }, $$slots: { default: !0 } });
    };
    M(Z, (Y) => {
      e(I) && Y(ee);
    });
    var ce = W(Z, 2), le = S(ce);
    $r(le, { get url() {
      return e(z);
    }, class: "kaching-bundles__choose-product__product-link", children: (Y, Q) => {
      var oe = Eu(), ie = S(oe, !0);
      P(oe), we(() => Tt(ie, l().title)), p(Y, oe);
    }, $$slots: { default: !0 } });
    var X = W(le, 2), _ = (Y) => {
      var Q = Yu();
      _e(S(Q), () => e(ue)), P(Q), p(Y, Q);
    };
    M(X, (Y) => {
      e(ue) && Y(_);
    });
    var E = W(X, 2), R = S(E);
    Me(R, () => e(C), (Y) => {
      var Q = Qu();
      _e(S(Q), () => s()(e(C))), P(Q), p(Y, Q);
    });
    var x = W(R, 2), q = (Y) => {
      var Q = Be();
      Me(se(Q), () => e(V), (oe) => {
        var ie = ju();
        _e(S(ie), () => s()(e(V))), P(ie), p(oe, ie);
      }), p(Y, Q);
    };
    M(x, (Y) => {
      e(V) && e(V) > e(C) && Y(q);
    }), P(E);
    var F = W(E, 2), T = (Y) => {
      var Q = Ru(), oe = S(Q);
      In(oe, { get product() {
        return l();
      }, class: "kaching-bundles__choose-product__product-option-names" }), _r(W(oe, 2), { get product() {
        return l();
      }, get selectedVariantId() {
        return e(h);
      }, onChange: j }), P(Q), p(Y, Q);
    };
    M(F, (Y) => {
      l().variants.length > 1 && Y(T);
    }), P(ce), P(fe), Mt(W(fe, 2), { element: "span", class: "kaching-bundles__choose-product__product-button", onclick: function() {
      g()({ product: l(), variant: e(y) });
    }, children: (Y, Q) => {
      var oe = Be(), ie = se(oe), pe = (G) => {
        var ve = pa();
        we((J) => Tt(ve, J), [() => u()(e(te))]), p(G, ve);
      }, $ = (G) => {
        p(G, pa("Choose"));
      };
      M(ie, (G) => {
        e(te) ? G(pe) : G($, !1);
      }), p(Y, oe);
    }, $$slots: { default: !0 } }), P(de), p(t, de);
    var K = Ze(N);
    return i(), K;
  }
  Ye(Zs, { product: {}, dealBlock: {}, dealBar: {}, onChoose: {} }, [], [], !0);
  var $u = A('<img alt="Close"/>'), Zu = A('<div class="kaching-bundles__choose-product"><div class="kaching-bundles__choose-product__header"><h2 class="kaching-bundles__choose-product__heading"><!></h2> <!></div> <div class="kaching-bundles__choose-product__products"></div></div>');
  function jl(t, r) {
    $e(r, !0);
    const [n, a] = Bt(), s = k(r, "dealBlock", 7), u = k(r, "dealBar", 7), o = k(r, "products", 23, () => []), i = k(r, "onChoose", 7), l = k(r, "onClose", 7), d = Gt(), c = f(() => s().chooseProductModal), g = f(() => ((V) => cr({ "kaching-choose-product-button-size": V.buttonSize + "px", "kaching-choose-product-text-size": V.textSize + "px", "kaching-choose-product-price-color": Te(V.priceColor), "kaching-choose-product-compare-at-price-color": Te(V.compareAtPriceColor), "kaching-choose-product-text-color": Te(V.textColor), "kaching-choose-product-button-color": Te(V.buttonColor), "kaching-choose-product-button-text-color": Te(V.buttonTextColor), "kaching-choose-product-photo-size": V.productPhotoSize + "px" }))(e(c)));
    var b = { get dealBlock() {
      return s();
    }, set dealBlock(V) {
      s(V), m();
    }, get dealBar() {
      return u();
    }, set dealBar(V) {
      u(V), m();
    }, get products() {
      return o();
    }, set products(V = []) {
      o(V), m();
    }, get onChoose() {
      return i();
    }, set onChoose(V) {
      i(V), m();
    }, get onClose() {
      return l();
    }, set onClose(V) {
      l(V), m();
    } }, v = Zu(), w = S(v), h = S(w), y = S(h), I = (V) => {
      var z = pa();
      we((L) => Tt(z, L), [() => De(d, "$translate", n)(e(c).heading)]), p(V, z);
    };
    M(y, (V) => {
      e(c).heading && V(I);
    }), P(h), Mt(W(h, 2), { element: "span", class: "kaching-bundles__choose-product__close", get onclick() {
      return l();
    }, children: (V, z) => {
      var L = $u();
      we(() => Ie(L, "src", "data:image/svg+xml,%3csvg%20width='12'%20height='12'%20viewBox='0%200%2012%2012'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M11%201L1%2011M1%201L11%2011'%20stroke='%23344054'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e")), p(V, L);
    }, $$slots: { default: !0 } }), P(w);
    var D = W(w, 2);
    jt(D, 21, o, (V) => V.id, (V, z) => {
      Zs(V, { get dealBlock() {
        return s();
      }, get dealBar() {
        return u();
      }, get product() {
        return e(z);
      }, get onChoose() {
        return i();
      } });
    }), P(D), P(v), we(() => Rt(v, e(g))), p(t, v);
    var C = Ze(b);
    return a(), C;
  }
  Ye(jl, { dealBlock: {}, dealBar: {}, products: {}, onChoose: {}, onClose: {} }, [], [], !0);
  var Ku = A('<div class="kaching-bundles"><!></div>');
  function Ks(t, r) {
    $e(r, !0);
    const n = k(r, "config", 7), a = k(r, "dealBlock", 7), s = k(r, "dealBar", 7), u = k(r, "products", 23, () => []), o = k(r, "mediaImages", 7), i = k(r, "translations", 7), { setConfig: l } = rl(n()), { setMoneyFormat: d } = al(n().moneyFormat), { setTranslations: c } = tl(i()), { setMediaImages: g } = El(o()), { setSwatchSettings: b } = Yl({ swatchOptions: a().swatchOptions || [], swatchSize: a().swatchSize, swatchShape: a().swatchShape });
    Xe(() => {
      l(n());
    }), Xe(() => {
      d(n().moneyFormat, !!a().showPricesWithoutDecimals);
    }), Xe(() => {
      c(i());
    }), Xe(() => {
      g(o());
    }), Xe(() => {
      b({ swatchOptions: a().swatchOptions || [], swatchSize: a().swatchSize, swatchShape: a().swatchShape });
    });
    var v = { get config() {
      return n();
    }, set config(h) {
      n(h), m();
    }, get dealBlock() {
      return a();
    }, set dealBlock(h) {
      a(h), m();
    }, get dealBar() {
      return s();
    }, set dealBar(h) {
      s(h), m();
    }, get products() {
      return u();
    }, set products(h = []) {
      u(h), m();
    }, get mediaImages() {
      return o();
    }, set mediaImages(h) {
      o(h), m();
    }, get translations() {
      return i();
    }, set translations(h) {
      i(h), m();
    } }, w = Ku();
    return jl(S(w), { get dealBlock() {
      return a();
    }, get dealBar() {
      return s();
    }, get products() {
      return u();
    }, onChoose: () => {
    }, onClose: () => {
    } }), P(w), p(t, w), Ze(v);
  }
  customElements.define("kaching-bundles-choose-product", Ye(Ks, { config: { attribute: "config", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, dealBar: { attribute: "deal-bar", type: "Object" }, translations: { attribute: "translations", type: "Object" }, products: { attribute: "products", type: "Array" }, mediaImages: { attribute: "media-images", type: "Array" } }, [], [], !1, (t) => class extends t {
    constructor() {
      super(), Ut(this, "component"), this.component = this;
    }
  })), Wn = !0;
  var Xu = $a('<svg width="102" height="60" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="47.9" cy="23.5" rx="47.9" ry="23.5" transform="matrix(.9929 .11897 -.14278 .98975 6.7 2)" fill="currentColor"></ellipse><ellipse cx="47.9" cy="23.5" rx="47.9" ry="23.5" transform="matrix(.9929 .11897 -.14278 .98975 6.7 2)" fill="#000" fill-opacity=".3"></ellipse><mask id="a" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="3" y="5" width="96" height="48"><ellipse cx="47.9" cy="23.5" rx="47.9" ry="23.5" transform="matrix(.9929 .11897 -.14278 .98975 6.7 0)" fill="currentColor"></ellipse></mask><g mask="url(#a)"><ellipse cx="47.9" cy="23.5" rx="47.9" ry="23.5" transform="matrix(.9929 .11897 -.14278 .98975 6.7 0)" fill="currentColor"></ellipse></g><path class="most-popular-text" d="M28 15.4 25.4 24a.3.3 0 0 1 0 .1.2.2 0 0 1-.2.1c-.4.1-.7 0-.8-.4a1007.3 1007.3 0 0 1-3.9-9.2l-.8 7.6a.5.5 0 0 0 0 .2l.6.8a.7.7 0 0 1 0 .1.2.2 0 0 1 0 .1c0 .5-1.7.1-2 0-1 0 .1-1 .2-1.4l1.1-9c0-.4-.1-.7-.5-1a.4.4 0 0 1-.1-.2v-.2a.2.2 0 0 1 .1 0 15.2 15.2 0 0 1 3.1.2h.1c.1 0 0 0 0 .1.3.5-.5.7-.3 1.2a1361.6 1361.6 0 0 1 3.2 8.1l2.3-7.3a.7.7 0 0 0-.1-.6c-.3-.4-1-1 .1-1l2.7.4c.2 0 .3.2.2.4a.4.4 0 0 1-.1.2c-.3.3-.5.5-.4 1a771.7 771.7 0 0 0 2.5 10c.5.5.7 1-.3.8l-2.2-.3c-.5 0-.5-.4-.1-1a.7.7 0 0 0 .1-.6l-1.6-7.6c0-.2-.1-.2-.1 0zm24 4.7.1 4.5c0 1 .6 1.5 1.6 1.5.3 0 .5-.2.6-.5.1-.4.3-.5.5-.3h.1v.1c.1 1.1-.4 2-1.5 2-2.3.4-3.2-1.2-3.3-3.3l-.2-4.1c0-.4-.2-.5-.6-.5-.5 0-.8-.1-.7-.7a.2.2 0 0 1 .2-.1c1.3.2 2-.3 2-1.6a.2.2 0 0 1 .2-.1c1.1-.5.9 1.3.9 1.9a.1.1 0 0 0 .1.1l2.2.3.2.1c.1.3.1.5-.1.7a.2.2 0 0 1-.1 0 .4.4 0 0 1-.1 0l-2-.1a.1.1 0 0 0-.1 0zm-11.6 4.6c-.7.8-1.8 1.2-3 1.1-1.1 0-2.3-.5-3.3-1.4A5.7 5.7 0 0 1 33 23a5 5 0 0 1-.6-1.7 4 4 0 0 1 .1-1.7c.1-.5.4-1 .8-1.4.7-.7 1.7-1.2 2.9-1.1 1.2 0 2.4.6 3.3 1.4.5.4.9 1 1.2 1.5.3.5.5 1.1.5 1.7a4 4 0 0 1 0 1.6c-.2.6-.5 1-.8 1.4zm-2.4.4c.3 0 .5-.3.7-.5l.5-1v-1.4a6.4 6.4 0 0 0-.3-1.4 6.4 6.4 0 0 0-.6-1.4 4.7 4.7 0 0 0-.8-1 2.6 2.6 0 0 0-1-.6 1.5 1.5 0 0 0-.9 0c-.3 0-.5.3-.7.5l-.4 1a4.7 4.7 0 0 0 0 1.4 6.4 6.4 0 0 0 1.7 3.8c.3.3.6.5 1 .6.2 0 .5.1.8 0zm8-6c-1-.8-2.4-.4-2.3 1 0 .4.3.8.7 1l3 1.2c1.1.5 2.2 2.5 1.1 3.6-1.6 1.8-5.6.6-6.8-1.3-.2-.4-.1-.8.4-1 1.2-.5 1.5 1.5 2.3 2 1 .8 3 .6 2.4-1.1-.3-1-3.2-1.8-3.8-2.2-1.9-1.2-1.8-4 .8-4.3 1.6-.1 4.5.6 4.7 2.6a.3.3 0 0 1 0 .3c-1.1 1.3-1.9-1.3-2.5-1.8zM28.3 34.9c0 1.4 0 2 .8 3 .2.2.2.4 0 .6a.3.3 0 0 1-.2 0l-3.8-.3a.4.4 0 0 1-.3 0c-.3-.4-.3-.7 0-1a1 1 0 0 0 .4-.8L25 28c0-.4-.3-.9-.8-1.4a.3.3 0 0 1 0-.1.2.2 0 0 1 0-.1c0-.3.2-.4.6-.3 3.4.2 9.4.1 9.7 4.8.3 3.8-3 4.1-6 3.9zm-.2-6.7c0 1.4 0 3 .2 4.6 0 .3.2.5.5.6 3.4 1 2.5-3.2 1.6-4.6-.3-.5-.8-.9-1.5-1.1-.5-.2-.8 0-.8.5zM59.5 41c-1.7 1.3-4.3.4-5.2-1.4-1-1.8 0-4.1-1.3-5.8a.4.4 0 0 1 0-.2c0-.6.4-.5.8-.5a19.9 19.9 0 0 1 2.5 0 .4.4 0 0 1 .4.3l.2 5.3c0 .8.3 1.8 1.1 1.8 1.7.2 1-4.2 1-5.3a.5.5 0 0 0-.2-.2l-.5-.8c-.3-.3-.2-.5.3-.6h2.9c.3 0 .4 0 .4.4l.3 6c0 1.6 1.4 1.6 1.3-.2l-.3-7c0-.8-.3-1.2-.8-1.8a.3.3 0 0 1 0-.2.3.3 0 0 1 0-.2.3.3 0 0 1 .2 0l2.8-1.2c.5-.2.8 0 .8.6l.5 10.4c0 .5.2.8.6 1.2.3.4.4 1-.4.8-.9 0-3.1 0-3.9-.4a.4.4 0 0 0-.2 0c-.9 0-2.7.1-3.1-1a.1.1 0 0 0-.2 0zm-16.4-3c-.5 1-1.5 1.6-2.7 1.8-1.2.2-2.5 0-3.6-.7a5.7 5.7 0 0 1-1.5-1.2 5 5 0 0 1-.9-1.6 4.2 4.2 0 0 1-.2-1.7 3.5 3.5 0 0 1 .5-1.6c.5-.9 1.5-1.5 2.7-1.7 1.2-.2 2.5 0 3.6.7a5.7 5.7 0 0 1 1.4 1.2c.5.5.8 1 1 1.6.2.5.2 1.1.2 1.7a3.5 3.5 0 0 1-.5 1.5zm-3.3 1c.2 0 .3-.1.4-.4l.3-.8v-1.3a8.8 8.8 0 0 0-.3-1.3 8.8 8.8 0 0 0-.5-1.3 5.9 5.9 0 0 0-.6-1.1l-.6-.6c-.2-.2-.4-.2-.6-.2-.2 0-.3.2-.4.4l-.3 1v1.1a8.8 8.8 0 0 0 1.4 3.8l.6.6c.2.1.4.2.6.1z" fill="#FEFDFD"></path><path class="most-popular-text" d="M46.9 32.7a3 3 0 0 1 2.8-.3c2.5.8 3.6 2.5 3.5 5-.2 2.9-3.2 4.2-5.5 2.9-.2-.1-.2 0-.2 0 .1 1-.2 2.2.7 3 .3.2.4.5.1.7a.3.3 0 0 1-.2.1 401 401 0 0 0-3.5-.3c-.4 0-.6-.3-.7-.6a.3.3 0 0 1 0-.1.5.5 0 0 1 .1-.1l.5-.7a.4.4 0 0 0 0-.2l-.2-7.3c0-.6-1.1-.9-.9-1.6a.3.3 0 0 1 .2-.2l2.6-1a.2.2 0 0 1 .2 0c.2.1.4.4.4.7zM49 40c2.2 0 .5-5.5-.1-6.4-.7-.8-1.5-.7-1.7.4v3.4c.2.9.6 2.6 1.8 2.6zm24.5 2.7c-2.7 1.4-5.7-1-6.1-3.7-.7-3.5 2.8-5.8 5.8-3.8a.1.1 0 0 0 .1 0c.3-.7 2.3 0 2.9.2.4 0 .6.3.5.7a.3.3 0 0 1 0 .1.3.3 0 0 1-.1 0c-.4.4-.6.8-.6 1.2 0 2.3.2 3.7.2 4.2s1 1.2.7 1.7a.2.2 0 0 1-.1 0 .3.3 0 0 1-.2.1l-2.6-.3a.3.3 0 0 1-.2 0l-.2-.4a.1.1 0 0 0-.1 0zm-.4-5.2c-.2-1.8-2.7-3.4-2.8-.7-.1 1.5.3 4.6 1.9 5.5a.4.4 0 0 0 .2 0c1.4-.3.8-3.5.7-4.8zM80.5 36.5c.3-.3.5-.7 1-.9 3.8-1.6 3.6 4.9.9 2.9-.5-.4-.5-1.7-1.2-1.5a.3.3 0 0 0-.1 0 .3.3 0 0 0 0 .2c-.4.7-.4 4.6.1 5.2.2.3 1.5 1.2.2 1.2a52 52 0 0 1-3.5-.3c-.3 0-.5-.2-.5-.5a.4.4 0 0 1 0-.2c.4-.4.6-.7.6-1.2l-.2-3.5a.4.4 0 0 0 0-.2l-.9-1c-.2-.2 0-.4.3-.6l2.6-1c.3 0 .5 0 .5.4v1h.2z" fill="#FEFDFD"></path><path class="most-popular-text" fill-rule="evenodd" clip-rule="evenodd" d="m82.2 24.2-.7-6.2-.7 6.2-2.7-2.1 2 2.7-6.1.7 6.2.7L78 29l2.8-2.1.7 6.1.7-6.1L85 29l-2.2-2.8 6.2-.7-6.1-.7 2-2.7-2.7 2.1z" fill="#fff"></path><path class="most-popular-text" d="M45 4v1a2 2 0 0 0 2 2h1-1a2 2 0 0 0-2 2v1-1a2 2 0 0 0-2-2h-1 1a2 2 0 0 0 2-2V4zm12 41v1a2 2 0 0 0 2 2h1-1a2 2 0 0 0-2 2v1-1a2 2 0 0 0-2-2h-1 1a2 2 0 0 0 2-2v-1zM13 22v3a4 4 0 0 0 4 4h3-3a4 4 0 0 0-4 4v3-3a4 4 0 0 0-4-4H6h3a4 4 0 0 0 4-4v-3zM67 4v3a4 4 0 0 0 4 4h3-3a4 4 0 0 0-4 4v3-3a4 4 0 0 0-4-4h-3 3a4 4 0 0 0 4-4V4z" fill="#fff"></path></svg>');
  function Xs(t) {
    p(t, Xu());
  }
  Ye(Xs, {}, [], [], !0);
  var Hu = A('<div class="kaching-bundles__bar-most-popular kaching-bundles__bar-most-popular--fancy"><!></div>'), Ju = A('<div class="kaching-bundles__bar-most-popular__content"><!></div>'), ec = A('<div class="kaching-bundles__bar-most-popular kaching-bundles__bar-most-popular--simple"><!></div>');
  function Zn(t, r) {
    $e(r, !0);
    const n = "MOST POPULAR", a = k(r, "style", 7, "simple"), s = k(r, "text", 7, n);
    var u = { get style() {
      return a();
    }, set style(c = "simple") {
      a(c), m();
    }, get text() {
      return s();
    }, set text(c = n) {
      s(c), m();
    } }, o = Be(), i = se(o), l = (c) => {
      var g = Hu();
      Xs(S(g)), P(g), p(c, g);
    }, d = (c) => {
      var g = ec();
      Me(S(g), s, (b) => {
        var v = Ju();
        _e(S(v), () => s() || n), P(v), p(b, v);
      }), P(g), p(c, g);
    };
    return M(i, (c) => {
      a() === "most-popular" ? c(l) : c(d, !1);
    }), p(t, o), Ze(u);
  }
  Ye(Zn, { style: {}, text: {} }, [], [], !0);
  const ya = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3e%3crect%20width='100'%20height='100'%20fill='transparent'%20/%3e%3c/svg%3e";
  var tc = A('<img alt="" class="kaching-bundles__free-gift__image"/>'), rc = A('<div class="kaching-bundles__free-gift__image"></div>'), nc = A('<span class="kaching-bundles__free-gift__text"><!></span>'), ac = A('<div class="kaching-bundles__free-gift__full-price"><!></div>'), lc = A('<div class="kaching-bundles__free-gift"><div class="kaching-bundles__free-gift__main"><!> <div class="kaching-bundles__free-gift__content"><!> <!></div></div> <!></div>');
  function Hs(t, r) {
    $e(r, !0);
    const n = () => De(v, "$formatPrice", a), [a, s] = Bt();
    let u = k(r, "dealBlock", 7), o = k(r, "freeGift", 7), i = k(r, "product", 7), l = k(r, "dealBarSelected", 7, !1), d = k(r, "sets", 7), c = k(r, "mainProductVariantId", 7), g = k(r, "onChange", 7);
    const b = Gt(), v = yr(), w = Dr(), h = f(() => {
      var _;
      return i() ? o().variantGIDs ? o().variantGIDs.map(Nt) : (_ = i()) == null ? void 0 : _.variants.map((E) => E.id) : null;
    }), y = f(() => {
      if (i()) return { ...i(), variants: i().variants.filter((_) => _.availableForSale && (!e(h) || e(h).includes(_.id))) };
    });
    let I = qe(void 0);
    const D = f(() => (function(_, E) {
      if (_ !== void 0) return _;
      if (E != null && E.availableForSale && E.variants.length > 0) return E.variants[0].id;
    })(e(I), e(y))), C = f(() => e(y) && e(D) ? e(y).variants.find((_) => _.id === e(D)) : void 0), V = f(() => {
      var _, E;
      return o().mediaImageGID ? De(w, "$getMediaImageUrl", a)(o().mediaImageGID) : ((_ = e(C)) == null ? void 0 : _.image) || ((E = i()) == null ? void 0 : E.image);
    }), z = f(() => o().quantity * d()), L = f(() => (function(_, E) {
      if (!E) return 0;
      let R = E.price;
      return E.compareAtPrice && _.useProductCompareAtPrice && (R = Math.max(R, E.compareAtPrice)), R * e(z);
    })(u(), e(C))), ue = f(() => ((_, E) => {
      const { fonts: R, colors: x, cornerRadius: q } = _;
      return cr({ "kaching-free-gift-background-color": x.freeGiftBackground && Te(x.freeGiftBackground), "kaching-free-gift-text-color": x.freeGiftText && Te(x.freeGiftText), "kaching-free-gift-selected-background-color": x.freeGiftSelectedBackground && Te(x.freeGiftSelectedBackground), "kaching-free-gift-selected-text-color": x.freeGiftSelectedText && Te(x.freeGiftSelectedText), "kaching-free-gift-font-size": R.freeGift && R.freeGift.size + "px", "kaching-free-gift-font-weight": R.freeGift && br(R.freeGift.style), "kaching-free-gift-font-style": R.freeGift && mr(R.freeGift.style), "kaching-free-gift-image-border-radius": (q || 0) / 2 + "px", "kaching-free-gift-image-height": E.imageSize + "px" });
    })(u(), o())), te = f(() => qr({ priceFormatter: n(), product: i(), totalFullPrice: e(L), totalDiscountedPrice: 0, quantity: e(z) })), j = f(() => o() ? e(te)(De(b, "$translate", a)(o().text)) : ""), N = f(() => {
      var _;
      if ((_ = i()) != null && _.url) return e(D) ? `${i().url}?variant=${e(D)}` : i().url;
    });
    function de(_) {
      U(I, _, !0);
    }
    let fe;
    nn(() => {
      o().productGID, U(I, void 0), fe = void 0;
    }), nn(() => {
      if (!c() || !e(y) || c() === fe) return;
      const _ = fe;
      fe = c(), e(y).variants.some((E) => E.id === c()) && (e(I) !== void 0 && e(I) !== _ || U(I, c(), !0));
    }), Xe(() => {
      var _;
      e(C) && ((_ = i()) != null && _.availableForSale) && e(z) && Ot(() => {
        g()({ variant: e(C), product: i(), fullPrice: o().showPrice ? e(L) : 0 });
      });
    });
    var Z = { get dealBlock() {
      return u();
    }, set dealBlock(_) {
      u(_), m();
    }, get freeGift() {
      return o();
    }, set freeGift(_) {
      o(_), m();
    }, get product() {
      return i();
    }, set product(_) {
      i(_), m();
    }, get dealBarSelected() {
      return l();
    }, set dealBarSelected(_ = !1) {
      l(_), m();
    }, get sets() {
      return d();
    }, set sets(_) {
      d(_), m();
    }, get mainProductVariantId() {
      return c();
    }, set mainProductVariantId(_) {
      c(_), m();
    }, get onChange() {
      return g();
    }, set onChange(_) {
      g(_), m();
    } }, ee = Be(), ce = se(ee), le = (_) => {
      var E = lc(), R = S(E), x = S(R);
      {
        let ie = f(() => l() ? e(N) : void 0);
        $r(x, { get url() {
          return e(ie);
        }, class: "kaching-bundles__free-gift__link", children: (pe, $) => {
          var G = Be(), ve = se(G), J = (Se) => {
            var ae = tc();
            we(() => {
              Ie(ae, "src", e(V)), Ie(ae, "height", o().imageSize || 0);
            }), p(Se, ae);
          }, ke = (Se) => {
            var ae = rc();
            let ye;
            we((Ae) => ye = Rt(ae, "", ye, Ae), [() => {
              var Ae, Ee;
              return { height: `${(Ae = o().imageSize || 0) != null ? Ae : ""}px`, width: `${(Ee = (i() || o().mediaImageGID) && o().imageSize || 0) != null ? Ee : ""}px` };
            }]), p(Se, ae);
          };
          M(ve, (Se) => {
            e(V) ? Se(J) : Se(ke, !1);
          }), p(pe, G);
        }, $$slots: { default: !0 } });
      }
      var q = W(x, 2), F = S(q), T = (ie) => {
        var pe = Be();
        Me(se(pe), () => e(j), ($) => {
          var G = nc();
          _e(S(G), () => e(j)), P(G), p($, G);
        }), p(ie, pe);
      };
      M(F, (ie) => {
        e(j) && ie(T);
      });
      var K = W(F, 2), Y = (ie) => {
        _r(ie, { get product() {
          return e(y);
        }, get selectedVariantId() {
          return e(D);
        }, onChange: de, hideUnavailable: !0 });
      };
      M(K, (ie) => {
        l() && e(y) && e(y).variants.length > 1 && e(D) && ie(Y);
      }), P(q), P(R);
      var Q = W(R, 2), oe = (ie) => {
        var pe = Be();
        Me(se(pe), () => e(L), ($) => {
          var G = ac();
          _e(S(G), () => n()(e(L))), P(G), p($, G);
        }), p(ie, pe);
      };
      M(Q, (ie) => {
        o().showPrice && e(L) > 0 && ie(oe);
      }), P(E), we(() => {
        Ie(E, "data-free-gift-id", o().id), Rt(E, e(ue));
      }), p(_, E);
    };
    M(ce, (_) => {
      o().productGID && !e(C) || _(le);
    }), p(t, ee);
    var X = Ze(Z);
    return s(), X;
  }
  Ye(Hs, { dealBlock: {}, freeGift: {}, product: {}, dealBarSelected: {}, sets: {}, mainProductVariantId: {}, onChange: {} }, [], [], !0);
  var ic = A('<div class="kaching-bundles__free-gift__divider"></div>'), sc = A("<!> <!>", 1);
  function Kn(t, r) {
    $e(r, !0);
    let n = k(r, "dealBlock", 7), a = k(r, "freeGifts", 7), s = k(r, "otherProducts", 7), u = k(r, "dealBarSelected", 7), o = k(r, "sellingPlan", 7), i = k(r, "sets", 7, 1), l = k(r, "mainProductVariantId", 7), d = k(r, "onChange", 7), c = qe(rt({})), g = f(() => a().filter((h) => !h.applyOnlyForSubscriptions || o()));
    const b = f(() => e(g).flatMap((h) => {
      const y = h.productGID ? s().find((D) => D.id === Nt(h.productGID)) : void 0;
      if (h.productGID && !(y != null && y.availableForSale)) return [];
      const I = y && _a(y);
      return { freeGift: h, product: I };
    }));
    Xe(() => {
      (function(h, y) {
        if (!a().length) return;
        const I = h.filter((D) => D.id in y).map((D) => ({ id: D.id, variant: y[D.id].variant, product: y[D.id].product, quantity: D.quantity * i(), fullPrice: y[D.id].fullPrice }));
        d()(I);
      })(e(g), e(c));
    });
    var v = { get dealBlock() {
      return n();
    }, set dealBlock(h) {
      n(h), m();
    }, get freeGifts() {
      return a();
    }, set freeGifts(h) {
      a(h), m();
    }, get otherProducts() {
      return s();
    }, set otherProducts(h) {
      s(h), m();
    }, get dealBarSelected() {
      return u();
    }, set dealBarSelected(h) {
      u(h), m();
    }, get sellingPlan() {
      return o();
    }, set sellingPlan(h) {
      o(h), m();
    }, get sets() {
      return i();
    }, set sets(h = 1) {
      i(h), m();
    }, get mainProductVariantId() {
      return l();
    }, set mainProductVariantId(h) {
      l(h), m();
    }, get onChange() {
      return d();
    }, set onChange(h) {
      d(h), m();
    } }, w = Be();
    return jt(se(w), 19, () => e(b), ({ freeGift: h, product: y }) => h.id, (h, y, I) => {
      let D = () => e(y).freeGift;
      var C = sc(), V = se(C);
      Hs(V, { get dealBlock() {
        return n();
      }, get freeGift() {
        return D();
      }, get product() {
        return e(y).product;
      }, get dealBarSelected() {
        return u();
      }, get sets() {
        return i();
      }, get mainProductVariantId() {
        return l();
      }, onChange: (ue) => (function(te, j) {
        j.variant ? e(c)[te] = j : delete e(c)[te];
      })(D().id, ue) });
      var z = W(V, 2), L = (ue) => {
        p(ue, ic());
      };
      M(z, (ue) => {
        e(I) < e(b).length - 1 && ue(L);
      }), p(h, C);
    }), p(t, w), Ze(v);
  }
  Ye(Kn, { dealBlock: {}, freeGifts: {}, otherProducts: {}, dealBarSelected: {}, sellingPlan: {}, sets: {}, mainProductVariantId: {}, onChange: {} }, [], [], !0);
  var oc = $a('<svg width="14" height="10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.334 1 5 8.333 1.667 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>');
  function ll(t) {
    p(t, oc());
  }
  function Rl(t) {
    const { unitPriceReferenceValue: r, unitPriceReferenceUnit: n } = t;
    return r && n ? r == 1 ? n : `${r}${n}` : null;
  }
  function Ul(t, r) {
    const n = t.reduce((a, { variant: s, quantity: u }) => {
      const { unitPriceQuantityValue: o, unitPriceQuantityUnit: i, unitPriceReferenceValue: l, unitPriceReferenceUnit: d } = s;
      if (!(o && i && l && d)) return a;
      const c = (function(g, b, v) {
        if (b === v) return g;
        if (b === "g" && v === "kg" || b === "ml" && v === "l") return g / 1e3;
      })(o, i, d);
      return c ? a + c / l * u : a;
    }, 0);
    return n ? r / n : null;
  }
  Ye(ll, {}, [], [], !0);
  var uc = A('<img alt="" class="kaching-bundles__upsell__image"/>'), cc = A('<div class="kaching-bundles__upsell__price"><!></div>'), dc = A('<div class="kaching-bundles__upsell__full-price"><!></div>'), gc = A('<div class="kaching-bundles__upsell__price"><!></div>'), vc = A('<div class="kaching-bundles__upsell__full-price"><!></div>'), fc = A('<div class="kaching-bundles__upsell__pricing-row kaching-bundles__upsell__pricing-row--secondary"><!> <!></div>'), pc = A('<div class="kaching-bundles__upsell__pricing-row kaching-bundles__upsell__pricing-row--main"><!> <!></div> <!>', 1), hc = A('<div class="kaching-bundles__upsell__price"><!></div>'), bc = A('<div class="kaching-bundles__upsell__full-price"><!></div>'), mc = A('<div class="kaching-bundles__upsell__unit-price"><!> </div>'), kc = A('<div class="kaching-bundles__upsell__pricing-row kaching-bundles__upsell__pricing-row--main"><!> <!></div> <div class="kaching-bundles__upsell__pricing-row kaching-bundles__upsell__pricing-row--secondary"><!></div>', 1), _c = A('<div class="kaching-bundles__upsell__price"><!></div>'), yc = A('<div class="kaching-bundles__upsell__full-price"><!></div>'), Pc = A("<!> <!>", 1), wc = A('<div class="kaching-bundles__upsell"><div class="kaching-bundles__upsell__main"><!> <!> <div class="kaching-bundles__upsell__content"><!> <!></div></div> <div class="kaching-bundles__upsell__pricing"><!></div></div>');
  function Js(t, r) {
    $e(r, !0);
    const n = () => De(I, "$config", s), a = () => De(h, "$formatPrice", s), [s, u] = Bt();
    let o = k(r, "dealBlock", 7), i = k(r, "upsell", 7), l = k(r, "otherProducts", 23, () => []), d = k(r, "complementaryProducts", 23, () => []), c = k(r, "dealBarSelected", 7, !1), g = k(r, "sellingPlan", 7), b = k(r, "sets", 7), v = k(r, "onChange", 7);
    const w = Gt(), h = yr(), y = Dr(), I = kr();
    let D = qe(rt(i().preselected)), C = qe(void 0);
    const V = f(() => i().productSource === "complementary" ? d()[0] : l().find(($) => $.id === Nt(i().productGID))), z = f(() => e(V) ? i().variantGIDs ? i().variantGIDs.map(Nt) : e(V).variants.map(($) => $.id) : null), L = f(() => {
      if (e(V)) return { ...e(V), variants: e(V).variants.filter(($) => $.availableForSale && (!e(z) || e(z).includes($.id))) };
    }), ue = f(() => (function($, G) {
      if ($ !== void 0) return $;
      if (G != null && G.availableForSale && G.variants.length > 0) return G.variants[0].id;
    })(e(C), e(L))), te = f(() => {
      var $;
      return ($ = e(L)) == null ? void 0 : $.variants.find((G) => G.id === e(ue));
    }), j = f(() => De(y, "$getMediaImageUrl", s)(i().mediaImageGID)), N = f(() => (($, G) => {
      const { fonts: ve, colors: J, cornerRadius: ke } = $;
      return cr({ "kaching-upsell-background-color": J.upsellBackground && Te(J.upsellBackground), "kaching-upsell-text-color": J.upsellText && Te(J.upsellText), "kaching-upsell-selected-background-color": J.upsellSelectedBackground && Te(J.upsellSelectedBackground), "kaching-upsell-selected-text-color": J.upsellSelectedText && Te(J.upsellSelectedText), "kaching-upsell-font-size": ve.upsell && ve.upsell.size + "px", "kaching-upsell-font-weight": ve.upsell && br(ve.upsell.style), "kaching-upsell-font-style": ve.upsell && mr(ve.upsell.style), "kaching-upsell-image-border-radius": (ke || 0) / 2 + "px", "kaching-upsell-image-height": G.imageSize + "px" });
    })(o(), i())), de = f(() => {
      var $;
      return ($ = e(V)) != null && $.url ? `${e(V).url}?variant=${e(ue)}` : void 0;
    }), fe = f(() => o().priceRounding ? { perItem: o().showPricesPerItem, precision: o().priceRoundingPrecision, v2: n().featureFlags.price_rounding_v2 || !1 } : void 0), Z = f(() => i().quantity * b()), ee = f(() => (function($) {
      if (!$) return 0;
      let G = $.price;
      return o().useProductCompareAtPrice && $.compareAtPrice && (G = Math.max(G, $.compareAtPrice)), G * e(Z);
    })(e(te))), ce = f(() => Math.ceil(e(ee) / e(Z))), le = f(() => {
      var $;
      return e(V) && e(te) && dr(e(V), e(te), ($ = g()) == null ? void 0 : $.id);
    }), X = f(() => $n({ discountType: i().discountType, discountValue: i().discountValue, discountQuantity: i().quantity, variantQuantities: e(te) ? [{ variant: e(te), quantity: e(Z) }] : [], currencyRate: n().currencyRate, priceRounding: e(fe), sellingPlan: e(le) })), _ = f(() => Math.ceil(e(X) / e(Z))), E = f(() => e(ee) !== e(X)), R = f(() => e(te) && Rl(e(te))), x = f(() => e(te) && Ul([{ variant: e(te), quantity: e(Z) }], e(X))), q = f(() => qr({ priceFormatter: a(), product: e(V), totalFullPrice: e(ee), totalDiscountedPrice: e(X), quantity: e(Z) })), F = f(() => e(q)(De(w, "$translate", s)(i().text)));
    function T($) {
      U(C, $, !0);
    }
    function K() {
      c() && U(D, !e(D));
    }
    nn(() => {
      i().productGID, U(C, void 0);
    }), Xe(() => {
      var $;
      if (e(te) && (($ = e(V)) != null && $.availableForSale) && e(Z)) {
        const G = e(D);
        Ot(() => {
          v()({ variant: G ? e(te) : null, product: G ? e(V) : null, discountedPrice: G ? e(X) : 0, fullPrice: G ? e(ee) : 0 });
        });
      }
    });
    var Y = { get dealBlock() {
      return o();
    }, set dealBlock($) {
      o($), m();
    }, get upsell() {
      return i();
    }, set upsell($) {
      i($), m();
    }, get otherProducts() {
      return l();
    }, set otherProducts($ = []) {
      l($), m();
    }, get complementaryProducts() {
      return d();
    }, set complementaryProducts($ = []) {
      d($), m();
    }, get dealBarSelected() {
      return c();
    }, set dealBarSelected($ = !1) {
      c($), m();
    }, get sellingPlan() {
      return g();
    }, set sellingPlan($) {
      g($), m();
    }, get sets() {
      return b();
    }, set sets($) {
      b($), m();
    }, get onChange() {
      return v();
    }, set onChange($) {
      v($), m();
    } }, Q = Be(), oe = se(Q), ie = ($) => {
      var G = wc(), ve = S(G), J = S(ve), ke = (Pe) => {
        {
          let Fe = f(() => ["kaching-bundles__upsell__checkbox", e(D) && "kaching-bundles__upsell__checkbox--selected"]);
          Mt(Pe, { element: "span", get class() {
            return e(Fe);
          }, onclick: K, children: (ze, Oe) => {
            var Ke = Be(), He = se(Ke), Ge = (tt) => {
              ll(tt);
            };
            M(He, (tt) => {
              e(D) && tt(Ge);
            }), p(ze, Ke);
          }, $$slots: { default: !0 } });
        }
      };
      M(J, (Pe) => {
        c() && Pe(ke);
      });
      var Se = W(J, 2);
      {
        let Pe = f(() => c() ? e(de) : void 0);
        $r(Se, { get url() {
          return e(Pe);
        }, class: "kaching-bundles__upsell__link", children: (Fe, ze) => {
          var Oe = uc();
          we(() => {
            var Ke, He;
            Ie(Oe, "src", e(j) || ((Ke = e(te)) == null ? void 0 : Ke.image) || ((He = e(V)) == null ? void 0 : He.image)), Ie(Oe, "height", i().imageSize || 0);
          }), p(Fe, Oe);
        }, $$slots: { default: !0 } });
      }
      var ae = W(Se, 2), ye = S(ae), Ae = (Pe) => {
        Mt(Pe, { element: "span", class: "kaching-bundles__upsell__text", onclick: K, children: (Fe, ze) => {
          var Oe = Be();
          _e(se(Oe), () => e(F)), p(Fe, Oe);
        }, $$slots: { default: !0 } });
      };
      M(ye, (Pe) => {
        e(F) && Pe(Ae);
      });
      var Ee = W(ye, 2), _t = (Pe) => {
        _r(Pe, { get product() {
          return e(L);
        }, get selectedVariantId() {
          return e(ue);
        }, onChange: T, hideUnavailable: !0 });
      };
      M(Ee, (Pe) => {
        c() && e(L) && e(L).variants.length > 1 && e(ue) && Pe(_t);
      }), P(ae), P(ve);
      var et = W(ve, 2), re = S(et), Ve = (Pe) => {
        var Fe = pc(), ze = se(Fe), Oe = S(ze);
        Me(Oe, () => e(_), (ft) => {
          var Le = cc();
          _e(S(Le), () => a()(e(_))), P(Le), p(ft, Le);
        });
        var Ke = W(Oe, 2), He = (ft) => {
          var Le = Be();
          Me(se(Le), () => e(ce), (Qe) => {
            var dt = dc();
            _e(S(dt), () => a()(e(ce))), P(dt), p(Qe, dt);
          }), p(ft, Le);
        };
        M(Ke, (ft) => {
          e(E) && ft(He);
        }), P(ze);
        var Ge = W(ze, 2), tt = (ft) => {
          var Le = fc(), Qe = S(Le);
          Me(Qe, () => e(X), (nt) => {
            var ht = gc();
            _e(S(ht), () => a()(e(X))), P(ht), p(nt, ht);
          });
          var dt = W(Qe, 2), gt = (nt) => {
            var ht = Be();
            Me(se(ht), () => e(ee), (B) => {
              var ne = vc();
              _e(S(ne), () => a()(e(ee))), P(ne), p(B, ne);
            }), p(nt, ht);
          };
          M(dt, (nt) => {
            e(E) && nt(gt);
          }), P(Le), p(ft, Le);
        };
        M(Ge, (ft) => {
          e(Z) > 1 && ft(tt);
        }), p(Pe, Fe);
      }, We = (Pe) => {
        var Fe = Be(), ze = se(Fe), Oe = (He) => {
          var Ge = kc(), tt = se(Ge), ft = S(tt);
          Me(ft, () => e(X), (gt) => {
            var nt = hc();
            _e(S(nt), () => a()(o().showPricesPerItem ? e(_) : e(X))), P(nt), p(gt, nt);
          });
          var Le = W(ft, 2), Qe = (gt) => {
            var nt = Be();
            Me(se(nt), () => e(ee), (ht) => {
              var B = bc();
              _e(S(B), () => a()(o().showPricesPerItem ? e(ce) : e(ee))), P(B), p(ht, B);
            }), p(gt, nt);
          };
          M(Le, (gt) => {
            e(E) && gt(Qe);
          }), P(tt);
          var dt = W(tt, 2);
          Me(S(dt), () => e(x), (gt) => {
            var nt = mc(), ht = S(nt);
            _e(ht, () => a()(e(x)));
            var B = W(ht);
            P(nt), we(() => {
              var ne;
              return Tt(B, ` / ${(ne = e(R)) != null ? ne : ""}`);
            }), p(gt, nt);
          }), P(dt), p(He, Ge);
        }, Ke = (He) => {
          var Ge = Pc(), tt = se(Ge);
          Me(tt, () => e(X), (Qe) => {
            var dt = _c();
            _e(S(dt), () => a()(o().showPricesPerItem ? e(_) : e(X))), P(dt), p(Qe, dt);
          });
          var ft = W(tt, 2), Le = (Qe) => {
            var dt = Be();
            Me(se(dt), () => e(ee), (gt) => {
              var nt = yc();
              _e(S(nt), () => a()(o().showPricesPerItem ? e(ce) : e(ee))), P(nt), p(gt, nt);
            }), p(Qe, dt);
          };
          M(ft, (Qe) => {
            e(E) && Qe(Le);
          }), p(He, Ge);
        };
        M(ze, (He) => {
          e(x) && e(R) && !n().ignoreUnitPrice ? He(Oe) : He(Ke, !1);
        }, !0), p(Pe, Fe);
      };
      M(re, (Pe) => {
        o().showBothPrices ? Pe(Ve) : Pe(We, !1);
      }), P(et), P(G), we(() => {
        Ie(G, "data-upsell-id", i().id), Rt(G, e(N));
      }), p($, G);
    };
    M(oe, ($) => {
      e(V) && e(V).availableForSale && e(te) && (!i().visibleOnlyWhenDealBarSelected || c()) && $(ie);
    }), p(t, Q);
    var pe = Ze(Y);
    return u(), pe;
  }
  Ye(Js, { dealBlock: {}, upsell: {}, otherProducts: {}, complementaryProducts: {}, dealBarSelected: {}, sellingPlan: {}, sets: {}, onChange: {} }, [], [], !0);
  var Sc = A('<div class="kaching-bundles__free-gift__divider"></div>'), Bc = A("<!> <!>", 1);
  function Pa(t, r) {
    $e(r, !0);
    let n = k(r, "dealBlock", 7), a = k(r, "upsells", 7), s = k(r, "otherProducts", 7), u = k(r, "complementaryProducts", 7), o = k(r, "dealBarSelected", 7), i = k(r, "sellingPlan", 7), l = k(r, "sets", 7, 1), d = k(r, "onChange", 7), c = qe(rt({}));
    const g = f(() => s().map(_a)), b = f(() => u().map(_a));
    var v = { get dealBlock() {
      return n();
    }, set dealBlock(h) {
      n(h), m();
    }, get upsells() {
      return a();
    }, set upsells(h) {
      a(h), m();
    }, get otherProducts() {
      return s();
    }, set otherProducts(h) {
      s(h), m();
    }, get complementaryProducts() {
      return u();
    }, set complementaryProducts(h) {
      u(h), m();
    }, get dealBarSelected() {
      return o();
    }, set dealBarSelected(h) {
      o(h), m();
    }, get sellingPlan() {
      return i();
    }, set sellingPlan(h) {
      i(h), m();
    }, get sets() {
      return l();
    }, set sets(h = 1) {
      l(h), m();
    }, get onChange() {
      return d();
    }, set onChange(h) {
      d(h), m();
    } }, w = Be();
    return jt(se(w), 19, a, (h) => h.id, (h, y, I) => {
      var D = Bc(), C = se(D);
      Js(C, { get dealBlock() {
        return n();
      }, get upsell() {
        return e(y);
      }, get otherProducts() {
        return e(g);
      }, get complementaryProducts() {
        return e(b);
      }, get dealBarSelected() {
        return o();
      }, get sellingPlan() {
        return i();
      }, get sets() {
        return l();
      }, onChange: (L) => (function(ue, te) {
        const { variant: j, product: N, discountedPrice: de, fullPrice: fe } = te;
        j && N ? e(c)[ue] = { variant: j, product: N, discountedPrice: de, fullPrice: fe } : delete e(c)[ue];
        const Z = a().filter((ee) => ee.id in e(c)).map((ee) => ({ id: ee.id, variant: e(c)[ee.id].variant, product: e(c)[ee.id].product, quantity: ee.quantity * l(), discountedPrice: e(c)[ee.id].discountedPrice, fullPrice: e(c)[ee.id].fullPrice }));
        d()(Z);
      })(e(y).id, L) });
      var V = W(C, 2), z = (L) => {
        p(L, Sc());
      };
      M(V, (L) => {
        e(I) < a().length - 1 && L(z);
      }), p(h, D);
    }), p(t, w), Ze(v);
  }
  Ye(Pa, { dealBlock: {}, upsells: {}, otherProducts: {}, complementaryProducts: {}, dealBarSelected: {}, sellingPlan: {}, sets: {}, onChange: {} }, [], [], !0);
  var Ic = A('<span class="kaching-bundles__bar-price__unit-label"><!></span>'), Ac = A('<div class="kaching-bundles__bar-price"><!> <!></div>');
  function Tr(t, r) {
    $e(r, !0);
    const [n, a] = Bt(), s = k(r, "amount", 7), u = k(r, "showPricesPerItem", 7), o = k(r, "unitLabel", 7, ""), i = Gt(), l = yr();
    var d = { get amount() {
      return s();
    }, set amount(h) {
      s(h), m();
    }, get showPricesPerItem() {
      return u();
    }, set showPricesPerItem(h) {
      u(h), m();
    }, get unitLabel() {
      return o();
    }, set unitLabel(h = "") {
      o(h), m();
    } }, c = Ac(), g = S(c);
    _e(g, () => De(l, "$formatPrice", n)(s()));
    var b = W(g, 2), v = (h) => {
      var y = Ic();
      _e(S(y), () => De(i, "$translate", n)(o())), P(y), p(h, y);
    };
    M(b, (h) => {
      u() && o() && h(v);
    }), P(c), p(t, c);
    var w = Ze(d);
    return a(), w;
  }
  Ye(Tr, { amount: {}, showPricesPerItem: {}, unitLabel: {} }, [], [], !0);
  var Cc = A('<div class="kaching-bundles__low-stock-alert"><!></div>');
  function on(t, r) {
    $e(r, !0);
    const [n, a] = Bt(), s = k(r, "lowStockAlert", 7), u = k(r, "inventoryQuantity", 7), o = Gt(), i = f(() => {
      return w = De(o, "$translate", n)(s().message), h = { stock: u() ? u().toString() : null }, w.replace(/\{\{\s*(\w+)\s*\}\}/g, (y, I) => {
        var D;
        return (D = h[I]) != null ? D : "";
      });
      var w, h;
    }), l = f(() => ((w) => {
      const { textColor: h } = w;
      return cr({ "kaching-bundles-low-stock-alert-text-color": Te(h) });
    })(s()));
    var d = { get lowStockAlert() {
      return s();
    }, set lowStockAlert(w) {
      s(w), m();
    }, get inventoryQuantity() {
      return u();
    }, set inventoryQuantity(w) {
      u(w), m();
    } }, c = Be(), g = se(c), b = (w) => {
      var h = Cc();
      _e(S(h), () => e(i)), P(h), we(() => Rt(h, e(l))), p(w, h);
    };
    M(g, (w) => {
      u() && u() > 0 && u() < s().threshold && w(b);
    }), p(t, c);
    var v = Ze(d);
    return a(), v;
  }
  Ye(on, { lowStockAlert: {}, inventoryQuantity: {} }, [], [], !0);
  var xc = A('<div class="kaching-bundles__bar-sold-out-badge"><!></div>');
  function wa(t, r) {
    $e(r, !0);
    const [n, a] = Bt(), s = k(r, "showAsSoldOut", 7), u = k(r, "replaceLiquid", 7), o = Gt(), i = f(() => u()(De(o, "$translate", n)(s().label)));
    var l = { get showAsSoldOut() {
      return s();
    }, set showAsSoldOut(g) {
      s(g), m();
    }, get replaceLiquid() {
      return u();
    }, set replaceLiquid(g) {
      u(g), m();
    } }, d = xc();
    _e(S(d), () => e(i)), P(d), p(t, d);
    var c = Ze(l);
    return a(), c;
  }
  Ye(wa, { showAsSoldOut: {}, replaceLiquid: {} }, [], [], !0);
  const il = (t) => {
    const { opacity: r, backgroundColor: n, textColor: a, textSize: s } = t;
    return cr({ "kaching-bundles-show-as-sold-out-opacity": r.toString(), "kaching-bundles-show-as-sold-out-background-color": Te(n), "kaching-bundles-show-as-sold-out-text-color": Te(a), "kaching-bundles-show-as-sold-out-text-size": s + "px" });
  };
  var Dc = A('<img alt="Decrease"/>'), qc = A('<img alt="Increase"/>'), Vc = A('<div class="kaching-bundles__quantity-selector"><!> <input type="number" class="kaching-bundles__quantity-selector__input" step="1"/> <!></div>');
  function sl(t, r) {
    $e(r, !0);
    let n = k(r, "value", 7), a = k(r, "onChange", 7), s = k(r, "min", 7, 1);
    const u = f(() => n() <= s());
    var o = { get value() {
      return n();
    }, set value(y) {
      n(y), m();
    }, get onChange() {
      return a();
    }, set onChange(y) {
      a(y), m();
    }, get min() {
      return s();
    }, set min(y = 1) {
      s(y), m();
    } }, i = Vc(), l = S(i);
    {
      let y = f(() => ["kaching-bundles__quantity-selector__button", e(u) && "kaching-bundles__quantity-selector__button--disabled"]);
      Mt(l, { element: "div", get class() {
        return e(y);
      }, onclick: function(I) {
        I.stopPropagation(), a()(Math.max(n() - 1, s()));
      }, get disabled() {
        return e(u);
      }, children: (I, D) => {
        var C = Dc();
        we(() => Ie(C, "src", "data:image/svg+xml,%3csvg%20width='10'%20height='10'%20viewBox='0%200%2010%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M2.08398%205H7.91732'%20stroke='%23344054'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e")), p(I, C);
      }, $$slots: { default: !0 } });
    }
    var d, c, g, b, v, w, h = W(l, 2);
    return Sn(h), Mt(W(h, 2), { element: "div", class: "kaching-bundles__quantity-selector__button", onclick: function(y) {
      y.stopPropagation(), a()(n() + 1);
    }, children: (y, I) => {
      var D = qc();
      we(() => Ie(D, "src", "data:image/svg+xml,%3csvg%20width='10'%20height='10'%20viewBox='0%200%2010%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.00065%202.08337V7.91671M2.08398%205.00004H7.91732'%20stroke='%23344054'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e")), p(y, D);
    }, $$slots: { default: !0 } }), P(i), we(() => {
      Rn(h, n()), Ie(h, "min", s());
    }), w = os(d = "blur", c = h, function(y) {
      const I = y.target, D = parseInt(I.value);
      a()(isNaN(D) ? s() : Math.max(D, s()));
    }, v = { capture: g, passive: b }), (c === document.body || c === window || c === document || c instanceof HTMLMediaElement) && Vl(() => {
      c.removeEventListener(d, w, v);
    }), p(t, i), Ze(o);
  }
  function Fc(t, r, n, a, s) {
    r()({ dealBarId: n().id, dealBarQuantity: a(n()), variantIds: e(s), preselected: !1 });
  }
  Ye(sl, { value: {}, onChange: {}, min: {} }, [], [], !0);
  var Wc = A('<img class="kaching-bundles__bar-image" alt=""/>'), Mc = A('<div class="kaching-bundles__bar-radio"></div>'), Lc = A('<span class="kaching-bundles__bar-title"><!></span>'), Gc = A('<span class="kaching-bundles__bar-label"><!></span>'), Oc = A('<div class="kaching-bundles__bar-subtitle"><!></div>'), Tc = A('<div class="kaching-bundles__bar-full-price"><!></div>'), Nc = A('<div class="kaching-bundles__bar-price"><!></div>'), zc = A('<div class="kaching-bundles__bar-full-price"><!></div>'), Ec = A('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--secondary"><!> <!></div>'), Yc = A('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--main"><!> <!></div> <!>', 1), Qc = A('<div class="kaching-bundles__bar-full-price"><!></div>'), jc = A('<div class="kaching-bundles__bar-unit-price"><!> </div>'), Rc = A('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--primary"><!> <!></div> <div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--secondary"><!></div>', 1), Uc = A('<div class="kaching-bundles__bar-full-price"><!></div>'), $c = A("<!> <!>", 1), Zc = A('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <div class="kaching-bundles__bar-second-line"><!> <!></div></div> <div class="kaching-bundles__bar-pricing"><!></div></div>', 1), Kc = A('<div class="kaching-bundles__bar-variant-selector-wrapper"><!> <!></div>'), Xc = A('<div class="kaching-bundles__bar-variants"><!> <!></div>'), Hc = A('<div><input type="radio"/> <label><!> <div class="kaching-bundles__bar-wrapper"><!> <!> <!></div> <!> <!></label> <!></div>');
  function $l(t, r) {
    $e(r, !0);
    const n = () => De(te, "$config", u), a = () => De(L, "$formatPrice", u), s = () => De(z, "$translate", u), [u, o] = Bt();
    let i = k(r, "dealBlock", 7), l = k(r, "dealBar", 7), d = k(r, "product", 7), c = k(r, "otherProducts", 23, () => []), g = k(r, "complementaryProducts", 23, () => []), b = k(r, "customQuantity", 7, void 0), v = k(r, "currentVariantId", 7, void 0), w = k(r, "componentId", 7), h = k(r, "selected", 7, !1), y = k(r, "sellingPlan", 7, void 0), I = k(r, "onDealBarSelect", 7), D = k(r, "onDealBarDeselect", 7), C = k(r, "onVariantSelect", 7), V = k(r, "onVariantsChange", 7);
    const z = Gt(), L = yr(), ue = Dr(), te = kr();
    let j = qe(rt([])), N = qe(rt([]));
    const de = f(() => i().priceRounding ? { perItem: i().showPricesPerItem, precision: i().priceRoundingPrecision, v2: n().featureFlags.price_rounding_v2 || !1 } : void 0), fe = f(() => {
      var B, ne;
      return i() && ((ne = (B = i().defaultVariantsV2) == null ? void 0 : B.find((he) => Nt(he.productGID) === d().id && he.dealBarId === l().id)) == null ? void 0 : ne.variantGIDs) || [];
    });
    let Z = f(() => le(l())), ee = qe(rt(le(l())));
    nn(() => {
      U(ee, e(Z), !0);
    });
    const ce = f(() => b() || e(ee));
    function le(B) {
      return B.dealBarType === "bxgy" ? B.buyQuantity + B.getQuantity : Number(B.quantity);
    }
    let X = qe(rt([])), _ = qe(rt([]));
    Xe(() => {
      const B = (function(ne, he, be) {
        let me = [];
        for (let Ce = 0; Ce < ne; Ce++) {
          let xe = he[Ce];
          if (!xe && ne > le(l()) && he.filter((at) => at).length === le(l()) && (xe = he[he.length - 1]), xe) {
            const at = Nt(xe);
            if (d().variants.find((vt) => vt.id == at)) {
              me.push(at);
              continue;
            }
          }
          be && me.push(be);
        }
        return me;
      })(e(ce), e(fe), v());
      if (JSON.stringify(e(X)) !== JSON.stringify(B)) {
        const ne = e(X).length === B.length;
        U(X, B, !0), e(_).length === 0 || ne ? U(_, B, !0) : U(_, (function(he, be) {
          const me = he[he.length - 1];
          if (he.length < be) {
            const Ce = be - he.length;
            return [...he, ...Array(Ce).fill(me)];
          }
          return he.slice(0, be);
        })(e(_), e(ce)), !0);
      }
    });
    const E = f(() => ae(e(_))), R = f(() => (function(B, ne, he) {
      return he.map(({ variant: me, quantity: Ce }) => {
        let xe = me.price;
        const at = B.useProductCompareAtPrice || (ne.dealBarType === void 0 || ne.dealBarType === "quantity-break") && ne.discountType === "default";
        return me.compareAtPrice && at && (xe = Math.max(xe, me.compareAtPrice)), xe * Ce;
      }).reduce((me, Ce) => me + Ce, 0);
    })(i(), l(), e(E))), x = f(() => Math.ceil(e(R) / e(ce))), q = f(() => {
      return B = d().sellingPlans, ne = e(E).map((he) => he.variant), B.filter((he) => ne.some((be) => be.sellingPlans.some((me) => me.id === he.id)));
      var B, ne;
    }), F = f(() => {
      if (y()) return e(q).some((B) => B.id === y().id) ? y() : e(q)[0];
    }), T = f(() => i() && $(e(E), e(F))), K = f(() => qr({ priceFormatter: a(), product: d(), totalFullPrice: e(R), totalDiscountedPrice: e(T), quantity: e(ce), dealBar: l(), legacySavedPercentage: n().featureFlags.legacy_saved_percentage || !1 })), Y = f(() => e(K)(s()(l().title))), Q = f(() => e(K)(s()(l().subtitle))), oe = f(() => e(K)(s()(l().label))), ie = f(() => e(K)(s()(l().badgeText))), pe = f(() => (l().badgeStyle === "most-popular" || l().badgeStyle === "simple" && e(ie)) && i().blockLayout === "vertical");
    function $(B, ne) {
      switch (l().dealBarType) {
        case void 0:
        case "quantity-break":
          return zs(l(), B, n().currencyRate, e(de), ne);
        case "bxgy":
          return Es(l(), B, ne);
      }
    }
    const G = f(() => Math.ceil(e(T) / e(ce))), ve = f(() => e(R) !== e(T)), J = f(() => e(ce) && (function(B) {
      return !B.differentVariantsEnabled || d().variants.length === 1 ? !1 : B.hideVariantPicker ? !0 : !(e(ce) == 1 && !B.showVariantsForSingleQuantity);
    })(i())), ke = f(() => n().featureFlags.variant_images && new Set(d().variants.map((B) => B.image).filter((B) => B)).size > 1), Se = f(() => `${l().id}_${w()}`);
    function ae(B) {
      return B.reduce((ne, he) => {
        const be = ne.find(({ variant: me }) => me.id === he);
        if (be) be.quantity += 1;
        else {
          const me = d().variants.find((Ce) => Ce.id === he);
          if (!me) return ne;
          ne.push({ variant: me, quantity: 1 });
        }
        return ne;
      }, []);
    }
    Qn(() => {
      h() && I()({ dealBarId: l().id, dealBarQuantity: le(l()), variantIds: e(_), preselected: !0 });
    });
    const ye = f(() => e(E)[0] && Rl(e(E)[0].variant)), Ae = f(() => e(ye) && Ul(e(E), e(T))), Ee = f(() => De(ue, "$getMediaImageUrl", u)(l().mediaImageGID) || ya);
    Xe(() => {
      h() && (e(_), e(N), e(j), y(), Ot(() => {
        (function() {
          if (!e(_).length) return;
          const B = ae(e(_)), ne = e(T) + e(N).reduce((xe, at) => xe + at.discountedPrice, 0), he = e(R) + e(N).reduce((xe, at) => xe + at.fullPrice, 0) + e(j).reduce((xe, at) => xe + at.fullPrice, 0), be = $(e(E), void 0), me = d().sellingPlans.map((xe) => ({ sellingPlanId: xe.id, discountedPrice: $(e(E), xe) })), Ce = { discountedPrice: ne, fullPrice: he, discountedPricePerItem: e(G), fullPricePerItem: e(x), discountedPriceWithoutSellingPlan: be, discountedPricesForSellingPlans: me };
          V()({ variants: B, freeGifts: e(j), upsells: e(N), pricing: Ce });
        })();
      }));
    });
    const _t = f(() => l().showAsSoldOutEnabled && l().showAsSoldOut ? il(l().showAsSoldOut) : "");
    var et = { get dealBlock() {
      return i();
    }, set dealBlock(B) {
      i(B), m();
    }, get dealBar() {
      return l();
    }, set dealBar(B) {
      l(B), m();
    }, get product() {
      return d();
    }, set product(B) {
      d(B), m();
    }, get otherProducts() {
      return c();
    }, set otherProducts(B = []) {
      c(B), m();
    }, get complementaryProducts() {
      return g();
    }, set complementaryProducts(B = []) {
      g(B), m();
    }, get customQuantity() {
      return b();
    }, set customQuantity(B = void 0) {
      b(B), m();
    }, get currentVariantId() {
      return v();
    }, set currentVariantId(B = void 0) {
      v(B), m();
    }, get componentId() {
      return w();
    }, set componentId(B) {
      w(B), m();
    }, get selected() {
      return h();
    }, set selected(B = !1) {
      h(B), m();
    }, get sellingPlan() {
      return y();
    }, set sellingPlan(B = void 0) {
      y(B), m();
    }, get onDealBarSelect() {
      return I();
    }, set onDealBarSelect(B) {
      I(B), m();
    }, get onDealBarDeselect() {
      return D();
    }, set onDealBarDeselect(B) {
      D(B), m();
    }, get onVariantSelect() {
      return C();
    }, set onVariantSelect(B) {
      C(B), m();
    }, get onVariantsChange() {
      return V();
    }, set onVariantsChange(B) {
      V(B), m();
    } }, re = Hc();
    let Ve;
    var We = S(re);
    Sn(We), We.__change = [Fc, I, l, le, _];
    var Pe = W(We, 2);
    let Fe;
    var ze = S(Pe), Oe = (B) => {
      {
        let ne = f(() => e(ie) || void 0);
        Zn(B, { get style() {
          return l().badgeStyle;
        }, get text() {
          return e(ne);
        } });
      }
    };
    M(ze, (B) => {
      e(pe) && B(Oe);
    });
    var Ke = W(ze, 2), He = S(Ke);
    Mt(He, { element: "div", class: "kaching-bundles__bar-main", onclick: function(B) {
      h() && (B.preventDefault(), B.stopPropagation(), D()());
    }, children: (B, ne) => {
      var he = Zc(), be = se(he), me = (Re) => {
        var mt = Wc();
        we(() => Ie(mt, "src", e(Ee))), p(Re, mt);
      }, Ce = (Re) => {
        p(Re, Mc());
      };
      M(be, (Re) => {
        l().mediaImageGID ? Re(me) : Re(Ce, !1);
      });
      var xe = W(be, 2), at = S(xe), vt = S(at), bt = S(vt);
      Me(bt, () => e(Y), (Re) => {
        var mt = Lc();
        _e(S(mt), () => e(Y)), P(mt), p(Re, mt);
      });
      var Vt = W(bt, 2), O = (Re) => {
        var mt = Be();
        Me(se(mt), () => e(oe), (St) => {
          var yt = Gc();
          _e(S(yt), () => e(oe)), P(yt), p(St, yt);
        }), p(Re, mt);
      };
      M(Vt, (Re) => {
        e(oe) && Re(O);
      }), P(vt);
      var ge = W(vt, 2), je = S(ge), st = (Re) => {
        var mt = Be();
        Me(se(mt), () => e(Q), (St) => {
          var yt = Oc();
          _e(S(yt), () => e(Q)), P(yt), p(St, yt);
        }), p(Re, mt);
      };
      M(je, (Re) => {
        e(Q) && Re(st);
      });
      var ot = W(je, 2), pt = (Re) => {
        {
          let mt = f(() => {
            var St, yt;
            return (yt = (St = e(E)) == null ? void 0 : St[0]) == null ? void 0 : yt.variant.inventoryQuantity;
          });
          on(Re, { get lowStockAlert() {
            return i().lowStockAlert;
          }, get inventoryQuantity() {
            return e(mt);
          } });
        }
      };
      M(ot, (Re) => {
        !e(J) && i().lowStockAlertEnabled && i().lowStockAlert && Re(pt);
      }), P(ge), P(at);
      var kt = W(at, 2), ut = S(kt), Dt = (Re) => {
        var mt = Yc(), St = se(mt), yt = S(St);
        Me(yt, () => e(G), (Ft) => {
          Tr(Ft, { get amount() {
            return e(G);
          }, get showPricesPerItem() {
            return i().showPricesPerItem;
          }, get unitLabel() {
            return i().unitLabel;
          } });
        });
        var gr = W(yt, 2), Pt = (Ft) => {
          var Jt = Be();
          Me(se(Jt), () => e(x), (zt) => {
            var It = Tc();
            _e(S(It), () => a()(e(x))), P(It), p(zt, It);
          }), p(Ft, Jt);
        };
        M(gr, (Ft) => {
          e(ve) && Ft(Pt);
        }), P(St);
        var Lt = W(St, 2), Kt = (Ft) => {
          var Jt = Ec(), zt = S(Jt);
          Me(zt, () => e(T), (At) => {
            var Vr = Nc();
            _e(S(Vr), () => a()(e(T))), P(Vr), p(At, Vr);
          });
          var It = W(zt, 2), er = (At) => {
            var Vr = Be();
            Me(se(Vr), () => e(R), (Cn) => {
              var Hn = zc();
              _e(S(Hn), () => a()(e(R))), P(Hn), p(Cn, Hn);
            }), p(At, Vr);
          };
          M(It, (At) => {
            e(ve) && At(er);
          }), P(Jt), p(Ft, Jt);
        };
        M(Lt, (Ft) => {
          e(ce) > 1 && Ft(Kt);
        }), p(Re, mt);
      }, qt = (Re) => {
        var mt = Be(), St = se(mt), yt = (Pt) => {
          var Lt = Rc(), Kt = se(Lt), Ft = S(Kt);
          Me(Ft, () => e(T), (er) => {
            {
              let At = f(() => i().showPricesPerItem ? e(G) : e(T));
              Tr(er, { get amount() {
                return e(At);
              }, get showPricesPerItem() {
                return i().showPricesPerItem;
              }, get unitLabel() {
                return i().unitLabel;
              } });
            }
          });
          var Jt = W(Ft, 2), zt = (er) => {
            var At = Be();
            Me(se(At), () => e(R), (Vr) => {
              var Cn = Qc();
              _e(S(Cn), () => a()(i().showPricesPerItem ? e(x) : e(R))), P(Cn), p(Vr, Cn);
            }), p(er, At);
          };
          M(Jt, (er) => {
            e(ve) && er(zt);
          }), P(Kt);
          var It = W(Kt, 2);
          Me(S(It), () => e(Ae), (er) => {
            var At = jc(), Vr = S(At);
            _e(Vr, () => a()(e(Ae)));
            var Cn = W(Vr);
            P(At), we(() => {
              var Hn;
              return Tt(Cn, ` / ${(Hn = e(ye)) != null ? Hn : ""}`);
            }), p(er, At);
          }), P(It), p(Pt, Lt);
        }, gr = (Pt) => {
          var Lt = $c(), Kt = se(Lt);
          Me(Kt, () => e(T), (zt) => {
            {
              let It = f(() => i().showPricesPerItem ? e(G) : e(T));
              Tr(zt, { get amount() {
                return e(It);
              }, get showPricesPerItem() {
                return i().showPricesPerItem;
              }, get unitLabel() {
                return i().unitLabel;
              } });
            }
          });
          var Ft = W(Kt, 2), Jt = (zt) => {
            var It = Be();
            Me(se(It), () => e(R), (er) => {
              var At = Uc();
              _e(S(At), () => a()(i().showPricesPerItem ? e(x) : e(R))), P(At), p(er, At);
            }), p(zt, It);
          };
          M(Ft, (zt) => {
            e(ve) && zt(Jt);
          }), p(Pt, Lt);
        };
        M(St, (Pt) => {
          e(Ae) && !n().ignoreUnitPrice ? Pt(yt) : Pt(gr, !1);
        }, !0), p(Re, mt);
      };
      M(ut, (Re) => {
        i().showBothPrices ? Re(Dt) : Re(qt, !1);
      }), P(kt), P(xe), p(B, he);
    }, $$slots: { default: !0 } });
    var Ge = W(He, 2), tt = (B) => {
      var ne = Xc(), he = S(ne);
      In(he, { get product() {
        return d();
      } }), jt(W(he, 2), 17, () => ({ length: e(ce) }), ha, (be, me, Ce) => {
        var xe = Kc(), at = S(xe);
        {
          let Vt = f(() => e(ce) > 1 ? Ce + 1 : void 0);
          _r(at, { get product() {
            return d();
          }, get selectedVariantId() {
            return e(_)[Ce];
          }, get showImage() {
            return e(ke);
          }, get number() {
            return e(Vt);
          }, onChange: (O) => (function(ge, je) {
            const st = [...e(_)];
            st[ge] = je, U(_, st, !0), h() && C()({ variantId: je });
          })(Ce, O), onOptionChange: (O, ge, je) => (function(st, ot, pt, kt) {
            if (n().featureFlags.disable_variant_option_sync || st !== 0) return;
            const ut = ot - 1, Dt = e(_).map((qt) => d().variants.find((Re) => Re.id === qt)).filter((qt) => qt != null).slice(1);
            Dt.length !== 0 && Dt.every((qt) => qt.options[ut] === kt) && U(_, e(_).map((qt) => {
              const Re = d().variants.find((yt) => yt.id === qt);
              if (!Re || Re.options[ut] !== kt) return qt;
              const mt = [...Re.options];
              mt[ut] = pt;
              const St = d().variants.find((yt) => yt.options.every((gr, Pt) => gr === mt[Pt]));
              return St ? St.id : qt;
            }), !0);
          })(Ce, O, ge, je) });
        }
        var vt = W(at, 2), bt = (Vt) => {
          {
            let O = f(() => {
              var ge, je;
              return (je = (ge = d().variants.find((st) => st.id === e(_)[Ce])) == null ? void 0 : ge.inventoryQuantity) != null ? je : null;
            });
            on(Vt, { get lowStockAlert() {
              return i().lowStockAlert;
            }, get inventoryQuantity() {
              return e(O);
            } });
          }
        };
        M(vt, (Vt) => {
          i().lowStockAlertEnabled && i().lowStockAlert && Vt(bt);
        }), P(xe), p(be, xe);
      }), P(ne), p(B, ne);
    };
    M(Ge, (B) => {
      e(J) && B(tt);
    });
    var ft = W(Ge, 2), Le = (B) => {
      {
        let ne = f(() => le(l()));
        sl(B, { get value() {
          return e(ee);
        }, get min() {
          return e(ne);
        }, onChange: (he) => U(ee, he, !0) });
      }
    };
    M(ft, (B) => {
      h() && l().dealBarType === "quantity-break" && l().quantitySelector && B(Le);
    }), P(Ke);
    var Qe = W(Ke, 2);
    {
      let B = f(() => l().upsells || []);
      Pa(Qe, { get dealBlock() {
        return i();
      }, get upsells() {
        return e(B);
      }, get otherProducts() {
        return c();
      }, get complementaryProducts() {
        return g();
      }, get dealBarSelected() {
        return h();
      }, get sellingPlan() {
        return y();
      }, onChange: (ne) => {
        U(N, ne, !0);
      } });
    }
    var dt = W(Qe, 2);
    {
      let B = f(() => l().freeGifts || []);
      Kn(dt, { get dealBlock() {
        return i();
      }, get freeGifts() {
        return e(B);
      }, get otherProducts() {
        return c();
      }, get dealBarSelected() {
        return h();
      }, get sellingPlan() {
        return y();
      }, get mainProductVariantId() {
        return e(_)[0];
      }, onChange: (ne) => {
        U(j, ne, !0);
      } });
    }
    P(Pe);
    var gt = W(Pe, 2), nt = (B) => {
      wa(B, { get showAsSoldOut() {
        return l().showAsSoldOut;
      }, get replaceLiquid() {
        return e(K);
      } });
    };
    M(gt, (B) => {
      l().showAsSoldOutEnabled && l().showAsSoldOut && B(nt);
    }), P(re), we((B, ne) => {
      var he;
      Ve = Wt(re, 1, "kaching-bundles__bar", null, Ve, B), Ie(re, "data-deal-bar-id", l().id), Rt(re, e(_t)), Ie(We, "name", `kaching-bundles-deal-${(he = w()) != null ? he : ""}`), Rn(We, l().id), Ie(We, "id", e(Se)), ka(We, h()), We.disabled = l().showAsSoldOutEnabled, Ie(Pe, "for", e(Se)), Fe = Wt(Pe, 1, "kaching-bundles__bar-container", null, Fe, ne);
    }, [() => ({ "kaching-bundles__bar--selected": h() }), () => ({ "kaching-bundles__bar-container--most-popular": e(pe), "kaching-bundles__bar-container--most-popular--simple": e(pe) && l().badgeStyle === "simple", "kaching-bundles__bar-container--most-popular--fancy": e(pe) && l().badgeStyle === "most-popular", "kaching-bundles__bar-container--sold-out": l().showAsSoldOutEnabled })]), p(t, re);
    var ht = Ze(et);
    return o(), ht;
  }
  xr(["change"]), Ye($l, { dealBlock: {}, dealBar: {}, product: {}, otherProducts: {}, complementaryProducts: {}, customQuantity: {}, currentVariantId: {}, componentId: {}, selected: {}, sellingPlan: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantSelect: {}, onVariantsChange: {} }, [], [], !0);
  var Jc = A('<div class="kaching-bundles"><!></div>');
  function eo(t, r) {
    $e(r, !0);
    const n = k(r, "config", 7), a = k(r, "dealBlock", 7), s = k(r, "dealBar", 7), u = k(r, "translations", 7), o = k(r, "product", 7), i = k(r, "mediaImages", 23, () => []), l = k(r, "currentVariantId", 7), d = Math.random().toString(16).slice(2), { setConfig: c } = rl(n()), { setMoneyFormat: g } = al(n().moneyFormat), { setTranslations: b } = tl(u()), { setMediaImages: v } = El(i()), { setSwatchSettings: w } = Yl({ swatchOptions: a().swatchOptions || [], swatchSize: a().swatchSize, swatchShape: a().swatchShape });
    Xe(() => {
      c(n());
    }), Xe(() => {
      g(n().moneyFormat, !!a().showPricesWithoutDecimals);
    }), Xe(() => {
      b(u());
    }), Xe(() => {
      v(i());
    }), Xe(() => {
      w({ swatchOptions: a().swatchOptions || [], swatchSize: a().swatchSize, swatchShape: a().swatchShape });
    });
    const h = f(() => a() && Cs(a()));
    var y = { get config() {
      return n();
    }, set config(V) {
      n(V), m();
    }, get dealBlock() {
      return a();
    }, set dealBlock(V) {
      a(V), m();
    }, get dealBar() {
      return s();
    }, set dealBar(V) {
      s(V), m();
    }, get translations() {
      return u();
    }, set translations(V) {
      u(V), m();
    }, get product() {
      return o();
    }, set product(V) {
      o(V), m();
    }, get mediaImages() {
      return i();
    }, set mediaImages(V = []) {
      i(V), m();
    }, get currentVariantId() {
      return l();
    }, set currentVariantId(V) {
      l(V), m();
    } }, I = Jc(), D = S(I), C = (V) => {
      $l(V, { get dealBlock() {
        return a();
      }, get dealBar() {
        return s();
      }, get product() {
        return o();
      }, get currentVariantId() {
        return l();
      }, get componentId() {
        return d;
      }, selected: !0, onDealBarSelect: () => {
      }, onDealBarDeselect: () => {
      }, onVariantSelect: () => {
      }, onVariantsChange: () => {
      } });
    };
    return M(D, (V) => {
      s().dealBarType && s().dealBarType !== "quantity-break" && s().dealBarType !== "bxgy" || V(C);
    }), P(I), we(() => Rt(I, e(h))), p(t, I), Ze(y);
  }
  customElements.define("kaching-bundles-bar", Ye(eo, { config: { attribute: "config", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, dealBar: { attribute: "deal-bar", type: "Object" }, translations: { attribute: "translations", type: "Object" }, product: { attribute: "product", type: "Object" }, mediaImages: { attribute: "media-images", type: "Array" }, currentVariantId: { attribute: "current-variant-id", type: "Number" } }, [], [], !1, (t) => class extends t {
    constructor() {
      super(), Ut(this, "component"), this.component = this;
    }
  }));
  var ed = A('<img alt="" class="kaching-bundles__bundle-products__image"/>');
  function Zl(t, r) {
    $e(r, !0);
    const n = k(r, "image", 7), a = k(r, "linkUrl", 7);
    var s = { get image() {
      return n();
    }, set image(u) {
      n(u), m();
    }, get linkUrl() {
      return a();
    }, set linkUrl(u) {
      a(u), m();
    } };
    return $r(t, { get url() {
      return a();
    }, class: "kaching-bundles__bundle-products__link", children: (u, o) => {
      var i = ed();
      Ie(i, "height", 50), Ie(i, "width", 50), we(() => Ie(i, "src", n())), p(u, i);
    }, $$slots: { default: !0 } }), Ze(s);
  }
  Ye(Zl, { image: {}, linkUrl: {} }, [], [], !0);
  var td = A('<span class="kaching-bundles__bundle-products__quantity"> </span>'), rd = A('<div class="kaching-bundles__bundle-products__title"><!> <span> </span></div>');
  function Kl(t, r) {
    $e(r, !0);
    const n = k(r, "title", 7), a = k(r, "quantity", 7), s = k(r, "linkUrl", 7);
    var u = { get title() {
      return n();
    }, set title(o) {
      n(o), m();
    }, get quantity() {
      return a();
    }, set quantity(o) {
      a(o), m();
    }, get linkUrl() {
      return s();
    }, set linkUrl(o) {
      s(o), m();
    } };
    return $r(t, { get url() {
      return s();
    }, class: "kaching-bundles__bundle-products__link", children: (o, i) => {
      var l = rd(), d = S(l), c = (v) => {
        var w = td(), h = S(w);
        P(w), we(() => {
          var y;
          return Tt(h, `${(y = a()) != null ? y : ""}x`);
        }), p(v, w);
      };
      M(d, (v) => {
        a() > 1 && v(c);
      });
      var g = W(d, 2), b = S(g, !0);
      P(g), P(l), we(() => Tt(b, n())), p(o, l);
    }, $$slots: { default: !0 } }), Ze(u);
  }
  Ye(Kl, { title: {}, quantity: {}, linkUrl: {} }, [], [], !0);
  var nd = A('<span class="kaching-bundles__bundle-products__price"><!></span>'), ad = A('<span class="kaching-bundles__bundle-products__full-price"><!></span>'), ld = A('<div class="kaching-bundles__bundle-products__pricing"><!> <!></div>');
  function Xl(t, r) {
    $e(r, !0);
    const n = () => De(i, "$formatPrice", a), [a, s] = Bt();
    let u = k(r, "discountedPrice", 7), o = k(r, "fullPrice", 7);
    const i = yr();
    var l = { get discountedPrice() {
      return u();
    }, set discountedPrice(w) {
      u(w), m();
    }, get fullPrice() {
      return o();
    }, set fullPrice(w) {
      o(w), m();
    } }, d = ld(), c = S(d);
    Me(c, u, (w) => {
      var h = nd();
      _e(S(h), () => n()(u())), P(h), p(w, h);
    });
    var g = W(c, 2), b = (w) => {
      var h = Be();
      Me(se(h), o, (y) => {
        var I = ad();
        _e(S(I), () => n()(o())), P(I), p(y, I);
      }), p(w, h);
    };
    M(g, (w) => {
      u() < o() && w(b);
    }), P(d), p(t, d);
    var v = Ze(l);
    return s(), v;
  }
  Ye(Xl, { discountedPrice: {}, fullPrice: {} }, [], [], !0);
  var id = A("<!> <!> <!> <!> <!>", 1), sd = A("<!> <!>", 1), od = A('<div class="kaching-bundles__bundle-products__wrapper"><!> <div class="kaching-bundles__bundle-products__content"><!> <!> <!></div></div> <!>', 1), ud = A('<div class="kaching-bundles__bundle-products__product"><!></div>');
  function to(t, r) {
    $e(r, !0);
    const [n, a] = Bt();
    let s = k(r, "dealBlock", 7), u = k(r, "layout", 7), o = k(r, "bundleProduct", 7), i = k(r, "product", 7), l = k(r, "dealBarSelected", 7), d = k(r, "currentVariantId", 7), c = k(r, "priceRounding", 7), g = k(r, "sellingPlan", 7), b = k(r, "dealBar", 7), v = k(r, "sets", 7), w = k(r, "onChange", 7);
    const h = kr();
    let y = qe(void 0);
    const I = f(() => {
      var _, E, R, x;
      const q = o().productGID === "default", F = !!((_ = s().defaultVariantsV2) != null && _.length);
      if (q && F && i()) {
        const T = i().id, K = (x = (R = (E = s().defaultVariantsV2) == null ? void 0 : E.find((Y) => Nt(Y.productGID) === T && Y.dealBarId === b().id)) == null ? void 0 : R.variantGIDs) == null ? void 0 : x[0];
        if (K) return Nt(K);
      }
      if (o().defaultVariantGID) return Nt(o().defaultVariantGID);
    }), D = f(() => (function(_, E, R, x) {
      if (_ !== void 0 && R && R.variants.some((q) => q.id === _))
        return _;
      if (E.productGID === "default" && x) return x;
      if (E.variantGID) return Nt(E.variantGID);
      if (R && R.variants.length > 0) return R.variants[0].id;
    })(e(y) || e(I), o(), i(), d())), C = f(() => {
      var _;
      return e(D) ? (_ = i()) == null ? void 0 : _.variants.find((E) => E.id === e(D)) : void 0;
    }), V = f(() => {
      var _;
      return i() && e(C) && dr(i(), e(C), (_ = g()) == null ? void 0 : _.id);
    }), z = f(() => o().quantity * v()), L = f(() => $n({ discountType: o().discountType, discountValue: o().discountValue, discountQuantity: o().quantity, variantQuantities: e(C) ? [{ variant: e(C), quantity: e(z) }] : [], currencyRate: De(h, "$config", n).currencyRate, priceRounding: c(), sellingPlan: e(V) })), ue = f(() => (function(_) {
      if (!_) return 0;
      let E = _.price;
      return s().useProductCompareAtPrice && _.compareAtPrice && (E = Math.max(E, _.compareAtPrice)), E * e(z);
    })(e(C))), te = f(() => {
      var _;
      return (_ = i()) != null && _.url && e(C) ? `${i().url}?variant=${e(C).id}` : void 0;
    }), j = f(() => {
      var _, E;
      return ((_ = e(C)) == null ? void 0 : _.image) || ((E = i()) == null ? void 0 : E.image);
    }), N = f(() => l() && i() && i().variants.length > 1 && !o().variantGID && e(D)), de = f(() => l() && o().productGID !== "default" ? e(te) : void 0);
    function fe(_) {
      U(y, _, !0);
    }
    Xe(() => {
      e(C) && e(z) && Ot(() => {
        w()({ variant: e(C), product: i(), quantity: e(z) });
      });
    }), nn(() => {
      o().productGID, U(y, void 0);
    });
    var Z = { get dealBlock() {
      return s();
    }, set dealBlock(_) {
      s(_), m();
    }, get layout() {
      return u();
    }, set layout(_) {
      u(_), m();
    }, get bundleProduct() {
      return o();
    }, set bundleProduct(_) {
      o(_), m();
    }, get product() {
      return i();
    }, set product(_) {
      i(_), m();
    }, get dealBarSelected() {
      return l();
    }, set dealBarSelected(_) {
      l(_), m();
    }, get currentVariantId() {
      return d();
    }, set currentVariantId(_) {
      d(_), m();
    }, get priceRounding() {
      return c();
    }, set priceRounding(_) {
      c(_), m();
    }, get sellingPlan() {
      return g();
    }, set sellingPlan(_) {
      g(_), m();
    }, get dealBar() {
      return b();
    }, set dealBar(_) {
      b(_), m();
    }, get sets() {
      return v();
    }, set sets(_) {
      v(_), m();
    }, get onChange() {
      return w();
    }, set onChange(_) {
      w(_), m();
    } }, ee = Be(), ce = se(ee), le = (_) => {
      var E = ud(), R = S(E), x = (F) => {
        var T = id(), K = se(T);
        Zl(K, { get image() {
          return e(j);
        }, get linkUrl() {
          return e(de);
        } });
        var Y = W(K, 2);
        Kl(Y, { get title() {
          return i().title;
        }, get quantity() {
          return e(z);
        }, get linkUrl() {
          return e(de);
        } });
        var Q = W(Y, 2);
        Xl(Q, { get discountedPrice() {
          return e(L);
        }, get fullPrice() {
          return e(ue);
        } });
        var oe = W(Q, 2), ie = (G) => {
          {
            let ve = f(() => {
              var J, ke;
              return (ke = (J = e(C)) == null ? void 0 : J.inventoryQuantity) != null ? ke : null;
            });
            on(G, { get lowStockAlert() {
              return s().lowStockAlert;
            }, get inventoryQuantity() {
              return e(ve);
            } });
          }
        };
        M(oe, (G) => {
          s().lowStockAlertEnabled && s().lowStockAlert && G(ie);
        });
        var pe = W(oe, 2), $ = (G) => {
          {
            let ve = f(() => e(D) || 0);
            _r(G, { get product() {
              return i();
            }, get selectedVariantId() {
              return e(ve);
            }, onChange: fe });
          }
        };
        M(pe, (G) => {
          e(N) && G($);
        }), p(F, T);
      }, q = (F) => {
        var T = od(), K = se(T), Y = S(K);
        Zl(Y, { get image() {
          return e(j);
        }, get linkUrl() {
          return e(de);
        } });
        var Q = W(Y, 2), oe = S(Q);
        Kl(oe, { get title() {
          return i().title;
        }, get quantity() {
          return e(z);
        }, get linkUrl() {
          return e(de);
        } });
        var ie = W(oe, 2), pe = (ve) => {
          {
            let J = f(() => {
              var ke, Se;
              return (Se = (ke = e(C)) == null ? void 0 : ke.inventoryQuantity) != null ? Se : null;
            });
            on(ve, { get lowStockAlert() {
              return s().lowStockAlert;
            }, get inventoryQuantity() {
              return e(J);
            } });
          }
        };
        M(ie, (ve) => {
          s().lowStockAlertEnabled && s().lowStockAlert && ve(pe);
        });
        var $ = W(ie, 2), G = (ve) => {
          var J = sd(), ke = se(J);
          In(ke, { get product() {
            return i();
          } });
          var Se = W(ke, 2);
          {
            let ae = f(() => e(D) || 0);
            _r(Se, { get product() {
              return i();
            }, get selectedVariantId() {
              return e(ae);
            }, onChange: fe });
          }
          p(ve, J);
        };
        M($, (ve) => {
          e(N) && ve(G);
        }), P(Q), P(K), Xl(W(K, 2), { get discountedPrice() {
          return e(L);
        }, get fullPrice() {
          return e(ue);
        } }), p(F, T);
      };
      M(R, (F) => {
        u() === "horizontal" ? F(x) : F(q, !1);
      }), P(E), p(_, E);
    };
    M(ce, (_) => {
      i() && _(le);
    }), p(t, ee);
    var X = Ze(Z);
    return a(), X;
  }
  Ye(to, { dealBlock: {}, layout: {}, bundleProduct: {}, product: {}, dealBarSelected: {}, currentVariantId: {}, priceRounding: {}, sellingPlan: {}, dealBar: {}, sets: {}, onChange: {} }, [], [], !0);
  var cd = $a('<svg width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="10" fill="currentColor"></circle><path fill="#fff" d="M5 9h10v2H5z"></path><path fill="#fff" d="M11 5v10H9V5z"></path></svg>');
  function ro(t) {
    p(t, cd());
  }
  function dd(t, r, n) {
    r()({ dealBarId: n().id, variantIds: [], preselected: !1 });
  }
  Ye(ro, {}, [], [], !0);
  var gd = A('<img class="kaching-bundles__bar-image" alt=""/>'), vd = A('<div class="kaching-bundles__bar-radio"></div>'), fd = A('<span class="kaching-bundles__bar-title"><!></span>'), pd = A('<span class="kaching-bundles__bar-label"><!></span>'), hd = A('<div class="kaching-bundles__bar-subtitle"><!></div>'), bd = A('<div class="kaching-bundles__bar-full-price"><!></div>'), md = A("<!> <!>", 1), kd = A('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <!></div> <div class="kaching-bundles__bar-pricing"><!></div></div>', 1), _d = A('<div class="kaching-bundles__bundle-products__product kaching-bundles__bundle-products__product--placeholder"><span>Select product</span></div>'), yd = A('<div class="kaching-bundles__bundle-products__divider"><div class="kaching-bundles__bundle-products__divider-line">&ZeroWidthSpace;</div> <div class="kaching-bundles__bundle-products__divider-icon"><!></div> <div class="kaching-bundles__bundle-products__divider-line">&ZeroWidthSpace;</div></div>'), Pd = A("<!> <!>", 1), wd = A("<div></div>"), Sd = A('<div><input type="radio"/> <label><!> <div class="kaching-bundles__bar-wrapper"><!> <!> <!></div> <!> <!></label> <!></div>');
  function no(t, r) {
    $e(r, !0);
    const n = () => De(ue, "$config", u), a = () => De(z, "$formatPrice", u), s = () => De(V, "$translate", u), [u, o] = Bt(), i = k(r, "dealBlock", 7), l = k(r, "dealBar", 7), d = k(r, "product", 7), c = k(r, "otherProducts", 23, () => []), g = k(r, "complementaryProducts", 23, () => []), b = k(r, "currentVariantId", 7), v = k(r, "componentId", 7), w = k(r, "selected", 7, !1), h = k(r, "sellingPlan", 7), y = k(r, "onDealBarSelect", 7), I = k(r, "onDealBarDeselect", 7), D = k(r, "onVariantSelect", 7), C = k(r, "onVariantsChange", 7), V = Gt(), z = yr(), L = Dr(), ue = kr();
    let te = qe(rt({})), j = qe(rt([])), N = qe(rt([])), de = qe(1);
    const fe = f(() => `${l().id}_${v()}`), Z = f(() => l().bundleProducts.filter(({ productGID: J }) => J)), ee = f(() => e(Z).every((J) => Q(J, d(), c()))), ce = f(() => e(Z).every((J) => {
      var ke;
      const Se = Q(J, d(), c());
      return (ke = Se == null ? void 0 : Se.availableForSale) != null && ke;
    })), le = f(() => i() ? (function(J, ke) {
      return l().bundleProducts.map((ae) => {
        const ye = ke[ae.id];
        if (!ye) return 0;
        const { variant: Ae, quantity: Ee } = ye;
        let _t = Ae.price;
        return Ae.compareAtPrice && J.useProductCompareAtPrice && (_t = Math.max(_t, Ae.compareAtPrice)), _t * Ee;
      }).reduce((ae, ye) => ae + ye, 0);
    })(i(), e(te)) : 0), X = f(() => i().priceRounding ? { perItem: i().showPricesPerItem, precision: i().priceRoundingPrecision, v2: n().featureFlags.price_rounding_v2 || !1 } : void 0), _ = f(() => i() ? Ql(l(), e(te), n().currencyRate, e(X), h()) : 0), E = f(() => qr({ priceFormatter: a(), product: d(), dealBar: l(), totalFullPrice: e(le), totalDiscountedPrice: e(_), quantity: 1 })), R = f(() => e(E)(s()(l().title))), x = f(() => e(E)(s()(l().subtitle))), q = f(() => e(E)(s()(l().label))), F = f(() => e(E)(s()(l().badgeText))), T = f(() => (l().badgeStyle === "most-popular" || l().badgeStyle === "simple" && e(F)) && i().blockLayout === "vertical"), K = f(() => De(L, "$getMediaImageUrl", u)(l().mediaImageGID) || ya);
    function Y(J) {
      w() && (J.preventDefault(), J.stopPropagation(), I()());
    }
    function Q(J, ke, Se) {
      if (J.productGID) return J.productGID === "default" ? ke : Se.find((ae) => ae.id === Nt(J.productGID));
    }
    Qn(() => {
      w() && y()({ dealBarId: l().id, variantIds: [], preselected: !0 });
    }), Xe(() => {
      w() && (wl(e(te)), wl(e(N)), wl(e(j)), h(), Ot(() => {
        (function() {
          if (!l().bundleProducts.map(({ id: Ae }) => Ae).every((Ae) => e(te)[Ae])) return;
          const J = [];
          for (const Ae of l().bundleProducts) {
            const Ee = e(te)[Ae.id];
            Ee && J.push({ id: Ae.id, variant: Ee.variant, product: Ee.product, quantity: Ee.quantity });
          }
          if (J.length === 0) return;
          const ke = e(_) + e(N).reduce((Ae, Ee) => Ae + Ee.discountedPrice, 0), Se = e(le) + e(N).reduce((Ae, Ee) => Ae + Ee.fullPrice, 0) + e(j).reduce((Ae, Ee) => Ae + Ee.fullPrice, 0), ae = Ql(l(), e(te), n().currencyRate, e(X), void 0), ye = d().sellingPlans.map((Ae) => ({ sellingPlanId: Ae.id, discountedPrice: Ql(l(), e(te), n().currencyRate, e(X), Ae) }));
          C()({ bundleProducts: J, freeGifts: e(j), upsells: e(N), pricing: { discountedPrice: ke, fullPrice: Se, discountedPricePerItem: e(_), fullPricePerItem: e(le), discountedPriceWithoutSellingPlan: ae, discountedPricesForSellingPlans: ye } });
        })();
      }));
    });
    const oe = f(() => l().showAsSoldOutEnabled && l().showAsSoldOut ? il(l().showAsSoldOut) : "");
    var ie = { get dealBlock() {
      return i();
    }, set dealBlock(J) {
      i(J), m();
    }, get dealBar() {
      return l();
    }, set dealBar(J) {
      l(J), m();
    }, get product() {
      return d();
    }, set product(J) {
      d(J), m();
    }, get otherProducts() {
      return c();
    }, set otherProducts(J = []) {
      c(J), m();
    }, get complementaryProducts() {
      return g();
    }, set complementaryProducts(J = []) {
      g(J), m();
    }, get currentVariantId() {
      return b();
    }, set currentVariantId(J) {
      b(J), m();
    }, get componentId() {
      return v();
    }, set componentId(J) {
      v(J), m();
    }, get selected() {
      return w();
    }, set selected(J = !1) {
      w(J), m();
    }, get sellingPlan() {
      return h();
    }, set sellingPlan(J) {
      h(J), m();
    }, get onDealBarSelect() {
      return y();
    }, set onDealBarSelect(J) {
      y(J), m();
    }, get onDealBarDeselect() {
      return I();
    }, set onDealBarDeselect(J) {
      I(J), m();
    }, get onVariantSelect() {
      return D();
    }, set onVariantSelect(J) {
      D(J), m();
    }, get onVariantsChange() {
      return C();
    }, set onVariantsChange(J) {
      C(J), m();
    } }, pe = Be(), $ = se(pe), G = (J) => {
      var ke = Sd();
      let Se;
      var ae = S(ke);
      Sn(ae), ae.__change = [dd, y, l];
      var ye = W(ae, 2);
      let Ae;
      var Ee = S(ye), _t = (Ge) => {
        {
          let tt = f(() => e(F) || void 0);
          Zn(Ge, { get style() {
            return l().badgeStyle;
          }, get text() {
            return e(tt);
          } });
        }
      };
      M(Ee, (Ge) => {
        e(T) && Ge(_t);
      });
      var et = W(Ee, 2), re = S(et);
      Mt(re, { element: "div", class: "kaching-bundles__bar-main", onclick: Y, children: (Ge, tt) => {
        var ft = kd(), Le = se(ft), Qe = (vt) => {
          var bt = gd();
          we(() => Ie(bt, "src", e(K))), p(vt, bt);
        }, dt = (vt) => {
          p(vt, vd());
        };
        M(Le, (vt) => {
          l().mediaImageGID ? vt(Qe) : vt(dt, !1);
        });
        var gt = W(Le, 2), nt = S(gt), ht = S(nt), B = S(ht);
        Me(B, () => e(R), (vt) => {
          var bt = fd();
          _e(S(bt), () => e(R)), P(bt), p(vt, bt);
        });
        var ne = W(B, 2), he = (vt) => {
          var bt = Be();
          Me(se(bt), () => e(q), (Vt) => {
            var O = pd();
            _e(S(O), () => e(q)), P(O), p(Vt, O);
          }), p(vt, bt);
        };
        M(ne, (vt) => {
          e(q) && vt(he);
        }), P(ht);
        var be = W(ht, 2), me = (vt) => {
          var bt = Be();
          Me(se(bt), () => e(x), (Vt) => {
            var O = hd();
            _e(S(O), () => e(x)), P(O), p(Vt, O);
          }), p(vt, bt);
        };
        M(be, (vt) => {
          e(x) && vt(me);
        }), P(nt);
        var Ce = W(nt, 2), xe = S(Ce), at = (vt) => {
          var bt = md(), Vt = se(bt);
          Me(Vt, () => e(_), (je) => {
            Tr(je, { get amount() {
              return e(_);
            }, get showPricesPerItem() {
              return i().showPricesPerItem;
            }, get unitLabel() {
              return i().unitLabel;
            } });
          });
          var O = W(Vt, 2), ge = (je) => {
            var st = Be();
            Me(se(st), () => e(le), (ot) => {
              var pt = bd();
              _e(S(pt), () => a()(e(le))), P(pt), p(ot, pt);
            }), p(je, st);
          };
          M(O, (je) => {
            e(_) < e(le) && je(ge);
          }), p(vt, bt);
        };
        M(xe, (vt) => {
          e(ee) && vt(at);
        }), P(Ce), P(gt), p(Ge, ft);
      }, $$slots: { default: !0 } });
      var Ve = W(re, 2), We = (Ge) => {
        sl(Ge, { get value() {
          return e(de);
        }, onChange: (tt) => {
          U(de, tt, !0);
        } });
      };
      M(Ve, (Ge) => {
        w() && l().quantitySelector && Ge(We);
      });
      var Pe = W(Ve, 2), Fe = (Ge) => {
        var tt = wd();
        let ft;
        jt(tt, 23, () => l().bundleProducts, (Le) => Le.id, (Le, Qe, dt) => {
          var gt = Pd(), nt = se(gt), ht = (be) => {
            {
              let me = f(() => Q(e(Qe), d(), c())), Ce = f(() => l().layout || "horizontal");
              to(be, { get dealBar() {
                return l();
              }, get bundleProduct() {
                return e(Qe);
              }, get product() {
                return e(me);
              }, get dealBlock() {
                return i();
              }, get layout() {
                return e(Ce);
              }, get dealBarSelected() {
                return w();
              }, get priceRounding() {
                return e(X);
              }, get currentVariantId() {
                return b();
              }, get sellingPlan() {
                return h();
              }, get sets() {
                return e(de);
              }, onChange: (xe) => (function(at, vt) {
                const { variant: bt, product: Vt, quantity: O } = vt;
                e(te)[at] = { variant: bt, product: Vt, quantity: O }, w() && l().bundleProducts.map(({ id: ge }) => ge).every((ge) => e(te)[ge]) && at === l().bundleProducts[0].id && D()({ variantId: bt.id });
              })(e(Qe).id, xe) });
            }
          }, B = (be) => {
            var me = Be(), Ce = se(me), xe = (at) => {
              p(at, _d());
            };
            M(Ce, (at) => {
              n().preview && at(xe);
            }, !0), p(be, me);
          };
          M(nt, (be) => {
            e(Qe).productGID ? be(ht) : be(B, !1);
          });
          var ne = W(nt, 2), he = (be) => {
            var me = yd(), Ce = W(S(me), 2);
            ro(S(Ce)), P(Ce), Pl(2), P(me), p(be, me);
          };
          M(ne, (be) => {
            e(dt) < l().bundleProducts.length - 1 && be(he);
          }), p(Le, gt);
        }), P(tt), we((Le) => ft = Wt(tt, 1, "kaching-bundles__bundle-products", null, ft, Le), [() => ({ "kaching-bundles__bundle-products--vertical": l().layout === "vertical" })]), p(Ge, tt);
      };
      M(Pe, (Ge) => {
        e(ee) && Ge(Fe);
      }), P(et);
      var ze = W(et, 2);
      {
        let Ge = f(() => l().upsells || []);
        Pa(ze, { get dealBlock() {
          return i();
        }, get upsells() {
          return e(Ge);
        }, get otherProducts() {
          return c();
        }, get complementaryProducts() {
          return g();
        }, get dealBarSelected() {
          return w();
        }, get sellingPlan() {
          return h();
        }, get sets() {
          return e(de);
        }, onChange: (tt) => {
          U(N, tt, !0);
        } });
      }
      var Oe = W(ze, 2);
      {
        let Ge = f(() => l().freeGifts || []);
        Kn(Oe, { get dealBlock() {
          return i();
        }, get freeGifts() {
          return e(Ge);
        }, get otherProducts() {
          return c();
        }, get dealBarSelected() {
          return w();
        }, get sellingPlan() {
          return h();
        }, get sets() {
          return e(de);
        }, onChange: (tt) => {
          U(j, tt, !0);
        } });
      }
      P(ye);
      var Ke = W(ye, 2), He = (Ge) => {
        wa(Ge, { get showAsSoldOut() {
          return l().showAsSoldOut;
        }, get replaceLiquid() {
          return e(E);
        } });
      };
      M(Ke, (Ge) => {
        l().showAsSoldOutEnabled && l().showAsSoldOut && Ge(He);
      }), P(ke), we((Ge, tt) => {
        var ft;
        Se = Wt(ke, 1, "kaching-bundles__bar", null, Se, Ge), Ie(ke, "data-deal-bar-id", l().id), Rt(ke, e(oe)), Ie(ae, "name", `kaching-bundles-deal-${(ft = v()) != null ? ft : ""}`), Rn(ae, l().id), Ie(ae, "id", e(fe)), ka(ae, w()), ae.disabled = l().showAsSoldOutEnabled, Ie(ye, "for", e(fe)), Ae = Wt(ye, 1, "kaching-bundles__bar-container", null, Ae, tt);
      }, [() => ({ "kaching-bundles__bar--selected": w(), "kaching-bundles__bar--disabled": !e(ce) && n().preview }), () => ({ "kaching-bundles__bar-container--most-popular": e(T), "kaching-bundles__bar-container--most-popular--simple": e(T) && l().badgeStyle === "simple", "kaching-bundles__bar-container--most-popular--fancy": e(T) && l().badgeStyle === "most-popular", "kaching-bundles__bar-container--sold-out": l().showAsSoldOutEnabled })]), p(J, ke);
    };
    M($, (J) => {
      (e(ce) || n().preview) && J(G);
    }), p(t, pe);
    var ve = Ze(ie);
    return o(), ve;
  }
  function ao(t, r = "body") {
    let n;
    async function a(s) {
      if (typeof (r = s) == "string") {
        if (n = document.querySelector(r), n === null && (await as(), n = document.querySelector(r)), n === null) throw new Error(`No element found matching css selector: "${r}"`);
      } else {
        if (!(r instanceof HTMLElement)) throw new TypeError(`Unknown portal target type: ${r === null ? "null" : typeof r}. Allowed types: string (CSS selector) or HTMLElement.`);
        n = r;
      }
      n.appendChild(t), t.hidden = !1;
    }
    return a(r), { update: a, destroy: function() {
      t.parentNode && t.parentNode.removeChild(t);
    } };
  }
  xr(["change"]), Ye(no, { dealBlock: {}, dealBar: {}, product: {}, otherProducts: {}, complementaryProducts: {}, currentVariantId: {}, componentId: {}, selected: {}, sellingPlan: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantSelect: {}, onVariantsChange: {} }, [], [], !0);
  var Bd = A('<div hidden=""><!></div>');
  function lo(t, r) {
    $e(r, !1);
    let n = k(r, "target", 12, "body");
    var a = { get target() {
      return n();
    }, set target(u) {
      n(u), m();
    } };
    (function(u = !1) {
      const o = xt, i = o.l.u;
      if (!i) return;
      let l = () => is(o.s);
      if (u) {
        let d = 0, c = {};
        const g = ga(() => {
          let b = !1;
          const v = o.s;
          for (const w in v) v[w] !== c[w] && (c[w] = v[w], b = !0);
          return b && d++, d;
        });
        l = () => e(g);
      }
      i.b.length && nn(() => {
        Bs(o, l), Ga(i.b);
      }), Xe(() => {
        const d = Ot(() => i.m.map(Vo));
        return () => {
          for (const c of d) typeof c == "function" && c();
        };
      }), i.a.length && Xe(() => {
        Bs(o, l), Ga(i.a);
      });
    })();
    var s = Bd();
    return fs(S(s), r, "default", {}), P(s), ps(s, (u, o) => ao == null ? void 0 : ao(u, o), n), p(t, s), Ze(a);
  }
  Ye(lo, { target: {} }, ["default"], [], !0);
  function Id(t, r) {
    t.target === t.currentTarget && U(r, !1);
  }
  var Ad = A('<img class="kaching-bundles__collection-product__image" alt=""/>'), Cd = A('<span class="kaching-bundles__collection-product__title"> </span>'), xd = A("<!> <!>", 1), Dd = A('<img alt=""/>'), qd = A('<div class="kaching-bundles__collection-product"><div class="kaching-bundles__collection-product__main"><!> <div class="kaching-bundles__collection-product__content"><!> <!> <!></div></div> <!></div>'), Vd = A('<img class="kaching-bundles__collection-product__image" alt="" height="40" width="40"/>'), Fd = A('<img class="kaching-bundles__collection-product__image kaching-bundles__collection-product__image--default" alt=""/>'), Wd = A('<div class="kaching-bundles"><div class="kaching-bundles__choose-product-modal" role="none"><div class="kaching-bundles__choose-product-modal__content"><!></div></div></div>'), Md = A('<div class="kaching-bundles__collection-product"><div class="kaching-bundles__collection-product__main"><!> <!></div> <!></div>');
  function Hl(t, r) {
    $e(r, !0);
    const [n, a] = Bt(), s = k(r, "dealBlock", 7), u = k(r, "dealBar", 7), o = k(r, "mainProduct", 7, null), i = k(r, "products", 7), l = k(r, "selectedProductVariant", 7, null), d = k(r, "onChange", 7), c = k(r, "onRemove", 7), g = Gt(), b = Dr();
    let v = qe(!1);
    const w = f(() => s().collectionBreaks), h = f(() => {
      var Z;
      return ((Z = l()) == null ? void 0 : Z.product) || o();
    }), y = f(() => {
      var Z, ee;
      return ((Z = l()) == null ? void 0 : Z.variant) || ((ee = e(h)) == null ? void 0 : ee.variants[0]) || null;
    }), I = f(() => De(b, "$getMediaImageUrl", n)(e(w).mediaImageGID)), D = f(() => De(g, "$translate", n)(e(w).buttonText)), C = f(() => {
      var Z, ee;
      return (Z = e(h)) != null && Z.url ? `${e(h).url}?variant=${(ee = e(y)) == null ? void 0 : ee.id}` : void 0;
    });
    function V(Z) {
      U(v, !1), d()(Z);
    }
    function z() {
      var Z;
      (Z = c()) == null || Z();
    }
    function L(Z) {
      const ee = e(h).variants.find((ce) => ce.id === Z);
      ee && d()({ product: e(h), variant: ee });
    }
    var ue = { get dealBlock() {
      return s();
    }, set dealBlock(Z) {
      s(Z), m();
    }, get dealBar() {
      return u();
    }, set dealBar(Z) {
      u(Z), m();
    }, get mainProduct() {
      return o();
    }, set mainProduct(Z = null) {
      o(Z), m();
    }, get products() {
      return i();
    }, set products(Z) {
      i(Z), m();
    }, get selectedProductVariant() {
      return l();
    }, set selectedProductVariant(Z = null) {
      l(Z), m();
    }, get onChange() {
      return d();
    }, set onChange(Z) {
      d(Z), m();
    }, get onRemove() {
      return c();
    }, set onRemove(Z) {
      c(Z), m();
    } }, te = Be(), j = se(te), N = (Z) => {
      var ee = qd(), ce = S(ee), le = S(ce);
      {
        let Y = f(() => o() ? void 0 : e(C));
        $r(le, { get url() {
          return e(Y);
        }, class: "kaching-bundles__collection-product__link", children: (Q, oe) => {
          var ie = Ad();
          we(() => Ie(ie, "src", e(y).image || e(h).image)), p(Q, ie);
        }, $$slots: { default: !0 } });
      }
      var X = W(le, 2), _ = S(X), E = (Y) => {
        {
          let Q = f(() => o() ? void 0 : e(C));
          $r(Y, { get url() {
            return e(Q);
          }, class: "kaching-bundles__collection-product__link", children: (oe, ie) => {
            var pe = Cd(), $ = S(pe, !0);
            P(pe), we(() => Tt($, e(h).title)), p(oe, pe);
          }, $$slots: { default: !0 } });
        }
      };
      M(_, (Y) => {
        e(w).showProductName && Y(E);
      });
      var R = W(_, 2), x = (Y) => {
        var Q = xd(), oe = se(Q);
        In(oe, { get product() {
          return e(h);
        } });
        var ie = W(oe, 2);
        {
          let pe = f(() => {
            var $;
            return ($ = e(y)) == null ? void 0 : $.id;
          });
          _r(ie, { get product() {
            return e(h);
          }, get selectedVariantId() {
            return e(pe);
          }, onChange: L });
        }
        p(Y, Q);
      };
      M(R, (Y) => {
        e(h).variants.length > 1 && Y(x);
      });
      var q = W(R, 2), F = (Y) => {
        on(Y, { get lowStockAlert() {
          return s().lowStockAlert;
        }, get inventoryQuantity() {
          return e(y).inventoryQuantity;
        } });
      };
      M(q, (Y) => {
        s().lowStockAlertEnabled && s().lowStockAlert && Y(F);
      }), P(X), P(ce);
      var T = W(ce, 2), K = (Y) => {
        Mt(Y, { element: "div", class: "kaching-bundles__collection-product__remove-button", "aria-label": "Remove product", onclick: z, children: (Q, oe) => {
          var ie = Dd();
          we(() => Ie(ie, "src", "data:image/svg+xml,%3csvg%20width='12'%20height='12'%20viewBox='0%200%2012%2012'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M11%201L1%2011M1%201L11%2011'%20stroke='%23344054'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e")), p(Q, ie);
        }, $$slots: { default: !0 } });
      };
      M(T, (Y) => {
        o() || Y(K);
      }), P(ee), p(Z, ee);
    }, de = (Z) => {
      var ee = Md(), ce = S(ee), le = S(ce);
      Mt(le, { element: "div", class: "kaching-bundles__collection-product__choose-product-image", onclick: () => {
        U(v, !0);
      }, children: (x, q) => {
        var F = Be(), T = se(F), K = (Q) => {
          var oe = Be(), ie = se(oe), pe = ($) => {
            var G = Vd();
            we(() => Ie(G, "src", e(I))), p($, G);
          };
          M(ie, ($) => {
            e(I) && $(pe);
          }), p(Q, oe);
        }, Y = (Q) => {
          var oe = Fd();
          we(() => Ie(oe, "src", "data:image/svg+xml,%3csvg%20width='40'%20height='40'%20viewBox='0%200%2040%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='40'%20height='40'%20fill='%23FDFDFD'/%3e%3cpath%20d='M17.3291%2025.3624V25.0773C17.3376%2023.5646%2017.4856%2022.3619%2017.7732%2021.4692C18.0693%2020.5683%2018.488%2019.8409%2019.0293%2019.2871C19.5792%2018.7333%2020.239%2018.2249%2021.0087%2017.762C21.5163%2017.4562%2021.973%2017.1132%2022.3791%2016.733C22.7851%2016.3445%2023.1065%2015.9105%2023.3434%2015.4311C23.5802%2014.9434%2023.6987%2014.3979%2023.6987%2013.7945C23.6987%2013.1084%2023.5337%2012.5091%2023.2038%2011.9967C22.8739%2011.4842%2022.4256%2011.0916%2021.8588%2010.8188C21.3006%2010.5378%2020.6788%2010.3972%2019.9937%2010.3972C19.3762%2010.3972%2018.784%2010.5295%2018.2173%2010.794C17.6505%2011.0502%2017.1811%2011.4429%2016.8089%2011.9719C16.4367%2012.5009%2016.2294%2013.1787%2016.1872%2014.0052H12C12.0508%2012.4761%2012.4356%2011.1907%2013.1546%2010.1493C13.8821%209.10777%2014.8422%208.32252%2016.0349%207.79351C17.2361%207.2645%2018.5641%207%2020.019%207C21.6008%207%2022.9923%207.28104%2024.1935%207.84311C25.3947%208.39692%2026.3294%209.1863%2026.9976%2010.2113C27.6659%2011.2279%2028%2012.4182%2028%2013.7821C28%2014.7244%2027.8477%2015.5675%2027.5432%2016.3114C27.2387%2017.0471%2026.8073%2017.7042%2026.249%2018.2828C25.6907%2018.8614%2025.0267%2019.378%2024.2569%2019.8326C23.5549%2020.2542%2022.9839%2020.6964%2022.544%2021.1593C22.1126%2021.6139%2021.7912%2022.1512%2021.5797%2022.7711C21.3767%2023.391%2021.2709%2024.1598%2021.2625%2025.0773V25.3624H17.3291ZM19.3973%2033C18.6614%2033%2018.0312%2032.7479%2017.5067%2032.2437C16.9907%2031.7312%2016.7328%2031.1154%2016.7328%2030.3963C16.7328%2029.6854%2016.9907%2029.0779%2017.5067%2028.5737C18.0312%2028.0612%2018.6614%2027.805%2019.3973%2027.805C20.1163%2027.805%2020.738%2028.0612%2021.2625%2028.5737C21.7954%2029.0779%2022.0619%2029.6854%2022.0619%2030.3963C22.0619%2030.8674%2021.9392%2031.3014%2021.6939%2031.6981C21.4486%2032.0949%2021.1229%2032.4131%2020.7169%2032.6528C20.3193%2032.8843%2019.8795%2033%2019.3973%2033Z'%20fill='black'/%3e%3c/svg%3e")), p(Q, oe);
        };
        M(T, (Q) => {
          e(w).mediaImageGID ? Q(K) : Q(Y, !1);
        }), p(x, F);
      }, $$slots: { default: !0 } });
      var X = W(le, 2), _ = (x) => {
        Mt(x, { element: "div", class: "kaching-bundles__collection-product__choose-product-button", onclick: () => {
          U(v, !0);
        }, children: (q, F) => {
          Pl();
          var T = pa();
          we(() => Tt(T, e(D))), p(q, T);
        }, $$slots: { default: !0 } });
      };
      M(X, (x) => {
        e(D) && x(_);
      }), P(ce);
      var E = W(ce, 2), R = (x) => {
        lo(x, { target: "body", children: (q, F) => {
          var T = Wd(), K = S(T);
          K.__click = [Id, v];
          var Y = S(K);
          jl(S(Y), { get dealBlock() {
            return s();
          }, get dealBar() {
            return u();
          }, get products() {
            return i();
          }, onChoose: V, onClose: () => {
            U(v, !1);
          } }), P(Y), P(K), P(T), we((Q) => Rt(K, Q), [() => cr({ "kaching-choose-product-overlay-color": Te(s().chooseProductModal.overlayColor) })]), p(q, T);
        }, $$slots: { default: !0 } });
      };
      M(E, (x) => {
        e(v) && x(R);
      }), P(ee), p(Z, ee);
    };
    M(j, (Z) => {
      e(h) && e(y) ? Z(N) : Z(de, !1);
    }), p(t, te);
    var fe = Ze(ue);
    return a(), fe;
  }
  xr(["click"]), Ye(Hl, { dealBlock: {}, dealBar: {}, mainProduct: {}, products: {}, selectedProductVariant: {}, onChange: {}, onRemove: {} }, [], [], !0);
  const Jl = Bn({});
  function ei(t, r) {
    Jl.update((n) => ({ ...n, [t]: r }));
  }
  const Ld = (t) => {
    const { collectionBreaks: r, colors: n, cornerRadius: a } = t;
    return r ? cr({ "kaching-collection-breaks-product-photo-size": r.productPhotoSize + "px", "kaching-collection-breaks-button-color": r.buttonColor && Te(r.buttonColor), "kaching-collection-breaks-product-title-color": Te(n.title), "kaching-collection-breaks-image-border-radius": (a || 0) / 2 + "px" }) : "";
  };
  var io = !1;
  const so = class extends Date {
    constructor(...t) {
      super(...t), lt(this, pl), lt(this, na, qe(super.getTime())), lt(this, Va, /* @__PURE__ */ new Map()), lt(this, fl, ct), io || $t(this, pl, ci).call(this);
    }
  };
  na = /* @__PURE__ */ new WeakMap(), Va = /* @__PURE__ */ new WeakMap(), fl = /* @__PURE__ */ new WeakMap(), pl = /* @__PURE__ */ new WeakSet(), ci = function() {
    io = !0;
    var t = so.prototype, r = Date.prototype, n = Object.getOwnPropertyNames(r);
    for (const a of n) (a.startsWith("get") || a.startsWith("to") || a === "valueOf") && (t[a] = function(...s) {
      if (s.length > 0) return e(H(this, na)), r[a].apply(this, s);
      var u = H(this, Va).get(a);
      if (u === void 0) {
        const o = ct;
        rr(H(this, fl)), u = f(() => (e(H(this, na)), r[a].apply(this, s))), H(this, Va).set(a, u), rr(o);
      }
      return e(u);
    }), a.startsWith("set") && (t[a] = function(...s) {
      var u = r[a].apply(this, s);
      return U(H(this, na), r.getTime.call(this)), u;
    });
  };
  let ti = so;
  var Gd = ["forEach", "isDisjointFrom", "isSubsetOf", "isSupersetOf"], Od = ["difference", "intersection", "symmetricDifference", "union"], oo = !1;
  const ri = class extends Set {
    constructor(t) {
      if (super(), lt(this, Fa), lt(this, aa, /* @__PURE__ */ new Map()), lt(this, Wr, qe(0)), lt(this, vn, qe(0)), lt(this, hl, Rr || -1), t) {
        for (var r of t) super.add(r);
        H(this, vn).v = super.size;
      }
      oo || $t(this, Fa, gi).call(this);
    }
    has(t) {
      var r = super.has(t), n = H(this, aa), a = n.get(t);
      if (a === void 0) {
        if (!r) return e(H(this, Wr)), !1;
        a = $t(this, Fa, di).call(this, !0), n.set(t, a);
      }
      return e(a), r;
    }
    add(t) {
      return super.has(t) || (super.add(t), U(H(this, vn), super.size), rn(H(this, Wr))), this;
    }
    delete(t) {
      var r = super.delete(t), n = H(this, aa), a = n.get(t);
      return a !== void 0 && (n.delete(t), U(a, !1)), r && (U(H(this, vn), super.size), rn(H(this, Wr))), r;
    }
    clear() {
      if (super.size !== 0) {
        super.clear();
        var t = H(this, aa);
        for (var r of t.values()) U(r, !1);
        t.clear(), U(H(this, vn), 0), rn(H(this, Wr));
      }
    }
    keys() {
      return this.values();
    }
    values() {
      return e(H(this, Wr)), super.values();
    }
    entries() {
      return e(H(this, Wr)), super.entries();
    }
    [Symbol.iterator]() {
      return this.keys();
    }
    get size() {
      return e(H(this, vn));
    }
  };
  aa = /* @__PURE__ */ new WeakMap(), Wr = /* @__PURE__ */ new WeakMap(), vn = /* @__PURE__ */ new WeakMap(), hl = /* @__PURE__ */ new WeakMap(), Fa = /* @__PURE__ */ new WeakSet(), di = function(t) {
    return Rr === H(this, hl) ? qe(t) : tn(t);
  }, gi = function() {
    oo = !0;
    var t = ri.prototype, r = Set.prototype;
    for (const n of Gd) t[n] = function(...a) {
      return e(H(this, Wr)), r[n].apply(this, a);
    };
    for (const n of Od) t[n] = function(...a) {
      e(H(this, Wr));
      var s = r[n].apply(this, a);
      return new ri(s);
    };
  };
  let Td = ri;
  function Nd(t, r, n, a) {
    r()({ dealBarId: n().id, dealBarQuantity: a(n()), variantIds: [], preselected: !1 });
  }
  var zd = A('<img class="kaching-bundles__bar-image" alt=""/>'), Ed = A('<div class="kaching-bundles__bar-radio"></div>'), Yd = A('<span class="kaching-bundles__bar-title"><!></span>'), Qd = A('<span class="kaching-bundles__bar-label"><!></span>'), jd = A('<div class="kaching-bundles__bar-subtitle"><!></div>'), Rd = A('<div class="kaching-bundles__bar-full-price"><!></div>'), Ud = A('<div class="kaching-bundles__bar-price"><!></div>'), $d = A('<div class="kaching-bundles__bar-full-price"><!></div>'), Zd = A('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--secondary"><!> <!></div>'), Kd = A('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--main"><!> <!></div> <!>', 1), Xd = A('<div class="kaching-bundles__bar-full-price"><!></div>'), Hd = A("<!> <!>", 1), Jd = A('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <!></div> <div class="kaching-bundles__bar-pricing"><!></div></div>', 1), eg = A('<div class="kaching-bundles__bar-collection-products"></div>'), tg = A('<div><input type="radio"/> <label><!> <div class="kaching-bundles__bar-wrapper"><!> <!> <!></div> <!> <!></label> <!></div>');
  function uo(t, r) {
    $e(r, !0);
    const n = () => De(N, "$config", o), a = () => De(Jl, "$chosenCollectionBreaksProducts", o), s = () => De(te, "$formatPrice", o), u = () => De(ue, "$translate", o), [o, i] = Bt();
    let l = k(r, "dealBlock", 7), d = k(r, "dealBar", 7), c = k(r, "product", 7), g = k(r, "collectionBreaksProducts", 23, () => []), b = k(r, "otherProducts", 23, () => []), v = k(r, "complementaryProducts", 23, () => []), w = k(r, "customQuantity", 7, void 0), h = k(r, "currentVariantId", 7, void 0), y = k(r, "componentId", 7), I = k(r, "selected", 7, !1), D = k(r, "sellingPlan", 7, void 0), C = k(r, "onDealBarSelect", 7), V = k(r, "onDealBarDeselect", 7), z = k(r, "onVariantSelect", 7), L = k(r, "onVariantsChange", 7);
    const ue = Gt(), te = yr(), j = Dr(), N = kr();
    let de = qe(rt([])), fe = qe(rt([]));
    const Z = new Td(), ee = f(() => {
      var B, ne;
      return (ne = (B = l().collectionBreaks) == null ? void 0 : B.autoFillNotChosenItems) != null && ne;
    }), ce = f(() => l().priceRounding ? { perItem: l().showPricesPerItem, precision: l().priceRoundingPrecision, v2: n().featureFlags.price_rounding_v2 || !1 } : void 0), le = f(() => {
      var B, ne;
      return l() && ((ne = (B = l().defaultVariantsV2) == null ? void 0 : B.find((he) => Nt(he.productGID) === c().id && he.dealBarId === d().id)) == null ? void 0 : ne.variantGIDs) || [];
    });
    let X = f(() => R(d())), _ = qe(rt(R(d())));
    nn(() => {
      U(_, e(X), !0);
    });
    const E = f(() => w() || e(_));
    function R(B) {
      return B.dealBarType === "bxgy" ? B.buyQuantity + B.getQuantity : Number(B.quantity);
    }
    Xe(() => {
      h() && Ot(() => {
        (function(B, ne) {
          if (Object.keys(a()).length === 0 && B[0]) {
            const be = Nt(B[0]), me = c().variants.find((Ce) => Ce.id == be);
            if (me) return void ei(0, { product: c(), variant: me });
          }
          const he = c().variants.find((be) => be.id == ne);
          ei(0, { product: c(), variant: he });
        })(e(le), h());
      });
    }), Xe(() => {
      I() || Z.clear();
    });
    const x = f(() => g().length === 0 || g().some((B) => B.id === c().id)), q = f(() => {
      const B = Object.fromEntries(Object.entries(a()).filter(([he]) => Number(he) < e(E)));
      if (!I() || !e(ee)) return B;
      const ne = { ...B };
      for (let he = 1; he < e(E); he++) ne[he] || Z.has(he) || (e(x) && B[0] ? ne[he] = { product: c(), variant: B[0].variant } : B[1] && (ne[he] = { product: B[1].product, variant: B[1].variant }));
      return ne;
    }), F = f(() => (() => {
      var B;
      const ne = Object.values(e(q)).map((be) => ({ quantity: 1, variant: be.variant }));
      if (ne.length === 0 || ne.length >= e(E) || (B = l().collectionBreaks) != null && B.showChosenProductsPriceOnly) return ne;
      const he = e(E) - ne.length;
      if (g().length === 0 || g().find((be) => be.id === c().id)) {
        const be = Array.from({ length: he }, () => ne[0]);
        return [...ne, ...be];
      }
      {
        const be = g().flatMap((xe) => xe.variants).filter((xe) => xe.availableForSale), me = be.reduce((xe, at) => at.price < xe.price ? at : xe, be[0]), Ce = Array.from({ length: he }, () => ({ quantity: 1, variant: me }));
        return [...ne, ...Ce];
      }
    })()), T = f(() => (function(B, ne, he) {
      return he.map(({ variant: me, quantity: Ce }) => {
        let xe = me.price;
        const at = B.useProductCompareAtPrice || (ne.dealBarType === void 0 || ne.dealBarType === "quantity-break") && ne.discountType === "default";
        return me.compareAtPrice && at && (xe = Math.max(xe, me.compareAtPrice)), xe * Ce;
      }).reduce((me, Ce) => me + Ce, 0);
    })(l(), d(), e(F))), K = f(() => Math.ceil(e(T) / e(F).length)), Y = f(() => l() && ve(e(F), D())), Q = f(() => qr({ priceFormatter: s(), product: c(), dealBar: d(), totalFullPrice: e(T), totalDiscountedPrice: e(Y), quantity: e(E), legacySavedPercentage: n().featureFlags.legacy_saved_percentage || !1 })), oe = f(() => e(Q)(u()(d().title))), ie = f(() => e(Q)(u()(d().subtitle))), pe = f(() => e(Q)(u()(d().label))), $ = f(() => e(Q)(u()(d().badgeText))), G = f(() => (d().badgeStyle === "most-popular" || d().badgeStyle === "simple" && e($)) && l().blockLayout === "vertical");
    function ve(B, ne) {
      switch (d().dealBarType) {
        case void 0:
        case "quantity-break":
          return zs(d(), B, n().currencyRate, e(ce), ne);
        case "bxgy":
          return Es(d(), B, ne);
      }
    }
    const J = f(() => Math.ceil(e(Y) / e(F).length)), ke = f(() => e(T) !== e(Y)), Se = f(() => `${d().id}_${y()}`);
    Qn(() => {
      I() && C()({ dealBarId: d().id, dealBarQuantity: R(d()), variantIds: [], preselected: !0 });
    });
    const ae = f(() => De(j, "$getMediaImageUrl", o)(d().mediaImageGID) || ya);
    Xe(() => {
      I() && Object.keys(e(q)).length > 0 && (e(fe), e(de), D(), Ot(() => {
        (function() {
          const B = Object.values(e(q)).map((Ce) => ({ variant: Ce.variant, product: Ce.product, quantity: 1 })), ne = e(Y) + e(fe).reduce((Ce, xe) => Ce + xe.discountedPrice, 0), he = e(T) + e(fe).reduce((Ce, xe) => Ce + xe.fullPrice, 0) + e(de).reduce((Ce, xe) => Ce + xe.fullPrice, 0), be = ve(e(F), void 0), me = c().sellingPlans.map((Ce) => ({ sellingPlanId: Ce.id, discountedPrice: ve(e(F), Ce) }));
          L()({ variants: B, freeGifts: e(de), upsells: e(fe), pricing: { discountedPrice: ne, fullPrice: he, discountedPricePerItem: e(J), fullPricePerItem: e(K), discountedPriceWithoutSellingPlan: be, discountedPricesForSellingPlans: me } });
        })();
      }));
    });
    const ye = f(() => d().showAsSoldOutEnabled && d().showAsSoldOut ? il(d().showAsSoldOut) : ""), Ae = f(() => [Ld(l()), e(ye)].filter(Boolean).join(";"));
    function Ee(B, ne) {
      B === 0 && z()({ variantId: ne.variant.id }), ei(B, ne), e(ee) && Z.delete(B);
    }
    function _t(B) {
      (function(ne) {
        Jl.update((he) => {
          const { [ne]: be, ...me } = he;
          return me;
        });
      })(B), e(ee) && Z.add(B);
    }
    var et = { get dealBlock() {
      return l();
    }, set dealBlock(B) {
      l(B), m();
    }, get dealBar() {
      return d();
    }, set dealBar(B) {
      d(B), m();
    }, get product() {
      return c();
    }, set product(B) {
      c(B), m();
    }, get collectionBreaksProducts() {
      return g();
    }, set collectionBreaksProducts(B = []) {
      g(B), m();
    }, get otherProducts() {
      return b();
    }, set otherProducts(B = []) {
      b(B), m();
    }, get complementaryProducts() {
      return v();
    }, set complementaryProducts(B = []) {
      v(B), m();
    }, get customQuantity() {
      return w();
    }, set customQuantity(B = void 0) {
      w(B), m();
    }, get currentVariantId() {
      return h();
    }, set currentVariantId(B = void 0) {
      h(B), m();
    }, get componentId() {
      return y();
    }, set componentId(B) {
      y(B), m();
    }, get selected() {
      return I();
    }, set selected(B = !1) {
      I(B), m();
    }, get sellingPlan() {
      return D();
    }, set sellingPlan(B = void 0) {
      D(B), m();
    }, get onDealBarSelect() {
      return C();
    }, set onDealBarSelect(B) {
      C(B), m();
    }, get onDealBarDeselect() {
      return V();
    }, set onDealBarDeselect(B) {
      V(B), m();
    }, get onVariantSelect() {
      return z();
    }, set onVariantSelect(B) {
      z(B), m();
    }, get onVariantsChange() {
      return L();
    }, set onVariantsChange(B) {
      L(B), m();
    } }, re = tg();
    let Ve;
    var We = S(re);
    Sn(We), We.__change = [Nd, C, d, R];
    var Pe = W(We, 2);
    let Fe;
    var ze = S(Pe), Oe = (B) => {
      {
        let ne = f(() => e($) || void 0);
        Zn(B, { get style() {
          return d().badgeStyle;
        }, get text() {
          return e(ne);
        } });
      }
    };
    M(ze, (B) => {
      e(G) && B(Oe);
    });
    var Ke = W(ze, 2), He = S(Ke);
    Mt(He, { element: "div", class: "kaching-bundles__bar-main", onclick: function(B) {
      I() && (B.preventDefault(), B.stopPropagation(), V()());
    }, children: (B, ne) => {
      var he = Jd(), be = se(he), me = (ut) => {
        var Dt = zd();
        we(() => Ie(Dt, "src", e(ae))), p(ut, Dt);
      }, Ce = (ut) => {
        p(ut, Ed());
      };
      M(be, (ut) => {
        d().mediaImageGID ? ut(me) : ut(Ce, !1);
      });
      var xe = W(be, 2), at = S(xe), vt = S(at), bt = S(vt);
      Me(bt, () => e(oe), (ut) => {
        var Dt = Yd();
        _e(S(Dt), () => e(oe)), P(Dt), p(ut, Dt);
      });
      var Vt = W(bt, 2), O = (ut) => {
        var Dt = Be();
        Me(se(Dt), () => e(pe), (qt) => {
          var Re = Qd();
          _e(S(Re), () => e(pe)), P(Re), p(qt, Re);
        }), p(ut, Dt);
      };
      M(Vt, (ut) => {
        e(pe) && ut(O);
      }), P(vt);
      var ge = W(vt, 2), je = (ut) => {
        var Dt = Be();
        Me(se(Dt), () => e(ie), (qt) => {
          var Re = jd();
          _e(S(Re), () => e(ie)), P(Re), p(qt, Re);
        }), p(ut, Dt);
      };
      M(ge, (ut) => {
        e(ie) && ut(je);
      }), P(at);
      var st = W(at, 2), ot = S(st), pt = (ut) => {
        var Dt = Kd(), qt = se(Dt), Re = S(qt);
        Me(Re, () => e(J), (Pt) => {
          Tr(Pt, { get amount() {
            return e(J);
          }, get showPricesPerItem() {
            return l().showPricesPerItem;
          }, get unitLabel() {
            return l().unitLabel;
          } });
        });
        var mt = W(Re, 2), St = (Pt) => {
          var Lt = Be();
          Me(se(Lt), () => e(K), (Kt) => {
            var Ft = Rd();
            _e(S(Ft), () => s()(e(K))), P(Ft), p(Kt, Ft);
          }), p(Pt, Lt);
        };
        M(mt, (Pt) => {
          e(ke) && Pt(St);
        }), P(qt);
        var yt = W(qt, 2), gr = (Pt) => {
          var Lt = Zd(), Kt = S(Lt);
          Me(Kt, () => e(Y), (zt) => {
            var It = Ud();
            _e(S(It), () => s()(e(Y))), P(It), p(zt, It);
          });
          var Ft = W(Kt, 2), Jt = (zt) => {
            var It = Be();
            Me(se(It), () => e(T), (er) => {
              var At = $d();
              _e(S(At), () => s()(e(T))), P(At), p(er, At);
            }), p(zt, It);
          };
          M(Ft, (zt) => {
            e(ke) && zt(Jt);
          }), P(Lt), p(Pt, Lt);
        };
        M(yt, (Pt) => {
          e(E) > 1 && Pt(gr);
        }), p(ut, Dt);
      }, kt = (ut) => {
        var Dt = Hd(), qt = se(Dt);
        Me(qt, () => e(Y), (St) => {
          {
            let yt = f(() => l().showPricesPerItem ? e(J) : e(Y));
            Tr(St, { get amount() {
              return e(yt);
            }, get showPricesPerItem() {
              return l().showPricesPerItem;
            }, get unitLabel() {
              return l().unitLabel;
            } });
          }
        });
        var Re = W(qt, 2), mt = (St) => {
          var yt = Be();
          Me(se(yt), () => e(T), (gr) => {
            var Pt = Xd();
            _e(S(Pt), () => s()(l().showPricesPerItem ? e(K) : e(T))), P(Pt), p(gr, Pt);
          }), p(St, yt);
        };
        M(Re, (St) => {
          e(ke) && St(mt);
        }), p(ut, Dt);
      };
      M(ot, (ut) => {
        l().showBothPrices ? ut(pt) : ut(kt, !1);
      }), P(st), P(xe), p(B, he);
    }, $$slots: { default: !0 } });
    var Ge = W(He, 2), tt = (B) => {
      var ne = eg();
      jt(ne, 21, () => ({ length: e(E) }), ha, (he, be, me) => {
        var Ce = Be(), xe = se(Ce), at = (bt) => {
          {
            let Vt = f(() => e(q)[me] || null);
            Hl(bt, { get dealBlock() {
              return l();
            }, get dealBar() {
              return d();
            }, get mainProduct() {
              return c();
            }, products: [], get selectedProductVariant() {
              return e(Vt);
            }, onChange: (O) => Ee(me, O) });
          }
        }, vt = (bt) => {
          {
            let Vt = f(() => e(q)[me] || null);
            Hl(bt, { get dealBlock() {
              return l();
            }, get dealBar() {
              return d();
            }, get products() {
              return g();
            }, get selectedProductVariant() {
              return e(Vt);
            }, onChange: (O) => Ee(me, O), onRemove: () => _t(me) });
          }
        };
        M(xe, (bt) => {
          me === 0 ? bt(at) : bt(vt, !1);
        }), p(he, Ce);
      }), P(ne), p(B, ne);
    };
    M(Ge, (B) => {
      I() && B(tt);
    });
    var ft = W(Ge, 2), Le = (B) => {
      {
        let ne = f(() => R(d()));
        sl(B, { get value() {
          return e(_);
        }, get min() {
          return e(ne);
        }, onChange: (he) => U(_, he, !0) });
      }
    };
    M(ft, (B) => {
      I() && d().dealBarType === "quantity-break" && d().quantitySelector && B(Le);
    }), P(Ke);
    var Qe = W(Ke, 2);
    {
      let B = f(() => d().upsells || []);
      Pa(Qe, { get dealBlock() {
        return l();
      }, get upsells() {
        return e(B);
      }, get otherProducts() {
        return b();
      }, get complementaryProducts() {
        return v();
      }, get dealBarSelected() {
        return I();
      }, get sellingPlan() {
        return D();
      }, onChange: (ne) => {
        U(fe, ne, !0);
      } });
    }
    var dt = W(Qe, 2);
    {
      let B = f(() => d().freeGifts || []);
      Kn(dt, { get dealBlock() {
        return l();
      }, get freeGifts() {
        return e(B);
      }, get otherProducts() {
        return b();
      }, get dealBarSelected() {
        return I();
      }, get sellingPlan() {
        return D();
      }, onChange: (ne) => {
        U(de, ne, !0);
      } });
    }
    P(Pe);
    var gt = W(Pe, 2), nt = (B) => {
      wa(B, { get showAsSoldOut() {
        return d().showAsSoldOut;
      }, get replaceLiquid() {
        return e(Q);
      } });
    };
    M(gt, (B) => {
      d().showAsSoldOutEnabled && d().showAsSoldOut && B(nt);
    }), P(re), we((B, ne) => {
      var he;
      Ve = Wt(re, 1, "kaching-bundles__bar", null, Ve, B), Ie(re, "data-deal-bar-id", d().id), Rt(re, e(Ae)), Ie(We, "name", `kaching-bundles-deal-${(he = y()) != null ? he : ""}`), Rn(We, d().id), Ie(We, "id", e(Se)), ka(We, I()), We.disabled = d().showAsSoldOutEnabled, Ie(Pe, "for", e(Se)), Fe = Wt(Pe, 1, "kaching-bundles__bar-container", null, Fe, ne);
    }, [() => ({ "kaching-bundles__bar--selected": I() }), () => ({ "kaching-bundles__bar-container--most-popular": e(G), "kaching-bundles__bar-container--most-popular--simple": e(G) && d().badgeStyle === "simple", "kaching-bundles__bar-container--most-popular--fancy": e(G) && d().badgeStyle === "most-popular", "kaching-bundles__bar-container--sold-out": d().showAsSoldOutEnabled })]), p(t, re);
    var ht = Ze(et);
    return i(), ht;
  }
  function rg(t, r, n) {
    const a = Number(t.target.value), s = r().find((u) => u.id === a);
    n()(s);
  }
  xr(["change"]), Ye(uo, { dealBlock: {}, dealBar: {}, product: {}, collectionBreaksProducts: {}, otherProducts: {}, complementaryProducts: {}, customQuantity: {}, currentVariantId: {}, componentId: {}, selected: {}, sellingPlan: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantSelect: {}, onVariantsChange: {} }, [], [], !0);
  var ng = A("<option> </option>"), ag = A('<select class="kaching-bundles__bar-variant-select kaching-bundles__selling-plan-select"></select>');
  function co(t, r) {
    $e(r, !0);
    const n = k(r, "sellingPlans", 7), a = k(r, "selectedSellingPlan", 7), s = k(r, "onChange", 7);
    var u, o = { get sellingPlans() {
      return n();
    }, set sellingPlans(l) {
      n(l), m();
    }, get selectedSellingPlan() {
      return a();
    }, set selectedSellingPlan(l) {
      a(l), m();
    }, get onChange() {
      return s();
    }, set onChange(l) {
      s(l), m();
    } }, i = ag();
    return i.__change = [rg, n, s], jt(i, 21, n, (l) => l.id, (l, d) => {
      var c = ng(), g = S(c, !0);
      P(c);
      var b = {};
      we(() => {
        var v;
        Tt(g, e(d).name), b !== (b = e(d).id) && (c.value = (v = c.__value = e(d).id) != null ? v : "");
      }), p(l, c);
    }), P(i), Ka(i), we(() => {
      var l;
      u !== (u = a().id) && (i.value = (l = i.__value = a().id) != null ? l : "", jn(i, a().id));
    }), p(t, i), Ze(o);
  }
  function lg(t, r, n, a) {
    r()({ dealBarId: n().id, variantIds: [e(a)], preselected: !1 });
  }
  xr(["change"]), Ye(co, { sellingPlans: {}, selectedSellingPlan: {}, onChange: {} }, [], [], !0);
  var ig = A('<img class="kaching-bundles__bar-image" alt=""/>'), sg = A('<div class="kaching-bundles__bar-radio"></div>'), og = A('<span class="kaching-bundles__bar-title"><!></span>'), ug = A('<span class="kaching-bundles__bar-label"><!></span>'), cg = A('<div class="kaching-bundles__bar-subtitle"><!></div>'), dg = A('<div class="kaching-bundles__bar-full-price"><!></div>'), gg = A('<div class="kaching-bundles__bar-unit-price"><!> </div>'), vg = A('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--primary"><!> <!></div> <div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--secondary"><!></div>', 1), fg = A('<div class="kaching-bundles__bar-full-price"><!></div>'), pg = A("<!> <!>", 1), hg = A('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <!></div> <div class="kaching-bundles__bar-pricing"><!></div></div>', 1), bg = A('<div><input type="radio"/> <label><!> <div class="kaching-bundles__bar-wrapper"><!> <!></div> <!></label></div>');
  function go(t, r) {
    $e(r, !0);
    const n = () => De(I, "$formatPrice", s), a = () => De(y, "$translate", s), [s, u] = Bt();
    let o = k(r, "dealBlock", 7), i = k(r, "dealBar", 7), l = k(r, "product", 7), d = k(r, "otherProducts", 23, () => []), c = k(r, "currentVariantId", 7), g = k(r, "componentId", 7), b = k(r, "selected", 7, !1), v = k(r, "onDealBarSelect", 7), w = k(r, "onDealBarDeselect", 7), h = k(r, "onVariantsChange", 7);
    const y = Gt(), I = yr(), D = Dr(), C = kr();
    let V = qe(rt([])), z = qe(rt(l().sellingPlans[0])), L = !1;
    const ue = f(() => c() || l().variants[0].id), te = f(() => [{ variant: l().variants.find((ae) => ae.id === e(ue)), quantity: 1 }]), j = f(() => (function(ae, ye) {
      return ye.map(({ variant: Ee, quantity: _t }) => {
        let et = Ee.price;
        return ae.useProductCompareAtPrice && Ee.compareAtPrice && (et = Math.max(et, Ee.compareAtPrice)), et * _t;
      }).reduce((Ee, _t) => Ee + _t, 0);
    })(o(), e(te))), N = f(() => o() && An(e(te)[0].variant, e(z))), de = f(() => qr({ priceFormatter: n(), product: l(), dealBar: i(), totalFullPrice: e(j), totalDiscountedPrice: e(N), quantity: 1 })), fe = f(() => l().sellingPlans.length === 1 ? l().sellingPlans[0].name : void 0), Z = f(() => e(de)(a()(i().title))), ee = f(() => e(de)(a()(i().subtitle)) || e(fe)), ce = f(() => e(de)(a()(i().label))), le = f(() => e(de)(a()(i().badgeText))), X = f(() => (i().badgeStyle === "most-popular" || i().badgeStyle === "simple" && e(le)) && o().blockLayout === "vertical"), _ = f(() => e(j) !== e(N)), E = f(() => `${i().id}_${g()}`), R = f(() => e(te)[0] && Rl(e(te)[0].variant)), x = f(() => e(R) && Ul(e(te), e(N))), q = f(() => De(D, "$getMediaImageUrl", s)(i().mediaImageGID) || ya);
    Xe(() => {
      b() && e(ue) && e(z) && e(V) && Ot(() => {
        L || (L = !0, v()({ dealBarId: i().id, variantIds: [e(ue)], preselected: !0 })), (function() {
          const ae = [{ variant: l().variants.find((et) => et.id === e(ue)), quantity: 1 }], ye = e(N), Ae = e(j) + e(V).reduce((et, re) => et + re.fullPrice, 0), Ee = ae[0].variant.price, _t = l().sellingPlans.map((et) => ({ sellingPlanId: et.id, discountedPrice: An(ae[0].variant, et) }));
          h()({ variants: ae, freeGifts: e(V), sellingPlan: e(z), pricing: { discountedPrice: ye, fullPrice: Ae, discountedPricePerItem: e(N), fullPricePerItem: e(j), discountedPriceWithoutSellingPlan: Ee, discountedPricesForSellingPlans: _t } });
        })();
      });
    });
    var F = { get dealBlock() {
      return o();
    }, set dealBlock(ae) {
      o(ae), m();
    }, get dealBar() {
      return i();
    }, set dealBar(ae) {
      i(ae), m();
    }, get product() {
      return l();
    }, set product(ae) {
      l(ae), m();
    }, get otherProducts() {
      return d();
    }, set otherProducts(ae = []) {
      d(ae), m();
    }, get currentVariantId() {
      return c();
    }, set currentVariantId(ae) {
      c(ae), m();
    }, get componentId() {
      return g();
    }, set componentId(ae) {
      g(ae), m();
    }, get selected() {
      return b();
    }, set selected(ae = !1) {
      b(ae), m();
    }, get onDealBarSelect() {
      return v();
    }, set onDealBarSelect(ae) {
      v(ae), m();
    }, get onDealBarDeselect() {
      return w();
    }, set onDealBarDeselect(ae) {
      w(ae), m();
    }, get onVariantsChange() {
      return h();
    }, set onVariantsChange(ae) {
      h(ae), m();
    } }, T = bg();
    let K;
    var Y = S(T);
    Sn(Y), Y.__change = [lg, v, i, ue];
    var Q = W(Y, 2);
    let oe;
    var ie = S(Q), pe = (ae) => {
      {
        let ye = f(() => e(le) || void 0);
        Zn(ae, { get style() {
          return i().badgeStyle;
        }, get text() {
          return e(ye);
        } });
      }
    };
    M(ie, (ae) => {
      e(X) && ae(pe);
    });
    var $ = W(ie, 2), G = S($);
    Mt(G, { element: "div", class: "kaching-bundles__bar-main", onclick: function(ae) {
      b() && (ae.preventDefault(), ae.stopPropagation(), w()());
    }, children: (ae, ye) => {
      var Ae = hg(), Ee = se(Ae), _t = (Le) => {
        var Qe = ig();
        we(() => Ie(Qe, "src", e(q))), p(Le, Qe);
      }, et = (Le) => {
        p(Le, sg());
      };
      M(Ee, (Le) => {
        i().mediaImageGID ? Le(_t) : Le(et, !1);
      });
      var re = W(Ee, 2), Ve = S(re), We = S(Ve), Pe = S(We);
      Me(Pe, () => e(Z), (Le) => {
        var Qe = og();
        _e(S(Qe), () => e(Z)), P(Qe), p(Le, Qe);
      });
      var Fe = W(Pe, 2), ze = (Le) => {
        var Qe = Be();
        Me(se(Qe), () => e(ce), (dt) => {
          var gt = ug();
          _e(S(gt), () => e(ce)), P(gt), p(dt, gt);
        }), p(Le, Qe);
      };
      M(Fe, (Le) => {
        e(ce) && Le(ze);
      }), P(We);
      var Oe = W(We, 2), Ke = (Le) => {
        var Qe = Be();
        Me(se(Qe), () => e(ee), (dt) => {
          var gt = cg();
          _e(S(gt), () => e(ee)), P(gt), p(dt, gt);
        }), p(Le, Qe);
      };
      M(Oe, (Le) => {
        e(ee) && Le(Ke);
      }), P(Ve);
      var He = W(Ve, 2), Ge = S(He), tt = (Le) => {
        var Qe = vg(), dt = se(Qe), gt = S(dt);
        Me(gt, () => e(N), (ne) => {
          Tr(ne, { get amount() {
            return e(N);
          }, get showPricesPerItem() {
            return o().showPricesPerItem;
          }, get unitLabel() {
            return o().unitLabel;
          } });
        });
        var nt = W(gt, 2), ht = (ne) => {
          var he = Be();
          Me(se(he), () => e(j), (be) => {
            var me = dg();
            _e(S(me), () => n()(e(j))), P(me), p(be, me);
          }), p(ne, he);
        };
        M(nt, (ne) => {
          e(_) && ne(ht);
        }), P(dt);
        var B = W(dt, 2);
        Me(S(B), () => e(x), (ne) => {
          var he = gg(), be = S(he);
          _e(be, () => n()(e(x)));
          var me = W(be);
          P(he), we(() => {
            var Ce;
            return Tt(me, ` / ${(Ce = e(R)) != null ? Ce : ""}`);
          }), p(ne, he);
        }), P(B), p(Le, Qe);
      }, ft = (Le) => {
        var Qe = pg(), dt = se(Qe);
        Me(dt, () => e(N), (ht) => {
          Tr(ht, { get amount() {
            return e(N);
          }, get showPricesPerItem() {
            return o().showPricesPerItem;
          }, get unitLabel() {
            return o().unitLabel;
          } });
        });
        var gt = W(dt, 2), nt = (ht) => {
          var B = Be();
          Me(se(B), () => e(j), (ne) => {
            var he = fg();
            _e(S(he), () => n()(e(j))), P(he), p(ne, he);
          }), p(ht, B);
        };
        M(gt, (ht) => {
          e(_) && ht(nt);
        }), p(Le, Qe);
      };
      M(Ge, (Le) => {
        e(x) && !De(C, "$config", s).ignoreUnitPrice ? Le(tt) : Le(ft, !1);
      }), P(He), P(re), p(ae, Ae);
    }, $$slots: { default: !0 } });
    var ve = W(G, 2), J = (ae) => {
      co(ae, { get sellingPlans() {
        return l().sellingPlans;
      }, get selectedSellingPlan() {
        return e(z);
      }, onChange: (ye) => {
        U(z, ye, !0);
      } });
    };
    M(ve, (ae) => {
      b() && l().sellingPlans.length > 1 && ae(J);
    }), P($);
    var ke = W($, 2);
    {
      let ae = f(() => i().freeGifts || []);
      Kn(ke, { get dealBlock() {
        return o();
      }, get freeGifts() {
        return e(ae);
      }, get otherProducts() {
        return d();
      }, get dealBarSelected() {
        return b();
      }, get sellingPlan() {
        return e(z);
      }, onChange: (ye) => {
        U(V, ye, !0);
      } });
    }
    P(Q), P(T), we((ae, ye) => {
      var Ae;
      K = Wt(T, 1, "kaching-bundles__bar", null, K, ae), Ie(T, "data-deal-bar-id", i().id), Ie(Y, "name", `kaching-bundles-deal-${(Ae = g()) != null ? Ae : ""}`), Rn(Y, i().id), Ie(Y, "id", e(E)), ka(Y, b()), Ie(Q, "for", e(E)), oe = Wt(Q, 1, "kaching-bundles__bar-container", null, oe, ye);
    }, [() => ({ "kaching-bundles__bar--disabled": l().sellingPlans.length === 0, "kaching-bundles__bar--selected": b() }), () => ({ "kaching-bundles__bar-container--most-popular": e(X), "kaching-bundles__bar-container--most-popular--simple": e(X) && i().badgeStyle === "simple", "kaching-bundles__bar-container--most-popular--fancy": e(X) && i().badgeStyle === "most-popular" })]), p(t, T);
    var Se = Ze(F);
    return u(), Se;
  }
  function mg(t, r, n) {
    const a = Number(t.target.value), s = r().find((u) => u.id === a);
    n()(s);
  }
  xr(["change"]), Ye(go, { dealBlock: {}, dealBar: {}, product: {}, otherProducts: {}, currentVariantId: {}, componentId: {}, selected: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantsChange: {} }, [], [], !0);
  var kg = (t) => t.stopPropagation(), _g = A("<option> </option>"), yg = A('<select class="kaching-bundles__bar-variant-select kaching-bundles__selling-plan-select"></select>');
  function ni(t, r) {
    $e(r, !0);
    const n = k(r, "sellingPlans", 7), a = k(r, "selectedSellingPlan", 7), s = k(r, "onChange", 7);
    var u, o = { get sellingPlans() {
      return n();
    }, set sellingPlans(l) {
      n(l), m();
    }, get selectedSellingPlan() {
      return a();
    }, set selectedSellingPlan(l) {
      a(l), m();
    }, get onChange() {
      return s();
    }, set onChange(l) {
      s(l), m();
    } }, i = yg();
    return i.__change = [mg, n, s], i.__click = [kg], jt(i, 21, n, (l) => l.id, (l, d) => {
      var c = _g(), g = S(c, !0);
      P(c);
      var b = {};
      we(() => {
        var v;
        Tt(g, e(d).name), b !== (b = e(d).id) && (c.value = (v = c.__value = e(d).id) != null ? v : "");
      }), p(l, c);
    }), P(i), Ka(i), we(() => {
      var l;
      u !== (u = a().id) && (i.value = (l = i.__value = a().id) != null ? l : "", jn(i, a().id));
    }), p(t, i), Ze(o);
  }
  xr(["change", "click"]), Ye(ni, { sellingPlans: {}, selectedSellingPlan: {}, onChange: {} }, [], [], !0);
  const vo = (t) => cr({ "kaching-subscriptions-title-color": Te(t.titleColor), "kaching-subscriptions-subtitle-color": Te(t.subtitleColor), "kaching-subscriptions-title-font-size": t.titleSize + "px", "kaching-subscriptions-subtitle-font-size": t.subtitleSize + "px" });
  var Pg = A('<div class="kaching-bundles__bar-radio"></div>'), wg = A('<div class="kaching-bundles__subscriptions__title"><!></div>'), Sg = A('<div class="kaching-bundles__subscriptions__subtitle"><!></div>'), Bg = A('<div class="kaching-bundles__bar-variants"><!></div>'), Ig = A('<div class="kaching-bundles__subscriptions__card kaching-bundles__bar-container"><div class="kaching-bundles__bar-wrapper"><div class="kaching-bundles__bar-main"><!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!></div> <!></div></div></div> <!></div></div>'), Ag = A('<div class="kaching-bundles__bar-radio"></div>'), Cg = A('<div class="kaching-bundles__subscriptions__title"><!></div>'), xg = A('<div class="kaching-bundles__subscriptions__subtitle"><!></div>'), Dg = A('<div class="kaching-bundles__subscriptions__card kaching-bundles__bar-container"><div class="kaching-bundles__bar-wrapper"><div class="kaching-bundles__bar-main"><!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!></div> <!></div></div></div></div></div>'), qg = A("<div></div>");
  function fo(t, r) {
    $e(r, !0);
    const n = () => De(d, "$translate", a), [a, s] = Bt(), u = k(r, "subscriptions", 7), o = k(r, "sellingPlans", 7), i = k(r, "selectedSellingPlan", 7), l = k(r, "onChange", 7), d = Gt();
    let c = qe(rt(u().subscribeByDefault || i() ? "subscribe" : "one-time")), g = qe(rt(i() || o()[0])), b = qe(!1), v = f(() => u().subscribeByDefault), w = f(() => e(v) ? ["subscribe", "one-time"] : ["one-time", "subscribe"]);
    const h = f(() => vo(u()));
    function y(L) {
      U(b, !0), U(c, L, !0), l()(L === "subscribe" ? e(g) : void 0);
    }
    function I(L) {
      U(g, L, !0), e(c) === "subscribe" && l()(L);
    }
    Qn(() => {
      e(c) === "subscribe" && l()(e(g));
    }), Xe(() => {
      if (i()) return U(g, i(), !0), void U(c, "subscribe");
      if (o().length === 0) return void U(c, "one-time");
      e(g) && o().some((L) => L.id === e(g).id) || U(g, o()[0], !0), e(b) || U(c, e(v) ? "subscribe" : "one-time", !0), l()(e(c) === "subscribe" ? e(g) : void 0);
    });
    var D = { get subscriptions() {
      return u();
    }, set subscriptions(L) {
      u(L), m();
    }, get sellingPlans() {
      return o();
    }, set sellingPlans(L) {
      o(L), m();
    }, get selectedSellingPlan() {
      return i();
    }, set selectedSellingPlan(L) {
      i(L), m();
    }, get onChange() {
      return l();
    }, set onChange(L) {
      l(L), m();
    } }, C = qg();
    let V;
    jt(C, 20, () => e(w), (L) => L, (L, ue) => {
      var te = Be(), j = se(te), N = (fe) => {
        {
          let Z = f(() => ["kaching-bundles__bar", o().length === 0 && "kaching-bundles__bar--disabled", e(c) === "subscribe" && "kaching-bundles__bar--selected"]);
          Mt(fe, { element: "div", get class() {
            return e(Z);
          }, onclick: () => y("subscribe"), children: (ee, ce) => {
            var le = Ig(), X = S(le), _ = S(X), E = S(_), R = (pe) => {
              p(pe, Pg());
            };
            M(E, (pe) => {
              u().layout === "vertical" && pe(R);
            });
            var x = W(E, 2), q = S(x), F = S(q), T = S(F), K = (pe) => {
              var $ = wg();
              _e(S($), () => n()(u().subscribeTitle)), P($), p(pe, $);
            };
            M(T, (pe) => {
              u().subscribeTitle && pe(K);
            }), P(F);
            var Y = W(F, 2), Q = (pe) => {
              var $ = Sg();
              _e(S($), () => n()(u().subscribeSubtitle)), P($), p(pe, $);
            };
            M(Y, (pe) => {
              u().subscribeSubtitle && pe(Q);
            }), P(q), P(x), P(_);
            var oe = W(_, 2), ie = (pe) => {
              var $ = Bg();
              ni(S($), { get sellingPlans() {
                return o();
              }, get selectedSellingPlan() {
                return e(g);
              }, onChange: I }), P($), p(pe, $);
            };
            M(oe, (pe) => {
              e(c) === "subscribe" && o().length > 1 && pe(ie);
            }), P(X), P(le), p(ee, le);
          }, $$slots: { default: !0 } });
        }
      }, de = (fe) => {
        {
          let Z = f(() => ["kaching-bundles__bar", o().length === 0 && "kaching-bundles__bar--disabled", e(c) === "one-time" && "kaching-bundles__bar--selected"]);
          Mt(fe, { element: "div", get class() {
            return e(Z);
          }, onclick: () => y("one-time"), children: (ee, ce) => {
            var le = Dg(), X = S(le), _ = S(X), E = S(_), R = (oe) => {
              p(oe, Ag());
            };
            M(E, (oe) => {
              u().layout === "vertical" && oe(R);
            });
            var x = W(E, 2), q = S(x), F = S(q), T = S(F), K = (oe) => {
              var ie = Cg();
              _e(S(ie), () => n()(u().oneTimeTitle)), P(ie), p(oe, ie);
            };
            M(T, (oe) => {
              u().oneTimeTitle && oe(K);
            }), P(F);
            var Y = W(F, 2), Q = (oe) => {
              var ie = xg();
              _e(S(ie), () => n()(u().oneTimeSubtitle)), P(ie), p(oe, ie);
            };
            M(Y, (oe) => {
              u().oneTimeSubtitle && oe(Q);
            }), P(q), P(x), P(_), P(X), P(le), p(ee, le);
          }, $$slots: { default: !0 } });
        }
      };
      M(j, (fe) => {
        ue === "subscribe" ? fe(N) : fe(de, !1);
      }), p(L, te);
    }), P(C), we((L) => {
      V = Wt(C, 1, "kaching-bundles__subscriptions kaching-bundles__bars", null, V, L), Rt(C, e(h));
    }, [() => ({ "kaching-bundles__bars--horizontal": u().layout === "horizontal" })]), p(t, C);
    var z = Ze(D);
    return s(), z;
  }
  Ye(fo, { subscriptions: {}, sellingPlans: {}, selectedSellingPlan: {}, onChange: {} }, [], [], !0);
  var Vg = A('<div class="kaching-bundles__subscriptions__title"><!></div>'), Fg = A('<div class="kaching-bundles__subscriptions__subtitle"><!></div>'), Wg = A('<div class="kaching-bundles__bar-variants"><!></div>'), Mg = A('<div class="kaching-bundles__subscriptions__card kaching-bundles__bar-container"><div class="kaching-bundles__bar-wrapper"><div class="kaching-bundles__bar-main"><span class="kaching-bundles__subscriptions__checkbox"><!></span> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!></div> <!></div></div></div> <!></div></div>'), Lg = A('<div class="kaching-bundles__subscriptions kaching-bundles__bars kaching-bundles__subscriptions--checkbox"><!></div>');
  function po(t, r) {
    $e(r, !0);
    const n = () => De(d, "$translate", a), [a, s] = Bt(), u = k(r, "subscriptions", 7), o = k(r, "sellingPlans", 7), i = k(r, "selectedSellingPlan", 7), l = k(r, "onChange", 7), d = Gt();
    let c = qe(rt(u().subscribeByDefault || !!i())), g = qe(rt(i() || o()[0])), b = qe(!1);
    const v = f(() => vo(u()));
    function w(C) {
      U(g, C, !0), l()(C);
    }
    Xe(() => {
      if (i()) return U(g, i(), !0), void U(c, !0);
      if (o().length === 0) return void U(c, !1);
      e(g) && o().some((C) => C.id === e(g).id) || U(g, o()[0], !0), e(b) || U(c, u().subscribeByDefault, !0), l()(e(c) ? e(g) : void 0);
    }), Qn(() => {
      e(c) && l()(e(g));
    });
    var h = { get subscriptions() {
      return u();
    }, set subscriptions(C) {
      u(C), m();
    }, get sellingPlans() {
      return o();
    }, set sellingPlans(C) {
      o(C), m();
    }, get selectedSellingPlan() {
      return i();
    }, set selectedSellingPlan(C) {
      i(C), m();
    }, get onChange() {
      return l();
    }, set onChange(C) {
      l(C), m();
    } }, y = Lg(), I = S(y);
    {
      let C = f(() => ["kaching-bundles__bar", o().length === 0 && "kaching-bundles__bar--disabled"]);
      Mt(I, { element: "div", get class() {
        return e(C);
      }, onclick: function() {
        U(b, !0), U(c, !e(c)), l()(e(c) ? e(g) : void 0);
      }, children: (V, z) => {
        var L = Mg(), ue = S(L), te = S(ue), j = S(te), N = S(j), de = (x) => {
          ll(x);
        };
        M(N, (x) => {
          e(c) && x(de);
        }), P(j);
        var fe = W(j, 2), Z = S(fe), ee = S(Z), ce = S(ee), le = (x) => {
          var q = Vg();
          _e(S(q), () => n()(u().subscribeTitle)), P(q), p(x, q);
        };
        M(ce, (x) => {
          u().subscribeTitle && x(le);
        }), P(ee);
        var X = W(ee, 2), _ = (x) => {
          var q = Fg();
          _e(S(q), () => n()(u().subscribeSubtitle)), P(q), p(x, q);
        };
        M(X, (x) => {
          u().subscribeSubtitle && x(_);
        }), P(Z), P(fe), P(te);
        var E = W(te, 2), R = (x) => {
          var q = Wg();
          ni(S(q), { get sellingPlans() {
            return o();
          }, get selectedSellingPlan() {
            return e(g);
          }, onChange: w }), P(q), p(x, q);
        };
        M(E, (x) => {
          e(c) && o().length > 1 && e(g) && x(R);
        }), P(ue), P(L), p(V, L);
      }, $$slots: { default: !0 } });
    }
    P(y), we(() => Rt(y, e(v))), p(t, y);
    var D = Ze(h);
    return s(), D;
  }
  function ai(t, r) {
    $e(r, !0);
    const n = k(r, "subscriptions", 7), a = k(r, "sellingPlans", 7), s = k(r, "selectedSellingPlan", 7), u = k(r, "onChange", 7);
    var o = { get subscriptions() {
      return n();
    }, set subscriptions(g) {
      n(g), m();
    }, get sellingPlans() {
      return a();
    }, set sellingPlans(g) {
      a(g), m();
    }, get selectedSellingPlan() {
      return s();
    }, set selectedSellingPlan(g) {
      s(g), m();
    }, get onChange() {
      return u();
    }, set onChange(g) {
      u(g), m();
    } }, i = Be(), l = se(i), d = (g) => {
      po(g, { get subscriptions() {
        return n();
      }, get sellingPlans() {
        return a();
      }, get selectedSellingPlan() {
        return s();
      }, get onChange() {
        return u();
      } });
    }, c = (g) => {
      fo(g, { get subscriptions() {
        return n();
      }, get sellingPlans() {
        return a();
      }, get selectedSellingPlan() {
        return s();
      }, get onChange() {
        return u();
      } });
    };
    return M(l, (g) => {
      n().layout === "checkbox" ? g(d) : g(c, !1);
    }), p(t, i), Ze(o);
  }
  Ye(po, { subscriptions: {}, sellingPlans: {}, selectedSellingPlan: {}, onChange: {} }, [], [], !0), Ye(ai, { subscriptions: {}, sellingPlans: {}, selectedSellingPlan: {}, onChange: {} }, [], [], !0);
  const ol = Bn(null);
  var Gg = $a('<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M44.584 21H42.834V14C42.834 6.279 36.555 0 28.834 0C21.113 0 14.834 6.279 14.834 14V21H13.084C10.1907 21 7.83398 23.3543 7.83398 26.25V50.75C7.83398 53.6457 10.1907 56 13.084 56H44.584C47.4773 56 49.834 53.6457 49.834 50.75V26.25C49.834 23.3543 47.4773 21 44.584 21ZM19.5007 14C19.5007 8.85267 23.6867 4.66667 28.834 4.66667C33.9813 4.66667 38.1673 8.85267 38.1673 14V21H19.5007V14ZM31.1673 39.018V44.3333C31.1673 45.6213 30.1243 46.6667 28.834 46.6667C27.5436 46.6667 26.5007 45.6213 26.5007 44.3333V39.018C25.1123 38.2083 24.1673 36.7197 24.1673 35C24.1673 32.4263 26.2603 30.3333 28.834 30.3333C31.4076 30.3333 33.5007 32.4263 33.5007 35C33.5007 36.7197 32.5557 38.2083 31.1673 39.018Z" fill="currentColor" transform="translate(21.5, 22)"></path></svg>');
  function ho(t) {
    p(t, Gg());
  }
  Ye(ho, {}, [], [], !0);
  var Og = A('<img alt="Locked" class="kaching-bundles__progressive-gifts__gift__image"/>'), Tg = A('<div class="kaching-bundles__progressive-gifts__gift__image-wrapper"><!></div> <div class="kaching-bundles__progressive-gifts__gift__title kaching-bundles__progressive-gifts__gift__title--locked"><!></div>', 1), Ng = A('<div class="kaching-bundles__progressive-gifts__gift__image-wrapper"><img class="kaching-bundles__progressive-gifts__gift__image"/></div>'), zg = A('<span class="kaching-bundles__progressive-gifts__gift__title"><!></span>'), Eg = A('<span class="kaching-bundles__progressive-gifts__gift__label__text"><!></span>'), Yg = A('<span class="kaching-bundles__progressive-gifts__gift__label__text kaching-bundles__progressive-gifts__gift__label__text--crossed-out"><!></span>'), Qg = A('<div class="kaching-bundles__progressive-gifts__gift__label"><!> <!></div>'), jg = A('<!> <div class="kaching-bundles__progressive-gifts__gift__details"><div class="kaching-bundles__progressive-gifts__gift__details__content"><!> <!></div> <!></div>', 1), Rg = A('<div><div class="kaching-bundles__progressive-gifts__gift__content"><!></div></div>');
  function bo(t, r) {
    $e(r, !0);
    const n = () => De(g, "$translate", s), a = () => De(v, "$getMediaImageUrl", s), [s, u] = Bt(), o = k(r, "progressiveGifts", 7), i = k(r, "gift", 7), l = k(r, "product", 7), d = k(r, "selectedDealBarIndex", 7), c = k(r, "onChange", 7), g = Gt(), b = yr(), v = Dr(), w = kr(), h = f(() => i().differentVariantsEnabled), y = f(() => {
      var R;
      return l() ? i().variantGIDs ? i().variantGIDs.map(Nt) : (R = l()) == null ? void 0 : R.variants.map((x) => x.id) : null;
    }), I = f(() => {
      if (l()) return { ...l(), variants: l().variants.filter((R) => R.availableForSale && (!e(y) || e(y).includes(R.id))) };
    });
    let D = qe(rt([]));
    const C = f(() => (function(R, x, q) {
      return R.length > 0 ? R : x != null && x.availableForSale && x.variants.length > 0 ? Array.from({ length: q }, () => x.variants[0].id) : [];
    })(e(D), e(I), i().quantity)), V = f(() => l() && e(C).length > 0 ? e(C).map((R) => l().variants.find((x) => x.id === R)).filter((R) => R !== void 0) : []), z = f(() => {
      var R;
      return qr({ priceFormatter: De(b, "$formatPrice", s), product: l(), totalFullPrice: ((R = e(V)) == null ? void 0 : R.reduce((x, q) => {
        var F;
        return x + ((F = q == null ? void 0 : q.price) != null ? F : 0);
      }, 0)) || 0, totalDiscountedPrice: 0, quantity: i().quantity });
    }), L = f(() => e(z)(n()(i().title))), ue = f(() => e(z)(n()(i().lockedTitle))), te = f(() => e(z)(n()(i().label))), j = f(() => e(z)(n()(i().labelCrossedOut))), N = f(() => d() === null || i().unlockAtBar > d() + 1), de = f(() => {
      var R, x, q;
      return i().giftType === "shipping" ? "data:image/png;base64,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" : ((x = (R = e(V)) == null ? void 0 : R[0]) == null ? void 0 : x.image) || ((q = l()) == null ? void 0 : q.image);
    }), fe = f(() => i().mediaImageGID ? a()(i().mediaImageGID) : e(de)), Z = f(() => !o().inheritStyle && o().style && a()(o().style.lockedMediaImageGID));
    Xe(() => {
      if (l() && e(V) && !e(N)) {
        const R = Object.values(e(V).reduce((x, q) => (x[q.id] ? x[q.id].quantity += 1 : x[q.id] = { variant: q, quantity: 1 }, x), {}));
        Ot(() => c()({ product: l(), variants: R }));
      } else Ot(() => c()(void 0));
    }), nn(() => {
      i().productGID;
    });
    const ee = f(() => {
      var R;
      return i().giftType === "product" && !((R = l()) != null && R.availableForSale);
    });
    var ce = { get progressiveGifts() {
      return o();
    }, set progressiveGifts(R) {
      o(R), m();
    }, get gift() {
      return i();
    }, set gift(R) {
      i(R), m();
    }, get product() {
      return l();
    }, set product(R) {
      l(R), m();
    }, get selectedDealBarIndex() {
      return d();
    }, set selectedDealBarIndex(R) {
      d(R), m();
    }, get onChange() {
      return c();
    }, set onChange(R) {
      c(R), m();
    } }, le = Be(), X = se(le), _ = (R) => {
      var x = Be(), q = se(x), F = (T) => {
        var K = Rg();
        let Y;
        var Q = S(K), oe = S(Q), ie = ($) => {
          var G = Tg(), ve = se(G), J = S(ve), ke = (ye) => {
            var Ae = Og();
            we(() => Ie(Ae, "src", e(Z))), p(ye, Ae);
          }, Se = (ye) => {
            ho(ye);
          };
          M(J, (ye) => {
            e(Z) ? ye(ke) : ye(Se, !1);
          }), P(ve);
          var ae = W(ve, 2);
          _e(S(ae), () => e(ue)), P(ae), p($, G);
        }, pe = ($) => {
          var G = jg(), ve = se(G), J = (re) => {
            var Ve = Ng(), We = S(Ve);
            P(Ve), we(() => {
              var Pe, Fe;
              Ie(We, "src", e(fe)), Ie(We, "alt", (Fe = (Pe = l()) == null ? void 0 : Pe.title) != null ? Fe : "");
            }), p(re, Ve);
          };
          M(ve, (re) => {
            e(fe) && re(J);
          });
          var ke = W(ve, 2), Se = S(ke), ae = S(Se), ye = (re) => {
            var Ve = zg();
            _e(S(Ve), () => e(L)), P(Ve), p(re, Ve);
          };
          M(ae, (re) => {
            e(L) && re(ye);
          });
          var Ae = W(ae, 2), Ee = (re) => {
            var Ve = Qg(), We = S(Ve), Pe = (Oe) => {
              var Ke = Eg();
              _e(S(Ke), () => e(te)), P(Ke), p(Oe, Ke);
            };
            M(We, (Oe) => {
              e(te) && Oe(Pe);
            });
            var Fe = W(We, 2), ze = (Oe) => {
              var Ke = Yg();
              _e(S(Ke), () => e(j)), P(Ke), p(Oe, Ke);
            };
            M(Fe, (Oe) => {
              e(j) && Oe(ze);
            }), P(Ve), p(re, Ve);
          };
          M(Ae, (re) => {
            !e(te) && !e(j) || e(N) && !o().showLockedGiftLabels || re(Ee);
          }), P(Se);
          var _t = W(Se, 2), et = (re) => {
            var Ve = Be();
            jt(se(Ve), 17, () => ({ length: e(h) ? i().quantity : 1 }), ha, (We, Pe, Fe) => {
              var ze = Be(), Oe = se(ze), Ke = (He) => {
                {
                  let Ge = f(() => e(h) ? Fe + 1 : void 0);
                  _r(He, { get product() {
                    return e(I);
                  }, get selectedVariantId() {
                    return e(C)[Fe];
                  }, get number() {
                    return e(Ge);
                  }, forceDropdown: !0, hideUnavailable: !0, onChange: (tt) => (function(ft, Le) {
                    e(h) ? U(D, [...e(C).slice(0, Le), ft, ...e(C).slice(Le + 1)], !0) : U(D, Array.from({ length: i().quantity }, () => ft), !0);
                  })(tt, Fe) });
                }
              };
              M(Oe, (He) => {
                e(C)[Fe] !== void 0 && He(Ke);
              }), p(We, ze);
            }), p(re, Ve);
          };
          M(_t, (re) => {
            !e(N) && e(I) && e(I).variants.length > 1 && e(C).length > 0 && re(et);
          }), P(ke), p($, G);
        };
        M(oe, ($) => {
          e(N) ? $(ie) : $(pe, !1);
        }), P(Q), P(K), we(($) => Y = Wt(K, 1, "kaching-bundles__progressive-gifts__gift", null, Y, $), [() => ({ "kaching-bundles__progressive-gifts__gift--locked": e(N), "kaching-bundles__progressive-gifts__gift--out-of-stock": De(w, "$config", s).preview && e(ee) })]), p(T, K);
      };
      M(q, (T) => {
        var K;
        (l() && ((K = e(V)) != null && K.length) || i().giftType === "shipping") && T(F);
      }), p(R, x);
    };
    M(X, (R) => {
      e(N) && o().hideLockedGifts || R(_);
    }), p(t, le);
    var E = Ze(ce);
    return u(), E;
  }
  Ye(bo, { progressiveGifts: {}, gift: {}, product: {}, selectedDealBarIndex: {}, onChange: {} }, [], [], !0);
  var Ug = A('<span class="kaching-bundles__progressive-gifts__title"><!></span>'), $g = A('<span class="kaching-bundles__progressive-gifts__subtitle"><!></span>'), Zg = A('<div class="kaching-bundles__progressive-gifts"><div class="kaching-bundles__progressive-gifts__header"><!> <!></div> <div></div></div>');
  function mo(t, r) {
    $e(r, !0);
    const n = () => De(c, "$translate", a), [a, s] = Bt(), u = k(r, "progressiveGifts", 7), o = k(r, "dealBlock", 7), i = k(r, "otherProducts", 7), l = k(r, "selectedDealBarIndex", 7), d = k(r, "onChange", 7), c = Gt(), g = kr();
    let b = qe(rt({}));
    const v = f(() => ((j) => {
      const { progressiveGifts: N, colors: de, fonts: fe } = j, Z = (N == null ? void 0 : N.inheritStyle) || !(N != null && N.style);
      return cr({ "kaching-bundles-progressive-gifts-title-color": Te(N.titleColor), "kaching-bundles-progressive-gifts-title-alignment": N.titleAlignment, "kaching-bundles-progressive-gifts-title-size": N.titleSize + "px", "kaching-bundles-progressive-gifts-title-weight": br(N.titleStyle), "kaching-bundles-progressive-gifts-title-style": mr(N.titleStyle), "kaching-bundles-progressive-gifts-subtitle-color": Te(N.subtitleColor), "kaching-bundles-progressive-gifts-subtitle-alignment": N.subtitleAlignment, "kaching-bundles-progressive-gifts-subtitle-size": N.subtitleSize + "px", "kaching-bundles-progressive-gifts-subtitle-weight": br(N.subtitleStyle), "kaching-bundles-progressive-gifts-subtitle-style": mr(N.subtitleStyle), "kaching-bundles-progressive-gifts-image-size": Z ? void 0 : N.style.imageSize + "px", "kaching-bundles-progressive-gifts-border-radius": (Z ? j.cornerRadius : N.style.cornerRadius) + "px", "kaching-bundles-progressive-gifts-label-background-color": Te(Z ? de.progressiveGiftsLabelBackground || de.labelBackground : N.style.labelBackgroundColor), "kaching-bundles-progressive-gifts-label-text-color": Te(Z ? de.label : N.style.labelTextColor), "kaching-bundles-progressive-gifts-label-text-size": (Z ? fe.label.size : N.style.labelTextSize) + "px", "kaching-bundles-progressive-gifts-background-color": Te(Z ? de.selectedBackground : N.style.backgroundColor), "kaching-bundles-progressive-gifts-border-color": Te(Z ? de.border : N.style.borderColor), "kaching-bundles-progressive-gifts-text-color": Te(Z ? de.title : N.style.textColor), "kaching-bundles-progressive-gifts-text-size": Z ? void 0 : N.style.textSize + "px", "kaching-bundles-progressive-gifts-locked-background-color": Te(Z ? de.background : N.style.lockedBackgroundColor), "kaching-bundles-progressive-gifts-locked-border-color": Te(Z ? { ...de.border, alpha: 0.3 * de.border.alpha } : N.style.lockedBorderColor), "kaching-bundles-progressive-gifts-locked-text-color": Z ? void 0 : Te(N.style.lockedTextColor), "kaching-bundles-progressive-gifts-locked-text-size": Z ? void 0 : N.style.lockedTextSize + "px", "kaching-bundles-progressive-gifts-locked-icon-color": Z ? void 0 : Te(N.style.lockedIconColor) });
    })(o())), w = f(() => u().gifts.flatMap((j) => {
      const N = j.giftType === "product" && j.productGID ? i().find((fe) => fe.id === Nt(j.productGID)) : void 0;
      if (!De(g, "$config", a).preview && j.giftType === "product" && !(N != null && N.availableForSale)) return [];
      const de = N && _a(N);
      return { gift: j, product: de };
    }));
    var h = { get progressiveGifts() {
      return u();
    }, set progressiveGifts(j) {
      u(j), m();
    }, get dealBlock() {
      return o();
    }, set dealBlock(j) {
      o(j), m();
    }, get otherProducts() {
      return i();
    }, set otherProducts(j) {
      i(j), m();
    }, get selectedDealBarIndex() {
      return l();
    }, set selectedDealBarIndex(j) {
      l(j), m();
    }, get onChange() {
      return d();
    }, set onChange(j) {
      d(j), m();
    } }, y = Zg(), I = S(y), D = S(I), C = (j) => {
      var N = Ug();
      _e(S(N), () => n()(u().title)), P(N), p(j, N);
    };
    M(D, (j) => {
      u().title && j(C);
    });
    var V = W(D, 2), z = (j) => {
      var N = $g();
      _e(S(N), () => n()(u().subtitle)), P(N), p(j, N);
    };
    M(V, (j) => {
      u().subtitle && j(z);
    }), P(I);
    var L = W(I, 2);
    let ue;
    jt(L, 21, () => e(w), ({ gift: j, product: N }) => j.id, (j, N) => {
      let de = () => e(N).gift;
      bo(j, { get progressiveGifts() {
        return u();
      }, get gift() {
        return de();
      }, get product() {
        return e(N).product;
      }, get selectedDealBarIndex() {
        return l();
      }, onChange: (fe) => (function(Z, ee) {
        ee ? e(b)[Z] = ee : delete e(b)[Z];
        const ce = Object.entries(e(b)).map(([le, X]) => ({ id: le, variants: X.variants, product: X.product }));
        d()(ce);
      })(de().id, fe) });
    }), P(L), P(y), we((j) => {
      Rt(y, e(v)), ue = Wt(L, 1, "kaching-bundles__progressive-gifts__gifts", null, ue, j);
    }, [() => ({ "kaching-bundles__progressive-gifts__gifts--vertical": u().layout === "vertical" })]), p(t, y);
    var te = Ze(h);
    return s(), te;
  }
  Ye(mo, { progressiveGifts: {}, dealBlock: {}, otherProducts: {}, selectedDealBarIndex: {}, onChange: {} }, [], [], !0);
  var Kg = A('<span class="kaching-bundles__bar-title"><!></span>'), Xg = A('<div class="kaching-bundles__bar-subtitle"><!></div>'), Hg = A('<div class="kaching-bundles__bar-price"><!></div>'), Jg = A('<div class="kaching-bundles__bar-full-price"><!></div>'), ev = A('<!> <img class="kaching-bundles__checkbox-upsells__image"/> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!></div> <!></div></div> <div class="kaching-bundles__bar-pricing"><!> <!></div>', 1), tv = A('<div class="kaching-bundles__bar-variants"><!> <!></div>'), rv = A('<div><div class="kaching-bundles__bar-container"><div class="kaching-bundles__bar-wrapper"><!> <!></div></div></div>');
  function ko(t, r) {
    $e(r, !0);
    const n = () => De(w, "$config", u), a = () => De(b, "$formatPrice", u), s = () => De(le, "$translate", u), [u, o] = Bt(), i = k(r, "checkboxUpsell", 7), l = k(r, "product", 7), d = k(r, "dealBlock", 7), c = k(r, "sellingPlan", 7), g = k(r, "onChange", 7), b = yr(), v = Dr(), w = kr();
    let h = qe(!1), y = qe(rt({}));
    const I = f(() => {
      var G;
      return (G = i().preselected) != null && G;
    });
    Xe(() => {
      U(h, e(I), !0);
    });
    const D = f(() => {
      var G, ve;
      return (ve = (G = De(ol, "$selectedDealBarStore", u)) == null ? void 0 : G.quantity) != null ? ve : 1;
    }), C = f(() => i().matchQuantityWithDealBar ? e(D) : 1), V = f(() => !!i().variantGIDs), z = f(() => {
      var G, ve;
      return e(V) && l() ? l().variants.filter((J) => i().variantGIDs.some((ke) => Nt(ke) === J.id)) : (ve = (G = l()) == null ? void 0 : G.variants) != null ? ve : [];
    }), L = f(() => i().matchQuantityWithDealBar && e(C) > 1 && e(z).length > 1), ue = f(() => (function(G, ve) {
      if (G.variantGIDs)
        return G.variantGIDs.length === 0 ? void 0 : Nt(G.variantGIDs[0]);
      if (ve != null && ve.availableForSale && ve.variants.length > 0) return ve.variants[0].id;
    })(i(), l())), te = f(() => {
      if (e(ue) === void 0) return [];
      const G = [];
      for (let ve = 0; ve < e(C); ve++) {
        const J = e(y)[ve];
        J !== void 0 ? G.push(J) : G.push(e(ue));
      }
      return G;
    }), j = f(() => (function(G, ve) {
      if (!ve) return [];
      const J = {};
      for (const ke of G) {
        const Se = J[ke];
        if (Se) {
          Se.quantity += 1;
          continue;
        }
        const ae = ve.variants.find((ye) => ye.id === ke);
        ae && (J[ke] = { variant: ae, quantity: 1 });
      }
      return Object.values(J);
    })(e(te), l())), N = f(() => {
      var G;
      return (G = e(j)[0]) == null ? void 0 : G.variant;
    }), de = f(() => {
      var G;
      return l() && e(N) && dr(l(), e(N), (G = c()) == null ? void 0 : G.id);
    }), fe = f(() => d().priceRounding ? { perItem: d().showPricesPerItem, precision: d().priceRoundingPrecision, v2: n().featureFlags.price_rounding_v2 || !1 } : void 0);
    let Z = f(() => $n({ discountType: i().discountType, discountValue: i().discountValue, discountQuantity: 1, variantQuantities: e(j), currencyRate: n().currencyRate, priceRounding: e(fe), sellingPlan: e(de) })), ee = f(() => e(j).reduce((G, { variant: ve, quantity: J }) => G + Math.max(ve.price, ve.compareAtPrice || 0) * J, 0));
    const ce = f(() => qr({ priceFormatter: a(), product: l(), totalFullPrice: e(ee), totalDiscountedPrice: e(Z), quantity: e(C), legacySavedPercentage: n().featureFlags.legacy_saved_percentage || !1 })), le = Gt();
    let X = f(() => e(ce)(s()(i().title))), _ = f(() => e(ce)(s()(i().subtitle))), E = f(() => e(ee) && e(ee) > e(Z));
    const R = f(() => De(v, "$getMediaImageUrl", u)(i().mediaImageGID));
    function x(G) {
      G.stopPropagation(), U(h, !e(h));
    }
    function q(G, ve) {
      U(y, { ...e(y), [G]: ve }, !0);
    }
    Xe(() => {
      l() && e(j).length > 0 && e(h) ? Ot(() => g()({ product: l(), variants: e(j) })) : Ot(() => g()(void 0));
    });
    var F = { get checkboxUpsell() {
      return i();
    }, set checkboxUpsell(G) {
      i(G), m();
    }, get product() {
      return l();
    }, set product(G) {
      l(G), m();
    }, get dealBlock() {
      return d();
    }, set dealBlock(G) {
      d(G), m();
    }, get sellingPlan() {
      return c();
    }, set sellingPlan(G) {
      c(G), m();
    }, get onChange() {
      return g();
    }, set onChange(G) {
      g(G), m();
    } }, T = rv();
    let K;
    var Y = S(T), Q = S(Y), oe = S(Q);
    Mt(oe, { element: "div", class: "kaching-bundles__bar-main", onclick: function() {
      e(h) || U(h, !0);
    }, children: (G, ve) => {
      var J = ev(), ke = se(J);
      {
        let Pe = f(() => ["kaching-bundles__checkbox-upsells__checkbox", e(h) && "kaching-bundles__checkbox-upsells__checkbox--selected"]);
        Mt(ke, { element: "span", get class() {
          return e(Pe);
        }, onclick: x, children: (Fe, ze) => {
          var Oe = Be(), Ke = se(Oe), He = (Ge) => {
            ll(Ge);
          };
          M(Ke, (Ge) => {
            e(h) && Ge(He);
          }), p(Fe, Oe);
        }, $$slots: { default: !0 } });
      }
      var Se = W(ke, 2), ae = W(Se, 2), ye = S(ae), Ae = S(ye);
      Me(S(Ae), () => e(X), (Pe) => {
        var Fe = Kg();
        _e(S(Fe), () => e(X)), P(Fe), p(Pe, Fe);
      }), P(Ae);
      var Ee = W(Ae, 2), _t = (Pe) => {
        var Fe = Be();
        Me(se(Fe), () => e(_), (ze) => {
          var Oe = Xg();
          _e(S(Oe), () => e(_)), P(Oe), p(ze, Oe);
        }), p(Pe, Fe);
      };
      M(Ee, (Pe) => {
        e(_) && Pe(_t);
      }), P(ye), P(ae);
      var et = W(ae, 2), re = S(et);
      Me(re, () => e(Z), (Pe) => {
        var Fe = Hg();
        _e(S(Fe), () => a()(e(Z))), P(Fe), p(Pe, Fe);
      });
      var Ve = W(re, 2), We = (Pe) => {
        var Fe = Be();
        Me(se(Fe), () => e(ee), (ze) => {
          var Oe = Jg();
          _e(S(Oe), () => a()(e(ee))), P(Oe), p(ze, Oe);
        }), p(Pe, Fe);
      };
      M(Ve, (Pe) => {
        e(E) && Pe(We);
      }), P(et), we(() => {
        var Pe, Fe, ze;
        Ie(Se, "src", e(R) || ((Pe = e(N)) == null ? void 0 : Pe.image) || ((Fe = l()) == null ? void 0 : Fe.image)), Ie(Se, "alt", (ze = l()) == null ? void 0 : ze.title);
      }), p(G, J);
    }, $$slots: { default: !0 } });
    var ie = W(oe, 2), pe = (G) => {
      var ve = tv(), J = S(ve);
      {
        let ye = f(() => ({ ...l(), variants: e(z) }));
        In(J, { get product() {
          return e(ye);
        } });
      }
      var ke = W(J, 2), Se = (ye) => {
        var Ae = Be();
        jt(se(Ae), 17, () => ({ length: e(C) }), ha, (Ee, _t, et) => {
          {
            let re = f(() => ({ ...l(), variants: e(z) })), Ve = f(() => e(C) > 1 ? et + 1 : void 0);
            _r(Ee, { get product() {
              return e(re);
            }, get selectedVariantId() {
              return e(te)[et];
            }, get number() {
              return e(Ve);
            }, onChange: (We) => q(et, We), hideUnavailable: !0 });
          }
        }), p(ye, Ae);
      }, ae = (ye) => {
        {
          let Ae = f(() => ({ ...l(), variants: e(z) }));
          _r(ye, { get product() {
            return e(Ae);
          }, get selectedVariantId() {
            return e(te)[0];
          }, onChange: (Ee) => q(0, Ee), hideUnavailable: !0 });
        }
      };
      M(ke, (ye) => {
        e(L) ? ye(Se) : ye(ae, !1);
      }), P(ve), p(G, ve);
    };
    M(ie, (G) => {
      e(h) && e(z).length > 1 && e(te).length > 0 && G(pe);
    }), P(Q), P(Y), P(T), we((G) => K = Wt(T, 1, "kaching-bundles__checkbox-upsells__upsell kaching-bundles__bar", null, K, G), [() => {
      var G;
      return { "kaching-bundles__bar--selected": e(h), "kaching-bundles__bar--disabled": n().preview && !((G = l()) != null && G.availableForSale) };
    }]), p(t, T);
    var $ = Ze(F);
    return o(), $;
  }
  Ye(ko, { checkboxUpsell: {}, product: {}, dealBlock: {}, sellingPlan: {}, onChange: {} }, [], [], !0);
  var nv = A('<div class="kaching-bundles__checkbox-upsells"><div class="kaching-bundles__checkbox-upsells__upsells"></div></div>');
  function _o(t, r) {
    $e(r, !0);
    const [n, a] = Bt(), s = k(r, "checkboxUpsells", 7), u = k(r, "dealBlock", 7), o = k(r, "otherProducts", 7), i = k(r, "sellingPlan", 7), l = k(r, "onChange", 7), d = kr();
    let c = qe(rt({}));
    const g = f(() => s().upsells.flatMap((y) => {
      const I = y.productGID ? o().find((C) => C.id === Nt(y.productGID)) : void 0;
      if (!De(d, "$config", n).preview && !(I != null && I.availableForSale)) return [];
      const D = I && _a(I);
      return { upsell: y, product: D };
    }));
    var b = { get checkboxUpsells() {
      return s();
    }, set checkboxUpsells(y) {
      s(y), m();
    }, get dealBlock() {
      return u();
    }, set dealBlock(y) {
      u(y), m();
    }, get otherProducts() {
      return o();
    }, set otherProducts(y) {
      o(y), m();
    }, get sellingPlan() {
      return i();
    }, set sellingPlan(y) {
      i(y), m();
    }, get onChange() {
      return l();
    }, set onChange(y) {
      l(y), m();
    } }, v = nv(), w = S(v);
    jt(w, 21, () => e(g), ({ upsell: y, product: I }) => y.id, (y, I) => {
      let D = () => e(I).upsell;
      ko(y, { get checkboxUpsell() {
        return D();
      }, get product() {
        return e(I).product;
      }, get dealBlock() {
        return u();
      }, get sellingPlan() {
        return i();
      }, onChange: (C) => (function(V, z) {
        z ? e(c)[V] = z : delete e(c)[V];
        const L = Object.entries(e(c)).flatMap(([ue, te]) => te.variants.map(({ variant: j, quantity: N }) => ({ id: ue, variant: j, product: te.product, quantity: N })));
        l()(L);
      })(D().id, C) });
    }), P(w), P(v), p(t, v);
    var h = Ze(b);
    return a(), h;
  }
  Ye(_o, { checkboxUpsells: {}, dealBlock: {}, otherProducts: {}, sellingPlan: {}, onChange: {} }, [], [], !0);
  var av = A('<div class="kaching-bundles__timer"><div class="kaching-bundles__timer-title"><!></div></div>');
  function yo(t, r) {
    $e(r, !0);
    const [n, a] = Bt(), s = k(r, "timer", 7), u = Gt(), o = f(() => ((z) => {
      const { textColor: L, backgroundColor: ue, titleAlignment: te, titleStyle: j, titleSize: N } = z;
      return cr({ "kaching-bundles-timer-background-color": Te(ue), "kaching-bundles-timer-text-color": Te(L), "kaching-bundles-timer-title-alignment": te, "kaching-bundles-timer-title-font-weight": j ? br(j) : null, "kaching-bundles-timer-title-font-style": j ? mr(j) : null, "kaching-bundles-timer-title-size": N ? N + "px" : null });
    })(s()));
    function i() {
      const z = new ti(), L = new ti(z);
      return L.setHours(24, 0, 0, 0), Math.floor((L.getTime() - z.getTime()) / 1e3);
    }
    function l() {
      if (!s().endTimestamp) return 0;
      const z = new ti();
      return Math.max(0, Math.floor((s().endTimestamp - z.getTime()) / 1e3));
    }
    function d() {
      return s().type === "midnight" ? i() : s().type === "custom" ? l() : 60 * s().minutes;
    }
    let c = qe(rt(d())), g = f(() => s().type !== "custom" || e(c) > 0);
    Xe(() => {
      U(c, d(), !0);
    }), Xe(() => {
      const z = window.setInterval(() => {
        s().type === "midnight" ? U(c, i(), !0) : s().type === "custom" ? U(c, l(), !0) : U(c, e(c) <= 1 ? d() : e(c) - 1, !0);
      }, 1e3);
      return () => window.clearInterval(z);
    });
    const b = f(() => De(u, "$translate", n)(s().title)), v = f(() => (function(z) {
      const L = Math.floor(z / 86400), ue = Math.floor(z % 86400 / 3600), te = Math.floor(z % 3600 / 60), j = z % 60, N = (de) => de.toString().padStart(2, "0");
      return s().type === "custom" && L > 0 ? `${Intl.NumberFormat(navigator.language, { style: "unit", unit: "day", unitDisplay: "narrow" }).format(L)} ${N(ue)}:${N(te)}:${N(j)}` : ue > 0 ? `${N(ue)}:${N(te)}:${N(j)}` : `${N(te)}:${N(j)}`;
    })(e(c))), w = f(() => e(b).replace(/\{\{\s*\w+\s*\}\}/g, '<span class="kaching-bundles__timer-value" translate="no"></span>'));
    let h = qe(void 0);
    Xe(() => {
      !e(h) || !e(w) || e(h).querySelectorAll(".kaching-bundles__timer-value").forEach((z) => {
        z.textContent = ` ${e(v)} `;
      });
    });
    var y = { get timer() {
      return s();
    }, set timer(z) {
      s(z), m();
    } }, I = Be(), D = se(I), C = (z) => {
      var L = av(), ue = S(L);
      _e(S(ue), () => e(w)), P(ue), (function(te = {}, j, N) {
        Ya(() => {
          var de, fe;
          return Qa(() => {
            de = fe, fe = [], Ot(() => {
              te !== N(...fe) && (j(te, ...fe), de && Ss(N(...de), te) && j(null, ...de));
            });
          }), () => {
            _n(() => {
              fe && Ss(N(...fe), te) && j(null, ...fe);
            });
          };
        });
      })(ue, (te) => U(h, te), () => e(h)), P(L), we(() => Rt(L, e(o))), p(z, L);
    };
    M(D, (z) => {
      e(g) && z(C);
    }), p(t, I);
    var V = Ze(y);
    return a(), V;
  }
  function Po(t, r) {
    $e(r, !0);
    const n = k(r, "dealBlockId", 7), a = k(r, "shopCustomStyles", 7), s = k(r, "customStyles", 7), u = f(() => {
      const c = [a(), s()].filter((g) => g == null ? void 0 : g.trim()).join(`
`);
      return c ? `
      <style id="kaching-bundles-custom-styles-${n()}">
        kaching-bundles-block[deal-block-id="${n()}"] {
          ${c}
        }
      </style>
    ` : "";
    });
    var o = { get dealBlockId() {
      return n();
    }, set dealBlockId(c) {
      n(c), m();
    }, get shopCustomStyles() {
      return a();
    }, set shopCustomStyles(c) {
      a(c), m();
    }, get customStyles() {
      return s();
    }, set customStyles(c) {
      s(c), m();
    } }, i = Be(), l = se(i), d = (c) => {
      var g = Be();
      _e(se(g), () => e(u)), p(c, g);
    };
    return M(l, (c) => {
      e(u) && c(d);
    }), p(t, i), Ze(o);
  }
  Ye(yo, { timer: {} }, [], [], !0), Ye(Po, { dealBlockId: {}, shopCustomStyles: {}, customStyles: {} }, [], [], !0);
  function lv(t, r = 4) {
    const n = (function(a) {
      let s = 2166136261;
      for (let u = 0; u < a.length; u++) s ^= a.charCodeAt(u), s = Math.imul(s, 16777619) >>> 0;
      return s >>> 0;
    })(t);
    return (function(a, s) {
      let u = "";
      for (let o = 0; o < s; o++) u = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"[a % 62] + u, a = Math.floor(a / 62);
      return u;
    })(n, r);
  }
  function iv(t) {
    var r, n, a;
    const { dealBlock: s, product: u, selectedDealBarId: o, selectedVariantQuantities: i, selectedBundleProducts: l, selectedCollectionBreaksProducts: d, selectedFreeGifts: c, selectedProgressiveGifts: g, selectedCheckboxUpsells: b, selectedUpsells: v, selectedSellingPlan: w, subscriptionDealBarSellingPlan: h } = t, y = (function(x) {
      const { product: q, selectedVariantQuantities: F, selectedBundleProducts: T, selectedCollectionBreaksProducts: K, selectedFreeGifts: Y, selectedProgressiveGifts: Q, selectedCheckboxUpsells: oe, selectedUpsells: ie, selectedSellingPlan: pe, subscriptionDealBarSellingPlan: $, selectedDealBarId: G } = x, ve = T.length > 0 || K.length > 0 || Y.length > 0 || Q.length > 0 || ie.length > 0, J = JSON.stringify([ve ? F.map(({ variant: ke, quantity: Se }) => ({ variantId: ke.id, quantity: Se })) : q.id, T.map(({ id: ke, variant: Se, quantity: ae }) => ({ id: ke, variantId: Se.id, quantity: ae })), K.map(({ variant: ke, quantity: Se }) => ({ variantId: ke.id, quantity: Se })), Y.map(({ id: ke, variant: Se, quantity: ae }) => ({ id: ke, variantId: Se.id, quantity: ae })), Q.map(({ id: ke, variants: Se }) => Se.map((ae) => ({ id: ke, variantId: ae.variant.id, quantity: ae.quantity })).flat()).flat(), oe.map(({ id: ke, variant: Se }) => ({ id: ke, variantId: Se.id })), ie.map(({ id: ke, variant: Se, quantity: ae }) => ({ id: ke, variantId: Se.id, quantity: ae })), pe == null ? void 0 : pe.id, $ == null ? void 0 : $.id, G]);
      return lv(J);
    })(t), I = s.dealBars.find((x) => x.id === o);
    let D = !1;
    I && (!I.dealBarType || I.dealBarType === "quantity-break" || I.dealBarType === "bxgy") && s.dealBars.filter((x) => !x.dealBarType || x.dealBarType === "quantity-break" || x.dealBarType === "bxgy").filter((x) => wo(x) === wo(I) && x.id !== o).length > 0 && (D = !0);
    let C = (w == null ? void 0 : w.id) || void 0;
    (I == null ? void 0 : I.dealBarType) === "subscription" && (C = h == null ? void 0 : h.id);
    const V = (I == null ? void 0 : I.dealBarType) === "bxgy", z = i.some(({ variant: x }) => x.sellingPlans.length > 0), L = V && z, ue = s.dealBars.some((x) => (x.freeGifts || []).filter((q) => q.productGID).length > 0), te = !(!s.progressiveGiftsEnabled || !s.progressiveGifts) && s.progressiveGifts.gifts.some((x) => x.giftType === "product"), j = s.dealBars.some((x) => (x.upsells || []).length > 0), N = s.nanoId || s.id, de = s.abTestVariantNumber ? Vs(s.abTestVariantNumber) : void 0, fe = (I == null ? void 0 : I.dealBarType) === "subscription" || (I == null ? void 0 : I.dealBarType) === "sku" || D || L || l.length > 0, Z = { deal: N, main: !0 };
    s.marketId && (Z.market = s.marketId), fe ? (Z.id = y, Z.bar = o) : (V || c.length > 0 || g.length > 0 || b.length > 0 || v.length > 0 || d.length > 0 || ue || te || j) && (Z.id = y), de && (Z.ab = de);
    const ee = { id: y, deal: N, bar: o };
    de && (ee.ab = de);
    const ce = [];
    let le = [];
    const X = [];
    if (L) {
      let x = I.getQuantity;
      const q = [...i].sort((F, T) => F.variant.price - T.variant.price);
      for (const { variant: F, quantity: T } of q) {
        const K = Math.min(x, T), Y = T - K;
        Y > 0 && le.push({ variant: F, quantity: Y }), K > 0 && X.push({ variant: F, quantity: K }), x -= K;
      }
    } else le = i;
    for (const { variant: x, quantity: q } of le) {
      const F = { ...Z }, T = dr(u, x, C);
      T != null && T.priceAdjustment && I && So(I) && (F.sellingPlan = { id: T.id, priceAdjustment: T.priceAdjustment });
      const K = { id: x.id, quantity: q, properties: { __kaching_bundles: JSON.stringify(F) } };
      T && (K.selling_plan = T.id), ce.push(K);
    }
    const _ = le.length > 0 ? le[0].variant.id : void 0;
    for (const { variant: x, quantity: q } of X) {
      const F = { ...ee, main: !0, bxgy: !0 }, T = { id: x.id, quantity: q, properties: { __kaching_bundles: JSON.stringify(F) } };
      Xn(T, _);
      const K = dr(u, x, C);
      K && (T.selling_plan = K.id), ce.push(T);
    }
    for (const x of l) {
      const q = { ...ee, bundleProduct: x.id }, F = dr(x.product, x.variant, C);
      F != null && F.priceAdjustment && (I == null ? void 0 : I.dealBarType) === "bundle" && ((r = I == null ? void 0 : I.bundleProducts.find((K) => K.id === x.id)) == null ? void 0 : r.discountType) === "specific" && (q.sellingPlan = { id: F.id, priceAdjustment: F.priceAdjustment });
      const T = { id: x.variant.id, quantity: x.quantity, properties: { __kaching_bundles: JSON.stringify(q) } };
      Xn(T, _), F && (T.selling_plan = F.id), ce.push(T);
    }
    for (const x of d) {
      const q = { id: y, deal: N, collectionBreaksProduct: !0 };
      fe && (q.bar = o), de && (q.ab = de);
      const F = dr(x.product, x.variant, C);
      F != null && F.priceAdjustment && I && So(I) && (q.sellingPlan = { id: F.id, priceAdjustment: F.priceAdjustment });
      const T = { id: x.variant.id, quantity: x.quantity, properties: { __kaching_bundles: JSON.stringify(q) } };
      F && (T.selling_plan = F.id), ce.push(T);
    }
    for (const x of c) {
      const q = { ...ee, gift: x.id };
      delete q.bar;
      const F = { id: x.variant.id, quantity: x.quantity, properties: { __kaching_bundles: JSON.stringify(q) } };
      Xn(F, _);
      const T = dr(x.product, x.variant, C);
      T && (F.selling_plan = T.id), ce.push(F);
    }
    for (const x of g) {
      const q = { ...ee, gift: x.id };
      delete q.bar;
      for (const F of x.variants) {
        const T = { id: F.variant.id, quantity: F.quantity, properties: { __kaching_bundles: JSON.stringify(q) } };
        Xn(T, _);
        const K = dr(x.product, F.variant, C);
        K && (T.selling_plan = K.id), ce.push(T);
      }
    }
    for (const x of b) {
      const q = { ...ee, checkboxUpsell: x.id };
      delete q.bar;
      const F = { id: x.variant.id, quantity: x.quantity, properties: { __kaching_bundles: JSON.stringify(q) } };
      Xn(F, _);
      const T = dr(x.product, x.variant, C);
      T && (F.selling_plan = T.id), ce.push(F);
    }
    for (const x of v) {
      const q = { ...ee, upsell: x.id };
      delete q.bar;
      const F = dr(x.product, x.variant, C);
      F != null && F.priceAdjustment && ((a = (n = I == null ? void 0 : I.upsells) == null ? void 0 : n.find((K) => K.id === x.id)) == null ? void 0 : a.discountType) === "specific" && (q.sellingPlan = { id: F.id, priceAdjustment: F.priceAdjustment });
      const T = { id: x.variant.id, quantity: x.quantity, properties: { __kaching_bundles: JSON.stringify(q) } };
      Xn(T, _), F && (T.selling_plan = F.id), ce.push(T);
    }
    const E = ce.filter((x) => !x.parent_id), R = ce.filter((x) => x.parent_id);
    return [...E.reverse(), ...R];
  }
  function Xn(t, r) {
    r && r !== t.id && (t.parent_id = r);
  }
  function wo(t) {
    switch (t.dealBarType) {
      case void 0:
      case "quantity-break":
        return Number(t.quantity);
      case "bxgy":
        return Number(t.buyQuantity) + Number(t.getQuantity);
      case "bundle":
        return t.bundleProducts[0].quantity;
      case "subscription":
      case "sku":
        return 1;
    }
  }
  function So(t) {
    switch (t.dealBarType) {
      case void 0:
      case "quantity-break":
        return t.discountType === "specific";
      case "bundle":
        return t.bundleProducts[0].discountType === "specific";
      case "bxgy":
      case "subscription":
      case "sku":
        return !1;
    }
  }
  function sv(t, r, n, a) {
    r()({ dealBarId: n().id, variantIds: e(a) ? [e(a)] : [], preselected: !1 });
  }
  var ov = A('<img class="kaching-bundles__bar-image" alt=""/>'), uv = A('<div class="kaching-bundles__bar-radio"></div>'), cv = A('<span class="kaching-bundles__bar-title"><!></span>'), dv = A('<span class="kaching-bundles__bar-label"><!></span>'), gv = A('<div class="kaching-bundles__bar-subtitle"><!></div>'), vv = A('<div class="kaching-bundles__bar-full-price"><!></div>'), fv = A('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <div class="kaching-bundles__bar-second-line"><!> <!></div></div> <div class="kaching-bundles__bar-pricing"><!> <!></div></div>', 1), pv = A('<div class="kaching-bundles__bar-variants"><!> <div class="kaching-bundles__bar-variant-selector-wrapper"><!> <!></div></div>'), hv = A('<div><input type="radio"/> <label><!> <div class="kaching-bundles__bar-wrapper"><!> <!></div> <!> <!></label> <!></div>');
  function Bo(t, r) {
    $e(r, !0);
    const n = () => De(I, "$formatPrice", s), a = () => De(y, "$translate", s), [s, u] = Bt();
    let o = k(r, "dealBlock", 7), i = k(r, "dealBar", 7), l = k(r, "otherProducts", 23, () => []), d = k(r, "complementaryProducts", 23, () => []), c = k(r, "componentId", 7), g = k(r, "selected", 7, !1), b = k(r, "sellingPlanId", 7, void 0), v = k(r, "onDealBarSelect", 7), w = k(r, "onDealBarDeselect", 7), h = k(r, "onVariantsChange", 7);
    const y = Gt(), I = yr(), D = Dr();
    let C = qe(rt([])), V = qe(rt([])), z = !1;
    const L = f(() => i().productGID ? l().find((re) => re.id === Nt(i().productGID)) : void 0);
    let ue = qe(void 0);
    const te = f(() => (function(re, Ve, We) {
      if (re !== void 0 && We && We.variants.some((Pe) => Pe.id === re))
        return re;
      if (Ve.variantGID) return Nt(Ve.variantGID);
      if (We && We.variants.length > 0) return We.variants[0].id;
    })(e(ue), i(), e(L))), j = f(() => e(te) && e(L) ? e(L).variants.find((re) => re.id === e(te)) : void 0), N = f(() => e(j) ? [{ variant: e(j), quantity: 1 }] : []), de = f(() => e(L) && e(j) ? dr(e(L), e(j), b()) : void 0), fe = f(() => e(j) ? An(e(j), e(de)) : 0), Z = f(() => e(j) ? (function(re, Ve) {
      return re.useProductCompareAtPrice && Ve.compareAtPrice ? Math.max(Ve.price, Ve.compareAtPrice) : Ve.price;
    })(o(), e(j)) : 0), ee = f(() => e(Z) > e(fe)), ce = f(() => qr({ priceFormatter: n(), product: e(L), dealBar: i(), totalFullPrice: e(Z), totalDiscountedPrice: e(fe), quantity: 1 })), le = f(() => e(ce)(a()(i().title))), X = f(() => e(ce)(a()(i().subtitle))), _ = f(() => e(ce)(a()(i().label))), E = f(() => e(ce)(a()(i().badgeText))), R = f(() => (i().badgeStyle === "most-popular" || i().badgeStyle === "simple" && e(E)) && o().blockLayout === "vertical"), x = f(() => `${i().id}_${c()}`), q = f(() => De(D, "$getMediaImageUrl", s)(i().mediaImageGID) || ya), F = f(() => e(L) && e(L).variants.length > 1 && !i().variantGID && g()), T = f(() => i().showAsSoldOutEnabled && i().showAsSoldOut ? il(i().showAsSoldOut) : "");
    function K(re) {
      U(ue, re, !0);
    }
    Xe(() => {
      !g() || !e(j) && e(L) || (e(C), e(V), e(te), e(de), Ot(() => {
        z || (z = !0, v()({ dealBarId: i().id, variantIds: e(te) ? [e(te)] : [], preselected: !0 })), (function() {
          const re = e(fe) + e(V).reduce((ze, Oe) => ze + Oe.discountedPrice, 0), Ve = e(Z) + e(V).reduce((ze, Oe) => ze + Oe.fullPrice, 0) + e(C).reduce((ze, Oe) => ze + Oe.fullPrice, 0), We = e(j) ? e(j).price : 0, Pe = e(j) ? e(j).sellingPlans.map((ze) => ({ sellingPlanId: ze.id, discountedPrice: ze.price })) : [], Fe = { discountedPrice: re, fullPrice: Ve, discountedPricePerItem: e(fe), fullPricePerItem: e(Z), discountedPriceWithoutSellingPlan: We, discountedPricesForSellingPlans: Pe };
          h()({ variants: e(N), freeGifts: e(C), upsells: e(V), pricing: Fe, product: e(L) });
        })();
      }));
    });
    var Y = { get dealBlock() {
      return o();
    }, set dealBlock(re) {
      o(re), m();
    }, get dealBar() {
      return i();
    }, set dealBar(re) {
      i(re), m();
    }, get otherProducts() {
      return l();
    }, set otherProducts(re = []) {
      l(re), m();
    }, get complementaryProducts() {
      return d();
    }, set complementaryProducts(re = []) {
      d(re), m();
    }, get componentId() {
      return c();
    }, set componentId(re) {
      c(re), m();
    }, get selected() {
      return g();
    }, set selected(re = !1) {
      g(re), m();
    }, get sellingPlanId() {
      return b();
    }, set sellingPlanId(re = void 0) {
      b(re), m();
    }, get onDealBarSelect() {
      return v();
    }, set onDealBarSelect(re) {
      v(re), m();
    }, get onDealBarDeselect() {
      return w();
    }, set onDealBarDeselect(re) {
      w(re), m();
    }, get onVariantsChange() {
      return h();
    }, set onVariantsChange(re) {
      h(re), m();
    } }, Q = hv();
    let oe;
    var ie = S(Q);
    Sn(ie), ie.__change = [sv, v, i, te];
    var pe = W(ie, 2);
    let $;
    var G = S(pe), ve = (re) => {
      {
        let Ve = f(() => e(E) || void 0);
        Zn(re, { get style() {
          return i().badgeStyle;
        }, get text() {
          return e(Ve);
        } });
      }
    };
    M(G, (re) => {
      e(R) && re(ve);
    });
    var J = W(G, 2), ke = S(J);
    Mt(ke, { element: "div", class: "kaching-bundles__bar-main", onclick: function(re) {
      g() && (re.preventDefault(), re.stopPropagation(), w()());
    }, children: (re, Ve) => {
      var We = fv(), Pe = se(We), Fe = (be) => {
        var me = ov();
        we(() => Ie(me, "src", e(q))), p(be, me);
      }, ze = (be) => {
        p(be, uv());
      };
      M(Pe, (be) => {
        i().mediaImageGID ? be(Fe) : be(ze, !1);
      });
      var Oe = W(Pe, 2), Ke = S(Oe), He = S(Ke), Ge = S(He);
      Me(Ge, () => e(le), (be) => {
        var me = cv();
        _e(S(me), () => e(le)), P(me), p(be, me);
      });
      var tt = W(Ge, 2), ft = (be) => {
        var me = Be();
        Me(se(me), () => e(_), (Ce) => {
          var xe = dv();
          _e(S(xe), () => e(_)), P(xe), p(Ce, xe);
        }), p(be, me);
      };
      M(tt, (be) => {
        e(_) && be(ft);
      }), P(He);
      var Le = W(He, 2), Qe = S(Le), dt = (be) => {
        var me = Be();
        Me(se(me), () => e(X), (Ce) => {
          var xe = gv();
          _e(S(xe), () => e(X)), P(xe), p(Ce, xe);
        }), p(be, me);
      };
      M(Qe, (be) => {
        e(X) && be(dt);
      });
      var gt = W(Qe, 2), nt = (be) => {
        on(be, { get lowStockAlert() {
          return o().lowStockAlert;
        }, get inventoryQuantity() {
          return e(j).inventoryQuantity;
        } });
      };
      M(gt, (be) => {
        !e(F) && o().lowStockAlertEnabled && o().lowStockAlert && e(j) && be(nt);
      }), P(Le), P(Ke);
      var ht = W(Ke, 2), B = S(ht);
      Me(B, () => e(fe), (be) => {
        Tr(be, { get amount() {
          return e(fe);
        }, get showPricesPerItem() {
          return o().showPricesPerItem;
        }, get unitLabel() {
          return o().unitLabel;
        } });
      });
      var ne = W(B, 2), he = (be) => {
        var me = Be();
        Me(se(me), () => e(Z), (Ce) => {
          var xe = vv();
          _e(S(xe), () => n()(e(Z))), P(xe), p(Ce, xe);
        }), p(be, me);
      };
      M(ne, (be) => {
        e(ee) && be(he);
      }), P(ht), P(Oe), p(re, We);
    }, $$slots: { default: !0 } });
    var Se = W(ke, 2), ae = (re) => {
      var Ve = pv(), We = S(Ve);
      In(We, { get product() {
        return e(L);
      } });
      var Pe = W(We, 2), Fe = S(Pe);
      {
        let Ke = f(() => e(te) || 0);
        _r(Fe, { get product() {
          return e(L);
        }, get selectedVariantId() {
          return e(Ke);
        }, onChange: K });
      }
      var ze = W(Fe, 2), Oe = (Ke) => {
        {
          let He = f(() => {
            var Ge, tt;
            return (tt = (Ge = e(j)) == null ? void 0 : Ge.inventoryQuantity) != null ? tt : null;
          });
          on(Ke, { get lowStockAlert() {
            return o().lowStockAlert;
          }, get inventoryQuantity() {
            return e(He);
          } });
        }
      };
      M(ze, (Ke) => {
        o().lowStockAlertEnabled && o().lowStockAlert && Ke(Oe);
      }), P(Pe), P(Ve), p(re, Ve);
    };
    M(Se, (re) => {
      e(F) && e(L) && re(ae);
    }), P(J);
    var ye = W(J, 2);
    {
      let re = f(() => i().upsells || []);
      Pa(ye, { get dealBlock() {
        return o();
      }, get upsells() {
        return e(re);
      }, get otherProducts() {
        return l();
      }, get complementaryProducts() {
        return d();
      }, get dealBarSelected() {
        return g();
      }, get sellingPlan() {
        return e(de);
      }, onChange: (Ve) => {
        U(V, Ve, !0);
      } });
    }
    var Ae = W(ye, 2);
    {
      let re = f(() => i().freeGifts || []);
      Kn(Ae, { get dealBlock() {
        return o();
      }, get freeGifts() {
        return e(re);
      }, get otherProducts() {
        return l();
      }, get dealBarSelected() {
        return g();
      }, get sellingPlan() {
        return e(de);
      }, onChange: (Ve) => {
        U(C, Ve, !0);
      } });
    }
    P(pe);
    var Ee = W(pe, 2), _t = (re) => {
      wa(re, { get showAsSoldOut() {
        return i().showAsSoldOut;
      }, get replaceLiquid() {
        return e(ce);
      } });
    };
    M(Ee, (re) => {
      i().showAsSoldOutEnabled && i().showAsSoldOut && re(_t);
    }), P(Q), we((re, Ve) => {
      var We;
      oe = Wt(Q, 1, "kaching-bundles__bar", null, oe, re), Ie(Q, "data-deal-bar-id", i().id), Rt(Q, e(T)), Ie(ie, "name", `kaching-bundles-deal-${(We = c()) != null ? We : ""}`), Rn(ie, i().id), Ie(ie, "id", e(x)), ka(ie, g()), ie.disabled = i().showAsSoldOutEnabled, Ie(pe, "for", e(x)), $ = Wt(pe, 1, "kaching-bundles__bar-container", null, $, Ve);
    }, [() => ({ "kaching-bundles__bar--selected": g() }), () => ({ "kaching-bundles__bar-container--most-popular": e(R), "kaching-bundles__bar-container--most-popular--simple": e(R) && i().badgeStyle === "simple", "kaching-bundles__bar-container--most-popular--fancy": e(R) && i().badgeStyle === "most-popular", "kaching-bundles__bar-container--sold-out": i().showAsSoldOutEnabled })]), p(t, Q);
    var et = Ze(Y);
    return u(), et;
  }
  xr(["change"]), Ye(Bo, { dealBlock: {}, dealBar: {}, otherProducts: {}, complementaryProducts: {}, componentId: {}, selected: {}, sellingPlanId: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantsChange: {} }, [], [], !0);
  var bv = A('<div class="kaching-bundles__block-title"><!></div>'), mv = A('<div class="kaching-bundles__out-of-stock"><!></div>'), kv = A('<div class="kaching-bundles"><div><!> <!> <!> <div></div> <!> <!> <!> <!></div></div> <!>', 1);
  function Io(t, r) {
    var n, a, s, u;
    $e(r, !0);
    const o = () => De(te, "$formatPrice", l), i = () => De(N, "$translate", l), [l, d] = Bt();
    let c = k(r, "component", 7), g = k(r, "config", 7), b = k(r, "translations", 23, () => ({})), v = k(r, "dealBlock", 7), w = k(r, "product", 7), h = k(r, "currentVariantId", 7), y = k(r, "sellingPlanId", 15), I = k(r, "selectedDealBarId", 15), D = k(r, "quantity", 15), C = k(r, "mediaImages", 23, () => []), V = k(r, "otherProducts", 23, () => []), z = k(r, "collectionBreaksProducts", 23, () => []), L = k(r, "complementaryProducts", 23, () => []);
    const { setConfig: ue } = rl(g()), { formatPrice: te, setMoneyFormat: j } = al(g().moneyFormat, (n = v()) == null ? void 0 : n.showPricesWithoutDecimals), { translate: N, setTranslations: de } = tl(b()), { setMediaImages: fe } = El(C()), { setSwatchSettings: Z } = Yl({ swatchOptions: ((a = v()) == null ? void 0 : a.swatchOptions) || [], swatchSize: (s = v()) == null ? void 0 : s.swatchSize, swatchShape: (u = v()) == null ? void 0 : u.swatchShape });
    function ee() {
      return iv({ dealBlock: v(), product: e(Ve), selectedDealBarId: I(), selectedVariantQuantities: e(le), selectedBundleProducts: e(X), selectedCollectionBreaksProducts: e(_), selectedFreeGifts: e(E), selectedProgressiveGifts: e(R), selectedCheckboxUpsells: e(x), selectedUpsells: e(q), selectedSellingPlan: e(F), subscriptionDealBarSellingPlan: e(T) });
    }
    Qn(() => {
      Ur(c(), "kaching-bundles-block-loaded", { component: c() }, !1);
    }), Xe(() => {
      ue(g());
    }), Xe(() => {
      j(g().moneyFormat, !!v().showPricesWithoutDecimals);
    }), Xe(() => {
      de(b());
    }), Xe(() => {
      fe(C());
    }), Xe(() => {
      Z({ swatchOptions: v().swatchOptions || [], swatchSize: v().swatchSize, swatchShape: v().swatchShape });
    });
    let ce = Math.random().toString(16).slice(2), le = qe(rt([])), X = qe(rt([])), _ = qe(rt([])), E = qe(rt([])), R = qe(rt([])), x = qe(rt([])), q = qe(rt([])), F = qe(void 0), T = qe(void 0), K = qe(void 0), Y = qe(!1), Q = qe(rt({ discountedPrice: 0, fullPrice: 0, discountedPricePerItem: 0, fullPricePerItem: 0, discountedPriceWithoutSellingPlan: 0, discountedPricesForSellingPlans: [] }));
    Xe(() => {
      h() && !I() && (e(F), Ot(() => {
        (function() {
          const O = w().variants.find((ot) => ot.id === h());
          if (!O) return;
          U(le, [{ variant: O, quantity: 1 }], !0);
          let ge = O.price;
          if (e(F)) {
            const ot = O.sellingPlans.find((pt) => pt.id === e(F).id);
            ot && (ge = ot.price);
          }
          const je = O.compareAtPrice && O.compareAtPrice > O.price ? O.compareAtPrice : O.price, st = w().sellingPlans.map((ot) => ({ sellingPlanId: ot.id, discountedPrice: An(O, ot) }));
          U(Q, { discountedPrice: ge, fullPrice: je, discountedPricePerItem: ge, fullPricePerItem: je, discountedPriceWithoutSellingPlan: O.price, discountedPricesForSellingPlans: st }, !0), re({ pricing: e(Q) });
        })();
      }));
    });
    let oe = f(() => Cs(v())), ie = f(() => i()(v().blockTitle));
    function pe(O) {
      switch (O.dealBarType) {
        case void 0:
        case "quantity-break":
          return Number(O.quantity);
        case "bxgy":
          return Number(O.buyQuantity) + Number(O.getQuantity);
        case "bundle":
          return O.bundleProducts[0].quantity;
        case "sku":
        case "subscription":
          return 1;
      }
    }
    function $(O) {
      const { dealBarId: ge, dealBarQuantity: je, variantIds: st, preselected: ot } = O;
      I(ge), g().keepQuantityInput && je && D(je), Ur(c(), "deal-bar-selected", { dealBarId: ge, variantIds: st, preselected: ot });
    }
    function G() {
      g().ignoreDeselect || (I(void 0), U(E, [], !0), U(q, [], !0), U(X, [], !0), U(_, [], !0), U(T, void 0), Ur(c(), "deal-bar-selected", { dealBarId: null, variantIds: [], preselected: !1 }));
    }
    function ve(O) {
      const { variantId: ge } = O;
      Ur(c(), "variant-selected", { variantId: ge });
    }
    function J(O) {
      const { bundleProducts: ge, freeGifts: je, upsells: st, pricing: ot } = O, pt = [{ variant: ge[0].variant, quantity: ge[0].quantity }];
      U(le, pt, !0), U(X, ge.slice(1), !0), U(E, je, !0), U(q, st, !0), U(_, [], !0), U(T, void 0), U(K, void 0), U(Q, ot, !0), U(Y, et(e(le)), !0), re({ pricing: ot });
    }
    function ke(O) {
      const { variants: ge, freeGifts: je, upsells: st, pricing: ot } = O, pt = [{ variant: ge[0].variant, quantity: ge[0].quantity }], kt = ge.slice(1);
      U(le, pt, !0), U(E, je, !0), U(q, st, !0), U(X, [], !0), U(_, kt, !0), U(T, void 0), U(K, void 0), U(Q, ot, !0), U(Y, et(e(le)), !0), re({ pricing: ot });
    }
    function Se(O) {
      const { variants: ge, freeGifts: je, upsells: st, pricing: ot } = O;
      U(le, ge, !0), U(E, je, !0), U(q, st, !0), U(X, [], !0), U(_, [], !0), U(T, void 0), U(K, void 0), U(Q, ot, !0), U(Y, et(e(le)), !0), re({ pricing: ot });
    }
    function ae(O) {
      const { variants: ge, freeGifts: je, sellingPlan: st, pricing: ot } = O;
      U(le, ge, !0), U(E, je, !0), U(q, [], !0), U(X, [], !0), U(_, [], !0), U(T, st, !0), U(K, void 0), U(Q, ot, !0), U(Y, et(e(le)), !0), re({ pricing: ot });
    }
    function ye(O) {
      var ge;
      const { variants: je, freeGifts: st, upsells: ot, pricing: pt, product: kt } = O;
      U(le, je, !0), U(E, st, !0), U(q, ot, !0), U(X, [], !0), U(_, [], !0), U(T, void 0), ((ge = e(K)) == null ? void 0 : ge.id) !== (kt == null ? void 0 : kt.id) && U(K, kt, !0), U(Q, pt, !0), U(Y, et(e(le)), !0), re({ pricing: pt });
    }
    function Ae(O) {
      U(F, O, !0), y(O == null ? void 0 : O.id);
    }
    function Ee(O) {
      U(R, O, !0), re({ pricing: e(Q) });
    }
    function _t(O) {
      U(x, O, !0), re({ pricing: e(Q) });
    }
    function et(O) {
      return O.some(({ variant: ge, quantity: je }) => !!ge && !!ge.inventoryManagement && ge.inventoryPolicy === "deny" && ge.inventoryQuantity !== null && je > ge.inventoryQuantity);
    }
    function re({ pricing: O }) {
      const ge = e(le).map(({ variant: pt, quantity: kt }) => ({ variantId: pt.id, quantity: kt })), je = e(E).map(({ id: pt, variant: kt, quantity: ut }) => ({ id: pt, variantId: kt.id, quantity: ut })), st = e(q).map(({ id: pt, variant: kt, quantity: ut }) => ({ id: pt, variantId: kt.id, quantity: ut })), ot = e(X).map(({ id: pt, variant: kt, quantity: ut }) => ({ id: pt, variantId: kt.id, quantity: ut }));
      I() ? ol.set({ id: I(), quantity: e(le).reduce((pt, { quantity: kt }) => pt + kt, 0), totalFullPrice: O.fullPrice, totalDiscountedPrice: O.discountedPrice }) : ol.set(null), Ur(c(), "variants-changed", { variantIdQuantities: ge, freeGifts: je, upsells: st, bundleProducts: ot, pricing: { discountedPrice: { amount: O.discountedPrice, formatted: o()(O.discountedPrice) }, fullPrice: { amount: O.fullPrice, formatted: o()(O.fullPrice) }, discountedPricePerItem: { amount: O.discountedPricePerItem, formatted: o()(O.discountedPricePerItem) }, fullPricePerItem: { amount: O.fullPricePerItem, formatted: o()(O.fullPricePerItem) } }, formattedPrice: o()(O.discountedPrice) });
    }
    I(I() || v().preselectedDealBarId || void 0), Xe(() => {
      if (D() && v() && I()) {
        const O = v().dealBars.find((ge) => ge.id === I());
        O && ["quantity-break", "bxgy", void 0].includes(O.dealBarType) && (function(ge, je) {
          if (!I()) return;
          const st = ge.dealBars.slice().sort((pt, kt) => pe(pt) - pe(kt));
          let ot = st[0];
          for (const pt of st) if (["quantity-break", "bxgy", void 0].includes(pt.dealBarType)) {
            if (pe(pt) > Number(je)) break;
            ot = pt;
          }
          I(ot.id);
        })(v(), D());
      }
    });
    const Ve = f(() => e(K) || w());
    let We = f(() => {
      return O = e(Ve).sellingPlans, ge = e(le).map(({ variant: je }) => je), O.filter((je) => ge.some((st) => st.sellingPlans.some((ot) => ot.id === je.id)));
      var O, ge;
    });
    Xe(() => {
      const O = e(Ve).sellingPlans;
      y() ? U(F, O.find((ge) => ge.id === y()), !0) : U(F, void 0);
    });
    let Pe = f(() => v().subscriptionsEnabled && v().subscriptions && (e(We).length > 0 || g().preview)), Fe = f(() => I() ? v().dealBars.findIndex((O) => O.id === I()) : null);
    var ze = { selectedVariants: function() {
      return ee().map((O) => ({ variantId: O.id, quantity: O.quantity, properties: O.properties }));
    }, items: ee, pricing: function() {
      return { discountedPrice: { amount: e(Q).discountedPrice / 100, formatted: o()(e(Q).discountedPrice) }, fullPrice: { amount: e(Q).fullPrice / 100, formatted: o()(e(Q).fullPrice) }, discountedPricePerItem: { amount: e(Q).discountedPricePerItem / 100, formatted: o()(e(Q).discountedPricePerItem) }, fullPricePerItem: { amount: e(Q).fullPricePerItem / 100, formatted: o()(e(Q).fullPricePerItem) }, discountedPriceWithoutSellingPlan: { amount: e(Q).discountedPriceWithoutSellingPlan / 100, formatted: o()(e(Q).discountedPriceWithoutSellingPlan) }, discountedPricesForSellingPlans: e(Q).discountedPricesForSellingPlans.map((O) => ({ sellingPlanId: O.sellingPlanId, amount: O.discountedPrice / 100, formatted: o()(O.discountedPrice) })) };
    }, deal: function() {
      return { subscriptionsEnabled: v().subscriptionsEnabled || v().dealBars.some((O) => O.dealBarType === "subscription"), subscriptions: v().subscriptionsEnabled ? { subscribeByDefault: v().subscriptions.subscribeByDefault } : null };
    }, get component() {
      return c();
    }, set component(O) {
      c(O), m();
    }, get config() {
      return g();
    }, set config(O) {
      g(O), m();
    }, get translations() {
      return b();
    }, set translations(O = {}) {
      b(O), m();
    }, get dealBlock() {
      return v();
    }, set dealBlock(O) {
      v(O), m();
    }, get product() {
      return w();
    }, set product(O) {
      w(O), m();
    }, get currentVariantId() {
      return h();
    }, set currentVariantId(O) {
      h(O), m();
    }, get sellingPlanId() {
      return y();
    }, set sellingPlanId(O) {
      y(O), m();
    }, get selectedDealBarId() {
      return I();
    }, set selectedDealBarId(O) {
      I(O), m();
    }, get quantity() {
      return D();
    }, set quantity(O) {
      D(O), m();
    }, get mediaImages() {
      return C();
    }, set mediaImages(O = []) {
      C(O), m();
    }, get otherProducts() {
      return V();
    }, set otherProducts(O = []) {
      V(O), m();
    }, get collectionBreaksProducts() {
      return z();
    }, set collectionBreaksProducts(O = []) {
      z(O), m();
    }, get complementaryProducts() {
      return L();
    }, set complementaryProducts(O = []) {
      L(O), m();
    } }, Oe = kv(), Ke = se(Oe), He = S(Ke);
    let Ge;
    var tt = S(He), ft = (O) => {
      var ge = bv();
      _e(S(ge), () => e(ie)), P(ge), p(O, ge);
    };
    M(tt, (O) => {
      e(ie) && O(ft);
    });
    var Le = W(tt, 2), Qe = (O) => {
      yo(O, { get timer() {
        return v().timer;
      } });
    };
    M(Le, (O) => {
      v().timerEnabled && v().timer && O(Qe);
    });
    var dt = W(Le, 2), gt = (O) => {
      ai(O, { get subscriptions() {
        return v().subscriptions;
      }, get sellingPlans() {
        return e(We);
      }, get selectedSellingPlan() {
        return e(F);
      }, onChange: Ae });
    };
    M(dt, (O) => {
      var ge;
      e(Pe) && ((ge = v().subscriptions) == null ? void 0 : ge.position) === "above" && O(gt);
    });
    var nt = W(dt, 2);
    let ht;
    jt(nt, 21, () => v().dealBars, (O) => O.id, (O, ge) => {
      var je = Be(), st = se(je), ot = (kt) => {
        {
          let ut = f(() => e(ge).id === I());
          no(kt, { get dealBlock() {
            return v();
          }, get dealBar() {
            return e(ge);
          }, get product() {
            return w();
          }, get otherProducts() {
            return V();
          }, get complementaryProducts() {
            return L();
          }, get selected() {
            return e(ut);
          }, get currentVariantId() {
            return h();
          }, get componentId() {
            return ce;
          }, get sellingPlan() {
            return e(F);
          }, onDealBarSelect: $, onDealBarDeselect: G, onVariantSelect: ve, onVariantsChange: J });
        }
      }, pt = (kt) => {
        var ut = Be(), Dt = se(ut), qt = (mt) => {
          var St = Be(), yt = se(St), gr = (Pt) => {
            {
              let Lt = f(() => e(ge).id === I());
              go(Pt, { get dealBlock() {
                return v();
              }, get dealBar() {
                return e(ge);
              }, get product() {
                return w();
              }, get otherProducts() {
                return V();
              }, get selected() {
                return e(Lt);
              }, get currentVariantId() {
                return h();
              }, get componentId() {
                return ce;
              }, onDealBarSelect: $, onDealBarDeselect: G, onVariantsChange: ae });
            }
          };
          M(yt, (Pt) => {
            (w().sellingPlans.length > 0 || g().preview) && Pt(gr);
          }), p(mt, St);
        }, Re = (mt) => {
          var St = Be(), yt = se(St), gr = (Lt) => {
            {
              let Kt = f(() => e(ge).id === I()), Ft = f(() => {
                var Jt;
                return (Jt = e(F)) == null ? void 0 : Jt.id;
              });
              Bo(Lt, { get dealBlock() {
                return v();
              }, get dealBar() {
                return e(ge);
              }, get otherProducts() {
                return V();
              }, get complementaryProducts() {
                return L();
              }, get componentId() {
                return ce;
              }, get selected() {
                return e(Kt);
              }, get sellingPlanId() {
                return e(Ft);
              }, onDealBarSelect: $, onDealBarDeselect: G, onVariantsChange: ye });
            }
          }, Pt = (Lt) => {
            var Kt = Be(), Ft = se(Kt), Jt = (It) => {
              {
                let er = f(() => e(ge).id === I() ? D() && Number(D()) : void 0), At = f(() => e(ge).id === I());
                uo(It, { get dealBlock() {
                  return v();
                }, get dealBar() {
                  return e(ge);
                }, get product() {
                  return w();
                }, get collectionBreaksProducts() {
                  return z();
                }, get otherProducts() {
                  return V();
                }, get complementaryProducts() {
                  return L();
                }, get customQuantity() {
                  return e(er);
                }, get selected() {
                  return e(At);
                }, get currentVariantId() {
                  return h();
                }, get componentId() {
                  return ce;
                }, get sellingPlan() {
                  return e(F);
                }, onDealBarSelect: $, onDealBarDeselect: G, onVariantSelect: ve, onVariantsChange: ke });
              }
            }, zt = (It) => {
              {
                let er = f(() => e(ge).id === I() ? D() && Number(D()) : void 0), At = f(() => e(ge).id === I());
                $l(It, { get dealBlock() {
                  return v();
                }, get dealBar() {
                  return e(ge);
                }, get product() {
                  return w();
                }, get otherProducts() {
                  return V();
                }, get complementaryProducts() {
                  return L();
                }, get customQuantity() {
                  return e(er);
                }, get selected() {
                  return e(At);
                }, get currentVariantId() {
                  return h();
                }, get componentId() {
                  return ce;
                }, get sellingPlan() {
                  return e(F);
                }, onDealBarSelect: $, onDealBarDeselect: G, onVariantSelect: ve, onVariantsChange: Se });
              }
            };
            M(Ft, (It) => {
              !v().collectionBreaksEnabled || !v().collectionBreaks || e(ge).dealBarType && e(ge).dealBarType !== "quantity-break" && e(ge).dealBarType !== "bxgy" ? It(zt, !1) : It(Jt);
            }, !0), p(Lt, Kt);
          };
          M(yt, (Lt) => {
            e(ge).dealBarType === "sku" ? Lt(gr) : Lt(Pt, !1);
          }, !0), p(mt, St);
        };
        M(Dt, (mt) => {
          e(ge).dealBarType === "subscription" ? mt(qt) : mt(Re, !1);
        }, !0), p(kt, ut);
      };
      M(st, (kt) => {
        e(ge).dealBarType === "bundle" ? kt(ot) : kt(pt, !1);
      }), p(O, je);
    }), P(nt);
    var B = W(nt, 2), ne = (O) => {
      ai(O, { get subscriptions() {
        return v().subscriptions;
      }, get sellingPlans() {
        return e(We);
      }, get selectedSellingPlan() {
        return e(F);
      }, onChange: Ae });
    };
    M(B, (O) => {
      var ge;
      e(Pe) && ((ge = v().subscriptions) == null ? void 0 : ge.position) === "below" && O(ne);
    });
    var he = W(B, 2), be = (O) => {
      var ge = mv();
      _e(S(ge), () => i()("system.out_of_stock")), P(ge), p(O, ge);
    };
    M(he, (O) => {
      e(Y) && (e(le).length > 1 || e(le)[0].quantity > 1) && O(be);
    });
    var me = W(he, 2), Ce = (O) => {
      _o(O, { get checkboxUpsells() {
        return v().checkboxUpsells;
      }, get dealBlock() {
        return v();
      }, get otherProducts() {
        return V();
      }, get sellingPlan() {
        return e(F);
      }, onChange: _t });
    };
    M(me, (O) => {
      v().checkboxUpsellsEnabled && v().checkboxUpsells && O(Ce);
    });
    var xe = W(me, 2), at = (O) => {
      mo(O, { get progressiveGifts() {
        return v().progressiveGifts;
      }, get dealBlock() {
        return v();
      }, get otherProducts() {
        return V();
      }, get selectedDealBarIndex() {
        return e(Fe);
      }, onChange: Ee });
    };
    M(xe, (O) => {
      v().progressiveGiftsEnabled && v().progressiveGifts && O(at);
    }), P(He), P(Ke);
    var vt = W(Ke, 2), bt = (O) => {
      Po(O, { get shopCustomStyles() {
        return g().shopCustomStyles;
      }, get customStyles() {
        return v().customStyles;
      }, get dealBlockId() {
        return v().id;
      } });
    };
    M(vt, (O) => {
      v().customStylesEnabled && O(bt);
    }), we((O, ge, je) => {
      var st;
      Ge = Wt(He, 1, "kaching-bundles__block kaching-bundles__block--loaded", null, Ge, O), Ie(He, "data-deal-block-id", v().id), Ie(He, "data-ab-test-variant-id", v().abTestVariantId), Ie(He, "data-ab-test-variant", ge), Ie(He, "data-selling-plan-id", (st = e(F)) == null ? void 0 : st.id), Rt(He, e(oe)), ht = Wt(nt, 1, "kaching-bundles__bars", null, ht, je);
    }, [() => ({ "kaching-bundles__block--horizontal": v().blockLayout === "horizontal", "kaching-bundles__block--grid": v().blockLayout === "grid", "kaching-bundles__block--plain": v().blockLayout === "plain" }), () => v().abTestVariantNumber ? Vs(v().abTestVariantNumber) : void 0, () => ({ "kaching-bundles__bars--horizontal": v().blockLayout === "horizontal", "kaching-bundles__bars--grid": v().blockLayout === "grid", "kaching-bundles__bars--plain": v().blockLayout === "plain" })]), p(t, Oe);
    var Vt = Ze(ze);
    return d(), Vt;
  }
  customElements.define("kaching-bundles-block", Ye(Io, { config: { attribute: "config", type: "Object" }, translations: { attribute: "translations", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, product: { attribute: "product", type: "Object" }, otherProducts: { attribute: "other-products", type: "Array" }, collectionBreaksProducts: { attribute: "collection-breaks-products", type: "Array" }, complementaryProducts: { attribute: "complementary-products", type: "Array" }, mediaImages: { attribute: "media-images", type: "Array" }, currentVariantId: { attribute: "current-variant-id", type: "Number" }, sellingPlanId: { attribute: "selling-plan-id", type: "Number" }, selectedDealBarId: { attribute: "selected-deal-bar-id", type: "String" }, quantity: { attribute: "quantity", type: "Number" }, component: {} }, [], ["selectedVariants", "items", "pricing", "deal"], !1, (t) => class extends t {
    constructor() {
      super(), Ut(this, "component"), this.component = this, this.innerHTML && (Ur(this, "kaching-bundles-block-hydrated"), this.innerHTML = "");
    }
  })), String.prototype.replaceAll || (String.prototype.replaceAll = function(t, r) {
    if (typeof t == "string") {
      const n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return this.replace(new RegExp(n, "g"), r);
    }
    if (t instanceof RegExp) {
      if (!t.global) throw new TypeError("replaceAll must be called with a global RegExp");
      return this.replace(t, r);
    }
    return this.replace(t, r);
  });
  function _v(t, r) {
    r().dispatchEvent(new CustomEvent("kaching-bundles-sticky-atc-clicked", { bubbles: !0, composed: !0 }));
  }
  var yv = A('<img class="kaching-bundles-sticky-atc__image"/>'), Pv = A('<button class="kaching-bundles-sticky-atc__button"><!></button>'), wv = A('<div class="kaching-bundles"><div class="kaching-bundles-sticky-atc"><div class="kaching-bundles-sticky-atc__content"><!> <div class="kaching-bundles-sticky-atc__title"><!></div></div> <!></div></div>');
  function Ao(t, r) {
    var n;
    $e(r, !0);
    const a = () => De(ol, "$selectedDealBarStore", u), s = () => De(w, "$translate", u), [u, o] = Bt(), i = k(r, "component", 7), l = k(r, "config", 7), d = k(r, "stickyAtc", 7), c = k(r, "translations", 7), g = k(r, "product", 7), b = k(r, "dealBlock", 7), { setConfig: v } = rl(l()), { translate: w, setTranslations: h } = tl(c()), { formatPrice: y, setMoneyFormat: I } = al(l().moneyFormat, (n = b()) == null ? void 0 : n.showPricesWithoutDecimals);
    Xe(() => {
      v(l());
    }), Xe(() => {
      var _;
      I(l().moneyFormat, !!((_ = b()) != null && _.showPricesWithoutDecimals));
    }), Xe(() => {
      h(c());
    });
    const D = f(() => ((_) => cr({ "kaching-bundles-sticky-atc-background-color": Te(_.backgroundColor), "kaching-bundles-sticky-atc-title-color": Te(_.titleColor), "kaching-bundles-sticky-atc-button-color": Te(_.buttonColor), "kaching-bundles-sticky-atc-button-text-color": Te(_.buttonTextColor), "kaching-bundles-sticky-atc-title-font-size": _.titleFont.size + "px", "kaching-bundles-sticky-atc-button-font-size": _.buttonFont.size + "px", "kaching-bundles-sticky-atc-title-font-style": mr(_.titleFont.style), "kaching-bundles-sticky-atc-title-font-weight": br(_.titleFont.style), "kaching-bundles-sticky-atc-button-font-style": mr(_.buttonFont.style), "kaching-bundles-sticky-atc-button-font-weight": br(_.buttonFont.style), "kaching-bundles-sticky-atc-product-photo-size": _.productPhotoSize + "px", "kaching-bundles-sticky-atc-button-padding": _.buttonPadding + "px", "kaching-bundles-sticky-atc-product-photo-corner-radius": _.productPhotoCornerRadius + "px", "kaching-bundles-sticky-atc-button-corner-radius": _.buttonCornerRadius + "px" }))(d())), C = f(() => {
      var _;
      return ((_ = a()) == null ? void 0 : _.totalFullPrice) || g().variants[0].compareAtPrice || g().variants[0].price;
    }), V = f(() => {
      var _;
      return ((_ = a()) == null ? void 0 : _.totalDiscountedPrice) || g().variants[0].price;
    }), z = f(() => {
      var _;
      return ((_ = a()) == null ? void 0 : _.quantity) || 1;
    }), L = f(() => qr({ priceFormatter: De(y, "$formatPrice", u), product: g(), totalFullPrice: e(C), totalDiscountedPrice: e(V), quantity: e(z) })), ue = f(() => e(L)(s()(d().title)));
    var te = { get component() {
      return i();
    }, set component(_) {
      i(_), m();
    }, get config() {
      return l();
    }, set config(_) {
      l(_), m();
    }, get stickyAtc() {
      return d();
    }, set stickyAtc(_) {
      d(_), m();
    }, get translations() {
      return c();
    }, set translations(_) {
      c(_), m();
    }, get product() {
      return g();
    }, set product(_) {
      g(_), m();
    }, get dealBlock() {
      return b();
    }, set dealBlock(_) {
      b(_), m();
    } }, j = wv(), N = S(j), de = S(N), fe = S(de), Z = (_) => {
      var E = yv();
      we(() => {
        Ie(E, "src", g().image), Ie(E, "alt", g().title);
      }), p(_, E);
    };
    M(fe, (_) => {
      d().productPhotoSize > 0 && _(Z);
    });
    var ee = W(fe, 2);
    _e(S(ee), () => e(ue)), P(ee), P(de);
    var ce = W(de, 2), le = (_) => {
      var E = Pv();
      E.__click = [_v, i], _e(S(E), () => s()(d().buttonText)), P(E), p(_, E);
    };
    M(ce, (_) => {
      d().buttonText && _(le);
    }), P(N), P(j), we(() => Rt(N, e(D))), p(t, j);
    var X = Ze(te);
    return o(), X;
  }
  xr(["click"]), customElements.define("kaching-bundles-sticky-atc", Ye(Ao, { config: { attribute: "config", type: "Object" }, stickyAtc: { attribute: "sticky-atc", type: "Object" }, translations: { attribute: "translations", type: "Object" }, product: { attribute: "product", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, component: {} }, [], [], !1, (t) => class extends t {
    constructor() {
      super(), Ut(this, "component"), this.component = this;
    }
  }));
  const Sv = Ks, Bv = Io, Iv = Ao, Av = eo.element, Cv = Sv.element, xv = Bv.element, Dv = Iv.element;
  return wt.ChooseProduct = Cv, wt.DealBar = Av, wt.DealBlock = xv, wt.StickyAtc = Dv, Object.defineProperty(wt, Symbol.toStringTag, { value: "Module" }), wt;
})({});
