var kb = Object.defineProperty;
var Mb = (l, o, u) => o in l ? kb(l, o, { enumerable: !0, configurable: !0, writable: !0, value: u }) : l[o] = u;
var zn = (l, o, u) => Mb(l, typeof o != "symbol" ? o + "" : o, u);
function Lb(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var oc = { exports: {} }, ge = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tp;
function Hb() {
  if (tp) return ge;
  tp = 1;
  var l = Symbol.for("react.transitional.element"), o = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), H = Symbol.for("react.context"), V = Symbol.for("react.forward_ref"), U = Symbol.for("react.suspense"), Z = Symbol.for("react.memo"), M = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), X = Symbol.for("react.view_transition"), me = Symbol.iterator;
  function we(y) {
    return y === null || typeof y != "object" ? null : (y = me && y[me] || y["@@iterator"], typeof y == "function" ? y : null);
  }
  var be = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ve = Object.assign, ze = {};
  function Oe(y, L, J) {
    this.props = y, this.context = L, this.refs = ze, this.updater = J || be;
  }
  Oe.prototype.isReactComponent = {}, Oe.prototype.setState = function(y, L) {
    if (typeof y != "object" && typeof y != "function" && y != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, y, L, "setState");
  }, Oe.prototype.forceUpdate = function(y) {
    this.updater.enqueueForceUpdate(this, y, "forceUpdate");
  };
  function fe() {
  }
  fe.prototype = Oe.prototype;
  function Te(y, L, J) {
    this.props = y, this.context = L, this.refs = ze, this.updater = J || be;
  }
  var he = Te.prototype = new fe();
  he.constructor = Te, ve(he, Oe.prototype), he.isPureReactComponent = !0;
  var xe = Array.isArray;
  function D() {
  }
  var c = { H: null, A: null, T: null, S: null }, se = Object.prototype.hasOwnProperty;
  function le(y, L, J) {
    var te = J.ref;
    return {
      $$typeof: l,
      type: y,
      key: L,
      ref: te !== void 0 ? te : null,
      props: J
    };
  }
  function Me(y, L) {
    return le(y.type, L, y.props);
  }
  function He(y) {
    return typeof y == "object" && y !== null && y.$$typeof === l;
  }
  function Pe(y) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + y.replace(/[=:]/g, function(J) {
      return L[J];
    });
  }
  var st = /\/+/g;
  function Re(y, L) {
    return typeof y == "object" && y !== null && y.key != null ? Pe("" + y.key) : L.toString(36);
  }
  function G(y) {
    switch (y.status) {
      case "fulfilled":
        return y.value;
      case "rejected":
        throw y.reason;
      default:
        switch (typeof y.status == "string" ? y.then(D, D) : (y.status = "pending", y.then(
          function(L) {
            y.status === "pending" && (y.status = "fulfilled", y.value = L);
          },
          function(L) {
            y.status === "pending" && (y.status = "rejected", y.reason = L);
          }
        )), y.status) {
          case "fulfilled":
            return y.value;
          case "rejected":
            throw y.reason;
        }
    }
    throw y;
  }
  function _(y, L, J, te, Ce) {
    var B = typeof y;
    (B === "undefined" || B === "boolean") && (y = null);
    var Ee = !1;
    if (y === null) Ee = !0;
    else
      switch (B) {
        case "bigint":
        case "string":
        case "number":
          Ee = !0;
          break;
        case "object":
          switch (y.$$typeof) {
            case l:
            case o:
              Ee = !0;
              break;
            case M:
              return Ee = y._init, _(
                Ee(y._payload),
                L,
                J,
                te,
                Ce
              );
          }
      }
    if (Ee)
      return Ce = Ce(y), Ee = te === "" ? "." + Re(y, 0) : te, xe(Ce) ? (J = "", Ee != null && (J = Ee.replace(st, "$&/") + "/"), _(Ce, L, J, "", function(qt) {
        return qt;
      })) : Ce != null && (He(Ce) && (Ce = Me(
        Ce,
        J + (Ce.key == null || y && y.key === Ce.key ? "" : ("" + Ce.key).replace(
          st,
          "$&/"
        ) + "/") + Ee
      )), L.push(Ce)), 1;
    Ee = 0;
    var ae = te === "" ? "." : te + ":";
    if (xe(y))
      for (var oe = 0; oe < y.length; oe++)
        te = y[oe], B = ae + Re(te, oe), Ee += _(
          te,
          L,
          J,
          B,
          Ce
        );
    else if (oe = we(y), typeof oe == "function")
      for (y = oe.call(y), oe = 0; !(te = y.next()).done; )
        te = te.value, B = ae + Re(te, oe++), Ee += _(
          te,
          L,
          J,
          B,
          Ce
        );
    else if (B === "object") {
      if (typeof y.then == "function")
        return _(
          G(y),
          L,
          J,
          te,
          Ce
        );
      throw L = String(y), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(y).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ee;
  }
  function Y(y, L, J) {
    if (y == null) return y;
    var te = [], Ce = 0;
    return _(y, te, "", "", function(B) {
      return L.call(J, B, Ce++);
    }), te;
  }
  function pe(y) {
    if (y._status === -1) {
      var L = y._result, J = L();
      J.then(
        function(te) {
          (y._status === 0 || y._status === -1) && (y._status = 1, y._result = te, J.status === void 0 && (J.status = "fulfilled", J.value = te));
        },
        function(te) {
          (y._status === 0 || y._status === -1) && (y._status = 2, y._result = te, J.status === void 0 && (J.status = "rejected", J.reason = te));
        }
      ), y._status === -1 && (y._status = 0, y._result = J);
    }
    if (y._status === 1) return y._result.default;
    throw y._result;
  }
  var Se = typeof reportError == "function" ? reportError : function(y) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof y == "object" && y !== null && typeof y.message == "string" ? String(y.message) : String(y),
        error: y
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", y);
      return;
    }
    console.error(y);
  };
  function qe(y) {
    var L = c.T, J = {};
    J.types = L !== null ? L.types : null, c.T = J;
    try {
      var te = y(), Ce = c.S;
      Ce !== null && Ce(J, te), typeof te == "object" && te !== null && typeof te.then == "function" && te.then(D, Se);
    } catch (B) {
      Se(B);
    } finally {
      L !== null && J.types !== null && (L.types = J.types), c.T = L;
    }
  }
  function yt(y) {
    var L = c.T;
    if (L !== null) {
      var J = L.types;
      J === null ? L.types = [y] : J.indexOf(y) === -1 && J.push(y);
    } else qe(yt.bind(null, y));
  }
  var Ot = {
    map: Y,
    forEach: function(y, L, J) {
      Y(
        y,
        function() {
          L.apply(this, arguments);
        },
        J
      );
    },
    count: function(y) {
      var L = 0;
      return Y(y, function() {
        L++;
      }), L;
    },
    toArray: function(y) {
      return Y(y, function(L) {
        return L;
      }) || [];
    },
    only: function(y) {
      if (!He(y))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return y;
    }
  };
  return ge.Activity = p, ge.Children = Ot, ge.Component = Oe, ge.Fragment = u, ge.Profiler = f, ge.PureComponent = Te, ge.StrictMode = h, ge.Suspense = U, ge.ViewTransition = X, ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, ge.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(y) {
      return c.H.useMemoCache(y);
    }
  }, ge.addTransitionType = yt, ge.cache = function(y) {
    return function() {
      return y.apply(null, arguments);
    };
  }, ge.cacheSignal = function() {
    return null;
  }, ge.cloneElement = function(y, L, J) {
    if (y == null)
      throw Error(
        "The argument must be a React element, but you passed " + y + "."
      );
    var te = ve({}, y.props), Ce = y.key;
    if (L != null)
      for (B in L.key !== void 0 && (Ce = "" + L.key), L)
        !se.call(L, B) || B === "key" || B === "__self" || B === "__source" || B === "ref" && L.ref === void 0 || (te[B] = L[B]);
    var B = arguments.length - 2;
    if (B === 1) te.children = J;
    else if (1 < B) {
      for (var Ee = Array(B), ae = 0; ae < B; ae++)
        Ee[ae] = arguments[ae + 2];
      te.children = Ee;
    }
    return le(y.type, Ce, te);
  }, ge.createContext = function(y) {
    return y = {
      $$typeof: H,
      _currentValue: y,
      _currentValue2: y,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, y.Provider = y, y.Consumer = {
      $$typeof: j,
      _context: y
    }, y;
  }, ge.createElement = function(y, L, J) {
    var te, Ce = {}, B = null;
    if (L != null)
      for (te in L.key !== void 0 && (B = "" + L.key), L)
        se.call(L, te) && te !== "key" && te !== "__self" && te !== "__source" && (Ce[te] = L[te]);
    var Ee = arguments.length - 2;
    if (Ee === 1) Ce.children = J;
    else if (1 < Ee) {
      for (var ae = Array(Ee), oe = 0; oe < Ee; oe++)
        ae[oe] = arguments[oe + 2];
      Ce.children = ae;
    }
    if (y && y.defaultProps)
      for (te in Ee = y.defaultProps, Ee)
        Ce[te] === void 0 && (Ce[te] = Ee[te]);
    return le(y, B, Ce);
  }, ge.createRef = function() {
    return { current: null };
  }, ge.forwardRef = function(y) {
    return { $$typeof: V, render: y };
  }, ge.isValidElement = He, ge.lazy = function(y) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: y },
      _init: pe
    };
  }, ge.memo = function(y, L) {
    return {
      $$typeof: Z,
      type: y,
      compare: L === void 0 ? null : L
    };
  }, ge.startTransition = qe, ge.unstable_useCacheRefresh = function() {
    return c.H.useCacheRefresh();
  }, ge.use = function(y) {
    return c.H.use(y);
  }, ge.useActionState = function(y, L, J) {
    return c.H.useActionState(y, L, J);
  }, ge.useCallback = function(y, L) {
    return c.H.useCallback(y, L);
  }, ge.useContext = function(y) {
    return c.H.useContext(y);
  }, ge.useDebugValue = function() {
  }, ge.useDeferredValue = function(y, L) {
    return c.H.useDeferredValue(y, L);
  }, ge.useEffect = function(y, L) {
    return c.H.useEffect(y, L);
  }, ge.useEffectEvent = function(y) {
    return c.H.useEffectEvent(y);
  }, ge.useId = function() {
    return c.H.useId();
  }, ge.useImperativeHandle = function(y, L, J) {
    return c.H.useImperativeHandle(y, L, J);
  }, ge.useInsertionEffect = function(y, L) {
    return c.H.useInsertionEffect(y, L);
  }, ge.useLayoutEffect = function(y, L) {
    return c.H.useLayoutEffect(y, L);
  }, ge.useMemo = function(y, L) {
    return c.H.useMemo(y, L);
  }, ge.useOptimistic = function(y, L) {
    return c.H.useOptimistic(y, L);
  }, ge.useReducer = function(y, L, J) {
    return c.H.useReducer(y, L, J);
  }, ge.useRef = function(y) {
    return c.H.useRef(y);
  }, ge.useState = function(y) {
    return c.H.useState(y);
  }, ge.useSyncExternalStore = function(y, L, J) {
    return c.H.useSyncExternalStore(
      y,
      L,
      J
    );
  }, ge.useTransition = function() {
    return c.H.useTransition();
  }, ge.version = "19.3.1", ge;
}
var ap;
function zc() {
  return ap || (ap = 1, oc.exports = Hb()), oc.exports;
}
var $ = zc();
const zp = /* @__PURE__ */ Lb($);
var dc = { exports: {} }, Qi = {}, cc = { exports: {} }, uc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var np;
function Bb() {
  return np || (np = 1, (function(l) {
    function o(G, _) {
      var Y = G.length;
      G.push(_);
      e: for (; 0 < Y; ) {
        var pe = Y - 1 >>> 1, Se = G[pe];
        if (0 < f(Se, _))
          G[pe] = _, G[Y] = Se, Y = pe;
        else break e;
      }
    }
    function u(G) {
      return G.length === 0 ? null : G[0];
    }
    function h(G) {
      if (G.length === 0) return null;
      var _ = G[0], Y = G.pop();
      if (Y !== _) {
        G[0] = Y;
        e: for (var pe = 0, Se = G.length, qe = Se >>> 1; pe < qe; ) {
          var yt = 2 * (pe + 1) - 1, Ot = G[yt], y = yt + 1, L = G[y];
          if (0 > f(Ot, Y))
            y < Se && 0 > f(L, Ot) ? (G[pe] = L, G[y] = Y, pe = y) : (G[pe] = Ot, G[yt] = Y, pe = yt);
          else if (y < Se && 0 > f(L, Y))
            G[pe] = L, G[y] = Y, pe = y;
          else break e;
        }
      }
      return _;
    }
    function f(G, _) {
      var Y = G.sortIndex - _.sortIndex;
      return Y !== 0 ? Y : G.id - _.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var j = performance;
      l.unstable_now = function() {
        return j.now();
      };
    } else {
      var H = Date, V = H.now();
      l.unstable_now = function() {
        return H.now() - V;
      };
    }
    var U = [], Z = [], M = 1, p = null, X = 3, me = !1, we = !1, be = !1, ve = !1, ze = typeof setTimeout == "function" ? setTimeout : null, Oe = typeof clearTimeout == "function" ? clearTimeout : null, fe = typeof setImmediate < "u" ? setImmediate : null;
    function Te(G) {
      for (var _ = u(Z); _ !== null; ) {
        if (_.callback === null) h(Z);
        else if (_.startTime <= G)
          h(Z), _.sortIndex = _.expirationTime, o(U, _);
        else break;
        _ = u(Z);
      }
    }
    function he(G) {
      if (be = !1, Te(G), !we)
        if (u(U) !== null)
          we = !0, xe || (xe = !0, He());
        else {
          var _ = u(Z);
          _ !== null && Re(he, _.startTime - G);
        }
    }
    var xe = !1, D = -1, c = 5, se = -1;
    function le() {
      return ve ? !0 : !(l.unstable_now() - se < c);
    }
    function Me() {
      if (ve = !1, xe) {
        var G = l.unstable_now();
        se = G;
        var _ = !0;
        try {
          e: {
            we = !1, be && (be = !1, Oe(D), D = -1), me = !0;
            var Y = X;
            try {
              t: {
                for (Te(G), p = u(U); p !== null && !(p.expirationTime > G && le()); ) {
                  var pe = p.callback;
                  if (typeof pe == "function") {
                    p.callback = null, X = p.priorityLevel;
                    var Se = pe(
                      p.expirationTime <= G
                    );
                    if (G = l.unstable_now(), typeof Se == "function") {
                      p.callback = Se, Te(G), _ = !0;
                      break t;
                    }
                    p === u(U) && h(U), Te(G);
                  } else h(U);
                  p = u(U);
                }
                if (p !== null) _ = !0;
                else {
                  var qe = u(Z);
                  qe !== null && Re(
                    he,
                    qe.startTime - G
                  ), _ = !1;
                }
              }
              break e;
            } finally {
              p = null, X = Y, me = !1;
            }
            _ = void 0;
          }
        } finally {
          _ ? He() : xe = !1;
        }
      }
    }
    var He;
    if (typeof fe == "function")
      He = function() {
        fe(Me);
      };
    else if (typeof MessageChannel < "u") {
      var Pe = new MessageChannel(), st = Pe.port2;
      Pe.port1.onmessage = Me, He = function() {
        st.postMessage(null);
      };
    } else
      He = function() {
        ze(Me, 0);
      };
    function Re(G, _) {
      D = ze(function() {
        G(l.unstable_now());
      }, _);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(G) {
      G.callback = null;
    }, l.unstable_forceFrameRate = function(G) {
      0 > G || 125 < G ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : c = 0 < G ? Math.floor(1e3 / G) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return X;
    }, l.unstable_next = function(G) {
      switch (X) {
        case 1:
        case 2:
        case 3:
          var _ = 3;
          break;
        default:
          _ = X;
      }
      var Y = X;
      X = _;
      try {
        return G();
      } finally {
        X = Y;
      }
    }, l.unstable_requestPaint = function() {
      ve = !0;
    }, l.unstable_runWithPriority = function(G, _) {
      switch (G) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          G = 3;
      }
      var Y = X;
      X = G;
      try {
        return _();
      } finally {
        X = Y;
      }
    }, l.unstable_scheduleCallback = function(G, _, Y) {
      var pe = l.unstable_now();
      switch (typeof Y == "object" && Y !== null ? (Y = Y.delay, Y = typeof Y == "number" && 0 < Y ? pe + Y : pe) : Y = pe, G) {
        case 1:
          var Se = -1;
          break;
        case 2:
          Se = 250;
          break;
        case 5:
          Se = 1073741823;
          break;
        case 4:
          Se = 1e4;
          break;
        default:
          Se = 5e3;
      }
      return Se = Y + Se, G = {
        id: M++,
        callback: _,
        priorityLevel: G,
        startTime: Y,
        expirationTime: Se,
        sortIndex: -1
      }, Y > pe ? (G.sortIndex = Y, o(Z, G), u(U) === null && G === u(Z) && (be ? (Oe(D), D = -1) : be = !0, Re(he, Y - pe))) : (G.sortIndex = Se, o(U, G), we || me || (we = !0, xe || (xe = !0, He()))), G;
    }, l.unstable_shouldYield = le, l.unstable_wrapCallback = function(G) {
      var _ = X;
      return function() {
        var Y = X;
        X = _;
        try {
          return G.apply(this, arguments);
        } finally {
          X = Y;
        }
      };
    };
  })(uc)), uc;
}
var lp;
function Ub() {
  return lp || (lp = 1, cc.exports = Bb()), cc.exports;
}
var hc = { exports: {} }, jt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ip;
function Ib() {
  if (ip) return jt;
  ip = 1;
  var l = zc();
  function o(M) {
    var p = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var X = 2; X < arguments.length; X++)
        p += "&args[]=" + encodeURIComponent(arguments[X]);
    }
    return "Minified React error #" + M + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u() {
  }
  var h = {
    d: {
      f: u,
      r: function() {
        throw Error(o(522));
      },
      D: u,
      C: u,
      L: u,
      m: u,
      X: u,
      S: u,
      M: u
    },
    p: 0,
    findDOMNode: null
  }, f = Symbol.for("react.portal"), j = Symbol.for("react.recoverable"), H = Symbol.for("react.optimistic_key");
  function V(M, p, X) {
    var me = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: me == null ? null : me === H ? H : "" + me,
      children: M,
      containerInfo: p,
      implementation: X
    };
  }
  var U = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Z(M, p) {
    if (M === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return jt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = h, jt.browser = function(M) {
    return { $$typeof: j, _reason: M };
  }, jt.createPortal = function(M, p) {
    var X = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(o(299));
    return V(M, p, null, X);
  }, jt.flushSync = function(M) {
    var p = U.T, X = h.p;
    try {
      if (U.T = null, h.p = 2, M) return M();
    } finally {
      U.T = p, h.p = X, h.d.f();
    }
  }, jt.preconnect = function(M, p) {
    typeof M == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, h.d.C(M, p));
  }, jt.prefetchDNS = function(M) {
    typeof M == "string" && h.d.D(M);
  }, jt.preinit = function(M, p) {
    if (typeof M == "string" && p && typeof p.as == "string") {
      var X = p.as, me = Z(X, p.crossOrigin), we = typeof p.integrity == "string" ? p.integrity : void 0, be = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      X === "style" ? h.d.S(
        M,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: me,
          integrity: we,
          fetchPriority: be
        }
      ) : X === "script" && h.d.X(M, {
        crossOrigin: me,
        integrity: we,
        fetchPriority: be,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, jt.preinitModule = function(M, p) {
    if (typeof M == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var X = Z(
            p.as,
            p.crossOrigin
          );
          h.d.M(M, {
            crossOrigin: X,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && h.d.M(M);
  }, jt.preload = function(M, p) {
    if (typeof M == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var X = p.as, me = Z(X, p.crossOrigin);
      h.d.L(M, X, {
        crossOrigin: me,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, jt.preloadModule = function(M, p) {
    if (typeof M == "string")
      if (p) {
        var X = Z(p.as, p.crossOrigin);
        h.d.m(M, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: X,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else h.d.m(M);
  }, jt.requestFormReset = function(M) {
    h.d.r(M);
  }, jt.unstable_batchedUpdates = function(M, p) {
    return M(p);
  }, jt.useFormState = function(M, p, X) {
    return U.H.useFormState(M, p, X);
  }, jt.useFormStatus = function() {
    return U.H.useHostTransitionStatus();
  }, jt.version = "19.3.1", jt;
}
var rp;
function Gb() {
  if (rp) return hc.exports;
  rp = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (o) {
        console.error(o);
      }
  }
  return l(), hc.exports = Ib(), hc.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sp;
function Vb() {
  if (sp) return Qi;
  sp = 1;
  var l = Ub(), o = zc(), u = Gb();
  function h(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function j(e) {
    for (var t = e, a = t; a && !a.alternate; )
      t = a, (t.flags & 4098) !== 0 && (e = t.return), a = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function H(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function V(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function U(e) {
    if (j(e) !== e)
      throw Error(h(188));
  }
  function Z(e) {
    var t = e.alternate;
    if (!t) {
      if (t = j(e), t === null) throw Error(h(188));
      return t !== e ? null : e;
    }
    for (var a = e, n = t; ; ) {
      var r = a.return;
      if (r === null) break;
      var s = r.alternate;
      if (s === null) {
        if (n = r.return, n !== null) {
          a = n;
          continue;
        }
        break;
      }
      if (r.child === s.child) {
        for (s = r.child; s; ) {
          if (s === a) return U(r), e;
          if (s === n) return U(r), t;
          s = s.sibling;
        }
        throw Error(h(188));
      }
      if (a.return !== n.return) a = r, n = s;
      else {
        for (var d = !1, m = r.child; m; ) {
          if (m === a) {
            d = !0, a = r, n = s;
            break;
          }
          if (m === n) {
            d = !0, n = r, a = s;
            break;
          }
          m = m.sibling;
        }
        if (!d) {
          for (m = s.child; m; ) {
            if (m === a) {
              d = !0, a = s, n = r;
              break;
            }
            if (m === n) {
              d = !0, n = s, a = r;
              break;
            }
            m = m.sibling;
          }
          if (!d) throw Error(h(189));
        }
      }
      if (a.alternate !== n) throw Error(h(190));
    }
    if (a.tag !== 3) throw Error(h(188));
    return a.stateNode.current === a ? e : t;
  }
  function M(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = M(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function p(e, t, a, n, r, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, n, r, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(
        e.child,
        t,
        a,
        n,
        r,
        s
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function X(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function me(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function we(e) {
    var t = [null, null], a = X(e);
    return a === null || be(
      t,
      e,
      a.child,
      { foundSelf: !1 }
    ), t;
  }
  function be(e, t, a, n) {
    for (; a !== null; ) {
      if (a === t) n.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (n.foundSelf) return e[1] = a, !0;
        e[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && be(
        e,
        t,
        a.child,
        n
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function ve(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(h(559));
    }
  }
  var ze = null, Oe = null;
  function fe(e, t, a) {
    return e === a ? !0 : e === t ? (ze = e, !0) : !1;
  }
  function Te(e, t, a) {
    return e === a ? (Oe = e, !1) : e === t ? (Oe !== null && (ze = e), !0) : !1;
  }
  function he(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function xe(e, t, a) {
    for (var n = 0, r = e; r; r = a(r)) n++;
    r = 0;
    for (var s = t; s; s = a(s)) r++;
    for (; 0 < n - r; ) e = a(e), n--;
    for (; 0 < r - n; ) t = a(t), r--;
    for (; n--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = a(e), t = a(t);
    }
    return null;
  }
  var D = Object.assign, c = Symbol.for("react.element"), se = Symbol.for("react.transitional.element"), le = Symbol.for("react.portal"), Me = Symbol.for("react.fragment"), He = Symbol.for("react.strict_mode"), Pe = Symbol.for("react.profiler"), st = Symbol.for("react.consumer"), Re = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), _ = Symbol.for("react.suspense"), Y = Symbol.for("react.suspense_list"), pe = Symbol.for("react.memo"), Se = Symbol.for("react.lazy"), qe = Symbol.for("react.activity"), yt = Symbol.for("react.legacy_hidden"), Ot = Symbol.for("react.memo_cache_sentinel"), y = Symbol.for("react.view_transition"), L = Symbol.for("react.recoverable"), J = Symbol.iterator;
  function te(e) {
    return e === null || typeof e != "object" ? null : (e = J && e[J] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ce = Symbol.for("react.client.reference");
  function B(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ce ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Me:
        return "Fragment";
      case Pe:
        return "Profiler";
      case He:
        return "StrictMode";
      case _:
        return "Suspense";
      case Y:
        return "SuspenseList";
      case qe:
        return "Activity";
      case y:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case le:
          return "Portal";
        case Re:
          return e.displayName || "Context";
        case st:
          return (e._context.displayName || "Context") + ".Consumer";
        case G:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case pe:
          return t = e.displayName || null, t !== null ? t : B(e.type) || "Memo";
        case Se:
          t = e._payload, e = e._init;
          try {
            return B(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ee = Array.isArray, ae = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, oe = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, qt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Na = [], Sa = -1;
  function Rt(e) {
    return { current: e };
  }
  function nt(e) {
    0 > Sa || (e.current = Na[Sa], Na[Sa] = null, Sa--);
  }
  function Ye(e, t) {
    Sa++, Na[Sa] = e.current, e.current = t;
  }
  var Dt = Rt(null), wa = Rt(null), Qt = Rt(null), Ma = Rt(null);
  function La(e, t) {
    switch (Ye(Qt, t), Ye(wa, e), Ye(Dt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? cf(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = cf(t), e = uf(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    nt(Dt), Ye(Dt, e);
  }
  function ha() {
    nt(Dt), nt(wa), nt(Qt);
  }
  function g(e) {
    var t = e.memoizedState;
    t !== null && ($l._currentValue = t.memoizedState, Ye(Ma, e)), t = Dt.current;
    var a = uf(t, e.type);
    t !== a && (Ye(wa, e), Ye(Dt, a));
  }
  function q(e) {
    wa.current === e && (nt(Dt), nt(wa)), Ma.current === e && (nt(Ma), $l._currentValue = qt);
  }
  var de, Ze;
  function Ge(e) {
    if (de === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        de = t && t[1] || "", Ze = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + de + e + Ze;
  }
  var ft = !1;
  function Wa(e, t) {
    if (!e || ft) return "";
    ft = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var R = function() {
                throw Error();
              };
              if (Object.defineProperty(R.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(R, []);
                } catch (Q) {
                  var N = Q;
                }
                Reflect.construct(e, [], R);
              } else {
                try {
                  R.call();
                } catch (Q) {
                  N = Q;
                }
                R = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), R = !0, new e();
                } finally {
                  R && (C !== void 0 ? Object.defineProperty(e.prototype, "props", C) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Q) {
                N = Q;
              }
              (R = e()) && typeof R.catch == "function" && R.catch(function() {
              });
            }
          } catch (Q) {
            if (Q && N && typeof Q.stack == "string")
              return [Q.stack, N.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      r && r.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = n.DetermineComponentFrameRoot(), d = s[0], m = s[1];
      if (d && m) {
        var b = d.split(`
`), w = m.split(`
`);
        for (r = n = 0; n < b.length && !b[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; r < w.length && !w[r].includes(
          "DetermineComponentFrameRoot"
        ); )
          r++;
        if (n === b.length || r === w.length)
          for (n = b.length - 1, r = w.length - 1; 1 <= n && 0 <= r && b[n] !== w[r]; )
            r--;
        for (; 1 <= n && 0 <= r; n--, r--)
          if (b[n] !== w[r]) {
            if (n !== 1 || r !== 1)
              do
                if (n--, r--, 0 > r || b[n] !== w[r]) {
                  var z = `
` + b[n].replace(" at new ", " at ");
                  return e.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", e.displayName)), z;
                }
              while (1 <= n && 0 <= r);
            break;
          }
      }
    } finally {
      ft = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? Ge(a) : "";
  }
  function Ds(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ge(e.type);
      case 16:
        return Ge("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ge("Suspense Fallback") : Ge("Suspense");
      case 19:
        return Ge("SuspenseList");
      case 0:
      case 15:
        return Wa(e.type, !1);
      case 11:
        return Wa(e.type.render, !1);
      case 1:
        return Wa(e.type, !0);
      case 31:
        return Ge("Activity");
      case 30:
        return Ge("ViewTransition");
      default:
        return "";
    }
  }
  function Zi(e) {
    try {
      var t = "", a = null;
      do
        t += Ds(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Jl = Object.prototype.hasOwnProperty, al = l.unstable_scheduleCallback, I = l.unstable_cancelCallback, K = l.unstable_shouldYield, P = l.unstable_requestPaint, ce = l.unstable_now, Be = l.unstable_getCurrentPriorityLevel, lt = l.unstable_ImmediatePriority, Bt = l.unstable_UserBlockingPriority, pt = l.unstable_NormalPriority, nl = l.unstable_LowPriority, _n = l.unstable_IdlePriority, Yp = l.log, $p = l.unstable_setDisableYieldValue, Pl = null, Xt = null;
  function en(e) {
    if (typeof Yp == "function" && $p(e), Xt && typeof Xt.setStrictMode == "function")
      try {
        Xt.setStrictMode(Pl, e);
      } catch {
      }
  }
  var Kt = Math.clz32 ? Math.clz32 : Xp, qp = Math.log, Qp = Math.LN2;
  function Xp(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (qp(e) / Qp | 0) | 0;
  }
  var Ji = 256, Pi = 262144, Wi = 4194304;
  function On(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function er(e, t, a) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, s = e.suspendedLanes, d = e.pingedLanes;
    e = e.warmLanes;
    var m = n & 134217727;
    return m !== 0 ? (n = m & ~s, n !== 0 ? r = On(n) : (d &= m, d !== 0 ? r = On(d) : a || (a = m & ~e, a !== 0 && (r = On(a))))) : (m = n & ~s, m !== 0 ? r = On(m) : d !== 0 ? r = On(d) : a || (a = n & ~e, a !== 0 && (r = On(a)))), r === 0 ? 0 : t !== 0 && t !== r && (t & s) === 0 && (s = r & -r, a = t & -t, s >= a || s === 32 && (a & 4194048) !== 0) ? t : r;
  }
  function Wl(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Mc(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var n = 31 - Kt(a), r = 1 << n;
        t |= e[n], a &= ~r;
      }
    return t;
  }
  function Kp(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Lc() {
    var e = Wi;
    return Wi <<= 1, (Wi & 62914560) === 0 && (Wi = 4194304), e;
  }
  function ks(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function ei(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Fp(e, t, a, n, r, s) {
    var d = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var m = e.entanglements, b = e.expirationTimes, w = e.hiddenUpdates;
    for (a = d & ~a; 0 < a; ) {
      var z = 31 - Kt(a), R = 1 << z;
      m[z] = 0, b[z] = -1;
      var N = w[z];
      if (N !== null)
        for (w[z] = null, z = 0; z < N.length; z++) {
          var C = N[z];
          C !== null && (C.lane &= -536870913);
        }
      a &= ~R;
    }
    n !== 0 && Hc(e, n, 0), s !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(d & ~t));
  }
  function Hc(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var n = 31 - Kt(t);
    e.entangledLanes |= t, e.entanglements[n] = e.entanglements[n] | 1073741824 | a & 261930;
  }
  function Bc(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var n = 31 - Kt(a), r = 1 << n;
      r & t | e[n] & t && (e[n] |= t), a &= ~r;
    }
  }
  function Uc(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Ms(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Ms(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Ls(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ic() {
    var e = oe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Kf(e.type));
  }
  function Gc(e, t) {
    var a = oe.p;
    try {
      return oe.p = e, t();
    } finally {
      oe.p = a;
    }
  }
  var Ha = Math.random().toString(36).slice(2), Nt = "__reactFiber$" + Ha, Ut = "__reactProps$" + Ha, ll = "__reactContainer$" + Ha, Vc = "__reactEvents$" + Ha, Zp = "__reactListeners$" + Ha, Jp = "__reactHandles$" + Ha, Yc = "__reactResources$" + Ha, ti = "__reactMarker$" + Ha, tr = "__reactLoad$" + Ha;
  function ar(e) {
    delete e[Nt], delete e[Ut], delete e[Zp], delete e[Jp];
  }
  function Rn(e) {
    var t;
    if (t = e[Nt]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[ll] || a[Nt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = zf(e); e !== null; ) {
            if (a = e[Nt]) return a;
            e = zf(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function il(e) {
    if (e = e[Nt] || e[ll]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function ai(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(h(33));
  }
  function rl(e) {
    var t = e[Yc];
    return t || (t = e[Yc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function gt(e) {
    e[ti] = !0;
  }
  function $c(e) {
    e[tr] = void 0;
  }
  var qc = /* @__PURE__ */ new Set(), Qc = {};
  function Dn(e, t) {
    sl(e, t), sl(e + "Capture", t);
  }
  function sl(e, t) {
    for (Qc[e] = t, e = 0; e < t.length; e++)
      qc.add(t[e]);
  }
  var Pp = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Xc = {}, Kc = {};
  function Wp(e) {
    return Jl.call(Kc, e) ? !0 : Jl.call(Xc, e) ? !1 : Pp.test(e) ? Kc[e] = !0 : (Xc[e] = !0, !1);
  }
  var Ue = !1;
  function Fc() {
    var e = Ue;
    return Ue = !1, e;
  }
  function nr(e, t, a) {
    if (Wp(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, a);
      }
  }
  function lr(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, a);
    }
  }
  function Ba(e, t, a, n) {
    if (n === null) e.removeAttribute(a);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, n);
    }
  }
  function Ft(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Zc(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function e0(e, t, a) {
    var n = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var r = n.get, s = n.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return r.call(this);
        },
        set: function(d) {
          a = "" + d, s.call(this, d);
        }
      }), Object.defineProperty(e, t, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(d) {
          a = "" + d;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Hs(e) {
    if (!e._valueTracker) {
      var t = Zc(e) ? "checked" : "value";
      e._valueTracker = e0(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Jc(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), n = "";
    return e && (n = Zc(e) ? e.checked ? "true" : "false" : e.value), e = n, e !== a ? (t.setValue(e), !0) : !1;
  }
  var t0 = /[\n"\\]/g;
  function na(e) {
    return e.replace(
      t0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Bs(e, t, a, n, r, s, d, m) {
    e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.type = d : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ft(t)) : e.value !== "" + Ft(t) && (e.value = "" + Ft(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? d === "number" && e.value == t ? Us(e, Ft(e.value)) : Us(e, Ft(t)) : a != null ? Us(e, Ft(a)) : n != null && e.removeAttribute("value"), r == null && s != null && (e.defaultChecked = !!s), r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.name = "" + Ft(m) : e.removeAttribute("name");
  }
  function Pc(e, t, a, n, r, s, d, m) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || a != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        Hs(e);
        return;
      }
      a = a != null ? "" + Ft(a) : "", t = t != null ? "" + Ft(t) : a, m || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = n ?? r, n = typeof n != "function" && typeof n != "symbol" && !!n, e.checked = m ? e.checked : !!n, e.defaultChecked = !!n, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.name = d), Hs(e);
  }
  function Us(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function ol(e, t, a, n) {
    if (e = e.options, t) {
      t = {};
      for (var r = 0; r < a.length; r++)
        t["$" + a[r]] = !0;
      for (a = 0; a < e.length; a++)
        r = t.hasOwnProperty("$" + e[a].value), e[a].selected !== r && (e[a].selected = r), r && n && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Ft(a), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === a) {
          e[r].selected = !0, n && (e[r].defaultSelected = !0);
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Wc(e, t, a) {
    if (t != null && (t = "" + Ft(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Ft(a) : "";
  }
  function eu(e, t, a, n) {
    if (t == null) {
      if (n != null) {
        if (a != null) throw Error(h(92));
        if (Ee(n)) {
          if (1 < n.length) throw Error(h(93));
          n = n[0];
        }
        a = n;
      }
      a == null && (a = ""), t = a;
    }
    a = Ft(t), e.defaultValue = a, n = e.textContent, n === a && n !== "" && n !== null && (e.value = n), Hs(e);
  }
  function dl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var a0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function tu(e, t, a) {
    var n = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? n ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : n ? e.setProperty(t, a) : typeof a != "number" || a === 0 || a0.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function au(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(h(62));
    if (e = e.style, a != null) {
      for (var n in a)
        !a.hasOwnProperty(n) || t != null && t.hasOwnProperty(n) || (n.indexOf("--") === 0 ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "", Ue = !0);
      for (var r in t)
        n = t[r], t.hasOwnProperty(r) && a[r] !== n && (tu(e, r, n), Ue = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && tu(e, s, t[s]);
  }
  function Is(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var n0 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), l0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ir(e) {
    return l0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Ta() {
  }
  var Gs = null;
  function Vs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var cl = null, ul = null;
  function nu(e) {
    var t = il(e);
    if (t && (e = t.stateNode)) {
      var a = e[Ut] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Bs(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + na(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var n = a[t];
              if (n !== e && n.form === e.form) {
                var r = n[Ut] || null;
                if (!r) throw Error(h(90));
                Bs(
                  n,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              n = a[t], n.form === e.form && Jc(n);
          }
          break e;
        case "textarea":
          Wc(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && ol(e, !!a.multiple, t, !1);
      }
    }
  }
  var Ys = !1;
  function lu(e, t, a) {
    if (Ys) return e(t, a);
    Ys = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (Ys = !1, (cl !== null || ul !== null) && (is(), cl && (t = cl, e = ul, ul = cl = null, nu(t), e)))
        for (t = 0; t < e.length; t++) nu(e[t]);
    }
  }
  function ni(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var n = a[Ut] || null;
    if (n === null) return null;
    a = n[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (n = !n.disabled) || (e = e.type, n = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !n;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        h(231, t, typeof a)
      );
    return a;
  }
  var Ua = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), $s = !1;
  if (Ua)
    try {
      var li = {};
      Object.defineProperty(li, "passive", {
        get: function() {
          $s = !0;
        }
      }), window.addEventListener("test", li, li), window.removeEventListener("test", li, li);
    } catch {
      $s = !1;
    }
  var tn = null, qs = null, rr = null;
  function iu() {
    if (rr) return rr;
    var e, t = qs, a = t.length, n, r = "value" in tn ? tn.value : tn.textContent, s = r.length;
    for (e = 0; e < a && t[e] === r[e]; e++) ;
    var d = a - e;
    for (n = 1; n <= d && t[a - n] === r[s - n]; n++) ;
    return rr = r.slice(e, 1 < n ? 1 - n : void 0);
  }
  function sr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function or() {
    return !0;
  }
  function ru() {
    return !1;
  }
  function kt(e) {
    function t(a, n, r, s, d) {
      this._reactName = a, this._targetInst = r, this.type = n, this.nativeEvent = s, this.target = d, this.currentTarget = null;
      for (var m in e)
        e.hasOwnProperty(m) && (a = e[m], this[m] = a ? a(s) : s[m]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? or : ru, this.isPropagationStopped = ru, this;
    }
    return D(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = or);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = or);
      },
      persist: function() {
      },
      isPersistent: or
    }), t;
  }
  var an = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, dr = kt(an), ii = D({}, an, { view: 0, detail: 0 }), i0 = kt(ii), Qs, Xs, ri, cr = D({}, ii, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Fs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ri && (ri && e.type === "mousemove" ? (Qs = e.screenX - ri.screenX, Xs = e.screenY - ri.screenY) : Xs = Qs = 0, ri = e), Qs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Xs;
    }
  }), su = kt(cr), r0 = D({}, cr, { dataTransfer: 0 }), s0 = kt(r0), o0 = D({}, ii, { relatedTarget: 0 }), Ks = kt(o0), d0 = D({}, an, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), c0 = kt(d0), u0 = D({}, an, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), h0 = kt(u0), m0 = D({}, an, { data: 0 }), ou = kt(m0), f0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, p0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, g0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function b0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = g0[e]) ? !!t[e] : !1;
  }
  function Fs() {
    return b0;
  }
  var v0 = D({}, ii, {
    key: function(e) {
      if (e.key) {
        var t = f0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = sr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? p0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Fs,
    charCode: function(e) {
      return e.type === "keypress" ? sr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? sr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), x0 = kt(v0), y0 = D({}, cr, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), du = kt(y0), N0 = D({}, an, { submitter: 0 }), S0 = kt(N0), w0 = D({}, ii, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Fs
  }), T0 = kt(w0), C0 = D({}, an, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), E0 = kt(C0), j0 = D({}, cr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), z0 = kt(j0), A0 = D({}, an, {
    newState: 0,
    oldState: 0,
    source: 0
  }), _0 = kt(A0), O0 = [9, 13, 27, 32], Zs = Ua && "CompositionEvent" in window, si = null;
  Ua && "documentMode" in document && (si = document.documentMode);
  var R0 = Ua && "TextEvent" in window && !si, cu = Ua && (!Zs || si && 8 < si && 11 >= si), uu = " ", hu = !1;
  function mu(e, t) {
    switch (e) {
      case "keyup":
        return O0.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function fu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var hl = !1;
  function D0(e, t) {
    switch (e) {
      case "compositionend":
        return fu(t);
      case "keypress":
        return t.which !== 32 ? null : (hu = !0, uu);
      case "textInput":
        return e = t.data, e === uu && hu ? null : e;
      default:
        return null;
    }
  }
  function k0(e, t) {
    if (hl)
      return e === "compositionend" || !Zs && mu(e, t) ? (e = iu(), rr = qs = tn = null, hl = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return cu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var M0 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function pu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!M0[e.type] : t === "textarea";
  }
  function gu(e, t, a, n) {
    cl ? ul ? ul.push(n) : ul = [n] : cl = n, t = us(t, "onChange"), 0 < t.length && (a = new dr(
      "onChange",
      "change",
      null,
      a,
      n
    ), e.push({ event: a, listeners: t }));
  }
  var oi = null, di = null;
  function L0(e) {
    nf(e, 0);
  }
  function ur(e) {
    var t = ai(e);
    if (Jc(t)) return e;
  }
  function bu(e, t) {
    if (e === "change") return t;
  }
  var vu = !1;
  if (Ua) {
    var Js;
    if (Ua) {
      var Ps = "oninput" in document;
      if (!Ps) {
        var xu = document.createElement("div");
        xu.setAttribute("oninput", "return;"), Ps = typeof xu.oninput == "function";
      }
      Js = Ps;
    } else Js = !1;
    vu = Js && (!document.documentMode || 9 < document.documentMode);
  }
  function yu() {
    oi && (oi.detachEvent("onpropertychange", Nu), di = oi = null);
  }
  function Nu(e) {
    if (e.propertyName === "value" && ur(di)) {
      var t = [];
      gu(
        t,
        di,
        e,
        Vs(e)
      ), lu(L0, t);
    }
  }
  function H0(e, t, a) {
    e === "focusin" ? (yu(), oi = t, di = a, oi.attachEvent("onpropertychange", Nu)) : e === "focusout" && yu();
  }
  function B0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ur(di);
  }
  function U0(e, t) {
    if (e === "click") return ur(t);
  }
  function I0(e, t) {
    if (e === "input" || e === "change")
      return ur(t);
  }
  function G0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Zt = typeof Object.is == "function" ? Object.is : G0;
  function ci(e, t) {
    if (Zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), n = Object.keys(t);
    if (a.length !== n.length) return !1;
    for (n = 0; n < a.length; n++) {
      var r = a[n];
      if (!Jl.call(t, r) || !Zt(e[r], t[r]))
        return !1;
    }
    return !0;
  }
  function Ws(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Su(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function wu(e, t) {
    var a = Su(e);
    e = 0;
    for (var n; a; ) {
      if (a.nodeType === 3) {
        if (n = e + a.textContent.length, e <= t && n >= t)
          return { node: a, offset: t - e };
        e = n;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Su(a);
    }
  }
  function Tu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Tu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Cu(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ws(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Ws(e.document);
    }
    return t;
  }
  function eo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var V0 = Ua && "documentMode" in document && 11 >= document.documentMode, ml = null, to = null, hi = null, ao = !1;
  function Eu(e, t, a) {
    var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    ao || ml == null || ml !== Ws(n) || (n = ml, "selectionStart" in n && eo(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), hi && ci(hi, n) || (hi = n, n = us(to, "onSelect"), 0 < n.length && (t = new dr(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: n }), t.target = ml)));
  }
  function kn(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var fl = {
    animationend: kn("Animation", "AnimationEnd"),
    animationiteration: kn("Animation", "AnimationIteration"),
    animationstart: kn("Animation", "AnimationStart"),
    transitionrun: kn("Transition", "TransitionRun"),
    transitionstart: kn("Transition", "TransitionStart"),
    transitioncancel: kn("Transition", "TransitionCancel"),
    transitionend: kn("Transition", "TransitionEnd")
  }, no = {}, ju = {};
  Ua && (ju = document.createElement("div").style, "AnimationEvent" in window || (delete fl.animationend.animation, delete fl.animationiteration.animation, delete fl.animationstart.animation), "TransitionEvent" in window || delete fl.transitionend.transition);
  function Mn(e) {
    if (no[e]) return no[e];
    if (!fl[e]) return e;
    var t = fl[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in ju)
        return no[e] = t[a];
    return e;
  }
  var zu = Mn("animationend"), Au = Mn("animationiteration"), _u = Mn("animationstart"), Y0 = Mn("transitionrun"), $0 = Mn("transitionstart"), q0 = Mn("transitioncancel"), Ou = Mn("transitionend"), Ru = /* @__PURE__ */ new Map(), lo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  lo.push("scrollEnd");
  function ma(e, t) {
    Ru.set(e, t), Dn(t, [e]);
  }
  var Q0 = 0;
  function Ia(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = ba.identifierPrefix;
    var a = Q0++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function Du(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, a = kl;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var r = e[a[n]];
        if (r != null) {
          if (r === "none") return "none";
          t = t == null ? r : t + (" " + r);
        }
      }
    return t ?? e.default;
  }
  function Ga(e, t) {
    return e = Du(e), t = Du(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var hr = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, la = [], pl = 0, io = 0;
  function mr() {
    for (var e = pl, t = io = pl = 0; t < e; ) {
      var a = la[t];
      la[t++] = null;
      var n = la[t];
      la[t++] = null;
      var r = la[t];
      la[t++] = null;
      var s = la[t];
      if (la[t++] = null, n !== null && r !== null) {
        var d = n.pending;
        d === null ? r.next = r : (r.next = d.next, d.next = r), n.pending = r;
      }
      s !== 0 && ku(a, r, s);
    }
  }
  function fr(e, t, a, n) {
    la[pl++] = e, la[pl++] = t, la[pl++] = a, la[pl++] = n, io |= n, e.lanes |= n, e = e.alternate, e !== null && (e.lanes |= n);
  }
  function ro(e, t, a, n) {
    return fr(e, t, a, n), pr(e);
  }
  function Ln(e, t) {
    return fr(e, null, null, t), pr(e);
  }
  function ku(e, t, a) {
    e.lanes |= a;
    var n = e.alternate;
    n !== null && (n.lanes |= a);
    for (var r = !1, s = e.return; s !== null; )
      s.childLanes |= a, n = s.alternate, n !== null && (n.childLanes |= a), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (r = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, r && t !== null && (r = 31 - Kt(a), e = s.hiddenUpdates, n = e[r], n === null ? e[r] = [t] : n.push(t), t.lane = a | 536870912), s) : null;
  }
  function pr(e) {
    if (50 < ki)
      throw ki = 0, ls = null, Error(h(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var gl = {};
  function X0(e, t, a, n) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function It(e, t, a, n) {
    return new X0(e, t, a, n);
  }
  function so(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Va(e, t) {
    var a = e.alternate;
    return a === null ? (a = It(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Mu(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function gr(e, t, a, n, r, s) {
    var d = 0;
    if (n = e, typeof n == "function") so(n) && (d = 1);
    else if (typeof n == "string")
      d = Nb(
        e,
        a,
        Dt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (n) {
        case qe:
          return e = It(31, a, t, r), e.elementType = qe, e.lanes = s, e;
        case Me:
          return Hn(a.children, r, s, t);
        case He:
          d = 8, r |= 24;
          break;
        case Pe:
          return e = It(12, a, t, r | 2), e.elementType = Pe, e.lanes = s, e;
        case _:
          return e = It(13, a, t, r), e.elementType = _, e.lanes = s, e;
        case Y:
          return e = It(19, a, t, r), e.elementType = Y, e.lanes = s, e;
        case yt:
        case y:
          return e = r | 32, e = It(30, a, t, e), e.elementType = y, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case Re:
                d = 10;
                break e;
              case st:
                d = 9;
                break e;
              case G:
                d = 11;
                break e;
              case pe:
                d = 14;
                break e;
              case Se:
                d = 16, n = null;
                break e;
            }
          d = 29, a = Error(
            h(130, e === null ? "null" : typeof e, "")
          ), n = null;
      }
    return t = It(d, a, t, r), t.elementType = e, t.type = n, t.lanes = s, t;
  }
  function Hn(e, t, a, n) {
    return e = It(7, e, n, t), e.lanes = a, e;
  }
  function oo(e, t, a) {
    return e = It(6, e, null, t), e.lanes = a, e;
  }
  function Lu(e) {
    var t = It(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function co(e, t, a) {
    return t = It(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Hu = /* @__PURE__ */ new WeakMap();
  function ia(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Hu.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Zi(t)
      }, Hu.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Zi(t)
    };
  }
  var bl = [], vl = 0, br = null, mi = 0, ra = [], sa = 0, nn = null, Ca = 1, Ea = "";
  function Ya(e, t) {
    bl[vl++] = mi, bl[vl++] = br, br = e, mi = t;
  }
  function Bu(e, t, a) {
    ra[sa++] = Ca, ra[sa++] = Ea, ra[sa++] = nn, nn = e;
    var n = Ca;
    e = Ea;
    var r = 32 - Kt(n) - 1;
    n &= ~(1 << r), a += 1;
    var s = 32 - Kt(t) + r;
    if (30 < s) {
      var d = r - r % 5;
      s = (n & (1 << d) - 1).toString(32), n >>= d, r -= d, Ca = 1 << 32 - Kt(t) + r | a << r | n, Ea = s + e;
    } else
      Ca = 1 << s | a << r | n, Ea = e;
  }
  function vr(e) {
    e.return !== null && (Ya(e, 1), Bu(e, 1, 0));
  }
  function uo(e) {
    for (; e === br; )
      br = bl[--vl], bl[vl] = null, mi = bl[--vl], bl[vl] = null;
    for (; e === nn; )
      nn = ra[--sa], ra[sa] = null, Ea = ra[--sa], ra[sa] = null, Ca = ra[--sa], ra[sa] = null;
  }
  function Uu(e, t) {
    ra[sa++] = Ca, ra[sa++] = Ea, ra[sa++] = nn, Ca = t.id, Ea = t.overflow, nn = e;
  }
  var bt = null, We = null, je = !1, ln = null, oa = !1, ho = Error(h(519));
  function rn(e) {
    var t = Error(
      h(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw fi(ia(t, e)), ho;
  }
  function Iu(e) {
    var t = e.stateNode, a = e.type, n = e.memoizedProps;
    switch (t[Nt] = e, t[Ut] = n, a) {
      case "dialog":
        _e("cancel", t), _e("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        _e("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Li.length; a++)
          _e(Li[a], t);
        break;
      case "source":
        _e("error", t);
        break;
      case "img":
      case "image":
      case "link":
        _e("error", t), _e("load", t);
        break;
      case "details":
        _e("toggle", t);
        break;
      case "input":
        _e("invalid", t), Pc(
          t,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        _e("invalid", t);
        break;
      case "textarea":
        _e("invalid", t), eu(t, n.value, n.defaultValue, n.children);
    }
    a = n.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || n.suppressHydrationWarning === !0 || of(t.textContent, a) ? (n.popover != null && (_e("beforetoggle", t), _e("toggle", t)), n.onScroll != null && _e("scroll", t), n.onScrollEnd != null && _e("scrollend", t), n.onClick != null && (t.onclick = Ta), t = !0) : t = !1, t || rn(e, !0);
  }
  function xr(e) {
    for (bt = e.return; bt; )
      switch (bt.tag) {
        case 5:
        case 31:
        case 13:
          oa = !1;
          return;
        case 27:
        case 3:
          oa = !0;
          return;
        default:
          bt = bt.return;
      }
  }
  function xl(e) {
    if (e !== bt) return !1;
    if (!je) return xr(e), je = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Vd(e.type, e.memoizedProps)), a = !a), a && We && rn(e), xr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(h(317));
      We = jf(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(h(317));
      We = jf(e);
    } else
      t === 27 ? (t = We, Sn(e.type) ? (e = Jd, Jd = null, We = e) : We = t) : We = bt ? ca(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Bn() {
    We = bt = null, je = !1;
  }
  function mo() {
    var e = ln;
    return e !== null && (Yt === null ? Yt = e : Yt.push.apply(
      Yt,
      e
    ), ln = null), e;
  }
  function fi(e) {
    ln === null ? ln = [e] : ln.push(e);
  }
  var fo = Rt(null), Un = null, $a = null;
  function sn(e, t, a) {
    Ye(fo, t._currentValue), t._currentValue = a;
  }
  function qa(e) {
    e._currentValue = fo.current, nt(fo);
  }
  function yr(e, t, a) {
    for (; e !== null; ) {
      var n = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, n !== null && (n.childLanes |= t)) : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function po(e, t, a, n) {
    var r = e.child;
    for (r !== null && (r.return = e); r !== null; ) {
      var s = r.dependencies;
      if (s !== null) {
        var d = r.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var m = s;
          s = r;
          for (var b = 0; b < t.length; b++)
            if (m.context === t[b]) {
              s.lanes |= a, m = s.alternate, m !== null && (m.lanes |= a), yr(
                s.return,
                a,
                e
              ), n || (d = null);
              break e;
            }
          s = m.next;
        }
      } else if (r.tag === 18) {
        if (d = r.return, d === null) throw Error(h(341));
        d.lanes |= a, s = d.alternate, s !== null && (s.lanes |= a), yr(d, a, e), d = null;
      } else
        r.tag === 13 && r.memoizedState !== null && r.memoizedState.dehydrated === null ? (r.lanes |= a, d = r.alternate, d !== null && (d.lanes |= a), yr(
          r.return,
          a,
          e
        ), d = r.child, d = d !== null ? d.sibling : null) : d = r.child;
      if (d !== null) d.return = r;
      else
        for (d = r; d !== null; ) {
          if (d === e) {
            d = null;
            break;
          }
          if (r = d.sibling, r !== null) {
            r.return = d.return, d = r;
            break;
          }
          d = d.return;
        }
      r = d;
    }
  }
  function In(e, t, a, n) {
    e = null;
    for (var r = t, s = !1; r !== null; ) {
      if (!s) {
        if ((r.flags & 524288) !== 0) s = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var d = r.alternate;
        if (d === null) throw Error(h(387));
        if (d = d.memoizedProps, d !== null) {
          var m = r.type;
          Zt(r.pendingProps.value, d.value) || (e !== null ? e.push(m) : e = [m]);
        }
      } else if (r === Ma.current) {
        if (d = r.alternate, d === null) throw Error(h(387));
        d.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push($l) : e = [$l]);
      }
      r = r.return;
    }
    return e !== null && po(
      t,
      e,
      a,
      n
    ), t.flags |= 262144, e !== null;
  }
  function Nr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Zt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Gn(e) {
    Un = e, $a = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function St(e) {
    return Gu(Un, e);
  }
  function Sr(e, t) {
    return Un === null && Gn(e), Gu(e, t);
  }
  function Gu(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, $a === null) {
      if (e === null) throw Error(h(308));
      $a = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else $a = $a.next = t;
    return a;
  }
  var K0 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, n) {
        e.push(n);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, F0 = l.unstable_scheduleCallback, Z0 = l.unstable_NormalPriority, dt = {
    $$typeof: Re,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function go() {
    return {
      controller: new K0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function pi(e) {
    e.refCount--, e.refCount === 0 && F0(Z0, function() {
      e.controller.abort();
    });
  }
  function Vu(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var n = t[e];
        a.indexOf(n) === -1 && a.push(n);
      }
    }
  }
  var gi = null;
  function J0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var bi = null, bo = 0, Vn = 0, yl = null;
  function P0(e, t) {
    if (bi === null) {
      var a = bi = [];
      bo = 0, Vn = Dd(), yl = {
        status: "pending",
        value: void 0,
        then: function(n) {
          a.push(n);
        }
      };
    }
    return bo++, t.then(Yu, Yu), t;
  }
  function Yu() {
    if (--bo === 0 && (gi = null, bi !== null)) {
      yl !== null && (yl.status = "fulfilled");
      var e = bi;
      bi = null, Vn = 0, yl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function W0(e, t) {
    var a = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(r) {
        a.push(r);
      }
    };
    return e.then(
      function() {
        n.status = "fulfilled", n.value = t;
        for (var r = 0; r < a.length; r++) (0, a[r])(t);
      },
      function(r) {
        for (n.status = "rejected", n.reason = r, r = 0; r < a.length; r++)
          (0, a[r])(void 0);
      }
    ), n;
  }
  var $u = ae.S;
  ae.S = function(e, t) {
    if (Lm = ce(), typeof t == "object" && t !== null && typeof t.then == "function" && P0(e, t), gi !== null)
      for (var a = Bl; a !== null; )
        Vu(a, gi), a = a.next;
    if (a = e.types, a !== null) {
      for (var n = Bl; n !== null; )
        Vu(n, a), n = n.next;
      if (Vn !== 0) {
        n = gi, n === null && (n = gi = []);
        for (var r = 0; r < a.length; r++) {
          var s = a[r];
          n.indexOf(s) === -1 && n.push(s);
        }
      }
    }
    $u !== null && $u(e, t);
  };
  var Yn = Rt(null);
  function vo() {
    var e = Yn.current;
    return e !== null ? e : Je.pooledCache;
  }
  function wr(e, t) {
    t === null ? Ye(Yn, Yn.current) : Ye(Yn, t.pool);
  }
  function qu() {
    var e = vo();
    return e === null ? null : { parent: dt._currentValue, pool: e };
  }
  var Nl = Error(h(460)), xo = Error(h(474)), Tr = Error(h(542)), Cr = { then: function() {
  } };
  function Qu(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Xu(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Ta, Ta), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Fu(e), e === void 0 && !("reason" in t) ? Error(h(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Ta, Ta);
        else {
          if (e = Je, e !== null && 100 < e.shellSuspendCounter)
            throw Error(h(482));
          e = t, e.status = "pending", e.then(
            function(n) {
              if (t.status === "pending") {
                var r = t;
                r.status = "fulfilled", r.value = n;
              }
            },
            function(n) {
              if (t.status === "pending") {
                var r = t;
                r.status = "rejected", r.reason = n;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Fu(e), e;
        }
        throw qn = t, Nl;
    }
  }
  function $n(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (qn = a, Nl) : a;
    }
  }
  var qn = null;
  function Ku() {
    if (qn === null) throw Error(h(459));
    var e = qn;
    return qn = null, e;
  }
  function Fu(e) {
    if (e === Nl || e === Tr)
      throw Error(h(483));
  }
  var Sl = null, vi = 0;
  function Er(e) {
    var t = vi;
    return vi += 1, Sl === null && (Sl = []), Xu(Sl, e, t);
  }
  function on(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function jr(e, t) {
    throw t.$$typeof === c ? Error(h(525)) : (e = Object.prototype.toString.call(t), Error(
      h(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Zu(e) {
    function t(S, x) {
      if (e) {
        var T = S.deletions;
        T === null ? (S.deletions = [x], S.flags |= 16) : T.push(x);
      }
    }
    function a(S, x) {
      if (!e) return null;
      for (; x !== null; )
        t(S, x), x = x.sibling;
      return null;
    }
    function n(S) {
      for (var x = /* @__PURE__ */ new Map(); S !== null; )
        S.key === null ? x.set(S.index, S) : x.set(S.key, S), S = S.sibling;
      return x;
    }
    function r(S, x) {
      return S = Va(S, x), S.index = 0, S.sibling = null, S;
    }
    function s(S, x, T) {
      return S.index = T, e ? (T = S.alternate, T !== null ? (T = T.index, T < x ? (S.flags |= 2, x) : T) : (S.flags |= 134217730, x)) : (S.flags |= 1048576, x);
    }
    function d(S) {
      return e && S.alternate === null && (S.flags |= 134217730), S;
    }
    function m(S, x, T, O) {
      return x === null || x.tag !== 6 ? (x = oo(T, S.mode, O), x.return = S, x) : (x = r(x, T), x.return = S, x);
    }
    function b(S, x, T, O) {
      var ee = T.type;
      return ee === Me ? (S = z(
        S,
        x,
        T.props.children,
        O,
        T.key
      ), on(S, T), S) : x !== null && (x.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === Se && $n(ee) === x.type) ? (x = r(x, T.props), on(x, T), x.return = S, x) : (x = gr(
        T.type,
        T.key,
        T.props,
        null,
        S.mode,
        O
      ), on(x, T), x.return = S, x);
    }
    function w(S, x, T, O) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== T.containerInfo || x.stateNode.implementation !== T.implementation ? (x = co(T, S.mode, O), x.return = S, x) : (x = r(x, T.children || []), x.return = S, x);
    }
    function z(S, x, T, O, ee) {
      return x === null || x.tag !== 7 ? (x = Hn(
        T,
        S.mode,
        O,
        ee
      ), x.return = S, x) : (x = r(x, T), x.return = S, x);
    }
    function R(S, x, T) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return x = oo(
          "" + x,
          S.mode,
          T
        ), x.return = S, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case se:
            return T = gr(
              x.type,
              x.key,
              x.props,
              null,
              S.mode,
              T
            ), on(T, x), T.return = S, T;
          case le:
            return x = co(
              x,
              S.mode,
              T
            ), x.return = S, x;
          case Se:
            return x = $n(x), R(S, x, T);
        }
        if (Ee(x) || te(x))
          return x = Hn(
            x,
            S.mode,
            T,
            null
          ), x.return = S, x;
        if (typeof x.then == "function")
          return R(S, Er(x), T);
        if (x.$$typeof === Re)
          return R(
            S,
            Sr(S, x),
            T
          );
        jr(S, x);
      }
      return null;
    }
    function N(S, x, T, O) {
      var ee = x !== null ? x.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return ee !== null ? null : m(S, x, "" + T, O);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case se:
            return T.key === ee ? b(S, x, T, O) : null;
          case le:
            return T.key === ee ? w(S, x, T, O) : null;
          case Se:
            return T = $n(T), N(S, x, T, O);
        }
        if (Ee(T) || te(T))
          return ee !== null ? null : z(S, x, T, O, null);
        if (typeof T.then == "function")
          return N(
            S,
            x,
            Er(T),
            O
          );
        if (T.$$typeof === Re)
          return N(
            S,
            x,
            Sr(S, T),
            O
          );
        jr(S, T);
      }
      return null;
    }
    function C(S, x, T, O, ee) {
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return S = S.get(T) || null, m(x, S, "" + O, ee);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case se:
            return S = S.get(
              O.key === null ? T : O.key
            ) || null, b(x, S, O, ee);
          case le:
            return S = S.get(
              O.key === null ? T : O.key
            ) || null, w(x, S, O, ee);
          case Se:
            return O = $n(O), C(
              S,
              x,
              T,
              O,
              ee
            );
        }
        if (Ee(O) || te(O))
          return S = S.get(T) || null, z(x, S, O, ee, null);
        if (typeof O.then == "function")
          return C(
            S,
            x,
            T,
            Er(O),
            ee
          );
        if (O.$$typeof === Re)
          return C(
            S,
            x,
            T,
            Sr(x, O),
            ee
          );
        jr(x, O);
      }
      return null;
    }
    function Q(S, x, T, O) {
      for (var ee = null, ke = null, ie = x, ue = x = 0, ht = null; ie !== null && ue < T.length; ue++) {
        ie.index > ue ? (ht = ie, ie = null) : ht = ie.sibling;
        var Le = N(
          S,
          ie,
          T[ue],
          O
        );
        if (Le === null) {
          ie === null && (ie = ht);
          break;
        }
        e && ie && Le.alternate === null && t(S, ie), x = s(Le, x, ue), ke === null ? ee = Le : ke.sibling = Le, ke = Le, ie = ht;
      }
      if (ue === T.length)
        return a(S, ie), je && Ya(S, ue), ee;
      if (ie === null) {
        for (; ue < T.length; ue++)
          ie = R(S, T[ue], O), ie !== null && (x = s(
            ie,
            x,
            ue
          ), ke === null ? ee = ie : ke.sibling = ie, ke = ie);
        return je && Ya(S, ue), ee;
      }
      for (ie = n(ie); ue < T.length; ue++)
        ht = C(
          ie,
          S,
          ue,
          T[ue],
          O
        ), ht !== null && (e && (Le = ht.alternate, Le !== null && ie.delete(Le.key === null ? ue : Le.key)), x = s(
          ht,
          x,
          ue
        ), ke === null ? ee = ht : ke.sibling = ht, ke = ht);
      return e && ie.forEach(function(jn) {
        return t(S, jn);
      }), je && Ya(S, ue), ee;
    }
    function ne(S, x, T, O) {
      if (T == null) throw Error(h(151));
      for (var ee = null, ke = null, ie = x, ue = x = 0, ht = null, Le = T.next(); ie !== null && !Le.done; ue++, Le = T.next()) {
        ie.index > ue ? (ht = ie, ie = null) : ht = ie.sibling;
        var jn = N(S, ie, Le.value, O);
        if (jn === null) {
          ie === null && (ie = ht);
          break;
        }
        e && ie && jn.alternate === null && t(S, ie), x = s(jn, x, ue), ke === null ? ee = jn : ke.sibling = jn, ke = jn, ie = ht;
      }
      if (Le.done)
        return a(S, ie), je && Ya(S, ue), ee;
      if (ie === null) {
        for (; !Le.done; ue++, Le = T.next())
          Le = R(S, Le.value, O), Le !== null && (x = s(Le, x, ue), ke === null ? ee = Le : ke.sibling = Le, ke = Le);
        return je && Ya(S, ue), ee;
      }
      for (ie = n(ie); !Le.done; ue++, Le = T.next())
        Le = C(ie, S, ue, Le.value, O), Le !== null && (e && (ht = Le.alternate, ht !== null && ie.delete(
          ht.key === null ? ue : ht.key
        )), x = s(Le, x, ue), ke === null ? ee = Le : ke.sibling = Le, ke = Le);
      return e && ie.forEach(function(Db) {
        return t(S, Db);
      }), je && Ya(S, ue), ee;
    }
    function Ne(S, x, T, O) {
      if (typeof T == "object" && T !== null && T.type === Me && T.key === null && T.props.ref === void 0 && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case se:
            e: {
              for (var ee = T.key; x !== null; ) {
                if (x.key === ee) {
                  if (ee = T.type, ee === Me) {
                    if (x.tag === 7) {
                      a(
                        S,
                        x.sibling
                      ), O = r(
                        x,
                        T.props.children
                      ), on(O, T), O.return = S, S = O;
                      break e;
                    }
                  } else if (x.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === Se && $n(ee) === x.type) {
                    a(
                      S,
                      x.sibling
                    ), O = r(x, T.props), on(O, T), O.return = S, S = O;
                    break e;
                  }
                  a(S, x);
                  break;
                } else t(S, x);
                x = x.sibling;
              }
              T.type === Me ? (O = Hn(
                T.props.children,
                S.mode,
                O,
                T.key
              ), on(O, T), O.return = S, S = O) : (O = gr(
                T.type,
                T.key,
                T.props,
                null,
                S.mode,
                O
              ), on(O, T), O.return = S, S = O);
            }
            return d(S);
          case le:
            e: {
              for (ee = T.key; x !== null; ) {
                if (x.key === ee)
                  if (x.tag === 4 && x.stateNode.containerInfo === T.containerInfo && x.stateNode.implementation === T.implementation) {
                    a(
                      S,
                      x.sibling
                    ), O = r(x, T.children || []), O.return = S, S = O;
                    break e;
                  } else {
                    a(S, x);
                    break;
                  }
                else t(S, x);
                x = x.sibling;
              }
              O = co(T, S.mode, O), O.return = S, S = O;
            }
            return d(S);
          case Se:
            return T = $n(T), Ne(
              S,
              x,
              T,
              O
            );
        }
        if (Ee(T))
          return Q(
            S,
            x,
            T,
            O
          );
        if (te(T)) {
          if (ee = te(T), typeof ee != "function") throw Error(h(150));
          return T = ee.call(T), ne(
            S,
            x,
            T,
            O
          );
        }
        if (typeof T.then == "function")
          return Ne(
            S,
            x,
            Er(T),
            O
          );
        if (T.$$typeof === Re)
          return Ne(
            S,
            x,
            Sr(S, T),
            O
          );
        jr(S, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, x !== null && x.tag === 6 ? (a(S, x.sibling), O = r(x, T), O.return = S, S = O) : (a(S, x), O = oo(T, S.mode, O), O.return = S, S = O), d(S)) : a(S, x);
    }
    return function(S, x, T, O) {
      try {
        vi = 0;
        var ee = Ne(
          S,
          x,
          T,
          O
        );
        return Sl = null, ee;
      } catch (ie) {
        if (ie === Nl || ie === Tr) throw ie;
        var ke = It(29, ie, null, S.mode);
        return ke.lanes = O, ke.return = S, ke;
      } finally {
      }
    };
  }
  var Qn = Zu(!0), Ju = Zu(!1), dn = !1;
  function yo(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function No(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function cn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function un(e, t, a) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Ve & 2) !== 0) {
      var r = n.pending;
      return r === null ? t.next = t : (t.next = r.next, r.next = t), n.pending = t, t = pr(e), ku(e, null, a), t;
    }
    return fr(e, n, t, a), pr(e);
  }
  function xi(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var n = t.lanes;
      n &= e.pendingLanes, a |= n, t.lanes = a, Bc(e, a);
    }
  }
  function So(e, t) {
    var a = e.updateQueue, n = e.alternate;
    if (n !== null && (n = n.updateQueue, a === n)) {
      var r = null, s = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var d = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          s === null ? r = s = d : s = s.next = d, a = a.next;
        } while (a !== null);
        s === null ? r = s = t : s = s.next = t;
      } else r = s = t;
      a = {
        baseState: n.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: s,
        shared: n.shared,
        callbacks: n.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var wo = !1;
  function yi() {
    if (wo) {
      var e = yl;
      if (e !== null) throw e;
    }
  }
  function Ni(e, t, a, n) {
    wo = !1;
    var r = e.updateQueue;
    dn = !1;
    var s = r.firstBaseUpdate, d = r.lastBaseUpdate, m = r.shared.pending;
    if (m !== null) {
      r.shared.pending = null;
      var b = m, w = b.next;
      b.next = null, d === null ? s = w : d.next = w, d = b;
      var z = e.alternate;
      z !== null && (z = z.updateQueue, m = z.lastBaseUpdate, m !== d && (m === null ? z.firstBaseUpdate = w : m.next = w, z.lastBaseUpdate = b));
    }
    if (s !== null) {
      var R = r.baseState;
      d = 0, z = w = b = null, m = s;
      do {
        var N = m.lane & -536870913, C = N !== m.lane;
        if (C ? (De & N) === N : (n & N) === N) {
          N !== 0 && N === Vn && (wo = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          e: {
            var Q = e, ne = m;
            N = t;
            var Ne = a;
            switch (ne.tag) {
              case 1:
                if (Q = ne.payload, typeof Q == "function") {
                  R = Q.call(Ne, R, N);
                  break e;
                }
                R = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = ne.payload, N = typeof Q == "function" ? Q.call(Ne, R, N) : Q, N == null) break e;
                R = D({}, R, N);
                break e;
              case 2:
                dn = !0;
            }
          }
          N = m.callback, N !== null && (e.flags |= 64, C && (e.flags |= 8192), C = r.callbacks, C === null ? r.callbacks = [N] : C.push(N));
        } else
          C = {
            lane: N,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, z === null ? (w = z = C, b = R) : z = z.next = C, d |= N;
        if (m = m.next, m === null) {
          if (m = r.shared.pending, m === null)
            break;
          C = m, m = C.next, C.next = null, r.lastBaseUpdate = C, r.shared.pending = null;
        }
      } while (!0);
      z === null && (b = R), r.baseState = b, r.firstBaseUpdate = w, r.lastBaseUpdate = z, s === null && (r.shared.lanes = 0), vn |= d, e.lanes = d, e.memoizedState = R;
    }
  }
  function Pu(e, t) {
    if (typeof e != "function")
      throw Error(h(191, e));
    e.call(t);
  }
  function Wu(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Pu(a[e], t);
  }
  var hn = Rt(null), zr = Rt(0);
  function eh(e, t) {
    e = Za, Ye(zr, e), Ye(hn, t), Za = e | t.baseLanes;
  }
  function To() {
    Ye(zr, Za), Ye(hn, hn.current);
  }
  function Co() {
    Za = zr.current, nt(hn), nt(zr);
  }
  var wt = Rt(null), zt = null;
  function mn(e) {
    var t = e.alternate;
    Ye(Tt, Tt.current & 1), Ye(wt, e), zt === null && (t === null || hn.current !== null || t.memoizedState !== null) && (zt = e);
  }
  function Eo(e) {
    Ye(Tt, Tt.current), Ye(wt, e), zt === null && (zt = e);
  }
  function th(e) {
    e.tag === 22 ? (Ye(Tt, Tt.current), Ye(wt, e), zt === null && (zt = e)) : fn();
  }
  function fn() {
    Ye(Tt, Tt.current), Ye(wt, wt.current);
  }
  function Jt(e) {
    nt(wt), zt === e && (zt = null), nt(Tt);
  }
  var Tt = Rt(0);
  function Si(e, t) {
    Ye(wt, wt.current), Ye(Tt, t);
  }
  function jo(e) {
    nt(Tt), nt(wt), zt === e && (zt = null);
  }
  function Ar(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Fd(a) || Zd(a)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Qa = 0, ye = null, Fe = null, ct = null, _r = !1, wl = !1, Xn = !1, Or = 0, wi = 0, Tl = null, eg = 0;
  function it() {
    throw Error(h(321));
  }
  function zo(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Zt(e[a], t[a])) return !1;
    return !0;
  }
  function Ao(e, t, a, n, r, s) {
    return Qa = s, ye = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ae.H = e === null || e.memoizedState === null ? Bh : Uh, Xn = !1, s = a(n, r), Xn = !1, wl && (s = nh(
      t,
      a,
      n,
      r
    )), ah(e), s;
  }
  function ah(e) {
    ae.H = Br;
    var t = Fe !== null && Fe.next !== null;
    if (Qa = 0, ct = Fe = ye = null, _r = !1, wi = 0, Tl = null, t) throw Error(h(300));
    e === null || ut || (e = e.dependencies, e !== null && Nr(e) && (ut = !0));
  }
  function nh(e, t, a, n) {
    ye = e;
    var r = 0;
    do {
      if (wl && (Tl = null), wi = 0, wl = !1, 25 <= r) throw Error(h(301));
      if (r += 1, ct = Fe = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      ae.H = og, s = t(a, n);
    } while (wl);
    return s;
  }
  function tg() {
    var e = ae.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ti(t) : t, e = e.useState()[0], (Fe !== null ? Fe.memoizedState : null) !== e && (ye.flags |= 1024), t;
  }
  function _o() {
    var e = Or !== 0;
    return Or = 0, e;
  }
  function Oo(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Ro(e) {
    if (_r) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      _r = !1;
    }
    Qa = 0, ct = Fe = ye = null, wl = !1, wi = Or = 0, Tl = null;
  }
  function Mt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ct === null ? ye.memoizedState = ct = e : ct = ct.next = e, ct;
  }
  function ot() {
    if (Fe === null) {
      var e = ye.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Fe.next;
    var t = ct === null ? ye.memoizedState : ct.next;
    if (t !== null)
      ct = t, Fe = e;
    else {
      if (e === null)
        throw ye.alternate === null ? Error(h(467)) : Error(h(310));
      Fe = e, e = {
        memoizedState: Fe.memoizedState,
        baseState: Fe.baseState,
        baseQueue: Fe.baseQueue,
        queue: Fe.queue,
        next: null
      }, ct === null ? ye.memoizedState = ct = e : ct = ct.next = e;
    }
    return ct;
  }
  function Rr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ti(e) {
    var t = wi;
    return wi += 1, Tl === null && (Tl = []), e = Xu(Tl, e, t), t = ye, (ct === null ? t.memoizedState : ct.next) === null && (t = t.alternate, ae.H = t === null || t.memoizedState === null ? Bh : Uh), e;
  }
  function Dr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ti(e);
      if (e.$$typeof === L) return;
      if (e.$$typeof === Re) return St(e);
    }
    throw Error(h(438, String(e)));
  }
  function Do(e) {
    var t = null, a = ye.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var n = ye.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (t = {
        data: n.data.map(function(r) {
          return r.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Rr(), ye.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), n = 0; n < e; n++)
        a[n] = Ot;
    return t.index++, a;
  }
  function Xa(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function kr(e) {
    var t = ot();
    return ko(t, Fe, e);
  }
  function ko(e, t, a) {
    var n = e.queue;
    if (n === null) throw Error(h(311));
    n.lastRenderedReducer = a;
    var r = e.baseQueue, s = n.pending;
    if (s !== null) {
      if (r !== null) {
        var d = r.next;
        r.next = s.next, s.next = d;
      }
      t.baseQueue = r = s, n.pending = null;
    }
    if (s = e.baseState, r === null) e.memoizedState = s;
    else {
      t = r.next;
      var m = d = null, b = null, w = t, z = !1;
      do {
        var R = w.lane & -536870913;
        if (R !== w.lane ? (De & R) === R : (Qa & R) === R) {
          var N = w.revertLane;
          if (N === 0)
            b !== null && (b = b.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: w.action,
              hasEagerState: w.hasEagerState,
              eagerState: w.eagerState,
              next: null
            }), R === Vn && (z = !0);
          else if ((Qa & N) === N) {
            w = w.next, N === Vn && (z = !0);
            continue;
          } else
            R = {
              lane: 0,
              revertLane: w.revertLane,
              gesture: null,
              action: w.action,
              hasEagerState: w.hasEagerState,
              eagerState: w.eagerState,
              next: null
            }, b === null ? (m = b = R, d = s) : b = b.next = R, ye.lanes |= N, vn |= N;
          R = w.action, Xn && a(s, R), s = w.hasEagerState ? w.eagerState : a(s, R);
        } else
          N = {
            lane: R,
            revertLane: w.revertLane,
            gesture: w.gesture,
            action: w.action,
            hasEagerState: w.hasEagerState,
            eagerState: w.eagerState,
            next: null
          }, b === null ? (m = b = N, d = s) : b = b.next = N, ye.lanes |= R, vn |= R;
        w = w.next;
      } while (w !== null && w !== t);
      if (b === null ? d = s : b.next = m, !Zt(s, e.memoizedState) && (ut = !0, z && (a = yl, a !== null)))
        throw a;
      e.memoizedState = s, e.baseState = d, e.baseQueue = b, n.lastRenderedState = s;
    }
    return r === null && (n.lanes = 0), [e.memoizedState, n.dispatch];
  }
  function Mo(e) {
    var t = ot(), a = t.queue;
    if (a === null) throw Error(h(311));
    a.lastRenderedReducer = e;
    var n = a.dispatch, r = a.pending, s = t.memoizedState;
    if (r !== null) {
      a.pending = null;
      var d = r = r.next;
      do
        s = e(s, d.action), d = d.next;
      while (d !== r);
      Zt(s, t.memoizedState) || (ut = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), a.lastRenderedState = s;
    }
    return [s, n];
  }
  function lh(e, t, a) {
    var n = ye, r = ot(), s = je;
    if (s) {
      if (a === void 0) throw Error(h(407));
      a = a();
    } else a = t();
    var d = !Zt(
      (Fe || r).memoizedState,
      a
    );
    if (d && (r.memoizedState = a, ut = !0), r = r.queue, Bo(sh.bind(null, n, r, e), [
      e
    ]), e = r.getSnapshot !== t || d || ct !== null && (ct.memoizedState.tag & 1) !== 0, Cl(
      e ? 9 : 8,
      { destroy: void 0 },
      rh.bind(null, n, r, a, t),
      null
    ), e) {
      if (n.flags |= 2048, Je === null) throw Error(h(349));
      s || (Qa & 127) !== 0 || ih(n, t, a);
    }
    return a;
  }
  function ih(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = ye.updateQueue, t === null ? (t = Rr(), ye.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function rh(e, t, a, n) {
    t.value = a, t.getSnapshot = n, oh(t) && dh(e);
  }
  function sh(e, t, a) {
    return a(function() {
      oh(t) && dh(e);
    });
  }
  function oh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Zt(e, a);
    } catch {
      return !0;
    }
  }
  function dh(e) {
    var t = Ln(e, 2);
    t !== null && $t(t, e, 2);
  }
  function Lo(e) {
    var t = Mt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), Xn) {
        en(!0);
        try {
          a();
        } finally {
          en(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Xa,
      lastRenderedState: e
    }, t;
  }
  function ch(e, t, a, n) {
    return e.baseState = a, ko(
      e,
      Fe,
      typeof n == "function" ? n : Xa
    );
  }
  function ag(e, t, a, n, r) {
    if (Hr(e)) throw Error(h(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: r,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(d) {
          s.listeners.push(d);
        }
      };
      ae.T !== null ? a(!0) : s.isTransition = !1, n(s), a = t.pending, a === null ? (s.next = t.pending = s, uh(t, s)) : (s.next = a.next, t.pending = a.next = s);
    }
  }
  function uh(e, t) {
    var a = t.action, n = t.payload, r = e.state;
    if (t.isTransition) {
      var s = ae.T, d = {};
      d.types = s !== null ? s.types : null, ae.T = d;
      try {
        var m = a(r, n), b = ae.S;
        b !== null && b(d, m), hh(e, t, m);
      } catch (w) {
        Ho(e, t, w);
      } finally {
        s !== null && d.types !== null && (s.types = d.types), ae.T = s;
      }
    } else
      try {
        s = a(r, n), hh(e, t, s);
      } catch (w) {
        Ho(e, t, w);
      }
  }
  function hh(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(n) {
        mh(e, t, n);
      },
      function(n) {
        return Ho(e, t, n);
      }
    ) : mh(e, t, a);
  }
  function mh(e, t, a) {
    t.status = "fulfilled", t.value = a, fh(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, uh(e, a)));
  }
  function Ho(e, t, a) {
    var n = e.pending;
    if (e.pending = null, n !== null) {
      n = n.next;
      do
        t.status = "rejected", t.reason = a, fh(t), t = t.next;
      while (t !== n);
    }
    e.action = null;
  }
  function fh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ph(e, t) {
    return t;
  }
  function gh(e, t) {
    if (je) {
      var a = Je.formState;
      if (a !== null) {
        e: {
          var n = ye;
          if (je) {
            if (We) {
              t: {
                for (var r = We, s = oa; r.nodeType !== 8; ) {
                  if (!s) {
                    r = null;
                    break t;
                  }
                  if (r = ca(
                    r.nextSibling
                  ), r === null) {
                    r = null;
                    break t;
                  }
                }
                s = r.data, r = s === "F!" || s === "F" ? r : null;
              }
              if (r) {
                We = ca(
                  r.nextSibling
                ), n = r.data === "F!";
                break e;
              }
            }
            rn(n);
          }
          n = !1;
        }
        n && (t = a[0]);
      }
    }
    return a = Mt(), a.memoizedState = a.baseState = t, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ph,
      lastRenderedState: t
    }, a.queue = n, a = Mh.bind(
      null,
      ye,
      n
    ), n.dispatch = a, n = Lo(!1), s = Yo.bind(
      null,
      ye,
      !1,
      n.queue
    ), n = Mt(), r = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, n.queue = r, a = ag.bind(
      null,
      ye,
      r,
      s,
      a
    ), r.dispatch = a, n.memoizedState = e, [t, a, !1];
  }
  function bh(e) {
    var t = ot();
    return vh(t, Fe, e);
  }
  function vh(e, t, a) {
    if (t = ko(
      e,
      t,
      ph
    )[0], e = kr(Xa)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var n = Ti(t);
      } catch (d) {
        throw d === Nl ? Tr : d;
      }
    else n = t;
    t = ot();
    var r = t.queue, s = r.dispatch;
    return a !== t.memoizedState && (ye.flags |= 2048, Cl(
      9,
      { destroy: void 0 },
      ng.bind(null, r, a),
      null
    )), [n, s, e];
  }
  function ng(e, t) {
    e.action = t;
  }
  function xh(e) {
    var t = ot(), a = Fe;
    if (a !== null)
      return vh(t, a, e);
    ot(), t = t.memoizedState, a = ot();
    var n = a.queue.dispatch;
    return a.memoizedState = e, [t, n, !1];
  }
  function Cl(e, t, a, n) {
    return e = { tag: e, create: a, deps: n, inst: t, next: null }, t = ye.updateQueue, t === null && (t = Rr(), ye.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (n = a.next, a.next = e, e.next = n, t.lastEffect = e), e;
  }
  function yh() {
    return ot().memoizedState;
  }
  function Mr(e, t, a, n) {
    var r = Mt();
    ye.flags |= e, r.memoizedState = Cl(
      1 | t,
      { destroy: void 0 },
      a,
      n === void 0 ? null : n
    );
  }
  function Lr(e, t, a, n) {
    var r = ot();
    n = n === void 0 ? null : n;
    var s = r.memoizedState.inst;
    Fe !== null && n !== null && zo(n, Fe.memoizedState.deps) ? r.memoizedState = Cl(t, s, a, n) : (ye.flags |= e, r.memoizedState = Cl(
      1 | t,
      s,
      a,
      n
    ));
  }
  function Nh(e, t) {
    Mr(8390656, 8, e, t);
  }
  function Bo(e, t) {
    Lr(2048, 8, e, t);
  }
  function lg(e) {
    ye.flags |= 4;
    var t = ye.updateQueue;
    if (t === null)
      t = Rr(), ye.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function Sh(e) {
    var t = ot().memoizedState;
    return lg({ ref: t, nextImpl: e }), function() {
      if ((Ve & 2) !== 0) throw Error(h(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function wh(e, t) {
    return Lr(4, 2, e, t);
  }
  function Th(e, t) {
    return Lr(4, 4, e, t);
  }
  function Ch(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Eh(e, t, a) {
    a = a != null ? a.concat([e]) : null, Lr(4, 4, Ch.bind(null, t, e), a);
  }
  function Uo() {
  }
  function jh(e, t) {
    var a = ot();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    return t !== null && zo(t, n[1]) ? n[0] : (a.memoizedState = [e, t], e);
  }
  function zh(e, t) {
    var a = ot();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    if (t !== null && zo(t, n[1]))
      return n[0];
    if (n = e(), Xn) {
      en(!0);
      try {
        e();
      } finally {
        en(!1);
      }
    }
    return a.memoizedState = [n, t], n;
  }
  function Io(e, t, a) {
    return a === void 0 || (Qa & 1073741824) !== 0 && (De & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Bm(), ye.lanes |= e, vn |= e, a);
  }
  function Ah(e, t, a, n) {
    return Zt(a, t) ? a : hn.current !== null ? (e = Io(e, a, n), Zt(e, t) || (ut = !0), e) : (Qa & 106) === 0 || (Qa & 1073741824) !== 0 && (De & 261930) === 0 ? (ut = !0, e.memoizedState = a) : (e = Bm(), ye.lanes |= e, vn |= e, t);
  }
  function _h(e, t, a, n, r) {
    var s = oe.p;
    oe.p = s !== 0 && 8 > s ? s : 8;
    var d = ae.T, m = {};
    m.types = d !== null ? d.types : null, ae.T = m, Yo(e, !1, t, a);
    try {
      var b = r(), w = ae.S;
      if (w !== null && w(m, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var z = W0(
          b,
          n
        );
        Ci(
          e,
          t,
          z,
          ta(e)
        );
      } else
        Ci(
          e,
          t,
          n,
          ta(e)
        );
    } catch (R) {
      Ci(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: R },
        ta()
      );
    } finally {
      oe.p = s, d !== null && m.types !== null && (d.types = m.types), ae.T = d;
    }
  }
  function ig() {
  }
  function Go(e, t, a, n) {
    if (e.tag !== 5) throw Error(h(476));
    var r = Oh(e).queue;
    _h(
      e,
      r,
      t,
      qt,
      a === null ? ig : function() {
        return Rh(e), a(n);
      }
    );
  }
  function Oh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: qt,
      baseState: qt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xa,
        lastRenderedState: qt
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xa,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Rh(e) {
    var t = Oh(e);
    t.next === null && (t = e.alternate.memoizedState), Ci(
      e,
      t.next.queue,
      {},
      ta()
    );
  }
  function Vo() {
    return St($l);
  }
  function Dh() {
    return ot().memoizedState;
  }
  function kh() {
    return ot().memoizedState;
  }
  function rg(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = ta();
          e = cn(a);
          var n = un(t, e, a);
          n !== null && ($t(n, t, a), xi(n, t, a)), t = { cache: go() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function sg(e, t, a) {
    var n = ta();
    a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Hr(e) ? Lh(t, a) : (a = ro(e, t, a, n), a !== null && ($t(a, e, n), Hh(a, t, n)));
  }
  function Mh(e, t, a) {
    var n = ta();
    Ci(e, t, a, n);
  }
  function Ci(e, t, a, n) {
    var r = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Hr(e)) Lh(t, r);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var d = t.lastRenderedState, m = s(d, a);
          if (r.hasEagerState = !0, r.eagerState = m, Zt(m, d))
            return fr(e, t, r, 0), Je === null && mr(), !1;
        } catch {
        } finally {
        }
      if (a = ro(e, t, r, n), a !== null)
        return $t(a, e, n), Hh(a, t, n), !0;
    }
    return !1;
  }
  function Yo(e, t, a, n) {
    if (n = {
      lane: 2,
      revertLane: Dd(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Hr(e)) {
      if (t) throw Error(h(479));
    } else
      t = ro(
        e,
        a,
        n,
        2
      ), t !== null && $t(t, e, 2);
  }
  function Hr(e) {
    var t = e.alternate;
    return e === ye || t !== null && t === ye;
  }
  function Lh(e, t) {
    wl = _r = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Hh(e, t, a) {
    if ((a & 4194048) !== 0) {
      var n = t.lanes;
      n &= e.pendingLanes, a |= n, t.lanes = a, Bc(e, a);
    }
  }
  var Br = {
    readContext: St,
    use: Dr,
    useCallback: it,
    useContext: it,
    useEffect: it,
    useImperativeHandle: it,
    useLayoutEffect: it,
    useInsertionEffect: it,
    useMemo: it,
    useReducer: it,
    useRef: it,
    useState: it,
    useDebugValue: it,
    useDeferredValue: it,
    useTransition: it,
    useSyncExternalStore: it,
    useId: it,
    useHostTransitionStatus: it,
    useFormState: it,
    useActionState: it,
    useOptimistic: it,
    useMemoCache: it,
    useCacheRefresh: it,
    useEffectEvent: it
  }, Bh = {
    readContext: St,
    use: Dr,
    useCallback: function(e, t) {
      return Mt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: St,
    useEffect: Nh,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Mr(
        4194308,
        4,
        Ch.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Mr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Mr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Mt();
      t = t === void 0 ? null : t;
      var n = e();
      if (Xn) {
        en(!0);
        try {
          e();
        } finally {
          en(!1);
        }
      }
      return a.memoizedState = [n, t], n;
    },
    useReducer: function(e, t, a) {
      var n = Mt();
      if (a !== void 0) {
        var r = a(t);
        if (Xn) {
          en(!0);
          try {
            a(t);
          } finally {
            en(!1);
          }
        }
      } else r = t;
      return n.memoizedState = n.baseState = r, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: r
      }, n.queue = e, e = e.dispatch = sg.bind(
        null,
        ye,
        e
      ), [n.memoizedState, e];
    },
    useRef: function(e) {
      var t = Mt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Lo(e);
      var t = e.queue, a = Mh.bind(null, ye, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Uo,
    useDeferredValue: function(e, t) {
      var a = Mt();
      return Io(a, e, t);
    },
    useTransition: function() {
      var e = Lo(!1);
      return e = _h.bind(
        null,
        ye,
        e.queue,
        !0,
        !1
      ), Mt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var n = ye, r = Mt();
      if (je) {
        if (a === void 0)
          throw Error(h(407));
        a = a();
      } else {
        if (a = t(), Je === null)
          throw Error(h(349));
        (De & 127) !== 0 || ih(n, t, a);
      }
      r.memoizedState = a;
      var s = { value: a, getSnapshot: t };
      return r.queue = s, Nh(sh.bind(null, n, s, e), [
        e
      ]), n.flags |= 2048, Cl(
        9,
        { destroy: void 0 },
        rh.bind(
          null,
          n,
          s,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Mt(), t = Je.identifierPrefix;
      if (je) {
        var a = Ea, n = Ca;
        a = (n & ~(1 << 32 - Kt(n) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Or++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = eg++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Vo,
    useFormState: gh,
    useActionState: gh,
    useOptimistic: function(e) {
      var t = Mt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Yo.bind(
        null,
        ye,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Do,
    useCacheRefresh: function() {
      return Mt().memoizedState = rg.bind(
        null,
        ye
      );
    },
    useEffectEvent: function(e) {
      var t = Mt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Ve & 2) !== 0)
          throw Error(h(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Uh = {
    readContext: St,
    use: Dr,
    useCallback: jh,
    useContext: St,
    useEffect: Bo,
    useImperativeHandle: Eh,
    useInsertionEffect: wh,
    useLayoutEffect: Th,
    useMemo: zh,
    useReducer: kr,
    useRef: yh,
    useState: function() {
      return kr(Xa);
    },
    useDebugValue: Uo,
    useDeferredValue: function(e, t) {
      var a = ot();
      return Ah(
        a,
        Fe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = kr(Xa)[0], t = ot().memoizedState;
      return [
        typeof e == "boolean" ? e : Ti(e),
        t
      ];
    },
    useSyncExternalStore: lh,
    useId: Dh,
    useHostTransitionStatus: Vo,
    useFormState: bh,
    useActionState: bh,
    useOptimistic: function(e, t) {
      var a = ot();
      return ch(a, Fe, e, t);
    },
    useMemoCache: Do,
    useCacheRefresh: kh,
    useEffectEvent: Sh
  }, og = {
    readContext: St,
    use: Dr,
    useCallback: jh,
    useContext: St,
    useEffect: Bo,
    useImperativeHandle: Eh,
    useInsertionEffect: wh,
    useLayoutEffect: Th,
    useMemo: zh,
    useReducer: Mo,
    useRef: yh,
    useState: function() {
      return Mo(Xa);
    },
    useDebugValue: Uo,
    useDeferredValue: function(e, t) {
      var a = ot();
      return Fe === null ? Io(a, e, t) : Ah(
        a,
        Fe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Mo(Xa)[0], t = ot().memoizedState;
      return [
        typeof e == "boolean" ? e : Ti(e),
        t
      ];
    },
    useSyncExternalStore: lh,
    useId: Dh,
    useHostTransitionStatus: Vo,
    useFormState: xh,
    useActionState: xh,
    useOptimistic: function(e, t) {
      var a = ot();
      return Fe !== null ? ch(a, Fe, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Do,
    useCacheRefresh: kh,
    useEffectEvent: Sh
  };
  function $o(e, t, a, n) {
    t = e.memoizedState, a = a(n, t), a = a == null ? t : D({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var qo = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var n = ta(), r = cn(n);
      r.payload = t, a != null && (r.callback = a), t = un(e, r, n), t !== null && ($t(t, e, n), xi(t, e, n));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var n = ta(), r = cn(n);
      r.tag = 1, r.payload = t, a != null && (r.callback = a), t = un(e, r, n), t !== null && ($t(t, e, n), xi(t, e, n));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = ta(), n = cn(a);
      n.tag = 2, t != null && (n.callback = t), t = un(e, n, a), t !== null && ($t(t, e, a), xi(t, e, a));
    }
  };
  function Ih(e, t, a, n, r, s, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(n, s, d) : t.prototype && t.prototype.isPureReactComponent ? !ci(a, n) || !ci(r, s) : !0;
  }
  function Gh(e, t, a, n) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, n), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, n), t.state !== e && qo.enqueueReplaceState(t, t.state, null);
  }
  function Kn(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var n in t)
        n !== "ref" && (a[n] = t[n]);
    }
    if (e = e.defaultProps) {
      a === t && (a = D({}, a));
      for (var r in e)
        a[r] === void 0 && (a[r] = e[r]);
    }
    return a;
  }
  function Vh(e) {
    hr(e);
  }
  function Yh(e) {
    console.error(e);
  }
  function $h(e) {
    hr(e);
  }
  function Ur(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function qh(e, t, a) {
    try {
      var n = e.onCaughtError;
      n(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function Qo(e, t, a) {
    return a = cn(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Ur(e, t);
    }, a;
  }
  function Qh(e) {
    return e = cn(e), e.tag = 3, e;
  }
  function Xh(e, t, a, n) {
    var r = a.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var s = n.value;
      e.payload = function() {
        return r(s);
      }, e.callback = function() {
        qh(t, a, n);
      };
    }
    var d = a.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
      qh(t, a, n), typeof r != "function" && (xn === null ? xn = /* @__PURE__ */ new Set([this]) : xn.add(this));
      var m = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function dg(e, t, a, n, r) {
    if (a.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (t = a.alternate, t !== null && In(
        t,
        a,
        r,
        !0
      ), a = wt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return zt === null ? rs() : a.alternate === null && rt === 0 && (rt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = r, n === Cr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([n]) : t.add(n), _d(e, n, r)), !1;
          case 22:
            return a.flags |= 65536, n === Cr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([n]) : a.add(n)), _d(e, n, r)), !1;
        }
        throw Error(h(435, a.tag));
      }
      return _d(e, n, r), rs(), !1;
    }
    if (je)
      return t = wt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = r, n !== ho && (e = Error(h(422), { cause: n }), fi(ia(e, a)))) : (n !== ho && (t = Error(h(423), {
        cause: n
      }), fi(
        ia(t, a)
      )), e = e.current.alternate, e.flags |= 65536, r &= -r, e.lanes |= r, n = ia(n, a), r = Qo(
        e.stateNode,
        n,
        r
      ), So(e, r), rt !== 4 && (rt = 2)), !1;
    var s = Error(h(520), { cause: n });
    if (s = ia(s, a), Di === null ? Di = [s] : Di.push(s), rt !== 4 && (rt = 2), t === null) return !0;
    n = ia(n, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = r & -r, a.lanes |= e, e = Qo(a.stateNode, n, e), So(a, e), !1;
        case 1:
          if (t = a.type, s = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (xn === null || !xn.has(s))))
            return a.flags |= 65536, r &= -r, a.lanes |= r, r = Qh(r), Xh(
              r,
              e,
              a,
              n
            ), So(a, r), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Xo = Error(h(461)), ut = !1;
  function mt(e, t, a, n) {
    t.child = e === null ? Ju(t, null, a, n) : Qn(
      t,
      e.child,
      a,
      n
    );
  }
  function Kh(e, t, a, n, r) {
    a = a.render;
    var s = t.ref;
    if ("ref" in n) {
      var d = {};
      for (var m in n)
        m !== "ref" && (d[m] = n[m]);
    } else d = n;
    return Gn(t), n = Ao(
      e,
      t,
      a,
      d,
      s,
      r
    ), m = _o(), e !== null && !ut ? (Oo(e, t, r), Ka(e, t, r)) : (je && m && vr(t), t.flags |= 1, mt(e, t, n, r), t.child);
  }
  function Fh(e, t, a, n, r) {
    if (e === null) {
      var s = a.type;
      return typeof s == "function" && !so(s) && s.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = s, Zh(
        e,
        t,
        s,
        n,
        r
      )) : (e = gr(
        a.type,
        null,
        n,
        t,
        t.mode,
        r
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !td(e, r)) {
      var d = s.memoizedProps;
      if (a = a.compare, a = a !== null ? a : ci, a(d, n) && e.ref === t.ref)
        return Ka(e, t, r);
    }
    return t.flags |= 1, e = Va(s, n), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Zh(e, t, a, n, r) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (ci(s, n) && e.ref === t.ref)
        if (ut = !1, t.pendingProps = n = s, td(e, r))
          (e.flags & 131072) !== 0 && (ut = !0);
        else
          return t.lanes = e.lanes, Ka(e, t, r);
    }
    return Ko(
      e,
      t,
      a,
      n,
      r
    );
  }
  function Jh(e, t, a, n) {
    var r = n.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | a : a, e !== null) {
          for (n = t.child = e.child, r = 0; n !== null; )
            r = r | n.lanes | n.childLanes, n = n.sibling;
          n = r & ~s;
        } else n = 0, t.child = null;
        return Ph(
          e,
          t,
          s,
          a,
          n
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && wr(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? eh(t, s) : To(), th(t);
      else
        return n = t.lanes = 536870912, Ph(
          e,
          t,
          s !== null ? s.baseLanes | a : a,
          a,
          n
        );
    } else
      s !== null ? (wr(t, s.cachePool), eh(t, s), fn(), t.memoizedState = null) : (e !== null && wr(t, null), To(), fn());
    return mt(e, t, r, a), t.child;
  }
  function Ei(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ph(e, t, a, n, r) {
    var s = vo();
    return s = s === null ? null : { parent: dt._currentValue, pool: s }, t.memoizedState = {
      baseLanes: a,
      cachePool: s
    }, e !== null && wr(t, null), To(), th(t), e !== null && In(e, t, n, !0), t.childLanes = r, null;
  }
  function Ir(e, t) {
    return t = Gr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Wh(e, t, a) {
    return Qn(t, e.child, null, a), e = Ir(t, t.pendingProps), e.flags |= 2, Jt(t), t.memoizedState = null, e;
  }
  function cg(e, t, a) {
    var n = t.pendingProps, r = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (je) {
        if (n.mode === "hidden")
          return e = Ir(t, n), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Ei(null, e);
        if (Eo(t), (e = We) ? (e = Ef(
          e,
          oa
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: nn !== null ? { id: Ca, overflow: Ea } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Lu(e), a.return = t, t.child = a, bt = t, We = null)) : e = null, e === null) throw rn(t);
        return t.lanes = 536870912, null;
      }
      return Ir(t, n);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var d = s.dehydrated;
      if (Eo(t), r)
        if (t.flags & 256)
          t.flags &= -257, t = Wh(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(h(558));
      else if (ut || In(e, t, a, !1), r = (a & e.childLanes) !== 0, ut || r) {
        if (hn.current === null) {
          if (n = Je, n !== null && (d = Uc(n, a), d !== 0 && d !== s.retryLane))
            throw s.retryLane = d, Ln(e, d), $t(n, e, d), Xo;
          rs();
        }
        t = Wh(
          e,
          t,
          a
        );
      } else
        e = s.treeContext, We = ca(d.nextSibling), bt = t, je = !0, ln = null, oa = !1, e !== null && Uu(t, e), t = Ir(t, n), t.flags |= 134221824;
      return t;
    }
    return e = Va(e.child, {
      mode: n.mode,
      children: n.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function El(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(h(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Ko(e, t, a, n, r) {
    return Gn(t), a = Ao(
      e,
      t,
      a,
      n,
      void 0,
      r
    ), n = _o(), e !== null && !ut ? (Oo(e, t, r), Ka(e, t, r)) : (je && n && vr(t), t.flags |= 1, mt(e, t, a, r), t.child);
  }
  function em(e, t, a, n, r, s) {
    return Gn(t), t.updateQueue = null, a = nh(
      t,
      n,
      a,
      r
    ), ah(e), n = _o(), e !== null && !ut ? (Oo(e, t, s), Ka(e, t, s)) : (je && n && vr(t), t.flags |= 1, mt(e, t, a, s), t.child);
  }
  function tm(e, t, a, n, r) {
    if (Gn(t), t.stateNode === null) {
      var s = gl, d = a.contextType;
      typeof d == "object" && d !== null && (s = St(d)), s = new a(n, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = qo, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = n, s.state = t.memoizedState, s.refs = {}, yo(t), d = a.contextType, s.context = typeof d == "object" && d !== null ? St(d) : gl, s.state = t.memoizedState, d = a.getDerivedStateFromProps, typeof d == "function" && ($o(
        t,
        a,
        d,
        n
      ), s.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (d = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), d !== s.state && qo.enqueueReplaceState(s, s.state, null), Ni(t, n, s, r), yi(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), n = !0;
    } else if (e === null) {
      s = t.stateNode;
      var m = t.memoizedProps, b = Kn(a, m);
      s.props = b;
      var w = s.context, z = a.contextType;
      d = gl, typeof z == "object" && z !== null && (d = St(z));
      var R = a.getDerivedStateFromProps;
      z = typeof R == "function" || typeof s.getSnapshotBeforeUpdate == "function", m = t.pendingProps !== m, z || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m || w !== d) && Gh(
        t,
        s,
        n,
        d
      ), dn = !1;
      var N = t.memoizedState;
      s.state = N, Ni(t, n, s, r), yi(), w = t.memoizedState, m || N !== w || dn ? (typeof R == "function" && ($o(
        t,
        a,
        R,
        n
      ), w = t.memoizedState), (b = dn || Ih(
        t,
        a,
        b,
        n,
        N,
        w,
        d
      )) ? (z || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = n, t.memoizedState = w), s.props = n, s.state = w, s.context = d, n = b) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), n = !1);
    } else {
      s = t.stateNode, No(e, t), d = t.memoizedProps, z = Kn(a, d), s.props = z, R = t.pendingProps, N = s.context, w = a.contextType, b = gl, typeof w == "object" && w !== null && (b = St(w)), m = a.getDerivedStateFromProps, (w = typeof m == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (d !== R || N !== b) && Gh(
        t,
        s,
        n,
        b
      ), dn = !1, N = t.memoizedState, s.state = N, Ni(t, n, s, r), yi();
      var C = t.memoizedState;
      d !== R || N !== C || dn || e !== null && e.dependencies !== null && Nr(e.dependencies) ? (typeof m == "function" && ($o(
        t,
        a,
        m,
        n
      ), C = t.memoizedState), (z = dn || Ih(
        t,
        a,
        z,
        n,
        N,
        C,
        b
      ) || e !== null && e.dependencies !== null && Nr(e.dependencies)) ? (w || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(n, C, b), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        n,
        C,
        b
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = n, t.memoizedState = C), s.props = n, s.state = C, s.context = b, n = z) : (typeof s.componentDidUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), n = !1);
    }
    return s = n, El(e, t), n = (t.flags & 128) !== 0, s || n ? (s = t.stateNode, a = n && typeof a.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && n ? (t.child = Qn(
      t,
      e.child,
      null,
      r
    ), t.child = Qn(
      t,
      null,
      a,
      r
    )) : mt(e, t, a, r), t.memoizedState = s.state, e = t.child) : e = Ka(
      e,
      t,
      r
    ), e;
  }
  function am(e, t, a, n) {
    return Bn(), t.flags |= 256, mt(e, t, a, n), t.child;
  }
  var Fo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Zo(e) {
    return { baseLanes: e, cachePool: qu() };
  }
  function Jo(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= ea), e;
  }
  function nm(e, t, a) {
    var n = t.pendingProps, r = !1, s = (t.flags & 128) !== 0, d;
    if ((d = s) || (d = e !== null && e.memoizedState === null ? !1 : (Tt.current & 2) !== 0), d && (r = !0, t.flags &= -129), d = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (je) {
        if (r ? mn(t) : fn(), (e = We) ? (e = Ef(
          e,
          oa
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: nn !== null ? { id: Ca, overflow: Ea } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Lu(e), a.return = t, t.child = a, bt = t, We = null)) : e = null, e === null) throw rn(t);
        return Zd(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = n.children, n = n.fallback, r ? (fn(), r = t.mode, s = Gr(
        { mode: "hidden", children: s },
        r
      ), n = Hn(
        n,
        r,
        a,
        null
      ), s.return = t, n.return = t, s.sibling = n, t.child = s, n = t.child, n.memoizedState = Zo(a), n.childLanes = Jo(
        e,
        d,
        a
      ), t.memoizedState = Fo, Ei(null, n)) : (mn(t), Po(t, s));
    }
    var m = e.memoizedState;
    if (m !== null) {
      var b = m.dehydrated;
      if (b !== null)
        return ug(
          e,
          t,
          s,
          d,
          n,
          b,
          m,
          a
        );
    }
    return r ? (fn(), r = n.fallback, s = t.mode, m = e.child, b = m.sibling, n = Va(m, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = m.subtreeFlags & 1206910976, b !== null ? r = Va(b, r) : (r = Hn(
      r,
      s,
      a,
      null
    ), r.flags |= 2), r.return = t, n.return = t, n.sibling = r, t.child = n, Ei(null, n), n = t.child, r = e.child.memoizedState, r === null ? r = Zo(a) : (s = r.cachePool, s !== null ? (m = dt._currentValue, s = s.parent !== m ? { parent: m, pool: m } : s) : s = qu(), r = {
      baseLanes: r.baseLanes | a,
      cachePool: s
    }), n.memoizedState = r, n.childLanes = Jo(
      e,
      d,
      a
    ), t.memoizedState = Fo, Ei(e.child, n)) : (mn(t), a = e.child, e = a.sibling, a = Va(a, {
      mode: "visible",
      children: n.children
    }), a.return = t, a.sibling = null, e !== null && (d = t.deletions, d === null ? (t.deletions = [e], t.flags |= 16) : d.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Po(e, t) {
    return t = Gr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Gr(e, t) {
    return e = It(22, e, null, t), e.lanes = 0, e;
  }
  function Vr(e, t, a) {
    return Qn(t, e.child, null, a), e = Po(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function ug(e, t, a, n, r, s, d, m) {
    if (a)
      return t.flags & 256 ? (mn(t), t.flags &= -257, Vr(
        e,
        t,
        m
      )) : t.memoizedState !== null ? (fn(), t.child = e.child, t.flags |= 128, null) : (fn(), s = r.fallback, d = t.mode, r = Gr(
        { mode: "visible", children: r.children },
        d
      ), s = Hn(
        s,
        d,
        m,
        null
      ), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, Qn(t, e.child, null, m), r = t.child, r.memoizedState = Zo(m), r.childLanes = Jo(
        e,
        n,
        m
      ), t.memoizedState = Fo, Ei(null, r));
    if (mn(t), Zd(s)) {
      if (n = s.nextSibling && s.nextSibling.dataset, n) var b = n.dgst;
      return n = b, n !== "" && (r = Error(h(419)), r.stack = "", r.digest = n, fi({ value: r, source: null, stack: null })), Vr(
        e,
        t,
        m
      );
    }
    if (ut || In(e, t, m, !1), n = (m & e.childLanes) !== 0, ut || n) {
      if (hn.current !== null)
        return Vr(
          e,
          t,
          m
        );
      if (n = Je, n !== null && (r = Uc(
        n,
        m
      ), r !== 0 && r !== d.retryLane))
        throw d.retryLane = r, Ln(e, r), $t(n, e, r), Xo;
      return Fd(s) || rs(), Vr(
        e,
        t,
        m
      );
    }
    return Fd(s) ? (t.flags |= 192, t.child = e.child, null) : (e = d.treeContext, We = ca(s.nextSibling), bt = t, je = !0, ln = null, oa = !1, e !== null && Uu(t, e), t = Po(
      t,
      r.children
    ), t.flags |= 134221824, t);
  }
  function lm(e, t, a) {
    e.lanes |= t;
    var n = e.alternate;
    n !== null && (n.lanes |= t), yr(e.return, t, a);
  }
  function im(e) {
    for (var t = null; e !== null; ) {
      var a = e.alternate;
      a !== null && Ar(a) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Yr(e, t, a, n, r, s) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: a,
      tailMode: r,
      treeForkCount: s
    } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = n, d.tail = a, d.tailMode = r, d.treeForkCount = s);
  }
  function Wo(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function ed(e, t, a) {
    var n = t.pendingProps, r = n.revealOrder, s = n.tail;
    n = n.children;
    var d = Tt.current;
    if (t.flags & 128)
      return Si(t, d), null;
    var m = (d & 2) !== 0;
    if (m ? (d = d & 1 | 2, t.flags |= 128) : d &= 1, Si(t, d), r === "backwards" && e !== null ? (Wo(e), mt(e, t, n, a), Wo(e)) : mt(e, t, n, a), n = je ? mi : 0, !m && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && lm(e, a, t);
        else if (e.tag === 19)
          lm(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (r) {
      case "backwards":
        a = im(t.child), a === null ? (r = t.child, t.child = null) : (r = a.sibling, a.sibling = null, Wo(t)), Yr(
          t,
          !0,
          r,
          null,
          s,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, r = t.child, t.child = null; r !== null; ) {
          if (e = r.alternate, e !== null && Ar(e) === null) {
            t.child = r;
            break;
          }
          e = r.sibling, r.sibling = a, a = r, r = e;
        }
        Yr(
          t,
          !0,
          a,
          null,
          s,
          n
        );
        break;
      case "together":
        Yr(
          t,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        a = im(t.child), a === null ? (r = t.child, t.child = null) : (r = a.sibling, a.sibling = null), Yr(
          t,
          !1,
          r,
          a,
          s,
          n
        );
    }
    return t.child;
  }
  function rm(e, t, a) {
    var n = t.pendingProps;
    return sn(t, t.type, n.value), mt(e, t, n.children, a), t.child;
  }
  function Ka(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), vn |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (In(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(h(153));
    if (t.child !== null) {
      for (e = t.child, a = Va(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Va(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function td(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Nr(e)));
  }
  function hg(e, t, a) {
    switch (t.tag) {
      case 3:
        La(t, t.stateNode.containerInfo), sn(t, dt, e.memoizedState.cache), Bn();
        break;
      case 27:
      case 5:
        g(t);
        break;
      case 4:
        La(t, t.stateNode.containerInfo);
        break;
      case 10:
        sn(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Eo(t), null;
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return mn(t), t.flags |= 128, null;
          n = In(
            e,
            t,
            a,
            !1
          );
          var r = t.child.childLanes;
          return n || (a & r) !== 0 ? nm(e, t, a) : (mn(t), e = Ka(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        }
        mn(t);
        break;
      case 19:
        if (t.flags & 128)
          return ed(
            e,
            t,
            a
          );
        if (r = (e.flags & 128) !== 0, n = (a & t.childLanes) !== 0, n || (In(
          e,
          t,
          a,
          !1
        ), n = (a & t.childLanes) !== 0), r) {
          if (n)
            return ed(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (r = t.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), Si(t, Tt.current), n) break;
        return null;
      case 22:
        return t.lanes = 0, Jh(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        sn(t, dt, e.memoizedState.cache);
    }
    return Ka(e, t, a);
  }
  function sm(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ut = !0;
      else {
        if (!td(e, a) && (t.flags & 128) === 0)
          return ut = !1, hg(
            e,
            t,
            a
          );
        ut = (e.flags & 131072) !== 0;
      }
    else
      ut = !1, je && (t.flags & 1048576) !== 0 && Bu(t, mi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (e = $n(t.elementType), t.type = e, typeof e == "function")
            so(e) ? (n = Kn(e, n), t.tag = 1, t = tm(
              null,
              t,
              e,
              n,
              a
            )) : (t.tag = 0, t = Ko(
              null,
              t,
              e,
              n,
              a
            ));
          else {
            if (e != null) {
              var r = e.$$typeof;
              if (r === G) {
                t.tag = 11, t = Kh(
                  null,
                  t,
                  e,
                  n,
                  a
                );
                break e;
              } else if (r === pe) {
                t.tag = 14, t = Fh(
                  null,
                  t,
                  e,
                  n,
                  a
                );
                break e;
              } else if (r === Re) {
                t.tag = 10, t.type = e, t = rm(
                  null,
                  t,
                  a
                );
                break e;
              }
            }
            throw t = B(e) || e, Error(h(306, t, ""));
          }
        }
        return t;
      case 0:
        return Ko(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return n = t.type, r = Kn(
          n,
          t.pendingProps
        ), tm(
          e,
          t,
          n,
          r,
          a
        );
      case 3:
        e: {
          if (La(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(h(387));
          n = t.pendingProps;
          var s = t.memoizedState;
          r = s.element, No(e, t), Ni(t, n, null, a);
          var d = t.memoizedState;
          if (n = d.cache, sn(t, dt, n), n !== s.cache && po(
            t,
            [dt],
            a,
            !0
          ), yi(), n = d.element, s.isDehydrated)
            if (s = {
              element: n,
              isDehydrated: !1,
              cache: d.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = am(
                e,
                t,
                n,
                a
              );
              break e;
            } else if (n !== r) {
              r = ia(
                Error(h(424)),
                t
              ), fi(r), t = am(
                e,
                t,
                n,
                a
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (We = ca(e.firstChild), bt = t, je = !0, ln = null, oa = !0, a = Ju(
                t,
                null,
                n,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (Bn(), n === r) {
              t = Ka(
                e,
                t,
                a
              );
              break e;
            }
            mt(e, t, n, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return El(e, t), e === null ? (a = Df(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : je || (t.stateNode = hf(
          t.type,
          t.pendingProps,
          Qt.current,
          t
        )) : t.memoizedState = Df(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return g(t), e === null && je && (n = t.stateNode = Af(
          t.type,
          t.pendingProps,
          Qt.current
        ), bt = t, oa = !0, r = We, Sn(t.type) ? (Jd = r, We = ca(n.firstChild)) : We = r), mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), El(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && je && ((r = n = We) && (n = rb(
          n,
          t.type,
          t.pendingProps,
          oa
        ), n !== null ? (t.stateNode = n, bt = t, We = ca(n.firstChild), oa = !1, r = !0) : r = !1), r || rn(t)), g(t), r = t.type, s = t.pendingProps, d = e !== null ? e.memoizedProps : null, n = s.children, Vd(r, s) ? n = null : d !== null && Vd(r, d) && (t.flags |= 32), t.memoizedState !== null && (r = Ao(
          e,
          t,
          tg,
          null,
          null,
          a
        ), $l._currentValue = r), El(e, t), mt(e, t, n, a), t.child;
      case 6:
        return e === null && je && ((e = a = We) && (a = sb(
          a,
          t.pendingProps,
          oa
        ), a !== null ? (t.stateNode = a, bt = t, We = null, e = !0) : e = !1), e || rn(t)), null;
      case 13:
        return nm(e, t, a);
      case 4:
        return La(
          t,
          t.stateNode.containerInfo
        ), n = t.pendingProps, e === null ? t.child = Qn(
          t,
          null,
          n,
          a
        ) : mt(e, t, n, a), t.child;
      case 11:
        return Kh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return n = t.pendingProps, El(e, t), mt(e, t, n, a), t.child;
      case 8:
        return mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return rm(e, t, a);
      case 9:
        return r = t.type._context, n = t.pendingProps.children, Gn(t), r = St(r), n = n(r), t.flags |= 1, mt(e, t, n, a), t.child;
      case 14:
        return Fh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Zh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return ed(e, t, a);
      case 31:
        return cg(e, t, a);
      case 22:
        return Jh(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return Gn(t), n = St(dt), e === null ? (r = vo(), r === null && (r = Je, s = go(), r.pooledCache = s, s.refCount++, s !== null && (r.pooledCacheLanes |= a), r = s), t.memoizedState = { parent: n, cache: r }, yo(t), sn(t, dt, r)) : ((e.lanes & a) !== 0 && (No(e, t), Ni(t, null, null, a), yi()), r = e.memoizedState, s = t.memoizedState, r.parent !== n ? (r = { parent: n, cache: n }, t.memoizedState = r, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r), sn(t, dt, n)) : (n = s.cache, sn(t, dt, n), n !== r.cache && po(
          t,
          [dt],
          a,
          !0
        ))), mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = t.pendingProps, n.name != null && n.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : je && vr(t), e !== null && e.memoizedProps.name !== n.name ? t.flags |= 4194816 : El(e, t), mt(e, t, n.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(h(156, t.tag));
  }
  function Fa(e) {
    e.flags |= 4;
  }
  function ad(e, t, a, n, r) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = a === null ? Hf(t, n) : Hf(t, n) && (n.src !== a.src || n.srcSet !== a.srcSet)), s) {
      if (e.flags |= 16777216, (r & 335544128) === r)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Vm()) e.flags |= 8192;
        else
          throw qn = Cr, xo;
    } else e.flags &= -16777217;
  }
  function om(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Bf(t))
      if (Vm()) e.flags |= 8192;
      else
        throw qn = Cr, xo;
  }
  function $r(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Lc() : 536870912, e.lanes |= t, Ol |= t);
  }
  function ji(e, t) {
    if (!je)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = e.tail, n = null; a !== null; )
            a.alternate !== null && (n = a), a = a.sibling;
          n === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (t = e.tail, a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
      }
  }
  function et(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, n = 0;
    if (t)
      for (var r = e.child; r !== null; )
        a |= r.lanes | r.childLanes, n |= r.subtreeFlags & 1206910976, n |= r.flags & 1206910976, r.return = e, r = r.sibling;
    else
      for (r = e.child; r !== null; )
        a |= r.lanes | r.childLanes, n |= r.subtreeFlags, n |= r.flags, r.return = e, r = r.sibling;
    return e.subtreeFlags |= n, e.childLanes = a, t;
  }
  function mg(e, t, a) {
    var n = t.pendingProps;
    switch (uo(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return et(t), null;
      case 1:
        return et(t), null;
      case 3:
        return a = t.stateNode, n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), qa(dt), ha(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (xl(t) ? Fa(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, mo())), et(t), null;
      case 26:
        var r = t.type, s = t.memoizedState;
        return e === null ? (Fa(t), s !== null ? (et(t), om(t, s)) : (et(t), ad(
          t,
          r,
          null,
          n,
          a
        ))) : s ? s !== e.memoizedState ? (Fa(t), et(t), om(t, s)) : (et(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== n && Fa(t), et(t), ad(
          t,
          r,
          e,
          n,
          a
        )), null;
      case 27:
        if (q(t), a = Qt.current, r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && Fa(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(h(166));
            return et(t), t.subtreeFlags &= -33554433, null;
          }
          e = Dt.current, xl(t) ? Iu(t) : (e = Af(r, n, a), t.stateNode = e, Fa(t));
        }
        return et(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (q(t), r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && Fa(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(h(166));
            return et(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = Dt.current, xl(t))
            Iu(t);
          else {
            var d = Bi(
              Qt.current
            );
            switch (s) {
              case 1:
                s = d.createElementNS(
                  "http://www.w3.org/2000/svg",
                  r
                );
                break;
              case 2:
                s = d.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  r
                );
                break;
              default:
                switch (r) {
                  case "svg":
                    s = d.createElementNS(
                      "http://www.w3.org/2000/svg",
                      r
                    );
                    break;
                  case "math":
                    s = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    s = d.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof n.is == "string" ? d.createElement("select", {
                      is: n.is
                    }) : d.createElement("select"), n.multiple ? s.multiple = !0 : n.size && (s.size = n.size);
                    break;
                  default:
                    s = typeof n.is == "string" ? d.createElement(r, { is: n.is }) : d.createElement(r);
                }
            }
            s[Nt] = t, s[Ut] = n;
            e: for (d = t.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6)
                s.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                d.child.return = d, d = d.child;
                continue;
              }
              if (d === t) break e;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === t)
                  break e;
                d = d.return;
              }
              d.sibling.return = d.return, d = d.sibling;
            }
            t.stateNode = s;
            e: switch (Et(s, r, n), r) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
            n && Fa(t);
          }
        }
        return et(t), t.subtreeFlags &= -33554433, ad(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== n && Fa(t);
        else {
          if (typeof n != "string" && t.stateNode === null)
            throw Error(h(166));
          if (e = Qt.current, xl(t)) {
            if (e = t.stateNode, a = t.memoizedProps, n = null, r = bt, r !== null)
              switch (r.tag) {
                case 27:
                case 5:
                  n = r.memoizedProps;
              }
            e[Nt] = t, e = !!(e.nodeValue === a || n !== null && n.suppressHydrationWarning === !0 || of(e.nodeValue, a)), e || rn(t, !0);
          } else
            e = Bi(e).createTextNode(
              n
            ), e[Nt] = t, t.stateNode = e;
        }
        return et(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (n = xl(t), a !== null) {
            if (e === null) {
              if (!n) throw Error(h(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(h(557));
              e[Nt] = t;
            } else
              Bn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            et(t), e = !1;
          } else
            a = mo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (Jt(t), t) : (Jt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(h(558));
        }
        return et(t), null;
      case 13:
        if (n = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (r = xl(t), n !== null && n.dehydrated !== null) {
            if (e === null) {
              if (!r) throw Error(h(318));
              if (r = t.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(h(317));
              r[Nt] = t;
            } else
              Bn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            et(t), r = !1;
          } else
            r = mo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), r = !0;
          if (!r)
            return t.flags & 256 ? (Jt(t), t) : (Jt(t), null);
        }
        return Jt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = n !== null, e = e !== null && e.memoizedState !== null, a && (n = t.child, r = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (r = n.alternate.memoizedState.cachePool.pool), s = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (s = n.memoizedState.cachePool.pool), s !== r && (n.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), $r(t, t.updateQueue), et(t), null);
      case 4:
        return ha(), e === null && Hd(t.stateNode.containerInfo), t.flags |= 67108864, et(t), null;
      case 10:
        return qa(t.type), et(t), null;
      case 19:
        if (jo(t), n = t.memoizedState, n === null) return et(t), null;
        if (r = (t.flags & 128) !== 0, s = n.rendering, s === null)
          if (r) ji(n, !1);
          else {
            if (rt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = Ar(e), s !== null) {
                  for (t.flags |= 128, ji(n, !1), e = s.updateQueue, t.updateQueue = e, $r(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Mu(a, e), a = a.sibling;
                  return Si(
                    t,
                    Tt.current & 1 | 2
                  ), je && Ya(t, n.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            n.tail !== null && ce() > as && (t.flags |= 128, r = !0, ji(n, !1), t.lanes = 4194304);
          }
        else {
          if (!r)
            if (e = Ar(s), e !== null) {
              if (t.flags |= 128, r = !0, e = e.updateQueue, t.updateQueue = e, $r(t, e), ji(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !s.alternate && !je)
                return et(t), null;
            } else
              2 * ce() - n.renderingStartTime > as && a !== 536870912 && (t.flags |= 128, r = !0, ji(n, !1), t.lanes = 4194304);
          n.isBackwards ? (s.sibling = t.child, t.child = s) : (e = n.last, e !== null ? e.sibling = s : t.child = s, n.last = s);
        }
        if (n.tail !== null) {
          e = n.tail;
          e: {
            for (a = e; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break e;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return n.rendering = e, n.tail = e.sibling, n.renderingStartTime = ce(), e.sibling = null, s = Tt.current, s = r ? s & 1 | 2 : s & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !a || je ? Si(t, s) : (a = s, Ye(wt, t), Ye(Tt, a), zt === null && (zt = t)), je && Ya(t, n.treeForkCount), e;
        }
        return et(t), null;
      case 22:
      case 23:
        return Jt(t), Co(), n = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== n && (t.flags |= 8192) : n && (t.flags |= 8192), n ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (et(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : et(t), a = t.updateQueue, a !== null && $r(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), n = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), n !== a && (t.flags |= 2048), e !== null && nt(Yn), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), qa(dt), et(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, et(t), null;
    }
    throw Error(h(156, t.tag));
  }
  function fg(e, t) {
    switch (uo(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return qa(dt), ha(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return q(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Jt(t), t.alternate === null)
            throw Error(h(340));
          Bn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Jt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(h(340));
          Bn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return jo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ha(), null;
      case 10:
        return qa(t.type), null;
      case 22:
      case 23:
        return Jt(t), Co(), e !== null && nt(Yn), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return qa(dt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function dm(e, t) {
    switch (uo(t), t.tag) {
      case 3:
        qa(dt), ha();
        break;
      case 26:
      case 27:
      case 5:
        q(t);
        break;
      case 4:
        ha();
        break;
      case 31:
        t.memoizedState !== null && Jt(t);
        break;
      case 13:
        Jt(t);
        break;
      case 19:
        jo(t);
        break;
      case 10:
        qa(t.type);
        break;
      case 22:
      case 23:
        Jt(t), Co(), e !== null && nt(Yn);
        break;
      case 24:
        qa(dt);
    }
  }
  function zi(e, t) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var r = n.next;
        a = r;
        do {
          if ((a.tag & e) === e) {
            n = void 0;
            var s = a.create, d = a.inst;
            n = s(), d.destroy = n;
          }
          a = a.next;
        } while (a !== r);
      }
    } catch (m) {
      Xe(t, t.return, m);
    }
  }
  function pn(e, t, a) {
    try {
      var n = t.updateQueue, r = n !== null ? n.lastEffect : null;
      if (r !== null) {
        var s = r.next;
        n = s;
        do {
          if ((n.tag & e) === e) {
            var d = n.inst, m = d.destroy;
            if (m !== void 0) {
              d.destroy = void 0, r = t;
              var b = a, w = m;
              try {
                w();
              } catch (z) {
                Xe(
                  r,
                  b,
                  z
                );
              }
            }
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (z) {
      Xe(t, t.return, z);
    }
  }
  function cm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Wu(t, a);
      } catch (n) {
        Xe(e, e.return, n);
      }
    }
  }
  function um(e, t, a) {
    a.props = Kn(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (n) {
      Xe(e, t, n);
    }
  }
  function ja(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            var r = e.stateNode, s = Ia(e.memoizedProps, r);
            (r.ref === null || r.ref.name !== s) && (r.ref = xf(s)), n = r.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var d = new aa(e);
              p(
                e.child,
                !1,
                lb,
                d,
                void 0,
                void 0
              ), e.stateNode = d;
            }
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(n) : a.current = n;
      }
    } catch (m) {
      Xe(e, t, m);
    }
  }
  function Ct(e, t) {
    var a = e.ref, n = e.refCleanup;
    if (a !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (r) {
          Xe(e, t, r);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (r) {
          Xe(e, t, r);
        }
      else a.current = null;
  }
  function qr(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        Cf(
          e.stateNode,
          t[a]
        );
  }
  function hm(e) {
    for (var t = e.return; t !== null && (ld(t) && Cf(e.stateNode, t.stateNode), !nd(t)); )
      t = t.return;
  }
  function Ai(e) {
    for (var t = e.return; t !== null && (ld(t) && ib(e.stateNode, t.stateNode), !nd(t)); )
      t = t.return;
  }
  function nd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function ld(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function id(e) {
    var t = e.type, a = e.memoizedProps, n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && n.focus();
          break e;
        case "img":
          a.src ? n.src = a.src : a.srcSet && (n.srcset = a.srcSet);
      }
    } catch (r) {
      Xe(e, e.return, r);
    }
  }
  function rd(e, t, a) {
    try {
      var n = e.stateNode;
      Ig(n, e.type, a, t), n[Ut] = t;
    } catch (r) {
      Xe(e, e.return, r);
    }
  }
  function mm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sn(e.type) || e.tag === 4;
  }
  function sd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || mm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Sn(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function od(e, t, a, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(r, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(r), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Ta)), qr(e, n), Ue = !0;
    else if (r !== 4 && (r === 27 && (qr(e, n), n = null, Sn(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null))
      for (od(
        e,
        t,
        a,
        n
      ), e = e.sibling; e !== null; )
        od(
          e,
          t,
          a,
          n
        ), e = e.sibling;
  }
  function Qr(e, t, a, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? a.insertBefore(r, t) : a.appendChild(r), qr(e, n), Ue = !0;
    else if (r !== 4 && (r === 27 && (qr(e, n), n = null, Sn(e.type) && (a = e.stateNode)), e = e.child, e !== null))
      for (Qr(
        e,
        t,
        a,
        n
      ), e = e.sibling; e !== null; )
        Qr(
          e,
          t,
          a,
          n
        ), e = e.sibling;
  }
  function fm(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var n = e.type, r = t.attributes; r.length; )
        t.removeAttributeNode(r[0]);
      Et(t, n, a), t[Nt] = e, t[Ut] = a;
    } catch (s) {
      Xe(e, e.return, s);
    }
  }
  var Xr = !1, Pt = null;
  function pm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Xr = !0);
  }
  var za = null;
  function gm() {
    var e = za;
    return za = null, e;
  }
  var Gt = 0;
  function jl(e, t, a, n, r) {
    return Gt = 0, bm(
      e.child,
      t,
      a,
      n,
      r
    );
  }
  function bm(e, t, a, n, r) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var d = e.stateNode;
        if (n !== null) {
          var m = qd(d);
          n.push(m), m.view && (s = !0);
        } else
          s || qd(d).view && (s = !0);
        Xr = !0, bf(
          d,
          Gt === 0 ? t : t + "_" + Gt,
          a
        ), Gt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && r || bm(
        e.child,
        t,
        a,
        n,
        r
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Aa(e, t) {
    for (; e !== null; )
      e.tag === 5 ? vf(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Aa(
        e.child,
        t
      )), e = e.sibling;
  }
  function Kr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Kr(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(h(544));
          var a = t.name;
          t = Ga(t.default, t.share), t !== "none" && (jl(
            e,
            a,
            t,
            null,
            !1
          ) || Aa(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function dd(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, n = e.memoizedProps, r = Ia(n, a), s = Ga(
        n.default,
        a.paired ? n.share : n.enter
      );
      s !== "none" ? jl(e, r, s, null, !1) ? (Kr(e), a.paired || t || Ml(e, n.onEnter)) : Aa(e.child, !1) : Kr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        dd(e, t), e = e.sibling;
    else Kr(e);
  }
  function cd(e) {
    if (Pt !== null && Pt.size !== 0) {
      var t = Pt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var a = e.memoizedProps, n = a.name;
              if (n != null && n !== "auto") {
                var r = t.get(n);
                if (r !== void 0) {
                  var s = Ga(
                    a.default,
                    a.share
                  );
                  if (s !== "none" && (jl(
                    e,
                    n,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, r.paired = s, s.paired = r, Ml(e, a.onShare)) : Aa(e.child, !1)), t.delete(n), t.size === 0) break;
                }
              }
            }
            cd(e);
          }
          e = e.sibling;
        }
    }
  }
  function ud(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = Ia(t, e.stateNode), n = Pt !== null ? Pt.get(a) : void 0, r = Ga(
        t.default,
        n !== void 0 ? t.share : t.exit
      );
      r !== "none" && (jl(e, a, r, null, !1) ? n !== void 0 ? (r = e.stateNode, n.paired = r, r.paired = n, Pt.delete(a), Ml(e, t.onShare)) : Ml(e, t.onExit) : Aa(e.child, !1)), Pt !== null && cd(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ud(e), e = e.sibling;
    else
      Pt !== null && cd(e);
  }
  function vm(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = Ia(t, e.stateNode);
        t = Ga(t.default, t.update), e.flags &= -5, t !== "none" && jl(
          e,
          a,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && vm(e);
      e = e.sibling;
    }
  }
  function hd(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Aa(e.child, !1));
          }
          hd(e);
        }
        e = e.sibling;
      }
  }
  function Fr(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Aa(e.child, !1), hd(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Fr(e), e = e.sibling;
    else hd(e);
  }
  function xm(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Aa(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && xm(e), e = e.sibling;
  }
  function md(e, t, a, n, r, s, d) {
    for (var m = !1; t !== null; ) {
      if (t.tag === 5) {
        var b = t.stateNode;
        if (s !== null && Gt < s.length) {
          var w = s[Gt], z = qd(b);
          (w.view || z.view) && (m = !0);
          var R;
          if (R = (e.flags & 4) === 0)
            if (z.clip) R = !0;
            else {
              R = w.rect;
              var N = z.rect;
              R = R.y !== N.y || R.x !== N.x || R.height !== N.height || R.width !== N.width;
            }
          R && (e.flags |= 4), z.abs ? z = !w.abs : (w = w.rect, z = z.rect, z = w.height !== z.height || w.width !== z.width), z && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && bf(
          b,
          Gt === 0 ? a : a + "_" + Gt,
          r
        ), m && (e.flags & 4) !== 0 || (za === null && (za = []), za.push(
          b,
          Gt === 0 ? n : n + "_" + Gt,
          t.memoizedProps
        )), Gt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && d ? e.flags |= t.flags & 32 : md(
        e,
        t.child,
        a,
        n,
        r,
        s,
        d
      ) && (m = !0));
      t = t.sibling;
    }
    return m;
  }
  function ym(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, n = e.stateNode, r = Ia(a, n), s = Ga(a.default, a.update), d;
        d = e.memoizedState, e.memoizedState = null, n = e;
        var m = e.child;
        Gt = 0, r = md(
          n,
          m,
          r,
          r,
          s,
          d,
          !1
        ), (e.flags & 4) !== 0 && r && Ml(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && ym(e);
      e = e.sibling;
    }
  }
  var vt = !1, $e = !1, _a = !1, fd = !1, Nm = typeof WeakSet == "function" ? WeakSet : Set, xt = null, Oa = !1, _i = !1, Zr = !1, pd = !1;
  function pg(e, t, a) {
    if (e = e.containerInfo, Id = ql, e = Cu(e), eo(e)) {
      if ("selectionStart" in e)
        var n = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          n = (n = e.ownerDocument) && n.defaultView || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var s = r.anchorOffset, d = r.focusNode;
            r = r.focusOffset;
            try {
              n.nodeType, d.nodeType;
            } catch {
              n = null;
              break e;
            }
            var m = 0, b = -1, w = -1, z = 0, R = 0, N = e, C = null;
            t: for (; ; ) {
              for (var Q; N !== n || s !== 0 && N.nodeType !== 3 || (b = m + s), N !== d || r !== 0 && N.nodeType !== 3 || (w = m + r), N.nodeType === 3 && (m += N.nodeValue.length), (Q = N.firstChild) !== null; )
                C = N, N = Q;
              for (; ; ) {
                if (N === e) break t;
                if (C === n && ++z === s && (b = m), C === d && ++R === r && (w = m), (Q = N.nextSibling) !== null) break;
                N = C, C = N.parentNode;
              }
              N = Q;
            }
            n = b === -1 || w === -1 ? null : { start: b, end: w };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Gd = { focusedElem: e, selectionRange: n }, ql = !1, a = (a & 335544064) === a, xt = t, t = a ? 9270 : 1024; xt !== null; ) {
      if (e = xt, a && (n = e.deletions, n !== null))
        for (s = 0; s < n.length; s++)
          a && ud(n[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && pm(e), Jr(a);
      else {
        if (e.tag === 22) {
          if (n = e.alternate, e.memoizedState !== null) {
            n !== null && n.memoizedState === null && a && ud(n), Jr(a);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            a && pm(e), Jr(a);
            continue;
          }
        }
        n = e.child, (e.subtreeFlags & t) !== 0 && n !== null ? (n.return = e, xt = n) : (a && vm(e), Jr(a));
      }
    }
    Pt = null;
  }
  function Jr(e) {
    for (; xt !== null; ) {
      var t = xt, a = e, n = t.alternate, r = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((r & 1024) !== 0 && n !== null) {
            a = void 0, r = n.memoizedProps, n = n.memoizedState;
            var s = t.stateNode;
            try {
              var d = Kn(
                t.type,
                r
              );
              a = s.getSnapshotBeforeUpdate(
                d,
                n
              ), s.__reactInternalSnapshotBeforeUpdate = a;
            } catch (m) {
              Xe(t, t.return, m);
            }
          }
          break;
        case 3:
          if ((r & 1024) !== 0) {
            if (n = t.stateNode.containerInfo, a = n.nodeType, a === 9)
              Kd(n);
            else if (a === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Kd(n);
                  break;
                default:
                  n.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          a && n !== null && (a = Ia(
            n.memoizedProps,
            n.stateNode
          ), r = t.memoizedProps, r = Ga(r.default, r.update), r !== "none" && jl(
            n,
            a,
            r,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((r & 1024) !== 0) throw Error(h(163));
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, xt = n;
        break;
      }
      xt = t.return;
    }
  }
  function Sm(e, t, a) {
    var n = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Ra(e, a), n & 4 && zi(5, a);
        break;
      case 1:
        if (Ra(e, a), n & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (d) {
              Xe(a, a.return, d);
            }
          else {
            var r = Kn(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                r,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (d) {
              Xe(
                a,
                a.return,
                d
              );
            }
          }
        n & 64 && cm(a), n & 512 && ja(a, a.return);
        break;
      case 3:
        if (Ra(e, a), n & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            Wu(e, t);
          } catch (d) {
            Xe(a, a.return, d);
          }
        }
        break;
      case 27:
        t === null && n & 4 && fm(a);
      case 26:
      case 5:
        Ra(e, a), t === null && n & 4 && id(a), n & 512 && ja(a, a.return);
        break;
      case 12:
        Ra(e, a);
        break;
      case 31:
        Ra(e, a), n & 4 && Em(e, a);
        break;
      case 13:
        Ra(e, a), n & 4 && jm(e, a), n & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = jg.bind(
          null,
          a
        ), ob(e, a))));
        break;
      case 22:
        if (n = a.memoizedState !== null || vt, !n) {
          var s = t !== null && t.memoizedState !== null || $e;
          t = vt, r = $e, vt = n, ($e = s) && !r ? (n = 2, (a.subtreeFlags & 8772) !== 0 && (n |= 1), ga(
            e,
            a,
            n
          )) : Ra(e, a), vt = t, $e = r;
        }
        break;
      case 30:
        Ra(e, a), n & 512 && ja(a, a.return);
        break;
      case 7:
        n & 512 && ja(a, a.return);
      default:
        Ra(e, a);
    }
  }
  function gd(e, t) {
    for (e = e.child; e !== null; )
      wm(e, t), e = e.sibling;
  }
  function wm(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (t) {
            var n = a.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var r = e.stateNode, s = e.memoizedProps.style, d = s != null && s.hasOwnProperty("display") ? s.display : null;
            r.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
          }
        } catch (b) {
          Xe(e, e.return, b);
        }
        bd(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ue = !0;
        } catch (b) {
          Xe(e, e.return, b);
        }
        break;
      case 18:
        try {
          var m = e.stateNode;
          t ? gf(m, !0) : gf(e.stateNode, !1);
        } catch (b) {
          Xe(e, e.return, b);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && gd(e, t);
        break;
      default:
        gd(e, t);
    }
  }
  function bd(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, n = t;
          switch (a.tag) {
            case 4:
              wm(a, n);
              break e;
            case 22:
              a.memoizedState === null && bd(a, n);
              break e;
            default:
              bd(a, n);
          }
        }
        e = e.sibling;
      }
  }
  function Tm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Tm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ar(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var tt = null, Vt = !1;
  function fa(e, t, a) {
    for (a = a.child; a !== null; )
      Cm(e, t, a), a = a.sibling;
  }
  function Cm(e, t, a) {
    if (Xt && typeof Xt.onCommitFiberUnmount == "function")
      try {
        Xt.onCommitFiberUnmount(Pl, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        $e || Ct(a, t), fa(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !$e && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        $e || Ct(a, t), Ai(a);
        var n = tt, r = Vt;
        Sn(a.type) && (tt = a.stateNode, Vt = !1), fa(
          e,
          t,
          a
        ), _f(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), tt = n, Vt = r;
        break;
      case 5:
        $e || Ct(a, t), Ai(a);
      case 6:
        if (a.tag === 6 && Ai(a), n = tt, r = Vt, tt = null, fa(
          e,
          t,
          a
        ), tt = n, Vt = r, tt !== null)
          if (Vt)
            try {
              (tt.nodeType === 9 ? tt.body : tt.nodeName === "HTML" ? tt.ownerDocument.body : tt).removeChild(a.stateNode), Ue = !0;
            } catch (s) {
              Xe(
                a,
                t,
                s
              );
            }
          else
            try {
              tt.removeChild(a.stateNode), Ue = !0;
            } catch (s) {
              Xe(
                a,
                t,
                s
              );
            }
        break;
      case 18:
        tt !== null && (Vt ? (e = tt, pf(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Ql(e)) : pf(tt, a.stateNode));
        break;
      case 4:
        n = tt, r = Vt, tt = a.stateNode.containerInfo, Vt = !0, fa(
          e,
          t,
          a
        ), tt = n, Vt = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        pn(2, a, t), $e || pn(4, a, t), fa(
          e,
          t,
          a
        );
        break;
      case 1:
        $e || (Ct(a, t), n = a.stateNode, typeof n.componentWillUnmount == "function" && um(
          a,
          t,
          n
        )), fa(
          e,
          t,
          a
        );
        break;
      case 21:
        fa(
          e,
          t,
          a
        );
        break;
      case 22:
        $e = (n = $e) || a.memoizedState !== null, fa(
          e,
          t,
          a
        ), $e = n;
        break;
      case 30:
        Ct(a, t), fa(
          e,
          t,
          a
        );
        break;
      case 7:
        $e || Ct(a, t), fa(
          e,
          t,
          a
        );
        break;
      default:
        fa(
          e,
          t,
          a
        );
    }
  }
  function Em(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ql(e);
      } catch (a) {
        Xe(t, t.return, a);
      }
    }
  }
  function jm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ql(e);
      } catch (a) {
        Xe(t, t.return, a);
      }
  }
  function gg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Nm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Nm()), t;
      default:
        throw Error(h(435, e.tag));
    }
  }
  function Pr(e, t) {
    var a = gg(e);
    t.forEach(function(n) {
      if (!a.has(n)) {
        a.add(n);
        var r = zg.bind(null, e, n);
        n.then(r, r);
      }
    });
  }
  function Lt(e, t, a) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var s = n[r], d = e, m = t, b = m;
        e: for (; b !== null; ) {
          switch (b.tag) {
            case 27:
              if (Sn(b.type)) {
                tt = b.stateNode, Vt = !1;
                break e;
              }
              break;
            case 5:
              tt = b.stateNode, Vt = !1;
              break e;
            case 3:
            case 4:
              tt = b.stateNode.containerInfo, Vt = !0;
              break e;
          }
          b = b.return;
        }
        if (tt === null) throw Error(h(160));
        Cm(d, m, s), tt = null, Vt = !1, d = s.alternate, d !== null && (d.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        zm(t, e, a), t = t.sibling;
  }
  var pa = null;
  function zm(e, t, a) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (r & 4 && (n = e.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var s = 0; s < n.length; s++) {
            var d = n[s];
            d.ref.impl = d.nextImpl;
          }
        Lt(t, e, a), Ht(e), r & 4 && (pn(3, e, e.return), zi(3, e), pn(5, e, e.return));
        break;
      case 1:
        Lt(t, e, a), Ht(e), r & 512 && ($e || n === null || Ct(n, n.return)), r & 64 && vt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (s = pa, Lt(t, e, a), Ht(e), r & 512 && ($e || n === null || Ct(n, n.return)), r & 4)
          if (r = n !== null ? n.memoizedState : null, a = e.memoizedState, n === null)
            if (a === null)
              if (e.stateNode === null)
                if (vt)
                  e.stateNode = hf(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, a = e.memoizedProps, r = s.ownerDocument || s;
                    t: switch (t) {
                      case "title":
                        n = r.getElementsByTagName("title")[0], (!n || n[ti] || n[Nt] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = r.createElement(t), r.head.insertBefore(
                          n,
                          r.querySelector("head > title")
                        )), Et(n, t, a), n[Nt] = e, gt(n), t = n;
                        break e;
                      case "link":
                        if (s = Lf(
                          "link",
                          "href",
                          r
                        ).get(t + (a.href || ""))) {
                          for (d = 0; d < s.length; d++)
                            if (n = s[d], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              s.splice(d, 1);
                              break t;
                            }
                        }
                        n = r.createElement(t), Et(n, t, a), r.head.appendChild(n);
                        break;
                      case "meta":
                        if (s = Lf(
                          "meta",
                          "content",
                          r
                        ).get(t + (a.content || ""))) {
                          for (d = 0; d < s.length; d++)
                            if (n = s[d], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              s.splice(d, 1);
                              break t;
                            }
                        }
                        n = r.createElement(t), Et(n, t, a), r.head.appendChild(n);
                        break;
                      default:
                        throw Error(h(468, t));
                    }
                    n[Nt] = e, gt(n), t = n;
                  }
                  e.stateNode = t;
                }
              else
                vt || tc(s, e.type, e.stateNode);
            else
              e.stateNode = Mf(
                s,
                a,
                e.memoizedProps
              );
          else
            r !== a ? (r === null ? (t = n.stateNode, t === null || $e || t.parentNode.removeChild(t)) : r.count--, a === null ? vt || tc(s, e.type, e.stateNode) : Mf(s, a, e.memoizedProps)) : a === null && e.stateNode !== null && rd(
              e,
              e.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        Lt(t, e, a), Ht(e), r & 512 && ($e || n === null || Ct(n, n.return)), n !== null && r & 4 && rd(
          e,
          e.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (s = _a, _a = !1, Lt(t, e, a), _a = s, Ht(e), r & 512 && ($e || n === null || Ct(n, n.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            dl(t, ""), Ue = !0;
          } catch (z) {
            Xe(e, e.return, z);
          }
        }
        r & 4 && e.stateNode != null && (t = e.memoizedProps, rd(
          e,
          t,
          n !== null ? n.memoizedProps : t
        )), r & 1024 && (fd = !0);
        break;
      case 6:
        if (Lt(t, e, a), Ht(e), r & 4) {
          if (e.stateNode === null)
            throw Error(h(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, Ue = !0;
          } catch (z) {
            Xe(e, e.return, z);
          }
        }
        break;
      case 3:
        if (Ue = !1, ms = null, s = pa, pa = Ui(t.containerInfo), Lt(t, e, a), pa = s, Ht(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            Ql(t.containerInfo);
          } catch (z) {
            Xe(e, e.return, z);
          }
        fd && (fd = !1, Am(e)), Ue = !1;
        break;
      case 4:
        r = _a, _a = vt, n = Fc(), s = pa, pa = Ui(
          e.stateNode.containerInfo
        ), Lt(t, e, a), Ht(e), pa = s, Ue && _i && (Zr = !0), Ue = n, _a = r;
        break;
      case 12:
        Lt(t, e, a), Ht(e);
        break;
      case 31:
        Lt(t, e, a), Ht(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Pr(e, t)));
        break;
      case 13:
        Lt(t, e, a), Ht(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (ts = ce()), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Pr(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, d = n !== null && n.memoizedState !== null;
        var m = vt, b = $e, w = _a;
        vt = m || s, _a = w || s, $e = b || d, Lt(t, e, a), $e = b, _a = w, vt = m, Ht(e), r & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || n === null || d || vt || $e || (t = d || $e, a = vt, n = $e, vt = s || vt, $e = t, gn(e, 2), vt = a, $e = n), !s && _a || gd(e, s)), r & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, Pr(e, a))));
        break;
      case 19:
        Lt(t, e, a), Ht(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Pr(e, t)));
        break;
      case 30:
        r & 512 && ($e || n === null || Ct(n, n.return)), r = Fc(), s = _i, d = (a & 335544064) === a, m = e.memoizedProps, _i = d && Ga(
          m.default,
          m.update
        ) !== "none", Lt(t, e, a), Ht(e), d && n !== null && Ue && (e.flags |= 4), _i = s, Ue = r;
        break;
      case 21:
        break;
      case 7:
        r & 512 && ($e || n === null || Ct(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = e);
      default:
        Lt(t, e, a), Ht(e);
    }
  }
  function Ht(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, n = e.return; n !== null; ) {
          if (mm(n)) {
            a = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var r = e.return; r !== null; ) {
          if (ld(r)) {
            var s = r.stateNode;
            n === null ? n = [s] : n.push(s);
          }
          if (nd(r)) break;
          r = r.return;
        }
        var d = n;
        if (a == null) throw Error(h(160));
        switch (a.tag) {
          case 27:
            var m = a.stateNode, b = sd(e);
            Qr(
              e,
              b,
              m,
              d
            );
            break;
          case 5:
            var w = a.stateNode;
            a.flags & 32 && (dl(w, ""), a.flags &= -33);
            var z = sd(e);
            Qr(
              e,
              z,
              w,
              d
            );
            break;
          case 3:
          case 4:
            var R = a.stateNode.containerInfo, N = sd(e);
            od(
              e,
              N,
              R,
              d
            );
            break;
          default:
            throw Error(h(161));
        }
      } catch (C) {
        Xe(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Am(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Am(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ql = !0, t.reset(), ql = !1), e = e.sibling;
      }
  }
  function zl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        _m(t, e), t = t.sibling;
    else ym(t);
  }
  function _m(e, t) {
    var a = e.alternate;
    if (a === null) dd(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (pd = Oa = !1, gm(), zl(t, e), !Oa && !Zr) {
            if (e = za, e !== null)
              for (var n = 0; n < e.length; n += 3) {
                a = e[n];
                var r = e[n + 1];
                vf(a, e[n + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + r + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), pd = !0;
          }
          za = null;
          break;
        case 5:
          zl(t, e);
          break;
        case 4:
          n = Oa, Oa = !1, zl(t, e), Oa && (Zr = !0), Oa = n;
          break;
        case 22:
          e.memoizedState === null && (a.memoizedState !== null ? dd(e, !1) : zl(t, e));
          break;
        case 30:
          n = Oa, r = gm(), Oa = !1, zl(t, e), Oa && (e.flags |= 4);
          var s = e.memoizedProps, d = e.stateNode;
          t = Ia(s, d), d = Ia(a.memoizedProps, d);
          var m = Ga(s.default, s.update);
          m === "none" ? t = !1 : (s = a.memoizedState, a.memoizedState = null, a = e.child, Gt = 0, t = md(
            e,
            a,
            t,
            d,
            m,
            s,
            !0
          ), Gt !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ml(
            e,
            e.memoizedProps.onUpdate
          ), za = r) : r !== null && (r.push.apply(r, za), za = r), Oa = (e.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          zl(t, e);
      }
  }
  function Ra(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Sm(e, t.alternate, t), t = t.sibling;
  }
  function gn(e, t) {
    for (e = e.child; e !== null; ) {
      var a = e, n = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          pn(4, a, a.return), gn(
            a,
            n
          );
          break;
        case 1:
          Ct(a, a.return);
          var r = a.stateNode;
          typeof r.componentWillUnmount == "function" && um(
            a,
            a.return,
            r
          ), gn(
            a,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && _f(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          Ct(a, a.return), a.tag !== 5 && a.tag !== 27 || Ai(a), gn(
            a,
            n
          );
          break;
        case 6:
          Ai(a);
          break;
        case 26:
          Ct(a, a.return), r = a.stateNode, a.memoizedState !== null || r === null || $e || r.parentNode.removeChild(r), gn(
            a,
            n
          );
          break;
        case 22:
          a.memoizedState === null && gn(
            a,
            n
          );
          break;
        case 30:
          Ct(a, a.return), gn(
            a,
            n
          );
          break;
        case 7:
          Ct(a, a.return);
        default:
          gn(
            a,
            n
          );
      }
      e = e.sibling;
    }
  }
  function ga(e, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var n = t.alternate, r = e, s = t, d = s.flags, m = (a & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          ga(
            r,
            s,
            a
          ), zi(4, s);
          break;
        case 1:
          if (ga(
            r,
            s,
            a
          ), n = s, r = n.stateNode, typeof r.componentDidMount == "function")
            try {
              r.componentDidMount();
            } catch (z) {
              Xe(n, n.return, z);
            }
          if (n = s, r = n.updateQueue, r !== null) {
            var b = n.stateNode;
            try {
              var w = r.shared.hiddenCallbacks;
              if (w !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < w.length; r++)
                  Pu(w[r], b);
            } catch (z) {
              Xe(n, n.return, z);
            }
          }
          m && d & 64 && cm(s), ja(s, s.return);
          break;
        case 27:
          (a & 2) !== 0 && fm(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || hm(s), ga(
            r,
            s,
            a
          ), m && n === null && d & 4 && id(s), ja(s, s.return);
          break;
        case 6:
          hm(s);
          break;
        case 26:
          b = s.stateNode, s.memoizedState !== null || b === null || vt || tc(
            Ui(b.ownerDocument),
            s.type,
            b
          ), ga(
            r,
            s,
            a
          ), m && n === null && d & 4 && id(s), ja(s, s.return);
          break;
        case 12:
          ga(
            r,
            s,
            a
          );
          break;
        case 31:
          ga(
            r,
            s,
            a
          ), m && d & 4 && Em(r, s);
          break;
        case 13:
          ga(
            r,
            s,
            a
          ), m && d & 4 && jm(r, s);
          break;
        case 22:
          s.memoizedState === null && ga(
            r,
            s,
            a
          ), ja(s, s.return);
          break;
        case 30:
          ga(
            r,
            s,
            a
          ), ja(s, s.return);
          break;
        case 7:
          ja(s, s.return);
        default:
          ga(
            r,
            s,
            a
          );
      }
      t = t.sibling;
    }
  }
  function vd(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && pi(a));
  }
  function xd(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && pi(e));
  }
  function da(e, t, a, n) {
    var r = (a & 335544064) === a;
    if (t.subtreeFlags & (r ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Om(
          e,
          t,
          a,
          n
        ), t = t.sibling;
    else r && xm(t);
  }
  function Om(e, t, a, n) {
    var r = (a & 335544064) === a;
    r && t.alternate === null && t.return !== null && t.return.alternate !== null && Fr(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        da(
          e,
          t,
          a,
          n
        ), s & 2048 && zi(9, t);
        break;
      case 1:
        da(
          e,
          t,
          a,
          n
        );
        break;
      case 3:
        da(
          e,
          t,
          a,
          n
        ), r && pd && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && pi(s)));
        break;
      case 12:
        if (s & 2048) {
          da(
            e,
            t,
            a,
            n
          ), s = t.stateNode;
          try {
            var d = t.memoizedProps, m = d.id, b = d.onPostCommit;
            typeof b == "function" && b(
              m,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (w) {
            Xe(t, t.return, w);
          }
        } else
          da(
            e,
            t,
            a,
            n
          );
        break;
      case 31:
        da(
          e,
          t,
          a,
          n
        );
        break;
      case 13:
        da(
          e,
          t,
          a,
          n
        );
        break;
      case 23:
        break;
      case 22:
        d = t.stateNode, m = t.alternate, t.memoizedState !== null ? (r && m !== null && m.memoizedState === null && Fr(m), d._visibility & 2 ? da(
          e,
          t,
          a,
          n
        ) : Oi(
          e,
          t
        )) : (r && m !== null && m.memoizedState !== null && Fr(t), d._visibility & 2 ? da(
          e,
          t,
          a,
          n
        ) : (d._visibility |= 2, Al(
          e,
          t,
          a,
          n,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && vd(m, t);
        break;
      case 24:
        da(
          e,
          t,
          a,
          n
        ), s & 2048 && xd(t.alternate, t);
        break;
      case 30:
        r && (s = t.alternate, s !== null && (Aa(s.child, !0), Aa(t.child, !0))), da(
          e,
          t,
          a,
          n
        );
        break;
      default:
        da(
          e,
          t,
          a,
          n
        );
    }
  }
  function Al(e, t, a, n, r) {
    for (r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, d = t, m = a, b = n, w = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          Al(
            s,
            d,
            m,
            b,
            r
          ), zi(8, d);
          break;
        case 23:
          break;
        case 22:
          var z = d.stateNode;
          d.memoizedState !== null ? z._visibility & 2 ? Al(
            s,
            d,
            m,
            b,
            r
          ) : Oi(
            s,
            d
          ) : (z._visibility |= 2, Al(
            s,
            d,
            m,
            b,
            r
          )), r && w & 2048 && vd(
            d.alternate,
            d
          );
          break;
        case 24:
          Al(
            s,
            d,
            m,
            b,
            r
          ), r && w & 2048 && xd(d.alternate, d);
          break;
        default:
          Al(
            s,
            d,
            m,
            b,
            r
          );
      }
      t = t.sibling;
    }
  }
  function Oi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, n = t, r = n.flags;
        switch (n.tag) {
          case 22:
            Oi(a, n), r & 2048 && vd(
              n.alternate,
              n
            );
            break;
          case 24:
            Oi(a, n), r & 2048 && xd(n.alternate, n);
            break;
          default:
            Oi(a, n);
        }
        t = t.sibling;
      }
  }
  var Fn = 8192;
  function Zn(e, t, a) {
    if (e.subtreeFlags & Fn)
      for (e = e.child; e !== null; )
        Rm(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function Rm(e, t, a) {
    switch (e.tag) {
      case 26:
        Zn(
          e,
          t,
          a
        ), e.flags & Fn && (e.memoizedState !== null ? Sb(
          a,
          pa,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && If(a, e)));
        break;
      case 5:
        Zn(
          e,
          t,
          a
        ), e.flags & Fn && (e = e.stateNode, (t & 335544128) === t && If(a, e));
        break;
      case 3:
      case 4:
        var n = pa;
        pa = Ui(e.stateNode.containerInfo), Zn(
          e,
          t,
          a
        ), pa = n;
        break;
      case 22:
        e.memoizedState === null && (n = e.alternate, n !== null && n.memoizedState !== null ? (n = Fn, Fn = 16777216, Zn(
          e,
          t,
          a
        ), Fn = n) : Zn(
          e,
          t,
          a
        ));
        break;
      case 30:
        if ((e.flags & Fn) !== 0 && (n = e.memoizedProps.name, n != null && n !== "auto")) {
          var r = e.stateNode;
          r.paired = null, Pt === null && (Pt = /* @__PURE__ */ new Map()), Pt.set(n, r);
        }
        Zn(
          e,
          t,
          a
        );
        break;
      default:
        Zn(
          e,
          t,
          a
        );
    }
  }
  function Dm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ri(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          xt = n, Mm(
            n,
            e
          );
        }
      Dm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        km(e), e = e.sibling;
  }
  function km(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ri(e), e.flags & 2048 && pn(9, e, e.return);
        break;
      case 3:
        Ri(e);
        break;
      case 12:
        Ri(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Wr(e)) : Ri(e);
        break;
      default:
        Ri(e);
    }
  }
  function Wr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          xt = n, Mm(
            n,
            e
          );
        }
      Dm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          pn(8, t, t.return), Wr(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, Wr(t));
          break;
        default:
          Wr(t);
      }
      e = e.sibling;
    }
  }
  function Mm(e, t) {
    for (; xt !== null; ) {
      var a = xt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          pn(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var n = a.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          pi(a.memoizedState.cache);
      }
      if (n = a.child, n !== null) n.return = a, xt = n;
      else
        e: for (a = e; xt !== null; ) {
          n = xt;
          var r = n.sibling, s = n.return;
          if (Tm(n), n === a) {
            xt = null;
            break e;
          }
          if (r !== null) {
            r.return = s, xt = r;
            break e;
          }
          xt = s;
        }
    }
  }
  var bg = {
    getCacheForType: function(e) {
      var t = St(dt), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return St(dt).controller.signal;
    }
  }, vg = typeof WeakMap == "function" ? WeakMap : Map, Ve = 0, Je = null, Ae = null, De = 0, Qe = 0, Wt = null, bn = !1, _l = !1, yd = !1, Za = 0, rt = 0, vn = 0, Jn = 0, es = 0, ea = 0, Ol = 0, Di = null, Yt = null, Nd = !1, ts = 0, Lm = 0, as = 1 / 0, ns = null, xn = null, at = 0, ba = null, Pn = null, Da = 0, Sd = 0, wd = null, Hm = null, Rl = null, Dl = null, kl = null, ki = 0, ls = null;
  function ta() {
    return (Ve & 2) !== 0 && De !== 0 ? De & -De : ae.T !== null ? Dd() : Ic();
  }
  function Bm() {
    if (ea === 0)
      if ((De & 536870912) === 0 || je) {
        var e = Pi;
        Pi <<= 1, (Pi & 3932160) === 0 && (Pi = 262144), ea = e;
      } else ea = 536870912;
    return e = wt.current, e !== null && (e.flags |= 32), ea;
  }
  function Ml(e, t) {
    if (t != null) {
      var a = e.stateNode, n = a.ref;
      n === null && (n = a.ref = xf(
        Ia(e.memoizedProps, a)
      )), Dl === null && (Dl = []), Dl.push(t.bind(null, n));
    }
  }
  function $t(e, t, a) {
    (e === Je && (Qe === 2 || Qe === 9) || e.cancelPendingCommit !== null) && (Ll(e, 0), yn(
      e,
      De,
      ea,
      !1
    )), ei(e, a), ((Ve & 2) === 0 || e !== Je) && (e === Je && ((Ve & 2) === 0 && (Jn |= a), rt === 4 && yn(
      e,
      De,
      ea,
      !1
    )), ka(e));
  }
  function Um(e, t, a) {
    if ((Ve & 6) !== 0) throw Error(h(327));
    var n = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Wl(e, t), r = n ? Ng(e, t) : Cd(e, t, !0), s = n;
    do {
      if (r === 0) {
        _l && !n && yn(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, s && !xg(a)) {
          r = Cd(e, t, !1), s = !1;
          continue;
        }
        if (r === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var d = 0;
          else
            d = e.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            t = d;
            e: {
              var m = e;
              r = Di;
              var b = m.current.memoizedState.isDehydrated;
              if (b && (Ll(m, d).flags |= 256), d = Cd(
                m,
                d,
                !1
              ), d !== 2 && d !== 6) {
                if (yd && !b) {
                  m.errorRecoveryDisabledLanes |= s, Jn |= s, r = 4;
                  break e;
                }
                s = Yt, Yt = r, s !== null && (Yt === null ? Yt = s : Yt.push.apply(
                  Yt,
                  s
                ));
              }
              r = d;
            }
            if (s = !1, r !== 2) continue;
          }
        }
        if (r === 1) {
          Ll(e, 0), yn(e, t, 0, !0);
          break;
        }
        e: {
          switch (n = e, s = r, s) {
            case 0:
            case 1:
              throw Error(h(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              yn(
                n,
                t,
                ea,
                !bn
              );
              break e;
            case 2:
              Yt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(h(329));
          }
          if ((t & 62914560) === t && (r = ts + 300 - ce(), 10 < r)) {
            if (yn(
              n,
              t,
              ea,
              !bn
            ), er(n, 0, !0) !== 0) break e;
            Da = t, n.timeoutHandle = $d(
              Im.bind(
                null,
                n,
                a,
                Yt,
                ns,
                Nd,
                t,
                ea,
                Jn,
                Ol,
                bn,
                s,
                "Throttled",
                -0,
                0
              ),
              r
            );
            break e;
          }
          Im(
            n,
            a,
            Yt,
            ns,
            Nd,
            t,
            ea,
            Jn,
            Ol,
            bn,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ka(e);
  }
  function Im(e, t, a, n, r, s, d, m, b, w, z, R, N, C) {
    e.timeoutHandle = -1;
    var Q = t.subtreeFlags, ne = (s & 335544064) === s;
    if (R = null, (ne || Q & 8192 || (Q & 16785408) === 16785408) && (R = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ta
    }, Pt = null, Rm(
      t,
      s,
      R
    ), ne && (Q = R, ne = e.containerInfo, ne = (ne.nodeType === 9 ? ne : ne.ownerDocument).__reactViewTransition, ne != null && (Q.count++, Q.waitingForViewTransition = !0, Q = Vi.bind(Q), ne.finished.then(Q, Q))), Q = (s & 62914560) === s ? ts - ce() : (s & 4194048) === s ? Lm - ce() : 0, Q = wb(
      R,
      Q
    ), Q !== null)) {
      Da = s, e.cancelPendingCommit = Q(
        Km.bind(
          null,
          e,
          t,
          s,
          a,
          n,
          r,
          d,
          m,
          b,
          w,
          z,
          R,
          null,
          N,
          C
        )
      ), yn(e, s, d, !w);
      return;
    }
    Km(
      e,
      t,
      s,
      a,
      n,
      r,
      d,
      m,
      b,
      w,
      z,
      R
    );
  }
  function xg(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var n = 0; n < a.length; n++) {
          var r = a[n], s = r.getSnapshot;
          r = r.value;
          try {
            if (!Zt(s(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function yn(e, t, a, n) {
    t = Mc(e, t), t &= ~es, t &= ~Jn, e.suspendedLanes |= t, e.pingedLanes &= ~t, n && (e.warmLanes |= t), n = e.expirationTimes;
    for (var r = t; 0 < r; ) {
      var s = 31 - Kt(r), d = 1 << s;
      n[s] = -1, r &= ~d;
    }
    a !== 0 && Hc(e, a, t);
  }
  function is() {
    return (Ve & 6) === 0 ? (Mi(0), !1) : !0;
  }
  function Td() {
    if (Ae !== null) {
      if (Qe === 0)
        var e = Ae.return;
      else
        e = Ae, $a = Un = null, Ro(e), Sl = null, vi = 0, e = Ae;
      for (; e !== null; )
        dm(e.alternate, e), e = e.return;
      Ae = null;
    }
  }
  function Ll(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, Yg(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), Da = 0, Td(), Je = e, Ae = a = Va(e.current, null), De = t, Qe = 0, Wt = null, bn = !1, _l = Wl(e, t), yd = !1, Ol = ea = es = Jn = vn = rt = 0, Yt = Di = null, Nd = !1, Za = Mc(e, t), mr(), a;
  }
  function Gm(e, t) {
    ye = null, ae.H = Br, t === Nl || t === Tr ? (t = Ku(), Qe = 3) : t === xo ? (t = Ku(), Qe = 4) : Qe = t === Xo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Wt = t, Ae === null && (rt = 1, Ur(
      e,
      ia(t, e.current)
    ));
  }
  function Vm() {
    var e = wt.current;
    return e === null ? !0 : (De & 4194048) === De ? zt === null : (De & 62914560) === De || (De & 536870912) !== 0 ? e === zt : !1;
  }
  function Ym() {
    var e = ae.H;
    return ae.H = Br, e === null ? Br : e;
  }
  function $m() {
    var e = ae.A;
    return ae.A = bg, e;
  }
  function rs() {
    rt = 4, bn || (De & 4194048) !== De && wt.current !== null || (_l = !0), (vn & 134217727) === 0 && (Jn & 134217727) === 0 || Je === null || yn(
      Je,
      De,
      ea,
      !1
    );
  }
  function Cd(e, t, a) {
    var n = Ve;
    Ve |= 2;
    var r = Ym(), s = $m();
    (Je !== e || De !== t) && (ns = null, Ll(e, t)), t = !1;
    var d = rt;
    e: do
      try {
        if (Qe !== 0 && Ae !== null) {
          var m = Ae, b = Wt;
          switch (Qe) {
            case 8:
              Td(), d = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              wt.current === null && (t = !0);
              var w = Qe;
              if (Qe = 0, Wt = null, Hl(e, m, b, w), a && _l) {
                d = 0;
                break e;
              }
              break;
            default:
              w = Qe, Qe = 0, Wt = null, Hl(e, m, b, w);
          }
        }
        yg(), d = rt;
        break;
      } catch (z) {
        Gm(e, z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, $a = Un = null, Ve = n, ae.H = r, ae.A = s, Ae === null && (Je = null, De = 0, mr()), d;
  }
  function yg() {
    for (; Ae !== null; ) qm(Ae);
  }
  function Ng(e, t) {
    var a = Ve;
    Ve |= 2;
    var n = Ym(), r = $m();
    Je !== e || De !== t ? (ns = null, as = ce() + 500, Ll(e, t)) : _l = Wl(
      e,
      t
    );
    e: do
      try {
        if (Qe !== 0 && Ae !== null) {
          t = Ae;
          var s = Wt;
          t: switch (Qe) {
            case 1:
              Qe = 0, Wt = null, Hl(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (Qu(s)) {
                Qe = 0, Wt = null, Qm(t);
                break;
              }
              t = function() {
                Qe !== 2 && Qe !== 9 || Je !== e || (Qe = 7), ka(e);
              }, s.then(t, t);
              break e;
            case 3:
              Qe = 7;
              break e;
            case 4:
              Qe = 5;
              break e;
            case 7:
              Qu(s) ? (Qe = 0, Wt = null, Qm(t)) : (Qe = 0, Wt = null, Hl(e, t, s, 7));
              break;
            case 5:
              var d = null;
              switch (Ae.tag) {
                case 26:
                  d = Ae.memoizedState;
                case 5:
                case 27:
                  var m = Ae;
                  if (d ? Bf(d) : m.stateNode.complete) {
                    Qe = 0, Wt = null;
                    var b = m.sibling;
                    if (b !== null) Ae = b;
                    else {
                      var w = m.return;
                      w !== null ? (Ae = w, ss(w)) : Ae = null;
                    }
                    break t;
                  }
              }
              Qe = 0, Wt = null, Hl(e, t, s, 5);
              break;
            case 6:
              Qe = 0, Wt = null, Hl(e, t, s, 6);
              break;
            case 8:
              Td(), rt = 6;
              break e;
            default:
              throw Error(h(462));
          }
        }
        Sg();
        break;
      } catch (z) {
        Gm(e, z);
      }
    while (!0);
    return $a = Un = null, ae.H = n, ae.A = r, Ve = a, Ae !== null ? 0 : (Je = null, De = 0, mr(), rt);
  }
  function Sg() {
    for (; Ae !== null && !K(); )
      qm(Ae);
  }
  function qm(e) {
    var t = sm(e.alternate, e, Za);
    e.memoizedProps = e.pendingProps, t === null ? ss(e) : Ae = t;
  }
  function Qm(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = em(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          De
        );
        break;
      case 11:
        t = em(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          De
        );
        break;
      case 5:
        Ro(t);
        var n = t;
        n === bt && (je ? (xr(n), n.tag === 5 && n.stateNode != null && (We = n.stateNode)) : (xr(n), je = !0));
      default:
        dm(a, t), t = Ae = Mu(t, Za), t = sm(a, t, Za);
    }
    e.memoizedProps = e.pendingProps, t === null ? ss(e) : Ae = t;
  }
  function Hl(e, t, a, n) {
    $a = Un = null, Ro(t), Sl = null, vi = 0;
    var r = t.return;
    try {
      if (dg(
        e,
        r,
        t,
        a,
        De
      )) {
        rt = 1, Ur(
          e,
          ia(a, e.current)
        ), Ae = null;
        return;
      }
    } catch (s) {
      if (r !== null) throw Ae = r, s;
      rt = 1, Ur(
        e,
        ia(a, e.current)
      ), Ae = null;
      return;
    }
    t.flags & 32768 ? (je || n === 1 ? e = !0 : _l || (De & 536870912) !== 0 ? e = !1 : (bn = e = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = wt.current, n !== null && n.tag === 13 && (n.flags |= 16384))), Xm(t, e)) : ss(t);
  }
  function ss(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Xm(
          t,
          bn
        );
        return;
      }
      e = t.return;
      var a = mg(
        t.alternate,
        t,
        Za
      );
      if (a !== null) {
        Ae = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    rt === 0 && (rt = 5);
  }
  function Xm(e, t) {
    do {
      var a = fg(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Ae = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ae = e;
        return;
      }
      Ae = e = a;
    } while (e !== null);
    rt = 6, Ae = null;
  }
  function Km(e, t, a, n, r, s, d, m, b, w, z, R) {
    e.cancelPendingCommit = null;
    do
      os();
    while (at !== 0);
    if ((Ve & 6) !== 0) throw Error(h(327));
    if (t !== null) {
      if (t === e.current) throw Error(h(177));
      e === Je && (Ae = Je = null, De = 0), Pn = t, ba = e, Da = a, wd = r, Hm = n, wg(
        e,
        t,
        a,
        d,
        m,
        b,
        R
      );
    }
  }
  function wg(e, t, a, n, r, s, d) {
    var m = t.lanes | t.childLanes;
    if (Sd = m, m |= io, Fp(
      e,
      a,
      m,
      n,
      r,
      s
    ), Dl = null, (a & 335544064) === a ? (kl = J0(e), n = 10262) : (kl = null, n = 10256), (t.subtreeFlags & n) !== 0 || (t.flags & n) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Ag(pt, function() {
      return Ad(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Xr = !1, n = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || n) {
      n = ae.T, ae.T = null, r = oe.p, oe.p = 2, s = Ve, Ve |= 4;
      try {
        pg(e, t, a);
      } finally {
        Ve = s, oe.p = r, ae.T = n;
      }
    }
    at = 1, Xr ? Rl = Fg(
      d,
      e.containerInfo,
      kl,
      Ed,
      jd,
      Cg,
      zd,
      Ad,
      Tg
    ) : (Ed(), jd(), zd());
  }
  function Tg(e) {
    if (at !== 0) {
      var t = ba.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Cg() {
    at === 3 && (at = 0, _m(Pn, ba), at = 4);
  }
  function Ed() {
    if (at === 1) {
      at = 0;
      var e = ba, t = Pn, a = Da, n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        n = ae.T, ae.T = null;
        var r = oe.p;
        oe.p = 2;
        var s = Ve;
        Ve |= 4;
        try {
          _i = Zr = !1, zm(t, e, a), a = Gd;
          var d = Cu(e.containerInfo), m = a.focusedElem, b = a.selectionRange;
          if (d !== m && m && m.ownerDocument && Tu(
            m.ownerDocument.documentElement,
            m
          )) {
            if (b !== null && eo(m)) {
              var w = b.start, z = b.end;
              if (z === void 0 && (z = w), "selectionStart" in m)
                m.selectionStart = w, m.selectionEnd = Math.min(
                  z,
                  m.value.length
                );
              else {
                var R = m.ownerDocument || document, N = R && R.defaultView || window;
                if (N.getSelection) {
                  var C = N.getSelection(), Q = m.textContent.length, ne = Math.min(b.start, Q), Ne = b.end === void 0 ? ne : Math.min(b.end, Q);
                  !C.extend && ne > Ne && (d = Ne, Ne = ne, ne = d);
                  var S = wu(
                    m,
                    ne
                  ), x = wu(
                    m,
                    Ne
                  );
                  if (S && x && (C.rangeCount !== 1 || C.anchorNode !== S.node || C.anchorOffset !== S.offset || C.focusNode !== x.node || C.focusOffset !== x.offset)) {
                    var T = R.createRange();
                    T.setStart(S.node, S.offset), C.removeAllRanges(), ne > Ne ? (C.addRange(T), C.extend(x.node, x.offset)) : (T.setEnd(x.node, x.offset), C.addRange(T));
                  }
                }
              }
            }
            for (R = [], C = m; C = C.parentNode; )
              C.nodeType === 1 && R.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < R.length; m++) {
              var O = R[m];
              O.element.scrollLeft = O.left, O.element.scrollTop = O.top;
            }
          }
          ql = !!Id, Gd = Id = null;
        } finally {
          Ve = s, oe.p = r, ae.T = n;
        }
      }
      e.current = t, at = 2;
    }
  }
  function jd() {
    if (at === 2) {
      at = 0;
      var e = ba, t = Pn, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = ae.T, ae.T = null;
        var n = oe.p;
        oe.p = 2;
        var r = Ve;
        Ve |= 4;
        try {
          Sm(e, t.alternate, t);
        } finally {
          Ve = r, oe.p = n, ae.T = a;
        }
      }
      at = 3;
    }
  }
  function zd() {
    if (at === 4 || at === 3) {
      at = 0;
      var e = Rl;
      Rl = null, P();
      var t = ba, a = Pn, n = Da, r = Hm, s = (n & 335544064) === n ? 10262 : 10256;
      if ((a.subtreeFlags & s) !== 0 || (a.flags & s) !== 0 ? at = 5 : (at = 0, Pn = ba = null, Fm(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (xn = null), Ls(n), a = a.stateNode, Xt && typeof Xt.onCommitFiberRoot == "function")
        try {
          Xt.onCommitFiberRoot(
            Pl,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        a = ae.T, s = oe.p, oe.p = 2, ae.T = null;
        try {
          for (var d = t.onRecoverableError, m = 0; m < r.length; m++) {
            var b = r[m];
            d(b.value, {
              componentStack: b.stack
            });
          }
        } finally {
          ae.T = a, oe.p = s;
        }
      }
      if (r = Dl, d = kl, kl = null, r !== null && (Dl = null, d === null && (d = []), e !== null))
        for (b = 0; b < r.length; b++)
          a = (0, r[b])(
            d
          ), a !== void 0 && e.finished.finally(a);
      (Da & 3) !== 0 && os(), ka(t), s = t.pendingLanes, (n & 261930) !== 0 && (s & 42) !== 0 ? t === ls ? ki++ : (ki = 0, ls = t) : (ki = 0, ls = null), Mi(0);
    }
  }
  function Fm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, pi(t)));
  }
  function os() {
    return Rl !== null && (Rl.skipTransition(), Rl = null), Ed(), jd(), zd(), Ad();
  }
  function Ad() {
    if (at !== 5) return !1;
    var e = ba, t = Sd;
    Sd = 0;
    var a = Ls(Da), n = ae.T, r = oe.p;
    try {
      oe.p = 32 > a ? 32 : a, ae.T = null, a = wd, wd = null;
      var s = ba, d = Da;
      if (at = 0, Pn = ba = null, Da = 0, (Ve & 6) !== 0) throw Error(h(331));
      var m = Ve;
      if (Ve |= 4, km(s.current), Om(
        s,
        s.current,
        d,
        a
      ), Ve = m, Mi(0, !1), Xt && typeof Xt.onPostCommitFiberRoot == "function")
        try {
          Xt.onPostCommitFiberRoot(Pl, s);
        } catch {
        }
      return !0;
    } finally {
      oe.p = r, ae.T = n, Fm(e, t);
    }
  }
  function Zm(e, t, a) {
    t = ia(a, t), t = Qo(e.stateNode, t, 2), e = un(e, t, 2), e !== null && (ei(e, 2), ka(e));
  }
  function Xe(e, t, a) {
    if (e.tag === 3)
      Zm(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Zm(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (xn === null || !xn.has(n))) {
            e = ia(a, e), a = Qh(2), n = un(t, a, 2), n !== null && (Xh(
              a,
              n,
              t,
              e
            ), ei(n, 2), ka(n));
            break;
          }
        }
        t = t.return;
      }
  }
  function _d(e, t, a) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new vg();
      var r = /* @__PURE__ */ new Set();
      n.set(t, r);
    } else
      r = n.get(t), r === void 0 && (r = /* @__PURE__ */ new Set(), n.set(t, r));
    r.has(a) || (yd = !0, r.add(a), e = Eg.bind(null, e, t, a), t.then(e, e));
  }
  function Eg(e, t, a) {
    var n = e.pingCache;
    n !== null && n.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Je === e && (De & a) === a && ((rt === 4 || rt === 3 && (De & 62914560) === De && 300 > ce() - ts) && (Ve & 2) === 0 ? Ll(e, 0) : es |= a, Ol === De && (Ol = 0)), ka(e);
  }
  function Jm(e, t) {
    t === 0 && (t = Lc()), e = Ln(e, t), e !== null && (ei(e, t), ka(e));
  }
  function jg(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Jm(e, a);
  }
  function zg(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var n = e.stateNode, r = e.memoizedState;
        r !== null && (a = r.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(h(314));
    }
    n !== null && n.delete(t), Jm(e, a);
  }
  function Ag(e, t) {
    return al(e, t);
  }
  var Bl = null, Ul = null, Od = !1, ds = !1, Rd = !1, Nn = 0;
  function ka(e) {
    e !== Ul && e.next === null && (Ul === null ? Bl = Ul = e : Ul = Ul.next = e), ds = !0, Od || (Od = !0, Og());
  }
  function Mi(e, t) {
    if (!Rd && ds) {
      Rd = !0;
      do
        for (var a = !1, n = Bl; n !== null; ) {
          if (e !== 0) {
            var r = n.pendingLanes;
            if (r === 0) var s = 0;
            else {
              var d = n.suspendedLanes, m = n.pingedLanes;
              s = (1 << 31 - Kt(42 | e) + 1) - 1, s &= r & ~(d & ~m), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (a = !0, tf(n, s));
          } else
            s = De, s = er(
              n,
              n === Je ? s : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (s & 3) === 0 || Wl(n, s) || (a = !0, tf(n, s));
          n = n.next;
        }
      while (a);
      Rd = !1;
    }
  }
  function _g() {
    Pm();
  }
  function Pm() {
    ds = Od = !1;
    var e = 0;
    Nn !== 0 && Vg() && (e = Nn);
    for (var t = ce(), a = null, n = Bl; n !== null; ) {
      var r = n.next, s = Wm(n, t);
      s === 0 ? (n.next = null, a === null ? Bl = r : a.next = r, r === null && (Ul = a)) : (a = n, (e !== 0 || (s & 3) !== 0) && (ds = !0)), n = r;
    }
    at !== 0 && at !== 5 || Mi(e), Nn !== 0 && (Nn = 0);
  }
  function Wm(e, t) {
    for (var a = e.suspendedLanes, n = e.pingedLanes, r = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var d = 31 - Kt(s), m = 1 << d, b = r[d];
      b === -1 ? ((m & a) === 0 || (m & n) !== 0) && (r[d] = Kp(m, t)) : b <= t && (e.expiredLanes |= m), s &= ~m;
    }
    if (t = Je, a = De, a = er(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n = e.callbackNode, a === 0 || e === t && (Qe === 2 || Qe === 9) || e.cancelPendingCommit !== null)
      return n !== null && n !== null && I(n), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Wl(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (n !== null && I(n), Ls(a)) {
        case 2:
        case 8:
          a = Bt;
          break;
        case 32:
          a = pt;
          break;
        case 268435456:
          a = _n;
          break;
        default:
          a = pt;
      }
      return n = ef.bind(null, e), a = al(a, n), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return n !== null && n !== null && I(n), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function ef(e, t) {
    if (at !== 0 && at !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (os() && e.callbackNode !== a)
      return null;
    var n = De;
    return n = er(
      e,
      e === Je ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n === 0 ? null : (Um(e, n, t), Wm(e, ce()), e.callbackNode != null && e.callbackNode === a ? ef.bind(null, e) : null);
  }
  function tf(e, t) {
    if (os()) return null;
    Um(e, t, !0);
  }
  function Og() {
    $g(function() {
      (Ve & 6) !== 0 ? al(
        lt,
        _g
      ) : Pm();
    });
  }
  function Dd() {
    if (Nn === 0) {
      var e = Vn;
      e === 0 && (e = Ji, Ji <<= 1, (Ji & 261888) === 0 && (Ji = 256)), Nn = e;
    }
    return Nn;
  }
  function af(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ir(e);
  }
  function Rg(e, t, a, n, r) {
    if (t === "submit" && a && a.stateNode === r) {
      var s = af(
        (r[Ut] || null).action
      ), d = n.submitter;
      d && (t = (t = d[Ut] || null) ? af(t.formAction) : d.getAttribute("formAction"), t !== null && (s = t, d = null));
      var m = new dr(
        "action",
        "action",
        null,
        n,
        r
      );
      e.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (Nn !== 0) {
                  var b = new FormData(r, d);
                  Go(
                    a,
                    {
                      pending: !0,
                      data: b,
                      method: r.method,
                      action: s
                    },
                    null,
                    b
                  );
                }
              } else
                typeof s == "function" && (m.preventDefault(), b = new FormData(r, d), Go(
                  a,
                  {
                    pending: !0,
                    data: b,
                    method: r.method,
                    action: s
                  },
                  s,
                  b
                ));
            },
            currentTarget: r
          }
        ]
      });
    }
  }
  for (var kd = 0; kd < lo.length; kd++) {
    var Md = lo[kd], Dg = Md.toLowerCase(), kg = Md[0].toUpperCase() + Md.slice(1);
    ma(
      Dg,
      "on" + kg
    );
  }
  ma(zu, "onAnimationEnd"), ma(Au, "onAnimationIteration"), ma(_u, "onAnimationStart"), ma("dblclick", "onDoubleClick"), ma("focusin", "onFocus"), ma("focusout", "onBlur"), ma(Y0, "onTransitionRun"), ma($0, "onTransitionStart"), ma(q0, "onTransitionCancel"), ma(Ou, "onTransitionEnd"), sl("onMouseEnter", ["mouseout", "mouseover"]), sl("onMouseLeave", ["mouseout", "mouseover"]), sl("onPointerEnter", ["pointerout", "pointerover"]), sl("onPointerLeave", ["pointerout", "pointerover"]), Dn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Dn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Dn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Dn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Dn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Dn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Li = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Mg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Li)
  );
  function nf(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var n = e[a], r = n.event;
      n = n.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var d = n.length - 1; 0 <= d; d--) {
            var m = n[d], b = m.instance, w = m.currentTarget;
            if (m = m.listener, b !== s && r.isPropagationStopped())
              break e;
            s = m, r.currentTarget = w;
            try {
              s(r);
            } catch (z) {
              hr(z);
            }
            r.currentTarget = null, s = b;
          }
        else
          for (d = 0; d < n.length; d++) {
            if (m = n[d], b = m.instance, w = m.currentTarget, m = m.listener, b !== s && r.isPropagationStopped())
              break e;
            s = m, r.currentTarget = w;
            try {
              s(r);
            } catch (z) {
              hr(z);
            }
            r.currentTarget = null, s = b;
          }
      }
    }
  }
  function _e(e, t) {
    var a = t[Vc];
    a === void 0 && (a = t[Vc] = /* @__PURE__ */ new Set());
    var n = e + "__bubble";
    a.has(n) || (lf(t, e, 2, !1), a.add(n));
  }
  function Ld(e, t, a) {
    var n = 0;
    t && (n |= 4), lf(
      a,
      e,
      n,
      t
    );
  }
  var cs = "_reactListening" + Math.random().toString(36).slice(2);
  function Hd(e) {
    if (!e[cs]) {
      e[cs] = !0, qc.forEach(function(a) {
        a !== "selectionchange" && (Mg.has(a) || Ld(a, !1, e), Ld(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[cs] || (t[cs] = !0, Ld("selectionchange", !1, t));
    }
  }
  function lf(e, t, a, n) {
    switch (Kf(t)) {
      case 2:
        var r = jb;
        break;
      case 8:
        r = zb;
        break;
      default:
        r = nc;
    }
    a = r.bind(
      null,
      t,
      a,
      e
    ), r = void 0, !$s || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0), n ? r !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: r
    }) : e.addEventListener(t, a, !0) : r !== void 0 ? e.addEventListener(t, a, {
      passive: r
    }) : e.addEventListener(t, a, !1);
  }
  function Bd(e, t, a, n, r) {
    var s = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (; ; ) {
        if (n === null) return;
        var d = n.tag;
        if (d === 3 || d === 4) {
          var m = n.stateNode.containerInfo;
          if (m === r) break;
          if (d === 4)
            for (d = n.return; d !== null; ) {
              var b = d.tag;
              if ((b === 3 || b === 4) && d.stateNode.containerInfo === r)
                return;
              d = d.return;
            }
          for (; m !== null; ) {
            if (d = Rn(m), d === null) return;
            if (b = d.tag, b === 5 || b === 6 || b === 26 || b === 27) {
              n = s = d;
              continue e;
            }
            m = m.parentNode;
          }
        }
        n = n.return;
      }
    lu(function() {
      var w = s, z = Vs(a), R = [];
      e: {
        var N = Ru.get(e);
        if (N !== void 0) {
          var C = dr, Q = e;
          switch (e) {
            case "keypress":
              if (sr(a) === 0) break e;
            case "keydown":
            case "keyup":
              C = x0;
              break;
            case "focusin":
              Q = "focus", C = Ks;
              break;
            case "focusout":
              Q = "blur", C = Ks;
              break;
            case "beforeblur":
            case "afterblur":
              C = Ks;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              C = su;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = s0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = T0;
              break;
            case zu:
            case Au:
            case _u:
              C = c0;
              break;
            case Ou:
              C = E0;
              break;
            case "scroll":
            case "scrollend":
              C = i0;
              break;
            case "wheel":
              C = z0;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = h0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = du;
              break;
            case "submit":
              C = S0;
              break;
            case "toggle":
            case "beforetoggle":
              C = _0;
          }
          var ne = (t & 4) !== 0, Ne = !ne && (e === "scroll" || e === "scrollend"), S = ne ? N !== null ? N + "Capture" : null : N;
          ne = [];
          for (var x = w, T; x !== null; ) {
            var O = x;
            if (T = O.stateNode, O = O.tag, O !== 5 && O !== 26 && O !== 27 || T === null || S === null || (O = ni(x, S), O != null && ne.push(
              Hi(x, O, T)
            )), Ne) break;
            x = x.return;
          }
          0 < ne.length && (N = new C(
            N,
            Q,
            null,
            a,
            z
          ), R.push({ event: N, listeners: ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (C = e === "mouseover" || e === "pointerover", N = e === "mouseout" || e === "pointerout", C && a !== Gs && (Q = a.relatedTarget || a.fromElement) && (Rn(Q) || Q[ll]))
            break e;
          (N || C) && (Q = z.window === z ? z : (C = z.ownerDocument) ? C.defaultView || C.parentWindow : window, N ? (C = a.relatedTarget || a.toElement, N = w, C = C ? Rn(C) : null, C !== null && (Ne = j(C), ne = C.tag, C !== Ne || ne !== 5 && ne !== 27 && ne !== 6) && (C = null)) : (N = null, C = w), N !== C && (ne = su, O = "onMouseLeave", S = "onMouseEnter", x = "mouse", (e === "pointerout" || e === "pointerover") && (ne = du, O = "onPointerLeave", S = "onPointerEnter", x = "pointer"), Ne = N == null ? Q : ai(N), T = C == null ? Q : ai(C), Q = new ne(
            O,
            x + "leave",
            N,
            a,
            z
          ), Q.target = Ne, Q.relatedTarget = T, O = null, Rn(z) === w && (ne = new ne(
            S,
            x + "enter",
            C,
            a,
            z
          ), ne.target = T, ne.relatedTarget = Ne, O = ne), Ne = O, ne = N && C ? xe(
            N,
            C,
            Lg
          ) : null, N !== null && rf(
            R,
            Q,
            N,
            ne,
            !1
          ), C !== null && Ne !== null && rf(
            R,
            Ne,
            C,
            ne,
            !0
          )));
        }
        e: {
          if (N = w ? ai(w) : window, C = N.nodeName && N.nodeName.toLowerCase(), C === "select" || C === "input" && N.type === "file")
            var ee = bu;
          else if (pu(N))
            if (vu)
              ee = I0;
            else {
              ee = B0;
              var ke = H0;
            }
          else
            C = N.nodeName, !C || C.toLowerCase() !== "input" || N.type !== "checkbox" && N.type !== "radio" ? w && Is(w.elementType) && (ee = bu) : ee = U0;
          if (ee && (ee = ee(e, w))) {
            gu(
              R,
              ee,
              a,
              z
            );
            break e;
          }
          ke && ke(e, N, w);
        }
        switch (ke = w ? ai(w) : window, e) {
          case "focusin":
            (pu(ke) || ke.contentEditable === "true") && (ml = ke, to = w, hi = null);
            break;
          case "focusout":
            hi = to = ml = null;
            break;
          case "mousedown":
            ao = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ao = !1, Eu(R, a, z);
            break;
          case "selectionchange":
            if (V0) break;
          case "keydown":
          case "keyup":
            Eu(R, a, z);
        }
        var ie;
        if (Zs)
          e: {
            switch (e) {
              case "compositionstart":
                var ue = "onCompositionStart";
                break e;
              case "compositionend":
                ue = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ue = "onCompositionUpdate";
                break e;
            }
            ue = void 0;
          }
        else
          hl ? mu(e, a) && (ue = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (ue = "onCompositionStart");
        ue && (cu && a.locale !== "ko" && (hl || ue !== "onCompositionStart" ? ue === "onCompositionEnd" && hl && (ie = iu()) : (tn = z, qs = "value" in tn ? tn.value : tn.textContent, hl = !0)), ke = us(w, ue), 0 < ke.length && (ue = new ou(
          ue,
          e,
          null,
          a,
          z
        ), R.push({ event: ue, listeners: ke }), ie ? ue.data = ie : (ie = fu(a), ie !== null && (ue.data = ie)))), (ie = R0 ? D0(e, a) : k0(e, a)) && (ue = us(w, "onBeforeInput"), 0 < ue.length && (ke = new ou(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          z
        ), R.push({
          event: ke,
          listeners: ue
        }), ke.data = ie)), Rg(
          R,
          e,
          w,
          a,
          z
        );
      }
      nf(R, t);
    });
  }
  function Hi(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function us(e, t) {
    for (var a = t + "Capture", n = []; e !== null; ) {
      var r = e, s = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || s === null || (r = ni(e, a), r != null && n.unshift(
        Hi(e, r, s)
      ), r = ni(e, t), r != null && n.push(
        Hi(e, r, s)
      )), e.tag === 3) return n;
      e = e.return;
    }
    return [];
  }
  function Lg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function rf(e, t, a, n, r) {
    for (var s = t._reactName, d = []; a !== null && a !== n; ) {
      var m = a, b = m.alternate, w = m.stateNode;
      if (m = m.tag, b !== null && b === n) break;
      m !== 5 && m !== 26 && m !== 27 || w === null || (b = w, r ? (w = ni(a, s), w != null && d.unshift(
        Hi(a, w, b)
      )) : r || (w = ni(a, s), w != null && d.push(
        Hi(a, w, b)
      ))), a = a.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var Hg = /\r\n?/g, Bg = /\u0000|\uFFFD/g;
  function sf(e) {
    return (typeof e == "string" ? e : "" + e).replace(Hg, `
`).replace(Bg, "");
  }
  function of(e, t) {
    return t = sf(t), sf(e) === t;
  }
  function Ke(e, t, a, n, r, s) {
    switch (a) {
      case "children":
        if (typeof n == "string")
          t === "body" || t === "textarea" && n === "" || dl(e, n);
        else if (typeof n == "number" || typeof n == "bigint")
          t !== "body" && dl(e, "" + n);
        else return;
        break;
      case "className":
        lr(e, "class", n);
        break;
      case "tabIndex":
        lr(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        lr(e, a, n);
        break;
      case "style":
        au(e, n, s);
        return;
      case "data":
        if (t !== "object") {
          lr(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        n = ir(n), e.setAttribute(a, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (a === "formAction" ? (t !== "input" && Ke(e, t, "name", r.name, r, null), Ke(
            e,
            t,
            "formEncType",
            r.formEncType,
            r,
            null
          ), Ke(
            e,
            t,
            "formMethod",
            r.formMethod,
            r,
            null
          ), Ke(
            e,
            t,
            "formTarget",
            r.formTarget,
            r,
            null
          )) : (Ke(e, t, "encType", r.encType, r, null), Ke(e, t, "method", r.method, r, null), Ke(e, t, "target", r.target, r, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        n = ir(n), e.setAttribute(a, n);
        break;
      case "onClick":
        n != null && (e.onclick = Ta);
        return;
      case "onScroll":
        n != null && _e("scroll", e);
        return;
      case "onScrollEnd":
        n != null && _e("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(h(61));
          if (a = n.__html, a != null) {
            if (r.children != null) throw Error(h(60));
            (s != null ? s.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = ir(n), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, n) : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        n === !0 ? e.setAttribute(a, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, n) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? e.setAttribute(a, n) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? e.removeAttribute(a) : e.setAttribute(a, n);
        break;
      case "popover":
        _e("beforetoggle", e), _e("toggle", e), nr(e, "popover", n);
        break;
      case "xlinkActuate":
        Ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Ba(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Ba(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Ba(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Ba(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        nr(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = n0.get(a) || a, nr(e, a, n);
        else return;
    }
    Ue = !0;
  }
  function Ud(e, t, a, n, r, s) {
    switch (a) {
      case "style":
        au(e, n, s);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(h(61));
          if (a = n.__html, a != null) {
            if (r.children != null) throw Error(h(60));
            (s != null ? s.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof n == "string") dl(e, n);
        else if (typeof n == "number" || typeof n == "bigint")
          dl(e, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && _e("scroll", e);
        return;
      case "onScrollEnd":
        n != null && _e("scrollend", e);
        return;
      case "onClick":
        n != null && (e.onclick = Ta);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Qc.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (r = a.endsWith("Capture"), s = a.slice(2, r ? a.length - 7 : void 0), t = e[Ut] || null, t = t != null ? t[a] : null, typeof t == "function" && e.removeEventListener(s, t, r), typeof n == "function")) {
              typeof t != "function" && t !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(s, n, r);
              break e;
            }
            Ue = !0, a in e ? e[a] = n : n === !0 ? e.setAttribute(a, "") : nr(e, a, n);
          }
        return;
    }
    Ue = !0;
  }
  function Et(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        _e("error", e), _e("load", e);
        var n = !1, r = !1, s;
        for (s in a)
          if (a.hasOwnProperty(s)) {
            var d = a[s];
            if (d != null)
              switch (s) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(h(137, t));
                default:
                  Ke(e, t, s, d, a, null);
              }
          }
        r && Ke(e, t, "srcSet", a.srcSet, a, null), n && Ke(e, t, "src", a.src, a, null);
        return;
      case "input":
        _e("invalid", e);
        var m = s = d = r = null, b = null, w = null;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var z = a[n];
            if (z != null)
              switch (n) {
                case "name":
                  r = z;
                  break;
                case "type":
                  d = z;
                  break;
                case "checked":
                  b = z;
                  break;
                case "defaultChecked":
                  w = z;
                  break;
                case "value":
                  s = z;
                  break;
                case "defaultValue":
                  m = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(h(137, t));
                  break;
                default:
                  Ke(e, t, n, z, a, null);
              }
          }
        Pc(
          e,
          s,
          m,
          b,
          w,
          d,
          r,
          !1
        );
        return;
      case "select":
        _e("invalid", e), n = d = s = null;
        for (r in a)
          if (a.hasOwnProperty(r) && (m = a[r], m != null))
            switch (r) {
              case "value":
                s = m;
                break;
              case "defaultValue":
                d = m;
                break;
              case "multiple":
                n = m;
              default:
                Ke(e, t, r, m, a, null);
            }
        t = s, a = d, e.multiple = !!n, t != null ? ol(e, !!n, t, !1) : a != null && ol(e, !!n, a, !0);
        return;
      case "textarea":
        _e("invalid", e), s = r = n = null;
        for (d in a)
          if (a.hasOwnProperty(d) && (m = a[d], m != null))
            switch (d) {
              case "value":
                n = m;
                break;
              case "defaultValue":
                r = m;
                break;
              case "children":
                s = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(h(91));
                break;
              default:
                Ke(e, t, d, m, a, null);
            }
        eu(e, n, r, s);
        return;
      case "option":
        for (b in a)
          if (a.hasOwnProperty(b) && (n = a[b], n != null))
            switch (b) {
              case "selected":
                e.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Ke(e, t, b, n, a, null);
            }
        return;
      case "dialog":
        _e("beforetoggle", e), _e("toggle", e), _e("cancel", e), _e("close", e);
        break;
      case "iframe":
      case "object":
        _e("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Li.length; n++)
          _e(Li[n], e);
        break;
      case "image":
        _e("error", e), _e("load", e);
        break;
      case "details":
        _e("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        _e("error", e), _e("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (w in a)
          if (a.hasOwnProperty(w) && (n = a[w], n != null))
            switch (w) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(h(137, t));
              default:
                Ke(e, t, w, n, a, null);
            }
        return;
      default:
        if (Is(t)) {
          for (z in a)
            a.hasOwnProperty(z) && (n = a[z], n !== void 0 && Ud(
              e,
              t,
              z,
              n,
              a,
              void 0
            ));
          return;
        }
    }
    for (m in a)
      a.hasOwnProperty(m) && (n = a[m], n != null && Ke(e, t, m, n, a, null));
  }
  var Ug = {};
  function Ig(e, t, a, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var r = null, s = null, d = null, m = null, b = null, w = null, z = null;
        for (C in a) {
          var R = a[C];
          if (a.hasOwnProperty(C) && R != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = R;
              default:
                n.hasOwnProperty(C) || Ke(e, t, C, null, n, R);
            }
        }
        for (var N in n) {
          var C = n[N];
          if (R = a[N], n.hasOwnProperty(N) && (C != null || R != null))
            switch (N) {
              case "type":
                C !== R && (Ue = !0), s = C;
                break;
              case "name":
                C !== R && (Ue = !0), r = C;
                break;
              case "checked":
                C !== R && (Ue = !0), w = C;
                break;
              case "defaultChecked":
                C !== R && (Ue = !0), z = C;
                break;
              case "value":
                C !== R && (Ue = !0), d = C;
                break;
              case "defaultValue":
                C !== R && (Ue = !0), m = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(h(137, t));
                break;
              default:
                C !== R && Ke(
                  e,
                  t,
                  N,
                  C,
                  n,
                  R
                );
            }
        }
        Bs(
          e,
          d,
          m,
          b,
          w,
          z,
          s,
          r
        );
        return;
      case "select":
        C = d = m = N = null;
        for (s in a)
          if (b = a[s], a.hasOwnProperty(s) && b != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                C = b;
              default:
                n.hasOwnProperty(s) || Ke(
                  e,
                  t,
                  s,
                  null,
                  n,
                  b
                );
            }
        for (r in n)
          if (s = n[r], b = a[r], n.hasOwnProperty(r) && (s != null || b != null))
            switch (r) {
              case "value":
                s !== b && (Ue = !0), N = s;
                break;
              case "defaultValue":
                s !== b && (Ue = !0), m = s;
                break;
              case "multiple":
                s !== b && (Ue = !0), d = s;
              default:
                s !== b && Ke(
                  e,
                  t,
                  r,
                  s,
                  n,
                  b
                );
            }
        t = m, a = d, n = C, N != null ? ol(e, !!a, N, !1) : !!n != !!a && (t != null ? ol(e, !!a, t, !0) : ol(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        C = N = null;
        for (m in a)
          if (r = a[m], a.hasOwnProperty(m) && r != null && !n.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ke(e, t, m, null, n, r);
            }
        for (d in n)
          if (r = n[d], s = a[d], n.hasOwnProperty(d) && (r != null || s != null))
            switch (d) {
              case "value":
                r !== s && (Ue = !0), N = r;
                break;
              case "defaultValue":
                r !== s && (Ue = !0), C = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(h(91));
                break;
              default:
                r !== s && Ke(e, t, d, r, n, s);
            }
        Wc(e, N, C);
        return;
      case "option":
        for (var Q in a)
          if (N = a[Q], a.hasOwnProperty(Q) && N != null && !n.hasOwnProperty(Q))
            switch (Q) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ke(
                  e,
                  t,
                  Q,
                  null,
                  n,
                  N
                );
            }
        for (b in n)
          if (N = n[b], C = a[b], n.hasOwnProperty(b) && N !== C && (N != null || C != null))
            switch (b) {
              case "selected":
                N !== C && (Ue = !0), e.selected = N && typeof N != "function" && typeof N != "symbol";
                break;
              default:
                Ke(
                  e,
                  t,
                  b,
                  N,
                  n,
                  C
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var ne in a)
          N = a[ne], a.hasOwnProperty(ne) && N != null && !n.hasOwnProperty(ne) && Ke(e, t, ne, null, n, N);
        for (w in n)
          if (N = n[w], C = a[w], n.hasOwnProperty(w) && N !== C && (N != null || C != null))
            switch (w) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(h(137, t));
                break;
              default:
                Ke(
                  e,
                  t,
                  w,
                  N,
                  n,
                  C
                );
            }
        return;
      default:
        if (Is(t)) {
          for (var Ne in a)
            N = a[Ne], a.hasOwnProperty(Ne) && N !== void 0 && !n.hasOwnProperty(Ne) && Ud(
              e,
              t,
              Ne,
              void 0,
              n,
              N
            );
          for (z in n)
            N = n[z], C = a[z], !n.hasOwnProperty(z) || N === C || N === void 0 && C === void 0 || Ud(
              e,
              t,
              z,
              N,
              n,
              C
            );
          return;
        }
    }
    for (var S in a)
      N = a[S], a.hasOwnProperty(S) && N != null && !n.hasOwnProperty(S) && Ke(e, t, S, null, n, N);
    for (R in n)
      N = n[R], C = a[R], !n.hasOwnProperty(R) || N === C || N == null && C == null || Ke(e, t, R, N, n, C);
  }
  function df(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Gg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), n = 0; n < a.length; n++) {
        var r = a[n], s = r.transferSize, d = r.initiatorType, m = r.duration;
        if (s && m && df(d)) {
          for (d = 0, m = r.responseEnd, n += 1; n < a.length; n++) {
            var b = a[n], w = b.startTime;
            if (w > m) break;
            var z = b.transferSize, R = b.initiatorType;
            z && df(R) && (b = b.responseEnd, d += z * (b < m ? 1 : (m - w) / (b - w)));
          }
          if (--n, t += 8 * (s + d) / (r.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Id = null, Gd = null;
  function Bi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function cf(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function uf(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function hf(e, t, a, n) {
    return a = Bi(
      a
    ).createElement(e), a[Nt] = n, a[Ut] = t, Et(a, e, t), gt(a), a;
  }
  function Vd(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Yd = null;
  function Vg() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Yd ? !1 : (Yd = e, !0) : (Yd = null, !1);
  }
  var $d = typeof setTimeout == "function" ? setTimeout : void 0, Yg = typeof clearTimeout == "function" ? clearTimeout : void 0, mf = typeof Promise == "function" ? Promise : void 0, ff = typeof requestAnimationFrame == "function" ? requestAnimationFrame : $d, $g = typeof queueMicrotask == "function" ? queueMicrotask : typeof mf < "u" ? function(e) {
    return mf.resolve(null).then(e).catch(qg);
  } : $d;
  function qg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Sn(e) {
    return e === "head";
  }
  function pf(e, t) {
    var a = t, n = 0;
    do {
      var r = a.nextSibling;
      if (e.removeChild(a), r && r.nodeType === 8)
        if (a = r.data, a === "/$" || a === "/&") {
          if (n === 0) {
            e.removeChild(r), Ql(t);
            return;
          }
          n--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          n++;
        else if (a === "html")
          Pd(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, Pd(a);
          for (var s = a.firstChild; s; ) {
            var d = s.nextSibling, m = s.nodeName;
            s[ti] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && s.rel.toLowerCase() === "stylesheet" || a.removeChild(s), s = d;
          }
        } else
          a === "body" && Pd(e.ownerDocument.body);
      a = r;
    } while (a);
    Ql(t);
  }
  function gf(e, t) {
    var a = e;
    e = 0;
    do {
      var n = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), n && n.nodeType === 8)
        if (a = n.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = n;
    } while (a);
  }
  function bf(e, t, a) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, a != null && (e.style.viewTransitionClass = a), a = getComputedStyle(e), a.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var n = 1;
      else
        for (var r = n = 0; r < t.length; r++) {
          var s = t[r];
          0 < s.width && 0 < s.height && n++;
        }
      n === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + a.paddingTop, e.marginBottom = "-" + a.paddingBottom);
    }
  }
  function vf(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Qg(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function qd(e) {
    var t = e.getBoundingClientRect(), a = getComputedStyle(e);
    return Qg(t, a, e);
  }
  function Xg(e) {
    return e.documentElement.clientHeight;
  }
  function Kg(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Fg(e, t, a, n, r, s, d, m, b) {
    var w = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var z = w.startViewTransition({
        update: function() {
          var N = w.defaultView, C = N.navigation && N.navigation.transition, Q = w.fonts.status;
          n();
          var ne = [];
          if (Q === "loaded" && (Xg(w), w.fonts.status === "loading" && ne.push(w.fonts.ready)), Q = ne.length, e !== null)
            for (var Ne = e.suspenseyImages, S = 0, x = 0; x < Ne.length; x++) {
              var T = Ne[x];
              if (!T.complete) {
                var O = T.getBoundingClientRect();
                if (0 < O.bottom && 0 < O.right && O.top < N.innerHeight && O.left < N.innerWidth) {
                  if (S += Uf(T), S > fs) {
                    ne.length = Q;
                    break;
                  }
                  T = new Promise(
                    Kg.bind(T)
                  ), ne.push(T);
                }
              }
            }
          if (0 < ne.length)
            return N = Promise.race([
              Promise.all(ne),
              new Promise(function(ee) {
                return setTimeout(ee, 500);
              })
            ]).then(r, r), (C ? Promise.allSettled([C.finished, N]) : N).then(s, s);
          if (r(), C)
            return C.finished.then(
              s,
              s
            );
          s();
        },
        types: a
      });
      w.__reactViewTransition = z;
      var R = [];
      return z.ready.then(
        function() {
          for (var N = w.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < N.length; C++) {
            var Q = N[C], ne = Q.effect, Ne = ne.pseudoElement;
            if (Ne != null && Ne.startsWith("::view-transition")) {
              R.push(Q), Q = ne.getKeyframes();
              for (var S = Ne = void 0, x = !0, T = 0; T < Q.length; T++) {
                var O = Q[T], ee = O.width;
                if (Ne === void 0) Ne = ee;
                else if (Ne !== ee) {
                  x = !1;
                  break;
                }
                if (ee = O.height, S === void 0) S = ee;
                else if (S !== ee) {
                  x = !1;
                  break;
                }
                delete O.width, delete O.height, O.transform === "none" && delete O.transform;
              }
              x && Ne !== void 0 && S !== void 0 && (ne.setKeyframes(Q), x = getComputedStyle(
                ne.target,
                ne.pseudoElement
              ), x.width !== Ne || x.height !== S) && (x = Q[0], x.width = Ne, x.height = S, x = Q[Q.length - 1], x.width = Ne, x.height = S, ne.setKeyframes(Q));
            }
          }
          d();
        },
        function(N) {
          w.__reactViewTransition === z && (w.__reactViewTransition = null);
          try {
            if (typeof N == "object" && N !== null)
              switch (N.name) {
                case "InvalidStateError":
                  (N.message === "View transition was skipped because document visibility state is hidden." || N.message === "Skipping view transition because document visibility state has become hidden." || N.message === "Skipping view transition because viewport size changed." || N.message === "Transition was aborted because of invalid state") && (N = null);
              }
            N !== null && b(N);
          } finally {
            n(), r(), d();
          }
        }
      ), z.finished.finally(function() {
        for (var N = 0; N < R.length; N++)
          R[N].cancel();
        w.__reactViewTransition === z && (w.__reactViewTransition = null), m();
      }), z;
    } catch {
      return n(), r(), d(), null;
    }
  }
  function Wn(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Wn.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Wn.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, a = e.getAnimations({ subtree: !0 }), n = [], r = 0; r < a.length; r++) {
      var s = a[r].effect;
      s !== null && s.target === e && s.pseudoElement === t && n.push(a[r]);
    }
    return n;
  }, Wn.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function xf(e) {
    return {
      name: e,
      group: new Wn("group", e),
      imagePair: new Wn("image-pair", e),
      old: new Wn("old", e),
      new: new Wn("new", e)
    };
  }
  function aa(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  aa.prototype.addEventListener = function(e, t, a) {
    var n = null, r = null;
    if (!(a != null && typeof a != "boolean" && (n = a.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (Nf(s, e, t, a) === -1) {
        var d = this, m = t;
        a != null && typeof a != "boolean" && a.once === !0 && (m = function(b) {
          d.removeEventListener(
            e,
            t,
            a
          ), typeof t == "function" ? t.call(this, b) : t.handleEvent(b);
        }), n !== null && (r = d.removeEventListener.bind(
          d,
          e,
          t,
          a
        ), n.addEventListener("abort", r, { once: !0 }), r = n.removeEventListener.bind(n, "abort", r)), n = Il(a), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: m,
          cleanup: r
        }), p(
          this._fragmentFiber.child,
          !1,
          Zg,
          e,
          m,
          n
        );
      }
      this._eventListeners = s;
    }
  };
  function Zg(e, t, a, n) {
    return ve(e).addEventListener(
      t,
      a,
      n
    ), !1;
  }
  aa.prototype.removeEventListener = function(e, t, a) {
    var n = this._eventListeners;
    if (n !== null && (t = Nf(
      n,
      e,
      t,
      a
    ), t !== -1)) {
      var r = n[t];
      a = r.attachedListener;
      var s = r.cleanup;
      r = Il(r.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        Jg,
        e,
        a,
        r
      ), n.splice(t, 1), s !== null && s();
    }
  };
  function Jg(e, t, a, n) {
    return ve(e).removeEventListener(
      t,
      a,
      n
    ), !1;
  }
  function Il(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function yf(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Nf(e, t, a, n) {
    if (e.length === 0) return -1;
    n = yf(n);
    for (var r = 0; r < e.length; r++) {
      var s = e[r];
      if (s.type === t && s.listener === a && yf(s.optionsOrUseCapture) === n)
        return r;
    }
    return -1;
  }
  aa.prototype.dispatchEvent = function(e) {
    var t = X(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = ve(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !e.bubbles) {
      var n = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var r = 0; r < a.length; r++) {
          var s = a[r];
          n.addEventListener(
            s.type,
            s.attachedListener,
            Il(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(n), e = n.dispatchEvent(e), a)
        for (r = 0; r < a.length; r++)
          s = a[r], n.removeEventListener(
            s.type,
            s.attachedListener,
            Il(s.optionsOrUseCapture)
          );
      return t.removeChild(n), e;
    }
    return t.dispatchEvent(e);
  }, aa.prototype.focus = function(e) {
    p(
      this._fragmentFiber.child,
      !0,
      Sf,
      e,
      void 0,
      void 0
    );
  };
  function Sf(e, t) {
    return e.tag === 6 ? !1 : (e = ve(e), db(e, t));
  }
  aa.prototype.focusLast = function(e) {
    var t = [];
    p(
      this._fragmentFiber.child,
      !0,
      Qd,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !Sf(t[a], e); a--) ;
  };
  function Qd(e, t) {
    return t.push(e), !1;
  }
  aa.prototype.blur = function() {
    var e = X(
      this._fragmentFiber
    );
    e !== null && (e = ve(e), e = Bi(e).activeElement, e !== null && p(
      this._fragmentFiber.child,
      !1,
      Pg,
      e,
      void 0,
      void 0
    ));
  };
  function Pg(e, t) {
    return e.tag === 6 ? !1 : (e = ve(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  aa.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(
      this._fragmentFiber.child,
      !1,
      Wg,
      e,
      void 0,
      void 0
    );
  };
  function Wg(e, t) {
    return e.tag === 6 || (e = ve(e), t.observe(e)), !1;
  }
  aa.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), p(
        this._fragmentFiber.child,
        !1,
        eb,
        e,
        void 0,
        void 0
      );
      for (var a = t = 0; a < va.length; a++) {
        var n = va[a];
        n.fragmentInstance === this && n.observer === e ? e.unobserve(n.instance) : va[t++] = n;
      }
      va.length = t;
    }
  };
  function eb(e, t) {
    return e.tag === 6 || (e = ve(e), t.unobserve(e)), !1;
  }
  var va = [], Xd = !1;
  function tb(e, t, a) {
    va.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), Xd || (Xd = !0, cb(function() {
      Xd = !1;
      var n = va;
      va = [];
      for (var r = 0; r < n.length; r++) {
        var s = n[r];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  aa.prototype.getClientRects = function() {
    var e = [];
    return p(
      this._fragmentFiber.child,
      !1,
      ab,
      e,
      void 0,
      void 0
    ), e;
  };
  function ab(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
    } else
      e = ve(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  aa.prototype.getRootNode = function(e) {
    var t = X(
      this._fragmentFiber
    );
    return t === null ? this : ve(t).getRootNode(e);
  }, aa.prototype.compareDocumentPosition = function(e) {
    var t = X(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    p(
      this._fragmentFiber.child,
      !1,
      Qd,
      a,
      void 0,
      void 0
    );
    var n = ve(t);
    if (a.length === 0) {
      if (a = n, me(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (a = t);
      }
      t = this._fragmentFiber;
      var r = n = a.compareDocumentPosition(e);
      return a === e ? r = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = we(t)[1], a === null ? r = Node.DOCUMENT_POSITION_PRECEDING : (e = ve(a).compareDocumentPosition(
        e
      ), r = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), r |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = ve(a[0]), r = ve(a[a.length - 1]);
    var s = me(this._fragmentFiber) ? t.parentElement : n;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var d = t.compareDocumentPosition(e), m = r.compareDocumentPosition(e), b = d & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = n && s && d & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, t = n && t === e || s && r === e || b || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && t === e || !s && r === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : d, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || nb(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function nb(e, t, a, n, r) {
    var s = Rn(r);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!s)
        e: {
          for (; s !== null; ) {
            if (s.tag === 7 && (s === t || s.alternate === t)) {
              a = !0;
              break e;
            }
            s = s.return;
          }
          a = !1;
        }
      return a;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return s = r.ownerDocument, r === s || r === s.documentElement || r === s.body;
      e: {
        for (s = t, t = X(t); s !== null; ) {
          if (!(s.tag !== 5 && s.tag !== 3 && s.tag !== 27 || s !== t && s.alternate !== t)) {
            s = !0;
            break e;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === a) && (t = xe(
      a,
      s,
      he
    ), t === null ? t = !1 : (p(
      t,
      !0,
      fe,
      s,
      a
    ), s = ze, ze = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === n) && (t = xe(
      n,
      s,
      he
    ), t === null ? t = !1 : (p(
      t,
      !0,
      Te,
      s,
      n
    ), s = ze, Oe = ze = null, t = s !== null)), t) : !1;
  }
  function wf(e, t) {
    var a = e.ownerDocument.createRange();
    a.selectNodeContents(e), e = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  aa.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(h(566));
    var t = [];
    p(
      this._fragmentFiber.child,
      !1,
      Qd,
      t,
      void 0,
      void 0
    );
    var a = e !== !1;
    if (t.length === 0) {
      var n = we(
        this._fragmentFiber
      );
      if (n = a ? n[1] || n[0] || X(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        e = ve(n), wf(e, a);
        return;
      }
      if (n = ve(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          a = "host" in n ? n.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        n.scrollIntoView(e);
      }
    }
    for (n = a ? t.length - 1 : 0; n !== (a ? -1 : t.length); ) {
      var r = t[n];
      r.tag === 6 ? (r = ve(r), wf(r, a)) : ve(r).scrollIntoView(e), n += a ? -1 : 1;
    }
  };
  function lb(e, t) {
    return e = ve(e), Tf(e, t), !1;
  }
  function Tf(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Cf(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var r = a[n];
        e.addEventListener(
          r.type,
          r.attachedListener,
          Il(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(s) {
      for (var d = 0, m = 0; m < va.length; m++) {
        var b = va[m];
        (b.fragmentInstance !== t || b.observer !== s || b.instance !== e) && (va[d++] = b);
      }
      va.length = d, s.observe(e);
    }), Tf(e, t));
  }
  function ib(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var r = a[n];
        e.removeEventListener(
          r.type,
          r.attachedListener,
          Il(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(s) {
      typeof s.rootMargin == "string" ? tb(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Kd(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Kd(a), ar(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function rb(e, t, a, n) {
    for (; e.nodeType === 1; ) {
      var r = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (n) {
        if (!e[ti])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== r.rel || e.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || e.getAttribute("title") !== (r.title == null ? null : r.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (r.src == null ? null : r.src) || e.getAttribute("type") !== (r.type == null ? null : r.type) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = ca(e.nextSibling), e === null) break;
    }
    return null;
  }
  function sb(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = ca(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ef(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ca(e.nextSibling), e === null)) return null;
    return e;
  }
  function Fd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Zd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function ob(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var n = function() {
        t(), a.removeEventListener("DOMContentLoaded", n);
      };
      a.addEventListener("DOMContentLoaded", n), e._reactRetry = n;
    }
  }
  function ca(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Jd = null;
  function jf(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return ca(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function zf(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function db(e, t) {
    function a() {
      n = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var n = !1;
    try {
      e.ownerDocument.addEventListener("focus", a, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", a, !0);
    }
    return n;
  }
  function cb(e) {
    ff(function() {
      ff(function(t) {
        return e(t);
      });
    });
  }
  function Af(e, t, a) {
    switch (t = Bi(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(h(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(h(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(h(454));
        return e;
      default:
        throw Error(h(451));
    }
  }
  function _f(e, t, a) {
    for (var n in a) {
      var r = a[n];
      a.hasOwnProperty(n) && r != null && Ke(e, t, n, null, Ug, r);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Ta && (e.onclick = null), ar(e);
  }
  function Pd(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ar(e);
  }
  var ua = /* @__PURE__ */ new Map(), Of = /* @__PURE__ */ new Set();
  function Ui(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ja = oe.d;
  oe.d = {
    f: ub,
    r: hb,
    D: mb,
    C: fb,
    L: pb,
    m: gb,
    X: vb,
    S: bb,
    M: xb
  };
  function ub() {
    var e = Ja.f(), t = is();
    return e || t;
  }
  function hb(e) {
    var t = il(e);
    t !== null && t.tag === 5 && t.type === "form" ? Rh(t) : Ja.r(e);
  }
  var Gl = typeof document > "u" ? null : document;
  function Rf(e, t, a) {
    var n = Gl;
    if (n && typeof t == "string" && t) {
      var r = na(t);
      r = 'link[rel="' + e + '"][href="' + r + '"]', typeof a == "string" && (r += '[crossorigin="' + a + '"]'), Of.has(r) || (Of.add(r), e = { rel: e, crossOrigin: a, href: t }, n.querySelector(r) === null && (t = n.createElement("link"), Et(t, "link", e), gt(t), n.head.appendChild(t)));
    }
  }
  function mb(e) {
    Ja.D(e), Rf("dns-prefetch", e, null);
  }
  function fb(e, t) {
    Ja.C(e, t), Rf("preconnect", e, t);
  }
  function pb(e, t, a) {
    Ja.L(e, t, a);
    var n = Gl;
    if (n && e && t) {
      var r = 'link[rel="preload"][as="' + na(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (r += '[imagesrcset="' + na(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (r += '[imagesizes="' + na(
        a.imageSizes
      ) + '"]')) : r += '[href="' + na(e) + '"]';
      var s = r;
      switch (t) {
        case "style":
          s = Vl(e);
          break;
        case "script":
          s = Yl(e);
      }
      if (!(ua.has(s) || (e = D(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), ua.set(s, e), n.querySelector(r) !== null || t === "style" && n.querySelector(Ii(s)) || t === "script" && n.querySelector(Gi(s))))) {
        var d = n.createElement("link");
        Et(d, "link", e), t === "style" && (d[tr] = !0, d.onload = d.onerror = function() {
          $c(d);
        }), gt(d), n.head.appendChild(d);
      }
    }
  }
  function gb(e, t) {
    Ja.m(e, t);
    var a = Gl;
    if (a && e) {
      var n = t && typeof t.as == "string" ? t.as : "script", r = 'link[rel="modulepreload"][as="' + na(n) + '"][href="' + na(e) + '"]', s = r;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Yl(e);
      }
      if (!ua.has(s) && (e = D({ rel: "modulepreload", href: e }, t), ua.set(s, e), a.querySelector(r) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Gi(s)))
              return;
        }
        n = a.createElement("link"), Et(n, "link", e), gt(n), a.head.appendChild(n);
      }
    }
  }
  function bb(e, t, a) {
    Ja.S(e, t, a);
    var n = Gl;
    if (n && e) {
      var r = rl(n).hoistableStyles, s = Vl(e);
      t = t || "default";
      var d = r.get(s);
      if (!d) {
        var m = { loading: 0, preload: null };
        if (d = n.querySelector(
          Ii(s)
        ))
          m.loading = 5;
        else {
          e = D(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = ua.get(s)) && Wd(e, a);
          var b = d = n.createElement("link");
          gt(b), Et(b, "link", e), b._p = new Promise(function(w, z) {
            b.onload = w, b.onerror = z;
          }), b.addEventListener("load", function() {
            m.loading |= 1;
          }), b.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, hs(d, t, n);
        }
        d = {
          type: "stylesheet",
          instance: d,
          count: 1,
          state: m
        }, r.set(s, d);
      }
    }
  }
  function vb(e, t) {
    Ja.X(e, t);
    var a = Gl;
    if (a && e) {
      var n = rl(a).hoistableScripts, r = Yl(e), s = n.get(r);
      s || (s = a.querySelector(Gi(r)), s || (e = D({ src: e, async: !0 }, t), (t = ua.get(r)) && ec(e, t), s = a.createElement("script"), gt(s), Et(s, "link", e), a.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, n.set(r, s));
    }
  }
  function xb(e, t) {
    Ja.M(e, t);
    var a = Gl;
    if (a && e) {
      var n = rl(a).hoistableScripts, r = Yl(e), s = n.get(r);
      s || (s = a.querySelector(Gi(r)), s || (e = D({ src: e, async: !0, type: "module" }, t), (t = ua.get(r)) && ec(e, t), s = a.createElement("script"), gt(s), Et(s, "link", e), a.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, n.set(r, s));
    }
  }
  function Df(e, t, a, n) {
    var r = (r = Qt.current) ? Ui(r) : null;
    if (!r) throw Error(h(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Vl(a.href), t = rl(
          r
        ).hoistableStyles, n = t.get(a), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Vl(a.href);
          var s = rl(
            r
          ).hoistableStyles, d = s.get(e);
          if (d || (r = r.ownerDocument || r, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, d), (s = r.querySelector(
            Ii(e)
          )) ? s._p || (d.instance = s, d.state.loading = 5) : (s = ua.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, ua.set(e, s)), yb(
            r,
            e,
            s,
            d.state
          ))), t && n === null)
            throw Error(h(528, ""));
          return d;
        }
        if (t && n !== null)
          throw Error(h(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = Yl(a), t = rl(
          r
        ).hoistableScripts, n = t.get(a), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(h(444, e));
    }
  }
  function Vl(e) {
    return 'href="' + na(e) + '"';
  }
  function Ii(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function kf(e) {
    return D({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function yb(e, t, a, n) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[tr] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[tr] = !0, t.onload = t.onerror = $c.bind(null, t), Et(t, "link", a), gt(t), e.head.appendChild(t);
    n.preload = t, t.addEventListener("load", function() {
      return n.loading |= 1;
    }), t.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function Yl(e) {
    return '[src="' + na(e) + '"]';
  }
  function Gi(e) {
    return "script[async]" + e;
  }
  function Mf(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var n = e.querySelector(
            'style[data-href~="' + na(a.href) + '"]'
          );
          if (n)
            return t.instance = n, gt(n), n;
          var r = D({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return n = (e.ownerDocument || e).createElement(
            "style"
          ), gt(n), Et(n, "style", r), hs(n, a.precedence, e), t.instance = n;
        case "stylesheet":
          r = Vl(a.href);
          var s = e.querySelector(
            Ii(r)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, gt(s), s;
          n = kf(a), (r = ua.get(r)) && Wd(n, r), s = (e.ownerDocument || e).createElement("link"), gt(s);
          var d = s;
          return d._p = new Promise(function(m, b) {
            d.onload = m, d.onerror = b;
          }), Et(s, "link", n), t.state.loading |= 4, hs(s, a.precedence, e), t.instance = s;
        case "script":
          return s = Yl(a.src), (r = e.querySelector(
            Gi(s)
          )) ? (t.instance = r, gt(r), r) : (n = a, (r = ua.get(s)) && (n = D({}, a), ec(n, r)), e = e.ownerDocument || e, r = e.createElement("script"), gt(r), Et(r, "link", n), e.head.appendChild(r), t.instance = r);
        case "void":
          return null;
        default:
          throw Error(h(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (n = t.instance, t.state.loading |= 4, hs(n, a.precedence, e));
    return t.instance;
  }
  function hs(e, t, a) {
    for (var n = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), r = n.length ? n[n.length - 1] : null, s = r, d = 0; d < n.length; d++) {
      var m = n[d];
      if (m.dataset.precedence === t) s = m;
      else if (s !== r) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Wd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function ec(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var ms = null;
  function Lf(e, t, a) {
    if (ms === null) {
      var n = /* @__PURE__ */ new Map(), r = ms = /* @__PURE__ */ new Map();
      r.set(a, n);
    } else
      r = ms, n = r.get(a), n || (n = /* @__PURE__ */ new Map(), r.set(a, n));
    if (n.has(e)) return n;
    for (n.set(e, null), a = a.getElementsByTagName(e), r = 0; r < a.length; r++) {
      var s = a[r];
      if (!(s[ti] || s[Nt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = s.getAttribute(t) || "";
        d = e + d;
        var m = n.get(d);
        m ? m.push(s) : n.set(d, [s]);
      }
    }
    return n;
  }
  function tc(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Nb(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Hf(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Bf(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Uf(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function If(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Uf(t), e.suspenseyImages.push(t)), e = Tb.bind(e), t.decode().then(e, e));
  }
  function Sb(e, t, a, n) {
    if (a.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var r = Vl(n.href), s = t.querySelector(
          Ii(r)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Vi.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = s, gt(s);
          return;
        }
        s = t.ownerDocument || t, n = kf(n), (r = ua.get(r)) && Wd(n, r), s = s.createElement("link"), gt(s);
        var d = s;
        d._p = new Promise(function(m, b) {
          d.onload = m, d.onerror = b;
        }), Et(s, "link", n), a.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Vi.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var fs = 0;
  function wb(e, t) {
    return e.stylesheets && e.count === 0 && gs(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var n = setTimeout(function() {
        if (e.stylesheets && gs(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && fs === 0 && (fs = 62500 * Gg());
      var r = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && gs(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > fs ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(n), clearTimeout(r);
      };
    } : null;
  }
  function Gf(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) gs(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Vi() {
    this.count--, Gf(this);
  }
  function Tb() {
    this.imgCount--, Gf(this);
  }
  var ps = null;
  function gs(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, ps = /* @__PURE__ */ new Map(), t.forEach(Cb, e), ps = null, Vi.call(e));
  }
  function Cb(e, t) {
    if (!(t.state.loading & 4)) {
      var a = ps.get(e);
      if (a) var n = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), ps.set(e, a);
        for (var r = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < r.length; s++) {
          var d = r[s];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (a.set(d.dataset.precedence, d), n = d);
        }
        n && a.set(null, n);
      }
      r = t.instance, d = r.getAttribute("data-precedence"), s = a.get(d) || n, s === n && a.set(null, r), a.set(d, r), this.count++, n = Vi.bind(this), r.addEventListener("load", n), r.addEventListener("error", n), s ? s.parentNode.insertBefore(r, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(r, e.firstChild)), t.state.loading |= 4;
    }
  }
  var $l = {
    $$typeof: Re,
    Provider: null,
    Consumer: null,
    _currentValue: qt,
    _currentValue2: qt,
    _threadCount: 0
  };
  function Eb(e, t, a, n, r, s, d, m, b) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ks(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ks(0), this.hiddenUpdates = ks(null), this.identifierPrefix = n, this.onUncaughtError = r, this.onCaughtError = s, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Vf(e, t, a, n, r, s, d, m, b, w, z, R) {
    return e = new Eb(
      e,
      t,
      a,
      d,
      b,
      w,
      z,
      R,
      m
    ), t = 1, s === !0 && (t |= 24), s = It(3, null, null, t), e.current = s, s.stateNode = e, t = go(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: n,
      isDehydrated: a,
      cache: t
    }, yo(s), e;
  }
  function Yf(e) {
    return e ? (e = gl, e) : gl;
  }
  function $f(e, t, a, n, r, s) {
    r = Yf(r), n.context === null ? n.context = r : n.pendingContext = r, n = cn(t), n.payload = { element: a }, s = s === void 0 ? null : s, s !== null && (n.callback = s), a = un(e, n, t), a !== null && ($t(a, e, t), xi(a, e, t));
  }
  function qf(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function ac(e, t) {
    qf(e, t), (e = e.alternate) && qf(e, t);
  }
  function Qf(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ln(e, 67108864);
      t !== null && $t(t, e, 67108864), ac(e, 67108864);
    }
  }
  function Xf(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ta();
      t = Ms(t);
      var a = Ln(e, t);
      a !== null && $t(a, e, t), ac(e, t);
    }
  }
  var ql = !0;
  function jb(e, t, a, n) {
    var r = ae.T;
    ae.T = null;
    var s = oe.p;
    try {
      oe.p = 2, nc(e, t, a, n);
    } finally {
      oe.p = s, ae.T = r;
    }
  }
  function zb(e, t, a, n) {
    var r = ae.T;
    ae.T = null;
    var s = oe.p;
    try {
      oe.p = 8, nc(e, t, a, n);
    } finally {
      oe.p = s, ae.T = r;
    }
  }
  function nc(e, t, a, n) {
    if (ql) {
      var r = lc(n);
      if (r === null)
        Bd(
          e,
          t,
          n,
          bs,
          a
        ), Ff(e, n);
      else if (_b(
        r,
        e,
        t,
        a,
        n
      ))
        n.stopPropagation();
      else if (Ff(e, n), t & 4 && -1 < Ab.indexOf(e)) {
        for (; r !== null; ) {
          var s = il(r);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var d = On(s.pendingLanes);
                  if (d !== 0) {
                    var m = s;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; d; ) {
                      var b = 1 << 31 - Kt(d);
                      m.entanglements[1] |= b, d &= ~b;
                    }
                    ka(s), (Ve & 6) === 0 && (as = ce() + 500, Mi(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = Ln(s, 2), m !== null && $t(m, s, 2), is(), ac(s, 2);
            }
          if (s = lc(n), s === null && Bd(
            e,
            t,
            n,
            bs,
            a
          ), s === r) break;
          r = s;
        }
        r !== null && n.stopPropagation();
      } else
        Bd(
          e,
          t,
          n,
          null,
          a
        );
    }
  }
  function lc(e) {
    return e = Vs(e), ic(e);
  }
  var bs = null;
  function ic(e) {
    if (bs = null, e = Rn(e), e !== null) {
      var t = j(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = H(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = V(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return bs = e, null;
  }
  function Kf(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Be()) {
          case lt:
            return 2;
          case Bt:
            return 8;
          case pt:
          case nl:
            return 32;
          case _n:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var rc = !1, wn = null, Tn = null, Cn = null, Yi = /* @__PURE__ */ new Map(), $i = /* @__PURE__ */ new Map(), En = [], Ab = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ff(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        wn = null;
        break;
      case "dragenter":
      case "dragleave":
        Tn = null;
        break;
      case "mouseover":
      case "mouseout":
        Cn = null;
        break;
      case "pointerover":
      case "pointerout":
        Yi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        $i.delete(t.pointerId);
    }
  }
  function qi(e, t, a, n, r, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: n,
      nativeEvent: s,
      targetContainers: [r]
    }, t !== null && (t = il(t), t !== null && Qf(t)), e) : (e.eventSystemFlags |= n, t = e.targetContainers, r !== null && t.indexOf(r) === -1 && t.push(r), e);
  }
  function _b(e, t, a, n, r) {
    switch (t) {
      case "focusin":
        return wn = qi(
          wn,
          e,
          t,
          a,
          n,
          r
        ), !0;
      case "dragenter":
        return Tn = qi(
          Tn,
          e,
          t,
          a,
          n,
          r
        ), !0;
      case "mouseover":
        return Cn = qi(
          Cn,
          e,
          t,
          a,
          n,
          r
        ), !0;
      case "pointerover":
        var s = r.pointerId;
        return Yi.set(
          s,
          qi(
            Yi.get(s) || null,
            e,
            t,
            a,
            n,
            r
          )
        ), !0;
      case "gotpointercapture":
        return s = r.pointerId, $i.set(
          s,
          qi(
            $i.get(s) || null,
            e,
            t,
            a,
            n,
            r
          )
        ), !0;
    }
    return !1;
  }
  function Zf(e) {
    var t = Rn(e.target);
    if (t !== null) {
      var a = j(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = H(a), t !== null) {
            e.blockedOn = t, Gc(e.priority, function() {
              Xf(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = V(a), t !== null) {
            e.blockedOn = t, Gc(e.priority, function() {
              Xf(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function vs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = lc(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var n = new a.constructor(
          a.type,
          a
        );
        Gs = n, a.target.dispatchEvent(n), Gs = null;
      } else
        return t = il(a), t !== null && Qf(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Jf(e, t, a) {
    vs(e) && a.delete(t);
  }
  function Ob() {
    rc = !1, wn !== null && vs(wn) && (wn = null), Tn !== null && vs(Tn) && (Tn = null), Cn !== null && vs(Cn) && (Cn = null), Yi.forEach(Jf), $i.forEach(Jf);
  }
  function xs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, rc || (rc = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      Ob
    )));
  }
  var ys = null;
  function Pf(e) {
    ys !== e && (ys = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        ys === e && (ys = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], n = e[t + 1], r = e[t + 2];
          if (typeof n != "function") {
            if (ic(n || a) === null)
              continue;
            break;
          }
          var s = il(a);
          s !== null && (e.splice(t, 3), t -= 3, Go(
            s,
            {
              pending: !0,
              data: r,
              method: a.method,
              action: n
            },
            n,
            r
          ));
        }
      }
    ));
  }
  function Ql(e) {
    function t(b) {
      return xs(b, e);
    }
    wn !== null && xs(wn, e), Tn !== null && xs(Tn, e), Cn !== null && xs(Cn, e), Yi.forEach(t), $i.forEach(t);
    for (var a = 0; a < En.length; a++) {
      var n = En[a];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < En.length && (a = En[0], a.blockedOn === null); )
      Zf(a), a.blockedOn === null && En.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (n = 0; n < a.length; n += 3) {
        var r = a[n], s = a[n + 1], d = r[Ut] || null;
        if (typeof s == "function")
          d || Pf(a);
        else if (d) {
          var m = null;
          if (s && s.hasAttribute("formAction")) {
            if (r = s, d = s[Ut] || null)
              m = d.formAction;
            else if (ic(r) !== null) continue;
          } else m = d.action;
          typeof m == "function" ? a[n + 1] = m : (a.splice(n, 3), n -= 3), Pf(a);
        }
      }
  }
  function Wf() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(d) {
            return r = d;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      r !== null && (r(), r = null), n || setTimeout(a, 20);
    }
    function a() {
      if (!n && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, r = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        n = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), r !== null && (r(), r = null);
      };
    }
  }
  function sc(e) {
    this._internalRoot = e;
  }
  Ns.prototype.render = sc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(h(409));
    var a = t.current, n = ta();
    $f(a, n, e, t, null, null);
  }, Ns.prototype.unmount = sc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      $f(e.current, 2, null, e, null, null), is(), t[ll] = null;
    }
  };
  function Ns(e) {
    this._internalRoot = e;
  }
  Ns.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ic();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < En.length && t !== 0 && t < En[a].priority; a++) ;
      En.splice(a, 0, e), a === 0 && Zf(e);
    }
  };
  var ep = o.version;
  if (ep !== "19.3.1")
    throw Error(
      h(
        527,
        ep,
        "19.3.1"
      )
    );
  oe.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(h(188)) : (e = Object.keys(e).join(","), Error(h(268, e)));
    return e = Z(t), e = e !== null ? M(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Rb = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ae,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ss = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ss.isDisabled && Ss.supportsFiber)
      try {
        Pl = Ss.inject(
          Rb
        ), Xt = Ss;
      } catch {
      }
  }
  return Qi.createRoot = function(e, t) {
    if (!f(e)) throw Error(h(299));
    var a = !1, n = "", r = Vh, s = Yh, d = $h;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (n = t.identifierPrefix), t.onUncaughtError !== void 0 && (r = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = Vf(
      e,
      1,
      !1,
      null,
      null,
      a,
      n,
      null,
      r,
      s,
      d,
      Wf
    ), e[ll] = t.current, Hd(e), new sc(t);
  }, Qi.hydrateRoot = function(e, t, a) {
    if (!f(e)) throw Error(h(299));
    var n = !1, r = "", s = Vh, d = Yh, m = $h, b = null;
    return a != null && (a.unstable_strictMode === !0 && (n = !0), a.identifierPrefix !== void 0 && (r = a.identifierPrefix), a.onUncaughtError !== void 0 && (s = a.onUncaughtError), a.onCaughtError !== void 0 && (d = a.onCaughtError), a.onRecoverableError !== void 0 && (m = a.onRecoverableError), a.formState !== void 0 && (b = a.formState)), t = Vf(
      e,
      1,
      !0,
      t,
      a ?? null,
      n,
      r,
      b,
      s,
      d,
      m,
      Wf
    ), t.context = Yf(null), a = t.current, n = ta(), n = Ms(n), r = cn(n), r.callback = null, un(a, r, n), a = n, t.current.lanes = a, ei(t, a), ka(t), e[ll] = t.current, Hd(e), new Ns(t);
  }, Qi.version = "19.3.1", Qi;
}
var op;
function Yb() {
  if (op) return dc.exports;
  op = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (o) {
        console.error(o);
      }
  }
  return l(), dc.exports = Vb(), dc.exports;
}
var $b = Yb();
const Es = [
  {
    id: "fantasy",
    label: "Fantasy & Dark Occult",
    shortLabel: "Fantasy",
    description: "Scrolls, anatomical dossiers, blueprints, bestiaries, stone tablets, pamphlets & ledgers"
  },
  {
    id: "scifi",
    label: "Sci-Fi & Cyberpunk",
    shortLabel: "Sci-Fi",
    description: "Terminals, phones, breach logs, holoboards, CCTV, data shards, fixer contracts & passes"
  },
  {
    id: "universal",
    label: "Universal & Analog",
    shortLabel: "Universal",
    description: "Receipts, newspapers, polaroids, postcards, evidence files & telegram dispatches"
  }
], js = {
  a4: {
    id: "a4",
    label: "Document / A4",
    shortLabel: "A4",
    widthPx: 680,
    minHeightPx: 880,
    description: "Standard letter, parchment, or dossier sheet"
  },
  card: {
    id: "card",
    label: "Card / Postcard",
    shortLabel: "Card",
    widthPx: 620,
    minHeightPx: 400,
    description: "Landscape postcard, boarding pass, or telegraph slip"
  },
  square: {
    id: "square",
    label: "Square / Polaroid",
    shortLabel: "Square",
    widthPx: 540,
    minHeightPx: 540,
    description: "Balanced square frame for photos & notices"
  },
  wide: {
    id: "wide",
    label: "Wide Screen / Laptop",
    shortLabel: "Wide",
    widthPx: 820,
    minHeightPx: 500,
    description: "Desktop window, CRT monitor, or CCTV feed"
  },
  mobile: {
    id: "mobile",
    label: "Tall Mobile / Phone",
    shortLabel: "Mobile",
    widthPx: 390,
    minHeightPx: 680,
    description: "Smartphone screen & messaging thread"
  },
  receipt: {
    id: "receipt",
    label: "Narrow Receipt",
    shortLabel: "Receipt",
    widthPx: 350,
    minHeightPx: 580,
    description: "Thermal printer slip or black-market invoice"
  }
}, qb = [
  "brass-alchemy",
  "arcane-stone",
  "obsidian-vault",
  "tavern-wood",
  "rusted-boiler",
  "espionage-microfiche"
], Qb = new Set(qb);
function Ki(l) {
  return Qb.has(l);
}
const dp = {
  id: "cyber-crt",
  name: "Cyber CRT Terminal",
  shortName: "Cyber CRT",
  category: "scifi",
  description: "Glowing phosphor text on deep black, scanlines, curvature vignette, and blinking block cursor.",
  defaultAspect: "wide",
  accentColor: "#22c55e",
  variants: [
    { value: "green", label: "Phosphor Green" },
    { value: "amber", label: "Amber P3" },
    { value: "cyan", label: "Ice Cyan" }
  ],
  defaultEffects: { scanlines: !0, crtFlicker: !0 }
}, xa = {
  // === FANTASY & DARK OCCULT (12) ===
  parchment: {
    id: "parchment",
    name: "Parchment Scroll",
    shortName: "Parchment",
    category: "fantasy",
    description: "Aged paper grain, torn edges, wax seal accent, calligraphy serif, and optional ink stains.",
    defaultAspect: "a4",
    accentColor: "#b45309",
    variants: [
      { value: "aged", label: "Aged Vellum" },
      { value: "royal", label: "Royal Cream" },
      { value: "charred", label: "Charred Crypt" }
    ],
    defaultEffects: { paperWear: !0, inkStains: !0 }
  },
  "brass-alchemy": {
    id: "brass-alchemy",
    name: "Brass Alchemy",
    shortName: "Brass Alchemy",
    category: "fantasy",
    description: "Warm dark obsidian inlaid with tarnished brass and alchemical amber.",
    defaultAspect: "a4",
    accentColor: "#d4a24c",
    defaultEffects: { paperWear: !0 }
  },
  "arcane-stone": {
    id: "arcane-stone",
    name: "Arcane Stone",
    shortName: "Arcane Stone",
    category: "fantasy",
    description: "Deep slate monolith etched with violet and celestial azure runes.",
    defaultAspect: "a4",
    accentColor: "#8b5cf6",
    defaultEffects: { paperWear: !0 }
  },
  "obsidian-vault": {
    id: "obsidian-vault",
    name: "Obsidian Vault",
    shortName: "Obsidian Vault",
    category: "fantasy",
    description: "Pitch obsidian lacquer trimmed with crimson seal and gilded amber.",
    defaultAspect: "a4",
    accentColor: "#e11d48",
    defaultEffects: { paperWear: !0 }
  },
  "tavern-wood": {
    id: "tavern-wood",
    name: "Tavern Wood",
    shortName: "Tavern Wood",
    category: "fantasy",
    description: "Dark timber notice board with warm iron tacks and parchment trim.",
    defaultAspect: "a4",
    accentColor: "#b45309",
    defaultEffects: { paperWear: !0 }
  },
  specimen: {
    id: "specimen",
    name: "Anatomical Specimen Dossier",
    shortName: "Specimen Dossier",
    category: "fantasy",
    description: "Dark-parchment alchemical & anatomical field dossier with crosshatch grid, specimen ID, origin metadata, and hazard stamps.",
    defaultAspect: "a4",
    accentColor: "#d97706",
    variants: [
      { value: "field", label: "Dark Parchment" },
      { value: "blueprint", label: "Alchemical Blueprint" }
    ],
    defaultEffects: { anatomicalGrid: !0, paperWear: !0 }
  },
  wanted: {
    id: "wanted",
    name: "Wanted Poster",
    shortName: "Wanted Poster",
    category: "fantasy",
    description: "Heavy woodcut border, aged tavern paper, portrait slot, bold REWARD banner, and tear-off tab strip.",
    defaultAspect: "a4",
    accentColor: "#92400e",
    variants: [
      { value: "tavern", label: "Tavern Woodcut" },
      { value: "frontier", label: "Frontier Bounty" }
    ],
    defaultEffects: { paperWear: !0, subtleTilt: !0, tiltAngle: -1 }
  },
  blueprint: {
    id: "blueprint",
    name: "Alchemical Blueprint",
    shortName: "Blueprint",
    category: "fantasy",
    description: "Prussian-blue cyanotype drafting sheet with crisp white lines, compass arcs, callout pins, and title block.",
    defaultAspect: "wide",
    accentColor: "#0284c7",
    variants: [
      { value: "cyanotype", label: "Prussian Cyanotype" },
      { value: "vellum", label: "Ink on Vellum" }
    ],
    defaultEffects: { anatomicalGrid: !0 }
  },
  bestiary: {
    id: "bestiary",
    name: "Bestiary / Field Guide",
    shortName: "Bestiary",
    category: "fantasy",
    description: "Warm ivory parchment split into a framed sketch box and taxonomy metadata with pressed-ink borders.",
    defaultAspect: "a4",
    accentColor: "#65a30d",
    variants: [
      { value: "ivory", label: "Ivory Compendium" },
      { value: "botanical", label: "Moss Field Folio" }
    ],
    defaultEffects: { paperWear: !0 }
  },
  tablet: {
    id: "tablet",
    name: "Stone Tablet Inscription",
    shortName: "Stone Tablet",
    category: "fantasy",
    description: "Weathered granite slab with carved/debossed serif lettering, hairline cracks, and moss corner vignettes.",
    defaultAspect: "a4",
    accentColor: "#71717a",
    variants: [
      { value: "granite", label: "Weathered Granite" },
      { value: "obsidian", label: "Basalt Monolith" }
    ],
    defaultEffects: { paperWear: !0 }
  },
  pamphlet: {
    id: "pamphlet",
    name: "Cultist Pamphlet",
    shortName: "Cult Pamphlet",
    category: "fantasy",
    description: "Coarse woodcut tract with misaligned red/black offset ink, propaganda headlines, and occult sigil watermark.",
    defaultAspect: "a4",
    accentColor: "#b91c1c",
    variants: [
      { value: "crimson", label: "Crimson Offset" },
      { value: "soot", label: "Soot & Ash" }
    ],
    defaultEffects: { paperWear: !0, inkStains: !0 }
  },
  ledger: {
    id: "ledger",
    name: "Auction / Market Ledger",
    shortName: "Ledger",
    category: "fantasy",
    description: "Ruled horizontal accounting paper with red margin rules, handwritten lot columns, and subtle ink blot footer.",
    defaultAspect: "a4",
    accentColor: "#ca8a04",
    variants: [
      { value: "cream", label: "Cream Account Book" },
      { value: "greenbar", label: "Mint Clerk Folio" }
    ],
    defaultEffects: { paperWear: !0, inkStains: !0 }
  },
  // === SCI-FI & CYBERPUNK (12 canonical + legacy 'crt' alias) ===
  "cyber-crt": dp,
  crt: dp,
  "rusted-boiler": {
    id: "rusted-boiler",
    name: "Rusted Boiler / Metal",
    shortName: "Rusted Metal",
    category: "scifi",
    description: "Weathered industrial bulkhead steel with oxidized rust and hazard amber.",
    defaultAspect: "wide",
    accentColor: "#c25934",
    defaultEffects: { paperWear: !0 }
  },
  phone: {
    id: "phone",
    name: "Smartphone Screen",
    shortName: "Smartphone",
    category: "scifi",
    description: "Mobile OS chrome with centered Dynamic Island, status bar, contact header, and SMS/Agent chat bubbles.",
    defaultAspect: "mobile",
    accentColor: "#3b82f6",
    variants: [
      { value: "dark", label: "Dark OS" },
      { value: "cyberpunk", label: "Cyberpunk Agent" },
      { value: "light", label: "Light OS" }
    ],
    defaultEffects: {}
  },
  laptop: {
    id: "laptop",
    name: "Laptop / Desktop OS",
    shortName: "Desktop OS",
    category: "scifi",
    description: "Window chrome with title bar, tabs, file path breadcrumb, and sleek corp or hacker UI.",
    defaultAspect: "wide",
    accentColor: "#6366f1",
    variants: [
      { value: "corp", label: "Corporate Sleek" },
      { value: "hacker", label: "Netrunner Deck" }
    ],
    defaultEffects: {}
  },
  netlog: {
    id: "netlog",
    name: "Netrunner Breach Log",
    shortName: "Breach Log",
    category: "scifi",
    description: "Obsidian cyber-telemetry with neon crimson/cyan borders, node-floor bar, ICE alerts, and hex dumps.",
    defaultAspect: "wide",
    accentColor: "#f43f5e",
    variants: [
      { value: "crimson", label: "Corp Crimson" },
      { value: "cyan", label: "Watchdog Cyan" }
    ],
    defaultEffects: { scanlines: !0, glitchPulse: !0 }
  },
  memo: {
    id: "memo",
    name: "Corporate Email / Memo",
    shortName: "Corp Memo",
    category: "scifi",
    description: "Cold mega-corp internal memo with FROM/TO/CC/SUBJECT block, diagonal CONFIDENTIAL watermark, and legal footer.",
    defaultAspect: "a4",
    accentColor: "#64748b",
    variants: [
      { value: "sterile", label: "Sterile White" },
      { value: "classified", label: "Dark Executive" }
    ],
    defaultEffects: { watermark: !0 }
  },
  medical: {
    id: "medical",
    name: "Emergency Med-Scan",
    shortName: "Med-Scan",
    category: "scifi",
    description: "Clinical white-and-crimson or dark-slate biotelemetry sheet with barcode accent, vitals bar, and Evac Priority badge.",
    defaultAspect: "a4",
    accentColor: "#dc2626",
    variants: [
      { value: "clinical", label: "Clinical White-Crimson" },
      { value: "slate", label: "Dark Slate Tactical" }
    ],
    defaultEffects: {}
  },
  holoboard: {
    id: "holoboard",
    name: "Holoboard / Street Kiosk",
    shortName: "Holoboard",
    category: "scifi",
    description: "High-saturation Night City ad with carbon backdrop, diagonal hazard stripes, neon brackets, and skewed badges.",
    defaultAspect: "a4",
    accentColor: "#ec4899",
    variants: [
      { value: "neon", label: "Night City Neon" },
      { value: "hazard", label: "Industrial Yellow" }
    ],
    defaultEffects: { scanlines: !0, glitchPulse: !0 }
  },
  cctv: {
    id: "cctv",
    name: "Bodycam / CCTV Transcript",
    shortName: "CCTV Feed",
    category: "scifi",
    description: "Dark charcoal surveillance frame with corner CAM ID, blinking REC dot, timecode, and motion-alert transcript.",
    defaultAspect: "wide",
    accentColor: "#ef4444",
    variants: [
      { value: "ncpd", label: "NCPD Bodycam" },
      { value: "nightvision", label: "IR Night Vision" }
    ],
    defaultEffects: { scanlines: !0 }
  },
  datashard: {
    id: "datashard",
    name: "Corrupted Data Shard",
    shortName: "Data Shard",
    category: "scifi",
    description: "Monochrome-and-amber hex UI with locked-sector progress bars, [DECRYPTING...] headers, and scrambled rows.",
    defaultAspect: "wide",
    accentColor: "#f59e0b",
    variants: [
      { value: "amber", label: "Amber Decryption" },
      { value: "corrupt", label: "Crimson Sector Fault" }
    ],
    defaultEffects: { scanlines: !0 }
  },
  contract: {
    id: "contract",
    name: "Fixer Contract / Gig",
    shortName: "Fixer Gig",
    category: "scifi",
    description: "Brutalist dark-mode gig dossier with high-contrast PAY/THREAT/LOCATION pills and ACCEPT / DECLINE footer.",
    defaultAspect: "a4",
    accentColor: "#eab308",
    variants: [
      { value: "yellow", label: "Cyber Yellow" },
      { value: "crimson", label: "Red Chrome" }
    ],
    defaultEffects: {}
  },
  pass: {
    id: "pass",
    name: "Boarding Pass / Lease",
    shortName: "Transit Pass",
    category: "scifi",
    description: "Perforated ticket layout with notched CSS side cutouts, bold gate/sector/unit codes, and vertical barcode strip.",
    defaultAspect: "card",
    accentColor: "#14b8a6",
    variants: [
      { value: "orbital", label: "Orbital Air Pass" },
      { value: "megablock", label: "Megablock Lease" }
    ],
    defaultEffects: {}
  },
  // === UNIVERSAL & ANALOG (7) ===
  receipt: {
    id: "receipt",
    name: "Digital Receipt / Invoice",
    shortName: "Receipt",
    category: "universal",
    description: "Narrow crinkled thermal paper, monospace itemized currency table, barcode footer, and rubber stamp.",
    defaultAspect: "receipt",
    accentColor: "#10b981",
    variants: [
      { value: "thermal", label: "Thermal Paper" },
      { value: "carbon", label: "Black-Market Carbon" }
    ],
    defaultEffects: { thermalCrinkle: !0 }
  },
  newspaper: {
    id: "newspaper",
    name: "Vintage Newspaper",
    shortName: "Newspaper",
    category: "universal",
    description: "Multi-column broadsheet layout, heavy masthead, dated issue bar, and fine newsprint grain.",
    defaultAspect: "a4",
    accentColor: "#78716c",
    variants: [
      { value: "broadsheet", label: "1920s Broadsheet" },
      { value: "tabloid", label: "Noir Tabloid" }
    ],
    defaultEffects: { paperWear: !0 }
  },
  polaroid: {
    id: "polaroid",
    name: "Polaroid / Instant Photo",
    shortName: "Polaroid",
    category: "universal",
    description: "Thick white aged frame, optional corner masking tape, configurable tilt, and handwritten caption.",
    defaultAspect: "square",
    accentColor: "#eab308",
    variants: [
      { value: "classic", label: "Classic White" },
      { value: "aged", label: "Yellowed Archive" },
      { value: "noir", label: "Matte Black Frame" }
    ],
    defaultEffects: { paperWear: !0, subtleTilt: !0, tiltAngle: -2.5 }
  },
  postcard: {
    id: "postcard",
    name: "Vintage Postcard",
    shortName: "Postcard",
    category: "universal",
    description: "Split-layout vintage card with handwritten message left, vertical divider, postage stamp, postmark, and address lines right.",
    defaultAspect: "card",
    accentColor: "#f97316",
    variants: [
      { value: "linen", label: "Warm Linen" },
      { value: "airmail", label: "Airmail Border" }
    ],
    defaultEffects: { paperWear: !0, subtleTilt: !0, tiltAngle: -1 }
  },
  evidence: {
    id: "evidence",
    name: "Evidence Tag / Case File",
    shortName: "Evidence File",
    category: "universal",
    description: "Heavy buff manila folder tab, red rubber-stamp EVIDENCE # header, reinforced punch-hole, and typed index-card fields.",
    defaultAspect: "a4",
    accentColor: "#d97706",
    variants: [
      { value: "manila", label: "Buff Manila" },
      { value: "archive", label: "Cold Case Grey" }
    ],
    defaultEffects: { paperWear: !0 }
  },
  "espionage-microfiche": {
    id: "espionage-microfiche",
    name: "Espionage Microfiche",
    shortName: "Microfiche",
    category: "universal",
    description: "Cold-war negative film reader in steel-blue slate and crisp silver ink.",
    defaultAspect: "wide",
    accentColor: "#cbd5e1",
    defaultEffects: { scanlines: !0 }
  },
  telegram: {
    id: "telegram",
    name: "Telegram / Dispatch",
    shortName: "Telegram",
    category: "universal",
    description: "Tan telegraph slip with glued-paper tape dividers, all-caps typewriter text separated by STOP, and retro masthead.",
    defaultAspect: "card",
    accentColor: "#a16207",
    variants: [
      { value: "western", label: "Western Wire" },
      { value: "cable", label: "Transatlantic Cable" }
    ],
    defaultEffects: { paperWear: !0 }
  }
}, yc = Object.entries(xa).filter(([l]) => l !== "crt").map(([, l]) => l);
function cp(l) {
  return yc.filter((o) => o.category === l);
}
const Xb = {
  parchment: ["scroll", "letter", "wax", "seal", "fantasy", "medieval", "missive", "vellum", "cipher"],
  "brass-alchemy": ["brass", "gold", "alchemy", "steampunk", "dark", "obsidian", "alchemical"],
  "arcane-stone": ["arcane", "magic", "rune", "violet", "stone", "slate", "celestial"],
  "obsidian-vault": ["obsidian", "gothic", "vampire", "crimson", "occult", "vault"],
  "tavern-wood": ["tavern", "wood", "inn", "quest", "guild", "board", "timber"],
  specimen: ["dossier", "anatomy", "anatomical", "alchemical", "specimen", "occult", "curse", "field", "containment"],
  wanted: ["poster", "bounty", "reward", "tavern", "outlaw", "woodcut", "tear-off", "fantasy"],
  blueprint: ["alchemical", "diagram", "cyanotype", "schematic", "artificer", "technical", "drafting"],
  bestiary: ["monster", "creature", "field guide", "taxonomy", "ecology", "compendium", "fantasy"],
  tablet: ["stone", "gravestone", "epitaph", "carved", "granite", "ruin", "crypt", "inscription"],
  pamphlet: ["cult", "cultist", "tract", "propaganda", "occult", "sigil", "heretic", "flyer"],
  ledger: ["auction", "market", "accounting", "lot", "bid", "merchant", "black-market", "gold"],
  "cyber-crt": ["crt", "terminal", "phosphor", "green", "amber", "retro", "computer", "console", "netrunner", "cyber", "sci-fi"],
  crt: ["crt", "terminal", "phosphor", "green", "amber", "retro", "computer", "console", "netrunner", "cyber", "sci-fi"],
  "rusted-boiler": ["rusted", "boiler", "metal", "weathered", "industrial", "dieselpunk", "steel", "bulkhead"],
  phone: ["smartphone", "mobile", "sms", "text", "chat", "agent", "burner", "cyberpunk"],
  laptop: ["desktop", "os", "window", "code", "hacker", "workstation", "netrunner", "files"],
  netlog: ["cyberpunk", "breach", "ice", "black ice", "hex", "packet", "netrunner", "telemetry"],
  memo: ["corporate", "email", "confidential", "classified", "redacted", "eyes only", "corp"],
  medical: ["emergency", "med-scan", "scan", "vitals", "cyberware", "evac", "hospital", "biotelemetry", "sci-fi"],
  holoboard: ["cyberpunk", "poster", "kiosk", "ad", "neon", "hazard", "street", "night city"],
  cctv: ["bodycam", "camera", "security", "transcript", "surveillance", "ncpd", "rec", "footage"],
  datashard: ["shard", "corrupted", "encrypted", "decrypt", "hex", "cyberpunk", "chip", "locked"],
  contract: ["fixer", "gig", "bounty", "dossier", "cyberpunk", "eddies", "mission", "job"],
  pass: ["boarding", "ticket", "megablock", "lease", "transit", "gate", "barcode", "orbital"],
  receipt: ["invoice", "thermal", "black-market", "eddies", "shop", "store", "paid", "barcode"],
  newspaper: ["broadsheet", "tabloid", "press", "article", "headline", "noir", "gazette", "vintage"],
  polaroid: ["photo", "instant", "picture", "evidence", "tape", "camera", "snapshot"],
  postcard: ["mail", "stamp", "postmark", "vintage", "letter", "card", "greetings", "analog"],
  evidence: ["manila", "folder", "case", "file", "police", "detective", "forensics", "tag", "noir", "archival", "dossier"],
  "espionage-microfiche": ["espionage", "microfiche", "spy", "noir", "film", "classified", "cold-war"],
  telegram: ["wire", "dispatch", "stop", "western", "telegraph", "cable", "urgent", "vintage"]
};
function up(l, o) {
  var H;
  const u = o.trim().toLowerCase();
  if (!u) return !0;
  const h = ((H = Es.find((V) => V.id === l.category)) == null ? void 0 : H.label.toLowerCase()) ?? "", f = (Xb[l.id] ?? []).join(" "), j = `${l.id} ${l.name} ${l.shortName} ${l.category} ${h} ${l.description} ${f}`.toLowerCase();
  return u.split(/\s+/).every((V) => j.includes(V));
}
function Ac(l) {
  return {
    scanlines: !1,
    paperWear: !1,
    crtFlicker: !1,
    glitchPulse: !1,
    anatomicalGrid: !1,
    thermalCrinkle: !1,
    subtleTilt: !1,
    tiltAngle: -1.5,
    inkStains: !1,
    watermark: !1,
    ...l
  };
}
function Ie(l) {
  return {
    title: "Untitled Handout",
    subtitle: "",
    date: "14th of Eleint",
    author: "",
    footer: "",
    variant: "aged",
    waxSealText: "SEAL",
    showWaxSeal: !0,
    masthead: "THE DAILY CHRONICLE",
    issueLine: "VOL. XLII — NO. 108  •  PRICE TWO COPPERS",
    multiColumn: !0,
    carrierTime: "23:47",
    batteryLevel: "64%",
    signalStrength: "5G NC-NET",
    contactName: "Fixer // Wakako",
    contactStatus: "Encrypted Signal",
    windowTitle: "ARCHIVE_VIEWER.EXE",
    tabs: "dossier.txt, sector_04.log, creds.enc",
    breadcrumb: "C:/CORP/ARASAKA/NIGHT_CITY/RESTRICTED",
    nodeBreadcrumb: "ROOT > LOBBY [F1] > SECURITY [F2] > VAULT [F3]",
    iceAlertLabel: "BLACK ICE DETECTED",
    netSessionId: "NET-0x9F4A-RED",
    specimenId: "SPEC-042",
    specimenOrigin: "Ashen Catacombs // Sub-Vault IV",
    specimenStatus: "Containment",
    dossierClassification: "ANATOMICAL SPECIMEN — CLASS IV",
    sealCode: "ARCHIVE-IV",
    bountyHeader: "WANTED",
    rewardAmount: "500 GOLD PIECES",
    jurisdiction: "BY ORDER OF THE MAGISTRATE",
    memoFrom: "VP Operations, Continental Brands",
    memoTo: "Regional Security Directors",
    memoCc: "Internal Compliance; Legal",
    memoSubject: "Project Chimera Containment Protocol",
    clearanceLevel: "EYES ONLY // LEVEL 4",
    watermarkText: "CONFIDENTIAL",
    patientId: "TT-NC-88412-P",
    coveragePlan: "PLATINUM COVERAGE",
    evacPriority: "PRIORITY 1 — IMMEDIATE AV-4",
    vendorName: "KABUKI NIGHT MARKET // STALL 19",
    vendorAddress: "WATSON DISTRICT, NIGHT CITY",
    currencySymbol: "eb",
    taxRate: 8,
    stampText: "PAID // NO REFUNDS",
    showStamp: !0,
    showCornerTape: !0,
    photoDate: "OCT 2045",
    // New Fantasy metadata defaults
    blueprintDrawingNo: "DWG-ALC-0412",
    blueprintScale: "SCALE 1:4 // REV C",
    bestiaryPageNo: "FOLIO CXIV",
    bestiaryClassification: "MONSTROSITY // APEX PREDATOR",
    tabletEra: "THIRD AGE OF ASH",
    pamphletIssue: "TRACT VII — CIRCULATE IN SECRET",
    pamphletSigilText: "THE HOLLOW CROWN AWAKENS",
    ledgerHouse: "BLACKVEIL AUCTION HOUSE",
    ledgerAuctionDate: "MIDNIGHT LOT — 22ND HARVEST",
    // New Sci-Fi metadata defaults
    holoSponsor: "KANG TAO // NIGHT CITY",
    holoBadge: "24/7 STREET DROP",
    cctvCamId: "CAM-09 // WATSON-ALLEY",
    cctvLocation: "SECTOR 4 — NORTH LOADING DOCK",
    cctvTimecode: "2045-11-04 02:18:44:12",
    shardId: "SHARD-0x88F1 // CORRUPT",
    shardEncryption: "[DECRYPTING... 64% COMPLETE]",
    contractFixer: "FIXER: MR. HANDS",
    contractCode: "GIG // NC-409-B",
    passIssuer: "ORBITAL AIR // MEGABLOCK H-10",
    passClass: "PRIORITY TRANSIT",
    // New Universal metadata defaults
    postcardLocation: "GREETINGS FROM NIGHT CITY",
    evidenceCaseNo: "EVIDENCE #NC-45-0892",
    evidenceTabLabel: "CASE FILE 0892-B",
    telegramOffice: "WESTERN TELEGRAPH & CABLE CO.",
    telegramWireNo: "WIRE #449 // PRIORITY",
    ...l
  };
}
function k(l = "blk") {
  return `${l}_${Math.random().toString(36).slice(2, 9)}`;
}
const Fi = [
  // General
  { type: "heading", label: "Heading", shortLabel: "Heading", category: "general", description: "Section title or subheading" },
  { type: "paragraph", label: "Paragraph", shortLabel: "Paragraph", category: "general", description: "Body text with inline markup" },
  { type: "divider", label: "Divider", shortLabel: "Divider", category: "general", description: "Horizontal rule with optional label" },
  { type: "image", label: "Image Slot", shortLabel: "Image", category: "general", description: "Upload local image or set Foundry path" },
  { type: "gm_secret", label: "GM Secret Block", shortLabel: "GM Secret Block", category: "general", description: 'Foundry VTT GM-only <section class="secret"> block (hidden from players until revealed)' },
  // Parchment
  { type: "wax_signature", label: "Wax Seal & Signature", shortLabel: "Wax Seal", category: "parchment", description: "Signed name, title, and embossed wax seal" },
  { type: "margin_note", label: "Margin Annotation", shortLabel: "Margin Note", category: "parchment", description: "Handwritten scribe note or postscript" },
  // Anatomical Specimen Dossier
  { type: "graft_specimen_row", label: "Specimen Row", shortLabel: "Specimen Row", category: "specimen", description: "Label | Origin / Source | Property / Effect | Risk / Side Effect" },
  { type: "graft_surgical_note", label: "Field Note Callout", shortLabel: "Field Note", category: "specimen", description: "Bordered journal observation box" },
  { type: "graft_warning_stamp", label: "Hazard / Instability Stamp", shortLabel: "Hazard Stamp", category: "specimen", description: "Stenciled warning badge for side effects, curses, or volatility" },
  // Wanted Poster
  { type: "wanted_reward", label: "Reward Banner", shortLabel: "Reward Banner", category: "wanted", description: "Bold bounty payout banner" },
  { type: "wanted_suspect_row", label: "Suspect Alias / Last Seen", shortLabel: "Suspect Row", category: "wanted", description: "Alias, last known location, and charges" },
  { type: "wanted_tear_off", label: "Tear-Off Tab Strip", shortLabel: "Tear-Off Tabs", category: "wanted", description: "Perforated bottom contact tabs" },
  // New Fantasy Blocks
  { type: "blueprint_callout", label: "Blueprint Callout Pin Row", shortLabel: "Callout Pin", category: "blueprint", description: "Numbered pin, component, technical spec & notes" },
  { type: "bestiary_taxonomy", label: "Bestiary Taxonomy Grid", shortLabel: "Taxonomy Grid", category: "bestiary", description: "Habitat, Threat, Harvestable Components, Behavior" },
  { type: "tablet_epitaph_divider", label: "Carved Epitaph Divider", shortLabel: "Epitaph Rule", category: "tablet", description: "Chiseled stone separator with carved inscription" },
  { type: "pamphlet_sigil_banner", label: "Cultist Sigil Banner", shortLabel: "Sigil Banner", category: "pamphlet", description: "Bold woodcut proclamation with occult sigil mark" },
  { type: "ledger_row", label: "Ledger Accounting Row", shortLabel: "Ledger Row", category: "ledger", description: "Lot # | Item | Provenance | Starting Bid" },
  // CRT
  { type: "crt_command", label: "Command & Output", shortLabel: "CMD Output", category: "crt", description: "Terminal prompt, command, and response" },
  { type: "crt_status", label: "System Status Row", shortLabel: "Status Row", category: "crt", description: "Telemetry metric with OK/WARN/CRIT indicator" },
  // Phone
  { type: "chat_incoming", label: "Incoming Message", shortLabel: "Incoming", category: "phone", description: "Received SMS / Agent chat bubble" },
  { type: "chat_outgoing", label: "Outgoing Message", shortLabel: "Outgoing", category: "phone", description: "Sent SMS / Agent chat bubble" },
  { type: "chat_system", label: "System Alert / Time", shortLabel: "Time / Alert", category: "phone", description: "Centered timestamp or encryption notice" },
  // Laptop
  { type: "laptop_code", label: "File / Code Snippet", shortLabel: "Code File", category: "laptop", description: "Monospace file viewer with filename bar" },
  { type: "laptop_terminal", label: "Embedded Terminal", shortLabel: "Terminal", category: "laptop", description: "Console log output inside OS window" },
  { type: "laptop_toast", label: "OS Alert Toast", shortLabel: "Alert Toast", category: "laptop", description: "System notification banner" },
  // Netrunner Breach Log
  { type: "net_packet", label: "Packet Entry Row", shortLabel: "Packet Row", category: "netlog", description: "Timestamped node packet telemetry" },
  { type: "net_ice_banner", label: "ICE Warning Banner", shortLabel: "ICE Alert", category: "netlog", description: "Black ICE threat alert callout" },
  { type: "net_hex_line", label: "Corrupted Hex Line", shortLabel: "Hex Dump", category: "netlog", description: "Memory offset, hex bytes, and ASCII decode" },
  // Corporate Memo
  { type: "memo_meta_block", label: "Header Meta Block", shortLabel: "Memo Header", category: "memo", description: "FROM / TO / CC / SUBJECT / CLEARANCE" },
  { type: "memo_redacted_bar", label: "Redacted / Classified Bar", shortLabel: "Redacted Bar", category: "memo", description: "Censored compliance redaction strip" },
  { type: "memo_signature", label: "Signature & Legal Footer", shortLabel: "Legal Footer", category: "memo", description: "Executive sign-off & corporate disclaimer" },
  // Emergency Med-Scan
  { type: "trauma_vitals", label: "Patient Vitals Bar", shortLabel: "Vitals Bar", category: "medical", description: "HP, Pulse, and Cyberpsychosis Risk telemetry" },
  { type: "trauma_checklist_row", label: "Cyberware / Injury Row", shortLabel: "Checklist Row", category: "medical", description: "Diagnostic status for implant or wound" },
  { type: "trauma_evac_stamp", label: "Evac Priority Stamp", shortLabel: "Evac Stamp", category: "medical", description: "Dispatch priority & AV-4 ETA stamp" },
  // New Sci-Fi Blocks
  { type: "holo_hazard_banner", label: "Holoboard Hazard Banner", shortLabel: "Hazard Banner", category: "holoboard", description: "High-contrast skewed neon hazard banner" },
  { type: "cctv_dialogue_row", label: "CCTV Timecode Dialogue Row", shortLabel: "Timecode Row", category: "cctv", description: "Timestamped bodycam speech or motion alert" },
  { type: "shard_decrypt_bar", label: "Decryption Progress Bar", shortLabel: "Decrypt Bar", category: "datashard", description: "Locked-sector progress bar & corrupted snippet" },
  { type: "contract_status_pills", label: "Fixer Status Pill Grid", shortLabel: "Status Pills", category: "contract", description: "PAY | THREAT | LOCATION | TARGET pills" },
  { type: "pass_gate_header", label: "Pass Gate / Unit Code Block", shortLabel: "Gate / Unit", category: "pass", description: "Bold gate, sector/unit, holder & clearance stamp" },
  // Universal: Newspaper, Receipt, Polaroid
  { type: "news_lead", label: "Lead Story & Byline", shortLabel: "Lead Story", category: "newspaper", description: "Headline, reporter byline, dateline, and copy" },
  { type: "pull_quote", label: "Pull Quote", shortLabel: "Pull Quote", category: "newspaper", description: "Highlighted editorial quote box" },
  { type: "classified_box", label: "Classified Ad Box", shortLabel: "Classified", category: "newspaper", description: "Framed personal or notice ad" },
  { type: "receipt_item", label: "Itemized Line Item", shortLabel: "Line Item", category: "receipt", description: "Item Name | Qty | Unit Price" },
  { type: "receipt_totals", label: "Subtotal / Tax / Total", shortLabel: "Totals Block", category: "receipt", description: "Auto-calculated or manual invoice totals" },
  { type: "receipt_barcode", label: "Barcode & Rubber Stamp", shortLabel: "Barcode/Stamp", category: "receipt", description: "Transaction barcode & PAID/NO REFUNDS stamp" },
  { type: "polaroid_photo", label: "Photo Frame Slot", shortLabel: "Photo Slot", category: "polaroid", description: "Square instant photo with vintage/sepia filter" },
  { type: "polaroid_tape", label: "Corner Tape Accent", shortLabel: "Tape Strip", category: "polaroid", description: "Masking tape label overlay" },
  { type: "polaroid_caption", label: "Handwritten Caption", shortLabel: "Caption", category: "polaroid", description: "Handwritten note & date stamp" },
  // New Universal Blocks
  { type: "postcard_address_col", label: "Postcard Stamp & Address Column", shortLabel: "Stamp & Address", category: "postcard", description: "Postage stamp, wavy postmark, and lined address" },
  { type: "evidence_stamp_header", label: "Evidence Stamp & Punch-Hole Header", shortLabel: "Evidence Header", category: "evidence", description: "Red rubber stamp, reinforced hole, and chain of custody" },
  { type: "telegram_stop_line", label: "Telegram STOP Dispatch Line", shortLabel: "STOP Line", category: "telegram", description: "Glued-tape uppercase wire message ending in STOP" }
];
function Kb(l) {
  const o = l === "cyber-crt" ? "crt" : l;
  return {
    themeBlocks: Fi.filter((u) => u.category === o),
    generalBlocks: Fi.filter((u) => u.category === "general")
  };
}
function Fb(l) {
  const o = k();
  switch (l) {
    case "heading":
      return { id: o, type: l, level: 2, text: "Section Heading" };
    case "paragraph":
      return { id: o, type: l, text: "Write your in-world handout text here. Supports **bold**, *italic*, `code`, ==highlight==, and ||redacted||." };
    case "divider":
      return { id: o, type: l, label: "", style: "solid" };
    case "image":
      return { id: o, type: l, dataUrl: "", foundryPath: "", caption: "Figure 1 — Exhibit", filter: "none", height: 220 };
    case "gm_secret":
      return {
        id: o,
        type: l,
        title: "GM Notes",
        text: "Hidden GM-only information. Players will not see this section in Foundry VTT until you click Reveal. Try inserting an @UUID[Compendium.pack.type.id]{NPC} or [[/check ability=dex dc=15]]."
      };
    case "wax_signature":
      return { id: o, type: l, signerName: "Arch-Magister Valen", signerTitle: "Keeper of the Ossuary", sealMonogram: "V" };
    case "margin_note":
      return { id: o, type: l, label: "Scribe Note", text: "The ink was still wet when the courier collapsed at the gate." };
    case "news_lead":
      return {
        id: o,
        type: l,
        headline: "MYSTERIOUS TREMORS SHAKE HARBOR DISTRICT",
        byline: "By Clara Vance, Staff Correspondent",
        dateline: "DOCKWARD —",
        body: "Witnesses report an eerie violet glow beneath the pilings shortly before midnight, prompting the City Watch to seal Pier Four."
      };
    case "pull_quote":
      return { id: o, type: l, quote: "We heard iron chains dragging under the cobblestones—and something breathing back.", attribution: "Dockmaster H. Greaves" };
    case "classified_box":
      return { id: o, type: l, heading: "DISCREET COURIERS WANTED", body: "Night work. No questions asked. Must bring own lantern and steady nerves.", contact: "Inquire at the Rusty Anchor after 10 PM." };
    case "crt_command":
      return { id: o, type: l, prompt: "SYS://ARCHIVE>", command: "QUERY --SECTOR=09 --DECRYPT", output: `ACCESS GRANTED // 3 RECORDS FOUND
INTEGRITY: 94.2% [PARTIAL CORRUPTION]` };
    case "crt_status":
      return { id: o, type: l, label: "LIFE SUPPORT O2", value: "82% [DECLINING]", state: "warn" };
    case "chat_incoming":
      return { id: o, type: l, sender: "Unknown Number", text: "Do NOT meet him at the Afterlife. NCPD swept the back booths ten minutes ago.", time: "23:41" };
    case "chat_outgoing":
      return { id: o, type: l, text: "Copy. Moving to the backup drop in Kabuki. Keep the channel open.", time: "23:42", status: "Read" };
    case "chat_system":
      return { id: o, type: l, text: "TODAY 23:40 — END-TO-END BURNER ENCRYPTION ACTIVE" };
    case "laptop_code":
      return {
        id: o,
        type: l,
        filename: "override_daemon.sh",
        code: `#!/bin/sh
export NODE_TARGET="10.45.88.12"
./breach --bypass-ice --silent && echo "DOOR_04 UNLOCKED"`
      };
    case "laptop_terminal":
      return { id: o, type: l, cwd: "~/ops/night_city", output: `[OK] Handshake complete
[WARN] Trace counter active: 42s remaining` };
    case "laptop_toast":
      return { id: o, type: l, severity: "warning", title: "Security Daemon Notice", message: "Unauthorized biometric login detected at Sublevel 3." };
    case "net_packet":
      return { id: o, type: l, timestamp: "02:14:09.441", node: "FLOOR-02 // SEC-GATE", direction: "IN", payload: "AUTH_SPOOF_ACK [SIG: 0x8F2A] -> CLOAK_ACTIVE" };
    case "net_ice_banner":
      return { id: o, type: l, iceName: "HELLHOUND v4.2", threatLevel: "LETHAL", details: "Active counter-intrusion daemon locking onto deck neural bridge. Jack out immediately." };
    case "net_hex_line":
      return { id: o, type: l, offset: "0x004F10", hex: "4E 43 2D 52 45 44 00 FF 9A 7C 21", ascii: "NC-RED..|!" };
    case "graft_specimen_row":
      return {
        id: o,
        type: l,
        slot: "Specimen Sample A",
        donor: "Shadowfen Basin",
        spell: "Phantasmal Shimmer (1/Short Rest)",
        risk: "Mild vertigo; faint silver luminescence in darkness",
        severity: "moderate"
      };
    case "graft_surgical_note":
      return {
        id: o,
        type: l,
        heading: "Field Observation — Day 4",
        text: "Sample stabilized after applying **silver-salt tincture**. Containment glass hums softly whenever arcane energy is channeled nearby."
      };
    case "graft_warning_stamp":
      return { id: o, type: l, title: "INSTABILITY HAZARD", code: "CLASS-IV VOLATILE", note: "Keep sealed in lead-lined casing; prolonged exposure induces anomalous resonance." };
    case "wanted_reward":
      return { id: o, type: l, label: "DEAD OR ALIVE", amount: "750 GOLD PIECES", condition: "Payable upon verification at the Citadel Garrison" };
    case "wanted_suspect_row":
      return { id: o, type: l, alias: '"Ashen Jack" Veyra', lastSeen: "Lower Ward Sluice-Gates", charges: "Smuggling contraband relics, vault-breaking, arson" };
    case "wanted_tear_off":
      return { id: o, type: l, tabText: "WARDEN POST #4 — 750 GP", count: 5 };
    case "memo_meta_block":
      return {
        id: o,
        type: l,
        from: "Director M. Vance (Special Projects)",
        to: "All Sublevel-7 Leads",
        cc: "Corporate Legal; Asset Recovery",
        subject: "Immediate Termination of Subject 19 Trial",
        clearance: "EYES ONLY // LEVEL 5"
      };
    case "memo_redacted_bar":
      return { id: o, type: l, prefix: "ASSET LOCATION:", redactedText: "SECTOR 14 COLD STORAGE VAULT B", classification: "REDACTED PER SEC-9" };
    case "memo_signature":
      return {
        id: o,
        type: l,
        name: "Marcus Vance",
        role: "VP of Strategic Containment",
        disclaimer: "CONFIDENTIALITY NOTICE: Unauthorized reproduction or neural-link capture of this memorandum is punishable under Corporate Charter §44-B."
      };
    case "trauma_vitals":
      return { id: o, type: l, hp: "14 / 45 HP", pulse: "142 BPM (TACHYCARDIA)", cyberpsychosisRisk: "78% — HIGH", status: "CRITICAL" };
    case "trauma_checklist_row":
      return { id: o, type: l, category: "NEURALWARE", item: "Sandevistan Reflex Booster (Mk. III)", condition: "DAMAGED" };
    case "trauma_evac_stamp":
      return { id: o, type: l, priority: "PRIORITY 1 — ARMED EVAC", eta: "03:12 MIN", dispatchCode: "TT-AV4-WATSON-09" };
    case "receipt_item":
      return { id: o, type: l, name: "Militech Crusher Ammo (x10)", qty: 2, unitPrice: 100 };
    case "receipt_totals":
      return { id: o, type: l, autoCalculate: !0, taxLabel: "FIXER CUT", manualSubtotal: "200", manualTax: "16", manualTotal: "216" };
    case "receipt_barcode":
      return { id: o, type: l, transactionId: "TXN-NC-4509-8821", stampText: "PAID // NO REFUNDS", showStamp: !0 };
    case "polaroid_photo":
      return { id: o, type: l, dataUrl: "", foundryPath: "", alt: "Evidence photo", filter: "vintage" };
    case "polaroid_tape":
      return { id: o, type: l, label: "EXHIBIT A-04", position: "top-center" };
    case "polaroid_caption":
      return { id: o, type: l, caption: "Warehouse 9 — right before the lights went out.", dateStamp: "19 NOV 2045" };
    // New Fantasy blocks
    case "blueprint_callout":
      return {
        id: o,
        type: l,
        pinNumber: "01",
        component: "Quicksilver Suture Manifold",
        spec: "14mm Brass Conduit • 3.2 bar",
        notes: "Anchor directly into radial marrow canal before channeling arcane spark."
      };
    case "bestiary_taxonomy":
      return {
        id: o,
        type: l,
        habitat: "Sunken Ossuaries & Flooded Sewers",
        threat: "CR 6 — High Ambush Lethality",
        components: "Refractive Tendon (250 gp), Pale Marrow Vial",
        behavior: "Hunts in pitch dark by mimicking lantern-bearer footsteps."
      };
    case "tablet_epitaph_divider":
      return { id: o, type: l, inscription: "HIC JACET CUSTOS CINERIS", ornament: "✦ ❖ ✦" };
    case "pamphlet_sigil_banner":
      return {
        id: o,
        type: l,
        sigil: "✴",
        proclamation: "CAST OFF THE GILDED CHAINS",
        subtext: "Gather beneath the Bell-Tower when the Third Moon bleeds"
      };
    case "ledger_row":
      return {
        id: o,
        type: l,
        lotNumber: "LOT #014",
        item: "Preserved Basilisk Ocular Lens",
        provenance: "Estate of Lord Vane (Confiscated)",
        bid: "420 gp"
      };
    // New Sci-Fi blocks
    case "holo_hazard_banner":
      return {
        id: o,
        type: l,
        tag: "LIMITED STREET DROP",
        headline: "CHROME YOUR NERVES // 0% DOWN",
        subline: "KANG TAO REFLEX SUITE — INSTALLED IN 18 MINUTES AT KABUKI KIOSK 7"
      };
    case "cctv_dialogue_row":
      return {
        id: o,
        type: l,
        timecode: "02:18:47:09",
        speaker: "SUBJECT_01",
        kind: "SPEECH",
        text: "Kill the floodlights—med-evac AV is circling two blocks north."
      };
    case "shard_decrypt_bar":
      return {
        id: o,
        type: l,
        sectorLabel: "SECTOR 0x04 // BIOMETRIC PAYLOAD",
        percent: 64,
        status: "DECRYPTING",
        snippet: "0x4F 0x9A :: ...transfer authorized by ||DIRECTOR TANAKA|| -> vault_key..."
      };
    case "contract_status_pills":
      return {
        id: o,
        type: l,
        pay: "4,500 eb",
        threat: "HIGH // ARASAKA SEC",
        location: "WATSON — DOCK 14",
        target: "Retrieve Prototype Biomonitor Shard"
      };
    case "pass_gate_header":
      return {
        id: o,
        type: l,
        gateCode: "GATE 04B",
        sectorUnit: "MEGABLOCK H10 // UNIT 42-C",
        holderName: "V. MERCER (TEMP CLEARANCE)",
        clearance: "VERIFIED // LEVEL 2"
      };
    // New Universal blocks
    case "postcard_address_col":
      return {
        id: o,
        type: l,
        stampText: "50¢ AIR",
        postmarkCity: "NIGHT CITY",
        postmarkDate: "OCT 19 2045",
        recipientName: "S. Kowalski",
        addressLine1: "Megablock H-08, Apt 114",
        addressLine2: "Japantown, Westbrook",
        addressLine3: "NC 90045"
      };
    case "evidence_stamp_header":
      return {
        id: o,
        type: l,
        evidenceNo: "EVIDENCE #NC-45-0892",
        caseTitle: "HOMICIDE // PIER 4 WAREHOUSE",
        collectedBy: "Det. R. Ward (Badge #4419)",
        chainStatus: "SEALED — LAB PENDING"
      };
    case "telegram_stop_line":
      return {
        id: o,
        type: l,
        segment: "ARRIVING MIDNIGHT TRAIN WITH STRONG BOX",
        includeStop: !0
      };
  }
}
const Zb = [
  "Organic Tissue",
  "Arcane Relic",
  "Alchemical Extract",
  "Crystalline Core",
  "Cursed Artifact",
  "Botanical Sample"
], Jb = [
  "Shadowfen Basin",
  "Ashen Catacombs",
  "Sunken Observatory",
  "Deep Underdark",
  "Astral Rift",
  "Abyssal Vault"
];
function Pb(l, o) {
  switch (l.type) {
    case "heading":
      return {
        title: "Quick Edit Heading",
        fields: [{ key: "text", label: "Heading Text", value: l.text, kind: "text", span2: !0, onChange: (u) => o({ ...l, text: u }) }]
      };
    case "paragraph":
      return {
        title: "Quick Edit Paragraph",
        fields: [{ key: "text", label: "Paragraph Text", value: l.text, kind: "rich", span2: !0, onChange: (u) => o({ ...l, text: u }) }]
      };
    case "divider":
      return {
        title: "Quick Edit Divider",
        fields: [{ key: "label", label: "Center Label", value: l.label, kind: "text", span2: !0, onChange: (u) => o({ ...l, label: u }) }]
      };
    case "image":
      return {
        title: "Quick Edit Image Slot",
        fields: [
          { key: "caption", label: "Caption", value: l.caption, kind: "text", onChange: (u) => o({ ...l, caption: u }) },
          { key: "foundryPath", label: "Foundry VTT Path / URL", value: l.foundryPath, kind: "text", onChange: (u) => o({ ...l, foundryPath: u }) }
        ]
      };
    case "gm_secret":
      return {
        title: "Quick Edit GM Secret Block",
        fields: [
          { key: "title", label: "Secret Heading (Optional)", value: l.title, kind: "text", span2: !0, onChange: (u) => o({ ...l, title: u }) },
          { key: "text", label: "GM Secret Text", value: l.text, kind: "rich", span2: !0, onChange: (u) => o({ ...l, text: u }) }
        ]
      };
    case "wax_signature":
      return {
        title: "Quick Edit Wax Seal & Signature",
        fields: [
          { key: "signerName", label: "Signer Name", value: l.signerName, kind: "text", onChange: (u) => o({ ...l, signerName: u }) },
          { key: "sealMonogram", label: "Seal Monogram", value: l.sealMonogram, kind: "text", onChange: (u) => o({ ...l, sealMonogram: u }) },
          { key: "signerTitle", label: "Title / Office", value: l.signerTitle, kind: "text", span2: !0, onChange: (u) => o({ ...l, signerTitle: u }) }
        ]
      };
    case "margin_note":
      return {
        title: "Quick Edit Margin Note",
        fields: [
          { key: "label", label: "Label", value: l.label, kind: "text", span2: !0, onChange: (u) => o({ ...l, label: u }) },
          { key: "text", label: "Note Text", value: l.text, kind: "rich", span2: !0, onChange: (u) => o({ ...l, text: u }) }
        ]
      };
    case "news_lead":
      return {
        title: "Quick Edit Lead Story",
        fields: [
          { key: "headline", label: "Headline", value: l.headline, kind: "text", span2: !0, onChange: (u) => o({ ...l, headline: u }) },
          { key: "byline", label: "Byline", value: l.byline, kind: "text", onChange: (u) => o({ ...l, byline: u }) },
          { key: "dateline", label: "Dateline", value: l.dateline, kind: "text", onChange: (u) => o({ ...l, dateline: u }) },
          { key: "body", label: "Lead Copy", value: l.body, kind: "rich", span2: !0, onChange: (u) => o({ ...l, body: u }) }
        ]
      };
    case "pull_quote":
      return {
        title: "Quick Edit Pull Quote",
        fields: [
          { key: "quote", label: "Quote", value: l.quote, kind: "rich", span2: !0, onChange: (u) => o({ ...l, quote: u }) },
          { key: "attribution", label: "Attribution", value: l.attribution, kind: "text", span2: !0, onChange: (u) => o({ ...l, attribution: u }) }
        ]
      };
    case "classified_box":
      return {
        title: "Quick Edit Classified Ad",
        fields: [
          { key: "heading", label: "Heading", value: l.heading, kind: "text", onChange: (u) => o({ ...l, heading: u }) },
          { key: "contact", label: "Contact", value: l.contact, kind: "text", onChange: (u) => o({ ...l, contact: u }) },
          { key: "body", label: "Body", value: l.body, kind: "rich", span2: !0, onChange: (u) => o({ ...l, body: u }) }
        ]
      };
    case "crt_command":
      return {
        title: "Quick Edit CRT Command",
        fields: [
          { key: "prompt", label: "Prompt", value: l.prompt, kind: "text", onChange: (u) => o({ ...l, prompt: u }) },
          { key: "command", label: "Command", value: l.command, kind: "text", onChange: (u) => o({ ...l, command: u }) },
          { key: "output", label: "Output", value: l.output, kind: "textarea", span2: !0, onChange: (u) => o({ ...l, output: u }) }
        ]
      };
    case "crt_status":
      return {
        title: "Quick Edit Status Row",
        fields: [
          { key: "label", label: "Metric", value: l.label, kind: "text", onChange: (u) => o({ ...l, label: u }) },
          { key: "value", label: "Value", value: l.value, kind: "text", onChange: (u) => o({ ...l, value: u }) }
        ]
      };
    case "chat_incoming":
      return {
        title: "Quick Edit Incoming Message",
        fields: [
          { key: "sender", label: "Sender", value: l.sender, kind: "text", onChange: (u) => o({ ...l, sender: u }) },
          { key: "time", label: "Time", value: l.time, kind: "text", onChange: (u) => o({ ...l, time: u }) },
          { key: "text", label: "Message", value: l.text, kind: "rich", span2: !0, onChange: (u) => o({ ...l, text: u }) }
        ]
      };
    case "chat_outgoing":
      return {
        title: "Quick Edit Outgoing Message",
        fields: [
          { key: "time", label: "Time", value: l.time, kind: "text", onChange: (u) => o({ ...l, time: u }) },
          { key: "status", label: "Status", value: l.status, kind: "text", onChange: (u) => o({ ...l, status: u }) },
          { key: "text", label: "Message", value: l.text, kind: "rich", span2: !0, onChange: (u) => o({ ...l, text: u }) }
        ]
      };
    case "chat_system":
      return {
        title: "Quick Edit System Alert",
        fields: [{ key: "text", label: "Alert / Timestamp", value: l.text, kind: "text", span2: !0, onChange: (u) => o({ ...l, text: u }) }]
      };
    case "laptop_code":
      return {
        title: "Quick Edit Code File",
        fields: [
          { key: "filename", label: "Filename", value: l.filename, kind: "text", span2: !0, onChange: (u) => o({ ...l, filename: u }) },
          { key: "code", label: "Code", value: l.code, kind: "textarea", span2: !0, onChange: (u) => o({ ...l, code: u }) }
        ]
      };
    case "laptop_terminal":
      return {
        title: "Quick Edit Terminal Output",
        fields: [
          { key: "cwd", label: "Directory", value: l.cwd, kind: "text", span2: !0, onChange: (u) => o({ ...l, cwd: u }) },
          { key: "output", label: "Output", value: l.output, kind: "textarea", span2: !0, onChange: (u) => o({ ...l, output: u }) }
        ]
      };
    case "laptop_toast":
      return {
        title: "Quick Edit Alert Toast",
        fields: [
          { key: "title", label: "Title", value: l.title, kind: "text", span2: !0, onChange: (u) => o({ ...l, title: u }) },
          { key: "message", label: "Message", value: l.message, kind: "rich", span2: !0, onChange: (u) => o({ ...l, message: u }) }
        ]
      };
    case "net_packet":
      return {
        title: "Quick Edit Packet Row",
        fields: [
          { key: "timestamp", label: "Timestamp", value: l.timestamp, kind: "text", onChange: (u) => o({ ...l, timestamp: u }) },
          { key: "node", label: "Node / Floor", value: l.node, kind: "text", onChange: (u) => o({ ...l, node: u }) },
          { key: "payload", label: "Payload", value: l.payload, kind: "text", span2: !0, onChange: (u) => o({ ...l, payload: u }) }
        ]
      };
    case "net_ice_banner":
      return {
        title: "Quick Edit ICE Alert",
        fields: [
          { key: "iceName", label: "Black ICE Name", value: l.iceName, kind: "text", span2: !0, onChange: (u) => o({ ...l, iceName: u }) },
          { key: "details", label: "Alert Details", value: l.details, kind: "rich", span2: !0, onChange: (u) => o({ ...l, details: u }) }
        ]
      };
    case "net_hex_line":
      return {
        title: "Quick Edit Hex Line",
        fields: [
          { key: "offset", label: "Offset", value: l.offset, kind: "text", onChange: (u) => o({ ...l, offset: u }) },
          { key: "ascii", label: "ASCII", value: l.ascii, kind: "text", onChange: (u) => o({ ...l, ascii: u }) },
          { key: "hex", label: "Hex Bytes", value: l.hex, kind: "text", span2: !0, onChange: (u) => o({ ...l, hex: u }) }
        ]
      };
    case "graft_specimen_row":
      return {
        title: "Quick Edit Specimen Row",
        fields: [
          { key: "slot", label: "Label", value: l.slot, kind: "text", onChange: (u) => o({ ...l, slot: u }) },
          { key: "donor", label: "Origin / Source", value: l.donor, kind: "text", onChange: (u) => o({ ...l, donor: u }) },
          { key: "spell", label: "Property / Effect", value: l.spell, kind: "text", onChange: (u) => o({ ...l, spell: u }) },
          { key: "risk", label: "Risk / Side Effect", value: l.risk, kind: "text", onChange: (u) => o({ ...l, risk: u }) }
        ]
      };
    case "graft_surgical_note":
      return {
        title: "Quick Edit Field Note",
        fields: [
          { key: "heading", label: "Heading", value: l.heading, kind: "text", span2: !0, onChange: (u) => o({ ...l, heading: u }) },
          { key: "text", label: "Observation", value: l.text, kind: "rich", span2: !0, onChange: (u) => o({ ...l, text: u }) }
        ]
      };
    case "graft_warning_stamp":
      return {
        title: "Quick Edit Hazard Stamp",
        fields: [
          { key: "title", label: "Title", value: l.title, kind: "text", onChange: (u) => o({ ...l, title: u }) },
          { key: "code", label: "Hazard Code", value: l.code, kind: "text", onChange: (u) => o({ ...l, code: u }) },
          { key: "note", label: "Warning Note", value: l.note, kind: "text", span2: !0, onChange: (u) => o({ ...l, note: u }) }
        ]
      };
    case "wanted_reward":
      return {
        title: "Quick Edit Reward Banner",
        fields: [
          { key: "label", label: "Banner Label", value: l.label, kind: "text", onChange: (u) => o({ ...l, label: u }) },
          { key: "amount", label: "Amount", value: l.amount, kind: "text", onChange: (u) => o({ ...l, amount: u }) },
          { key: "condition", label: "Condition", value: l.condition, kind: "text", span2: !0, onChange: (u) => o({ ...l, condition: u }) }
        ]
      };
    case "wanted_suspect_row":
      return {
        title: "Quick Edit Suspect Row",
        fields: [
          { key: "alias", label: "Alias", value: l.alias, kind: "text", onChange: (u) => o({ ...l, alias: u }) },
          { key: "lastSeen", label: "Last Seen", value: l.lastSeen, kind: "text", onChange: (u) => o({ ...l, lastSeen: u }) },
          { key: "charges", label: "Charges", value: l.charges, kind: "rich", span2: !0, onChange: (u) => o({ ...l, charges: u }) }
        ]
      };
    case "wanted_tear_off":
      return {
        title: "Quick Edit Tear-Off Tabs",
        fields: [
          { key: "tabText", label: "Tab Text", value: l.tabText, kind: "text", onChange: (u) => o({ ...l, tabText: u }) },
          { key: "count", label: "Count (2-8)", value: String(l.count), kind: "number", onChange: (u) => o({ ...l, count: Number(u) || 5 }) }
        ]
      };
    case "memo_meta_block":
      return {
        title: "Quick Edit Memo Header Block",
        fields: [
          { key: "from", label: "From", value: l.from, kind: "text", onChange: (u) => o({ ...l, from: u }) },
          { key: "to", label: "To", value: l.to, kind: "text", onChange: (u) => o({ ...l, to: u }) },
          { key: "cc", label: "CC", value: l.cc, kind: "text", onChange: (u) => o({ ...l, cc: u }) },
          { key: "clearance", label: "Clearance", value: l.clearance, kind: "text", onChange: (u) => o({ ...l, clearance: u }) },
          { key: "subject", label: "Subject", value: l.subject, kind: "text", span2: !0, onChange: (u) => o({ ...l, subject: u }) }
        ]
      };
    case "memo_redacted_bar":
      return {
        title: "Quick Edit Redacted Bar",
        fields: [
          { key: "prefix", label: "Prefix", value: l.prefix, kind: "text", onChange: (u) => o({ ...l, prefix: u }) },
          { key: "classification", label: "Tag", value: l.classification, kind: "text", onChange: (u) => o({ ...l, classification: u }) },
          { key: "redactedText", label: "Redacted Text", value: l.redactedText, kind: "text", span2: !0, onChange: (u) => o({ ...l, redactedText: u }) }
        ]
      };
    case "memo_signature":
      return {
        title: "Quick Edit Signature & Legal Footer",
        fields: [
          { key: "name", label: "Name", value: l.name, kind: "text", onChange: (u) => o({ ...l, name: u }) },
          { key: "role", label: "Role", value: l.role, kind: "text", onChange: (u) => o({ ...l, role: u }) },
          { key: "disclaimer", label: "Legal Disclaimer", value: l.disclaimer, kind: "textarea", span2: !0, onChange: (u) => o({ ...l, disclaimer: u }) }
        ]
      };
    case "trauma_vitals":
      return {
        title: "Quick Edit Patient Vitals",
        fields: [
          { key: "hp", label: "HP / Integrity", value: l.hp, kind: "text", onChange: (u) => o({ ...l, hp: u }) },
          { key: "pulse", label: "Pulse", value: l.pulse, kind: "text", onChange: (u) => o({ ...l, pulse: u }) },
          { key: "cyberpsychosisRisk", label: "Cyberpsychosis Risk", value: l.cyberpsychosisRisk, kind: "text", span2: !0, onChange: (u) => o({ ...l, cyberpsychosisRisk: u }) }
        ]
      };
    case "trauma_checklist_row":
      return {
        title: "Quick Edit Checklist Row",
        fields: [
          { key: "category", label: "Category", value: l.category, kind: "text", onChange: (u) => o({ ...l, category: u }) },
          { key: "item", label: "Cyberware / Injury", value: l.item, kind: "text", onChange: (u) => o({ ...l, item: u }) }
        ]
      };
    case "trauma_evac_stamp":
      return {
        title: "Quick Edit Evac Stamp",
        fields: [
          { key: "priority", label: "Priority", value: l.priority, kind: "text", span2: !0, onChange: (u) => o({ ...l, priority: u }) },
          { key: "eta", label: "ETA", value: l.eta, kind: "text", onChange: (u) => o({ ...l, eta: u }) },
          { key: "dispatchCode", label: "Dispatch Code", value: l.dispatchCode, kind: "text", onChange: (u) => o({ ...l, dispatchCode: u }) }
        ]
      };
    case "receipt_item":
      return {
        title: "Quick Edit Line Item",
        fields: [
          { key: "name", label: "Item Name", value: l.name, kind: "text", span2: !0, onChange: (u) => o({ ...l, name: u }) },
          { key: "qty", label: "Qty", value: String(l.qty), kind: "number", onChange: (u) => o({ ...l, qty: Number(u) || 0 }) },
          { key: "unitPrice", label: "Unit Price", value: String(l.unitPrice), kind: "number", onChange: (u) => o({ ...l, unitPrice: Number(u) || 0 }) }
        ]
      };
    case "receipt_totals":
      return {
        title: "Quick Edit Receipt Totals",
        fields: [
          { key: "taxLabel", label: "Tax / Cut Label", value: l.taxLabel, kind: "text", span2: !0, onChange: (u) => o({ ...l, taxLabel: u }) }
        ]
      };
    case "receipt_barcode":
      return {
        title: "Quick Edit Barcode & Stamp",
        fields: [
          { key: "transactionId", label: "Transaction ID", value: l.transactionId, kind: "text", onChange: (u) => o({ ...l, transactionId: u }) },
          { key: "stampText", label: "Rubber Stamp", value: l.stampText, kind: "text", onChange: (u) => o({ ...l, stampText: u }) }
        ]
      };
    case "polaroid_photo":
      return {
        title: "Quick Edit Photo Slot",
        fields: [
          { key: "alt", label: "Description", value: l.alt, kind: "text", onChange: (u) => o({ ...l, alt: u }) },
          { key: "foundryPath", label: "Foundry VTT Path", value: l.foundryPath, kind: "text", onChange: (u) => o({ ...l, foundryPath: u }) }
        ]
      };
    case "polaroid_tape":
      return {
        title: "Quick Edit Tape Strip",
        fields: [{ key: "label", label: "Tape Label", value: l.label, kind: "text", span2: !0, onChange: (u) => o({ ...l, label: u }) }]
      };
    case "polaroid_caption":
      return {
        title: "Quick Edit Polaroid Caption",
        fields: [
          { key: "caption", label: "Handwritten Caption", value: l.caption, kind: "rich", span2: !0, onChange: (u) => o({ ...l, caption: u }) },
          { key: "dateStamp", label: "Date Stamp", value: l.dateStamp, kind: "text", span2: !0, onChange: (u) => o({ ...l, dateStamp: u }) }
        ]
      };
    case "blueprint_callout":
      return {
        title: "Quick Edit Blueprint Callout",
        fields: [
          { key: "pinNumber", label: "Pin #", value: l.pinNumber, kind: "text", onChange: (u) => o({ ...l, pinNumber: u }) },
          { key: "component", label: "Component", value: l.component, kind: "text", onChange: (u) => o({ ...l, component: u }) },
          { key: "spec", label: "Spec", value: l.spec, kind: "text", span2: !0, onChange: (u) => o({ ...l, spec: u }) },
          { key: "notes", label: "Notes", value: l.notes, kind: "rich", span2: !0, onChange: (u) => o({ ...l, notes: u }) }
        ]
      };
    case "bestiary_taxonomy":
      return {
        title: "Quick Edit Bestiary Taxonomy",
        fields: [
          { key: "habitat", label: "Habitat", value: l.habitat, kind: "text", onChange: (u) => o({ ...l, habitat: u }) },
          { key: "threat", label: "Threat", value: l.threat, kind: "text", onChange: (u) => o({ ...l, threat: u }) },
          { key: "components", label: "Components", value: l.components, kind: "text", span2: !0, onChange: (u) => o({ ...l, components: u }) },
          { key: "behavior", label: "Behavior", value: l.behavior, kind: "rich", span2: !0, onChange: (u) => o({ ...l, behavior: u }) }
        ]
      };
    case "tablet_epitaph_divider":
      return {
        title: "Quick Edit Carved Epitaph",
        fields: [
          { key: "inscription", label: "Inscription", value: l.inscription, kind: "text", onChange: (u) => o({ ...l, inscription: u }) },
          { key: "ornament", label: "Ornament", value: l.ornament, kind: "text", onChange: (u) => o({ ...l, ornament: u }) }
        ]
      };
    case "pamphlet_sigil_banner":
      return {
        title: "Quick Edit Sigil Banner",
        fields: [
          { key: "sigil", label: "Sigil", value: l.sigil, kind: "text", onChange: (u) => o({ ...l, sigil: u }) },
          { key: "proclamation", label: "Proclamation", value: l.proclamation, kind: "text", onChange: (u) => o({ ...l, proclamation: u }) },
          { key: "subtext", label: "Subtext", value: l.subtext, kind: "text", span2: !0, onChange: (u) => o({ ...l, subtext: u }) }
        ]
      };
    case "ledger_row":
      return {
        title: "Quick Edit Ledger Row",
        fields: [
          { key: "lotNumber", label: "Lot #", value: l.lotNumber, kind: "text", onChange: (u) => o({ ...l, lotNumber: u }) },
          { key: "bid", label: "Bid", value: l.bid, kind: "text", onChange: (u) => o({ ...l, bid: u }) },
          { key: "item", label: "Item", value: l.item, kind: "text", onChange: (u) => o({ ...l, item: u }) },
          { key: "provenance", label: "Provenance", value: l.provenance, kind: "text", onChange: (u) => o({ ...l, provenance: u }) }
        ]
      };
    case "holo_hazard_banner":
      return {
        title: "Quick Edit Hazard Banner",
        fields: [
          { key: "tag", label: "Skewed Tag", value: l.tag, kind: "text", onChange: (u) => o({ ...l, tag: u }) },
          { key: "headline", label: "Headline", value: l.headline, kind: "text", onChange: (u) => o({ ...l, headline: u }) },
          { key: "subline", label: "Subline", value: l.subline, kind: "text", span2: !0, onChange: (u) => o({ ...l, subline: u }) }
        ]
      };
    case "cctv_dialogue_row":
      return {
        title: "Quick Edit CCTV Transcript Row",
        fields: [
          { key: "timecode", label: "Timecode", value: l.timecode, kind: "text", onChange: (u) => o({ ...l, timecode: u }) },
          { key: "speaker", label: "Speaker", value: l.speaker, kind: "text", onChange: (u) => o({ ...l, speaker: u }) },
          { key: "text", label: "Transcript", value: l.text, kind: "rich", span2: !0, onChange: (u) => o({ ...l, text: u }) }
        ]
      };
    case "shard_decrypt_bar":
      return {
        title: "Quick Edit Decryption Sector",
        fields: [
          { key: "sectorLabel", label: "Sector Label", value: l.sectorLabel, kind: "text", onChange: (u) => o({ ...l, sectorLabel: u }) },
          { key: "percent", label: "Percent (0-100)", value: String(l.percent), kind: "number", onChange: (u) => o({ ...l, percent: Number(u) || 0 }) },
          { key: "snippet", label: "Snippet", value: l.snippet, kind: "text", span2: !0, onChange: (u) => o({ ...l, snippet: u }) }
        ]
      };
    case "contract_status_pills":
      return {
        title: "Quick Edit Fixer Status Pills",
        fields: [
          { key: "pay", label: "Pay", value: l.pay, kind: "text", onChange: (u) => o({ ...l, pay: u }) },
          { key: "threat", label: "Threat", value: l.threat, kind: "text", onChange: (u) => o({ ...l, threat: u }) },
          { key: "location", label: "Location", value: l.location, kind: "text", onChange: (u) => o({ ...l, location: u }) },
          { key: "target", label: "Target Intel", value: l.target, kind: "text", onChange: (u) => o({ ...l, target: u }) }
        ]
      };
    case "pass_gate_header":
      return {
        title: "Quick Edit Pass Gate / Unit",
        fields: [
          { key: "gateCode", label: "Gate Code", value: l.gateCode, kind: "text", onChange: (u) => o({ ...l, gateCode: u }) },
          { key: "sectorUnit", label: "Sector / Unit", value: l.sectorUnit, kind: "text", onChange: (u) => o({ ...l, sectorUnit: u }) },
          { key: "holderName", label: "Holder Name", value: l.holderName, kind: "text", onChange: (u) => o({ ...l, holderName: u }) },
          { key: "clearance", label: "Clearance", value: l.clearance, kind: "text", onChange: (u) => o({ ...l, clearance: u }) }
        ]
      };
    case "postcard_address_col":
      return {
        title: "Quick Edit Postcard Stamp & Address",
        fields: [
          { key: "stampText", label: "Stamp", value: l.stampText, kind: "text", onChange: (u) => o({ ...l, stampText: u }) },
          { key: "postmarkCity", label: "Postmark City", value: l.postmarkCity, kind: "text", onChange: (u) => o({ ...l, postmarkCity: u }) },
          { key: "recipientName", label: "Recipient", value: l.recipientName, kind: "text", onChange: (u) => o({ ...l, recipientName: u }) },
          { key: "addressLine1", label: "Address 1", value: l.addressLine1, kind: "text", onChange: (u) => o({ ...l, addressLine1: u }) },
          { key: "addressLine2", label: "Address 2", value: l.addressLine2, kind: "text", onChange: (u) => o({ ...l, addressLine2: u }) },
          { key: "addressLine3", label: "Address 3", value: l.addressLine3, kind: "text", onChange: (u) => o({ ...l, addressLine3: u }) }
        ]
      };
    case "evidence_stamp_header":
      return {
        title: "Quick Edit Evidence Header",
        fields: [
          { key: "evidenceNo", label: "Evidence #", value: l.evidenceNo, kind: "text", onChange: (u) => o({ ...l, evidenceNo: u }) },
          { key: "chainStatus", label: "Status", value: l.chainStatus, kind: "text", onChange: (u) => o({ ...l, chainStatus: u }) },
          { key: "caseTitle", label: "Case Title", value: l.caseTitle, kind: "text", onChange: (u) => o({ ...l, caseTitle: u }) },
          { key: "collectedBy", label: "Collected By", value: l.collectedBy, kind: "text", onChange: (u) => o({ ...l, collectedBy: u }) }
        ]
      };
    case "telegram_stop_line":
      return {
        title: "Quick Edit Wire Segment",
        fields: [{ key: "segment", label: "Dispatch Line", value: l.segment, kind: "text", span2: !0, onChange: (u) => o({ ...l, segment: u }) }]
      };
  }
}
function Wb(l, o, u, h) {
  if (u === "footer")
    return l === "blueprint" ? {
      title: "Quick Edit Blueprint Title Block",
      fields: [
        { key: "blueprintDrawingNo", label: "Drawing #", value: o.blueprintDrawingNo, kind: "text", onChange: (f) => h("blueprintDrawingNo", f) },
        { key: "blueprintScale", label: "Scale / Rev", value: o.blueprintScale, kind: "text", onChange: (f) => h("blueprintScale", f) },
        { key: "author", label: "Drafted By", value: o.author, kind: "text", span2: !0, onChange: (f) => h("author", f) }
      ]
    } : {
      title: "Quick Edit Theme Footer",
      fields: [{ key: "footer", label: "Footer Text", value: o.footer, kind: "text", span2: !0, onChange: (f) => h("footer", f) }]
    };
  switch (l) {
    case "parchment":
      return {
        title: "Quick Edit Parchment Header",
        fields: [
          { key: "title", label: "Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "subtitle", label: "Kicker", value: o.subtitle, kind: "text", onChange: (f) => h("subtitle", f) },
          { key: "date", label: "Date", value: o.date, kind: "text", onChange: (f) => h("date", f) },
          { key: "author", label: "Author", value: o.author, kind: "text", onChange: (f) => h("author", f) },
          { key: "waxSealText", label: "Corner Seal Text", value: o.waxSealText, kind: "text", onChange: (f) => h("waxSealText", f) }
        ]
      };
    case "specimen":
      return {
        title: "Quick Edit Specimen Dossier Header",
        fields: [
          { key: "title", label: "Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "specimenId", label: "Specimen ID", value: o.specimenId, kind: "text", onChange: (f) => h("specimenId", f) },
          { key: "specimenOrigin", label: "Origin / Source", value: o.specimenOrigin, kind: "text", onChange: (f) => h("specimenOrigin", f) },
          { key: "sealCode", label: "Brass Seal Code", value: o.sealCode, kind: "text", onChange: (f) => h("sealCode", f) },
          { key: "dossierClassification", label: "Classification / Slot", value: o.dossierClassification, kind: "text", span2: !0, onChange: (f) => h("dossierClassification", f) }
        ]
      };
    case "wanted":
      return {
        title: "Quick Edit Wanted Header",
        fields: [
          { key: "bountyHeader", label: "Banner Headline", value: o.bountyHeader, kind: "text", onChange: (f) => h("bountyHeader", f) },
          { key: "jurisdiction", label: "Jurisdiction", value: o.jurisdiction, kind: "text", onChange: (f) => h("jurisdiction", f) }
        ]
      };
    case "blueprint":
      return {
        title: "Quick Edit Blueprint Header",
        fields: [
          { key: "title", label: "Schematic Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "subtitle", label: "Plate / Subtitle", value: o.subtitle, kind: "text", onChange: (f) => h("subtitle", f) }
        ]
      };
    case "bestiary":
      return {
        title: "Quick Edit Bestiary Header",
        fields: [
          { key: "title", label: "Creature Name", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "bestiaryPageNo", label: "Folio / Page #", value: o.bestiaryPageNo, kind: "text", onChange: (f) => h("bestiaryPageNo", f) },
          { key: "bestiaryClassification", label: "Classification", value: o.bestiaryClassification, kind: "text", onChange: (f) => h("bestiaryClassification", f) },
          { key: "subtitle", label: "Subtitle", value: o.subtitle, kind: "text", onChange: (f) => h("subtitle", f) }
        ]
      };
    case "tablet":
      return {
        title: "Quick Edit Stone Tablet Header",
        fields: [
          { key: "title", label: "Inscription Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "tabletEra", label: "Era / Dynasty", value: o.tabletEra, kind: "text", onChange: (f) => h("tabletEra", f) },
          { key: "subtitle", label: "Provenance", value: o.subtitle, kind: "text", span2: !0, onChange: (f) => h("subtitle", f) }
        ]
      };
    case "pamphlet":
      return {
        title: "Quick Edit Pamphlet Header",
        fields: [
          { key: "title", label: "Headline", value: o.title, kind: "text", span2: !0, onChange: (f) => h("title", f) },
          { key: "pamphletIssue", label: "Tract / Issue", value: o.pamphletIssue, kind: "text", onChange: (f) => h("pamphletIssue", f) },
          { key: "subtitle", label: "Subtitle", value: o.subtitle, kind: "text", onChange: (f) => h("subtitle", f) }
        ]
      };
    case "ledger":
      return {
        title: "Quick Edit Ledger Header",
        fields: [
          { key: "title", label: "Ledger Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "ledgerHouse", label: "Auction House", value: o.ledgerHouse, kind: "text", onChange: (f) => h("ledgerHouse", f) },
          { key: "ledgerAuctionDate", label: "Auction Date", value: o.ledgerAuctionDate, kind: "text", onChange: (f) => h("ledgerAuctionDate", f) },
          { key: "date", label: "Folio #", value: o.date, kind: "text", onChange: (f) => h("date", f) }
        ]
      };
    case "crt":
    case "cyber-crt":
      return {
        title: "Quick Edit CRT Header",
        fields: [
          { key: "title", label: "Terminal Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "date", label: "Timestamp", value: o.date, kind: "text", onChange: (f) => h("date", f) },
          { key: "subtitle", label: "Subtitle", value: o.subtitle, kind: "text", span2: !0, onChange: (f) => h("subtitle", f) }
        ]
      };
    case "phone":
      return {
        title: "Quick Edit Smartphone Header",
        fields: [
          { key: "contactName", label: "Contact Name", value: o.contactName, kind: "text", onChange: (f) => h("contactName", f) },
          { key: "contactStatus", label: "Contact Status", value: o.contactStatus, kind: "text", onChange: (f) => h("contactStatus", f) },
          { key: "carrierTime", label: "Clock", value: o.carrierTime, kind: "text", onChange: (f) => h("carrierTime", f) },
          { key: "signalStrength", label: "Signal", value: o.signalStrength, kind: "text", onChange: (f) => h("signalStrength", f) },
          { key: "batteryLevel", label: "Battery", value: o.batteryLevel, kind: "text", onChange: (f) => h("batteryLevel", f) }
        ]
      };
    case "laptop":
      return {
        title: "Quick Edit Desktop OS Window",
        fields: [
          { key: "windowTitle", label: "Window Title", value: o.windowTitle, kind: "text", onChange: (f) => h("windowTitle", f) },
          { key: "date", label: "Date / Time", value: o.date, kind: "text", onChange: (f) => h("date", f) },
          { key: "tabs", label: "Tabs (comma-separated)", value: o.tabs, kind: "text", span2: !0, onChange: (f) => h("tabs", f) },
          { key: "breadcrumb", label: "Path Breadcrumb", value: o.breadcrumb, kind: "text", span2: !0, onChange: (f) => h("breadcrumb", f) }
        ]
      };
    case "netlog":
      return {
        title: "Quick Edit Net-Log Header",
        fields: [
          { key: "title", label: "Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "iceAlertLabel", label: "ICE Badge", value: o.iceAlertLabel, kind: "text", onChange: (f) => h("iceAlertLabel", f) },
          { key: "nodeBreadcrumb", label: "Node Breadcrumb", value: o.nodeBreadcrumb, kind: "text", span2: !0, onChange: (f) => h("nodeBreadcrumb", f) },
          { key: "netSessionId", label: "Session ID", value: o.netSessionId, kind: "text", onChange: (f) => h("netSessionId", f) },
          { key: "date", label: "Timestamp", value: o.date, kind: "text", onChange: (f) => h("date", f) }
        ]
      };
    case "memo":
      return {
        title: "Quick Edit Corporate Memo Header",
        fields: [
          { key: "title", label: "Corp Header", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "clearanceLevel", label: "Clearance Badge", value: o.clearanceLevel, kind: "text", onChange: (f) => h("clearanceLevel", f) },
          { key: "subtitle", label: "Subtitle", value: o.subtitle, kind: "text", onChange: (f) => h("subtitle", f) },
          { key: "date", label: "Date", value: o.date, kind: "text", onChange: (f) => h("date", f) }
        ]
      };
    case "medical":
      return {
        title: "Quick Edit Med-Scan Header",
        fields: [
          { key: "title", label: "Org Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "patientId", label: "Patient ID", value: o.patientId, kind: "text", onChange: (f) => h("patientId", f) },
          { key: "coveragePlan", label: "Coverage Plan", value: o.coveragePlan, kind: "text", onChange: (f) => h("coveragePlan", f) },
          { key: "evacPriority", label: "Evac Priority Bar", value: o.evacPriority, kind: "text", onChange: (f) => h("evacPriority", f) }
        ]
      };
    case "holoboard":
      return {
        title: "Quick Edit Holoboard Header",
        fields: [
          { key: "title", label: "Display Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "subtitle", label: "Tagline", value: o.subtitle, kind: "text", onChange: (f) => h("subtitle", f) },
          { key: "holoSponsor", label: "Sponsor", value: o.holoSponsor, kind: "text", onChange: (f) => h("holoSponsor", f) },
          { key: "holoBadge", label: "Skewed Badge", value: o.holoBadge, kind: "text", onChange: (f) => h("holoBadge", f) }
        ]
      };
    case "cctv":
      return {
        title: "Quick Edit CCTV Header",
        fields: [
          { key: "cctvCamId", label: "Camera ID", value: o.cctvCamId, kind: "text", onChange: (f) => h("cctvCamId", f) },
          { key: "cctvTimecode", label: "Timecode", value: o.cctvTimecode, kind: "text", onChange: (f) => h("cctvTimecode", f) },
          { key: "cctvLocation", label: "Location", value: o.cctvLocation, kind: "text", span2: !0, onChange: (f) => h("cctvLocation", f) }
        ]
      };
    case "datashard":
      return {
        title: "Quick Edit Data Shard Header",
        fields: [
          { key: "title", label: "File Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "shardId", label: "Shard ID", value: o.shardId, kind: "text", onChange: (f) => h("shardId", f) },
          { key: "shardEncryption", label: "Decrypt Status", value: o.shardEncryption, kind: "text", onChange: (f) => h("shardEncryption", f) },
          { key: "date", label: "Checksum / Date", value: o.date, kind: "text", onChange: (f) => h("date", f) }
        ]
      };
    case "contract":
      return {
        title: "Quick Edit Fixer Contract Header",
        fields: [
          { key: "title", label: "Gig Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "subtitle", label: "Conditions", value: o.subtitle, kind: "text", onChange: (f) => h("subtitle", f) },
          { key: "contractFixer", label: "Fixer", value: o.contractFixer, kind: "text", onChange: (f) => h("contractFixer", f) },
          { key: "contractCode", label: "Contract Code", value: o.contractCode, kind: "text", onChange: (f) => h("contractCode", f) }
        ]
      };
    case "pass":
      return {
        title: "Quick Edit Transit Pass Header",
        fields: [
          { key: "passIssuer", label: "Issuer / Megablock", value: o.passIssuer, kind: "text", onChange: (f) => h("passIssuer", f) },
          { key: "passClass", label: "Class / Tier", value: o.passClass, kind: "text", onChange: (f) => h("passClass", f) },
          { key: "date", label: "Departure / Date", value: o.date, kind: "text", span2: !0, onChange: (f) => h("date", f) }
        ]
      };
    case "receipt":
      return {
        title: "Quick Edit Receipt Header",
        fields: [
          { key: "vendorName", label: "Vendor Name", value: o.vendorName, kind: "text", onChange: (f) => h("vendorName", f) },
          { key: "date", label: "Date / Time", value: o.date, kind: "text", onChange: (f) => h("date", f) },
          { key: "vendorAddress", label: "Address / District", value: o.vendorAddress, kind: "text", span2: !0, onChange: (f) => h("vendorAddress", f) }
        ]
      };
    case "newspaper":
      return {
        title: "Quick Edit Newspaper Masthead",
        fields: [
          { key: "masthead", label: "Masthead", value: o.masthead, kind: "text", span2: !0, onChange: (f) => h("masthead", f) },
          { key: "issueLine", label: "Issue Line", value: o.issueLine, kind: "text", onChange: (f) => h("issueLine", f) },
          { key: "date", label: "Date", value: o.date, kind: "text", onChange: (f) => h("date", f) }
        ]
      };
    case "postcard":
      return {
        title: "Quick Edit Postcard Header",
        fields: [
          { key: "title", label: "Top Title", value: o.title, kind: "text", onChange: (f) => h("title", f) },
          { key: "postcardLocation", label: "Location Banner", value: o.postcardLocation, kind: "text", onChange: (f) => h("postcardLocation", f) }
        ]
      };
    case "evidence":
      return {
        title: "Quick Edit Evidence File Header",
        fields: [
          { key: "evidenceTabLabel", label: "Folder Tab", value: o.evidenceTabLabel, kind: "text", onChange: (f) => h("evidenceTabLabel", f) },
          { key: "date", label: "Logged Date", value: o.date, kind: "text", onChange: (f) => h("date", f) },
          { key: "title", label: "File Title", value: o.title, kind: "text", span2: !0, onChange: (f) => h("title", f) }
        ]
      };
    case "telegram":
      return {
        title: "Quick Edit Telegram Masthead",
        fields: [
          { key: "telegramOffice", label: "Telegraph Office", value: o.telegramOffice, kind: "text", span2: !0, onChange: (f) => h("telegramOffice", f) },
          { key: "telegramWireNo", label: "Wire #", value: o.telegramWireNo, kind: "text", onChange: (f) => h("telegramWireNo", f) },
          { key: "date", label: "Timestamp", value: o.date, kind: "text", onChange: (f) => h("date", f) }
        ]
      };
    default:
      return {
        title: "Quick Edit Header",
        fields: [
          { key: "title", label: "Title", value: o.title, kind: "text", span2: !0, onChange: (f) => h("title", f) }
        ]
      };
  }
}
function Nc(l, o) {
  const u = xa[l], h = {
    id: k("doc"),
    name: o ?? `${u.name} Sample`,
    theme: l,
    aspectRatio: u.defaultAspect,
    fontScale: 1,
    effects: Ac(u.defaultEffects),
    updatedAt: Date.now()
  };
  switch (l) {
    case "parchment":
      return {
        ...h,
        metadata: Ie({
          title: "Decree of the Sunken Choir",
          subtitle: "Sealed Missive — Delivered by Raven",
          date: "19th of Uktar, Year of the Shattered Crown",
          author: "High Prelate Merek",
          variant: "aged",
          waxSealText: "SC",
          showWaxSeal: !0
        }),
        blocks: [
          {
            id: k(),
            type: "paragraph",
            text: "To the bearers of the Iron Lantern: **the lower catacombs beneath St. Jude’s Ossuary have begun to sing again.** Three watchmen descended at dusk; only the lantern returned."
          },
          {
            id: k(),
            type: "paragraph",
            text: "You are hereby granted right of passage past the Black Gate. Bring *silvered blades*, quiet boots, and do not speak the name carved upon the seventh sarcophagus."
          },
          {
            id: k(),
            type: "margin_note",
            label: "Postscript (Hurried Hand)",
            text: "If you find Brother Aldous alive, check his eyes before letting him touch the reliquary. ==Trust no reflection in the floodwater.=="
          },
          {
            id: k(),
            type: "wax_signature",
            signerName: "High Prelate Merek",
            signerTitle: "Warden of the Sunken Choir",
            sealMonogram: "M"
          }
        ]
      };
    case "specimen":
      return {
        ...h,
        metadata: Ie({
          title: "ANATOMICAL SPECIMEN DOSSIER",
          subtitle: "Catalog Entry: Umbral Stalker Remnant",
          specimenId: "SPEC-042",
          specimenOrigin: "Ashen Catacombs // Sub-Vault IV",
          specimenStatus: "Unstable",
          dossierClassification: "FIELD ARCHIVE — CLASS IV",
          sealCode: "ARCHIVE-IV",
          date: "12th of Frostfall",
          variant: "field"
        }),
        blocks: [
          {
            id: k(),
            type: "graft_specimen_row",
            slot: "Refractive Tendon",
            donor: "Shadowfen Stalker",
            spell: "Optical Distortion (1/Short Rest)",
            risk: "Faint shadow afterimages; −2 to Stealth in bright torchlight",
            severity: "moderate"
          },
          {
            id: k(),
            type: "graft_specimen_row",
            slot: "Crystalline Gland",
            donor: "Deep Cavern Aberration",
            spell: "Telepathic Echo (1/Long Rest)",
            risk: "Mild vertigo within 30 ft. of active arcane wards; psychic static",
            severity: "critical"
          },
          {
            id: k(),
            type: "graft_surgical_note",
            heading: "Archivist’s Field Observation",
            text: "Preservation seals held cleanly after treatment with **quicksilver salt**. However, the glass cylinder hums whenever magic is cast nearby. ==Do not store alongside unshielded arcane catalysts.=="
          },
          {
            id: k(),
            type: "graft_warning_stamp",
            title: "CONTAINMENT INSTABILITY WARNING",
            code: "RISK TIER: CRITICAL",
            note: "Specimen exhibits Stage-2 Resonance Drift. Keep silver-salt neutralizers on hand."
          }
        ]
      };
    case "wanted":
      return {
        ...h,
        metadata: Ie({
          title: "WANTED",
          bountyHeader: "WANTED",
          jurisdiction: "BY DECREE OF THE IRON MAGISTRATE",
          rewardAmount: "1,200 GOLD PIECES",
          variant: "tavern",
          footer: "APPROACH WITH EXTREME CAUTION — ARMED & DANGEROUS"
        }),
        blocks: [
          {
            id: k(),
            type: "image",
            dataUrl: "",
            foundryPath: "",
            caption: "Artist’s Ink Sketch — Upload suspect portrait",
            filter: "ink-sketch",
            height: 210
          },
          {
            id: k(),
            type: "wanted_suspect_row",
            alias: "“Ashen Jack” Veyra",
            lastSeen: "The Drowned Mill, Lower Ward",
            charges: "Smuggling forbidden relics, vault-breaking, and assaulting three City Watchmen"
          },
          {
            id: k(),
            type: "wanted_reward",
            label: "DEAD OR ALIVE",
            amount: "1,200 GOLD PIECES",
            condition: "Paid in stamped guild bullion at the Citadel Barracks"
          },
          {
            id: k(),
            type: "wanted_tear_off",
            tabText: "CITADEL POST #4 • 1200 GP",
            count: 5
          }
        ]
      };
    case "blueprint":
      return {
        ...h,
        metadata: Ie({
          title: "AETHER-CONDUIT ARTICULATION RIG",
          subtitle: "ALCHEMICAL & ARTIFICER SCHEMATIC — PLATE IV",
          blueprintDrawingNo: "DWG-ALC-0412",
          blueprintScale: "SCALE 1:2 // REV D",
          author: "Master Artificer K. Thorne",
          date: "YEAR 412",
          variant: "cyanotype"
        }),
        blocks: [
          {
            id: k(),
            type: "blueprint_callout",
            pinNumber: "01",
            component: "Silver-Salt Containment Clamp",
            spec: "18mm Cold-Iron Collar • Torque 4.0",
            notes: "Stabilizes the resonance core against the brass housing during initial calibration."
          },
          {
            id: k(),
            type: "blueprint_callout",
            pinNumber: "02",
            component: "Alembic Ichor Siphon",
            spec: "Borosilicate Coil • 120ml Reservoir",
            notes: "Bleeds off excess necrotic backlash before it reaches the brachial plexus."
          },
          {
            id: k(),
            type: "blueprint_callout",
            pinNumber: "03",
            component: "Arcane Runic Capacitor",
            spec: "Brass Filigree Ring • 3rd-Tier Glyph",
            notes: "Must remain grounded to a **copper basin** during the first lunar cycle."
          },
          {
            id: k(),
            type: "paragraph",
            text: "FABRICATION NOTE: Do not substitute lead solder on Pin 02; exposure to raw Basilisk bile will dissolve non-silvered joints within **four minutes**."
          }
        ]
      };
    case "bestiary":
      return {
        ...h,
        metadata: Ie({
          title: "THE HOLLOW LANTERN-STALKER",
          subtitle: "Umbral Chimera — Subterranean Ambush Predator",
          bestiaryPageNo: "FOLIO CXIV",
          bestiaryClassification: "ABERRATION // MEDIUM",
          date: "FIELD OBSERVATION — AUTUMN",
          variant: "ivory"
        }),
        blocks: [
          {
            id: k(),
            type: "image",
            dataUrl: "",
            foundryPath: "",
            caption: "Field Ink Study — Upload creature illustration",
            filter: "ink-sketch",
            height: 190
          },
          {
            id: k(),
            type: "bestiary_taxonomy",
            habitat: "Flooded Catacombs, Drowned Mines, Deep Sewers",
            threat: "CR 6 — Deadly in dim light or narrow corridors",
            components: "Bioluminescent Lure Gland (300 gp), Hollow Chitin Spine (Alchemical Grade)",
            behavior: "Imitates the rhythmic sway of a watchman’s oil lantern to lure stragglers."
          },
          {
            id: k(),
            type: "paragraph",
            text: "Naturalists note that its ribcage resonates like a **cracked brass bell** just before it strikes. Throwing dry salt into the water briefly disrupts its acoustic sense."
          }
        ]
      };
    case "tablet":
      return {
        ...h,
        metadata: Ie({
          title: "OATH OF THE ASHEN GATE",
          subtitle: "RECOVERED FROM THE THIRD OSSUARY PILLAR",
          tabletEra: "AGE OF THE SHATTERED CROWN",
          variant: "granite",
          footer: "CARVED IN BASALT — WEATHERING SEVERE"
        }),
        blocks: [
          {
            id: k(),
            type: "paragraph",
            text: "HERE STANDS THE SEAL OF SEVEN LANTERNS. LET NO MORTAL WHO BEARS STOLEN ASH CROSS THIS THRESHOLD UNANNOUNCED."
          },
          {
            id: k(),
            type: "tablet_epitaph_divider",
            inscription: "MORS NON FINIS SED MUTATIO",
            ornament: "✦ ❖ ✦"
          },
          {
            id: k(),
            type: "paragraph",
            text: "SPEAK THE NAME OF THE FIRST WARDEN TO PART THE STONE; SPEAK IT FALSELY AND THE CHOIR SHALL CLAIM YOUR VOICE."
          }
        ]
      };
    case "pamphlet":
      return {
        ...h,
        metadata: Ie({
          title: "THE GILDED LIES OF THE MAGISTRATE",
          subtitle: "READ BY CANDLELIGHT — BURN BEFORE DAWN",
          pamphletIssue: "TRACT VII — CIRCULATE IN SECRET",
          pamphletSigilText: "THE HOLLOW CROWN AWAKENS",
          variant: "crimson",
          footer: "PRINTED IN THE UNDERCROFT — PASS THIS HAND-TO-HAND"
        }),
        blocks: [
          {
            id: k(),
            type: "pamphlet_sigil_banner",
            sigil: "✴",
            proclamation: "THE BELLS BENEATH THE CITY ARE WAKING",
            subtext: "What the Guild calls a “plague” is the First Shedding"
          },
          {
            id: k(),
            type: "paragraph",
            text: "Citizens of the Lower Ward! While the Citadel hoards **gilded reliquaries**, our dead are hauled to the furnace barges without rites. Ask why the Watch seals Pier Four every new moon."
          },
          {
            id: k(),
            type: "paragraph",
            text: "Bring a tallow candle and a copper nail to the **Old Cistern Gate** at the eleventh bell. ==The Choir remembers every name the Magistrate erased.=="
          }
        ]
      };
    case "ledger":
      return {
        ...h,
        metadata: Ie({
          title: "CONFIDENTIAL CONSIGNMENT LEDGER",
          ledgerHouse: "BLACKVEIL AUCTION HOUSE",
          ledgerAuctionDate: "MIDNIGHT LOT — 22ND HARVEST",
          date: "FOLIO 19-B",
          variant: "cream",
          footer: "ALL BIDS SETTLED IN UNMARKED BULLION OR FAVORS — NO RECOURSE"
        }),
        blocks: [
          {
            id: k(),
            type: "ledger_row",
            lotNumber: "LOT #011",
            item: "Preserved Displacer Tendon (Sealed Jar)",
            provenance: "Recovered — North Road Caravan",
            bid: "350 gp"
          },
          {
            id: k(),
            type: "ledger_row",
            lotNumber: "LOT #012",
            item: "Silver-Inlaid Apothecary’s Calipers",
            provenance: "Estate of Dr. Halvorsen",
            bid: "180 gp"
          },
          {
            id: k(),
            type: "ledger_row",
            lotNumber: "LOT #013",
            item: "Unopened Obsidian Reliquary Box",
            provenance: "Anonymous Seller (||HOUSE VANE||)",
            bid: "1,400 gp"
          },
          {
            id: k(),
            type: "paragraph",
            text: "*Clerk’s Margin Note:* Lot #013 emitted a low hum throughout cataloguing. Buyer must sign liability waiver before breaking the wax."
          }
        ]
      };
    case "crt":
    case "cyber-crt":
      return {
        ...h,
        metadata: Ie({
          title: "WEYLAND-OS // TERMINAL 04-B",
          subtitle: "REACTOR SUBLEVEL TELEMETRY",
          date: "2094-11-08 03:17 UTC",
          variant: "green",
          footer: "PRESS [ESC] TO SEVER LINK // BUFFER ACTIVE"
        }),
        blocks: [
          {
            id: k(),
            type: "crt_command",
            prompt: "ROOT@STATION-09:~#",
            command: "diag --hull --containment",
            output: `SCANNING 14 BULKHEADS...
DECK 01-03: SEALED
DECK 04 (CRYO LAB): PRESSURE DROP DETECTED`
          },
          { id: k(), type: "crt_status", label: "AUXILIARY REACTOR", value: "ONLINE (71%)", state: "ok" },
          { id: k(), type: "crt_status", label: "BIO-CONTAINMENT SEAL #4", value: "BREACHED — MANUAL OVERRIDE REQUIRED", state: "crit" },
          {
            id: k(),
            type: "paragraph",
            text: "LOG ENTRY 441: Dr. Chen locked the cryo bay from the *inside* at 02:40. Do not open Airlock 4B until the thermal scrub completes. ||OVERRIDE CODE: 774-DELTA||"
          }
        ]
      };
    case "phone":
      return {
        ...h,
        metadata: Ie({
          title: "Burner Thread",
          carrierTime: "23:47",
          batteryLevel: "41%",
          signalStrength: "5G NC",
          contactName: "Fixer // Wakako",
          contactStatus: "Encrypted Burner • Online",
          variant: "cyberpunk"
        }),
        blocks: [
          { id: k(), type: "chat_system", text: "TODAY 23:41 — BURNER LINK VERIFIED" },
          {
            id: k(),
            type: "chat_incoming",
            sender: "Wakako",
            text: "Change of plan. Arasaka moved the courier to **Kabuki Market, Roof 4**. You have twenty minutes before the AV lifts off.",
            time: "23:42"
          },
          {
            id: k(),
            type: "chat_outgoing",
            text: "Is the shard still encrypted or did our netrunner crack the ICE?",
            time: "23:43",
            status: "Read"
          },
          {
            id: k(),
            type: "chat_incoming",
            sender: "Wakako",
            text: "Still hot. Do **not** slot it into your own neural port unless you enjoy smelling burnt copper. Bring it to me sealed. ==Bonus 500eb for zero witnesses.==",
            time: "23:45"
          },
          { id: k(), type: "chat_system", text: "MESSAGE AUTO-PURGE ARMED (05:00)" }
        ]
      };
    case "laptop":
      return {
        ...h,
        metadata: Ie({
          title: "Arasaka Workstation",
          windowTitle: "DATAVAULT_CLIENT v3.8 — RESTRICTED",
          tabs: "incident_09.log, override_daemon.sh, personnel.db",
          breadcrumb: "ROOT / NIGHT_CITY / SUBLEVEL_04 / INCIDENT_09",
          variant: "hacker"
        }),
        blocks: [
          {
            id: k(),
            type: "laptop_toast",
            severity: "warning",
            title: "Remote Session Mirroring Detected",
            message: "NetWatch tracer pinged subnet 192.44.9.x — recommend local dump and immediate disconnect."
          },
          {
            id: k(),
            type: "laptop_code",
            filename: "override_daemon.sh",
            code: `const VAULT_DOOR = "SEC-04-NORTH";
await deck.spoofBiometric("K.TANAKA");
await deck.disableTurrets({ zone: "LOBBY", durationSec: 90 });`
          },
          {
            id: k(),
            type: "laptop_terminal",
            cwd: "/mnt/arasaka/sublevel_04",
            output: `> Turret grid offline (89s remaining)
> Downloaded: manifest_chimera.pdf (4.2 MB)
> WARNING: Counter-ICE waking on Floor 3`
          }
        ]
      };
    case "netlog":
      return {
        ...h,
        metadata: Ie({
          title: "NIGHT CITY NET-LOG // TELEMETRY",
          nodeBreadcrumb: "ACCESS POINT > LOBBY [F1] > CONTROL [F2] > BLACK VAULT [F3]",
          iceAlertLabel: "ACTIVE BLACK ICE",
          netSessionId: "ARCH-0x7E4C // RED-2045",
          date: "2045.08.19 // 02:14:08",
          variant: "crimson"
        }),
        blocks: [
          {
            id: k(),
            type: "net_ice_banner",
            iceName: "HELLHOUND // ANTI-PERSONNEL ICE",
            threatLevel: "LETHAL",
            details: "Neural feedback spike detected on Floor 3. Cloak check failed — jack out or deploy Speedy Gonzalvez immediately."
          },
          { id: k(), type: "net_packet", timestamp: "02:14:06.102", node: "F1 // PASSWORD GATE", direction: "OUT", payload: "BACKDOOR_INJECT -> BYPASS_OK [DV 8]" },
          { id: k(), type: "net_packet", timestamp: "02:14:07.884", node: "F2 // CAMERA CONTROL", direction: "IN", payload: "LOOP_FEED_ACTIVE [CAM_01..08] :: 180s" },
          { id: k(), type: "net_packet", timestamp: "02:14:09.019", node: "F3 // VAULT FILE", direction: "ERR", payload: "TRAP_TRIGGERED -> TRACE_LOCKED ON DECK_ID_884" },
          { id: k(), type: "net_hex_line", offset: "0x00A4F0", hex: "41 52 41 53 41 4B 41 2D 56 41 55 4C 54 00 FF", ascii: "ARASAKA-VAULT.." }
        ]
      };
    case "memo":
      return {
        ...h,
        metadata: Ie({
          title: "BIOTECHNICA INTERNAL MEMORANDUM",
          subtitle: "RESTRICTED DISTRIBUTION — NIGHT CITY HQ",
          watermarkText: "CONFIDENTIAL",
          clearanceLevel: "EYES ONLY // LEVEL 4",
          date: "2045-10-22",
          variant: "sterile"
        }),
        blocks: [
          {
            id: k(),
            type: "memo_meta_block",
            from: "Dr. Helena Kovács, Director of Applied Genetics",
            to: "Militech Escort Liaison; Regional Security",
            cc: "Office of Corporate Counsel",
            subject: "Transport Failure — Cargo Container BT-77",
            clearance: "EYES ONLY // LEVEL 4"
          },
          {
            id: k(),
            type: "paragraph",
            text: "At 04:12 local time, Convoy Three suffered a **catastrophic telemetry blackout** crossing the Badlands perimeter. All escort transponders ceased broadcasting within ninety seconds."
          },
          {
            id: k(),
            type: "memo_redacted_bar",
            prefix: "CONTAINMENT ASSET:",
            redactedText: "PROJECT SERAPHIM LIVE BIO-SPECIMEN #09",
            classification: "REDACTED // EXEC-9"
          },
          {
            id: k(),
            type: "memo_signature",
            name: "Dr. Helena Kovács",
            role: "VP Applied Genetics, Biotechnica",
            disclaimer: "PROPRIETARY & CONFIDENTIAL: Unauthorized retention, copying, or neural recording constitutes corporate espionage under Night City Charter §19."
          }
        ]
      };
    case "medical":
      return {
        ...h,
        metadata: Ie({
          title: "APEX MED-EVAC RESPONSE",
          subtitle: "BIOMETRIC SCAN & FIELD TRIAGE REPORT",
          patientId: "TT-NC-88412-P",
          coveragePlan: "PLATINUM COVERAGE",
          evacPriority: "PRIORITY 1 — ARMED AV-4",
          date: "2045-11-02 22:09",
          variant: "clinical"
        }),
        blocks: [
          { id: k(), type: "trauma_vitals", hp: "12 / 40 HP", pulse: "148 BPM (ARRHYTHMIA)", cyberpsychosisRisk: "74% — ELEVATED", status: "CRITICAL" },
          { id: k(), type: "trauma_checklist_row", category: "NEURALWARE", item: "Kerenzikov Reflex Booster — Voltage Spike", condition: "DAMAGED" },
          { id: k(), type: "trauma_checklist_row", category: "THORACIC", item: "Subdermal Armor Plating — 9mm Piercing Fracture", condition: "CRITICAL" },
          { id: k(), type: "trauma_checklist_row", category: "BIOMONITOR", item: "Coagulant Auto-Injector Reserve", condition: "NOMINAL" },
          { id: k(), type: "trauma_evac_stamp", priority: "PRIORITY 1 — IMMEDIATE EXTRACTION", eta: "02:45 MIN", dispatchCode: "AV4-UNIT-12 // WATSON" }
        ]
      };
    case "holoboard":
      return {
        ...h,
        metadata: Ie({
          title: "SYNAPSE-X OVERCLOCK",
          subtitle: "THINK FASTER THAN THE BULLET",
          holoSponsor: "KANG TAO // NIGHT CITY",
          holoBadge: "STREET DROP // 0% DOWN",
          variant: "neon",
          footer: "SIDE EFFECTS INCLUDE NOSEBLEEDS, AUDITORY STATIC, AND TEMPORARY LOSS OF EMPATHY"
        }),
        blocks: [
          {
            id: k(),
            type: "holo_hazard_banner",
            tag: "NEW GEN-4 CHROME",
            headline: "OUTRUN YOUR OWN SHADOW",
            subline: "WALK-IN INSTALLATION AT KABUKI RIPPER KIOSK #14 — NO CORP ID REQUIRED"
          },
          {
            id: k(),
            type: "paragraph",
            text: "Trade in your sluggish Militech reflex booster for **300eb instant credit**. First ten edgerunners tonight receive a free neural heatsink flush."
          }
        ]
      };
    case "cctv":
      return {
        ...h,
        metadata: Ie({
          title: "NCPD BODYCAM ARCHIVE",
          cctvCamId: "CAM-09 // UNIT-414",
          cctvLocation: "WATSON — NORTH LOADING DOCK",
          cctvTimecode: "2045-11-04 02:18:44:12",
          variant: "ncpd",
          footer: "EVIDENCE BUFFER: AUTO-UPLOADED TO NCPD PRECINCT 4 // INTEGRITY VERIFIED"
        }),
        blocks: [
          { id: k(), type: "cctv_dialogue_row", timecode: "02:18:44:18", speaker: "SENSOR", kind: "MOTION", text: "Thermal silhouette detected on catwalk B (3 targets, armed)." },
          { id: k(), type: "cctv_dialogue_row", timecode: "02:18:46:02", speaker: "OFC. KOWALSKI", kind: "SPEECH", text: "Dispatch, this is 414. We have Maelstrom chrome-heads cracking a Biotechnica van." },
          { id: k(), type: "cctv_dialogue_row", timecode: "02:18:49:21", speaker: "SYSTEM", kind: "ALERT", text: "OPTIC JAMMER SPIKE — FRAME LOSS 14% — EMP PROXIMITY WARNING" },
          { id: k(), type: "cctv_dialogue_row", timecode: "02:18:52:04", speaker: "UNKNOWN", kind: "SPEECH", text: "Grab the silver case and torch the cab! Move!" }
        ]
      };
    case "datashard":
      return {
        ...h,
        metadata: Ie({
          title: "ENCRYPTED SHARD // DUMP_0x4F",
          shardId: "SHARD-0x88F1 // MILITECH",
          shardEncryption: "[DECRYPTING... 64% COMPLETE]",
          date: "CHECKSUM: FAIL",
          variant: "amber",
          footer: "WARNING: FORCED EXTRACTION MAY TRIGGER BLACK ICE FEEDBACK"
        }),
        blocks: [
          {
            id: k(),
            type: "shard_decrypt_bar",
            sectorLabel: "SECTOR 0x01 // MANIFEST HEADER",
            percent: 100,
            status: "UNLOCKED",
            snippet: "CARGO: 4x Prototype Neural Stabilizers -> DESTINATION: Orbital Air Hangar 3"
          },
          {
            id: k(),
            type: "shard_decrypt_bar",
            sectorLabel: "SECTOR 0x02 // BUYER LEDGER",
            percent: 64,
            status: "DECRYPTING",
            snippet: "ESCROW_ACCT: 0x99F1 :: AUTHORIZED BY ||DIRECTOR K. TANAKA|| — 18,000 eb"
          },
          {
            id: k(),
            type: "shard_decrypt_bar",
            sectorLabel: "SECTOR 0x03 // KILLSWITCH KEY",
            percent: 18,
            status: "CORRUPTED",
            snippet: "ERR_BAD_BLOCK :: F4 00 ?? ?? [SECTOR LOCKED — REQUIRES NETRUNNER DV 13]"
          }
        ]
      };
    case "contract":
      return {
        ...h,
        metadata: Ie({
          title: "GIG: SILENT EXTRACTION",
          subtitle: "NO CORP TRACE • NO CIVILIAN CASUALTIES",
          contractFixer: "FIXER: MR. HANDS",
          contractCode: "CONTRACT // NC-409-B",
          variant: "yellow",
          footer: "ACCEPT / DECLINE"
        }),
        blocks: [
          {
            id: k(),
            type: "contract_status_pills",
            pay: "4,500 eb",
            threat: "HIGH // ARASAKA SEC",
            location: "WATSON — DOCK 14",
            target: "Dr. Kenji Sato (Biotech Defector)"
          },
          {
            id: k(),
            type: "paragraph",
            text: "Client wants Dr. Sato pulled out of **Dock 14 Cold Storage** before his corporate transport lifts at 04:00. He carries a locked data-case—bring both intact for full payout."
          },
          {
            id: k(),
            type: "paragraph",
            text: "==Bonus 1,000 eb== if the Arasaka security grid never logs an intrusion alert."
          }
        ]
      };
    case "pass":
      return {
        ...h,
        metadata: Ie({
          title: "BOARDING PASS // TRANSIT PERMIT",
          passIssuer: "ORBITAL AIR // NIGHT CITY SPACEPORT",
          passClass: "EXECUTIVE SHUTTLE",
          date: "2045-11-12 // DEP 22:30",
          variant: "orbital",
          footer: "PRESENT AT BIOMETRIC CHECKPOINT — NON-TRANSFERABLE"
        }),
        blocks: [
          {
            id: k(),
            type: "pass_gate_header",
            gateCode: "GATE 04B",
            sectorUnit: "SHUTTLE OA-77 // SEAT 04A",
            holderName: "M. KOWALSKI (ID #NC-9914)",
            clearance: "CLEARED // LEVEL 3"
          },
          {
            id: k(),
            type: "paragraph",
            text: "SECURITY NOTICE: All cyberware exceeding **Class-II Military Spec** must be declared at Terminal Gate 04B prior to boarding."
          }
        ]
      };
    case "receipt":
      return {
        ...h,
        metadata: Ie({
          title: "NIGHT MARKET INVOICE",
          vendorName: "KABUKI NIGHT MARKET // STALL 19",
          vendorAddress: "ALLEY 4, WATSON DISTRICT, NIGHT CITY",
          date: "2045-10-31 01:54",
          currencySymbol: "eb",
          taxRate: 10,
          stampText: "PAID // NO REFUNDS",
          showStamp: !0,
          variant: "thermal"
        }),
        blocks: [
          { id: k(), type: "receipt_item", name: "Militech Heavy Pistol (Used)", qty: 1, unitPrice: 100 },
          { id: k(), type: "receipt_item", name: "Armor-Piercing Slugs (Box)", qty: 2, unitPrice: 100 },
          { id: k(), type: "receipt_item", name: "Scrambler Chip (Burner)", qty: 1, unitPrice: 150 },
          { id: k(), type: "receipt_item", name: "Airhypo + Speedheal Dose", qty: 2, unitPrice: 50 },
          { id: k(), type: "receipt_totals", autoCalculate: !0, taxLabel: "FIXER CUT", manualSubtotal: "550", manualTax: "55", manualTotal: "605" },
          { id: k(), type: "receipt_barcode", transactionId: "NC-KAB-4510-9914", stampText: "PAID // NO REFUNDS", showStamp: !0 }
        ]
      };
    case "newspaper":
      return {
        ...h,
        metadata: Ie({
          title: "The Waterdeep Mirror",
          masthead: "THE NIGHTFALL CHRONICLE",
          issueLine: "VOL. LXXXIV — NO. 219  •  AUTUMN EDITION  •  PRICE: 2 CP",
          date: "FRIDAY, OCTOBER 14",
          variant: "broadsheet",
          multiColumn: !0
        }),
        blocks: [
          {
            id: k(),
            type: "news_lead",
            headline: "MIDNIGHT HEIST AT THE ROYAL APOTHECARY",
            byline: "By Evelyn Mercer, Senior Crime Desk",
            dateline: "NORTH WARD —",
            body: "Constables were baffled early Thursday after an unknown assailant bypassed three arcane wards and emptied the locked specimen vault without tripping a single alarm bell. Only a faint smell of ozone and **charred linen** remained."
          },
          { id: k(), type: "pull_quote", quote: "Whatever climbed out of that skylight didn’t walk on two normal legs.", attribution: "Night Watchman T. Braddock" },
          { id: k(), type: "paragraph", text: "Guild officials insist no dangerous specimens were taken, though witnesses near the canal reported a hooded figure carrying a heavy brass specimen case toward the docks." },
          { id: k(), type: "classified_box", heading: "REWARD FOR LOST LEDGER", body: "Leather-bound anatomical journal lost near Clocktower Lane. Substantial coin offered for prompt, *unopened* return.", contact: "Leave word with the bartender at The Copper Kettle." }
        ]
      };
    case "polaroid":
      return {
        ...h,
        metadata: Ie({
          title: "Evidence Photo #04",
          showCornerTape: !0,
          photoDate: "19 NOV 2045",
          variant: "classic"
        }),
        blocks: [
          { id: k(), type: "polaroid_tape", label: "EXHIBIT A-04", position: "top-center" },
          { id: k(), type: "polaroid_photo", dataUrl: "", foundryPath: "", alt: "Warehouse 9 exterior at dusk", filter: "vintage" },
          { id: k(), type: "polaroid_caption", caption: "Pier 4 — ten minutes before the fixer vanished.", dateStamp: "19 NOV 2045" }
        ]
      };
    case "postcard":
      return {
        ...h,
        metadata: Ie({
          title: "POST CARD",
          postcardLocation: "GREETINGS FROM PACIFICA COAST",
          variant: "linen"
        }),
        blocks: [
          {
            id: k(),
            type: "paragraph",
            text: "Wish you were here—though the neon rain hasn’t stopped since Tuesday. I left the **locker key** taped under booth six at the old diner."
          },
          {
            id: k(),
            type: "paragraph",
            text: "Don’t trust the broker in Watson. Burn this once you memorize the code: ==44-19-RED==. — *M.*"
          },
          {
            id: k(),
            type: "postcard_address_col",
            stampText: "50¢ AIR",
            postmarkCity: "NIGHT CITY",
            postmarkDate: "OCT 19 2045",
            recipientName: "S. Kowalski",
            addressLine1: "Megablock H-08, Apt 114",
            addressLine2: "Japantown, Westbrook",
            addressLine3: "NC 90045"
          }
        ]
      };
    case "evidence":
      return {
        ...h,
        metadata: Ie({
          title: "PHYSICAL EVIDENCE CASE FILE",
          evidenceCaseNo: "EVIDENCE #NC-45-0892",
          evidenceTabLabel: "CASE FILE 0892-B",
          date: "LOGGED: 04 NOV 2045",
          variant: "manila",
          footer: "CHAIN OF CUSTODY FORM 19-C — DO NOT REMOVE FROM ARCHIVE"
        }),
        blocks: [
          {
            id: k(),
            type: "evidence_stamp_header",
            evidenceNo: "EVIDENCE #NC-45-0892",
            caseTitle: "HOMICIDE // PIER 4 WAREHOUSE",
            collectedBy: "Det. R. Ward (Badge #4419)",
            chainStatus: "SEALED — FORENSICS PENDING"
          },
          {
            id: k(),
            type: "paragraph",
            text: "ITEM DESCRIPTION: Cracked Arasaka burner agent recovered from storm drain 12 meters east of the loading bay. SIM tray empty; **dried copper residue** along neural-link jack."
          },
          {
            id: k(),
            type: "memo_redacted_bar",
            prefix: "WITNESS NAME:",
            redactedText: 'INFORMANT "SPARROWS" — PROTECTIVE HOLD',
            classification: "SEALED BY DA"
          }
        ]
      };
    case "telegram":
      return {
        ...h,
        metadata: Ie({
          title: "WESTERN TELEGRAPH & CABLE CO.",
          telegramOffice: "NIGHTFALL CENTRAL WIRE OFFICE",
          telegramWireNo: "WIRE #449 // URGENT",
          date: "OCT 18 — 11:42 PM",
          variant: "western",
          footer: "RECEIVED VIA OVERLAND WIRE — VERIFY SIGNATURE AT COUNTER"
        }),
        blocks: [
          { id: k(), type: "telegram_stop_line", segment: "DO NOT OPEN THE STRONG BOX BEFORE MIDNIGHT", includeStop: !0 },
          { id: k(), type: "telegram_stop_line", segment: "MAGISTRATE AGENTS WATCHING BOTH RIVER FERRIES", includeStop: !0 },
          { id: k(), type: "telegram_stop_line", segment: "MEET AT OLD MILL WITH LANTERN UNLIT", includeStop: !0 }
        ]
      };
    case "brass-alchemy":
      return {
        ...h,
        metadata: Ie({
          title: "Codex of the Crucible",
          subtitle: "Alchemical Formula — Restricted",
          date: "14th of Autumn Tide",
          author: "Master Artificer Orin",
          footer: "ARCHIVE SEAL // BRASS FOUNDRY IV"
        }),
        blocks: [
          { id: k(), type: "paragraph", text: "Combine **three measures of distilled brimstone** with silvered mercury before the furnace cools past amber heat. Do not inhale the vapor." },
          { id: k(), type: "divider", label: "Process Note", style: "ornate" },
          { id: k(), type: "margin_note", label: "Guild Warning", text: "Last apprentice who rushed the tempering cracked the containment alembic." }
        ]
      };
    case "arcane-stone":
      return {
        ...h,
        metadata: Ie({
          title: "Stele of the Astral Gate",
          subtitle: "Runic Translation — Partial",
          date: "Age of First Wards",
          author: "Archivist Lyra",
          footer: "OBSERVATORY VAULT // TRANSLATION 09"
        }),
        blocks: [
          { id: k(), type: "paragraph", text: "When the twin moons align above the spire, speak the **binding cadence** thrice to part the slate veil without waking the wardens." },
          { id: k(), type: "divider", label: "Etched Glyph", style: "ornate" },
          { id: k(), type: "margin_note", label: "Field Annotation", text: "The final vowel has been chiseled away; trace the groove with chalk before reading aloud." }
        ]
      };
    case "obsidian-vault":
      return {
        ...h,
        metadata: Ie({
          title: "Ledger of the Crimson Seal",
          subtitle: "Sanctum Covenant — Sealed",
          date: "Night of the Red Eclipse",
          author: "Lady Vane",
          footer: "OBSIDIAN VAULT // EYES ONLY"
        }),
        blocks: [
          { id: k(), type: "paragraph", text: "Those who cross the threshold after midnight surrender **all claims of blood and title** until the pact debt is settled in full." },
          { id: k(), type: "divider", label: "Clause IV", style: "solid" },
          { id: k(), type: "wax_signature", signerName: "Lady Seraphine Vane", signerTitle: "Keeper of the Vault", sealMonogram: "V" }
        ]
      };
    case "tavern-wood":
      return {
        ...h,
        metadata: Ie({
          title: "Guild Notice Board",
          subtitle: "Posted by Ironhook Outpost",
          date: "Freshly Tacked This Morning",
          author: "Quartermaster Bren",
          footer: "REPORT TO THE HEARTH TABLE FOR PAY"
        }),
        blocks: [
          { id: k(), type: "heading", level: 2, text: "Escort Needed — Old Timber Road" },
          { id: k(), type: "paragraph", text: "Two wagons of salted provisions bound for Millford. **Lantern oil and hot stew included.** Beware wolf tracks near the broken culvert." },
          { id: k(), type: "divider", label: "Bounty Terms", style: "dashed" },
          { id: k(), type: "margin_note", label: "Scrawled Below", text: "Half up front, half on delivery. No fireballs near the kegs." }
        ]
      };
    case "rusted-boiler":
      return {
        ...h,
        metadata: Ie({
          title: "Bulkhead Maintenance Log",
          subtitle: "Pressure Sector 7 — Sub-Deck B",
          date: "CYCLE 219.4",
          author: "Chief Engineer Kovacs",
          footer: "DO NOT VENT AUXILIARY STEAM MANUALLY"
        }),
        blocks: [
          { id: k(), type: "paragraph", text: "Seam oxidation around valve **#B-14** has exceeded tolerance by 18%. Patch welds held during the last dive, but any spike past 420 PSI risks a hull blow." },
          { id: k(), type: "divider", label: "Shift Handoff", style: "dashed" },
          { id: k(), type: "margin_note", label: "Foreman Note", text: "Lockout key is taped behind the coolant gauge until replacement rivets arrive." }
        ]
      };
    case "espionage-microfiche":
      return {
        ...h,
        metadata: Ie({
          title: "Microfiche Reel 44-C",
          subtitle: "Intercepted Diplomatic Cable",
          date: "1978-11-04 // 03:12 ZULU",
          author: "Station Chief Mercer",
          footer: "CLASSIFICATION: BURN AFTER READING"
        }),
        blocks: [
          { id: k(), type: "paragraph", text: "Subject **CARDINAL** crossed the east checkpoint carrying a cedar violin case. Drop confirmed beneath the third bridge arch at 23:00 sharp." },
          { id: k(), type: "divider", label: "Redacted Frame", style: "dotted" },
          { id: k(), type: "memo_redacted_bar", prefix: "HANDLER:", redactedText: "AGENT NIGHTJAR — EMBASSY ANNEX", classification: "EYES ONLY" }
        ]
      };
  }
}
const ev = {
  before: '<section class="secret"><p>',
  after: "</p></section>",
  placeholder: "GM secret text here..."
}, tv = {
  before: "@UUID[Compendium.pack.type.id]{",
  after: "}",
  placeholder: "Label"
}, av = [
  {
    id: "roll_1d20",
    label: "Inline Roll (1d20)",
    shortLabel: "1d20",
    category: "roll",
    description: "Insert [[/r 1d20]] inline roll",
    before: "[[/r ",
    after: "]]",
    placeholder: "1d20"
  },
  {
    id: "roll_1d6",
    label: "Inline Roll (1d6)",
    shortLabel: "1d6",
    category: "roll",
    description: "Insert [[/r 1d6]] inline roll",
    before: "[[/r ",
    after: "]]",
    placeholder: "1d6"
  },
  {
    id: "roll_2d6",
    label: "Inline Roll (2d6)",
    shortLabel: "2d6",
    category: "roll",
    description: "Insert [[/r 2d6]] inline roll",
    before: "[[/r ",
    after: "]]",
    placeholder: "2d6"
  },
  {
    id: "roll_1d100",
    label: "Inline Roll (1d100)",
    shortLabel: "1d100",
    category: "roll",
    description: "Insert [[/r 1d100]] percentile roll",
    before: "[[/r ",
    after: "]]",
    placeholder: "1d100"
  }
], hp = [
  {
    id: "dnd5e_check",
    label: "Ability Check (DEX DC 15)",
    shortLabel: "Check",
    category: "dnd5e",
    description: "Insert dnd5e ability check enricher: [[/check ability=dex dc=15]]",
    before: "[[/check ",
    after: "]]",
    placeholder: "ability=dex dc=15"
  },
  {
    id: "dnd5e_save",
    label: "Saving Throw (CON DC 14)",
    shortLabel: "Save",
    category: "dnd5e",
    description: "Insert dnd5e saving throw enricher: [[/save ability=con dc=14]]",
    before: "[[/save ",
    after: "]]",
    placeholder: "ability=con dc=14"
  },
  {
    id: "dnd5e_damage",
    label: "Damage Roll (2d6 Necrotic)",
    shortLabel: "Damage",
    category: "dnd5e",
    description: "Insert dnd5e damage roll enricher: [[/damage 2d6 type=necrotic]]",
    before: "[[/damage ",
    after: "]]",
    placeholder: "2d6 type=necrotic"
  }
], nv = [
  "prone",
  "poisoned",
  "frightened",
  "blinded",
  "charmed",
  "grappled",
  "incapacitated",
  "invisible",
  "paralyzed",
  "restrained",
  "stunned",
  "unconscious"
].map((l) => ({
  id: `cond_${l}`,
  label: l.charAt(0).toUpperCase() + l.slice(1),
  shortLabel: l,
  category: "condition",
  description: `Insert &Reference[${l}] condition reference`,
  before: "&Reference[",
  after: "]",
  placeholder: l
}));
function lv(l, o, u, h) {
  const f = Math.max(0, Math.min(o, l.length)), j = Math.max(f, Math.min(u, l.length)), H = l.slice(f, j), V = H.length > 0 ? H : h.placeholder, U = `${h.before}${V}${h.after}`, Z = l.slice(0, f) + U + l.slice(j), M = f + h.before.length, p = M + V.length;
  return { nextValue: Z, nextSelectionStart: M, nextSelectionEnd: p };
}
function v(l) {
  return l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function iv(l) {
  const o = l.match(/^@([A-Za-z]+)\[([^\]]+)\](?:\{([^}]+)\})?$/);
  if (o)
    return `<a class="content-link" href="#foundry-sim" onclick="return false">&#x1F4C4; ${v(o[3] || o[2])}</a>`;
  const u = l.match(/^\[\[([^\]]+)\]\]$/);
  if (u)
    return `<a class="inline-roll" href="#foundry-sim" onclick="return false">&#x1F3B2; ${v(u[1])}</a>`;
  const h = l.match(/^&Reference\[([^\]]+)\](?:\{([^}]+)\})?$/i);
  return h ? `<a class="reference-link" href="#foundry-sim" onclick="return false">&#x1F4D6; ${v(h[2] || h[1])}</a>` : v(l);
}
const rv = /<section\s+class=["']secret["'][^>]*>([\s\S]*?)<\/section>/gi, sv = /(@[A-Za-z]+\[[^\]]+\](?:\{[^}]+\})?|\[\[[^\]]+\]\]|&Reference\[[^\]]+\](?:\{[^}]+\})?)/gi;
function mp(l, o) {
  if (!l) return "";
  const u = [], h = (H) => `FND${H}`, f = l.replace(sv, (H) => {
    const V = u.length;
    return u.push(H), h(V);
  });
  let j = v(f);
  return j = j.replace(/`([^`\n]+)`/g, '<code class="dhs-inline-code">$1</code>'), j = j.replace(/\|\|([^|\n]+)\|\|/g, '<span class="dhs-redacted" title="Redacted">$1</span>'), j = j.replace(/==([^=\n]+)==/g, '<mark class="dhs-highlight">$1</mark>'), j = j.replace(/~~([^~\n]+)~~/g, "<del>$1</del>"), j = j.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>"), j = j.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>"), j = j.replace(/\r?\n/g, "<br>"), j = j.replace(/\uE000FND(\d+)\uE001/g, (H, V) => {
    const U = u[Number(V)] ?? "";
    return o != null && o.simulateFoundryLinks ? iv(U) : U;
  }), j;
}
function ov(l, o) {
  if (!l) return "";
  const u = [], h = (H) => `SEC${H}`, f = l.replace(rv, (H, V) => {
    const Z = V.trim().replace(/^<p>([\s\S]*)<\/p>$/i, "$1"), M = mp(Z, o), p = u.length;
    return u.push(`<section class="secret"><p>${M}</p></section>`), h(p);
  });
  return mp(f, o).replace(/\uE000SEC(\d+)\uE001/g, (H, V) => u[Number(V)] ?? "");
}
function dv(l) {
  const u = l.blocks.filter((H) => H.type === "receipt_item").reduce((H, V) => H + (Number(V.qty) || 0) * (Number(V.unitPrice) || 0), 0), h = Number(l.metadata.taxRate) || 0, f = Math.round(u * (h / 100) * 100) / 100, j = Math.round((u + f) * 100) / 100;
  return { subtotal: u, tax: f, total: j };
}
function el(l, o) {
  const u = typeof l == "number" ? l : Number(l), h = Number.isFinite(u) ? u.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) : String(l);
  return o === "$" || o === "€" || o === "£" || o === "¥" ? `${o}${h}` : `${h} ${o}`.trim();
}
function Ap(l) {
  const o = ["dhs-handout", `dhs-theme-${l.theme}`, `dhs-aspect-${l.aspectRatio}`];
  return Ki(l.theme) && o.push("dhs-theme-artifact"), l.metadata.variant && o.push(`dhs-variant-${l.metadata.variant}`), l.theme === "newspaper" && l.metadata.multiColumn && o.push("dhs-news-multicol"), l.effects.scanlines && o.push("dhs-fx-scanlines"), l.effects.paperWear && o.push("dhs-fx-paper-wear"), l.effects.crtFlicker && o.push("dhs-fx-crt-flicker"), l.effects.glitchPulse && o.push("dhs-fx-glitch"), l.effects.anatomicalGrid && o.push("dhs-fx-anatomical-grid"), l.effects.thermalCrinkle && o.push("dhs-fx-thermal-crinkle"), l.effects.subtleTilt && o.push("dhs-fx-tilt"), l.effects.inkStains && o.push("dhs-fx-ink-stains"), l.effects.watermark && o.push("dhs-fx-watermark"), o.join(" ");
}
function _p(l) {
  var u, h, f;
  const o = [`--dhs-scale: ${l.fontScale}`];
  return l.effects.subtleTilt && o.push(`--dhs-tilt: ${l.effects.tiltAngle}deg`), (u = l.colorOverrides) != null && u.accent && o.push(`--dhs-accent: ${l.colorOverrides.accent}`), (h = l.colorOverrides) != null && h.ink && o.push(`--dhs-ink: ${l.colorOverrides.ink}`), (f = l.colorOverrides) != null && f.bgTint && o.push(`--dhs-bg-tint: ${l.colorOverrides.bgTint}`), o.join("; ");
}
function fp(l, o, u, h) {
  return u ? o.trim() ? o.trim() : h && l ? l : "" : l || o.trim() || "";
}
function cv(l) {
  const o = l.metadata;
  switch (l.theme) {
    case "parchment":
      return `<header class="dhs-header dhs-parchment-header">
  ${o.subtitle ? `<div class="dhs-kicker">${v(o.subtitle)}</div>` : ""}
  ${o.title ? `<h1 class="dhs-title">${v(o.title)}</h1>` : ""}
  ${o.date || o.author ? `<div class="dhs-meta-line">${v(o.date)}${o.date && o.author ? " &bull; " : ""}${v(o.author)}</div>` : ""}
  ${o.showWaxSeal ? `<div class="dhs-corner-seal" aria-hidden="true">${v(o.waxSealText || "SEAL")}</div>` : ""}
</header>`;
    case "specimen":
      return `<header class="dhs-header dhs-graft-header">
  <div class="dhs-graft-toprow">
    <span class="dhs-graft-class">${v(o.dossierClassification)}</span>
    <span class="dhs-graft-specimen-stamp">${v(o.specimenId)}</span>
  </div>
  <h1 class="dhs-graft-title">${v(o.title)}</h1>
  ${o.subtitle ? `<div class="dhs-graft-subtitle">${v(o.subtitle)}</div>` : ""}
  ${o.specimenOrigin || o.specimenStatus ? `<div class="dhs-specimen-meta-bar">${o.specimenOrigin ? `<span>ORIGIN: ${v(o.specimenOrigin)}</span>` : ""}${o.specimenStatus ? `<span class="dhs-specimen-status">STATUS: ${v(o.specimenStatus)}</span>` : ""}</div>` : ""}
  ${o.sealCode ? `<div class="dhs-graft-brass-seal" aria-hidden="true">${v(o.sealCode)}</div>` : ""}
</header>`;
    case "wanted":
      return `<header class="dhs-header dhs-wanted-header">
  <div class="dhs-wanted-jurisdiction">${v(o.jurisdiction)}</div>
  <h1 class="dhs-wanted-banner">${v(o.bountyHeader || o.title)}</h1>
</header>`;
    case "blueprint":
      return `<header class="dhs-header dhs-bp-header">
  <div class="dhs-bp-kicker">${v(o.subtitle || "ALCHEMICAL TECHNICAL SCHEMATIC")}</div>
  <h1 class="dhs-bp-title">${v(o.title)}</h1>
</header>`;
    case "bestiary":
      return `<header class="dhs-header dhs-bestiary-header">
  <div>
    <div class="dhs-bestiary-class">${v(o.bestiaryClassification)}</div>
    <h1 class="dhs-bestiary-title">${v(o.title)}</h1>
    ${o.subtitle ? `<div class="dhs-bestiary-sub">${v(o.subtitle)}</div>` : ""}
  </div>
  <span class="dhs-bestiary-page">${v(o.bestiaryPageNo)}</span>
</header>`;
    case "tablet":
      return `<header class="dhs-header dhs-tablet-header">
  ${o.tabletEra ? `<div class="dhs-tablet-era">${v(o.tabletEra)}</div>` : ""}
  <h1 class="dhs-tablet-title">${v(o.title)}</h1>
  ${o.subtitle ? `<div class="dhs-tablet-sub">${v(o.subtitle)}</div>` : ""}
</header>`;
    case "pamphlet":
      return `<header class="dhs-header dhs-pamphlet-header">
  <div class="dhs-pamphlet-issue">${v(o.pamphletIssue)}</div>
  <h1 class="dhs-pamphlet-title">${v(o.title)}</h1>
  ${o.subtitle ? `<div class="dhs-pamphlet-sub">${v(o.subtitle)}</div>` : ""}
</header>`;
    case "ledger":
      return `<header class="dhs-header dhs-ledger-header">
  <div>
    <div class="dhs-ledger-house">${v(o.ledgerHouse)}</div>
    <h1 class="dhs-ledger-title">${v(o.title)}</h1>
  </div>
  <div class="dhs-ledger-meta">
    <div>${v(o.ledgerAuctionDate)}</div>
    <div>${v(o.date)}</div>
  </div>
</header>
<div class="dhs-ledger-colhead" aria-hidden="true"><span>LOT #</span><span>ITEM</span><span>PROVENANCE</span><span style="text-align:right">BID</span></div>`;
    case "crt":
    case "cyber-crt":
      return `<header class="dhs-header dhs-crt-header">
  <div class="dhs-crt-topbar">
    <span class="dhs-crt-title">${v(o.title)}</span>
    <span class="dhs-crt-date">${v(o.date)}</span>
  </div>
  ${o.subtitle ? `<div class="dhs-crt-sub">${v(o.subtitle)}</div>` : ""}
</header>`;
    case "phone":
      return `<header class="dhs-header dhs-phone-header">
  <div class="dhs-phone-statusbar">
    <span>${v(o.carrierTime)}</span>
    <span class="dhs-phone-notch" aria-hidden="true"></span>
    <span>${v(o.signalStrength)} &nbsp; ${v(o.batteryLevel)}</span>
  </div>
  <div class="dhs-phone-contact">
    <div class="dhs-phone-avatar" aria-hidden="true">${v((o.contactName || "U").slice(0, 2).toUpperCase())}</div>
    <div>
      <div class="dhs-phone-name">${v(o.contactName || o.title)}</div>
      ${o.contactStatus ? `<div class="dhs-phone-status">${v(o.contactStatus)}</div>` : ""}
    </div>
  </div>
</header>`;
    case "laptop": {
      const u = (o.tabs || "").split(",").map((h) => h.trim()).filter(Boolean);
      return `<header class="dhs-header dhs-laptop-chrome">
  <div class="dhs-laptop-titlebar">
    <span class="dhs-laptop-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="dhs-laptop-wintitle">${v(o.windowTitle || o.title)}</span>
    <span class="dhs-laptop-winmeta">${v(o.date)}</span>
  </div>
  ${u.length ? `<div class="dhs-laptop-tabs">${u.map((h, f) => `<span class="dhs-laptop-tab${f === 0 ? " is-active" : ""}">${v(h)}</span>`).join("")}</div>` : ""}
  ${o.breadcrumb ? `<div class="dhs-laptop-breadcrumb">${v(o.breadcrumb)}</div>` : ""}
</header>`;
    }
    case "netlog":
      return `<header class="dhs-header dhs-netlog-header">
  <div class="dhs-netlog-top">
    <span class="dhs-netlog-title">${v(o.title)}</span>
    <span class="dhs-netlog-ice-pill">${v(o.iceAlertLabel)}</span>
  </div>
  <div class="dhs-netlog-nodes">${v(o.nodeBreadcrumb)}</div>
  <div class="dhs-netlog-session">
    <span>SESSION: ${v(o.netSessionId)}</span>
    <span>${v(o.date)}</span>
  </div>
</header>`;
    case "memo":
      return `<header class="dhs-header dhs-memo-header">
  <div class="dhs-memo-brand">
    <span class="dhs-memo-title">${v(o.title)}</span>
    <span class="dhs-memo-clearance">${v(o.clearanceLevel)}</span>
  </div>
  ${o.subtitle || o.date ? `<div class="dhs-memo-subbar"><span>${v(o.subtitle)}</span><span>${v(o.date)}</span></div>` : ""}
</header>`;
    case "medical":
      return `<header class="dhs-header dhs-trauma-header">
  <div class="dhs-trauma-top">
    <div>
      <div class="dhs-trauma-brand">${v(o.title)}</div>
      <div class="dhs-trauma-sub">${v(o.subtitle)}</div>
    </div>
    <div class="dhs-trauma-badges">
      <span class="dhs-trauma-plan">${v(o.coveragePlan)}</span>
      <span class="dhs-trauma-id">ID: ${v(o.patientId)}</span>
    </div>
  </div>
  <div class="dhs-trauma-bar">
    <span class="dhs-trauma-evac">${v(o.evacPriority)}</span>
    <span class="dhs-trauma-barcode" aria-hidden="true"></span>
  </div>
</header>`;
    case "holoboard":
      return `<header class="dhs-header dhs-holo-header">
  <div class="dhs-holo-top">
    <span class="dhs-holo-sponsor">${v(o.holoSponsor)}</span>
    <span class="dhs-holo-badge">${v(o.holoBadge)}</span>
  </div>
  <h1 class="dhs-holo-title">${v(o.title)}</h1>
  ${o.subtitle ? `<div class="dhs-holo-sub">${v(o.subtitle)}</div>` : ""}
</header>`;
    case "cctv":
      return `<header class="dhs-header dhs-cctv-header">
  <div>
    <div class="dhs-cctv-cam">${v(o.cctvCamId)}</div>
    <div class="dhs-cctv-loc">${v(o.cctvLocation)}</div>
  </div>
  <div>
    <div class="dhs-cctv-rec"><span class="dhs-cctv-dot" aria-hidden="true"></span><span>REC</span></div>
    <div class="dhs-cctv-tc">${v(o.cctvTimecode)}</div>
  </div>
</header>`;
    case "datashard":
      return `<header class="dhs-header dhs-shard-header">
  <div class="dhs-shard-top">
    <span>${v(o.shardId)}</span>
    <span>${v(o.date)}</span>
  </div>
  <h1 class="dhs-shard-title">${v(o.title)}</h1>
  <div class="dhs-shard-status">${v(o.shardEncryption)}</div>
</header>`;
    case "contract":
      return `<header class="dhs-header dhs-contract-header">
  <div class="dhs-contract-top">
    <span>${v(o.contractFixer)}</span>
    <span>${v(o.contractCode)}</span>
  </div>
  <h1 class="dhs-contract-title">${v(o.title)}</h1>
  ${o.subtitle ? `<div class="dhs-contract-sub">${v(o.subtitle)}</div>` : ""}
</header>`;
    case "pass":
      return `<header class="dhs-header dhs-pass-header">
  <div>
    <div class="dhs-pass-issuer">${v(o.passIssuer)}</div>
    <div style="font-size:0.78em;opacity:0.75">${v(o.date)}</div>
  </div>
  <span class="dhs-pass-class">${v(o.passClass)}</span>
</header>`;
    case "receipt":
      return `<header class="dhs-header dhs-receipt-header">
  <div class="dhs-receipt-vendor">${v(o.vendorName || o.title)}</div>
  ${o.vendorAddress ? `<div class="dhs-receipt-addr">${v(o.vendorAddress)}</div>` : ""}
  ${o.date ? `<div class="dhs-receipt-date">${v(o.date)}</div>` : ""}
  <div class="dhs-receipt-rule" aria-hidden="true"></div>
</header>`;
    case "newspaper":
      return `<header class="dhs-header dhs-news-header">
  <div class="dhs-news-masthead">${v(o.masthead || o.title)}</div>
  <div class="dhs-news-issuebar">
    <span>${v(o.issueLine)}</span>
    <span>${v(o.date)}</span>
  </div>
</header>`;
    case "polaroid":
      return "";
    case "postcard":
      return `<header class="dhs-header dhs-postcard-header">
  <div class="dhs-postcard-title">${v(o.title || "POST CARD")}</div>
  ${o.postcardLocation ? `<div class="dhs-postcard-loc">${v(o.postcardLocation)}</div>` : ""}
</header>`;
    case "evidence":
      return `<div class="dhs-ev-tab" aria-hidden="true">${v(o.evidenceTabLabel || "CASE FILE")}</div>
<header class="dhs-header dhs-ev-header">
  <span class="dhs-ev-title">${v(o.title)}</span>
  <span class="dhs-ev-date">${v(o.date)}</span>
</header>`;
    case "telegram":
      return `<header class="dhs-header dhs-tele-header">
  <div class="dhs-tele-masthead">${v(o.telegramOffice || o.title)}</div>
  <div class="dhs-tele-meta">
    <span>${v(o.telegramWireNo)}</span>
    <span>${v(o.date)}</span>
  </div>
</header>`;
    case "brass-alchemy":
    case "arcane-stone":
    case "obsidian-vault":
    case "tavern-wood":
    case "rusted-boiler":
    case "espionage-microfiche":
      return `<header class="dhs-header dhs-artifact-header">
  ${o.subtitle ? `<div class="dhs-artifact-kicker">${v(o.subtitle)}</div>` : ""}
  ${o.title ? `<h1 class="dhs-artifact-title">${v(o.title)}</h1>` : ""}
  ${o.date || o.author ? `<div class="dhs-artifact-meta">${v(o.date)}${o.date && o.author ? " &bull; " : ""}${v(o.author)}</div>` : ""}
</header>`;
  }
}
function uv(l) {
  const o = l.metadata;
  return l.theme === "crt" || l.theme === "cyber-crt" ? `<footer class="dhs-footer dhs-crt-footer"><span>${v(o.footer || "READY")}</span><span class="dhs-crt-cursor" aria-hidden="true"></span></footer>` : l.theme === "blueprint" ? `<footer class="dhs-footer dhs-bp-titleblock">
  <span>DWG NO:</span><strong>${v(o.blueprintDrawingNo)}</strong>
  <span>SCALE:</span><strong>${v(o.blueprintScale)}</strong>
  <span>DRAWN BY:</span><strong>${v(o.author || "GUILD ARTIFICER")}</strong>
</footer>` : l.theme === "contract" ? `<footer class="dhs-footer dhs-contract-footer">
  <span class="dhs-contract-btn-accept">[ ACCEPT CONTRACT ]</span>
  <span class="dhs-contract-btn-decline">[ DECLINE ]</span>
</footer>` : o.footer ? `<footer class="dhs-footer">${v(o.footer)}</footer>` : "";
}
function Op(l, o, u) {
  const h = o.metadata.currencySymbol || "eb", f = (j) => ov(j, { simulateFoundryLinks: u.simulateFoundryLinks });
  switch (l.type) {
    case "heading": {
      const j = `h${l.level}`;
      return `<${j} class="dhs-block dhs-heading dhs-h${l.level}">${f(l.text)}</${j}>`;
    }
    case "paragraph": {
      const H = /<section\s+class=["']secret["']/i.test(l.text) ? "div" : "p";
      return `<${H} class="dhs-block dhs-paragraph">${f(l.text)}</${H}>`;
    }
    case "divider":
      return `<div class="dhs-block dhs-divider dhs-divider-${l.style}">${l.label ? `<span>${v(l.label)}</span>` : ""}</div>`;
    case "image": {
      const j = fp(l.dataUrl, l.foundryPath, u.forFoundryExport, u.allowBase64);
      return `<figure class="dhs-block dhs-image-slot">${j ? `<img src="${v(j)}" alt="${v(l.caption || "Handout image")}" class="dhs-img dhs-filter-${l.filter}" style="max-height:${l.height}px" />` : `<div class="dhs-img-placeholder" style="height:${Math.min(l.height, 220)}px"><span>${u.forFoundryExport ? "REPLACE_WITH_FOUNDRY_IMAGE_PATH" : "Image Slot — Upload or paste Foundry path"}</span></div>`}${l.caption ? `<figcaption class="dhs-img-caption">${v(l.caption)}</figcaption>` : ""}</figure>`;
    }
    case "gm_secret":
      return `<section class="secret dhs-block dhs-gm-secret">${l.title ? `<p class="dhs-secret-title"><strong>${v(l.title)}</strong></p>` : ""}<p>${f(l.text)}</p></section>`;
    case "wax_signature":
      return `<div class="dhs-block dhs-wax-sig"><div class="dhs-wax-sig-text"><div class="dhs-wax-sig-name">${v(l.signerName)}</div><div class="dhs-wax-sig-title">${v(l.signerTitle)}</div></div><div class="dhs-wax-stamp" aria-hidden="true">${v(l.sealMonogram || "S")}</div></div>`;
    case "margin_note":
      return `<aside class="dhs-block dhs-margin-note">${l.label ? `<div class="dhs-margin-note-label">${v(l.label)}</div>` : ""}<div class="dhs-margin-note-body">${f(l.text)}</div></aside>`;
    case "news_lead":
      return `<article class="dhs-block dhs-news-lead"><h2 class="dhs-news-headline">${v(l.headline)}</h2>${l.byline ? `<div class="dhs-news-byline">${v(l.byline)}</div>` : ""}<p class="dhs-news-body">${l.dateline ? `<strong class="dhs-news-dateline">${v(l.dateline)} </strong>` : ""}${f(l.body)}</p></article>`;
    case "pull_quote":
      return `<blockquote class="dhs-block dhs-pull-quote"><p>&ldquo;${f(l.quote)}&rdquo;</p>${l.attribution ? `<footer>&mdash; ${v(l.attribution)}</footer>` : ""}</blockquote>`;
    case "classified_box":
      return `<div class="dhs-block dhs-classified"><div class="dhs-classified-head">${v(l.heading)}</div><div class="dhs-classified-body">${f(l.body)}</div>${l.contact ? `<div class="dhs-classified-contact">${v(l.contact)}</div>` : ""}</div>`;
    case "crt_command":
      return `<div class="dhs-block dhs-crt-cmd"><div class="dhs-crt-cmd-line"><span class="dhs-crt-prompt">${v(l.prompt)}</span> ${v(l.command)}</div>${l.output ? `<pre class="dhs-crt-output">${v(l.output)}</pre>` : ""}</div>`;
    case "crt_status":
      return `<div class="dhs-block dhs-crt-status dhs-state-${l.state}"><span class="dhs-crt-status-label">${v(l.label)}</span><span class="dhs-crt-status-val">${v(l.value)}</span></div>`;
    case "chat_incoming":
      return `<div class="dhs-block dhs-chat-row is-in">${l.sender ? `<div class="dhs-chat-sender">${v(l.sender)}</div>` : ""}<div class="dhs-chat-bubble">${f(l.text)}</div>${l.time ? `<div class="dhs-chat-time">${v(l.time)}</div>` : ""}</div>`;
    case "chat_outgoing":
      return `<div class="dhs-block dhs-chat-row is-out"><div class="dhs-chat-bubble">${f(l.text)}</div><div class="dhs-chat-time">${v(l.time)}${l.status ? ` &middot; ${v(l.status)}` : ""}</div></div>`;
    case "chat_system":
      return `<div class="dhs-block dhs-chat-system">${v(l.text)}</div>`;
    case "laptop_code":
      return `<div class="dhs-block dhs-laptop-code"><div class="dhs-laptop-code-bar">${v(l.filename)}</div><pre class="dhs-laptop-code-pre"><code>${v(l.code)}</code></pre></div>`;
    case "laptop_terminal":
      return `<div class="dhs-block dhs-laptop-term"><div class="dhs-laptop-term-cwd">${v(l.cwd)}</div><pre class="dhs-laptop-term-out">${v(l.output)}</pre></div>`;
    case "laptop_toast":
      return `<div class="dhs-block dhs-laptop-toast dhs-sev-${l.severity}"><div class="dhs-laptop-toast-title">${v(l.title)}</div><div class="dhs-laptop-toast-msg">${f(l.message)}</div></div>`;
    case "net_packet":
      return `<div class="dhs-block dhs-net-packet dhs-dir-${l.direction.toLowerCase()}"><span class="dhs-net-ts">${v(l.timestamp)}</span><span class="dhs-net-dir">${v(l.direction)}</span><span class="dhs-net-node">${v(l.node)}</span><span class="dhs-net-payload">${f(l.payload)}</span></div>`;
    case "net_ice_banner":
      return `<div class="dhs-block dhs-net-ice dhs-threat-${l.threatLevel.toLowerCase()}"><div class="dhs-net-ice-top"><strong>${v(l.iceName)}</strong><span class="dhs-net-ice-tag">${v(l.threatLevel)}</span></div><div class="dhs-net-ice-desc">${f(l.details)}</div></div>`;
    case "net_hex_line":
      return `<div class="dhs-block dhs-net-hex"><span class="dhs-net-hex-off">${v(l.offset)}</span><span class="dhs-net-hex-bytes">${v(l.hex)}</span><span class="dhs-net-hex-ascii">${v(l.ascii)}</span></div>`;
    case "graft_specimen_row":
      return `<div class="dhs-block dhs-graft-row dhs-sev-${l.severity}"><div class="dhs-graft-cell"><span class="dhs-graft-k">LABEL</span><span class="dhs-graft-v">${v(l.slot)}</span></div><div class="dhs-graft-cell"><span class="dhs-graft-k">ORIGIN / SOURCE</span><span class="dhs-graft-v">${v(l.donor)}</span></div><div class="dhs-graft-cell"><span class="dhs-graft-k">PROPERTY / EFFECT</span><span class="dhs-graft-v">${v(l.spell)}</span></div><div class="dhs-graft-cell dhs-graft-risk"><span class="dhs-graft-k">RISK / SIDE EFFECT</span><span class="dhs-graft-v">${f(l.risk)}</span></div></div>`;
    case "graft_surgical_note":
      return `<div class="dhs-block dhs-graft-note"><div class="dhs-graft-note-head">${v(l.heading)}</div><div class="dhs-graft-note-body">${f(l.text)}</div></div>`;
    case "graft_warning_stamp":
      return `<div class="dhs-block dhs-graft-warning"><div class="dhs-graft-warning-top"><span class="dhs-graft-warning-title">${v(l.title)}</span><span class="dhs-graft-warning-code">${v(l.code)}</span></div><div class="dhs-graft-warning-note">${f(l.note)}</div></div>`;
    case "wanted_reward":
      return `<div class="dhs-block dhs-wanted-reward"><div class="dhs-wanted-reward-label">${v(l.label)}</div><div class="dhs-wanted-reward-amt">${v(l.amount)}</div>${l.condition ? `<div class="dhs-wanted-reward-cond">${v(l.condition)}</div>` : ""}</div>`;
    case "wanted_suspect_row":
      return `<div class="dhs-block dhs-wanted-suspect"><div class="dhs-wanted-alias">${v(l.alias)}</div><div class="dhs-wanted-meta"><strong>Last Seen:</strong> ${v(l.lastSeen)}</div><div class="dhs-wanted-meta"><strong>Charges:</strong> ${f(l.charges)}</div></div>`;
    case "wanted_tear_off": {
      const j = Math.max(2, Math.min(8, Number(l.count) || 5));
      return `<div class="dhs-block dhs-wanted-tearoff">${Array.from({ length: j }, () => `<span class="dhs-tear-tab">${v(l.tabText)}</span>`).join("")}</div>`;
    }
    case "memo_meta_block":
      return `<dl class="dhs-block dhs-memo-meta"><div><dt>FROM:</dt><dd>${v(l.from)}</dd></div><div><dt>TO:</dt><dd>${v(l.to)}</dd></div>${l.cc ? `<div><dt>CC:</dt><dd>${v(l.cc)}</dd></div>` : ""}<div><dt>SUBJECT:</dt><dd><strong>${v(l.subject)}</strong></dd></div>${l.clearance ? `<div><dt>CLEARANCE:</dt><dd class="dhs-memo-meta-clr">${v(l.clearance)}</dd></div>` : ""}</dl>`;
    case "memo_redacted_bar":
      return `<div class="dhs-block dhs-memo-redacted-bar"><span class="dhs-memo-red-prefix">${v(l.prefix)}</span><span class="dhs-redacted">${v(l.redactedText)}</span>${l.classification ? `<span class="dhs-memo-red-tag">${v(l.classification)}</span>` : ""}</div>`;
    case "memo_signature":
      return `<div class="dhs-block dhs-memo-sig"><div class="dhs-memo-sig-name">${v(l.name)}</div><div class="dhs-memo-sig-role">${v(l.role)}</div>${l.disclaimer ? `<p class="dhs-memo-disclaimer">${v(l.disclaimer)}</p>` : ""}</div>`;
    case "trauma_vitals":
      return `<div class="dhs-block dhs-trauma-vitals dhs-status-${l.status.toLowerCase().replace(/\s+/g, "-")}"><div class="dhs-tv-cell"><span>INTEGRITY / HP</span><strong>${v(l.hp)}</strong></div><div class="dhs-tv-cell"><span>CARDIAC PULSE</span><strong>${v(l.pulse)}</strong></div><div class="dhs-tv-cell"><span>CYBERPSYCHOSIS</span><strong>${v(l.cyberpsychosisRisk)}</strong></div><div class="dhs-tv-badge">${v(l.status)}</div></div>`;
    case "trauma_checklist_row":
      return `<div class="dhs-block dhs-trauma-row dhs-cond-${l.condition.toLowerCase()}"><span class="dhs-tr-cat">${v(l.category)}</span><span class="dhs-tr-item">${v(l.item)}</span><span class="dhs-tr-cond">${v(l.condition)}</span></div>`;
    case "trauma_evac_stamp":
      return `<div class="dhs-block dhs-trauma-stamp"><div class="dhs-ts-priority">${v(l.priority)}</div><div class="dhs-ts-meta"><span>ETA: ${v(l.eta)}</span><span>DISPATCH: ${v(l.dispatchCode)}</span></div></div>`;
    case "receipt_item": {
      const j = (Number(l.qty) || 0) * (Number(l.unitPrice) || 0);
      return `<div class="dhs-block dhs-receipt-item"><span class="dhs-ri-name">${v(l.name)}</span><span class="dhs-ri-qty">x${Number(l.qty) || 0}</span><span class="dhs-ri-price">${v(el(j, h))}</span></div>`;
    }
    case "receipt_totals": {
      const j = dv(o), H = l.autoCalculate ? el(j.subtotal, h) : el(l.manualSubtotal, h), V = l.autoCalculate ? el(j.tax, h) : el(l.manualTax, h), U = l.autoCalculate ? el(j.total, h) : el(l.manualTotal, h);
      return `<div class="dhs-block dhs-receipt-totals"><div class="dhs-rt-row"><span>SUBTOTAL</span><span>${v(H)}</span></div><div class="dhs-rt-row"><span>${v(l.taxLabel || "TAX")}${l.autoCalculate ? ` (${o.metadata.taxRate}%)` : ""}</span><span>${v(V)}</span></div><div class="dhs-rt-row is-total"><span>TOTAL DUE</span><span>${v(U)}</span></div></div>`;
    }
    case "receipt_barcode":
      return `<div class="dhs-block dhs-receipt-barcode-wrap">${l.showStamp ? `<div class="dhs-receipt-stamp">${v(l.stampText || "PAID")}</div>` : ""}<div class="dhs-receipt-barcode" aria-hidden="true"></div><div class="dhs-receipt-txid">${v(l.transactionId)}</div></div>`;
    case "polaroid_photo": {
      const j = fp(l.dataUrl, l.foundryPath, u.forFoundryExport, u.allowBase64);
      return `<div class="dhs-block dhs-polaroid-photo-wrap">${j ? `<img src="${v(j)}" alt="${v(l.alt || "Instant photo")}" class="dhs-polaroid-img dhs-filter-${l.filter}" />` : `<div class="dhs-polaroid-placeholder"><span>${u.forFoundryExport ? "REPLACE_WITH_FOUNDRY_IMAGE_PATH" : "Instant Photo — Upload or paste Foundry path"}</span></div>`}</div>`;
    }
    case "polaroid_tape":
      return `<div class="dhs-block dhs-polaroid-tape dhs-tape-${l.position}">${v(l.label)}</div>`;
    case "polaroid_caption":
      return `<div class="dhs-block dhs-polaroid-caption"><div class="dhs-polaroid-cap-text">${f(l.caption)}</div>${l.dateStamp ? `<div class="dhs-polaroid-cap-date">${v(l.dateStamp)}</div>` : ""}</div>`;
    // New v2 Snippet Blocks
    case "blueprint_callout":
      return `<div class="dhs-block dhs-bp-callout"><div class="dhs-bp-pin">${v(l.pinNumber)}</div><div><div class="dhs-bp-comp">${v(l.component)}</div><div class="dhs-bp-spec">${v(l.spec)}</div><div class="dhs-bp-notes">${f(l.notes)}</div></div></div>`;
    case "bestiary_taxonomy":
      return `<div class="dhs-block dhs-bestiary-tax"><div class="dhs-bt-cell"><span class="dhs-bt-k">HABITAT</span><span class="dhs-bt-v">${v(l.habitat)}</span></div><div class="dhs-bt-cell"><span class="dhs-bt-k">THREAT LEVEL</span><span class="dhs-bt-v">${v(l.threat)}</span></div><div class="dhs-bt-cell"><span class="dhs-bt-k">HARVESTABLE COMPONENTS</span><span class="dhs-bt-v">${v(l.components)}</span></div><div class="dhs-bt-cell"><span class="dhs-bt-k">BEHAVIOR</span><span class="dhs-bt-v">${f(l.behavior)}</span></div></div>`;
    case "tablet_epitaph_divider":
      return `<div class="dhs-block dhs-tablet-divider"><span class="dhs-td-orn" aria-hidden="true">${v(l.ornament)}</span><span class="dhs-td-text">${v(l.inscription)}</span></div>`;
    case "pamphlet_sigil_banner":
      return `<div class="dhs-block dhs-pamphlet-banner"><div class="dhs-pb-sigil" aria-hidden="true">${v(l.sigil)}</div><div class="dhs-pb-proc">${v(l.proclamation)}</div>${l.subtext ? `<div class="dhs-pb-sub">${f(l.subtext)}</div>` : ""}</div>`;
    case "ledger_row":
      return `<div class="dhs-block dhs-ledger-row"><span class="dhs-lr-lot">${v(l.lotNumber)}</span><span class="dhs-lr-item">${v(l.item)}</span><span class="dhs-lr-prov">${f(l.provenance)}</span><span class="dhs-lr-bid">${v(l.bid)}</span></div>`;
    case "holo_hazard_banner":
      return `<div class="dhs-block dhs-holo-banner"><div class="dhs-hb-tag">${v(l.tag)}</div><div class="dhs-hb-head">${v(l.headline)}</div>${l.subline ? `<div class="dhs-hb-sub">${f(l.subline)}</div>` : ""}</div>`;
    case "cctv_dialogue_row":
      return `<div class="dhs-block dhs-cctv-row dhs-kind-${l.kind.toLowerCase()}"><span class="dhs-cctv-r-tc">[${v(l.timecode)}]</span><span class="dhs-cctv-r-spk">${v(l.speaker)}:</span><span>${f(l.text)}</span></div>`;
    case "shard_decrypt_bar": {
      const j = Math.max(0, Math.min(100, Number(l.percent) || 0));
      return `<div class="dhs-block dhs-shard-bar dhs-st-${l.status.toLowerCase()}"><div class="dhs-sb-top"><span>${v(l.sectorLabel)} (${j}%)</span><span class="dhs-sb-status">${v(l.status)}</span></div><div class="dhs-sb-track"><div class="dhs-sb-fill" style="width:${j}%"></div></div><div class="dhs-sb-snip">${f(l.snippet)}</div></div>`;
    }
    case "contract_status_pills":
      return `<div class="dhs-block dhs-contract-pills"><div class="dhs-cp-pill is-pay"><span class="dhs-cp-k">PAYOUT</span><span class="dhs-cp-v">${v(l.pay)}</span></div><div class="dhs-cp-pill"><span class="dhs-cp-k">THREAT</span><span class="dhs-cp-v">${v(l.threat)}</span></div><div class="dhs-cp-pill"><span class="dhs-cp-k">LOCATION</span><span class="dhs-cp-v">${v(l.location)}</span></div><div class="dhs-cp-pill"><span class="dhs-cp-k">TARGET INTEL</span><span class="dhs-cp-v">${v(l.target)}</span></div></div>`;
    case "pass_gate_header":
      return `<div class="dhs-block dhs-pass-gate"><div class="dhs-pg-code">${v(l.gateCode)}</div><div><div class="dhs-pg-unit">${v(l.sectorUnit)}</div><div class="dhs-pg-holder">${v(l.holderName)}</div></div><span class="dhs-pg-clr">${v(l.clearance)}</span></div>`;
    case "postcard_address_col":
      return `<div class="dhs-block dhs-postcard-addr"><div class="dhs-pc-top"><div class="dhs-pc-postmark"><span>${v(l.postmarkCity)}</span><span>${v(l.postmarkDate)}</span></div><div class="dhs-pc-stamp">${v(l.stampText)}</div></div><div class="dhs-pc-lines"><div class="dhs-pc-line">${v(l.recipientName)}</div><div class="dhs-pc-line">${v(l.addressLine1)}</div><div class="dhs-pc-line">${v(l.addressLine2)}</div><div class="dhs-pc-line">${v(l.addressLine3)}</div></div></div>`;
    case "evidence_stamp_header":
      return `<div class="dhs-block dhs-ev-stamp-box"><div class="dhs-ev-hole" aria-hidden="true"></div><div><div class="dhs-ev-stamp">${v(l.evidenceNo)}</div><div class="dhs-ev-meta"><div><strong>CASE:</strong> ${v(l.caseTitle)}</div><div><strong>COLLECTED BY:</strong> ${v(l.collectedBy)}</div><div><strong>STATUS:</strong> ${v(l.chainStatus)}</div></div></div></div>`;
    case "telegram_stop_line":
      return `<div class="dhs-block dhs-tele-strip">${f(l.segment)}${l.includeStop ? '<span class="dhs-tele-stop">STOP</span>' : ""}</div>`;
  }
}
function zs(l, o = {}) {
  const u = o.allowBase64ImagesInHtml ?? !1, h = Ap(l), f = _p(l), j = l.effects.watermark && l.metadata.watermarkText ? ` data-watermark="${v(l.metadata.watermarkText)}"` : "", H = Ki(l.theme) ? ` data-artifact-theme="${v(l.theme)}"` : "", V = cv(l), U = l.blocks.map((M) => Op(M, l, { forFoundryExport: !0, allowBase64: u })).join(`
  `), Z = uv(l);
  return `<div class="${h}" style="${f}"${H}${j}>
  ${V}
  <div class="dhs-body">
  ${U}
  </div>
  ${Z}
</div>`;
}
function hv(l, o = {}) {
  return zs(l, o);
}
const mv = `/* Theme: Parchment Scroll */
.dhs-handout.dhs-theme-parchment {
  --dhs-accent: #8b261d;
  --dhs-border: rgba(92, 61, 30, 0.35);
  --dhs-muted: #6b4e31;
  background: linear-gradient(155deg, #f3e4c3 0%, #e7cfa1 52%, #d9ba82 100%);
  color: #2c1e12;
  font-family: 'EB Garamond', Georgia, 'Times New Roman', serif;
  padding: 2.3em 2.2em;
  border: 2px solid #8a643b;
  border-radius: 3px;
  box-shadow: inset 0 0 42px rgba(96, 59, 20, 0.35), 0 12px 30px rgba(0, 0, 0, 0.45);
}
.dhs-handout.dhs-theme-parchment.dhs-variant-royal {
  background: linear-gradient(160deg, #faf3e0 0%, #efe1bd 100%);
  border-color: #a16207;
}
.dhs-handout.dhs-theme-parchment.dhs-variant-charred {
  background: linear-gradient(160deg, #332922 0%, #241c16 100%);
  color: #e7d8c1;
  --dhs-muted: #bba58a;
  --dhs-border: rgba(214, 183, 138, 0.28);
  border-color: #5c4028;
}
.dhs-handout.dhs-theme-parchment .dhs-parchment-header {
  text-align: center;
  padding-bottom: 0.9em;
  margin-bottom: 1.1em;
  border-bottom: 2px double var(--dhs-border);
}
.dhs-handout.dhs-theme-parchment .dhs-kicker {
  font-size: 0.78em;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--dhs-accent);
  margin-bottom: 0.25em;
}
.dhs-handout.dhs-theme-parchment .dhs-title {
  margin: 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 1.75em;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.dhs-handout.dhs-theme-parchment .dhs-meta-line {
  margin-top: 0.35em;
  font-size: 0.85em;
  font-style: italic;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-parchment .dhs-corner-seal {
  position: absolute;
  top: -0.25em;
  right: -0.15em;
  width: 3em;
  height: 3em;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #dc2626, #7f1d1d 70%);
  color: #fef3c7;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 0.72em;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.35);
  border: 2px dashed rgba(254, 243, 199, 0.35);
}
`, fv = `/* Theme: Anatomical Specimen Dossier (.dhs-theme-specimen, alias .dhs-theme-grafted) */
.dhs-handout.dhs-theme-specimen,
.dhs-handout.dhs-theme-grafted {
  --dhs-accent: #d97706;
  --dhs-border: rgba(217, 175, 108, 0.32);
  --dhs-muted: #b5a48b;
  background-color: #1c1814;
  color: #ede0c8;
  font-family: 'EB Garamond', Georgia, serif;
  padding: 1.9em 2em;
  border: 2px solid #8c6637;
  box-shadow: inset 0 0 48px rgba(0, 0, 0, 0.55), 0 14px 36px rgba(0, 0, 0, 0.55);
}
.dhs-handout.dhs-theme-specimen.dhs-variant-blueprint,
.dhs-handout.dhs-theme-grafted.dhs-variant-blueprint {
  --dhs-accent: #38bdf8;
  --dhs-border: rgba(125, 211, 252, 0.32);
  --dhs-muted: #93c5fd;
  background-color: #0e1d30;
  color: #e0f2fe;
  border-color: #38bdf8;
}
.dhs-handout.dhs-theme-specimen .dhs-graft-header,
.dhs-handout.dhs-theme-grafted .dhs-graft-header {
  position: relative;
  padding-bottom: 0.9em;
  margin-bottom: 1.1em;
  border-bottom: 2px double var(--dhs-border);
}
.dhs-handout.dhs-theme-specimen .dhs-graft-toprow,
.dhs-handout.dhs-theme-grafted .dhs-graft-toprow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5em;
  margin-bottom: 0.4em;
}
.dhs-handout.dhs-theme-specimen .dhs-graft-class,
.dhs-handout.dhs-theme-grafted .dhs-graft-class {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7em;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-specimen .dhs-graft-specimen-stamp,
.dhs-handout.dhs-theme-grafted .dhs-graft-specimen-stamp {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74em;
  font-weight: 700;
  padding: 0.16em 0.55em;
  border: 1.5px solid var(--dhs-accent);
  color: var(--dhs-accent);
  letter-spacing: 0.1em;
}
.dhs-handout.dhs-theme-specimen .dhs-graft-title,
.dhs-handout.dhs-theme-grafted .dhs-graft-title {
  margin: 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 1.7em;
  letter-spacing: 0.06em;
}
.dhs-handout.dhs-theme-specimen .dhs-graft-subtitle,
.dhs-handout.dhs-theme-grafted .dhs-graft-subtitle {
  margin-top: 0.2em;
  font-style: italic;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-specimen .dhs-specimen-meta-bar,
.dhs-handout.dhs-theme-grafted .dhs-specimen-meta-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em 1.1em;
  margin-top: 0.55em;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72em;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-specimen .dhs-specimen-status,
.dhs-handout.dhs-theme-grafted .dhs-specimen-status {
  color: var(--dhs-accent);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.dhs-handout.dhs-theme-specimen .dhs-graft-brass-seal,
.dhs-handout.dhs-theme-grafted .dhs-graft-brass-seal {
  position: absolute;
  right: 0;
  bottom: -1.1em;
  padding: 0.25em 0.75em;
  background: linear-gradient(135deg, #b45309, #78350f);
  color: #fef3c7;
  border: 1px solid #f59e0b;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 0.68em;
  font-weight: 700;
  letter-spacing: 0.14em;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.45);
}
`, pv = `/* Theme: Wanted Poster / Bounty Notice */
.dhs-handout.dhs-theme-wanted {
  --dhs-accent: #7c2d12;
  --dhs-border: rgba(67, 40, 24, 0.55);
  --dhs-muted: #5c4028;
  background: linear-gradient(160deg, #e7d3ad 0%, #d4b480 100%);
  color: #27180c;
  font-family: 'EB Garamond', Georgia, serif;
  padding: 1.8em 1.8em 1.2em;
  border: 5px double #3d2412;
  box-shadow: inset 0 0 36px rgba(67, 40, 24, 0.35), 0 14px 32px rgba(0, 0, 0, 0.48);
}
.dhs-handout.dhs-theme-wanted.dhs-variant-frontier {
  background: linear-gradient(160deg, #dec69a 0%, #c6a066 100%);
  border-width: 7px;
}
.dhs-handout.dhs-theme-wanted .dhs-wanted-header {
  text-align: center;
  margin-bottom: 0.9em;
  padding-bottom: 0.65em;
  border-bottom: 3px solid #3d2412;
}
.dhs-handout.dhs-theme-wanted .dhs-wanted-jurisdiction {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 0.76em;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
.dhs-handout.dhs-theme-wanted .dhs-wanted-banner {
  margin: 0.08em 0 0;
  font-family: 'Rye', 'Cinzel', Georgia, serif;
  font-size: 3em;
  line-height: 1;
  letter-spacing: 0.08em;
}
.dhs-handout.dhs-theme-wanted .dhs-footer {
  text-align: center;
  font-family: 'Cinzel', Georgia, serif;
  font-weight: 700;
  letter-spacing: 0.1em;
}
`, gv = `/* Theme: Alchemical Blueprint / Surgical Diagram */
.dhs-handout.dhs-theme-blueprint {
  --dhs-accent: #7dd3fc;
  --dhs-border: rgba(224, 242, 254, 0.42);
  --dhs-muted: rgba(186, 230, 253, 0.8);
  background-color: #0b2d52;
  background-image:
    radial-gradient(circle at 86% 24%, transparent 62px, rgba(224, 242, 254, 0.22) 63px, transparent 64px),
    radial-gradient(circle at 86% 24%, transparent 118px, rgba(224, 242, 254, 0.16) 119px, transparent 120px),
    linear-gradient(rgba(224, 242, 254, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(224, 242, 254, 0.1) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 24px 24px, 24px 24px;
  color: #f0f9ff;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  padding: 1.75em 1.9em 2em;
  border: 2px solid #bae6fd;
  outline: 6px solid #0b2d52;
  box-shadow: inset 0 0 0 1px rgba(240, 249, 255, 0.35), 0 14px 36px rgba(0, 0, 0, 0.55);
}
.dhs-handout.dhs-theme-blueprint.dhs-variant-vellum {
  --dhs-accent: #1d4ed8;
  --dhs-border: rgba(30, 58, 138, 0.35);
  --dhs-muted: #475569;
  background-color: #f5f0e4;
  background-image:
    radial-gradient(circle at 86% 24%, transparent 62px, rgba(30, 58, 138, 0.16) 63px, transparent 64px),
    linear-gradient(rgba(30, 58, 138, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(30, 58, 138, 0.08) 1px, transparent 1px);
  background-size: 100% 100%, 24px 24px, 24px 24px;
  color: #1e293b;
  border-color: #1e3a8a;
  outline-color: #f5f0e4;
}
.dhs-handout.dhs-theme-blueprint .dhs-bp-header {
  padding-bottom: 0.75em;
  margin-bottom: 1em;
  border-bottom: 2px solid var(--dhs-border);
}
.dhs-handout.dhs-theme-blueprint .dhs-bp-kicker {
  font-size: 0.72em;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-blueprint .dhs-bp-title {
  margin: 0.15em 0 0;
  font-size: 1.45em;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.dhs-handout.dhs-theme-blueprint .dhs-bp-titleblock {
  margin-top: 1.2em;
  margin-left: auto;
  width: fit-content;
  min-width: 240px;
  border: 1.5px solid var(--dhs-border);
  background: rgba(5, 22, 42, 0.55);
  display: grid;
  grid-template-columns: auto auto;
  gap: 0.25em 1em;
  padding: 0.55em 0.85em;
  font-size: 0.72em;
  letter-spacing: 0.08em;
}
.dhs-handout.dhs-theme-blueprint.dhs-variant-vellum .dhs-bp-titleblock {
  background: rgba(255, 255, 255, 0.65);
}
`, bv = `/* Theme: Bestiary / Field Guide Page */
.dhs-handout.dhs-theme-bestiary {
  --dhs-accent: #4d7c0f;
  --dhs-border: rgba(63, 52, 37, 0.4);
  --dhs-muted: #5c5346;
  background: linear-gradient(160deg, #faf5e8 0%, #efe6cf 100%);
  color: #29231b;
  font-family: 'EB Garamond', Georgia, serif;
  padding: 1.9em 2em 1.5em;
  border: 3px double #443728;
  box-shadow: inset 0 0 32px rgba(92, 74, 46, 0.2), 0 12px 30px rgba(0, 0, 0, 0.45);
}
.dhs-handout.dhs-theme-bestiary.dhs-variant-botanical {
  --dhs-accent: #166534;
  background: linear-gradient(160deg, #f3f5ea 0%, #e1e6d2 100%);
  border-color: #365314;
}
.dhs-handout.dhs-theme-bestiary .dhs-bestiary-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 0.75em;
  padding-bottom: 0.65em;
  margin-bottom: 1em;
  border-bottom: 2px solid #443728;
}
.dhs-handout.dhs-theme-bestiary .dhs-bestiary-class {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68em;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dhs-accent);
  font-weight: 700;
}
.dhs-handout.dhs-theme-bestiary .dhs-bestiary-title {
  margin: 0.1em 0 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 1.55em;
  letter-spacing: 0.04em;
}
.dhs-handout.dhs-theme-bestiary .dhs-bestiary-sub {
  font-style: italic;
  font-size: 0.9em;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-bestiary .dhs-bestiary-page {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--dhs-muted);
  white-space: nowrap;
}
`, vv = `/* Theme: Gravestone / Stone Tablet Inscription */
.dhs-handout.dhs-theme-tablet {
  --dhs-accent: #a1a1aa;
  --dhs-border: rgba(255, 255, 255, 0.16);
  --dhs-muted: #a1a1aa;
  background:
    radial-gradient(circle at 0% 0%, rgba(54, 83, 20, 0.32) 0%, transparent 28%),
    radial-gradient(circle at 100% 100%, rgba(54, 83, 20, 0.28) 0%, transparent 32%),
    linear-gradient(115deg, transparent 48%, rgba(0, 0, 0, 0.28) 48.3%, rgba(255, 255, 255, 0.08) 48.8%, transparent 49.2%),
    linear-gradient(160deg, #52525b 0%, #3f3f46 48%, #27272a 100%);
  color: #e4e4e7;
  font-family: 'Cinzel', Georgia, serif;
  padding: 2.3em 2.2em;
  border: 6px ridge #52525b;
  border-radius: 6px;
  text-align: center;
  text-shadow: 0 -1px 1px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.18);
  box-shadow: inset 0 0 42px rgba(0, 0, 0, 0.55), 0 16px 36px rgba(0, 0, 0, 0.6);
}
.dhs-handout.dhs-theme-tablet.dhs-variant-obsidian {
  background:
    radial-gradient(circle at 0% 100%, rgba(22, 101, 52, 0.25) 0%, transparent 30%),
    linear-gradient(160deg, #27272a 0%, #18181b 60%, #09090b 100%);
  border-color: #3f3f46;
}
.dhs-handout.dhs-theme-tablet .dhs-tablet-header {
  margin-bottom: 1.2em;
  padding-bottom: 0.8em;
  border-bottom: 2px groove rgba(255, 255, 255, 0.16);
}
.dhs-handout.dhs-theme-tablet .dhs-tablet-era {
  font-size: 0.72em;
  letter-spacing: 0.22em;
  opacity: 0.75;
}
.dhs-handout.dhs-theme-tablet .dhs-tablet-title {
  margin: 0.25em 0 0;
  font-size: 1.7em;
  letter-spacing: 0.12em;
}
.dhs-handout.dhs-theme-tablet .dhs-tablet-sub {
  margin-top: 0.3em;
  font-size: 0.78em;
  letter-spacing: 0.14em;
  opacity: 0.7;
}
`, xv = `/* Theme: Candlelit Cultist Pamphlet */
.dhs-handout.dhs-theme-pamphlet {
  --dhs-accent: #b91c1c;
  --dhs-border: #1c1917;
  --dhs-muted: #57534e;
  background: linear-gradient(165deg, #e7dcc4 0%, #d8c7a3 100%);
  color: #18130f;
  font-family: 'EB Garamond', Georgia, serif;
  padding: 1.85em 1.9em;
  border: 5px solid #18130f;
  box-shadow: inset 0 0 0 3px #e7dcc4, inset 0 0 0 5px #991b1b, 0 14px 32px rgba(0, 0, 0, 0.55);
}
.dhs-handout.dhs-theme-pamphlet.dhs-variant-soot {
  background: linear-gradient(165deg, #d6cfc2 0%, #bfb5a3 100%);
  --dhs-accent: #7f1d1d;
}
.dhs-handout.dhs-theme-pamphlet .dhs-pamphlet-header {
  text-align: center;
  padding-bottom: 0.8em;
  margin-bottom: 1em;
  border-bottom: 3px double #18130f;
}
.dhs-handout.dhs-theme-pamphlet .dhs-pamphlet-issue {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--dhs-accent);
}
.dhs-handout.dhs-theme-pamphlet .dhs-pamphlet-title {
  margin: 0.18em 0 0;
  font-family: 'Rye', 'Cinzel', Georgia, serif;
  font-size: 1.8em;
  line-height: 1.1;
  text-transform: uppercase;
  /* Misaligned red/black offset woodcut ink */
  text-shadow: 2px 1px 0 rgba(185, 28, 28, 0.55);
}
.dhs-handout.dhs-theme-pamphlet .dhs-pamphlet-sub {
  margin-top: 0.35em;
  font-size: 0.82em;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
`, yv = `/* Theme: Auction House / Black-Market Ledger */
.dhs-handout.dhs-theme-ledger {
  --dhs-accent: #991b1b;
  --dhs-border: rgba(120, 113, 108, 0.35);
  --dhs-muted: #57534e;
  background-color: #f6eed8;
  background-image:
    linear-gradient(90deg, transparent 2.1em, rgba(185, 28, 28, 0.4) 2.1em, rgba(185, 28, 28, 0.4) 2.22em, transparent 2.22em),
    repeating-linear-gradient(180deg, transparent 0px, transparent 26px, rgba(59, 130, 246, 0.16) 26px, rgba(59, 130, 246, 0.16) 27px);
  color: #292118;
  font-family: 'EB Garamond', Georgia, serif;
  padding: 1.8em 1.8em 1.6em 2.8em;
  border: 2px solid #856d47;
  box-shadow: inset 0 0 28px rgba(120, 86, 36, 0.2), 0 12px 30px rgba(0, 0, 0, 0.45);
}
.dhs-handout.dhs-theme-ledger.dhs-variant-greenbar {
  background-color: #e9f2e6;
  border-color: #4d7c59;
}
.dhs-handout.dhs-theme-ledger .dhs-ledger-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 0.75em;
  padding-bottom: 0.55em;
  margin-bottom: 0.9em;
  border-bottom: 2px double #991b1b;
}
.dhs-handout.dhs-theme-ledger .dhs-ledger-house {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 0.76em;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #991b1b;
}
.dhs-handout.dhs-theme-ledger .dhs-ledger-title {
  margin: 0.1em 0 0;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 1.45em;
}
.dhs-handout.dhs-theme-ledger .dhs-ledger-meta {
  text-align: right;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7em;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-ledger .dhs-ledger-colhead {
  display: grid;
  grid-template-columns: 78px 1.3fr 1.1fr 82px;
  gap: 0.5em;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #991b1b;
  padding-bottom: 0.35em;
  margin-bottom: 0.35em;
  border-bottom: 1.5px solid rgba(153, 27, 27, 0.45);
}
`, pp = `/* Theme: CRT Terminal (supports canonical 'cyber-crt' and legacy 'crt' alias) */
.dhs-handout.dhs-theme-crt,
.dhs-handout.dhs-theme-cyber-crt {
  --dhs-accent: #4ade80;
  --dhs-border: rgba(74, 222, 128, 0.38);
  --dhs-muted: rgba(74, 222, 128, 0.65);
  background: radial-gradient(ellipse at center, #0a1f12 0%, #040c07 75%, #010402 100%);
  color: #4ade80;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  padding: 1.7em 1.8em;
  border: 3px solid #1f2937;
  border-radius: 14px;
  box-shadow: inset 0 0 48px rgba(0, 0, 0, 0.85), 0 0 24px rgba(34, 197, 94, 0.16);
  text-shadow: 0 0 6px rgba(74, 222, 128, 0.45);
}
.dhs-handout.dhs-theme-crt.dhs-variant-amber,
.dhs-handout.dhs-theme-cyber-crt.dhs-variant-amber {
  --dhs-accent: #fbbf24;
  --dhs-border: rgba(251, 191, 36, 0.38);
  --dhs-muted: rgba(251, 191, 36, 0.68);
  background: radial-gradient(ellipse at center, #1f1404 0%, #0c0701 75%, #050300 100%);
  color: #fbbf24;
  box-shadow: inset 0 0 48px rgba(0, 0, 0, 0.85), 0 0 24px rgba(245, 158, 11, 0.16);
  text-shadow: 0 0 6px rgba(251, 191, 36, 0.45);
}
.dhs-handout.dhs-theme-crt.dhs-variant-cyan,
.dhs-handout.dhs-theme-cyber-crt.dhs-variant-cyan {
  --dhs-accent: #22d3ee;
  --dhs-border: rgba(34, 211, 238, 0.38);
  --dhs-muted: rgba(34, 211, 238, 0.68);
  background: radial-gradient(ellipse at center, #051c24 0%, #020b0f 75%, #010406 100%);
  color: #22d3ee;
  box-shadow: inset 0 0 48px rgba(0, 0, 0, 0.85), 0 0 24px rgba(6, 182, 212, 0.16);
  text-shadow: 0 0 6px rgba(34, 211, 238, 0.45);
}
.dhs-handout.dhs-theme-crt .dhs-crt-header,
.dhs-handout.dhs-theme-cyber-crt .dhs-crt-header {
  padding-bottom: 0.7em;
  margin-bottom: 1em;
  border-bottom: 1px dashed var(--dhs-border);
}
.dhs-handout.dhs-theme-crt .dhs-crt-topbar,
.dhs-handout.dhs-theme-cyber-crt .dhs-crt-topbar {
  display: flex;
  justify-content: space-between;
  gap: 0.75em;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.dhs-handout.dhs-theme-crt .dhs-crt-sub,
.dhs-handout.dhs-theme-cyber-crt .dhs-crt-sub {
  font-size: 0.8em;
  opacity: 0.75;
  margin-top: 0.2em;
}
.dhs-handout.dhs-theme-crt .dhs-crt-footer,
.dhs-handout.dhs-theme-cyber-crt .dhs-crt-footer {
  display: flex;
  align-items: center;
  gap: 0.5em;
  border-top-style: dashed;
}
.dhs-handout.dhs-theme-crt .dhs-crt-cursor,
.dhs-handout.dhs-theme-cyber-crt .dhs-crt-cursor {
  display: inline-block;
  width: 0.65em;
  height: 1.1em;
  background: currentColor;
}
`, Nv = `/* Theme: Smartphone Screen (with mathematically centered Dynamic Island) */
.dhs-handout.dhs-theme-phone {
  --dhs-accent: #3b82f6;
  --dhs-border: rgba(255, 255, 255, 0.12);
  --dhs-muted: #94a3b8;
  background: #0f172a;
  color: #f1f5f9;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  border: 6px solid #1e293b;
  border-radius: 30px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
}
.dhs-handout.dhs-theme-phone.dhs-variant-cyberpunk {
  --dhs-accent: #f43f5e;
  background: linear-gradient(180deg, #0b0714 0%, #130b1f 100%);
  border-color: #f43f5e;
  box-shadow: 0 0 24px rgba(244, 63, 94, 0.25), 0 18px 40px rgba(0, 0, 0, 0.65);
}
.dhs-handout.dhs-theme-phone.dhs-variant-cyberpunk .dhs-chat-row.is-out .dhs-chat-bubble {
  background: linear-gradient(135deg, #e11d48, #be123c);
}
.dhs-handout.dhs-theme-phone.dhs-variant-light {
  background: #f8fafc;
  color: #0f172a;
  border-color: #cbd5e1;
  --dhs-border: rgba(15, 23, 42, 0.12);
  --dhs-muted: #64748b;
}
.dhs-handout.dhs-theme-phone .dhs-phone-header {
  background: rgba(0, 0, 0, 0.24);
  border-bottom: 1px solid var(--dhs-border);
}
.dhs-handout.dhs-theme-phone.dhs-variant-light .dhs-phone-header {
  background: #ffffff;
}
.dhs-handout.dhs-theme-phone .dhs-phone-statusbar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.4em;
  padding: 0.65em 1.1em 0.4em;
  font-size: 0.72em;
  font-weight: 600;
  opacity: 0.9;
}
.dhs-handout.dhs-theme-phone .dhs-phone-statusbar > :first-child {
  justify-self: start;
}
.dhs-handout.dhs-theme-phone .dhs-phone-statusbar > :last-child {
  justify-self: end;
  text-align: right;
  white-space: nowrap;
}
.dhs-handout.dhs-theme-phone .dhs-phone-notch {
  justify-self: center;
  width: 78px;
  height: 18px;
  border-radius: 999px;
  background: #020617;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
}
.dhs-handout.dhs-theme-phone .dhs-phone-contact {
  display: flex;
  align-items: center;
  gap: 0.75em;
  padding: 0.55em 1.1em 0.85em;
}
.dhs-handout.dhs-theme-phone .dhs-phone-avatar {
  width: 2.4em;
  height: 2.4em;
  border-radius: 50%;
  background: var(--dhs-accent);
  color: #fff;
  font-weight: 700;
  font-size: 0.85em;
  display: flex;
  align-items: center;
  justify-content: center;
}
.dhs-handout.dhs-theme-phone .dhs-phone-name { font-weight: 700; font-size: 0.96em; }
.dhs-handout.dhs-theme-phone .dhs-phone-status { font-size: 0.74em; color: var(--dhs-muted); }
.dhs-handout.dhs-theme-phone .dhs-body { padding: 1.1em; }
`, Sv = `/* Theme: Laptop / Desktop OS Window */
.dhs-handout.dhs-theme-laptop {
  --dhs-accent: #6366f1;
  --dhs-border: rgba(148, 163, 184, 0.22);
  --dhs-muted: #94a3b8;
  background: #111827;
  color: #e5e7eb;
  font-family: 'Inter', system-ui, sans-serif;
  border: 1px solid #374151;
  border-radius: 10px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55);
}
.dhs-handout.dhs-theme-laptop.dhs-variant-hacker {
  --dhs-accent: #10b981;
  background: #070b0f;
  border-color: rgba(16, 185, 129, 0.45);
  color: #d1fae5;
}
.dhs-handout.dhs-theme-laptop .dhs-laptop-titlebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75em;
  padding: 0.6em 0.95em;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid var(--dhs-border);
  font-size: 0.8em;
  font-weight: 600;
}
.dhs-handout.dhs-theme-laptop .dhs-laptop-dots { display: inline-flex; gap: 6px; }
.dhs-handout.dhs-theme-laptop .dhs-laptop-dots i { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #4b5563; }
.dhs-handout.dhs-theme-laptop .dhs-laptop-dots i:nth-child(1) { background: #ef4444; }
.dhs-handout.dhs-theme-laptop .dhs-laptop-dots i:nth-child(2) { background: #f59e0b; }
.dhs-handout.dhs-theme-laptop .dhs-laptop-dots i:nth-child(3) { background: #22c55e; }
.dhs-handout.dhs-theme-laptop .dhs-laptop-tabs {
  display: flex;
  gap: 2px;
  padding: 0.35em 0.75em 0;
  background: rgba(0, 0, 0, 0.25);
  border-bottom: 1px solid var(--dhs-border);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74em;
}
.dhs-handout.dhs-theme-laptop .dhs-laptop-tab {
  padding: 0.35em 0.8em;
  border-radius: 5px 5px 0 0;
  opacity: 0.6;
}
.dhs-handout.dhs-theme-laptop .dhs-laptop-tab.is-active {
  background: rgba(255, 255, 255, 0.08);
  opacity: 1;
  border-top: 2px solid var(--dhs-accent);
}
.dhs-handout.dhs-theme-laptop .dhs-laptop-breadcrumb {
  padding: 0.4em 0.95em;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72em;
  color: var(--dhs-muted);
  background: rgba(0, 0, 0, 0.16);
  border-bottom: 1px solid var(--dhs-border);
}
.dhs-handout.dhs-theme-laptop .dhs-body { padding: 1.25em; }
`, wv = `/* Theme: Netrunner Breach Log Readout */
.dhs-handout.dhs-theme-netlog {
  --dhs-accent: #f43f5e;
  --dhs-border: rgba(244, 63, 94, 0.45);
  --dhs-muted: #94a3b8;
  background: #07070c;
  color: #e2e8f0;
  font-family: 'Share Tech Mono', 'JetBrains Mono', monospace;
  padding: 1.4em 1.5em;
  border: 2px solid #f43f5e;
  box-shadow: 0 0 22px rgba(244, 63, 94, 0.18), inset 0 0 36px rgba(6, 182, 212, 0.08);
}
.dhs-handout.dhs-theme-netlog.dhs-variant-cyan {
  --dhs-accent: #06b6d4;
  --dhs-border: rgba(6, 182, 212, 0.5);
  border-color: #06b6d4;
  box-shadow: 0 0 22px rgba(6, 182, 212, 0.2), inset 0 0 36px rgba(244, 63, 94, 0.08);
}
.dhs-handout.dhs-theme-netlog .dhs-netlog-header {
  margin-bottom: 1em;
  padding-bottom: 0.75em;
  border-bottom: 2px solid var(--dhs-accent);
}
.dhs-handout.dhs-theme-netlog .dhs-netlog-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75em;
}
.dhs-handout.dhs-theme-netlog .dhs-netlog-title {
  font-size: 1.25em;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #f8fafc;
}
.dhs-handout.dhs-theme-netlog .dhs-netlog-ice-pill {
  padding: 0.18em 0.6em;
  background: #f43f5e;
  color: #07070c;
  font-weight: 700;
  font-size: 0.76em;
  letter-spacing: 0.1em;
}
.dhs-handout.dhs-theme-netlog .dhs-netlog-nodes {
  margin-top: 0.5em;
  padding: 0.35em 0.65em;
  background: rgba(6, 182, 212, 0.12);
  border-left: 3px solid #06b6d4;
  color: #67e8f9;
  font-size: 0.8em;
  letter-spacing: 0.06em;
}
.dhs-handout.dhs-theme-netlog .dhs-netlog-session {
  display: flex;
  justify-content: space-between;
  margin-top: 0.4em;
  font-size: 0.74em;
  opacity: 0.7;
}
`, Tv = `/* Theme: Corporate Email / Internal Memo */
.dhs-handout.dhs-theme-memo {
  --dhs-accent: #1e293b;
  --dhs-border: #cbd5e1;
  --dhs-muted: #475569;
  background: #f8fafc;
  color: #0f172a;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  padding: 2em 2.1em;
  border: 1px solid #cbd5e1;
  border-top: 6px solid #0f172a;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.42);
}
.dhs-handout.dhs-theme-memo.dhs-variant-classified {
  background: #111827;
  color: #e2e8f0;
  --dhs-border: #334155;
  --dhs-muted: #94a3b8;
  border-color: #334155;
  border-top-color: #dc2626;
}
.dhs-handout.dhs-theme-memo .dhs-memo-header {
  margin-bottom: 1em;
  padding-bottom: 0.7em;
  border-bottom: 2px solid var(--dhs-border);
}
.dhs-handout.dhs-theme-memo .dhs-memo-brand {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75em;
}
.dhs-handout.dhs-theme-memo .dhs-memo-title {
  font-weight: 800;
  font-size: 1.05em;
  letter-spacing: 0.08em;
}
.dhs-handout.dhs-theme-memo .dhs-memo-clearance {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72em;
  font-weight: 700;
  padding: 0.18em 0.55em;
  background: #dc2626;
  color: #fff;
  letter-spacing: 0.08em;
}
.dhs-handout.dhs-theme-memo .dhs-memo-subbar {
  display: flex;
  justify-content: space-between;
  margin-top: 0.35em;
  font-size: 0.76em;
  color: var(--dhs-muted);
}
`, Cv = `/* Theme: Emergency Med-Scan Telemetry Report */
.dhs-handout.dhs-theme-medical {
  --dhs-accent: #dc2626;
  --dhs-border: #e2e8f0;
  --dhs-muted: #64748b;
  background: #ffffff;
  color: #0f172a;
  font-family: 'Inter', system-ui, sans-serif;
  padding: 1.7em 1.8em;
  border: 2px solid #dc2626;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45);
}
.dhs-handout.dhs-theme-medical.dhs-variant-slate {
  background: #0f172a;
  color: #f1f5f9;
  --dhs-border: rgba(148, 163, 184, 0.24);
  --dhs-muted: #94a3b8;
  border-color: #ef4444;
}
.dhs-handout.dhs-theme-medical .dhs-trauma-header {
  margin-bottom: 1em;
  padding-bottom: 0.8em;
  border-bottom: 2px solid #dc2626;
}
.dhs-handout.dhs-theme-medical .dhs-trauma-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75em;
}
.dhs-handout.dhs-theme-medical .dhs-trauma-brand {
  font-weight: 800;
  font-size: 1.25em;
  letter-spacing: 0.08em;
  color: #dc2626;
}
.dhs-handout.dhs-theme-medical .dhs-trauma-sub {
  font-size: 0.76em;
  letter-spacing: 0.08em;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-medical .dhs-trauma-badges {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.22em;
  font-family: 'Share Tech Mono', monospace;
}
.dhs-handout.dhs-theme-medical .dhs-trauma-plan {
  background: #0f172a;
  color: #f8fafc;
  padding: 0.14em 0.55em;
  font-size: 0.74em;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.dhs-handout.dhs-theme-medical.dhs-variant-slate .dhs-trauma-plan {
  background: #f8fafc;
  color: #0f172a;
}
.dhs-handout.dhs-theme-medical .dhs-trauma-id { font-size: 0.76em; opacity: 0.8; }
.dhs-handout.dhs-theme-medical .dhs-trauma-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75em;
  margin-top: 0.7em;
  padding: 0.35em 0.65em;
  background: #dc2626;
  color: #ffffff;
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.8em;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.dhs-handout.dhs-theme-medical .dhs-trauma-barcode {
  width: 78px;
  height: 16px;
  background: repeating-linear-gradient(90deg, #fff 0 2px, transparent 2px 4px, #fff 4px 5px, transparent 5px 8px);
}
`, Ev = `/* Theme: Holoboard / Street Kiosk Poster */
.dhs-handout.dhs-theme-holoboard {
  --dhs-accent: #ec4899;
  --dhs-border: rgba(236, 72, 153, 0.55);
  --dhs-muted: #f472b6;
  background:
    repeating-linear-gradient(-45deg, rgba(250, 204, 21, 0.16) 0 10px, transparent 10px 20px) top / 100% 14px no-repeat,
    repeating-linear-gradient(-45deg, rgba(250, 204, 21, 0.16) 0 10px, transparent 10px 20px) bottom / 100% 14px no-repeat,
    radial-gradient(circle at 80% 15%, rgba(236, 72, 153, 0.22), transparent 55%),
    #0b0a12;
  color: #f8fafc;
  font-family: 'Inter', system-ui, sans-serif;
  padding: 2em 1.8em;
  border: 2px solid #ec4899;
  box-shadow: 0 0 28px rgba(236, 72, 153, 0.28), inset 0 0 24px rgba(6, 182, 212, 0.15);
}
.dhs-handout.dhs-theme-holoboard.dhs-variant-hazard {
  --dhs-accent: #facc15;
  --dhs-border: rgba(250, 204, 21, 0.65);
  --dhs-muted: #fde047;
  border-color: #facc15;
  box-shadow: 0 0 26px rgba(250, 204, 21, 0.22);
}
.dhs-handout.dhs-theme-holoboard .dhs-holo-header {
  margin-bottom: 1.1em;
  padding-bottom: 0.75em;
  border-bottom: 2px solid var(--dhs-accent);
}
.dhs-handout.dhs-theme-holoboard .dhs-holo-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5em;
}
.dhs-handout.dhs-theme-holoboard .dhs-holo-sponsor {
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.74em;
  letter-spacing: 0.14em;
  color: #22d3ee;
}
.dhs-handout.dhs-theme-holoboard .dhs-holo-badge {
  padding: 0.18em 0.65em;
  background: var(--dhs-accent);
  color: #09090b;
  font-weight: 800;
  font-size: 0.72em;
  letter-spacing: 0.1em;
  transform: skewX(-12deg);
}
.dhs-handout.dhs-theme-holoboard .dhs-holo-title {
  margin: 0.25em 0 0;
  font-size: 2.15em;
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  text-shadow: 3px 0 0 rgba(6, 182, 212, 0.55);
}
.dhs-handout.dhs-theme-holoboard .dhs-holo-sub {
  margin-top: 0.25em;
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.85em;
  color: #fde047;
  letter-spacing: 0.12em;
}
`, jv = `/* Theme: Bodycam / Security CCTV Transcript */
.dhs-handout.dhs-theme-cctv {
  --dhs-accent: #ef4444;
  --dhs-border: rgba(228, 228, 231, 0.22);
  --dhs-muted: #a1a1aa;
  background: radial-gradient(ellipse at center, #1c1e22 0%, #111316 70%, #090a0c 100%);
  color: #e4e4e7;
  font-family: 'Share Tech Mono', 'JetBrains Mono', monospace;
  padding: 1.5em 1.65em;
  border: 2px solid #3f3f46;
  box-shadow: inset 0 0 54px rgba(0, 0, 0, 0.78), 0 14px 32px rgba(0, 0, 0, 0.55);
}
.dhs-handout.dhs-theme-cctv.dhs-variant-nightvision {
  background: radial-gradient(ellipse at center, #102418 0%, #07120c 72%, #030805 100%);
  color: #bbf7d0;
  border-color: #166534;
}
.dhs-handout.dhs-theme-cctv .dhs-cctv-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75em;
  padding-bottom: 0.7em;
  margin-bottom: 0.9em;
  border-bottom: 1px solid var(--dhs-border);
}
.dhs-handout.dhs-theme-cctv .dhs-cctv-cam {
  font-weight: 700;
  font-size: 0.95em;
  letter-spacing: 0.1em;
}
.dhs-handout.dhs-theme-cctv .dhs-cctv-loc {
  font-size: 0.74em;
  opacity: 0.72;
  margin-top: 0.15em;
}
.dhs-handout.dhs-theme-cctv .dhs-cctv-rec {
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  font-size: 0.78em;
  font-weight: 700;
  color: #f87171;
  letter-spacing: 0.12em;
}
.dhs-handout.dhs-theme-cctv .dhs-cctv-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #ef4444;
  box-shadow: 0 0 8px #ef4444;
}
.dhs-handout.dhs-theme-cctv .dhs-cctv-tc {
  font-size: 0.74em;
  opacity: 0.75;
  text-align: right;
  margin-top: 0.15em;
}
`, zv = `/* Theme: Corrupted Data Shard / Encrypted File */
.dhs-handout.dhs-theme-datashard {
  --dhs-accent: #f59e0b;
  --dhs-border: rgba(245, 158, 11, 0.38);
  --dhs-muted: #a1a1aa;
  background: #0d0c0a;
  color: #f4f4f5;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  padding: 1.55em 1.65em;
  border: 1.5px solid #f59e0b;
  border-left: 6px solid #f59e0b;
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.55);
}
.dhs-handout.dhs-theme-datashard.dhs-variant-corrupt {
  --dhs-accent: #f43f5e;
  --dhs-border: rgba(244, 63, 94, 0.45);
  border-color: #f43f5e;
}
.dhs-handout.dhs-theme-datashard .dhs-shard-header {
  padding-bottom: 0.75em;
  margin-bottom: 1em;
  border-bottom: 1px dashed var(--dhs-border);
}
.dhs-handout.dhs-theme-datashard .dhs-shard-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5em;
  font-size: 0.76em;
  color: var(--dhs-accent);
  letter-spacing: 0.1em;
}
.dhs-handout.dhs-theme-datashard .dhs-shard-title {
  margin: 0.25em 0 0;
  font-size: 1.25em;
  letter-spacing: 0.06em;
}
.dhs-handout.dhs-theme-datashard .dhs-shard-status {
  margin-top: 0.3em;
  display: inline-block;
  padding: 0.14em 0.5em;
  background: rgba(245, 158, 11, 0.16);
  color: var(--dhs-accent);
  font-size: 0.74em;
  font-weight: 700;
}
`, Av = `/* Theme: Fixer Contract / Gig Dossier */
.dhs-handout.dhs-theme-contract {
  --dhs-accent: #facc15;
  --dhs-border: #3f3f46;
  --dhs-muted: #a1a1aa;
  background: #101014;
  color: #f4f4f5;
  font-family: 'Inter', system-ui, sans-serif;
  padding: 1.7em 1.8em;
  border: 2px solid #facc15;
  box-shadow: 6px 6px 0 rgba(250, 204, 21, 0.25), 0 16px 36px rgba(0, 0, 0, 0.6);
}
.dhs-handout.dhs-theme-contract.dhs-variant-crimson {
  --dhs-accent: #f43f5e;
  border-color: #f43f5e;
  box-shadow: 6px 6px 0 rgba(244, 63, 94, 0.28), 0 16px 36px rgba(0, 0, 0, 0.6);
}
.dhs-handout.dhs-theme-contract .dhs-contract-header {
  padding-bottom: 0.8em;
  margin-bottom: 1em;
  border-bottom: 2px solid var(--dhs-accent);
}
.dhs-handout.dhs-theme-contract .dhs-contract-top {
  display: flex;
  justify-content: space-between;
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.76em;
  letter-spacing: 0.12em;
  color: var(--dhs-accent);
}
.dhs-handout.dhs-theme-contract .dhs-contract-title {
  margin: 0.2em 0 0;
  font-size: 1.65em;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
.dhs-handout.dhs-theme-contract .dhs-contract-sub {
  margin-top: 0.2em;
  font-size: 0.78em;
  letter-spacing: 0.1em;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-contract .dhs-contract-footer {
  margin-top: 1.2em;
  padding-top: 0.8em;
  border-top: 1px solid var(--dhs-border);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65em;
  font-family: 'Share Tech Mono', monospace;
  font-weight: 700;
  text-align: center;
  letter-spacing: 0.12em;
}
.dhs-handout.dhs-theme-contract .dhs-contract-btn-accept {
  padding: 0.5em;
  background: var(--dhs-accent);
  color: #09090b;
}
.dhs-handout.dhs-theme-contract .dhs-contract-btn-decline {
  padding: 0.5em;
  border: 1.5px solid var(--dhs-border);
  color: var(--dhs-muted);
}
`, _v = `/* Theme: Boarding Pass / Megablock Lease (alpha-transparent side notches via mask) */
.dhs-handout.dhs-theme-pass {
  --dhs-accent: #0d9488;
  --dhs-border: rgba(15, 23, 42, 0.2);
  --dhs-muted: #475569;
  background: linear-gradient(90deg, #f8fafc 0%, #f8fafc calc(100% - 46px), #e2e8f0 calc(100% - 46px), #e2e8f0 100%);
  color: #0f172a;
  font-family: 'Inter', system-ui, sans-serif;
  padding: 1.35em 4.1em 1.35em 1.65em;
  border: 1.5px solid #94a3b8;
  border-radius: 10px;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.48);
  -webkit-mask-image:
    radial-gradient(circle 12px at 0% 50%, transparent 98%, #000 100%),
    radial-gradient(circle 12px at 100% 50%, transparent 98%, #000 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    radial-gradient(circle 12px at 0% 50%, transparent 98%, #000 100%),
    radial-gradient(circle 12px at 100% 50%, transparent 98%, #000 100%);
  mask-composite: intersect;
}
.dhs-handout.dhs-theme-pass.dhs-variant-megablock {
  --dhs-accent: #d97706;
  background: linear-gradient(90deg, #18181b 0%, #18181b calc(100% - 46px), #27272a calc(100% - 46px), #27272a 100%);
  color: #f4f4f5;
  --dhs-border: rgba(244, 244, 245, 0.2);
  --dhs-muted: #a1a1aa;
  border-color: #d97706;
}
.dhs-handout.dhs-theme-pass::after {
  content: '';
  position: absolute;
  top: 14px;
  bottom: 14px;
  right: 12px;
  width: 22px;
  background: repeating-linear-gradient(
    180deg,
    currentColor 0 2px,
    transparent 2px 4px,
    currentColor 4px 5px,
    transparent 5px 8px,
    currentColor 8px 11px,
    transparent 11px 13px
  );
  opacity: 0.78;
  pointer-events: none;
}
.dhs-handout.dhs-theme-pass .dhs-pass-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5em;
  padding-bottom: 0.65em;
  margin-bottom: 0.85em;
  border-bottom: 2px dashed var(--dhs-border);
}
.dhs-handout.dhs-theme-pass .dhs-pass-issuer {
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.76em;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--dhs-accent);
}
.dhs-handout.dhs-theme-pass .dhs-pass-class {
  padding: 0.15em 0.55em;
  background: var(--dhs-accent);
  color: #fff;
  font-family: 'Share Tech Mono', monospace;
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.1em;
}
`, Ov = `/* Theme: Digital Receipt / Black-Market Invoice */
.dhs-handout.dhs-theme-receipt {
  --dhs-accent: #18181b;
  --dhs-border: rgba(24, 24, 27, 0.32);
  --dhs-muted: #52525b;
  background: #f7f5ee;
  color: #18181b;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  padding: 1.6em 1.35em 1.8em;
  border-top: 5px dotted #a1a1aa;
  border-bottom: 5px dotted #a1a1aa;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45);
}
.dhs-handout.dhs-theme-receipt.dhs-variant-carbon {
  background: #18181b;
  color: #e4e4e7;
  --dhs-border: rgba(228, 228, 231, 0.25);
  --dhs-muted: #a1a1aa;
  border-color: #52525b;
}
.dhs-handout.dhs-theme-receipt .dhs-receipt-header {
  text-align: center;
  margin-bottom: 0.85em;
}
.dhs-handout.dhs-theme-receipt .dhs-receipt-vendor {
  font-weight: 800;
  font-size: 1.05em;
  letter-spacing: 0.06em;
}
.dhs-handout.dhs-theme-receipt .dhs-receipt-addr,
.dhs-handout.dhs-theme-receipt .dhs-receipt-date {
  font-size: 0.74em;
  color: var(--dhs-muted);
  margin-top: 0.15em;
}
.dhs-handout.dhs-theme-receipt .dhs-receipt-rule {
  margin-top: 0.65em;
  border-top: 2px dashed currentColor;
  opacity: 0.65;
}
`, Rv = `/* Theme: Vintage Newspaper */
.dhs-handout.dhs-theme-newspaper {
  --dhs-accent: #1c1917;
  --dhs-border: rgba(28, 25, 23, 0.45);
  --dhs-muted: #57534e;
  background: #ebe4d5;
  color: #1c1917;
  font-family: 'EB Garamond', Georgia, serif;
  padding: 1.8em 1.9em;
  border: 1px solid #a8a29e;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
}
.dhs-handout.dhs-theme-newspaper.dhs-variant-tabloid {
  background: #dfd8c8;
  border-top: 8px solid #1c1917;
}
.dhs-handout.dhs-theme-newspaper .dhs-news-header {
  text-align: center;
  margin-bottom: 1em;
}
.dhs-handout.dhs-theme-newspaper .dhs-news-masthead {
  font-family: 'UnifrakturMaguntia', 'Cinzel', Georgia, serif;
  font-size: 2.35em;
  line-height: 1.08;
  letter-spacing: 0.02em;
  padding-bottom: 0.15em;
}
.dhs-handout.dhs-theme-newspaper .dhs-news-issuebar {
  display: flex;
  justify-content: space-between;
  gap: 0.75em;
  padding: 0.35em 0.2em;
  border-top: 3px double #1c1917;
  border-bottom: 2px solid #1c1917;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.dhs-handout.dhs-theme-newspaper.dhs-news-multicol .dhs-body {
  display: block;
  column-count: 2;
  column-gap: 1.4em;
  column-rule: 1px solid rgba(28, 25, 23, 0.25);
}
.dhs-handout.dhs-theme-newspaper.dhs-news-multicol .dhs-block {
  margin-bottom: 0.9em;
}
.dhs-handout.dhs-theme-newspaper .dhs-news-lead {
  column-span: all;
  border-bottom: 1px solid rgba(28, 25, 23, 0.3);
  padding-bottom: 0.75em;
}
`, Dv = `/* Theme: Polaroid / Instant Photo */
.dhs-handout.dhs-theme-polaroid {
  --dhs-accent: #52525b;
  --dhs-border: rgba(0, 0, 0, 0.15);
  --dhs-muted: #52525b;
  background: #fafaf9;
  color: #1c1917;
  font-family: 'Inter', system-ui, sans-serif;
  padding: 1.15em 1.15em 2.5em;
  border: 1px solid #e7e5e4;
  border-radius: 2px;
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.55);
}
.dhs-handout.dhs-theme-polaroid.dhs-variant-aged {
  background: #f3ecd9;
  border-color: #d6cba8;
}
.dhs-handout.dhs-theme-polaroid.dhs-variant-noir {
  background: #18181b;
  color: #f4f4f5;
  border-color: #27272a;
  --dhs-muted: #a1a1aa;
}
`, kv = `/* Theme: Vintage Postcard (True 2-Column Split Layout) */
.dhs-handout.dhs-theme-postcard {
  --dhs-accent: #c2410c;
  --dhs-border: rgba(68, 64, 60, 0.38);
  --dhs-muted: #57534e;
  background: linear-gradient(155deg, #f9f3e3 0%, #ede2c6 100%);
  color: #292524;
  font-family: 'Caveat', 'EB Garamond', cursive;
  padding: 1.5em 1.65em;
  border: 2px solid #a8a29e;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.48);
}
.dhs-handout.dhs-theme-postcard.dhs-variant-airmail {
  border: 8px solid transparent;
  background:
    linear-gradient(#f9f3e3, #ede2c6) padding-box,
    repeating-linear-gradient(
      -45deg,
      #dc2626 0 10px,
      #fafaf9 10px 18px,
      #2563eb 18px 28px,
      #fafaf9 28px 36px
    ) border-box;
}
.dhs-handout.dhs-theme-postcard .dhs-postcard-header {
  text-align: center;
  padding-bottom: 0.45em;
  margin-bottom: 0.85em;
  border-bottom: 1.5px solid var(--dhs-border);
  font-family: 'Cinzel', Georgia, serif;
}
.dhs-handout.dhs-theme-postcard .dhs-postcard-title {
  font-size: 1.05em;
  font-weight: 800;
  letter-spacing: 0.28em;
}
.dhs-handout.dhs-theme-postcard .dhs-postcard-loc {
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 0.65em;
  letter-spacing: 0.14em;
  color: var(--dhs-muted);
}
.dhs-handout.dhs-theme-postcard .dhs-body {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 0.85em 1.4em;
  align-items: start;
}
.dhs-handout.dhs-theme-postcard .dhs-body > * {
  grid-column: 1;
}
.dhs-handout.dhs-theme-postcard .dhs-body > *:has(.dhs-postcard-addr),
.dhs-handout.dhs-theme-postcard .dhs-body > .dhs-postcard-addr {
  grid-column: 2;
  grid-row: 1 / span 6;
  border-left: 1.5px solid var(--dhs-border);
  padding-left: 1.2em;
}
.dhs-handout.dhs-theme-postcard .dhs-paragraph {
  font-size: 1.32em;
  line-height: 1.25;
}
`, Mv = `/* Theme: Evidence Tag / Manila Case File */
.dhs-handout.dhs-theme-evidence {
  --dhs-accent: #b91c1c;
  --dhs-border: rgba(120, 88, 44, 0.42);
  --dhs-muted: #57534e;
  background: linear-gradient(160deg, #e9d7b0 0%, #dcc390 100%);
  color: #1c1917;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  padding: 2.35em 1.85em 1.7em;
  border: 2px solid #9a7b47;
  border-radius: 0 8px 6px 6px;
  box-shadow: inset 0 0 28px rgba(120, 80, 20, 0.18), 0 14px 32px rgba(0, 0, 0, 0.48);
}
.dhs-handout.dhs-theme-evidence.dhs-variant-archive {
  background: linear-gradient(160deg, #d6d3cd 0%, #c2beb5 100%);
  border-color: #78716c;
}
.dhs-handout.dhs-theme-evidence .dhs-ev-tab {
  position: absolute;
  top: 0;
  left: 0;
  padding: 0.3em 1.2em;
  background: #c8ad75;
  border-right: 2px solid #9a7b47;
  border-bottom: 2px solid #9a7b47;
  border-bottom-right-radius: 8px;
  font-size: 0.72em;
  font-weight: 800;
  letter-spacing: 0.12em;
}
.dhs-handout.dhs-theme-evidence.dhs-variant-archive .dhs-ev-tab {
  background: #a8a29e;
  border-color: #78716c;
}
.dhs-handout.dhs-theme-evidence .dhs-ev-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5em;
  padding-bottom: 0.65em;
  margin-bottom: 0.9em;
  border-bottom: 2px solid #1c1917;
}
.dhs-handout.dhs-theme-evidence .dhs-ev-title {
  font-size: 1.05em;
  font-weight: 800;
  letter-spacing: 0.08em;
}
.dhs-handout.dhs-theme-evidence .dhs-ev-date {
  font-size: 0.74em;
  color: var(--dhs-muted);
}
`, Lv = `/* Theme: Telegram / Western Dispatch */
.dhs-handout.dhs-theme-telegram {
  --dhs-accent: #854d0e;
  --dhs-border: rgba(68, 52, 28, 0.45);
  --dhs-muted: #5c4b32;
  background: linear-gradient(160deg, #ead8a8 0%, #dfc688 100%);
  color: #261c0f;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  padding: 1.45em 1.65em;
  border: 2px solid #71562c;
  box-shadow: inset 0 0 24px rgba(92, 68, 28, 0.2), 0 12px 28px rgba(0, 0, 0, 0.45);
}
.dhs-handout.dhs-theme-telegram.dhs-variant-cable {
  background: linear-gradient(160deg, #e5e0cf 0%, #d4cdb8 100%);
  border-color: #57534e;
}
.dhs-handout.dhs-theme-telegram .dhs-tele-header {
  text-align: center;
  padding-bottom: 0.65em;
  margin-bottom: 0.9em;
  border-bottom: 3px double #261c0f;
}
.dhs-handout.dhs-theme-telegram .dhs-tele-masthead {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 1.25em;
  font-weight: 800;
  letter-spacing: 0.14em;
}
.dhs-handout.dhs-theme-telegram .dhs-tele-meta {
  display: flex;
  justify-content: space-between;
  margin-top: 0.35em;
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.08em;
}
`, gp = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.075'/%3E%3C/svg%3E")`, Xl = `/* Theme Frame: Tabletop Artifacts Library (--artifact-*) */
:where(.dhs-handout.dhs-theme-brass-alchemy) {
  --artifact-primary: #d4a24c;
  --artifact-accent: #f59e0b;
  --artifact-surface: #1c1712;
  --artifact-text: #f5ead6;
  --artifact-border: #7c5a2b;
  --artifact-font-display: Georgia, 'Palatino Linotype', serif;
  --artifact-font-body: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --artifact-radius: 10px;
}
:where(.dhs-handout.dhs-theme-arcane-stone) {
  --artifact-primary: #8b5cf6;
  --artifact-accent: #38bdf8;
  --artifact-surface: #141521;
  --artifact-text: #e8e7f7;
  --artifact-border: #46436b;
  --artifact-font-display: 'Palatino Linotype', Georgia, serif;
  --artifact-font-body: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --artifact-radius: 10px;
}
:where(.dhs-handout.dhs-theme-obsidian-vault) {
  --artifact-primary: #e11d48;
  --artifact-accent: #fbbf24;
  --artifact-surface: #0d0c12;
  --artifact-text: #f3f1f5;
  --artifact-border: #4b2334;
  --artifact-font-display: Georgia, serif;
  --artifact-font-body: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --artifact-radius: 10px;
}
:where(.dhs-handout.dhs-theme-tavern-wood) {
  --artifact-primary: #b45309;
  --artifact-accent: #d97706;
  --artifact-surface: #2b1b12;
  --artifact-text: #f5e7d0;
  --artifact-border: #6b4423;
  --artifact-font-display: Georgia, 'Palatino Linotype', serif;
  --artifact-font-body: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --artifact-radius: 6px;
}
:where(.dhs-handout.dhs-theme-rusted-boiler) {
  --artifact-primary: #c25934;
  --artifact-accent: #fb923c;
  --artifact-surface: #1a1413;
  --artifact-text: #efe2dc;
  --artifact-border: #6b3b2c;
  --artifact-font-display: system-ui, -apple-system, 'Segoe UI', sans-serif;
  --artifact-font-body: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --artifact-radius: 6px;
}
:where(.dhs-handout.dhs-theme-espionage-microfiche) {
  --artifact-primary: #cbd5e1;
  --artifact-accent: #94a3b8;
  --artifact-surface: #161b22;
  --artifact-text: #e2e8f0;
  --artifact-border: #475569;
  --artifact-font-display: ui-monospace, 'Cascadia Code', Consolas, monospace;
  --artifact-font-body: ui-monospace, 'Cascadia Code', Consolas, monospace;
  --artifact-radius: 3px;
}

.dhs-handout.dhs-theme-artifact {
  --dhs-accent: var(--artifact-accent, #f59e0b);
  --dhs-border: var(--artifact-border, #7c5a2b);
  --dhs-muted: color-mix(in srgb, var(--artifact-text, #f5ead6) 68%, transparent);
  background: var(--artifact-surface, #1c1712);
  color: var(--artifact-text, #f5ead6);
  font-family: var(--artifact-font-body, system-ui, -apple-system, sans-serif);
  padding: 1.9em 2em;
  border: 2px solid var(--artifact-border, #7c5a2b);
  border-radius: var(--artifact-radius, 10px);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--artifact-primary, #d4a24c) 32%, transparent),
    0 18px 42px rgba(0, 0, 0, 0.45);
}
.dhs-handout.dhs-theme-artifact .dhs-artifact-header {
  padding-bottom: 0.85em;
  margin-bottom: 1.1em;
  border-bottom: 1px solid var(--artifact-border, #7c5a2b);
}
.dhs-handout.dhs-theme-artifact .dhs-artifact-kicker {
  font-size: 0.72em;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--artifact-accent, #f59e0b);
  margin-bottom: 0.3em;
}
.dhs-handout.dhs-theme-artifact .dhs-artifact-title {
  font-family: var(--artifact-font-display, Georgia, serif);
  font-size: 1.65em;
  font-weight: 700;
  line-height: 1.2;
  color: var(--artifact-primary, #d4a24c);
  letter-spacing: 0.02em;
}
.dhs-handout.dhs-theme-artifact .dhs-artifact-meta {
  font-size: 0.78em;
  color: var(--dhs-muted);
  margin-top: 0.35em;
  letter-spacing: 0.04em;
}
.dhs-handout.dhs-theme-artifact .dhs-footer {
  border-top-color: var(--artifact-border, #7c5a2b);
  color: var(--dhs-muted);
  font-size: 0.74em;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}`, bp = {
  parchment: mv,
  "brass-alchemy": Xl,
  "arcane-stone": Xl,
  "obsidian-vault": Xl,
  "tavern-wood": Xl,
  specimen: fv,
  wanted: pv,
  blueprint: gv,
  bestiary: bv,
  tablet: vv,
  pamphlet: xv,
  ledger: yv,
  "cyber-crt": pp,
  crt: pp,
  "rusted-boiler": Xl,
  phone: Nv,
  laptop: Sv,
  netlog: wv,
  memo: Tv,
  medical: Cv,
  holoboard: Ev,
  cctv: jv,
  datashard: zv,
  contract: Av,
  pass: _v,
  receipt: Ov,
  newspaper: Rv,
  polaroid: Dv,
  postcard: kv,
  evidence: Mv,
  "espionage-microfiche": Xl,
  telegram: Lv
}, Hv = `/* ==========================================================================
   Diegetic Handout Studio — Scoped Base Styles (.dhs-handout)
   Safe for Foundry VTT Journal Entries (strictly scoped to .dhs-handout)
   ========================================================================== */
.dhs-handout,
.dhs-handout *,
.dhs-handout *::before,
.dhs-handout *::after {
  box-sizing: border-box;
}

/* Strictly scoped Foundry VTT Journal sheet reset */
.dhs-handout h1,
.dhs-handout h2,
.dhs-handout h3,
.dhs-handout p,
.dhs-handout ul,
.dhs-handout ol {
  margin: 0;
  padding: 0;
  border: 0;
  color: inherit;
  font-family: inherit;
  line-height: inherit;
  text-shadow: inherit;
}
.dhs-handout ul,
.dhs-handout ol {
  padding-left: 1.35em;
}
.dhs-handout ul { list-style: disc; }
.dhs-handout ol { list-style: decimal; }
.dhs-handout li { margin: 0.2em 0; }

/* Foundry VTT Links, @UUID Enrichers, &Reference Pills & .secret Blocks */
.dhs-handout a,
.dhs-handout a.content-link,
.dhs-handout a.inline-roll,
.dhs-handout a.roll-link,
.dhs-handout .reference-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25em;
  color: var(--dhs-accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
  background: rgba(128, 128, 128, 0.18);
  background: color-mix(in srgb, var(--dhs-accent) 14%, rgba(128, 128, 128, 0.16));
  border: 1px solid var(--dhs-border);
  border-color: color-mix(in srgb, var(--dhs-accent) 45%, var(--dhs-border));
  border-radius: 4px;
  padding: 0.04em 0.42em;
  font-weight: 600;
  line-height: 1.35;
}
.dhs-handout a:hover,
.dhs-handout a.content-link:hover,
.dhs-handout a.inline-roll:hover,
.dhs-handout a.roll-link:hover,
.dhs-handout .reference-link:hover {
  filter: brightness(1.14);
}
.dhs-handout section.secret,
.dhs-handout .secret {
  position: relative;
  margin: 0.55em 0;
  padding: 0.7em 0.9em;
  border: 1.5px dashed var(--dhs-accent);
  border-left: 4px solid var(--dhs-accent);
  border-radius: 4px;
  background: rgba(128, 128, 128, 0.16);
  background: color-mix(in srgb, var(--dhs-accent) 11%, rgba(128, 128, 128, 0.15));
  color: inherit;
}
.dhs-handout section.secret::before,
.dhs-handout .secret::before {
  content: 'GM SECRET';
  display: inline-block;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 0.65em;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--dhs-accent);
  background: rgba(128, 128, 128, 0.16);
  border: 1px solid color-mix(in srgb, var(--dhs-accent) 45%, transparent);
  border-radius: 3px;
  padding: 0.08em 0.45em;
  margin-bottom: 0.4em;
}
.dhs-handout section.secret .dhs-secret-title {
  margin-bottom: 0.25em;
  font-size: 0.92em;
  color: var(--dhs-accent);
}
.dhs-handout section.secret button.reveal {
  margin-top: 0.45em;
  font-size: 0.78em;
  padding: 0.2em 0.55em;
  border-radius: 3px;
  border: 1px solid var(--dhs-accent);
  color: var(--dhs-accent);
  background: transparent;
  cursor: pointer;
}

.dhs-handout {
  --dhs-scale: 1;
  --dhs-tilt: 0deg;
  --dhs-accent: #b45309;
  --dhs-border: rgba(120, 113, 108, 0.35);
  --dhs-muted: rgba(120, 113, 108, 0.85);
  position: relative;
  width: 100%;
  margin: 0 auto;
  font-size: calc(15px * var(--dhs-scale));
  line-height: 1.55;
  overflow: hidden;
  isolation: isolate;
  word-wrap: break-word;
}

/* Responsive Aspect Containers */
.dhs-handout.dhs-aspect-a4 { max-width: 680px; }
.dhs-handout.dhs-aspect-card { max-width: 620px; }
.dhs-handout.dhs-aspect-square { max-width: 540px; }
.dhs-handout.dhs-aspect-wide { max-width: 820px; }
.dhs-handout.dhs-aspect-mobile { max-width: 390px; }
.dhs-handout.dhs-aspect-receipt { max-width: 350px; }

.dhs-handout .dhs-body {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.9em;
}

.dhs-handout .dhs-header,
.dhs-handout .dhs-footer {
  position: relative;
  z-index: 2;
}

.dhs-handout .dhs-block {
  position: relative;
  margin: 0;
}

/* General Typography & Inline Markup */
.dhs-handout .dhs-heading { margin: 0.25em 0 0.1em; line-height: 1.2; font-weight: 700; }
.dhs-handout .dhs-h1 { font-size: 1.55em; }
.dhs-handout .dhs-h2 { font-size: 1.25em; }
.dhs-handout .dhs-h3 { font-size: 1.05em; text-transform: uppercase; letter-spacing: 0.06em; }
.dhs-handout .dhs-paragraph { margin: 0; }

.dhs-handout .dhs-inline-code {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.88em;
  padding: 0.1em 0.35em;
  border-radius: 3px;
  background: rgba(128, 128, 128, 0.18);
}
.dhs-handout .dhs-highlight {
  background: rgba(250, 204, 21, 0.32);
  color: inherit;
  padding: 0.05em 0.25em;
  border-radius: 2px;
}
.dhs-handout .dhs-redacted {
  display: inline-block;
  background: #09090b;
  color: #09090b;
  padding: 0 0.35em;
  border-radius: 2px;
  user-select: none;
  letter-spacing: 0.02em;
}

/* Dividers */
.dhs-handout .dhs-divider {
  display: flex;
  align-items: center;
  gap: 0.75em;
  margin: 0.4em 0;
  color: var(--dhs-muted);
  font-size: 0.78em;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.dhs-handout .dhs-divider::before,
.dhs-handout .dhs-divider::after { content: ''; flex: 1; border-top: 1px solid var(--dhs-border); }
.dhs-handout .dhs-divider-dashed::before,
.dhs-handout .dhs-divider-dashed::after { border-top-style: dashed; }
.dhs-handout .dhs-divider-dotted::before,
.dhs-handout .dhs-divider-dotted::after { border-top-style: dotted; border-top-width: 2px; }
.dhs-handout .dhs-divider-ornate::before,
.dhs-handout .dhs-divider-ornate::after { border-top-style: double; border-top-width: 3px; }

/* Images & Filters */
.dhs-handout .dhs-image-slot { display: flex; flex-direction: column; align-items: center; gap: 0.4em; }
.dhs-handout .dhs-img { display: block; width: 100%; object-fit: cover; border: 1px solid var(--dhs-border); }
.dhs-handout .dhs-img-placeholder {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1.5em;
  border: 1.5px dashed var(--dhs-border);
  background: rgba(128, 128, 128, 0.08);
  color: var(--dhs-muted);
  font-size: 0.82em;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.dhs-handout .dhs-img-caption { font-size: 0.82em; font-style: italic; color: var(--dhs-muted); text-align: center; }

.dhs-handout .dhs-filter-sepia { filter: sepia(0.75) contrast(1.06) brightness(0.96); }
.dhs-handout .dhs-filter-ink-sketch { filter: grayscale(1) contrast(1.65) brightness(1.05) sepia(0.28); }
.dhs-handout .dhs-filter-halftone { filter: grayscale(1) contrast(1.45) brightness(0.98); }
.dhs-handout .dhs-filter-noir { filter: grayscale(1) contrast(1.35) brightness(0.9); }
.dhs-handout .dhs-filter-crt-tint { filter: grayscale(1) sepia(1) hue-rotate(75deg) saturate(2.5) contrast(1.2); }
.dhs-handout .dhs-filter-vintage { filter: sepia(0.32) contrast(1.08) saturate(0.85) brightness(0.98); }

/* Existing Block Styles */
.dhs-handout .dhs-wax-sig { display: flex; align-items: center; justify-content: space-between; gap: 1em; padding-top: 0.75em; margin-top: 0.4em; border-top: 1px solid var(--dhs-border); }
.dhs-handout .dhs-wax-sig-name { font-weight: 700; font-size: 1.15em; }
.dhs-handout .dhs-wax-sig-title { font-size: 0.85em; font-style: italic; color: var(--dhs-muted); }
.dhs-handout .dhs-wax-stamp { width: 3.1em; height: 3.1em; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #dc2626 0%, #991b1b 55%, #5c0f0f 100%); color: #fde68a; font-family: 'Cinzel', Georgia, serif; font-weight: 800; font-size: 0.95em; display: flex; align-items: center; justify-content: center; border: 2px dashed rgba(254, 215, 170, 0.35); box-shadow: 0 3px 8px rgba(0, 0, 0, 0.35), inset 0 2px 4px rgba(255, 255, 255, 0.22); flex-shrink: 0; }

.dhs-handout .dhs-margin-note { padding: 0.65em 0.9em; border-left: 3px solid var(--dhs-accent); background: rgba(128, 128, 128, 0.08); font-style: italic; }
.dhs-handout .dhs-margin-note-label { font-style: normal; font-size: 0.75em; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.25em; color: var(--dhs-accent); }

.dhs-handout .dhs-news-lead { break-inside: avoid; }
.dhs-handout .dhs-news-headline { margin: 0 0 0.2em; font-size: 1.35em; line-height: 1.15; font-weight: 800; text-transform: uppercase; }
.dhs-handout .dhs-news-byline { font-size: 0.78em; text-transform: uppercase; letter-spacing: 0.08em; color: var(--dhs-muted); margin-bottom: 0.45em; border-bottom: 1px solid var(--dhs-border); padding-bottom: 0.25em; }
.dhs-handout .dhs-news-body { margin: 0; text-align: justify; }

.dhs-handout .dhs-pull-quote { margin: 0.2em 0; padding: 0.7em 1em; border-top: 2px solid currentColor; border-bottom: 2px solid currentColor; text-align: center; font-style: italic; font-size: 1.08em; break-inside: avoid; }
.dhs-handout .dhs-pull-quote p { margin: 0; }
.dhs-handout .dhs-pull-quote footer { margin-top: 0.35em; font-size: 0.76em; font-style: normal; text-transform: uppercase; letter-spacing: 0.08em; opacity: 0.8; }

.dhs-handout .dhs-classified { border: 2px solid currentColor; padding: 0.65em 0.8em; background: rgba(128, 128, 128, 0.06); break-inside: avoid; }
.dhs-handout .dhs-classified-head { font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; text-align: center; border-bottom: 1px solid var(--dhs-border); padding-bottom: 0.25em; margin-bottom: 0.35em; }
.dhs-handout .dhs-classified-contact { margin-top: 0.35em; font-size: 0.85em; font-weight: 700; text-align: center; }

.dhs-handout .dhs-crt-cmd { font-family: 'JetBrains Mono', ui-monospace, monospace; }
.dhs-handout .dhs-crt-prompt { font-weight: 700; opacity: 0.85; }
.dhs-handout .dhs-crt-output { margin: 0.35em 0 0; padding: 0.5em 0.7em; background: rgba(128, 128, 128, 0.1); border-left: 2px solid currentColor; white-space: pre-wrap; font-family: inherit; font-size: 0.9em; }

.dhs-handout .dhs-crt-status { display: flex; justify-content: space-between; align-items: center; gap: 0.75em; padding: 0.4em 0.65em; border: 1px solid var(--dhs-border); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 0.86em; }
.dhs-handout .dhs-crt-status.dhs-state-warn { border-color: #f59e0b; color: #fbbf24; }
.dhs-handout .dhs-crt-status.dhs-state-crit { border-color: #ef4444; color: #f87171; background: rgba(239, 68, 68, 0.1); }
.dhs-handout .dhs-crt-status-val { font-weight: 700; }

.dhs-handout .dhs-chat-row { display: flex; flex-direction: column; max-width: 84%; }
.dhs-handout .dhs-chat-row.is-in { align-self: flex-start; }
.dhs-handout .dhs-chat-row.is-out { align-self: flex-end; align-items: flex-end; }
.dhs-handout .dhs-chat-sender { font-size: 0.72em; font-weight: 600; opacity: 0.7; margin: 0 0 0.2em 0.4em; }
.dhs-handout .dhs-chat-bubble { padding: 0.6em 0.85em; border-radius: 14px; background: rgba(128, 128, 128, 0.2); line-height: 1.4; }
.dhs-handout .dhs-chat-row.is-in .dhs-chat-bubble { border-bottom-left-radius: 4px; }
.dhs-handout .dhs-chat-row.is-out .dhs-chat-bubble { border-bottom-right-radius: 4px; background: #2563eb; color: #ffffff; }
.dhs-handout .dhs-chat-time { font-size: 0.68em; opacity: 0.6; margin-top: 0.2em; padding: 0 0.35em; }
.dhs-handout .dhs-chat-system { align-self: center; font-size: 0.7em; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.25em 0.75em; border-radius: 999px; background: rgba(128, 128, 128, 0.18); opacity: 0.85; text-align: center; }

.dhs-handout .dhs-laptop-code { border: 1px solid var(--dhs-border); border-radius: 6px; overflow: hidden; }
.dhs-handout .dhs-laptop-code-bar { padding: 0.35em 0.7em; font-family: 'JetBrains Mono', monospace; font-size: 0.78em; background: rgba(128, 128, 128, 0.16); border-bottom: 1px solid var(--dhs-border); }
.dhs-handout .dhs-laptop-code-pre { margin: 0; padding: 0.7em; font-family: 'JetBrains Mono', monospace; font-size: 0.84em; white-space: pre-wrap; background: rgba(0, 0, 0, 0.24); }
.dhs-handout .dhs-laptop-term { border: 1px solid var(--dhs-border); border-radius: 6px; background: rgba(0, 0, 0, 0.35); padding: 0.6em 0.8em; font-family: 'JetBrains Mono', monospace; font-size: 0.82em; }
.dhs-handout .dhs-laptop-term-cwd { opacity: 0.65; margin-bottom: 0.3em; font-size: 0.9em; }
.dhs-handout .dhs-laptop-term-out { margin: 0; white-space: pre-wrap; font-family: inherit; }
.dhs-handout .dhs-laptop-toast { padding: 0.65em 0.85em; border-radius: 6px; border-left: 4px solid #3b82f6; background: rgba(59, 130, 246, 0.12); }
.dhs-handout .dhs-laptop-toast.dhs-sev-warning { border-left-color: #f59e0b; background: rgba(245, 158, 11, 0.14); }
.dhs-handout .dhs-laptop-toast.dhs-sev-error { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.15); }
.dhs-handout .dhs-laptop-toast-title { font-weight: 700; font-size: 0.9em; margin-bottom: 0.15em; }
.dhs-handout .dhs-laptop-toast-msg { font-size: 0.86em; opacity: 0.92; }

.dhs-handout .dhs-net-packet { display: grid; grid-template-columns: auto auto minmax(110px, auto) 1fr; gap: 0.5em; align-items: baseline; padding: 0.42em 0.6em; border-left: 3px solid #06b6d4; background: rgba(6, 182, 212, 0.07); font-family: 'Share Tech Mono', 'JetBrains Mono', monospace; font-size: 0.84em; }
.dhs-handout .dhs-net-packet.dhs-dir-err { border-left-color: #f43f5e; background: rgba(244, 63, 94, 0.12); }
.dhs-handout .dhs-net-ts { opacity: 0.65; }
.dhs-handout .dhs-net-dir { font-weight: 700; padding: 0.05em 0.35em; border: 1px solid currentColor; font-size: 0.82em; }
.dhs-handout .dhs-net-node { font-weight: 700; color: #22d3ee; }
.dhs-handout .dhs-net-packet.dhs-dir-err .dhs-net-node { color: #fb7185; }
.dhs-handout .dhs-net-ice { padding: 0.7em 0.9em; border: 1px solid #f43f5e; background: rgba(244, 63, 94, 0.14); font-family: 'Share Tech Mono', 'JetBrains Mono', monospace; }
.dhs-handout .dhs-net-ice-top { display: flex; justify-content: space-between; align-items: center; gap: 0.5em; margin-bottom: 0.25em; color: #fda4af; }
.dhs-handout .dhs-net-ice-tag { padding: 0.1em 0.45em; background: #f43f5e; color: #09090b; font-weight: 700; font-size: 0.78em; letter-spacing: 0.08em; }
.dhs-handout .dhs-net-ice-desc { font-size: 0.86em; }
.dhs-handout .dhs-net-hex { display: flex; flex-wrap: wrap; gap: 0.75em; padding: 0.35em 0.6em; background: rgba(255, 255, 255, 0.04); border: 1px dashed rgba(244, 63, 94, 0.35); font-family: 'JetBrains Mono', monospace; font-size: 0.78em; }
.dhs-handout .dhs-net-hex-off { color: #f43f5e; font-weight: 700; }
.dhs-handout .dhs-net-hex-bytes { color: #67e8f9; letter-spacing: 0.05em; }
.dhs-handout .dhs-net-hex-ascii { opacity: 0.7; margin-left: auto; }

.dhs-handout .dhs-graft-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.55em; padding: 0.75em; border: 1px solid rgba(217, 119, 6, 0.45); border-left: 4px solid #d97706; background: rgba(255, 248, 231, 0.04); }
.dhs-handout .dhs-graft-row.dhs-sev-critical { border-left-color: #dc2626; background: rgba(220, 38, 38, 0.08); }
.dhs-handout .dhs-graft-row.dhs-sev-stable { border-left-color: #10b981; }
.dhs-handout .dhs-graft-cell { display: flex; flex-direction: column; gap: 0.12em; }
.dhs-handout .dhs-graft-k { font-family: 'JetBrains Mono', monospace; font-size: 0.66em; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.7; }
.dhs-handout .dhs-graft-v { font-size: 0.94em; font-weight: 600; }
.dhs-handout .dhs-graft-risk .dhs-graft-v { font-weight: 400; font-style: italic; }
.dhs-handout .dhs-graft-note { padding: 0.7em 0.9em; border: 1px dashed rgba(217, 119, 6, 0.5); background: rgba(217, 119, 6, 0.07); }
.dhs-handout .dhs-graft-note-head { font-family: 'Cinzel', Georgia, serif; font-size: 0.85em; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.25em; color: #f59e0b; }
.dhs-handout .dhs-graft-warning { padding: 0.7em 0.9em; border: 2px solid #dc2626; background: rgba(153, 27, 27, 0.18); text-transform: uppercase; }
.dhs-handout .dhs-graft-warning-top { display: flex; justify-content: space-between; align-items: center; gap: 0.5em; font-family: 'JetBrains Mono', monospace; font-weight: 700; color: #fca5a5; margin-bottom: 0.2em; }
.dhs-handout .dhs-graft-warning-code { font-size: 0.75em; padding: 0.1em 0.45em; border: 1px solid #f87171; }
.dhs-handout .dhs-graft-warning-note { text-transform: none; font-size: 0.88em; }

.dhs-handout .dhs-wanted-reward { text-align: center; padding: 0.75em 1em; border-top: 3px double currentColor; border-bottom: 3px double currentColor; background: rgba(120, 53, 15, 0.08); }
.dhs-handout .dhs-wanted-reward-label { font-family: 'Cinzel', Georgia, serif; font-size: 0.85em; letter-spacing: 0.22em; font-weight: 700; }
.dhs-handout .dhs-wanted-reward-amt { font-family: 'Rye', 'Cinzel', Georgia, serif; font-size: 1.75em; line-height: 1.15; margin: 0.1em 0; }
.dhs-handout .dhs-wanted-reward-cond { font-size: 0.8em; font-style: italic; opacity: 0.85; }
.dhs-handout .dhs-wanted-suspect { text-align: center; padding: 0.35em 0.5em; }
.dhs-handout .dhs-wanted-alias { font-family: 'Cinzel', Georgia, serif; font-size: 1.3em; font-weight: 800; letter-spacing: 0.04em; margin-bottom: 0.25em; }
.dhs-handout .dhs-wanted-meta { font-size: 0.92em; margin-top: 0.15em; }
.dhs-handout .dhs-wanted-tearoff { display: grid; grid-template-columns: repeat(auto-fit, minmax(54px, 1fr)); margin-top: 0.6em; border-top: 2px dashed currentColor; padding-top: 0.45em; }
.dhs-handout .dhs-tear-tab { writing-mode: vertical-rl; text-orientation: mixed; padding: 0.55em 0.25em; border-right: 1px dashed currentColor; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 0.68em; font-weight: 700; letter-spacing: 0.05em; min-height: 82px; display: flex; align-items: center; justify-content: center; }
.dhs-handout .dhs-tear-tab:last-child { border-right: none; }

.dhs-handout .dhs-memo-meta { margin: 0; padding: 0.7em 0.9em; border: 1px solid var(--dhs-border); background: rgba(128, 128, 128, 0.07); display: flex; flex-direction: column; gap: 0.28em; font-size: 0.88em; }
.dhs-handout .dhs-memo-meta > div { display: grid; grid-template-columns: 92px 1fr; gap: 0.5em; }
.dhs-handout .dhs-memo-meta dt { font-weight: 700; opacity: 0.7; font-size: 0.88em; letter-spacing: 0.06em; }
.dhs-handout .dhs-memo-meta dd { margin: 0; }
.dhs-handout .dhs-memo-meta-clr { color: #dc2626; font-weight: 700; letter-spacing: 0.06em; }
.dhs-handout .dhs-memo-redacted-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5em; padding: 0.5em 0.75em; border-left: 3px solid #dc2626; background: rgba(220, 38, 38, 0.07); font-family: 'JetBrains Mono', monospace; font-size: 0.84em; }
.dhs-handout .dhs-memo-red-prefix { font-weight: 700; }
.dhs-handout .dhs-memo-red-tag { margin-left: auto; font-size: 0.76em; color: #dc2626; font-weight: 700; }
.dhs-handout .dhs-memo-sig { margin-top: 0.4em; padding-top: 0.7em; border-top: 1px solid var(--dhs-border); }
.dhs-handout .dhs-memo-sig-name { font-weight: 700; }
.dhs-handout .dhs-memo-sig-role { font-size: 0.85em; opacity: 0.75; }
.dhs-handout .dhs-memo-disclaimer { margin: 0.65em 0 0; font-size: 0.72em; line-height: 1.4; opacity: 0.65; }

.dhs-handout .dhs-trauma-vitals { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) auto; gap: 0.55em; align-items: center; padding: 0.7em; border: 1.5px solid #dc2626; background: rgba(220, 38, 38, 0.07); font-family: 'Share Tech Mono', 'JetBrains Mono', monospace; }
.dhs-handout .dhs-tv-cell { display: flex; flex-direction: column; }
.dhs-handout .dhs-tv-cell span { font-size: 0.68em; opacity: 0.72; letter-spacing: 0.08em; }
.dhs-handout .dhs-tv-cell strong { font-size: 0.96em; }
.dhs-handout .dhs-tv-badge { padding: 0.25em 0.6em; background: #dc2626; color: #fff; font-weight: 700; font-size: 0.78em; letter-spacing: 0.08em; }
.dhs-handout .dhs-trauma-vitals.dhs-status-stable { border-color: #16a34a; background: rgba(22, 163, 74, 0.08); }
.dhs-handout .dhs-trauma-vitals.dhs-status-stable .dhs-tv-badge { background: #16a34a; }
.dhs-handout .dhs-trauma-row { display: grid; grid-template-columns: 105px 1fr auto; gap: 0.6em; align-items: center; padding: 0.48em 0.65em; border-bottom: 1px solid var(--dhs-border); font-size: 0.88em; }
.dhs-handout .dhs-tr-cat { font-family: 'Share Tech Mono', monospace; font-size: 0.8em; font-weight: 700; opacity: 0.75; }
.dhs-handout .dhs-tr-cond { font-family: 'Share Tech Mono', monospace; font-size: 0.76em; font-weight: 700; padding: 0.12em 0.45em; border-radius: 3px; }
.dhs-handout .dhs-trauma-row.dhs-cond-nominal .dhs-tr-cond { background: rgba(22, 163, 74, 0.18); color: #15803d; }
.dhs-handout .dhs-trauma-row.dhs-cond-damaged .dhs-tr-cond { background: rgba(217, 119, 6, 0.2); color: #b45309; }
.dhs-handout .dhs-trauma-row.dhs-cond-critical .dhs-tr-cond { background: rgba(220, 38, 38, 0.2); color: #dc2626; }
.dhs-handout .dhs-trauma-stamp { border: 2px solid #dc2626; padding: 0.65em 0.9em; text-align: center; font-family: 'Share Tech Mono', monospace; }
.dhs-handout .dhs-ts-priority { font-weight: 700; font-size: 1.05em; color: #dc2626; letter-spacing: 0.1em; }
.dhs-handout .dhs-ts-meta { display: flex; justify-content: space-between; margin-top: 0.3em; font-size: 0.8em; opacity: 0.82; }

.dhs-handout .dhs-receipt-item { display: grid; grid-template-columns: 1fr auto auto; gap: 0.6em; font-family: 'JetBrains Mono', monospace; font-size: 0.86em; padding: 0.2em 0; border-bottom: 1px dotted var(--dhs-border); }
.dhs-handout .dhs-ri-qty { opacity: 0.72; }
.dhs-handout .dhs-ri-price { font-weight: 700; text-align: right; }
.dhs-handout .dhs-receipt-totals { margin-top: 0.35em; padding-top: 0.5em; border-top: 2px dashed currentColor; font-family: 'JetBrains Mono', monospace; font-size: 0.88em; display: flex; flex-direction: column; gap: 0.22em; }
.dhs-handout .dhs-rt-row { display: flex; justify-content: space-between; }
.dhs-handout .dhs-rt-row.is-total { font-weight: 800; font-size: 1.12em; padding-top: 0.3em; margin-top: 0.2em; border-top: 1px solid currentColor; }
.dhs-handout .dhs-receipt-barcode-wrap { position: relative; display: flex; flex-direction: column; align-items: center; gap: 0.35em; padding-top: 0.75em; }
.dhs-handout .dhs-receipt-barcode { width: 82%; height: 36px; background: repeating-linear-gradient(90deg, currentColor 0px, currentColor 2px, transparent 2px, transparent 4px, currentColor 4px, currentColor 5px, transparent 5px, transparent 8px, currentColor 8px, currentColor 11px, transparent 11px, transparent 13px); opacity: 0.88; }
.dhs-handout .dhs-receipt-txid { font-family: 'JetBrains Mono', monospace; font-size: 0.72em; letter-spacing: 0.16em; opacity: 0.75; }
.dhs-handout .dhs-receipt-stamp { position: absolute; top: 0.15em; right: 0.4em; transform: rotate(-11deg); border: 2.5px solid #dc2626; color: #dc2626; padding: 0.15em 0.55em; font-family: 'JetBrains Mono', monospace; font-weight: 800; font-size: 0.82em; letter-spacing: 0.1em; opacity: 0.86; background: rgba(255, 255, 255, 0.55); }

.dhs-handout .dhs-polaroid-photo-wrap { width: 100%; aspect-ratio: 1 / 1; background: #18181b; overflow: hidden; border: 1px solid rgba(0, 0, 0, 0.15); }
.dhs-handout .dhs-polaroid-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.dhs-handout .dhs-polaroid-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 1.5em; text-align: center; color: #a1a1aa; font-family: 'JetBrains Mono', monospace; font-size: 0.8em; text-transform: uppercase; background: radial-gradient(circle at 50% 45%, #27272a 0%, #111114 100%); }
.dhs-handout .dhs-polaroid-tape { align-self: center; padding: 0.22em 1.2em; background: rgba(245, 232, 184, 0.78); color: #44403c; font-family: 'JetBrains Mono', monospace; font-size: 0.7em; font-weight: 700; letter-spacing: 0.12em; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.16); transform: rotate(-1.5deg); margin-bottom: -0.35em; z-index: 4; }
.dhs-handout .dhs-polaroid-tape.dhs-tape-top-left { align-self: flex-start; transform: rotate(-7deg); }
.dhs-handout .dhs-polaroid-tape.dhs-tape-top-right { align-self: flex-end; transform: rotate(7deg); }
.dhs-handout .dhs-polaroid-caption { padding-top: 0.5em; text-align: center; }
.dhs-handout .dhs-polaroid-cap-text { font-family: 'Caveat', 'Comic Sans MS', cursive; font-size: 1.55em; line-height: 1.2; }
.dhs-handout .dhs-polaroid-cap-date { font-family: 'JetBrains Mono', monospace; font-size: 0.7em; letter-spacing: 0.14em; opacity: 0.6; margin-top: 0.35em; }

/* ==========================================================================
   New v2 Snippet Block Styles (Scoped & Universal Fallback Ready)
   ========================================================================== */
.dhs-handout .dhs-bp-callout {
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 0.75em;
  align-items: start;
  padding: 0.65em 0.8em;
  border: 1px dashed var(--dhs-border);
  background: rgba(255, 255, 255, 0.04);
}
.dhs-handout .dhs-bp-pin {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid currentColor;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.82em;
}
.dhs-handout .dhs-bp-comp { font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; font-size: 0.9em; }
.dhs-handout .dhs-bp-spec { font-size: 0.76em; color: var(--dhs-accent); margin-top: 0.1em; }
.dhs-handout .dhs-bp-notes { font-size: 0.82em; opacity: 0.88; margin-top: 0.25em; }

.dhs-handout .dhs-bestiary-tax {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.6em;
  padding: 0.8em;
  border: 1.5px solid var(--dhs-border);
  background: rgba(128, 128, 128, 0.07);
}
.dhs-handout .dhs-bt-cell { display: flex; flex-direction: column; gap: 0.1em; }
.dhs-handout .dhs-bt-k { font-family: 'Cinzel', Georgia, serif; font-size: 0.68em; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--dhs-accent); }
.dhs-handout .dhs-bt-v { font-size: 0.9em; }

.dhs-handout .dhs-tablet-divider {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25em;
  padding: 0.55em 0;
  border-top: 1px groove var(--dhs-border);
  border-bottom: 1px groove var(--dhs-border);
  text-align: center;
}
.dhs-handout .dhs-td-orn { font-size: 0.9em; letter-spacing: 0.35em; opacity: 0.75; }
.dhs-handout .dhs-td-text { font-family: 'Cinzel', Georgia, serif; font-size: 0.82em; letter-spacing: 0.2em; text-transform: uppercase; }

.dhs-handout .dhs-pamphlet-banner {
  border: 3px solid currentColor;
  padding: 0.8em 1em;
  text-align: center;
  background: rgba(185, 28, 28, 0.09);
}
.dhs-handout .dhs-pb-sigil { font-size: 1.75em; line-height: 1; color: var(--dhs-accent); margin-bottom: 0.15em; }
.dhs-handout .dhs-pb-proc { font-family: 'Rye', 'Cinzel', Georgia, serif; font-size: 1.15em; text-transform: uppercase; letter-spacing: 0.04em; }
.dhs-handout .dhs-pb-sub { font-size: 0.82em; font-style: italic; margin-top: 0.2em; }

.dhs-handout .dhs-ledger-row {
  display: grid;
  grid-template-columns: 78px 1.3fr 1.1fr 82px;
  gap: 0.5em;
  align-items: baseline;
  padding: 0.32em 0;
  border-bottom: 1px solid var(--dhs-border);
  font-size: 0.92em;
}
.dhs-handout .dhs-lr-lot { font-family: 'JetBrains Mono', monospace; font-size: 0.78em; font-weight: 700; color: var(--dhs-accent); }
.dhs-handout .dhs-lr-item { font-weight: 600; }
.dhs-handout .dhs-lr-prov { font-style: italic; font-size: 0.9em; opacity: 0.85; }
.dhs-handout .dhs-lr-bid { font-family: 'JetBrains Mono', monospace; font-weight: 700; text-align: right; }

.dhs-handout .dhs-holo-banner {
  position: relative;
  padding: 0.9em 1.05em;
  border: 2px solid var(--dhs-accent);
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(6, 182, 212, 0.14));
}
.dhs-handout .dhs-hb-tag { display: inline-block; padding: 0.12em 0.55em; background: #facc15; color: #09090b; font-weight: 800; font-size: 0.7em; letter-spacing: 0.12em; transform: skewX(-12deg); margin-bottom: 0.35em; }
.dhs-handout .dhs-hb-head { font-size: 1.45em; font-weight: 800; text-transform: uppercase; line-height: 1.1; }
.dhs-handout .dhs-hb-sub { font-family: 'Share Tech Mono', monospace; font-size: 0.78em; opacity: 0.9; margin-top: 0.25em; }

.dhs-handout .dhs-cctv-row {
  display: grid;
  grid-template-columns: auto auto 1fr;
  gap: 0.55em;
  align-items: baseline;
  padding: 0.4em 0.6em;
  border-left: 3px solid #52525b;
  background: rgba(255, 255, 255, 0.03);
  font-family: 'Share Tech Mono', 'JetBrains Mono', monospace;
  font-size: 0.84em;
}
.dhs-handout .dhs-cctv-row.dhs-kind-motion { border-left-color: #f59e0b; background: rgba(245, 158, 11, 0.08); }
.dhs-handout .dhs-cctv-row.dhs-kind-alert { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.13); color: #fecaca; }
.dhs-handout .dhs-cctv-r-tc { opacity: 0.62; font-size: 0.88em; }
.dhs-handout .dhs-cctv-r-spk { font-weight: 700; color: #fbbf24; }
.dhs-handout .dhs-cctv-row.dhs-kind-alert .dhs-cctv-r-spk { color: #f87171; }

.dhs-handout .dhs-shard-bar {
  padding: 0.65em 0.8em;
  border: 1px solid var(--dhs-border);
  background: rgba(255, 255, 255, 0.03);
  font-family: 'JetBrains Mono', monospace;
}
.dhs-handout .dhs-sb-top { display: flex; justify-content: space-between; align-items: center; gap: 0.5em; font-size: 0.76em; font-weight: 700; }
.dhs-handout .dhs-sb-status { padding: 0.08em 0.4em; border: 1px solid currentColor; font-size: 0.86em; }
.dhs-handout .dhs-shard-bar.dhs-st-corrupted .dhs-sb-status { color: #fb7185; }
.dhs-handout .dhs-shard-bar.dhs-st-unlocked .dhs-sb-status { color: #4ade80; }
.dhs-handout .dhs-sb-track { height: 7px; background: rgba(255, 255, 255, 0.1); margin: 0.45em 0; overflow: hidden; }
.dhs-handout .dhs-sb-fill { height: 100%; background: var(--dhs-accent); }
.dhs-handout .dhs-shard-bar.dhs-st-corrupted .dhs-sb-fill { background: #f43f5e; }
.dhs-handout .dhs-shard-bar.dhs-st-unlocked .dhs-sb-fill { background: #22c55e; }
.dhs-handout .dhs-sb-snip { font-size: 0.8em; opacity: 0.86; }

.dhs-handout .dhs-contract-pills {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55em;
}
.dhs-handout .dhs-cp-pill {
  padding: 0.5em 0.7em;
  border: 1.5px solid var(--dhs-border);
  background: rgba(255, 255, 255, 0.04);
  display: flex;
  flex-direction: column;
  gap: 0.1em;
}
.dhs-handout .dhs-cp-pill.is-pay { border-color: var(--dhs-accent); background: rgba(250, 204, 21, 0.1); }
.dhs-handout .dhs-cp-k { font-family: 'Share Tech Mono', monospace; font-size: 0.68em; letter-spacing: 0.12em; opacity: 0.72; }
.dhs-handout .dhs-cp-v { font-weight: 700; font-size: 0.94em; }

.dhs-handout .dhs-pass-gate {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.65em 1em;
  align-items: center;
  padding: 0.75em 0.9em;
  border: 1.5px dashed var(--dhs-border);
  background: rgba(128, 128, 128, 0.08);
}
.dhs-handout .dhs-pg-code { font-family: 'Share Tech Mono', monospace; font-size: 1.7em; font-weight: 800; color: var(--dhs-accent); line-height: 1; }
.dhs-handout .dhs-pg-unit { font-weight: 700; font-size: 0.92em; }
.dhs-handout .dhs-pg-holder { font-size: 0.8em; opacity: 0.8; }
.dhs-handout .dhs-pg-clr { grid-column: 1 / -1; justify-self: start; padding: 0.14em 0.55em; border: 1.5px solid var(--dhs-accent); color: var(--dhs-accent); font-family: 'Share Tech Mono', monospace; font-size: 0.72em; font-weight: 700; letter-spacing: 0.1em; }

.dhs-handout .dhs-postcard-addr {
  display: flex;
  flex-direction: column;
  gap: 0.75em;
  font-family: 'Inter', system-ui, sans-serif;
}
.dhs-handout .dhs-pc-top { display: flex; justify-content: flex-end; align-items: flex-start; gap: 0.65em; }
.dhs-handout .dhs-pc-postmark {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  border: 1.5px dashed rgba(68, 64, 60, 0.55);
  font-size: 0.56em;
  font-weight: 700;
  text-align: center;
  line-height: 1.15;
  opacity: 0.72;
  transform: rotate(-10deg);
}
.dhs-handout .dhs-pc-stamp {
  width: 58px;
  height: 68px;
  border: 3px dotted #c2410c;
  background: rgba(194, 65, 12, 0.12);
  color: #9a3412;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 0.7em;
  font-weight: 800;
  padding: 0.25em;
}
.dhs-handout .dhs-pc-lines { display: flex; flex-direction: column; gap: 0.45em; margin-top: 0.4em; }
.dhs-handout .dhs-pc-line {
  border-bottom: 1px solid var(--dhs-border);
  padding-bottom: 0.18em;
  font-family: 'Caveat', cursive;
  font-size: 1.25em;
  min-height: 1.35em;
}

.dhs-handout .dhs-ev-stamp-box {
  position: relative;
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 0.75em;
  align-items: center;
  padding: 0.75em 0.9em;
  border: 1.5px solid var(--dhs-border);
  background: rgba(255, 255, 255, 0.35);
}
.dhs-handout .dhs-ev-hole {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #292524;
  border: 4px solid #b45309;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.6);
}
.dhs-handout .dhs-ev-stamp {
  display: inline-block;
  border: 2.5px solid #b91c1c;
  color: #b91c1c;
  padding: 0.1em 0.5em;
  font-weight: 800;
  font-size: 0.85em;
  letter-spacing: 0.1em;
  transform: rotate(-2deg);
  margin-bottom: 0.35em;
}
.dhs-handout .dhs-ev-meta { font-size: 0.78em; line-height: 1.45; }

.dhs-handout .dhs-tele-strip {
  padding: 0.42em 0.7em;
  background: rgba(255, 250, 232, 0.68);
  border-top: 1px dashed rgba(68, 52, 28, 0.38);
  border-bottom: 1px dashed rgba(68, 52, 28, 0.38);
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 0.9em;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}
.dhs-handout .dhs-tele-stop {
  display: inline-block;
  margin-left: 0.55em;
  font-weight: 800;
  color: var(--dhs-accent);
}

.dhs-handout .dhs-footer { margin-top: 1.1em; padding-top: 0.6em; border-top: 1px solid var(--dhs-border); font-size: 0.78em; opacity: 0.78; }

/* ==========================================================================
   Atmospheric Effects (Pure CSS, Foundry-Safe)
   ========================================================================== */
.dhs-handout.dhs-fx-tilt { transform: rotate(var(--dhs-tilt)); }
.dhs-handout.dhs-fx-paper-wear::before { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 5; background-image: ${gp}, radial-gradient(ellipse at center, transparent 58%, rgba(45, 28, 12, 0.22) 100%); }
.dhs-handout.dhs-fx-scanlines::after { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 6; background: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.18) 0px, rgba(0, 0, 0, 0.18) 1px, transparent 1px, transparent 3px); }
.dhs-handout.dhs-fx-anatomical-grid { background-image: linear-gradient(rgba(217, 175, 108, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(217, 175, 108, 0.08) 1px, transparent 1px); background-size: 22px 22px; }
.dhs-handout.dhs-fx-thermal-crinkle::before { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 5; background: repeating-linear-gradient(172deg, rgba(0, 0, 0, 0.03) 0px, transparent 14px, rgba(255, 255, 255, 0.22) 28px, rgba(0, 0, 0, 0.04) 42px), ${gp}; }
.dhs-handout.dhs-fx-ink-stains::after { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 4; background: radial-gradient(circle at 88% 82%, rgba(40, 24, 14, 0.16) 0%, rgba(40, 24, 14, 0.05) 7%, transparent 11%), radial-gradient(circle at 12% 16%, rgba(40, 24, 14, 0.1) 0%, transparent 9%); }
.dhs-handout.dhs-fx-watermark[data-watermark]::after { content: attr(data-watermark); position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-32deg); font-family: 'Inter', system-ui, sans-serif; font-size: 3.4em; font-weight: 800; letter-spacing: 0.24em; color: rgba(220, 38, 38, 0.11); border: 6px solid rgba(220, 38, 38, 0.11); padding: 0.15em 0.5em; white-space: nowrap; pointer-events: none; z-index: 4; }
.dhs-handout.dhs-freeze-animations,
.dhs-handout.dhs-freeze-animations * { animation: none !important; }`, Bv = `
/* Subtle prefers-reduced-motion-safe animations */
@keyframes dhs-crt-flicker {
  0%, 100% { opacity: 1; }
  48% { opacity: 0.99; }
  50% { opacity: 0.96; }
  52% { opacity: 1; }
  88% { opacity: 0.985; }
}
@keyframes dhs-glitch-pulse {
  0%, 92%, 100% { box-shadow: 0 0 0 1px rgba(244, 63, 94, 0.55), 0 0 22px rgba(244, 63, 94, 0.16); }
  94% { box-shadow: -2px 0 0 1px rgba(6, 182, 212, 0.75), 2px 0 18px rgba(244, 63, 94, 0.35); }
  96% { box-shadow: 1px 0 0 1px rgba(244, 63, 94, 0.8), -1px 0 16px rgba(6, 182, 212, 0.28); }
}
@keyframes dhs-cursor-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
@keyframes dhs-rec-blink {
  0%, 55% { opacity: 1; }
  56%, 100% { opacity: 0.2; }
}

@media (prefers-reduced-motion: no-preference) {
  .dhs-handout.dhs-fx-crt-flicker { animation: dhs-crt-flicker 5s infinite; }
  .dhs-handout.dhs-fx-glitch { animation: dhs-glitch-pulse 4.5s infinite; }
  .dhs-handout .dhs-crt-cursor { animation: dhs-cursor-blink 1.05s steps(1) infinite; }
  .dhs-handout .dhs-cctv-dot { animation: dhs-rec-blink 1.2s infinite; }
}`, Uv = `
/* Optional Per-Handout Color Overrides (emitted inline only when customized) */
.dhs-handout[style*="--dhs-ink"] {
  color: var(--dhs-ink);
}
.dhs-handout[style*="--dhs-bg-tint"] {
  background: var(--dhs-bg-tint);
  background: linear-gradient(
    155deg,
    var(--dhs-bg-tint) 0%,
    color-mix(in srgb, var(--dhs-bg-tint) 82%, #000000) 100%
  );
}
.dhs-handout[style*="--dhs-accent"] {
  border-color: var(--dhs-accent);
}
.dhs-handout[style*="--dhs-accent"] .dhs-corner-seal,
.dhs-handout[style*="--dhs-accent"] .dhs-wax-stamp,
.dhs-handout[style*="--dhs-accent"] .dhs-graft-brass-seal {
  background: var(--dhs-accent);
  border-color: color-mix(in srgb, var(--dhs-accent) 65%, #ffffff);
}`;
function vp(l) {
  return l.replace(/font-family:\s*([^;]+);/g, (o, u) => /Noto Sans Thai|Sarabun|IBM Plex Sans Thai/i.test(u) ? o : /monospace/i.test(u) ? `font-family: ${u.replace(/(ui-monospace|monospace)/i, "'IBM Plex Sans Thai', 'Noto Sans Thai', $1")};` : /\bserif\b/i.test(u) && !/sans-serif/i.test(u) ? `font-family: ${u.replace(/\bserif\b/i, "'Sarabun', 'Noto Sans Thai', serif")};` : /sans-serif/i.test(u) ? `font-family: ${u.replace(/sans-serif/i, "'Noto Sans Thai', sans-serif")};` : /cursive/i.test(u) ? `font-family: ${u.replace(/cursive/i, "'Noto Sans Thai', cursive")};` : o);
}
function Iv(l, o) {
  const u = Object.keys(bp), h = [];
  h.push(vp(Hv)), h.push(Bv);
  const f = /* @__PURE__ */ new Set();
  for (const j of u) {
    const H = bp[j];
    f.has(H) || (f.add(H), h.push(vp(H)));
  }
  return h.push(Uv), h.join(`

`);
}
function Gv() {
  return Iv();
}
const ws = 1400, Vv = 0.86;
async function Yv(l) {
  const o = await new Promise((u, h) => {
    const f = new FileReader();
    f.onload = () => u(String(f.result ?? "")), f.onerror = () => h(new Error("Failed to read image file")), f.readAsDataURL(l);
  });
  if (l.type === "image/svg+xml" || l.size < 80 * 1024)
    return o;
  try {
    const u = await new Promise((U, Z) => {
      const M = new Image();
      M.onload = () => U(M), M.onerror = () => Z(new Error("Failed to decode image")), M.src = o;
    });
    let { width: h, height: f } = u;
    if (h > ws || f > ws) {
      const U = Math.min(ws / h, ws / f);
      h = Math.round(h * U), f = Math.round(f * U);
    }
    const j = document.createElement("canvas");
    j.width = h, j.height = f;
    const H = j.getContext("2d");
    if (!H) return o;
    H.drawImage(u, 0, 0, h, f);
    const V = j.toDataURL("image/webp", Vv);
    return V.startsWith("data:image/webp") && V.length < o.length ? V : o;
  } catch {
    return o;
  }
}
function xp(l) {
  var u;
  const o = (u = l.clipboardData) == null ? void 0 : u.items;
  if (!o) return null;
  for (let h = 0; h < o.length; h++) {
    const f = o[h];
    if (f.type.startsWith("image/")) {
      const j = f.getAsFile();
      if (j) return j;
    }
  }
  return null;
}
const $v = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-orange-100:oklch(95.4% .038 75.164);--color-orange-200:oklch(90.1% .076 70.697);--color-orange-300:oklch(83.7% .128 66.29);--color-orange-400:oklch(75% .183 55.934);--color-orange-500:oklch(70.5% .213 47.604);--color-orange-900:oklch(40.8% .123 38.172);--color-orange-950:oklch(26.6% .079 36.259);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-emerald-200:oklch(90.5% .093 164.15);--color-emerald-300:oklch(84.5% .143 164.978);--color-emerald-400:oklch(76.5% .177 163.223);--color-emerald-500:oklch(69.6% .17 162.48);--color-rose-300:oklch(81% .117 11.638);--color-rose-400:oklch(71.2% .194 13.428);--color-rose-500:oklch(64.5% .246 16.439);--color-rose-950:oklch(27.1% .105 12.094);--color-zinc-100:oklch(96.7% .001 286.375);--color-zinc-200:oklch(92% .004 286.32);--color-zinc-300:oklch(87.1% .006 286.286);--color-zinc-400:oklch(70.5% .015 286.067);--color-zinc-500:oklch(55.2% .016 285.938);--color-zinc-600:oklch(44.2% .017 285.786);--color-zinc-700:oklch(37% .013 285.805);--color-zinc-800:oklch(27.4% .006 286.033);--color-zinc-900:oklch(21% .006 285.885);--color-zinc-950:oklch(14.1% .005 285.823);--color-stone-200:oklch(92.3% .003 48.717);--color-stone-400:oklch(70.9% .01 56.259);--color-stone-700:oklch(37.4% .01 67.558);--color-stone-800:oklch(26.8% .007 34.298);--color-stone-900:oklch(21.6% .006 56.043);--color-black:#000;--spacing:.25rem;--container-xs:20rem;--container-3xl:48rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-wide:.025em;--tracking-wider:.05em;--leading-relaxed:1.625;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--blur-sm:8px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.inset-0{top:0;right:0;bottom:0;left:0}.-top-1\\.5{top:calc(var(--spacing) * -1.5)}.top-1\\/2{top:50%}.top-full{top:100%}.right-1{right:var(--spacing)}.right-2{right:calc(var(--spacing) * 2)}.right-4{right:calc(var(--spacing) * 4)}.-bottom-1\\.5{bottom:calc(var(--spacing) * -1.5)}.bottom-4{bottom:calc(var(--spacing) * 4)}.left-0{left:0}.left-1{left:var(--spacing)}.left-2\\.5{left:calc(var(--spacing) * 2.5)}.z-10{z-index:10}.z-40{z-index:40}.z-50{z-index:50}.col-span-2{grid-column:span 2/span 2}.col-span-3{grid-column:span 3/span 3}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.mx-auto{margin-inline:auto}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mr-1{margin-right:var(--spacing)}.mb-1{margin-bottom:var(--spacing)}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1{height:var(--spacing)}.h-2{height:calc(var(--spacing) * 2)}.h-2\\.5{height:calc(var(--spacing) * 2.5)}.h-3{height:calc(var(--spacing) * 3)}.h-3\\.5{height:calc(var(--spacing) * 3.5)}.h-4{height:calc(var(--spacing) * 4)}.h-6{height:calc(var(--spacing) * 6)}.h-7{height:calc(var(--spacing) * 7)}.h-11{height:calc(var(--spacing) * 11)}.h-12{height:calc(var(--spacing) * 12)}.h-full{height:100%}.max-h-36{max-height:calc(var(--spacing) * 36)}.max-h-56{max-height:calc(var(--spacing) * 56)}.max-h-\\[88vh\\]{max-height:88vh}.min-h-0{min-height:0}.min-h-\\[30px\\]{min-height:30px}.min-h-\\[96px\\]{min-height:96px}.min-h-\\[128px\\]{min-height:128px}.min-h-\\[320px\\]{min-height:320px}.w-1\\/2{width:50%}.w-2{width:calc(var(--spacing) * 2)}.w-2\\.5{width:calc(var(--spacing) * 2.5)}.w-3{width:calc(var(--spacing) * 3)}.w-3\\.5{width:calc(var(--spacing) * 3.5)}.w-3\\/4{width:75%}.w-4{width:calc(var(--spacing) * 4)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-48{width:calc(var(--spacing) * 48)}.w-64{width:calc(var(--spacing) * 64)}.w-\\[95\\%\\]{width:95%}.w-full{width:100%}.w-px{width:1px}.max-w-3xl{max-width:var(--container-3xl)}.max-w-\\[180px\\]{max-width:180px}.max-w-xs{max-width:var(--container-xs)}.min-w-0{min-width:0}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.resize-y{resize:vertical}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}:where(.space-y-0>:not(:last-child)){--tw-space-y-reverse:0;margin-block:0}:where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)))}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-t-md{border-top-left-radius:var(--radius-md);border-top-right-radius:var(--radius-md)}.rounded-b-md{border-bottom-right-radius:var(--radius-md);border-bottom-left-radius:var(--radius-md)}.border{border-style:var(--tw-border-style);border-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-0{border-bottom-style:var(--tw-border-style);border-bottom-width:0}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-amber-500{border-color:var(--color-amber-500)}.border-amber-500\\/25{border-color:#f99c0040}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/25{border-color:color-mix(in oklab,var(--color-amber-500) 25%,transparent)}}.border-amber-500\\/30{border-color:#f99c004d}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/30{border-color:color-mix(in oklab,var(--color-amber-500) 30%,transparent)}}.border-amber-500\\/40{border-color:#f99c0066}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/40{border-color:color-mix(in oklab,var(--color-amber-500) 40%,transparent)}}.border-amber-500\\/45{border-color:#f99c0073}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/45{border-color:color-mix(in oklab,var(--color-amber-500) 45%,transparent)}}.border-amber-500\\/50{border-color:#f99c0080}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/50{border-color:color-mix(in oklab,var(--color-amber-500) 50%,transparent)}}.border-amber-500\\/60{border-color:#f99c0099}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/60{border-color:color-mix(in oklab,var(--color-amber-500) 60%,transparent)}}.border-amber-500\\/70{border-color:#f99c00b3}@supports (color:color-mix(in lab,red,red)){.border-amber-500\\/70{border-color:color-mix(in oklab,var(--color-amber-500) 70%,transparent)}}.border-emerald-500\\/40{border-color:#00bb7f66}@supports (color:color-mix(in lab,red,red)){.border-emerald-500\\/40{border-color:color-mix(in oklab,var(--color-emerald-500) 40%,transparent)}}.border-orange-500\\/30{border-color:#fe6e004d}@supports (color:color-mix(in lab,red,red)){.border-orange-500\\/30{border-color:color-mix(in oklab,var(--color-orange-500) 30%,transparent)}}.border-orange-500\\/35{border-color:#fe6e0059}@supports (color:color-mix(in lab,red,red)){.border-orange-500\\/35{border-color:color-mix(in oklab,var(--color-orange-500) 35%,transparent)}}.border-orange-500\\/40{border-color:#fe6e0066}@supports (color:color-mix(in lab,red,red)){.border-orange-500\\/40{border-color:color-mix(in oklab,var(--color-orange-500) 40%,transparent)}}.border-orange-500\\/50{border-color:#fe6e0080}@supports (color:color-mix(in lab,red,red)){.border-orange-500\\/50{border-color:color-mix(in oklab,var(--color-orange-500) 50%,transparent)}}.border-orange-500\\/60{border-color:#fe6e0099}@supports (color:color-mix(in lab,red,red)){.border-orange-500\\/60{border-color:color-mix(in oklab,var(--color-orange-500) 60%,transparent)}}.border-orange-500\\/70{border-color:#fe6e00b3}@supports (color:color-mix(in lab,red,red)){.border-orange-500\\/70{border-color:color-mix(in oklab,var(--color-orange-500) 70%,transparent)}}.border-orange-900\\/50{border-color:#7e2a0c80}@supports (color:color-mix(in lab,red,red)){.border-orange-900\\/50{border-color:color-mix(in oklab,var(--color-orange-900) 50%,transparent)}}.border-stone-400{border-color:var(--color-stone-400)}.border-stone-700{border-color:var(--color-stone-700)}.border-transparent{border-color:#0000}.border-zinc-700{border-color:var(--color-zinc-700)}.border-zinc-700\\/80{border-color:#3f3f46cc}@supports (color:color-mix(in lab,red,red)){.border-zinc-700\\/80{border-color:color-mix(in oklab,var(--color-zinc-700) 80%,transparent)}}.border-zinc-800{border-color:var(--color-zinc-800)}.border-zinc-800\\/80{border-color:#27272acc}@supports (color:color-mix(in lab,red,red)){.border-zinc-800\\/80{border-color:color-mix(in oklab,var(--color-zinc-800) 80%,transparent)}}.border-zinc-800\\/90{border-color:#27272ae6}@supports (color:color-mix(in lab,red,red)){.border-zinc-800\\/90{border-color:color-mix(in oklab,var(--color-zinc-800) 90%,transparent)}}.bg-\\[\\#1a1816\\]{background-color:#1a1816}.bg-\\[\\#181920\\]{background-color:#181920}.bg-\\[\\#ebe7df\\]{background-color:#ebe7df}.bg-amber-400{background-color:var(--color-amber-400)}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-500\\/5{background-color:#f99c000d}@supports (color:color-mix(in lab,red,red)){.bg-amber-500\\/5{background-color:color-mix(in oklab,var(--color-amber-500) 5%,transparent)}}.bg-amber-500\\/10{background-color:#f99c001a}@supports (color:color-mix(in lab,red,red)){.bg-amber-500\\/10{background-color:color-mix(in oklab,var(--color-amber-500) 10%,transparent)}}.bg-amber-500\\/15{background-color:#f99c0026}@supports (color:color-mix(in lab,red,red)){.bg-amber-500\\/15{background-color:color-mix(in oklab,var(--color-amber-500) 15%,transparent)}}.bg-black\\/75{background-color:#000000bf}@supports (color:color-mix(in lab,red,red)){.bg-black\\/75{background-color:color-mix(in oklab,var(--color-black) 75%,transparent)}}.bg-emerald-400{background-color:var(--color-emerald-400)}.bg-emerald-500{background-color:var(--color-emerald-500)}.bg-emerald-500\\/15{background-color:#00bb7f26}@supports (color:color-mix(in lab,red,red)){.bg-emerald-500\\/15{background-color:color-mix(in oklab,var(--color-emerald-500) 15%,transparent)}}.bg-orange-500{background-color:var(--color-orange-500)}.bg-orange-500\\/10{background-color:#fe6e001a}@supports (color:color-mix(in lab,red,red)){.bg-orange-500\\/10{background-color:color-mix(in oklab,var(--color-orange-500) 10%,transparent)}}.bg-orange-500\\/15{background-color:#fe6e0026}@supports (color:color-mix(in lab,red,red)){.bg-orange-500\\/15{background-color:color-mix(in oklab,var(--color-orange-500) 15%,transparent)}}.bg-orange-500\\/20{background-color:#fe6e0033}@supports (color:color-mix(in lab,red,red)){.bg-orange-500\\/20{background-color:color-mix(in oklab,var(--color-orange-500) 20%,transparent)}}.bg-orange-950\\/25{background-color:#44130640}@supports (color:color-mix(in lab,red,red)){.bg-orange-950\\/25{background-color:color-mix(in oklab,var(--color-orange-950) 25%,transparent)}}.bg-stone-800{background-color:var(--color-stone-800)}.bg-transparent{background-color:#0000}.bg-zinc-200{background-color:var(--color-zinc-200)}.bg-zinc-700{background-color:var(--color-zinc-700)}.bg-zinc-800{background-color:var(--color-zinc-800)}.bg-zinc-800\\/90{background-color:#27272ae6}@supports (color:color-mix(in lab,red,red)){.bg-zinc-800\\/90{background-color:color-mix(in oklab,var(--color-zinc-800) 90%,transparent)}}.bg-zinc-900{background-color:var(--color-zinc-900)}.bg-zinc-900\\/40{background-color:#18181b66}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/40{background-color:color-mix(in oklab,var(--color-zinc-900) 40%,transparent)}}.bg-zinc-900\\/50{background-color:#18181b80}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/50{background-color:color-mix(in oklab,var(--color-zinc-900) 50%,transparent)}}.bg-zinc-900\\/60{background-color:#18181b99}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/60{background-color:color-mix(in oklab,var(--color-zinc-900) 60%,transparent)}}.bg-zinc-900\\/70{background-color:#18181bb3}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/70{background-color:color-mix(in oklab,var(--color-zinc-900) 70%,transparent)}}.bg-zinc-900\\/80{background-color:#18181bcc}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/80{background-color:color-mix(in oklab,var(--color-zinc-900) 80%,transparent)}}.bg-zinc-900\\/90{background-color:#18181be6}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/90{background-color:color-mix(in oklab,var(--color-zinc-900) 90%,transparent)}}.bg-zinc-900\\/95{background-color:#18181bf2}@supports (color:color-mix(in lab,red,red)){.bg-zinc-900\\/95{background-color:color-mix(in oklab,var(--color-zinc-900) 95%,transparent)}}.bg-zinc-950{background-color:var(--color-zinc-950)}.bg-zinc-950\\/60{background-color:#09090b99}@supports (color:color-mix(in lab,red,red)){.bg-zinc-950\\/60{background-color:color-mix(in oklab,var(--color-zinc-950) 60%,transparent)}}.bg-zinc-950\\/70{background-color:#09090bb3}@supports (color:color-mix(in lab,red,red)){.bg-zinc-950\\/70{background-color:color-mix(in oklab,var(--color-zinc-950) 70%,transparent)}}.bg-zinc-950\\/80{background-color:#09090bcc}@supports (color:color-mix(in lab,red,red)){.bg-zinc-950\\/80{background-color:color-mix(in oklab,var(--color-zinc-950) 80%,transparent)}}.bg-zinc-950\\/95{background-color:#09090bf2}@supports (color:color-mix(in lab,red,red)){.bg-zinc-950\\/95{background-color:color-mix(in oklab,var(--color-zinc-950) 95%,transparent)}}.fill-amber-400{fill:var(--color-amber-400)}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-1\\.5{padding:calc(var(--spacing) * 1.5)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-3\\.5{padding:calc(var(--spacing) * 3.5)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-3\\.5{padding-block:calc(var(--spacing) * 3.5)}.pt-1{padding-top:var(--spacing)}.pr-1{padding-right:var(--spacing)}.pr-7{padding-right:calc(var(--spacing) * 7)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pl-8{padding-left:calc(var(--spacing) * 8)}.text-center{text-align:center}.text-left{text-align:left}.font-mono{font-family:var(--font-mono)}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[9px\\]{font-size:9px}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-\\[14px\\]{font-size:14px}.text-\\[15px\\]{font-size:15px}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.text-amber-200{color:var(--color-amber-200)}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-amber-400\\/80{color:#fcbb00cc}@supports (color:color-mix(in lab,red,red)){.text-amber-400\\/80{color:color-mix(in oklab,var(--color-amber-400) 80%,transparent)}}.text-amber-400\\/90{color:#fcbb00e6}@supports (color:color-mix(in lab,red,red)){.text-amber-400\\/90{color:color-mix(in oklab,var(--color-amber-400) 90%,transparent)}}.text-amber-400\\/95{color:#fcbb00f2}@supports (color:color-mix(in lab,red,red)){.text-amber-400\\/95{color:color-mix(in oklab,var(--color-amber-400) 95%,transparent)}}.text-emerald-300{color:var(--color-emerald-300)}.text-orange-100{color:var(--color-orange-100)}.text-orange-200{color:var(--color-orange-200)}.text-orange-200\\/90{color:#ffd7a8e6}@supports (color:color-mix(in lab,red,red)){.text-orange-200\\/90{color:color-mix(in oklab,var(--color-orange-200) 90%,transparent)}}.text-orange-300{color:var(--color-orange-300)}.text-orange-300\\/70{color:#ffb96db3}@supports (color:color-mix(in lab,red,red)){.text-orange-300\\/70{color:color-mix(in oklab,var(--color-orange-300) 70%,transparent)}}.text-orange-400{color:var(--color-orange-400)}.text-orange-400\\/90{color:#ff8b1ae6}@supports (color:color-mix(in lab,red,red)){.text-orange-400\\/90{color:color-mix(in oklab,var(--color-orange-400) 90%,transparent)}}.text-stone-200{color:var(--color-stone-200)}.text-stone-400{color:var(--color-stone-400)}.text-stone-900{color:var(--color-stone-900)}.text-zinc-100{color:var(--color-zinc-100)}.text-zinc-200{color:var(--color-zinc-200)}.text-zinc-300{color:var(--color-zinc-300)}.text-zinc-400{color:var(--color-zinc-400)}.text-zinc-500{color:var(--color-zinc-500)}.text-zinc-600{color:var(--color-zinc-600)}.text-zinc-950{color:var(--color-zinc-950)}.uppercase{text-transform:uppercase}.italic{font-style:italic}.accent-amber-500{accent-color:var(--color-amber-500)}.opacity-45{opacity:.45}.opacity-70{opacity:.7}.opacity-80{opacity:.8}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(251\\,191\\,36\\,0\\.85\\)\\]{--tw-shadow:0 0 8px var(--tw-shadow-color,#fbbf24d9);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-inner{--tw-shadow:inset 0 2px 4px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-black\\/80{--tw-shadow-color:#000c}@supports (color:color-mix(in lab,red,red)){.shadow-black\\/80{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-black) 80%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-black\\/90{--tw-shadow-color:#000000e6}@supports (color:color-mix(in lab,red,red)){.shadow-black\\/90{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-black) 90%, transparent) var(--tw-shadow-alpha), transparent)}}.ring-emerald-300\\/70{--tw-ring-color:#5ee9b5b3}@supports (color:color-mix(in lab,red,red)){.ring-emerald-300\\/70{--tw-ring-color:color-mix(in oklab, var(--color-emerald-300) 70%, transparent)}}.sepia{--tw-sepia:sepia(100%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.backdrop-blur-sm{--tw-backdrop-blur:blur(var(--blur-sm));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.placeholder\\:text-zinc-500::placeholder{color:var(--color-zinc-500)}@media(hover:hover){.hover\\:border-amber-500\\/50:hover{border-color:#f99c0080}@supports (color:color-mix(in lab,red,red)){.hover\\:border-amber-500\\/50:hover{border-color:color-mix(in oklab,var(--color-amber-500) 50%,transparent)}}.hover\\:border-amber-500\\/60:hover{border-color:#f99c0099}@supports (color:color-mix(in lab,red,red)){.hover\\:border-amber-500\\/60:hover{border-color:color-mix(in oklab,var(--color-amber-500) 60%,transparent)}}.hover\\:border-amber-500\\/70:hover{border-color:#f99c00b3}@supports (color:color-mix(in lab,red,red)){.hover\\:border-amber-500\\/70:hover{border-color:color-mix(in oklab,var(--color-amber-500) 70%,transparent)}}.hover\\:border-orange-400:hover{border-color:var(--color-orange-400)}.hover\\:border-orange-400\\/80:hover{border-color:#ff8b1acc}@supports (color:color-mix(in lab,red,red)){.hover\\:border-orange-400\\/80:hover{border-color:color-mix(in oklab,var(--color-orange-400) 80%,transparent)}}.hover\\:border-rose-500\\/50:hover{border-color:#ff235780}@supports (color:color-mix(in lab,red,red)){.hover\\:border-rose-500\\/50:hover{border-color:color-mix(in oklab,var(--color-rose-500) 50%,transparent)}}.hover\\:border-zinc-700:hover{border-color:var(--color-zinc-700)}.hover\\:bg-amber-400:hover{background-color:var(--color-amber-400)}.hover\\:bg-amber-500\\/15:hover{background-color:#f99c0026}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-amber-500\\/15:hover{background-color:color-mix(in oklab,var(--color-amber-500) 15%,transparent)}}.hover\\:bg-amber-500\\/20:hover{background-color:#f99c0033}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-amber-500\\/20:hover{background-color:color-mix(in oklab,var(--color-amber-500) 20%,transparent)}}.hover\\:bg-amber-500\\/25:hover{background-color:#f99c0040}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-amber-500\\/25:hover{background-color:color-mix(in oklab,var(--color-amber-500) 25%,transparent)}}.hover\\:bg-emerald-400:hover{background-color:var(--color-emerald-400)}.hover\\:bg-orange-500\\/20:hover{background-color:#fe6e0033}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-orange-500\\/20:hover{background-color:color-mix(in oklab,var(--color-orange-500) 20%,transparent)}}.hover\\:bg-orange-500\\/30:hover{background-color:#fe6e004d}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-orange-500\\/30:hover{background-color:color-mix(in oklab,var(--color-orange-500) 30%,transparent)}}.hover\\:bg-rose-950\\/60:hover{background-color:#4d021899}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-rose-950\\/60:hover{background-color:color-mix(in oklab,var(--color-rose-950) 60%,transparent)}}.hover\\:bg-zinc-700:hover{background-color:var(--color-zinc-700)}.hover\\:bg-zinc-800:hover{background-color:var(--color-zinc-800)}.hover\\:bg-zinc-800\\/80:hover{background-color:#27272acc}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-zinc-800\\/80:hover{background-color:color-mix(in oklab,var(--color-zinc-800) 80%,transparent)}}.hover\\:bg-zinc-900:hover{background-color:var(--color-zinc-900)}.hover\\:text-amber-200:hover{color:var(--color-amber-200)}.hover\\:text-amber-300:hover{color:var(--color-amber-300)}.hover\\:text-amber-400:hover{color:var(--color-amber-400)}.hover\\:text-emerald-200:hover{color:var(--color-emerald-200)}.hover\\:text-orange-100:hover{color:var(--color-orange-100)}.hover\\:text-rose-300:hover{color:var(--color-rose-300)}.hover\\:text-rose-400:hover{color:var(--color-rose-400)}.hover\\:text-zinc-100:hover{color:var(--color-zinc-100)}.hover\\:text-zinc-200:hover{color:var(--color-zinc-200)}.hover\\:text-zinc-300:hover{color:var(--color-zinc-300)}}.focus\\:border-amber-500:focus{border-color:var(--color-amber-500)}.focus\\:border-amber-500\\/70:focus{border-color:#f99c00b3}@supports (color:color-mix(in lab,red,red)){.focus\\:border-amber-500\\/70:focus{border-color:color-mix(in oklab,var(--color-amber-500) 70%,transparent)}}.focus\\:ring-1:focus{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus\\:ring-amber-500\\/40:focus{--tw-ring-color:#f99c0066}@supports (color:color-mix(in lab,red,red)){.focus\\:ring-amber-500\\/40:focus{--tw-ring-color:color-mix(in oklab, var(--color-amber-500) 40%, transparent)}}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:opacity-25:disabled{opacity:.25}.disabled\\:opacity-30:disabled{opacity:.3}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:40rem){.sm\\:col-span-2{grid-column:span 2/span 2}.sm\\:flex{display:flex}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:p-6{padding:calc(var(--spacing) * 6)}.sm\\:p-10{padding:calc(var(--spacing) * 10)}}@media(min-width:48rem){.md\\:inline{display:inline}}@media(min-width:64rem){.lg\\:inline{display:inline}.lg\\:w-\\[410px\\]{width:410px}.lg\\:flex-row{flex-direction:row}}@media(min-width:80rem){.xl\\:inline{display:inline}.xl\\:w-\\[440px\\]{width:440px}}@media(min-width:96rem){.\\32xl\\:hidden{display:none}.\\32xl\\:inline{display:inline}}}:root,:host{--ta-bg:#09090b;--ta-surface:#18181b;--ta-surface-elevated:#27272a;--ta-surface-recessed:#0f0f12;--ta-border:#27272a;--ta-border-strong:#3f3f46;--ta-text:#f4f4f5;--ta-text-muted:#a1a1aa;--ta-text-subtle:#71717a;--ta-accent:#f59e0b;--ta-accent-hover:#fbbf24;--ta-accent-soft:#f59e0b24;--ta-accent-border:#f59e0b73;--ta-accent-contrast:#09090b;--ta-live:#10b981;--ta-live-hover:#34d399;--ta-live-soft:#10b98126;--ta-live-border:#10b98173;--ta-danger:#f43f5e;--ta-danger-soft:#f43f5e24;--ta-danger-border:#f43f5e73;--ta-font-sans:"Inter", "Noto Sans Thai", system-ui, -apple-system, sans-serif;--ta-font-mono:"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;--ta-topbar-height:48px;--ta-radius-sm:4px;--ta-radius-md:6px;--ta-radius-lg:10px}.studio-canvas-mat{background-color:#0c0c0f;background-image:radial-gradient(#ffffff14 1px,#0000 1px);background-size:20px 20px}::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track{background:0 0}::-webkit-scrollbar-thumb{background:#71717a59;border-radius:999px}::-webkit-scrollbar-thumb:hover{background:#a1a1aa8c}.dhs-studio-block-wrap{outline-offset:3px;cursor:pointer;border-radius:3px;outline:1.5px solid #0000;transition:outline-color .12s;position:relative}.dhs-studio-block-wrap:hover{outline-color:#f59e0b73}.dhs-studio-block-wrap.is-selected{outline-color:#f59e0be6}:host{width:100%;height:100%;font-family:var(--ta-font-sans,"Inter", "Noto Sans Thai", system-ui, -apple-system, sans-serif);color-scheme:dark;color:var(--ta-text,#f4f4f5);font-size:16px;line-height:1.5;display:block}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}';
var mc = { exports: {} }, Xi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yp;
function qv() {
  if (yp) return Xi;
  yp = 1;
  var l = Symbol.for("react.transitional.element"), o = Symbol.for("react.fragment");
  function u(h, f, j) {
    var H = null;
    if (j !== void 0 && (H = "" + j), f.key !== void 0 && (H = "" + f.key), "key" in f) {
      j = {};
      for (var V in f)
        V !== "key" && (j[V] = f[V]);
    } else j = f;
    return f = j.ref, {
      $$typeof: l,
      type: h,
      key: H,
      ref: f !== void 0 ? f : null,
      props: j
    };
  }
  return Xi.Fragment = o, Xi.jsx = u, Xi.jsxs = u, Xi;
}
var Np;
function Qv() {
  return Np || (Np = 1, mc.exports = qv()), mc.exports;
}
var i = Qv();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xv = (l) => l.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Rp = (...l) => l.filter((o, u, h) => !!o && o.trim() !== "" && h.indexOf(o) === u).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Kv = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fv = $.forwardRef(
  ({
    color: l = "currentColor",
    size: o = 24,
    strokeWidth: u = 2,
    absoluteStrokeWidth: h,
    className: f = "",
    children: j,
    iconNode: H,
    ...V
  }, U) => $.createElement(
    "svg",
    {
      ref: U,
      ...Kv,
      width: o,
      height: o,
      stroke: l,
      strokeWidth: h ? Number(u) * 24 / Number(o) : u,
      className: Rp("lucide", f),
      ...V
    },
    [
      ...H.map(([Z, M]) => $.createElement(Z, M)),
      ...Array.isArray(j) ? j : [j]
    ]
  )
);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const re = (l, o) => {
  const u = $.forwardRef(
    ({ className: h, ...f }, j) => $.createElement(Fv, {
      ref: j,
      iconNode: o,
      className: Rp(`lucide-${Xv(l)}`, h),
      ...f
    })
  );
  return u.displayName = `${l}`, u;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zv = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Jv = re("ArrowDown", Zv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pv = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
], Wv = re("ArrowLeft", Pv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ex = [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
], tx = re("ArrowUp", ex);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ax = [
  [
    "path",
    { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8", key: "mg9rjx" }
  ]
], nx = re("Bold", ax);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lx = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }],
  ["line", { x1: "12", x2: "12", y1: "7", y2: "13", key: "1cppfj" }],
  ["line", { x1: "15", x2: "9", y1: "10", y2: "10", key: "1gty7f" }]
], ix = re("BookmarkPlus", lx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rx = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], sx = re("Check", rx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ox = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], As = re("ChevronDown", ox);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dx = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], cx = re("ChevronRight", dx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ux = [
  ["polyline", { points: "16 18 22 12 16 6", key: "z7tu5w" }],
  ["polyline", { points: "8 6 2 12 8 18", key: "1eg1df" }]
], hx = re("Code", ux);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mx = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], fx = re("Copy", mx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const px = [
  ["rect", { width: "12", height: "12", x: "2", y: "10", rx: "2", ry: "2", key: "6agr2n" }],
  [
    "path",
    { d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6", key: "1o487t" }
  ],
  ["path", { d: "M6 18h.01", key: "uhywen" }],
  ["path", { d: "M10 14h.01", key: "ssrbsk" }],
  ["path", { d: "M15 6h.01", key: "cblpky" }],
  ["path", { d: "M18 9h.01", key: "2061c0" }]
], gx = re("Dices", px);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bx = [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
], vx = re("Download", bx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xx = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], yx = re("EyeOff", xx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nx = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], Sx = re("Eye", Nx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wx = [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M3 15h6", key: "4e2qda" }],
  ["path", { d: "M6 12v6", key: "1u72j0" }]
], Tx = re("FilePlus2", wx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cx = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Dp = re("FileText", Cx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ex = [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
], jx = re("Flame", Ex);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zx = [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
], Sp = re("FolderOpen", zx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ax = [
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
  ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
  ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
], _x = re("GripVertical", Ax);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ox = [
  ["path", { d: "m9 11-6 6v3h9l3-3", key: "1a3l36" }],
  ["path", { d: "m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4", key: "14a9rk" }]
], Rx = re("Highlighter", Ox);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dx = [
  ["line", { x1: "19", x2: "10", y1: "4", y2: "4", key: "15jd3p" }],
  ["line", { x1: "14", x2: "5", y1: "20", y2: "20", key: "bu0au3" }],
  ["line", { x1: "15", x2: "9", y1: "4", y2: "20", key: "uljnxc" }]
], kx = re("Italic", Dx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mx = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
], Lx = re("Layers", Mx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hx = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
], Bx = re("Link2", Hx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ux = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], Os = re("Lock", Ux);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ix = [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
], Gx = re("Mail", Ix);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vx = [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
], wp = re("Maximize2", Vx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yx = [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
], Tp = re("Minimize2", Yx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $x = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
], qx = re("Monitor", $x);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qx = [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
], Xx = re("Moon", Qx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kx = [
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  [
    "path",
    {
      d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
      key: "12rzf8"
    }
  ]
], Cp = re("Palette", Kx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fx = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "m14 9 3 3-3 3", key: "8010ee" }]
], Zx = re("PanelLeftOpen", Fx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jx = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], fc = re("Plus", Jx);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Px = [
  [
    "path",
    {
      d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      key: "143wyd"
    }
  ],
  ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
  ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
], Wx = re("Printer", Px);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const e1 = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Sc = re("Radio", e1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const t1 = [
  [
    "path",
    { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
  ],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 17.5v-11", key: "1jc1ny" }]
], a1 = re("Receipt", t1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const n1 = [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
], l1 = re("Redo2", n1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], r1 = re("RotateCcw", i1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const s1 = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
], o1 = re("Save", s1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d1 = [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
], c1 = re("Scan", d1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const u1 = [
  ["path", { d: "M15 12h-5", key: "r7krc0" }],
  ["path", { d: "M15 8h-5", key: "1khuty" }],
  ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
  [
    "path",
    {
      d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
      key: "1ph1d7"
    }
  ]
], h1 = re("ScrollText", u1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m1 = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], f1 = re("Search", m1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
], g1 = re("ShieldAlert", p1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b1 = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
], v1 = re("Smartphone", b1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x1 = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], y1 = re("Sparkles", x1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
], S1 = re("Square", N1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w1 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
], pc = re("Star", w1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T1 = [
  ["path", { d: "M16 4H9a3 3 0 0 0-2.83 4", key: "43sutm" }],
  ["path", { d: "M14 12a4 4 0 0 1 0 8H6", key: "nlfj13" }],
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }]
], C1 = re("Strikethrough", T1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E1 = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
], j1 = re("Sun", E1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z1 = [
  ["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5", key: "1hfsw2" }],
  ["line", { x1: "13", x2: "19", y1: "19", y2: "13", key: "1vrmhu" }],
  ["line", { x1: "16", x2: "20", y1: "16", y2: "20", key: "1bron3" }],
  ["line", { x1: "19", x2: "21", y1: "21", y2: "19", key: "13pww6" }],
  ["polyline", { points: "14.5 6.5 18 3 21 3 21 6 17.5 9.5", key: "hbey2j" }],
  ["line", { x1: "5", x2: "9", y1: "14", y2: "18", key: "1hf58s" }],
  ["line", { x1: "7", x2: "4", y1: "17", y2: "20", key: "pidxm4" }],
  ["line", { x1: "3", x2: "5", y1: "19", y2: "21", key: "1pehsh" }]
], A1 = re("Swords", z1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _1 = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], Rs = re("Trash2", _1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O1 = [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
], R1 = re("Undo2", O1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D1 = [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
], wc = re("Upload", D1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k1 = [
  [
    "path",
    {
      d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",
      key: "ul74o6"
    }
  ],
  ["path", { d: "m14 7 3 3", key: "1r5n42" }],
  ["path", { d: "M5 6v4", key: "ilb8ba" }],
  ["path", { d: "M19 14v4", key: "blhpug" }],
  ["path", { d: "M10 2v2", key: "7u0qdc" }],
  ["path", { d: "M7 8H3", key: "zfb6yr" }],
  ["path", { d: "M21 16h-4", key: "1cnmox" }],
  ["path", { d: "M11 3H9", key: "1obp7u" }]
], M1 = re("WandSparkles", k1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L1 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Tc = re("X", L1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H1 = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
], B1 = re("ZoomIn", H1);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U1 = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
], I1 = re("ZoomOut", U1), kp = $.createContext(!1), G1 = {
  sidebar: {
    minPx: 96,
    maxPx: 240,
    cls: "min-h-[96px] text-[13px] leading-relaxed px-3 py-2"
  },
  dock: {
    minPx: 128,
    maxPx: 260,
    cls: "min-h-[128px] text-[15px] leading-relaxed px-3.5 py-2.5"
  },
  modal: {
    minPx: 320,
    maxPx: 520,
    cls: "min-h-[320px] text-[15px] leading-relaxed px-4 py-3"
  }
}, tl = ({
  value: l,
  onChange: o,
  rows: u,
  placeholder: h,
  autoFocus: f,
  className: j = "",
  enableFoundryEnrichers: H,
  sizeVariant: V = "sidebar"
}) => {
  const U = $.useContext(kp), Z = H ?? U, M = $.useRef(null), p = $.useRef(null), [X, me] = $.useState(null), we = G1[V];
  $.useLayoutEffect(() => {
    const D = M.current;
    if (!D) return;
    D.style.height = "auto";
    const c = Math.max(we.minPx, Math.min(D.scrollHeight, we.maxPx));
    D.style.height = `${c}px`;
  }, [l, we.minPx, we.maxPx]), $.useEffect(() => {
    if (!X) return;
    const D = (se) => {
      const le = p.current;
      if (!le) return;
      const Me = typeof se.composedPath == "function" ? se.composedPath() : [];
      (Me.length > 0 ? Me.includes(le) : le.contains(se.target)) || me(null);
    }, c = (se) => {
      se.key === "Escape" && me(null);
    };
    return document.addEventListener("mousedown", D), document.addEventListener("keydown", c), () => {
      document.removeEventListener("mousedown", D), document.removeEventListener("keydown", c);
    };
  }, [X]);
  const be = (D, c, se) => {
    const le = M.current;
    if (!le) return;
    const Me = le.selectionStart ?? l.length, He = le.selectionEnd ?? l.length, Pe = l.slice(Me, He) || se, st = l.slice(0, Me) + D + Pe + c + l.slice(He);
    o(st), requestAnimationFrame(() => {
      le.focus();
      const Re = Me + D.length;
      le.setSelectionRange(Re, Re + Pe.length);
    });
  }, ve = (D) => {
    const c = M.current, se = (c == null ? void 0 : c.selectionStart) ?? l.length, le = (c == null ? void 0 : c.selectionEnd) ?? l.length, { nextValue: Me, nextSelectionStart: He, nextSelectionEnd: Pe } = lv(
      l,
      se,
      le,
      D
    );
    o(Me), me(null), requestAnimationFrame(() => {
      c && (c.focus(), c.setSelectionRange(He, Pe));
    });
  }, ze = (D) => {
    if (!(D.ctrlKey || D.metaKey)) return;
    const c = D.key.toLowerCase();
    c === "b" ? (D.preventDefault(), be("**", "**", "bold text")) : c === "i" && (D.preventDefault(), be("*", "*", "italic text"));
  }, Oe = hp.filter(
    (D) => D.id === "dnd5e_check" || D.id === "dnd5e_save"
  ), fe = hp.find((D) => D.id === "dnd5e_damage"), Te = "inline-flex items-center gap-1.5 min-h-[30px] rounded-md border border-zinc-700/80 bg-zinc-800/90 hover:border-amber-500/70 hover:bg-amber-500/15 hover:text-amber-200 px-2.5 py-1 text-xs font-medium text-zinc-100 transition-colors", he = "inline-flex items-center gap-1.5 min-h-[30px] rounded-md border border-orange-500/35 bg-zinc-900 hover:border-orange-400/80 hover:bg-orange-500/20 hover:text-orange-100 px-2.5 py-1 text-xs font-medium text-orange-200 transition-colors";
  return /* @__PURE__ */ i.jsxs("div", { className: "space-y-0", ref: p, children: [
    /* @__PURE__ */ i.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 rounded-t-md border border-b-0 border-zinc-700/80 bg-zinc-900 px-2 py-1.5", children: [
      /* @__PURE__ */ i.jsx("span", { className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 select-none pr-1 shrink-0", children: "Format" }),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onMouseDown: (D) => D.preventDefault(),
          onClick: () => be("**", "**", "bold text"),
          className: Te,
          title: "Bold — wraps selection in **bold** (Ctrl+B)",
          children: [
            /* @__PURE__ */ i.jsx(nx, { className: "w-3.5 h-3.5 text-amber-400" }),
            /* @__PURE__ */ i.jsx("span", { children: "Bold" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onMouseDown: (D) => D.preventDefault(),
          onClick: () => be("*", "*", "italic text"),
          className: Te,
          title: "Italic — wraps selection in *italic* (Ctrl+I)",
          children: [
            /* @__PURE__ */ i.jsx(kx, { className: "w-3.5 h-3.5 text-amber-400" }),
            /* @__PURE__ */ i.jsx("span", { children: "Italic" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onMouseDown: (D) => D.preventDefault(),
          onClick: () => be("~~", "~~", "struck text"),
          className: Te,
          title: "Strikethrough — wraps selection in ~~strike~~",
          children: [
            /* @__PURE__ */ i.jsx(C1, { className: "w-3.5 h-3.5 text-amber-400" }),
            /* @__PURE__ */ i.jsx("span", { children: "Strike" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onMouseDown: (D) => D.preventDefault(),
          onClick: () => be("`", "`", "code"),
          className: Te,
          title: "Inline Code — wraps selection in `code`",
          children: [
            /* @__PURE__ */ i.jsx(hx, { className: "w-3.5 h-3.5 text-amber-400" }),
            /* @__PURE__ */ i.jsx("span", { children: "Code" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onMouseDown: (D) => D.preventDefault(),
          onClick: () => be("==", "==", "highlighted"),
          className: Te,
          title: "Highlight — wraps selection in ==highlight==",
          children: [
            /* @__PURE__ */ i.jsx(Rx, { className: "w-3.5 h-3.5 text-amber-400" }),
            /* @__PURE__ */ i.jsx("span", { children: "Highlight" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onMouseDown: (D) => D.preventDefault(),
          onClick: () => be("||", "||", "REDACTED"),
          className: Te,
          title: "Redact — wraps selection in ||REDACTED|| censor bar",
          children: [
            /* @__PURE__ */ i.jsx(yx, { className: "w-3.5 h-3.5 text-amber-400" }),
            /* @__PURE__ */ i.jsx("span", { children: "Redact" })
          ]
        }
      )
    ] }),
    Z && /* @__PURE__ */ i.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 border border-b-0 border-zinc-700/80 bg-zinc-950/95 px-2 py-1.5", children: [
      /* @__PURE__ */ i.jsx("span", { className: "text-[10px] font-bold uppercase tracking-wider text-orange-400/90 select-none pr-1 shrink-0", children: "Foundry" }),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onMouseDown: (D) => D.preventDefault(),
          onClick: () => ve(ev),
          className: "inline-flex items-center gap-1.5 min-h-[30px] rounded-md border border-orange-500/60 bg-orange-500/20 hover:bg-orange-500/30 hover:border-orange-400 px-2.5 py-1 text-xs font-semibold text-orange-100 transition-colors",
          title: 'GM Secret — wraps selection in <section class="secret"><p>...</p></section>',
          children: [
            /* @__PURE__ */ i.jsx(Os, { className: "w-3.5 h-3.5 text-orange-300" }),
            /* @__PURE__ */ i.jsx("span", { children: "GM Secret" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onMouseDown: (D) => D.preventDefault(),
          onClick: () => ve(tv),
          className: he,
          title: "Document Link — inserts @UUID[Compendium.pack.type.id]{Label}",
          children: [
            /* @__PURE__ */ i.jsx(Bx, { className: "w-3.5 h-3.5 text-orange-400" }),
            /* @__PURE__ */ i.jsx("span", { children: "@UUID" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            onMouseDown: (D) => D.preventDefault(),
            onClick: () => me((D) => D === "roll" ? null : "roll"),
            className: he,
            title: "Inline Roll — inserts [[/r 1d20]], [[/r 1d6]], [[/r 2d6]], or [[/r 1d100]]",
            children: [
              /* @__PURE__ */ i.jsx(gx, { className: "w-3.5 h-3.5 text-orange-400" }),
              /* @__PURE__ */ i.jsx("span", { children: "Roll" }),
              /* @__PURE__ */ i.jsx(As, { className: "w-3 h-3 opacity-80" })
            ]
          }
        ),
        X === "roll" && /* @__PURE__ */ i.jsx("div", { className: "absolute left-0 top-full z-40 mt-1 w-48 rounded-lg border border-zinc-700 bg-zinc-950 p-1.5 shadow-2xl", children: av.map((D) => /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            onMouseDown: (c) => c.preventDefault(),
            onClick: () => ve(D),
            className: "w-full flex items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs text-zinc-100 hover:bg-orange-500/20 hover:text-orange-100",
            children: [
              /* @__PURE__ */ i.jsx("span", { className: "font-medium", children: D.shortLabel }),
              /* @__PURE__ */ i.jsxs("span", { className: "font-mono text-[11px] text-zinc-400", children: [
                "[[/r ",
                D.placeholder,
                "]]"
              ] })
            ]
          },
          D.id
        )) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            onMouseDown: (D) => D.preventDefault(),
            onClick: () => me((D) => D === "checkSave" ? null : "checkSave"),
            className: he,
            title: "Ability Check / Save — inserts [[/check ability=dex dc=15]] or [[/save ability=con dc=14]]",
            children: [
              /* @__PURE__ */ i.jsx(A1, { className: "w-3.5 h-3.5 text-orange-400" }),
              /* @__PURE__ */ i.jsx("span", { children: "Check / Save" }),
              /* @__PURE__ */ i.jsx(As, { className: "w-3 h-3 opacity-80" })
            ]
          }
        ),
        X === "checkSave" && /* @__PURE__ */ i.jsx("div", { className: "absolute left-0 top-full z-40 mt-1 w-64 rounded-lg border border-zinc-700 bg-zinc-950 p-1.5 shadow-2xl", children: Oe.map((D) => /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            onMouseDown: (c) => c.preventDefault(),
            onClick: () => ve(D),
            className: "w-full rounded-md px-2.5 py-1.5 text-left hover:bg-orange-500/20",
            children: [
              /* @__PURE__ */ i.jsx("div", { className: "text-xs font-medium text-zinc-100", children: D.label }),
              /* @__PURE__ */ i.jsxs("div", { className: "font-mono text-[10px] text-zinc-400 truncate", children: [
                D.before,
                D.placeholder,
                D.after
              ] })
            ]
          },
          D.id
        )) })
      ] }),
      fe && /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onMouseDown: (D) => D.preventDefault(),
          onClick: () => ve(fe),
          className: he,
          title: "Damage Roll — inserts [[/damage 2d6 type=necrotic]]",
          children: [
            /* @__PURE__ */ i.jsx(jx, { className: "w-3.5 h-3.5 text-orange-400" }),
            /* @__PURE__ */ i.jsx("span", { children: "Damage" })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            onMouseDown: (D) => D.preventDefault(),
            onClick: () => me((D) => D === "condition" ? null : "condition"),
            className: he,
            title: "Condition / Status — inserts &Reference[prone], &Reference[poisoned], etc.",
            children: [
              /* @__PURE__ */ i.jsx(g1, { className: "w-3.5 h-3.5 text-orange-400" }),
              /* @__PURE__ */ i.jsx("span", { children: "Condition" }),
              /* @__PURE__ */ i.jsx(As, { className: "w-3 h-3 opacity-80" })
            ]
          }
        ),
        X === "condition" && /* @__PURE__ */ i.jsx("div", { className: "absolute left-0 top-full z-40 mt-1 w-48 max-h-56 overflow-y-auto rounded-lg border border-zinc-700 bg-zinc-950 p-1.5 shadow-2xl", children: nv.map((D) => /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            onMouseDown: (c) => c.preventDefault(),
            onClick: () => ve(D),
            className: "w-full flex items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs text-zinc-100 hover:bg-orange-500/20 hover:text-orange-100",
            children: [
              /* @__PURE__ */ i.jsx("span", { className: "font-medium", children: D.label }),
              /* @__PURE__ */ i.jsx("span", { className: "font-mono text-[10px] text-zinc-400", children: "&Reference" })
            ]
          },
          D.id
        )) })
      ] })
    ] }),
    /* @__PURE__ */ i.jsx(
      "textarea",
      {
        ref: M,
        rows: u,
        autoFocus: f,
        value: l,
        placeholder: h,
        onKeyDown: ze,
        onChange: (D) => o(D.target.value),
        className: `w-full resize-y rounded-b-md border border-zinc-700/80 bg-zinc-950 text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40 outline-none ${we.cls} ${j}`
      }
    )
  ] });
}, A = "w-full rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 outline-none", E = "block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1", V1 = ({
  block: l,
  index: o,
  total: u,
  isSelected: h,
  isExpanded: f,
  isDragging: j = !1,
  dropIndicator: H = null,
  allowLocalImageUpload: V = !0,
  onPickImage: U,
  onSelect: Z,
  onToggleExpand: M,
  onChange: p,
  onMove: X,
  onDuplicate: me,
  onDelete: we,
  onDragStart: be,
  onDragOver: ve,
  onDragEnd: ze,
  onDrop: Oe
}) => {
  const fe = $.useRef(null), Te = Fi.find((c) => c.type === l.type), he = (c) => {
    var le;
    const se = (le = fe.current) == null ? void 0 : le.getBoundingClientRect();
    return se && c.clientY < se.top + se.height / 2 ? "top" : "bottom";
  }, xe = async (c, se) => {
    if (!c) return;
    const le = await Yv(c);
    le && se(le);
  }, D = () => {
    switch (l.type) {
      case "heading":
      case "paragraph":
      case "chat_incoming":
      case "chat_outgoing":
      case "chat_system":
        return l.text.slice(0, 42);
      case "divider":
        return l.label || l.style;
      case "image":
        return l.caption || (l.dataUrl ? "Uploaded image" : "Empty image slot");
      case "gm_secret":
        return l.title || l.text.slice(0, 42) || "GM Secret";
      case "wax_signature":
        return l.signerName;
      case "margin_note":
        return l.label || l.text.slice(0, 36);
      case "news_lead":
        return l.headline.slice(0, 42);
      case "pull_quote":
        return l.quote.slice(0, 42);
      case "classified_box":
        return l.heading;
      case "crt_command":
        return l.command;
      case "crt_status":
        return `${l.label}: ${l.value}`;
      case "laptop_code":
        return l.filename;
      case "laptop_terminal":
        return l.cwd;
      case "laptop_toast":
        return l.title;
      case "net_packet":
        return `${l.node} — ${l.direction}`;
      case "net_ice_banner":
        return `${l.iceName} (${l.threatLevel})`;
      case "net_hex_line":
        return `${l.offset} ${l.ascii}`;
      case "graft_specimen_row":
        return `${l.slot} • ${l.donor}`;
      case "graft_surgical_note":
        return l.heading;
      case "graft_warning_stamp":
        return l.title;
      case "wanted_reward":
        return l.amount;
      case "wanted_suspect_row":
        return l.alias;
      case "wanted_tear_off":
        return `${l.count} tabs`;
      case "memo_meta_block":
        return l.subject;
      case "memo_redacted_bar":
        return l.prefix;
      case "memo_signature":
        return l.name;
      case "trauma_vitals":
        return `${l.hp} • ${l.status}`;
      case "trauma_checklist_row":
        return `${l.category}: ${l.condition}`;
      case "trauma_evac_stamp":
        return l.priority;
      case "receipt_item":
        return `${l.name} (x${l.qty})`;
      case "receipt_totals":
        return l.autoCalculate ? "Auto-calculated" : "Manual totals";
      case "receipt_barcode":
        return l.transactionId;
      case "polaroid_photo":
        return l.alt || "Photo slot";
      case "polaroid_tape":
        return l.label;
      case "polaroid_caption":
        return l.caption.slice(0, 42);
      case "blueprint_callout":
        return `#${l.pinNumber} ${l.component}`;
      case "bestiary_taxonomy":
        return l.threat;
      case "tablet_epitaph_divider":
        return l.inscription;
      case "pamphlet_sigil_banner":
        return l.proclamation.slice(0, 38);
      case "ledger_row":
        return `${l.lotNumber} — ${l.bid}`;
      case "holo_hazard_banner":
        return l.headline.slice(0, 38);
      case "cctv_dialogue_row":
        return `[${l.timecode}] ${l.speaker}`;
      case "shard_decrypt_bar":
        return `${l.sectorLabel} (${l.percent}%)`;
      case "contract_status_pills":
        return `${l.pay} • ${l.location}`;
      case "pass_gate_header":
        return `${l.gateCode} — ${l.sectorUnit}`;
      case "postcard_address_col":
        return l.recipientName;
      case "evidence_stamp_header":
        return l.evidenceNo;
      case "telegram_stop_line":
        return l.segment.slice(0, 42);
    }
  };
  return /* @__PURE__ */ i.jsxs(
    "div",
    {
      ref: fe,
      onDragOver: (c) => {
        c.preventDefault(), c.dataTransfer.dropEffect = "move", ve(c, o, he(c));
      },
      onDrop: (c) => {
        c.preventDefault(), Oe(o, he(c));
      },
      onClick: Z,
      className: `relative rounded-lg border transition-all ${j ? "opacity-45 border-amber-500/60 border-dashed" : ""} ${h ? "border-amber-500/70 bg-zinc-900/95" : "border-zinc-800/90 bg-zinc-900/50 hover:border-zinc-700"}`,
      children: [
        H === "top" && /* @__PURE__ */ i.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute -top-1.5 left-1 right-1 h-0.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)] z-10"
          }
        ),
        H === "bottom" && /* @__PURE__ */ i.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute -bottom-1.5 left-1 right-1 h-0.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)] z-10"
          }
        ),
        /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5 px-2 py-2 select-none", children: [
          /* @__PURE__ */ i.jsx(
            "span",
            {
              draggable: !0,
              onDragStart: (c) => {
                c.stopPropagation(), c.dataTransfer.effectAllowed = "move", c.dataTransfer.setData("text/plain", String(o)), fe.current && c.dataTransfer.setDragImage(fe.current, 16, 16), be(o);
              },
              onDragEnd: () => ze == null ? void 0 : ze(),
              onClick: (c) => c.stopPropagation(),
              className: "cursor-grab active:cursor-grabbing rounded p-0.5 text-zinc-500 hover:text-amber-400 hover:bg-zinc-800/80 transition-colors",
              title: "Drag handle to reorder block",
              "aria-label": "Drag to reorder block",
              children: /* @__PURE__ */ i.jsx(_x, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              type: "button",
              onClick: (c) => {
                c.stopPropagation(), M();
              },
              className: "flex items-center gap-1.5 flex-1 min-w-0 text-left",
              children: [
                f ? /* @__PURE__ */ i.jsx(As, { className: "w-3.5 h-3.5 text-zinc-400 shrink-0" }) : /* @__PURE__ */ i.jsx(cx, { className: "w-3.5 h-3.5 text-zinc-400 shrink-0" }),
                /* @__PURE__ */ i.jsx("span", { className: "text-[11px] font-semibold text-amber-400/95 shrink-0", children: (Te == null ? void 0 : Te.shortLabel) ?? l.type }),
                /* @__PURE__ */ i.jsx("span", { className: "text-[11px] text-zinc-400 truncate", children: D() })
              ]
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-0.5 shrink-0", children: [
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                disabled: o === 0,
                onClick: (c) => {
                  c.stopPropagation(), X(o, o - 1);
                },
                className: "p-1 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 disabled:opacity-25",
                title: "Move up",
                "aria-label": "Move block up",
                children: /* @__PURE__ */ i.jsx(tx, { className: "w-3 h-3" })
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                disabled: o === u - 1,
                onClick: (c) => {
                  c.stopPropagation(), X(o, o + 1);
                },
                className: "p-1 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 disabled:opacity-25",
                title: "Move down",
                "aria-label": "Move block down",
                children: /* @__PURE__ */ i.jsx(Jv, { className: "w-3 h-3" })
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                onClick: (c) => {
                  c.stopPropagation(), me();
                },
                className: "p-1 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800",
                title: "Duplicate block",
                "aria-label": "Duplicate block",
                children: /* @__PURE__ */ i.jsx(fx, { className: "w-3 h-3" })
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                onClick: (c) => {
                  c.stopPropagation(), we();
                },
                className: "p-1 rounded text-zinc-400 hover:text-rose-400 hover:bg-zinc-800",
                title: "Delete block",
                "aria-label": "Delete block",
                children: /* @__PURE__ */ i.jsx(Rs, { className: "w-3 h-3" })
              }
            )
          ] })
        ] }),
        f && /* @__PURE__ */ i.jsxs("div", { className: "border-t border-zinc-800/80 px-3 py-2.5 space-y-2.5", children: [
          l.type === "heading" && /* @__PURE__ */ i.jsx(i.Fragment, { children: /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Heading Text" }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  className: A,
                  value: l.text,
                  onChange: (c) => p({ ...l, text: c.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Level" }),
              /* @__PURE__ */ i.jsxs(
                "select",
                {
                  className: A,
                  value: l.level,
                  onChange: (c) => p({ ...l, level: Number(c.target.value) }),
                  children: [
                    /* @__PURE__ */ i.jsx("option", { value: 1, children: "H1" }),
                    /* @__PURE__ */ i.jsx("option", { value: 2, children: "H2" }),
                    /* @__PURE__ */ i.jsx("option", { value: 3, children: "H3" })
                  ]
                }
              )
            ] })
          ] }) }),
          l.type === "paragraph" && /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsx("label", { className: E, children: "Paragraph Text" }),
            /* @__PURE__ */ i.jsx(
              tl,
              {
                rows: 3,
                value: l.text,
                onChange: (c) => p({ ...l, text: c })
              }
            )
          ] }),
          l.type === "gm_secret" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Secret Heading (Optional)" }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  className: A,
                  value: l.title,
                  onChange: (c) => p({ ...l, title: c.target.value }),
                  placeholder: "e.g. GM Notes / Hidden DC"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "GM-Only Secret Content" }),
              /* @__PURE__ */ i.jsx(
                tl,
                {
                  rows: 3,
                  value: l.text,
                  onChange: (c) => p({ ...l, text: c }),
                  placeholder: "Hidden from players in Foundry VTT until revealed..."
                }
              )
            ] })
          ] }),
          l.type === "divider" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Center Label (optional)" }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  className: A,
                  value: l.label,
                  onChange: (c) => p({ ...l, label: c.target.value }),
                  placeholder: "e.g. SECTION II"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Rule Style" }),
              /* @__PURE__ */ i.jsxs(
                "select",
                {
                  className: A,
                  value: l.style,
                  onChange: (c) => p({ ...l, style: c.target.value }),
                  children: [
                    /* @__PURE__ */ i.jsx("option", { value: "solid", children: "Solid" }),
                    /* @__PURE__ */ i.jsx("option", { value: "dashed", children: "Dashed" }),
                    /* @__PURE__ */ i.jsx("option", { value: "dotted", children: "Dotted" }),
                    /* @__PURE__ */ i.jsx("option", { value: "ornate", children: "Double / Ornate" })
                  ]
                }
              )
            ] })
          ] }),
          l.type === "image" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            V && /* @__PURE__ */ i.jsxs(
              "div",
              {
                tabIndex: 0,
                onDragOver: (c) => {
                  c.preventDefault(), c.stopPropagation();
                },
                onDrop: (c) => {
                  var le;
                  c.preventDefault(), c.stopPropagation();
                  const se = (le = c.dataTransfer.files) == null ? void 0 : le[0];
                  se && se.type.startsWith("image/") && xe(se, (Me) => p({ ...l, dataUrl: Me }));
                },
                onPaste: (c) => {
                  const se = xp(c);
                  se && (c.preventDefault(), xe(se, (le) => p({ ...l, dataUrl: le })));
                },
                className: "rounded-lg border border-dashed border-zinc-700 hover:border-amber-500/60 focus:border-amber-500 bg-zinc-950/70 p-2.5 text-center space-y-1.5 outline-none transition-colors",
                children: [
                  /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-center gap-2", children: [
                    /* @__PURE__ */ i.jsxs("label", { className: "inline-flex items-center justify-center gap-1.5 rounded border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 px-2.5 py-1 text-xs font-medium text-zinc-100 cursor-pointer transition-colors", children: [
                      /* @__PURE__ */ i.jsx(wc, { className: "w-3.5 h-3.5 text-amber-400" }),
                      /* @__PURE__ */ i.jsx("span", { children: l.dataUrl ? "Replace Image" : "Upload Image" }),
                      /* @__PURE__ */ i.jsx(
                        "input",
                        {
                          type: "file",
                          accept: "image/*",
                          className: "hidden",
                          onChange: (c) => {
                            var se;
                            return void xe((se = c.target.files) == null ? void 0 : se[0], (le) => p({ ...l, dataUrl: le }));
                          }
                        }
                      )
                    ] }),
                    l.dataUrl && /* @__PURE__ */ i.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => p({ ...l, dataUrl: "" }),
                        className: "rounded border border-zinc-800 px-2 py-1 text-[11px] text-zinc-400 hover:text-rose-400",
                        children: "Clear"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ i.jsx("div", { className: "text-[10px] text-zinc-500", children: "Drag & drop an image here, or click & press Ctrl+V to paste (auto-compressed)" })
                ]
              }
            ),
            U && /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    U(l.foundryPath).then((c) => {
                      c && p({ ...l, foundryPath: c, dataUrl: "" });
                    });
                  },
                  className: "inline-flex items-center justify-center gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500/25 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors",
                  title: "Choose image via Foundry VTT FilePicker",
                  children: [
                    /* @__PURE__ */ i.jsx(Sp, { className: "w-3.5 h-3.5 text-amber-400" }),
                    /* @__PURE__ */ i.jsx("span", { children: l.foundryPath ? "Change Image" : "Choose Image" })
                  ]
                }
              ),
              l.foundryPath && /* @__PURE__ */ i.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => p({ ...l, foundryPath: "" }),
                  className: "rounded-md border border-zinc-800 px-2 py-1.5 text-[11px] text-zinc-400 hover:text-rose-400 transition-colors",
                  children: "Clear"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Foundry VTT Path / URL" }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  className: A,
                  value: l.foundryPath,
                  onChange: (c) => p({ ...l, foundryPath: c.target.value }),
                  placeholder: "worlds/my-world/assets/handout.webp"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Image Filter" }),
                /* @__PURE__ */ i.jsxs(
                  "select",
                  {
                    className: A,
                    value: l.filter,
                    onChange: (c) => p({ ...l, filter: c.target.value }),
                    children: [
                      /* @__PURE__ */ i.jsx("option", { value: "none", children: "None" }),
                      /* @__PURE__ */ i.jsx("option", { value: "sepia", children: "Sepia" }),
                      /* @__PURE__ */ i.jsx("option", { value: "ink-sketch", children: "Ink Sketch" }),
                      /* @__PURE__ */ i.jsx("option", { value: "halftone", children: "Halftone Print" }),
                      /* @__PURE__ */ i.jsx("option", { value: "noir", children: "High-Contrast Noir" }),
                      /* @__PURE__ */ i.jsx("option", { value: "crt-tint", children: "CRT Phosphor" }),
                      /* @__PURE__ */ i.jsx("option", { value: "vintage", children: "Vintage Film" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsxs("label", { className: E, children: [
                  "Max Height (",
                  l.height,
                  "px)"
                ] }),
                /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    type: "range",
                    min: 100,
                    max: 420,
                    step: 10,
                    value: l.height,
                    onChange: (c) => p({ ...l, height: Number(c.target.value) }),
                    className: "w-full accent-amber-500 mt-1.5"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Caption" }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  className: A,
                  value: l.caption,
                  onChange: (c) => p({ ...l, caption: c.target.value })
                }
              )
            ] })
          ] }),
          l.type === "wax_signature" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Signer Name" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.signerName, onChange: (c) => p({ ...l, signerName: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Seal Monogram" }),
              /* @__PURE__ */ i.jsx("input", { className: A, maxLength: 4, value: l.sealMonogram, onChange: (c) => p({ ...l, sealMonogram: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Title / Office" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.signerTitle, onChange: (c) => p({ ...l, signerTitle: c.target.value }) })
            ] })
          ] }),
          l.type === "margin_note" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Label" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.label, onChange: (c) => p({ ...l, label: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Annotation Text" }),
              /* @__PURE__ */ i.jsx(tl, { rows: 2, value: l.text, onChange: (c) => p({ ...l, text: c }) })
            ] })
          ] }),
          l.type === "news_lead" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Headline" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.headline, onChange: (c) => p({ ...l, headline: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Byline" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.byline, onChange: (c) => p({ ...l, byline: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Dateline" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.dateline, onChange: (c) => p({ ...l, dateline: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Lead Copy" }),
              /* @__PURE__ */ i.jsx(tl, { rows: 3, value: l.body, onChange: (c) => p({ ...l, body: c }) })
            ] })
          ] }),
          l.type === "pull_quote" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Quote" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.quote, onChange: (c) => p({ ...l, quote: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Attribution" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.attribution, onChange: (c) => p({ ...l, attribution: c.target.value }) })
            ] })
          ] }),
          l.type === "classified_box" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Ad Heading" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.heading, onChange: (c) => p({ ...l, heading: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Body" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.body, onChange: (c) => p({ ...l, body: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Contact Line" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.contact, onChange: (c) => p({ ...l, contact: c.target.value }) })
            ] })
          ] }),
          l.type === "crt_command" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Prompt" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.prompt, onChange: (c) => p({ ...l, prompt: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Command" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.command, onChange: (c) => p({ ...l, command: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Output" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 3, className: `${A} font-mono`, value: l.output, onChange: (c) => p({ ...l, output: c.target.value }) })
            ] })
          ] }),
          l.type === "crt_status" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Metric" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.label, onChange: (c) => p({ ...l, label: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Value" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.value, onChange: (c) => p({ ...l, value: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "State" }),
              /* @__PURE__ */ i.jsxs("select", { className: A, value: l.state, onChange: (c) => p({ ...l, state: c.target.value }), children: [
                /* @__PURE__ */ i.jsx("option", { value: "ok", children: "OK" }),
                /* @__PURE__ */ i.jsx("option", { value: "warn", children: "WARN" }),
                /* @__PURE__ */ i.jsx("option", { value: "crit", children: "CRIT" })
              ] })
            ] })
          ] }),
          l.type === "chat_incoming" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Sender" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.sender, onChange: (c) => p({ ...l, sender: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Time" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.time, onChange: (c) => p({ ...l, time: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Message" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.text, onChange: (c) => p({ ...l, text: c.target.value }) })
            ] })
          ] }),
          l.type === "chat_outgoing" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Time" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.time, onChange: (c) => p({ ...l, time: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Receipt Status" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.status, onChange: (c) => p({ ...l, status: c.target.value }), placeholder: "Read / Delivered" })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Message" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.text, onChange: (c) => p({ ...l, text: c.target.value }) })
            ] })
          ] }),
          l.type === "chat_system" && /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsx("label", { className: E, children: "System Alert / Timestamp" }),
            /* @__PURE__ */ i.jsx("input", { className: A, value: l.text, onChange: (c) => p({ ...l, text: c.target.value }) })
          ] }),
          l.type === "laptop_code" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Filename" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.filename, onChange: (c) => p({ ...l, filename: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Code / File Contents" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 3, className: `${A} font-mono`, value: l.code, onChange: (c) => p({ ...l, code: c.target.value }) })
            ] })
          ] }),
          l.type === "laptop_terminal" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Working Directory" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.cwd, onChange: (c) => p({ ...l, cwd: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Console Output" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 3, className: `${A} font-mono`, value: l.output, onChange: (c) => p({ ...l, output: c.target.value }) })
            ] })
          ] }),
          l.type === "laptop_toast" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Alert Title" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.title, onChange: (c) => p({ ...l, title: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Severity" }),
                /* @__PURE__ */ i.jsxs("select", { className: A, value: l.severity, onChange: (c) => p({ ...l, severity: c.target.value }), children: [
                  /* @__PURE__ */ i.jsx("option", { value: "info", children: "Info" }),
                  /* @__PURE__ */ i.jsx("option", { value: "warning", children: "Warning" }),
                  /* @__PURE__ */ i.jsx("option", { value: "error", children: "Error" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Message" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.message, onChange: (c) => p({ ...l, message: c.target.value }) })
            ] })
          ] }),
          l.type === "net_packet" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Timestamp" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.timestamp, onChange: (c) => p({ ...l, timestamp: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Node / Floor" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.node, onChange: (c) => p({ ...l, node: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Dir" }),
                /* @__PURE__ */ i.jsxs("select", { className: A, value: l.direction, onChange: (c) => p({ ...l, direction: c.target.value }), children: [
                  /* @__PURE__ */ i.jsx("option", { value: "IN", children: "IN" }),
                  /* @__PURE__ */ i.jsx("option", { value: "OUT", children: "OUT" }),
                  /* @__PURE__ */ i.jsx("option", { value: "ERR", children: "ERR" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Payload" }),
              /* @__PURE__ */ i.jsx("input", { className: `${A} font-mono`, value: l.payload, onChange: (c) => p({ ...l, payload: c.target.value }) })
            ] })
          ] }),
          l.type === "net_ice_banner" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Black ICE Name" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.iceName, onChange: (c) => p({ ...l, iceName: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Threat" }),
                /* @__PURE__ */ i.jsxs("select", { className: A, value: l.threatLevel, onChange: (c) => p({ ...l, threatLevel: c.target.value }), children: [
                  /* @__PURE__ */ i.jsx("option", { value: "LOW", children: "LOW" }),
                  /* @__PURE__ */ i.jsx("option", { value: "ELEVATED", children: "ELEVATED" }),
                  /* @__PURE__ */ i.jsx("option", { value: "LETHAL", children: "LETHAL" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Alert Details" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.details, onChange: (c) => p({ ...l, details: c.target.value }) })
            ] })
          ] }),
          l.type === "net_hex_line" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Offset" }),
              /* @__PURE__ */ i.jsx("input", { className: `${A} font-mono`, value: l.offset, onChange: (c) => p({ ...l, offset: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Hex Bytes" }),
              /* @__PURE__ */ i.jsx("input", { className: `${A} font-mono`, value: l.hex, onChange: (c) => p({ ...l, hex: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "ASCII" }),
              /* @__PURE__ */ i.jsx("input", { className: `${A} font-mono`, value: l.ascii, onChange: (c) => p({ ...l, ascii: c.target.value }) })
            ] })
          ] }),
          l.type === "graft_specimen_row" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Label" }),
                /* @__PURE__ */ i.jsx("input", { className: A, list: `slots-${l.id}`, value: l.slot, onChange: (c) => p({ ...l, slot: c.target.value }) }),
                /* @__PURE__ */ i.jsx("datalist", { id: `slots-${l.id}`, children: Zb.map((c) => /* @__PURE__ */ i.jsx("option", { value: c }, c)) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Origin / Source" }),
                /* @__PURE__ */ i.jsx("input", { className: A, list: `origins-${l.id}`, value: l.donor, onChange: (c) => p({ ...l, donor: c.target.value }) }),
                /* @__PURE__ */ i.jsx("datalist", { id: `origins-${l.id}`, children: Jb.map((c) => /* @__PURE__ */ i.jsx("option", { value: c }, c)) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Property / Effect" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.spell, onChange: (c) => p({ ...l, spell: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Risk Tier" }),
                /* @__PURE__ */ i.jsxs("select", { className: A, value: l.severity, onChange: (c) => p({ ...l, severity: c.target.value }), children: [
                  /* @__PURE__ */ i.jsx("option", { value: "stable", children: "Stable" }),
                  /* @__PURE__ */ i.jsx("option", { value: "moderate", children: "Moderate" }),
                  /* @__PURE__ */ i.jsx("option", { value: "critical", children: "Critical" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Risk / Side Effect" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.risk, onChange: (c) => p({ ...l, risk: c.target.value }) })
            ] })
          ] }),
          l.type === "graft_surgical_note" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Observation Heading" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.heading, onChange: (c) => p({ ...l, heading: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Field Note" }),
              /* @__PURE__ */ i.jsx(tl, { rows: 2, value: l.text, onChange: (c) => p({ ...l, text: c }) })
            ] })
          ] }),
          l.type === "graft_warning_stamp" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Stamp Title" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.title, onChange: (c) => p({ ...l, title: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Hazard Code" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.code, onChange: (c) => p({ ...l, code: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Warning Note" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.note, onChange: (c) => p({ ...l, note: c.target.value }) })
            ] })
          ] }),
          l.type === "wanted_reward" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Banner Label" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.label, onChange: (c) => p({ ...l, label: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Reward Amount" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.amount, onChange: (c) => p({ ...l, amount: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Payout Condition" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.condition, onChange: (c) => p({ ...l, condition: c.target.value }) })
            ] })
          ] }),
          l.type === "wanted_suspect_row" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Suspect / Alias" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.alias, onChange: (c) => p({ ...l, alias: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Last Seen" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.lastSeen, onChange: (c) => p({ ...l, lastSeen: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Charges" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.charges, onChange: (c) => p({ ...l, charges: c.target.value }) })
            ] })
          ] }),
          l.type === "wanted_tear_off" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Tab Text" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.tabText, onChange: (c) => p({ ...l, tabText: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Tab Count" }),
              /* @__PURE__ */ i.jsx("input", { type: "number", min: 2, max: 8, className: A, value: l.count, onChange: (c) => p({ ...l, count: Number(c.target.value) }) })
            ] })
          ] }),
          l.type === "memo_meta_block" && /* @__PURE__ */ i.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "From" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.from, onChange: (c) => p({ ...l, from: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "To" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.to, onChange: (c) => p({ ...l, to: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "CC" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.cc, onChange: (c) => p({ ...l, cc: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Clearance" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.clearance, onChange: (c) => p({ ...l, clearance: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Subject" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.subject, onChange: (c) => p({ ...l, subject: c.target.value }) })
            ] })
          ] }),
          l.type === "memo_redacted_bar" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Prefix Label" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.prefix, onChange: (c) => p({ ...l, prefix: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Tag" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.classification, onChange: (c) => p({ ...l, classification: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Redacted Bar Content" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.redactedText, onChange: (c) => p({ ...l, redactedText: c.target.value }) })
            ] })
          ] }),
          l.type === "memo_signature" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Executive Name" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.name, onChange: (c) => p({ ...l, name: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Role" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.role, onChange: (c) => p({ ...l, role: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Legal Disclaimer" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.disclaimer, onChange: (c) => p({ ...l, disclaimer: c.target.value }) })
            ] })
          ] }),
          l.type === "trauma_vitals" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "HP / Integrity" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.hp, onChange: (c) => p({ ...l, hp: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Pulse" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.pulse, onChange: (c) => p({ ...l, pulse: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Cyberpsychosis Risk" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.cyberpsychosisRisk, onChange: (c) => p({ ...l, cyberpsychosisRisk: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Status" }),
              /* @__PURE__ */ i.jsxs("select", { className: A, value: l.status, onChange: (c) => p({ ...l, status: c.target.value }), children: [
                /* @__PURE__ */ i.jsx("option", { value: "STABLE", children: "STABLE" }),
                /* @__PURE__ */ i.jsx("option", { value: "CRITICAL", children: "CRITICAL" }),
                /* @__PURE__ */ i.jsx("option", { value: "FLATLINE RISK", children: "FLATLINE RISK" })
              ] })
            ] })
          ] }),
          l.type === "trauma_checklist_row" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Category" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.category, onChange: (c) => p({ ...l, category: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Condition" }),
              /* @__PURE__ */ i.jsxs("select", { className: A, value: l.condition, onChange: (c) => p({ ...l, condition: c.target.value }), children: [
                /* @__PURE__ */ i.jsx("option", { value: "NOMINAL", children: "NOMINAL" }),
                /* @__PURE__ */ i.jsx("option", { value: "DAMAGED", children: "DAMAGED" }),
                /* @__PURE__ */ i.jsx("option", { value: "CRITICAL", children: "CRITICAL" })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-3", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Cyberware / Injury" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.item, onChange: (c) => p({ ...l, item: c.target.value }) })
            ] })
          ] }),
          l.type === "trauma_evac_stamp" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Evac Priority" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.priority, onChange: (c) => p({ ...l, priority: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "ETA" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.eta, onChange: (c) => p({ ...l, eta: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Dispatch Code" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.dispatchCode, onChange: (c) => p({ ...l, dispatchCode: c.target.value }) })
              ] })
            ] })
          ] }),
          l.type === "receipt_item" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-4 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Item Name" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.name, onChange: (c) => p({ ...l, name: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Qty" }),
              /* @__PURE__ */ i.jsx("input", { type: "number", min: 1, className: A, value: l.qty, onChange: (c) => p({ ...l, qty: Number(c.target.value) }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Unit Price" }),
              /* @__PURE__ */ i.jsx("input", { type: "number", step: "any", className: A, value: l.unitPrice, onChange: (c) => p({ ...l, unitPrice: Number(c.target.value) }) })
            ] })
          ] }),
          l.type === "receipt_totals" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx("div", { className: "flex items-center justify-between gap-2", children: /* @__PURE__ */ i.jsxs("label", { className: "inline-flex items-center gap-2 text-xs text-zinc-200 cursor-pointer", children: [
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: l.autoCalculate,
                  onChange: (c) => p({ ...l, autoCalculate: c.target.checked }),
                  className: "accent-amber-500"
                }
              ),
              /* @__PURE__ */ i.jsx("span", { children: "Auto-calculate from Line Items" })
            ] }) }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Tax / Fee Label" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.taxLabel, onChange: (c) => p({ ...l, taxLabel: c.target.value }) })
            ] }),
            !l.autoCalculate && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Subtotal" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.manualSubtotal, onChange: (c) => p({ ...l, manualSubtotal: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Tax" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.manualTax, onChange: (c) => p({ ...l, manualTax: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Total" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.manualTotal, onChange: (c) => p({ ...l, manualTotal: c.target.value }) })
              ] })
            ] })
          ] }),
          l.type === "receipt_barcode" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Transaction ID" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.transactionId, onChange: (c) => p({ ...l, transactionId: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Stamp Text" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.stampText, onChange: (c) => p({ ...l, stampText: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("label", { className: "inline-flex items-center gap-2 text-xs text-zinc-200 cursor-pointer", children: [
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: l.showStamp,
                  onChange: (c) => p({ ...l, showStamp: c.target.checked }),
                  className: "accent-amber-500"
                }
              ),
              /* @__PURE__ */ i.jsx("span", { children: "Show Rubber Stamp" })
            ] })
          ] }),
          l.type === "polaroid_photo" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            V && /* @__PURE__ */ i.jsxs(
              "div",
              {
                tabIndex: 0,
                onDragOver: (c) => {
                  c.preventDefault(), c.stopPropagation();
                },
                onDrop: (c) => {
                  var le;
                  c.preventDefault(), c.stopPropagation();
                  const se = (le = c.dataTransfer.files) == null ? void 0 : le[0];
                  se && se.type.startsWith("image/") && xe(se, (Me) => p({ ...l, dataUrl: Me }));
                },
                onPaste: (c) => {
                  const se = xp(c);
                  se && (c.preventDefault(), xe(se, (le) => p({ ...l, dataUrl: le })));
                },
                className: "rounded-lg border border-dashed border-zinc-700 hover:border-amber-500/60 focus:border-amber-500 bg-zinc-950/70 p-2.5 text-center space-y-1.5 outline-none transition-colors",
                children: [
                  /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-center gap-2", children: [
                    /* @__PURE__ */ i.jsxs("label", { className: "inline-flex items-center justify-center gap-1.5 rounded border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 px-2.5 py-1 text-xs font-medium text-zinc-100 cursor-pointer", children: [
                      /* @__PURE__ */ i.jsx(wc, { className: "w-3.5 h-3.5 text-amber-400" }),
                      /* @__PURE__ */ i.jsx("span", { children: l.dataUrl ? "Replace Photo" : "Upload Photo" }),
                      /* @__PURE__ */ i.jsx(
                        "input",
                        {
                          type: "file",
                          accept: "image/*",
                          className: "hidden",
                          onChange: (c) => {
                            var se;
                            return void xe((se = c.target.files) == null ? void 0 : se[0], (le) => p({ ...l, dataUrl: le }));
                          }
                        }
                      )
                    ] }),
                    l.dataUrl && /* @__PURE__ */ i.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => p({ ...l, dataUrl: "" }),
                        className: "rounded border border-zinc-800 px-2 py-1 text-[11px] text-zinc-400 hover:text-rose-400",
                        children: "Clear"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ i.jsx("div", { className: "text-[10px] text-zinc-500", children: "Drag & drop photo or click & Ctrl+V paste (auto-compressed)" })
                ]
              }
            ),
            U && /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    U(l.foundryPath).then((c) => {
                      c && p({ ...l, foundryPath: c, dataUrl: "" });
                    });
                  },
                  className: "inline-flex items-center justify-center gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500/25 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors",
                  title: "Choose photo via Foundry VTT FilePicker",
                  children: [
                    /* @__PURE__ */ i.jsx(Sp, { className: "w-3.5 h-3.5 text-amber-400" }),
                    /* @__PURE__ */ i.jsx("span", { children: l.foundryPath ? "Change Image" : "Choose Image" })
                  ]
                }
              ),
              l.foundryPath && /* @__PURE__ */ i.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => p({ ...l, foundryPath: "" }),
                  className: "rounded-md border border-zinc-800 px-2 py-1.5 text-[11px] text-zinc-400 hover:text-rose-400 transition-colors",
                  children: "Clear"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Foundry VTT Path / URL" }),
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  className: A,
                  value: l.foundryPath,
                  onChange: (c) => p({ ...l, foundryPath: c.target.value }),
                  placeholder: "worlds/my-world/assets/photo.webp"
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Photo Filter" }),
                /* @__PURE__ */ i.jsxs("select", { className: A, value: l.filter, onChange: (c) => p({ ...l, filter: c.target.value }), children: [
                  /* @__PURE__ */ i.jsx("option", { value: "vintage", children: "Vintage" }),
                  /* @__PURE__ */ i.jsx("option", { value: "sepia", children: "Sepia" }),
                  /* @__PURE__ */ i.jsx("option", { value: "noir", children: "Noir" }),
                  /* @__PURE__ */ i.jsx("option", { value: "none", children: "None" })
                ] })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Alt Description" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.alt, onChange: (c) => p({ ...l, alt: c.target.value }) })
              ] })
            ] })
          ] }),
          l.type === "polaroid_tape" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Tape Label" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.label, onChange: (c) => p({ ...l, label: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Position" }),
              /* @__PURE__ */ i.jsxs("select", { className: A, value: l.position, onChange: (c) => p({ ...l, position: c.target.value }), children: [
                /* @__PURE__ */ i.jsx("option", { value: "top-center", children: "Top Center" }),
                /* @__PURE__ */ i.jsx("option", { value: "top-left", children: "Top Left" }),
                /* @__PURE__ */ i.jsx("option", { value: "top-right", children: "Top Right" })
              ] })
            ] })
          ] }),
          l.type === "polaroid_caption" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Handwritten Caption" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.caption, onChange: (c) => p({ ...l, caption: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Date Stamp" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.dateStamp, onChange: (c) => p({ ...l, dateStamp: c.target.value }) })
            ] })
          ] }),
          l.type === "blueprint_callout" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-4 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Pin #" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.pinNumber, onChange: (c) => p({ ...l, pinNumber: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: "col-span-3", children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Component" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.component, onChange: (c) => p({ ...l, component: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Technical Spec" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.spec, onChange: (c) => p({ ...l, spec: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Notes" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.notes, onChange: (c) => p({ ...l, notes: c.target.value }) })
            ] })
          ] }),
          l.type === "bestiary_taxonomy" && /* @__PURE__ */ i.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Habitat" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.habitat, onChange: (c) => p({ ...l, habitat: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Threat Level" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.threat, onChange: (c) => p({ ...l, threat: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Harvestable Components" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.components, onChange: (c) => p({ ...l, components: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Behavior" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.behavior, onChange: (c) => p({ ...l, behavior: c.target.value }) })
            ] })
          ] }),
          l.type === "tablet_epitaph_divider" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Carved Inscription" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.inscription, onChange: (c) => p({ ...l, inscription: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Ornament" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.ornament, onChange: (c) => p({ ...l, ornament: c.target.value }) })
            ] })
          ] }),
          l.type === "pamphlet_sigil_banner" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-4 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Sigil" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.sigil, onChange: (c) => p({ ...l, sigil: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: "col-span-3", children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Proclamation" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.proclamation, onChange: (c) => p({ ...l, proclamation: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Subtext" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.subtext, onChange: (c) => p({ ...l, subtext: c.target.value }) })
            ] })
          ] }),
          l.type === "ledger_row" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Lot #" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.lotNumber, onChange: (c) => p({ ...l, lotNumber: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Starting Bid" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.bid, onChange: (c) => p({ ...l, bid: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Item" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.item, onChange: (c) => p({ ...l, item: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Provenance" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.provenance, onChange: (c) => p({ ...l, provenance: c.target.value }) })
            ] })
          ] }),
          l.type === "holo_hazard_banner" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Skewed Tag" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.tag, onChange: (c) => p({ ...l, tag: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Headline" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.headline, onChange: (c) => p({ ...l, headline: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Subline" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.subline, onChange: (c) => p({ ...l, subline: c.target.value }) })
            ] })
          ] }),
          l.type === "cctv_dialogue_row" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Timecode" }),
                /* @__PURE__ */ i.jsx("input", { className: `${A} font-mono`, value: l.timecode, onChange: (c) => p({ ...l, timecode: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Speaker" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.speaker, onChange: (c) => p({ ...l, speaker: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Type" }),
                /* @__PURE__ */ i.jsxs("select", { className: A, value: l.kind, onChange: (c) => p({ ...l, kind: c.target.value }), children: [
                  /* @__PURE__ */ i.jsx("option", { value: "SPEECH", children: "SPEECH" }),
                  /* @__PURE__ */ i.jsx("option", { value: "MOTION", children: "MOTION" }),
                  /* @__PURE__ */ i.jsx("option", { value: "ALERT", children: "ALERT" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Transcript Line" }),
              /* @__PURE__ */ i.jsx("textarea", { rows: 2, className: A, value: l.text, onChange: (c) => p({ ...l, text: c.target.value }) })
            ] })
          ] }),
          l.type === "shard_decrypt_bar" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Sector Label" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.sectorLabel, onChange: (c) => p({ ...l, sectorLabel: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Status" }),
                /* @__PURE__ */ i.jsxs("select", { className: A, value: l.status, onChange: (c) => p({ ...l, status: c.target.value }), children: [
                  /* @__PURE__ */ i.jsx("option", { value: "LOCKED", children: "LOCKED" }),
                  /* @__PURE__ */ i.jsx("option", { value: "DECRYPTING", children: "DECRYPTING" }),
                  /* @__PURE__ */ i.jsx("option", { value: "CORRUPTED", children: "CORRUPTED" }),
                  /* @__PURE__ */ i.jsx("option", { value: "UNLOCKED", children: "UNLOCKED" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsxs("label", { className: E, children: [
                "Progress (",
                l.percent,
                "%)"
              ] }),
              /* @__PURE__ */ i.jsx("input", { type: "range", min: 0, max: 100, value: l.percent, onChange: (c) => p({ ...l, percent: Number(c.target.value) }), className: "w-full accent-amber-500" })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Data Snippet" }),
              /* @__PURE__ */ i.jsx("input", { className: `${A} font-mono`, value: l.snippet, onChange: (c) => p({ ...l, snippet: c.target.value }) })
            ] })
          ] }),
          l.type === "contract_status_pills" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Pay" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.pay, onChange: (c) => p({ ...l, pay: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Threat" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.threat, onChange: (c) => p({ ...l, threat: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Location" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.location, onChange: (c) => p({ ...l, location: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Target Intel" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.target, onChange: (c) => p({ ...l, target: c.target.value }) })
            ] })
          ] }),
          l.type === "pass_gate_header" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Gate / Access Code" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.gateCode, onChange: (c) => p({ ...l, gateCode: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Sector / Unit" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.sectorUnit, onChange: (c) => p({ ...l, sectorUnit: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Holder Name" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.holderName, onChange: (c) => p({ ...l, holderName: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Clearance Stamp" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.clearance, onChange: (c) => p({ ...l, clearance: c.target.value }) })
            ] })
          ] }),
          l.type === "postcard_address_col" && /* @__PURE__ */ i.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Stamp" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.stampText, onChange: (c) => p({ ...l, stampText: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Postmark City" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.postmarkCity, onChange: (c) => p({ ...l, postmarkCity: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Postmark Date" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.postmarkDate, onChange: (c) => p({ ...l, postmarkDate: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Recipient Name" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.recipientName, onChange: (c) => p({ ...l, recipientName: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Address Line 1" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.addressLine1, onChange: (c) => p({ ...l, addressLine1: c.target.value }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: E, children: "Address Line 2" }),
                /* @__PURE__ */ i.jsx("input", { className: A, value: l.addressLine2, onChange: (c) => p({ ...l, addressLine2: c.target.value }) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Address Line 3" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.addressLine3, onChange: (c) => p({ ...l, addressLine3: c.target.value }) })
            ] })
          ] }),
          l.type === "evidence_stamp_header" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Evidence # Stamp" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.evidenceNo, onChange: (c) => p({ ...l, evidenceNo: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Chain Status" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.chainStatus, onChange: (c) => p({ ...l, chainStatus: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Case Title" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.caseTitle, onChange: (c) => p({ ...l, caseTitle: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Collected By" }),
              /* @__PURE__ */ i.jsx("input", { className: A, value: l.collectedBy, onChange: (c) => p({ ...l, collectedBy: c.target.value }) })
            ] })
          ] }),
          l.type === "telegram_stop_line" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: E, children: "Wire Dispatch Segment" }),
              /* @__PURE__ */ i.jsx("input", { className: `${A} font-mono uppercase`, value: l.segment, onChange: (c) => p({ ...l, segment: c.target.value }) })
            ] }),
            /* @__PURE__ */ i.jsxs("label", { className: "inline-flex items-center gap-2 text-xs text-zinc-200 cursor-pointer", children: [
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: l.includeStop,
                  onChange: (c) => p({ ...l, includeStop: c.target.checked }),
                  className: "accent-amber-500"
                }
              ),
              /* @__PURE__ */ i.jsx("span", { children: "Append STOP delimiter" })
            ] })
          ] })
        ] })
      ]
    }
  );
}, _s = {
  parchment: { bg: "linear-gradient(135deg, #f3e4c3, #d9ba82)", border: "#8a643b", ink: "#2c1e12", accent: "#991b1b" },
  "brass-alchemy": { bg: "#1c1712", border: "#7c5a2b", ink: "#f5ead6", accent: "#d4a24c" },
  "arcane-stone": { bg: "#141521", border: "#46436b", ink: "#e8e7f7", accent: "#8b5cf6" },
  "obsidian-vault": { bg: "#0d0c12", border: "#4b2334", ink: "#f3f1f5", accent: "#e11d48" },
  "tavern-wood": { bg: "#2b1b12", border: "#6b4423", ink: "#f5e7d0", accent: "#b45309" },
  specimen: { bg: "#1c1814", border: "#8c6637", ink: "#ede0c8", accent: "#d97706" },
  wanted: { bg: "linear-gradient(135deg, #e7d3ad, #c6a066)", border: "#3d2412", ink: "#27180c", accent: "#7c2d12" },
  blueprint: { bg: "#0b2d52", border: "#7dd3fc", ink: "#f0f9ff", accent: "#38bdf8" },
  bestiary: { bg: "#faf5e8", border: "#443728", ink: "#29231b", accent: "#4d7c0f" },
  tablet: { bg: "linear-gradient(135deg, #52525b, #27272a)", border: "#71717a", ink: "#e4e4e7", accent: "#a1a1aa" },
  pamphlet: { bg: "#e7dcc4", border: "#18130f", ink: "#18130f", accent: "#b91c1c" },
  ledger: { bg: "#f6eed8", border: "#856d47", ink: "#292118", accent: "#991b1b" },
  "cyber-crt": { bg: "#040c07", border: "#22c55e", ink: "#4ade80", accent: "#4ade80" },
  crt: { bg: "#040c07", border: "#22c55e", ink: "#4ade80", accent: "#4ade80" },
  "rusted-boiler": { bg: "#1a1413", border: "#6b3b2c", ink: "#efe2dc", accent: "#c25934" },
  phone: { bg: "#0f172a", border: "#3b82f6", ink: "#f1f5f9", accent: "#3b82f6" },
  laptop: { bg: "#111827", border: "#6366f1", ink: "#e5e7eb", accent: "#6366f1" },
  netlog: { bg: "#07070c", border: "#f43f5e", ink: "#e2e8f0", accent: "#06b6d4" },
  memo: { bg: "#f8fafc", border: "#0f172a", ink: "#0f172a", accent: "#dc2626" },
  medical: { bg: "#ffffff", border: "#dc2626", ink: "#0f172a", accent: "#dc2626" },
  holoboard: { bg: "#0b0a12", border: "#ec4899", ink: "#f8fafc", accent: "#facc15" },
  cctv: { bg: "#111316", border: "#52525b", ink: "#e4e4e7", accent: "#ef4444" },
  datashard: { bg: "#0d0c0a", border: "#f59e0b", ink: "#f4f4f5", accent: "#f59e0b" },
  contract: { bg: "#101014", border: "#facc15", ink: "#f4f4f5", accent: "#facc15" },
  pass: { bg: "#f8fafc", border: "#0d9488", ink: "#0f172a", accent: "#0d9488" },
  receipt: { bg: "#f7f5ee", border: "#a1a1aa", ink: "#18181b", accent: "#dc2626" },
  newspaper: { bg: "#ebe4d5", border: "#57534e", ink: "#1c1917", accent: "#1c1917" },
  polaroid: { bg: "#fafaf9", border: "#d6d3d1", ink: "#1c1917", accent: "#eab308" },
  postcard: { bg: "#f9f3e3", border: "#c2410c", ink: "#292524", accent: "#c2410c" },
  evidence: { bg: "#e9d7b0", border: "#9a7b47", ink: "#1c1917", accent: "#b91c1c" },
  "espionage-microfiche": { bg: "#161b22", border: "#475569", ink: "#e2e8f0", accent: "#cbd5e1" },
  telegram: { bg: "#ead8a8", border: "#71562c", ink: "#261c0f", accent: "#854d0e" }
}, Y1 = ({ themeId: l }) => {
  const o = _s[l];
  return /* @__PURE__ */ i.jsxs(
    "span",
    {
      className: "w-7 h-7 rounded border shrink-0 flex flex-col justify-center gap-0.5 p-1 shadow-inner",
      style: { background: o.bg, borderColor: o.border },
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ i.jsx("span", { className: "h-1 w-full rounded-full", style: { backgroundColor: o.accent } }),
        /* @__PURE__ */ i.jsx("span", { className: "h-0.5 w-3/4 rounded-full opacity-70", style: { backgroundColor: o.ink } }),
        /* @__PURE__ */ i.jsx("span", { className: "h-0.5 w-1/2 rounded-full opacity-45", style: { backgroundColor: o.ink } })
      ]
    }
  );
}, F = "w-full rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 outline-none", W = "block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1", $1 = ({
  doc: l,
  activeTab: o,
  onChangeTab: u,
  selectedBlockId: h,
  stylePresets: f,
  templates: j,
  favoriteThemes: H,
  allowLocalImageUpload: V = !0,
  enableFoundryEnrichers: U = !1,
  onPickImage: Z,
  onSelectBlock: M,
  onUpdateDoc: p,
  onSwitchTheme: X,
  onToggleFavoriteTheme: me,
  onLoadThemeSample: we,
  onSaveStylePreset: be,
  onApplyStylePreset: ve,
  onDeleteStylePreset: ze,
  onSaveTemplate: Oe,
  onApplyTemplate: fe,
  onDeleteTemplate: Te,
  designThemePickerSlot: he,
  liveTabLabel: xe = "Live",
  liveTabContent: D
}) => {
  var Dt, wa, Qt, Ma, La, ha;
  const [c, se] = $.useState(((Dt = xa[l.theme]) == null ? void 0 : Dt.category) ?? "fantasy"), [le, Me] = $.useState(""), [He, Pe] = $.useState(!1), [st, Re] = $.useState(""), [G, _] = $.useState(((wa = l.blocks[0]) == null ? void 0 : wa.id) ?? null), [Y, pe] = $.useState(null), [Se, qe] = $.useState(null), [yt, Ot] = $.useState(""), [y, L] = $.useState(""), J = xa[l.theme], { themeBlocks: te, generalBlocks: Ce } = Kb(l.theme), B = (g, q) => {
    p((de) => ({
      ...de,
      metadata: { ...de.metadata, [g]: q }
    }));
  }, Ee = (g, q) => {
    p((de) => ({
      ...de,
      effects: { ...de.effects, [g]: q }
    }));
  }, ae = (g, q) => {
    p((de) => ({
      ...de,
      colorOverrides: {
        ...de.colorOverrides,
        [g]: q
      }
    }));
  }, oe = () => {
    p((g) => {
      const { colorOverrides: q, ...de } = g;
      return de;
    });
  }, qt = !!((Qt = l.colorOverrides) != null && Qt.accent || (Ma = l.colorOverrides) != null && Ma.ink || (La = l.colorOverrides) != null && La.bgTint), Na = (g) => {
    const q = Fb(g);
    p((de) => ({
      ...de,
      blocks: [...de.blocks, q]
    })), M(q.id), _(q.id);
  }, Sa = (g) => {
    p((q) => ({
      ...q,
      blocks: q.blocks.map((de) => de.id === g.id ? g : de)
    }));
  }, Rt = (g, q) => {
    q < 0 || q >= l.blocks.length || g === q || p((de) => {
      const Ze = [...de.blocks], [Ge] = Ze.splice(g, 1);
      return Ze.splice(q, 0, Ge), { ...de, blocks: Ze };
    });
  }, nt = (g) => {
    const q = { ...g, id: k() };
    p((de) => {
      const Ze = de.blocks.findIndex((ft) => ft.id === g.id), Ge = [...de.blocks];
      return Ge.splice(Ze + 1, 0, q), { ...de, blocks: Ge };
    }), M(q.id), _(q.id);
  }, Ye = (g) => {
    p((q) => ({
      ...q,
      blocks: q.blocks.filter((de) => de.id !== g)
    })), h === g && M(null);
  };
  return /* @__PURE__ */ i.jsxs("aside", { className: "studio-no-print w-full lg:w-[410px] xl:w-[440px] shrink-0 border-r border-zinc-800/90 bg-zinc-950 flex flex-col h-full overflow-hidden", children: [
    /* @__PURE__ */ i.jsxs(
      "div",
      {
        className: `grid ${D ? "grid-cols-4" : "grid-cols-3"} border-b border-zinc-800 bg-zinc-950 p-1.5 gap-1 shrink-0`,
        children: [
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              type: "button",
              onClick: () => u("blocks"),
              className: `flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${o === "blocks" ? "bg-zinc-800 text-amber-400 shadow-sm" : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"}`,
              children: [
                /* @__PURE__ */ i.jsx(Lx, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ i.jsxs("span", { className: "truncate", children: [
                  "Blocks (",
                  l.blocks.length,
                  ")"
                ] })
              ]
            }
          ),
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              type: "button",
              onClick: () => u("design"),
              className: `flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${o === "design" ? "bg-zinc-800 text-amber-400 shadow-sm" : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"}`,
              children: [
                /* @__PURE__ */ i.jsx(Cp, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ i.jsx("span", { className: "truncate", children: "Design" })
              ]
            }
          ),
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              type: "button",
              onClick: () => u("presets"),
              className: `flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${o === "presets" ? "bg-zinc-800 text-amber-400 shadow-sm" : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"}`,
              children: [
                /* @__PURE__ */ i.jsx(ix, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ i.jsx("span", { className: "truncate", children: "Presets" })
              ]
            }
          ),
          D && /* @__PURE__ */ i.jsxs(
            "button",
            {
              type: "button",
              onClick: () => u("live"),
              className: `flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${o === "live" ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 shadow-sm" : "text-zinc-400 hover:text-emerald-200 hover:bg-zinc-900"}`,
              children: [
                /* @__PURE__ */ i.jsx(Sc, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ i.jsx("span", { className: "truncate", children: xe })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ i.jsxs("div", { className: "flex-1 overflow-y-auto p-3.5 space-y-5", children: [
      o === "live" && D,
      o === "blocks" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ i.jsx("div", { className: "text-[10px] uppercase tracking-wider text-zinc-400", children: "Active Theme" }),
            /* @__PURE__ */ i.jsx("div", { className: "text-xs font-semibold text-zinc-100 truncate", children: J.name })
          ] }),
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              type: "button",
              onClick: () => we(l.theme),
              className: "inline-flex items-center gap-1 rounded border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 px-2 py-1 text-[11px] font-medium text-amber-300 transition-colors shrink-0",
              title: `Replace blocks & metadata with ${J.shortName} starter sample`,
              children: [
                /* @__PURE__ */ i.jsx(M1, { className: "w-3 h-3" }),
                /* @__PURE__ */ i.jsx("span", { children: "Load Sample" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("section", { className: "space-y-2.5", children: [
          /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "text-[10px] font-bold uppercase tracking-wider text-amber-400/90 mb-1.5", children: [
              "+ Add ",
              J.shortName,
              " Block"
            ] }),
            /* @__PURE__ */ i.jsx("div", { className: "flex flex-wrap gap-1.5", children: te.map((g) => /* @__PURE__ */ i.jsxs(
              "button",
              {
                type: "button",
                onClick: () => Na(g.type),
                title: g.description,
                className: "inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1 text-[11px] font-medium text-amber-200 transition-colors",
                children: [
                  /* @__PURE__ */ i.jsx(fc, { className: "w-3 h-3" }),
                  /* @__PURE__ */ i.jsx("span", { children: g.shortLabel })
                ]
              },
              g.type
            )) })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
              /* @__PURE__ */ i.jsx("div", { className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400", children: "+ Add General Block" }),
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => Pe((g) => !g),
                  className: `text-[10px] font-semibold transition-colors ${He ? "text-amber-400" : "text-zinc-500 hover:text-zinc-300"}`,
                  children: He ? "Hide All Blocks" : `Browse All (${Fi.length})`
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
              Ce.filter((g) => g.type !== "gm_secret").map((g) => /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => Na(g.type),
                  title: g.description,
                  className: "inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-colors",
                  children: [
                    /* @__PURE__ */ i.jsx(fc, { className: "w-3 h-3 text-zinc-400" }),
                    /* @__PURE__ */ i.jsx("span", { children: g.shortLabel })
                  ]
                },
                g.type
              )),
              U && /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => Na("gm_secret"),
                  title: "Insert a standalone Foundry VTT GM-only <section class='secret'> block",
                  className: "inline-flex items-center gap-1 rounded-md border border-orange-500/40 bg-orange-500/10 hover:bg-orange-500/20 px-2.5 py-1 text-[11px] font-semibold text-orange-200 transition-colors",
                  children: [
                    /* @__PURE__ */ i.jsx(Os, { className: "w-3 h-3 text-orange-400" }),
                    /* @__PURE__ */ i.jsx("span", { children: "+ GM Secret Block" })
                  ]
                }
              )
            ] })
          ] }),
          He && /* @__PURE__ */ i.jsxs("div", { className: "rounded-lg border border-zinc-800 bg-zinc-900/50 p-2.5 space-y-2", children: [
            /* @__PURE__ */ i.jsx(
              "input",
              {
                type: "text",
                value: st,
                onChange: (g) => Re(g.target.value),
                placeholder: "Filter all 50 blocks (e.g. redacted, barcode, seal...)",
                className: "w-full rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-[11px] text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 outline-none"
              }
            ),
            /* @__PURE__ */ i.jsx("div", { className: "flex flex-wrap gap-1 max-h-36 overflow-y-auto", children: Fi.filter((g) => {
              const q = st.trim().toLowerCase();
              return q ? `${g.label} ${g.shortLabel} ${g.category} ${g.description}`.toLowerCase().includes(q) : !0;
            }).map((g) => /* @__PURE__ */ i.jsxs(
              "button",
              {
                type: "button",
                onClick: () => Na(g.type),
                title: `${g.label} (${g.category}) — ${g.description}`,
                className: "inline-flex items-center gap-1 rounded border border-zinc-800 bg-zinc-950 hover:border-amber-500/50 hover:text-amber-200 px-2 py-0.5 text-[10px] font-medium text-zinc-300 transition-colors",
                children: [
                  /* @__PURE__ */ i.jsx(fc, { className: "w-2.5 h-2.5 text-amber-400/80" }),
                  /* @__PURE__ */ i.jsx("span", { children: g.shortLabel })
                ]
              },
              `all-${g.type}`
            )) })
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("section", { className: "space-y-2", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ i.jsx("h2", { className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400", children: "Handout Blocks" }),
            /* @__PURE__ */ i.jsx("span", { className: "text-[10px] text-zinc-500", children: "Drag to reorder • Click canvas to edit" })
          ] }),
          l.blocks.length === 0 ? /* @__PURE__ */ i.jsx("div", { className: "rounded-lg border border-dashed border-zinc-800 p-6 text-center text-xs text-zinc-500", children: "No blocks yet. Click any button above to insert a block." }) : /* @__PURE__ */ i.jsx("div", { className: "space-y-2", children: l.blocks.map((g, q) => /* @__PURE__ */ i.jsx(
            V1,
            {
              block: g,
              index: q,
              total: l.blocks.length,
              isSelected: h === g.id,
              isExpanded: G === g.id || h === g.id,
              isDragging: Y === q,
              dropIndicator: Se && Se.index === q && Y !== q ? Se.edge : null,
              allowLocalImageUpload: V,
              onPickImage: Z,
              onSelect: () => {
                M(g.id), _(g.id);
              },
              onToggleExpand: () => _((de) => de === g.id ? null : g.id),
              onChange: Sa,
              onMove: Rt,
              onDuplicate: () => nt(g),
              onDelete: () => Ye(g.id),
              onDragStart: (de) => {
                pe(de), qe(null);
              },
              onDragOver: (de, Ze, Ge) => {
                if (de.preventDefault(), Y === null || Y === Ze) {
                  qe(null);
                  return;
                }
                qe(
                  (ft) => ft && ft.index === Ze && ft.edge === Ge ? ft : { index: Ze, edge: Ge }
                );
              },
              onDragEnd: () => {
                pe(null), qe(null);
              },
              onDrop: (de, Ze) => {
                if (Y !== null) {
                  let Ge = Ze === "bottom" ? de + 1 : de;
                  Y < Ge && (Ge -= 1), Ge = Math.max(0, Math.min(l.blocks.length - 1, Ge)), Y !== Ge && Rt(Y, Ge);
                }
                pe(null), qe(null);
              }
            },
            g.id
          )) })
        ] })
      ] }),
      o === "design" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        he ? /* @__PURE__ */ i.jsxs("section", { className: "space-y-2.5", children: [
          he,
          /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-1.5", children: [
            /* @__PURE__ */ i.jsx("span", { className: "text-[11px] font-medium text-zinc-300 truncate", children: J.name }),
            /* @__PURE__ */ i.jsxs(
              "button",
              {
                type: "button",
                onClick: () => we(l.theme),
                className: "text-[11px] text-amber-400 hover:text-amber-300 font-medium shrink-0",
                children: [
                  "Load ",
                  J.shortName,
                  " Sample"
                ]
              }
            )
          ] })
        ] }) : /* @__PURE__ */ i.jsxs("section", { className: "space-y-2.5", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ i.jsxs("h2", { className: "text-[11px] font-bold uppercase tracking-wider text-zinc-300", children: [
              "Theme Presets (",
              yc.length,
              ")"
            ] }),
            /* @__PURE__ */ i.jsxs(
              "button",
              {
                type: "button",
                onClick: () => we(l.theme),
                className: "text-[11px] text-amber-400 hover:text-amber-300 font-medium",
                children: [
                  "Load ",
                  J.shortName,
                  " Sample"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ i.jsx(f1, { className: "w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
            /* @__PURE__ */ i.jsx(
              "input",
              {
                type: "text",
                value: le,
                onChange: (g) => Me(g.target.value),
                placeholder: "Search themes (specimen, cyber, receipt, poster...)",
                "aria-label": "Search themes",
                className: "w-full rounded-md border border-zinc-800 bg-zinc-900 pl-8 pr-7 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 outline-none"
              }
            ),
            le && /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                onClick: () => Me(""),
                className: "absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200",
                "aria-label": "Clear theme search",
                children: /* @__PURE__ */ i.jsx(Tc, { className: "w-3.5 h-3.5" })
              }
            )
          ] }),
          (() => {
            const g = H.map((q) => xa[q]).filter((q) => !!q && up(q, le));
            return g.length === 0 ? null : /* @__PURE__ */ i.jsxs("div", { className: "space-y-1.5 rounded-lg border border-amber-500/25 bg-amber-500/5 p-2", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-400", children: [
                /* @__PURE__ */ i.jsx(pc, { className: "w-3 h-3 fill-amber-400 text-amber-400" }),
                /* @__PURE__ */ i.jsxs("span", { children: [
                  "Favorites (",
                  g.length,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx("div", { className: "grid grid-cols-2 gap-1.5", children: g.map((q) => {
                const de = q.id === l.theme;
                return /* @__PURE__ */ i.jsxs(
                  "div",
                  {
                    className: `flex items-center justify-between gap-1 rounded-md border px-2 py-1.5 transition-colors ${de ? "border-amber-500 bg-amber-500/15 text-zinc-100" : "border-zinc-800/90 bg-zinc-950/70 text-zinc-300 hover:border-zinc-700"}`,
                    children: [
                      /* @__PURE__ */ i.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => X(q.id),
                          className: "flex items-center gap-1.5 flex-1 min-w-0 text-left",
                          children: [
                            /* @__PURE__ */ i.jsx(
                              "span",
                              {
                                className: "w-2 h-2 rounded-full shrink-0",
                                style: { backgroundColor: q.accentColor }
                              }
                            ),
                            /* @__PURE__ */ i.jsx("span", { className: "text-xs font-semibold truncate", children: q.shortName })
                          ]
                        }
                      ),
                      /* @__PURE__ */ i.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => me(q.id),
                          className: "p-0.5 text-amber-400 hover:text-amber-200 shrink-0",
                          title: `Unpin ${q.name}`,
                          "aria-label": `Unpin ${q.name}`,
                          children: /* @__PURE__ */ i.jsx(pc, { className: "w-3 h-3 fill-amber-400" })
                        }
                      )
                    ]
                  },
                  `fav-${q.id}`
                );
              }) })
            ] });
          })(),
          !le.trim() && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx("div", { className: "grid grid-cols-3 gap-1 rounded-md bg-zinc-900 p-1 border border-zinc-800", children: Es.map((g) => {
              const q = cp(g.id).length, de = c === g.id;
              return /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => se(g.id),
                  title: g.label,
                  className: `rounded py-1 px-1.5 text-[11px] font-semibold transition-colors truncate ${de ? "bg-amber-500 text-zinc-950 shadow-sm" : "text-zinc-400 hover:text-zinc-200"}`,
                  children: [
                    g.shortLabel,
                    " (",
                    q,
                    ")"
                  ]
                },
                g.id
              );
            }) }),
            /* @__PURE__ */ i.jsx("div", { className: "text-[10px] text-zinc-500", children: (ha = Es.find((g) => g.id === c)) == null ? void 0 : ha.label })
          ] }),
          (() => {
            const g = le.trim() ? yc.filter((q) => up(q, le)) : cp(c);
            return g.length === 0 ? /* @__PURE__ */ i.jsxs("div", { className: "rounded-lg border border-dashed border-zinc-800 p-4 text-center text-xs text-zinc-500", children: [
              "No themes match “",
              le,
              "”."
            ] }) : /* @__PURE__ */ i.jsx("div", { className: "grid grid-cols-2 gap-1.5", children: g.map((q) => {
              var Ge;
              const de = q.id === l.theme, Ze = H.includes(q.id);
              return /* @__PURE__ */ i.jsxs(
                "div",
                {
                  title: q.description,
                  className: `flex items-center justify-between gap-1.5 rounded-lg border px-2 py-1.5 transition-colors ${de ? "border-amber-500 bg-amber-500/10 text-zinc-100" : "border-zinc-800/90 bg-zinc-900/50 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900"}`,
                  children: [
                    /* @__PURE__ */ i.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => X(q.id),
                        className: "flex items-center gap-2 flex-1 min-w-0 text-left",
                        children: [
                          /* @__PURE__ */ i.jsx(Y1, { themeId: q.id }),
                          /* @__PURE__ */ i.jsxs("div", { className: "min-w-0 flex-1", children: [
                            /* @__PURE__ */ i.jsx("div", { className: "text-xs font-semibold truncate", children: q.shortName }),
                            le.trim() && /* @__PURE__ */ i.jsx("div", { className: "text-[9px] uppercase tracking-wider text-zinc-500", children: (Ge = Es.find((ft) => ft.id === q.category)) == null ? void 0 : Ge.shortLabel })
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ i.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => me(q.id),
                        className: `p-0.5 rounded shrink-0 transition-colors ${Ze ? "text-amber-400" : "text-zinc-600 hover:text-zinc-300"}`,
                        title: Ze ? `Unpin ${q.name}` : `Pin ${q.name} to Favorites`,
                        "aria-label": Ze ? `Unpin ${q.name}` : `Pin ${q.name} to Favorites`,
                        children: /* @__PURE__ */ i.jsx(pc, { className: `w-3.5 h-3.5 ${Ze ? "fill-amber-400" : ""}` })
                      }
                    )
                  ]
                },
                q.id
              );
            }) });
          })()
        ] }),
        /* @__PURE__ */ i.jsxs("section", { className: "space-y-3 rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-3", children: [
          J.variants && J.variants.length > 0 && /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsx("label", { className: W, children: "Theme Variant" }),
            /* @__PURE__ */ i.jsx("div", { className: "flex flex-wrap gap-1.5", children: J.variants.map((g) => /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                onClick: () => B("variant", g.value),
                className: `rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${l.metadata.variant === g.value ? "border-amber-500 bg-amber-500/15 text-amber-200" : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"}`,
                children: g.label
              },
              g.value
            )) })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
              /* @__PURE__ */ i.jsx("label", { className: "text-[10px] font-semibold uppercase tracking-wider text-zinc-400", children: "Font Scale" }),
              /* @__PURE__ */ i.jsxs("span", { className: "text-xs font-mono text-amber-400", children: [
                Math.round(l.fontScale * 100),
                "%"
              ] })
            ] }),
            /* @__PURE__ */ i.jsx(
              "input",
              {
                type: "range",
                min: 0.8,
                max: 1.35,
                step: 0.05,
                value: l.fontScale,
                onChange: (g) => p((q) => ({ ...q, fontScale: Number(g.target.value) })),
                className: "w-full accent-amber-500"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsx("label", { className: W, children: "Canvas Aspect Ratio" }),
            /* @__PURE__ */ i.jsx("div", { className: "grid grid-cols-3 gap-1", children: Object.values(js).map((g) => /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                onClick: () => p((q) => ({ ...q, aspectRatio: g.id })),
                className: `rounded border py-1 text-[11px] font-medium transition-colors ${l.aspectRatio === g.id ? "border-amber-500 bg-amber-500/15 text-amber-200" : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"}`,
                title: g.description,
                children: g.shortLabel
              },
              g.id
            )) })
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("section", { className: "space-y-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-3", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ i.jsx(Cp, { className: "w-3.5 h-3.5 text-amber-400" }),
              /* @__PURE__ */ i.jsx("h3", { className: "text-[11px] font-bold uppercase tracking-wider text-zinc-300", children: "Colors" })
            ] }),
            qt && /* @__PURE__ */ i.jsxs(
              "button",
              {
                type: "button",
                onClick: oe,
                className: "inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-300 hover:text-amber-300 transition-colors",
                children: [
                  /* @__PURE__ */ i.jsx(r1, { className: "w-3 h-3" }),
                  /* @__PURE__ */ i.jsx("span", { children: "Reset to Theme Default" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx("div", { className: "grid grid-cols-3 gap-2", children: [
            ["accent", "Accent", _s[l.theme].accent],
            ["ink", "Ink / Text", _s[l.theme].ink],
            ["bgTint", "Surface Tint", _s[l.theme].border]
          ].map(([g, q, de]) => {
            var ft;
            const Ze = (ft = l.colorOverrides) == null ? void 0 : ft[g], Ge = Ze || de;
            return /* @__PURE__ */ i.jsxs(
              "label",
              {
                className: `flex flex-col gap-1 rounded-md border p-1.5 cursor-pointer transition-colors ${Ze ? "border-amber-500/50 bg-amber-500/10" : "border-zinc-800 bg-zinc-950/60 hover:border-zinc-700"}`,
                children: [
                  /* @__PURE__ */ i.jsx("span", { className: "text-[10px] font-semibold text-zinc-400 truncate", children: q }),
                  /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ i.jsx(
                      "input",
                      {
                        type: "color",
                        value: Ge,
                        onChange: (Wa) => ae(g, Wa.target.value),
                        className: "w-6 h-6 rounded border border-zinc-700 bg-transparent cursor-pointer shrink-0"
                      }
                    ),
                    /* @__PURE__ */ i.jsx("span", { className: "font-mono text-[10px] text-zinc-300 truncate", children: Ze ? Ze.toUpperCase() : "Auto" })
                  ] })
                ]
              },
              g
            );
          }) })
        ] }),
        /* @__PURE__ */ i.jsxs("section", { className: "space-y-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-3", children: [
          /* @__PURE__ */ i.jsx("h3", { className: "text-[11px] font-bold uppercase tracking-wider text-zinc-300", children: "Theme Metadata" }),
          l.theme !== "polaroid" && /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsx("label", { className: W, children: "Title / Header" }),
            /* @__PURE__ */ i.jsx(
              "input",
              {
                className: F,
                value: l.metadata.title,
                onChange: (g) => B("title", g.target.value)
              }
            )
          ] }),
          (l.theme === "parchment" || l.theme === "crt" || l.theme === "cyber-crt" || Ki(l.theme) || l.theme === "specimen" || l.theme === "memo" || l.theme === "medical" || l.theme === "blueprint" || l.theme === "bestiary" || l.theme === "tablet" || l.theme === "pamphlet" || l.theme === "holoboard" || l.theme === "contract") && /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsx("label", { className: W, children: "Subtitle / Kicker" }),
            /* @__PURE__ */ i.jsx(
              "input",
              {
                className: F,
                value: l.metadata.subtitle,
                onChange: (g) => B("subtitle", g.target.value)
              }
            )
          ] }),
          Ki(l.theme) && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Date" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.date, onChange: (g) => B("date", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Author" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.author, onChange: (g) => B("author", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Footer" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.footer, onChange: (g) => B("footer", g.target.value) })
            ] })
          ] }),
          l.theme === "parchment" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Date" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.date, onChange: (g) => B("date", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Author" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.author, onChange: (g) => B("author", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Corner Wax Seal Text" }),
              /* @__PURE__ */ i.jsx("input", { className: F, maxLength: 4, value: l.metadata.waxSealText, onChange: (g) => B("waxSealText", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsx("div", { className: "flex items-end pb-1.5", children: /* @__PURE__ */ i.jsxs("label", { className: "inline-flex items-center gap-2 text-xs text-zinc-200 cursor-pointer", children: [
              /* @__PURE__ */ i.jsx("input", { type: "checkbox", checked: l.metadata.showWaxSeal, onChange: (g) => B("showWaxSeal", g.target.checked), className: "accent-amber-500" }),
              /* @__PURE__ */ i.jsx("span", { children: "Show Corner Seal" })
            ] }) })
          ] }),
          l.theme === "newspaper" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Masthead" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.masthead, onChange: (g) => B("masthead", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: W, children: "Issue Line" }),
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.issueLine, onChange: (g) => B("issueLine", g.target.value) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: W, children: "Date" }),
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.date, onChange: (g) => B("date", g.target.value) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("label", { className: "inline-flex items-center gap-2 text-xs text-zinc-200 cursor-pointer", children: [
              /* @__PURE__ */ i.jsx("input", { type: "checkbox", checked: l.metadata.multiColumn, onChange: (g) => B("multiColumn", g.target.checked), className: "accent-amber-500" }),
              /* @__PURE__ */ i.jsx("span", { children: "Multi-column broadsheet layout" })
            ] })
          ] }),
          (l.theme === "crt" || l.theme === "cyber-crt") && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Timestamp" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.date, onChange: (g) => B("date", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Footer Prompt" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.footer, onChange: (g) => B("footer", g.target.value) })
            ] })
          ] }),
          l.theme === "phone" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Contact Name" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.contactName, onChange: (g) => B("contactName", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Status" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.contactStatus, onChange: (g) => B("contactStatus", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Clock" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.carrierTime, onChange: (g) => B("carrierTime", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Signal & Battery" }),
              /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-1", children: [
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.signalStrength, onChange: (g) => B("signalStrength", g.target.value) }),
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.batteryLevel, onChange: (g) => B("batteryLevel", g.target.value) })
              ] })
            ] })
          ] }),
          l.theme === "laptop" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Window Title Bar" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.windowTitle, onChange: (g) => B("windowTitle", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Open Tabs (comma-separated)" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.tabs, onChange: (g) => B("tabs", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "File Path Breadcrumb" }),
              /* @__PURE__ */ i.jsx("input", { className: `${F} font-mono`, value: l.metadata.breadcrumb, onChange: (g) => B("breadcrumb", g.target.value) })
            ] })
          ] }),
          l.theme === "netlog" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Node-Floor Breadcrumb" }),
              /* @__PURE__ */ i.jsx("input", { className: `${F} font-mono`, value: l.metadata.nodeBreadcrumb, onChange: (g) => B("nodeBreadcrumb", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: W, children: "ICE Alert Badge" }),
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.iceAlertLabel, onChange: (g) => B("iceAlertLabel", g.target.value) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: W, children: "Session ID" }),
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.netSessionId, onChange: (g) => B("netSessionId", g.target.value) })
              ] })
            ] })
          ] }),
          l.theme === "specimen" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Specimen ID" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.specimenId, onChange: (g) => B("specimenId", g.target.value), placeholder: "SPEC-042" })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Status" }),
              /* @__PURE__ */ i.jsxs(
                "select",
                {
                  className: F,
                  value: l.metadata.specimenStatus,
                  onChange: (g) => B("specimenStatus", g.target.value),
                  children: [
                    /* @__PURE__ */ i.jsx("option", { value: "Cataloged", children: "Cataloged" }),
                    /* @__PURE__ */ i.jsx("option", { value: "Unstable", children: "Unstable" }),
                    /* @__PURE__ */ i.jsx("option", { value: "Containment", children: "Containment" }),
                    /* @__PURE__ */ i.jsx("option", { value: "Active", children: "Active" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Origin / Source" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.specimenOrigin, onChange: (g) => B("specimenOrigin", g.target.value), placeholder: "Ashen Catacombs // Sub-Vault IV" })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Classification / Slot" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.dossierClassification, onChange: (g) => B("dossierClassification", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Brass Seal Code" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.sealCode, onChange: (g) => B("sealCode", g.target.value) })
            ] })
          ] }),
          l.theme === "wanted" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: W, children: "Banner Headline" }),
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.bountyHeader, onChange: (g) => B("bountyHeader", g.target.value) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: W, children: "Jurisdiction" }),
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.jurisdiction, onChange: (g) => B("jurisdiction", g.target.value) })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Footer Warning" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.footer, onChange: (g) => B("footer", g.target.value) })
            ] })
          ] }),
          l.theme === "memo" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Clearance Badge" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.clearanceLevel, onChange: (g) => B("clearanceLevel", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Watermark Text" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.watermarkText, onChange: (g) => B("watermarkText", g.target.value) })
            ] })
          ] }),
          l.theme === "medical" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Patient ID" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.patientId, onChange: (g) => B("patientId", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Coverage Plan" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.coveragePlan, onChange: (g) => B("coveragePlan", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Evac Priority Bar" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.evacPriority, onChange: (g) => B("evacPriority", g.target.value) })
            ] })
          ] }),
          l.theme === "receipt" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Vendor / Stall Name" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.vendorName, onChange: (g) => B("vendorName", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Address / District" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.vendorAddress, onChange: (g) => B("vendorAddress", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: W, children: "Currency" }),
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.currencySymbol, onChange: (g) => B("currencySymbol", g.target.value), placeholder: "eb / gp / $" })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: W, children: "Tax / Cut %" }),
                /* @__PURE__ */ i.jsx("input", { type: "number", className: F, value: l.metadata.taxRate, onChange: (g) => B("taxRate", Number(g.target.value)) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsx("label", { className: W, children: "Date" }),
                /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.date, onChange: (g) => B("date", g.target.value) })
              ] })
            ] })
          ] }),
          l.theme === "blueprint" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Drawing #" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.blueprintDrawingNo, onChange: (g) => B("blueprintDrawingNo", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Scale / Rev" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.blueprintScale, onChange: (g) => B("blueprintScale", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Drafted By" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.author, onChange: (g) => B("author", g.target.value) })
            ] })
          ] }),
          l.theme === "bestiary" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Classification" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.bestiaryClassification, onChange: (g) => B("bestiaryClassification", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Folio / Page #" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.bestiaryPageNo, onChange: (g) => B("bestiaryPageNo", g.target.value) })
            ] })
          ] }),
          l.theme === "tablet" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Era / Dynasty" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.tabletEra, onChange: (g) => B("tabletEra", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Footer Note" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.footer, onChange: (g) => B("footer", g.target.value) })
            ] })
          ] }),
          l.theme === "pamphlet" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Tract / Issue Line" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.pamphletIssue, onChange: (g) => B("pamphletIssue", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Footer" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.footer, onChange: (g) => B("footer", g.target.value) })
            ] })
          ] }),
          l.theme === "ledger" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Auction House" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.ledgerHouse, onChange: (g) => B("ledgerHouse", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Auction Date" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.ledgerAuctionDate, onChange: (g) => B("ledgerAuctionDate", g.target.value) })
            ] })
          ] }),
          l.theme === "holoboard" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Corp / Sponsor" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.holoSponsor, onChange: (g) => B("holoSponsor", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Skewed Badge" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.holoBadge, onChange: (g) => B("holoBadge", g.target.value) })
            ] })
          ] }),
          l.theme === "cctv" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Camera ID" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.cctvCamId, onChange: (g) => B("cctvCamId", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Timecode" }),
              /* @__PURE__ */ i.jsx("input", { className: `${F} font-mono`, value: l.metadata.cctvTimecode, onChange: (g) => B("cctvTimecode", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Location" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.cctvLocation, onChange: (g) => B("cctvLocation", g.target.value) })
            ] })
          ] }),
          l.theme === "datashard" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Shard ID" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.shardId, onChange: (g) => B("shardId", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Decrypt Header" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.shardEncryption, onChange: (g) => B("shardEncryption", g.target.value) })
            ] })
          ] }),
          l.theme === "contract" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Fixer Name" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.contractFixer, onChange: (g) => B("contractFixer", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Contract Code" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.contractCode, onChange: (g) => B("contractCode", g.target.value) })
            ] })
          ] }),
          l.theme === "pass" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Issuer / Megablock" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.passIssuer, onChange: (g) => B("passIssuer", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Transit Class" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.passClass, onChange: (g) => B("passClass", g.target.value) })
            ] })
          ] }),
          l.theme === "postcard" && /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsx("label", { className: W, children: "Location Banner" }),
            /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.postcardLocation, onChange: (g) => B("postcardLocation", g.target.value) })
          ] }),
          l.theme === "evidence" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Folder Tab Label" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.evidenceTabLabel, onChange: (g) => B("evidenceTabLabel", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Logged Date" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.date, onChange: (g) => B("date", g.target.value) })
            ] })
          ] }),
          l.theme === "telegram" && /* @__PURE__ */ i.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Telegraph Office" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.telegramOffice, onChange: (g) => B("telegramOffice", g.target.value) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("label", { className: W, children: "Wire #" }),
              /* @__PURE__ */ i.jsx("input", { className: F, value: l.metadata.telegramWireNo, onChange: (g) => B("telegramWireNo", g.target.value) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("section", { className: "space-y-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-3", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ i.jsx(y1, { className: "w-3.5 h-3.5 text-amber-400" }),
            /* @__PURE__ */ i.jsx("h3", { className: "text-[11px] font-bold uppercase tracking-wider text-zinc-300", children: "Atmospheric Effects" })
          ] }),
          /* @__PURE__ */ i.jsx("div", { className: "grid grid-cols-2 gap-2", children: [
            ["paperWear", "Paper Wear / Grain"],
            ["scanlines", "CRT Scanlines"],
            ["crtFlicker", "CRT Flicker"],
            ["glitchPulse", "Glitch Pulse"],
            ["anatomicalGrid", "Anatomical Grid"],
            ["thermalCrinkle", "Thermal Crinkle"],
            ["inkStains", "Ink Stain Overlays"],
            ["watermark", "Diagonal Watermark"],
            ["subtleTilt", "Subtle Tilt Angle"]
          ].map(([g, q]) => /* @__PURE__ */ i.jsxs(
            "label",
            {
              className: `flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs cursor-pointer transition-colors ${l.effects[g] ? "border-amber-500/50 bg-amber-500/10 text-amber-200" : "border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:text-zinc-200"}`,
              children: [
                /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: !!l.effects[g],
                    onChange: (de) => Ee(g, de.target.checked),
                    className: "accent-amber-500"
                  }
                ),
                /* @__PURE__ */ i.jsx("span", { className: "truncate", children: q })
              ]
            },
            g
          )) }),
          l.effects.subtleTilt && /* @__PURE__ */ i.jsxs("div", { className: "pt-1", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "flex justify-between text-[11px] text-zinc-400 mb-1", children: [
              /* @__PURE__ */ i.jsx("span", { children: "Tilt Angle" }),
              /* @__PURE__ */ i.jsxs("span", { className: "font-mono text-amber-400", children: [
                l.effects.tiltAngle,
                "°"
              ] })
            ] }),
            /* @__PURE__ */ i.jsx(
              "input",
              {
                type: "range",
                min: -6,
                max: 6,
                step: 0.5,
                value: l.effects.tiltAngle,
                onChange: (g) => Ee("tiltAngle", Number(g.target.value)),
                className: "w-full accent-amber-500"
              }
            )
          ] })
        ] })
      ] }),
      o === "presets" && /* @__PURE__ */ i.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ i.jsxs("section", { className: "space-y-2.5 rounded-lg border border-zinc-800 bg-zinc-900/40 p-3", children: [
          /* @__PURE__ */ i.jsx("h3", { className: "text-[11px] font-bold uppercase tracking-wider text-zinc-300", children: "Style Presets (Theme + FX + Scale)" }),
          /* @__PURE__ */ i.jsx("p", { className: "text-[11px] text-zinc-400", children: "Applies styling to any handout without overwriting your text blocks." }),
          /* @__PURE__ */ i.jsxs("div", { className: "flex gap-1.5", children: [
            /* @__PURE__ */ i.jsx(
              "input",
              {
                className: F,
                value: yt,
                onChange: (g) => Ot(g.target.value),
                placeholder: "e.g. Grimy Amber CRT"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  yt.trim() && (be(yt.trim()), Ot(""));
                },
                className: "rounded-md bg-amber-500 hover:bg-amber-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 shrink-0",
                children: "Save"
              }
            )
          ] }),
          f.length === 0 ? /* @__PURE__ */ i.jsx("div", { className: "text-[11px] text-zinc-500 italic", children: "No custom style presets saved yet." }) : /* @__PURE__ */ i.jsx("div", { className: "space-y-1.5", children: f.map((g) => /* @__PURE__ */ i.jsxs(
            "div",
            {
              className: "flex items-center justify-between gap-2 rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5",
              children: [
                /* @__PURE__ */ i.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => ve(g),
                    className: "text-left flex-1 min-w-0",
                    children: [
                      /* @__PURE__ */ i.jsx("div", { className: "text-xs font-medium text-zinc-100 truncate", children: g.name }),
                      /* @__PURE__ */ i.jsxs("div", { className: "text-[10px] text-zinc-500", children: [
                        xa[g.theme].shortName,
                        " • ",
                        Math.round(g.fontScale * 100),
                        "%"
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => ze(g.id),
                    className: "p-1 text-zinc-500 hover:text-rose-400",
                    "aria-label": `Delete preset ${g.name}`,
                    children: /* @__PURE__ */ i.jsx(Rs, { className: "w-3.5 h-3.5" })
                  }
                )
              ]
            },
            g.id
          )) })
        ] }),
        /* @__PURE__ */ i.jsxs("section", { className: "space-y-2.5 rounded-lg border border-zinc-800 bg-zinc-900/40 p-3", children: [
          /* @__PURE__ */ i.jsx("h3", { className: "text-[11px] font-bold uppercase tracking-wider text-zinc-300", children: "Reusable Templates (Full Handout)" }),
          /* @__PURE__ */ i.jsx("p", { className: "text-[11px] text-zinc-400", children: "Saves theme, metadata, effects, and all blocks to stamp out recurring campaign props." }),
          /* @__PURE__ */ i.jsxs("div", { className: "flex gap-1.5", children: [
            /* @__PURE__ */ i.jsx(
              "input",
              {
                className: F,
                value: y,
                onChange: (g) => L(g.target.value),
                placeholder: "e.g. Arasaka Standard Memo"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  y.trim() && (Oe(y.trim()), L(""));
                },
                className: "rounded-md bg-amber-500 hover:bg-amber-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 shrink-0",
                children: "Save"
              }
            )
          ] }),
          j.length === 0 ? /* @__PURE__ */ i.jsx("div", { className: "text-[11px] text-zinc-500 italic", children: "No custom templates saved yet." }) : /* @__PURE__ */ i.jsx("div", { className: "space-y-1.5", children: j.map((g) => /* @__PURE__ */ i.jsxs(
            "div",
            {
              className: "flex items-center justify-between gap-2 rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5",
              children: [
                /* @__PURE__ */ i.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => fe(g),
                    className: "text-left flex-1 min-w-0",
                    children: [
                      /* @__PURE__ */ i.jsx("div", { className: "text-xs font-medium text-zinc-100 truncate", children: g.name }),
                      /* @__PURE__ */ i.jsxs("div", { className: "text-[10px] text-zinc-500", children: [
                        xa[g.document.theme].shortName,
                        " • ",
                        g.document.blocks.length,
                        " blocks"
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => Te(g.id),
                    className: "p-1 text-zinc-500 hover:text-rose-400",
                    "aria-label": `Delete template ${g.name}`,
                    children: /* @__PURE__ */ i.jsx(Rs, { className: "w-3.5 h-3.5" })
                  }
                )
              ]
            },
            g.id
          )) })
        ] })
      ] })
    ] })
  ] });
}, gc = zp.memo(({ html: l }) => /* @__PURE__ */ i.jsx("div", { dangerouslySetInnerHTML: { __html: l } })), bc = "Click to select • Double-click to quick-edit text", q1 = ({
  doc: l,
  selectedBlockId: o,
  selectedMetaSection: u,
  foundrySim: h = !1,
  showSampleSecret: f = !1,
  onSelectBlock: j,
  onSelectMetaSection: H,
  onDoubleClickBlock: V,
  onDoubleClickMetaSection: U
}) => {
  const Z = hv(l, { allowBase64ImagesInHtml: !0 }), M = Z.indexOf(">") + 1, X = Z.indexOf('<div class="dhs-body">'), me = X > M ? Z.slice(M, X).trim() : "", we = Z.match(/<footer class="dhs-footer[\s\S]*?<\/footer>/), be = we ? we[0] : "", ve = Ap(l), ze = _p(l), Oe = {};
  for (const fe of ze.split(";")) {
    const [Te, he] = fe.split(":").map((xe) => xe.trim());
    Te && he && (Oe[Te] = he);
  }
  return /* @__PURE__ */ i.jsxs(
    "div",
    {
      className: ve,
      style: Oe,
      "data-artifact-theme": Ki(l.theme) ? l.theme : void 0,
      "data-watermark": l.effects.watermark && l.metadata.watermarkText ? l.metadata.watermarkText : void 0,
      children: [
        me && /* @__PURE__ */ i.jsx(
          "div",
          {
            onClick: (fe) => {
              fe.stopPropagation(), H("header");
            },
            onDoubleClick: (fe) => {
              fe.stopPropagation(), U("header");
            },
            className: `dhs-studio-block-wrap ${u === "header" ? "is-selected" : ""}`,
            title: bc,
            children: /* @__PURE__ */ i.jsx(gc, { html: me })
          }
        ),
        /* @__PURE__ */ i.jsxs("div", { className: "dhs-body", children: [
          l.blocks.map((fe) => {
            const Te = Op(fe, l, {
              forFoundryExport: !1,
              allowBase64: !0,
              simulateFoundryLinks: h
            }), he = o === fe.id;
            return /* @__PURE__ */ i.jsx(
              "div",
              {
                onClick: (xe) => {
                  xe.stopPropagation(), j(fe.id);
                },
                onDoubleClick: (xe) => {
                  xe.stopPropagation(), V(fe);
                },
                className: `dhs-studio-block-wrap ${he ? "is-selected" : ""}`,
                title: bc,
                children: /* @__PURE__ */ i.jsx(gc, { html: Te })
              },
              fe.id
            );
          }),
          h && f && /* @__PURE__ */ i.jsx("section", { className: "secret", "data-dhs-studio-only": "true", children: /* @__PURE__ */ i.jsxs("p", { children: [
            /* @__PURE__ */ i.jsx("strong", { children: "GM-Only Note (Foundry Sim):" }),
            " Check readability of",
            " ",
            /* @__PURE__ */ i.jsx("a", { className: "content-link", href: "#foundry-sim", onClick: (fe) => fe.preventDefault(), children: "📄 Actor: Lady Vane" }),
            " ",
            "and inline roll",
            " ",
            /* @__PURE__ */ i.jsx("a", { className: "inline-roll", href: "#foundry-sim", onClick: (fe) => fe.preventDefault(), children: "🎲 /r 1d20+5" }),
            " ",
            "against this theme’s palette."
          ] }) })
        ] }),
        be && /* @__PURE__ */ i.jsx(
          "div",
          {
            onClick: (fe) => {
              fe.stopPropagation(), H("footer");
            },
            onDoubleClick: (fe) => {
              fe.stopPropagation(), U("footer");
            },
            className: `dhs-studio-block-wrap ${u === "footer" ? "is-selected" : ""}`,
            title: bc,
            children: /* @__PURE__ */ i.jsx(gc, { html: be })
          }
        )
      ]
    }
  );
}, Q1 = {
  a4: /* @__PURE__ */ i.jsx(Dp, { className: "w-3.5 h-3.5" }),
  card: /* @__PURE__ */ i.jsx(Gx, { className: "w-3.5 h-3.5" }),
  square: /* @__PURE__ */ i.jsx(S1, { className: "w-3.5 h-3.5" }),
  wide: /* @__PURE__ */ i.jsx(qx, { className: "w-3.5 h-3.5" }),
  mobile: /* @__PURE__ */ i.jsx(v1, { className: "w-3.5 h-3.5" }),
  receipt: /* @__PURE__ */ i.jsx(a1, { className: "w-3.5 h-3.5" })
}, X1 = ({
  doc: l,
  previewRef: o,
  selectedBlockId: u,
  focusMode: h,
  showFoundrySim: f = !0,
  showPrint: j = !0,
  enableFoundryEnrichers: H = !1,
  onToggleFoundryEnrichers: V,
  onToggleFocusMode: U,
  onSelectBlock: Z,
  onChangeAspect: M,
  onUpdateBlock: p,
  onUpdateMetadata: X,
  onOpenInSidebar: me
}) => {
  const [we, be] = $.useState(1), [ve, ze] = $.useState(null), [Oe, fe] = $.useState(null), [Te, he] = $.useState(!1), [xe, D] = $.useState(!1), [c, se] = $.useState("light"), [le, Me] = $.useState(!0), He = $.useRef(null);
  $.useEffect(() => {
    const _ = (Y) => {
      Y.key === "Escape" && (Te ? he(!1) : Oe && fe(null));
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [Oe, Te]);
  const Pe = js[l.aspectRatio], st = () => {
    const _ = He.current, Y = o.current;
    if (!_ || !Y) return;
    const pe = _.clientWidth - 64, Se = _.clientHeight - 64, qe = xe ? Math.max(Pe.widthPx + 72, 740) : Pe.widthPx, yt = Math.max(Y.offsetHeight, 320), Ot = Math.min(pe / qe, Se / yt, 1.15);
    be(Math.max(0.45, Math.round(Ot * 100) / 100));
  }, Re = (() => {
    if (!Oe) return null;
    if (Oe.kind === "block") {
      const _ = l.blocks.find((Y) => Y.id === Oe.id);
      return _ ? Pb(_, p) : null;
    }
    return Wb(l.theme, l.metadata, Oe.section, X);
  })(), G = /* @__PURE__ */ i.jsx("div", { ref: o, className: "inline-block w-full", children: /* @__PURE__ */ i.jsx(
    q1,
    {
      doc: l,
      selectedBlockId: u,
      selectedMetaSection: ve,
      foundrySim: xe,
      showSampleSecret: le,
      onSelectBlock: (_) => {
        ze(null), Z(_);
      },
      onSelectMetaSection: (_) => {
        Z(null), ze(_);
      },
      onDoubleClickBlock: (_) => {
        ze(null), Z(_.id), fe({ kind: "block", id: _.id });
      },
      onDoubleClickMetaSection: (_) => {
        Z(null), ze(_), fe({ kind: "meta", section: _ });
      }
    }
  ) });
  return /* @__PURE__ */ i.jsxs(
    "main",
    {
      className: "studio-print-root flex-1 flex flex-col h-full min-w-0 overflow-hidden studio-canvas-mat",
      onClick: () => {
        Z(null), ze(null), fe(null);
      },
      children: [
        /* @__PURE__ */ i.jsxs(
          "div",
          {
            className: "studio-no-print h-11 shrink-0 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-sm px-4 flex items-center justify-between gap-2",
            onClick: (_) => _.stopPropagation(),
            children: [
              /* @__PURE__ */ i.jsx("div", { className: "flex items-center gap-1 overflow-x-auto", children: Object.keys(js).map((_) => {
                const Y = js[_], pe = l.aspectRatio === _;
                return /* @__PURE__ */ i.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => M(_),
                    title: Y.description,
                    className: `inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-colors shrink-0 ${pe ? "bg-amber-500/15 text-amber-300 border border-amber-500/40" : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-transparent"}`,
                    children: [
                      Q1[_],
                      /* @__PURE__ */ i.jsx("span", { className: "hidden 2xl:inline", children: Y.label }),
                      /* @__PURE__ */ i.jsx("span", { className: "2xl:hidden", children: Y.shortLabel })
                    ]
                  },
                  _
                );
              }) }),
              /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                f && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
                  V && /* @__PURE__ */ i.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => V(!H),
                      className: `inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-semibold transition-colors ${H ? "border-orange-500/60 bg-orange-500/15 text-orange-200" : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200"}`,
                      title: "Show Foundry VTT Enrichers & GM Secret quick-insert toolbar in text editors",
                      children: [
                        /* @__PURE__ */ i.jsx(Os, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ i.jsx("span", { className: "hidden xl:inline", children: "Foundry Tools" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ i.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        D((_) => {
                          const Y = !_;
                          return Y && V && !H && V(!0), Y;
                        });
                      },
                      className: `inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${xe ? "border-orange-500/70 bg-orange-500/20 text-orange-200" : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200"}`,
                      title: "Simulate Foundry VTT Journal Entry sheet, @UUID links, and .secret blocks",
                      children: [
                        /* @__PURE__ */ i.jsx(Sx, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ i.jsx("span", { children: "Foundry Sim" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ i.jsx("div", { className: "h-4 w-px bg-zinc-800" })
                ] }),
                /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-0.5", children: [
                  /* @__PURE__ */ i.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => be((_) => Math.max(0.65, Math.round((_ - 0.1) * 100) / 100)),
                      className: "p-1.5 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800",
                      title: "Zoom out",
                      "aria-label": "Zoom out",
                      children: /* @__PURE__ */ i.jsx(I1, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ i.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => be(1),
                      className: "px-1.5 py-0.5 rounded text-[11px] font-mono text-zinc-300 hover:bg-zinc-800",
                      title: "Reset zoom to 100%",
                      children: [
                        Math.round(we * 100),
                        "%"
                      ]
                    }
                  ),
                  /* @__PURE__ */ i.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => be((_) => Math.min(1.3, Math.round((_ + 0.1) * 100) / 100)),
                      className: "p-1.5 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800",
                      title: "Zoom in",
                      "aria-label": "Zoom in",
                      children: /* @__PURE__ */ i.jsx(B1, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ i.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: st,
                      className: "p-1.5 rounded text-zinc-400 hover:text-amber-300 hover:bg-zinc-800",
                      title: "Fit handout to viewport",
                      "aria-label": "Fit to screen",
                      children: /* @__PURE__ */ i.jsx(c1, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                /* @__PURE__ */ i.jsx("div", { className: "h-4 w-px bg-zinc-800" }),
                j && /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => window.print(),
                    className: "p-1.5 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800",
                    title: "Print / Save as PDF (prints only the handout)",
                    "aria-label": "Print or save PDF",
                    children: /* @__PURE__ */ i.jsx(Wx, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ i.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: U,
                    className: `inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors ${h ? "border-amber-500/60 bg-amber-500/15 text-amber-200" : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200"}`,
                    title: h ? "Exit Focus Mode (Esc)" : "Focus / Zen Mode (hide left sidebar)",
                    "aria-label": h ? "Exit Focus Mode" : "Enter Focus Mode",
                    children: [
                      h ? /* @__PURE__ */ i.jsx(Tp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ i.jsx(wp, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ i.jsx("span", { className: "hidden lg:inline", children: h ? "Exit Focus" : "Focus" })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        f && xe && /* @__PURE__ */ i.jsxs(
          "div",
          {
            onClick: (_) => _.stopPropagation(),
            className: "studio-no-print shrink-0 border-b border-orange-500/30 bg-orange-950/25 px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs",
            children: [
              /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2 text-orange-200/90", children: [
                /* @__PURE__ */ i.jsx("span", { className: "font-semibold", children: "Foundry VTT Journal Simulator" }),
                /* @__PURE__ */ i.jsx("span", { className: "text-[11px] text-orange-300/70 hidden sm:inline", children: "• @UUID links & .secret blocks previewed live (excluded from PNG)" })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ i.jsxs("div", { className: "inline-flex rounded border border-zinc-700 bg-zinc-950 p-0.5 text-[11px]", children: [
                  /* @__PURE__ */ i.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => se("light"),
                      className: `inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium ${c === "light" ? "bg-zinc-200 text-zinc-950" : "text-zinc-400 hover:text-zinc-200"}`,
                      children: [
                        /* @__PURE__ */ i.jsx(j1, { className: "w-3 h-3" }),
                        /* @__PURE__ */ i.jsx("span", { children: "Light Sheet" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ i.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => se("dark"),
                      className: `inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium ${c === "dark" ? "bg-zinc-700 text-zinc-100" : "text-zinc-400 hover:text-zinc-200"}`,
                      children: [
                        /* @__PURE__ */ i.jsx(Xx, { className: "w-3 h-3" }),
                        /* @__PURE__ */ i.jsx("span", { children: "Dark Sheet" })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ i.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => Me((_) => !_),
                    className: `inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium ${le ? "border-orange-500/50 bg-orange-500/20 text-orange-200" : "border-zinc-700 bg-zinc-900 text-zinc-400"}`,
                    children: [
                      /* @__PURE__ */ i.jsx(Os, { className: "w-3 h-3" }),
                      /* @__PURE__ */ i.jsx("span", { children: "Sample .secret" })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        Oe && Re && !Te && /* @__PURE__ */ i.jsxs(
          "div",
          {
            "data-dhs-studio-only": "true",
            onClick: (_) => _.stopPropagation(),
            className: "studio-no-print mx-auto mt-3 w-[95%] max-w-3xl rounded-xl border border-amber-500/50 bg-zinc-950/95 p-4 shadow-2xl shadow-black/80 space-y-3",
            children: [
              /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ i.jsx("span", { className: "text-xs font-bold uppercase tracking-wider text-amber-400", children: Re.title }),
                /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ i.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => he(!0),
                      className: "inline-flex items-center gap-1.5 rounded-md border border-amber-500/45 bg-amber-500/15 hover:bg-amber-500/25 px-2.5 py-1 text-xs font-semibold text-amber-200 transition-colors",
                      title: "Open spacious pop-out editor modal for longer writing",
                      children: [
                        /* @__PURE__ */ i.jsx(wp, { className: "w-3.5 h-3.5 text-amber-400" }),
                        /* @__PURE__ */ i.jsx("span", { children: "Expand Editor" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ i.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => me(Oe.kind === "meta" ? "design" : "blocks"),
                      className: "inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-200 transition-colors",
                      title: "Open full controls in left sidebar",
                      children: [
                        /* @__PURE__ */ i.jsx(Zx, { className: "w-3.5 h-3.5 text-amber-400" }),
                        /* @__PURE__ */ i.jsx("span", { children: "More in Sidebar" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ i.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => fe(null),
                      className: "p-1 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800",
                      title: "Close quick editor (Esc)",
                      "aria-label": "Close inline editor",
                      children: /* @__PURE__ */ i.jsx(Tc, { className: "w-4 h-4" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ i.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: Re.fields.map((_, Y) => /* @__PURE__ */ i.jsxs("div", { className: _.span2 ? "sm:col-span-2" : "", children: [
                /* @__PURE__ */ i.jsx("label", { className: "block text-[11px] font-semibold uppercase tracking-wider text-zinc-300 mb-1.5", children: _.label }),
                _.kind === "rich" ? /* @__PURE__ */ i.jsx(
                  tl,
                  {
                    sizeVariant: "dock",
                    autoFocus: Y === 0,
                    value: _.value,
                    onChange: _.onChange
                  }
                ) : _.kind === "textarea" ? /* @__PURE__ */ i.jsx(
                  "textarea",
                  {
                    autoFocus: Y === 0,
                    value: _.value,
                    onChange: (pe) => _.onChange(pe.target.value),
                    className: "w-full min-h-[128px] resize-y rounded-md border border-zinc-700/80 bg-zinc-900 px-3.5 py-2.5 text-[14px] leading-relaxed font-mono text-zinc-100 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40 outline-none"
                  }
                ) : /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    type: _.kind === "number" ? "number" : "text",
                    autoFocus: Y === 0,
                    value: _.value,
                    onChange: (pe) => _.onChange(pe.target.value),
                    className: "w-full rounded-md border border-zinc-700/80 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40 outline-none"
                  }
                )
              ] }, _.key)) })
            ]
          }
        ),
        Oe && Re && Te && /* @__PURE__ */ i.jsx(
          "div",
          {
            "data-dhs-studio-only": "true",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": Re.title,
            onClick: (_) => {
              _.stopPropagation(), he(!1);
            },
            className: "studio-no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6",
            children: /* @__PURE__ */ i.jsxs(
              "div",
              {
                onClick: (_) => _.stopPropagation(),
                className: "w-full max-w-3xl max-h-[88vh] flex flex-col rounded-xl border border-amber-500/60 bg-zinc-950 shadow-2xl shadow-black/90 overflow-hidden",
                children: [
                  /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/90 px-5 py-3.5 shrink-0", children: [
                    /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ i.jsx("span", { className: "text-sm font-bold uppercase tracking-wider text-amber-400", children: Re.title }),
                      /* @__PURE__ */ i.jsx("span", { className: "rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-400", children: "Expanded Editor" })
                    ] }),
                    /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ i.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => he(!1),
                          className: "inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition-colors",
                          children: [
                            /* @__PURE__ */ i.jsx(Tp, { className: "w-3.5 h-3.5 text-amber-400" }),
                            /* @__PURE__ */ i.jsx("span", { children: "Done" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ i.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            he(!1), fe(null);
                          },
                          className: "p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800",
                          title: "Close editor (Esc)",
                          "aria-label": "Close expanded editor",
                          children: /* @__PURE__ */ i.jsx(Tc, { className: "w-4 h-4" })
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ i.jsx("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: /* @__PURE__ */ i.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: Re.fields.map((_, Y) => /* @__PURE__ */ i.jsxs("div", { className: _.span2 ? "sm:col-span-2" : "", children: [
                    /* @__PURE__ */ i.jsx("label", { className: "block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5", children: _.label }),
                    _.kind === "rich" ? /* @__PURE__ */ i.jsx(
                      tl,
                      {
                        sizeVariant: "modal",
                        autoFocus: Y === 0,
                        value: _.value,
                        onChange: _.onChange
                      }
                    ) : _.kind === "textarea" ? /* @__PURE__ */ i.jsx(
                      "textarea",
                      {
                        autoFocus: Y === 0,
                        value: _.value,
                        onChange: (pe) => _.onChange(pe.target.value),
                        className: "w-full min-h-[320px] resize-y rounded-md border border-zinc-700/80 bg-zinc-900 px-4 py-3 text-[15px] leading-relaxed font-mono text-zinc-100 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40 outline-none"
                      }
                    ) : /* @__PURE__ */ i.jsx(
                      "input",
                      {
                        type: _.kind === "number" ? "number" : "text",
                        autoFocus: Y === 0,
                        value: _.value,
                        onChange: (pe) => _.onChange(pe.target.value),
                        className: "w-full rounded-md border border-zinc-700/80 bg-zinc-900 px-3.5 py-2.5 text-[15px] text-zinc-100 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40 outline-none"
                      }
                    )
                  ] }, _.key)) }) })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ i.jsx("div", { ref: He, className: "flex-1 overflow-auto p-6 sm:p-10 flex items-start justify-center", children: /* @__PURE__ */ i.jsx(
          "div",
          {
            className: "studio-print-stage",
            style: {
              width: xe ? `${Math.max(Pe.widthPx + 72, 740)}px` : `${Pe.widthPx}px`,
              maxWidth: "100%",
              transform: `scale(${we})`,
              transformOrigin: "top center",
              transition: "transform 140ms ease"
            },
            children: f && xe ? /* @__PURE__ */ i.jsxs(
              "div",
              {
                className: `rounded-lg border shadow-2xl overflow-hidden ${c === "light" ? "border-stone-400 bg-[#ebe7df] text-stone-900" : "border-zinc-700 bg-[#181920] text-zinc-100"}`,
                children: [
                  /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between px-3.5 py-2 bg-[#1a1816] text-stone-200 border-b border-orange-900/50 text-xs", children: [
                    /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ i.jsx("span", { className: "w-2 h-2 rounded-full bg-orange-500" }),
                      /* @__PURE__ */ i.jsxs("span", { className: "font-semibold tracking-wide", children: [
                        "Journal Entry — ",
                        l.name
                      ] })
                    ] }),
                    /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2 text-[11px] text-stone-400", children: [
                      /* @__PURE__ */ i.jsx("span", { className: "rounded bg-stone-800 px-2 py-0.5 border border-stone-700", children: "Show Players" }),
                      /* @__PURE__ */ i.jsx("span", { children: "Foundry VTT v12/13" })
                    ] })
                  ] }),
                  /* @__PURE__ */ i.jsx("div", { className: "p-6 flex justify-center", children: /* @__PURE__ */ i.jsx("div", { style: { width: `${Pe.widthPx}px`, maxWidth: "100%" }, children: G }) })
                ]
              }
            ) : G
          }
        ) })
      ]
    }
  );
}, K1 = ({
  doc: l,
  activeTab: o,
  onChangeTab: u,
  selectedBlockId: h,
  onSelectBlock: f,
  focusMode: j,
  onToggleFocusMode: H,
  previewRef: V,
  stylePresets: U,
  templates: Z,
  favoriteThemes: M,
  onUpdateDoc: p,
  onSwitchTheme: X,
  onToggleFavoriteTheme: me,
  onLoadThemeSample: we,
  onSaveStylePreset: be,
  onApplyStylePreset: ve,
  onDeleteStylePreset: ze,
  onSaveTemplate: Oe,
  onApplyTemplate: fe,
  onDeleteTemplate: Te,
  features: he,
  onToggleFoundryEnrichers: xe,
  onPickImage: D,
  designThemePickerSlot: c,
  liveTabLabel: se,
  liveTabContent: le
}) => {
  const Me = (he == null ? void 0 : he.showFoundrySim) ?? !0, He = (he == null ? void 0 : he.showPrint) ?? !0, Pe = (he == null ? void 0 : he.allowLocalImageUpload) ?? !0, st = (he == null ? void 0 : he.enableFoundryEnrichers) ?? !1, Re = (G) => {
    p((_) => ({
      ..._,
      blocks: _.blocks.map((Y) => Y.id === G.id ? G : Y)
    }));
  };
  return /* @__PURE__ */ i.jsx(kp.Provider, { value: st, children: /* @__PURE__ */ i.jsxs("div", { className: "flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden", children: [
    !j && /* @__PURE__ */ i.jsx(
      $1,
      {
        doc: l,
        activeTab: o,
        onChangeTab: u,
        selectedBlockId: h,
        stylePresets: U,
        templates: Z,
        favoriteThemes: M,
        allowLocalImageUpload: Pe,
        enableFoundryEnrichers: st,
        onPickImage: D,
        onSelectBlock: f,
        onUpdateDoc: p,
        onSwitchTheme: X,
        onToggleFavoriteTheme: me,
        onLoadThemeSample: we,
        onSaveStylePreset: be,
        onApplyStylePreset: ve,
        onDeleteStylePreset: ze,
        onSaveTemplate: Oe,
        onApplyTemplate: fe,
        onDeleteTemplate: Te,
        designThemePickerSlot: c,
        liveTabLabel: se,
        liveTabContent: le
      }
    ),
    /* @__PURE__ */ i.jsx(
      X1,
      {
        doc: l,
        previewRef: V,
        selectedBlockId: h,
        focusMode: j,
        showFoundrySim: Me,
        showPrint: He,
        enableFoundryEnrichers: st,
        onToggleFoundryEnrichers: xe,
        onToggleFocusMode: H,
        onSelectBlock: f,
        onChangeAspect: (G) => p((_) => ({ ..._, aspectRatio: G })),
        onUpdateBlock: Re,
        onUpdateMetadata: (G, _) => p((Y) => ({
          ...Y,
          metadata: { ...Y.metadata, [G]: _ }
        })),
        onOpenInSidebar: (G) => {
          j && H(), u(G);
        }
      }
    )
  ] }) });
}, _t = "diegetic-handout-studio", _c = "handouts", Oc = "favoriteThemes", Rc = "templates", Dc = "stylePresets";
function F1() {
  game.settings.register(_t, _c, {
    name: "Diegetic Handouts",
    hint: "Saved diegetic handouts stored in the World without requiring Foundry Journals.",
    scope: "world",
    config: !1,
    type: Array,
    default: []
  }), game.settings.register(_t, Oc, {
    name: "Favorite Handout Themes",
    hint: "Pinned themes shown in the Handout Studio theme picker.",
    scope: "client",
    config: !1,
    type: Array,
    default: []
  }), game.settings.register(_t, Rc, {
    name: "Handout Studio Templates",
    hint: "Reusable full-handout templates stored in the World.",
    scope: "world",
    config: !1,
    type: Array,
    default: []
  }), game.settings.register(_t, Dc, {
    name: "Handout Studio Style Presets",
    hint: "Reusable theme/effect style presets stored in the World.",
    scope: "world",
    config: !1,
    type: Array,
    default: []
  });
}
function Fl() {
  try {
    const l = game.settings.get(_t, _c);
    return Array.isArray(l) ? l : [];
  } catch {
    return [];
  }
}
async function Mp(l) {
  await game.settings.set(_t, _c, l);
}
function Lp(l) {
  return Fl().find((o) => o.id === l);
}
async function Cc(l) {
  const o = Fl(), h = o.findIndex((f) => f.id === l.id) >= 0 ? o.map((f) => f.id === l.id ? l : f) : [l, ...o];
  return await Mp(h), h;
}
async function Z1(l) {
  const o = Fl().filter((u) => u.id !== l);
  return await Mp(o), o;
}
function J1() {
  try {
    const l = game.settings.get(_t, Oc);
    return Array.isArray(l) ? l : [];
  } catch {
    return [];
  }
}
async function P1(l) {
  await game.settings.set(_t, Oc, l);
}
function W1() {
  try {
    const l = game.settings.get(_t, Rc);
    return Array.isArray(l) ? l : [];
  } catch {
    return [];
  }
}
async function Ep(l) {
  await game.settings.set(_t, Rc, l);
}
function ey() {
  try {
    const l = game.settings.get(_t, Dc);
    return Array.isArray(l) ? l : [];
  } catch {
    return [];
  }
}
async function jp(l) {
  await game.settings.set(_t, Dc, l);
}
const Zl = "tabletop-artifacts-lib", An = _t;
function Ec(l) {
  if (!l) return;
  const o = {};
  return l.accent && (o.primary = l.accent, o.accent = l.accent), l.ink && (o.text = l.ink), l.bgTint && (o.surface = l.bgTint), Object.keys(o).length > 0 ? o : void 0;
}
function ya() {
  var o;
  const l = (o = game.modules) == null ? void 0 : o.get(Zl);
  return !(l != null && l.active) || !l.api ? null : l.api;
}
async function ty(l) {
  var u, h, f;
  const o = ((h = (u = foundry.applications.ux) == null ? void 0 : u.TextEditor) == null ? void 0 : h.implementation) ?? (typeof TextEditor < "u" ? TextEditor : void 0);
  if (!(o != null && o.enrichHTML)) return l;
  try {
    return await o.enrichHTML(l, {
      async: !0,
      secrets: !!((f = game.user) != null && f.isGM)
    });
  } catch (j) {
    return console.warn("[Diegetic Handout Studio] TextEditor.enrichHTML failed, rendering raw HTML:", j), l;
  }
}
let Ts = null, At = null, vc = [];
function ay(l) {
  class o extends l {
    constructor(f) {
      super({
        id: "dhs-handout-popout"
      });
      zn(this, "payload");
      zn(this, "enrichedHtml", "");
      zn(this, "revealedSecretIndices", /* @__PURE__ */ new Set());
      this.payload = f.payload;
    }
    getHandoutId() {
      return this.payload.handoutId;
    }
    async prepareHtml() {
      let f = this.payload.html;
      if (this.revealedSecretIndices.size > 0) {
        const j = new DOMParser().parseFromString(f, "text/html");
        j.body.querySelectorAll("section.secret").forEach((V, U) => {
          this.revealedSecretIndices.has(U) && V.classList.add("revealed");
        }), f = j.body.innerHTML;
      }
      return this.enrichedHtml = await ty(f), this.enrichedHtml;
    }
    buildHeaderControls() {
      var j;
      const f = [];
      return (j = game.user) != null && j.isGM && (f.push({
        icon: "fa-solid fa-pen-to-square",
        label: "Edit",
        title: "Open in Handout Studio",
        onClick: () => {
          Kl(), jc(this.payload.handoutId ?? null);
        }
      }), f.push({
        icon: "fa-solid fa-users-slash",
        label: "Close All",
        title: "Dismiss this handout for all connected players",
        variant: "danger",
        onClick: () => {
          kc();
        }
      })), f;
    }
    attachSecretRevealHandlers(f) {
      var H;
      if (!((H = game.user) != null && H.isGM)) return;
      f.querySelectorAll("section.secret").forEach((V, U) => {
        if (V.querySelector(".dhs-secret-reveal-btn")) return;
        const Z = V.classList.contains("revealed"), M = document.createElement("button");
        M.type = "button", M.className = "dhs-secret-reveal-btn", M.innerHTML = Z ? '<i class="fa-solid fa-eye-slash"></i> Hide Secret' : '<i class="fa-solid fa-eye"></i> Reveal Secret', M.addEventListener("click", (p) => {
          p.preventDefault(), p.stopPropagation();
          const X = !V.classList.contains("revealed");
          this.handleGmToggleSecret(U, X);
        }), V.prepend(M);
      });
    }
    async handleGmToggleSecret(f, j) {
      const H = new DOMParser().parseFromString(this.payload.html, "text/html"), U = H.body.querySelectorAll("section.secret").item(f);
      if (U && (U.classList.toggle("revealed", j), this.payload = {
        ...this.payload,
        html: H.body.innerHTML
      }), j ? this.revealedSecretIndices.add(f) : this.revealedSecretIndices.delete(f), this.payload.handoutId) {
        const Z = Lp(this.payload.handoutId);
        if (Z)
          try {
            await Cc({
              ...Z,
              html: this.payload.html,
              updatedAt: Date.now()
            });
          } catch (M) {
            console.warn("[Diegetic Handout Studio] Could not persist revealed secret:", M);
          }
      }
      Bp({
        handoutId: this.payload.handoutId,
        secretIndex: f,
        revealed: j,
        html: this.payload.html
      });
    }
    async _renderHTML() {
      var V;
      await this.prepareHtml();
      const f = document.createElement("div");
      f.className = "dhs-popout-content", f.innerHTML = this.enrichedHtml;
      const j = this.payload.showTitle !== !1 && !!((V = this.payload.title) != null && V.trim()), { frame: H } = this.buildChromelessFrame({
        title: this.payload.title ?? "",
        showTitle: j,
        controls: this.buildHeaderControls(),
        body: f,
        onClose: () => {
          Kl();
        }
      });
      return H;
    }
    _replaceHTML(f, j) {
      j.replaceChildren(f);
    }
    _onRender() {
      var H, V;
      this.applyTheme(
        this.element,
        this.payload.themeId ?? "brass-alchemy",
        this.payload.customCssVars ?? null
      ), this.setChromeless(this.element, !0);
      const f = (H = this.element) == null ? void 0 : H.querySelector(".artifact-chromeless-header");
      this.attachChromelessInteractions(this.element, f, {
        enableEsc: !0,
        onClose: () => {
          Kl();
        }
      });
      const j = (V = this.element) == null ? void 0 : V.querySelector(".artifact-chromeless-body");
      j && this.attachSecretRevealHandlers(j);
    }
    async updatePayload(f) {
      f.handoutId !== this.payload.handoutId && this.revealedSecretIndices.clear(), this.payload = f, await this.render({ force: !0 });
    }
    async applySecretReveal(f) {
      f.handoutId && this.payload.handoutId && f.handoutId !== this.payload.handoutId || (f.revealed ? this.revealedSecretIndices.add(f.secretIndex) : this.revealedSecretIndices.delete(f.secretIndex), typeof f.html == "string" && (this.payload = {
        ...this.payload,
        html: f.html
      }), await this.render({ force: !0 }));
    }
    _onClose(f) {
      var j;
      At === this && (At = null), (j = super._onClose) == null || j.call(this, f);
    }
  }
  return zn(o, "DEFAULT_OPTIONS", {
    id: "dhs-handout-popout",
    classes: ["artifact-popout-shell", "dhs-handout-popout"],
    tag: "div",
    window: {
      title: "Diegetic Handout",
      resizable: !1
    },
    position: {
      width: "auto",
      height: "auto"
    }
  }), o;
}
function Hp() {
  if (Ts) return Ts;
  const l = ya();
  return l != null && l.ArtifactPopoutShell ? (Ts = ay(l.ArtifactPopoutShell), Ts) : null;
}
function Kl() {
  if (At) {
    const l = At;
    At = null, l.close();
  }
}
function kc() {
  const l = ya();
  if (!l) {
    Kl();
    return;
  }
  l.socket.emit(An, "closeHandout", {}, { includeSelf: !0 });
}
function Bp(l) {
  const o = ya();
  if (!o) {
    At == null || At.applySecretReveal(l);
    return;
  }
  o.socket.emit(An, "revealSecret", l, { includeSelf: !0 });
}
function Up(l) {
  const o = ya();
  o && o.socket.emit(An, "updateState", l, { includeSelf: !0 });
}
async function Ip(l) {
  var h;
  if (At) {
    await At.updatePayload(l);
    return;
  }
  const o = Hp();
  if (!o) {
    (h = ui.notifications) == null || h.error(
      `Diegetic Handout Studio requires "${Zl}" (>= 1.1.0) to be installed and enabled.`
    );
    return;
  }
  const u = new o({ payload: l });
  At = u, await u.render({ force: !0 });
}
function ny(l) {
  var h;
  const o = ya();
  if (!o) {
    (h = ui.notifications) == null || h.error(
      `Diegetic Handout Studio requires "${Zl}" (>= 1.1.0) to broadcast handouts.`
    );
    return;
  }
  const u = Array.isArray(l.userIds) && l.userIds.length > 0 ? l.userIds : null;
  o.socket.emit(An, "showHandout", l, {
    includeSelf: !1,
    targetUserIds: u
  });
}
async function Gp(l, o) {
  var h;
  const u = (o == null ? void 0 : o.broadcast) ?? !0;
  await Ip(l), u && ((h = game.user) != null && h.isGM) && ny(l);
}
async function ly(l, o) {
  var h;
  const u = Lp(l);
  return !u || !u.html.trim() ? ((h = ui.notifications) == null || h.warn(`Could not find saved handout with ID "${l}".`), !1) : (await Gp(
    {
      html: u.html,
      title: u.title || u.document.name,
      showTitle: u.showTitle !== !1,
      handoutId: u.id,
      themeId: u.document.theme,
      customCssVars: Ec(u.document.colorOverrides),
      userIds: o == null ? void 0 : o.userIds
    },
    { broadcast: (o == null ? void 0 : o.broadcast) ?? !0 }
  ), !0);
}
function iy() {
  const l = ya();
  if (!l)
    return console.error(
      `[${_t}] Required library "${Zl}" is missing or not initialized.`
    ), !1;
  for (const o of vc)
    o();
  return vc = [], vc.push(
    l.socket.registerHandler(An, "showHandout", (o) => {
      !o || typeof o != "object" || Ip(o);
    }),
    l.socket.registerHandler(An, "closeHandout", () => {
      Kl();
    }),
    l.socket.registerHandler(An, "revealSecret", (o) => {
      !o || typeof o != "object" || !At || At.applySecretReveal(o);
    }),
    l.socket.registerHandler(An, "updateState", (o) => {
      if (!o || typeof o != "object" || !At) return;
      const u = o;
      At.getHandoutId() === u.handoutId && At.updatePayload(u);
    })
  ), !0;
}
const ry = 40;
function sy(l) {
  return l === "grafted" ? "specimen" : l === "smartphone" ? "phone" : l === "trauma" ? "medical" : l in xa ? l : "parchment";
}
function Vp(l, o) {
  const u = sy(l.theme);
  return {
    ...l,
    id: l.id || k("doc"),
    name: l.name || o,
    theme: u,
    metadata: Ie(l.metadata),
    effects: Ac(l.effects),
    blocks: Array.isArray(l.blocks) ? l.blocks : [],
    updatedAt: l.updatedAt || Date.now()
  };
}
function xc(l) {
  return l ? {
    doc: Vp(l.document, l.title || "Untitled Handout"),
    showTitle: l.showTitle !== !1
  } : {
    doc: Nc("parchment", "New Handout"),
    showTitle: !0
  };
}
const oy = (l) => `Show to Selected (${l})`, dy = ({
  broadcastAllLabel: l,
  broadcastSelectedLabel: o,
  closeAllLabel: u,
  broadcastIcon: h = "eye",
  disabled: f = !1,
  onBroadcast: j,
  onCloseAll: H
}) => {
  const V = $.useRef(null), U = $.useRef(null), Z = $.useRef(!0);
  return $.useEffect(() => {
    var me;
    const M = V.current;
    if (!M) return;
    const p = ya();
    if (!((me = p == null ? void 0 : p.live) != null && me.createBroadcastCard)) {
      const we = document.createElement("div");
      return we.className = "ta-live-card text-xs text-amber-300", we.textContent = "Live broadcast controls require tabletop-artifacts-lib v1.2.0 or newer.", M.replaceChildren(we), () => {
        M.replaceChildren();
      };
    }
    const X = p.live.createBroadcastCard({
      broadcastAllLabel: l,
      broadcastSelectedLabel: o,
      closeAllLabel: u,
      broadcastIcon: h,
      disabled: f,
      onBroadcast: j,
      onCloseAll: H
    });
    return U.current = X, M.replaceChildren(X.element), () => {
      X.destroy(), U.current = null, Z.current = !0;
    };
  }, []), $.useEffect(() => {
    var M;
    if (Z.current) {
      Z.current = !1;
      return;
    }
    (M = U.current) == null || M.update({
      broadcastAllLabel: l,
      broadcastSelectedLabel: o,
      closeAllLabel: u,
      broadcastIcon: h,
      disabled: f,
      onBroadcast: j,
      onCloseAll: H
    });
  }, [
    l,
    o,
    u,
    h,
    f,
    j,
    H
  ]), /* @__PURE__ */ i.jsx("div", { ref: V });
}, cy = ({
  activeThemeId: l,
  onSelectTheme: o
}) => {
  const u = $.useRef(null), h = $.useRef(null), f = $.useRef(o);
  f.current = o;
  const j = $.useRef(l);
  return $.useEffect(() => {
    var Z;
    const H = u.current;
    if (!H) return;
    const V = ya();
    if (!((Z = V == null ? void 0 : V.design) != null && Z.createThemePicker)) {
      const M = document.createElement("div");
      return M.className = "ta-design-empty", M.textContent = "Unified theme picker requires tabletop-artifacts-lib v1.3.0 or newer.", H.replaceChildren(M), () => {
        H.replaceChildren();
      };
    }
    const U = V.design.createThemePicker({
      activeThemeId: l,
      storageKey: "dhs-favorite-themes",
      showSearch: !0,
      showFavorites: !0,
      showColorOverrides: !1,
      onSelectTheme: (M) => {
        j.current = M, f.current(M);
      }
    });
    return h.current = U, j.current = l, H.replaceChildren(U.element), () => {
      U.destroy(), h.current = null;
    };
  }, []), $.useEffect(() => {
    var H;
    j.current !== l && (j.current = l, (H = h.current) == null || H.update({ activeThemeId: l }));
  }, [l]), /* @__PURE__ */ i.jsx("div", { ref: u });
}, uy = ({
  initialHandoutId: l = null,
  onPickImage: o,
  registerSelectHandout: u
}) => {
  var al;
  const [h] = $.useState(() => {
    const I = Fl(), P = (l ? I.find((Be) => Be.id === l) ?? null : null) ?? I[0] ?? null, ce = xc(P);
    return { all: I, entry: P, loaded: ce };
  }), [f, j] = $.useState(h.all), [H, V] = $.useState(
    ((al = h.entry) == null ? void 0 : al.id) ?? h.loaded.doc.id
  ), [U, Z] = $.useState(h.loaded.doc), [M, p] = $.useState(h.loaded.showTitle), [X, me] = $.useState([]), [we, be] = $.useState([]), [ve, ze] = $.useState(null), [Oe, fe] = $.useState("blocks"), [Te, he] = $.useState(!1), [xe, D] = $.useState(!1), [c, se] = $.useState(() => J1()), [le, Me] = $.useState(() => W1()), [He, Pe] = $.useState(() => ey()), [st, Re] = $.useState(!1), [G, _] = $.useState(!1), [Y, pe] = $.useState(null), [Se, qe] = $.useState(!h.entry), yt = $.useRef(null), Ot = $.useRef(null), y = $.useRef(null), L = $.useCallback((I) => {
    pe(I), y.current !== null && window.clearTimeout(y.current), y.current = window.setTimeout(() => {
      pe(null), y.current = null;
    }, 2600);
  }, []);
  $.useEffect(() => () => {
    y.current !== null && window.clearTimeout(y.current);
  }, []);
  const J = $.useMemo(
    () => f.some((I) => I.id === H),
    [f, H]
  ), te = $.useCallback((I) => {
    Z((K) => {
      const P = { ...I(K), updatedAt: Date.now() };
      return me((ce) => [...ce.slice(-39), K]), be([]), qe(!0), P;
    });
  }, []), Ce = $.useCallback(() => {
    me((I) => {
      if (I.length === 0) return I;
      const K = I[I.length - 1];
      return be((P) => [U, ...P.slice(0, ry - 1)]), Z(K), qe(!0), I.slice(0, -1);
    });
  }, [U]), B = $.useCallback(() => {
    be((I) => {
      if (I.length === 0) return I;
      const K = I[0];
      return me((P) => [...P.slice(-39), U]), Z(K), qe(!0), I.slice(1);
    });
  }, [U]), Ee = $.useCallback(
    (I) => Se ? window.confirm(
      `You have unsaved changes to "${U.name || "Untitled Handout"}". Discard them and ${I}?`
    ) : !0,
    [Se, U.name]
  ), ae = $.useCallback(
    (I) => {
      if (!I || I === H) return;
      const K = Fl(), P = K.find((Be) => Be.id === I) ?? f.find((Be) => Be.id === I) ?? null;
      if (!P || !Ee(`switch to "${P.title || "Untitled Handout"}"`)) return;
      j(K.length > 0 ? K : f);
      const ce = xc(P);
      V(P.id), Z(ce.doc), p(ce.showTitle), me([]), be([]), ze(null), qe(!1);
    },
    [H, f, Ee]
  ), oe = $.useRef(ae);
  oe.current = ae, $.useEffect(() => {
    if (u)
      return u((I) => oe.current(I)), () => u(null);
  }, [u]);
  const qt = async () => {
    var I, K;
    if (Ee("create a new handout"))
      try {
        const P = Nc(U.theme, `${xa[U.theme].shortName} Handout`), ce = zs(P, { allowBase64ImagesInHtml: !1 }), Be = {
          id: P.id,
          title: P.name,
          showTitle: M,
          document: P,
          html: ce,
          updatedAt: Date.now()
        }, lt = await Cc(Be);
        j(lt), V(Be.id), Z(P), me([]), be([]), ze(null), qe(!1), L(`Created "${Be.title}".`), (I = ui.notifications) == null || I.info(`Created new handout "${Be.title}".`);
      } catch (P) {
        console.error("[Diegetic Handout Studio] Failed to create handout:", P), (K = ui.notifications) == null || K.error("Failed to create new handout.");
      }
  }, Na = async () => {
    var K, P;
    if (!(!J || !window.confirm(
      `Delete "${U.name || "Untitled Handout"}" from the world library?${Se ? " Unsaved changes will also be lost." : ""}`
    )))
      try {
        const ce = await Z1(H);
        j(ce);
        const Be = ce[0] ?? null, lt = xc(Be);
        V((Be == null ? void 0 : Be.id) ?? lt.doc.id), Z(lt.doc), p(lt.showTitle), me([]), be([]), ze(null), qe(!Be), L("Deleted handout from library."), (K = ui.notifications) == null || K.info("Deleted handout from library.");
      } catch (ce) {
        console.error("[Diegetic Handout Studio] Failed to delete handout:", ce), (P = ui.notifications) == null || P.error("Failed to delete handout.");
      }
  }, Sa = () => {
    const I = (U.name || "handout").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "handout", K = new Blob([JSON.stringify(U, null, 2)], { type: "application/json" }), P = URL.createObjectURL(K), ce = document.createElement("a");
    ce.href = P, ce.download = `${I}.handout.json`, ce.click(), URL.revokeObjectURL(P), L(`Exported ${I}.handout.json`);
  }, Rt = async (I) => {
    var P, ce, Be, lt;
    const K = (P = I.target.files) == null ? void 0 : P[0];
    if (I.target.value = "", !!K && Ee(`import "${K.name}"`))
      try {
        const Bt = await K.text(), pt = JSON.parse(Bt), nl = pt && typeof pt == "object" && "document" in pt && pt.document && typeof pt.document == "object" ? pt.document : pt;
        if (!nl || typeof nl != "object" || !Array.isArray(nl.blocks)) {
          (ce = ui.notifications) == null || ce.error("Invalid handout JSON file (missing blocks array).");
          return;
        }
        const _n = Vp(
          { ...nl, id: k("doc"), updatedAt: Date.now() },
          K.name.replace(/(\.handout)?\.json$/i, "") || "Imported Handout"
        );
        V(_n.id), Z(_n), me([]), be([]), ze(null), qe(!0), L(`Imported "${_n.name}" — click Save to store in world.`), (Be = ui.notifications) == null || Be.info(`Imported handout "${_n.name}". Click Save to persist.`);
      } catch (Bt) {
        console.error("[Diegetic Handout Studio] Failed to import JSON:", Bt), (lt = ui.notifications) == null || lt.error("Could not parse handout JSON file.");
      }
  }, nt = $.useCallback(
    (I) => {
      const K = I in xa ? I : "parchment", P = xa[K];
      te((ce) => {
        var Bt, pt;
        const { colorOverrides: Be, ...lt } = ce;
        return {
          ...lt,
          theme: K,
          aspectRatio: P.defaultAspect,
          effects: Ac(P.defaultEffects),
          metadata: {
            ...ce.metadata,
            variant: ((pt = (Bt = P.variants) == null ? void 0 : Bt[0]) == null ? void 0 : pt.value) ?? "default"
          }
        };
      });
    },
    [te]
  ), Ye = (I) => {
    const K = Nc(I, U.name);
    te((P) => ({
      ...K,
      id: P.id,
      name: P.name
    })), ze(null);
  }, Dt = (I) => {
    const K = c.includes(I) ? c.filter((P) => P !== I) : [I, ...c];
    se(K), P1(K);
  }, wa = (I) => {
    const P = [{
      id: k("preset"),
      name: I,
      theme: U.theme,
      variant: U.metadata.variant,
      aspectRatio: U.aspectRatio,
      fontScale: U.fontScale,
      effects: { ...U.effects },
      ...U.colorOverrides ? { colorOverrides: { ...U.colorOverrides } } : {},
      createdAt: Date.now()
    }, ...He];
    Pe(P), jp(P);
  }, Qt = (I) => {
    te((K) => {
      const { colorOverrides: P, ...ce } = K;
      return {
        ...ce,
        theme: I.theme,
        aspectRatio: I.aspectRatio,
        fontScale: I.fontScale,
        effects: { ...I.effects },
        ...I.colorOverrides ? { colorOverrides: { ...I.colorOverrides } } : {},
        metadata: { ...K.metadata, variant: I.variant }
      };
    });
  }, Ma = (I) => {
    const K = He.filter((P) => P.id !== I);
    Pe(K), jp(K);
  }, La = (I) => {
    const { id: K, updatedAt: P, ...ce } = U, lt = [{
      id: k("tpl"),
      name: I,
      document: {
        ...ce,
        name: I,
        blocks: ce.blocks.map((Bt) => ({ ...Bt }))
      },
      createdAt: Date.now()
    }, ...le];
    Me(lt), Ep(lt);
  }, ha = (I) => {
    te((K) => ({
      ...I.document,
      id: K.id,
      blocks: I.document.blocks.map((P) => ({ ...P, id: k() })),
      updatedAt: Date.now()
    })), ze(null);
  }, g = (I) => {
    const K = le.filter((P) => P.id !== I);
    Me(K), Ep(K);
  }, q = $.useCallback(async () => {
    var I, K;
    Re(!0);
    try {
      const P = U.name.trim() || "Untitled Handout", ce = {
        ...U,
        id: H,
        name: P,
        updatedAt: Date.now()
      }, Be = zs(ce, { allowBase64ImagesInHtml: !1 }), lt = {
        id: H,
        title: P,
        showTitle: M,
        document: ce,
        html: Be,
        updatedAt: ce.updatedAt
      }, Bt = await Cc(lt);
      j(Bt), Z(ce), Up({
        html: Be,
        title: P,
        showTitle: M,
        handoutId: H,
        themeId: ce.theme,
        customCssVars: Ec(ce.colorOverrides)
      }), qe(!1), _(!0), window.setTimeout(() => _(!1), 2e3), L(`Saved "${P}".`), (I = ui.notifications) == null || I.info(`Saved handout "${P}".`);
    } catch (P) {
      console.error("[Diegetic Handout Studio] Failed to save handout:", P), (K = ui.notifications) == null || K.error("Failed to save handout.");
    } finally {
      Re(!1);
    }
  }, [U, H, M, L]), de = $.useCallback(
    (I) => {
      const K = zs(U, { allowBase64ImagesInHtml: !1 }), P = I && I.length > 0 ? I : void 0;
      Gp(
        {
          html: K,
          title: U.name.trim() || "Untitled Handout",
          showTitle: M,
          handoutId: H,
          themeId: U.theme,
          customCssVars: Ec(U.colorOverrides),
          userIds: P
        },
        { broadcast: !0 }
      ), L(
        P ? `Shown to ${P.length} selected player${P.length === 1 ? "" : "s"}.` : "Shown to all connected players."
      );
    },
    [U, M, H, L]
  ), Ze = $.useRef(Ce);
  Ze.current = Ce;
  const Ge = $.useRef(B);
  Ge.current = B;
  const ft = $.useRef(q);
  ft.current = q;
  const Wa = $.useRef(Te);
  Wa.current = Te, $.useEffect(() => {
    const I = (K) => {
      var pt;
      if (K.key === "Escape" && Wa.current) {
        he(!1);
        return;
      }
      const P = K.key.toLowerCase();
      if ((K.ctrlKey || K.metaKey) && P === "s") {
        K.preventDefault(), ft.current();
        return;
      }
      const Be = (typeof K.composedPath == "function" ? K.composedPath() : [])[0] ?? K.target, lt = (pt = Be == null ? void 0 : Be.tagName) == null ? void 0 : pt.toUpperCase();
      Be && (lt === "INPUT" || lt === "TEXTAREA" || lt === "SELECT" || Be.isContentEditable) || ((K.ctrlKey || K.metaKey) && P === "z" && !K.shiftKey ? (K.preventDefault(), Ze.current()) : (K.ctrlKey || K.metaKey) && (P === "y" || K.shiftKey && P === "z") && (K.preventDefault(), Ge.current()));
    };
    return window.addEventListener("keydown", I), () => window.removeEventListener("keydown", I);
  }, []);
  const Ds = $.useCallback(
    ({ userIds: I }) => {
      de(I);
    },
    [de]
  ), Zi = $.useCallback(() => {
    kc(), L("Closed handout for all players.");
  }, [L]), Jl = /* @__PURE__ */ i.jsx("div", { className: "ta-live-page", children: /* @__PURE__ */ i.jsxs("div", { className: "ta-live-container", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "ta-live-header", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ta-live-header-left", children: [
        /* @__PURE__ */ i.jsx("div", { className: "ta-live-header-icon", children: /* @__PURE__ */ i.jsx(Sc, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ i.jsxs("div", { className: "ta-live-header-text", children: [
          /* @__PURE__ */ i.jsx("h1", { className: "ta-live-header-title", children: "Live Broadcast" }),
          /* @__PURE__ */ i.jsx("p", { className: "ta-live-header-subtitle", children: U.name.trim() || "Untitled Handout" })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          onClick: () => D(!1),
          className: "ta-live-back-btn",
          children: [
            /* @__PURE__ */ i.jsx(Wv, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ i.jsx("span", { children: "Back to Editor" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ i.jsx(
      dy,
      {
        broadcastAllLabel: "Show Handout to All Players",
        broadcastSelectedLabel: oy,
        closeAllLabel: "Close Handout for All Players",
        broadcastIcon: "eye",
        onBroadcast: Ds,
        onCloseAll: Zi
      }
    ),
    /* @__PURE__ */ i.jsxs("section", { className: "ta-live-card", children: [
      /* @__PURE__ */ i.jsx("h3", { className: "ta-live-card-title", children: "Popout Display" }),
      /* @__PURE__ */ i.jsxs("label", { className: "flex items-start gap-2.5 cursor-pointer", children: [
        /* @__PURE__ */ i.jsx(
          "input",
          {
            type: "checkbox",
            checked: M,
            onChange: (I) => {
              p(I.target.checked), qe(!0);
            },
            className: "mt-0.5 accent-amber-500"
          }
        ),
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx("div", { className: "text-xs font-medium text-zinc-100", children: "Show Title in Popout Header" }),
          /* @__PURE__ */ i.jsx("div", { className: "text-[11px] text-zinc-400", children: "Uncheck for a minimal chromeless floating prop without a title bar label." })
        ] })
      ] })
    ] })
  ] }) });
  return /* @__PURE__ */ i.jsxs("div", { className: "h-full w-full flex flex-col bg-zinc-950 text-zinc-100 overflow-hidden relative", children: [
    /* @__PURE__ */ i.jsx(
      "input",
      {
        ref: Ot,
        type: "file",
        accept: ".json,application/json",
        onChange: (I) => void Rt(I),
        className: "hidden",
        "aria-label": "Import Handout JSON"
      }
    ),
    /* @__PURE__ */ i.jsxs("header", { className: "h-12 shrink-0 border-b border-zinc-800 bg-zinc-950 px-3 flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5 text-amber-400 shrink-0 mr-1", children: [
          /* @__PURE__ */ i.jsx(h1, { className: "w-4 h-4" }),
          /* @__PURE__ */ i.jsx("span", { className: "text-xs font-bold tracking-wide uppercase hidden xl:inline", children: "Handout Studio" })
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "h-4 w-px bg-zinc-800 shrink-0" }),
        /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
          /* @__PURE__ */ i.jsx(Dp, { className: "w-3.5 h-3.5 text-zinc-400 shrink-0" }),
          /* @__PURE__ */ i.jsxs(
            "select",
            {
              "aria-label": "Saved Handouts",
              value: J ? H : "",
              onChange: (I) => ae(I.target.value),
              className: "max-w-[180px] rounded border border-zinc-800 bg-zinc-900 px-2 py-1 text-xs text-zinc-100 focus:border-amber-500/70 outline-none truncate",
              children: [
                !J && /* @__PURE__ */ i.jsx("option", { value: "", children: "Unsaved Handout" }),
                f.map((I) => /* @__PURE__ */ i.jsx("option", { value: I.id, children: I.title || "Untitled Handout" }, I.id))
              ]
            }
          ),
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              type: "button",
              onClick: () => void qt(),
              className: "inline-flex items-center gap-1 rounded border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 px-2 py-1 text-xs font-medium text-zinc-200 transition-colors shrink-0",
              title: "Create a new saved handout",
              children: [
                /* @__PURE__ */ i.jsx(Tx, { className: "w-3.5 h-3.5 text-amber-400" }),
                /* @__PURE__ */ i.jsx("span", { className: "hidden lg:inline", children: "New" })
              ]
            }
          ),
          J && /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              onClick: () => void Na(),
              className: "p-1.5 rounded border border-zinc-800 bg-zinc-900 hover:bg-rose-950/60 hover:border-rose-500/50 text-zinc-400 hover:text-rose-300 transition-colors shrink-0",
              title: "Delete current handout from library",
              "aria-label": "Delete Handout",
              children: /* @__PURE__ */ i.jsx(Rs, { className: "w-3.5 h-3.5" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "hidden sm:flex items-center justify-center flex-1 max-w-xs px-2 min-w-0", children: /* @__PURE__ */ i.jsx(
        "input",
        {
          type: "text",
          "aria-label": "Handout Name",
          value: U.name,
          onChange: (I) => te((K) => ({ ...K, name: I.target.value })),
          placeholder: "Handout title...",
          className: "w-full rounded border border-zinc-800/80 bg-zinc-900/70 px-2.5 py-1 text-xs font-medium text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 outline-none text-center"
        }
      ) }),
      /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-0.5 rounded-md border border-zinc-800 bg-zinc-900/80 p-0.5", children: [
          /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              onClick: Ce,
              disabled: X.length === 0,
              className: "p-1 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 disabled:opacity-30",
              title: "Undo (Ctrl+Z)",
              "aria-label": "Undo",
              children: /* @__PURE__ */ i.jsx(R1, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              onClick: B,
              disabled: we.length === 0,
              className: "p-1 rounded text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 disabled:opacity-30",
              title: "Redo (Ctrl+Y)",
              "aria-label": "Redo",
              children: /* @__PURE__ */ i.jsx(l1, { className: "w-3.5 h-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            onClick: () => void q(),
            disabled: st,
            title: "Save Handout (Ctrl+S)",
            className: "inline-flex items-center gap-1.5 rounded-md bg-amber-500 hover:bg-amber-400 px-2.5 py-1.5 text-xs font-semibold text-zinc-950 shadow-sm transition-colors disabled:opacity-50",
            children: [
              G ? /* @__PURE__ */ i.jsx(sx, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ i.jsx(o1, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ i.jsx("span", { children: st ? "Saving..." : G ? "Saved!" : Se ? "Save *" : "Save" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            "aria-pressed": xe,
            onClick: () => D((I) => !I),
            className: `inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold text-zinc-950 shadow-sm transition-colors ${xe ? "bg-emerald-400 ring-2 ring-emerald-300/70" : "bg-emerald-500 hover:bg-emerald-400"}`,
            title: xe ? "Return to Handout Editor" : "Open Live Broadcast Controls",
            children: [
              /* @__PURE__ */ i.jsx(Sc, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ i.jsx("span", { className: "hidden md:inline", children: "Live" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx("div", { className: "h-4 w-px bg-zinc-800 shrink-0" }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            onClick: Sa,
            className: "p-1.5 rounded border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 transition-colors",
            title: "Export handout as .handout.json",
            "aria-label": "Export JSON",
            children: /* @__PURE__ */ i.jsx(vx, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              var I;
              return (I = Ot.current) == null ? void 0 : I.click();
            },
            className: "p-1.5 rounded border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 transition-colors",
            title: "Import handout from .handout.json",
            "aria-label": "Import JSON",
            children: /* @__PURE__ */ i.jsx(wc, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    ] }),
    xe ? Jl : /* @__PURE__ */ i.jsx(
      K1,
      {
        doc: U,
        activeTab: Oe,
        onChangeTab: fe,
        selectedBlockId: ve,
        onSelectBlock: ze,
        focusMode: Te,
        onToggleFocusMode: () => he((I) => !I),
        previewRef: yt,
        stylePresets: He,
        templates: le,
        favoriteThemes: c,
        onUpdateDoc: te,
        onSwitchTheme: nt,
        onToggleFavoriteTheme: Dt,
        onLoadThemeSample: Ye,
        onSaveStylePreset: wa,
        onApplyStylePreset: Qt,
        onDeleteStylePreset: Ma,
        onSaveTemplate: La,
        onApplyTemplate: ha,
        onDeleteTemplate: g,
        onPickImage: o,
        designThemePickerSlot: /* @__PURE__ */ i.jsx(
          cy,
          {
            activeThemeId: U.theme,
            onSelectTheme: nt
          }
        ),
        features: {
          showFoundrySim: !1,
          showPrint: !1,
          allowLocalImageUpload: !1,
          enableFoundryEnrichers: !0
        }
      }
    ),
    Y && /* @__PURE__ */ i.jsx(
      "div",
      {
        role: "status",
        "aria-live": "polite",
        className: "fixed bottom-4 right-4 z-50 rounded-lg border border-emerald-500/40 bg-zinc-950/95 px-3.5 py-2 text-xs font-medium text-emerald-300 shadow-2xl",
        children: Y
      }
    )
  ] });
};
let Cs = null, Pa = null;
function hy(l) {
  class o extends l {
    constructor(f) {
      super({
        id: "dhs-handout-studio"
      });
      zn(this, "initialHandoutId");
      zn(this, "selectHandoutHandler", null);
      this.initialHandoutId = (f == null ? void 0 : f.initialHandoutId) ?? null;
    }
    selectHandout(f) {
      var j;
      this.initialHandoutId = f, (j = this.selectHandoutHandler) == null || j.call(this, f);
    }
    getStyles() {
      return [
        { id: "dhs-studio-styles", css: $v },
        { id: "dhs-live-styles", css: Gv() }
      ];
    }
    getTailwindPropertiesStyleId() {
      return "dhs-tw-properties";
    }
    mountContent(f) {
      const j = $b.createRoot(f);
      return j.render(
        zp.createElement(uy, {
          initialHandoutId: this.initialHandoutId,
          onPickImage: async (H) => {
            var U, Z;
            const V = ya();
            return (U = V == null ? void 0 : V.filePicker) != null && U.open ? V.filePicker.open({
              type: "image",
              current: H || ""
            }) : ((Z = ui.notifications) == null || Z.warn("Tabletop Artifacts FilePicker is unavailable."), null);
          },
          registerSelectHandout: (H) => {
            this.selectHandoutHandler = H;
          }
        })
      ), () => {
        this.selectHandoutHandler = null, j.unmount();
      };
    }
    async _onClose(f) {
      var j;
      Pa === this && (Pa = null), await ((j = super._onClose) == null ? void 0 : j.call(this, f));
    }
  }
  return zn(o, "DEFAULT_OPTIONS", {
    id: "dhs-handout-studio",
    classes: ["ta-studio-window", "dhs-handout-studio-window"],
    window: {
      title: "Diegetic Handout Studio",
      icon: "fa-solid fa-feather-pointed",
      resizable: !0,
      minimizable: !0
    },
    position: {
      width: 1280,
      height: 820
    }
  }), o;
}
function my() {
  if (Cs) return Cs;
  const l = ya();
  return l != null && l.ArtifactStudioShell ? (Cs = hy(l.ArtifactStudioShell), Cs) : null;
}
function jc(l = null) {
  var h, f, j;
  if (!((h = game.user) != null && h.isGM)) {
    (f = ui.notifications) == null || f.warn("Only a GM can open Diegetic Handout Studio.");
    return;
  }
  if (Pa && Pa.rendered) {
    l && Pa.selectHandout(l), typeof Pa.bringToFront == "function" ? Pa.bringToFront() : Pa.render({ force: !1 });
    return;
  }
  const o = my();
  if (!o) {
    (j = ui.notifications) == null || j.error(
      `Diegetic Handout Studio requires "${Zl}" (>= 1.1.0) to be installed and enabled.`
    );
    return;
  }
  const u = new o({ initialHandoutId: l });
  Pa = u, u.render({ force: !0 });
}
Hooks.once("init", () => {
  F1();
});
Hooks.once("ready", () => {
  var u, h;
  const l = ya();
  if (!l) {
    (u = ui.notifications) == null || u.error(
      `Diegetic Handout Studio requires "${Zl}" (>= 1.1.0) to be installed and enabled.`
    );
    return;
  }
  Hp(), iy(), l.toolbar.registerTool({
    id: _t,
    label: "Handout Studio",
    icon: "fa-solid fa-feather-pointed",
    description: "Create & push diegetic handouts to players",
    order: 10,
    gmOnly: !0,
    onClick: () => jc()
  });
  const o = (h = game.modules) == null ? void 0 : h.get(_t);
  o && (o.api = {
    openStudio: (f) => jc(f ?? null),
    listHandouts: () => Fl(),
    showHandout: (f, j) => ly(f, j),
    closeHandout: (f = !0) => {
      var j;
      f && ((j = game.user) != null && j.isGM) ? kc() : Kl();
    },
    revealSecret: (f) => Bp(f),
    updateState: (f) => Up(f)
  });
});
