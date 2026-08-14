var ji = Object.defineProperty;
var fn = e => {
    throw TypeError(e)
};
var Vi = (e, t, r) => t in e ? ji(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r;
var _e = (e, t, r) => Vi(e, typeof t != "symbol" ? t + "" : t, r),
    or = (e, t, r) => t.has(e) || fn("Cannot " + r);
var o = (e, t, r) => (or(e, t, "read from private field"), r ? r.call(e) : t.get(e)),
    m = (e, t, r) => t.has(e) ? fn("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r),
    y = (e, t, r, n) => (or(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r),
    j = (e, t, r) => (or(e, t, "access private method"), r);
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]')) n(s);
    new MutationObserver(s => {
        for (const i of s)
            if (i.type === "childList")
                for (const a of i.addedNodes) a.tagName === "LINK" && a.rel === "modulepreload" && n(a)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function r(s) {
        const i = {};
        return s.integrity && (i.integrity = s.integrity), s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy), s.crossOrigin === "use-credentials" ? i.credentials = "include" : s.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin", i
    }

    function n(s) {
        if (s.ep) return;
        s.ep = !0;
        const i = r(s);
        fetch(s.href, i)
    }
})();
const vr = !1;
var En = Array.isArray,
    Hi = Array.prototype.indexOf,
    Et = Array.prototype.includes,
    rr = Array.from,
    Gi = Object.defineProperty,
    Dt = Object.getOwnPropertyDescriptor,
    xn = Object.getOwnPropertyDescriptors,
    Wi = Object.prototype,
    Yi = Array.prototype,
    Ar = Object.getPrototypeOf,
    an = Object.isExtensible;

function Ki(e) {
    return e()
}

function dr(e) {
    for (var t = 0; t < e.length; t++) e[t]()
}

function Tn() {
    var e, t, r = new Promise((n, s) => {
        e = n, t = s
    });
    return {
        promise: r,
        resolve: e,
        reject: t
    }
}
const U = 2,
    Zt = 4,
    Ht = 8,
    qn = 1 << 24,
    Re = 16,
    he = 32,
    ft = 64,
    Cr = 128,
    se = 512,
    P = 1024,
    z = 2048,
    fe = 4096,
    X = 8192,
    Be = 16384,
    Mr = 32768,
    xt = 65536,
    on = 1 << 17,
    Sn = 1 << 18,
    Ct = 1 << 19,
    An = 1 << 20,
    Ie = 1 << 25,
    it = 32768,
    hr = 1 << 21,
    Nr = 1 << 22,
    Ue = 1 << 23,
    pt = Symbol("$state"),
    $i = Symbol(""),
    dt = new class extends Error {
        constructor() {
            super(...arguments);
            _e(this, "name", "StaleReactionError");
            _e(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed")
        }
    };

function Ji(e) {
    throw new Error("https://svelte.dev/e/lifecycle_outside_component")
}

function Xi() {
    throw new Error("https://svelte.dev/e/async_derived_orphan")
}

function Zi(e, t, r) {
    throw new Error("https://svelte.dev/e/each_key_duplicate")
}

function Qi(e) {
    throw new Error("https://svelte.dev/e/effect_in_teardown")
}

function es() {
    throw new Error("https://svelte.dev/e/effect_in_unowned_derived")
}

function ts(e) {
    throw new Error("https://svelte.dev/e/effect_orphan")
}

function rs() {
    throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")
}

function ns() {
    throw new Error("https://svelte.dev/e/state_descriptors_fixed")
}

function is() {
    throw new Error("https://svelte.dev/e/state_prototype_fixed")
}

function ss() {
    throw new Error("https://svelte.dev/e/state_unsafe_mutation")
}

function ls() {
    throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")
}
const fs = 1,
    as = 2,
    os = 16,
    us = 1,
    cs = 2,
    I = Symbol(),
    vs = "http://www.w3.org/1999/xhtml";

function ds() {
    console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")
}

function Cn(e) {
    return e === this.v
}

function hs(e, t) {
    return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function"
}

function Mn(e) {
    return !hs(e, this.v)
}
let Gt = !1,
    ps = !1;

function _s() {
    Gt = !0
}
let C = null;

function Tt(e) {
    C = e
}

function Nn(e, t = !1, r) {
    C = {
        p: C,
        i: !1,
        c: null,
        e: null,
        s: e,
        x: null,
        l: Gt && !t ? {
            s: null,
            u: null,
            $: []
        } : null
    }
}

function Rn(e) {
    var t = C,
        r = t.e;
    if (r !== null) {
        t.e = null;
        for (var n of r) Xn(n)
    }
    return t.i = !0, C = t.p, {}
}

function Wt() {
    return !Gt || C !== null && C.l === null
}
let ht = [];

function gs() {
    var e = ht;
    ht = [], dr(e)
}

function ze(e) {
    if (ht.length === 0) {
        var t = ht;
        queueMicrotask(() => {
            t === ht && gs()
        })
    }
    ht.push(e)
}

function Fn(e) {
    var t = T;
    if (t === null) return b.f |= Ue, e;
    if ((t.f & Mr) === 0) {
        if ((t.f & Cr) === 0) throw e;
        t.b.error(e)
    } else qt(e, t)
}

function qt(e, t) {
    for (; t !== null;) {
        if ((t.f & Cr) !== 0) try {
            t.b.error(e);
            return
        } catch (r) {
            e = r
        }
        t = t.parent
    }
    throw e
}
const ws = -7169;

function N(e, t) {
    e.f = e.f & ws | t
}

function Rr(e) {
    (e.f & se) !== 0 || e.deps === null ? N(e, P) : N(e, fe)
}

function On(e) {
    if (e !== null)
        for (const t of e)(t.f & U) === 0 || (t.f & it) === 0 || (t.f ^= it, On(t.deps))
}

function Pn(e, t, r) {
    (e.f & z) !== 0 ? t.add(e) : (e.f & fe) !== 0 && r.add(e), On(e.deps), N(e, P)
}
const Kt = new Set;
let x = null,
    B = null,
    ne = [],
    Fr = null,
    pr = !1;
var _t, gt, $e, wt, Ut, zt, Je, Ce, yt, xe, _r, gr, Ln;
const Ur = class Ur {
    constructor() {
        m(this, xe);
        _e(this, "committed", !1);
        _e(this, "current", new Map);
        _e(this, "previous", new Map);
        m(this, _t, new Set);
        m(this, gt, new Set);
        m(this, $e, 0);
        m(this, wt, 0);
        m(this, Ut, null);
        m(this, zt, new Set);
        m(this, Je, new Set);
        m(this, Ce, new Map);
        _e(this, "is_fork", !1);
        m(this, yt, !1)
    }
    is_deferred() {
        return this.is_fork || o(this, wt) > 0
    }
    skip_effect(t) {
        o(this, Ce).has(t) || o(this, Ce).set(t, {
            d: [],
            m: []
        })
    }
    unskip_effect(t) {
        var r = o(this, Ce).get(t);
        if (r) {
            o(this, Ce).delete(t);
            for (var n of r.d) N(n, z), ve(n);
            for (n of r.m) N(n, fe), ve(n)
        }
    }
    process(t) {
        var s;
        ne = [], this.apply();
        var r = [],
            n = [];
        for (const i of t) j(this, xe, _r).call(this, i, r, n);
        if (this.is_deferred()) {
            j(this, xe, gr).call(this, n), j(this, xe, gr).call(this, r);
            for (const [i, a] of o(this, Ce)) Bn(i, a)
        } else {
            for (const i of o(this, _t)) i();
            o(this, _t).clear(), o(this, $e) === 0 && j(this, xe, Ln).call(this), x = null, un(n), un(r), (s = o(this, Ut)) == null || s.resolve()
        }
        B = null
    }
    capture(t, r) {
        r !== I && !this.previous.has(t) && this.previous.set(t, r), (t.f & Ue) === 0 && (this.current.set(t, t.v), B == null || B.set(t, t.v))
    }
    activate() {
        x = this, this.apply()
    }
    deactivate() {
        x === this && (x = null, B = null)
    }
    flush() {
        if (this.activate(), ne.length > 0) {
            if (ys(), x !== null && x !== this) return
        } else o(this, $e) === 0 && this.process([]);
        this.deactivate()
    }
    discard() {
        for (const t of o(this, gt)) t(this);
        o(this, gt).clear()
    }
    increment(t) {
        y(this, $e, o(this, $e) + 1), t && y(this, wt, o(this, wt) + 1)
    }
    decrement(t) {
        y(this, $e, o(this, $e) - 1), t && y(this, wt, o(this, wt) - 1), !o(this, yt) && (y(this, yt, !0), ze(() => {
            y(this, yt, !1), this.is_deferred() ? ne.length > 0 && this.flush() : this.revive()
        }))
    }
    revive() {
        for (const t of o(this, zt)) o(this, Je).delete(t), N(t, z), ve(t);
        for (const t of o(this, Je)) N(t, fe), ve(t);
        this.flush()
    }
    oncommit(t) {
        o(this, _t).add(t)
    }
    ondiscard(t) {
        o(this, gt).add(t)
    }
    settled() {
        return (o(this, Ut) ?? y(this, Ut, Tn())).promise
    }
    static ensure() {
        if (x === null) {
            const t = x = new Ur;
            Kt.add(x), ze(() => {
                x === t && t.flush()
            })
        }
        return x
    }
    apply() {}
};
_t = new WeakMap, gt = new WeakMap, $e = new WeakMap, wt = new WeakMap, Ut = new WeakMap, zt = new WeakMap, Je = new WeakMap, Ce = new WeakMap, yt = new WeakMap, xe = new WeakSet, _r = function(t, r, n) {
    t.f ^= P;
    for (var s = t.first, i = null; s !== null;) {
        var a = s.f,
            l = (a & (he | ft)) !== 0,
            f = l && (a & P) !== 0,
            u = f || (a & X) !== 0 || o(this, Ce).has(s);
        if (!u && s.fn !== null) {
            l ? s.f ^= P : i !== null && (a & (Zt | Ht | qn)) !== 0 ? i.b.defer_effect(s) : (a & Zt) !== 0 ? r.push(s) : Mt(s) && ((a & Re) !== 0 && o(this, Je).add(s), At(s));
            var d = s.first;
            if (d !== null) {
                s = d;
                continue
            }
        }
        var _ = s.parent;
        for (s = s.next; s === null && _ !== null;) _ === i && (i = null), s = _.next, _ = _.parent
    }
}, gr = function(t) {
    for (var r = 0; r < t.length; r += 1) Pn(t[r], o(this, zt), o(this, Je))
}, Ln = function() {
    var s;
    if (Kt.size > 1) {
        this.previous.clear();
        var t = B,
            r = !0;
        for (const i of Kt) {
            if (i === this) {
                r = !1;
                continue
            }
            const a = [];
            for (const [f, u] of this.current) {
                if (i.current.has(f))
                    if (r && u !== i.current.get(f)) i.current.set(f, u);
                    else continue;
                a.push(f)
            }
            if (a.length === 0) continue;
            const l = [...i.current.keys()].filter(f => !this.current.has(f));
            if (l.length > 0) {
                var n = ne;
                ne = [];
                const f = new Set,
                    u = new Map;
                for (const d of a) Dn(d, l, f, u);
                if (ne.length > 0) {
                    x = i, i.apply();
                    for (const d of ne) j(s = i, xe, _r).call(s, d, [], []);
                    i.deactivate()
                }
                ne = n
            }
        }
        x = null, B = t
    }
    this.committed = !0, Kt.delete(this)
};
let je = Ur;

function ys() {
    pr = !0;
    var e = null;
    try {
        for (var t = 0; ne.length > 0;) {
            var r = je.ensure();
            if (t++ > 1e3) {
                var n, s;
                ms()
            }
            r.process(ne), Ve.clear()
        }
    } finally {
        ne = [], pr = !1, Fr = null
    }
}

function ms() {
    try {
        rs()
    } catch (e) {
        qt(e, Fr)
    }
}
let ue = null;

function un(e) {
    var t = e.length;
    if (t !== 0) {
        for (var r = 0; r < t;) {
            var n = e[r++];
            if ((n.f & (Be | X)) === 0 && Mt(n) && (ue = new Set, At(n), n.deps === null && n.first === null && n.nodes === null && (n.teardown === null && n.ac === null ? ei(n) : n.fn = null), (ue == null ? void 0 : ue.size) > 0)) {
                Ve.clear();
                for (const s of ue) {
                    if ((s.f & (Be | X)) !== 0) continue;
                    const i = [s];
                    let a = s.parent;
                    for (; a !== null;) ue.has(a) && (ue.delete(a), i.push(a)), a = a.parent;
                    for (let l = i.length - 1; l >= 0; l--) {
                        const f = i[l];
                        (f.f & (Be | X)) === 0 && At(f)
                    }
                }
                ue.clear()
            }
        }
        ue = null
    }
}

function Dn(e, t, r, n) {
    if (!r.has(e) && (r.add(e), e.reactions !== null))
        for (const s of e.reactions) {
            const i = s.f;
            (i & U) !== 0 ? Dn(s, t, r, n) : (i & (Nr | Re)) !== 0 && (i & z) === 0 && In(s, t, n) && (N(s, z), ve(s))
        }
}

function In(e, t, r) {
    const n = r.get(e);
    if (n !== void 0) return n;
    if (e.deps !== null)
        for (const s of e.deps) {
            if (Et.call(t, s)) return !0;
            if ((s.f & U) !== 0 && In(s, t, r)) return r.set(s, !0), !0
        }
    return r.set(e, !1), !1
}

function ve(e) {
    for (var t = Fr = e; t.parent !== null;) {
        t = t.parent;
        var r = t.f;
        if (pr && t === T && (r & Re) !== 0 && (r & Sn) === 0) return;
        if ((r & (ft | he)) !== 0) {
            if ((r & P) === 0) return;
            t.f ^= P
        }
    }
    ne.push(t)
}

function Bn(e, t) {
    if (!((e.f & he) !== 0 && (e.f & P) !== 0)) {
        (e.f & z) !== 0 ? t.d.push(e) : (e.f & fe) !== 0 && t.m.push(e), N(e, P);
        for (var r = e.first; r !== null;) Bn(r, t), r = r.next
    }
}

function bs(e) {
    let t = 0,
        r = st(0),
        n;
    return () => {
        Dr() && (c(r), ir(() => (t === 0 && (n = A(() => e(() => It(r)))), t += 1, () => {
            ze(() => {
                t -= 1, t === 0 && (n == null || n(), n = void 0, It(r))
            })
        })))
    }
}
var ks = xt | Ct | Cr;

function Es(e, t, r) {
    new xs(e, t, r)
}
var te, Sr, ye, Xe, me, re, W, be, Me, Le, Ze, De, mt, Qe, bt, kt, Ne, er, L, Ts, qs, wr, $t, Jt, yr;
class xs {
    constructor(t, r, n) {
        m(this, L);
        _e(this, "parent");
        _e(this, "is_pending", !1);
        m(this, te);
        m(this, Sr, null);
        m(this, ye);
        m(this, Xe);
        m(this, me);
        m(this, re, null);
        m(this, W, null);
        m(this, be, null);
        m(this, Me, null);
        m(this, Le, null);
        m(this, Ze, 0);
        m(this, De, 0);
        m(this, mt, !1);
        m(this, Qe, !1);
        m(this, bt, new Set);
        m(this, kt, new Set);
        m(this, Ne, null);
        m(this, er, bs(() => (y(this, Ne, st(o(this, Ze))), () => {
            y(this, Ne, null)
        })));
        y(this, te, t), y(this, ye, r), y(this, Xe, n), this.parent = T.b, this.is_pending = !!o(this, ye).pending, y(this, me, Ir(() => {
            T.b = this;
            {
                var s = j(this, L, wr).call(this);
                try {
                    y(this, re, ie(() => n(s)))
                } catch (i) {
                    this.error(i)
                }
                o(this, De) > 0 ? j(this, L, Jt).call(this) : this.is_pending = !1
            }
            return () => {
                var i;
                (i = o(this, Le)) == null || i.remove()
            }
        }, ks))
    }
    defer_effect(t) {
        Pn(t, o(this, bt), o(this, kt))
    }
    is_rendered() {
        return !this.is_pending && (!this.parent || this.parent.is_rendered())
    }
    has_pending_snippet() {
        return !!o(this, ye).pending
    }
    update_pending_count(t) {
        j(this, L, yr).call(this, t), y(this, Ze, o(this, Ze) + t), !(!o(this, Ne) || o(this, mt)) && (y(this, mt, !0), ze(() => {
            y(this, mt, !1), o(this, Ne) && St(o(this, Ne), o(this, Ze))
        }))
    }
    get_effect_pending() {
        return o(this, er).call(this), c(o(this, Ne))
    }
    error(t) {
        var r = o(this, ye).onerror;
        let n = o(this, ye).failed;
        if (o(this, Qe) || !r && !n) throw t;
        o(this, re) && (K(o(this, re)), y(this, re, null)), o(this, W) && (K(o(this, W)), y(this, W, null)), o(this, be) && (K(o(this, be)), y(this, be, null));
        var s = !1,
            i = !1;
        const a = () => {
            if (s) {
                ds();
                return
            }
            s = !0, i && ls(), je.ensure(), y(this, Ze, 0), o(this, be) !== null && rt(o(this, be), () => {
                y(this, be, null)
            }), this.is_pending = this.has_pending_snippet(), y(this, re, j(this, L, $t).call(this, () => (y(this, Qe, !1), ie(() => o(this, Xe).call(this, o(this, te)))))), o(this, De) > 0 ? j(this, L, Jt).call(this) : this.is_pending = !1
        };
        ze(() => {
            try {
                i = !0, r == null || r(t, a), i = !1
            } catch (l) {
                qt(l, o(this, me) && o(this, me).parent)
            }
            n && y(this, be, j(this, L, $t).call(this, () => {
                je.ensure(), y(this, Qe, !0);
                try {
                    return ie(() => {
                        n(o(this, te), () => t, () => a)
                    })
                } catch (l) {
                    return qt(l, o(this, me).parent), null
                } finally {
                    y(this, Qe, !1)
                }
            }))
        })
    }
}
te = new WeakMap, Sr = new WeakMap, ye = new WeakMap, Xe = new WeakMap, me = new WeakMap, re = new WeakMap, W = new WeakMap, be = new WeakMap, Me = new WeakMap, Le = new WeakMap, Ze = new WeakMap, De = new WeakMap, mt = new WeakMap, Qe = new WeakMap, bt = new WeakMap, kt = new WeakMap, Ne = new WeakMap, er = new WeakMap, L = new WeakSet, Ts = function() {
    try {
        y(this, re, ie(() => o(this, Xe).call(this, o(this, te))))
    } catch (t) {
        this.error(t)
    }
}, qs = function() {
    const t = o(this, ye).pending;
    t && (y(this, W, ie(() => t(o(this, te)))), ze(() => {
        var r = j(this, L, wr).call(this);
        y(this, re, j(this, L, $t).call(this, () => (je.ensure(), ie(() => o(this, Xe).call(this, r))))), o(this, De) > 0 ? j(this, L, Jt).call(this) : (rt(o(this, W), () => {
            y(this, W, null)
        }), this.is_pending = !1)
    }))
}, wr = function() {
    var t = o(this, te);
    return this.is_pending && (y(this, Le, tt()), o(this, te).before(o(this, Le)), t = o(this, Le)), t
}, $t = function(t) {
    var r = T,
        n = b,
        s = C;
    Ee(o(this, me)), ae(o(this, me)), Tt(o(this, me).ctx);
    try {
        return t()
    } catch (i) {
        return Fn(i), null
    } finally {
        Ee(r), ae(n), Tt(s)
    }
}, Jt = function() {
    const t = o(this, ye).pending;
    o(this, re) !== null && (y(this, Me, document.createDocumentFragment()), o(this, Me).append(o(this, Le)), ni(o(this, re), o(this, Me))), o(this, W) === null && y(this, W, ie(() => t(o(this, te))))
}, yr = function(t) {
    var r;
    if (!this.has_pending_snippet()) {
        this.parent && j(r = this.parent, L, yr).call(r, t);
        return
    }
    if (y(this, De, o(this, De) + t), o(this, De) === 0) {
        this.is_pending = !1;
        for (const n of o(this, bt)) N(n, z), ve(n);
        for (const n of o(this, kt)) N(n, fe), ve(n);
        o(this, bt).clear(), o(this, kt).clear(), o(this, W) && rt(o(this, W), () => {
            y(this, W, null)
        }), o(this, Me) && (o(this, te).before(o(this, Me)), y(this, Me, null))
    }
};

function Ss(e, t, r, n) {
    const s = Wt() ? Or : Un;
    var i = e.filter(h => !h.settled);
    if (r.length === 0 && i.length === 0) {
        n(t.map(s));
        return
    }
    var a = x,
        l = T,
        f = As(),
        u = i.length === 1 ? i[0].promise : i.length > 1 ? Promise.all(i.map(h => h.promise)) : null;

    function d(h) {
        f();
        try {
            n(h)
        } catch (g) {
            (l.f & Be) === 0 && qt(g, l)
        }
        a == null || a.deactivate(), mr()
    }
    if (r.length === 0) {
        u.then(() => d(t.map(s)));
        return
    }

    function _() {
        f(), Promise.all(r.map(h => Cs(h))).then(h => d([...t.map(s), ...h])).catch(h => qt(h, l))
    }
    u ? u.then(_) : _()
}

function As() {
    var e = T,
        t = b,
        r = C,
        n = x;
    return function(i = !0) {
        Ee(e), ae(t), Tt(r), i && (n == null || n.activate())
    }
}

function mr() {
    Ee(null), ae(null), Tt(null)
}

function Or(e) {
    var t = U | z,
        r = b !== null && (b.f & U) !== 0 ? b : null;
    return T !== null && (T.f |= Ct), {
        ctx: C,
        deps: null,
        effects: null,
        equals: Cn,
        f: t,
        fn: e,
        reactions: null,
        rv: 0,
        v: I,
        wv: 0,
        parent: r ?? T,
        ac: null
    }
}

function Cs(e, t, r) {
    let n = T;
    n === null && Xi();
    var s = n.b,
        i = void 0,
        a = st(I),
        l = !b,
        f = new Map;
    return Us(() => {
        var g;
        var u = Tn();
        i = u.promise;
        try {
            Promise.resolve(e()).then(u.resolve, u.reject).then(() => {
                d === x && d.committed && d.deactivate(), mr()
            })
        } catch (v) {
            u.reject(v), mr()
        }
        var d = x;
        if (l) {
            var _ = s.is_rendered();
            s.update_pending_count(1), d.increment(_), (g = f.get(d)) == null || g.reject(dt), f.delete(d), f.set(d, u)
        }
        const h = (v, q = void 0) => {
            if (d.activate(), q) q !== dt && (a.f |= Ue, St(a, q));
            else {
                (a.f & Ue) !== 0 && (a.f ^= Ue), St(a, v);
                for (const [k, R] of f) {
                    if (f.delete(k), k === d) break;
                    R.reject(dt)
                }
            }
            l && (s.update_pending_count(-1), d.decrement(_))
        };
        u.promise.then(h, v => h(null, v || "unknown"))
    }), Jn(() => {
        for (const u of f.values()) u.reject(dt)
    }), new Promise(u => {
        function d(_) {
            function h() {
                _ === i ? u(a) : d(i)
            }
            _.then(h, h)
        }
        d(i)
    })
}

function Un(e) {
    const t = Or(e);
    return t.equals = Mn, t
}

function zn(e) {
    var t = e.effects;
    if (t !== null) {
        e.effects = null;
        for (var r = 0; r < t.length; r += 1) K(t[r])
    }
}

function Ms(e) {
    for (var t = e.parent; t !== null;) {
        if ((t.f & U) === 0) return (t.f & Be) === 0 ? t : null;
        t = t.parent
    }
    return null
}

function Pr(e) {
    var t, r = T;
    Ee(Ms(e));
    try {
        e.f &= ~it, zn(e), t = fi(e)
    } finally {
        Ee(r)
    }
    return t
}

function jn(e) {
    var t = Pr(e);
    if (!e.equals(t) && (e.wv = si(), (!(x != null && x.is_fork) || e.deps === null) && (e.v = t, e.deps === null))) {
        N(e, P);
        return
    }
    lt || (B !== null ? (Dr() || x != null && x.is_fork) && B.set(e, t) : Rr(e))
}
let br = new Set;
const Ve = new Map;
let Vn = !1;

function st(e, t) {
    var r = {
        f: 0,
        v: e,
        reactions: null,
        equals: Cn,
        rv: 0,
        wv: 0
    };
    return r
}

function Oe(e, t) {
    const r = st(e);
    return Vs(r), r
}

function we(e, t = !1, r = !0) {
    var s;
    const n = st(e);
    return t || (n.equals = Mn), Gt && r && C !== null && C.l !== null && ((s = C.l).s ?? (s.s = [])).push(n), n
}

function ct(e, t) {
    return M(e, A(() => c(e))), t
}

function M(e, t, r = !1) {
    b !== null && (!de || (b.f & on) !== 0) && Wt() && (b.f & (U | Re | Nr | on)) !== 0 && (le === null || !Et.call(le, e)) && ss();
    let n = r ? Ot(t) : t;
    return St(e, n)
}

function St(e, t) {
    if (!e.equals(t)) {
        var r = e.v;
        lt ? Ve.set(e, t) : Ve.set(e, r), e.v = t;
        var n = je.ensure();
        if (n.capture(e, r), (e.f & U) !== 0) {
            const s = e;
            (e.f & z) !== 0 && Pr(s), Rr(s)
        }
        e.wv = si(), Hn(e, z), Wt() && T !== null && (T.f & P) !== 0 && (T.f & (he | ft)) === 0 && (ee === null ? Hs([e]) : ee.push(e)), !n.is_fork && br.size > 0 && !Vn && Ns()
    }
    return t
}

function Ns() {
    Vn = !1;
    for (const e of br)(e.f & P) !== 0 && N(e, fe), Mt(e) && At(e);
    br.clear()
}

function It(e) {
    M(e, e.v + 1)
}

function Hn(e, t) {
    var r = e.reactions;
    if (r !== null)
        for (var n = Wt(), s = r.length, i = 0; i < s; i++) {
            var a = r[i],
                l = a.f;
            if (!(!n && a === T)) {
                var f = (l & z) === 0;
                if (f && N(a, t), (l & U) !== 0) {
                    var u = a;
                    B == null || B.delete(u), (l & it) === 0 && (l & se && (a.f |= it), Hn(u, fe))
                } else f && ((l & Re) !== 0 && ue !== null && ue.add(a), ve(a))
            }
        }
}

function Ot(e) {
    if (typeof e != "object" || e === null || pt in e) return e;
    const t = Ar(e);
    if (t !== Wi && t !== Yi) return e;
    var r = new Map,
        n = En(e),
        s = Oe(0),
        i = nt,
        a = l => {
            if (nt === i) return l();
            var f = b,
                u = nt;
            ae(null), vn(i);
            var d = l();
            return ae(f), vn(u), d
        };
    return n && r.set("length", Oe(e.length)), new Proxy(e, {
        defineProperty(l, f, u) {
            (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && ns();
            var d = r.get(f);
            return d === void 0 ? d = a(() => {
                var _ = Oe(u.value);
                return r.set(f, _), _
            }) : M(d, u.value, !0), !0
        },
        deleteProperty(l, f) {
            var u = r.get(f);
            if (u === void 0) {
                if (f in l) {
                    const d = a(() => Oe(I));
                    r.set(f, d), It(s)
                }
            } else M(u, I), It(s);
            return !0
        },
        get(l, f, u) {
            var g;
            if (f === pt) return e;
            var d = r.get(f),
                _ = f in l;
            if (d === void 0 && (!_ || (g = Dt(l, f)) != null && g.writable) && (d = a(() => {
                    var v = Ot(_ ? l[f] : I),
                        q = Oe(v);
                    return q
                }), r.set(f, d)), d !== void 0) {
                var h = c(d);
                return h === I ? void 0 : h
            }
            return Reflect.get(l, f, u)
        },
        getOwnPropertyDescriptor(l, f) {
            var u = Reflect.getOwnPropertyDescriptor(l, f);
            if (u && "value" in u) {
                var d = r.get(f);
                d && (u.value = c(d))
            } else if (u === void 0) {
                var _ = r.get(f),
                    h = _ == null ? void 0 : _.v;
                if (_ !== void 0 && h !== I) return {
                    enumerable: !0,
                    configurable: !0,
                    value: h,
                    writable: !0
                }
            }
            return u
        },
        has(l, f) {
            var h;
            if (f === pt) return !0;
            var u = r.get(f),
                d = u !== void 0 && u.v !== I || Reflect.has(l, f);
            if (u !== void 0 || T !== null && (!d || (h = Dt(l, f)) != null && h.writable)) {
                u === void 0 && (u = a(() => {
                    var g = d ? Ot(l[f]) : I,
                        v = Oe(g);
                    return v
                }), r.set(f, u));
                var _ = c(u);
                if (_ === I) return !1
            }
            return d
        },
        set(l, f, u, d) {
            var Z;
            var _ = r.get(f),
                h = f in l;
            if (n && f === "length")
                for (var g = u; g < _.v; g += 1) {
                    var v = r.get(g + "");
                    v !== void 0 ? M(v, I) : g in l && (v = a(() => Oe(I)), r.set(g + "", v))
                }
            if (_ === void 0)(!h || (Z = Dt(l, f)) != null && Z.writable) && (_ = a(() => Oe(void 0)), M(_, Ot(u)), r.set(f, _));
            else {
                h = _.v !== I;
                var q = a(() => Ot(u));
                M(_, q)
            }
            var k = Reflect.getOwnPropertyDescriptor(l, f);
            if (k != null && k.set && k.set.call(d, u), !h) {
                if (n && typeof f == "string") {
                    var R = r.get("length"),
                        O = Number(f);
                    Number.isInteger(O) && O >= R.v && M(R, O + 1)
                }
                It(s)
            }
            return !0
        },
        ownKeys(l) {
            c(s);
            var f = Reflect.ownKeys(l).filter(_ => {
                var h = r.get(_);
                return h === void 0 || h.v !== I
            });
            for (var [u, d] of r) d.v !== I && !(u in l) && f.push(u);
            return f
        },
        setPrototypeOf() {
            is()
        }
    })
}
var kr, Gn, Wn, Yn;

function Rs() {
    if (kr === void 0) {
        kr = window, Gn = /Firefox/.test(navigator.userAgent);
        var e = Element.prototype,
            t = Node.prototype,
            r = Text.prototype;
        Wn = Dt(t, "firstChild").get, Yn = Dt(t, "nextSibling").get, an(e) && (e.__click = void 0, e.__className = void 0, e.__attributes = null, e.__style = void 0, e.__e = void 0), an(r) && (r.__t = void 0)
    }
}

function tt(e = "") {
    return document.createTextNode(e)
}

function Bt(e) {
    return Wn.call(e)
}

function nr(e) {
    return Yn.call(e)
}

function E(e, t) {
    return Bt(e)
}

function S(e, t = 1, r = !1) {
    let n = e;
    for (; t--;) n = nr(n);
    return n
}

function Fs(e) {
    e.textContent = ""
}

function Kn() {
    return !1
}

function Lr(e) {
    var t = b,
        r = T;
    ae(null), Ee(null);
    try {
        return e()
    } finally {
        ae(t), Ee(r)
    }
}

function $n(e) {
    T === null && (b === null && ts(), es()), lt && Qi()
}

function Os(e, t) {
    var r = t.last;
    r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e)
}

function Te(e, t, r) {
    var n = T;
    n !== null && (n.f & X) !== 0 && (e |= X);
    var s = {
        ctx: C,
        deps: null,
        nodes: null,
        f: e | z | se,
        first: null,
        fn: t,
        last: null,
        next: null,
        parent: n,
        b: n && n.b,
        prev: null,
        teardown: null,
        wv: 0,
        ac: null
    };
    if (r) try {
        At(s), s.f |= Mr
    } catch (l) {
        throw K(s), l
    } else t !== null && ve(s);
    var i = s;
    if (r && i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & Ct) === 0 && (i = i.first, (e & Re) !== 0 && (e & xt) !== 0 && i !== null && (i.f |= xt)), i !== null && (i.parent = n, n !== null && Os(i, n), b !== null && (b.f & U) !== 0 && (e & ft) === 0)) {
        var a = b;
        (a.effects ?? (a.effects = [])).push(i)
    }
    return s
}

function Dr() {
    return b !== null && !de
}

function Jn(e) {
    const t = Te(Ht, null, !1);
    return N(t, P), t.teardown = e, t
}

function Er(e) {
    $n();
    var t = T.f,
        r = !b && (t & he) !== 0 && (t & Mr) === 0;
    if (r) {
        var n = C;
        (n.e ?? (n.e = [])).push(e)
    } else return Xn(e)
}

function Xn(e) {
    return Te(Zt | An, e, !1)
}

function Ps(e) {
    return $n(), Te(Ht | An, e, !0)
}

function Ls(e) {
    je.ensure();
    const t = Te(ft | Ct, e, !0);
    return (r = {}) => new Promise(n => {
        r.outro ? rt(t, () => {
            K(t), n(void 0)
        }) : (K(t), n(void 0))
    })
}

function Ds(e) {
    return Te(Zt, e, !1)
}

function Is(e, t) {
    var r = C,
        n = {
            effect: null,
            ran: !1,
            deps: e
        };
    r.l.$.push(n), n.effect = ir(() => {
        e(), !n.ran && (n.ran = !0, A(t))
    })
}

function Bs() {
    var e = C;
    ir(() => {
        for (var t of e.l.$) {
            t.deps();
            var r = t.effect;
            (r.f & P) !== 0 && r.deps !== null && N(r, fe), Mt(r) && At(r), t.ran = !1
        }
    })
}

function Us(e) {
    return Te(Nr | Ct, e, !0)
}

function ir(e, t = 0) {
    return Te(Ht | t, e, !0)
}

function We(e, t = [], r = [], n = []) {
    Ss(n, t, r, s => {
        Te(Ht, () => e(...s.map(c)), !0)
    })
}

function Ir(e, t = 0) {
    var r = Te(Re | t, e, !0);
    return r
}

function ie(e) {
    return Te(he | Ct, e, !0)
}

function Zn(e) {
    var t = e.teardown;
    if (t !== null) {
        const r = lt,
            n = b;
        cn(!0), ae(null);
        try {
            t.call(null)
        } finally {
            cn(r), ae(n)
        }
    }
}

function Qn(e, t = !1) {
    var r = e.first;
    for (e.first = e.last = null; r !== null;) {
        const s = r.ac;
        s !== null && Lr(() => {
            s.abort(dt)
        });
        var n = r.next;
        (r.f & ft) !== 0 ? r.parent = null : K(r, t), r = n
    }
}

function zs(e) {
    for (var t = e.first; t !== null;) {
        var r = t.next;
        (t.f & he) === 0 && K(t), t = r
    }
}

function K(e, t = !0) {
    var r = !1;
    (t || (e.f & Sn) !== 0) && e.nodes !== null && e.nodes.end !== null && (js(e.nodes.start, e.nodes.end), r = !0), Qn(e, t && !r), Qt(e, 0), N(e, Be);
    var n = e.nodes && e.nodes.t;
    if (n !== null)
        for (const i of n) i.stop();
    Zn(e);
    var s = e.parent;
    s !== null && s.first !== null && ei(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = null
}

function js(e, t) {
    for (; e !== null;) {
        var r = e === t ? null : nr(e);
        e.remove(), e = r
    }
}

function ei(e) {
    var t = e.parent,
        r = e.prev,
        n = e.next;
    r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r))
}

function rt(e, t, r = !0) {
    var n = [];
    ti(e, n, !0);
    var s = () => {
            r && K(e), t && t()
        },
        i = n.length;
    if (i > 0) {
        var a = () => --i || s();
        for (var l of n) l.out(a)
    } else s()
}

function ti(e, t, r) {
    if ((e.f & X) === 0) {
        e.f ^= X;
        var n = e.nodes && e.nodes.t;
        if (n !== null)
            for (const l of n)(l.is_global || r) && t.push(l);
        for (var s = e.first; s !== null;) {
            var i = s.next,
                a = (s.f & xt) !== 0 || (s.f & he) !== 0 && (e.f & Re) !== 0;
            ti(s, t, a ? r : !1), s = i
        }
    }
}

function Br(e) {
    ri(e, !0)
}

function ri(e, t) {
    if ((e.f & X) !== 0) {
        e.f ^= X, (e.f & P) === 0 && (N(e, z), ve(e));
        for (var r = e.first; r !== null;) {
            var n = r.next,
                s = (r.f & xt) !== 0 || (r.f & he) !== 0;
            ri(r, s ? t : !1), r = n
        }
        var i = e.nodes && e.nodes.t;
        if (i !== null)
            for (const a of i)(a.is_global || t) && a.in()
    }
}

function ni(e, t) {
    if (e.nodes)
        for (var r = e.nodes.start, n = e.nodes.end; r !== null;) {
            var s = r === n ? null : nr(r);
            t.append(r), r = s
        }
}
let Xt = !1,
    lt = !1;

function cn(e) {
    lt = e
}
let b = null,
    de = !1;

function ae(e) {
    b = e
}
let T = null;

function Ee(e) {
    T = e
}
let le = null;

function Vs(e) {
    b !== null && (le === null ? le = [e] : le.push(e))
}
let Y = null,
    $ = 0,
    ee = null;

function Hs(e) {
    ee = e
}
let ii = 1,
    Ke = 0,
    nt = Ke;

function vn(e) {
    nt = e
}

function si() {
    return ++ii
}

function Mt(e) {
    var t = e.f;
    if ((t & z) !== 0) return !0;
    if (t & U && (e.f &= ~it), (t & fe) !== 0) {
        for (var r = e.deps, n = r.length, s = 0; s < n; s++) {
            var i = r[s];
            if (Mt(i) && jn(i), i.wv > e.wv) return !0
        }(t & se) !== 0 && B === null && N(e, P)
    }
    return !1
}

function li(e, t, r = !0) {
    var n = e.reactions;
    if (n !== null && !(le !== null && Et.call(le, e)))
        for (var s = 0; s < n.length; s++) {
            var i = n[s];
            (i.f & U) !== 0 ? li(i, t, !1) : t === i && (r ? N(i, z) : (i.f & P) !== 0 && N(i, fe), ve(i))
        }
}

function fi(e) {
    var q;
    var t = Y,
        r = $,
        n = ee,
        s = b,
        i = le,
        a = C,
        l = de,
        f = nt,
        u = e.f;
    Y = null, $ = 0, ee = null, b = (u & (he | ft)) === 0 ? e : null, le = null, Tt(e.ctx), de = !1, nt = ++Ke, e.ac !== null && (Lr(() => {
        e.ac.abort(dt)
    }), e.ac = null);
    try {
        e.f |= hr;
        var d = e.fn,
            _ = d(),
            h = e.deps,
            g = x == null ? void 0 : x.is_fork;
        if (Y !== null) {
            var v;
            if (g || Qt(e, $), h !== null && $ > 0)
                for (h.length = $ + Y.length, v = 0; v < Y.length; v++) h[$ + v] = Y[v];
            else e.deps = h = Y;
            if (Dr() && (e.f & se) !== 0)
                for (v = $; v < h.length; v++)((q = h[v]).reactions ?? (q.reactions = [])).push(e)
        } else !g && h !== null && $ < h.length && (Qt(e, $), h.length = $);
        if (Wt() && ee !== null && !de && h !== null && (e.f & (U | fe | z)) === 0)
            for (v = 0; v < ee.length; v++) li(ee[v], e);
        if (s !== null && s !== e) {
            if (Ke++, s.deps !== null)
                for (let k = 0; k < r; k += 1) s.deps[k].rv = Ke;
            if (t !== null)
                for (const k of t) k.rv = Ke;
            ee !== null && (n === null ? n = ee : n.push(...ee))
        }
        return (e.f & Ue) !== 0 && (e.f ^= Ue), _
    } catch (k) {
        return Fn(k)
    } finally {
        e.f ^= hr, Y = t, $ = r, ee = n, b = s, le = i, Tt(a), de = l, nt = f
    }
}

function Gs(e, t) {
    let r = t.reactions;
    if (r !== null) {
        var n = Hi.call(r, e);
        if (n !== -1) {
            var s = r.length - 1;
            s === 0 ? r = t.reactions = null : (r[n] = r[s], r.pop())
        }
    }
    if (r === null && (t.f & U) !== 0 && (Y === null || !Et.call(Y, t))) {
        var i = t;
        (i.f & se) !== 0 && (i.f ^= se, i.f &= ~it), Rr(i), zn(i), Qt(i, 0)
    }
}

function Qt(e, t) {
    var r = e.deps;
    if (r !== null)
        for (var n = t; n < r.length; n++) Gs(e, r[n])
}

function At(e) {
    var t = e.f;
    if ((t & Be) === 0) {
        N(e, P);
        var r = T,
            n = Xt;
        T = e, Xt = !0;
        try {
            (t & (Re | qn)) !== 0 ? zs(e) : Qn(e), Zn(e);
            var s = fi(e);
            e.teardown = typeof s == "function" ? s : null, e.wv = ii;
            var i;
            vr && ps && (e.f & z) !== 0 && e.deps
        } finally {
            Xt = n, T = r
        }
    }
}

function c(e) {
    var t = e.f,
        r = (t & U) !== 0;
    if (b !== null && !de) {
        var n = T !== null && (T.f & Be) !== 0;
        if (!n && (le === null || !Et.call(le, e))) {
            var s = b.deps;
            if ((b.f & hr) !== 0) e.rv < Ke && (e.rv = Ke, Y === null && s !== null && s[$] === e ? $++ : Y === null ? Y = [e] : Y.push(e));
            else {
                (b.deps ?? (b.deps = [])).push(e);
                var i = e.reactions;
                i === null ? e.reactions = [b] : Et.call(i, b) || i.push(b)
            }
        }
    }
    if (lt && Ve.has(e)) return Ve.get(e);
    if (r) {
        var a = e;
        if (lt) {
            var l = a.v;
            return ((a.f & P) === 0 && a.reactions !== null || oi(a)) && (l = Pr(a)), Ve.set(a, l), l
        }
        var f = (a.f & se) === 0 && !de && b !== null && (Xt || (b.f & se) !== 0),
            u = a.deps === null;
        Mt(a) && (f && (a.f |= se), jn(a)), f && !u && ai(a)
    }
    if (B != null && B.has(e)) return B.get(e);
    if ((e.f & Ue) !== 0) throw e.v;
    return e.v
}

function ai(e) {
    if (e.deps !== null) {
        e.f |= se;
        for (const t of e.deps)(t.reactions ?? (t.reactions = [])).push(e), (t.f & U) !== 0 && (t.f & se) === 0 && ai(t)
    }
}

function oi(e) {
    if (e.v === I) return !0;
    if (e.deps === null) return !1;
    for (const t of e.deps)
        if (Ve.has(t) || (t.f & U) !== 0 && oi(t)) return !0;
    return !1
}

function A(e) {
    var t = de;
    try {
        return de = !0, e()
    } finally {
        de = t
    }
}

function Ws(e) {
    if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
        if (pt in e) xr(e);
        else if (!Array.isArray(e))
            for (let t in e) {
                const r = e[t];
                typeof r == "object" && r && pt in r && xr(r)
            }
    }
}

function xr(e, t = new Set) {
    if (typeof e == "object" && e !== null && !(e instanceof EventTarget) && !t.has(e)) {
        t.add(e), e instanceof Date && e.getTime();
        for (let n in e) try {
            xr(e[n], t)
        } catch {}
        const r = Ar(e);
        if (r !== Object.prototype && r !== Array.prototype && r !== Map.prototype && r !== Set.prototype && r !== Date.prototype) {
            const n = xn(r);
            for (let s in n) {
                const i = n[s].get;
                if (i) try {
                    i.call(e)
                } catch {}
            }
        }
    }
}
const Ys = ["touchstart", "touchmove"];

function Ks(e) {
    return Ys.includes(e)
}
const $s = new Set,
    dn = new Set;

function Js(e, t, r, n = {}) {
    function s(i) {
        if (n.capture || Pt.call(t, i), !i.cancelBubble) return Lr(() => r == null ? void 0 : r.call(this, i))
    }
    return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? ze(() => {
        t.addEventListener(e, s, n)
    }) : t.addEventListener(e, s, n), s
}

function V(e, t, r, n, s) {
    var i = {
            capture: n,
            passive: s
        },
        a = Js(e, t, r, i);
    (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Jn(() => {
        t.removeEventListener(e, a, i)
    })
}
let hn = null;

function Pt(e) {
    var k;
    var t = this,
        r = t.ownerDocument,
        n = e.type,
        s = ((k = e.composedPath) == null ? void 0 : k.call(e)) || [],
        i = s[0] || e.target;
    hn = e;
    var a = 0,
        l = hn === e && e.__root;
    if (l) {
        var f = s.indexOf(l);
        if (f !== -1 && (t === document || t === window)) {
            e.__root = t;
            return
        }
        var u = s.indexOf(t);
        if (u === -1) return;
        f <= u && (a = f)
    }
    if (i = s[a] || e.target, i !== t) {
        Gi(e, "currentTarget", {
            configurable: !0,
            get() {
                return i || r
            }
        });
        var d = b,
            _ = T;
        ae(null), Ee(null);
        try {
            for (var h, g = []; i !== null;) {
                var v = i.assignedSlot || i.parentNode || i.host || null;
                try {
                    var q = i["__" + n];
                    q != null && (!i.disabled || e.target === i) && q.call(i, e)
                } catch (R) {
                    h ? g.push(R) : h = R
                }
                if (e.cancelBubble || v === t || v === null) break;
                i = v
            }
            if (h) {
                for (let R of g) queueMicrotask(() => {
                    throw R
                });
                throw h
            }
        } finally {
            e.__root = t, delete e.currentTarget, ae(d), Ee(_)
        }
    }
}

function ui(e) {
    var t = document.createElement("template");
    return t.innerHTML = e.replaceAll("<!>", "<!---->"), t.content
}

function Tr(e, t) {
    var r = T;
    r.nodes === null && (r.nodes = {
        start: e,
        end: t,
        a: null,
        t: null
    })
}

function qe(e, t) {
    var r = (t & us) !== 0,
        n = (t & cs) !== 0,
        s, i = !e.startsWith("<!>");
    return () => {
        s === void 0 && (s = ui(i ? e : "<!>" + e), r || (s = Bt(s)));
        var a = n || Gn ? document.importNode(s, !0) : s.cloneNode(!0);
        if (r) {
            var l = Bt(a),
                f = a.lastChild;
            Tr(l, f)
        } else Tr(a, a);
        return a
    }
}

function Xs(e, t, r = "svg") {
    var n = !e.startsWith("<!>"),
        s = `<${r}>${n?e:"<!>"+e}</${r}>`,
        i;
    return () => {
        if (!i) {
            var a = ui(s),
                l = Bt(a);
            i = Bt(l)
        }
        var f = i.cloneNode(!0);
        return Tr(f, f), f
    }
}

function sr(e, t) {
    return Xs(e, t, "svg")
}

function G(e, t) {
    e !== null && e.before(t)
}

function ge(e, t) {
    var r = t == null ? "" : typeof t == "object" ? t + "" : t;
    r !== (e.__t ?? (e.__t = e.nodeValue)) && (e.__t = r, e.nodeValue = r + "")
}

function Zs(e, t) {
    return Qs(e, t)
}
const vt = new Map;

function Qs(e, {
    target: t,
    anchor: r,
    props: n = {},
    events: s,
    context: i,
    intro: a = !0
}) {
    Rs();
    var l = new Set,
        f = _ => {
            for (var h = 0; h < _.length; h++) {
                var g = _[h];
                if (!l.has(g)) {
                    l.add(g);
                    var v = Ks(g);
                    t.addEventListener(g, Pt, {
                        passive: v
                    });
                    var q = vt.get(g);
                    q === void 0 ? (document.addEventListener(g, Pt, {
                        passive: v
                    }), vt.set(g, 1)) : vt.set(g, q + 1)
                }
            }
        };
    f(rr($s)), dn.add(f);
    var u = void 0,
        d = Ls(() => {
            var _ = r ?? t.appendChild(tt());
            return Es(_, {
                pending: () => {}
            }, h => {
                Nn({});
                var g = C;
                i && (g.c = i), s && (n.$$events = s), u = e(h, n) || {}, Rn()
            }), () => {
                var v;
                for (var h of l) {
                    t.removeEventListener(h, Pt);
                    var g = vt.get(h);
                    --g === 0 ? (document.removeEventListener(h, Pt), vt.delete(h)) : vt.set(h, g)
                }
                dn.delete(f), _ !== r && ((v = _.parentNode) == null || v.removeChild(_))
            }
        });
    return el.set(u, d), u
}
let el = new WeakMap;
var ce, ke, J, et, jt, Vt, tr;
class tl {
    constructor(t, r = !0) {
        _e(this, "anchor");
        m(this, ce, new Map);
        m(this, ke, new Map);
        m(this, J, new Map);
        m(this, et, new Set);
        m(this, jt, !0);
        m(this, Vt, () => {
            var t = x;
            if (o(this, ce).has(t)) {
                var r = o(this, ce).get(t),
                    n = o(this, ke).get(r);
                if (n) Br(n), o(this, et).delete(r);
                else {
                    var s = o(this, J).get(r);
                    s && (o(this, ke).set(r, s.effect), o(this, J).delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), n = s.effect)
                }
                for (const [i, a] of o(this, ce)) {
                    if (o(this, ce).delete(i), i === t) break;
                    const l = o(this, J).get(a);
                    l && (K(l.effect), o(this, J).delete(a))
                }
                for (const [i, a] of o(this, ke)) {
                    if (i === r || o(this, et).has(i)) continue;
                    const l = () => {
                        if (Array.from(o(this, ce).values()).includes(i)) {
                            var u = document.createDocumentFragment();
                            ni(a, u), u.append(tt()), o(this, J).set(i, {
                                effect: a,
                                fragment: u
                            })
                        } else K(a);
                        o(this, et).delete(i), o(this, ke).delete(i)
                    };
                    o(this, jt) || !n ? (o(this, et).add(i), rt(a, l, !1)) : l()
                }
            }
        });
        m(this, tr, t => {
            o(this, ce).delete(t);
            const r = Array.from(o(this, ce).values());
            for (const [n, s] of o(this, J)) r.includes(n) || (K(s.effect), o(this, J).delete(n))
        });
        this.anchor = t, y(this, jt, r)
    }
    ensure(t, r) {
        var n = x,
            s = Kn();
        if (r && !o(this, ke).has(t) && !o(this, J).has(t))
            if (s) {
                var i = document.createDocumentFragment(),
                    a = tt();
                i.append(a), o(this, J).set(t, {
                    effect: ie(() => r(a)),
                    fragment: i
                })
            } else o(this, ke).set(t, ie(() => r(this.anchor)));
        if (o(this, ce).set(n, t), s) {
            for (const [l, f] of o(this, ke)) l === t ? n.unskip_effect(f) : n.skip_effect(f);
            for (const [l, f] of o(this, J)) l === t ? n.unskip_effect(f.effect) : n.skip_effect(f.effect);
            n.oncommit(o(this, Vt)), n.ondiscard(o(this, tr))
        } else o(this, Vt).call(this)
    }
}
ce = new WeakMap, ke = new WeakMap, J = new WeakMap, et = new WeakMap, jt = new WeakMap, Vt = new WeakMap, tr = new WeakMap;

function Ye(e, t, r = !1) {
    var n = new tl(e),
        s = r ? xt : 0;

    function i(a, l) {
        n.ensure(a, l)
    }
    Ir(() => {
        var a = !1;
        t((l, f = !0) => {
            a = !0, i(f, l)
        }), a || i(!1, null)
    }, s)
}

function ur(e, t) {
    return t
}

function rl(e, t, r) {
    for (var n = [], s = t.length, i, a = t.length, l = 0; l < s; l++) {
        let _ = t[l];
        rt(_, () => {
            if (i) {
                if (i.pending.delete(_), i.done.add(_), i.pending.size === 0) {
                    var h = e.outrogroups;
                    qr(rr(i.done)), h.delete(i), h.size === 0 && (e.outrogroups = null)
                }
            } else a -= 1
        }, !1)
    }
    if (a === 0) {
        var f = n.length === 0 && r !== null;
        if (f) {
            var u = r,
                d = u.parentNode;
            Fs(d), d.append(u), e.items.clear()
        }
        qr(t, !f)
    } else i = {
        pending: new Set(t),
        done: new Set
    }, (e.outrogroups ?? (e.outrogroups = new Set)).add(i)
}

function qr(e, t = !0) {
    for (var r = 0; r < e.length; r++) K(e[r], t)
}
var pn;

function cr(e, t, r, n, s, i = null) {
    var a = e,
        l = new Map;
    {
        var f = e;
        a = f.appendChild(tt())
    }
    var u = null,
        d = Un(() => {
            var k = r();
            return En(k) ? k : k == null ? [] : rr(k)
        }),
        _, h = !0;

    function g() {
        q.fallback = u, nl(q, _, a, t, n), u !== null && (_.length === 0 ? (u.f & Ie) === 0 ? Br(u) : (u.f ^= Ie, Lt(u, null, a)) : rt(u, () => {
            u = null
        }))
    }
    var v = Ir(() => {
            _ = c(d);
            for (var k = _.length, R = new Set, O = x, Z = Kn(), Q = 0; Q < k; Q += 1) {
                var pe = _[Q],
                    Fe = n(pe, Q),
                    H = h ? null : l.get(Fe);
                H ? (H.v && St(H.v, pe), H.i && St(H.i, Q), Z && O.unskip_effect(H.e)) : (H = il(l, h ? a : pn ?? (pn = tt()), pe, Fe, Q, s, t, r), h || (H.e.f |= Ie), l.set(Fe, H)), R.add(Fe)
            }
            if (k === 0 && i && !u && (h ? u = ie(() => i(a)) : (u = ie(() => i(pn ?? (pn = tt()))), u.f |= Ie)), k > R.size && Zi(), !h)
                if (Z) {
                    for (const [Se, oe] of l) R.has(Se) || O.skip_effect(oe.e);
                    O.oncommit(g), O.ondiscard(() => {})
                } else g();
            c(d)
        }),
        q = {
            effect: v,
            items: l,
            outrogroups: null,
            fallback: u
        };
    h = !1
}

function Rt(e) {
    for (; e !== null && (e.f & he) === 0;) e = e.next;
    return e
}

function nl(e, t, r, n, s) {
    var Se;
    var i = t.length,
        a = e.items,
        l = Rt(e.effect.first),
        f, u = null,
        d = [],
        _ = [],
        h, g, v, q;
    for (q = 0; q < i; q += 1) {
        if (h = t[q], g = s(h, q), v = a.get(g).e, e.outrogroups !== null)
            for (const oe of e.outrogroups) oe.pending.delete(v), oe.done.delete(v);
        if ((v.f & Ie) !== 0)
            if (v.f ^= Ie, v === l) Lt(v, null, r);
            else {
                var k = u ? u.next : l;
                v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Pe(e, u, v), Pe(e, v, k), Lt(v, k, r), u = v, d = [], _ = [], l = Rt(u.next);
                continue
            } if ((v.f & X) !== 0 && Br(v), v !== l) {
            if (f !== void 0 && f.has(v)) {
                if (d.length < _.length) {
                    var R = _[0],
                        O;
                    u = R.prev;
                    var Z = d[0],
                        Q = d[d.length - 1];
                    for (O = 0; O < d.length; O += 1) Lt(d[O], R, r);
                    for (O = 0; O < _.length; O += 1) f.delete(_[O]);
                    Pe(e, Z.prev, Q.next), Pe(e, u, Z), Pe(e, Q, R), l = R, u = Q, q -= 1, d = [], _ = []
                } else f.delete(v), Lt(v, l, r), Pe(e, v.prev, v.next), Pe(e, v, u === null ? e.effect.first : u.next), Pe(e, u, v), u = v;
                continue
            }
            for (d = [], _ = []; l !== null && l !== v;)(f ?? (f = new Set)).add(l), _.push(l), l = Rt(l.next);
            if (l === null) continue
        }(v.f & Ie) === 0 && d.push(v), u = v, l = Rt(v.next)
    }
    if (e.outrogroups !== null) {
        for (const oe of e.outrogroups) oe.pending.size === 0 && (qr(rr(oe.done)), (Se = e.outrogroups) == null || Se.delete(oe));
        e.outrogroups.size === 0 && (e.outrogroups = null)
    }
    if (l !== null || f !== void 0) {
        var pe = [];
        if (f !== void 0)
            for (v of f)(v.f & X) === 0 && pe.push(v);
        for (; l !== null;)(l.f & X) === 0 && l !== e.fallback && pe.push(l), l = Rt(l.next);
        var Fe = pe.length;
        if (Fe > 0) {
            var H = i === 0 ? r : null;
            rl(e, pe, H)
        }
    }
}

function il(e, t, r, n, s, i, a, l) {
    var f = (a & fs) !== 0 ? (a & os) === 0 ? we(r, !1, !1) : st(r) : null,
        u = (a & as) !== 0 ? st(s) : null;
    return {
        v: f,
        i: u,
        e: ie(() => (i(t, f ?? r, u ?? s, l), () => {
            e.delete(n)
        }))
    }
}

function Lt(e, t, r) {
    if (e.nodes)
        for (var n = e.nodes.start, s = e.nodes.end, i = t && (t.f & Ie) === 0 ? t.nodes.start : r; n !== null;) {
            var a = nr(n);
            if (i.before(n), n === s) return;
            n = a
        }
}

function Pe(e, t, r) {
    t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t
}
const _n = [...` 	
\r\f \v\uFEFF`];

function sl(e, t, r) {
    var n = "" + e;
    if (r) {
        for (var s in r)
            if (r[s]) n = n ? n + " " + s : s;
            else if (n.length)
            for (var i = s.length, a = 0;
                (a = n.indexOf(s, a)) >= 0;) {
                var l = a + i;
                (a === 0 || _n.includes(n[a - 1])) && (l === n.length || _n.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1): a = l
            }
    }
    return n === "" ? null : n
}

function gn(e, t, r, n, s, i) {
    var a = e.__className;
    if (a !== r || a === void 0) {
        var l = sl(r, n, i);
        l == null ? e.removeAttribute("class") : e.className = l, e.__className = r
    } else if (i && s !== i)
        for (var f in i) {
            var u = !!i[f];
            (s == null || u !== !!s[f]) && e.classList.toggle(f, u)
        }
    return i
}
const ll = Symbol("is custom element"),
    fl = Symbol("is html");

function wn(e, t) {
    var r = ci(e);
    r.value === (r.value = t ?? void 0) || e.value === t && (t !== 0 || e.nodeName !== "PROGRESS") || (e.value = t ?? "")
}

function Ft(e, t, r, n) {
    var s = ci(e);
    s[t] !== (s[t] = r) && (t === "loading" && (e[$i] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && al(e).includes(t) ? e[t] = r : e.setAttribute(t, r))
}

function ci(e) {
    return e.__attributes ?? (e.__attributes = {
        [ll]: e.nodeName.includes("-"),
        [fl]: e.namespaceURI === vs
    })
}
var yn = new Map;

function al(e) {
    var t = e.getAttribute("is") || e.nodeName,
        r = yn.get(t);
    if (r) return r;
    yn.set(t, r = []);
    for (var n, s = e, i = Element.prototype; i !== s;) {
        n = xn(s);
        for (var a in n) n[a].set && r.push(a);
        s = Ar(s)
    }
    return r
}

function mn(e, t) {
    return e === t || (e == null ? void 0 : e[pt]) === t
}

function ol(e = {}, t, r, n) {
    return Ds(() => {
        var s, i;
        return ir(() => {
            s = i, i = [], A(() => {
                e !== r(...i) && (t(e, ...i), s && mn(r(...s), e) && t(null, ...s))
            })
        }), () => {
            ze(() => {
                i && mn(r(...i), e) && t(null, ...i)
            })
        }
    }), e
}

function ul(e = !1) {
    const t = C,
        r = t.l.u;
    if (!r) return;
    let n = () => Ws(t.s);
    if (e) {
        let s = 0,
            i = {};
        const a = Or(() => {
            let l = !1;
            const f = t.s;
            for (const u in f) f[u] !== i[u] && (i[u] = f[u], l = !0);
            return l && s++, s
        });
        n = () => c(a)
    }
    r.b.length && Ps(() => {
        bn(t, n), dr(r.b)
    }), Er(() => {
        const s = A(() => r.m.map(Ki));
        return () => {
            for (const i of s) typeof i == "function" && i()
        }
    }), r.a.length && Er(() => {
        bn(t, n), dr(r.a)
    })
}

function bn(e, t) {
    if (e.l.s)
        for (const r of e.l.s) c(r);
    t()
}

function cl(e) {
    C === null && Ji(), Gt && C.l !== null ? vl(C).m.push(e) : Er(() => {
        const t = A(e);
        if (typeof t == "function") return t
    })
}

function vl(e) {
    var t = e.l;
    return t.u ?? (t.u = {
        a: [],
        b: [],
        m: []
    })
}
const dl = "5";
var kn;
typeof window < "u" && ((kn = window.__svelte ?? (window.__svelte = {})).v ?? (kn.v = new Set)).add(dl);
_s();
var hl = qe('<img class="member-avatar svelte-g0kq5f"/>'),
    pl = qe('<div class="member-avatar member-avatar-fallback svelte-g0kq5f"> </div>'),
    _l = qe('<div class="team-member svelte-g0kq5f"><!> <div class="member-details svelte-g0kq5f"><span class="member-name svelte-g0kq5f"> </span> <span class="member-role svelte-g0kq5f"> </span></div></div>'),
    gl = qe('<div class="glass-card svelte-g0kq5f"><div class="card-label svelte-g0kq5f">PROJECT TEAM</div> <div class="team-list svelte-g0kq5f"></div></div>'),
    wl = qe('<div class="glass-card svelte-g0kq5f"><div class="card-label svelte-g0kq5f"> </div> <p class="discord-desc svelte-g0kq5f"> </p> <div class="discord-actions svelte-g0kq5f"><button class="btn-go svelte-g0kq5f">Go</button> <button class="btn-cancel svelte-g0kq5f">Cancel</button></div></div>'),
    yl = qe('<div class="rule-card svelte-g0kq5f"><div class="rule-number svelte-g0kq5f"></div> <p class="rule-text svelte-g0kq5f"> </p></div>'),
    ml = qe('<div class="rules-scroll svelte-g0kq5f"></div>'),
    bl = qe('<div class="gallery-item svelte-g0kq5f"><img alt="Gallery" class="gallery-img svelte-g0kq5f"/></div>'),
    kl = qe('<div class="gallery-grid svelte-g0kq5f"></div>'),
    El = sr('<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>'),
    xl = sr('<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><polygon points="6,3 20,12 6,21"></polygon></svg>'),
    Tl = sr('<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path></svg>'),
    ql = sr('<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path></svg>'),
    Sl = qe('<main class="screen svelte-g0kq5f"><video class="bg-video svelte-g0kq5f" loop="" playsinline="" autoplay=""></video> <div class="overlay-dark svelte-g0kq5f"></div> <div class="overlay-red svelte-g0kq5f"></div> <div class="left-panel svelte-g0kq5f"><img src="https://cdn.discordapp.com/attachments/1248055512411406387/1510423511339106385/Rnn.png?ex=6a240343&is=6a22b1c3&hm=bd6804b2ba068c15360facbd0352d48aba6f04aee42267f349073a12342e48a2&" alt="Rnn Logo" class="logo svelte-g0kq5f"/> <div class="left-content svelte-g0kq5f"><h1 class="server-title svelte-g0kq5f"> </h1> <p class="server-desc svelte-g0kq5f"> </p> <!> <!></div></div> <div class="right-panel svelte-g0kq5f"><div class="right-tabs svelte-g0kq5f"><button>Rules</button> <button>Gallery</button></div> <div class="right-content svelte-g0kq5f"><!> <!></div></div> <div class="top-links svelte-g0kq5f"><button class="icon-btn svelte-g0kq5f" title="Discord"><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"></path></svg></button> <button class="icon-btn svelte-g0kq5f" title="Store"><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM7.16 14.26l.04-.12.94-1.7h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20.04 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25z"></path></svg></button></div> <div class="player-card svelte-g0kq5f"><div class="player-inner svelte-g0kq5f"><img alt="Cover" class="player-cover svelte-g0kq5f"/> <div class="player-info svelte-g0kq5f"><p class="player-title svelte-g0kq5f"> </p> <p class="player-artist svelte-g0kq5f"> </p></div> <div class="player-controls svelte-g0kq5f"><button class="control-btn svelte-g0kq5f" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><polygon points="19,20 9,12 19,4"></polygon><line x1="5" y1="19" x2="5" y2="5"></line></svg></button> <button class="play-btn svelte-g0kq5f" aria-label="Play"><!></button> <button class="control-btn svelte-g0kq5f" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><polygon points="5,4 15,12 5,20"></polygon><line x1="19" y1="5" x2="19" y2="19"></line></svg></button></div> <div class="player-progress-area svelte-g0kq5f"><input type="range" min="0" max="100" step="0.1" class="progress-slider svelte-g0kq5f"/></div> <div class="player-volume svelte-g0kq5f"><button class="volume-btn svelte-g0kq5f" aria-label="Mute"><!></button> <input type="range" min="0" max="1" step="0.01" class="volume-slider svelte-g0kq5f"/></div></div></div></main>', 2);

function Al(e, t) {
    Nn(t, !1);
    const r = we();
    let n = we(!0),
        s = we(!1),
        i = we(.5),
        a = we(0),
        l = we(),
        f = we(null),
        u = we(0),
        d = we("rules");

    function _(p) {
        window.invokeNative ? window.invokeNative("openUrl", p) : window.open(p, "_blank")
    }
    cl(async () => {
        try {
            const p = await fetch("https://raw.githubusercontent.com/rsav11/RnnConfig/refs/heads/main/config.json");
            M(f, await p.json())
        } catch {
            M(f, {
                serverName: "Rnn:Fivem",
                description: "Rnn:Fivem Loading Screen The Five Boroughs Inspired",
                discordUrl: "#",
                tebexUrl: "#",
                discordCard: null,
                team: [],
                rules: [],
                gallery: [],
                music: [{
                    title: "Unknown",
                    artist: "Unknown",
                    cover: "/cover.jpg",
                    src: "/video.mp4"
                }]
            })
        }
        c(f).music && c(f).music.length > 0 && M(u, Math.floor(Math.random() * c(f).music.length)), c(l) && (ct(l, c(l).volume = c(i)), c(l).play().catch(() => {}))
    });

    function h() {
        if (!c(l) || !c(r)) return;
        const p = c(n);
        ct(l, c(l).src = c(r).src), c(l).load(), p && c(l).play().catch(() => {})
    }

    function g() {
        var p, w;
        (w = (p = c(f)) == null ? void 0 : p.music) != null && w.length && (M(u, (c(u) - 1 + c(f).music.length) % c(f).music.length), h())
    }

    function v() {
        var p, w;
        (w = (p = c(f)) == null ? void 0 : p.music) != null && w.length && (M(u, (c(u) + 1) % c(f).music.length), h())
    }

    function q() {
        M(n, !c(n)), c(n) ? c(l).play() : c(l).pause()
    }

    function k() {
        M(s, !c(s)), ct(l, c(l).muted = c(s))
    }

    function R(p) {
        M(i, p.target.value), ct(l, c(l).volume = c(i))
    }

    function O() {
        Z || M(a, c(l).currentTime / c(l).duration * 100 || 0)
    }
    let Z = !1;

    function Q(p) {
        M(a, p.target.value), c(l) && c(l).duration && ct(l, c(l).currentTime = c(a) / 100 * c(l).duration)
    }

    function pe() {
        Z = !0
    }

    function Fe() {
        Z = !1
    }
    Is(() => (c(f), c(u)), () => {
        var p, w;
        M(r, ((w = (p = c(f)) == null ? void 0 : p.music) == null ? void 0 : w[c(u)]) || null)
    }), Bs(), ul();
    var H = Sl();
    V("load", kr, () => {
        c(l) && ct(l, c(l).volume = c(i))
    });
    var Se = E(H);
    ol(Se, p => M(l, p), () => c(l));
    var oe = S(Se, 6),
        vi = S(E(oe), 2),
        zr = E(vi),
        di = E(zr),
        jr = S(zr, 2),
        hi = E(jr),
        Vr = S(jr, 2);
    {
        var pi = p => {
            var w = gl(),
                D = S(E(w), 2);
            cr(D, 5, () => (c(f), A(() => c(f).team)), ur, (He, F) => {
                var Ae = _l(),
                    Ge = E(Ae);
                {
                    var at = ot => {
                            var ut = hl();
                            We(() => {
                                Ft(ut, "src", (c(F), A(() => c(F).avatar))), Ft(ut, "alt", (c(F), A(() => c(F).name)))
                            }), G(ot, ut)
                        },
                        Nt = ot => {
                            var ut = pl(),
                                Ui = E(ut);
                            We(zi => ge(Ui, zi), [() => (c(F), A(() => c(F).name.charAt(0).toUpperCase()))]), G(ot, ut)
                        };
                    Ye(Ge, ot => {
                        c(F), A(() => c(F).avatar) ? ot(at) : ot(Nt, !1)
                    })
                }
                var Li = S(Ge, 2),
                    ln = E(Li),
                    Di = E(ln),
                    Ii = S(ln, 2),
                    Bi = E(Ii);
                We(() => {
                    ge(Di, (c(F), A(() => c(F).name))), ge(Bi, (c(F), A(() => c(F).role)))
                }), G(He, Ae)
            }), G(p, w)
        };
        Ye(Vr, p => {
            c(f), A(() => {
                var w, D;
                return (D = (w = c(f)) == null ? void 0 : w.team) == null ? void 0 : D.length
            }) && p(pi)
        })
    }
    var _i = S(Vr, 2);
    {
        var gi = p => {
            var w = wl(),
                D = E(w),
                He = E(D),
                F = S(D, 2),
                Ae = E(F),
                Ge = S(F, 2),
                at = E(Ge),
                Nt = S(at, 2);
            We(() => {
                ge(He, (c(f), A(() => c(f).discordCard.title || "DISCORD SERVER"))), ge(Ae, (c(f), A(() => c(f).discordCard.description)))
            }), V("click", at, () => _(c(f).discordCard.url || "#")), V("click", Nt, () => {}), G(p, w)
        };
        Ye(_i, p => {
            c(f), A(() => {
                var w;
                return (w = c(f)) == null ? void 0 : w.discordCard
            }) && p(gi)
        })
    }
    var Hr = S(oe, 2),
        Gr = E(Hr),
        lr = E(Gr);
    let Wr;
    var Yr = S(lr, 2);
    let Kr;
    var wi = S(Gr, 2),
        $r = E(wi);
    {
        var yi = p => {
            var w = ml();
            cr(w, 5, () => (c(f), A(() => c(f).rules)), ur, (D, He, F) => {
                var Ae = yl(),
                    Ge = E(Ae);
                Ge.textContent = `Rule #${F+1}`;
                var at = S(Ge, 2),
                    Nt = E(at);
                We(() => ge(Nt, c(He))), G(D, Ae)
            }), G(p, w)
        };
        Ye($r, p => {
            c(d), c(f), A(() => {
                var w, D;
                return c(d) === "rules" && ((D = (w = c(f)) == null ? void 0 : w.rules) == null ? void 0 : D.length)
            }) && p(yi)
        })
    }
    var mi = S($r, 2);
    {
        var bi = p => {
            var w = kl();
            cr(w, 5, () => (c(f), A(() => c(f).gallery)), ur, (D, He) => {
                var F = bl(),
                    Ae = E(F);
                We(() => Ft(Ae, "src", c(He))), G(D, F)
            }), G(p, w)
        };
        Ye(mi, p => {
            c(d), c(f), A(() => {
                var w, D;
                return c(d) === "gallery" && ((D = (w = c(f)) == null ? void 0 : w.gallery) == null ? void 0 : D.length)
            }) && p(bi)
        })
    }
    var Jr = S(Hr, 2),
        Xr = E(Jr),
        ki = S(Xr, 2),
        Ei = S(Jr, 2),
        xi = E(Ei),
        Zr = E(xi),
        Qr = S(Zr, 2),
        en = E(Qr),
        Ti = E(en),
        qi = S(en, 2),
        Si = E(qi),
        tn = S(Qr, 2),
        rn = E(tn),
        fr = S(rn, 2),
        Ai = E(fr);
    {
        var Ci = p => {
                var w = El();
                G(p, w)
            },
            Mi = p => {
                var w = xl();
                G(p, w)
            };
        Ye(Ai, p => {
            c(n) ? p(Ci) : p(Mi, !1)
        })
    }
    var Ni = S(fr, 2),
        nn = S(tn, 2),
        Yt = E(nn),
        Ri = S(nn, 2),
        ar = E(Ri),
        Fi = E(ar);
    {
        var Oi = p => {
                var w = Tl();
                G(p, w)
            },
            Pi = p => {
                var w = ql();
                G(p, w)
            };
        Ye(Fi, p => {
            c(s) ? p(Oi) : p(Pi, !1)
        })
    }
    var sn = S(ar, 2);
    We(() => {
        Ft(Se, "src", (c(r), A(() => {
            var p;
            return ((p = c(r)) == null ? void 0 : p.src) || "/video.mp4"
        }))), ge(di, (c(f), A(() => {
            var p;
            return ((p = c(f)) == null ? void 0 : p.serverName) || "Rnn:Fivem"
        }))), ge(hi, (c(f), A(() => {
            var p;
            return ((p = c(f)) == null ? void 0 : p.description) || "Rnn:Fivem Loading Screen The Five Boroughs Inspired"
        }))), Wr = gn(lr, 1, "tab-btn svelte-g0kq5f", null, Wr, {
            "tab-active": c(d) === "rules"
        }), Kr = gn(Yr, 1, "tab-btn svelte-g0kq5f", null, Kr, {
            "tab-active": c(d) === "gallery"
        }), Ft(Zr, "src", (c(r), A(() => {
            var p;
            return ((p = c(r)) == null ? void 0 : p.cover) || "/cover.jpg"
        }))), ge(Ti, (c(r), A(() => {
            var p;
            return ((p = c(r)) == null ? void 0 : p.title) || "Unknown"
        }))), ge(Si, (c(r), A(() => {
            var p;
            return ((p = c(r)) == null ? void 0 : p.artist) || "Unknown"
        }))), wn(Yt, c(a)), wn(sn, c(i))
    }), V("timeupdate", Se, O), V("click", lr, () => M(d, "rules")), V("click", Yr, () => M(d, "gallery")), V("click", Xr, () => {
        var p;
        return _(((p = c(f)) == null ? void 0 : p.discordUrl) || "#")
    }), V("click", ki, () => {
        var p;
        return _(((p = c(f)) == null ? void 0 : p.tebexUrl) || "#")
    }), V("click", rn, g), V("click", fr, q), V("click", Ni, v), V("input", Yt, Q), V("mousedown", Yt, pe), V("mouseup", Yt, Fe), V("click", ar, k), V("input", sn, R), G(e, H), Rn()
}
Zs(Al, {
    target: document.getElementById("app")
});