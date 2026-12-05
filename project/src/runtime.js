var kR = Object.defineProperty;
var SR = (r2, i, a) => i in r2 ? kR(r2, i, {
  enumerable: true,
  configurable: true,
  writable: true,
  value: a
}) : r2[i] = a;
var Fn = (r2, i, a) => SR(r2, typeof i != "symbol" ? i + "" : i, a);
(function() {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) {
    return;
  }
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) {
    o(l);
  }
  new MutationObserver((l) => {
    for (const c of l) {
      if (c.type === "childList") {
        for (const f of c.addedNodes) {
          if (f.tagName === "LINK" && f.rel === "modulepreload") {
            o(f);
          }
        }
      }
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function a(l) {
    const c = {};
    if (l.integrity) {
      c.integrity = l.integrity;
    }
    if (l.referrerPolicy) {
      c.referrerPolicy = l.referrerPolicy;
    }
    if (l.crossOrigin === "use-credentials") {
      c.credentials = "include";
    } else if (l.crossOrigin === "anonymous") {
      c.credentials = "omit";
    } else {
      c.credentials = "same-origin";
    }
    return c;
  }
  function o(l) {
    if (l.ep) {
      return;
    }
    l.ep = true;
    const c = a(l);
    fetch(l.href, c);
  }
})();
var gy = {
  exports: {}
};
var p1 = {};
var by = {
  exports: {}
};
var Jp = {
  exports: {}
};
Jp.exports;
var UE;
function ER() {
  if (!UE) {
    UE = 1;
    (function(r2, i) {
      /**
      * @license React
      * react.development.js
      *
      * Copyright (c) Meta Platforms, Inc. and affiliates.
      *
      * This source code is licensed under the MIT license found in the
      * LICENSE file in the root directory of this source tree.
      */
      (function() {
        function a(O, Ne) {
          Object.defineProperty(c.prototype, O, {
            get: function() {
              console.warn("%s(...) is deprecated in plain JavaScript React classes. %s", Ne[0], Ne[1]);
            }
          });
        }
        function o(O) {
          if (O === null || typeof O != "object") {
            return null;
          } else {
            O = J && O[J] || O["@@iterator"];
            if (typeof O == "function") {
              return O;
            } else {
              return null;
            }
          }
        }
        function l(O, Ne) {
          O = (O = O.constructor) && (O.displayName || O.name) || "ReactClass";
          var Me = O + "." + Ne;
          if (!rt[Me]) {
            console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", Ne, O);
            rt[Me] = true;
          }
        }
        function c(O, Ne, Me) {
          this.props = O;
          this.context = Ne;
          this.refs = Ye;
          this.updater = Me || Zt;
        }
        function f() {
        }
        function h(O, Ne, Me) {
          this.props = O;
          this.context = Ne;
          this.refs = Ye;
          this.updater = Me || Zt;
        }
        function g() {
        }
        function y(O) {
          return "" + O;
        }
        function v(O) {
          try {
            y(O);
            var Ne = false;
          } catch {
            Ne = true;
          }
          if (Ne) {
            Ne = console;
            var Me = Ne.error;
            var Ue = typeof Symbol == "function" && Symbol.toStringTag && O[Symbol.toStringTag] || O.constructor.name || "Object";
            Me.call(Ne, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", Ue);
            return y(O);
          }
        }
        function S(O) {
          if (O == null) {
            return null;
          }
          if (typeof O == "function") {
            if (O.$$typeof === Ge) {
              return null;
            } else {
              return O.displayName || O.name || null;
            }
          }
          if (typeof O == "string") {
            return O;
          }
          switch (O) {
            case P:
              return "Fragment";
            case re:
              return "Profiler";
            case q:
              return "StrictMode";
            case Ce:
              return "Suspense";
            case Oe:
              return "SuspenseList";
            case ot:
              return "Activity";
            case wt:
              return "ViewTransition";
          }
          if (typeof O == "object") {
            if (typeof O.tag == "number") {
              console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
            }
            switch (O.$$typeof) {
              case T:
                return "Portal";
              case De:
                return O.displayName || "Context";
              case pe:
                return (O._context.displayName || "Context") + ".Consumer";
              case ke:
                var Ne = O.render;
                O = O.displayName;
                if (!O) {
                  O = Ne.displayName || Ne.name || "";
                  O = O !== "" ? "ForwardRef(" + O + ")" : "ForwardRef";
                }
                return O;
              case $e:
                Ne = O.displayName || null;
                if (Ne !== null) {
                  return Ne;
                } else {
                  return S(O.type) || "Memo";
                }
              case st:
                Ne = O._payload;
                O = O._init;
                try {
                  return S(O(Ne));
                } catch {
                }
            }
          }
          return null;
        }
        function A(O) {
          if (O === P) {
            return "<>";
          }
          if (typeof O == "object" && O !== null && O.$$typeof === st) {
            return "<...>";
          }
          try {
            var Ne = S(O);
            if (Ne) {
              return "<" + Ne + ">";
            } else {
              return "<...>";
            }
          } catch {
            return "<...>";
          }
        }
        function x() {
          var O = Je.A;
          if (O === null) {
            return null;
          } else {
            return O.getOwner();
          }
        }
        function E() {
          return Error("react-stack-top-frame");
        }
        function _(O) {
          if (un.call(O, "key")) {
            var Ne = Object.getOwnPropertyDescriptor(O, "key").get;
            if (Ne && Ne.isReactWarning) {
              return false;
            }
          }
          return O.key !== void 0;
        }
        function C(O, Ne) {
          function Me() {
            if (!_t) {
              _t = true;
              console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", Ne);
            }
          }
          Me.isReactWarning = true;
          Object.defineProperty(O, "key", {
            get: Me,
            configurable: true
          });
        }
        function R() {
          var O = S(this.type);
          if (!en[O]) {
            en[O] = true;
            console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.");
          }
          O = this.props.ref;
          if (O !== void 0) {
            return O;
          } else {
            return null;
          }
        }
        function M(O, Ne, Me, Ue, it, Bt) {
          var ct = Me.ref;
          O = {
            $$typeof: Se,
            type: O,
            key: Ne,
            props: Me,
            _owner: Ue
          };
          if ((ct !== void 0 ? ct : null) !== null) {
            Object.defineProperty(O, "ref", {
              enumerable: false,
              get: R
            });
          } else {
            Object.defineProperty(O, "ref", {
              enumerable: false,
              value: null
            });
          }
          O._store = {};
          Object.defineProperty(O._store, "validated", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: 0
          });
          Object.defineProperty(O, "_debugInfo", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: null
          });
          Object.defineProperty(O, "_debugStack", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: it
          });
          Object.defineProperty(O, "_debugTask", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: Bt
          });
          if (Object.freeze) {
            Object.freeze(O.props);
            Object.freeze(O);
          }
          return O;
        }
        function W(O, Ne) {
          Ne = M(O.type, Ne, O.props, O._owner, O._debugStack, O._debugTask);
          if (O._store) {
            Ne._store.validated = O._store.validated;
          }
          return Ne;
        }
        function U(O) {
          if (le(O)) {
            if (O._store) {
              O._store.validated = 1;
            }
          } else if (typeof O == "object" && O !== null && O.$$typeof === st) {
            if (O._payload.status === "fulfilled") {
              if (le(O._payload.value) && O._payload.value._store) {
                O._payload.value._store.validated = 1;
              }
            } else if (O._store) {
              O._store.validated = 1;
            }
          }
        }
        function le(O) {
          return typeof O == "object" && O !== null && O.$$typeof === Se;
        }
        function be(O) {
          var Ne = {
            "=": "=0",
            ":": "=2"
          };
          return "$" + O.replace(/[=:]/g, function(Me) {
            return Ne[Me];
          });
        }
        function ve(O, Ne) {
          if (typeof O == "object" && O !== null && O.key != null) {
            v(O.key);
            return be("" + O.key);
          } else {
            return Ne.toString(36);
          }
        }
        function ne(O) {
          switch (O.status) {
            case "fulfilled":
              return O.value;
            case "rejected":
              throw O.reason;
            default:
              if (typeof O.status == "string") {
                O.then(g, g);
              } else {
                O.status = "pending";
                O.then(function(Ne) {
                  if (O.status === "pending") {
                    O.status = "fulfilled";
                    O.value = Ne;
                  }
                }, function(Ne) {
                  if (O.status === "pending") {
                    O.status = "rejected";
                    O.reason = Ne;
                  }
                });
              }
              switch (O.status) {
                case "fulfilled":
                  return O.value;
                case "rejected":
                  throw O.reason;
              }
          }
          throw O;
        }
        function H(O, Ne, Me, Ue, it) {
          var Bt = typeof O;
          if (Bt === "undefined" || Bt === "boolean") {
            O = null;
          }
          var ct = false;
          if (O === null) {
            ct = true;
          } else {
            switch (Bt) {
              case "bigint":
              case "string":
              case "number":
                ct = true;
                break;
              case "object":
                switch (O.$$typeof) {
                  case Se:
                  case T:
                    ct = true;
                    break;
                  case st:
                    ct = O._init;
                    return H(ct(O._payload), Ne, Me, Ue, it);
                }
            }
          }
          if (ct) {
            ct = O;
            it = it(ct);
            var Rt = Ue === "" ? "." + ve(ct, 0) : Ue;
            if (ft(it)) {
              Me = "";
              if (Rt != null) {
                Me = Rt.replace(ti, "$&/") + "/";
              }
              H(it, Ne, Me, "", function(Vi) {
                return Vi;
              });
            } else if (it != null) {
              if (le(it)) {
                if (it.key != null) {
                  if (!ct || ct.key !== it.key) {
                    v(it.key);
                  }
                }
                Me = W(it, Me + (it.key == null || ct && ct.key === it.key ? "" : ("" + it.key).replace(ti, "$&/") + "/") + Rt);
                if (Ue !== "" && ct != null && le(ct) && ct.key == null && ct._store && !ct._store.validated) {
                  Me._store.validated = 2;
                }
                it = Me;
              }
              Ne.push(it);
            }
            return 1;
          }
          ct = 0;
          Rt = Ue === "" ? "." : Ue + ":";
          if (ft(O)) {
            for (var et = 0; et < O.length; et++) {
              Ue = O[et];
              Bt = Rt + ve(Ue, et);
              ct += H(Ue, Ne, Me, Bt, it);
            }
          } else {
            et = o(O);
            if (typeof et == "function") {
              if (et === O.entries) {
                if (!tt) {
                  console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead.");
                }
                tt = true;
              }
              O = et.call(O);
              et = 0;
              while (!(Ue = O.next()).done) {
                Ue = Ue.value;
                Bt = Rt + ve(Ue, et++);
                ct += H(Ue, Ne, Me, Bt, it);
              }
            } else if (Bt === "object") {
              if (typeof O.then == "function") {
                return H(ne(O), Ne, Me, Ue, it);
              }
              Ne = String(O);
              throw Error("Objects are not valid as a React child (found: " + (Ne === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : Ne) + "). If you meant to render a collection of children, use an array instead.");
            }
          }
          return ct;
        }
        function oe(O, Ne, Me) {
          if (O == null) {
            return O;
          }
          var Ue = [];
          var it = 0;
          H(O, Ue, "", "", function(Bt) {
            return Ne.call(Me, Bt, it++);
          });
          return Ue;
        }
        function F(O) {
          if (O._status === -1) {
            var Ne = null;
            var Me = null;
            var Ue = O._ioInfo;
            if (Ue != null) {
              Ue.start = Ue.end = performance.now();
              Ue.value = new Promise(function(ct, Rt) {
                Ne = ct;
                Me = Rt;
              });
            }
            Ue = O._result;
            var it = Ue();
            it.then(function(ct) {
              if (O._status === 0 || O._status === -1) {
                O._status = 1;
                O._result = ct;
                var Rt = O._ioInfo;
                if (Rt != null) {
                  Rt.end = performance.now();
                  var et = ct == null ? void 0 : ct.default;
                  Ne(et);
                  Rt.value.status = "fulfilled";
                  Rt.value.value = et;
                }
                if (it.status === void 0) {
                  it.status = "fulfilled";
                  it.value = ct;
                }
              }
            }, function(ct) {
              if (O._status === 0 || O._status === -1) {
                O._status = 2;
                O._result = ct;
                var Rt = O._ioInfo;
                if (Rt != null) {
                  Rt.end = performance.now();
                  Rt.value.then(g, g);
                  Me(ct);
                  Rt.value.status = "rejected";
                  Rt.value.reason = ct;
                }
                if (it.status === void 0) {
                  it.status = "rejected";
                  it.reason = ct;
                }
              }
            });
            Ue = O._ioInfo;
            if (Ue != null) {
              var Bt = it.displayName;
              if (typeof Bt == "string") {
                Ue.name = Bt;
              }
            }
            if (O._status === -1) {
              O._status = 0;
              O._result = it;
            }
          }
          if (O._status === 1) {
            Ue = O._result;
            if (Ue === void 0) {
              console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`, Ue);
            }
            if (!("default" in Ue)) {
              console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`, Ue);
            }
            return Ue.default;
          }
          throw O._result;
        }
        function K() {
          var O = Je.H;
          if (O === null) {
            console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`);
          }
          return O;
        }
        function Y2() {
          Je.asyncTransitions--;
        }
        function ee(O) {
          var Ne = Je.T;
          var Me = {
            types: Ne !== null ? Ne.types : null,
            _updatedFibers: /* @__PURE__ */ new Set()
          };
          Je.T = Me;
          try {
            var Ue = O();
            var it = Je.S;
            if (it !== null) {
              it(Me, Ue);
            }
            if (typeof Ue == "object" && Ue !== null && typeof Ue.then == "function") {
              Je.asyncTransitions++;
              Ue.then(Y2, Y2);
              Ue.then(g, Xt);
            }
          } catch (Bt) {
            Xt(Bt);
          } finally {
            if (Ne === null && Me._updatedFibers) {
              O = Me._updatedFibers.size;
              Me._updatedFibers.clear();
              if (O > 10) {
                console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.");
              }
            }
            if (Ne !== null && Me.types !== null) {
              if (Ne.types !== null && Ne.types !== Me.types) {
                console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React.");
              }
              Ne.types = Me.types;
            }
            Je.T = Ne;
          }
        }
        function ye(O) {
          var Ne = Je.T;
          if (Ne !== null) {
            var Me = Ne.types;
            if (Me === null) {
              Ne.types = [O];
            } else if (Me.indexOf(O) === -1) {
              Me.push(O);
            }
          } else {
            if (Je.asyncTransitions === 0) {
              console.error("addTransitionType can only be called inside a `startTransition()` callback. It must be associated with a specific Transition.");
            }
            ee(ye.bind(null, O));
          }
        }
        function ce(O) {
          if (Mt === null) {
            try {
              var Ne = ("require" + Math.random()).slice(0, 7);
              Mt = (r2 && r2[Ne]).call(r2, "timers").setImmediate;
            } catch {
              Mt = function(Ue) {
                if (Gt === false) {
                  Gt = true;
                  if (typeof MessageChannel === "undefined") {
                    console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning.");
                  }
                }
                var it = new MessageChannel();
                it.port1.onmessage = Ue;
                it.port2.postMessage(void 0);
              };
            }
          }
          return Mt(O);
        }
        function Ee(O) {
          if (O.length > 1 && typeof AggregateError == "function") {
            return new AggregateError(O);
          } else {
            return O[0];
          }
        }
        function se(O, Ne) {
          if (Ne !== Dn - 1) {
            console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. ");
          }
          Dn = Ne;
        }
        function xe(O, Ne, Me) {
          var Ue = Je.actQueue;
          if (Ue !== null) {
            if (Ue.length !== 0) {
              try {
                Be(Ue);
                ce(function() {
                  return xe(O, Ne, Me);
                });
                return;
              } catch (it) {
                Je.thrownErrors.push(it);
              }
            } else {
              Je.actQueue = null;
            }
          }
          if (Je.thrownErrors.length > 0) {
            Ue = Ee(Je.thrownErrors);
            Je.thrownErrors.length = 0;
            Me(Ue);
          } else {
            Ne(O);
          }
        }
        function Be(O) {
          if (!Nn) {
            Nn = true;
            var Ne = 0;
            try {
              for (; Ne < O.length; Ne++) {
                var Me = O[Ne];
                do {
                  Je.didUsePromise = false;
                  var Ue = Me(false);
                  if (Ue !== null) {
                    if (Je.didUsePromise) {
                      O[Ne] = Me;
                      O.splice(0, Ne);
                      return;
                    }
                    Me = Ue;
                  } else {
                    break;
                  }
                } while (true);
              }
              O.length = 0;
            } catch (it) {
              O.splice(0, Ne + 1);
              Je.thrownErrors.push(it);
            } finally {
              Nn = false;
            }
          }
        }
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
        }
        var Se = /* @__PURE__ */ Symbol.for("react.transitional.element");
        var T = /* @__PURE__ */ Symbol.for("react.portal");
        var P = /* @__PURE__ */ Symbol.for("react.fragment");
        var q = /* @__PURE__ */ Symbol.for("react.strict_mode");
        var re = /* @__PURE__ */ Symbol.for("react.profiler");
        var pe = /* @__PURE__ */ Symbol.for("react.consumer");
        var De = /* @__PURE__ */ Symbol.for("react.context");
        var ke = /* @__PURE__ */ Symbol.for("react.forward_ref");
        var Ce = /* @__PURE__ */ Symbol.for("react.suspense");
        var Oe = /* @__PURE__ */ Symbol.for("react.suspense_list");
        var $e = /* @__PURE__ */ Symbol.for("react.memo");
        var st = /* @__PURE__ */ Symbol.for("react.lazy");
        var ot = /* @__PURE__ */ Symbol.for("react.activity");
        var wt = /* @__PURE__ */ Symbol.for("react.view_transition");
        var J = Symbol.iterator;
        var rt = {};
        var Zt = {
          isMounted: function() {
            return false;
          },
          enqueueForceUpdate: function(O) {
            l(O, "forceUpdate");
          },
          enqueueReplaceState: function(O) {
            l(O, "replaceState");
          },
          enqueueSetState: function(O) {
            l(O, "setState");
          }
        };
        var Tt = Object.assign;
        var Ye = {};
        Object.freeze(Ye);
        c.prototype.isReactComponent = {};
        c.prototype.setState = function(O, Ne) {
          if (typeof O != "object" && typeof O != "function" && O != null) {
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
          }
          this.updater.enqueueSetState(this, O, Ne, "setState");
        };
        c.prototype.forceUpdate = function(O) {
          this.updater.enqueueForceUpdate(this, O, "forceUpdate");
        };
        var ht = {
          isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
          replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
        };
        for (Ct in ht) {
          if (ht.hasOwnProperty(Ct)) {
            a(Ct, ht[Ct]);
          }
        }
        f.prototype = c.prototype;
        ht = h.prototype = new f();
        ht.constructor = h;
        Tt(ht, c.prototype);
        ht.isPureReactComponent = true;
        var ft = Array.isArray;
        var Ge = /* @__PURE__ */ Symbol.for("react.client.reference");
        var Je = {
          H: null,
          A: null,
          T: null,
          S: null,
          actQueue: null,
          asyncTransitions: 0,
          isBatchingLegacy: false,
          didScheduleLegacyUpdate: false,
          didUsePromise: false,
          thrownErrors: [],
          getCurrentStack: null,
          recentlyCreatedOwnerStacks: 0
        };
        var un = Object.prototype.hasOwnProperty;
        var $t = console.createTask ? console.createTask : function() {
          return null;
        };
        ht = {
          react_stack_bottom_frame: function(O) {
            return O();
          }
        };
        var _t;
        var gt;
        var en = {};
        var bt = ht.react_stack_bottom_frame.bind(ht, E)();
        var qt = $t(A(E));
        var tt = false;
        var ti = /\/+/g;
        var Xt = typeof reportError == "function" ? reportError : function(O) {
          if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var Ne = new window.ErrorEvent("error", {
              bubbles: true,
              cancelable: true,
              message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
              error: O
            });
            if (!window.dispatchEvent(Ne)) {
              return;
            }
          } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", O);
            return;
          }
          console.error(O);
        };
        var Gt = false;
        var Mt = null;
        var Dn = 0;
        var Et = false;
        var Nn = false;
        var zt = typeof queueMicrotask == "function" ? function(O) {
          queueMicrotask(function() {
            return queueMicrotask(O);
          });
        } : ce;
        ht = Object.freeze({
          __proto__: null,
          c: function(O) {
            return K().useMemoCache(O);
          }
        });
        var Ct = {
          map: oe,
          forEach: function(O, Ne, Me) {
            oe(O, function() {
              Ne.apply(this, arguments);
            }, Me);
          },
          count: function(O) {
            var Ne = 0;
            oe(O, function() {
              Ne++;
            });
            return Ne;
          },
          toArray: function(O) {
            return oe(O, function(Ne) {
              return Ne;
            }) || [];
          },
          only: function(O) {
            if (!le(O)) {
              throw Error("React.Children.only expected to receive a single React element child.");
            }
            return O;
          }
        };
        i.Activity = ot;
        i.Children = Ct;
        i.Component = c;
        i.Fragment = P;
        i.Profiler = re;
        i.PureComponent = h;
        i.StrictMode = q;
        i.Suspense = Ce;
        i.ViewTransition = wt;
        i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Je;
        i.__COMPILER_RUNTIME = ht;
        i.act = function(O) {
          var Ne = Je.actQueue;
          var Me = Dn;
          Dn++;
          var Ue = Je.actQueue = Ne !== null ? Ne : [];
          var it = false;
          try {
            var Bt = O();
          } catch (et) {
            Je.thrownErrors.push(et);
          }
          if (Je.thrownErrors.length > 0) {
            se(Ne, Me);
            O = Ee(Je.thrownErrors);
            Je.thrownErrors.length = 0;
            throw O;
          }
          if (Bt !== null && typeof Bt == "object" && typeof Bt.then == "function") {
            var ct = Bt;
            zt(function() {
              if (!it && !Et) {
                Et = true;
                console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);");
              }
            });
            return {
              then: function(et, Vi) {
                it = true;
                ct.then(function(ji) {
                  se(Ne, Me);
                  if (Me === 0) {
                    try {
                      Be(Ue);
                      ce(function() {
                        return xe(ji, et, Vi);
                      });
                    } catch (oi) {
                      Je.thrownErrors.push(oi);
                    }
                    if (Je.thrownErrors.length > 0) {
                      var zi = Ee(Je.thrownErrors);
                      Je.thrownErrors.length = 0;
                      Vi(zi);
                    }
                  } else {
                    et(ji);
                  }
                }, function(ji) {
                  se(Ne, Me);
                  if (Je.thrownErrors.length > 0) {
                    ji = Ee(Je.thrownErrors);
                    Je.thrownErrors.length = 0;
                  }
                  Vi(ji);
                });
              }
            };
          }
          var Rt = Bt;
          se(Ne, Me);
          if (Me === 0) {
            Be(Ue);
            if (Ue.length !== 0) {
              zt(function() {
                if (!it && !Et) {
                  Et = true;
                  console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)");
                }
              });
            }
            Je.actQueue = null;
          }
          if (Je.thrownErrors.length > 0) {
            O = Ee(Je.thrownErrors);
            Je.thrownErrors.length = 0;
            throw O;
          }
          return {
            then: function(et, Vi) {
              it = true;
              if (Me === 0) {
                Je.actQueue = Ue;
                ce(function() {
                  return xe(Rt, et, Vi);
                });
              } else {
                et(Rt);
              }
            }
          };
        };
        i.addTransitionType = ye;
        i.cache = function(O) {
          return function() {
            return O.apply(null, arguments);
          };
        };
        i.cacheSignal = function() {
          return null;
        };
        i.captureOwnerStack = function() {
          var O = Je.getCurrentStack;
          if (O === null) {
            return null;
          } else {
            return O();
          }
        };
        i.cloneElement = function(O, Ne, Me) {
          if (O == null) {
            throw Error("The argument must be a React element, but you passed " + O + ".");
          }
          var Ue = Tt({}, O.props);
          var it = O.key;
          var Bt = O._owner;
          if (Ne != null) {
            var ct;
            e: {
              if (un.call(Ne, "ref") && (ct = Object.getOwnPropertyDescriptor(Ne, "ref").get) && ct.isReactWarning) {
                ct = false;
                break e;
              }
              ct = Ne.ref !== void 0;
            }
            if (ct) {
              Bt = x();
            }
            if (_(Ne)) {
              v(Ne.key);
              it = "" + Ne.key;
            }
            for (Rt in Ne) {
              if (!!un.call(Ne, Rt) && Rt !== "key" && Rt !== "__self" && Rt !== "__source" && (Rt !== "ref" || Ne.ref !== void 0)) {
                Ue[Rt] = Ne[Rt];
              }
            }
          }
          var Rt = arguments.length - 2;
          if (Rt === 1) {
            Ue.children = Me;
          } else if (Rt > 1) {
            ct = Array(Rt);
            for (var et = 0; et < Rt; et++) {
              ct[et] = arguments[et + 2];
            }
            Ue.children = ct;
          }
          Ue = M(O.type, it, Ue, Bt, O._debugStack, O._debugTask);
          it = 2;
          for (; it < arguments.length; it++) {
            U(arguments[it]);
          }
          return Ue;
        };
        i.createContext = function(O) {
          O = {
            $$typeof: De,
            _currentValue: O,
            _currentValue2: O,
            _threadCount: 0,
            Provider: null,
            Consumer: null
          };
          O.Provider = O;
          O.Consumer = {
            $$typeof: pe,
            _context: O
          };
          O._currentRenderer = null;
          O._currentRenderer2 = null;
          return O;
        };
        i.createElement = function(O, Ne, Me) {
          for (var Ue = 2; Ue < arguments.length; Ue++) {
            U(arguments[Ue]);
          }
          var it;
          Ue = {};
          var Bt = null;
          if (Ne != null) {
            if (!gt && !!("__self" in Ne) && !("key" in Ne)) {
              gt = true;
              console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform");
            }
            if (_(Ne)) {
              v(Ne.key);
              Bt = "" + Ne.key;
            }
            for (it in Ne) {
              if (un.call(Ne, it) && it !== "key" && it !== "__self" && it !== "__source") {
                Ue[it] = Ne[it];
              }
            }
          }
          var ct = arguments.length - 2;
          if (ct === 1) {
            Ue.children = Me;
          } else if (ct > 1) {
            var Rt = Array(ct);
            for (var et = 0; et < ct; et++) {
              Rt[et] = arguments[et + 2];
            }
            if (Object.freeze) {
              Object.freeze(Rt);
            }
            Ue.children = Rt;
          }
          if (O && O.defaultProps) {
            ct = O.defaultProps;
            for (it in ct) {
              if (Ue[it] === void 0) {
                Ue[it] = ct[it];
              }
            }
          }
          if (Bt) {
            C(Ue, typeof O == "function" ? O.displayName || O.name || "Unknown" : O);
          }
          if (it = Je.recentlyCreatedOwnerStacks++ < 1e4) {
            Rt = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            ct = Error("react-stack-top-frame");
            Error.stackTraceLimit = Rt;
          } else {
            ct = bt;
          }
          return M(O, Bt, Ue, x(), ct, it ? $t(A(O)) : qt);
        };
        i.createRef = function() {
          var O = {
            current: null
          };
          Object.seal(O);
          return O;
        };
        i.forwardRef = function(O) {
          if (O != null && O.$$typeof === $e) {
            console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).");
          } else if (typeof O != "function") {
            console.error("forwardRef requires a render function but was given %s.", O === null ? "null" : typeof O);
          } else if (O.length !== 0 && O.length !== 2) {
            console.error("forwardRef render functions accept exactly two parameters: props and ref. %s", O.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.");
          }
          if (O != null && O.defaultProps != null) {
            console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");
          }
          var Ne = {
            $$typeof: ke,
            render: O
          };
          var Me;
          Object.defineProperty(Ne, "displayName", {
            enumerable: false,
            configurable: true,
            get: function() {
              return Me;
            },
            set: function(Ue) {
              Me = Ue;
              if (!O.name && !O.displayName) {
                Object.defineProperty(O, "name", {
                  value: Ue
                });
                O.displayName = Ue;
              }
            }
          });
          return Ne;
        };
        i.isValidElement = le;
        i.lazy = function(O) {
          O = {
            _status: -1,
            _result: O
          };
          var Ne = {
            $$typeof: st,
            _payload: O,
            _init: F
          };
          var Me = {
            name: "lazy",
            start: -1,
            end: -1,
            value: null,
            owner: null,
            debugStack: Error("react-stack-top-frame"),
            debugTask: console.createTask ? console.createTask("lazy()") : null
          };
          O._ioInfo = Me;
          Ne._debugInfo = [{
            awaited: Me
          }];
          return Ne;
        };
        i.memo = function(O, Ne) {
          if (O == null) {
            console.error("memo: The first argument must be a component. Instead received: %s", O === null ? "null" : typeof O);
          }
          Ne = {
            $$typeof: $e,
            type: O,
            compare: Ne === void 0 ? null : Ne
          };
          var Me;
          Object.defineProperty(Ne, "displayName", {
            enumerable: false,
            configurable: true,
            get: function() {
              return Me;
            },
            set: function(Ue) {
              Me = Ue;
              if (!O.name && !O.displayName) {
                Object.defineProperty(O, "name", {
                  value: Ue
                });
                O.displayName = Ue;
              }
            }
          });
          return Ne;
        };
        i.startTransition = ee;
        i.unstable_useCacheRefresh = function() {
          return K().useCacheRefresh();
        };
        i.use = function(O) {
          return K().use(O);
        };
        i.useActionState = function(O, Ne, Me) {
          return K().useActionState(O, Ne, Me);
        };
        i.useCallback = function(O, Ne) {
          return K().useCallback(O, Ne);
        };
        i.useContext = function(O) {
          var Ne = K();
          if (O.$$typeof === pe) {
            console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?");
          }
          return Ne.useContext(O);
        };
        i.useDebugValue = function(O, Ne) {
          return K().useDebugValue(O, Ne);
        };
        i.useDeferredValue = function(O, Ne) {
          return K().useDeferredValue(O, Ne);
        };
        i.useEffect = function(O, Ne) {
          if (O == null) {
            console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?");
          }
          return K().useEffect(O, Ne);
        };
        i.useEffectEvent = function(O) {
          return K().useEffectEvent(O);
        };
        i.useId = function() {
          return K().useId();
        };
        i.useImperativeHandle = function(O, Ne, Me) {
          return K().useImperativeHandle(O, Ne, Me);
        };
        i.useInsertionEffect = function(O, Ne) {
          if (O == null) {
            console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?");
          }
          return K().useInsertionEffect(O, Ne);
        };
        i.useLayoutEffect = function(O, Ne) {
          if (O == null) {
            console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?");
          }
          return K().useLayoutEffect(O, Ne);
        };
        i.useMemo = function(O, Ne) {
          return K().useMemo(O, Ne);
        };
        i.useOptimistic = function(O, Ne) {
          return K().useOptimistic(O, Ne);
        };
        i.useReducer = function(O, Ne, Me) {
          return K().useReducer(O, Ne, Me);
        };
        i.useRef = function(O) {
          return K().useRef(O);
        };
        i.useState = function(O) {
          return K().useState(O);
        };
        i.useSyncExternalStore = function(O, Ne, Me) {
          return K().useSyncExternalStore(O, Ne, Me);
        };
        i.useTransition = function() {
          return K().useTransition();
        };
        i.version = "19.3.1";
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
        }
      })();
    })(Jp, Jp.exports);
  }
  return Jp.exports;
}
var WE;
function gg() {
  if (!WE) {
    WE = 1;
    by.exports = ER();
  }
  return by.exports;
}
var qE;
function DR() {
  if (qE) {
    return p1;
  }
  qE = 1;
  /**
  * @license React
  * react-jsx-dev-runtime.development.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  */
  (function() {
    function r2(T) {
      if (T == null) {
        return null;
      }
      if (typeof T == "function") {
        if (T.$$typeof === K) {
          return null;
        } else {
          return T.displayName || T.name || null;
        }
      }
      if (typeof T == "string") {
        return T;
      }
      switch (T) {
        case C:
          return "Fragment";
        case M:
          return "Profiler";
        case R:
          return "StrictMode";
        case be:
          return "Suspense";
        case ve:
          return "SuspenseList";
        case oe:
          return "Activity";
        case F:
          return "ViewTransition";
      }
      if (typeof T == "object") {
        if (typeof T.tag == "number") {
          console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
        }
        switch (T.$$typeof) {
          case _:
            return "Portal";
          case U:
            return T.displayName || "Context";
          case W:
            return (T._context.displayName || "Context") + ".Consumer";
          case le:
            var P = T.render;
            T = T.displayName;
            if (!T) {
              T = P.displayName || P.name || "";
              T = T !== "" ? "ForwardRef(" + T + ")" : "ForwardRef";
            }
            return T;
          case ne:
            P = T.displayName || null;
            if (P !== null) {
              return P;
            } else {
              return r2(T.type) || "Memo";
            }
          case H:
            P = T._payload;
            T = T._init;
            try {
              return r2(T(P));
            } catch {
            }
        }
      }
      return null;
    }
    function i(T) {
      return "" + T;
    }
    function a(T) {
      try {
        i(T);
        var P = false;
      } catch {
        P = true;
      }
      if (P) {
        P = console;
        var q = P.error;
        var re = typeof Symbol == "function" && Symbol.toStringTag && T[Symbol.toStringTag] || T.constructor.name || "Object";
        q.call(P, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", re);
        return i(T);
      }
    }
    function o(T) {
      if (T === C) {
        return "<>";
      }
      if (typeof T == "object" && T !== null && T.$$typeof === H) {
        return "<...>";
      }
      try {
        var P = r2(T);
        if (P) {
          return "<" + P + ">";
        } else {
          return "<...>";
        }
      } catch {
        return "<...>";
      }
    }
    function l() {
      var T = Y2.A;
      if (T === null) {
        return null;
      } else {
        return T.getOwner();
      }
    }
    function c() {
      return Error("react-stack-top-frame");
    }
    function f(T) {
      if (ee.call(T, "key")) {
        var P = Object.getOwnPropertyDescriptor(T, "key").get;
        if (P && P.isReactWarning) {
          return false;
        }
      }
      return T.key !== void 0;
    }
    function h(T, P) {
      function q() {
        if (!Ee) {
          Ee = true;
          console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", P);
        }
      }
      q.isReactWarning = true;
      Object.defineProperty(T, "key", {
        get: q,
        configurable: true
      });
    }
    function g() {
      var T = r2(this.type);
      if (!se[T]) {
        se[T] = true;
        console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.");
      }
      T = this.props.ref;
      if (T !== void 0) {
        return T;
      } else {
        return null;
      }
    }
    function y(T, P, q, re, pe, De) {
      var ke = q.ref;
      T = {
        $$typeof: E,
        type: T,
        key: P,
        props: q,
        _owner: re
      };
      if ((ke !== void 0 ? ke : null) !== null) {
        Object.defineProperty(T, "ref", {
          enumerable: false,
          get: g
        });
      } else {
        Object.defineProperty(T, "ref", {
          enumerable: false,
          value: null
        });
      }
      T._store = {};
      Object.defineProperty(T._store, "validated", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: 0
      });
      Object.defineProperty(T, "_debugInfo", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: null
      });
      Object.defineProperty(T, "_debugStack", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: pe
      });
      Object.defineProperty(T, "_debugTask", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: De
      });
      if (Object.freeze) {
        Object.freeze(T.props);
        Object.freeze(T);
      }
      return T;
    }
    function v(T, P, q, re, pe, De) {
      var ke = P.children;
      if (ke !== void 0) {
        if (re) {
          if (ye(ke)) {
            for (re = 0; re < ke.length; re++) {
              S(ke[re]);
            }
            if (Object.freeze) {
              Object.freeze(ke);
            }
          } else {
            console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
          }
        } else {
          S(ke);
        }
      }
      if (ee.call(P, "key")) {
        ke = r2(T);
        var Ce = Object.keys(P).filter(function($e) {
          return $e !== "key";
        });
        re = Ce.length > 0 ? "{key: someKey, " + Ce.join(": ..., ") + ": ...}" : "{key: someKey}";
        if (!Se[ke + re]) {
          Ce = Ce.length > 0 ? "{" + Ce.join(": ..., ") + ": ...}" : "{}";
          console.error(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, re, ke, Ce, ke);
          Se[ke + re] = true;
        }
      }
      ke = null;
      if (q !== void 0) {
        a(q);
        ke = "" + q;
      }
      if (f(P)) {
        a(P.key);
        ke = "" + P.key;
      }
      if ("key" in P) {
        q = {};
        for (var Oe in P) {
          if (Oe !== "key") {
            q[Oe] = P[Oe];
          }
        }
      } else {
        q = P;
      }
      if (ke) {
        h(q, typeof T == "function" ? T.displayName || T.name || "Unknown" : T);
      }
      return y(T, ke, q, l(), pe, De);
    }
    function S(T) {
      if (A(T)) {
        if (T._store) {
          T._store.validated = 1;
        }
      } else if (typeof T == "object" && T !== null && T.$$typeof === H) {
        if (T._payload.status === "fulfilled") {
          if (A(T._payload.value) && T._payload.value._store) {
            T._payload.value._store.validated = 1;
          }
        } else if (T._store) {
          T._store.validated = 1;
        }
      }
    }
    function A(T) {
      return typeof T == "object" && T !== null && T.$$typeof === E;
    }
    var x = gg();
    var E = /* @__PURE__ */ Symbol.for("react.transitional.element");
    var _ = /* @__PURE__ */ Symbol.for("react.portal");
    var C = /* @__PURE__ */ Symbol.for("react.fragment");
    var R = /* @__PURE__ */ Symbol.for("react.strict_mode");
    var M = /* @__PURE__ */ Symbol.for("react.profiler");
    var W = /* @__PURE__ */ Symbol.for("react.consumer");
    var U = /* @__PURE__ */ Symbol.for("react.context");
    var le = /* @__PURE__ */ Symbol.for("react.forward_ref");
    var be = /* @__PURE__ */ Symbol.for("react.suspense");
    var ve = /* @__PURE__ */ Symbol.for("react.suspense_list");
    var ne = /* @__PURE__ */ Symbol.for("react.memo");
    var H = /* @__PURE__ */ Symbol.for("react.lazy");
    var oe = /* @__PURE__ */ Symbol.for("react.activity");
    var F = /* @__PURE__ */ Symbol.for("react.view_transition");
    var K = /* @__PURE__ */ Symbol.for("react.client.reference");
    var Y2 = x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    var ee = Object.prototype.hasOwnProperty;
    var ye = Array.isArray;
    var ce = console.createTask ? console.createTask : function() {
      return null;
    };
    x = {
      react_stack_bottom_frame: function(T) {
        return T();
      }
    };
    var Ee;
    var se = {};
    var xe = x.react_stack_bottom_frame.bind(x, c)();
    var Be = ce(o(c));
    var Se = {};
    p1.Fragment = C;
    p1.jsxDEV = function(T, P, q, re) {
      var pe = Y2.recentlyCreatedOwnerStacks++ < 1e4;
      if (pe) {
        var De = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var ke = Error("react-stack-top-frame");
        Error.stackTraceLimit = De;
      } else {
        ke = xe;
      }
      return v(T, P, q, re, ke, pe ? ce(o(T)) : Be);
    };
  })();
  return p1;
}
var KE;
function AR() {
  if (!KE) {
    KE = 1;
    gy.exports = DR();
  }
  return gy.exports;
}
var m = AR();
var je = gg();
var vy = {
  exports: {}
};
var Kp = {};
var yy = {
  exports: {}
};
var xy = {};
var ZE;
function TR() {
  if (!ZE) {
    ZE = 1;
    (function(r2) {
      /**
      * @license React
      * scheduler.development.js
      *
      * Copyright (c) Meta Platforms, Inc. and affiliates.
      *
      * This source code is licensed under the MIT license found in the
      * LICENSE file in the root directory of this source tree.
      */
      (function() {
        function i() {
          le = false;
          if (H) {
            var ce = r2.unstable_now();
            K = ce;
            var Ee = true;
            try {
              e: {
                W = false;
                if (U) {
                  U = false;
                  ve(oe);
                  oe = -1;
                }
                M = true;
                var se = R;
                try {
                  t: {
                    f(ce);
                    C = o(x);
                    while (C !== null && (!(C.expirationTime > ce) || !g())) {
                      var xe = C.callback;
                      if (typeof xe == "function") {
                        C.callback = null;
                        R = C.priorityLevel;
                        var Be = xe(C.expirationTime <= ce);
                        ce = r2.unstable_now();
                        if (typeof Be == "function") {
                          C.callback = Be;
                          f(ce);
                          Ee = true;
                          break t;
                        }
                        if (C === o(x)) {
                          l(x);
                        }
                        f(ce);
                      } else {
                        l(x);
                      }
                      C = o(x);
                    }
                    if (C !== null) {
                      Ee = true;
                    } else {
                      var Se = o(E);
                      if (Se !== null) {
                        y(h, Se.startTime - ce);
                      }
                      Ee = false;
                    }
                  }
                  break e;
                } finally {
                  C = null;
                  R = se;
                  M = false;
                }
                Ee = void 0;
              }
            } finally {
              if (Ee) {
                Y();
              } else {
                H = false;
              }
            }
          }
        }
        function a(ce, Ee) {
          var se = ce.length;
          ce.push(Ee);
          e: while (se > 0) {
            var xe = se - 1 >>> 1;
            var Be = ce[xe];
            if (c(Be, Ee) > 0) {
              ce[xe] = Ee;
              ce[se] = Be;
              se = xe;
            } else {
              break e;
            }
          }
        }
        function o(ce) {
          if (ce.length === 0) {
            return null;
          } else {
            return ce[0];
          }
        }
        function l(ce) {
          if (ce.length === 0) {
            return null;
          }
          var Ee = ce[0];
          var se = ce.pop();
          if (se !== Ee) {
            ce[0] = se;
            e: for (var xe = 0, Be = ce.length, Se = Be >>> 1; xe < Se; ) {
              var T = (xe + 1) * 2 - 1;
              var P = ce[T];
              var q = T + 1;
              var re = ce[q];
              if (c(P, se) < 0) {
                if (q < Be && c(re, P) < 0) {
                  ce[xe] = re;
                  ce[q] = se;
                  xe = q;
                } else {
                  ce[xe] = P;
                  ce[T] = se;
                  xe = T;
                }
              } else if (q < Be && c(re, se) < 0) {
                ce[xe] = re;
                ce[q] = se;
                xe = q;
              } else {
                break e;
              }
            }
          }
          return Ee;
        }
        function c(ce, Ee) {
          var se = ce.sortIndex - Ee.sortIndex;
          if (se !== 0) {
            return se;
          } else {
            return ce.id - Ee.id;
          }
        }
        function f(ce) {
          for (var Ee = o(E); Ee !== null; ) {
            if (Ee.callback === null) {
              l(E);
            } else if (Ee.startTime <= ce) {
              l(E);
              Ee.sortIndex = Ee.expirationTime;
              a(x, Ee);
            } else {
              break;
            }
            Ee = o(E);
          }
        }
        function h(ce) {
          U = false;
          f(ce);
          if (!W) {
            if (o(x) !== null) {
              W = true;
              if (!H) {
                H = true;
                Y();
              }
            } else {
              var Ee = o(E);
              if (Ee !== null) {
                y(h, Ee.startTime - ce);
              }
            }
          }
        }
        function g() {
          if (le) {
            return true;
          } else {
            return !(r2.unstable_now() - K < F);
          }
        }
        function y(ce, Ee) {
          oe = be(function() {
            ce(r2.unstable_now());
          }, Ee);
        }
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
        }
        r2.unstable_now = void 0;
        if (typeof performance == "object" && typeof performance.now == "function") {
          var v = performance;
          r2.unstable_now = function() {
            return v.now();
          };
        } else {
          var S = Date;
          var A = S.now();
          r2.unstable_now = function() {
            return S.now() - A;
          };
        }
        var x = [];
        var E = [];
        var _ = 1;
        var C = null;
        var R = 3;
        var M = false;
        var W = false;
        var U = false;
        var le = false;
        var be = typeof setTimeout == "function" ? setTimeout : null;
        var ve = typeof clearTimeout == "function" ? clearTimeout : null;
        var ne = typeof setImmediate !== "undefined" ? setImmediate : null;
        var H = false;
        var oe = -1;
        var F = 5;
        var K = -1;
        var Y;
        if (typeof ne == "function") {
          Y = function() {
            ne(i);
          };
        } else if (typeof MessageChannel !== "undefined") {
          var ee = new MessageChannel();
          var ye = ee.port2;
          ee.port1.onmessage = i;
          Y = function() {
            ye.postMessage(null);
          };
        } else {
          Y = function() {
            be(i, 0);
          };
        }
        r2.unstable_IdlePriority = 5;
        r2.unstable_ImmediatePriority = 1;
        r2.unstable_LowPriority = 4;
        r2.unstable_NormalPriority = 3;
        r2.unstable_Profiling = null;
        r2.unstable_UserBlockingPriority = 2;
        r2.unstable_cancelCallback = function(ce) {
          ce.callback = null;
        };
        r2.unstable_forceFrameRate = function(ce) {
          if (ce < 0 || ce > 125) {
            console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported");
          } else {
            F = ce > 0 ? Math.floor(1e3 / ce) : 5;
          }
        };
        r2.unstable_getCurrentPriorityLevel = function() {
          return R;
        };
        r2.unstable_next = function(ce) {
          switch (R) {
            case 1:
            case 2:
            case 3:
              var Ee = 3;
              break;
            default:
              Ee = R;
          }
          var se = R;
          R = Ee;
          try {
            return ce();
          } finally {
            R = se;
          }
        };
        r2.unstable_requestPaint = function() {
          le = true;
        };
        r2.unstable_runWithPriority = function(ce, Ee) {
          switch (ce) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
              break;
            default:
              ce = 3;
          }
          var se = R;
          R = ce;
          try {
            return Ee();
          } finally {
            R = se;
          }
        };
        r2.unstable_scheduleCallback = function(ce, Ee, se) {
          var xe = r2.unstable_now();
          if (typeof se == "object" && se !== null) {
            se = se.delay;
            se = typeof se == "number" && se > 0 ? xe + se : xe;
          } else {
            se = xe;
          }
          switch (ce) {
            case 1:
              var Be = -1;
              break;
            case 2:
              Be = 250;
              break;
            case 5:
              Be = 1073741823;
              break;
            case 4:
              Be = 1e4;
              break;
            default:
              Be = 5e3;
          }
          Be = se + Be;
          ce = {
            id: _++,
            callback: Ee,
            priorityLevel: ce,
            startTime: se,
            expirationTime: Be,
            sortIndex: -1
          };
          if (se > xe) {
            ce.sortIndex = se;
            a(E, ce);
            if (o(x) === null && ce === o(E)) {
              if (U) {
                ve(oe);
                oe = -1;
              } else {
                U = true;
              }
              y(h, se - xe);
            }
          } else {
            ce.sortIndex = Be;
            a(x, ce);
            if (!W && !M) {
              W = true;
              if (!H) {
                H = true;
                Y();
              }
            }
          }
          return ce;
        };
        r2.unstable_shouldYield = g;
        r2.unstable_wrapCallback = function(ce) {
          var Ee = R;
          return function() {
            var se = R;
            R = Ee;
            try {
              return ce.apply(this, arguments);
            } finally {
              R = se;
            }
          };
        };
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
        }
      })();
    })(xy);
  }
  return xy;
}
var YE;
function zR() {
  if (!YE) {
    YE = 1;
    yy.exports = TR();
  }
  return yy.exports;
}
var wy = {
  exports: {}
};
var Zr = {};
var $E;
function RR() {
  if ($E) {
    return Zr;
  }
  $E = 1;
  /**
  * @license React
  * react-dom.development.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  */
  (function() {
    function r2() {
    }
    function i(x) {
      return "" + x;
    }
    function a(x, E, _, C = null) {
      if (C == null) {
        C = null;
      } else if (C === S) {
        C = S;
      } else {
        try {
          i(C);
          var R = false;
        } catch {
          R = true;
        }
        if (R) {
          console.error("The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", typeof Symbol == "function" && Symbol.toStringTag && C[Symbol.toStringTag] || C.constructor.name || "Object");
          i(C);
        }
        C = "" + C;
      }
      return {
        $$typeof: y,
        key: C,
        children: x,
        containerInfo: E,
        implementation: _
      };
    }
    function o(x, E) {
      if (x === "font") {
        return "";
      }
      if (typeof E == "string") {
        if (E === "use-credentials") {
          return E;
        } else {
          return "";
        }
      }
    }
    function l(x) {
      if (x === null) {
        return "`null`";
      } else if (x === void 0) {
        return "`undefined`";
      } else if (x === "") {
        return "an empty string";
      } else {
        return 'something with type "' + typeof x + '"';
      }
    }
    function c(x) {
      if (x === null) {
        return "`null`";
      } else if (x === void 0) {
        return "`undefined`";
      } else if (x === "") {
        return "an empty string";
      } else if (typeof x == "string") {
        return JSON.stringify(x);
      } else if (typeof x == "number") {
        return "`" + x + "`";
      } else {
        return 'something with type "' + typeof x + '"';
      }
    }
    function f() {
      var x = A.H;
      if (x === null) {
        console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`);
      }
      return x;
    }
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function") {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    }
    var h = gg();
    var g = {
      d: {
        f: r2,
        r: function() {
          throw Error("Invalid form element. requestFormReset must be passed a form that was rendered by React.");
        },
        D: r2,
        C: r2,
        L: r2,
        m: r2,
        X: r2,
        S: r2,
        M: r2
      },
      p: 0,
      findDOMNode: null
    };
    var y = /* @__PURE__ */ Symbol.for("react.portal");
    var v = /* @__PURE__ */ Symbol.for("react.recoverable");
    var S = /* @__PURE__ */ Symbol.for("react.optimistic_key");
    var A = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    if (typeof Map != "function" || Map.prototype == null || typeof Map.prototype.forEach != "function" || typeof Set != "function" || Set.prototype == null || typeof Set.prototype.clear != "function" || typeof Set.prototype.forEach != "function") {
      console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills");
    }
    Zr.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = g;
    Zr.browser = function(x) {
      return {
        $$typeof: v,
        _reason: x
      };
    };
    Zr.createPortal = function(x, E, _ = null) {
      if (!E || E.nodeType !== 1 && E.nodeType !== 9 && E.nodeType !== 11) {
        throw Error("Target container is not a DOM element.");
      }
      return a(x, E, null, _);
    };
    Zr.flushSync = function(x) {
      var E = A.T;
      var _ = g.p;
      try {
        A.T = null;
        g.p = 2;
        if (x) {
          return x();
        }
      } finally {
        A.T = E;
        g.p = _;
        if (g.d.f()) {
          console.error("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.");
        }
      }
    };
    Zr.preconnect = function(x, E) {
      if (typeof x == "string" && x) {
        if (E != null && typeof E != "object") {
          console.error("ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.", c(E));
        } else if (E != null && typeof E.crossOrigin != "string") {
          console.error("ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.", l(E.crossOrigin));
        }
      } else {
        console.error("ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", l(x));
      }
      if (typeof x == "string") {
        if (E) {
          E = E.crossOrigin;
          E = typeof E == "string" ? E === "use-credentials" ? E : "" : void 0;
        } else {
          E = null;
        }
        g.d.C(x, E);
      }
    };
    Zr.prefetchDNS = function(x) {
      if (typeof x != "string" || !x) {
        console.error("ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", l(x));
      } else if (arguments.length > 1) {
        var E = arguments[1];
        if (typeof E == "object" && E.hasOwnProperty("crossOrigin")) {
          console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", c(E));
        } else {
          console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", c(E));
        }
      }
      if (typeof x == "string") {
        g.d.D(x);
      }
    };
    Zr.preinit = function(x, E) {
      if (typeof x == "string" && x) {
        if (E == null || typeof E != "object") {
          console.error("ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.", c(E));
        } else if (E.as !== "style" && E.as !== "script") {
          console.error('ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are "style" and "script".', c(E.as));
        }
      } else {
        console.error("ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", l(x));
      }
      if (typeof x == "string" && E && typeof E.as == "string") {
        var _ = E.as;
        var C = o(_, E.crossOrigin);
        var R = typeof E.integrity == "string" ? E.integrity : void 0;
        var M = typeof E.fetchPriority == "string" ? E.fetchPriority : void 0;
        if (_ === "style") {
          g.d.S(x, typeof E.precedence == "string" ? E.precedence : void 0, {
            crossOrigin: C,
            integrity: R,
            fetchPriority: M
          });
        } else if (_ === "script") {
          g.d.X(x, {
            crossOrigin: C,
            integrity: R,
            fetchPriority: M,
            nonce: typeof E.nonce == "string" ? E.nonce : void 0
          });
        }
      }
    };
    Zr.preinitModule = function(x, E) {
      var _ = "";
      if (typeof x != "string" || !x) {
        _ += " The `href` argument encountered was " + l(x) + ".";
      }
      if (E !== void 0 && typeof E != "object") {
        _ += " The `options` argument encountered was " + l(E) + ".";
      } else if (E && "as" in E && E.as !== "script") {
        _ += " The `as` option encountered was " + c(E.as) + ".";
      }
      if (_) {
        console.error("ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s", _);
      } else {
        _ = E && typeof E.as == "string" ? E.as : "script";
        switch (_) {
          case "script":
            break;
          default:
            _ = c(_);
            console.error('ReactDOM.preinitModule(): Currently the only supported "as" type for this function is "script" but received "%s" instead. This warning was generated for `href` "%s". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)', _, x);
        }
      }
      if (typeof x == "string") {
        if (typeof E == "object" && E !== null) {
          if (E.as == null || E.as === "script") {
            _ = o(E.as, E.crossOrigin);
            g.d.M(x, {
              crossOrigin: _,
              integrity: typeof E.integrity == "string" ? E.integrity : void 0,
              nonce: typeof E.nonce == "string" ? E.nonce : void 0,
              fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0
            });
          }
        } else if (E == null) {
          g.d.M(x);
        }
      }
    };
    Zr.preload = function(x, E) {
      var _ = "";
      if (typeof x != "string" || !x) {
        _ += " The `href` argument encountered was " + l(x) + ".";
      }
      if (E == null || typeof E != "object") {
        _ += " The `options` argument encountered was " + l(E) + ".";
      } else if (typeof E.as != "string" || !E.as) {
        _ += " The `as` option encountered was " + l(E.as) + ".";
      }
      if (_) {
        console.error('ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel="preload" as="..." />` tag.%s', _);
      }
      if (typeof x == "string" && typeof E == "object" && E !== null && typeof E.as == "string") {
        _ = E.as;
        var C = o(_, E.crossOrigin);
        g.d.L(x, _, {
          crossOrigin: C,
          integrity: typeof E.integrity == "string" ? E.integrity : void 0,
          nonce: typeof E.nonce == "string" ? E.nonce : void 0,
          type: typeof E.type == "string" ? E.type : void 0,
          fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0,
          referrerPolicy: typeof E.referrerPolicy == "string" ? E.referrerPolicy : void 0,
          imageSrcSet: typeof E.imageSrcSet == "string" ? E.imageSrcSet : void 0,
          imageSizes: typeof E.imageSizes == "string" ? E.imageSizes : void 0,
          media: typeof E.media == "string" ? E.media : void 0
        });
      }
    };
    Zr.preloadModule = function(x, E) {
      var _ = "";
      if (typeof x != "string" || !x) {
        _ += " The `href` argument encountered was " + l(x) + ".";
      }
      if (E !== void 0 && typeof E != "object") {
        _ += " The `options` argument encountered was " + l(E) + ".";
      } else if (E && "as" in E && typeof E.as != "string") {
        _ += " The `as` option encountered was " + l(E.as) + ".";
      }
      if (_) {
        console.error('ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel="modulepreload" as="..." />` tag.%s', _);
      }
      if (typeof x == "string") {
        if (E) {
          _ = o(E.as, E.crossOrigin);
          g.d.m(x, {
            as: typeof E.as == "string" && E.as !== "script" ? E.as : void 0,
            crossOrigin: _,
            integrity: typeof E.integrity == "string" ? E.integrity : void 0,
            nonce: typeof E.nonce == "string" ? E.nonce : void 0,
            fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0
          });
        } else {
          g.d.m(x);
        }
      }
    };
    Zr.requestFormReset = function(x) {
      g.d.r(x);
    };
    Zr.unstable_batchedUpdates = function(x, E) {
      return x(E);
    };
    Zr.useFormState = function(x, E, _) {
      return f().useFormState(x, E, _);
    };
    Zr.useFormStatus = function() {
      return f().useHostTransitionStatus();
    };
    Zr.version = "19.3.1";
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function") {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    }
  })();
  return Zr;
}
var XE;
function LR() {
  if (!XE) {
    XE = 1;
    wy.exports = RR();
  }
  return wy.exports;
}
var JE;
function CR() {
  if (JE) {
    return Kp;
  }
  JE = 1;
  /**
  * @license React
  * react-dom-client.development.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  */
  (function() {
    function r2(e, t) {
      for (e = e.memoizedState; e !== null && t > 0; ) {
        e = e.next;
        t--;
      }
      return e;
    }
    function i(e, t, n, s) {
      if (n >= t.length) {
        return s;
      }
      var u = t[n];
      var d = dr(e) ? e.slice() : nn({}, e);
      d[u] = i(e[u], t, n + 1, s);
      return d;
    }
    function a(e, t, n) {
      if (t.length !== n.length) {
        console.warn("copyWithRename() expects paths of the same length");
      } else {
        for (var s = 0; s < n.length - 1; s++) {
          if (t[s] !== n[s]) {
            console.warn("copyWithRename() expects paths to be the same except for the deepest key");
            return;
          }
        }
        return o(e, t, n, 0);
      }
    }
    function o(e, t, n, s) {
      var u = t[s];
      var d = dr(e) ? e.slice() : nn({}, e);
      if (s + 1 === t.length) {
        d[n[s]] = d[u];
        if (dr(d)) {
          d.splice(u, 1);
        } else {
          delete d[u];
        }
      } else {
        d[u] = o(e[u], t, n, s + 1);
      }
      return d;
    }
    function l(e, t, n) {
      var s = t[n];
      var u = dr(e) ? e.slice() : nn({}, e);
      if (n + 1 === t.length) {
        if (dr(u)) {
          u.splice(s, 1);
        } else {
          delete u[s];
        }
        return u;
      } else {
        u[s] = l(e[s], t, n + 1);
        return u;
      }
    }
    function c() {
      return false;
    }
    function f() {
      return null;
    }
    function h() {
      console.error("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks");
    }
    function g() {
      console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
    }
    function y() {
    }
    function v() {
    }
    function S(e) {
      var t = [];
      e.forEach(function(n) {
        t.push(n);
      });
      return t.sort().join(", ");
    }
    function A(e, t, n, s) {
      return new Cu(e, t, n, s);
    }
    function x(e, t) {
      if (e.context === rc) {
        Tv(e.current, 2, t, e, null, null);
        jh();
      }
    }
    function E(e, t) {
      if (Ql !== null) {
        var n = t.staleFamilies;
        t = t.updatedFamilies;
        Pm();
        lo(e.current, t, n);
        jh();
      }
    }
    function _(e) {
      Ql = e;
    }
    function C(e) {
      return !!e && (e.nodeType === 1 || e.nodeType === 9 || e.nodeType === 11);
    }
    function R(e) {
      var t = e;
      for (var n = t; n && !n.alternate; ) {
        t = n;
        if ((t.flags & 4098) !== 0) {
          e = t.return;
        }
        n = t.return;
      }
      while (t.return) {
        t = t.return;
      }
      if (t.tag === 3) {
        return e;
      } else {
        return null;
      }
    }
    function M(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null) {
          e = e.alternate;
          if (e !== null) {
            t = e.memoizedState;
          }
        }
        if (t !== null) {
          return t.dehydrated;
        }
      }
      return null;
    }
    function W(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (t === null) {
          e = e.alternate;
          if (e !== null) {
            t = e.memoizedState;
          }
        }
        if (t !== null) {
          return t.dehydrated;
        }
      }
      return null;
    }
    function U(e) {
      if (R(e) !== e) {
        throw Error("Unable to find node on an unmounted component.");
      }
    }
    function le(e) {
      var t = e.alternate;
      if (!t) {
        t = R(e);
        if (t === null) {
          throw Error("Unable to find node on an unmounted component.");
        }
        if (t !== e) {
          return null;
        } else {
          return e;
        }
      }
      var n = e;
      var s = t;
      while (true) {
        var u = n.return;
        if (u === null) {
          break;
        }
        var d = u.alternate;
        if (d === null) {
          s = u.return;
          if (s !== null) {
            n = s;
            continue;
          }
          break;
        }
        if (u.child === d.child) {
          for (d = u.child; d; ) {
            if (d === n) {
              U(u);
              return e;
            }
            if (d === s) {
              U(u);
              return t;
            }
            d = d.sibling;
          }
          throw Error("Unable to find node on an unmounted component.");
        }
        if (n.return !== s.return) {
          n = u;
          s = d;
        } else {
          var w = false;
          for (var N = u.child; N; ) {
            if (N === n) {
              w = true;
              n = u;
              s = d;
              break;
            }
            if (N === s) {
              w = true;
              s = u;
              n = d;
              break;
            }
            N = N.sibling;
          }
          if (!w) {
            for (N = d.child; N; ) {
              if (N === n) {
                w = true;
                n = d;
                s = u;
                break;
              }
              if (N === s) {
                w = true;
                s = d;
                n = u;
                break;
              }
              N = N.sibling;
            }
            if (!w) {
              throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
            }
          }
        }
        if (n.alternate !== s) {
          throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
        }
      }
      if (n.tag !== 3) {
        throw Error("Unable to find node on an unmounted component.");
      }
      if (n.stateNode.current === n) {
        return e;
      } else {
        return t;
      }
    }
    function be(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) {
        return e;
      }
      for (e = e.child; e !== null; ) {
        t = be(e);
        if (t !== null) {
          return t;
        }
        e = e.sibling;
      }
      return null;
    }
    function ve(e, t, n, s, u) {
      ne(e.child, false, t, n, s, u);
    }
    function ne(e, t, n, s, u, d) {
      while (e !== null) {
        if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, s, u, d) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && ne(e.child, t, n, s, u, d)) {
          return true;
        }
        e = e.sibling;
      }
      return false;
    }
    function H(e) {
      for (e = e.return; e !== null; ) {
        if (e.tag === 3 || e.tag === 5 || e.tag === 27) {
          return e;
        }
        e = e.return;
      }
      return null;
    }
    function oe(e) {
      var t = false;
      for (e = e.return; e !== null && (e.tag === 4 && (t = true), e.tag !== 3 && e.tag !== 5 && e.tag !== 27); ) {
        e = e.return;
      }
      return t;
    }
    function F(e) {
      var t = [null, null];
      var n = H(e);
      if (n !== null) {
        K(t, e, n.child, {
          foundSelf: false
        });
      }
      return t;
    }
    function K(e, t, n, s) {
      while (n !== null) {
        if (n === t) {
          s.foundSelf = true;
        } else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
          if (s.foundSelf) {
            e[1] = n;
            return true;
          }
          e[0] = n;
        } else if ((n.tag !== 22 || n.memoizedState === null) && K(e, t, n.child, s)) {
          return true;
        }
        n = n.sibling;
      }
      return false;
    }
    function Y2(e) {
      switch (e.tag) {
        case 5:
        case 27:
        case 6:
          return e.stateNode;
        case 3:
          return e.stateNode.containerInfo;
        default:
          throw Error("Expected to find a host node. This is a bug in React.");
      }
    }
    function ee(e, t, n) {
      if (e === n) {
        return true;
      } else if (e === t) {
        Hh = e;
        return true;
      } else {
        return false;
      }
    }
    function ye(e, t, n) {
      if (e === n) {
        jv = e;
        return false;
      } else if (e === t) {
        if (jv !== null) {
          Hh = e;
        }
        return true;
      } else {
        return false;
      }
    }
    function ce(e) {
      if (e === null) {
        return null;
      }
      do {
        e = e === null ? null : e.return;
      } while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function Ee(e, t, n) {
      var s = 0;
      for (var u = e; u; u = n(u)) {
        s++;
      }
      u = 0;
      for (var d = t; d; d = n(d)) {
        u++;
      }
      while (s - u > 0) {
        e = n(e);
        s--;
      }
      while (u - s > 0) {
        t = n(t);
        u--;
      }
      while (s--) {
        if (e === t || t !== null && e === t.alternate) {
          return e;
        }
        e = n(e);
        t = n(t);
      }
      return null;
    }
    function se(e) {
      if (e === null || typeof e != "object") {
        return null;
      } else {
        e = nk && e[nk] || e["@@iterator"];
        if (typeof e == "function") {
          return e;
        } else {
          return null;
        }
      }
    }
    function xe(e) {
      if (e == null) {
        return null;
      }
      if (typeof e == "function") {
        if (e.$$typeof === z6) {
          return null;
        } else {
          return e.displayName || e.name || null;
        }
      }
      if (typeof e == "string") {
        return e;
      }
      switch (e) {
        case Uh:
          return "Fragment";
        case Mv:
          return "Profiler";
        case nb:
          return "StrictMode";
        case Pv:
          return "Suspense";
        case Ov:
          return "SuspenseList";
        case Fv:
          return "Activity";
        case Iv:
          return "ViewTransition";
      }
      if (typeof e == "object") {
        if (typeof e.tag == "number") {
          console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
        }
        switch (e.$$typeof) {
          case Gh:
            return "Portal";
          case xo:
            return e.displayName || "Context";
          case Bv:
            return (e._context.displayName || "Context") + ".Consumer";
          case ib:
            var t = e.render;
            e = e.displayName;
            if (!e) {
              e = t.displayName || t.name || "";
              e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef";
            }
            return e;
          case rb:
            t = e.displayName || null;
            if (t !== null) {
              return t;
            } else {
              return xe(e.type) || "Memo";
            }
          case Oa:
            t = e._payload;
            e = e._init;
            try {
              return xe(e(t));
            } catch {
            }
        }
      }
      return null;
    }
    function Be(e) {
      if (typeof e.tag == "number") {
        return Se(e);
      } else if (typeof e.name == "string") {
        return e.name;
      } else {
        return null;
      }
    }
    function Se(e) {
      var t = e.type;
      switch (e.tag) {
        case 31:
          return "Activity";
        case 24:
          return "Cache";
        case 9:
          return (t._context.displayName || "Context") + ".Consumer";
        case 10:
          return t.displayName || "Context";
        case 18:
          return "DehydratedFragment";
        case 11:
          e = t.render;
          e = e.displayName || e.name || "";
          return t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
          return "Fragment";
        case 26:
        case 27:
        case 5:
          return t;
        case 4:
          return "Portal";
        case 3:
          return "Root";
        case 6:
          return "Text";
        case 16:
          return xe(t);
        case 8:
          if (t === nb) {
            return "StrictMode";
          } else {
            return "Mode";
          }
        case 22:
          if (e.return !== null) {
            return Se(e.return);
          }
          break;
        case 12:
          return "Profiler";
        case 21:
          return "Scope";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 25:
          return "TracingMarker";
        case 30:
          return "ViewTransition";
        case 1:
        case 0:
        case 14:
        case 15:
          if (typeof t == "function") {
            return t.displayName || t.name || null;
          }
          if (typeof t == "string") {
            return t;
          }
          break;
        case 29:
          t = e._debugInfo;
          if (t != null) {
            for (var n = t.length - 1; n >= 0; n--) {
              if (typeof t[n].name == "string") {
                return t[n].name;
              }
            }
          }
          if (e.return !== null) {
            return Se(e.return);
          }
      }
      return null;
    }
    function T(e) {
      return {
        current: e
      };
    }
    function P(e, t) {
      if (Zl < 0) {
        console.error("Unexpected pop.");
      } else {
        if (t !== Gv[Zl]) {
          console.error("Unexpected Fiber popped.");
        }
        e.current = Hv[Zl];
        Hv[Zl] = null;
        Gv[Zl] = null;
        Zl--;
      }
    }
    function q(e, t, n) {
      Zl++;
      Hv[Zl] = e.current;
      Gv[Zl] = n;
      e.current = t;
    }
    function re(e) {
      if (e === null) {
        console.error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue.");
      }
      return e;
    }
    function pe(e, t) {
      q(Ju, t, e);
      q($m, e, e);
      q(Xu, null, e);
      var n = t.nodeType;
      switch (n) {
        case 9:
        case 11:
          n = n === 9 ? "#document" : "#fragment";
          t = (t = t.documentElement) && (t = t.namespaceURI) ? h2(t) : uu;
          break;
        default:
          n = t.tagName;
          if (t = t.namespaceURI) {
            t = h2(t);
            t = f2(t, n);
          } else {
            switch (n) {
              case "svg":
                t = Af;
                break;
              case "math":
                t = l1;
                break;
              default:
                t = uu;
            }
          }
      }
      n = n.toLowerCase();
      n = Su(null, n);
      n = {
        context: t,
        ancestorInfo: n
      };
      P(Xu, e);
      q(Xu, n, e);
    }
    function De(e) {
      P(Xu, e);
      P($m, e);
      P(Ju, e);
    }
    function ke() {
      return re(Xu.current);
    }
    function Ce(e) {
      var t = e.memoizedState;
      if (t !== null) {
        zf._currentValue = t.memoizedState;
        q(ab, e, e);
      }
      t = re(Xu.current);
      var n = e.type;
      var s = f2(t.context, n);
      n = Su(t.ancestorInfo, n);
      s = {
        context: s,
        ancestorInfo: n
      };
      if (t !== s) {
        q($m, e, e);
        q(Xu, s, e);
      }
    }
    function Oe(e) {
      if ($m.current === e) {
        P(Xu, e);
        P($m, e);
      }
      if (ab.current === e) {
        P(ab, e);
        zf._currentValue = jd;
      }
    }
    function $e() {
    }
    function st() {
      if (Xm === 0) {
        ik = console.log;
        rk = console.info;
        ak = console.warn;
        sk = console.error;
        ok = console.group;
        lk = console.groupCollapsed;
        uk = console.groupEnd;
        var e = {
          configurable: true,
          enumerable: true,
          value: $e,
          writable: true
        };
        Object.defineProperties(console, {
          info: e,
          log: e,
          warn: e,
          error: e,
          group: e,
          groupCollapsed: e,
          groupEnd: e
        });
      }
      Xm++;
    }
    function ot() {
      Xm--;
      if (Xm === 0) {
        var e = {
          configurable: true,
          enumerable: true,
          writable: true
        };
        Object.defineProperties(console, {
          log: nn({}, e, {
            value: ik
          }),
          info: nn({}, e, {
            value: rk
          }),
          warn: nn({}, e, {
            value: ak
          }),
          error: nn({}, e, {
            value: sk
          }),
          group: nn({}, e, {
            value: ok
          }),
          groupCollapsed: nn({}, e, {
            value: lk
          }),
          groupEnd: nn({}, e, {
            value: uk
          })
        });
      }
      if (Xm < 0) {
        console.error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    function wt(e) {
      var t = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      e = e.stack;
      Error.prepareStackTrace = t;
      if (e.startsWith(`Error: react-stack-top-frame
`)) {
        e = e.slice(29);
      }
      t = e.indexOf(`
`);
      if (t !== -1) {
        e = e.slice(t + 1);
      }
      t = e.indexOf("react_stack_bottom_frame");
      if (t !== -1) {
        t = e.lastIndexOf(`
`, t);
      }
      if (t !== -1) {
        e = e.slice(0, t);
      } else {
        return "";
      }
      return e;
    }
    function J(e) {
      if (Uv === void 0) {
        try {
          throw Error();
        } catch (n) {
          var t = n.stack.trim().match(/\n( *(at )?)/);
          Uv = t && t[1] || "";
          ck = n.stack.indexOf(`
    at`) > -1 ? " (<anonymous>)" : n.stack.indexOf("@") > -1 ? "@unknown:0:0" : "";
        }
      }
      return `
${Uv}${e}${ck}`;
    }
    function rt(e, t) {
      if (!e || Wv) {
        return "";
      }
      var n = qv.get(e);
      if (n !== void 0) {
        return n;
      }
      Wv = true;
      n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var s = null;
      s = Pe.H;
      Pe.H = null;
      st();
      try {
        var u = {
          DetermineComponentFrameRoot: function() {
            try {
              if (t) {
                let he2 = function() {
                  throw Error();
                };
                Object.defineProperty(he2.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                });
                if (typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(he2, []);
                  } catch (lt) {
                    var Ae = lt;
                  }
                  Reflect.construct(e, [], he2);
                } else {
                  try {
                    he2.call();
                  } catch (lt) {
                    Ae = lt;
                  }
                  he2 = false;
                  try {
                    var Ke = Object.getOwnPropertyDescriptor(e.prototype, "props");
                    Object.defineProperty(e.prototype, "props", {
                      configurable: true,
                      set: function() {
                        throw Error();
                      }
                    });
                    he2 = true;
                    new e();
                  } finally {
                    if (he2) {
                      if (Ke !== void 0) {
                        Object.defineProperty(e.prototype, "props", Ke);
                      } else {
                        delete e.prototype.props;
                      }
                    }
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (lt) {
                  Ae = lt;
                }
                if ((he = e()) && typeof he.catch == "function") {
                  he.catch(function() {
                  });
                }
              }
            } catch (lt) {
              if (lt && Ae && typeof lt.stack == "string") {
                return [lt.stack, Ae.stack];
              }
            }
            return [null, null];
          }
        };
        u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var d = Object.getOwnPropertyDescriptor(u.DetermineComponentFrameRoot, "name");
        if (d && d.configurable) {
          Object.defineProperty(u.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot"
          });
        }
        var w = u.DetermineComponentFrameRoot();
        var N = w[0];
        var L = w[1];
        if (N && L) {
          var V = N.split(`
`);
          var ae = L.split(`
`);
          for (w = d = 0; d < V.length && !V[d].includes("DetermineComponentFrameRoot"); ) {
            d++;
          }
          while (w < ae.length && !ae[w].includes("DetermineComponentFrameRoot")) {
            w++;
          }
          if (d === V.length || w === ae.length) {
            d = V.length - 1;
            w = ae.length - 1;
            while (d >= 1 && w >= 0 && V[d] !== ae[w]) {
              w--;
            }
          }
          for (; d >= 1 && w >= 0; d--, w--) {
            if (V[d] !== ae[w]) {
              if (d !== 1 || w !== 1) {
                do {
                  d--;
                  w--;
                  if (w < 0 || V[d] !== ae[w]) {
                    var fe = `
${V[d].replace(" at new ", " at ")}`;
                    if (e.displayName && fe.includes("<anonymous>")) {
                      fe = fe.replace("<anonymous>", e.displayName);
                    }
                    if (typeof e == "function") {
                      qv.set(e, fe);
                    }
                    return fe;
                  }
                } while (d >= 1 && w >= 0);
              }
              break;
            }
          }
        }
      } finally {
        Wv = false;
        Pe.H = s;
        ot();
        Error.prepareStackTrace = n;
      }
      V = (V = e ? e.displayName || e.name : "") ? J(V) : "";
      if (typeof e == "function") {
        qv.set(e, V);
      }
      return V;
    }
    function Zt(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return J(e.type);
        case 16:
          return J("Lazy");
        case 13:
          if (e.child !== t && t !== null) {
            return J("Suspense Fallback");
          } else {
            return J("Suspense");
          }
        case 19:
          return J("SuspenseList");
        case 0:
        case 15:
          return rt(e.type, false);
        case 11:
          return rt(e.type.render, false);
        case 1:
          return rt(e.type, true);
        case 31:
          return J("Activity");
        case 30:
          return J("ViewTransition");
        default:
          return "";
      }
    }
    function Tt(e) {
      try {
        var t = "";
        var n = null;
        do {
          t += Zt(e, n);
          var s = e._debugInfo;
          if (s) {
            for (var u = s.length - 1; u >= 0; u--) {
              var d = s[u];
              if (typeof d.name == "string") {
                var w = t;
                e: {
                  var N = d.name;
                  var L = d.env;
                  var V = d.debugLocation;
                  if (V != null) {
                    var ae = wt(V);
                    var fe = ae.lastIndexOf(`
`);
                    var he2 = fe === -1 ? ae : ae.slice(fe + 1);
                    if (he2.indexOf(N) !== -1) {
                      var Ae = `
${he2}`;
                      break e;
                    }
                  }
                  Ae = J(N + (L ? " [" + L + "]" : ""));
                }
                t = w + Ae;
              }
            }
          }
          n = e;
          e = e.return;
        } while (e);
        return t;
      } catch (Ke) {
        return `
Error generating stack: ${Ke.message}
${Ke.stack}`;
      }
    }
    function Ye(e) {
      if (e = e ? e.displayName || e.name : "") {
        return J(e);
      } else {
        return "";
      }
    }
    function ht() {
      if (us === null) {
        return null;
      }
      var e = us._debugOwner;
      if (e != null) {
        return Be(e);
      } else {
        return null;
      }
    }
    function ft() {
      if (us === null) {
        return "";
      }
      var e = us;
      try {
        var t = "";
        if (e.tag === 6) {
          e = e.return;
        }
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            t += J(e.type);
            break;
          case 13:
            t += J("Suspense");
            break;
          case 19:
            t += J("SuspenseList");
            break;
          case 31:
            t += J("Activity");
            break;
          case 30:
            t += J("ViewTransition");
            break;
          case 0:
          case 15:
          case 1:
            if (!e._debugOwner && t === "") {
              t += Ye(e.type);
            }
            break;
          case 11:
            if (!e._debugOwner && t === "") {
              t += Ye(e.type.render);
            }
        }
        while (e) {
          if (typeof e.tag == "number") {
            var n = e;
            e = n._debugOwner;
            var s = n._debugStack;
            if (e && s) {
              var u = wt(s);
              if (u !== "") {
                t += `
${u}`;
              }
            }
          } else if (e.debugStack != null) {
            var d = e.debugStack;
            if ((e = e.owner) && d) {
              t += `
${wt(d)}`;
            }
          } else {
            break;
          }
        }
        var w = t;
      } catch (N) {
        w = `
Error generating stack: ${N.message}
${N.stack}`;
      }
      return w;
    }
    function Ge(e, t, n, s, u, d, w) {
      var N = us;
      Je(e);
      try {
        if (e !== null && e._debugTask) {
          return e._debugTask.run(t.bind(null, n, s, u, d, w));
        } else {
          return t(n, s, u, d, w);
        }
      } finally {
        Je(N);
      }
      throw Error("runWithFiberInDEV should never be called in production. This is a bug in React.");
    }
    function Je(e) {
      Pe.getCurrentStack = e === null ? null : ft;
      rl = false;
      us = e;
    }
    function un(e) {
      return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
    }
    function $t(e) {
      try {
        _t(e);
        return false;
      } catch {
        return true;
      }
    }
    function _t(e) {
      return "" + e;
    }
    function gt(e, t) {
      if ($t(e)) {
        console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.", t, un(e));
        return _t(e);
      }
    }
    function en(e, t) {
      if ($t(e)) {
        console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.", t, un(e));
        return _t(e);
      }
    }
    function bt(e) {
      if ($t(e)) {
        console.error("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.", un(e));
        return _t(e);
      }
    }
    function qt(e) {
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined") {
        return false;
      }
      var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (t.isDisabled) {
        return true;
      }
      if (!t.supportsFiber) {
        console.error("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools");
        return true;
      }
      try {
        qh = t.inject(e);
        ra = t;
      } catch (n) {
        console.error("React instrumentation encountered an error: %o.", n);
      }
      return !!t.checkDCE;
    }
    function tt(e) {
      if (typeof M6 == "function") {
        B6(e);
      }
      if (ra && typeof ra.setStrictMode == "function") {
        try {
          ra.setStrictMode(qh, e);
        } catch (t) {
          if (!al) {
            al = true;
            console.error("React instrumentation encountered an error: %o", t);
          }
        }
      }
    }
    function ti(e) {
      e >>>= 0;
      if (e === 0) {
        return 32;
      } else {
        return 31 - (P6(e) / O6 | 0) | 0;
      }
    }
    function Xt(e) {
      var t = e & 42;
      if (t !== 0) {
        return t;
      }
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
          console.error("Should have found matching lanes. This is a bug in React.");
          return e;
      }
    }
    function Gt(e, t, n) {
      var s = e.pendingLanes;
      if (s === 0) {
        return 0;
      }
      var u = 0;
      var d = e.suspendedLanes;
      var w = e.pingedLanes;
      e = e.warmLanes;
      var N = s & 134217727;
      if (N !== 0) {
        s = N & ~d;
        if (s !== 0) {
          u = Xt(s);
        } else {
          w &= N;
          if (w !== 0) {
            u = Xt(w);
          } else if (!n) {
            n = N & ~e;
            if (n !== 0) {
              u = Xt(n);
            }
          }
        }
      } else {
        N = s & ~d;
        if (N !== 0) {
          u = Xt(N);
        } else if (w !== 0) {
          u = Xt(w);
        } else if (!n) {
          n = s & ~e;
          if (n !== 0) {
            u = Xt(n);
          }
        }
      }
      if (u === 0) {
        return 0;
      } else if (t !== 0 && t !== u && (t & d) === 0 && (d = u & -u, n = t & -t, d >= n || d === 32 && (n & 4194048) !== 0)) {
        return t;
      } else {
        return u;
      }
    }
    function Mt(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function Dn(e, t) {
      if ((t & 8) !== 0) {
        t |= t & 32;
      }
      var n = e.entangledLanes;
      if (n !== 0) {
        e = e.entanglements;
        n &= t;
        while (n > 0) {
          var s = 31 - ya(n);
          var u = 1 << s;
          t |= e[s];
          n &= ~u;
        }
      }
      return t;
    }
    function Et(e, t) {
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
          console.error("Should have found matching lanes. This is a bug in React.");
          return -1;
      }
    }
    function Nn() {
      var e = lb;
      lb <<= 1;
      if ((lb & 62914560) === 0) {
        lb = 4194304;
      }
      return e;
    }
    function zt(e) {
      var t = [];
      for (var n = 0; n < 31; n++) {
        t.push(e);
      }
      return t;
    }
    function Ct(e, t) {
      e.pendingLanes |= t;
      if (t !== 268435456) {
        e.suspendedLanes = 0;
        e.pingedLanes = 0;
        e.warmLanes = 0;
      }
    }
    function O(e, t, n, s, u, d) {
      var w = e.pendingLanes;
      e.pendingLanes = n;
      e.suspendedLanes = 0;
      e.pingedLanes = 0;
      e.warmLanes = 0;
      e.expiredLanes &= n;
      e.entangledLanes &= n;
      e.errorRecoveryDisabledLanes &= n;
      e.shellSuspendCounter = 0;
      var N = e.entanglements;
      var L = e.expirationTimes;
      var V = e.hiddenUpdates;
      for (n = w & ~n; n > 0; ) {
        var ae = 31 - ya(n);
        var fe = 1 << ae;
        N[ae] = 0;
        L[ae] = -1;
        var he2 = V[ae];
        if (he2 !== null) {
          V[ae] = null;
          ae = 0;
          for (; ae < he2.length; ae++) {
            var Ae = he2[ae];
            if (Ae !== null) {
              Ae.lane &= -536870913;
            }
          }
        }
        n &= ~fe;
      }
      if (s !== 0) {
        Ne(e, s, 0);
      }
      if (d !== 0 && u === 0 && e.tag !== 0) {
        e.suspendedLanes |= d & ~(w & ~t);
      }
    }
    function Ne(e, t, n) {
      e.pendingLanes |= t;
      e.suspendedLanes &= ~t;
      var s = 31 - ya(t);
      e.entangledLanes |= t;
      e.entanglements[s] = e.entanglements[s] | 1073741824 | n & 261930;
    }
    function Me(e, t) {
      var n = e.entangledLanes |= t;
      for (e = e.entanglements; n; ) {
        var s = 31 - ya(n);
        var u = 1 << s;
        if (u & t | e[s] & t) {
          e[s] |= t;
        }
        n &= ~u;
      }
    }
    function Ue(e, t) {
      var n = t & -t;
      n = (n & 42) !== 0 ? 1 : it(n);
      if ((n & (e.suspendedLanes | t)) !== 0) {
        return 0;
      } else {
        return n;
      }
    }
    function it(e) {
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
    function Bt(e, t, n) {
      if (sl) {
        for (e = e.pendingUpdatersLaneMap; n > 0; ) {
          var s = 31 - ya(n);
          var u = 1 << s;
          e[s].add(t);
          n &= ~u;
        }
      }
    }
    function ct(e, t) {
      if (sl) {
        var n = e.pendingUpdatersLaneMap;
        var s = e.memoizedUpdaters;
        for (; t > 0; ) {
          var u = 31 - ya(t);
          e = 1 << u;
          u = n[u];
          if (u.size > 0) {
            u.forEach(function(d) {
              var w = d.alternate;
              if (w === null || !s.has(w)) {
                s.add(d);
              }
            });
            u.clear();
          }
          t &= ~e;
        }
      }
    }
    function Rt(e) {
      e &= -e;
      if (Fa < e) {
        if (ol < e) {
          if ((e & 134217727) !== 0) {
            return Yl;
          } else {
            return ub;
          }
        } else {
          return ol;
        }
      } else {
        return Fa;
      }
    }
    function et() {
      var e = Ln.p;
      if (e !== 0) {
        return e;
      } else {
        e = window.event;
        if (e === void 0) {
          return Yl;
        } else {
          return Y22(e.type);
        }
      }
    }
    function Vi(e, t) {
      var n = Ln.p;
      try {
        Ln.p = e;
        return t();
      } finally {
        Ln.p = n;
      }
    }
    function ji(e) {
      delete e[Wr];
      delete e[xa];
      delete e[F6];
      delete e[I6];
    }
    function zi(e) {
      var t;
      if (t = e[Wr]) {
        return t;
      }
      for (var n = e.parentNode; n; ) {
        if (t = n[Qu] || n[Wr]) {
          n = t.alternate;
          if (t.child !== null || n !== null && n.child !== null) {
            for (e = L2(e); e !== null; ) {
              if (n = e[Wr]) {
                return n;
              }
              e = L2(e);
            }
          }
          return t;
        }
        e = n;
        n = e.parentNode;
      }
      return null;
    }
    function oi(e) {
      if (e = e[Wr] || e[Qu]) {
        var t = e.tag;
        if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) {
          return e;
        }
      }
      return null;
    }
    function Hn(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) {
        return e.stateNode;
      }
      throw Error("getNodeFromInstance: Invalid argument.");
    }
    function li(e) {
      var t = e[hk];
      t ||= e[hk] = {
        hoistableStyles: /* @__PURE__ */ new Map(),
        hoistableScripts: /* @__PURE__ */ new Map()
      };
      return t;
    }
    function vn(e) {
      e[Jm] = true;
    }
    function Bo(e) {
      e[cb] = void 0;
    }
    function Xr(e, t) {
      pr(e, t);
      pr(e + "Capture", t);
    }
    function pr(e, t) {
      if (dd[e]) {
        console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e);
      }
      dd[e] = t;
      var n = e.toLowerCase();
      Xv[n] = e;
      if (e === "onDoubleClick") {
        Xv.ondblclick = e;
      }
      e = 0;
      for (; e < t.length; e++) {
        fk.add(t[e]);
      }
    }
    function _r(e, t) {
      if (!H6[t.type] && !t.onChange && !t.onInput && !t.readOnly && !t.disabled && t.value != null) {
        console.error(e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`.");
      }
      if (!t.onChange && !t.readOnly && !t.disabled && t.checked != null) {
        console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
      }
    }
    function ha(e) {
      if (Ms.call(pk, e)) {
        return true;
      } else if (Ms.call(mk, e)) {
        return false;
      } else if (G6.test(e)) {
        return pk[e] = true;
      } else {
        mk[e] = true;
        console.error("Invalid attribute name: `%s`", e);
        return false;
      }
    }
    function Ta() {
      var e = zn;
      zn = false;
      return e;
    }
    function fa(e, t, n) {
      if (ha(t)) {
        if (!e.hasAttribute(t)) {
          switch (typeof n) {
            case "symbol":
            case "object":
              return n;
            case "function":
              return n;
            case "boolean":
              if (n === false) {
                return n;
              }
          }
          if (n === void 0) {
            return void 0;
          } else {
            return null;
          }
        }
        e = t.toLowerCase() === "nonce" ? e.nonce : e.getAttribute(t);
        if (e === "" && n === true) {
          return true;
        } else {
          gt(n, t);
          if (e === "" + n) {
            return n;
          } else {
            return e;
          }
        }
      }
    }
    function ys(e, t, n) {
      if (ha(t)) {
        if (n === null) {
          e.removeAttribute(t);
        } else {
          switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
              e.removeAttribute(t);
              return;
            case "boolean":
              var s = t.toLowerCase().slice(0, 5);
              if (s !== "data-" && s !== "aria-") {
                e.removeAttribute(t);
                return;
              }
          }
          gt(n, t);
          e.setAttribute(t, n);
        }
      }
    }
    function ma(e, t, n) {
      if (n === null) {
        e.removeAttribute(t);
      } else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        gt(n, t);
        e.setAttribute(t, n);
      }
    }
    function Vr(e, t, n, s) {
      if (s === null) {
        e.removeAttribute(n);
      } else {
        switch (typeof s) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(n);
            return;
        }
        gt(s, n);
        e.setAttributeNS(t, n, s);
      }
    }
    function Ki(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          bt(e);
          return e;
        default:
          return "";
      }
    }
    function Rl(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function bu(e, t, n) {
      var s = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (!e.hasOwnProperty(t) && typeof s !== "undefined" && typeof s.get == "function" && typeof s.set == "function") {
        var u = s.get;
        var d = s.set;
        Object.defineProperty(e, t, {
          configurable: true,
          get: function() {
            return u.call(this);
          },
          set: function(w) {
            bt(w);
            n = "" + w;
            d.call(this, w);
          }
        });
        Object.defineProperty(e, t, {
          enumerable: s.enumerable
        });
        return {
          getValue: function() {
            return n;
          },
          setValue: function(w) {
            bt(w);
            n = "" + w;
          },
          stopTracking: function() {
            e._valueTracker = null;
            delete e[t];
          }
        };
      }
    }
    function Vc(e) {
      if (!e._valueTracker) {
        var t = Rl(e) ? "checked" : "value";
        e._valueTracker = bu(e, t, "" + e[t]);
      }
    }
    function vu(e) {
      if (!e) {
        return false;
      }
      var t = e._valueTracker;
      if (!t) {
        return true;
      }
      var n = t.getValue();
      var s = "";
      if (e) {
        s = Rl(e) ? e.checked ? "true" : "false" : e.value;
      }
      e = s;
      if (e !== n) {
        t.setValue(e);
        return true;
      } else {
        return false;
      }
    }
    function jr(e) {
      return e.replace(U6, function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function jc(e, t) {
      if (t.checked !== void 0 && t.defaultChecked !== void 0 && !bk) {
        console.error("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", ht() || "A component", t.type);
        bk = true;
      }
      if (t.value !== void 0 && t.defaultValue !== void 0 && !gk) {
        console.error("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", ht() || "A component", t.type);
        gk = true;
      }
    }
    function Jr(e, t, n, s, u, d, w, N) {
      e.name = "";
      if (w != null && typeof w != "function" && typeof w != "symbol" && typeof w != "boolean") {
        gt(w, "type");
        e.type = w;
      } else {
        e.removeAttribute("type");
      }
      if (t != null) {
        if (w === "number") {
          if (t === 0 && e.value === "" || e.value != t) {
            e.value = "" + Ki(t);
          }
        } else if (e.value !== "" + Ki(t)) {
          e.value = "" + Ki(t);
        }
      } else if (w === "submit" || w === "reset") {
        e.removeAttribute("value");
      }
      if (t != null) {
        if (w === "number" && e.value == t) {
          xu(e, Ki(e.value));
        } else {
          xu(e, Ki(t));
        }
      } else if (n != null) {
        xu(e, Ki(n));
      } else if (s != null) {
        e.removeAttribute("value");
      }
      if (u == null && d != null) {
        e.defaultChecked = !!d;
      }
      if (u != null) {
        e.checked = u && typeof u != "function" && typeof u != "symbol";
      }
      if (N != null && typeof N != "function" && typeof N != "symbol" && typeof N != "boolean") {
        gt(N, "name");
        e.name = "" + Ki(N);
      } else {
        e.removeAttribute("name");
      }
    }
    function yu(e, t, n, s, u, d, w, N) {
      if (d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean") {
        gt(d, "type");
        e.type = d;
      }
      if (t != null || n != null) {
        if ((d === "submit" || d === "reset") && t == null) {
          Vc(e);
          return;
        }
        n = n != null ? "" + Ki(n) : "";
        t = t != null ? "" + Ki(t) : n;
        if (!N && t !== e.value) {
          e.value = t;
        }
        e.defaultValue = t;
      }
      s = s ?? u;
      s = typeof s != "function" && typeof s != "symbol" && !!s;
      e.checked = N ? e.checked : !!s;
      e.defaultChecked = !!s;
      if (w != null && typeof w != "function" && typeof w != "symbol" && typeof w != "boolean") {
        gt(w, "name");
        e.name = w;
      }
      Vc(e);
    }
    function xu(e, t) {
      if (e.defaultValue !== "" + t) {
        e.defaultValue = "" + t;
      }
    }
    function wu(e, t) {
      if (t.value == null) {
        if (typeof t.children == "object" && t.children !== null) {
          Vv.Children.forEach(t.children, function(n) {
            if (n != null && typeof n != "string" && typeof n != "number" && typeof n != "bigint" && !yk) {
              yk = true;
              console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>.");
            }
          });
        } else if (t.dangerouslySetInnerHTML != null && !xk) {
          xk = true;
          console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected.");
        }
      }
      if (t.selected != null && !vk) {
        console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>.");
        vk = true;
      }
    }
    function Mc() {
      var e = ht();
      if (e) {
        return `

Check the render method of \`${e}\`.`;
      } else {
        return "";
      }
    }
    function $s(e, t, n, s) {
      e = e.options;
      if (t) {
        t = {};
        for (var u = 0; u < n.length; u++) {
          t["$" + n[u]] = true;
        }
        for (n = 0; n < e.length; n++) {
          u = t.hasOwnProperty("$" + e[n].value);
          if (e[n].selected !== u) {
            e[n].selected = u;
          }
          if (u && s) {
            e[n].defaultSelected = true;
          }
        }
      } else {
        n = "" + Ki(n);
        t = null;
        u = 0;
        for (; u < e.length; u++) {
          if (e[u].value === n) {
            e[u].selected = true;
            if (s) {
              e[u].defaultSelected = true;
            }
            return;
          }
          if (t === null && !e[u].disabled) {
            t = e[u];
          }
        }
        if (t !== null) {
          t.selected = true;
        }
      }
    }
    function Bc(e, t) {
      for (e = 0; e < Nk.length; e++) {
        var n = Nk[e];
        if (t[n] != null) {
          var s = dr(t[n]);
          if (t.multiple && !s) {
            console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", n, Mc());
          } else if (!t.multiple && s) {
            console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", n, Mc());
          }
        }
      }
      if (t.value !== void 0 && t.defaultValue !== void 0 && !wk) {
        console.error("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components");
        wk = true;
      }
    }
    function Xa(e, t) {
      if (t.value !== void 0 && t.defaultValue !== void 0 && !kk) {
        console.error("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components", ht() || "A component");
        kk = true;
      }
      if (t.children != null && t.value == null) {
        console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
      }
    }
    function Ll(e, t, n) {
      if (t != null && (t = "" + Ki(t), t !== e.value && (e.value = t), n == null)) {
        if (e.defaultValue !== t) {
          e.defaultValue = t;
        }
        return;
      }
      e.defaultValue = n != null ? "" + Ki(n) : "";
    }
    function Xd(e, t, n, s) {
      if (t == null) {
        if (s != null) {
          if (n != null) {
            throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
          }
          if (dr(s)) {
            if (s.length > 1) {
              throw Error("<textarea> can only have at most one child.");
            }
            s = s[0];
          }
          n = s;
        }
        if (n == null) {
          n = "";
        }
        t = n;
      }
      n = Ki(t);
      e.defaultValue = n;
      s = e.textContent;
      if (s === n && s !== "" && s !== null) {
        e.value = s;
      }
      Vc(e);
    }
    function wi(e, t) {
      if (e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && e.distanceFromLeaf > 3 && e.distanceFromLeaf > 15 - t) {
        return wi(e.children[0], t);
      } else {
        return e;
      }
    }
    function gr(e) {
      return "  " + "  ".repeat(e);
    }
    function Mr(e) {
      return "+ " + "  ".repeat(e);
    }
    function za(e) {
      return "- " + "  ".repeat(e);
    }
    function Nu(e) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return e.type;
        case 16:
          return "Lazy";
        case 31:
          return "Activity";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 0:
        case 15:
          e = e.type;
          return e.displayName || e.name || null;
        case 11:
          e = e.type.render;
          return e.displayName || e.name || null;
        case 1:
          e = e.type;
          return e.displayName || e.name || null;
        default:
          return null;
      }
    }
    function ir(e, t) {
      if (Sk.test(e)) {
        e = JSON.stringify(e);
        if (e.length > t - 2) {
          if (t < 8) {
            return '{"..."}';
          } else {
            return "{" + e.slice(0, t - 7) + '..."}';
          }
        } else {
          return "{" + e + "}";
        }
      } else if (e.length > t) {
        if (t < 5) {
          return '{"..."}';
        } else {
          return e.slice(0, t - 3) + "...";
        }
      } else {
        return e;
      }
    }
    function Xs(e, t, n) {
      var s = 120 - n * 2;
      if (t === null) {
        return `${Mr(n) + ir(e, s)}
`;
      }
      if (typeof t == "string") {
        for (var u = 0; u < t.length && u < e.length && t.charCodeAt(u) === e.charCodeAt(u); u++) ;
        if (u > s - 8 && u > 10) {
          e = "..." + e.slice(u - 8);
          t = "..." + t.slice(u - 8);
        }
        return `${Mr(n) + ir(e, s)}
${za(n)}${ir(t, s)}
`;
      }
      return `${gr(n) + ir(e, s)}
`;
    }
    function Ja(e) {
      return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(t, n) {
        return n;
      });
    }
    function Ni(e, t) {
      switch (typeof e) {
        case "string":
          e = JSON.stringify(e);
          if (e.length > t) {
            if (t < 5) {
              return '"..."';
            } else {
              return e.slice(0, t - 4) + '..."';
            }
          } else {
            return e;
          }
        case "object":
          if (e === null) {
            return "null";
          }
          if (dr(e)) {
            return "[...]";
          }
          if (e.$$typeof === il) {
            if (t = xe(e.type)) {
              return "<" + t + ">";
            } else {
              return "<...>";
            }
          }
          var n = Ja(e);
          if (n === "Object") {
            n = "";
            t -= 2;
            for (var s in e) {
              if (e.hasOwnProperty(s)) {
                var u = JSON.stringify(s);
                if (u !== '"' + s + '"') {
                  s = u;
                }
                t -= s.length - 2;
                u = Ni(e[s], t < 15 ? t : 15);
                t -= u.length;
                if (t < 0) {
                  n += n === "" ? "..." : ", ...";
                  break;
                }
                n += (n === "" ? "" : ",") + s + ":" + u;
              }
            }
            return "{" + n + "}";
          }
          return n;
        case "function":
          if (t = e.displayName || e.name) {
            return "function " + t;
          } else {
            return "function";
          }
        default:
          return String(e);
      }
    }
    function Js(e, t) {
      if (typeof e != "string" || Sk.test(e)) {
        return "{" + Ni(e, t - 2) + "}";
      } else if (e.length > t - 2) {
        if (t < 5) {
          return '"..."';
        } else {
          return '"' + e.slice(0, t - 5) + '..."';
        }
      } else {
        return '"' + e + '"';
      }
    }
    function Pc(e, t, n) {
      var s = 120 - n.length - e.length;
      var u = [];
      var d;
      for (d in t) {
        if (t.hasOwnProperty(d) && d !== "children") {
          var w = Js(t[d], 120 - n.length - d.length - 1);
          s -= d.length + w.length + 2;
          u.push(d + "=" + w);
        }
      }
      if (u.length === 0) {
        return `${n + "<" + e}>
`;
      } else if (s > 0) {
        return `${n + "<" + e + " " + u.join(" ")}>
`;
      } else {
        return `${n + "<" + e}
${n}  ${u.join(`
${n}  `)}
${n}>
`;
      }
    }
    function am(e, t, n) {
      var s = "";
      var u = nn({}, t);
      var d;
      for (d in e) {
        if (e.hasOwnProperty(d)) {
          delete u[d];
          var w = 120 - n * 2 - d.length - 2;
          var N = Ni(e[d], w);
          if (t.hasOwnProperty(d)) {
            w = Ni(t[d], w);
            s += `${Mr(n) + d + ": " + N}
`;
            s += `${za(n) + d + ": " + w}
`;
          } else {
            s += `${Mr(n) + d + ": " + N}
`;
          }
        }
      }
      for (var L in u) {
        if (u.hasOwnProperty(L)) {
          e = Ni(u[L], 120 - n * 2 - L.length - 2);
          s += `${za(n) + L + ": " + e}
`;
        }
      }
      return s;
    }
    function sm(e, t, n, s) {
      var u = "";
      var d = /* @__PURE__ */ new Map();
      for (V in n) {
        if (n.hasOwnProperty(V)) {
          d.set(V.toLowerCase(), V);
        }
      }
      if (d.size === 1 && d.has("children")) {
        u += Pc(e, t, gr(s));
      } else {
        for (var w in t) {
          if (t.hasOwnProperty(w) && w !== "children") {
            var N = 120 - (s + 1) * 2 - w.length - 1;
            var L = d.get(w.toLowerCase());
            if (L !== void 0) {
              d.delete(w.toLowerCase());
              var V = t[w];
              L = n[L];
              var ae = Js(V, N);
              N = Js(L, N);
              if (typeof V == "object" && V !== null && typeof L == "object" && L !== null && Ja(V) === "Object" && Ja(L) === "Object" && (Object.keys(V).length > 2 || Object.keys(L).length > 2 || ae.indexOf("...") > -1 || N.indexOf("...") > -1)) {
                u += `${gr(s + 1) + w}={{
${am(V, L, s + 2)}${gr(s + 1)}}}
`;
              } else {
                u += `${Mr(s + 1) + w + "=" + ae}
`;
                u += `${za(s + 1) + w + "=" + N}
`;
              }
            } else {
              u += `${gr(s + 1) + w + "=" + Js(t[w], N)}
`;
            }
          }
        }
        d.forEach(function(fe) {
          if (fe !== "children") {
            var he2 = 120 - (s + 1) * 2 - fe.length - 1;
            u += `${za(s + 1) + fe + "=" + Js(n[fe], he2)}
`;
          }
        });
        u = u === "" ? `${gr(s) + "<" + e}>
` : `${gr(s) + "<" + e}
${u}${gr(s)}>
`;
      }
      e = n.children;
      t = t.children;
      if (typeof e == "string" || typeof e == "number" || typeof e == "bigint") {
        d = "";
        if (typeof t == "string" || typeof t == "number" || typeof t == "bigint") {
          d = "" + t;
        }
        u += Xs(d, "" + e, s + 1);
      } else if (typeof t == "string" || typeof t == "number" || typeof t == "bigint") {
        u = e == null ? u + Xs("" + t, null, s + 1) : u + Xs("" + t, void 0, s + 1);
      }
      return u;
    }
    function Qa(e, t) {
      var n = Nu(e);
      if (n === null) {
        n = "";
        e = e.child;
        while (e) {
          n += Qa(e, t);
          e = e.sibling;
        }
        return n;
      }
      return `${gr(t) + "<" + n}>
`;
    }
    function ku(e, t) {
      var n = wi(e, t);
      if (n !== e && (e.children.length !== 1 || e.children[0] !== n)) {
        return `${gr(t)}...
${ku(n, t + 1)}`;
      }
      n = "";
      var s = e.fiber._debugInfo;
      if (s) {
        for (var u = 0; u < s.length; u++) {
          var d = s[u].name;
          if (typeof d == "string") {
            n += `${gr(t) + "<" + d}>
`;
            t++;
          }
        }
      }
      s = "";
      u = e.fiber.pendingProps;
      if (e.fiber.tag === 6) {
        s = Xs(u, e.serverProps, t);
        t++;
      } else {
        d = Nu(e.fiber);
        if (d !== null) {
          if (e.serverProps === void 0) {
            s = t;
            var w = 120 - s * 2 - d.length - 2;
            var N = "";
            for (V in u) {
              if (u.hasOwnProperty(V) && V !== "children") {
                var L = Js(u[V], 15);
                w -= V.length + L.length + 2;
                if (w < 0) {
                  N += " ...";
                  break;
                }
                N += " " + V + "=" + L;
              }
            }
            s = `${gr(s) + "<" + d + N}>
`;
            t++;
          } else if (e.serverProps === null) {
            s = Pc(d, u, Mr(t));
            t++;
          } else if (typeof e.serverProps == "string") {
            console.error("Should not have matched a non HostText fiber to a Text node. This is a bug in React.");
          } else {
            s = sm(d, u, e.serverProps, t);
            t++;
          }
        }
      }
      var V = "";
      u = e.fiber.child;
      d = 0;
      while (u && d < e.children.length) {
        w = e.children[d];
        if (w.fiber === u) {
          V += ku(w, t);
          d++;
        } else {
          V += Qa(u, t);
        }
        u = u.sibling;
      }
      if (u && e.children.length > 0) {
        V += `${gr(t)}...
`;
      }
      u = e.serverTail;
      if (e.serverProps === null) {
        t--;
      }
      e = 0;
      for (; e < u.length; e++) {
        d = u[e];
        V = typeof d == "string" ? `${V}${za(t) + ir(d, 120 - t * 2)}
` : V + Pc(d.type, d.props, za(t));
      }
      return n + s + V;
    }
    function Po(e) {
      try {
        return `

${ku(e, 0)}`;
      } catch {
        return "";
      }
    }
    function Cl(e, t, n) {
      for (var s = t, u = null, d = 0; s; ) {
        if (s === e) {
          d = 0;
        }
        u = {
          fiber: s,
          children: u !== null ? [u] : [],
          serverProps: s === t ? n : s === e ? null : void 0,
          serverTail: [],
          distanceFromLeaf: d
        };
        d++;
        s = s.return;
      }
      if (u !== null) {
        return Po(u).replaceAll(/^[+-]/gm, ">");
      } else {
        return "";
      }
    }
    function Su(e, t) {
      var n = nn({}, e || Dk);
      var s = {
        tag: t
      };
      if (Ek.indexOf(t) !== -1) {
        n.aTagInScope = null;
        n.buttonTagInScope = null;
        n.nobrTagInScope = null;
      }
      if (q6.indexOf(t) !== -1) {
        n.pTagInButtonScope = null;
      }
      if (W6.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p") {
        n.listItemTagAutoclosing = null;
        n.dlItemTagAutoclosing = null;
      }
      n.current = s;
      if (t === "form") {
        n.formTag = s;
      }
      if (t === "a") {
        n.aTagInScope = s;
      }
      if (t === "button") {
        n.buttonTagInScope = s;
      }
      if (t === "nobr") {
        n.nobrTagInScope = s;
      }
      if (t === "p") {
        n.pTagInButtonScope = s;
      }
      if (t === "li") {
        n.listItemTagAutoclosing = s;
      }
      if (t === "dd" || t === "dt") {
        n.dlItemTagAutoclosing = s;
      }
      if (t === "#document" || t === "html") {
        n.containerTagInScope = null;
      } else {
        n.containerTagInScope ||= s;
      }
      if (e !== null || t !== "#document" && t !== "html" && t !== "body") {
        if (n.implicitRootScope === true) {
          n.implicitRootScope = false;
        }
      } else {
        n.implicitRootScope = true;
      }
      return n;
    }
    function Jd(e, t, n) {
      switch (t) {
        case "tr":
          return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
        case "tbody":
        case "thead":
        case "tfoot":
          return e === "tr" || e === "style" || e === "script" || e === "template";
        case "colgroup":
          return e === "col" || e === "template";
        case "table":
          return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
        case "head":
          return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
        case "html":
          if (n) {
            break;
          }
          return e === "head" || e === "body" || e === "frameset";
        case "frameset":
          return e === "frame";
        case "#document":
          if (!n) {
            return e === "html";
          }
      }
      switch (e) {
        case "h1":
        case "h2":
        case "h3":
        case "h4":
        case "h5":
        case "h6":
          return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
        case "rp":
        case "rt":
          return K6.indexOf(t) === -1;
        case "caption":
        case "col":
        case "colgroup":
        case "input":
          return t !== "select";
        case "frameset":
        case "frame":
        case "tbody":
        case "td":
        case "tfoot":
        case "th":
        case "thead":
        case "tr":
          return t == null;
        case "head":
          return n || t === null;
        case "html":
          return n && t === "#document" || t === null;
        case "body":
          return n && (t === "#document" || t === "html") || t === null;
      }
      return true;
    }
    function om(e, t) {
      switch (e) {
        case "address":
        case "article":
        case "aside":
        case "blockquote":
        case "center":
        case "details":
        case "dialog":
        case "dir":
        case "div":
        case "dl":
        case "fieldset":
        case "figcaption":
        case "figure":
        case "footer":
        case "header":
        case "hgroup":
        case "main":
        case "menu":
        case "nav":
        case "ol":
        case "p":
        case "section":
        case "summary":
        case "ul":
        case "pre":
        case "listing":
        case "table":
        case "hr":
        case "xmp":
        case "h1":
        case "h2":
        case "h3":
        case "h4":
        case "h5":
        case "h6":
          return t.pTagInButtonScope;
        case "form":
          return t.formTag || t.pTagInButtonScope;
        case "li":
          return t.listItemTagAutoclosing;
        case "dd":
        case "dt":
          return t.dlItemTagAutoclosing;
        case "button":
          return t.buttonTagInScope;
        case "a":
          return t.aTagInScope;
        case "nobr":
          return t.nobrTagInScope;
      }
      return null;
    }
    function Qd(e, t) {
      while (e) {
        switch (e.tag) {
          case 5:
          case 26:
          case 27:
            if (e.type === t) {
              return e;
            }
        }
        e = e.return;
      }
      return null;
    }
    function xs(e, t) {
      t = t || Dk;
      var n = t.current;
      t = (n = Jd(e, n && n.tag, t.implicitRootScope) ? null : n) ? null : om(e, t);
      t = n || t;
      if (!t) {
        return true;
      }
      var s = t.tag;
      t = String(!!n) + "|" + e + "|" + s;
      if (db[t]) {
        return false;
      }
      db[t] = true;
      var u = (t = us) ? Qd(t.return, s) : null;
      var d = t !== null && u !== null ? Cl(u, t, null) : "";
      var w = "<" + e + ">";
      if (n) {
        n = "";
        if (s === "table" && e === "tr") {
          n += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser.";
        }
        console.error(`In HTML, %s cannot be a child of <%s>.%s
This will cause a hydration error.%s`, w, s, n, d);
      } else {
        console.error(`In HTML, %s cannot be a descendant of <%s>.
This will cause a hydration error.%s`, w, s, d);
      }
      if (t) {
        e = t.return;
        if (u !== null && e !== null && (u !== e || e._debugOwner !== t._debugOwner)) {
          Ge(u, function() {
            console.error(`<%s> cannot contain a nested %s.
See this log for the ancestor stack trace.`, s, w);
          });
        }
      }
      return false;
    }
    function _l(e, t, n) {
      if (n || Jd("#text", t, false)) {
        return true;
      }
      n = "#text|" + t;
      if (db[n]) {
        return false;
      }
      db[n] = true;
      var s = (n = us) ? Qd(n, t) : null;
      n = n !== null && s !== null ? Cl(s, n, n.tag !== 6 ? {
        children: null
      } : null) : "";
      if (/\S/.test(e)) {
        console.error(`In HTML, text nodes cannot be a child of <%s>.
This will cause a hydration error.%s`, t, n);
      } else {
        console.error(`In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.
This will cause a hydration error.%s`, t, n);
      }
      return false;
    }
    function Ra(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    function lm(e) {
      return e.replace($6, function(t, n) {
        return n.toUpperCase();
      });
    }
    function Oo(e, t, n) {
      var s = t.indexOf("--") === 0;
      if (!s) {
        if (t.indexOf("-") > -1) {
          if (!Kh.hasOwnProperty(t) || !Kh[t]) {
            Kh[t] = true;
            console.error("Unsupported style property %s. Did you mean %s?", t, lm(t.replace(Y6, "ms-")));
          }
        } else if (Z6.test(t)) {
          if (!Kh.hasOwnProperty(t) || !Kh[t]) {
            Kh[t] = true;
            console.error("Unsupported vendor-prefixed style property %s. Did you mean %s?", t, t.charAt(0).toUpperCase() + t.slice(1));
          }
        } else if (!!zk.test(n) && (!Qv.hasOwnProperty(n) || !Qv[n])) {
          Qv[n] = true;
          console.error(`Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`, t, n.replace(zk, ""));
        }
        if (typeof n == "number") {
          if (isNaN(n)) {
            if (!Rk) {
              Rk = true;
              console.error("`NaN` is an invalid value for the `%s` css style property.", t);
            }
          } else if (!isFinite(n) && !Lk) {
            Lk = true;
            console.error("`Infinity` is an invalid value for the `%s` css style property.", t);
          }
        }
      }
      if (n == null || typeof n == "boolean" || n === "") {
        if (s) {
          e.setProperty(t, "");
        } else if (t === "float") {
          e.cssFloat = "";
        } else {
          e[t] = "";
        }
      } else if (s) {
        e.setProperty(t, n);
      } else if (typeof n != "number" || n === 0 || Ck.has(t)) {
        if (t === "float") {
          e.cssFloat = n;
        } else {
          en(n, t);
          e[t] = ("" + n).trim();
        }
      } else {
        e[t] = n + "px";
      }
    }
    function Pt(e, t, n) {
      if (t != null && typeof t != "object") {
        throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
      }
      if (t) {
        Object.freeze(t);
      }
      e = e.style;
      if (n != null) {
        if (t) {
          var s = {};
          if (n) {
            for (var u in n) {
              if (n.hasOwnProperty(u) && !t.hasOwnProperty(u)) {
                for (var d = Jv[u] || [u], w = 0; w < d.length; w++) {
                  s[d[w]] = u;
                }
              }
            }
          }
          for (var N in t) {
            if (t.hasOwnProperty(N) && (!n || n[N] !== t[N])) {
              u = Jv[N] || [N];
              d = 0;
              for (; d < u.length; d++) {
                s[u[d]] = N;
              }
            }
          }
          N = {};
          for (var L in t) {
            u = Jv[L] || [L];
            d = 0;
            for (; d < u.length; d++) {
              N[u[d]] = L;
            }
          }
          L = {};
          for (var V in s) {
            u = s[V];
            if ((d = N[V]) && u !== d && (w = u + "," + d, !L[w])) {
              L[w] = true;
              w = console;
              var ae = t[u];
              w.error.call(w, "%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", ae == null || typeof ae == "boolean" || ae === "" ? "Removing" : "Updating", u, d);
            }
          }
        }
        for (var fe in n) {
          if (!!n.hasOwnProperty(fe) && (t == null || !t.hasOwnProperty(fe))) {
            if (fe.indexOf("--") === 0) {
              e.setProperty(fe, "");
            } else if (fe === "float") {
              e.cssFloat = "";
            } else {
              e[fe] = "";
            }
            zn = true;
          }
        }
        for (var he2 in t) {
          V = t[he2];
          if (t.hasOwnProperty(he2) && n[he2] !== V) {
            Oo(e, he2, V);
            zn = true;
          }
        }
      } else {
        for (s in t) {
          if (t.hasOwnProperty(s)) {
            Oo(e, s, t[s]);
          }
        }
      }
    }
    function Vl(e) {
      if (e.indexOf("-") === -1) {
        return false;
      }
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return false;
        default:
          return true;
      }
    }
    function eh(e) {
      return X6.get(e) || e;
    }
    function um(e, t) {
      if (Ms.call(Yh, t) && Yh[t]) {
        return true;
      }
      if (Q6.test(t)) {
        e = "aria-" + t.slice(4).toLowerCase();
        e = _k.hasOwnProperty(e) ? e : null;
        if (e == null) {
          console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t);
          return Yh[t] = true;
        }
        if (t !== e) {
          console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, e);
          return Yh[t] = true;
        }
      }
      if (J6.test(t)) {
        e = t.toLowerCase();
        e = _k.hasOwnProperty(e) ? e : null;
        if (e == null) {
          Yh[t] = true;
          return false;
        }
        if (t !== e) {
          console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, e);
          Yh[t] = true;
        }
      }
      return true;
    }
    function cm(e, t) {
      var n = [];
      var s;
      for (s in t) {
        if (!um(e, s)) {
          n.push(s);
        }
      }
      t = n.map(function(u) {
        return "`" + u + "`";
      }).join(", ");
      if (n.length === 1) {
        console.error("Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e);
      } else if (n.length > 1) {
        console.error("Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e);
      }
    }
    function dm(e, t, n, s) {
      if (Ms.call(wa, t) && wa[t]) {
        return true;
      }
      var u = t.toLowerCase();
      if (u === "onfocusin" || u === "onfocusout") {
        console.error("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React.");
        return wa[t] = true;
      }
      if (typeof n == "function" && (e === "form" && t === "action" || e === "input" && t === "formAction" || e === "button" && t === "formAction")) {
        return true;
      }
      if (s != null) {
        e = s.possibleRegistrationNames;
        if (s.registrationNameDependencies.hasOwnProperty(t)) {
          return true;
        }
        s = e.hasOwnProperty(u) ? e[u] : null;
        if (s != null) {
          console.error("Invalid event handler property `%s`. Did you mean `%s`?", t, s);
          return wa[t] = true;
        }
        if (jk.test(t)) {
          console.error("Unknown event handler property `%s`. It will be ignored.", t);
          return wa[t] = true;
        }
      } else if (jk.test(t)) {
        if (e8.test(t)) {
          console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t);
        }
        return wa[t] = true;
      }
      if (t8.test(t) || n8.test(t)) {
        return true;
      }
      if (u === "innerhtml") {
        console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`.");
        return wa[t] = true;
      }
      if (u === "aria") {
        console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead.");
        return wa[t] = true;
      }
      if (u === "is" && n !== null && n !== void 0 && typeof n != "string") {
        console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof n);
        return wa[t] = true;
      }
      if (typeof n == "number" && isNaN(n)) {
        console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t);
        return wa[t] = true;
      }
      if (fb.hasOwnProperty(u)) {
        u = fb[u];
        if (u !== t) {
          console.error("Invalid DOM property `%s`. Did you mean `%s`?", t, u);
          return wa[t] = true;
        }
      } else if (t !== u) {
        console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, u);
        return wa[t] = true;
      }
      switch (t) {
        case "dangerouslySetInnerHTML":
        case "children":
        case "style":
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          return true;
        case "innerText":
        case "textContent":
          return true;
      }
      switch (typeof n) {
        case "boolean":
          switch (t) {
            case "autoFocus":
            case "checked":
            case "multiple":
            case "muted":
            case "selected":
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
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
            case "capture":
            case "download":
            case "inert":
              return true;
            default:
              u = t.toLowerCase().slice(0, 5);
              if (u === "data-" || u === "aria-") {
                return true;
              } else {
                if (n) {
                  console.error('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.', n, t, t, n, t);
                } else {
                  console.error('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.', n, t, t, n, t, t, t);
                }
                return wa[t] = true;
              }
          }
        case "function":
        case "symbol":
          wa[t] = true;
          return false;
        case "string":
          if (n === "false" || n === "true") {
            switch (t) {
              case "checked":
              case "selected":
              case "multiple":
              case "muted":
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
              case "inert":
                break;
              default:
                return true;
            }
            console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", n, t, n === "false" ? "The browser will interpret it as a truthy value." : 'Although this works, it will not work as expected if you pass the string "false".', t, n);
            wa[t] = true;
          }
      }
      return true;
    }
    function Qs(e, t, n) {
      var s = [];
      var u;
      for (u in t) {
        if (!dm(e, u, t[u], n)) {
          s.push(u);
        }
      }
      t = s.map(function(d) {
        return "`" + d + "`";
      }).join(", ");
      if (s.length === 1) {
        console.error("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e);
      } else if (s.length > 1) {
        console.error("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e);
      }
    }
    function pa(e) {
      if (i8.test("" + e)) {
        return "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')";
      } else {
        return e;
      }
    }
    function La() {
    }
    function Oc(e) {
      e = e.target || e.srcElement || window;
      if (e.correspondingUseElement) {
        e = e.correspondingUseElement;
      }
      if (e.nodeType === 3) {
        return e.parentNode;
      } else {
        return e;
      }
    }
    function jl(e) {
      var t = oi(e);
      if (t && (e = t.stateNode)) {
        var n = e[xa] || null;
        e = t.stateNode;
        e: switch (t.type) {
          case "input":
            Jr(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name);
            t = n.name;
            if (n.type === "radio" && t != null) {
              for (n = e; n.parentNode; ) {
                n = n.parentNode;
              }
              gt(t, "name");
              n = n.querySelectorAll('input[name="' + jr("" + t) + '"][type="radio"]');
              t = 0;
              for (; t < n.length; t++) {
                var s = n[t];
                if (s !== e && s.form === e.form) {
                  var u = s[xa] || null;
                  if (!u) {
                    throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
                  }
                  Jr(s, u.value, u.defaultValue, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name);
                }
              }
              for (t = 0; t < n.length; t++) {
                s = n[t];
                if (s.form === e.form) {
                  vu(s);
                }
              }
            }
            break e;
          case "textarea":
            Ll(e, n.value, n.defaultValue);
            break e;
          case "select":
            t = n.value;
            if (t != null) {
              $s(e, !!n.multiple, t, false);
            }
        }
      }
    }
    function Eu(e, t, n) {
      if (e5) {
        return e(t, n);
      }
      e5 = true;
      try {
        var s = e(t);
        return s;
      } finally {
        e5 = false;
        if (($h !== null || Xh !== null) && (jh(), $h && (t = $h, e = Xh, Xh = $h = null, jl(t), e))) {
          for (t = 0; t < e.length; t++) {
            jl(e[t]);
          }
        }
      }
    }
    function Qr(e, t) {
      var n = e.stateNode;
      if (n === null) {
        return null;
      }
      var s = n[xa] || null;
      if (s === null) {
        return null;
      }
      n = s[t];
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
          if (!(s = !s.disabled)) {
            e = e.type;
            s = e !== "button" && e !== "input" && e !== "select" && e !== "textarea";
          }
          e = !s;
          break e;
        default:
          e = false;
      }
      if (e) {
        return null;
      }
      if (n && typeof n != "function") {
        throw Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof n + "` type.");
      }
      return n;
    }
    function th() {
      if (mb) {
        return mb;
      }
      var e;
      var t = n5;
      var n = t.length;
      var s;
      var u = "value" in ec ? ec.value : ec.textContent;
      var d = u.length;
      for (e = 0; e < n && t[e] === u[e]; e++) ;
      var w = n - e;
      for (s = 1; s <= w && t[n - s] === u[d - s]; s++) ;
      return mb = u.slice(e, s > 1 ? 1 - s : void 0);
    }
    function eo(e) {
      var t = e.keyCode;
      if ("charCode" in e) {
        e = e.charCode;
        if (e === 0 && t === 13) {
          e = 13;
        }
      } else {
        e = t;
      }
      if (e === 10) {
        e = 13;
      }
      if (e >= 32 || e === 13) {
        return e;
      } else {
        return 0;
      }
    }
    function Du() {
      return true;
    }
    function Au() {
      return false;
    }
    function hi(e) {
      function t(n, s, u, d, w) {
        this._reactName = n;
        this._targetInst = u;
        this.type = s;
        this.nativeEvent = d;
        this.target = w;
        this.currentTarget = null;
        for (var N in e) {
          if (e.hasOwnProperty(N)) {
            n = e[N];
            this[N] = n ? n(d) : d[N];
          }
        }
        this.isDefaultPrevented = d.defaultPrevented ?? d.returnValue === false ? Du : Au;
        this.isPropagationStopped = Au;
        return this;
      }
      nn(t.prototype, {
        preventDefault: function() {
          this.defaultPrevented = true;
          var n = this.nativeEvent;
          if (n) {
            if (n.preventDefault) {
              n.preventDefault();
            } else if (typeof n.returnValue != "unknown") {
              n.returnValue = false;
            }
            this.isDefaultPrevented = Du;
          }
        },
        stopPropagation: function() {
          var n = this.nativeEvent;
          if (n) {
            if (n.stopPropagation) {
              n.stopPropagation();
            } else if (typeof n.cancelBubble != "unknown") {
              n.cancelBubble = true;
            }
            this.isPropagationStopped = Du;
          }
        },
        persist: function() {
        },
        isPersistent: Du
      });
      return t;
    }
    function Fc(e) {
      var t = this.nativeEvent;
      if (t.getModifierState) {
        return t.getModifierState(e);
      } else if (e = g8[e]) {
        return !!t[e];
      } else {
        return false;
      }
    }
    function to() {
      return Fc;
    }
    function Tu(e, t) {
      switch (e) {
        case "keyup":
          return R8.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== Ok;
        case "keypress":
        case "mousedown":
        case "focusout":
          return true;
        default:
          return false;
      }
    }
    function Ml(e) {
      e = e.detail;
      if (typeof e == "object" && "data" in e) {
        return e.data;
      } else {
        return null;
      }
    }
    function Ic(e, t) {
      switch (e) {
        case "compositionend":
          return Ml(t);
        case "keypress":
          if (t.which !== Ik) {
            return null;
          } else {
            Gk = true;
            return Hk;
          }
        case "textInput":
          e = t.data;
          if (e === Hk && Gk) {
            return null;
          } else {
            return e;
          }
        default:
          return null;
      }
    }
    function zu(e, t) {
      if (Jh) {
        if (e === "compositionend" || !s5 && Tu(e, t)) {
          e = th();
          mb = n5 = ec = null;
          Jh = false;
          return e;
        } else {
          return null;
        }
      }
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!t.ctrlKey && !t.altKey && !t.metaKey || t.ctrlKey && t.altKey) {
            if (t.char && t.char.length > 1) {
              return t.char;
            }
            if (t.which) {
              return String.fromCharCode(t.which);
            }
          }
          return null;
        case "compositionend":
          if (Fk && t.locale !== "ko") {
            return null;
          } else {
            return t.data;
          }
        default:
          return null;
      }
    }
    function Hc(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      if (t === "input") {
        return !!C8[e.type];
      } else {
        return t === "textarea";
      }
    }
    function no(e) {
      if (!ll) {
        return false;
      }
      e = "on" + e;
      var t = e in document;
      if (!t) {
        t = document.createElement("div");
        t.setAttribute(e, "return;");
        t = typeof t[e] == "function";
      }
      return t;
    }
    function ws(e, t, n, s) {
      if ($h) {
        if (Xh) {
          Xh.push(s);
        } else {
          Xh = [s];
        }
      } else {
        $h = s;
      }
      t = Yg(t, "onChange");
      if (t.length > 0) {
        n = new pb("onChange", "change", null, n, s);
        e.push({
          event: n,
          listeners: t
        });
      }
    }
    function nh(e) {
      QN(e, 0);
    }
    function Bl(e) {
      var t = Hn(e);
      if (vu(t)) {
        return e;
      }
    }
    function Gc(e, t) {
      if (e === "change") {
        return t;
      }
    }
    function Fo() {
      if (rp) {
        rp.detachEvent("onpropertychange", Uc);
        ap = rp = null;
      }
    }
    function Uc(e) {
      if (e.propertyName === "value" && Bl(ap)) {
        var t = [];
        ws(t, ap, e, Oc(e));
        Eu(nh, t);
      }
    }
    function k(e, t, n) {
      if (e === "focusin") {
        Fo();
        rp = t;
        ap = n;
        rp.attachEvent("onpropertychange", Uc);
      } else if (e === "focusout") {
        Fo();
      }
    }
    function B(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown") {
        return Bl(ap);
      }
    }
    function te(e, t) {
      if (e === "click") {
        return Bl(t);
      }
    }
    function ge(e, t) {
      if (e === "input" || e === "change") {
        return Bl(t);
      }
    }
    function Te(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    function Fe(e, t) {
      if (Na(e, t)) {
        return true;
      }
      if (typeof e != "object" || e === null || typeof t != "object" || t === null) {
        return false;
      }
      var n = Object.keys(e);
      var s = Object.keys(t);
      if (n.length !== s.length) {
        return false;
      }
      for (s = 0; s < n.length; s++) {
        var u = n[s];
        if (!Ms.call(t, u) || !Na(e[u], t[u])) {
          return false;
        }
      }
      return true;
    }
    function qe(e) {
      e = e || (typeof document !== "undefined" ? document : void 0);
      if (typeof e === "undefined") {
        return null;
      }
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function vt(e) {
      while (e && e.firstChild) {
        e = e.firstChild;
      }
      return e;
    }
    function mt(e, t) {
      var n = vt(e);
      e = 0;
      var s;
      for (; n; ) {
        if (n.nodeType === 3) {
          s = e + n.textContent.length;
          if (e <= t && s >= t) {
            return {
              node: n,
              offset: t - e
            };
          }
          e = s;
        }
        e: {
          while (n) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break e;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = vt(n);
      }
    }
    function Ht(e, t) {
      if (e && t) {
        if (e === t) {
          return true;
        } else if (e && e.nodeType === 3) {
          return false;
        } else if (t && t.nodeType === 3) {
          return Ht(e, t.parentNode);
        } else if ("contains" in e) {
          return e.contains(t);
        } else if (e.compareDocumentPosition) {
          return !!(e.compareDocumentPosition(t) & 16);
        } else {
          return false;
        }
      } else {
        return false;
      }
    }
    function Kt(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var t = qe(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var n = typeof t.contentWindow.location.href == "string";
        } catch {
          n = false;
        }
        if (n) {
          e = t.contentWindow;
        } else {
          break;
        }
        t = qe(e.document);
      }
      return t;
    }
    function mn(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    function ki(e, t, n) {
      var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      if (!l5 && Qh != null && Qh === qe(s)) {
        s = Qh;
        if ("selectionStart" in s && mn(s)) {
          s = {
            start: s.selectionStart,
            end: s.selectionEnd
          };
        } else {
          s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection();
          s = {
            anchorNode: s.anchorNode,
            anchorOffset: s.anchorOffset,
            focusNode: s.focusNode,
            focusOffset: s.focusOffset
          };
        }
        if (!sp || !Fe(sp, s)) {
          sp = s;
          s = Yg(o5, "onSelect");
          if (s.length > 0) {
            t = new pb("onSelect", "select", null, t, n);
            e.push({
              event: t,
              listeners: s
            });
            t.target = Qh;
          }
        }
      }
    }
    function xn(e, t) {
      var n = {};
      n[e.toLowerCase()] = t.toLowerCase();
      n["Webkit" + e] = "webkit" + t;
      n["Moz" + e] = "moz" + t;
      return n;
    }
    function yn(e) {
      if (u5[e]) {
        return u5[e];
      }
      if (!ef[e]) {
        return e;
      }
      var t = ef[e];
      var n;
      for (n in t) {
        if (t.hasOwnProperty(n) && n in Wk) {
          return u5[e] = t[n];
        }
      }
      return e;
    }
    function pn(e, t) {
      $k.set(e, t);
      Xr(t, [e]);
    }
    function Sn(e, t) {
      if (e.name != null && e.name !== "auto") {
        return e.name;
      }
      if (t.autoName !== null) {
        return t.autoName;
      }
      e = Ao.identifierPrefix;
      var n = B8++;
      e = "_" + e + "t_" + n.toString(32) + "_";
      return t.autoName = e;
    }
    function ni(e) {
      if (e == null || typeof e == "string") {
        return e;
      }
      var t = null;
      var n = Nf;
      if (n !== null) {
        for (var s = 0; s < n.length; s++) {
          var u = e[n[s]];
          if (u != null) {
            if (u === "none") {
              return "none";
            }
            t = t == null ? u : t + (" " + u);
          }
        }
      }
      return t ?? e.default;
    }
    function ii(e, t) {
      e = ni(e);
      t = ni(t);
      if (t == null) {
        if (e === "auto") {
          return null;
        } else {
          return e;
        }
      } else if (t === "auto") {
        return null;
      } else {
        return t;
      }
    }
    function io(e) {
      var t = bb;
      for (var n = 0; n < e.length && n < Bs; n++) {
        var s = e[n];
        if (typeof s == "object" && s !== null) {
          if (dr(s) && s.length === 2 && typeof s[0] == "string") {
            if (t !== bb && t !== m5) {
              return h5;
            }
            t = m5;
          } else {
            return h5;
          }
        } else {
          if (typeof s == "function" || typeof s == "string" && s.length > 50 || t !== bb && t !== f5 || typeof s == "bigint") {
            return h5;
          }
          t = f5;
        }
      }
      return t;
    }
    function Pl(e, t, n, s) {
      if (!ArrayBuffer.isView(e)) {
        var u = 0;
        var d;
        for (d in e) {
          if (Ms.call(e, d) && d[0] !== "_" && (u++, rr(d, e[d], t, n, s), u >= Bs)) {
            t.push([s + "\xA0\xA0".repeat(n) + "Only " + Bs + " properties are shown. React will not log more properties of this object.", ""]);
            break;
          }
        }
      }
    }
    function Ns(e) {
      if ("$$typeof" in e && Ms.call(e, "$$typeof")) {
        return e.$$typeof;
      } else {
        return void 0;
      }
    }
    function rr(e, t, n, s, u) {
      switch (typeof t) {
        case "object":
          if (t === null) {
            t = "null";
            break;
          } else {
            if (Ns(t) === il) {
              var d = xe(t.type) || "\u2026";
              var w = t.key;
              t = t.props;
              var N = Object.keys(t);
              var L = N.length;
              if (w == null && L === 0) {
                t = "<" + d + " />";
                break;
              }
              if (s < 3 || L === 1 && N[0] === "children" && w == null) {
                t = "<" + d + " \u2026 />";
                break;
              }
              n.push([u + "\xA0\xA0".repeat(s) + e, "<" + d]);
              if (w !== null) {
                rr("key", w, n, s + 1, u);
              }
              e = false;
              w = 0;
              for (var V in t) {
                w++;
                if (V === "children") {
                  if (t.children != null && (!dr(t.children) || t.children.length > 0)) {
                    e = true;
                  }
                } else if (Ms.call(t, V) && V[0] !== "_") {
                  rr(V, t[V], n, s + 1, u);
                }
                if (w >= Bs) {
                  break;
                }
              }
              n.push(["", e ? ">\u2026</" + d + ">" : "/>"]);
              return;
            }
            d = Object.prototype.toString.call(t);
            d = d.slice(8, d.length - 1);
            if (ArrayBuffer.isView(t)) {
              t = t.length;
              t = typeof t == "number" ? d + "(" + t + ")" : d;
              break;
            }
            if (d === "Array") {
              V = t.length > Bs;
              w = io(t);
              if (w === f5 || w === bb) {
                t = JSON.stringify(V ? t.slice(0, Bs).concat("\u2026") : t);
                break;
              } else if (w === m5) {
                n.push([u + "\xA0\xA0".repeat(s) + e, ""]);
                e = 0;
                for (; e < t.length && e < Bs; e++) {
                  d = t[e];
                  rr(d[0], d[1], n, s + 1, u);
                }
                if (V) {
                  rr(Bs.toString(), "\u2026", n, s + 1, u);
                }
                return;
              }
            }
            if (d === "Promise") {
              if (t.status === "fulfilled") {
                d = n.length;
                rr(e, t.value, n, s, u);
                if (n.length > d) {
                  n = n[d];
                  n[1] = "Promise<" + (n[1] || "Object") + ">";
                  return;
                }
              } else if (t.status === "rejected" && (d = n.length, rr(e, t.reason, n, s, u), n.length > d)) {
                n = n[d];
                n[1] = "Rejected Promise<" + n[1] + ">";
                return;
              }
              n.push(["\xA0\xA0".repeat(s) + e, "Promise"]);
              return;
            }
            if (d === "Object" && (V = Object.getPrototypeOf(t)) && typeof V.constructor == "function") {
              d = V.constructor.name;
            }
            n.push([u + "\xA0\xA0".repeat(s) + e, d === "Object" ? s < 3 ? "" : "\u2026" : d]);
            if (s < 3) {
              Pl(t, n, s + 1, u);
            }
            return;
          }
        case "function":
          t = t.name;
          t = t === "" || typeof t != "string" ? "() => {}" : t + "() {}";
          break;
        case "string":
          t = t === F8 ? "\u2026" : JSON.stringify(t.length >= 1024 ? t.slice(0, 1023) + "\u2026" : t);
          break;
        case "undefined":
          t = "undefined";
          break;
        case "boolean":
          t = t ? "true" : "false";
          break;
        default:
          t = String(t);
      }
      n.push([u + "\xA0\xA0".repeat(s) + e, t]);
    }
    function ro(e, t, n, s) {
      var u = true;
      var d = 0;
      for (N in e) {
        if (d > Bs) {
          n.push(["Previous object has more than " + Bs + " properties. React will not attempt to diff objects with too many properties.", ""]);
          u = false;
          break;
        }
        if (!(N in t)) {
          n.push([vb + "\xA0\xA0".repeat(s) + N, "\u2026"]);
          u = false;
        }
        d++;
      }
      d = 0;
      for (var w in t) {
        if (d > Bs) {
          n.push(["Next object has more than " + Bs + " properties. React will not attempt to diff objects with too many properties.", ""]);
          u = false;
          break;
        }
        if (w in e) {
          var N = e[w];
          var L = t[w];
          if (N !== L) {
            if (s === 0 && w === "children") {
              u = "\xA0\xA0".repeat(s) + w;
              n.push([vb + u, "\u2026"], [yb + u, "\u2026"]);
              u = false;
              continue;
            }
            if (!(s >= 3)) {
              if (typeof N == "object" && typeof L == "object" && N !== null && L !== null && Ns(N) === Ns(L)) {
                if (Ns(L) === il) {
                  if (N.type === L.type && N.key === L.key) {
                    N = xe(L.type) || "\u2026";
                    u = "\xA0\xA0".repeat(s) + w;
                    N = "<" + N + " \u2026 />";
                    n.push([vb + u, N], [yb + u, N]);
                    u = false;
                    continue;
                  }
                } else {
                  var V = Object.prototype.toString.call(N);
                  var ae = Object.prototype.toString.call(L);
                  if (V === ae && (ae === "[object Object]" || ae === "[object Array]")) {
                    V = [Qk + "\xA0\xA0".repeat(s) + w, ae === "[object Array]" ? "Array" : ""];
                    n.push(V);
                    ae = n.length;
                    if (ro(N, L, n, s + 1)) {
                      if (ae === n.length) {
                        V[1] = "Referentially unequal but deeply equal objects. Consider memoization.";
                      }
                    } else {
                      u = false;
                    }
                    continue;
                  }
                }
              } else if (typeof N == "function" && typeof L == "function" && N.name === L.name && N.length === L.length && (V = Function.prototype.toString.call(N), ae = Function.prototype.toString.call(L), V === ae)) {
                N = L.name === "" ? "() => {}" : L.name + "() {}";
                n.push([Qk + "\xA0\xA0".repeat(s) + w, N + " Referentially unequal function closure. Consider memoization."]);
                continue;
              }
            }
            rr(w, N, n, s, vb);
            rr(w, L, n, s, yb);
            u = false;
          }
        } else {
          n.push([yb + "\xA0\xA0".repeat(s) + w, "\u2026"]);
          u = false;
        }
        d++;
      }
      return u;
    }
    function fi(e) {
      fn = e & 63 ? "Blocking" : e & 64 ? "Gesture" : e & 4194176 ? "Transition" : e & 62914560 ? "Suspense" : e & 2080374784 ? "Idle" : "Other";
    }
    function Br(e, t, n, s) {
      if (si) {
        ic.start = t;
        ic.end = n;
        Xl.color = "warning";
        Xl.tooltipText = s;
        Xl.properties = null;
        if (e = e._debugTask) {
          e.run(performance.measure.bind(performance, s, ic));
        } else {
          performance.measure(s, ic);
        }
        performance.clearMeasures(s);
      }
    }
    function ao(e, t, n) {
      Br(e, t, n, "Reconnect");
    }
    function Mi(e, t, n, s, u) {
      var d = Se(e);
      if (d !== null && si) {
        var w = e.alternate;
        var N = e.actualDuration;
        if (w === null || w.child !== e.child) {
          for (var L = e.child; L !== null; L = L.sibling) {
            N -= L.actualDuration;
          }
        }
        N = N < 0.5 ? s ? "tertiary-light" : "primary-light" : N < 10 ? s ? "tertiary" : "primary" : N < 100 ? s ? "tertiary-dark" : "primary-dark" : "error";
        var V = e.memoizedProps;
        s = e._debugTask;
        if (V !== null && w !== null && w.memoizedProps !== V) {
          L = [I8];
          V = ro(w.memoizedProps, V, L, 0);
          if (L.length > 1) {
            if (V && !nc && (w.lanes & u) === 0 && e.actualDuration > 100) {
              nc = true;
              L[0] = H8;
              Xl.color = "warning";
              Xl.tooltipText = eS;
            } else {
              Xl.color = N;
              Xl.tooltipText = d;
            }
            Xl.properties = L;
            ic.start = t;
            ic.end = n;
            e = "\u200B" + d;
            if (s != null) {
              s.run(performance.measure.bind(performance, e, ic));
            } else {
              performance.measure(e, ic);
            }
            performance.clearMeasures(e);
          } else if (s != null) {
            s.run(console.timeStamp.bind(console, d, t, n, Ia, void 0, N));
          } else {
            console.timeStamp(d, t, n, Ia, void 0, N);
          }
        } else if (s != null) {
          s.run(console.timeStamp.bind(console, d, t, n, Ia, void 0, N));
        } else {
          console.timeStamp(d, t, n, Ia, void 0, N);
        }
      }
    }
    function so(e, t, n, s) {
      if (si) {
        var u = Se(e);
        if (u !== null) {
          var d = null;
          var w = [];
          for (var N = 0; N < s.length; N++) {
            var L = s[N];
            if (d == null && L.source !== null) {
              d = L.source._debugTask;
            }
            L = L.value;
            w.push(["Error", typeof L == "object" && L !== null && typeof L.message == "string" ? String(L.message) : String(L)]);
          }
          if (e.key !== null) {
            rr("key", e.key, w, 0, "");
          }
          if (e.memoizedProps !== null) {
            Pl(e.memoizedProps, w, 0, "");
          }
          if (d == null) {
            d = e._debugTask;
          }
          e = {
            start: t,
            end: n,
            detail: {
              devtools: {
                color: "error",
                track: Ia,
                tooltipText: e.tag === 13 ? "Hydration failed" : "Error boundary caught an error",
                properties: w
              }
            }
          };
          u = "\u200B" + u;
          if (d) {
            d.run(performance.measure.bind(performance, u, e));
          } else {
            performance.measure(u, e);
          }
          performance.clearMeasures(u);
        }
      }
    }
    function br(e, t, n, s, u) {
      if (u !== null) {
        if (si) {
          var d = Se(e);
          if (d !== null) {
            s = [];
            for (var w = 0; w < u.length; w++) {
              var N = u[w].value;
              s.push(["Error", typeof N == "object" && N !== null && typeof N.message == "string" ? String(N.message) : String(N)]);
            }
            if (e.key !== null) {
              rr("key", e.key, s, 0, "");
            }
            if (e.memoizedProps !== null) {
              Pl(e.memoizedProps, s, 0, "");
            }
            t = {
              start: t,
              end: n,
              detail: {
                devtools: {
                  color: "error",
                  track: Ia,
                  tooltipText: "A lifecycle or effect errored",
                  properties: s
                }
              }
            };
            e = e._debugTask;
            n = "\u200B" + d;
            if (e) {
              e.run(performance.measure.bind(performance, n, t));
            } else {
              performance.measure(n, t);
            }
            performance.clearMeasures(n);
          }
        }
      } else {
        d = Se(e);
        if (d !== null && si) {
          u = s < 1 ? "secondary-light" : s < 100 ? "secondary" : s < 500 ? "secondary-dark" : "error";
          if (e = e._debugTask) {
            e.run(console.timeStamp.bind(console, d, t, n, Ia, void 0, u));
          } else {
            console.timeStamp(d, t, n, Ia, void 0, u);
          }
        }
      }
    }
    function Ru(e, t, n, s) {
      if (!!si && !(t <= e)) {
        n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark";
        if (s) {
          s.run(console.timeStamp.bind(console, "Prewarm", e, t, fn, dn, n));
        } else {
          console.timeStamp("Prewarm", e, t, fn, dn, n);
        }
      }
    }
    function es(e, t, n, s) {
      if (!!si && !(t <= e)) {
        n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark";
        if (s) {
          s.run(console.timeStamp.bind(console, "Suspended", e, t, fn, dn, n));
        } else {
          console.timeStamp("Suspended", e, t, fn, dn, n);
        }
      }
    }
    function ar(e, t, n, s) {
      if (!!si && !(t <= e)) {
        if (s) {
          s.run(console.timeStamp.bind(console, "Errored", e, t, fn, dn, "error"));
        } else {
          console.timeStamp("Errored", e, t, fn, dn, "error");
        }
      }
    }
    function ih(e, t, n, s) {
      if (!!si && !(t <= e)) {
        if (s) {
          s.run(console.timeStamp.bind(console, n, e, t, fn, dn, "secondary-light"));
        } else {
          console.timeStamp(n, e, t, fn, dn, "secondary-light");
        }
      }
    }
    function Ol(e, t, n, s, u) {
      if (si && !(t <= e)) {
        var d = [];
        for (var w = 0; w < n.length; w++) {
          var N = n[w].value;
          d.push(["Error", typeof N == "object" && N !== null && typeof N.message == "string" ? String(N.message) : String(N)]);
        }
        e = {
          start: e,
          end: t,
          detail: {
            devtools: {
              color: "error",
              track: fn,
              trackGroup: dn,
              tooltipText: s ? "Remaining Effects Errored" : "Commit Errored",
              properties: d
            }
          }
        };
        if (u) {
          u.run(performance.measure.bind(performance, "Errored", e));
        } else {
          performance.measure("Errored", e);
        }
        performance.clearMeasures("Errored");
      }
    }
    function Wc(e, t, n, s, u) {
      if (n !== null) {
        Ol(e, t, n, false, u);
      } else if (!!si && !(t <= e)) {
        if (u) {
          u.run(console.timeStamp.bind(console, s ? "Commit Interrupted View Transition" : "Commit", e, t, fn, dn, s ? "error" : "secondary-dark"));
        } else {
          console.timeStamp(s ? "Commit Interrupted View Transition" : "Commit", e, t, fn, dn, s ? "error" : "secondary-dark");
        }
      }
    }
    function Bi(e, t, n) {
      if (!!si && !(t <= e)) {
        if (n) {
          n.run(console.timeStamp.bind(console, "Animating", e, t, fn, dn, "secondary-dark"));
        } else {
          console.timeStamp("Animating", e, t, fn, dn, "secondary-dark");
        }
      }
    }
    function ks() {
      for (var e = tf, t = p5 = tf = 0; t < e; ) {
        var n = Ps[t];
        Ps[t++] = null;
        var s = Ps[t];
        Ps[t++] = null;
        var u = Ps[t];
        Ps[t++] = null;
        var d = Ps[t];
        Ps[t++] = null;
        if (s !== null && u !== null) {
          var w = s.pending;
          if (w === null) {
            u.next = u;
          } else {
            u.next = w.next;
            w.next = u;
          }
          s.pending = u;
        }
        if (d !== 0) {
          Lu(n, u, d);
        }
      }
    }
    function Io(e, t, n, s) {
      Ps[tf++] = e;
      Ps[tf++] = t;
      Ps[tf++] = n;
      Ps[tf++] = s;
      p5 |= s;
      e.lanes |= s;
      e = e.alternate;
      if (e !== null) {
        e.lanes |= s;
      }
    }
    function Ho(e, t, n, s) {
      Io(e, t, n, s);
      return Zi(e);
    }
    function mi(e, t) {
      Io(e, null, null, t);
      return Zi(e);
    }
    function Lu(e, t, n) {
      e.lanes |= n;
      var s = e.alternate;
      if (s !== null) {
        s.lanes |= n;
      }
      var u = false;
      for (var d = e.return; d !== null; ) {
        d.childLanes |= n;
        s = d.alternate;
        if (s !== null) {
          s.childLanes |= n;
        }
        if (d.tag === 22) {
          e = d.stateNode;
          if (e !== null && !(e._visibility & op)) {
            u = true;
          }
        }
        e = d;
        d = d.return;
      }
      if (e.tag === 3) {
        d = e.stateNode;
        if (u && t !== null) {
          u = 31 - ya(n);
          e = d.hiddenUpdates;
          s = e[u];
          if (s === null) {
            e[u] = [t];
          } else {
            s.push(t);
          }
          t.lane = n | 536870912;
        }
        return d;
      } else {
        return null;
      }
    }
    function Zi(e) {
      if (Pp > iR) {
        zd = Pp = 0;
        Op = Jb = null;
        throw Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
      }
      if (zd > rR) {
        zd = 0;
        Op = null;
        console.error("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.");
      }
      if (e.alternate === null && (e.flags & 4098) !== 0) {
        KN(e);
      }
      var t = e;
      for (var n = t.return; n !== null; ) {
        if (t.alternate === null && (t.flags & 4098) !== 0) {
          KN(e);
        }
        t = n;
        n = t.return;
      }
      if (t.tag === 3) {
        return t.stateNode;
      } else {
        return null;
      }
    }
    function Pi(e) {
      if (Ql === null) {
        return e;
      }
      var t = Ql(e);
      if (t === void 0) {
        return e;
      } else {
        return t.current;
      }
    }
    function Fl(e, t) {
      if (Ql === null) {
        return false;
      }
      var n = Ql;
      var s = e.elementType;
      t = t.type;
      var u = false;
      var d = typeof t == "object" && t !== null ? t.$$typeof : null;
      switch (e.tag) {
        case 1:
          if (typeof t == "function") {
            u = true;
          }
          break;
        case 0:
          if (typeof t == "function" || d === Oa) {
            u = true;
          }
          break;
        case 11:
          if (d === ib || d === Oa) {
            u = true;
          }
          break;
        case 14:
        case 15:
          if (d === rb || d === Oa) {
            u = true;
          }
          break;
        default:
          return false;
      }
      return !!u && !!(e = n(s), e !== void 0 && e === n(t));
    }
    function oo(e) {
      if (Ql !== null && typeof WeakSet == "function") {
        if (nf === null) {
          nf = /* @__PURE__ */ new WeakSet();
        }
        nf.add(e);
      }
    }
    function lo(e, t, n) {
      do {
        var s = e;
        var u = s.alternate;
        var d = s.child;
        var w = s.sibling;
        var N = s.tag;
        var L = s.type;
        var V = s.elementType;
        var ae = null;
        s = null;
        switch (N) {
          case 0:
          case 1:
            ae = L;
            break;
          case 15:
            ae = L;
            s = V;
            break;
          case 14:
            s = V;
            break;
          case 11:
            ae = L.render;
            s = V;
        }
        if (Ql === null) {
          throw Error("Expected resolveFamily to be set during hot reload.");
        }
        var fe = Ql;
        L = V = false;
        if (ae !== null) {
          ae = fe(ae);
          if (ae !== void 0) {
            if (n.has(ae)) {
              L = true;
            } else if (t.has(ae)) {
              if (N === 1) {
                L = true;
              } else {
                V = true;
              }
            }
          }
        }
        if (!L && s !== null) {
          N = fe(s);
          if (N !== void 0 && n.has(N)) {
            L = true;
          } else if (typeof s == "object" && s.$$typeof === Oa) {
            N = s._payload;
            if (N._status === 1) {
              N = fe(N._result.default);
              if (N !== void 0 && n.has(N)) {
                L = true;
              }
            }
          }
        }
        if (nf !== null && (nf.has(e) || u !== null && nf.has(u))) {
          L = true;
        }
        if (L) {
          e._debugNeedsRemount = true;
        }
        if (L || V) {
          u = mi(e, 2);
          if (u !== null) {
            Ei(u, e, 2);
          }
        }
        if (d !== null && !L) {
          lo(d, t, n);
        }
        if (w === null) {
          break;
        }
        e = w;
      } while (true);
    }
    function Cu(e, t, n, s) {
      this.tag = e;
      this.key = n;
      this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
      this.index = 0;
      this.refCleanup = this.ref = null;
      this.pendingProps = t;
      this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
      this.mode = s;
      this.subtreeFlags = this.flags = 0;
      this.deletions = null;
      this.childLanes = this.lanes = 0;
      this.alternate = null;
      this.actualDuration = -0;
      this.actualStartTime = -1.1;
      this.treeBaseDuration = this.selfBaseDuration = -0;
      this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null;
      this._debugNeedsRemount = false;
      this._debugHookTypes = null;
      if (!nS && typeof Object.preventExtensions == "function") {
        Object.preventExtensions(this);
      }
    }
    function uo(e) {
      e = e.prototype;
      return !!e && !!e.isReactComponent;
    }
    function Cn(e, t) {
      var n = e.alternate;
      if (n === null) {
        n = A(e.tag, t, e.key, e.mode);
        n.elementType = e.elementType;
        n.type = e.type;
        n.stateNode = e.stateNode;
        n._debugOwner = e._debugOwner;
        n._debugStack = e._debugStack;
        n._debugTask = e._debugTask;
        n._debugHookTypes = e._debugHookTypes;
        n.alternate = e;
        e.alternate = n;
      } else {
        n.pendingProps = t;
        n.type = e.type;
        n.flags = 0;
        n.subtreeFlags = 0;
        n.deletions = null;
        n.actualDuration = -0;
        n.actualStartTime = -1.1;
      }
      n.flags = e.flags & 1206910976;
      n.childLanes = e.childLanes;
      n.lanes = e.lanes;
      n.child = e.child;
      n.memoizedProps = e.memoizedProps;
      n.memoizedState = e.memoizedState;
      n.updateQueue = e.updateQueue;
      t = e.dependencies;
      n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext,
        _debugThenableState: t._debugThenableState
      };
      n.sibling = e.sibling;
      n.index = e.index;
      n.ref = e.ref;
      n.refCleanup = e.refCleanup;
      n.selfBaseDuration = e.selfBaseDuration;
      n.treeBaseDuration = e.treeBaseDuration;
      n._debugInfo = e._debugInfo;
      n._debugNeedsRemount = e._debugNeedsRemount;
      switch (n.tag) {
        case 0:
        case 15:
        case 14:
        case 1:
        case 11:
          n.type = Pi(e.type);
      }
      return n;
    }
    function rh(e, t) {
      e.flags &= 1206910978;
      var n = e.alternate;
      if (n === null) {
        e.childLanes = 0;
        e.lanes = t;
        e.child = null;
        e.subtreeFlags = 0;
        e.memoizedProps = null;
        e.memoizedState = null;
        e.updateQueue = null;
        e.dependencies = null;
        e.stateNode = null;
        e.selfBaseDuration = 0;
        e.treeBaseDuration = 0;
      } else {
        e.childLanes = n.childLanes;
        e.lanes = n.lanes;
        e.child = n.child;
        e.subtreeFlags = 0;
        e.deletions = null;
        e.memoizedProps = n.memoizedProps;
        e.memoizedState = n.memoizedState;
        e.updateQueue = n.updateQueue;
        e.type = n.type;
        t = n.dependencies;
        e.dependencies = t === null ? null : {
          lanes: t.lanes,
          firstContext: t.firstContext,
          _debugThenableState: t._debugThenableState
        };
        e.selfBaseDuration = n.selfBaseDuration;
        e.treeBaseDuration = n.treeBaseDuration;
      }
      return e;
    }
    function Ca(e, t, n, s, u, d) {
      var w = 0;
      var N = Pi(e);
      if (typeof N == "function") {
        if (uo(N)) {
          w = 1;
        }
      } else if (typeof N == "string") {
        w = ke();
        w = f6(e, n, w) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      } else {
        e: switch (N) {
          case Fv:
            t = A(31, n, t, u);
            t.elementType = Fv;
            t.lanes = d;
            return t;
          case Uh:
            return ga(n.children, u, d, t);
          case nb:
            w = 8;
            u |= aa;
            u |= wo;
            break;
          case Mv:
            e = n;
            s = u;
            if (typeof e.id != "string") {
              console.error('Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.', typeof e.id);
            }
            t = A(12, e, t, s | rn);
            t.elementType = Mv;
            t.lanes = d;
            t.stateNode = {
              effectDuration: 0,
              passiveEffectDuration: 0
            };
            return t;
          case Pv:
            t = A(13, n, t, u);
            t.elementType = Pv;
            t.lanes = d;
            return t;
          case Ov:
            t = A(19, n, t, u);
            t.elementType = Ov;
            t.lanes = d;
            return t;
          case D6:
          case Iv:
            e = u | tS;
            t = A(30, n, t, e);
            t.elementType = Iv;
            t.lanes = d;
            t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null
            };
            return t;
          default:
            if (typeof N == "object" && N !== null) {
              switch (N.$$typeof) {
                case xo:
                  w = 10;
                  break e;
                case Bv:
                  w = 9;
                  break e;
                case ib:
                  w = 11;
                  break e;
                case rb:
                  w = 14;
                  break e;
                case Oa:
                  w = 16;
                  N = null;
                  break e;
              }
            }
            n = "";
            if (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) {
              n += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.";
            }
            if (e === null) {
              N = "null";
            } else if (dr(e)) {
              N = "array";
            } else if (e !== void 0 && e.$$typeof === il) {
              N = "<" + (xe(e.type) || "Unknown") + " />";
              n = " Did you accidentally export a JSX literal instead of a component?";
            } else {
              N = typeof e;
            }
            if (w = s ? Be(s) : null) {
              n += `

Check the render method of \`${w}\`.`;
            }
            w = 29;
            n = Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (N + "." + n));
            N = null;
        }
      }
      t = A(w, n, t, u);
      t.elementType = e;
      t.type = N;
      t.lanes = d;
      t._debugOwner = s;
      return t;
    }
    function ea(e, t, n) {
      t = Ca(e.type, e.key, e.props, e._owner, t, n);
      t._debugOwner = e._owner;
      t._debugStack = e._debugStack;
      t._debugTask = e._debugTask;
      return t;
    }
    function ga(e, t, n, s) {
      e = A(7, e, s, t);
      e.lanes = n;
      return e;
    }
    function Il(e, t, n) {
      e = A(6, e, null, t);
      e.lanes = n;
      return e;
    }
    function _u(e) {
      var t = A(18, null, null, Ot);
      t.stateNode = e;
      return t;
    }
    function Go(e, t, n) {
      t = A(4, e.children !== null ? e.children : [], e.key, t);
      t.lanes = n;
      t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
      };
      return t;
    }
    function Oi(e, t) {
      if (typeof e == "object" && e !== null) {
        var n = g5.get(e);
        if (n !== void 0) {
          return n;
        } else {
          t = {
            value: e,
            source: t,
            stack: Tt(t)
          };
          g5.set(e, t);
          return t;
        }
      }
      return {
        value: e,
        source: t,
        stack: Tt(t)
      };
    }
    function Pr(e, t) {
      or();
      rf[af++] = lp;
      rf[af++] = xb;
      xb = e;
      lp = t;
    }
    function co(e, t, n) {
      or();
      Os[Fs++] = eu;
      Os[Fs++] = tu;
      Os[Fs++] = hd;
      hd = e;
      var s = eu;
      e = tu;
      var u = 32 - ya(s) - 1;
      s &= ~(1 << u);
      n += 1;
      var d = 32 - ya(t) + u;
      if (d > 30) {
        var w = u - u % 5;
        d = (s & (1 << w) - 1).toString(32);
        s >>= w;
        u -= w;
        eu = 1 << 32 - ya(t) + u | n << u | s;
        tu = d + e;
      } else {
        eu = 1 << d | n << u | s;
        tu = e;
      }
    }
    function _a(e) {
      or();
      if (e.return !== null) {
        Pr(e, 1);
        co(e, 1, 0);
      }
    }
    function Ss(e) {
      while (e === xb) {
        xb = rf[--af];
        rf[af] = null;
        lp = rf[--af];
        rf[af] = null;
      }
      while (e === hd) {
        hd = Os[--Fs];
        Os[Fs] = null;
        tu = Os[--Fs];
        Os[Fs] = null;
        eu = Os[--Fs];
        Os[Fs] = null;
      }
    }
    function Hl() {
      or();
      if (hd !== null) {
        return {
          id: eu,
          overflow: tu
        };
      } else {
        return null;
      }
    }
    function sr(e, t) {
      or();
      Os[Fs++] = eu;
      Os[Fs++] = tu;
      Os[Fs++] = hd;
      eu = t.id;
      tu = t.overflow;
      hd = e;
    }
    function or() {
      if (!an) {
        console.error("Expected to be hydrating. This is a bug in React. Please file an issue.");
      }
    }
    function kn(e, t) {
      if (e.return === null) {
        if (cs === null) {
          cs = {
            fiber: e,
            children: [],
            serverProps: void 0,
            serverTail: [],
            distanceFromLeaf: t
          };
        } else {
          if (cs.fiber !== e) {
            throw Error("Saw multiple hydration diff roots in a pass. This is a bug in React.");
          }
          if (cs.distanceFromLeaf > t) {
            cs.distanceFromLeaf = t;
          }
        }
        return cs;
      }
      var n = kn(e.return, t + 1).children;
      if (n.length > 0 && n[n.length - 1].fiber === e) {
        n = n[n.length - 1];
        if (n.distanceFromLeaf > t) {
          n.distanceFromLeaf = t;
        }
        return n;
      } else {
        t = {
          fiber: e,
          children: [],
          serverProps: void 0,
          serverTail: [],
          distanceFromLeaf: t
        };
        n.push(t);
        return t;
      }
    }
    function Mn() {
      if (an) {
        console.error("We should not be hydrating here. This is a bug in React. Please file a bug.");
      }
    }
    function ri(e, t) {
      if (!ul) {
        e = kn(e, 0);
        e.serverProps = null;
        if (t !== null) {
          t = z2(t);
          e.serverTail.push(t);
        }
      }
    }
    function Gn(e, t = false) {
      var n = "";
      var s = cs;
      if (s !== null) {
        cs = null;
        n = Po(s);
      }
      Vu(Oi(Error(`${"Hydration failed because the server rendered " + (t ? "text" : "HTML")} didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch${n}`), e));
      throw b5;
    }
    function Es(e) {
      var t = e.stateNode;
      var n = e.type;
      var s = e.memoizedProps;
      t[Wr] = e;
      t[xa] = s;
      hv(n, s);
      switch (n) {
        case "dialog":
          bn("cancel", t);
          bn("close", t);
          break;
        case "iframe":
        case "object":
        case "embed":
          bn("load", t);
          break;
        case "video":
        case "audio":
          for (n = 0; n < Fp.length; n++) {
            bn(Fp[n], t);
          }
          break;
        case "source":
          bn("error", t);
          break;
        case "img":
        case "image":
        case "link":
          bn("error", t);
          bn("load", t);
          break;
        case "details":
          bn("toggle", t);
          break;
        case "input":
          _r("input", s);
          bn("invalid", t);
          jc(t, s);
          yu(t, s.value, s.defaultValue, s.checked, s.defaultChecked, s.type, s.name, true);
          break;
        case "option":
          wu(t, s);
          break;
        case "select":
          _r("select", s);
          bn("invalid", t);
          Bc(t, s);
          break;
        case "textarea":
          _r("textarea", s);
          bn("invalid", t);
          Xa(t, s);
          Xd(t, s.value, s.defaultValue, s.children);
      }
      n = s.children;
      if (typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || s.suppressHydrationWarning === true || a2(t.textContent, n)) {
        if (s.popover != null) {
          bn("beforetoggle", t);
          bn("toggle", t);
        }
        if (s.onScroll != null) {
          bn("scroll", t);
        }
        if (s.onScrollEnd != null) {
          bn("scrollend", t);
        }
        if (s.onClick != null) {
          t.onclick = La;
        }
        t = true;
      } else {
        t = false;
      }
      if (!t) {
        Gn(e, true);
      }
    }
    function Uo(e) {
      for (Dr = e.return; Dr; ) {
        switch (Dr.tag) {
          case 5:
          case 31:
          case 13:
            Is = false;
            return;
          case 27:
          case 3:
            Is = true;
            return;
          default:
            Dr = Dr.return;
        }
      }
    }
    function ts(e) {
      if (e !== Dr) {
        return false;
      }
      if (!an) {
        Uo(e);
        an = true;
        return false;
      }
      var t = e.tag;
      var n;
      if (n = t !== 3 && t !== 27) {
        if (n = t === 5) {
          n = e.type;
          n = n === "form" || n === "button" || bv(e.type, e.memoizedProps);
        }
        n = !n;
      }
      if (n && Xn) {
        for (n = Xn; n; ) {
          var s = kn(e, 0);
          var u = z2(n);
          s.serverTail.push(u);
          n = u.type === "Suspense" ? kv(n) : ls(n.nextSibling);
        }
        Gn(e);
      }
      Uo(e);
      if (t === 13) {
        e = e.memoizedState;
        e = e !== null ? e.dehydrated : null;
        if (!e) {
          throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
        }
        Xn = kv(e);
      } else if (t === 31) {
        e = e.memoizedState;
        e = e !== null ? e.dehydrated : null;
        if (!e) {
          throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
        }
        Xn = kv(e);
      } else if (t === 27) {
        t = Xn;
        if ($u(e.type)) {
          e = fy;
          fy = null;
          Xn = e;
        } else {
          Xn = t;
        }
      } else {
        Xn = Dr ? ls(e.stateNode.nextSibling) : null;
      }
      return true;
    }
    function Ds() {
      Xn = Dr = null;
      ul = an = false;
    }
    function ah() {
      var e = ac;
      if (e !== null) {
        if (Ea === null) {
          Ea = e;
        } else {
          Ea.push.apply(Ea, e);
        }
        ac = null;
      }
      return e;
    }
    function Vu(e) {
      if (ac === null) {
        ac = [e];
      } else {
        ac.push(e);
      }
    }
    function sh() {
      var e = cs;
      if (e !== null) {
        cs = null;
        var t = Po(e);
        for (; e.children.length > 0; ) {
          e = e.children[0];
        }
        Ge(e.fiber, function() {
          console.error(`A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

%s%s`, "https://react.dev/link/hydration-mismatch", t);
        });
      }
    }
    function qc() {
      sf = wb = null;
      of = false;
    }
    function Va(e, t, n) {
      q(v5, t._currentValue, e);
      t._currentValue = n;
      q(y5, t._currentRenderer, e);
      if (t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== rS) {
        console.error("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported.");
      }
      t._currentRenderer = rS;
    }
    function As(e, t) {
      e._currentValue = v5.current;
      var n = y5.current;
      P(y5, t);
      e._currentRenderer = n;
      P(v5, t);
    }
    function Kc(e, t, n) {
      while (e !== null) {
        var s = e.alternate;
        if ((e.childLanes & t) !== t) {
          e.childLanes |= t;
          if (s !== null) {
            s.childLanes |= t;
          }
        } else if (s !== null && (s.childLanes & t) !== t) {
          s.childLanes |= t;
        }
        if (e === n) {
          break;
        }
        e = e.return;
      }
      if (e !== n) {
        console.error("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    function oh(e, t, n, s) {
      var u = e.child;
      for (u !== null && (u.return = e); u !== null; ) {
        var d = u.dependencies;
        if (d !== null) {
          var w = u.child;
          d = d.firstContext;
          e: while (d !== null) {
            var N = d;
            d = u;
            for (var L = 0; L < t.length; L++) {
              if (N.context === t[L]) {
                d.lanes |= n;
                N = d.alternate;
                if (N !== null) {
                  N.lanes |= n;
                }
                Kc(d.return, n, e);
                if (!s) {
                  w = null;
                }
                break e;
              }
            }
            d = N.next;
          }
        } else if (u.tag === 18) {
          w = u.return;
          if (w === null) {
            throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");
          }
          w.lanes |= n;
          d = w.alternate;
          if (d !== null) {
            d.lanes |= n;
          }
          Kc(w, n, e);
          w = null;
        } else if (u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null) {
          u.lanes |= n;
          w = u.alternate;
          if (w !== null) {
            w.lanes |= n;
          }
          Kc(u.return, n, e);
          w = u.child;
          w = w !== null ? w.sibling : null;
        } else {
          w = u.child;
        }
        if (w !== null) {
          w.return = u;
        } else {
          for (w = u; w !== null; ) {
            if (w === e) {
              w = null;
              break;
            }
            u = w.sibling;
            if (u !== null) {
              u.return = w.return;
              w = u;
              break;
            }
            w = w.return;
          }
        }
        u = w;
      }
    }
    function Wo(e, t, n, s) {
      e = null;
      for (var u = t, d = false; u !== null; ) {
        if (!d) {
          if ((u.flags & 524288) !== 0) {
            d = true;
          } else if ((u.flags & 262144) !== 0) {
            break;
          }
        }
        if (u.tag === 10) {
          var w = u.alternate;
          if (w === null) {
            throw Error("Should have a current fiber. This is a bug in React.");
          }
          w = w.memoizedProps;
          if (w !== null) {
            var N = u.type;
            if (!Na(u.pendingProps.value, w.value)) {
              if (e !== null) {
                e.push(N);
              } else {
                e = [N];
              }
            }
          }
        } else if (u === ab.current) {
          w = u.alternate;
          if (w === null) {
            throw Error("Should have a current fiber. This is a bug in React.");
          }
          if (w.memoizedState.memoizedState !== u.memoizedState.memoizedState) {
            if (e !== null) {
              e.push(zf);
            } else {
              e = [zf];
            }
          }
        }
        u = u.return;
      }
      if (e !== null) {
        oh(t, e, n, s);
      }
      t.flags |= 262144;
      return e !== null;
    }
    function Zc(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Na(e.context._currentValue, e.memoizedValue)) {
          return true;
        }
        e = e.next;
      }
      return false;
    }
    function qo(e) {
      wb = e;
      sf = null;
      e = e.dependencies;
      if (e !== null) {
        e.firstContext = null;
      }
    }
    function Un(e) {
      if (of) {
        console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
      }
      return lh(wb, e);
    }
    function Yc(e, t) {
      if (wb === null) {
        qo(e);
      }
      return lh(e, t);
    }
    function lh(e, t) {
      var n = t._currentValue;
      t = {
        context: t,
        memoizedValue: n,
        next: null
      };
      if (sf === null) {
        if (e === null) {
          throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
        }
        sf = t;
        e.dependencies = {
          lanes: 0,
          firstContext: t,
          _debugThenableState: null
        };
        e.flags |= 524288;
      } else {
        sf = sf.next = t;
      }
      return n;
    }
    function ju() {
      return {
        controller: new U8(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function Fi(e) {
      if (e.controller.signal.aborted) {
        console.warn("A cache instance was retained after it was already freed. This likely indicates a bug in React.");
      }
      e.refCount++;
    }
    function vr(e) {
      e.refCount--;
      if (e.refCount < 0) {
        console.warn("A cache instance was released after it was already freed. This likely indicates a bug in React.");
      }
      if (e.refCount === 0) {
        W8(q8, function() {
          e.controller.abort();
        });
      }
    }
    function $c(e, t) {
      if ((e.pendingLanes & 4194048) !== 0) {
        var n = e.transitionTypes;
        if (n === null) {
          n = e.transitionTypes = [];
        }
        e = 0;
        for (; e < t.length; e++) {
          var s = t[e];
          if (n.indexOf(s) === -1) {
            n.push(s);
          }
        }
      }
    }
    function uh(e) {
      var t = e.transitionTypes;
      e.transitionTypes = null;
      return t;
    }
    function ns(e, t, n) {
      if ((e & 127) !== 0) {
        if (cl < 0) {
          cl = Hi();
          dp = Nb(t);
          x5 = t;
          if (n != null) {
            w5 = Se(n);
          }
          if ((wn & (fr | fs)) !== Rr) {
            Di = true;
            oc = cp;
          }
          e = Um();
          t = Gm();
          if (e !== lf || t !== hp) {
            lf = -1.1;
          } else if (t !== null) {
            oc = cp;
          }
          md = e;
          hp = t;
        }
      } else if ((e & 4194048) !== 0 && Hs < 0 && (Hs = Hi(), fp = Nb(t), aS = t, n != null && (sS = Se(n)), ru < 0)) {
        e = Um();
        t = Gm();
        if (e !== uc || t !== pd) {
          uc = -1.1;
        }
        lc = e;
        pd = t;
      }
    }
    function ch(e) {
      if (cl < 0) {
        cl = Hi();
        dp = e._debugTask ?? null;
        if ((wn & (fr | fs)) !== Rr) {
          oc = cp;
        }
        var t = Um();
        var n = Gm();
        if (t !== lf || n !== hp) {
          lf = -1.1;
        } else if (n !== null) {
          oc = cp;
        }
        md = t;
        hp = n;
      }
      if (Hs < 0 && (Hs = Hi(), fp = e._debugTask ?? null, ru < 0)) {
        e = Um();
        t = Gm();
        if (e !== uc || t !== pd) {
          uc = -1.1;
        }
        lc = e;
        pd = t;
      }
    }
    function ja() {
      var e = fd;
      fd = 0;
      return e;
    }
    function Mu(e) {
      var t = fd;
      fd = e;
      return t;
    }
    function Bu(e) {
      var t = fd;
      fd += e;
      return t;
    }
    function Pu() {
      Vt = Lt = -1.1;
    }
    function Or() {
      var e = Lt;
      Lt = -1.1;
      return e;
    }
    function yr(e) {
      if (e >= 0) {
        Lt = e;
      }
    }
    function Ma() {
      var e = gi;
      gi = -0;
      return e;
    }
    function Ts(e) {
      if (e >= 0) {
        gi = e;
      }
    }
    function zs() {
      var e = ci;
      ci = null;
      return e;
    }
    function is() {
      var e = Di;
      Di = false;
      return e;
    }
    function hm(e) {
      ka = Hi();
      if (e.actualStartTime < 0) {
        e.actualStartTime = ka;
      }
    }
    function fm(e) {
      if (ka >= 0) {
        var t = Hi() - ka;
        e.actualDuration += t;
        e.selfBaseDuration = t;
        ka = -1;
      }
    }
    function Ng(e) {
      if (ka >= 0) {
        var t = Hi() - ka;
        e.actualDuration += t;
        ka = -1;
      }
    }
    function Rs() {
      if (ka >= 0) {
        var e = Hi();
        var t = e - ka;
        ka = -1;
        fd += t;
        gi += t;
        Vt = e;
      }
    }
    function kg(e) {
      if (ci === null) {
        ci = [];
      }
      ci.push(e);
      if (iu === null) {
        iu = [];
      }
      iu.push(e);
    }
    function Ba() {
      ka = Hi();
      if (Lt < 0) {
        Lt = ka;
      }
    }
    function Gl(e) {
      for (var t = e.child; t; ) {
        e.actualDuration += t.actualDuration;
        t = t.sibling;
      }
    }
    function Xc(e, t) {
      if (pp === null) {
        var n = pp = [];
        E5 = 0;
        cc = lv();
        uf = {
          status: "pending",
          value: void 0,
          then: function(s) {
            n.push(s);
          }
        };
      }
      E5++;
      t.then(Sg, Sg);
      return t;
    }
    function Sg() {
      if (--E5 === 0 && (Hs > -1 || (ru = -1.1), up = null, pp !== null)) {
        if (uf !== null) {
          uf.status = "fulfilled";
        }
        var e = pp;
        pp = null;
        cc = 0;
        uf = null;
        for (var t = 0; t < e.length; t++) {
          (0, e[t])();
        }
      }
    }
    function y0(e, t) {
      var n = [];
      var s = {
        status: "pending",
        value: null,
        reason: null,
        then: function(u) {
          n.push(u);
        }
      };
      e.then(function() {
        s.status = "fulfilled";
        s.value = t;
        for (var u = 0; u < n.length; u++) {
          (0, n[u])(t);
        }
      }, function(u) {
        s.status = "rejected";
        s.reason = u;
        u = 0;
        for (; u < n.length; u++) {
          (0, n[u])(void 0);
        }
      });
      return s;
    }
    function dh() {
      var e = bd.current;
      if (e !== null) {
        return e;
      } else {
        return $n.pooledCache;
      }
    }
    function hh(e, t) {
      if (t === null) {
        q(bd, bd.current, e);
      } else {
        q(bd, t.pool, e);
      }
    }
    function Eg() {
      var e = dh();
      if (e === null) {
        return null;
      } else {
        return {
          parent: Qi._currentValue,
          pool: e
        };
      }
    }
    function Dg() {
      return {
        didWarnAboutUncachedPromise: false,
        thenables: []
      };
    }
    function Ag(e) {
      e = e.status;
      return e === "fulfilled" || e === "rejected";
    }
    function ho(e, t, n, s) {
      if (Pe.actQueue !== null) {
        Pe.didUsePromise = true;
      }
      var u = e.thenables;
      n = u[n];
      if (n === void 0) {
        u.push(t);
      } else if (n !== t) {
        if (!e.didWarnAboutUncachedPromise) {
          e.didWarnAboutUncachedPromise = true;
          console.error("A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.");
        }
        t.then(La, La);
        t = n;
      }
      if (t._debugInfo === void 0) {
        e = performance.now();
        u = t.displayName;
        var d = {
          name: typeof u == "string" ? u : "Promise",
          start: e,
          end: e,
          value: t
        };
        t._debugInfo = [{
          awaited: d
        }];
        if (t.status !== "fulfilled" && t.status !== "rejected") {
          e = function() {
            d.end = performance.now();
          };
          t.then(e, e);
        }
      }
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          s = t.reason;
          Tg(s);
          throw s === void 0 && !("reason" in t) ? Error("A rejected Promise was passed to React without a `reason` property. React threw a generic error from where the Promise was used to assist in identifying the problematic Promise. Make sure that instrumented Promises correctly set the `reason` property when setting `status` to `'rejected'`.") : s;
        default:
          if (typeof t.status == "string") {
            t.then(La, La);
          } else {
            e = $n;
            if (e !== null && e.shellSuspendCounter > 100) {
              throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
            }
            e = t;
            e.status = "pending";
            e.then(function(w) {
              if (t.status === "pending") {
                var N = t;
                N.status = "fulfilled";
                N.value = w;
              }
            }, function(w) {
              if (t.status === "pending") {
                var N = t;
                N.status = "rejected";
                N.reason = w;
              }
            });
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              s = t.reason;
              Tg(s);
              throw s;
          }
          xd = t;
          Np = true;
          if (!z5 && s !== null && s.alternate === null) {
            yd = s;
            Lb = Error("This library called use() to suspend in a previous render but did not call use() when it finished. This indicates an incorrect use of use(). Learn more: https://react.dev/warnings/conditional-use-of-use");
          }
          throw cf;
      }
    }
    function Yi(e) {
      try {
        return X8(e);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (xd = t, Np = true, cf) : t;
      }
    }
    function Ls() {
      if (xd === null) {
        throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");
      }
      var e = xd;
      xd = null;
      Np = false;
      return e;
    }
    function Tg(e) {
      if (e === cf || e === zb) {
        throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
      }
    }
    function mm(e, t) {
      if (e === t) {
        return true;
      } else if (e.tag !== t.tag || e.type !== t.type || e.key !== t.key || e.index !== t.index || e.tag === 3 && e.stateNode !== t.stateNode || e.return === null || t.return === null) {
        return false;
      } else {
        return mm(e.return, t.return);
      }
    }
    function pi(e) {
      var t = hn;
      if (e != null) {
        hn = t === null ? e : t.concat(e);
      }
      return t;
    }
    function ta() {
      var e = hn;
      if (e != null) {
        for (var t = e.length - 1; t >= 0; t--) {
          if (e[t].name != null) {
            var n = e[t].debugTask;
            if (n != null) {
              return n;
            }
          }
        }
      }
      return null;
    }
    function fh(e, t, n) {
      for (var s = Object.keys(e.props), u = 0; u < s.length; u++) {
        var d = s[u];
        if (d !== "children" && d !== "key" && d !== "ref") {
          if (t === null) {
            t = ea(e, n.mode, 0);
            t._debugInfo = hn;
            t.return = n;
          }
          Ge(t, function(w) {
            console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key`, `ref`, and `children` props.", w);
          }, d);
          break;
        }
      }
    }
    function mh(e) {
      var t = kp;
      kp += 1;
      if (df === null) {
        df = Dg();
      }
      return ho(df, e, t, null);
    }
    function fo(e, t) {
      t = t.props.ref;
      e.ref = t !== void 0 ? t : null;
    }
    function pm(e, t) {
      throw t.$$typeof === E6 ? Error(`A React Element from an older version of React was rendered. This is not supported. It can happen if:
- Multiple copies of the "react" package is used.
- A library pre-bundled an old copy of "react" or "react/jsx-runtime".
- A compiler tries to "inline" JSX instead of using the runtime.`) : (e = Object.prototype.toString.call(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."));
    }
    function Jc(e, t) {
      var n = ta();
      if (n !== null) {
        n.run(pm.bind(null, e, t));
      } else {
        pm(e, t);
      }
    }
    function gm(e, t) {
      var n = Se(e) || "Component";
      if (!SS[n]) {
        SS[n] = true;
        t = t.displayName || t.name || "Component";
        if (e.tag === 3) {
          console.error(`Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  root.render(%s)`, t, t, t);
        } else {
          console.error(`Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  <%s>{%s}</%s>`, t, t, n, t, n);
        }
      }
    }
    function ph(e, t) {
      var n = ta();
      if (n !== null) {
        n.run(gm.bind(null, e, t));
      } else {
        gm(e, t);
      }
    }
    function Qc(e, t) {
      var n = Se(e) || "Component";
      if (!ES[n]) {
        ES[n] = true;
        t = String(t);
        if (e.tag === 3) {
          console.error(`Symbols are not valid as a React child.
  root.render(%s)`, t);
        } else {
          console.error(`Symbols are not valid as a React child.
  <%s>%s</%s>`, n, t, n);
        }
      }
    }
    function Ul(e, t) {
      var n = ta();
      if (n !== null) {
        n.run(Qc.bind(null, e, t));
      } else {
        Qc(e, t);
      }
    }
    function Ou(e) {
      function t(ue, de) {
        if (e) {
          var me = ue.deletions;
          if (me === null) {
            ue.deletions = [de];
            ue.flags |= 16;
          } else {
            me.push(de);
          }
        }
      }
      function n(ue, de) {
        if (!e) {
          return null;
        }
        while (de !== null) {
          t(ue, de);
          de = de.sibling;
        }
        return null;
      }
      function s(ue) {
        var de = /* @__PURE__ */ new Map();
        for (; ue !== null; ) {
          if (ue.key === null) {
            de.set(ue.index, ue);
          } else {
            de.set(ue.key, ue);
          }
          ue = ue.sibling;
        }
        return de;
      }
      function u(ue, de) {
        ue = Cn(ue, de);
        ue.index = 0;
        ue.sibling = null;
        return ue;
      }
      function d(ue, de, me) {
        ue.index = me;
        if (e) {
          me = ue.alternate;
          if (me !== null) {
            me = me.index;
            if (me < de) {
              ue.flags |= 2;
              return de;
            } else {
              return me;
            }
          } else {
            ue.flags |= 134217730;
            return de;
          }
        } else {
          ue.flags |= 1048576;
          return de;
        }
      }
      function w(ue) {
        if (e && ue.alternate === null) {
          ue.flags |= 134217730;
        }
        return ue;
      }
      function N(ue, de, me, Ve) {
        if (de === null || de.tag !== 6) {
          de = Il(me, ue.mode, Ve);
          de.return = ue;
          de._debugOwner = ue;
          de._debugTask = ue._debugTask;
          de._debugInfo = hn;
          return de;
        } else {
          de = u(de, me);
          de.return = ue;
          de._debugInfo = hn;
          return de;
        }
      }
      function L(ue, de, me, Ve) {
        var Qe = me.type;
        if (Qe === Uh) {
          de = ae(ue, de, me.props.children, Ve, me.key);
          fo(de, me);
          fh(me, de, ue);
          return de;
        } else if (de !== null && (de.elementType === Qe || Fl(de, me) || typeof Qe == "object" && Qe !== null && Qe.$$typeof === Oa && Yi(Qe) === de.type)) {
          de = u(de, me.props);
          fo(de, me);
          de.return = ue;
          de._debugOwner = me._owner;
          de._debugInfo = hn;
          return de;
        } else {
          de = ea(me, ue.mode, Ve);
          fo(de, me);
          de.return = ue;
          de._debugInfo = hn;
          return de;
        }
      }
      function V(ue, de, me, Ve) {
        if (de === null || de.tag !== 4 || de.stateNode.containerInfo !== me.containerInfo || de.stateNode.implementation !== me.implementation) {
          de = Go(me, ue.mode, Ve);
          de.return = ue;
          de._debugInfo = hn;
          return de;
        } else {
          de = u(de, me.children || []);
          de.return = ue;
          de._debugInfo = hn;
          return de;
        }
      }
      function ae(ue, de, me, Ve, Qe) {
        if (de === null || de.tag !== 7) {
          de = ga(me, ue.mode, Ve, Qe);
          de.return = ue;
          de._debugOwner = ue;
          de._debugTask = ue._debugTask;
          de._debugInfo = hn;
          return de;
        } else {
          de = u(de, me);
          de.return = ue;
          de._debugInfo = hn;
          return de;
        }
      }
      function fe(ue, de, me) {
        if (typeof de == "string" && de !== "" || typeof de == "number" || typeof de == "bigint") {
          de = Il("" + de, ue.mode, me);
          de.return = ue;
          de._debugOwner = ue;
          de._debugTask = ue._debugTask;
          de._debugInfo = hn;
          return de;
        }
        if (typeof de == "object" && de !== null) {
          switch (de.$$typeof) {
            case il:
              me = ea(de, ue.mode, me);
              fo(me, de);
              me.return = ue;
              ue = pi(de._debugInfo);
              me._debugInfo = hn;
              hn = ue;
              return me;
            case Gh:
              de = Go(de, ue.mode, me);
              de.return = ue;
              de._debugInfo = hn;
              return de;
            case Oa:
              var Ve = pi(de._debugInfo);
              de = Yi(de);
              ue = fe(ue, de, me);
              hn = Ve;
              return ue;
          }
          if (dr(de) || se(de)) {
            me = ga(de, ue.mode, me, null);
            me.return = ue;
            me._debugOwner = ue;
            me._debugTask = ue._debugTask;
            ue = pi(de._debugInfo);
            me._debugInfo = hn;
            hn = ue;
            return me;
          }
          if (typeof de.then == "function") {
            Ve = pi(de._debugInfo);
            ue = fe(ue, mh(de), me);
            hn = Ve;
            return ue;
          }
          if (de.$$typeof === xo) {
            return fe(ue, Yc(ue, de), me);
          }
          Jc(ue, de);
        }
        if (typeof de == "function") {
          ph(ue, de);
        }
        if (typeof de == "symbol") {
          Ul(ue, de);
        }
        return null;
      }
      function he2(ue, de, me, Ve) {
        var Qe = de !== null ? de.key : null;
        if (typeof me == "string" && me !== "" || typeof me == "number" || typeof me == "bigint") {
          if (Qe !== null) {
            return null;
          } else {
            return N(ue, de, "" + me, Ve);
          }
        }
        if (typeof me == "object" && me !== null) {
          switch (me.$$typeof) {
            case il:
              if (me.key === Qe) {
                Qe = pi(me._debugInfo);
                ue = L(ue, de, me, Ve);
                hn = Qe;
                return ue;
              } else {
                return null;
              }
            case Gh:
              if (me.key === Qe) {
                return V(ue, de, me, Ve);
              } else {
                return null;
              }
            case Oa:
              Qe = pi(me._debugInfo);
              me = Yi(me);
              ue = he2(ue, de, me, Ve);
              hn = Qe;
              return ue;
          }
          if (dr(me) || se(me)) {
            if (Qe !== null) {
              return null;
            } else {
              Qe = pi(me._debugInfo);
              ue = ae(ue, de, me, Ve, null);
              hn = Qe;
              return ue;
            }
          }
          if (typeof me.then == "function") {
            Qe = pi(me._debugInfo);
            ue = he2(ue, de, mh(me), Ve);
            hn = Qe;
            return ue;
          }
          if (me.$$typeof === xo) {
            return he2(ue, de, Yc(ue, me), Ve);
          }
          Jc(ue, me);
        }
        if (typeof me == "function") {
          ph(ue, me);
        }
        if (typeof me == "symbol") {
          Ul(ue, me);
        }
        return null;
      }
      function Ae(ue, de, me, Ve, Qe) {
        if (typeof Ve == "string" && Ve !== "" || typeof Ve == "number" || typeof Ve == "bigint") {
          ue = ue.get(me) || null;
          return N(de, ue, "" + Ve, Qe);
        }
        if (typeof Ve == "object" && Ve !== null) {
          switch (Ve.$$typeof) {
            case il:
              me = ue.get(Ve.key === null ? me : Ve.key) || null;
              ue = pi(Ve._debugInfo);
              de = L(de, me, Ve, Qe);
              hn = ue;
              return de;
            case Gh:
              ue = ue.get(Ve.key === null ? me : Ve.key) || null;
              return V(de, ue, Ve, Qe);
            case Oa:
              var jt = pi(Ve._debugInfo);
              Ve = Yi(Ve);
              de = Ae(ue, de, me, Ve, Qe);
              hn = jt;
              return de;
          }
          if (dr(Ve) || se(Ve)) {
            me = ue.get(me) || null;
            ue = pi(Ve._debugInfo);
            de = ae(de, me, Ve, Qe, null);
            hn = ue;
            return de;
          }
          if (typeof Ve.then == "function") {
            jt = pi(Ve._debugInfo);
            de = Ae(ue, de, me, mh(Ve), Qe);
            hn = jt;
            return de;
          }
          if (Ve.$$typeof === xo) {
            return Ae(ue, de, me, Yc(de, Ve), Qe);
          }
          Jc(de, Ve);
        }
        if (typeof Ve == "function") {
          ph(de, Ve);
        }
        if (typeof Ve == "symbol") {
          Ul(de, Ve);
        }
        return null;
      }
      function Ke(ue, de, me, Ve) {
        if (typeof me != "object" || me === null) {
          return Ve;
        }
        switch (me.$$typeof) {
          case il:
          case Gh:
            v(ue, de, me);
            var Qe = me.key;
            if (typeof Qe != "string") {
              break;
            }
            if (Ve === null) {
              Ve = /* @__PURE__ */ new Set();
              Ve.add(Qe);
              break;
            }
            if (!Ve.has(Qe)) {
              Ve.add(Qe);
              break;
            }
            Ge(de, function() {
              console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted \u2014 the behavior is unsupported and could change in a future version.", Qe);
            });
            break;
          case Oa:
            me = Yi(me);
            Ke(ue, de, me, Ve);
        }
        return Ve;
      }
      function lt(ue, de, me, Ve) {
        var Qe = null;
        var jt = null;
        var St = null;
        for (var Jt = de, ln = de = 0, yi = null; Jt !== null && ln < me.length; ln++) {
          if (Jt.index > ln) {
            yi = Jt;
            Jt = null;
          } else {
            yi = Jt.sibling;
          }
          var On = he2(ue, Jt, me[ln], Ve);
          if (On === null) {
            if (Jt === null) {
              Jt = yi;
            }
            break;
          }
          Qe = Ke(ue, On, me[ln], Qe);
          if (e && Jt && On.alternate === null) {
            t(ue, Jt);
          }
          de = d(On, de, ln);
          if (St === null) {
            jt = On;
          } else {
            St.sibling = On;
          }
          St = On;
          Jt = yi;
        }
        if (ln === me.length) {
          n(ue, Jt);
          if (an) {
            Pr(ue, ln);
          }
          return jt;
        }
        if (Jt === null) {
          for (; ln < me.length; ln++) {
            Jt = fe(ue, me[ln], Ve);
            if (Jt !== null) {
              Qe = Ke(ue, Jt, me[ln], Qe);
              de = d(Jt, de, ln);
              if (St === null) {
                jt = Jt;
              } else {
                St.sibling = Jt;
              }
              St = Jt;
            }
          }
          if (an) {
            Pr(ue, ln);
          }
          return jt;
        }
        for (Jt = s(Jt); ln < me.length; ln++) {
          yi = Ae(Jt, ue, ln, me[ln], Ve);
          if (yi !== null) {
            Qe = Ke(ue, yi, me[ln], Qe);
            if (e) {
              On = yi.alternate;
              if (On !== null) {
                Jt.delete(On.key === null ? ln : On.key);
              }
            }
            de = d(yi, de, ln);
            if (St === null) {
              jt = yi;
            } else {
              St.sibling = yi;
            }
            St = yi;
          }
        }
        if (e) {
          Jt.forEach(function(du) {
            return t(ue, du);
          });
        }
        if (an) {
          Pr(ue, ln);
        }
        return jt;
      }
      function kt(ue, de, me, Ve) {
        if (me == null) {
          throw Error("An iterable object provided no iterator.");
        }
        var Qe = null;
        var jt = null;
        for (var St = de, Jt = de = 0, ln = null, yi = null, On = me.next(); St !== null && !On.done; Jt++, On = me.next()) {
          if (St.index > Jt) {
            ln = St;
            St = null;
          } else {
            ln = St.sibling;
          }
          var du = he2(ue, St, On.value, Ve);
          if (du === null) {
            if (St === null) {
              St = ln;
            }
            break;
          }
          yi = Ke(ue, du, On.value, yi);
          if (e && St && du.alternate === null) {
            t(ue, St);
          }
          de = d(du, de, Jt);
          if (jt === null) {
            Qe = du;
          } else {
            jt.sibling = du;
          }
          jt = du;
          St = ln;
        }
        if (On.done) {
          n(ue, St);
          if (an) {
            Pr(ue, Jt);
          }
          return Qe;
        }
        if (St === null) {
          for (; !On.done; Jt++, On = me.next()) {
            St = fe(ue, On.value, Ve);
            if (St !== null) {
              yi = Ke(ue, St, On.value, yi);
              de = d(St, de, Jt);
              if (jt === null) {
                Qe = St;
              } else {
                jt.sibling = St;
              }
              jt = St;
            }
          }
          if (an) {
            Pr(ue, Jt);
          }
          return Qe;
        }
        for (St = s(St); !On.done; Jt++, On = me.next()) {
          ln = Ae(St, ue, Jt, On.value, Ve);
          if (ln !== null) {
            yi = Ke(ue, ln, On.value, yi);
            if (e) {
              On = ln.alternate;
              if (On !== null) {
                St.delete(On.key === null ? Jt : On.key);
              }
            }
            de = d(ln, de, Jt);
            if (jt === null) {
              Qe = ln;
            } else {
              jt.sibling = ln;
            }
            jt = ln;
          }
        }
        if (e) {
          St.forEach(function(NR) {
            return t(ue, NR);
          });
        }
        if (an) {
          Pr(ue, Jt);
        }
        return Qe;
      }
      function tn(ue, de, me, Ve) {
        if (typeof me == "object" && me !== null && me.type === Uh && me.key === null && me.props.ref === void 0) {
          fh(me, null, ue);
          me = me.props.children;
        }
        if (typeof me == "object" && me !== null) {
          switch (me.$$typeof) {
            case il:
              var Qe = pi(me._debugInfo);
              e: {
                var jt = me.key;
                for (; de !== null; ) {
                  if (de.key === jt) {
                    jt = me.type;
                    if (jt === Uh) {
                      if (de.tag === 7) {
                        n(ue, de.sibling);
                        Ve = u(de, me.props.children);
                        fo(Ve, me);
                        Ve.return = ue;
                        Ve._debugOwner = me._owner;
                        Ve._debugInfo = hn;
                        fh(me, Ve, ue);
                        ue = Ve;
                        break e;
                      }
                    } else if (de.elementType === jt || Fl(de, me) || typeof jt == "object" && jt !== null && jt.$$typeof === Oa && Yi(jt) === de.type) {
                      n(ue, de.sibling);
                      Ve = u(de, me.props);
                      fo(Ve, me);
                      Ve.return = ue;
                      Ve._debugOwner = me._owner;
                      Ve._debugInfo = hn;
                      ue = Ve;
                      break e;
                    }
                    n(ue, de);
                    break;
                  } else {
                    t(ue, de);
                  }
                  de = de.sibling;
                }
                if (me.type === Uh) {
                  Ve = ga(me.props.children, ue.mode, Ve, me.key);
                  fo(Ve, me);
                  Ve.return = ue;
                  Ve._debugOwner = ue;
                  Ve._debugTask = ue._debugTask;
                  Ve._debugInfo = hn;
                  fh(me, Ve, ue);
                  ue = Ve;
                } else {
                  Ve = ea(me, ue.mode, Ve);
                  fo(Ve, me);
                  Ve.return = ue;
                  Ve._debugInfo = hn;
                  ue = Ve;
                }
              }
              ue = w(ue);
              hn = Qe;
              return ue;
            case Gh:
              e: {
                Qe = me;
                me = Qe.key;
                while (de !== null) {
                  if (de.key === me) {
                    if (de.tag === 4 && de.stateNode.containerInfo === Qe.containerInfo && de.stateNode.implementation === Qe.implementation) {
                      n(ue, de.sibling);
                      Ve = u(de, Qe.children || []);
                      Ve.return = ue;
                      ue = Ve;
                      break e;
                    } else {
                      n(ue, de);
                      break;
                    }
                  } else {
                    t(ue, de);
                  }
                  de = de.sibling;
                }
                Ve = Go(Qe, ue.mode, Ve);
                Ve.return = ue;
                ue = Ve;
              }
              return w(ue);
            case Oa:
              Qe = pi(me._debugInfo);
              me = Yi(me);
              ue = tn(ue, de, me, Ve);
              hn = Qe;
              return ue;
          }
          if (dr(me)) {
            return lt(ue, de, me, Ve);
          }
          if (se(me)) {
            Qe = me;
            me = se(Qe);
            if (typeof me != "function") {
              throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
            }
            jt = me.call(Qe);
            if (jt === Qe) {
              if (ue.tag !== 0 || Object.prototype.toString.call(ue.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(jt) !== "[object Generator]") {
                if (!NS) {
                  console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items.");
                }
                NS = true;
              }
            } else if (Qe.entries === me && !R5) {
              console.error("Using Maps as children is not supported. Use an array of keyed ReactElements instead.");
              R5 = true;
            }
            return kt(ue, de, jt, Ve);
          }
          if (typeof me.then == "function") {
            Qe = pi(me._debugInfo);
            ue = tn(ue, de, mh(me), Ve);
            hn = Qe;
            return ue;
          }
          if (me.$$typeof === xo) {
            return tn(ue, de, Yc(ue, me), Ve);
          }
          Jc(ue, me);
        }
        if (typeof me == "string" && me !== "" || typeof me == "number" || typeof me == "bigint") {
          Qe = "" + me;
          if (de !== null && de.tag === 6) {
            n(ue, de.sibling);
            Ve = u(de, Qe);
            Ve.return = ue;
            ue = Ve;
          } else {
            n(ue, de);
            Ve = Il(Qe, ue.mode, Ve);
            Ve.return = ue;
            Ve._debugOwner = ue;
            Ve._debugTask = ue._debugTask;
            Ve._debugInfo = hn;
            ue = Ve;
          }
          return w(ue);
        } else {
          if (typeof me == "function") {
            ph(ue, me);
          }
          if (typeof me == "symbol") {
            Ul(ue, me);
          }
          return n(ue, de);
        }
      }
      return function(ue, de, me, Ve) {
        var Qe = hn;
        hn = null;
        try {
          kp = 0;
          var jt = tn(ue, de, me, Ve);
          df = null;
          return jt;
        } catch (yi) {
          if (yi === cf || yi === zb) {
            throw yi;
          }
          var St = A(29, yi, null, ue.mode);
          St.lanes = Ve;
          St.return = ue;
          var Jt = St._debugInfo = hn;
          St._debugOwner = ue._debugOwner;
          St._debugTask = ue._debugTask;
          if (Jt != null) {
            for (var ln = Jt.length - 1; ln >= 0; ln--) {
              if (typeof Jt[ln].stack == "string") {
                St._debugOwner = Jt[ln];
                St._debugTask = Jt[ln].debugTask;
                break;
              }
            }
          }
          return St;
        } finally {
          hn = Qe;
        }
      };
    }
    function gh(e, t) {
      var n = dr(e);
      e = !n && typeof se(e) == "function";
      if (n || e) {
        n = n ? "array" : "iterable";
        console.error("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", n, t, n);
        return false;
      } else {
        return true;
      }
    }
    function bm(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          lanes: 0,
          hiddenCallbacks: null
        },
        callbacks: null
      };
    }
    function bh(e, t) {
      e = e.updateQueue;
      if (t.updateQueue === e) {
        t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null
        };
      }
    }
    function Ko(e) {
      return {
        lane: e,
        tag: AS,
        payload: null,
        callback: null,
        next: null
      };
    }
    function Zo(e, t, n) {
      var s = e.updateQueue;
      if (s === null) {
        return null;
      }
      s = s.shared;
      if (C5 === s && !RS) {
        var u = Se(e);
        console.error(`An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.

Please update the following component: %s`, u);
        RS = true;
      }
      if ((wn & fr) !== Rr) {
        u = s.pending;
        if (u === null) {
          t.next = t;
        } else {
          t.next = u.next;
          u.next = t;
        }
        s.pending = t;
        t = Zi(e);
        Lu(e, null, n);
        return t;
      } else {
        Io(e, s, t, n);
        return Zi(e);
      }
    }
    function ed(e, t, n) {
      t = t.updateQueue;
      if (t !== null && (t = t.shared, (n & 4194048) !== 0)) {
        var s = t.lanes;
        s &= e.pendingLanes;
        n |= s;
        t.lanes = n;
        Me(e, n);
      }
    }
    function vh(e, t) {
      var n = e.updateQueue;
      var s = e.alternate;
      if (s !== null && (s = s.updateQueue, n === s)) {
        var u = null;
        var d = null;
        n = n.firstBaseUpdate;
        if (n !== null) {
          do {
            var w = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null
            };
            if (d === null) {
              u = d = w;
            } else {
              d = d.next = w;
            }
            n = n.next;
          } while (n !== null);
          if (d === null) {
            u = d = t;
          } else {
            d = d.next = t;
          }
        } else {
          u = d = t;
        }
        n = {
          baseState: s.baseState,
          firstBaseUpdate: u,
          lastBaseUpdate: d,
          shared: s.shared,
          callbacks: s.callbacks
        };
        e.updateQueue = n;
        return;
      }
      e = n.lastBaseUpdate;
      if (e === null) {
        n.firstBaseUpdate = t;
      } else {
        e.next = t;
      }
      n.lastBaseUpdate = t;
    }
    function td() {
      if (_5) {
        var e = uf;
        if (e !== null) {
          throw e;
        }
      }
    }
    function nd(e, t, n, s) {
      _5 = false;
      var u = e.updateQueue;
      dc = false;
      C5 = u.shared;
      var d = u.firstBaseUpdate;
      var w = u.lastBaseUpdate;
      var N = u.shared.pending;
      if (N !== null) {
        u.shared.pending = null;
        var L = N;
        var V = L.next;
        L.next = null;
        if (w === null) {
          d = V;
        } else {
          w.next = V;
        }
        w = L;
        var ae = e.alternate;
        if (ae !== null) {
          ae = ae.updateQueue;
          N = ae.lastBaseUpdate;
          if (N !== w) {
            if (N === null) {
              ae.firstBaseUpdate = V;
            } else {
              N.next = V;
            }
            ae.lastBaseUpdate = L;
          }
        }
      }
      if (d !== null) {
        var fe = u.baseState;
        w = 0;
        ae = V = L = null;
        N = d;
        do {
          var he2 = N.lane & -536870913;
          var Ae = he2 !== N.lane;
          if (Ae ? (Yt & he2) === he2 : (s & he2) === he2) {
            if (he2 !== 0 && he2 === cc) {
              _5 = true;
            }
            if (ae !== null) {
              ae = ae.next = {
                lane: 0,
                tag: N.tag,
                payload: N.payload,
                callback: null,
                next: null
              };
            }
            e: {
              he2 = e;
              var Ke = N;
              var lt = t;
              var kt = n;
              switch (Ke.tag) {
                case TS:
                  Ke = Ke.payload;
                  if (typeof Ke == "function") {
                    of = true;
                    var tn = Ke.call(kt, fe, lt);
                    if (he2.mode & aa) {
                      tt(true);
                      try {
                        Ke.call(kt, fe, lt);
                      } finally {
                        tt(false);
                      }
                    }
                    of = false;
                    fe = tn;
                    break e;
                  }
                  fe = Ke;
                  break e;
                case L5:
                  he2.flags = he2.flags & -65537 | 128;
                case AS:
                  tn = Ke.payload;
                  if (typeof tn == "function") {
                    of = true;
                    Ke = tn.call(kt, fe, lt);
                    if (he2.mode & aa) {
                      tt(true);
                      try {
                        tn.call(kt, fe, lt);
                      } finally {
                        tt(false);
                      }
                    }
                    of = false;
                  } else {
                    Ke = tn;
                  }
                  if (Ke == null) {
                    break e;
                  }
                  fe = nn({}, fe, Ke);
                  break e;
                case zS:
                  dc = true;
              }
            }
            he2 = N.callback;
            if (he2 !== null) {
              e.flags |= 64;
              if (Ae) {
                e.flags |= 8192;
              }
              Ae = u.callbacks;
              if (Ae === null) {
                u.callbacks = [he2];
              } else {
                Ae.push(he2);
              }
            }
          } else {
            Ae = {
              lane: he2,
              tag: N.tag,
              payload: N.payload,
              callback: N.callback,
              next: null
            };
            if (ae === null) {
              V = ae = Ae;
              L = fe;
            } else {
              ae = ae.next = Ae;
            }
            w |= he2;
          }
          N = N.next;
          if (N === null) {
            N = u.shared.pending;
            if (N === null) {
              break;
            }
            Ae = N;
            N = Ae.next;
            Ae.next = null;
            u.lastBaseUpdate = Ae;
            u.shared.pending = null;
          }
        } while (true);
        if (ae === null) {
          L = fe;
        }
        u.baseState = L;
        u.firstBaseUpdate = V;
        u.lastBaseUpdate = ae;
        if (d === null) {
          u.shared.lanes = 0;
        }
        mc |= w;
        e.lanes = w;
        e.memoizedState = fe;
      }
      C5 = null;
    }
    function vm(e, t) {
      if (typeof e != "function") {
        throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + e);
      }
      e.call(t);
    }
    function yh(e, t) {
      var n = e.shared.hiddenCallbacks;
      if (n !== null) {
        e.shared.hiddenCallbacks = null;
        e = 0;
        for (; e < n.length; e++) {
          vm(n[e], t);
        }
      }
    }
    function zg(e, t) {
      var n = e.callbacks;
      if (n !== null) {
        e.callbacks = null;
        e = 0;
        for (; e < n.length; e++) {
          vm(n[e], t);
        }
      }
    }
    function Rg(e, t) {
      var n = gl;
      q(Cb, n, e);
      q(hc, t, e);
      gl = n | t.baseLanes;
    }
    function xh(e) {
      q(Cb, gl, e);
      q(hc, hc.current, e);
    }
    function p(e) {
      gl = Cb.current;
      P(hc, e);
      P(Cb, e);
    }
    function b(e) {
      var t = e.alternate;
      q(Kr, Kr.current & hf, e);
      q(qr, e, e);
      if (sa === null && (t === null || hc.current !== null || t.memoizedState !== null)) {
        sa = e;
      }
    }
    function D(e) {
      q(Kr, Kr.current, e);
      q(qr, e, e);
      if (sa === null) {
        sa = e;
      }
    }
    function z(e) {
      if (e.tag === 22) {
        q(Kr, Kr.current, e);
        q(qr, e, e);
        if (sa === null) {
          sa = e;
        }
      } else {
        j(e);
      }
    }
    function j(e) {
      q(Kr, Kr.current, e);
      q(qr, qr.current, e);
    }
    function I(e) {
      P(qr, e);
      if (sa === e) {
        sa = null;
      }
      P(Kr, e);
    }
    function G(e, t) {
      q(qr, qr.current, e);
      q(Kr, t, e);
    }
    function Z(e) {
      P(Kr, e);
      P(qr, e);
      if (sa === e) {
        sa = null;
      }
    }
    function X(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && (n = n.dehydrated, n === null || wv(n) || Nv(n))) {
            return t;
          }
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
          if ((t.flags & 128) !== 0) {
            return t;
          }
        } else if (t.child !== null) {
          t.child.return = t;
          t = t.child;
          continue;
        }
        if (t === e) {
          break;
        }
        while (t.sibling === null) {
          if (t.return === null || t.return === e) {
            return null;
          }
          t = t.return;
        }
        t.sibling.return = t.return;
        t = t.sibling;
      }
      return null;
    }
    function $() {
      var e = _e;
      if (Us === null) {
        Us = [e];
      } else {
        Us.push(e);
      }
    }
    function Q() {
      var e = _e;
      if (Us !== null && (su++, Us[su] !== e)) {
        var t = Se(It);
        if (!LS.has(t) && (LS.add(t), Us !== null)) {
          var n = "";
          for (var s = 0; s <= su; s++) {
            var u = Us[s];
            var d = s === su ? e : u;
            for (u = s + 1 + ". " + u; u.length < 30; ) {
              u += " ";
            }
            u += `${d}
`;
            n += u;
          }
          console.error(`React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
`, t, n);
        }
      }
    }
    function Re(e) {
      if (e != null && !dr(e)) {
        console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", _e, typeof e);
      }
    }
    function ie() {
      var e = Se(It);
      if (!_S.has(e)) {
        _S.add(e);
        console.error("ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.", e);
      }
    }
    function we() {
      throw Error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`);
    }
    function ze(e, t) {
      if (Ap) {
        return false;
      }
      if (t === null) {
        console.error("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", _e);
        return false;
      }
      if (e.length !== t.length) {
        console.error(`The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`, _e, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
      }
      for (var n = 0; n < t.length && n < e.length; n++) {
        if (!Na(e[n], t[n])) {
          return false;
        }
      }
      return true;
    }
    function Ie(e, t, n, s, u, d) {
      au = d;
      It = t;
      Us = e !== null ? e._debugHookTypes : null;
      su = -1;
      Ap = e !== null && e.type !== t.type;
      if (Object.prototype.toString.call(n) === "[object AsyncFunction]" || Object.prototype.toString.call(n) === "[object AsyncGeneratorFunction]") {
        d = Se(It);
        if (!V5.has(d)) {
          V5.add(d);
          console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.", d === null ? "An unknown Component" : "<" + d + ">");
        }
      }
      t.memoizedState = null;
      t.updateQueue = null;
      t.lanes = 0;
      Pe.H = e !== null && e.memoizedState !== null ? M5 : Us !== null ? VS : j5;
      Nd = d = (t.mode & aa) !== Ot;
      var w = D5(n, s, u);
      Nd = false;
      if (mf) {
        w = He(t, n, s, u);
      }
      if (d) {
        tt(true);
        try {
          w = He(t, n, s, u);
        } finally {
          tt(false);
        }
      }
      Le(e, t);
      return w;
    }
    function Le(e, t) {
      t._debugHookTypes = Us;
      if (t.dependencies === null) {
        if (dl !== null) {
          t.dependencies = {
            lanes: 0,
            firstContext: null,
            _debugThenableState: dl
          };
        }
      } else {
        t.dependencies._debugThenableState = dl;
      }
      var n = dl;
      if (yd !== null && mm(yd, t)) {
        if (n === null && Lb !== null && !z5) {
          z5 = true;
          console.error(Lb);
        }
        Lb = yd = null;
      }
      Pe.H = jb;
      n = Yn !== null && Yn.next !== null;
      au = 0;
      Us = _e = er = Yn = It = null;
      su = -1;
      if (e !== null && (e.flags & 1206910976) !== (t.flags & 1206910976)) {
        console.error("Internal React error: Expected static flag was missing. Please notify the React team.");
      }
      _b = false;
      Dp = 0;
      dl = null;
      if (n) {
        throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
      }
      if (e !== null && !Gi) {
        e = e.dependencies;
        if (e !== null && Zc(e)) {
          Gi = true;
        }
      }
      if (Np) {
        Np = false;
        e = true;
      } else {
        e = false;
      }
      if (e) {
        t = Se(t) || "Unknown";
        if (!CS.has(t) && !V5.has(t)) {
          CS.add(t);
          console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.");
        }
      }
    }
    function He(e, t, n, s) {
      It = e;
      var u = 0;
      do {
        if (mf) {
          dl = null;
        }
        Dp = 0;
        mf = false;
        if (u >= Q8) {
          throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
        }
        u += 1;
        Ap = false;
        er = Yn = null;
        if (e.updateQueue != null) {
          var d = e.updateQueue;
          d.lastEffect = null;
          d.events = null;
          d.stores = null;
          if (d.memoCache != null) {
            d.memoCache.index = 0;
          }
        }
        su = -1;
        Pe.H = jS;
        d = D5(t, n, s);
      } while (mf);
      return d;
    }
    function We() {
      var e = Pe.H;
      var t = e.useState()[0];
      t = typeof t.then == "function" ? sn(t) : t;
      e = e.useState()[0];
      if ((Yn !== null ? Yn.memoizedState : null) !== e) {
        It.flags |= 1024;
      }
      return t;
    }
    function Xe() {
      var e = Vb !== 0;
      Vb = 0;
      return e;
    }
    function Ze(e, t, n) {
      t.updateQueue = e.updateQueue;
      t.flags = (t.mode & wo) !== Ot ? t.flags & -805308421 : t.flags & -2053;
      e.lanes &= ~n;
    }
    function Nt(e) {
      if (_b) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          if (t !== null) {
            t.pending = null;
          }
          e = e.next;
        }
        _b = false;
      }
      au = 0;
      Us = er = Yn = It = null;
      su = -1;
      _e = null;
      mf = false;
      Dp = Vb = 0;
      dl = null;
    }
    function at() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      if (er === null) {
        It.memoizedState = er = e;
      } else {
        er = er.next = e;
      }
      return er;
    }
    function dt() {
      if (Yn === null) {
        var e = It.alternate;
        e = e !== null ? e.memoizedState : null;
      } else {
        e = Yn.next;
      }
      var t = er === null ? It.memoizedState : er.next;
      if (t !== null) {
        er = t;
        Yn = e;
      } else {
        if (e === null) {
          throw It.alternate === null ? Error("Update hook called on initial render. This is likely a bug in React. Please file an issue.") : Error("Rendered more hooks than during the previous render.");
        }
        Yn = e;
        e = {
          memoizedState: Yn.memoizedState,
          baseState: Yn.baseState,
          baseQueue: Yn.baseQueue,
          queue: Yn.queue,
          next: null
        };
        if (er === null) {
          It.memoizedState = er = e;
        } else {
          er = er.next = e;
        }
      }
      return er;
    }
    function pt() {
      return {
        lastEffect: null,
        events: null,
        stores: null,
        memoCache: null
      };
    }
    function sn(e) {
      var t = Dp;
      Dp += 1;
      if (dl === null) {
        dl = Dg();
      }
      e = ho(dl, e, t, It);
      t = It;
      if ((er === null ? t.memoizedState : er.next) === null) {
        t = t.alternate;
        Pe.H = t !== null && t.memoizedState !== null ? M5 : j5;
      }
      return e;
    }
    function Wn(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") {
          return sn(e);
        }
        if (e.$$typeof === T6) {
          return;
        }
        if (e.$$typeof === xo) {
          return Un(e);
        }
      }
      throw Error("An unsupported type was passed to use(): " + String(e));
    }
    function Ft(e) {
      var t = null;
      var n = It.updateQueue;
      if (n !== null) {
        t = n.memoCache;
      }
      if (t == null) {
        var s = It.alternate;
        if (s !== null) {
          s = s.updateQueue;
          if (s !== null) {
            s = s.memoCache;
            if (s != null) {
              t = {
                data: s.data.map(function(u) {
                  return u.slice();
                }),
                index: 0
              };
            }
          }
        }
      }
      if (t == null) {
        t = {
          data: [],
          index: 0
        };
      }
      if (n === null) {
        n = pt();
        It.updateQueue = n;
      }
      n.memoCache = t;
      n = t.data[t.index];
      if (n === void 0 || Ap) {
        n = t.data[t.index] = Array(e);
        s = 0;
        for (; s < e; s++) {
          n[s] = A6;
        }
      } else if (n.length !== e) {
        console.error("Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.", n.length, e);
      }
      t.index++;
      return n;
    }
    function ut(e, t) {
      if (typeof t == "function") {
        return t(e);
      } else {
        return t;
      }
    }
    function nt(e, t, n) {
      var s = at();
      if (n !== void 0) {
        var u = n(t);
        if (Nd) {
          tt(true);
          try {
            n(t);
          } finally {
            tt(false);
          }
        }
      } else {
        u = t;
      }
      s.memoizedState = s.baseState = u;
      e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      };
      s.queue = e;
      e = e.dispatch = x0.bind(null, It, e);
      return [s.memoizedState, e];
    }
    function qn(e) {
      var t = dt();
      return Ut(t, Yn, e);
    }
    function Ut(e, t, n) {
      var s = e.queue;
      if (s === null) {
        throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
      }
      s.lastRenderedReducer = n;
      var u = e.baseQueue;
      var d = s.pending;
      if (d !== null) {
        if (u !== null) {
          var w = u.next;
          u.next = d.next;
          d.next = w;
        }
        if (t.baseQueue !== u) {
          console.error("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React.");
        }
        t.baseQueue = u = d;
        s.pending = null;
      }
      d = e.baseState;
      if (u === null) {
        e.memoizedState = d;
      } else {
        t = u.next;
        var N = w = null;
        var L = null;
        var V = t;
        var ae = false;
        do {
          var fe = V.lane & -536870913;
          if (fe !== V.lane ? (Yt & fe) === fe : (au & fe) === fe) {
            var he2 = V.revertLane;
            if (he2 === 0) {
              if (L !== null) {
                L = L.next = {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: V.action,
                  hasEagerState: V.hasEagerState,
                  eagerState: V.eagerState,
                  next: null
                };
              }
              if (fe === cc) {
                ae = true;
              }
            } else if ((au & he2) === he2) {
              V = V.next;
              if (he2 === cc) {
                ae = true;
              }
              continue;
            } else {
              fe = {
                lane: 0,
                revertLane: V.revertLane,
                gesture: null,
                action: V.action,
                hasEagerState: V.hasEagerState,
                eagerState: V.eagerState,
                next: null
              };
              if (L === null) {
                N = L = fe;
                w = d;
              } else {
                L = L.next = fe;
              }
              It.lanes |= he2;
              mc |= he2;
            }
            fe = V.action;
            if (Nd) {
              n(d, fe);
            }
            d = V.hasEagerState ? V.eagerState : n(d, fe);
          } else {
            he2 = {
              lane: fe,
              revertLane: V.revertLane,
              gesture: V.gesture,
              action: V.action,
              hasEagerState: V.hasEagerState,
              eagerState: V.eagerState,
              next: null
            };
            if (L === null) {
              N = L = he2;
              w = d;
            } else {
              L = L.next = he2;
            }
            It.lanes |= fe;
            mc |= fe;
          }
          V = V.next;
        } while (V !== null && V !== t);
        if (L === null) {
          w = d;
        } else {
          L.next = N;
        }
        if (!Na(d, e.memoizedState) && (Gi = true, ae && (n = uf, n !== null))) {
          throw n;
        }
        e.memoizedState = d;
        e.baseState = w;
        e.baseQueue = L;
        s.lastRenderedState = d;
      }
      if (u === null) {
        s.lanes = 0;
      }
      return [e.memoizedState, s.dispatch];
    }
    function cn(e) {
      var t = dt();
      var n = t.queue;
      if (n === null) {
        throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
      }
      n.lastRenderedReducer = e;
      var s = n.dispatch;
      var u = n.pending;
      var d = t.memoizedState;
      if (u !== null) {
        n.pending = null;
        var w = u = u.next;
        do {
          d = e(d, w.action);
          w = w.next;
        } while (w !== u);
        if (!Na(d, t.memoizedState)) {
          Gi = true;
        }
        t.memoizedState = d;
        if (t.baseQueue === null) {
          t.baseState = d;
        }
        n.lastRenderedState = d;
      }
      return [d, s];
    }
    function Bn(e, t, n) {
      var s = It;
      var u = at();
      if (an) {
        if (n === void 0) {
          throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
        }
        var d = n();
        if (!ff && d !== n()) {
          console.error("The result of getServerSnapshot should be cached to avoid an infinite loop");
          ff = true;
        }
      } else {
        d = t();
        if (!ff) {
          n = t();
          if (!Na(d, n)) {
            console.error("The result of getSnapshot should be cached to avoid an infinite loop");
            ff = true;
          }
        }
        if ($n === null) {
          throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        }
        if ((Yt & 127) === 0) {
          xr(s, t, d);
        }
      }
      u.memoizedState = d;
      n = {
        value: d,
        getSnapshot: t
      };
      u.queue = n;
      Wl(lr.bind(null, s, n, e), [e]);
      s.flags |= 2048;
      Sr(Gs | oa, {
        destroy: void 0
      }, ui.bind(null, s, n, d, t), null);
      return d;
    }
    function Ri(e, t, n) {
      var s = It;
      var u = dt();
      var d = an;
      if (d) {
        if (n === void 0) {
          throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
        }
        n = n();
      } else {
        n = t();
        if (!ff) {
          var w = t();
          if (!Na(n, w)) {
            console.error("The result of getSnapshot should be cached to avoid an infinite loop");
            ff = true;
          }
        }
      }
      if (w = !Na((Yn || u).memoizedState, n)) {
        u.memoizedState = n;
        Gi = true;
      }
      u = u.queue;
      var N = lr.bind(null, s, u, e);
      Tn(2048, oa, N, [e]);
      e = u.getSnapshot !== t || w || er !== null && (er.memoizedState.tag & Gs) !== Ep;
      Sr(e ? Gs | oa : oa, {
        destroy: void 0
      }, ui.bind(null, s, u, n, t), null);
      if (e) {
        s.flags |= 2048;
        if ($n === null) {
          throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        }
        if (!d && (au & 127) === 0) {
          xr(s, t, n);
        }
      }
      return n;
    }
    function xr(e, t, n) {
      e.flags |= 16384;
      e = {
        getSnapshot: t,
        value: n
      };
      t = It.updateQueue;
      if (t === null) {
        t = pt();
        It.updateQueue = t;
        t.stores = [e];
      } else {
        n = t.stores;
        if (n === null) {
          t.stores = [e];
        } else {
          n.push(e);
        }
      }
    }
    function ui(e, t, n, s) {
      t.value = n;
      t.getSnapshot = s;
      if (wr(t)) {
        Li(e);
      }
    }
    function lr(e, t, n) {
      return n(function() {
        if (wr(t)) {
          ns(2, "updateSyncExternalStore()", e);
          Li(e);
        }
      });
    }
    function wr(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Na(e, n);
      } catch {
        return true;
      }
    }
    function Li(e) {
      var t = mi(e, 2);
      if (t !== null) {
        Ei(t, e, 2);
      }
    }
    function gn(e) {
      var t = at();
      if (typeof e == "function") {
        var n = e;
        e = n();
        if (Nd) {
          tt(true);
          try {
            n();
          } finally {
            tt(false);
          }
        }
      }
      t.memoizedState = t.baseState = e;
      t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ut,
        lastRenderedState: e
      };
      return t;
    }
    function En(e) {
      e = gn(e);
      var t = e.queue;
      var n = Rm.bind(null, It, t);
      t.dispatch = n;
      return [e.memoizedState, n];
    }
    function ai(e) {
      var t = at();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      t.queue = n;
      t = Sh.bind(null, It, true, n);
      n.dispatch = t;
      return [e, t];
    }
    function An(e, t) {
      var n = dt();
      return $i(n, Yn, e, t);
    }
    function $i(e, t, n, s) {
      e.baseState = n;
      return Ut(e, Yn, typeof s == "function" ? s : ut);
    }
    function Pa(e, t) {
      var n = dt();
      if (Yn !== null) {
        return $i(n, Yn, e, t);
      } else {
        n.baseState = e;
        return [e, n.queue.dispatch];
      }
    }
    function Si(e, t, n, s, u) {
      if (Eh(e)) {
        throw Error("Cannot update action state while rendering.");
      }
      e = t.action;
      if (e !== null) {
        var d = {
          payload: u,
          action: e,
          next: null,
          isTransition: true,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(w) {
            d.listeners.push(w);
          }
        };
        if (Pe.T !== null) {
          n(true);
        } else {
          d.isTransition = false;
        }
        s(d);
        n = t.pending;
        if (n === null) {
          d.next = t.pending = d;
          Fr(t, d);
        } else {
          d.next = n.next;
          t.pending = n.next = d;
        }
      }
    }
    function Fr(e, t) {
      var n = t.action;
      var s = t.payload;
      var u = e.state;
      if (t.isTransition) {
        var d = Pe.T;
        var w = {
          types: d !== null ? d.types : null,
          _updatedFibers: /* @__PURE__ */ new Set()
        };
        Pe.T = w;
        try {
          var N = n(u, s);
          var L = Pe.S;
          if (L !== null) {
            L(w, N);
          }
          _n(e, t, N);
        } catch (V) {
          Ir(e, t, V);
        } finally {
          if (d !== null && w.types !== null) {
            if (d.types !== null && d.types !== w.types) {
              console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React.");
            }
            d.types = w.types;
          }
          Pe.T = d;
          if (d === null && w._updatedFibers) {
            e = w._updatedFibers.size;
            w._updatedFibers.clear();
            if (e > 10) {
              console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.");
            }
          }
        }
      } else {
        try {
          w = n(u, s);
          _n(e, t, w);
        } catch (V) {
          Ir(e, t, V);
        }
      }
    }
    function _n(e, t, n) {
      if (n !== null && typeof n == "object" && typeof n.then == "function") {
        Pe.asyncTransitions++;
        n.then($o, $o);
        n.then(function(s) {
          Ci(e, t, s);
        }, function(s) {
          return Ir(e, t, s);
        });
        if (!t.isTransition) {
          console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.");
        }
      } else {
        Ci(e, t, n);
      }
    }
    function Ci(e, t, n) {
      t.status = "fulfilled";
      t.value = n;
      Nr(t);
      e.state = n;
      t = e.pending;
      if (t !== null) {
        n = t.next;
        if (n === t) {
          e.pending = null;
        } else {
          n = n.next;
          t.next = n;
          Fr(e, n);
        }
      }
    }
    function Ir(e, t, n) {
      var s = e.pending;
      e.pending = null;
      if (s !== null) {
        s = s.next;
        do {
          t.status = "rejected";
          t.reason = n;
          Nr(t);
          t = t.next;
        } while (t !== s);
      }
      e.action = null;
    }
    function Nr(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) {
        (0, e[t])();
      }
    }
    function na(e, t) {
      return t;
    }
    function Xi(e, t) {
      if (an) {
        var n = $n.formState;
        if (n !== null) {
          e: {
            var s = It;
            if (an) {
              if (Xn) {
                t: {
                  for (var u = Xn, d = Is; u.nodeType !== 8; ) {
                    if (!d) {
                      u = null;
                      break t;
                    }
                    u = ls(u.nextSibling);
                    if (u === null) {
                      u = null;
                      break t;
                    }
                  }
                  d = u.data;
                  u = d === oy || d === yE ? u : null;
                }
                if (u) {
                  Xn = ls(u.nextSibling);
                  s = u.data === oy;
                  break e;
                }
              }
              Gn(s);
            }
            s = false;
          }
          if (s) {
            t = n[0];
          }
        }
      }
      n = at();
      n.memoizedState = n.baseState = t;
      s = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: na,
        lastRenderedState: t
      };
      n.queue = s;
      n = Rm.bind(null, It, s);
      s.dispatch = n;
      s = gn(false);
      d = Sh.bind(null, It, false, s.queue);
      s = at();
      u = {
        state: t,
        dispatch: null,
        action: e,
        pending: null
      };
      s.queue = u;
      n = Si.bind(null, It, u, d, n);
      u.dispatch = n;
      s.memoizedState = e;
      return [t, n, false];
    }
    function ur(e) {
      var t = dt();
      return ia(t, Yn, e);
    }
    function ia(e, t, n) {
      t = Ut(e, t, na)[0];
      e = qn(ut)[0];
      if (typeof t == "object" && t !== null && typeof t.then == "function") {
        try {
          var s = sn(t);
        } catch (w) {
          throw w === cf ? zb : w;
        }
      } else {
        s = t;
      }
      t = dt();
      var u = t.queue;
      var d = u.dispatch;
      if (n !== t.memoizedState) {
        It.flags |= 2048;
        Sr(Gs | oa, {
          destroy: void 0
        }, Kn.bind(null, u, n), null);
      }
      return [s, d, e];
    }
    function Kn(e, t) {
      e.action = t;
    }
    function kr(e) {
      var t = dt();
      var n = Yn;
      if (n !== null) {
        return ia(t, n, e);
      }
      dt();
      t = t.memoizedState;
      n = dt();
      var s = n.queue.dispatch;
      n.memoizedState = e;
      return [t, s, false];
    }
    function Sr(e, t, n, s) {
      e = {
        tag: e,
        create: n,
        deps: s,
        inst: t,
        next: null
      };
      t = It.updateQueue;
      if (t === null) {
        t = pt();
        It.updateQueue = t;
      }
      n = t.lastEffect;
      if (n === null) {
        t.lastEffect = e.next = e;
      } else {
        s = n.next;
        n.next = e;
        e.next = s;
        t.lastEffect = e;
      }
      return e;
    }
    function mo(e) {
      var t = at();
      e = {
        current: e
      };
      return t.memoizedState = e;
    }
    function Hr(e, t, n, s) {
      var u = at();
      It.flags |= e;
      u.memoizedState = Sr(Gs | t, {
        destroy: void 0
      }, n, s === void 0 ? null : s);
    }
    function Tn(e, t, n, s) {
      var u = dt();
      s = s === void 0 ? null : s;
      var d = u.memoizedState.inst;
      if (Yn !== null && s !== null && ze(s, Yn.memoizedState.deps)) {
        u.memoizedState = Sr(t, d, n, s);
      } else {
        It.flags |= e;
        u.memoizedState = Sr(Gs | t, d, n, s);
      }
    }
    function Wl(e, t) {
      if ((It.mode & wo) !== Ot) {
        Hr(545261568, oa, e, t);
      } else {
        Hr(8390656, oa, e, t);
      }
    }
    function ym(e) {
      It.flags |= 4;
      var t = It.updateQueue;
      if (t === null) {
        t = pt();
        It.updateQueue = t;
        t.events = [e];
      } else {
        var n = t.events;
        if (n === null) {
          t.events = [e];
        } else {
          n.push(e);
        }
      }
    }
    function Fu(e) {
      var t = at();
      var n = {
        impl: e
      };
      t.memoizedState = n;
      return function() {
        if ((wn & fr) !== Rr) {
          throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
        }
        return n.impl.apply(void 0, arguments);
      };
    }
    function Yo(e) {
      var t = dt().memoizedState;
      ym({
        ref: t,
        nextImpl: e
      });
      return function() {
        if ((wn & fr) !== Rr) {
          throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
        }
        return t.impl.apply(void 0, arguments);
      };
    }
    function xm(e, t) {
      var n = 4194308;
      if ((It.mode & wo) !== Ot) {
        n |= 268435456;
      }
      return Hr(n, ds, e, t);
    }
    function Lg(e, t) {
      if (typeof t == "function") {
        e = e();
        var n = t(e);
        return function() {
          if (typeof n == "function") {
            n();
          } else {
            t(null);
          }
        };
      }
      if (t != null) {
        if (!t.hasOwnProperty("current")) {
          console.error("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(t).join(", ") + "}");
        }
        e = e();
        t.current = e;
        return function() {
          t.current = null;
        };
      }
    }
    function id(e, t, n) {
      if (typeof t != "function") {
        console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      }
      n = n != null ? n.concat([e]) : null;
      var s = 4194308;
      if ((It.mode & wo) !== Ot) {
        s |= 268435456;
      }
      Hr(s, ds, Lg.bind(null, t, e), n);
    }
    function rs(e, t, n) {
      if (typeof t != "function") {
        console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      }
      n = n != null ? n.concat([e]) : null;
      Tn(4, ds, Lg.bind(null, t, e), n);
    }
    function wm(e, t) {
      at().memoizedState = [e, t === void 0 ? null : t];
      return e;
    }
    function wh(e, t) {
      var n = dt();
      t = t === void 0 ? null : t;
      var s = n.memoizedState;
      if (t !== null && ze(t, s[1])) {
        return s[0];
      } else {
        n.memoizedState = [e, t];
        return e;
      }
    }
    function Nm(e, t) {
      var n = at();
      t = t === void 0 ? null : t;
      var s = e();
      if (Nd) {
        tt(true);
        try {
          e();
        } finally {
          tt(false);
        }
      }
      n.memoizedState = [s, t];
      return s;
    }
    function rd(e, t) {
      var n = dt();
      t = t === void 0 ? null : t;
      var s = n.memoizedState;
      if (t !== null && ze(t, s[1])) {
        return s[0];
      }
      s = e();
      if (Nd) {
        tt(true);
        try {
          e();
        } finally {
          tt(false);
        }
      }
      n.memoizedState = [s, t];
      return s;
    }
    function Iu(e, t) {
      var n = at();
      return Hu(n, e, t);
    }
    function km(e, t) {
      var n = dt();
      return Nh(n, Yn.memoizedState, e, t);
    }
    function Sm(e, t) {
      var n = dt();
      if (Yn === null) {
        return Hu(n, e, t);
      } else {
        return Nh(n, Yn.memoizedState, e, t);
      }
    }
    function Hu(e, t, n) {
      if (n === void 0 || (au & 1073741824) !== 0 && (Yt & 261930) === 0) {
        return e.memoizedState = t;
      } else {
        e.memoizedState = n;
        e = RN();
        It.lanes |= e;
        mc |= e;
        return n;
      }
    }
    function Nh(e, t, n, s) {
      if (Na(n, t)) {
        return n;
      } else if (hc.current !== null) {
        e = Hu(e, n, s);
        if (!Na(e, t)) {
          Gi = true;
        }
        return e;
      } else if ((au & 106) === 0 || (au & 1073741824) !== 0 && (Yt & 261930) === 0) {
        Gi = true;
        return e.memoizedState = n;
      } else {
        e = RN();
        It.lanes |= e;
        mc |= e;
        return t;
      }
    }
    function $o() {
      Pe.asyncTransitions--;
    }
    function Em(e, t, n, s, u) {
      var d = Ln.p;
      Ln.p = d !== 0 && d < ol ? d : ol;
      var w = Pe.T;
      var N = {
        types: w !== null ? w.types : null,
        _updatedFibers: /* @__PURE__ */ new Set()
      };
      Pe.T = N;
      Sh(e, false, t, n);
      try {
        var L = u();
        var V = Pe.S;
        if (V !== null) {
          V(N, L);
        }
        if (L !== null && typeof L == "object" && typeof L.then == "function") {
          Pe.asyncTransitions++;
          L.then($o, $o);
          var ae = y0(L, s);
          od(e, t, ae, ss(e));
        } else {
          od(e, t, s, ss(e));
        }
      } catch (fe) {
        od(e, t, {
          then: function() {
          },
          status: "rejected",
          reason: fe
        }, ss(e));
      } finally {
        Ln.p = d;
        if (w !== null && N.types !== null) {
          if (w.types !== null && w.types !== N.types) {
            console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React.");
          }
          w.types = N.types;
        }
        Pe.T = w;
        if (w === null && N._updatedFibers) {
          e = N._updatedFibers.size;
          N._updatedFibers.clear();
          if (e > 10) {
            console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.");
          }
        }
      }
    }
    function Dm(e, t, n, s) {
      if (e.tag !== 5) {
        throw Error("Expected the form instance to be a HostComponent. This is a bug in React.");
      }
      var u = ad(e).queue;
      ch(e);
      Em(e, u, t, jd, n === null ? y : function() {
        Am(e);
        return n(s);
      });
    }
    function ad(e) {
      var t = e.memoizedState;
      if (t !== null) {
        return t;
      }
      t = {
        memoizedState: jd,
        baseState: jd,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ut,
          lastRenderedState: jd
        },
        next: null
      };
      var n = {};
      t.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ut,
          lastRenderedState: n
        },
        next: null
      };
      e.memoizedState = t;
      e = e.alternate;
      if (e !== null) {
        e.memoizedState = t;
      }
      return t;
    }
    function Am(e) {
      if (Pe.T === null) {
        console.error("requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.");
      }
      var t = ad(e);
      if (t.next === null) {
        t = e.alternate.memoizedState;
      }
      od(e, t.next.queue, {}, ss(e));
    }
    function sd() {
      var e = gn(false);
      e = Em.bind(null, It, e.queue, true, false);
      at().memoizedState = e;
      return [false, e];
    }
    function po() {
      var e = qn(ut)[0];
      var t = dt().memoizedState;
      return [typeof e == "boolean" ? e : sn(e), t];
    }
    function Tm() {
      var e = cn(ut)[0];
      var t = dt().memoizedState;
      return [typeof e == "boolean" ? e : sn(e), t];
    }
    function Xo() {
      return Un(zf);
    }
    function zm() {
      var e = at();
      var t = $n.identifierPrefix;
      if (an) {
        var n = tu;
        var s = eu;
        n = (s & ~(1 << 32 - ya(s) - 1)).toString(32) + n;
        t = "_" + t + "R_" + n;
        n = Vb++;
        if (n > 0) {
          t += "H" + n.toString(32);
        }
        t += "_";
      } else {
        n = J8++;
        t = "_" + t + "r_" + n.toString(32) + "_";
      }
      return e.memoizedState = t;
    }
    function kh() {
      return at().memoizedState = Gu.bind(null, It);
    }
    function Gu(e, t) {
      for (var n = e.return; n !== null; ) {
        switch (n.tag) {
          case 24:
          case 3:
            var s = ss(n);
            var u = Ko(s);
            var d = Zo(n, u, s);
            if (d !== null) {
              ns(s, "refresh()", e);
              Ei(d, n, s);
              ed(d, n, s);
            }
            e = ju();
            if (t != null && d !== null) {
              console.error("The seed argument is not enabled outside experimental channels.");
            }
            u.payload = {
              cache: e
            };
            return;
        }
        n = n.return;
      }
    }
    function x0(e, t, n) {
      var s = arguments;
      if (typeof s[3] == "function") {
        console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().");
      }
      s = ss(e);
      var u = {
        lane: s,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: false,
        eagerState: null,
        next: null
      };
      if (Eh(e)) {
        Uu(t, u);
      } else {
        u = Ho(e, t, u, s);
        if (u !== null) {
          ns(s, "dispatch()", e);
          Ei(u, e, s);
          Dh(u, t, s);
        }
      }
    }
    function Rm(e, t, n) {
      var s = arguments;
      if (typeof s[3] == "function") {
        console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().");
      }
      s = ss(e);
      if (od(e, t, n, s)) {
        ns(s, "setState()", e);
      }
    }
    function od(e, t, n, s) {
      var u = {
        lane: s,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: false,
        eagerState: null,
        next: null
      };
      if (Eh(e)) {
        Uu(t, u);
      } else {
        var d = e.alternate;
        if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = t.lastRenderedReducer, d !== null)) {
          var w = Pe.H;
          Pe.H = Eo;
          try {
            var N = t.lastRenderedState;
            var L = d(N, n);
            u.hasEagerState = true;
            u.eagerState = L;
            if (Na(L, N)) {
              Io(e, t, u, 0);
              if ($n === null) {
                ks();
              }
              return false;
            }
          } catch {
          } finally {
            Pe.H = w;
          }
        }
        n = Ho(e, t, u, s);
        if (n !== null) {
          Ei(n, e, s);
          Dh(n, t, s);
          return true;
        }
      }
      return false;
    }
    function Sh(e, t, n, s) {
      if (Pe.T === null && cc === 0) {
        console.error("An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition.");
      }
      s = {
        lane: 2,
        revertLane: lv(),
        gesture: null,
        action: s,
        hasEagerState: false,
        eagerState: null,
        next: null
      };
      if (Eh(e)) {
        if (t) {
          throw Error("Cannot update optimistic state while rendering.");
        }
        console.error("Cannot call startTransition while rendering.");
      } else {
        t = Ho(e, n, s, 2);
        if (t !== null) {
          ns(2, "setOptimistic()", e);
          Ei(t, e, 2);
        }
      }
    }
    function Eh(e) {
      var t = e.alternate;
      return e === It || t !== null && t === It;
    }
    function Uu(e, t) {
      mf = _b = true;
      var n = e.pending;
      if (n === null) {
        t.next = t;
      } else {
        t.next = n.next;
        n.next = t;
      }
      e.pending = t;
    }
    function Dh(e, t, n) {
      if ((n & 4194048) !== 0) {
        var s = t.lanes;
        s &= e.pendingLanes;
        n |= s;
        t.lanes = n;
        Me(e, n);
      }
    }
    function Wu(e) {
      if (e !== null && typeof e != "function") {
        var t = String(e);
        if (!qS.has(t)) {
          qS.add(t);
          console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", e);
        }
      }
    }
    function as(e, t, n, s) {
      var u = e.memoizedState;
      var d = n(s, u);
      if (e.mode & aa) {
        tt(true);
        try {
          d = n(s, u);
        } finally {
          tt(false);
        }
      }
      if (d === void 0) {
        t = xe(t) || "Component";
        if (!HS.has(t)) {
          HS.add(t);
          console.error("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", t);
        }
      }
      u = d == null ? u : nn({}, u, d);
      e.memoizedState = u;
      if (e.lanes === 0) {
        e.updateQueue.baseState = u;
      }
    }
    function go(e, t, n, s, u, d, w) {
      var N = e.stateNode;
      if (typeof N.shouldComponentUpdate == "function") {
        n = N.shouldComponentUpdate(s, d, w);
        if (e.mode & aa) {
          tt(true);
          try {
            n = N.shouldComponentUpdate(s, d, w);
          } finally {
            tt(false);
          }
        }
        if (n === void 0) {
          console.error("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", xe(t) || "Component");
        }
        return n;
      }
      if (t.prototype && t.prototype.isPureReactComponent) {
        return !Fe(n, s) || !Fe(u, d);
      } else {
        return true;
      }
    }
    function bo(e, t, n, s) {
      var u = t.state;
      if (typeof t.componentWillReceiveProps == "function") {
        t.componentWillReceiveProps(n, s);
      }
      if (typeof t.UNSAFE_componentWillReceiveProps == "function") {
        t.UNSAFE_componentWillReceiveProps(n, s);
      }
      if (t.state !== u) {
        e = Se(e) || "Component";
        if (!BS.has(e)) {
          BS.add(e);
          console.error("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", e);
        }
        B5.enqueueReplaceState(t, t.state, null);
      }
    }
    function Cs(e, t) {
      var n = t;
      if ("ref" in t) {
        n = {};
        for (var s in t) {
          if (s !== "ref") {
            n[s] = t[s];
          }
        }
      }
      if (e = e.defaultProps) {
        if (n === t) {
          n = nn({}, n);
        }
        for (var u in e) {
          if (n[u] === void 0) {
            n[u] = e[u];
          }
        }
      }
      return n;
    }
    function Ah(e) {
      d5(e);
      console.warn(`%s

%s
`, pf ? "An error occurred in the <" + pf + "> component." : "An error occurred in one of your React components.", `Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://react.dev/link/error-boundaries to learn more about error boundaries.`);
    }
    function Lm(e) {
      var t = pf ? "The above error occurred in the <" + pf + "> component." : "The above error occurred in one of your React components.";
      var n = "React will try to recreate this component tree from scratch using the error boundary you provided, " + ((P5 || "Anonymous") + ".");
      if (typeof e == "object" && e !== null && typeof e.environmentName == "string") {
        var s = e.environmentName;
        e = [`%o

%s

%s
`, e, t, n].slice(0);
        if (typeof e[0] == "string") {
          e.splice(0, 1, zE + " " + e[0], RE, h1 + s + h1, LE);
        } else {
          e.splice(0, 0, zE, RE, h1 + s + h1, LE);
        }
        e.unshift(console);
        s = xR.apply(console.error, e);
        s();
      } else {
        console.error(`%o

%s

%s
`, e, t, n);
      }
    }
    function Cg(e) {
      d5(e);
    }
    function qu(e, t) {
      try {
        pf = t.source ? Se(t.source) : null;
        P5 = null;
        var n = t.value;
        if (Pe.actQueue !== null) {
          Pe.thrownErrors.push(n);
        } else {
          var s = e.onUncaughtError;
          s(n, {
            componentStack: t.stack
          });
        }
      } catch (u) {
        setTimeout(function() {
          throw u;
        });
      }
    }
    function Th(e, t, n) {
      try {
        pf = n.source ? Se(n.source) : null;
        P5 = Se(t);
        var s = e.onCaughtError;
        s(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null
        });
      } catch (u) {
        setTimeout(function() {
          throw u;
        });
      }
    }
    function w0(e, t, n) {
      n = Ko(n);
      n.tag = L5;
      n.payload = {
        element: null
      };
      n.callback = function() {
        Ge(t.source, qu, e, t);
      };
      return n;
    }
    function N0(e) {
      e = Ko(e);
      e.tag = L5;
      return e;
    }
    function k0(e, t, n, s) {
      var u = n.type.getDerivedStateFromError;
      if (typeof u == "function") {
        var d = s.value;
        e.payload = function() {
          return u(d);
        };
        e.callback = function() {
          oo(n);
          Ge(s.source, Th, t, n, s);
        };
      }
      var w = n.stateNode;
      if (w !== null && typeof w.componentDidCatch == "function") {
        e.callback = function() {
          oo(n);
          Ge(s.source, Th, t, n, s);
          if (typeof u != "function") {
            if (gc === null) {
              gc = /* @__PURE__ */ new Set([this]);
            } else {
              gc.add(this);
            }
          }
          Z8(this, s);
          if (typeof u != "function") {
            if ((n.lanes & 2) === 0) {
              console.error("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", Se(n) || "Unknown");
            }
          }
        };
      }
    }
    function W7(e, t, n, s, u) {
      n.flags |= 32768;
      if (sl) {
        Om(e, u);
      }
      if (s !== null && typeof s == "object" && typeof s.then == "function") {
        t = n.alternate;
        if (t !== null) {
          Wo(t, n, u, true);
        }
        if (an) {
          ul = true;
        }
        n = qr.current;
        if (n !== null) {
          switch (n.tag) {
            case 31:
            case 13:
            case 19:
              if (sa === null) {
                qg();
              } else if (n.alternate === null && bi === ou) {
                bi = Ib;
              }
              n.flags &= -257;
              n.flags |= 65536;
              n.lanes = u;
              if (s === Rb) {
                n.flags |= 16384;
              } else {
                t = n.updateQueue;
                if (t === null) {
                  n.updateQueue = /* @__PURE__ */ new Set([s]);
                } else {
                  t.add(s);
                }
                rv(e, s, u);
              }
              return false;
            case 22:
              n.flags |= 65536;
              if (s === Rb) {
                n.flags |= 16384;
              } else {
                t = n.updateQueue;
                if (t === null) {
                  t = {
                    transitions: null,
                    markerInstances: null,
                    retryQueue: /* @__PURE__ */ new Set([s])
                  };
                  n.updateQueue = t;
                } else {
                  n = t.retryQueue;
                  if (n === null) {
                    t.retryQueue = /* @__PURE__ */ new Set([s]);
                  } else {
                    n.add(s);
                  }
                }
                rv(e, s, u);
              }
              return false;
          }
          throw Error("Unexpected Suspense handler tag (" + n.tag + "). This is a bug in React.");
        }
        rv(e, s, u);
        qg();
        return false;
      }
      if (an) {
        ul = true;
        t = qr.current;
        if (t !== null) {
          if (t.tag === 19) {
            console.error("SuspenseList should never catch while hydrating. This is a bug in React.");
          }
          if ((t.flags & 65536) === 0) {
            t.flags |= 256;
          }
          t.flags |= 65536;
          t.lanes = u;
          if (s !== b5) {
            Vu(Oi(Error("There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.", {
              cause: s
            }), n));
          }
        } else {
          if (s !== b5) {
            Vu(Oi(Error("There was an error while hydrating but React was able to recover by instead client rendering the entire root.", {
              cause: s
            }), n));
          }
          e = e.current.alternate;
          e.flags |= 65536;
          u &= -u;
          e.lanes |= u;
          s = Oi(s, n);
          u = w0(e.stateNode, s, u);
          vh(e, u);
          if (bi !== fc) {
            bi = Sd;
          }
        }
        return false;
      }
      var d = Oi(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.", {
        cause: s
      }), n);
      if (jp === null) {
        jp = [d];
      } else {
        jp.push(d);
      }
      if (bi !== fc) {
        bi = Sd;
      }
      if (t === null) {
        return true;
      }
      s = Oi(s, n);
      n = t;
      do {
        switch (n.tag) {
          case 3:
            n.flags |= 65536;
            e = u & -u;
            n.lanes |= e;
            e = w0(n.stateNode, s, e);
            vh(n, e);
            return false;
          case 1:
            t = n.type;
            d = n.stateNode;
            if ((n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (gc === null || !gc.has(d)))) {
              n.flags |= 65536;
              u &= -u;
              n.lanes |= u;
              u = N0(u);
              k0(u, e, n, s);
              vh(n, u);
              return false;
            }
            break;
          case 22:
            if (n.memoizedState !== null) {
              n.flags |= 65536;
              return false;
            }
        }
        n = n.return;
      } while (n !== null);
      return false;
    }
    function cr(e, t, n, s) {
      t.child = e === null ? DS(t, null, n, s) : wd(t, e.child, n, s);
    }
    function _w(e, t, n, s, u) {
      n = n.render;
      var d = Pi(n);
      if (d !== n) {
        n = d;
        if (e !== null) {
          Gi = true;
        }
      }
      d = t.ref;
      if ("ref" in s) {
        var w = {};
        for (var N in s) {
          if (N !== "ref") {
            w[N] = s[N];
          }
        }
      } else {
        w = s;
      }
      qo(t);
      s = Ie(e, t, n, w, d, u);
      N = Xe();
      if (e !== null && !Gi) {
        Ze(e, t, u);
        return ql(e, t, u);
      } else {
        if (an && N) {
          _a(t);
        }
        t.flags |= 1;
        cr(e, t, s, u);
        return t.child;
      }
    }
    function Vw(e, t, n, s, u) {
      if (e === null) {
        var d = n.type;
        if (typeof d == "function" && !uo(d) && d.defaultProps === void 0 && n.compare === null) {
          n = Pi(d);
          t.tag = 15;
          t.type = n;
          E0(t, d);
          return jw(e, t, n, s, u);
        } else {
          e = Ca(n.type, null, s, t, t.mode, u);
          e.ref = t.ref;
          e.return = t;
          return t.child = e;
        }
      }
      d = e.child;
      if (!L0(e, u)) {
        var w = d.memoizedProps;
        n = n.compare;
        n = n !== null ? n : Fe;
        if (n(w, s) && e.ref === t.ref) {
          return ql(e, t, u);
        }
      }
      t.flags |= 1;
      e = Cn(d, s);
      e.ref = t.ref;
      e.return = t;
      return t.child = e;
    }
    function jw(e, t, n, s, u) {
      if (e !== null) {
        var d = e.memoizedProps;
        if (Fe(d, s) && e.ref === t.ref && t.type === e.type) {
          Gi = false;
          t.pendingProps = s = d;
          if (L0(e, u)) {
            if ((e.flags & 131072) !== 0) {
              Gi = true;
            }
          } else {
            t.lanes = e.lanes;
            return ql(e, t, u);
          }
        }
      }
      return S0(e, t, n, s, u);
    }
    function Mw(e, t, n, s) {
      var u = s.children;
      var d = e !== null ? e.memoizedState : null;
      if (e === null && t.stateNode === null) {
        t.stateNode = {
          _visibility: op,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null
        };
      }
      if (s.mode === "hidden") {
        if ((t.flags & 128) !== 0) {
          d = d !== null ? d.baseLanes | n : n;
          if (e !== null) {
            s = t.child = e.child;
            u = 0;
            while (s !== null) {
              u = u | s.lanes | s.childLanes;
              s = s.sibling;
            }
            s = u & ~d;
          } else {
            s = 0;
            t.child = null;
          }
          return Bw(e, t, d, n, s);
        }
        if ((n & 536870912) !== 0) {
          t.memoizedState = {
            baseLanes: 0,
            cachePool: null
          };
          if (e !== null) {
            hh(t, d !== null ? d.cachePool : null);
          }
          if (d !== null) {
            Rg(t, d);
          } else {
            xh(t);
          }
          z(t);
        } else {
          s = t.lanes = 536870912;
          return Bw(e, t, d !== null ? d.baseLanes | n : n, n, s);
        }
      } else if (d !== null) {
        hh(t, d.cachePool);
        Rg(t, d);
        j(t);
        t.memoizedState = null;
      } else {
        if (e !== null) {
          hh(t, null);
        }
        xh(t);
        j(t);
      }
      cr(e, t, u, n);
      return t.child;
    }
    function Cm(e, t) {
      if ((e === null || e.tag !== 22) && t.stateNode === null) {
        t.stateNode = {
          _visibility: op,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null
        };
      }
      return t.sibling;
    }
    function Bw(e, t, n, s, u) {
      var d = dh();
      d = d === null ? null : {
        parent: Qi._currentValue,
        pool: d
      };
      t.memoizedState = {
        baseLanes: n,
        cachePool: d
      };
      if (e !== null) {
        hh(t, null);
      }
      xh(t);
      z(t);
      if (e !== null) {
        Wo(e, t, s, true);
      }
      t.childLanes = u;
      return null;
    }
    function _g(e, t) {
      var n = t.hidden;
      if (n !== void 0) {
        console.error(`<Activity> doesn't accept a hidden prop. Use mode="hidden" instead.
- <Activity %s>
+ <Activity %s>`, n === true ? "hidden" : n === false ? "hidden={false}" : "hidden={...}", n ? 'mode="hidden"' : 'mode="visible"');
      }
      t = Vg({
        mode: t.mode,
        children: t.children
      }, e.mode);
      t.ref = e.ref;
      e.child = t;
      t.return = e;
      return t;
    }
    function Pw(e, t, n) {
      wd(t, e.child, null, n);
      e = _g(t, t.pendingProps);
      e.flags |= 2;
      I(t);
      t.memoizedState = null;
      return e;
    }
    function q7(e, t, n) {
      var s = t.pendingProps;
      var u = (t.flags & 128) !== 0;
      t.flags &= -129;
      if (e === null) {
        if (an) {
          if (s.mode === "hidden") {
            e = _g(t, s);
            t.lanes = 536870912;
            e.memoizedState = {
              baseLanes: 0,
              cachePool: null
            };
            return Cm(null, e);
          }
          D(t);
          if (e = Xn) {
            n = T2(e, Is);
            n = n !== null && n.data === Ld ? n : null;
            if (n !== null) {
              s = {
                dehydrated: n,
                treeContext: Hl(),
                retryLane: 536870912,
                hydrationErrors: null
              };
              t.memoizedState = s;
              s = _u(n);
              s.return = t;
              t.child = s;
              Dr = t;
              Xn = null;
            }
          } else {
            n = null;
          }
          if (n === null) {
            ri(t, e);
            throw Gn(t);
          }
          t.lanes = 536870912;
          return null;
        }
        return _g(t, s);
      }
      var d = e.memoizedState;
      if (d !== null) {
        var w = d.dehydrated;
        D(t);
        if (u) {
          if (t.flags & 256) {
            t.flags &= -257;
            t = Pw(e, t, n);
          } else if (t.memoizedState !== null) {
            t.child = e.child;
            t.flags |= 128;
            t = null;
          } else {
            throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
          }
        } else {
          Mn();
          if ((n & 536870912) !== 0) {
            Wg(t);
          }
          if (!Gi) {
            Wo(e, t, n, false);
          }
          u = (n & e.childLanes) !== 0;
          if (Gi || u) {
            if (hc.current === null) {
              s = $n;
              if (s !== null && (w = Ue(s, n), w !== 0 && w !== d.retryLane)) {
                d.retryLane = w;
                mi(e, w);
                Ei(s, e, w);
                throw O5;
              }
              qg();
            }
            t = Pw(e, t, n);
          } else {
            e = d.treeContext;
            Xn = ls(w.nextSibling);
            Dr = t;
            an = true;
            ac = null;
            ul = false;
            cs = null;
            Is = false;
            if (e !== null) {
              sr(t, e);
            }
            t = _g(t, s);
            t.flags |= 134221824;
          }
        }
        return t;
      }
      d = e.child;
      s = {
        mode: s.mode,
        children: s.children
      };
      if ((n & 536870912) !== 0 && (n & e.lanes) !== 0) {
        Wg(t);
      }
      e = Cn(d, s);
      e.ref = t.ref;
      t.child = e;
      e.return = t;
      return e;
    }
    function zh(e, t) {
      var n = t.ref;
      if (n === null) {
        if (e !== null && e.ref !== null) {
          t.flags |= 4194816;
        }
      } else {
        if (typeof n != "function" && typeof n != "object") {
          throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");
        }
        if (e === null || e.ref !== n) {
          t.flags |= 4194816;
        }
      }
    }
    function S0(e, t, n, s, u) {
      if (n.prototype && typeof n.prototype.render == "function") {
        var d = xe(n) || "Unknown";
        if (!KS[d]) {
          console.error("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", d, d);
          KS[d] = true;
        }
      }
      if (t.mode & aa) {
        So.recordLegacyContextWarning(t, null);
      }
      if (e === null) {
        E0(t, t.type);
        if (n.contextTypes) {
          d = xe(n) || "Unknown";
          if (!YS[d]) {
            YS[d] = true;
            console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)", d);
          }
        }
      }
      qo(t);
      n = Ie(e, t, n, s, void 0, u);
      s = Xe();
      if (e !== null && !Gi) {
        Ze(e, t, u);
        return ql(e, t, u);
      } else {
        if (an && s) {
          _a(t);
        }
        t.flags |= 1;
        cr(e, t, n, u);
        return t.child;
      }
    }
    function Ow(e, t, n, s, u, d) {
      qo(t);
      su = -1;
      Ap = e !== null && e.type !== t.type;
      t.updateQueue = null;
      n = He(t, s, n, u);
      Le(e, t);
      s = Xe();
      if (e !== null && !Gi) {
        Ze(e, t, d);
        return ql(e, t, d);
      } else {
        if (an && s) {
          _a(t);
        }
        t.flags |= 1;
        cr(e, t, n, d);
        return t.child;
      }
    }
    function Fw(e, t, n, s, u) {
      switch (f(t)) {
        case false:
          var d = t.stateNode;
          var w = new t.type(t.memoizedProps, d.context).state;
          d.updater.enqueueSetState(d, w, null);
          break;
        case true:
          t.flags |= 128;
          t.flags |= 65536;
          d = Error("Simulated error coming from DevTools");
          var N = u & -u;
          t.lanes |= N;
          w = $n;
          if (w === null) {
            throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
          }
          N = N0(N);
          k0(N, w, t, Oi(d, t));
          vh(t, N);
      }
      qo(t);
      if (t.stateNode === null) {
        w = rc;
        d = n.contextType;
        if ("contextType" in n && d !== null && (d === void 0 || d.$$typeof !== xo) && !WS.has(n)) {
          WS.add(n);
          N = d === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof d != "object" ? " However, it is set to a " + typeof d + "." : d.$$typeof === Bv ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(d).join(", ") + "}.";
          console.error("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", xe(n) || "Component", N);
        }
        if (typeof d == "object" && d !== null) {
          w = Un(d);
        }
        d = new n(s, w);
        if (t.mode & aa) {
          tt(true);
          try {
            d = new n(s, w);
          } finally {
            tt(false);
          }
        }
        w = t.memoizedState = d.state ?? null;
        d.updater = B5;
        t.stateNode = d;
        d._reactInternals = t;
        d._reactInternalInstance = MS;
        if (typeof n.getDerivedStateFromProps == "function" && w === null) {
          w = xe(n) || "Component";
          if (!PS.has(w)) {
            PS.add(w);
            console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", w, d.state === null ? "null" : "undefined", w);
          }
        }
        if (typeof n.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function") {
          var L = N = w = null;
          if (typeof d.componentWillMount == "function" && d.componentWillMount.__suppressDeprecationWarning !== true) {
            w = "componentWillMount";
          } else if (typeof d.UNSAFE_componentWillMount == "function") {
            w = "UNSAFE_componentWillMount";
          }
          if (typeof d.componentWillReceiveProps == "function" && d.componentWillReceiveProps.__suppressDeprecationWarning !== true) {
            N = "componentWillReceiveProps";
          } else if (typeof d.UNSAFE_componentWillReceiveProps == "function") {
            N = "UNSAFE_componentWillReceiveProps";
          }
          if (typeof d.componentWillUpdate == "function" && d.componentWillUpdate.__suppressDeprecationWarning !== true) {
            L = "componentWillUpdate";
          } else if (typeof d.UNSAFE_componentWillUpdate == "function") {
            L = "UNSAFE_componentWillUpdate";
          }
          if (w !== null || N !== null || L !== null) {
            d = xe(n) || "Component";
            var V = typeof n.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
            if (!FS.has(d)) {
              FS.add(d);
              console.error(`Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://react.dev/link/unsafe-component-lifecycles`, d, V, w !== null ? `
  ${w}` : "", N !== null ? `
  ${N}` : "", L !== null ? `
  ${L}` : "");
            }
          }
        }
        d = t.stateNode;
        w = xe(n) || "Component";
        if (!d.render) {
          if (n.prototype && typeof n.prototype.render == "function") {
            console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?", w);
          } else {
            console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.", w);
          }
        }
        if (!!d.getInitialState && !d.getInitialState.isReactClassApproved && !d.state) {
          console.error("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", w);
        }
        if (d.getDefaultProps && !d.getDefaultProps.isReactClassApproved) {
          console.error("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", w);
        }
        if (d.contextType) {
          console.error("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", w);
        }
        if (n.childContextTypes && !US.has(n)) {
          US.add(n);
          console.error("%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)", w);
        }
        if (n.contextTypes && !GS.has(n)) {
          GS.add(n);
          console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)", w);
        }
        if (typeof d.componentShouldUpdate == "function") {
          console.error("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", w);
        }
        if (n.prototype && n.prototype.isPureReactComponent && typeof d.shouldComponentUpdate !== "undefined") {
          console.error("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", xe(n) || "A pure component");
        }
        if (typeof d.componentDidUnmount == "function") {
          console.error("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", w);
        }
        if (typeof d.componentDidReceiveProps == "function") {
          console.error("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", w);
        }
        if (typeof d.componentWillRecieveProps == "function") {
          console.error("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", w);
        }
        if (typeof d.UNSAFE_componentWillRecieveProps == "function") {
          console.error("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", w);
        }
        N = d.props !== s;
        if (d.props !== void 0 && N) {
          console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", w);
        }
        if (d.defaultProps) {
          console.error("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", w, w);
        }
        if (typeof d.getSnapshotBeforeUpdate == "function" && typeof d.componentDidUpdate != "function" && !OS.has(n)) {
          OS.add(n);
          console.error("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", xe(n));
        }
        if (typeof d.getDerivedStateFromProps == "function") {
          console.error("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", w);
        }
        if (typeof d.getDerivedStateFromError == "function") {
          console.error("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", w);
        }
        if (typeof n.getSnapshotBeforeUpdate == "function") {
          console.error("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", w);
        }
        if ((N = d.state) && (typeof N != "object" || dr(N))) {
          console.error("%s.state: must be set to an object or null", w);
        }
        if (typeof d.getChildContext == "function" && typeof n.childContextTypes != "object") {
          console.error("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", w);
        }
        d = t.stateNode;
        d.props = s;
        d.state = t.memoizedState;
        d.refs = {};
        bm(t);
        w = n.contextType;
        d.context = typeof w == "object" && w !== null ? Un(w) : rc;
        if (d.state === s) {
          w = xe(n) || "Component";
          if (!IS.has(w)) {
            IS.add(w);
            console.error("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", w);
          }
        }
        if (t.mode & aa) {
          So.recordLegacyContextWarning(t, d);
        }
        So.recordUnsafeLifecycleWarnings(t, d);
        d.state = t.memoizedState;
        w = n.getDerivedStateFromProps;
        if (typeof w == "function") {
          as(t, n, w, s);
          d.state = t.memoizedState;
        }
        if (typeof n.getDerivedStateFromProps != "function" && typeof d.getSnapshotBeforeUpdate != "function" && (typeof d.UNSAFE_componentWillMount == "function" || typeof d.componentWillMount == "function")) {
          w = d.state;
          if (typeof d.componentWillMount == "function") {
            d.componentWillMount();
          }
          if (typeof d.UNSAFE_componentWillMount == "function") {
            d.UNSAFE_componentWillMount();
          }
          if (w !== d.state) {
            console.error("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", Se(t) || "Component");
            B5.enqueueReplaceState(d, d.state, null);
          }
          nd(t, s, d, u);
          td();
          d.state = t.memoizedState;
        }
        if (typeof d.componentDidMount == "function") {
          t.flags |= 4194308;
        }
        if ((t.mode & wo) !== Ot) {
          t.flags |= 268435456;
        }
        d = true;
      } else if (e === null) {
        d = t.stateNode;
        var ae = t.memoizedProps;
        N = Cs(n, ae);
        d.props = N;
        var fe = d.context;
        L = n.contextType;
        w = rc;
        if (typeof L == "object" && L !== null) {
          w = Un(L);
        }
        V = n.getDerivedStateFromProps;
        L = typeof V == "function" || typeof d.getSnapshotBeforeUpdate == "function";
        ae = t.pendingProps !== ae;
        if (!L && (typeof d.UNSAFE_componentWillReceiveProps == "function" || typeof d.componentWillReceiveProps == "function")) {
          if (ae || fe !== w) {
            bo(t, d, s, w);
          }
        }
        dc = false;
        var he2 = t.memoizedState;
        d.state = he2;
        nd(t, s, d, u);
        td();
        fe = t.memoizedState;
        if (ae || he2 !== fe || dc) {
          if (typeof V == "function") {
            as(t, n, V, s);
            fe = t.memoizedState;
          }
          if (N = dc || go(t, n, N, s, he2, fe, w)) {
            if (!L && (typeof d.UNSAFE_componentWillMount == "function" || typeof d.componentWillMount == "function")) {
              if (typeof d.componentWillMount == "function") {
                d.componentWillMount();
              }
              if (typeof d.UNSAFE_componentWillMount == "function") {
                d.UNSAFE_componentWillMount();
              }
            }
            if (typeof d.componentDidMount == "function") {
              t.flags |= 4194308;
            }
            if ((t.mode & wo) !== Ot) {
              t.flags |= 268435456;
            }
          } else {
            if (typeof d.componentDidMount == "function") {
              t.flags |= 4194308;
            }
            if ((t.mode & wo) !== Ot) {
              t.flags |= 268435456;
            }
            t.memoizedProps = s;
            t.memoizedState = fe;
          }
          d.props = s;
          d.state = fe;
          d.context = w;
          d = N;
        } else {
          if (typeof d.componentDidMount == "function") {
            t.flags |= 4194308;
          }
          if ((t.mode & wo) !== Ot) {
            t.flags |= 268435456;
          }
          d = false;
        }
      } else {
        d = t.stateNode;
        bh(e, t);
        w = t.memoizedProps;
        L = Cs(n, w);
        d.props = L;
        V = t.pendingProps;
        he2 = d.context;
        fe = n.contextType;
        N = rc;
        if (typeof fe == "object" && fe !== null) {
          N = Un(fe);
        }
        ae = n.getDerivedStateFromProps;
        if (!(fe = typeof ae == "function" || typeof d.getSnapshotBeforeUpdate == "function") && (typeof d.UNSAFE_componentWillReceiveProps == "function" || typeof d.componentWillReceiveProps == "function")) {
          if (w !== V || he2 !== N) {
            bo(t, d, s, N);
          }
        }
        dc = false;
        he2 = t.memoizedState;
        d.state = he2;
        nd(t, s, d, u);
        td();
        var Ae = t.memoizedState;
        if (w !== V || he2 !== Ae || dc || e !== null && e.dependencies !== null && Zc(e.dependencies)) {
          if (typeof ae == "function") {
            as(t, n, ae, s);
            Ae = t.memoizedState;
          }
          if (L = dc || go(t, n, L, s, he2, Ae, N) || e !== null && e.dependencies !== null && Zc(e.dependencies)) {
            if (!fe && (typeof d.UNSAFE_componentWillUpdate == "function" || typeof d.componentWillUpdate == "function")) {
              if (typeof d.componentWillUpdate == "function") {
                d.componentWillUpdate(s, Ae, N);
              }
              if (typeof d.UNSAFE_componentWillUpdate == "function") {
                d.UNSAFE_componentWillUpdate(s, Ae, N);
              }
            }
            if (typeof d.componentDidUpdate == "function") {
              t.flags |= 4;
            }
            if (typeof d.getSnapshotBeforeUpdate == "function") {
              t.flags |= 1024;
            }
          } else {
            if (typeof d.componentDidUpdate == "function" && (w !== e.memoizedProps || he2 !== e.memoizedState)) {
              t.flags |= 4;
            }
            if (typeof d.getSnapshotBeforeUpdate == "function" && (w !== e.memoizedProps || he2 !== e.memoizedState)) {
              t.flags |= 1024;
            }
            t.memoizedProps = s;
            t.memoizedState = Ae;
          }
          d.props = s;
          d.state = Ae;
          d.context = N;
          d = L;
        } else {
          if (typeof d.componentDidUpdate == "function" && (w !== e.memoizedProps || he2 !== e.memoizedState)) {
            t.flags |= 4;
          }
          if (typeof d.getSnapshotBeforeUpdate == "function" && (w !== e.memoizedProps || he2 !== e.memoizedState)) {
            t.flags |= 1024;
          }
          d = false;
        }
      }
      N = d;
      zh(e, t);
      w = (t.flags & 128) !== 0;
      if (N || w) {
        N = t.stateNode;
        Je(t);
        if (w && typeof n.getDerivedStateFromError != "function") {
          n = null;
          ka = -1;
        } else {
          n = hS(N);
          if (t.mode & aa) {
            tt(true);
            try {
              hS(N);
            } finally {
              tt(false);
            }
          }
        }
        t.flags |= 1;
        if (e !== null && w) {
          t.child = wd(t, e.child, null, u);
          t.child = wd(t, null, n, u);
        } else {
          cr(e, t, n, u);
        }
        t.memoizedState = N.state;
        e = t.child;
      } else {
        e = ql(e, t, u);
      }
      u = t.stateNode;
      if (d && u.props !== s) {
        if (!gf) {
          console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", Se(t) || "a component");
        }
        gf = true;
      }
      return e;
    }
    function Iw(e, t, n, s) {
      Ds();
      t.flags |= 256;
      cr(e, t, n, s);
      return t.child;
    }
    function E0(e, t) {
      if (t && t.childContextTypes) {
        console.error(`childContextTypes cannot be defined on a function component.
  %s.childContextTypes = ...`, t.displayName || t.name || "Component");
      }
      if (typeof t.getDerivedStateFromProps == "function") {
        e = xe(t) || "Unknown";
        if (!$S[e]) {
          console.error("%s: Function components do not support getDerivedStateFromProps.", e);
          $S[e] = true;
        }
      }
      if (typeof t.contextType == "object" && t.contextType !== null) {
        t = xe(t) || "Unknown";
        if (!ZS[t]) {
          console.error("%s: Function components do not support contextType.", t);
          ZS[t] = true;
        }
      }
    }
    function D0(e) {
      return {
        baseLanes: e,
        cachePool: Eg()
      };
    }
    function A0(e, t, n) {
      e = e !== null ? e.childLanes & ~n : 0;
      if (t) {
        e |= qa;
      }
      return e;
    }
    function Hw(e, t, n) {
      var s = t.pendingProps;
      if (c(t)) {
        t.flags |= 128;
      }
      var u = false;
      var d = (t.flags & 128) !== 0;
      var w;
      if (!(w = d)) {
        w = e !== null && e.memoizedState === null ? false : (Kr.current & Sp) !== 0;
      }
      if (w) {
        u = true;
        t.flags &= -129;
      }
      w = (t.flags & 32) !== 0;
      t.flags &= -33;
      if (e === null) {
        if (an) {
          if (u) {
            b(t);
          } else {
            j(t);
          }
          if (e = Xn) {
            n = T2(e, Is);
            n = n !== null && n.data !== Ld ? n : null;
            if (n !== null) {
              w = {
                dehydrated: n,
                treeContext: Hl(),
                retryLane: 536870912,
                hydrationErrors: null
              };
              t.memoizedState = w;
              w = _u(n);
              w.return = t;
              t.child = w;
              Dr = t;
              Xn = null;
            }
          } else {
            n = null;
          }
          if (n === null) {
            ri(t, e);
            throw Gn(t);
          }
          if (Nv(n)) {
            t.lanes = 32;
          } else {
            t.lanes = 536870912;
          }
          return null;
        }
        d = s.children;
        s = s.fallback;
        if (u) {
          j(t);
          u = t.mode;
          d = Vg({
            mode: "hidden",
            children: d
          }, u);
          s = ga(s, u, n, null);
          d.return = t;
          s.return = t;
          d.sibling = s;
          t.child = d;
          s = t.child;
          s.memoizedState = D0(n);
          s.childLanes = A0(e, w, n);
          t.memoizedState = I5;
          return Cm(null, s);
        } else {
          b(t);
          return T0(t, d);
        }
      }
      var N = e.memoizedState;
      if (N !== null) {
        var L = N.dehydrated;
        if (L !== null) {
          return K7(e, t, d, w, s, L, N, n);
        }
      }
      if (u) {
        j(t);
        u = s.fallback;
        d = t.mode;
        N = e.child;
        L = N.sibling;
        s = Cn(N, {
          mode: "hidden",
          children: s.children
        });
        s.subtreeFlags = N.subtreeFlags & 1206910976;
        if (L !== null) {
          u = Cn(L, u);
        } else {
          u = ga(u, d, n, null);
          u.flags |= 2;
        }
        u.return = t;
        s.return = t;
        s.sibling = u;
        t.child = s;
        Cm(null, s);
        s = t.child;
        u = e.child.memoizedState;
        if (u === null) {
          u = D0(n);
        } else {
          d = u.cachePool;
          if (d !== null) {
            N = Qi._currentValue;
            d = d.parent !== N ? {
              parent: N,
              pool: N
            } : d;
          } else {
            d = Eg();
          }
          u = {
            baseLanes: u.baseLanes | n,
            cachePool: d
          };
        }
        s.memoizedState = u;
        s.childLanes = A0(e, w, n);
        t.memoizedState = I5;
        return Cm(e.child, s);
      } else {
        if (N !== null && (n & 62914560) === n && (n & e.lanes) !== 0) {
          Wg(t);
        }
        b(t);
        n = e.child;
        e = n.sibling;
        n = Cn(n, {
          mode: "visible",
          children: s.children
        });
        n.return = t;
        n.sibling = null;
        if (e !== null) {
          w = t.deletions;
          if (w === null) {
            t.deletions = [e];
            t.flags |= 16;
          } else {
            w.push(e);
          }
        }
        t.child = n;
        t.memoizedState = null;
        return n;
      }
    }
    function T0(e, t) {
      t = Vg({
        mode: "visible",
        children: t
      }, e.mode);
      t.return = e;
      return e.child = t;
    }
    function Vg(e, t) {
      e = A(22, e, null, t);
      e.lanes = 0;
      return e;
    }
    function jg(e, t, n) {
      wd(t, e.child, null, n);
      e = T0(t, t.pendingProps.children);
      e.flags |= 2;
      t.memoizedState = null;
      return e;
    }
    function K7(e, t, n, s, u, d, w, N) {
      if (n) {
        if (t.flags & 256) {
          b(t);
          t.flags &= -257;
          return jg(e, t, N);
        }
        if (t.memoizedState !== null) {
          j(t);
          t.child = e.child;
          t.flags |= 128;
          return null;
        }
        j(t);
        var L = u.fallback;
        var V = t.mode;
        var ae = Vg({
          mode: "visible",
          children: u.children
        }, V);
        L = ga(L, V, N, null);
        L.flags |= 2;
        ae.return = t;
        L.return = t;
        ae.sibling = L;
        t.child = ae;
        wd(t, e.child, null, N);
        L = t.child;
        L.memoizedState = D0(N);
        L.childLanes = A0(e, s, N);
        t.memoizedState = I5;
        return Cm(null, L);
      }
      b(t);
      Mn();
      if ((N & 536870912) !== 0) {
        Wg(t);
      }
      if (Nv(d)) {
        s = d.nextSibling && d.nextSibling.dataset;
        if (s) {
          L = s.dgst;
          var fe = s.msg;
          V = s.stck;
          ae = s.cstck;
        }
        d = fe;
        w = L;
        u = V;
        s = ae;
        L = w;
        V = d;
        ae = u;
        u = s;
        if (L !== K8) {
          s = Error(V || "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering.");
          s.stack = ae || "";
          s.digest = L;
          L = u === void 0 ? null : u;
          V = {
            value: s,
            source: null,
            stack: L
          };
          if (typeof L == "string") {
            g5.set(s, V);
          }
          Vu(V);
        }
        return jg(e, t, N);
      }
      if (!Gi) {
        Wo(e, t, N, false);
      }
      s = (N & e.childLanes) !== 0;
      if (Gi || s) {
        if (hc.current !== null) {
          return jg(e, t, N);
        }
        s = $n;
        if (s !== null && (L = Ue(s, N), L !== 0 && L !== w.retryLane)) {
          w.retryLane = L;
          mi(e, L);
          Ei(s, e, L);
          throw O5;
        }
        if (!wv(d)) {
          qg();
        }
        return jg(e, t, N);
      }
      if (wv(d)) {
        t.flags |= 192;
        t.child = e.child;
        return null;
      } else {
        e = w.treeContext;
        Xn = ls(d.nextSibling);
        Dr = t;
        an = true;
        ac = null;
        ul = false;
        cs = null;
        Is = false;
        if (e !== null) {
          sr(t, e);
        }
        t = T0(t, u.children);
        t.flags |= 134221824;
        return t;
      }
    }
    function Gw(e, t, n) {
      e.lanes |= t;
      var s = e.alternate;
      if (s !== null) {
        s.lanes |= t;
      }
      Kc(e.return, t, n);
    }
    function Uw(e) {
      var t = null;
      for (; e !== null; ) {
        var n = e.alternate;
        if (n !== null && X(n) === null) {
          t = e;
        }
        e = e.sibling;
      }
      return t;
    }
    function Mg(e, t, n, s, u, d) {
      var w = e.memoizedState;
      if (w === null) {
        e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: s,
          tail: n,
          tailMode: u,
          treeForkCount: d
        };
      } else {
        w.isBackwards = t;
        w.rendering = null;
        w.renderingStartTime = 0;
        w.last = s;
        w.tail = n;
        w.tailMode = u;
        w.treeForkCount = d;
      }
    }
    function z0(e) {
      var t = e.child;
      for (e.child = null; t !== null; ) {
        var n = t.sibling;
        t.sibling = e.child;
        e.child = t;
        t = n;
      }
    }
    function R0(e, t, n) {
      var s = t.pendingProps;
      var u = s.revealOrder;
      var d = s.tail;
      var w = s.children;
      var N = Kr.current;
      if (t.flags & 128) {
        G(t, N);
        return null;
      }
      if (s = (N & Sp) !== 0) {
        N = N & hf | Sp;
        t.flags |= 128;
      } else {
        N &= hf;
      }
      G(t, N);
      N = u ?? "null";
      if (u != null && u !== "forwards" && u !== "backwards" && u !== "unstable_legacy-backwards" && u !== "together" && u !== "independent" && !XS[N]) {
        XS[N] = true;
        if (typeof u == "string") {
          switch (u.toLowerCase()) {
            case "together":
            case "forwards":
            case "backwards":
            case "independent":
              console.error('"%s" is not a valid value for revealOrder on <SuspenseList />. Use lowercase "%s" instead.', u, u.toLowerCase());
              break;
            case "forward":
            case "backward":
              console.error('"%s" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use "%ss" instead.', u, u.toLowerCase());
              break;
            default:
              console.error('"%s" is not a supported revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?', u);
          }
        } else {
          console.error('%s is not a supported value for revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?', u);
        }
      }
      N = d ?? "null";
      if (!F5[N] && d != null) {
        if (d !== "visible" && d !== "collapsed" && d !== "hidden") {
          F5[N] = true;
          console.error('"%s" is not a supported value for tail on <SuspenseList />. Did you mean "visible", "collapsed" or "hidden"?', d);
        } else if (u != null && u !== "forwards" && u !== "backwards" && u !== "unstable_legacy-backwards") {
          F5[N] = true;
          console.error('<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" (default) or "backwards". Did you mean to specify revealOrder="forwards"?', d);
        }
      }
      e: if ((u == null || u === "forwards" || u === "backwards" || u === "unstable_legacy-backwards") && w !== void 0 && w !== null && w !== false) {
        if (dr(w)) {
          for (N = 0; N < w.length; N++) {
            if (!gh(w[N], N)) {
              break e;
            }
          }
        } else {
          N = se(w);
          if (typeof N == "function") {
            if (N = N.call(w)) {
              for (var L = N.next(), V = 0; !L.done; L = N.next()) {
                if (!gh(L.value, V)) {
                  break e;
                }
                V++;
              }
            }
          } else {
            console.error('A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?', u);
          }
        }
      }
      if (u === "backwards" && e !== null) {
        z0(e);
        cr(e, t, w, n);
        z0(e);
      } else {
        cr(e, t, w, n);
      }
      if (an) {
        or();
        w = lp;
      } else {
        w = 0;
      }
      if (!s && e !== null && (e.flags & 128) !== 0) {
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) {
            if (e.memoizedState !== null) {
              Gw(e, n, t);
            }
          } else if (e.tag === 19) {
            Gw(e, n, t);
          } else if (e.child !== null) {
            e.child.return = e;
            e = e.child;
            continue;
          }
          if (e === t) {
            break e;
          }
          while (e.sibling === null) {
            if (e.return === null || e.return === t) {
              break e;
            }
            e = e.return;
          }
          e.sibling.return = e.return;
          e = e.sibling;
        }
      }
      switch (u) {
        case "backwards":
          n = Uw(t.child);
          if (n === null) {
            u = t.child;
            t.child = null;
          } else {
            u = n.sibling;
            n.sibling = null;
            z0(t);
          }
          Mg(t, true, u, null, d, w);
          break;
        case "unstable_legacy-backwards":
          n = null;
          u = t.child;
          t.child = null;
          while (u !== null) {
            e = u.alternate;
            if (e !== null && X(e) === null) {
              t.child = u;
              break;
            }
            e = u.sibling;
            u.sibling = n;
            n = u;
            u = e;
          }
          Mg(t, true, n, null, d, w);
          break;
        case "together":
          Mg(t, false, null, null, void 0, w);
          break;
        case "independent":
          t.memoizedState = null;
          break;
        default:
          n = Uw(t.child);
          if (n === null) {
            u = t.child;
            t.child = null;
          } else {
            u = n.sibling;
            n.sibling = null;
          }
          Mg(t, false, u, n, d, w);
      }
      return t.child;
    }
    function Ww(e, t, n) {
      var s = t.type;
      var u = t.pendingProps;
      var d = u.value;
      if (!("value" in u) && !QS) {
        QS = true;
        console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?");
      }
      Va(t, s, d);
      cr(e, t, u.children, n);
      return t.child;
    }
    function ql(e, t, n) {
      if (e !== null) {
        t.dependencies = e.dependencies;
      }
      ka = -1;
      mc |= t.lanes;
      if ((n & t.childLanes) === 0) {
        if (e !== null) {
          Wo(e, t, n, false);
          if ((n & t.childLanes) === 0) {
            return null;
          }
        } else {
          return null;
        }
      }
      if (e !== null && t.child !== e.child) {
        throw Error("Resuming work not yet implemented.");
      }
      if (t.child !== null) {
        e = t.child;
        n = Cn(e, e.pendingProps);
        t.child = n;
        n.return = t;
        while (e.sibling !== null) {
          e = e.sibling;
          n = n.sibling = Cn(e, e.pendingProps);
          n.return = t;
        }
        n.sibling = null;
      }
      return t.child;
    }
    function L0(e, t) {
      if ((e.lanes & t) !== 0) {
        return true;
      } else {
        e = e.dependencies;
        return e !== null && !!Zc(e);
      }
    }
    function Z7(e, t, n) {
      switch (t.tag) {
        case 3:
          pe(t, t.stateNode.containerInfo);
          Va(t, Qi, e.memoizedState.cache);
          Ds();
          break;
        case 27:
        case 5:
          Ce(t);
          break;
        case 4:
          pe(t, t.stateNode.containerInfo);
          break;
        case 10:
          Va(t, t.type, t.memoizedProps.value);
          break;
        case 12:
          if ((n & t.childLanes) !== 0) {
            t.flags |= 4;
          }
          t.flags |= 2048;
          var s = t.stateNode;
          s.effectDuration = -0;
          s.passiveEffectDuration = -0;
          break;
        case 31:
          if (t.memoizedState !== null) {
            t.flags |= 128;
            D(t);
            return null;
          }
          break;
        case 13:
          s = t.memoizedState;
          if (s !== null) {
            if (s.dehydrated !== null) {
              b(t);
              t.flags |= 128;
              return null;
            }
            s = Wo(e, t, n, false);
            var u = t.child.childLanes;
            if (s || (n & u) !== 0) {
              return Hw(e, t, n);
            } else {
              b(t);
              e = ql(e, t, n);
              if (e !== null) {
                return e.sibling;
              } else {
                return null;
              }
            }
          }
          b(t);
          break;
        case 19:
          if (t.flags & 128) {
            return R0(e, t, n);
          }
          u = (e.flags & 128) !== 0;
          s = (n & t.childLanes) !== 0;
          if (!s) {
            Wo(e, t, n, false);
            s = (n & t.childLanes) !== 0;
          }
          if (u) {
            if (s) {
              return R0(e, t, n);
            }
            t.flags |= 128;
          }
          u = t.memoizedState;
          if (u !== null) {
            u.rendering = null;
            u.tail = null;
            u.lastEffect = null;
          }
          G(t, Kr.current);
          if (s) {
            break;
          }
          return null;
        case 22:
          t.lanes = 0;
          return Mw(e, t, n, t.pendingProps);
        case 24:
          Va(t, Qi, e.memoizedState.cache);
      }
      return ql(e, t, n);
    }
    function C0(e, t, n) {
      if (t._debugNeedsRemount && e !== null) {
        n = Ca(Pi(t.elementType), t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes);
        n._debugStack = t._debugStack;
        n._debugTask = t._debugTask;
        var s = t.return;
        if (s === null) {
          throw Error("Cannot swap the root fiber.");
        }
        e.alternate = null;
        t.alternate = null;
        n.index = t.index;
        n.sibling = t.sibling;
        n.return = t.return;
        n.ref = t.ref;
        n._debugInfo = t._debugInfo;
        if (t === s.child) {
          s.child = n;
        } else {
          var u = s.child;
          if (u === null) {
            throw Error("Expected parent to have a child.");
          }
          while (u.sibling !== t) {
            u = u.sibling;
            if (u === null) {
              throw Error("Expected to find the previous sibling.");
            }
          }
          u.sibling = n;
        }
        t = s.deletions;
        if (t === null) {
          s.deletions = [e];
          s.flags |= 16;
        } else {
          t.push(e);
        }
        n.flags |= 134217730;
        return n;
      }
      if (e !== null) {
        if (e.memoizedProps !== t.pendingProps || t.type !== e.type) {
          Gi = true;
        } else {
          if (!L0(e, n) && (t.flags & 128) === 0) {
            Gi = false;
            return Z7(e, t, n);
          }
          Gi = (e.flags & 131072) !== 0;
        }
      } else {
        Gi = false;
        if (s = an) {
          or();
          s = (t.flags & 1048576) !== 0;
        }
        if (s) {
          s = t.index;
          or();
          co(t, lp, s);
        }
      }
      t.lanes = 0;
      switch (t.tag) {
        case 16:
          s = t.pendingProps;
          e = Yi(t.elementType);
          e = Pi(e);
          t.type = e;
          e: if (typeof e == "function") {
            if (uo(e)) {
              s = Cs(e, s);
              t.tag = 1;
              t = Fw(null, t, e, s, n);
            } else {
              t.tag = 0;
              E0(t, e);
              t = S0(null, t, e, s, n);
            }
          } else {
            if (e != null) {
              u = e.$$typeof;
              if (u === ib) {
                t.tag = 11;
                t = _w(null, t, e, s, n);
                break e;
              } else if (u === rb) {
                t.tag = 14;
                t = Vw(null, t, e, s, n);
                break e;
              } else if (u === xo) {
                t.tag = 10;
                t.type = e;
                t = Ww(null, t, n);
                break e;
              }
            }
            t = "";
            if (e !== null && typeof e == "object" && e.$$typeof === Oa) {
              t = " Did you wrap a component in React.lazy() more than once?";
            }
            n = xe(e) || e;
            throw Error("Element type is invalid. Received a promise that resolves to: " + n + ". Lazy element type must resolve to a class or function." + t);
          }
          return t;
        case 0:
          return S0(e, t, t.type, t.pendingProps, n);
        case 1:
          s = t.type;
          u = Cs(s, t.pendingProps);
          return Fw(e, t, s, u, n);
        case 3:
          e: {
            pe(t, t.stateNode.containerInfo);
            if (e === null) {
              throw Error("Should have a current fiber. This is a bug in React.");
            }
            s = t.pendingProps;
            var d = t.memoizedState;
            u = d.element;
            bh(e, t);
            nd(t, s, null, n);
            var w = t.memoizedState;
            s = w.cache;
            Va(t, Qi, s);
            if (s !== d.cache) {
              oh(t, [Qi], n, true);
            }
            td();
            s = w.element;
            if (d.isDehydrated) {
              d = {
                element: s,
                isDehydrated: false,
                cache: w.cache
              };
              t.updateQueue.baseState = d;
              t.memoizedState = d;
              if (t.flags & 256) {
                t = Iw(e, t, s, n);
                break e;
              } else if (s !== u) {
                u = Oi(Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t);
                Vu(u);
                t = Iw(e, t, s, n);
                break e;
              } else {
                e = t.stateNode.containerInfo;
                switch (e.nodeType) {
                  case 9:
                    e = e.body;
                    break;
                  default:
                    e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
                }
                Xn = ls(e.firstChild);
                Dr = t;
                an = true;
                ac = null;
                ul = false;
                cs = null;
                Is = true;
                n = DS(t, null, s, n);
                t.child = n;
                while (n) {
                  n.flags = n.flags & -3 | 134221824;
                  n = n.sibling;
                }
              }
            } else {
              Ds();
              if (s === u) {
                t = ql(e, t, n);
                break e;
              }
              cr(e, t, s, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          zh(e, t);
          if (e === null) {
            if (n = j2(t.type, null, t.pendingProps, null)) {
              t.memoizedState = n;
            } else if (!an) {
              t.stateNode = m2(t.type, t.pendingProps, re(Ju.current), t);
            }
          } else {
            t.memoizedState = j2(t.type, e.memoizedProps, t.pendingProps, e.memoizedState);
          }
          return null;
        case 27:
          Ce(t);
          if (e === null && an) {
            s = re(Ju.current);
            u = ke();
            s = t.stateNode = C2(t.type, t.pendingProps, s, u, false);
            if (!ul) {
              u = c2(s, t.type, t.pendingProps, u);
              if (u !== null) {
                kn(t, 0).serverProps = u;
              }
            }
            Dr = t;
            Is = true;
            u = Xn;
            if ($u(t.type)) {
              fy = u;
              Xn = ls(s.firstChild);
            } else {
              Xn = u;
            }
          }
          cr(e, t, t.pendingProps.children, n);
          zh(e, t);
          if (e === null) {
            t.flags |= 4194304;
          }
          return t.child;
        case 5:
          if (e === null && an) {
            d = ke();
            s = xs(t.type, d.ancestorInfo);
            u = Xn;
            if (!(w = !u)) {
              w = i6(u, t.type, t.pendingProps, Is);
              if (w !== null) {
                t.stateNode = w;
                if (!ul) {
                  d = c2(w, t.type, t.pendingProps, d);
                  if (d !== null) {
                    kn(t, 0).serverProps = d;
                  }
                }
                Dr = t;
                Xn = ls(w.firstChild);
                Is = false;
                d = true;
              } else {
                d = false;
              }
              w = !d;
            }
            if (w) {
              if (s) {
                ri(t, u);
              }
              Gn(t);
            }
          }
          Ce(t);
          u = t.type;
          d = t.pendingProps;
          w = e !== null ? e.memoizedProps : null;
          s = d.children;
          if (bv(u, d)) {
            s = null;
          } else if (w !== null && bv(u, w)) {
            t.flags |= 32;
          }
          if (t.memoizedState !== null) {
            u = Ie(e, t, We, null, null, n);
            zf._currentValue = u;
          }
          zh(e, t);
          cr(e, t, s, n);
          return t.child;
        case 6:
          if (e === null && an) {
            n = t.pendingProps;
            e = ke();
            s = e.ancestorInfo.current;
            n = s != null ? _l(n, s.tag, e.ancestorInfo.implicitRootScope) : true;
            e = Xn;
            if (!(s = !e)) {
              s = r6(e, t.pendingProps, Is);
              if (s !== null) {
                t.stateNode = s;
                Dr = t;
                Xn = null;
                s = true;
              } else {
                s = false;
              }
              s = !s;
            }
            if (s) {
              if (n) {
                ri(t, e);
              }
              Gn(t);
            }
          }
          return null;
        case 13:
          return Hw(e, t, n);
        case 4:
          pe(t, t.stateNode.containerInfo);
          s = t.pendingProps;
          if (e === null) {
            t.child = wd(t, null, s, n);
          } else {
            cr(e, t, s, n);
          }
          return t.child;
        case 11:
          return _w(e, t, t.type, t.pendingProps, n);
        case 7:
          s = t.pendingProps;
          zh(e, t);
          cr(e, t, s, n);
          return t.child;
        case 8:
          cr(e, t, t.pendingProps.children, n);
          return t.child;
        case 12:
          t.flags |= 4;
          t.flags |= 2048;
          s = t.stateNode;
          s.effectDuration = -0;
          s.passiveEffectDuration = -0;
          cr(e, t, t.pendingProps.children, n);
          return t.child;
        case 10:
          return Ww(e, t, n);
        case 9:
          u = t.type._context;
          s = t.pendingProps.children;
          if (typeof s != "function") {
            console.error("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it.");
          }
          qo(t);
          u = Un(u);
          s = D5(s, u, void 0);
          t.flags |= 1;
          cr(e, t, s, n);
          return t.child;
        case 14:
          return Vw(e, t, t.type, t.pendingProps, n);
        case 15:
          return jw(e, t, t.type, t.pendingProps, n);
        case 19:
          return R0(e, t, n);
        case 31:
          return q7(e, t, n);
        case 22:
          return Mw(e, t, n, t.pendingProps);
        case 24:
          qo(t);
          s = Un(Qi);
          if (e === null) {
            u = dh();
            if (u === null) {
              u = $n;
              d = ju();
              u.pooledCache = d;
              Fi(d);
              if (d !== null) {
                u.pooledCacheLanes |= n;
              }
              u = d;
            }
            t.memoizedState = {
              parent: s,
              cache: u
            };
            bm(t);
            Va(t, Qi, u);
          } else {
            if ((e.lanes & n) !== 0) {
              bh(e, t);
              nd(t, null, null, n);
              td();
            }
            u = e.memoizedState;
            d = t.memoizedState;
            if (u.parent !== s) {
              u = {
                parent: s,
                cache: s
              };
              t.memoizedState = u;
              if (t.lanes === 0) {
                t.memoizedState = t.updateQueue.baseState = u;
              }
              Va(t, Qi, s);
            } else {
              s = d.cache;
              Va(t, Qi, s);
              if (s !== u.cache) {
                oh(t, [Qi], n, true);
              }
            }
          }
          cr(e, t, t.pendingProps.children, n);
          return t.child;
        case 30:
          if (t.stateNode === null) {
            t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null
            };
          }
          s = t.pendingProps;
          if (s.name != null && s.name !== "auto") {
            t.flags |= e === null ? 18882560 : 18874368;
          } else if (an) {
            _a(t);
          }
          if (s.className !== void 0) {
            u = typeof s.className == "string" ? JSON.stringify(s.className) : "{...}";
            if (!JS[u]) {
              JS[u] = true;
              console.error(`<ViewTransition> doesn't accept a "className" prop. It has been renamed to "default".
-   <ViewTransition className=%s>
+   <ViewTransition default=%s>`, u, u);
            }
          }
          if (e !== null && e.memoizedProps.name !== s.name) {
            t.flags |= 4194816;
          } else {
            zh(e, t);
          }
          cr(e, t, s.children, n);
          return t.child;
        case 29:
          throw t.pendingProps;
      }
      throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function Kl(e) {
      e.flags |= 4;
    }
    function _0(e, t, n, s, u) {
      var d;
      if (d = (e.mode & tS) !== Ot) {
        d = n === null ? O2(t, s) : O2(t, s) && (s.src !== n.src || s.srcSet !== n.srcSet);
      }
      if (d) {
        e.flags |= 16777216;
        if ((u & 335544128) === u) {
          if (e.stateNode.complete) {
            e.flags |= 8192;
          } else if (VN()) {
            e.flags |= 8192;
          } else {
            xd = Rb;
            throw T5;
          }
        }
      } else {
        e.flags &= -16777217;
      }
    }
    function qw(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & Ws) !== Vd) {
        e.flags &= -16777217;
      } else {
        e.flags |= 16777216;
        if (!F2(t)) {
          if (VN()) {
            e.flags |= 8192;
          } else {
            xd = Rb;
            throw T5;
          }
        }
      }
    }
    function Bg(e, t) {
      if (t !== null) {
        e.flags |= 4;
      }
      if (e.flags & 16384) {
        t = e.tag !== 22 ? Nn() : 536870912;
        e.lanes |= t;
        Ad |= t;
      }
    }
    function _m(e, t) {
      if (!an) {
        switch (e.tailMode) {
          case "visible":
            break;
          case "collapsed":
            for (var n = e.tail, s = null; n !== null; ) {
              if (n.alternate !== null) {
                s = n;
              }
              n = n.sibling;
            }
            if (s === null) {
              if (t || e.tail === null) {
                e.tail = null;
              } else {
                e.tail.sibling = null;
              }
            } else {
              s.sibling = null;
            }
            break;
          default:
            t = e.tail;
            n = null;
            while (t !== null) {
              if (t.alternate !== null) {
                n = t;
              }
              t = t.sibling;
            }
            if (n === null) {
              e.tail = null;
            } else {
              n.sibling = null;
            }
        }
      }
    }
    function Zn(e) {
      var t = e.alternate !== null && e.alternate.child === e.child;
      var n = 0;
      var s = 0;
      if (t) {
        if ((e.mode & rn) !== Ot) {
          var u = e.selfBaseDuration;
          for (var d = e.child; d !== null; ) {
            n |= d.lanes | d.childLanes;
            s |= d.subtreeFlags & 1206910976;
            s |= d.flags & 1206910976;
            u += d.treeBaseDuration;
            d = d.sibling;
          }
          e.treeBaseDuration = u;
        } else {
          for (u = e.child; u !== null; ) {
            n |= u.lanes | u.childLanes;
            s |= u.subtreeFlags & 1206910976;
            s |= u.flags & 1206910976;
            u.return = e;
            u = u.sibling;
          }
        }
      } else if ((e.mode & rn) !== Ot) {
        u = e.actualDuration;
        d = e.selfBaseDuration;
        for (var w = e.child; w !== null; ) {
          n |= w.lanes | w.childLanes;
          s |= w.subtreeFlags;
          s |= w.flags;
          u += w.actualDuration;
          d += w.treeBaseDuration;
          w = w.sibling;
        }
        e.actualDuration = u;
        e.treeBaseDuration = d;
      } else {
        for (u = e.child; u !== null; ) {
          n |= u.lanes | u.childLanes;
          s |= u.subtreeFlags;
          s |= u.flags;
          u.return = e;
          u = u.sibling;
        }
      }
      e.subtreeFlags |= s;
      e.childLanes = n;
      return t;
    }
    function Y7(e, t, n) {
      var s = t.pendingProps;
      Ss(t);
      switch (t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          Zn(t);
          return null;
        case 1:
          Zn(t);
          return null;
        case 3:
          n = t.stateNode;
          s = null;
          if (e !== null) {
            s = e.memoizedState.cache;
          }
          if (t.memoizedState.cache !== s) {
            t.flags |= 2048;
          }
          As(Qi, t);
          De(t);
          if (n.pendingContext) {
            n.context = n.pendingContext;
            n.pendingContext = null;
          }
          if (e === null || e.child === null) {
            if (ts(t)) {
              sh();
              Kl(t);
            } else if (e !== null && (!e.memoizedState.isDehydrated || (t.flags & 256) !== 0)) {
              t.flags |= 1024;
              ah();
            }
          }
          Zn(t);
          return null;
        case 26:
          var u = t.type;
          var d = t.memoizedState;
          if (e === null) {
            Kl(t);
            if (d !== null) {
              Zn(t);
              qw(t, d);
            } else {
              Zn(t);
              _0(t, u, null, s, n);
            }
          } else if (d) {
            if (d !== e.memoizedState) {
              Kl(t);
              Zn(t);
              qw(t, d);
            } else {
              Zn(t);
              t.flags &= -16777217;
            }
          } else {
            e = e.memoizedProps;
            if (e !== s) {
              Kl(t);
            }
            Zn(t);
            _0(t, u, e, s, n);
          }
          return null;
        case 27:
          Oe(t);
          n = re(Ju.current);
          u = t.type;
          if (e !== null && t.stateNode != null) {
            if (e.memoizedProps !== s) {
              Kl(t);
            }
          } else {
            if (!s) {
              if (t.stateNode === null) {
                throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
              }
              Zn(t);
              t.subtreeFlags &= -33554433;
              return null;
            }
            e = ke();
            if (ts(t)) {
              Es(t);
            } else {
              e = C2(u, s, n, e, true);
              t.stateNode = e;
              Kl(t);
            }
          }
          Zn(t);
          t.subtreeFlags &= -33554433;
          return null;
        case 5:
          Oe(t);
          u = t.type;
          if (e !== null && t.stateNode != null) {
            if (e.memoizedProps !== s) {
              Kl(t);
            }
          } else {
            if (!s) {
              if (t.stateNode === null) {
                throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
              }
              Zn(t);
              t.subtreeFlags &= -33554433;
              return null;
            }
            var w = ke();
            if (ts(t)) {
              Es(t);
            } else {
              d = re(Ju.current);
              xs(u, w.ancestorInfo);
              w = w.context;
              d = Hm(d);
              switch (w) {
                case Af:
                  d = d.createElementNS(Zh, u);
                  break;
                case l1:
                  d = d.createElementNS(hb, u);
                  break;
                default:
                  switch (u) {
                    case "svg":
                      d = d.createElementNS(Zh, u);
                      break;
                    case "math":
                      d = d.createElementNS(hb, u);
                      break;
                    case "script":
                      d = d.createElement("div");
                      if (!NE && !Dz(s)) {
                        console.error("Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template).");
                        NE = true;
                      }
                      d.innerHTML = "<script><\/script>";
                      d = d.removeChild(d.firstChild);
                      break;
                    case "select":
                      d = typeof s.is == "string" ? d.createElement("select", {
                        is: s.is
                      }) : d.createElement("select");
                      if (s.multiple) {
                        d.multiple = true;
                      } else if (s.size) {
                        d.size = s.size;
                      }
                      break;
                    default:
                      d = typeof s.is == "string" ? d.createElement(u, {
                        is: s.is
                      }) : d.createElement(u);
                      if (u.indexOf("-") === -1) {
                        if (u !== u.toLowerCase()) {
                          console.error("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", u);
                        }
                        if (Object.prototype.toString.call(d) === "[object HTMLUnknownElement]" && !Ms.call(kE, u)) {
                          kE[u] = true;
                          console.error("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", u);
                        }
                      }
                  }
              }
              d[Wr] = t;
              d[xa] = s;
              e: for (w = t.child; w !== null; ) {
                if (w.tag === 5 || w.tag === 6) {
                  d.appendChild(w.stateNode);
                } else if (w.tag !== 4 && w.tag !== 27 && w.child !== null) {
                  w.child.return = w;
                  w = w.child;
                  continue;
                }
                if (w === t) {
                  break e;
                }
                while (w.sibling === null) {
                  if (w.return === null || w.return === t) {
                    break e;
                  }
                  w = w.return;
                }
                w.sibling.return = w.return;
                w = w.sibling;
              }
              t.stateNode = d;
              Ur(d, u, s);
              e: switch (u) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s = !!s.autoFocus;
                  break e;
                case "img":
                  s = true;
                  break e;
                default:
                  s = false;
              }
              if (s) {
                Kl(t);
              }
            }
          }
          Zn(t);
          t.subtreeFlags &= -33554433;
          _0(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n);
          return null;
        case 6:
          if (e && t.stateNode != null) {
            if (e.memoizedProps !== s) {
              Kl(t);
            }
          } else {
            if (typeof s != "string" && t.stateNode === null) {
              throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
            }
            e = re(Ju.current);
            n = ke();
            if (ts(t)) {
              e = t.stateNode;
              n = t.memoizedProps;
              u = !ul;
              s = null;
              d = Dr;
              if (d !== null) {
                switch (d.tag) {
                  case 3:
                    if (u) {
                      u = R2(e, n, s);
                      if (u !== null) {
                        kn(t, 0).serverProps = u;
                      }
                    }
                    break;
                  case 27:
                  case 5:
                    s = d.memoizedProps;
                    if (u) {
                      u = R2(e, n, s);
                      if (u !== null) {
                        kn(t, 0).serverProps = u;
                      }
                    }
                }
              }
              e[Wr] = t;
              e = e.nodeValue === n || s !== null && s.suppressHydrationWarning === true || !!a2(e.nodeValue, n);
              if (!e) {
                Gn(t, true);
              }
            } else {
              u = n.ancestorInfo.current;
              if (u != null) {
                _l(s, u.tag, n.ancestorInfo.implicitRootScope);
              }
              e = Hm(e).createTextNode(s);
              e[Wr] = t;
              t.stateNode = e;
            }
          }
          Zn(t);
          return null;
        case 31:
          n = t.memoizedState;
          if (e === null || e.memoizedState !== null) {
            s = ts(t);
            if (n !== null) {
              if (e === null) {
                if (!s) {
                  throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
                }
                e = t.memoizedState;
                e = e !== null ? e.dehydrated : null;
                if (!e) {
                  throw Error("Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.");
                }
                e[Wr] = t;
                Zn(t);
                if ((t.mode & rn) !== Ot && n !== null) {
                  e = t.child;
                  if (e !== null) {
                    t.treeBaseDuration -= e.treeBaseDuration;
                  }
                }
              } else {
                sh();
                Ds();
                if ((t.flags & 128) === 0) {
                  n = t.memoizedState = null;
                }
                t.flags |= 4;
                Zn(t);
                if ((t.mode & rn) !== Ot && n !== null) {
                  e = t.child;
                  if (e !== null) {
                    t.treeBaseDuration -= e.treeBaseDuration;
                  }
                }
              }
              e = false;
            } else {
              n = ah();
              if (e !== null && e.memoizedState !== null) {
                e.memoizedState.hydrationErrors = n;
              }
              e = true;
            }
            if (!e) {
              if (t.flags & 256) {
                I(t);
                return t;
              } else {
                I(t);
                return null;
              }
            }
            if ((t.flags & 128) !== 0) {
              throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
            }
          }
          Zn(t);
          return null;
        case 13:
          s = t.memoizedState;
          if (e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            u = s;
            d = ts(t);
            if (u !== null && u.dehydrated !== null) {
              if (e === null) {
                if (!d) {
                  throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
                }
                d = t.memoizedState;
                d = d !== null ? d.dehydrated : null;
                if (!d) {
                  throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
                }
                d[Wr] = t;
                Zn(t);
                if ((t.mode & rn) !== Ot && u !== null) {
                  u = t.child;
                  if (u !== null) {
                    t.treeBaseDuration -= u.treeBaseDuration;
                  }
                }
              } else {
                sh();
                Ds();
                if ((t.flags & 128) === 0) {
                  u = t.memoizedState = null;
                }
                t.flags |= 4;
                Zn(t);
                if ((t.mode & rn) !== Ot && u !== null) {
                  u = t.child;
                  if (u !== null) {
                    t.treeBaseDuration -= u.treeBaseDuration;
                  }
                }
              }
              u = false;
            } else {
              u = ah();
              if (e !== null && e.memoizedState !== null) {
                e.memoizedState.hydrationErrors = u;
              }
              u = true;
            }
            if (!u) {
              if (t.flags & 256) {
                I(t);
                return t;
              } else {
                I(t);
                return null;
              }
            }
          }
          I(t);
          if ((t.flags & 128) !== 0) {
            t.lanes = n;
            if ((t.mode & rn) !== Ot) {
              Gl(t);
            }
            return t;
          } else {
            n = s !== null;
            e = e !== null && e.memoizedState !== null;
            if (n) {
              s = t.child;
              u = null;
              if (s.alternate !== null && s.alternate.memoizedState !== null && s.alternate.memoizedState.cachePool !== null) {
                u = s.alternate.memoizedState.cachePool.pool;
              }
              d = null;
              if (s.memoizedState !== null && s.memoizedState.cachePool !== null) {
                d = s.memoizedState.cachePool.pool;
              }
              if (d !== u) {
                s.flags |= 2048;
              }
            }
            if (n !== e && n) {
              t.child.flags |= 8192;
            }
            Bg(t, t.updateQueue);
            Zn(t);
            if ((t.mode & rn) !== Ot && n) {
              e = t.child;
              if (e !== null) {
                t.treeBaseDuration -= e.treeBaseDuration;
              }
            }
            return null;
          }
        case 4:
          De(t);
          if (e === null) {
            cv(t.stateNode.containerInfo);
          }
          t.flags |= 67108864;
          Zn(t);
          return null;
        case 10:
          As(t.type, t);
          Zn(t);
          return null;
        case 19:
          Z(t);
          s = t.memoizedState;
          if (s === null) {
            Zn(t);
            return null;
          }
          u = (t.flags & 128) !== 0;
          d = s.rendering;
          if (d === null) {
            if (u) {
              _m(s, false);
            } else {
              if (bi !== ou || e !== null && (e.flags & 128) !== 0) {
                for (e = t.child; e !== null; ) {
                  d = X(e);
                  if (d !== null) {
                    t.flags |= 128;
                    _m(s, false);
                    e = d.updateQueue;
                    t.updateQueue = e;
                    Bg(t, e);
                    t.subtreeFlags = 0;
                    e = n;
                    n = t.child;
                    while (n !== null) {
                      rh(n, e);
                      n = n.sibling;
                    }
                    G(t, Kr.current & hf | Sp);
                    if (an) {
                      Pr(t, s.treeForkCount);
                    }
                    return t.child;
                  }
                  e = e.sibling;
                }
              }
              if (s.tail !== null && Ii() > Kb) {
                t.flags |= 128;
                u = true;
                _m(s, false);
                t.lanes = 4194304;
              }
            }
          } else {
            if (!u) {
              e = X(d);
              if (e !== null) {
                t.flags |= 128;
                u = true;
                e = e.updateQueue;
                t.updateQueue = e;
                Bg(t, e);
                _m(s, true);
                if (s.tail === null && s.tailMode !== "collapsed" && s.tailMode !== "visible" && !d.alternate && !an) {
                  Zn(t);
                  return null;
                }
              } else if (Ii() * 2 - s.renderingStartTime > Kb && n !== 536870912) {
                t.flags |= 128;
                u = true;
                _m(s, false);
                t.lanes = 4194304;
              }
            }
            if (s.isBackwards) {
              d.sibling = t.child;
              t.child = d;
            } else {
              e = s.last;
              if (e !== null) {
                e.sibling = d;
              } else {
                t.child = d;
              }
              s.last = d;
            }
          }
          if (s.tail !== null) {
            e = s.tail;
            e: {
              for (n = e; n !== null; ) {
                if (n.alternate !== null) {
                  n = false;
                  break e;
                }
                n = n.sibling;
              }
              n = true;
            }
            s.rendering = e;
            s.tail = e.sibling;
            s.renderingStartTime = Ii();
            e.sibling = null;
            d = Kr.current;
            d = u ? d & hf | Sp : d & hf;
            if (s.tailMode === "visible" || s.tailMode === "collapsed" || !n || an) {
              G(t, d);
            } else {
              n = d;
              q(qr, t, t);
              q(Kr, n, t);
              if (sa === null) {
                sa = t;
              }
            }
            if (an) {
              Pr(t, s.treeForkCount);
            }
            return e;
          }
          Zn(t);
          return null;
        case 22:
        case 23:
          I(t);
          p(t);
          s = t.memoizedState !== null;
          if (e !== null) {
            if (e.memoizedState !== null !== s) {
              t.flags |= 8192;
            }
          } else if (s) {
            t.flags |= 8192;
          }
          if (s) {
            if ((n & 536870912) !== 0 && (t.flags & 128) === 0) {
              Zn(t);
              if (t.subtreeFlags & 6) {
                t.flags |= 8192;
              }
            }
          } else {
            Zn(t);
          }
          n = t.updateQueue;
          if (n !== null) {
            Bg(t, n.retryQueue);
          }
          n = null;
          if (e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            n = e.memoizedState.cachePool.pool;
          }
          s = null;
          if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
            s = t.memoizedState.cachePool.pool;
          }
          if (s !== n) {
            t.flags |= 2048;
          }
          if (e !== null) {
            P(bd, t);
          }
          return null;
        case 24:
          n = null;
          if (e !== null) {
            n = e.memoizedState.cache;
          }
          if (t.memoizedState.cache !== n) {
            t.flags |= 2048;
          }
          As(Qi, t);
          Zn(t);
          return null;
        case 25:
          return null;
        case 30:
          t.flags |= 33554432;
          Zn(t);
          return null;
      }
      throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function $7(e, t) {
      Ss(t);
      switch (t.tag) {
        case 1:
          e = t.flags;
          if (e & 65536) {
            t.flags = e & -65537 | 128;
            if ((t.mode & rn) !== Ot) {
              Gl(t);
            }
            return t;
          } else {
            return null;
          }
        case 3:
          As(Qi, t);
          De(t);
          e = t.flags;
          if ((e & 65536) !== 0 && (e & 128) === 0) {
            t.flags = e & -65537 | 128;
            return t;
          } else {
            return null;
          }
        case 26:
        case 27:
        case 5:
          Oe(t);
          return null;
        case 31:
          if (t.memoizedState !== null) {
            I(t);
            if (t.alternate === null) {
              throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
            }
            Ds();
          }
          e = t.flags;
          if (e & 65536) {
            t.flags = e & -65537 | 128;
            if ((t.mode & rn) !== Ot) {
              Gl(t);
            }
            return t;
          } else {
            return null;
          }
        case 13:
          I(t);
          e = t.memoizedState;
          if (e !== null && e.dehydrated !== null) {
            if (t.alternate === null) {
              throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
            }
            Ds();
          }
          e = t.flags;
          if (e & 65536) {
            t.flags = e & -65537 | 128;
            if ((t.mode & rn) !== Ot) {
              Gl(t);
            }
            return t;
          } else {
            return null;
          }
        case 19:
          Z(t);
          e = t.flags;
          if (e & 65536) {
            t.flags = e & -65537 | 128;
            e = t.memoizedState;
            if (e !== null) {
              e.rendering = null;
              e.tail = null;
            }
            t.flags |= 4;
            return t;
          } else {
            return null;
          }
        case 4:
          De(t);
          return null;
        case 10:
          As(t.type, t);
          return null;
        case 22:
        case 23:
          I(t);
          p(t);
          if (e !== null) {
            P(bd, t);
          }
          e = t.flags;
          if (e & 65536) {
            t.flags = e & -65537 | 128;
            if ((t.mode & rn) !== Ot) {
              Gl(t);
            }
            return t;
          } else {
            return null;
          }
        case 24:
          As(Qi, t);
          return null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Kw(e, t) {
      Ss(t);
      switch (t.tag) {
        case 3:
          As(Qi, t);
          De(t);
          break;
        case 26:
        case 27:
        case 5:
          Oe(t);
          break;
        case 4:
          De(t);
          break;
        case 31:
          if (t.memoizedState !== null) {
            I(t);
          }
          break;
        case 13:
          I(t);
          break;
        case 19:
          Z(t);
          break;
        case 10:
          As(t.type, t);
          break;
        case 22:
        case 23:
          I(t);
          p(t);
          if (e !== null) {
            P(bd, t);
          }
          break;
        case 24:
          As(Qi, t);
      }
    }
    function Jo(e) {
      return (e.mode & rn) !== Ot;
    }
    function Zw(e, t) {
      if (Jo(e)) {
        Ba();
        Vm(t, e);
        Rs();
      } else {
        Vm(t, e);
      }
    }
    function V0(e, t, n) {
      if (Jo(e)) {
        Ba();
        Rh(n, e, t);
        Rs();
      } else {
        Rh(n, e, t);
      }
    }
    function Vm(e, t) {
      try {
        var n = t.updateQueue;
        var s = n !== null ? n.lastEffect : null;
        if (s !== null) {
          var u = s.next;
          n = u;
          do {
            if ((n.tag & e) === e && (s = void 0, (e & Sa) !== Ep && (kf = true), s = Ge(t, Y8, n), (e & Sa) !== Ep && (kf = false), s !== void 0 && typeof s != "function")) {
              var d = void 0;
              d = (n.tag & ds) !== 0 ? "useLayoutEffect" : (n.tag & Sa) !== 0 ? "useInsertionEffect" : "useEffect";
              var w = void 0;
              w = s === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof s.then == "function" ? `

It looks like you wrote ${d}(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:

${d}(() => {
  async function fetchData() {
    // You can await here
    const response = await MyAPI.getData(someId);
    // ...
  }
  fetchData();
}, [someId]); // Or [] if effect doesn't need props or state

Learn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching` : " You returned: " + s;
              Ge(t, function(N, L) {
                console.error("%s must not return anything besides a function, which is used for clean-up.%s", N, L);
              }, d, w);
            }
            n = n.next;
          } while (n !== u);
        }
      } catch (N) {
        Rn(t, t.return, N);
      }
    }
    function Rh(e, t, n) {
      try {
        var s = t.updateQueue;
        var u = s !== null ? s.lastEffect : null;
        if (u !== null) {
          var d = u.next;
          s = d;
          do {
            if ((s.tag & e) === e) {
              var w = s.inst;
              var N = w.destroy;
              if (N !== void 0) {
                w.destroy = void 0;
                if ((e & Sa) !== Ep) {
                  kf = true;
                }
                u = t;
                Ge(u, $8, u, n, N);
                if ((e & Sa) !== Ep) {
                  kf = false;
                }
              }
            }
            s = s.next;
          } while (s !== d);
        }
      } catch (L) {
        Rn(t, t.return, L);
      }
    }
    function Yw(e, t) {
      if (Jo(e)) {
        Ba();
        Vm(t, e);
        Rs();
      } else {
        Vm(t, e);
      }
    }
    function j0(e, t, n) {
      if (Jo(e)) {
        Ba();
        Rh(n, e, t);
        Rs();
      } else {
        Rh(n, e, t);
      }
    }
    function $w(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        if (!e.type.defaultProps && !("ref" in e.memoizedProps) && !gf) {
          if (n.props !== e.memoizedProps) {
            console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", Se(e) || "instance");
          }
          if (n.state !== e.memoizedState) {
            console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", Se(e) || "instance");
          }
        }
        try {
          Ge(e, zg, t, n);
        } catch (s) {
          Rn(e, e.return, s);
        }
      }
    }
    function X7(e, t, n) {
      return e.getSnapshotBeforeUpdate(t, n);
    }
    function J7(e, t) {
      var n = t.memoizedProps;
      var s = t.memoizedState;
      t = e.stateNode;
      if (!e.type.defaultProps && !("ref" in e.memoizedProps) && !gf) {
        if (t.props !== e.memoizedProps) {
          console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", Se(e) || "instance");
        }
        if (t.state !== e.memoizedState) {
          console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", Se(e) || "instance");
        }
      }
      try {
        var u = Cs(e.type, n);
        var d = Ge(e, X7, t, u, s);
        n = eE;
        if (d === void 0 && !n.has(e.type)) {
          n.add(e.type);
          Ge(e, function() {
            console.error("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", Se(e));
          });
        }
        t.__reactInternalSnapshotBeforeUpdate = d;
      } catch (w) {
        Rn(e, e.return, w);
      }
    }
    function Xw(e, t, n) {
      n.props = Cs(e.type, e.memoizedProps);
      n.state = e.memoizedState;
      if (Jo(e)) {
        Ba();
        Ge(e, vS, e, t, n);
        Rs();
      } else {
        Ge(e, vS, e, t, n);
      }
    }
    function Q7(e) {
      var t = e.ref;
      if (t !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            n = e.stateNode;
            var s = Sn(e.memoizedProps, n);
            if (n.ref === null || n.ref.name !== s) {
              n.ref = w2(s);
            }
            n = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              n = new os(e);
              ve(e, t6, n);
              e.stateNode = n;
            }
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        if (typeof t == "function") {
          if (Jo(e)) {
            try {
              Ba();
              e.refCleanup = t(n);
            } finally {
              Rs();
            }
          } else {
            e.refCleanup = t(n);
          }
        } else {
          if (typeof t == "string") {
            console.error("String refs are no longer supported.");
          } else if (!t.hasOwnProperty("current")) {
            console.error("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", Se(e));
          }
          t.current = n;
        }
      }
    }
    function Qo(e, t) {
      try {
        Ge(e, Q7, e);
      } catch (n) {
        Rn(e, t, n);
      }
    }
    function Gr(e, t) {
      var n = e.ref;
      var s = e.refCleanup;
      if (n !== null) {
        if (typeof s == "function") {
          try {
            if (Jo(e)) {
              try {
                Ba();
                Ge(e, s);
              } finally {
                Rs(e);
              }
            } else {
              Ge(e, s);
            }
          } catch (u) {
            Rn(e, t, u);
          } finally {
            e.refCleanup = null;
            e = e.alternate;
            if (e != null) {
              e.refCleanup = null;
            }
          }
        } else if (typeof n == "function") {
          try {
            if (Jo(e)) {
              try {
                Ba();
                Ge(e, n, null);
              } finally {
                Rs(e);
              }
            } else {
              Ge(e, n, null);
            }
          } catch (u) {
            Rn(e, t, u);
          }
        } else {
          n.current = null;
        }
      }
    }
    function Jw(e, t, n, s) {
      var u = e.memoizedProps;
      var d = u.id;
      var w = u.onCommit;
      u = u.onRender;
      t = t === null ? "mount" : "update";
      if (Db) {
        t = "nested-update";
      }
      if (typeof u == "function") {
        u(d, t, e.actualDuration, e.treeBaseDuration, e.actualStartTime, n);
      }
      if (typeof w == "function") {
        w(d, t, s, n);
      }
    }
    function ez(e, t, n, s) {
      var u = e.memoizedProps;
      e = u.id;
      u = u.onPostCommit;
      t = t === null ? "mount" : "update";
      if (Db) {
        t = "nested-update";
      }
      if (typeof u == "function") {
        u(e, t, s, n);
      }
    }
    function Pg(e, t) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) {
        for (var n = 0; n < t.length; n++) {
          A2(e.stateNode, t[n]);
        }
      }
    }
    function Qw(e) {
      for (var t = e.return; t !== null && (B0(t) && A2(e.stateNode, t.stateNode), !M0(t)); ) {
        t = t.return;
      }
    }
    function jm(e) {
      for (var t = e.return; t !== null && (B0(t) && n6(e.stateNode, t.stateNode), !M0(t)); ) {
        t = t.return;
      }
    }
    function M0(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function B0(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function P0(e) {
      var t = e.type;
      var n = e.memoizedProps;
      var s = e.stateNode;
      try {
        Ge(e, zz, s, t, n, e);
      } catch (u) {
        Rn(e, e.return, u);
      }
    }
    function O0(e, t, n) {
      try {
        Ge(e, Lz, e.stateNode, e.type, n, t, e);
      } catch (s) {
        Rn(e, e.return, s);
      }
    }
    function eN(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && $u(e.type) || e.tag === 4;
    }
    function F0(e) {
      e: while (true) {
        while (e.sibling === null) {
          if (e.return === null || eN(e.return)) {
            return null;
          }
          e = e.return;
        }
        e.sibling.return = e.return;
        e = e.sibling;
        while (e.tag !== 5 && e.tag !== 6 && e.tag !== 18) {
          if (e.tag === 27 && $u(e.type) || e.flags & 2 || e.child === null || e.tag === 4) {
            continue e;
          }
          e.child.return = e;
          e = e.child;
        }
        if (!(e.flags & 2)) {
          return e.stateNode;
        }
      }
    }
    function I0(e, t, n, s) {
      var u = e.tag;
      if (u === 5 || u === 6) {
        u = e.stateNode;
        if (t) {
          g2(n);
          (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(u, t);
        } else {
          g2(n);
          t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n;
          t.appendChild(u);
          u = n._reactRootContainer;
          if (u == null && t.onclick === null) {
            t.onclick = La;
          }
        }
        Pg(e, s);
        zn = true;
      } else if (u !== 4 && (u === 27 && (Pg(e, s), s = null, $u(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) {
        I0(e, t, n, s);
        e = e.sibling;
        while (e !== null) {
          I0(e, t, n, s);
          e = e.sibling;
        }
      }
    }
    function Og(e, t, n, s) {
      var u = e.tag;
      if (u === 5 || u === 6) {
        u = e.stateNode;
        if (t) {
          n.insertBefore(u, t);
        } else {
          n.appendChild(u);
        }
        Pg(e, s);
        zn = true;
      } else if (u !== 4 && (u === 27 && (Pg(e, s), s = null, $u(e.type) && (n = e.stateNode)), e = e.child, e !== null)) {
        Og(e, t, n, s);
        e = e.sibling;
        while (e !== null) {
          Og(e, t, n, s);
          e = e.sibling;
        }
      }
    }
    function tz(e) {
      var t;
      for (var n = e.return; n !== null; ) {
        if (eN(n)) {
          t = n;
          break;
        }
        n = n.return;
      }
      n = null;
      for (var s = e.return; s !== null; ) {
        if (B0(s)) {
          var u = s.stateNode;
          if (n === null) {
            n = [u];
          } else {
            n.push(u);
          }
        }
        if (M0(s)) {
          break;
        }
        s = s.return;
      }
      if (t == null) {
        throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
      }
      switch (t.tag) {
        case 27:
          t = t.stateNode;
          s = F0(e);
          Og(e, s, t, n);
          break;
        case 5:
          s = t.stateNode;
          if (t.flags & 32) {
            p2(s);
            t.flags &= -33;
          }
          t = F0(e);
          Og(e, t, s, n);
          break;
        case 3:
        case 4:
          t = t.stateNode.containerInfo;
          s = F0(e);
          I0(e, s, t, n);
          break;
        default:
          throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    function tN(e) {
      var t = e.stateNode;
      var n = e.memoizedProps;
      try {
        Ge(e, d6, e.type, n, t, e);
      } catch (s) {
        Rn(e, e.return, s);
      }
    }
    function nN(e) {
      if (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) {
        Bb = true;
      }
    }
    function iN() {
      var e = fl;
      fl = null;
      return e;
    }
    function Lh(e, t, n, s, u) {
      Ga = 0;
      if ((t = rN(e.child, t, n, s, u)) && e._debugTask != null && Ha === null) {
        Ha = e._debugTask;
      }
      return t;
    }
    function rN(e, t, n, s, u) {
      var d = false;
      for (; e !== null; ) {
        if (e.tag === 5) {
          var w = e.stateNode;
          if (s !== null) {
            var N = vv(w);
            s.push(N);
            if (N.view) {
              d = true;
            }
          } else if (!d) {
            if (vv(w).view) {
              d = true;
            }
          }
          Bb = true;
          y2(w, Ga === 0 ? t : t + "_" + Ga, n);
          Ga++;
        } else if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag !== 30 || !u) {
            if (rN(e.child, t, n, s, u)) {
              d = true;
            }
          }
        }
        e = e.sibling;
      }
      return d;
    }
    function el(e, t) {
      while (e !== null) {
        if (e.tag === 5) {
          x2(e.stateNode, e.memoizedProps);
        } else if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag !== 30 || !t) {
            el(e.child, t);
          }
        }
        e = e.sibling;
      }
    }
    function Fg(e) {
      if ((e.subtreeFlags & 18874368) !== 0) {
        for (e = e.child; e !== null; ) {
          if ((e.tag !== 22 || e.memoizedState === null) && (Fg(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
            var t = e.memoizedProps;
            if (t.name == null || t.name === "auto") {
              throw Error("Found a pair with an auto name. This is a bug in React.");
            }
            var n = t.name;
            t = ii(t.default, t.share);
            if (t !== "none") {
              if (!Lh(e, n, t, null, false)) {
                el(e.child, false);
              }
            }
          }
          e = e.sibling;
        }
      }
    }
    function H0(e, t) {
      if (e.tag === 30) {
        var n = e.stateNode;
        var s = e.memoizedProps;
        var u = Sn(s, n);
        var d = ii(s.default, n.paired ? s.share : s.enter);
        if (d !== "none") {
          if (Lh(e, u, d, null, false)) {
            Fg(e);
            if (!n.paired && !t) {
              Vh(e, s.onEnter);
            }
          } else {
            el(e.child, false);
          }
        } else {
          Fg(e);
        }
      } else if ((e.subtreeFlags & 33554432) !== 0) {
        for (e = e.child; e !== null; ) {
          H0(e, t);
          e = e.sibling;
        }
      } else {
        Fg(e);
      }
    }
    function G0(e) {
      if (hs !== null && hs.size !== 0) {
        var t = hs;
        if ((e.subtreeFlags & 18874368) !== 0) {
          for (e = e.child; e !== null; ) {
            if (e.tag !== 22 || e.memoizedState === null) {
              if (e.tag === 30 && (e.flags & 18874368) !== 0) {
                var n = e.memoizedProps;
                var s = n.name;
                if (s != null && s !== "auto") {
                  var u = t.get(s);
                  if (u !== void 0) {
                    var d = ii(n.default, n.share);
                    if (d !== "none") {
                      if (Lh(e, s, d, null, false)) {
                        d = e.stateNode;
                        u.paired = d;
                        d.paired = u;
                        Vh(e, n.onShare);
                      } else {
                        el(e.child, false);
                      }
                    }
                    t.delete(s);
                    if (t.size === 0) {
                      break;
                    }
                  }
                }
              }
              G0(e);
            }
            e = e.sibling;
          }
        }
      }
    }
    function U0(e) {
      if (e.tag === 30) {
        var t = e.memoizedProps;
        var n = Sn(t, e.stateNode);
        var s = hs !== null ? hs.get(n) : void 0;
        var u = ii(t.default, s !== void 0 ? t.share : t.exit);
        if (u !== "none") {
          if (Lh(e, n, u, null, false)) {
            if (s !== void 0) {
              u = e.stateNode;
              s.paired = u;
              u.paired = s;
              hs.delete(n);
              Vh(e, t.onShare);
            } else {
              Vh(e, t.onExit);
            }
          } else {
            el(e.child, false);
          }
        }
        if (hs !== null) {
          G0(e);
        }
      } else if ((e.subtreeFlags & 33554432) !== 0) {
        for (e = e.child; e !== null; ) {
          U0(e);
          e = e.sibling;
        }
      } else if (hs !== null) {
        G0(e);
      }
    }
    function aN(e) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var t = e.memoizedProps;
          var n = Sn(t, e.stateNode);
          t = ii(t.default, t.update);
          e.flags &= -5;
          if (t !== "none") {
            Lh(e, n, t, e.memoizedState = [], false);
          }
        } else if ((e.subtreeFlags & 33554432) !== 0) {
          aN(e);
        }
        e = e.sibling;
      }
    }
    function W0(e) {
      if ((e.subtreeFlags & 18874368) !== 0) {
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var t = e.stateNode;
              if (t.paired !== null) {
                t.paired = null;
                el(e.child, false);
              }
            }
            W0(e);
          }
          e = e.sibling;
        }
      }
    }
    function Ig(e) {
      if (e.tag === 30) {
        e.stateNode.paired = null;
        el(e.child, false);
        W0(e);
      } else if ((e.subtreeFlags & 33554432) !== 0) {
        for (e = e.child; e !== null; ) {
          Ig(e);
          e = e.sibling;
        }
      } else {
        W0(e);
      }
    }
    function sN(e) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          el(e.child, false);
        } else if ((e.subtreeFlags & 33554432) !== 0) {
          sN(e);
        }
        e = e.sibling;
      }
    }
    function q0(e, t, n, s, u, d, w) {
      var N = false;
      for (; t !== null; ) {
        if (t.tag === 5) {
          var L = t.stateNode;
          if (d !== null && Ga < d.length) {
            var V = d[Ga];
            var ae = vv(L);
            if (V.view || ae.view) {
              N = true;
            }
            var fe;
            if (fe = (e.flags & 4) === 0) {
              if (ae.clip) {
                fe = true;
              } else {
                fe = V.rect;
                var he2 = ae.rect;
                fe = fe.y !== he2.y || fe.x !== he2.x || fe.height !== he2.height || fe.width !== he2.width;
              }
            }
            if (fe) {
              e.flags |= 4;
            }
            if (ae.abs) {
              ae = !V.abs;
            } else {
              V = V.rect;
              ae = ae.rect;
              ae = V.height !== ae.height || V.width !== ae.width;
            }
            if (ae) {
              e.flags |= 32;
            }
          } else {
            e.flags |= 32;
          }
          if ((e.flags & 4) !== 0) {
            y2(L, Ga === 0 ? n : n + "_" + Ga, u);
          }
          if (!N || (e.flags & 4) === 0) {
            if (fl === null) {
              fl = [];
            }
            fl.push(L, Ga === 0 ? s : s + "_" + Ga, t.memoizedProps);
          }
          Ga++;
        } else if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && w) {
            e.flags |= t.flags & 32;
          } else if (q0(e, t.child, n, s, u, d, w)) {
            N = true;
          }
        }
        t = t.sibling;
      }
      return N;
    }
    function oN(e, t) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var n = e.memoizedProps;
          var s = e.stateNode;
          var u = Sn(n, s);
          var d = ii(n.default, n.update);
          var w;
          w = e.memoizedState;
          e.memoizedState = null;
          s = e;
          var N = e.child;
          var L = u;
          Ga = 0;
          d = q0(s, N, L, u, d, w, false);
          if ((e.flags & 4) !== 0 && d) {
            Vh(e, n.onUpdate);
          }
        } else if ((e.subtreeFlags & 33554432) !== 0) {
          oN(e);
        }
        e = e.sibling;
      }
    }
    function lN(e) {
      var t = e.memoizedProps.name;
      if (t != null && t !== "auto") {
        var n = Pb.get(t);
        if (n !== void 0) {
          if (n !== e && n !== e.alternate && !tE[t]) {
            tE[t] = true;
            var s = JSON.stringify(t);
            Ge(e, function() {
              console.error("There are two <ViewTransition name=%s> components with the same name mounted at the same time. This is not supported and will cause View Transitions to error. Try to use a more unique name e.g. by using a namespace prefix and adding the id of an item to the name.", s);
            });
            Ge(n, function() {
              console.error("The existing <ViewTransition name=%s> duplicate has this stack trace.", s);
            });
          }
        } else {
          Pb.set(t, e);
        }
      }
    }
    function uN(e) {
      var t = e.memoizedProps.name;
      if (t != null && t !== "auto") {
        var n = Pb.get(t);
        if (n !== void 0 && (n === e || n === e.alternate)) {
          Pb.delete(t);
        }
      }
    }
    function cN(e, t) {
      if (t.tag === 31) {
        t = t.memoizedState;
        return e.memoizedState !== null && t === null;
      } else if (t.tag === 13) {
        e = e.memoizedState;
        t = t.memoizedState;
        return e !== null && e.dehydrated !== null && (t === null || t.dehydrated === null);
      } else if (t.tag === 3) {
        return e.memoizedState.isDehydrated && (t.flags & 256) === 0;
      } else {
        return false;
      }
    }
    function nz(e, t, n) {
      e = e.containerInfo;
      ly = Rf;
      e = Kt(e);
      if (mn(e)) {
        if ("selectionStart" in e) {
          var s = {
            start: e.selectionStart,
            end: e.selectionEnd
          };
        } else {
          e: {
            s = (s = e.ownerDocument) && s.defaultView || window;
            var u = s.getSelection && s.getSelection();
            if (u && u.rangeCount !== 0) {
              s = u.anchorNode;
              var d = u.anchorOffset;
              var w = u.focusNode;
              u = u.focusOffset;
              try {
                s.nodeType;
                w.nodeType;
              } catch {
                s = null;
                break e;
              }
              var N = 0;
              var L = -1;
              var V = -1;
              var ae = 0;
              var fe = 0;
              var he2 = e;
              var Ae = null;
              t: while (true) {
                for (var Ke; he2 !== s || d !== 0 && he2.nodeType !== 3 || (L = N + d), he2 !== w || u !== 0 && he2.nodeType !== 3 || (V = N + u), he2.nodeType === 3 && (N += he2.nodeValue.length), (Ke = he2.firstChild) !== null; ) {
                  Ae = he2;
                  he2 = Ke;
                }
                while (true) {
                  if (he2 === e) {
                    break t;
                  }
                  if (Ae === s && ++ae === d) {
                    L = N;
                  }
                  if (Ae === w && ++fe === u) {
                    V = N;
                  }
                  if ((Ke = he2.nextSibling) !== null) {
                    break;
                  }
                  he2 = Ae;
                  Ae = he2.parentNode;
                }
                he2 = Ke;
              }
              s = L === -1 || V === -1 ? null : {
                start: L,
                end: V
              };
            } else {
              s = null;
            }
          }
        }
        s = s || {
          start: 0,
          end: 0
        };
      } else {
        s = null;
      }
      uy = {
        focusedElem: e,
        selectionRange: s
      };
      Rf = false;
      n = (n & 335544064) === n;
      zr = t;
      t = n ? 9270 : 1024;
      while (zr !== null) {
        e = zr;
        if (n && (s = e.deletions, s !== null)) {
          for (d = 0; d < s.length; d++) {
            if (n) {
              U0(s[d]);
            }
          }
        }
        if (e.alternate === null && (e.flags & 2) !== 0) {
          if (n) {
            nN(e);
          }
          Hg(n);
        } else {
          if (e.tag === 22) {
            s = e.alternate;
            if (e.memoizedState !== null) {
              if (s !== null && s.memoizedState === null && n) {
                U0(s);
              }
              Hg(n);
              continue;
            } else if (s !== null && s.memoizedState !== null) {
              if (n) {
                nN(e);
              }
              Hg(n);
              continue;
            }
          }
          s = e.child;
          if ((e.subtreeFlags & t) !== 0 && s !== null) {
            s.return = e;
            zr = s;
          } else {
            if (n) {
              aN(e);
            }
            Hg(n);
          }
        }
      }
      hs = null;
    }
    function Hg(e) {
      while (zr !== null) {
        var t = zr;
        var n = t;
        var s = e;
        var u = n.alternate;
        var d = n.flags;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((d & 1024) !== 0 && u !== null) {
              J7(n, u);
            }
            break;
          case 3:
            if ((d & 1024) !== 0) {
              s = n.stateNode.containerInfo;
              n = s.nodeType;
              if (n === 9) {
                xv(s);
              } else if (n === 1) {
                switch (s.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    xv(s);
                    break;
                  default:
                    s.textContent = "";
                }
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
            if (s && u !== null) {
              s = u;
              u = n;
              n = Sn(s.memoizedProps, s.stateNode);
              u = u.memoizedProps;
              u = ii(u.default, u.update);
              if (u !== "none") {
                Lh(s, n, u, s.memoizedState = [], true);
              }
            }
            break;
          default:
            if ((d & 1024) !== 0) {
              throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            }
        }
        s = t.sibling;
        if (s !== null) {
          s.return = t.return;
          zr = s;
          break;
        }
        zr = t.return;
      }
    }
    function dN(e, t, n) {
      var s = Or();
      var u = Ma();
      var d = zs();
      var w = is();
      var N = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          yo(e, n);
          if (N & 4) {
            Zw(n, ds | Gs);
          }
          break;
        case 1:
          yo(e, n);
          if (N & 4) {
            e = n.stateNode;
            if (t === null) {
              if (!n.type.defaultProps && !("ref" in n.memoizedProps) && !gf) {
                if (e.props !== n.memoizedProps) {
                  console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", Se(n) || "instance");
                }
                if (e.state !== n.memoizedState) {
                  console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", Se(n) || "instance");
                }
              }
              if (Jo(n)) {
                Ba();
                Ge(n, A5, n, e);
                Rs();
              } else {
                Ge(n, A5, n, e);
              }
            } else {
              var L = Cs(n.type, t.memoizedProps);
              t = t.memoizedState;
              if (!n.type.defaultProps && !("ref" in n.memoizedProps) && !gf) {
                if (e.props !== n.memoizedProps) {
                  console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", Se(n) || "instance");
                }
                if (e.state !== n.memoizedState) {
                  console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", Se(n) || "instance");
                }
              }
              if (Jo(n)) {
                Ba();
                Ge(n, pS, n, e, L, t, e.__reactInternalSnapshotBeforeUpdate);
                Rs();
              } else {
                Ge(n, pS, n, e, L, t, e.__reactInternalSnapshotBeforeUpdate);
              }
            }
          }
          if (N & 64) {
            $w(n);
          }
          if (N & 512) {
            Qo(n, n.return);
          }
          break;
        case 3:
          t = ja();
          yo(e, n);
          if (N & 64 && (N = n.updateQueue, N !== null)) {
            L = null;
            if (n.child !== null) {
              switch (n.child.tag) {
                case 27:
                case 5:
                  L = n.child.stateNode;
                  break;
                case 1:
                  L = n.child.stateNode;
              }
            }
            try {
              Ge(n, zg, N, L);
            } catch (ae) {
              Rn(n, n.return, ae);
            }
          }
          e.effectDuration += Mu(t);
          break;
        case 27:
          if (t === null && N & 4) {
            tN(n);
          }
        case 26:
        case 5:
          yo(e, n);
          if (t === null) {
            if (N & 4) {
              P0(n);
            } else if (N & 64) {
              e = n.type;
              t = n.memoizedProps;
              L = n.stateNode;
              try {
                Ge(n, Rz, L, e, t, n);
              } catch (ae) {
                Rn(n, n.return, ae);
              }
            }
          }
          if (N & 512) {
            Qo(n, n.return);
          }
          break;
        case 12:
          if (N & 4) {
            N = ja();
            yo(e, n);
            e = n.stateNode;
            e.effectDuration += Bu(N);
            try {
              Ge(n, Jw, n, t, nu, e.effectDuration);
            } catch (ae) {
              Rn(n, n.return, ae);
            }
          } else {
            yo(e, n);
          }
          break;
        case 31:
          yo(e, n);
          if (N & 4) {
            pN(e, n);
          }
          break;
        case 13:
          yo(e, n);
          if (N & 4) {
            gN(e, n);
          }
          if (N & 64) {
            e = n.memoizedState;
            if (e !== null) {
              e = e.dehydrated;
              if (e !== null) {
                N = pz.bind(null, n);
                a6(e, N);
              }
            }
          }
          break;
        case 22:
          N = n.memoizedState !== null || Tr;
          if (!N) {
            var V = t !== null && t.memoizedState !== null || Vn;
            t = Tr;
            L = Vn;
            Tr = N;
            if ((Vn = V) && !L) {
              N = Ob;
              if ((n.subtreeFlags & 8772) !== 0) {
                N |= H5;
              }
              _s(e, n, N);
              if ((n.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && Vt - Lt > 0.05) {
                ao(n, Lt, Vt);
              }
            } else {
              yo(e, n);
            }
            Tr = t;
            Vn = L;
          }
          break;
        case 30:
          if (N & 18874368) {
            lN(n);
          }
          yo(e, n);
          if (N & 512) {
            Qo(n, n.return);
          }
          break;
        case 7:
          if (N & 512) {
            Qo(n, n.return);
          }
        default:
          yo(e, n);
      }
      if ((n.mode & rn) !== Ot && Lt >= 0 && Vt >= 0) {
        if (Di || gi > 0.05) {
          br(n, Lt, Vt, gi, ci);
        }
        if (n.alternate === null && n.return !== null && n.return.alternate !== null && Vt - Lt > 0.05) {
          if (!cN(n.return.alternate, n.return)) {
            Br(n, Lt, Vt, "Mount");
          }
        }
      }
      yr(s);
      Ts(u);
      ci = d;
      Di = w;
    }
    function K0(e, t) {
      for (e = e.child; e !== null; ) {
        hN(e, t);
        e = e.sibling;
      }
    }
    function hN(e, t) {
      switch (e.tag) {
        case 5:
        case 26:
          try {
            var n = e.stateNode;
            if (t) {
              Ge(e, Mz, n);
            } else {
              Ge(e, Oz, e.stateNode, e.memoizedProps);
            }
          } catch (d) {
            Rn(e, e.return, d);
          }
          Z0(e, t);
          break;
        case 6:
          try {
            var s = e.stateNode;
            if (t) {
              Ge(e, Bz, s);
            } else {
              Ge(e, Fz, s, e.memoizedProps);
            }
            zn = true;
          } catch (d) {
            Rn(e, e.return, d);
          }
          break;
        case 18:
          try {
            var u = e.stateNode;
            if (t) {
              Ge(e, jz, u);
            } else {
              Ge(e, Pz, e.stateNode);
            }
          } catch (d) {
            Rn(e, e.return, d);
          }
          break;
        case 22:
        case 23:
          if (e.memoizedState === null) {
            K0(e, t);
          }
          break;
        default:
          K0(e, t);
      }
    }
    function Z0(e, t) {
      if (e.subtreeFlags & 67108864) {
        for (e = e.child; e !== null; ) {
          e: {
            var n = e;
            var s = t;
            switch (n.tag) {
              case 4:
                hN(n, s);
                break e;
              case 22:
                if (n.memoizedState === null) {
                  Z0(n, s);
                }
                break e;
              default:
                Z0(n, s);
            }
          }
          e = e.sibling;
        }
      }
    }
    function fN(e) {
      var t = e.alternate;
      if (t !== null) {
        e.alternate = null;
        fN(t);
      }
      e.child = null;
      e.deletions = null;
      e.sibling = null;
      if (e.tag === 5) {
        t = e.stateNode;
        if (t !== null) {
          ji(t);
        }
      }
      e.stateNode = null;
      e._debugOwner = null;
      e.return = null;
      e.dependencies = null;
      e.memoizedProps = null;
      e.memoizedState = null;
      e.pendingProps = null;
      e.stateNode = null;
      e.updateQueue = null;
    }
    function vo(e, t, n) {
      for (n = n.child; n !== null; ) {
        mN(e, t, n);
        n = n.sibling;
      }
    }
    function mN(e, t, n) {
      if (ra && typeof ra.onCommitFiberUnmount == "function") {
        try {
          ra.onCommitFiberUnmount(qh, n);
        } catch (V) {
          if (!al) {
            al = true;
            console.error("React instrumentation encountered an error: %o", V);
          }
        }
      }
      var s = Or();
      var u = Ma();
      var d = zs();
      var w = is();
      switch (n.tag) {
        case 26:
          if (!Vn) {
            Gr(n, t);
          }
          vo(e, t, n);
          if (n.memoizedState) {
            n.memoizedState.count--;
          } else if (n.stateNode && !Vn) {
            e = n.stateNode;
            e.parentNode.removeChild(e);
          }
          break;
        case 27:
          if (!Vn) {
            Gr(n, t);
          }
          jm(n);
          var N = tr;
          var L = Ua;
          if ($u(n.type)) {
            tr = n.stateNode;
            Ua = false;
          }
          vo(e, t, n);
          Ge(n, _2, n.stateNode, n.type, n.memoizedProps);
          tr = N;
          Ua = L;
          break;
        case 5:
          if (!Vn) {
            Gr(n, t);
          }
          jm(n);
        case 6:
          if (n.tag === 6) {
            jm(n);
          }
          N = tr;
          L = Ua;
          tr = null;
          vo(e, t, n);
          tr = N;
          Ua = L;
          if (tr !== null) {
            if (Ua) {
              try {
                Ge(n, Vz, tr, n.stateNode);
                zn = true;
              } catch (V) {
                Rn(n, t, V);
              }
            } else {
              try {
                Ge(n, _z, tr, n.stateNode);
                zn = true;
              } catch (V) {
                Rn(n, t, V);
              }
            }
          }
          break;
        case 18:
          if (tr !== null) {
            if (Ua) {
              e = tr;
              b2(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode);
              Ih(e);
            } else {
              b2(tr, n.stateNode);
            }
          }
          break;
        case 4:
          N = tr;
          L = Ua;
          tr = n.stateNode.containerInfo;
          Ua = true;
          vo(e, t, n);
          tr = N;
          Ua = L;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Rh(Sa, n, t);
          if (!Vn) {
            V0(n, t, ds);
          }
          vo(e, t, n);
          break;
        case 1:
          if (!Vn) {
            Gr(n, t);
            N = n.stateNode;
            if (typeof N.componentWillUnmount == "function") {
              Xw(n, t, N);
            }
          }
          vo(e, t, n);
          break;
        case 21:
          vo(e, t, n);
          break;
        case 22:
          Vn = (N = Vn) || n.memoizedState !== null;
          vo(e, t, n);
          Vn = N;
          break;
        case 30:
          if (n.flags & 18874368) {
            uN(n);
          }
          Gr(n, t);
          vo(e, t, n);
          break;
        case 7:
          if (!Vn) {
            Gr(n, t);
          }
          vo(e, t, n);
          break;
        default:
          vo(e, t, n);
      }
      if ((n.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && (Di || gi > 0.05)) {
        br(n, Lt, Vt, gi, ci);
      }
      yr(s);
      Ts(u);
      ci = d;
      Di = w;
    }
    function pN(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          Ge(t, o6, e);
        } catch (n) {
          Rn(t, t.return, n);
        }
      }
    }
    function gN(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) {
        try {
          Ge(t, l6, e);
        } catch (n) {
          Rn(t, t.return, n);
        }
      }
    }
    function iz(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          if (t === null) {
            t = e.stateNode = new nE();
          }
          return t;
        case 22:
          e = e.stateNode;
          t = e._retryCache;
          if (t === null) {
            t = e._retryCache = new nE();
          }
          return t;
        default:
          throw Error("Unexpected Suspense handler tag (" + e.tag + "). This is a bug in React.");
      }
    }
    function Gg(e, t) {
      var n = iz(e);
      t.forEach(function(s) {
        if (!n.has(s)) {
          n.add(s);
          if (sl) {
            if (bf !== null && vf !== null) {
              Om(vf, bf);
            } else {
              throw Error("Expected finished root and lanes to be set. This is a bug in React.");
            }
          }
          var u = gz.bind(null, e, s);
          s.then(u, u);
        }
      });
    }
    function ba(e, t, n) {
      var s = t.deletions;
      if (s !== null) {
        for (var u = 0; u < s.length; u++) {
          var d = e;
          var w = t;
          var N = s[u];
          var L = Or();
          var V = w;
          e: while (V !== null) {
            switch (V.tag) {
              case 27:
                if ($u(V.type)) {
                  tr = V.stateNode;
                  Ua = false;
                  break e;
                }
                break;
              case 5:
                tr = V.stateNode;
                Ua = false;
                break e;
              case 3:
              case 4:
                tr = V.stateNode.containerInfo;
                Ua = true;
                break e;
            }
            V = V.return;
          }
          if (tr === null) {
            throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
          }
          mN(d, w, N);
          tr = null;
          Ua = false;
          if ((N.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && Vt - Lt > 0.05) {
            Br(N, Lt, Vt, "Unmount");
          }
          yr(L);
          d = N;
          w = d.alternate;
          if (w !== null) {
            w.return = null;
          }
          d.return = null;
        }
      }
      if (t.subtreeFlags & 13886) {
        for (t = t.child; t !== null; ) {
          bN(t, e, n);
          t = t.sibling;
        }
      }
    }
    function bN(e, t, n) {
      var s = Or();
      var u = Ma();
      var d = zs();
      var w = is();
      var N = e.alternate;
      var L = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (L & 4 && (N = e.updateQueue, N = N !== null ? N.events : null, N !== null)) {
            for (var V = 0; V < N.length; V++) {
              var ae = N[V];
              ae.ref.impl = ae.nextImpl;
            }
          }
          ba(t, e, n);
          va(e);
          if (L & 4) {
            Rh(Sa | Gs, e, e.return);
            Vm(Sa | Gs, e);
            V0(e, e.return, ds | Gs);
          }
          break;
        case 1:
          ba(t, e, n);
          va(e);
          if (L & 512) {
            if (!Vn && N !== null) {
              Gr(N, N.return);
            }
          }
          if (L & 64 && Tr) {
            t = e.updateQueue;
            if (t !== null) {
              n = t.callbacks;
              if (n !== null) {
                L = t.shared.hiddenCallbacks;
                t.shared.hiddenCallbacks = L === null ? n : L.concat(n);
              }
            }
          }
          break;
        case 26:
          V = Do;
          ba(t, e, n);
          va(e);
          if (L & 512) {
            if (!Vn && N !== null) {
              Gr(N, N.return);
            }
          }
          if (L & 4) {
            L = N !== null ? N.memoizedState : null;
            n = e.memoizedState;
            if (N === null) {
              if (n === null) {
                if (e.stateNode === null) {
                  if (Tr) {
                    e.stateNode = m2(e.type, e.memoizedProps, t.containerInfo, e);
                  } else {
                    e: {
                      t = e.type;
                      n = e.memoizedProps;
                      L = V.ownerDocument || V;
                      t: switch (t) {
                        case "title":
                          N = L.getElementsByTagName("title")[0];
                          if (!N || N[Jm] || N[Wr] || N.namespaceURI === Zh || N.hasAttribute("itemprop")) {
                            N = L.createElement(t);
                            L.head.insertBefore(N, L.querySelector("head > title"));
                          }
                          Ur(N, t, n);
                          N[Wr] = e;
                          vn(N);
                          t = N;
                          break e;
                        case "link":
                          if (V = P2("link", "href", L).get(t + (n.href || ""))) {
                            for (ae = 0; ae < V.length; ae++) {
                              N = V[ae];
                              if (N.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && N.getAttribute("rel") === (n.rel == null ? null : n.rel) && N.getAttribute("title") === (n.title == null ? null : n.title) && N.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                V.splice(ae, 1);
                                break t;
                              }
                            }
                          }
                          N = L.createElement(t);
                          Ur(N, t, n);
                          L.head.appendChild(N);
                          break;
                        case "meta":
                          if (V = P2("meta", "content", L).get(t + (n.content || ""))) {
                            for (ae = 0; ae < V.length; ae++) {
                              N = V[ae];
                              gt(n.content, "content");
                              if (N.getAttribute("content") === (n.content == null ? null : "" + n.content) && N.getAttribute("name") === (n.name == null ? null : n.name) && N.getAttribute("property") === (n.property == null ? null : n.property) && N.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && N.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                                V.splice(ae, 1);
                                break t;
                              }
                            }
                          }
                          N = L.createElement(t);
                          Ur(N, t, n);
                          L.head.appendChild(N);
                          break;
                        default:
                          throw Error('getNodesForType encountered a type it did not expect: "' + t + '". This is a bug in React.');
                      }
                      N[Wr] = e;
                      vn(N);
                      t = N;
                    }
                    e.stateNode = t;
                  }
                } else if (!Tr) {
                  Av(V, e.type, e.stateNode);
                }
              } else {
                e.stateNode = B2(V, n, e.memoizedProps);
              }
            } else if (L !== n) {
              if (L === null) {
                t = N.stateNode;
                if (t !== null && !Vn) {
                  t.parentNode.removeChild(t);
                }
              } else {
                L.count--;
              }
              if (n === null) {
                if (!Tr) {
                  Av(V, e.type, e.stateNode);
                }
              } else {
                B2(V, n, e.memoizedProps);
              }
            } else if (n === null && e.stateNode !== null) {
              O0(e, e.memoizedProps, N.memoizedProps);
            }
          }
          break;
        case 27:
          ba(t, e, n);
          va(e);
          if (L & 512) {
            if (!Vn && N !== null) {
              Gr(N, N.return);
            }
          }
          if (N !== null && L & 4) {
            O0(e, e.memoizedProps, N.memoizedProps);
          }
          break;
        case 5:
          V = ml;
          ml = false;
          ba(t, e, n);
          ml = V;
          va(e);
          if (L & 512) {
            if (!Vn && N !== null) {
              Gr(N, N.return);
            }
          }
          if (e.flags & 32) {
            t = e.stateNode;
            try {
              Ge(e, p2, t);
              zn = true;
            } catch (Ke) {
              Rn(e, e.return, Ke);
            }
          }
          if (L & 4 && e.stateNode != null) {
            t = e.memoizedProps;
            O0(e, t, N !== null ? N.memoizedProps : t);
          }
          if (L & 1024) {
            G5 = true;
            if (e.type !== "form") {
              console.error("Unexpected host component type. Expected a form. This is a bug in React.");
            }
          }
          break;
        case 6:
          ba(t, e, n);
          va(e);
          if (L & 4) {
            if (e.stateNode === null) {
              throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
            }
            t = e.memoizedProps;
            n = N !== null ? N.memoizedProps : t;
            L = e.stateNode;
            try {
              Ge(e, Cz, L, n, t);
              zn = true;
            } catch (Ke) {
              Rn(e, e.return, Ke);
            }
          }
          break;
        case 3:
          V = ja();
          zn = false;
          u1 = null;
          ae = Do;
          Do = Wm(t.containerInfo);
          ba(t, e, n);
          Do = ae;
          va(e);
          if (L & 4 && N !== null && N.memoizedState.isDehydrated) {
            try {
              Ge(e, s6, t.containerInfo);
            } catch (Ke) {
              Rn(e, e.return, Ke);
            }
          }
          if (G5) {
            G5 = false;
            vN(e);
          }
          t.effectDuration += Mu(V);
          zn = false;
          break;
        case 4:
          L = ml;
          ml = Tr;
          N = Ta();
          V = Do;
          Do = Wm(e.stateNode.containerInfo);
          ba(t, e, n);
          va(e);
          Do = V;
          if (zn && zp) {
            Fb = true;
          }
          zn = N;
          ml = L;
          break;
        case 12:
          L = ja();
          ba(t, e, n);
          va(e);
          e.stateNode.effectDuration += Bu(L);
          break;
        case 31:
          ba(t, e, n);
          va(e);
          if (L & 4) {
            t = e.updateQueue;
            if (t !== null) {
              e.updateQueue = null;
              Gg(e, t);
            }
          }
          break;
        case 13:
          ba(t, e, n);
          va(e);
          if (e.child.flags & 8192 && e.memoizedState !== null != (N !== null && N.memoizedState !== null)) {
            qb = Ii();
          }
          if (L & 4) {
            t = e.updateQueue;
            if (t !== null) {
              e.updateQueue = null;
              Gg(e, t);
            }
          }
          break;
        case 22:
          V = e.memoizedState !== null;
          ae = N !== null && N.memoizedState !== null;
          var fe = Tr;
          var he2 = Vn;
          var Ae = ml;
          Tr = fe || V;
          ml = Ae || V;
          Vn = he2 || ae;
          ba(t, e, n);
          Vn = he2;
          ml = Ae;
          Tr = fe;
          if (ae && !V && !fe && !he2 && (e.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && Vt - Lt > 0.05) {
            ao(e, Lt, Vt);
          }
          va(e);
          if (L & 8192) {
            t = e.stateNode;
            t._visibility = V ? t._visibility & ~op : t._visibility | op;
            if (!!V && N !== null && !ae && !Tr && !Vn) {
              t = Ob;
              n = ae || Vn;
              N = Tr;
              ae = Vn;
              Tr = V || Tr;
              Vn = n;
              Ku(e, t);
              if ((e.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && Vt - Lt > 0.05) {
                Br(e, Lt, Vt, "Disconnect");
              }
              Tr = N;
              Vn = ae;
            }
            if (!!V || !ml) {
              K0(e, V);
            }
          }
          if (L & 4) {
            t = e.updateQueue;
            if (t !== null) {
              n = t.retryQueue;
              if (n !== null) {
                t.retryQueue = null;
                Gg(e, n);
              }
            }
          }
          break;
        case 19:
          ba(t, e, n);
          va(e);
          if (L & 4) {
            t = e.updateQueue;
            if (t !== null) {
              e.updateQueue = null;
              Gg(e, t);
            }
          }
          break;
        case 30:
          if (L & 512) {
            if (!Vn && N !== null) {
              Gr(N, N.return);
            }
          }
          L = Ta();
          V = zp;
          ae = (n & 335544064) === n;
          fe = e.memoizedProps;
          zp = ae && ii(fe.default, fe.update) !== "none";
          ba(t, e, n);
          va(e);
          if (ae && N !== null && zn) {
            e.flags |= 4;
          }
          zp = V;
          zn = L;
          break;
        case 21:
          break;
        case 7:
          if (L & 512) {
            if (!Vn && N !== null) {
              Gr(N, N.return);
            }
          }
          if (N && N.stateNode !== null) {
            N.stateNode._fragmentFiber = e;
          }
        default:
          ba(t, e, n);
          va(e);
      }
      if ((e.mode & rn) !== Ot && Lt >= 0 && Vt >= 0) {
        if (Di || gi > 0.05) {
          br(e, Lt, Vt, gi, ci);
        }
        if (e.alternate === null && e.return !== null && e.return.alternate !== null && Vt - Lt > 0.05) {
          if (!cN(e.return.alternate, e.return)) {
            Br(e, Lt, Vt, "Mount");
          }
        }
      }
      yr(s);
      Ts(u);
      ci = d;
      Di = w;
    }
    function va(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          Ge(e, tz, e);
        } catch (n) {
          Rn(e, e.return, n);
        }
        e.flags &= -3;
      }
      if (t & 4096) {
        e.flags &= -4097;
      }
    }
    function vN(e) {
      if (e.subtreeFlags & 1024) {
        for (e = e.child; e !== null; ) {
          var t = e;
          vN(t);
          if (t.tag === 5 && t.flags & 1024) {
            t = t.stateNode;
            Rf = true;
            t.reset();
            Rf = false;
          }
          e = e.sibling;
        }
      }
    }
    function Ch(e, t) {
      if (t.subtreeFlags & 9270) {
        for (t = t.child; t !== null; ) {
          yN(t, e);
          t = t.sibling;
        }
      } else {
        oN(t);
      }
    }
    function yN(e, t) {
      var n = e.alternate;
      if (n === null) {
        H0(e, false);
      } else {
        switch (e.tag) {
          case 3:
            U5 = pl = false;
            iN();
            Ch(t, e);
            if (!pl && !Fb) {
              e = fl;
              if (e !== null) {
                for (var s = 0; s < e.length; s += 3) {
                  n = e[s];
                  var u = e[s + 1];
                  x2(n, e[s + 2]);
                  n = n.ownerDocument.documentElement;
                  if (n !== null) {
                    n.animate({
                      opacity: [0, 0],
                      pointerEvents: ["none", "none"]
                    }, {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition-group(" + u + ")"
                    });
                  }
                }
              }
              e = t.containerInfo;
              e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement;
              if (e !== null && e.style.viewTransitionName === "") {
                e.style.viewTransitionName = "none";
                e.animate({
                  opacity: [0, 0],
                  pointerEvents: ["none", "none"]
                }, {
                  duration: 0,
                  fill: "forwards",
                  pseudoElement: "::view-transition-group(root)"
                });
                e.animate({
                  width: [0, 0],
                  height: [0, 0]
                }, {
                  duration: 0,
                  fill: "forwards",
                  pseudoElement: "::view-transition"
                });
              }
              U5 = true;
            }
            fl = null;
            break;
          case 5:
            Ch(t, e);
            break;
          case 4:
            s = pl;
            pl = false;
            Ch(t, e);
            if (pl) {
              Fb = true;
            }
            pl = s;
            break;
          case 22:
            if (e.memoizedState === null) {
              if (n.memoizedState !== null) {
                H0(e, false);
              } else {
                Ch(t, e);
              }
            }
            break;
          case 30:
            s = pl;
            u = iN();
            pl = false;
            Ch(t, e);
            if (pl) {
              e.flags |= 4;
            }
            var d = e.memoizedProps;
            var w = e.stateNode;
            t = Sn(d, w);
            w = Sn(n.memoizedProps, w);
            var N = ii(d.default, d.update);
            if (N === "none") {
              t = false;
            } else {
              d = n.memoizedState;
              n.memoizedState = null;
              n = e.child;
              Ga = 0;
              t = q0(e, n, t, w, N, d, true);
              if (Ga !== (d === null ? 0 : d.length)) {
                e.flags |= 32;
              }
            }
            if ((e.flags & 4) !== 0 && t) {
              Vh(e, e.memoizedProps.onUpdate);
              fl = u;
            } else if (u !== null) {
              u.push.apply(u, fl);
              fl = u;
            }
            pl = (e.flags & 32) !== 0 ? true : s;
            break;
          default:
            Ch(t, e);
        }
      }
    }
    function yo(e, t) {
      if (t.subtreeFlags & 8772) {
        for (t = t.child; t !== null; ) {
          dN(e, t.alternate, t);
          t = t.sibling;
        }
      }
    }
    function xN(e, t) {
      var n = Or();
      var s = Ma();
      var u = zs();
      var d = is();
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          V0(e, e.return, ds);
          Ku(e, t);
          break;
        case 1:
          Gr(e, e.return);
          var w = e.stateNode;
          if (typeof w.componentWillUnmount == "function") {
            Xw(e, e.return, w);
          }
          Ku(e, t);
          break;
        case 27:
          if ((t & Ob) !== Tp) {
            Ge(e, _2, e.stateNode, e.type, e.memoizedProps);
          }
        case 5:
          Gr(e, e.return);
          if (e.tag === 5 || e.tag === 27) {
            jm(e);
          }
          Ku(e, t);
          break;
        case 6:
          jm(e);
          break;
        case 26:
          Gr(e, e.return);
          w = e.stateNode;
          if (e.memoizedState === null && w !== null && !Vn) {
            w.parentNode.removeChild(w);
          }
          Ku(e, t);
          break;
        case 22:
          if (e.memoizedState === null) {
            Ku(e, t);
          }
          break;
        case 30:
          if (e.flags & 18874368) {
            uN(e);
          }
          Gr(e, e.return);
          Ku(e, t);
          break;
        case 7:
          Gr(e, e.return);
        default:
          Ku(e, t);
      }
      if ((e.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && (Di || gi > 0.05)) {
        br(e, Lt, Vt, gi, ci);
      }
      yr(n);
      Ts(s);
      ci = u;
      Di = d;
    }
    function Ku(e, t) {
      for (e = e.child; e !== null; ) {
        xN(e, t);
        e = e.sibling;
      }
    }
    function wN(e, t, n, s) {
      var u = Or();
      var d = Ma();
      var w = zs();
      var N = is();
      var L = n.flags;
      var V = (s & H5) !== Tp;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          _s(e, n, s);
          Zw(n, ds);
          break;
        case 1:
          _s(e, n, s);
          t = n.stateNode;
          if (typeof t.componentDidMount == "function") {
            Ge(n, A5, n, t);
          }
          t = n.updateQueue;
          if (t !== null) {
            e = n.stateNode;
            try {
              Ge(n, yh, t, e);
            } catch (fe) {
              Rn(n, n.return, fe);
            }
          }
          if (V && L & 64) {
            $w(n);
          }
          Qo(n, n.return);
          break;
        case 27:
          if ((s & Ob) !== Tp) {
            tN(n);
          }
        case 5:
          if (n.tag === 5 || n.tag === 27) {
            Qw(n);
          }
          _s(e, n, s);
          if (V && t === null && L & 4) {
            P0(n);
          }
          Qo(n, n.return);
          break;
        case 6:
          Qw(n);
          break;
        case 26:
          var ae = n.stateNode;
          if (n.memoizedState === null && ae !== null && !Tr) {
            Av(Wm(ae.ownerDocument), n.type, ae);
          }
          _s(e, n, s);
          if (V && t === null && L & 4) {
            P0(n);
          }
          Qo(n, n.return);
          break;
        case 12:
          if (V && L & 4) {
            L = ja();
            _s(e, n, s);
            V = n.stateNode;
            V.effectDuration += Bu(L);
            try {
              Ge(n, Jw, n, t, nu, V.effectDuration);
            } catch (fe) {
              Rn(n, n.return, fe);
            }
          } else {
            _s(e, n, s);
          }
          break;
        case 31:
          _s(e, n, s);
          if (V && L & 4) {
            pN(e, n);
          }
          break;
        case 13:
          _s(e, n, s);
          if (V && L & 4) {
            gN(e, n);
          }
          break;
        case 22:
          if (n.memoizedState === null) {
            _s(e, n, s);
          }
          Qo(n, n.return);
          break;
        case 30:
          _s(e, n, s);
          if (L & 18874368) {
            lN(n);
          }
          Qo(n, n.return);
          break;
        case 7:
          Qo(n, n.return);
        default:
          _s(e, n, s);
      }
      if ((n.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && (Di || gi > 0.05)) {
        br(n, Lt, Vt, gi, ci);
      }
      yr(u);
      Ts(d);
      ci = w;
      Di = N;
    }
    function _s(e, t, n) {
      n = (t.subtreeFlags & 8772) !== 0 ? n : n & ~H5;
      t = t.child;
      while (t !== null) {
        wN(e, t.alternate, t, n);
        t = t.sibling;
      }
    }
    function Y0(e, t) {
      var n = null;
      if (e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null) {
        n = e.memoizedState.cachePool.pool;
      }
      e = null;
      if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
        e = t.memoizedState.cachePool.pool;
      }
      if (e !== n) {
        if (e != null) {
          Fi(e);
        }
        if (n != null) {
          vr(n);
        }
      }
    }
    function $0(e, t) {
      e = null;
      if (t.alternate !== null) {
        e = t.alternate.memoizedState.cache;
      }
      t = t.memoizedState.cache;
      if (t !== e) {
        Fi(t);
        if (e != null) {
          vr(e);
        }
      }
    }
    function Vs(e, t, n, s, u) {
      var d = (n & 335544064) === n;
      if (t.subtreeFlags & (d ? 10262 : 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) {
        for (t = t.child; t !== null; ) {
          d = t.sibling;
          NN(e, t, n, s, d !== null ? d.actualStartTime : u);
          t = d;
        }
      } else if (d) {
        sN(t);
      }
    }
    function NN(e, t, n, s, u) {
      var d = Or();
      var w = Ma();
      var N = zs();
      var L = is();
      var V = nc;
      var ae = (n & 335544064) === n;
      if (ae && t.alternate === null && t.return !== null && t.return.alternate !== null) {
        Ig(t);
      }
      var fe = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          if ((t.mode & rn) !== Ot && t.actualStartTime > 0 && (t.flags & 1) !== 0) {
            Mi(t, t.actualStartTime, u, hr, n);
          }
          Vs(e, t, n, s, u);
          if (fe & 2048) {
            Yw(t, oa | Gs);
          }
          break;
        case 1:
          if ((t.mode & rn) !== Ot && t.actualStartTime > 0) {
            if ((t.flags & 128) !== 0) {
              so(t, t.actualStartTime, u, []);
            } else if ((t.flags & 1) !== 0) {
              Mi(t, t.actualStartTime, u, hr, n);
            }
          }
          Vs(e, t, n, s, u);
          break;
        case 3:
          var he2 = ja();
          var Ae = hr;
          hr = t.alternate !== null && t.alternate.memoizedState.isDehydrated && (t.flags & 256) === 0;
          Vs(e, t, n, s, u);
          hr = Ae;
          if (ae && U5) {
            n = e.containerInfo;
            n = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n;
            if (n.style.viewTransitionName === "root") {
              n.style.viewTransitionName = "";
            }
            n = n.ownerDocument.documentElement;
            if (n !== null && n.style.viewTransitionName === "none") {
              n.style.viewTransitionName = "";
            }
          }
          if (fe & 2048) {
            n = null;
            if (t.alternate !== null) {
              n = t.alternate.memoizedState.cache;
            }
            s = t.memoizedState.cache;
            if (s !== n) {
              Fi(s);
              if (n != null) {
                vr(n);
              }
            }
          }
          e.passiveEffectDuration += Mu(he2);
          break;
        case 12:
          if (fe & 2048) {
            fe = ja();
            Vs(e, t, n, s, u);
            e = t.stateNode;
            e.passiveEffectDuration += Bu(fe);
            try {
              Ge(t, ez, t, t.alternate, nu, e.passiveEffectDuration);
            } catch (Ke) {
              Rn(t, t.return, Ke);
            }
          } else {
            Vs(e, t, n, s, u);
          }
          break;
        case 31:
          fe = hr;
          he2 = t.alternate !== null ? t.alternate.memoizedState : null;
          ae = t.memoizedState;
          if (he2 !== null && ae === null) {
            ae = t.deletions;
            if (ae !== null && ae.length > 0 && ae[0].tag === 18) {
              hr = false;
              he2 = he2.hydrationErrors;
              if (he2 !== null) {
                so(t, t.actualStartTime, u, he2);
              }
            } else {
              hr = true;
            }
          } else {
            hr = false;
          }
          Vs(e, t, n, s, u);
          hr = fe;
          break;
        case 13:
          fe = hr;
          he2 = t.alternate !== null ? t.alternate.memoizedState : null;
          ae = t.memoizedState;
          if (he2 === null || he2.dehydrated === null || ae !== null && ae.dehydrated !== null) {
            hr = false;
          } else {
            ae = t.deletions;
            if (ae !== null && ae.length > 0 && ae[0].tag === 18) {
              hr = false;
              he2 = he2.hydrationErrors;
              if (he2 !== null) {
                so(t, t.actualStartTime, u, he2);
              }
            } else {
              hr = true;
            }
          }
          Vs(e, t, n, s, u);
          hr = fe;
          break;
        case 23:
          break;
        case 22:
          Ae = t.stateNode;
          he2 = t.alternate;
          if (t.memoizedState !== null) {
            if (ae && he2 !== null && he2.memoizedState === null) {
              Ig(he2);
            }
            if (Ae._visibility & Jl) {
              Vs(e, t, n, s, u);
            } else {
              Mm(e, t, n, s, u);
            }
          } else {
            if (ae && he2 !== null && he2.memoizedState !== null) {
              Ig(t);
            }
            if (Ae._visibility & Jl) {
              Vs(e, t, n, s, u);
            } else {
              Ae._visibility |= Jl;
              _h(e, t, n, s, (t.subtreeFlags & 10256) !== 0 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), u);
              if ((t.mode & rn) !== Ot && !hr) {
                e = t.actualStartTime;
                if (e >= 0 && u - e > 0.05) {
                  ao(t, e, u);
                }
                if (Lt >= 0 && Vt >= 0 && Vt - Lt > 0.05) {
                  ao(t, Lt, Vt);
                }
              }
            }
          }
          if (fe & 2048) {
            Y0(he2, t);
          }
          break;
        case 24:
          Vs(e, t, n, s, u);
          if (fe & 2048) {
            $0(t.alternate, t);
          }
          break;
        case 30:
          if (ae) {
            fe = t.alternate;
            if (fe !== null) {
              el(fe.child, true);
              el(t.child, true);
            }
          }
          Vs(e, t, n, s, u);
          break;
        default:
          Vs(e, t, n, s, u);
      }
      if ((t.mode & rn) !== Ot) {
        if (e = !hr && t.alternate === null && t.return !== null && t.return.alternate !== null) {
          n = t.actualStartTime;
          if (n >= 0 && u - n > 0.05) {
            Br(t, n, u, "Mount");
          }
        }
        if (Lt >= 0 && Vt >= 0) {
          if (Di || gi > 0.05) {
            br(t, Lt, Vt, gi, ci);
          }
          if (e && Vt - Lt > 0.05) {
            Br(t, Lt, Vt, "Mount");
          }
        }
      }
      yr(d);
      Ts(w);
      ci = N;
      Di = L;
      nc = V;
    }
    function _h(e, t, n, s, u, d) {
      u = u && ((t.subtreeFlags & 10256) !== 0 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child));
      t = t.child;
      while (t !== null) {
        var w = t.sibling;
        kN(e, t, n, s, u, w !== null ? w.actualStartTime : d);
        t = w;
      }
    }
    function kN(e, t, n, s, u, d) {
      var w = Or();
      var N = Ma();
      var L = zs();
      var V = is();
      var ae = nc;
      if (u && (t.mode & rn) !== Ot && t.actualStartTime > 0 && (t.flags & 1) !== 0) {
        Mi(t, t.actualStartTime, d, hr, n);
      }
      var fe = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          _h(e, t, n, s, u, d);
          Yw(t, oa);
          break;
        case 23:
          break;
        case 22:
          var he2 = t.stateNode;
          if (t.memoizedState !== null) {
            if (he2._visibility & Jl) {
              _h(e, t, n, s, u, d);
            } else {
              Mm(e, t, n, s, d);
            }
          } else {
            he2._visibility |= Jl;
            _h(e, t, n, s, u, d);
          }
          if (u && fe & 2048) {
            Y0(t.alternate, t);
          }
          break;
        case 24:
          _h(e, t, n, s, u, d);
          if (u && fe & 2048) {
            $0(t.alternate, t);
          }
          break;
        default:
          _h(e, t, n, s, u, d);
      }
      if ((t.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && (Di || gi > 0.05)) {
        br(t, Lt, Vt, gi, ci);
      }
      yr(w);
      Ts(N);
      ci = L;
      Di = V;
      nc = ae;
    }
    function Mm(e, t, n, s, u) {
      if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) {
        for (var d = t.child; d !== null; ) {
          t = d.sibling;
          var w = e;
          var N = n;
          var L = s;
          var V = t !== null ? t.actualStartTime : u;
          var ae = nc;
          if ((d.mode & rn) !== Ot && d.actualStartTime > 0 && (d.flags & 1) !== 0) {
            Mi(d, d.actualStartTime, V, hr, N);
          }
          var fe = d.flags;
          switch (d.tag) {
            case 22:
              Mm(w, d, N, L, V);
              if (fe & 2048) {
                Y0(d.alternate, d);
              }
              break;
            case 24:
              Mm(w, d, N, L, V);
              if (fe & 2048) {
                $0(d.alternate, d);
              }
              break;
            default:
              Mm(w, d, N, L, V);
          }
          nc = ae;
          d = t;
        }
      }
    }
    function ld(e, t, n) {
      if (e.subtreeFlags & kd) {
        for (e = e.child; e !== null; ) {
          SN(e, t, n);
          e = e.sibling;
        }
      }
    }
    function SN(e, t, n) {
      switch (e.tag) {
        case 26:
          ld(e, t, n);
          if (e.flags & kd) {
            if (e.memoizedState !== null) {
              m6(n, Do, e.memoizedState, e.memoizedProps);
            } else {
              e = e.stateNode;
              if ((t & 335544128) === t) {
                H2(n, e);
              }
            }
          }
          break;
        case 5:
          ld(e, t, n);
          if (e.flags & kd) {
            e = e.stateNode;
            if ((t & 335544128) === t) {
              H2(n, e);
            }
          }
          break;
        case 3:
        case 4:
          var s = Do;
          Do = Wm(e.stateNode.containerInfo);
          ld(e, t, n);
          Do = s;
          break;
        case 22:
          if (e.memoizedState === null) {
            s = e.alternate;
            if (s !== null && s.memoizedState !== null) {
              s = kd;
              kd = 16777216;
              ld(e, t, n);
              kd = s;
            } else {
              ld(e, t, n);
            }
          }
          break;
        case 30:
          if ((e.flags & kd) !== 0 && (s = e.memoizedProps.name, s != null && s !== "auto")) {
            var u = e.stateNode;
            u.paired = null;
            if (hs === null) {
              hs = /* @__PURE__ */ new Map();
            }
            hs.set(s, u);
          }
          ld(e, t, n);
          break;
        default:
          ld(e, t, n);
      }
    }
    function EN(e) {
      var t = e.alternate;
      if (t !== null && (e = t.child, e !== null)) {
        t.child = null;
        do {
          t = e.sibling;
          e.sibling = null;
          e = t;
        } while (e !== null);
      }
    }
    function Bm(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null) {
          for (var n = 0; n < t.length; n++) {
            var s = t[n];
            var u = Or();
            zr = s;
            TN(s, e);
            if ((s.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && Vt - Lt > 0.05) {
              Br(s, Lt, Vt, "Unmount");
            }
            yr(u);
          }
        }
        EN(e);
      }
      if (e.subtreeFlags & 10256) {
        for (e = e.child; e !== null; ) {
          DN(e);
          e = e.sibling;
        }
      }
    }
    function DN(e) {
      var t = Or();
      var n = Ma();
      var s = zs();
      var u = is();
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Bm(e);
          if (e.flags & 2048) {
            j0(e, e.return, oa | Gs);
          }
          break;
        case 3:
          var d = ja();
          Bm(e);
          e.stateNode.passiveEffectDuration += Mu(d);
          break;
        case 12:
          d = ja();
          Bm(e);
          e.stateNode.passiveEffectDuration += Bu(d);
          break;
        case 22:
          d = e.stateNode;
          if (e.memoizedState !== null && d._visibility & Jl && (e.return === null || e.return.tag !== 13)) {
            d._visibility &= ~Jl;
            Ug(e);
            if ((e.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && Vt - Lt > 0.05) {
              Br(e, Lt, Vt, "Disconnect");
            }
          } else {
            Bm(e);
          }
          break;
        default:
          Bm(e);
      }
      if ((e.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && (Di || gi > 0.05)) {
        br(e, Lt, Vt, gi, ci);
      }
      yr(t);
      Ts(n);
      Di = u;
      ci = s;
    }
    function Ug(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null) {
          for (var n = 0; n < t.length; n++) {
            var s = t[n];
            var u = Or();
            zr = s;
            TN(s, e);
            if ((s.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && Vt - Lt > 0.05) {
              Br(s, Lt, Vt, "Unmount");
            }
            yr(u);
          }
        }
        EN(e);
      }
      for (e = e.child; e !== null; ) {
        AN(e);
        e = e.sibling;
      }
    }
    function AN(e) {
      var t = Or();
      var n = Ma();
      var s = zs();
      var u = is();
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          j0(e, e.return, oa);
          Ug(e);
          break;
        case 22:
          var d = e.stateNode;
          if (d._visibility & Jl) {
            d._visibility &= ~Jl;
            Ug(e);
          }
          break;
        default:
          Ug(e);
      }
      if ((e.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && (Di || gi > 0.05)) {
        br(e, Lt, Vt, gi, ci);
      }
      yr(t);
      Ts(n);
      Di = u;
      ci = s;
    }
    function TN(e, t) {
      while (zr !== null) {
        var n = zr;
        var s = n;
        var u = t;
        var d = Or();
        var w = Ma();
        var N = zs();
        var L = is();
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            j0(s, u, oa);
            break;
          case 23:
          case 22:
            if (s.memoizedState !== null && s.memoizedState.cachePool !== null) {
              u = s.memoizedState.cachePool.pool;
              if (u != null) {
                Fi(u);
              }
            }
            break;
          case 24:
            vr(s.memoizedState.cache);
        }
        if ((s.mode & rn) !== Ot && Lt >= 0 && Vt >= 0 && (Di || gi > 0.05)) {
          br(s, Lt, Vt, gi, ci);
        }
        yr(d);
        Ts(w);
        Di = L;
        ci = N;
        s = n.child;
        if (s !== null) {
          s.return = n;
          zr = s;
        } else {
          e: for (n = e; zr !== null; ) {
            s = zr;
            d = s.sibling;
            w = s.return;
            fN(s);
            if (s === n) {
              zr = null;
              break e;
            }
            if (d !== null) {
              d.return = w;
              zr = d;
              break e;
            }
            zr = w;
          }
        }
      }
    }
    function rz() {
      tR.forEach(function(e) {
        return e();
      });
    }
    function zN() {
      var e = typeof IS_REACT_ACT_ENVIRONMENT !== "undefined" ? IS_REACT_ACT_ENVIRONMENT : void 0;
      if (!e && Pe.actQueue !== null) {
        console.error("The current testing environment is not configured to support act(...)");
      }
      return e;
    }
    function ss(e) {
      if ((wn & fr) !== Rr && Yt !== 0) {
        return Yt & -Yt;
      }
      var t = Pe.T;
      if (t !== null) {
        t._updatedFibers ||= /* @__PURE__ */ new Set();
        t._updatedFibers.add(e);
        if (yd !== null && et() === Fa) {
          yd = null;
        }
        return lv();
      } else {
        e = et();
        if (e === Fa) {
          yd = null;
        }
        return e;
      }
    }
    function RN() {
      if (qa === 0) {
        if ((Yt & 536870912) === 0 || an) {
          var e = ob;
          ob <<= 1;
          if ((ob & 3932160) === 0) {
            ob = 262144;
          }
          qa = e;
        } else {
          qa = 536870912;
        }
      }
      e = qr.current;
      if (e !== null) {
        e.flags |= 32;
      }
      return qa;
    }
    function Vh(e, t) {
      if (t != null) {
        var n = e.stateNode;
        var s = n.ref;
        if (s === null) {
          s = n.ref = w2(Sn(e.memoizedProps, n));
        }
        if (wf === null) {
          wf = [];
        }
        wf.push(t.bind(null, s));
      }
    }
    function Ei(e, t, n) {
      if (kf) {
        console.error("useInsertionEffect must not schedule updates.");
      }
      if (ey) {
        Qb = true;
      }
      if (e === $n && (jn === Ed || jn === Dd) || e.cancelPendingCommit !== null) {
        Mh(e, 0);
        Zu(e, Yt, qa, false);
      }
      Ct(e, n);
      if ((wn & fr) !== Rr && e === $n) {
        if (rl) {
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              e = on && Se(on) || "Unknown";
              if (!mE.has(e)) {
                mE.add(e);
                t = Se(t) || "Unknown";
                console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render", t, e, e);
              }
              break;
            case 1:
              if (!fE) {
                console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state.");
                fE = true;
              }
          }
        }
      } else {
        if (sl) {
          Bt(e, t, n);
        }
        vz(t);
        if (e === $n) {
          if ((wn & fr) === Rr) {
            pc |= n;
          }
          if (bi === fc) {
            Zu(e, Yt, qa, false);
          }
        }
        tl(e);
      }
    }
    function LN(e, t, n) {
      if ((wn & (fr | fs)) !== Rr) {
        throw Error("Should not already be working.");
      }
      if (Yt !== 0 && on !== null) {
        var s = on;
        var u = Ii();
        switch (oS) {
          case _p:
          case Ed:
            var d = mp;
            if (si) {
              if (s = s._debugTask) {
                s.run(console.timeStamp.bind(console, "Suspended", d, u, Ia, void 0, "primary-light"));
              } else {
                console.timeStamp("Suspended", d, u, Ia, void 0, "primary-light");
              }
            }
            break;
          case Dd:
            d = mp;
            if (si) {
              if (s = s._debugTask) {
                s.run(console.timeStamp.bind(console, "Action", d, u, Ia, void 0, "primary-light"));
              } else {
                console.timeStamp("Action", d, u, Ia, void 0, "primary-light");
              }
            }
            break;
          default:
            if (si) {
              s = u - mp;
              if (!(s < 3)) {
                console.timeStamp("Blocked", mp, u, Ia, void 0, s < 5 ? "primary-light" : s < 10 ? "primary" : s < 100 ? "primary-dark" : "error");
              }
            }
        }
      }
      d = (n = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Mt(e, t)) ? sz(e, t) : J0(e, t, true);
      var w = n;
      do {
        if (d === ou) {
          if (yf && !n) {
            Zu(e, t, 0, false);
          }
          t = jn;
          mp = Hi();
          oS = t;
          break;
        } else {
          s = Ii();
          u = e.current.alternate;
          if (w && !az(u)) {
            fi(t);
            u = Ar;
            d = s;
            if (!!si && !(d <= u)) {
              if (Ai) {
                Ai.run(console.timeStamp.bind(console, "Teared Render", u, d, fn, dn, "error"));
              } else {
                console.timeStamp("Teared Render", u, d, fn, dn, "error");
              }
            }
            ud(t, s);
            d = J0(e, t, false);
            w = false;
            continue;
          }
          if (d === Sd) {
            w = t;
            if (e.errorRecoveryDisabledLanes & w) {
              var N = 0;
            } else {
              N = e.pendingLanes & -536870913;
              N = N !== 0 ? N : N & 536870912 ? 536870912 : 0;
            }
            if (N !== 0) {
              fi(t);
              ar(Ar, s, t, Ai);
              ud(t, s);
              t = N;
              e: {
                s = e;
                d = w;
                w = jp;
                var L = s.current.memoizedState.isDehydrated;
                if (L) {
                  Mh(s, N).flags |= 256;
                }
                N = J0(s, N, false);
                if (N !== Sd && N !== Cp) {
                  if (K5 && !L) {
                    s.errorRecoveryDisabledLanes |= d;
                    pc |= d;
                    d = fc;
                    break e;
                  }
                  s = Ea;
                  Ea = w;
                  if (s !== null) {
                    if (Ea === null) {
                      Ea = s;
                    } else {
                      Ea.push.apply(Ea, s);
                    }
                  }
                }
                d = N;
              }
              w = false;
              if (d !== Sd) {
                continue;
              }
              s = Ii();
            }
          }
          if (d === Lp) {
            fi(t);
            ar(Ar, s, t, Ai);
            ud(t, s);
            Mh(e, 0);
            Zu(e, t, 0, true);
            break;
          }
          e: {
            n = e;
            switch (d) {
              case ou:
              case Lp:
                throw Error("Root did not complete. This is a bug in React.");
              case fc:
                if ((t & 4194048) !== t && (t & 62914560) !== t) {
                  break;
                }
              case Cp:
                fi(t);
                Ru(Ar, s, t, Ai);
                ud(t, s);
                u = t;
                if ((u & 127) !== 0) {
                  Sb = s;
                } else if ((u & 4194048) !== 0) {
                  Eb = s;
                }
                Zu(n, t, qa, !lu);
                break e;
              case Sd:
                Ea = null;
                break;
              case Ib:
              case iE:
                break;
              default:
                throw Error("Unknown root exit status.");
            }
            if (Pe.actQueue !== null) {
              Q0(n, u, t, Ea, Mp, Wb, qa, pc, Ad, lu, d, null, null, Ar, s);
            } else {
              if ((t & 62914560) === t && (w = qb + sE - Ii(), w > 10)) {
                Zu(n, t, qa, !lu);
                if (Gt(n, 0, true) !== 0) {
                  break e;
                }
                Ka = t;
                n.timeoutHandle = dy(CN.bind(null, n, u, Ea, Mp, Wb, t, qa, pc, Ad, lu, d, "Throttled", Ar, s), w);
                break e;
              }
              CN(n, u, Ea, Mp, Wb, t, qa, pc, Ad, lu, d, null, Ar, s);
            }
          }
        }
        break;
      } while (true);
      tl(e);
    }
    function CN(e, t, n, s, u, d, w, N, L, V, ae, fe, he2, Ae) {
      e.timeoutHandle = _d;
      var Ke = t.subtreeFlags;
      var lt = (d & 335544064) === d;
      var kt = null;
      if ((lt || Ke & 8192 || (Ke & 16785408) === 16785408) && (kt = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: true,
        waitingForViewTransition: false,
        unsuspend: La
      }, hs = null, SN(t, d, kt), lt && (Ke = kt, lt = e.containerInfo, lt = (lt.nodeType === 9 ? lt : lt.ownerDocument).__reactViewTransition, lt != null && (Ke.count++, Ke.waitingForViewTransition = true, Ke = Zm.bind(Ke), lt.finished.then(Ke, Ke))), Ke = (d & 62914560) === d ? qb - Ii() : (d & 4194048) === d ? aE - Ii() : 0, Ke = p6(kt, Ke), Ke !== null)) {
        Ka = d;
        e.cancelPendingCommit = Ke(Q0.bind(null, e, t, d, n, s, u, w, N, L, V, ae, kt, kt.waitingForViewTransition ? "Waiting for the previous Animation" : kt.count > 0 ? kt.imgCount > 0 ? "Suspended on CSS and Images" : "Suspended on CSS" : kt.imgCount === 1 ? "Suspended on an Image" : kt.imgCount > 0 ? "Suspended on Images" : null, he2, Ae));
        Zu(e, d, w, !V);
        return;
      }
      Q0(e, t, d, n, s, u, w, N, L, V, ae, kt, fe, he2, Ae);
    }
    function az(e) {
      var t = e;
      for (; ; ) {
        var n = t.tag;
        if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) {
          for (var s = 0; s < n.length; s++) {
            var u = n[s];
            var d = u.getSnapshot;
            u = u.value;
            try {
              if (!Na(d(), u)) {
                return false;
              }
            } catch {
              return false;
            }
          }
        }
        n = t.child;
        if (t.subtreeFlags & 16384 && n !== null) {
          n.return = t;
          t = n;
        } else {
          if (t === e) {
            break;
          }
          while (t.sibling === null) {
            if (t.return === null || t.return === e) {
              return true;
            }
            t = t.return;
          }
          t.sibling.return = t.return;
          t = t.sibling;
        }
      }
      return true;
    }
    function Zu(e, t, n, s) {
      t = Dn(e, t);
      t &= ~Ub;
      t &= ~pc;
      e.suspendedLanes |= t;
      e.pingedLanes &= ~t;
      if (s) {
        e.warmLanes |= t;
      }
      s = e.expirationTimes;
      for (var u = t; u > 0; ) {
        var d = 31 - ya(u);
        var w = 1 << d;
        s[d] = -1;
        u &= ~w;
      }
      if (n !== 0) {
        Ne(e, n, t);
      }
    }
    function jh() {
      if ((wn & (fr | fs)) === Rr) {
        Fm(0);
        return false;
      } else {
        return true;
      }
    }
    function X0() {
      if (on !== null) {
        if (jn === Wa) {
          var e = on.return;
        } else {
          e = on;
          qc();
          Nt(e);
          df = null;
          kp = 0;
          e = on;
        }
        while (e !== null) {
          Kw(e.alternate, e);
          e = e.return;
        }
        on = null;
      }
    }
    function ud(e, t) {
      if ((e & 127) !== 0) {
        sc = t;
      }
      if ((e & 4194048) !== 0) {
        ko = t;
      }
      if ((e & 62914560) !== 0) {
        k5 = t;
      }
      if ((e & 2080374784) !== 0) {
        S5 = t;
      }
    }
    function Mh(e, t) {
      if (si) {
        console.timeStamp("Blocking Track", 3e-3, 3e-3, "Blocking", dn, "primary-light");
        console.timeStamp("Transition Track", 3e-3, 3e-3, "Transition", dn, "primary-light");
        console.timeStamp("Suspense Track", 3e-3, 3e-3, "Suspense", dn, "primary-light");
        console.timeStamp("Idle Track", 3e-3, 3e-3, "Idle", dn, "primary-light");
      }
      var n = Ar;
      Ar = Hi();
      if (Yt !== 0 && n > 0) {
        fi(Yt);
        if (bi === Ib || bi === fc) {
          Ru(n, Ar, t, Ai);
        } else {
          var s = Ar;
          var u = Ai;
          if (si && !(s <= n)) {
            var d = (t & 738197653) === t ? "tertiary-dark" : "primary-dark";
            var w = (t & 536870912) === t ? "Prewarm" : (t & 201326741) === t ? "Interrupted Hydration" : "Interrupted Render";
            if (u) {
              u.run(console.timeStamp.bind(console, w, n, s, fn, dn, d));
            } else {
              console.timeStamp(w, n, s, fn, dn, d);
            }
          }
        }
        ud(Yt, Ar);
      }
      n = Ai;
      Ai = null;
      if ((t & 127) !== 0) {
        Ai = dp;
        u = cl >= 0 && cl < sc ? sc : cl;
        s = md >= 0 && md < sc ? sc : md;
        d = s >= 0 ? s : u >= 0 ? u : Ar;
        if (Sb >= 0) {
          fi(2);
          es(Sb, d, t, n);
        } else if ((gd & 127) !== 0) {
          fi(2);
          Bi(sc, d, Ha);
        }
        n = u;
        var N = s;
        var L = hp;
        var V = lf > 0;
        var ae = oc === cp;
        var fe = oc === kb;
        u = Ar;
        s = dp;
        d = x5;
        w = w5;
        if (si) {
          fn = "Blocking";
          if (n > 0) {
            if (n > u) {
              n = u;
            }
          } else {
            n = u;
          }
          if (N > 0) {
            if (N > n) {
              N = n;
            }
          } else {
            N = n;
          }
          if (L !== null && n > N) {
            var he2 = V ? "secondary-light" : "warning";
            if (s) {
              s.run(console.timeStamp.bind(console, V ? "Consecutive" : "Event: " + L, N, n, fn, dn, he2));
            } else {
              console.timeStamp(V ? "Consecutive" : "Event: " + L, N, n, fn, dn, he2);
            }
          }
          if (u > n) {
            N = ae ? "error" : (t & 738197653) === t ? "tertiary-light" : "primary-light";
            ae = fe ? "Promise Resolved" : ae ? "Cascading Update" : u - n > 5 ? "Update Blocked" : "Update";
            fe = [];
            if (w != null) {
              fe.push(["Component name", w]);
            }
            if (d != null) {
              fe.push(["Method name", d]);
            }
            n = {
              start: n,
              end: u,
              detail: {
                devtools: {
                  properties: fe,
                  track: fn,
                  trackGroup: dn,
                  color: N
                }
              }
            };
            if (s) {
              s.run(performance.measure.bind(performance, ae, n));
            } else {
              performance.measure(ae, n);
            }
            performance.clearMeasures(ae);
          }
        }
        cl = -1.1;
        oc = 0;
        w5 = x5 = null;
        Sb = -1.1;
        lf = md;
        md = -1.1;
        sc = Hi();
      }
      if ((t & 4194048) !== 0) {
        Ai = fp;
        u = ru >= 0 && ru < ko ? ko : ru;
        n = Hs >= 0 && Hs < ko ? ko : Hs;
        s = lc >= 0 && lc < ko ? ko : lc;
        d = s >= 0 ? s : n >= 0 ? n : Ar;
        if (Eb >= 0) {
          fi(256);
          es(Eb, d, t, Ai);
        } else if ((gd & 4194048) !== 0) {
          fi(256);
          Bi(ko, d, Ha);
        }
        fe = s;
        N = pd;
        L = uc > 0;
        V = N5 === kb;
        d = Ar;
        s = fp;
        w = aS;
        ae = sS;
        if (si) {
          fn = "Transition";
          if (n > 0) {
            if (n > d) {
              n = d;
            }
          } else {
            n = d;
          }
          if (u > 0) {
            if (u > n) {
              u = n;
            }
          } else {
            u = n;
          }
          if (fe > 0) {
            if (fe > u) {
              fe = u;
            }
          } else {
            fe = u;
          }
          if (u > fe && N !== null) {
            he2 = L ? "secondary-light" : "warning";
            if (s) {
              s.run(console.timeStamp.bind(console, L ? "Consecutive" : "Event: " + N, fe, u, fn, dn, he2));
            } else {
              console.timeStamp(L ? "Consecutive" : "Event: " + N, fe, u, fn, dn, he2);
            }
          }
          if (n > u) {
            if (s) {
              s.run(console.timeStamp.bind(console, "Action", u, n, fn, dn, "primary-dark"));
            } else {
              console.timeStamp("Action", u, n, fn, dn, "primary-dark");
            }
          }
          if (d > n) {
            u = V ? "Promise Resolved" : d - n > 5 ? "Update Blocked" : "Update";
            fe = [];
            if (ae != null) {
              fe.push(["Component name", ae]);
            }
            if (w != null) {
              fe.push(["Method name", w]);
            }
            n = {
              start: n,
              end: d,
              detail: {
                devtools: {
                  properties: fe,
                  track: fn,
                  trackGroup: dn,
                  color: "primary-light"
                }
              }
            };
            if (s) {
              s.run(performance.measure.bind(performance, u, n));
            } else {
              performance.measure(u, n);
            }
            performance.clearMeasures(u);
          }
        }
        Hs = ru = -1.1;
        N5 = 0;
        Eb = -1.1;
        uc = lc;
        lc = -1.1;
        ko = Hi();
      }
      if ((t & 62914560) !== 0 && (gd & 62914560) !== 0) {
        fi(4194304);
        Bi(k5, Ar, Ha);
      }
      if ((t & 2080374784) !== 0 && (gd & 2080374784) !== 0) {
        fi(268435456);
        Bi(S5, Ar, Ha);
      }
      n = e.timeoutHandle;
      if (n !== _d) {
        e.timeoutHandle = _d;
        mR(n);
      }
      n = e.cancelPendingCommit;
      if (n !== null) {
        e.cancelPendingCommit = null;
        n();
      }
      Ka = 0;
      X0();
      $n = e;
      on = n = Cn(e.current, null);
      Yt = t;
      jn = Wa;
      ms = null;
      lu = false;
      yf = Mt(e, t);
      K5 = false;
      bi = ou;
      Ad = qa = Ub = pc = mc = 0;
      Ea = jp = null;
      Wb = false;
      gl = Dn(e, t);
      ks();
      e = Jk();
      if (e - Xk > 1e3) {
        Pe.recentlyCreatedOwnerStacks = 0;
        Xk = e;
      }
      So.discardPendingWarnings();
      return n;
    }
    function _N(e, t) {
      It = null;
      Pe.H = jb;
      Pe.getCurrentStack = null;
      rl = false;
      us = null;
      if (t === cf || t === zb) {
        t = Ls();
        jn = _p;
      } else if (t === T5) {
        t = Ls();
        jn = rE;
      } else {
        jn = t === O5 ? q5 : t !== null && typeof t == "object" && typeof t.then == "function" ? Vp : Hb;
      }
      ms = t;
      var n = on;
      if (n === null) {
        bi = Lp;
        qu(e, Oi(t, e.current));
      } else if (n.mode & rn) {
        fm(n);
      }
    }
    function VN() {
      var e = qr.current;
      if (e === null) {
        return true;
      } else if ((Yt & 4194048) === Yt) {
        return sa === null;
      } else if ((Yt & 62914560) === Yt || (Yt & 536870912) !== 0) {
        return e === sa;
      } else {
        return false;
      }
    }
    function jN() {
      var e = Pe.H;
      Pe.H = jb;
      if (e === null) {
        return jb;
      } else {
        return e;
      }
    }
    function MN() {
      var e = Pe.A;
      Pe.A = eR;
      return e;
    }
    function Wg(e) {
      if (Ai === null) {
        Ai = e._debugTask == null ? null : e._debugTask;
      }
    }
    function qg() {
      bi = fc;
      if (!lu && ((Yt & 4194048) === Yt || qr.current === null)) {
        yf = true;
      }
      if (((mc & 134217727) !== 0 || (pc & 134217727) !== 0) && $n !== null) {
        Zu($n, Yt, qa, false);
      }
    }
    function J0(e, t, n) {
      var s = wn;
      wn |= fr;
      var u = jN();
      var d = MN();
      if ($n !== e || Yt !== t) {
        if (sl) {
          var w = e.memoizedUpdaters;
          if (w.size > 0) {
            Om(e, Yt);
            w.clear();
          }
          ct(e, t);
        }
        Mp = null;
        Mh(e, t);
      }
      t = false;
      w = bi;
      e: do {
        try {
          if (jn !== Wa && on !== null) {
            var N = on;
            var L = ms;
            switch (jn) {
              case q5:
                X0();
                w = Cp;
                break e;
              case _p:
              case Ed:
              case Dd:
              case Vp:
                if (qr.current === null) {
                  t = true;
                }
                var V = jn;
                jn = Wa;
                ms = null;
                Bh(e, N, L, V);
                if (n && yf) {
                  w = ou;
                  break e;
                }
                break;
              default:
                V = jn;
                jn = Wa;
                ms = null;
                Bh(e, N, L, V);
            }
          }
          BN();
          w = bi;
          break;
        } catch (ae) {
          _N(e, ae);
        }
      } while (true);
      if (t) {
        e.shellSuspendCounter++;
      }
      qc();
      wn = s;
      Pe.H = u;
      Pe.A = d;
      if (on === null) {
        $n = null;
        Yt = 0;
        ks();
      }
      return w;
    }
    function BN() {
      while (on !== null) {
        PN(on);
      }
    }
    function sz(e, t) {
      var n = wn;
      wn |= fr;
      var s = jN();
      var u = MN();
      if ($n !== e || Yt !== t) {
        if (sl) {
          var d = e.memoizedUpdaters;
          if (d.size > 0) {
            Om(e, Yt);
            d.clear();
          }
          ct(e, t);
        }
        Mp = null;
        Kb = Ii() + oE;
        Mh(e, t);
      } else {
        yf = Mt(e, t);
      }
      e: do {
        try {
          if (jn !== Wa && on !== null) {
            t = on;
            d = ms;
            t: switch (jn) {
              case Hb:
                jn = Wa;
                ms = null;
                Bh(e, t, d, Hb);
                break;
              case Ed:
              case Dd:
                if (Ag(d)) {
                  jn = Wa;
                  ms = null;
                  ON(t);
                  break;
                }
                t = function() {
                  if ((jn === Ed || jn === Dd) && $n === e) {
                    jn = Gb;
                  }
                  tl(e);
                };
                d.then(t, t);
                break e;
              case _p:
                jn = Gb;
                break e;
              case rE:
                jn = W5;
                break e;
              case Gb:
                if (Ag(d)) {
                  jn = Wa;
                  ms = null;
                  ON(t);
                } else {
                  jn = Wa;
                  ms = null;
                  Bh(e, t, d, Gb);
                }
                break;
              case W5:
                var w = null;
                switch (on.tag) {
                  case 26:
                    w = on.memoizedState;
                  case 5:
                  case 27:
                    var N = on;
                    if (w ? F2(w) : N.stateNode.complete) {
                      jn = Wa;
                      ms = null;
                      var L = N.sibling;
                      if (L !== null) {
                        on = L;
                      } else {
                        var V = N.return;
                        if (V !== null) {
                          on = V;
                          Kg(V);
                        } else {
                          on = null;
                        }
                      }
                      break t;
                    }
                    break;
                  default:
                    console.error("Unexpected type of fiber triggered a suspensey commit. This is a bug in React.");
                }
                jn = Wa;
                ms = null;
                Bh(e, t, d, W5);
                break;
              case Vp:
                jn = Wa;
                ms = null;
                Bh(e, t, d, Vp);
                break;
              case q5:
                X0();
                bi = Cp;
                break e;
              default:
                throw Error("Unexpected SuspendedReason. This is a bug in React.");
            }
          }
          if (Pe.actQueue !== null) {
            BN();
          } else {
            oz();
          }
          break;
        } catch (ae) {
          _N(e, ae);
        }
      } while (true);
      qc();
      Pe.H = s;
      Pe.A = u;
      wn = n;
      if (on !== null) {
        return ou;
      } else {
        $n = null;
        Yt = 0;
        ks();
        return bi;
      }
    }
    function oz() {
      while (on !== null && !C6()) {
        PN(on);
      }
    }
    function PN(e) {
      var t = e.alternate;
      if ((e.mode & rn) !== Ot) {
        hm(e);
        t = Ge(e, C0, t, e, gl);
        fm(e);
      } else {
        t = Ge(e, C0, t, e, gl);
      }
      e.memoizedProps = e.pendingProps;
      if (t === null) {
        Kg(e);
      } else {
        on = t;
      }
    }
    function ON(e) {
      var t = Ge(e, lz, e);
      e.memoizedProps = e.pendingProps;
      if (t === null) {
        Kg(e);
      } else {
        on = t;
      }
    }
    function lz(e) {
      var t = e.alternate;
      var n = (e.mode & rn) !== Ot;
      if (n) {
        hm(e);
      }
      switch (e.tag) {
        case 15:
        case 0:
          t = Ow(t, e, e.pendingProps, e.type, void 0, Yt);
          break;
        case 11:
          t = Ow(t, e, e.pendingProps, e.type.render, e.ref, Yt);
          break;
        case 5:
          Nt(e);
          var s = e;
          if (s === Dr) {
            if (an) {
              Uo(s);
              if (s.tag === 5 && s.stateNode != null) {
                Xn = s.stateNode;
              }
            } else {
              Uo(s);
              an = true;
            }
          }
        default:
          Kw(t, e);
          e = on = rh(e, gl);
          t = C0(t, e, gl);
      }
      if (n) {
        fm(e);
      }
      return t;
    }
    function Bh(e, t, n, s) {
      qc();
      Nt(t);
      df = null;
      kp = 0;
      var u = t.return;
      try {
        if (W7(e, u, t, n, Yt)) {
          bi = Lp;
          qu(e, Oi(n, e.current));
          on = null;
          return;
        }
      } catch (d) {
        if (u !== null) {
          on = u;
          throw d;
        }
        bi = Lp;
        qu(e, Oi(n, e.current));
        on = null;
        return;
      }
      if (t.flags & 32768) {
        if (an || s === Hb) {
          e = true;
        } else if (yf || (Yt & 536870912) !== 0) {
          e = false;
        } else {
          lu = e = true;
          if (s === Ed || s === Dd || s === _p || s === Vp) {
            s = qr.current;
            if (s !== null && s.tag === 13) {
              s.flags |= 16384;
            }
          }
        }
        FN(t, e);
      } else {
        Kg(t);
      }
    }
    function Kg(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          FN(t, lu);
          return;
        }
        var n = t.alternate;
        e = t.return;
        hm(t);
        n = Ge(t, Y7, n, t, gl);
        if ((t.mode & rn) !== Ot) {
          Ng(t);
        }
        if (n !== null) {
          on = n;
          return;
        }
        t = t.sibling;
        if (t !== null) {
          on = t;
          return;
        }
        on = t = e;
      } while (t !== null);
      if (bi === ou) {
        bi = iE;
      }
    }
    function FN(e, t) {
      do {
        var n = $7(e.alternate, e);
        if (n !== null) {
          n.flags &= 32767;
          on = n;
          return;
        }
        if ((e.mode & rn) !== Ot) {
          Ng(e);
          n = e.actualDuration;
          for (var s = e.child; s !== null; ) {
            n += s.actualDuration;
            s = s.sibling;
          }
          e.actualDuration = n;
        }
        n = e.return;
        if (n !== null) {
          n.flags |= 32768;
          n.subtreeFlags = 0;
          n.deletions = null;
        }
        if (!t && (e = e.sibling, e !== null)) {
          on = e;
          return;
        }
        on = e = n;
      } while (e !== null);
      bi = Cp;
      on = null;
    }
    function Q0(e, t, n, s, u, d, w, N, L, V, ae, fe, he2, Ae, Ke) {
      e.cancelPendingCommit = null;
      do {
        Pm();
      } while (vi !== bl);
      So.flushLegacyContextWarning();
      So.flushPendingUnsafeLifecycleWarnings();
      if ((wn & (fr | fs)) !== Rr) {
        throw Error("Should not already be working.");
      }
      fi(n);
      if (ae === Sd) {
        ar(Ae, Ke, n, Ai);
      } else if (s !== null) {
        V = t !== null && t.alternate !== null && t.alternate.memoizedState.isDehydrated && (t.flags & 256) !== 0;
        d = Ai;
        if (si && !(Ke <= Ae)) {
          ae = [];
          for (var lt = 0; lt < s.length; lt++) {
            var kt = s[lt].value;
            ae.push(["Recoverable Error", typeof kt == "object" && kt !== null && typeof kt.message == "string" ? String(kt.message) : String(kt)]);
          }
          Ae = {
            start: Ae,
            end: Ke,
            detail: {
              devtools: {
                color: "primary-dark",
                track: fn,
                trackGroup: dn,
                tooltipText: V ? "Hydration Failed" : "Recovered after Error",
                properties: ae
              }
            }
          };
          if (d) {
            d.run(performance.measure.bind(performance, "Recovered", Ae));
          } else {
            performance.measure("Recovered", Ae);
          }
          performance.clearMeasures("Recovered");
        }
      } else {
        d = Ai;
        if (!!si && !(Ke <= Ae)) {
          V = (n & 738197653) === n ? "tertiary-dark" : "primary-dark";
          ae = (n & 536870912) === n ? "Prepared" : (n & 201326741) === n ? "Hydrated" : "Render";
          if (d) {
            d.run(console.timeStamp.bind(console, ae, Ae, Ke, fn, dn, V));
          } else {
            console.timeStamp(ae, Ae, Ke, fn, dn, V);
          }
        }
      }
      if (t !== null) {
        if (n === 0) {
          console.error("finishedLanes should not be empty during a commit. This is a bug in React.");
        }
        if (t === e.current) {
          throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
        }
        if (e === $n) {
          on = $n = null;
          Yt = 0;
        }
        Td = t;
        Ao = e;
        Ka = n;
        J5 = u;
        dE = s;
        $b = Ke;
        Xb = he2;
        ps = Zb;
        Q5 = null;
        uz(e, t, n, w, N, L, fe, he2, Ke);
      }
    }
    function uz(e, t, n, s, u, d, w, N, L) {
      var V = t.lanes | t.childLanes;
      X5 = V;
      V |= p5;
      O(e, n, V, s, u, d);
      wf = null;
      if ((n & 335544064) === n) {
        Nf = uh(e);
        s = 10262;
      } else {
        Nf = null;
        s = 10256;
      }
      if (t.actualDuration !== 0 || (t.subtreeFlags & s) !== 0 || (t.flags & s) !== 0) {
        e.callbackNode = null;
        e.callbackPriority = 0;
        bz(Wh, function() {
          Gp = window.event;
          if (ps === Zb) {
            ps = Z5;
          }
          iv();
          return null;
        });
      } else {
        e.callbackNode = null;
        e.callbackPriority = 0;
      }
      iu = null;
      nu = Hi();
      if (N !== null) {
        ih(L, nu, N, Ai);
      }
      Bb = false;
      N = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || N) {
        N = Pe.T;
        Pe.T = null;
        L = Ln.p;
        Ln.p = Fa;
        s = wn;
        wn |= fs;
        try {
          nz(e, t, n);
        } finally {
          wn = s;
          Ln.p = L;
          Pe.T = N;
        }
      }
      vi = uE;
      if (Bb) {
        gd |= n;
        Ha = null;
        xf = qz(w, e.containerInfo, Nf, ev, tv, fz, nv, iv, cz, dz, hz.bind(null, n));
      } else {
        ev();
        tv();
        nv();
      }
    }
    function cz(e) {
      if (vi !== bl) {
        var t = Ao.onRecoverableError;
        t(e, IN(null));
      }
    }
    function dz(e) {
      No = Hi();
      Wc(Xb === null ? $b : nu, No, iu, ps === Bp, Ai);
      Xb = Q5 = e;
    }
    function hz(e) {
      if ((gd & e) !== 0) {
        var t = Ha;
        gd &= ~e;
        Ha = null;
        if ((e & 4194048) !== 0 && (Yt & 4194048) === 0 && (Ka & 4194048) === 0) {
          fi(256);
          Bi(ko, Ii(), t);
        }
        if ((e & 62914560) !== 0 && (Yt & 62914560) === 0 && (Ka & 62914560) === 0) {
          fi(4194304);
          Bi(k5, Ii(), t);
        }
        if ((e & 2080374784) !== 0 && (Yt & 2080374784) === 0 && (Ka & 2080374784) === 0) {
          fi(268435456);
          Bi(S5, Ii(), t);
        }
      }
    }
    function fz() {
      if (vi === Y5) {
        vi = bl;
        yN(Td, Ao);
        vi = $5;
      }
    }
    function ev() {
      if (vi === uE) {
        vi = bl;
        var e = Ao;
        var t = Td;
        var n = Ka;
        var s = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || s) {
          s = Pe.T;
          Pe.T = null;
          var u = Ln.p;
          Ln.p = Fa;
          var d = wn;
          wn |= fs;
          try {
            bf = n;
            vf = e;
            zp = Fb = false;
            Pu();
            bN(t, e, n);
            vf = bf = null;
            n = uy;
            var w = Kt(e.containerInfo);
            var N = n.focusedElem;
            var L = n.selectionRange;
            if (w !== N && N && N.ownerDocument && Ht(N.ownerDocument.documentElement, N)) {
              if (L !== null && mn(N)) {
                var V = L.start;
                var ae = L.end;
                if (ae === void 0) {
                  ae = V;
                }
                if ("selectionStart" in N) {
                  N.selectionStart = V;
                  N.selectionEnd = Math.min(ae, N.value.length);
                } else {
                  var fe = N.ownerDocument || document;
                  var he2 = fe && fe.defaultView || window;
                  if (he2.getSelection) {
                    var Ae = he2.getSelection();
                    var Ke = N.textContent.length;
                    var lt = Math.min(L.start, Ke);
                    var kt = L.end === void 0 ? lt : Math.min(L.end, Ke);
                    if (!Ae.extend && lt > kt) {
                      w = kt;
                      kt = lt;
                      lt = w;
                    }
                    var tn = mt(N, lt);
                    var ue = mt(N, kt);
                    if (tn && ue && (Ae.rangeCount !== 1 || Ae.anchorNode !== tn.node || Ae.anchorOffset !== tn.offset || Ae.focusNode !== ue.node || Ae.focusOffset !== ue.offset)) {
                      var de = fe.createRange();
                      de.setStart(tn.node, tn.offset);
                      Ae.removeAllRanges();
                      if (lt > kt) {
                        Ae.addRange(de);
                        Ae.extend(ue.node, ue.offset);
                      } else {
                        de.setEnd(ue.node, ue.offset);
                        Ae.addRange(de);
                      }
                    }
                  }
                }
              }
              fe = [];
              Ae = N;
              while (Ae = Ae.parentNode) {
                if (Ae.nodeType === 1) {
                  fe.push({
                    element: Ae,
                    left: Ae.scrollLeft,
                    top: Ae.scrollTop
                  });
                }
              }
              if (typeof N.focus == "function") {
                N.focus();
              }
              N = 0;
              for (; N < fe.length; N++) {
                var me = fe[N];
                me.element.scrollLeft = me.left;
                me.element.scrollTop = me.top;
              }
            }
            Rf = !!ly;
            uy = ly = null;
          } finally {
            wn = d;
            Ln.p = u;
            Pe.T = s;
          }
        }
        e.current = t;
        vi = cE;
      }
    }
    function tv() {
      if (vi === cE) {
        vi = bl;
        var e = Q5;
        if (e !== null) {
          nu = Hi();
          var t = No;
          var n = nu;
          if (!!si && !(n <= t)) {
            if (Ha) {
              Ha.run(console.timeStamp.bind(console, e, t, n, fn, dn, "secondary-light"));
            } else {
              console.timeStamp(e, t, n, fn, dn, "secondary-light");
            }
          }
        }
        e = Ao;
        t = Td;
        n = Ka;
        var s = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || s) {
          s = Pe.T;
          Pe.T = null;
          var u = Ln.p;
          Ln.p = Fa;
          var d = wn;
          wn |= fs;
          try {
            bf = n;
            vf = e;
            Pu();
            dN(e, t.alternate, t);
            vf = bf = null;
          } finally {
            wn = d;
            Ln.p = u;
            Pe.T = s;
          }
        }
        e = $b;
        t = Xb;
        No = Hi();
        Wc(t === null ? e : nu, No, iu, ps === Bp, Ai);
        vi = Y5;
      }
    }
    function nv() {
      if (vi === $5 || vi === Y5) {
        if (vi === $5) {
          var e = No;
          No = Hi();
          var t = No;
          var n = ps === Bp;
          if (!!si && !(t <= e)) {
            if (Ha) {
              Ha.run(console.timeStamp.bind(console, n ? "Interrupted View Transition" : "Starting Animation", e, t, fn, dn, n ? "error" : "secondary-light"));
            } else {
              console.timeStamp(n ? "Interrupted View Transition" : "Starting Animation", e, t, fn, dn, n ? " error" : "secondary-light");
            }
          }
          if (ps !== Bp) {
            ps = lE;
          }
        }
        vi = bl;
        e = xf;
        xf = null;
        _6();
        t = Ao;
        var s = Td;
        n = Ka;
        var u = dE;
        var d = (n & 335544064) === n ? 10262 : 10256;
        if (d = s.actualDuration !== 0 || (s.subtreeFlags & d) !== 0 || (s.flags & d) !== 0) {
          vi = Yb;
        } else {
          vi = bl;
          Td = Ao = null;
          HN(t, t.pendingLanes);
          zd = 0;
          Op = null;
        }
        var w = t.pendingLanes;
        if (w === 0) {
          gc = null;
        }
        if (!d) {
          qN(t);
        }
        w = Rt(n);
        s = s.stateNode;
        if (ra && typeof ra.onCommitFiberRoot == "function") {
          try {
            var N = (s.current.flags & 128) === 128;
            switch (w) {
              case Fa:
                var L = Zv;
                break;
              case ol:
                L = Yv;
                break;
              case Yl:
                L = Wh;
                break;
              case ub:
                L = $v;
                break;
              default:
                L = Wh;
            }
            ra.onCommitFiberRoot(qh, s, L, N);
          } catch (he2) {
            if (!al) {
              al = true;
              console.error("React instrumentation encountered an error: %o", he2);
            }
          }
        }
        if (sl) {
          t.memoizedUpdaters.clear();
        }
        rz();
        if (u !== null) {
          N = Pe.T;
          L = Ln.p;
          Ln.p = Fa;
          Pe.T = null;
          try {
            var V = t.onRecoverableError;
            for (s = 0; s < u.length; s++) {
              var ae = u[s];
              var fe = IN(ae.stack);
              Ge(ae.source, V, ae.value, fe);
            }
          } finally {
            Pe.T = N;
            Ln.p = L;
          }
        }
        V = wf;
        ae = Nf;
        Nf = null;
        if (V !== null && (wf = null, ae === null && (ae = []), e !== null)) {
          for (fe = 0; fe < V.length; fe++) {
            u = (0, V[fe])(ae);
            if (u !== void 0) {
              e.finished.finally(u);
            }
          }
        }
        if ((Ka & 3) !== 0) {
          Pm();
        }
        tl(t);
        w = t.pendingLanes;
        if ((n & 261930) !== 0 && (w & 42) !== 0) {
          Ab = true;
          if (t === Jb) {
            Pp++;
          } else {
            Pp = 0;
            Jb = t;
          }
        } else {
          Pp = 0;
          Jb = null;
        }
        if (!d) {
          ud(n, No);
        }
        Fm(0);
      }
    }
    function IN(e) {
      e = {
        componentStack: e
      };
      Object.defineProperty(e, "digest", {
        get: function() {
          console.error('You are accessing "digest" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.');
        }
      });
      return e;
    }
    function HN(e, t) {
      if ((e.pooledCacheLanes &= t) === 0) {
        t = e.pooledCache;
        if (t != null) {
          e.pooledCache = null;
          vr(t);
        }
      }
    }
    function Pm() {
      if (xf !== null) {
        xf.skipTransition();
        if (!hE) {
          hE = true;
          console.warn("A flushSync update cancelled a View Transition because it was called while the View Transition was still preparing. To preserve the synchronous semantics, React had to skip the View Transition. If you can, try to avoid flushSync() in a scenario that's likely to interfere.");
        }
        xf = null;
        ps = Bp;
      }
      ev();
      tv();
      nv();
      return iv();
    }
    function iv() {
      if (vi !== Yb) {
        return false;
      }
      var e = Ao;
      var t = X5;
      X5 = 0;
      var n = Rt(Ka);
      var s = Yl > n ? Yl : n;
      n = Pe.T;
      var u = Ln.p;
      try {
        Ln.p = s;
        Pe.T = null;
        var d = J5;
        J5 = null;
        s = Ao;
        var w = Ka;
        vi = bl;
        Td = Ao = null;
        Ka = 0;
        if ((wn & (fr | fs)) !== Rr) {
          throw Error("Cannot flush passive effects while already rendering.");
        }
        fi(w);
        ey = true;
        Qb = false;
        var N = 0;
        iu = null;
        N = Ii();
        if (ps === lE) {
          Bi(No, N, Ha);
        } else {
          var L = No;
          var V = N;
          var ae = ps === Z5;
          if (!!si && !(V <= L)) {
            if (Ai) {
              Ai.run(console.timeStamp.bind(console, ae ? "Waiting for Paint" : "Waiting", L, V, fn, dn, "secondary-light"));
            } else {
              console.timeStamp(ae ? "Waiting for Paint" : "Waiting", L, V, fn, dn, "secondary-light");
            }
          }
        }
        L = wn;
        wn |= fs;
        var fe = s.current;
        Pu();
        DN(fe);
        var he2 = s.current;
        fe = $b;
        Pu();
        NN(s, he2, w, d, fe);
        qN(s);
        wn = L;
        var Ae = Ii();
        he2 = N;
        fe = Ai;
        if (iu !== null) {
          Ol(he2, Ae, iu, true, fe);
        } else if (!!si && !(Ae <= he2)) {
          if (fe) {
            fe.run(console.timeStamp.bind(console, "Remaining Effects", he2, Ae, fn, dn, "secondary-dark"));
          } else {
            console.timeStamp("Remaining Effects", he2, Ae, fn, dn, "secondary-dark");
          }
        }
        ud(w, Ae);
        Fm(0, false);
        if (Qb) {
          if (s === Op) {
            zd++;
          } else {
            zd = 0;
            Op = s;
          }
        } else {
          zd = 0;
        }
        Qb = ey = false;
        if (ra && typeof ra.onPostCommitFiberRoot == "function") {
          try {
            ra.onPostCommitFiberRoot(qh, s);
          } catch (lt) {
            if (!al) {
              al = true;
              console.error("React instrumentation encountered an error: %o", lt);
            }
          }
        }
        var Ke = s.current.stateNode;
        Ke.effectDuration = 0;
        Ke.passiveEffectDuration = 0;
        return true;
      } finally {
        Ln.p = u;
        Pe.T = n;
        HN(e, t);
      }
    }
    function GN(e, t, n) {
      t = Oi(n, t);
      kg(t);
      t = w0(e.stateNode, t, 2);
      e = Zo(e, t, 2);
      if (e !== null) {
        Ct(e, 2);
        tl(e);
      }
    }
    function Rn(e, t, n) {
      kf = false;
      if (e.tag === 3) {
        GN(e, e, n);
      } else {
        while (t !== null) {
          if (t.tag === 3) {
            GN(t, e, n);
            return;
          }
          if (t.tag === 1) {
            var s = t.stateNode;
            if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (gc === null || !gc.has(s))) {
              e = Oi(n, e);
              kg(e);
              n = N0(2);
              s = Zo(t, n, 2);
              if (s !== null) {
                k0(n, s, t, e);
                Ct(s, 2);
                tl(s);
              }
              return;
            }
          }
          t = t.return;
        }
        console.error(`Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`, n);
      }
    }
    function rv(e, t, n) {
      var s = e.pingCache;
      if (s === null) {
        s = e.pingCache = new nR();
        var u = /* @__PURE__ */ new Set();
        s.set(t, u);
      } else {
        u = s.get(t);
        if (u === void 0) {
          u = /* @__PURE__ */ new Set();
          s.set(t, u);
        }
      }
      if (!u.has(n)) {
        K5 = true;
        u.add(n);
        s = mz.bind(null, e, t, n);
        if (sl) {
          Om(e, n);
        }
        t.then(s, s);
      }
    }
    function mz(e, t, n) {
      var s = e.pingCache;
      if (s !== null) {
        s.delete(t);
      }
      e.pingedLanes |= e.suspendedLanes & n;
      e.warmLanes &= ~n;
      if ((n & 127) !== 0) {
        if (cl < 0) {
          sc = cl = Hi();
          dp = Nb("Promise Resolved");
          oc = kb;
        }
      } else if ((n & 4194048) !== 0 && Hs < 0) {
        ko = Hs = Hi();
        fp = Nb("Promise Resolved");
        N5 = kb;
      }
      if (zN() && Pe.actQueue === null) {
        console.error(`A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`);
      }
      if ($n === e && (Yt & n) === n) {
        if ((bi === fc || bi === Ib && (Yt & 62914560) === Yt && Ii() - qb < sE) && (wn & fr) === Rr) {
          Mh(e, 0);
        } else {
          Ub |= n;
        }
        if (Ad === Yt) {
          Ad = 0;
        }
      }
      tl(e);
    }
    function UN(e, t) {
      if (t === 0) {
        t = Nn();
      }
      e = mi(e, t);
      if (e !== null) {
        Ct(e, t);
        tl(e);
      }
    }
    function pz(e) {
      var t = e.memoizedState;
      var n = 0;
      if (t !== null) {
        n = t.retryLane;
      }
      UN(e, n);
    }
    function gz(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var s = e.stateNode;
          var u = e.memoizedState;
          if (u !== null) {
            n = u.retryLane;
          }
          break;
        case 19:
          s = e.stateNode;
          break;
        case 22:
          s = e.stateNode._retryCache;
          break;
        default:
          throw Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
      }
      if (s !== null) {
        s.delete(t);
      }
      UN(e, n);
    }
    function av(e, t, n) {
      if ((t.subtreeFlags & 134225920) !== 0) {
        for (t = t.child; t !== null; ) {
          var s = e;
          var u = t;
          var d = u.type === nb;
          d = n || d;
          if (u.tag !== 22) {
            if (u.flags & 134217728) {
              if (d) {
                Ge(u, WN, s, u);
              }
            } else {
              av(s, u, d);
            }
          } else if (u.memoizedState === null) {
            if (d && u.flags & 134225920) {
              Ge(u, WN, s, u);
            } else if (u.subtreeFlags & 134217728) {
              Ge(u, av, s, u, d);
            }
          }
          t = t.sibling;
        }
      }
    }
    function WN(e, t) {
      tt(true);
      try {
        xN(t, Tp);
        AN(t);
        wN(e, t.alternate, t, Tp);
        kN(e, t, 0, null, false, 0);
      } finally {
        tt(false);
      }
    }
    function qN(e) {
      var t = true;
      if (!(e.current.mode & (aa | wo))) {
        t = false;
      }
      av(e, e.current, t);
    }
    function KN(e) {
      if ((wn & fr) === Rr) {
        var t = e.tag;
        if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
          t = Se(e) || "ReactComponent";
          if (e1 !== null) {
            if (e1.has(t)) {
              return;
            }
            e1.add(t);
          } else {
            e1 = /* @__PURE__ */ new Set([t]);
          }
          Ge(e, function() {
            console.error("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.");
          });
        }
      }
    }
    function Om(e, t) {
      if (sl) {
        e.memoizedUpdaters.forEach(function(n) {
          Bt(e, n, t);
        });
      }
    }
    function bz(e, t) {
      var n = Pe.actQueue;
      if (n !== null) {
        n.push(t);
        return aR;
      } else {
        return Kv(e, t);
      }
    }
    function vz(e) {
      if (zN() && Pe.actQueue === null) {
        Ge(e, function() {
          console.error(`An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`, Se(e));
        });
      }
    }
    function tl(e) {
      if (e !== Ef && e.next === null) {
        if (Ef === null) {
          Sf = Ef = e;
        } else {
          Ef = Ef.next = e;
        }
      }
      t1 = true;
      if (Pe.actQueue !== null) {
        if (!ny) {
          ny = true;
          XN();
        }
      } else if (!ty) {
        ty = true;
        XN();
      }
    }
    function Fm(e, t) {
      if (!iy && t1) {
        iy = true;
        do {
          for (var n = false, s = Sf; s !== null; ) {
            if (e !== 0) {
              var u = s.pendingLanes;
              if (u === 0) {
                var d = 0;
              } else {
                var w = s.suspendedLanes;
                var N = s.pingedLanes;
                d = (1 << 31 - ya(e | 42) + 1) - 1;
                d &= u & ~(w & ~N);
                d = d & 201326741 ? d & 201326741 | 1 : d ? d | 2 : 0;
              }
              if (d !== 0) {
                n = true;
                $N(s, d);
              }
            } else {
              d = Yt;
              d = Gt(s, s === $n ? d : 0, s.cancelPendingCommit !== null || s.timeoutHandle !== _d);
              if ((d & 3) !== 0 && !Mt(s, d)) {
                n = true;
                $N(s, d);
              }
            }
            s = s.next;
          }
        } while (n);
        iy = false;
      }
    }
    function yz() {
      Gp = window.event;
      sv();
    }
    function sv() {
      t1 = ny = ty = false;
      var e = 0;
      if (bc !== 0 && Az()) {
        e = bc;
      }
      var t = Ii();
      for (var n = null, s = Sf; s !== null; ) {
        var u = s.next;
        var d = ZN(s, t);
        if (d === 0) {
          s.next = null;
          if (n === null) {
            Sf = u;
          } else {
            n.next = u;
          }
          if (u === null) {
            Ef = n;
          }
        } else {
          n = s;
          if (e !== 0 || (d & 3) !== 0) {
            t1 = true;
          }
        }
        s = u;
      }
      if (vi === bl || vi === Yb) {
        Fm(e);
      }
      if (bc !== 0) {
        bc = 0;
      }
    }
    function ZN(e, t) {
      var n = e.suspendedLanes;
      var s = e.pingedLanes;
      var u = e.expirationTimes;
      for (var d = e.pendingLanes & -62914561; d > 0; ) {
        var w = 31 - ya(d);
        var N = 1 << w;
        var L = u[w];
        if (L === -1) {
          if ((N & n) === 0 || (N & s) !== 0) {
            u[w] = Et(N, t);
          }
        } else if (L <= t) {
          e.expiredLanes |= N;
        }
        d &= ~N;
      }
      t = $n;
      n = Yt;
      n = Gt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== _d);
      s = e.callbackNode;
      if (n === 0 || e === t && (jn === Ed || jn === Dd) || e.cancelPendingCommit !== null) {
        if (s !== null) {
          ov(s);
        }
        e.callbackNode = null;
        return e.callbackPriority = 0;
      }
      if ((n & 3) === 0 || Mt(e, n)) {
        t = n & -n;
        if (t !== e.callbackPriority || Pe.actQueue !== null && s !== ry) {
          ov(s);
        } else {
          return t;
        }
        switch (Rt(n)) {
          case Fa:
          case ol:
            n = Yv;
            break;
          case Yl:
            n = Wh;
            break;
          case ub:
            n = $v;
            break;
          default:
            n = Wh;
        }
        s = YN.bind(null, e);
        if (Pe.actQueue !== null) {
          Pe.actQueue.push(s);
          n = ry;
        } else {
          n = Kv(n, s);
        }
        e.callbackPriority = t;
        e.callbackNode = n;
        return t;
      }
      if (s !== null) {
        ov(s);
      }
      e.callbackPriority = 2;
      e.callbackNode = null;
      return 2;
    }
    function YN(e, t) {
      Ab = Db = false;
      Gp = window.event;
      if (vi !== bl && vi !== Yb) {
        e.callbackNode = null;
        e.callbackPriority = 0;
        return null;
      }
      var n = e.callbackNode;
      if (ps === Zb) {
        ps = Z5;
      }
      if (Pm() && e.callbackNode !== n) {
        return null;
      }
      var s = Yt;
      s = Gt(e, e === $n ? s : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== _d);
      if (s === 0) {
        return null;
      } else {
        LN(e, s, t);
        ZN(e, Ii());
        if (e.callbackNode != null && e.callbackNode === n) {
          return YN.bind(null, e);
        } else {
          return null;
        }
      }
    }
    function $N(e, t) {
      if (Pm()) {
        return null;
      }
      Db = Ab;
      Ab = false;
      LN(e, t, true);
    }
    function ov(e) {
      if (e !== ry && e !== null) {
        L6(e);
      }
    }
    function XN() {
      if (Pe.actQueue !== null) {
        Pe.actQueue.push(function() {
          sv();
          return null;
        });
      }
      pR(function() {
        if ((wn & (fr | fs)) !== Rr) {
          Kv(Zv, yz);
        } else {
          sv();
        }
      });
    }
    function lv() {
      if (bc === 0) {
        var e = cc;
        if (e === 0) {
          e = sb;
          sb <<= 1;
          if ((sb & 261888) === 0) {
            sb = 256;
          }
        }
        bc = e;
      }
      return bc;
    }
    function JN(e) {
      if (e == null || typeof e == "symbol" || typeof e == "boolean") {
        return null;
      } else if (typeof e == "function") {
        return e;
      } else {
        gt(e, "action");
        return pa(e);
      }
    }
    function xz(e, t, n, s, u) {
      if (t === "submit" && n && n.stateNode === u) {
        var d = JN((u[xa] || null).action);
        var w = s.submitter;
        if (w) {
          t = (t = w[xa] || null) ? JN(t.formAction) : w.getAttribute("formAction");
          if (t !== null) {
            d = t;
            w = null;
          }
        }
        var N = new pb("action", "action", null, s, u);
        e.push({
          event: N,
          listeners: [{
            instance: null,
            listener: function() {
              if (s.defaultPrevented) {
                if (bc !== 0) {
                  var L = new FormData(u, w);
                  var V = {
                    pending: true,
                    data: L,
                    method: u.method,
                    action: d
                  };
                  Object.freeze(V);
                  Dm(n, V, null, L);
                }
              } else if (typeof d == "function") {
                N.preventDefault();
                L = new FormData(u, w);
                V = {
                  pending: true,
                  data: L,
                  method: u.method,
                  action: d
                };
                Object.freeze(V);
                Dm(n, V, d, L);
              }
            },
            currentTarget: u
          }]
        });
      }
    }
    function Zg(e, t, n) {
      e.currentTarget = n;
      try {
        t(e);
      } catch (s) {
        d5(s);
      }
      e.currentTarget = null;
    }
    function QN(e, t) {
      t = (t & 4) !== 0;
      for (var n = 0; n < e.length; n++) {
        var s = e[n];
        e: {
          var u = void 0;
          var d = s.event;
          s = s.listeners;
          if (t) {
            for (var w = s.length - 1; w >= 0; w--) {
              var N = s[w];
              var L = N.instance;
              var V = N.currentTarget;
              N = N.listener;
              if (L !== u && d.isPropagationStopped()) {
                break e;
              }
              if (L !== null) {
                Ge(L, Zg, d, N, V);
              } else {
                Zg(d, N, V);
              }
              u = L;
            }
          } else {
            for (w = 0; w < s.length; w++) {
              N = s[w];
              L = N.instance;
              V = N.currentTarget;
              N = N.listener;
              if (L !== u && d.isPropagationStopped()) {
                break e;
              }
              if (L !== null) {
                Ge(L, Zg, d, N, V);
              } else {
                Zg(d, N, V);
              }
              u = L;
            }
          }
        }
      }
    }
    function bn(e, t) {
      if (!ay.has(e)) {
        console.error('Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.', e);
      }
      var n = t[dk];
      if (n === void 0) {
        n = t[dk] = /* @__PURE__ */ new Set();
      }
      var s = e + "__bubble";
      if (!n.has(s)) {
        e2(t, e, 2, false);
        n.add(s);
      }
    }
    function uv(e, t, n) {
      if (ay.has(e) && !t) {
        console.error('Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.', e);
      }
      var s = 0;
      if (t) {
        s |= 4;
      }
      e2(n, e, s, t);
    }
    function cv(e) {
      if (!e[n1]) {
        e[n1] = true;
        fk.forEach(function(n) {
          if (n !== "selectionchange") {
            if (!ay.has(n)) {
              uv(n, false, e);
            }
            uv(n, true, e);
          }
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        if (t !== null && !t[n1]) {
          t[n1] = true;
          uv("selectionchange", false, t);
        }
      }
    }
    function e2(e, t, n, s) {
      switch (Y22(t)) {
        case Fa:
          var u = x6;
          break;
        case ol:
          u = w6;
          break;
        default:
          u = Rv;
      }
      n = u.bind(null, t, n, e);
      u = void 0;
      if (!!t5 && (t === "touchstart" || t === "touchmove" || t === "wheel")) {
        u = true;
      }
      if (s) {
        if (u !== void 0) {
          e.addEventListener(t, n, {
            capture: true,
            passive: u
          });
        } else {
          e.addEventListener(t, n, true);
        }
      } else if (u !== void 0) {
        e.addEventListener(t, n, {
          passive: u
        });
      } else {
        e.addEventListener(t, n, false);
      }
    }
    function dv(e, t, n, s, u) {
      var d = s;
      if ((t & 1) === 0 && (t & 2) === 0 && s !== null) {
        e: while (true) {
          if (s === null) {
            return;
          }
          var w = s.tag;
          if (w === 3 || w === 4) {
            var N = s.stateNode.containerInfo;
            if (N === u) {
              break;
            }
            if (w === 4) {
              for (w = s.return; w !== null; ) {
                var L = w.tag;
                if ((L === 3 || L === 4) && w.stateNode.containerInfo === u) {
                  return;
                }
                w = w.return;
              }
            }
            while (N !== null) {
              w = zi(N);
              if (w === null) {
                return;
              }
              L = w.tag;
              if (L === 5 || L === 6 || L === 26 || L === 27) {
                s = d = w;
                continue e;
              }
              N = N.parentNode;
            }
          }
          s = s.return;
        }
      }
      Eu(function() {
        var V = d;
        var ae = Oc(n);
        var fe = [];
        e: {
          var he2 = $k.get(e);
          if (he2 !== void 0) {
            var Ae = pb;
            var Ke = e;
            switch (e) {
              case "keypress":
                if (eo(n) === 0) {
                  break e;
                }
              case "keydown":
              case "keyup":
                Ae = v8;
                break;
              case "focusin":
                Ke = "focus";
                Ae = a5;
                break;
              case "focusout":
                Ke = "blur";
                Ae = a5;
                break;
              case "beforeblur":
              case "afterblur":
                Ae = a5;
                break;
              case "click":
                if (n.button === 2) {
                  break e;
                }
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                Ae = Mk;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                Ae = s8;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                Ae = k8;
                break;
              case qk:
              case Kk:
              case Zk:
                Ae = u8;
                break;
              case Yk:
                Ae = E8;
                break;
              case "scroll":
              case "scrollend":
                Ae = r8;
                break;
              case "wheel":
                Ae = A8;
                break;
              case "copy":
              case "cut":
              case "paste":
                Ae = d8;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                Ae = Pk;
                break;
              case "submit":
                Ae = w8;
                break;
              case "toggle":
              case "beforetoggle":
                Ae = z8;
            }
            var lt = (t & 4) !== 0;
            var kt = !lt && (e === "scroll" || e === "scrollend");
            var tn = lt ? he2 !== null ? he2 + "Capture" : null : he2;
            lt = [];
            for (var ue = V, de; ue !== null; ) {
              var me = ue;
              de = me.stateNode;
              me = me.tag;
              if ((me === 5 || me === 26 || me === 27) && de !== null && tn !== null) {
                me = Qr(ue, tn);
                if (me != null) {
                  lt.push(Im(ue, me, de));
                }
              }
              if (kt) {
                break;
              }
              ue = ue.return;
            }
            if (lt.length > 0) {
              he2 = new Ae(he2, Ke, null, n, ae);
              fe.push({
                event: he2,
                listeners: lt
              });
            }
          }
        }
        if ((t & 7) === 0) {
          e: {
            Ae = e === "mouseover" || e === "pointerover";
            he2 = e === "mouseout" || e === "pointerout";
            if (Ae && n !== Qm && (Ke = n.relatedTarget || n.fromElement) && (zi(Ke) || Ke[Qu])) {
              break e;
            }
            if (he2 || Ae) {
              Ke = ae.window === ae ? ae : (Ae = ae.ownerDocument) ? Ae.defaultView || Ae.parentWindow : window;
              if (he2) {
                Ae = n.relatedTarget || n.toElement;
                he2 = V;
                Ae = Ae ? zi(Ae) : null;
                if (Ae !== null && (kt = R(Ae), lt = Ae.tag, Ae !== kt || lt !== 5 && lt !== 27 && lt !== 6)) {
                  Ae = null;
                }
              } else {
                he2 = null;
                Ae = V;
              }
              if (he2 !== Ae) {
                lt = Mk;
                me = "onMouseLeave";
                tn = "onMouseEnter";
                ue = "mouse";
                if (e === "pointerout" || e === "pointerover") {
                  lt = Pk;
                  me = "onPointerLeave";
                  tn = "onPointerEnter";
                  ue = "pointer";
                }
                kt = he2 == null ? Ke : Hn(he2);
                de = Ae == null ? Ke : Hn(Ae);
                Ke = new lt(me, ue + "leave", he2, n, ae);
                Ke.target = kt;
                Ke.relatedTarget = de;
                me = null;
                if (zi(ae) === V) {
                  lt = new lt(tn, ue + "enter", Ae, n, ae);
                  lt.target = de;
                  lt.relatedTarget = kt;
                  me = lt;
                }
                kt = me;
                lt = he2 && Ae ? Ee(he2, Ae, wz) : null;
                if (he2 !== null) {
                  t2(fe, Ke, he2, lt, false);
                }
                if (Ae !== null && kt !== null) {
                  t2(fe, kt, Ae, lt, true);
                }
              }
            }
          }
          e: {
            he2 = V ? Hn(V) : window;
            Ae = he2.nodeName && he2.nodeName.toLowerCase();
            if (Ae === "select" || Ae === "input" && he2.type === "file") {
              var Ve = Gc;
            } else if (Hc(he2)) {
              if (Uk) {
                Ve = ge;
              } else {
                Ve = B;
                var Qe = k;
              }
            } else {
              Ae = he2.nodeName;
              if (!Ae || Ae.toLowerCase() !== "input" || he2.type !== "checkbox" && he2.type !== "radio") {
                if (V && Vl(V.elementType)) {
                  Ve = Gc;
                }
              } else {
                Ve = te;
              }
            }
            if (Ve &&= Ve(e, V)) {
              ws(fe, Ve, n, ae);
              break e;
            }
            if (Qe) {
              Qe(e, he2, V);
            }
          }
          Qe = V ? Hn(V) : window;
          switch (e) {
            case "focusin":
              if (Hc(Qe) || Qe.contentEditable === "true") {
                Qh = Qe;
                o5 = V;
                sp = null;
              }
              break;
            case "focusout":
              sp = o5 = Qh = null;
              break;
            case "mousedown":
              l5 = true;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              l5 = false;
              ki(fe, n, ae);
              break;
            case "selectionchange":
              if (_8) {
                break;
              }
            case "keydown":
            case "keyup":
              ki(fe, n, ae);
          }
          var jt;
          if (s5) {
            e: {
              switch (e) {
                case "compositionstart":
                  var St = "onCompositionStart";
                  break e;
                case "compositionend":
                  St = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  St = "onCompositionUpdate";
                  break e;
              }
              St = void 0;
            }
          } else if (Jh) {
            if (Tu(e, n)) {
              St = "onCompositionEnd";
            }
          } else if (e === "keydown" && n.keyCode === Ok) {
            St = "onCompositionStart";
          }
          if (St) {
            if (Fk && n.locale !== "ko") {
              if (Jh || St !== "onCompositionStart") {
                if (St === "onCompositionEnd" && Jh) {
                  jt = th();
                }
              } else {
                ec = ae;
                n5 = "value" in ec ? ec.value : ec.textContent;
                Jh = true;
              }
            }
            Qe = Yg(V, St);
            if (Qe.length > 0) {
              St = new Bk(St, e, null, n, ae);
              fe.push({
                event: St,
                listeners: Qe
              });
              if (jt) {
                St.data = jt;
              } else {
                jt = Ml(n);
                if (jt !== null) {
                  St.data = jt;
                }
              }
            }
          }
          if (jt = L8 ? Ic(e, n) : zu(e, n)) {
            St = Yg(V, "onBeforeInput");
            if (St.length > 0) {
              Qe = new f8("onBeforeInput", "beforeinput", null, n, ae);
              fe.push({
                event: Qe,
                listeners: St
              });
              Qe.data = jt;
            }
          }
          xz(fe, e, V, n, ae);
        }
        QN(fe, t);
      });
    }
    function Im(e, t, n) {
      return {
        instance: e,
        listener: t,
        currentTarget: n
      };
    }
    function Yg(e, t) {
      var n = t + "Capture";
      var s = [];
      for (; e !== null; ) {
        var u = e;
        var d = u.stateNode;
        u = u.tag;
        if ((u === 5 || u === 26 || u === 27) && d !== null) {
          u = Qr(e, n);
          if (u != null) {
            s.unshift(Im(e, u, d));
          }
          u = Qr(e, t);
          if (u != null) {
            s.push(Im(e, u, d));
          }
        }
        if (e.tag === 3) {
          return s;
        }
        e = e.return;
      }
      return [];
    }
    function wz(e) {
      if (e === null) {
        return null;
      }
      do {
        e = e.return;
      } while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function t2(e, t, n, s, u) {
      var d = t._reactName;
      var w = [];
      for (; n !== null && n !== s; ) {
        var N = n;
        var L = N.alternate;
        var V = N.stateNode;
        N = N.tag;
        if (L !== null && L === s) {
          break;
        }
        if ((N === 5 || N === 26 || N === 27) && V !== null) {
          L = V;
          if (u) {
            V = Qr(n, d);
            if (V != null) {
              w.unshift(Im(n, V, L));
            }
          } else if (!u) {
            V = Qr(n, d);
            if (V != null) {
              w.push(Im(n, V, L));
            }
          }
        }
        n = n.return;
      }
      if (w.length !== 0) {
        e.push({
          event: t,
          listeners: w
        });
      }
    }
    function hv(e, t) {
      cm(e, t);
      if ((e === "input" || e === "textarea" || e === "select") && t != null && t.value === null && !Vk) {
        Vk = true;
        if (e === "select" && t.multiple) {
          console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e);
        } else {
          console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e);
        }
      }
      var n = {
        registrationNameDependencies: dd,
        possibleRegistrationNames: Xv
      };
      if (!Vl(e) && typeof t.is != "string") {
        Qs(e, t, n);
      }
      if (t.contentEditable && !t.suppressContentEditableWarning && t.children != null) {
        console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.");
      }
    }
    function Er(e, t, n, s) {
      if (t !== n) {
        n = Yu(n);
        if (Yu(t) !== n) {
          s[e] = t;
        }
      }
    }
    function n2(e) {
      return !!e.getAttribute("vt-share") || !!e.getAttribute("vt-exit") || !!e.getAttribute("vt-enter") || !!e.getAttribute("vt-update");
    }
    function i2(e) {
      if (!n2(e)) {
        return false;
      }
      var t = e.getAttribute("vt-name");
      e = e.style["view-transition-name"];
      if (t) {
        return t === e;
      } else {
        return e.startsWith("_T_");
      }
    }
    function Nz(e, t, n) {
      t.forEach(function(s) {
        if (s === "style") {
          if (e.getAttribute(s) !== "") {
            s = e.style;
            if ((s.length !== 1 || s[0] !== "view-transition-name") && (s.length !== 2 || s[0] !== "view-transition-class" || s[1] !== "view-transition-name") || !i2(e)) {
              n.style = mv(e);
            }
          }
        } else {
          n[s2(s)] = e.getAttribute(s);
        }
      });
    }
    function nl(e, t) {
      if (t === false) {
        console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e);
      } else {
        console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
      }
    }
    function r22(e, t) {
      e = e.namespaceURI === hb || e.namespaceURI === Zh ? e.ownerDocument.createElementNS(e.namespaceURI, e.tagName) : e.ownerDocument.createElement(e.tagName);
      e.innerHTML = t;
      return e.innerHTML;
    }
    function Yu(e) {
      if ($t(e)) {
        console.error("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.", un(e));
        _t(e);
      }
      return (typeof e == "string" ? e : "" + e).replace(sR, `
`).replace(oR, "");
    }
    function a2(e, t) {
      t = Yu(t);
      return Yu(e) === t;
    }
    function Pn(e, t, n, s, u, d) {
      switch (n) {
        case "children":
          if (typeof s == "string") {
            _l(s, t, false);
            if (t !== "body" && (t !== "textarea" || s !== "")) {
              Ra(e, s);
            }
          } else if (typeof s == "number" || typeof s == "bigint") {
            _l("" + s, t, false);
            if (t !== "body") {
              Ra(e, "" + s);
            }
          } else {
            return;
          }
          break;
        case "className":
          ma(e, "class", s);
          break;
        case "tabIndex":
          ma(e, "tabindex", s);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          ma(e, n, s);
          break;
        case "style":
          Pt(e, s, d);
          return;
        case "data":
          if (t !== "object") {
            ma(e, "data", s);
            break;
          }
        case "src":
        case "href":
          if (s === "" && (t !== "a" || n !== "href")) {
            console.error(n === "src" ? 'An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.' : 'An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.', n, n);
            e.removeAttribute(n);
            break;
          }
          if (s == null || typeof s == "function" || typeof s == "symbol" || typeof s == "boolean") {
            e.removeAttribute(n);
            break;
          }
          gt(s, n);
          s = pa(s);
          e.setAttribute(n, s);
          break;
        case "action":
        case "formAction":
          if (s != null) {
            if (t === "form") {
              if (n === "formAction") {
                console.error("You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.");
              } else if (typeof s == "function") {
                if ((u.encType != null || u.method != null) && !a1) {
                  a1 = true;
                  console.error("Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.");
                }
                if (u.target != null && !r1) {
                  r1 = true;
                  console.error("Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window.");
                }
              }
            } else if (t === "input" || t === "button") {
              if (n === "action") {
                console.error("You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.");
              } else if (t !== "input" || u.type === "submit" || u.type === "image" || i1) {
                if (t !== "button" || u.type == null || u.type === "submit" || i1) {
                  if (typeof s == "function") {
                    if (u.name != null && !bE) {
                      bE = true;
                      console.error('Cannot specify a "name" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.');
                    }
                    if ((u.formEncType != null || u.formMethod != null) && !a1) {
                      a1 = true;
                      console.error("Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.");
                    }
                    if (u.formTarget != null && !r1) {
                      r1 = true;
                      console.error("Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window.");
                    }
                  }
                } else {
                  i1 = true;
                  console.error('A button can only specify a formAction along with type="submit" or no type.');
                }
              } else {
                i1 = true;
                console.error('An input can only specify a formAction along with type="submit" or type="image".');
              }
            } else {
              console.error(n === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>.");
            }
          }
          if (typeof s == "function") {
            e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break;
          } else if (typeof d == "function") {
            if (n === "formAction") {
              if (t !== "input") {
                Pn(e, t, "name", u.name, u, null);
              }
              Pn(e, t, "formEncType", u.formEncType, u, null);
              Pn(e, t, "formMethod", u.formMethod, u, null);
              Pn(e, t, "formTarget", u.formTarget, u, null);
            } else {
              Pn(e, t, "encType", u.encType, u, null);
              Pn(e, t, "method", u.method, u, null);
              Pn(e, t, "target", u.target, u, null);
            }
          }
          if (s == null || typeof s == "symbol" || typeof s == "boolean") {
            e.removeAttribute(n);
            break;
          }
          gt(s, n);
          s = pa(s);
          e.setAttribute(n, s);
          break;
        case "onClick":
          if (s != null) {
            if (typeof s != "function") {
              nl(n, s);
            }
            e.onclick = La;
          }
          return;
        case "onScroll":
          if (s != null) {
            if (typeof s != "function") {
              nl(n, s);
            }
            bn("scroll", e);
          }
          return;
        case "onScrollEnd":
          if (s != null) {
            if (typeof s != "function") {
              nl(n, s);
            }
            bn("scrollend", e);
          }
          return;
        case "dangerouslySetInnerHTML":
          if (s != null) {
            if (typeof s != "object" || !("__html" in s)) {
              throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
            }
            n = s.__html;
            if (n != null) {
              if (u.children != null) {
                throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
              }
              if ((d != null ? d.__html : void 0) !== n) {
                e.innerHTML = n;
              }
            }
          }
          break;
        case "multiple":
          e.multiple = s && typeof s != "function" && typeof s != "symbol";
          break;
        case "muted":
          e.muted = s && typeof s != "function" && typeof s != "symbol";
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
          if (s == null || typeof s == "function" || typeof s == "boolean" || typeof s == "symbol") {
            e.removeAttribute("xlink:href");
            break;
          }
          gt(s, n);
          n = pa(s);
          e.setAttributeNS(Rd, "xlink:href", n);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          if (s != null && typeof s != "function" && typeof s != "symbol") {
            gt(s, n);
            e.setAttribute(n, s);
          } else {
            e.removeAttribute(n);
          }
          break;
        case "inert":
          if (s === "" && !s1[n]) {
            s1[n] = true;
            console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", n);
          }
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
          if (s && typeof s != "function" && typeof s != "symbol") {
            e.setAttribute(n, "");
          } else {
            e.removeAttribute(n);
          }
          break;
        case "capture":
        case "download":
          if (s === true) {
            e.setAttribute(n, "");
          } else if (s !== false && s != null && typeof s != "function" && typeof s != "symbol") {
            gt(s, n);
            e.setAttribute(n, s);
          } else {
            e.removeAttribute(n);
          }
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          if (s != null && typeof s != "function" && typeof s != "symbol" && !isNaN(s) && s >= 1) {
            gt(s, n);
            e.setAttribute(n, s);
          } else {
            e.removeAttribute(n);
          }
          break;
        case "rowSpan":
        case "start":
          if (s == null || typeof s == "function" || typeof s == "symbol" || isNaN(s)) {
            e.removeAttribute(n);
          } else {
            gt(s, n);
            e.setAttribute(n, s);
          }
          break;
        case "popover":
          bn("beforetoggle", e);
          bn("toggle", e);
          ys(e, "popover", s);
          break;
        case "xlinkActuate":
          Vr(e, Rd, "xlink:actuate", s);
          break;
        case "xlinkArcrole":
          Vr(e, Rd, "xlink:arcrole", s);
          break;
        case "xlinkRole":
          Vr(e, Rd, "xlink:role", s);
          break;
        case "xlinkShow":
          Vr(e, Rd, "xlink:show", s);
          break;
        case "xlinkTitle":
          Vr(e, Rd, "xlink:title", s);
          break;
        case "xlinkType":
          Vr(e, Rd, "xlink:type", s);
          break;
        case "xmlBase":
          Vr(e, sy, "xml:base", s);
          break;
        case "xmlLang":
          Vr(e, sy, "xml:lang", s);
          break;
        case "xmlSpace":
          Vr(e, sy, "xml:space", s);
          break;
        case "is":
          if (d != null) {
            console.error('Cannot update the "is" prop after it has been initialized.');
          }
          ys(e, "is", s);
          break;
        case "innerText":
        case "textContent":
          return;
        case "popoverTarget":
          if (!vE && s != null && typeof s == "object") {
            vE = true;
            console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.", s);
          }
        default:
          if (!(n.length > 2) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") {
            n = eh(n);
            ys(e, n, s);
          } else {
            if (dd.hasOwnProperty(n) && s != null && typeof s != "function") {
              nl(n, s);
            }
            return;
          }
      }
      zn = true;
    }
    function fv(e, t, n, s, u, d) {
      switch (n) {
        case "style":
          Pt(e, s, d);
          return;
        case "dangerouslySetInnerHTML":
          if (s != null) {
            if (typeof s != "object" || !("__html" in s)) {
              throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
            }
            n = s.__html;
            if (n != null) {
              if (u.children != null) {
                throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
              }
              if ((d != null ? d.__html : void 0) !== n) {
                e.innerHTML = n;
              }
            }
          }
          break;
        case "children":
          if (typeof s == "string") {
            Ra(e, s);
          } else if (typeof s == "number" || typeof s == "bigint") {
            Ra(e, "" + s);
          } else {
            return;
          }
          break;
        case "onScroll":
          if (s != null) {
            if (typeof s != "function") {
              nl(n, s);
            }
            bn("scroll", e);
          }
          return;
        case "onScrollEnd":
          if (s != null) {
            if (typeof s != "function") {
              nl(n, s);
            }
            bn("scrollend", e);
          }
          return;
        case "onClick":
          if (s != null) {
            if (typeof s != "function") {
              nl(n, s);
            }
            e.onclick = La;
          }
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
          if (dd.hasOwnProperty(n)) {
            if (s != null && typeof s != "function") {
              nl(n, s);
            }
          } else {
            e: {
              if (n[0] === "o" && n[1] === "n" && (u = n.endsWith("Capture"), d = n.slice(2, u ? n.length - 7 : void 0), t = e[xa] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(d, t, u), typeof s == "function")) {
                if (typeof t != "function" && t !== null) {
                  if (n in e) {
                    e[n] = null;
                  } else if (e.hasAttribute(n)) {
                    e.removeAttribute(n);
                  }
                }
                e.addEventListener(d, s, u);
                break e;
              }
              zn = true;
              if (n in e) {
                e[n] = s;
              } else if (s === true) {
                e.setAttribute(n, "");
              } else {
                ys(e, n, s);
              }
            }
          }
          return;
      }
      zn = true;
    }
    function Ur(e, t, n) {
      hv(t, n);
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
          bn("error", e);
          bn("load", e);
          var s = false;
          var u = false;
          var d;
          for (d in n) {
            if (n.hasOwnProperty(d)) {
              var w = n[d];
              if (w != null) {
                switch (d) {
                  case "src":
                    s = true;
                    break;
                  case "srcSet":
                    u = true;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
                  default:
                    Pn(e, t, d, w, n, null);
                }
              }
            }
          }
          if (u) {
            Pn(e, t, "srcSet", n.srcSet, n, null);
          }
          if (s) {
            Pn(e, t, "src", n.src, n, null);
          }
          return;
        case "input":
          _r("input", n);
          bn("invalid", e);
          var N = d = w = u = null;
          var L = null;
          var V = null;
          for (s in n) {
            if (n.hasOwnProperty(s)) {
              var ae = n[s];
              if (ae != null) {
                switch (s) {
                  case "name":
                    u = ae;
                    break;
                  case "type":
                    w = ae;
                    break;
                  case "checked":
                    L = ae;
                    break;
                  case "defaultChecked":
                    V = ae;
                    break;
                  case "value":
                    d = ae;
                    break;
                  case "defaultValue":
                    N = ae;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (ae != null) {
                      throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
                    }
                    break;
                  default:
                    Pn(e, t, s, ae, n, null);
                }
              }
            }
          }
          jc(e, n);
          yu(e, d, N, L, V, w, u, false);
          return;
        case "select":
          _r("select", n);
          bn("invalid", e);
          s = w = d = null;
          for (u in n) {
            if (n.hasOwnProperty(u) && (N = n[u], N != null)) {
              switch (u) {
                case "value":
                  d = N;
                  break;
                case "defaultValue":
                  w = N;
                  break;
                case "multiple":
                  s = N;
                default:
                  Pn(e, t, u, N, n, null);
              }
            }
          }
          Bc(e, n);
          t = d;
          n = w;
          e.multiple = !!s;
          if (t != null) {
            $s(e, !!s, t, false);
          } else if (n != null) {
            $s(e, !!s, n, true);
          }
          return;
        case "textarea":
          _r("textarea", n);
          bn("invalid", e);
          d = u = s = null;
          for (w in n) {
            if (n.hasOwnProperty(w) && (N = n[w], N != null)) {
              switch (w) {
                case "value":
                  s = N;
                  break;
                case "defaultValue":
                  u = N;
                  break;
                case "children":
                  d = N;
                  break;
                case "dangerouslySetInnerHTML":
                  if (N != null) {
                    throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
                  }
                  break;
                default:
                  Pn(e, t, w, N, n, null);
              }
            }
          }
          Xa(e, n);
          Xd(e, s, u, d);
          return;
        case "option":
          wu(e, n);
          for (L in n) {
            if (n.hasOwnProperty(L) && (s = n[L], s != null)) {
              switch (L) {
                case "selected":
                  e.selected = s && typeof s != "function" && typeof s != "symbol";
                  break;
                default:
                  Pn(e, t, L, s, n, null);
              }
            }
          }
          return;
        case "dialog":
          bn("beforetoggle", e);
          bn("toggle", e);
          bn("cancel", e);
          bn("close", e);
          break;
        case "iframe":
        case "object":
          bn("load", e);
          break;
        case "video":
        case "audio":
          for (s = 0; s < Fp.length; s++) {
            bn(Fp[s], e);
          }
          break;
        case "image":
          bn("error", e);
          bn("load", e);
          break;
        case "details":
          bn("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          bn("error", e);
          bn("load", e);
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
          for (V in n) {
            if (n.hasOwnProperty(V) && (s = n[V], s != null)) {
              switch (V) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
                default:
                  Pn(e, t, V, s, n, null);
              }
            }
          }
          return;
        default:
          if (Vl(t)) {
            for (ae in n) {
              if (n.hasOwnProperty(ae)) {
                s = n[ae];
                if (s !== void 0) {
                  fv(e, t, ae, s, n, void 0);
                }
              }
            }
            return;
          }
      }
      for (N in n) {
        if (n.hasOwnProperty(N)) {
          s = n[N];
          if (s != null) {
            Pn(e, t, N, s, n, null);
          }
        }
      }
    }
    function kz(e, t, n, s) {
      hv(t, s);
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
          var u = null;
          var d = null;
          var w = null;
          var N = null;
          var L = null;
          var V = null;
          var ae = null;
          for (Ae in n) {
            var fe = n[Ae];
            if (n.hasOwnProperty(Ae) && fe != null) {
              switch (Ae) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  L = fe;
                default:
                  if (!s.hasOwnProperty(Ae)) {
                    Pn(e, t, Ae, null, s, fe);
                  }
              }
            }
          }
          for (var he2 in s) {
            var Ae = s[he2];
            fe = n[he2];
            if (s.hasOwnProperty(he2) && (Ae != null || fe != null)) {
              switch (he2) {
                case "type":
                  if (Ae !== fe) {
                    zn = true;
                  }
                  d = Ae;
                  break;
                case "name":
                  if (Ae !== fe) {
                    zn = true;
                  }
                  u = Ae;
                  break;
                case "checked":
                  if (Ae !== fe) {
                    zn = true;
                  }
                  V = Ae;
                  break;
                case "defaultChecked":
                  if (Ae !== fe) {
                    zn = true;
                  }
                  ae = Ae;
                  break;
                case "value":
                  if (Ae !== fe) {
                    zn = true;
                  }
                  w = Ae;
                  break;
                case "defaultValue":
                  if (Ae !== fe) {
                    zn = true;
                  }
                  N = Ae;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Ae != null) {
                    throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
                  }
                  break;
                default:
                  if (Ae !== fe) {
                    Pn(e, t, he2, Ae, s, fe);
                  }
              }
            }
          }
          t = n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null;
          s = s.type === "checkbox" || s.type === "radio" ? s.checked != null : s.value != null;
          if (!t && !!s && !gE) {
            console.error("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components");
            gE = true;
          }
          if (!!t && !s && !pE) {
            console.error("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components");
            pE = true;
          }
          Jr(e, w, N, L, V, ae, d, u);
          return;
        case "select":
          Ae = w = N = he2 = null;
          for (d in n) {
            L = n[d];
            if (n.hasOwnProperty(d) && L != null) {
              switch (d) {
                case "value":
                  break;
                case "multiple":
                  Ae = L;
                default:
                  if (!s.hasOwnProperty(d)) {
                    Pn(e, t, d, null, s, L);
                  }
              }
            }
          }
          for (u in s) {
            d = s[u];
            L = n[u];
            if (s.hasOwnProperty(u) && (d != null || L != null)) {
              switch (u) {
                case "value":
                  if (d !== L) {
                    zn = true;
                  }
                  he2 = d;
                  break;
                case "defaultValue":
                  if (d !== L) {
                    zn = true;
                  }
                  N = d;
                  break;
                case "multiple":
                  if (d !== L) {
                    zn = true;
                  }
                  w = d;
                default:
                  if (d !== L) {
                    Pn(e, t, u, d, s, L);
                  }
              }
            }
          }
          s = N;
          t = w;
          n = Ae;
          if (he2 != null) {
            $s(e, !!t, he2, false);
          } else if (!!n != !!t) {
            if (s != null) {
              $s(e, !!t, s, true);
            } else {
              $s(e, !!t, t ? [] : "", false);
            }
          }
          return;
        case "textarea":
          Ae = he2 = null;
          for (N in n) {
            u = n[N];
            if (n.hasOwnProperty(N) && u != null && !s.hasOwnProperty(N)) {
              switch (N) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  Pn(e, t, N, null, s, u);
              }
            }
          }
          for (w in s) {
            u = s[w];
            d = n[w];
            if (s.hasOwnProperty(w) && (u != null || d != null)) {
              switch (w) {
                case "value":
                  if (u !== d) {
                    zn = true;
                  }
                  he2 = u;
                  break;
                case "defaultValue":
                  if (u !== d) {
                    zn = true;
                  }
                  Ae = u;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (u != null) {
                    throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
                  }
                  break;
                default:
                  if (u !== d) {
                    Pn(e, t, w, u, s, d);
                  }
              }
            }
          }
          Ll(e, he2, Ae);
          return;
        case "option":
          for (var Ke in n) {
            he2 = n[Ke];
            if (n.hasOwnProperty(Ke) && he2 != null && !s.hasOwnProperty(Ke)) {
              switch (Ke) {
                case "selected":
                  e.selected = false;
                  break;
                default:
                  Pn(e, t, Ke, null, s, he2);
              }
            }
          }
          for (L in s) {
            he2 = s[L];
            Ae = n[L];
            if (s.hasOwnProperty(L) && he2 !== Ae && (he2 != null || Ae != null)) {
              switch (L) {
                case "selected":
                  if (he2 !== Ae) {
                    zn = true;
                  }
                  e.selected = he2 && typeof he2 != "function" && typeof he2 != "symbol";
                  break;
                default:
                  Pn(e, t, L, he2, s, Ae);
              }
            }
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
          for (var lt in n) {
            he2 = n[lt];
            if (n.hasOwnProperty(lt) && he2 != null && !s.hasOwnProperty(lt)) {
              Pn(e, t, lt, null, s, he2);
            }
          }
          for (V in s) {
            he2 = s[V];
            Ae = n[V];
            if (s.hasOwnProperty(V) && he2 !== Ae && (he2 != null || Ae != null)) {
              switch (V) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (he2 != null) {
                    throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
                  }
                  break;
                default:
                  Pn(e, t, V, he2, s, Ae);
              }
            }
          }
          return;
        default:
          if (Vl(t)) {
            for (var kt in n) {
              he2 = n[kt];
              if (n.hasOwnProperty(kt) && he2 !== void 0 && !s.hasOwnProperty(kt)) {
                fv(e, t, kt, void 0, s, he2);
              }
            }
            for (ae in s) {
              he2 = s[ae];
              Ae = n[ae];
              if (!!s.hasOwnProperty(ae) && he2 !== Ae && (he2 !== void 0 || Ae !== void 0)) {
                fv(e, t, ae, he2, s, Ae);
              }
            }
            return;
          }
      }
      for (var tn in n) {
        he2 = n[tn];
        if (n.hasOwnProperty(tn) && he2 != null && !s.hasOwnProperty(tn)) {
          Pn(e, t, tn, null, s, he2);
        }
      }
      for (fe in s) {
        he2 = s[fe];
        Ae = n[fe];
        if (!!s.hasOwnProperty(fe) && he2 !== Ae && (he2 != null || Ae != null)) {
          Pn(e, t, fe, he2, s, Ae);
        }
      }
    }
    function s2(e) {
      switch (e) {
        case "class":
          return "className";
        case "for":
          return "htmlFor";
        default:
          return e;
      }
    }
    function mv(e) {
      var t = {};
      for (var n = e.style, s = 0; s < n.length; s++) {
        var u = n[s];
        if (u !== "view-transition-name" || !i2(e)) {
          t[u] = n.getPropertyValue(u);
        }
      }
      return t;
    }
    function o2(e, t, n) {
      if (t != null && typeof t != "object") {
        console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
      } else {
        var s;
        var u = s = "";
        var d;
        for (d in t) {
          if (t.hasOwnProperty(d)) {
            var w = t[d];
            if (w != null && typeof w != "boolean" && w !== "") {
              if (d.indexOf("--") === 0) {
                en(w, d);
                s += u + d + ":" + ("" + w).trim();
              } else if (typeof w != "number" || w === 0 || Ck.has(d)) {
                en(w, d);
                s += u + d.replace(Ak, "-$1").toLowerCase().replace(Tk, "-ms-") + ":" + ("" + w).trim();
              } else {
                s += u + d.replace(Ak, "-$1").toLowerCase().replace(Tk, "-ms-") + ":" + w + "px";
              }
              u = ";";
            }
          }
        }
        s = s || null;
        t = e.getAttribute("style");
        if (t !== s) {
          s = Yu(s);
          t = Yu(t);
          if (t !== s && (t[t.length - 1] !== ";" || !n2(e))) {
            n.style = mv(e);
          }
        }
      }
    }
    function js(e, t, n, s, u, d) {
      u.delete(n);
      e = e.getAttribute(n);
      if (e === null) {
        switch (typeof s) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return;
        }
      } else if (s != null) {
        switch (typeof s) {
          case "function":
          case "symbol":
          case "boolean":
            break;
          default:
            gt(s, t);
            if (e === "" + s) {
              return;
            }
        }
      }
      Er(t, e, s, d);
    }
    function l2(e, t, n, s, u, d) {
      u.delete(n);
      e = e.getAttribute(n);
      if (e === null) {
        switch (typeof s) {
          case "function":
          case "symbol":
            return;
        }
        if (!s) {
          return;
        }
      } else {
        switch (typeof s) {
          case "function":
          case "symbol":
            break;
          default:
            if (s) {
              return;
            }
        }
      }
      Er(t, e, s, d);
    }
    function pv(e, t, n, s, u, d) {
      u.delete(n);
      e = e.getAttribute(n);
      if (e === null) {
        switch (typeof s) {
          case "undefined":
          case "function":
          case "symbol":
            return;
        }
      } else if (s != null) {
        switch (typeof s) {
          case "function":
          case "symbol":
            break;
          default:
            gt(s, n);
            if (e === "" + s) {
              return;
            }
        }
      }
      Er(t, e, s, d);
    }
    function u2(e, t, n, s, u, d) {
      u.delete(n);
      e = e.getAttribute(n);
      if (e === null) {
        switch (typeof s) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return;
          default:
            if (isNaN(s)) {
              return;
            }
        }
      } else if (s != null) {
        switch (typeof s) {
          case "function":
          case "symbol":
          case "boolean":
            break;
          default:
            if (!isNaN(s) && (gt(s, t), e === "" + s)) {
              return;
            }
        }
      }
      Er(t, e, s, d);
    }
    function gv(e, t, n, s, u, d) {
      u.delete(n);
      e = e.getAttribute(n);
      if (e === null) {
        switch (typeof s) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return;
        }
      } else if (s != null) {
        switch (typeof s) {
          case "function":
          case "symbol":
          case "boolean":
            break;
          default:
            gt(s, t);
            n = pa("" + s);
            if (e === n) {
              return;
            }
        }
      }
      Er(t, e, s, d);
    }
    function c2(e, t, n, s) {
      var u = {};
      var d = /* @__PURE__ */ new Set();
      for (var w = e.attributes, N = 0; N < w.length; N++) {
        switch (w[N].name.toLowerCase()) {
          case "value":
            break;
          case "checked":
            break;
          case "selected":
            break;
          case "vt-name":
          case "vt-update":
          case "vt-enter":
          case "vt-exit":
          case "vt-share":
          case "vt-parent-enter":
          case "vt-parent-exit":
            break;
          default:
            d.add(w[N].name);
        }
      }
      if (Vl(t)) {
        for (var L in n) {
          if (n.hasOwnProperty(L)) {
            var V = n[L];
            if (V != null) {
              if (dd.hasOwnProperty(L)) {
                if (typeof V != "function") {
                  nl(L, V);
                }
              } else if (n.suppressHydrationWarning !== true) {
                switch (L) {
                  case "children":
                    if (typeof V == "string" || typeof V == "number") {
                      Er("children", e.textContent, V, u);
                    }
                    continue;
                  case "suppressContentEditableWarning":
                  case "suppressHydrationWarning":
                  case "defaultValue":
                  case "defaultChecked":
                  case "innerHTML":
                  case "ref":
                    continue;
                  case "dangerouslySetInnerHTML":
                    w = e.innerHTML;
                    V = V ? V.__html : void 0;
                    if (V != null) {
                      V = r22(e, V);
                      Er(L, w, V, u);
                    }
                    continue;
                  case "style":
                    d.delete(L);
                    o2(e, V, u);
                    continue;
                  case "offsetParent":
                  case "offsetTop":
                  case "offsetLeft":
                  case "offsetWidth":
                  case "offsetHeight":
                  case "isContentEditable":
                  case "outerText":
                  case "outerHTML":
                    d.delete(L.toLowerCase());
                    console.error("Assignment to read-only property will result in a no-op: `%s`", L);
                    continue;
                  case "className":
                    d.delete("class");
                    w = fa(e, "class", V);
                    Er("className", w, V, u);
                    continue;
                  default:
                    if (s.context === uu && t !== "svg" && t !== "math") {
                      d.delete(L.toLowerCase());
                    } else {
                      d.delete(L);
                    }
                    w = fa(e, L, V);
                    Er(L, w, V, u);
                }
              }
            }
          }
        }
      } else {
        for (V in n) {
          if (n.hasOwnProperty(V) && (L = n[V], L != null)) {
            if (dd.hasOwnProperty(V)) {
              if (typeof L != "function") {
                nl(V, L);
              }
            } else if (n.suppressHydrationWarning !== true) {
              switch (V) {
                case "children":
                  if (typeof L == "string" || typeof L == "number") {
                    Er("children", e.textContent, L, u);
                  }
                  continue;
                case "suppressContentEditableWarning":
                case "suppressHydrationWarning":
                case "value":
                case "checked":
                case "selected":
                case "defaultValue":
                case "defaultChecked":
                case "innerHTML":
                case "ref":
                  continue;
                case "dangerouslySetInnerHTML":
                  w = e.innerHTML;
                  L = L ? L.__html : void 0;
                  if (L != null) {
                    L = r22(e, L);
                    if (w !== L) {
                      u[V] = {
                        __html: w
                      };
                    }
                  }
                  continue;
                case "className":
                  js(e, V, "class", L, d, u);
                  continue;
                case "tabIndex":
                  js(e, V, "tabindex", L, d, u);
                  continue;
                case "style":
                  d.delete(V);
                  o2(e, L, u);
                  continue;
                case "multiple":
                  d.delete(V);
                  Er(V, e.multiple, L, u);
                  continue;
                case "muted":
                  d.delete(V);
                  Er(V, e.muted, L, u);
                  continue;
                case "autoFocus":
                  d.delete("autofocus");
                  Er(V, e.autofocus, L, u);
                  continue;
                case "data":
                  if (t !== "object") {
                    d.delete(V);
                    w = e.getAttribute("data");
                    Er(V, w, L, u);
                    continue;
                  }
                case "src":
                case "href":
                  if (L === "" && (t !== "a" || V !== "href") && (t !== "object" || V !== "data")) {
                    console.error(V === "src" ? 'An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.' : 'An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.', V, V);
                    continue;
                  }
                  gv(e, V, V, L, d, u);
                  continue;
                case "action":
                case "formAction":
                  w = e.getAttribute(V);
                  if (typeof L == "function") {
                    d.delete(V.toLowerCase());
                    if (V === "formAction") {
                      d.delete("name");
                      d.delete("formenctype");
                      d.delete("formmethod");
                      d.delete("formtarget");
                    } else {
                      d.delete("enctype");
                      d.delete("method");
                      d.delete("target");
                    }
                    continue;
                  } else if (w === uR) {
                    d.delete(V.toLowerCase());
                    Er(V, "function", L, u);
                    continue;
                  }
                  gv(e, V, V.toLowerCase(), L, d, u);
                  continue;
                case "xlinkHref":
                  gv(e, V, "xlink:href", L, d, u);
                  continue;
                case "contentEditable":
                  pv(e, V, "contenteditable", L, d, u);
                  continue;
                case "spellCheck":
                  pv(e, V, "spellcheck", L, d, u);
                  continue;
                case "draggable":
                case "autoReverse":
                case "externalResourcesRequired":
                case "focusable":
                case "preserveAlpha":
                  pv(e, V, V, L, d, u);
                  continue;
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
                  l2(e, V, V.toLowerCase(), L, d, u);
                  continue;
                case "capture":
                case "download":
                  e: {
                    N = e;
                    var ae = w = V;
                    var fe = u;
                    d.delete(ae);
                    N = N.getAttribute(ae);
                    if (N === null) {
                      switch (typeof L) {
                        case "undefined":
                        case "function":
                        case "symbol":
                          break e;
                        default:
                          if (L === false) {
                            break e;
                          }
                      }
                    } else if (L != null) {
                      switch (typeof L) {
                        case "function":
                        case "symbol":
                          break;
                        case "boolean":
                          if (L === true && N === "") {
                            break e;
                          }
                          break;
                        default:
                          gt(L, w);
                          if (N === "" + L) {
                            break e;
                          }
                      }
                    }
                    Er(w, N, L, fe);
                  }
                  continue;
                case "cols":
                case "rows":
                case "size":
                case "span":
                  e: {
                    N = e;
                    ae = w = V;
                    fe = u;
                    d.delete(ae);
                    N = N.getAttribute(ae);
                    if (N === null) {
                      switch (typeof L) {
                        case "undefined":
                        case "function":
                        case "symbol":
                        case "boolean":
                          break e;
                        default:
                          if (isNaN(L) || L < 1) {
                            break e;
                          }
                      }
                    } else if (L != null) {
                      switch (typeof L) {
                        case "function":
                        case "symbol":
                        case "boolean":
                          break;
                        default:
                          if (!isNaN(L) && !(L < 1) && (gt(L, w), N === "" + L)) {
                            break e;
                          }
                      }
                    }
                    Er(w, N, L, fe);
                  }
                  continue;
                case "rowSpan":
                  u2(e, V, "rowspan", L, d, u);
                  continue;
                case "start":
                  u2(e, V, V, L, d, u);
                  continue;
                case "xHeight":
                  js(e, V, "x-height", L, d, u);
                  continue;
                case "xlinkActuate":
                  js(e, V, "xlink:actuate", L, d, u);
                  continue;
                case "xlinkArcrole":
                  js(e, V, "xlink:arcrole", L, d, u);
                  continue;
                case "xlinkRole":
                  js(e, V, "xlink:role", L, d, u);
                  continue;
                case "xlinkShow":
                  js(e, V, "xlink:show", L, d, u);
                  continue;
                case "xlinkTitle":
                  js(e, V, "xlink:title", L, d, u);
                  continue;
                case "xlinkType":
                  js(e, V, "xlink:type", L, d, u);
                  continue;
                case "xmlBase":
                  js(e, V, "xml:base", L, d, u);
                  continue;
                case "xmlLang":
                  js(e, V, "xml:lang", L, d, u);
                  continue;
                case "xmlSpace":
                  js(e, V, "xml:space", L, d, u);
                  continue;
                case "inert":
                  if (L === "" && !s1[V]) {
                    s1[V] = true;
                    console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", V);
                  }
                  l2(e, V, V, L, d, u);
                  continue;
                default:
                  if (!(V.length > 2) || V[0] !== "o" && V[0] !== "O" || V[1] !== "n" && V[1] !== "N") {
                    N = eh(V);
                    w = false;
                    if (s.context === uu && t !== "svg" && t !== "math") {
                      d.delete(N.toLowerCase());
                    } else {
                      ae = V.toLowerCase();
                      ae = fb.hasOwnProperty(ae) && fb[ae] || null;
                      if (ae !== null && ae !== V) {
                        w = true;
                        d.delete(ae);
                      }
                      d.delete(N);
                    }
                    ae = e;
                    fe = N;
                    N = L;
                    e: if (ha(fe)) {
                      if (ae.hasAttribute(fe)) {
                        ae = fe.toLowerCase() === "nonce" ? ae.nonce : ae.getAttribute(fe);
                        gt(N, fe);
                        N = ae === "" + N ? N : ae;
                      } else {
                        switch (typeof N) {
                          case "function":
                          case "symbol":
                            break e;
                          case "boolean":
                            ae = fe.toLowerCase().slice(0, 5);
                            if (ae !== "data-" && ae !== "aria-") {
                              break e;
                            }
                        }
                        N = N === void 0 ? void 0 : null;
                      }
                    } else {
                      N = void 0;
                    }
                    if (!w) {
                      Er(V, N, L, u);
                    }
                  }
              }
            }
          }
        }
      }
      if (d.size > 0 && n.suppressHydrationWarning !== true) {
        Nz(e, d, u);
      }
      if (Object.keys(u).length === 0) {
        return null;
      } else {
        return u;
      }
    }
    function Sz(e, t) {
      switch (e.length) {
        case 0:
          return "";
        case 1:
          return e[0];
        case 2:
          return e[0] + " " + t + " " + e[1];
        default:
          return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
      }
    }
    function d2(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return true;
        default:
          return false;
      }
    }
    function Ez() {
      if (typeof performance.getEntriesByType == "function") {
        var e = 0;
        var t = 0;
        for (var n = performance.getEntriesByType("resource"), s = 0; s < n.length; s++) {
          var u = n[s];
          var d = u.transferSize;
          var w = u.initiatorType;
          var N = u.duration;
          if (d && N && d2(w)) {
            w = 0;
            N = u.responseEnd;
            s += 1;
            for (; s < n.length; s++) {
              var L = n[s];
              var V = L.startTime;
              if (V > N) {
                break;
              }
              var ae = L.transferSize;
              var fe = L.initiatorType;
              if (ae && d2(fe)) {
                L = L.responseEnd;
                w += ae * (L < N ? 1 : (N - V) / (L - V));
              }
            }
            --s;
            t += (d + w) * 8 / (u.duration / 1e3);
            e++;
            if (e > 10) {
              break;
            }
          }
        }
        if (e > 0) {
          return t / e / 1e6;
        }
      }
      if (navigator.connection && (e = navigator.connection.downlink, typeof e == "number")) {
        return e;
      } else {
        return 5;
      }
    }
    function Hm(e) {
      if (e.nodeType === 9) {
        return e;
      } else {
        return e.ownerDocument;
      }
    }
    function h2(e) {
      switch (e) {
        case Zh:
          return Af;
        case hb:
          return l1;
        default:
          return uu;
      }
    }
    function f2(e, t) {
      if (e === uu) {
        switch (t) {
          case "svg":
            return Af;
          case "math":
            return l1;
          default:
            return uu;
        }
      }
      if (e === Af && t === "foreignObject") {
        return uu;
      } else {
        return e;
      }
    }
    function m2(e, t, n, s) {
      n = Hm(n).createElement(e);
      n[Wr] = s;
      n[xa] = t;
      Ur(n, e, t);
      vn(n);
      return n;
    }
    function Dz(e) {
      e = e.type;
      if (typeof e != "string" || e === "" || (e = e.toLowerCase(), e === "module" || e === "importmap" || e === "speculationrules")) {
        return false;
      }
      switch (e) {
        case "application/ecmascript":
        case "application/javascript":
        case "application/x-ecmascript":
        case "application/x-javascript":
        case "text/ecmascript":
        case "text/javascript":
        case "text/javascript1.0":
        case "text/javascript1.1":
        case "text/javascript1.2":
        case "text/javascript1.3":
        case "text/javascript1.4":
        case "text/javascript1.5":
        case "text/jscript":
        case "text/livescript":
        case "text/x-ecmascript":
        case "text/x-javascript":
          return false;
      }
      return true;
    }
    function bv(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    function Az() {
      var e = window.event;
      if (e && e.type === "popstate") {
        if (e === cy) {
          return false;
        } else {
          cy = e;
          return true;
        }
      } else {
        cy = null;
        return false;
      }
    }
    function Gm() {
      var e = window.event;
      if (e && e !== Gp) {
        return e.type;
      } else {
        return null;
      }
    }
    function Um() {
      var e = window.event;
      if (e && e !== Gp) {
        return e.timeStamp;
      } else {
        return -1.1;
      }
    }
    function Tz(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function zz(e, t, n) {
      switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          if (n.autoFocus) {
            e.focus();
          }
          break;
        case "img":
          if (n.src) {
            e.src = n.src;
          } else if (n.srcSet) {
            e.srcset = n.srcSet;
          }
      }
    }
    function Rz() {
    }
    function Lz(e, t, n, s) {
      kz(e, t, n, s);
      e[xa] = s;
    }
    function p2(e) {
      Ra(e, "");
    }
    function Cz(e, t, n) {
      e.nodeValue = n;
    }
    function g2(e) {
      if (!e.__reactWarnedAboutChildrenConflict) {
        var t = e[xa] || null;
        if (t !== null) {
          var n = oi(e);
          if (n !== null) {
            if (typeof t.children == "string" || typeof t.children == "number") {
              e.__reactWarnedAboutChildrenConflict = true;
              Ge(n, function() {
                console.error('Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "children" text content using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.');
              });
            } else if (t.dangerouslySetInnerHTML != null) {
              e.__reactWarnedAboutChildrenConflict = true;
              Ge(n, function() {
                console.error('Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "dangerouslySetInnerHTML" using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.');
              });
            }
          }
        }
      }
    }
    function $u(e) {
      return e === "head";
    }
    function _z(e, t) {
      e.removeChild(t);
    }
    function Vz(e, t) {
      (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
    }
    function b2(e, t) {
      var n = t;
      var s = 0;
      do {
        var u = n.nextSibling;
        e.removeChild(n);
        if (u && u.nodeType === 8) {
          n = u.data;
          if (n === Hp || n === o1) {
            if (s === 0) {
              e.removeChild(u);
              Ih(t);
              return;
            }
            s--;
          } else if (n === Ip || n === vc || n === Cd || n === Df || n === Ld) {
            s++;
          } else if (n === dR) {
            Sv(e.ownerDocument.documentElement);
          } else if (n === fR) {
            n = e.ownerDocument.head;
            Sv(n);
            for (var d = n.firstChild; d; ) {
              var w = d.nextSibling;
              var N = d.nodeName;
              if (!d[Jm] && N !== "SCRIPT" && N !== "STYLE" && (N !== "LINK" || d.rel.toLowerCase() !== "stylesheet")) {
                n.removeChild(d);
              }
              d = w;
            }
          } else if (n === hR) {
            Sv(e.ownerDocument.body);
          }
        }
        n = u;
      } while (n);
      Ih(t);
    }
    function v2(e, t) {
      var n = e;
      e = 0;
      do {
        var s = n.nextSibling;
        if (n.nodeType === 1) {
          if (t) {
            n._stashedDisplay = n.style.display;
            n.style.display = "none";
          } else {
            n.style.display = n._stashedDisplay || "";
            if (n.getAttribute("style") === "") {
              n.removeAttribute("style");
            }
          }
        } else if (n.nodeType === 3) {
          if (t) {
            n._stashedText = n.nodeValue;
            n.nodeValue = "";
          } else {
            n.nodeValue = n._stashedText || "";
          }
        }
        if (s && s.nodeType === 8) {
          n = s.data;
          if (n === Hp) {
            if (e === 0) {
              break;
            }
            e--;
          } else if (n === Ip || n === vc || n === Cd || n === Df) {
            e++;
          }
        }
        n = s;
      } while (n);
    }
    function jz(e) {
      v2(e, true);
    }
    function Mz(e) {
      e = e.style;
      if (typeof e.setProperty == "function") {
        e.setProperty("display", "none", "important");
      } else {
        e.display = "none";
      }
    }
    function Bz(e) {
      e.nodeValue = "";
    }
    function Pz(e) {
      v2(e, false);
    }
    function Oz(e, t) {
      t = t[wE];
      t = t != null && t.hasOwnProperty("display") ? t.display : null;
      e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
    }
    function Fz(e, t) {
      e.nodeValue = t;
    }
    function Iz(e) {
      for (var t = e.firstChild; t != null; ) {
        if (t.nodeType === 1 && getComputedStyle(t).display === "block") {
          var n = oi(t) || oi(e);
          Ge(n, function(s, u) {
            console.error(`You're about to start a <ViewTransition> around a display: inline element <%s>, which itself has a display: block element <%s> inside it. This might trigger a bug in Safari which causes the View Transition to be skipped with a duplicate name error.
https://bugs.webkit.org/show_bug.cgi?id=290923`, s.toLocaleLowerCase(), u.toLocaleLowerCase());
          }, e.tagName, t.tagName);
          break;
        }
        if (t.firstChild != null) {
          t = t.firstChild;
        } else {
          if (t === e) {
            break;
          }
          while (t.nextSibling == null && t.parentNode != null && t.parentNode !== e) {
            t = t.parentNode;
          }
          t = t.nextSibling;
        }
      }
    }
    function y2(e, t, n) {
      t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t;
      e.style.viewTransitionName = t;
      if (n != null) {
        e.style.viewTransitionClass = n;
      }
      n = getComputedStyle(e);
      if (n.display === "inline") {
        t = e.getClientRects();
        if (t.length === 1) {
          var s = 1;
        } else {
          for (var u = s = 0; u < t.length; u++) {
            var d = t[u];
            if (d.width > 0 && d.height > 0) {
              s++;
            }
          }
        }
        if (s === 1) {
          e = e.style;
          e.display = t.length === 1 ? "inline-block" : "block";
          e.marginTop = "-" + n.paddingTop;
          e.marginBottom = "-" + n.paddingBottom;
        } else {
          Iz(e);
        }
      }
    }
    function x2(e, t) {
      e = e.style;
      t = t[wE];
      var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
      e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim();
      n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null;
      e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim();
      if (e.display === "inline-block") {
        if (t == null) {
          e.display = e.margin = "";
        } else {
          n = t.display;
          e.display = n == null || typeof n == "boolean" ? "" : n;
          n = t.margin;
          if (n != null) {
            e.margin = n;
          } else {
            n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"];
            e.marginTop = n == null || typeof n == "boolean" ? "" : n;
            t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"];
            e.marginBottom = t == null || typeof t == "boolean" ? "" : t;
          }
        }
      }
    }
    function Hz(e, t, n) {
      n = n.ownerDocument.defaultView;
      return {
        rect: e,
        abs: t.position === "absolute" || t.position === "fixed",
        clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
        view: e.bottom >= 0 && e.right >= 0 && e.top <= n.innerHeight && e.left <= n.innerWidth
      };
    }
    function vv(e) {
      var t = e.getBoundingClientRect();
      var n = getComputedStyle(e);
      return Hz(t, n, e);
    }
    function Gz(e, t) {
      if (typeof e == "object" && e !== null) {
        switch (e.name) {
          case "TimeoutError":
            return Error("A ViewTransition timed out because a Navigation stalled. This can happen if a Navigation is blocked on React itself. Such as if it's resolved inside useEffect. This can be solved by moving the resolution to useLayoutEffect.", {
              cause: e
            });
          case "AbortError":
            if (t) {
              return null;
            } else {
              return Error("A ViewTransition was aborted early. This might be because you have other View Transition libraries on the page and only one can run at a time. To avoid this, use only React's built-in <ViewTransition> to coordinate.", {
                cause: e
              });
            }
          case "InvalidStateError":
            if (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") {
              return null;
            }
        }
      }
      return e;
    }
    function Uz(e) {
      return e.documentElement.clientHeight;
    }
    function Wz(e) {
      this.addEventListener("load", e);
      this.addEventListener("error", e);
    }
    function qz(e, t, n, s, u, d, w, N, L, V, ae) {
      var fe = t.nodeType === 9 ? t : t.ownerDocument;
      try {
        var he2 = fe.startViewTransition({
          update: function() {
            var Ke = fe.defaultView;
            var lt = Ke.navigation && Ke.navigation.transition;
            var kt = fe.fonts.status;
            s();
            var tn = [];
            if (kt === "loaded") {
              Uz(fe);
              if (fe.fonts.status === "loading") {
                tn.push(fe.fonts.ready);
              }
            }
            kt = tn.length;
            if (e !== null) {
              for (var ue = e.suspenseyImages, de = 0, me = 0; me < ue.length; me++) {
                var Ve = ue[me];
                if (!Ve.complete) {
                  var Qe = Ve.getBoundingClientRect();
                  if (Qe.bottom > 0 && Qe.right > 0 && Qe.top < Ke.innerHeight && Qe.left < Ke.innerWidth) {
                    de += I2(Ve);
                    if (de > c1) {
                      tn.length = kt;
                      break;
                    }
                    Ve = new Promise(Wz.bind(Ve));
                    tn.push(Ve);
                  }
                }
              }
            }
            if (tn.length > 0) {
              V(kt > 0 ? tn.length > kt ? "Waiting on Fonts and Images" : "Waiting on Fonts" : "Waiting on Images");
              Ke = Promise.race([Promise.all(tn), new Promise(function(jt) {
                return setTimeout(jt, gR);
              })]).then(u, u);
              return (lt ? Promise.allSettled([lt.finished, Ke]) : Ke).then(d, d);
            }
            u();
            if (lt) {
              return lt.finished.then(d, d);
            }
            d();
          },
          types: n
        });
        fe.__reactViewTransition = he2;
        var Ae = [];
        he2.ready.then(function() {
          for (var Ke = fe.documentElement.getAnimations({
            subtree: true
          }), lt = 0; lt < Ke.length; lt++) {
            var kt = Ke[lt];
            var tn = kt.effect;
            var ue = tn.pseudoElement;
            if (ue != null && ue.startsWith("::view-transition")) {
              Ae.push(kt);
              kt = tn.getKeyframes();
              var de = ue = void 0;
              var me = true;
              for (var Ve = 0; Ve < kt.length; Ve++) {
                var Qe = kt[Ve];
                var jt = Qe.width;
                if (ue === void 0) {
                  ue = jt;
                } else if (ue !== jt) {
                  me = false;
                  break;
                }
                jt = Qe.height;
                if (de === void 0) {
                  de = jt;
                } else if (de !== jt) {
                  me = false;
                  break;
                }
                delete Qe.width;
                delete Qe.height;
                if (Qe.transform === "none") {
                  delete Qe.transform;
                }
              }
              if (me && ue !== void 0 && de !== void 0 && (tn.setKeyframes(kt), me = getComputedStyle(tn.target, tn.pseudoElement), me.width !== ue || me.height !== de)) {
                me = kt[0];
                me.width = ue;
                me.height = de;
                me = kt[kt.length - 1];
                me.width = ue;
                me.height = de;
                tn.setKeyframes(kt);
              }
            }
          }
          w();
        }, function(Ke) {
          if (fe.__reactViewTransition === he2) {
            fe.__reactViewTransition = null;
          }
          try {
            Ke = Gz(Ke, false);
            if (Ke !== null) {
              L(Ke);
            }
          } finally {
            s();
            u();
            w();
            ae();
          }
        });
        he2.finished.finally(function() {
          for (var Ke = 0; Ke < Ae.length; Ke++) {
            Ae[Ke].cancel();
          }
          if (fe.__reactViewTransition === he2) {
            fe.__reactViewTransition = null;
          }
          ae();
          N();
        });
        return he2;
      } catch {
        s();
        u();
        ae();
        w();
        return null;
      }
    }
    function cd(e, t) {
      this._scope = document.documentElement;
      this._selector = "::view-transition-" + e + "(" + t + ")";
    }
    function w2(e) {
      return {
        name: e,
        group: new cd("group", e),
        imagePair: new cd("image-pair", e),
        old: new cd("old", e),
        new: new cd("new", e)
      };
    }
    function os(e) {
      this._fragmentFiber = e;
      this._observers = this._eventListeners = null;
    }
    function Kz(e, t, n, s) {
      Y2(e).addEventListener(t, n, s);
      return false;
    }
    function Zz(e, t, n, s) {
      Y2(e).removeEventListener(t, n, s);
      return false;
    }
    function Ph(e) {
      if (e != null && typeof e != "boolean" && (e.once === true || e.signal instanceof AbortSignal)) {
        return {
          capture: e.capture,
          passive: e.passive
        };
      } else {
        return e;
      }
    }
    function N2(e) {
      if (e == null) {
        return "c=0";
      } else if (typeof e == "boolean") {
        return "c=" + (e ? "1" : "0");
      } else {
        return "c=" + (e.capture ? "1" : "0");
      }
    }
    function k2(e, t, n, s) {
      if (e.length === 0) {
        return -1;
      }
      s = N2(s);
      for (var u = 0; u < e.length; u++) {
        var d = e[u];
        if (d.type === t && d.listener === n && N2(d.optionsOrUseCapture) === s) {
          return u;
        }
      }
      return -1;
    }
    function S2(e, t) {
      if (e.tag === 6) {
        return false;
      } else {
        e = Y2(e);
        return u6(e, t);
      }
    }
    function yv(e, t) {
      t.push(e);
      return false;
    }
    function Yz(e, t) {
      if (e.tag === 6) {
        return false;
      } else {
        e = Y2(e);
        if (e === t || e.contains(t)) {
          t.blur();
          return true;
        } else {
          return false;
        }
      }
    }
    function $z(e, t) {
      if (e.tag !== 6) {
        e = Y2(e);
        t.observe(e);
      }
      return false;
    }
    function Xz(e, t) {
      if (e.tag !== 6) {
        e = Y2(e);
        t.unobserve(e);
      }
      return false;
    }
    function Jz(e, t, n) {
      To.push({
        fragmentInstance: e,
        observer: t,
        instance: n
      });
      if (!hy) {
        hy = true;
        c6(function() {
          hy = false;
          var s = To;
          To = [];
          for (var u = 0; u < s.length; u++) {
            var d = s[u];
            d.observer.unobserve(d.instance);
          }
        });
      }
    }
    function Qz(e, t) {
      if (e.tag === 6) {
        e = e.stateNode;
        var n = e.ownerDocument.createRange();
        n.selectNodeContents(e);
        t.push.apply(t, n.getClientRects());
      } else {
        e = Y2(e);
        t.push.apply(t, e.getClientRects());
      }
      return false;
    }
    function e6(e, t, n, s, u) {
      var d = zi(u);
      if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if (n = !!d) {
          e: {
            while (d !== null) {
              if (d.tag === 7 && (d === t || d.alternate === t)) {
                n = true;
                break e;
              }
              d = d.return;
            }
            n = false;
          }
        }
        return n;
      }
      if (e & Node.DOCUMENT_POSITION_CONTAINS) {
        if (d === null) {
          d = u.ownerDocument;
          return u === d || u === d.documentElement || u === d.body;
        }
        e: {
          d = t;
          t = H(t);
          while (d !== null) {
            if ((d.tag === 5 || d.tag === 3 || d.tag === 27) && (d === t || d.alternate === t)) {
              d = true;
              break e;
            }
            d = d.return;
          }
          d = false;
        }
        return d;
      }
      if (e & Node.DOCUMENT_POSITION_PRECEDING) {
        if ((t = !!d) && !(t = d === n)) {
          t = Ee(n, d, ce);
          if (t === null) {
            t = false;
          } else {
            ne(t, true, ee, d, n);
            d = Hh;
            Hh = null;
            t = d !== null;
          }
        }
        return t;
      } else if (e & Node.DOCUMENT_POSITION_FOLLOWING) {
        if ((t = !!d) && !(t = d === s)) {
          t = Ee(s, d, ce);
          if (t === null) {
            t = false;
          } else {
            ne(t, true, ye, d, s);
            d = Hh;
            jv = Hh = null;
            t = d !== null;
          }
        }
        return t;
      } else {
        return false;
      }
    }
    function E2(e, t) {
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e);
      e = n.getBoundingClientRect();
      window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
    }
    function t6(e, t) {
      e = Y2(e);
      D2(e, t);
      return false;
    }
    function D2(e, t) {
      if (e.reactFragments == null) {
        e.reactFragments = /* @__PURE__ */ new Set();
      }
      e.reactFragments.add(t);
    }
    function A2(e, t) {
      var n = t._eventListeners;
      if (n !== null) {
        for (var s = 0; s < n.length; s++) {
          var u = n[s];
          e.addEventListener(u.type, u.attachedListener, Ph(u.optionsOrUseCapture));
        }
      }
      if (e.nodeType !== 3) {
        n = t._observers;
        if (n !== null) {
          n.forEach(function(d) {
            var w = 0;
            for (var N = 0; N < To.length; N++) {
              var L = To[N];
              if (L.fragmentInstance !== t || L.observer !== d || L.instance !== e) {
                To[w++] = L;
              }
            }
            To.length = w;
            d.observe(e);
          });
        }
        D2(e, t);
      }
    }
    function n6(e, t) {
      var n = t._eventListeners;
      if (n !== null) {
        for (var s = 0; s < n.length; s++) {
          var u = n[s];
          e.removeEventListener(u.type, u.attachedListener, Ph(u.optionsOrUseCapture));
        }
      }
      if (e.nodeType !== 3) {
        n = t._observers;
        if (n !== null) {
          n.forEach(function(d) {
            if (typeof d.rootMargin == "string") {
              Jz(t, d, e);
            } else {
              d.unobserve(e);
            }
          });
        }
        if (e.reactFragments != null) {
          e.reactFragments.delete(t);
        }
      }
    }
    function xv(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var n = t;
        t = t.nextSibling;
        switch (n.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            xv(n);
            ji(n);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (n.rel.toLowerCase() === "stylesheet") {
              continue;
            }
        }
        e.removeChild(n);
      }
    }
    function i6(e, t, n, s) {
      while (e.nodeType === 1) {
        var u = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!s && (e.nodeName !== "INPUT" || e.type !== "hidden")) {
            break;
          }
        } else if (s) {
          if (!e[Jm]) {
            switch (t) {
              case "meta":
                if (!e.hasAttribute("itemprop")) {
                  break;
                }
                return e;
              case "link":
                d = e.getAttribute("rel");
                if (d === "stylesheet" && e.hasAttribute("data-precedence")) {
                  break;
                }
                if (d !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title)) {
                  break;
                }
                return e;
              case "style":
                if (e.hasAttribute("data-precedence")) {
                  break;
                }
                return e;
              case "script":
                d = e.getAttribute("src");
                if ((d !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && d && e.hasAttribute("async") && !e.hasAttribute("itemprop")) {
                  break;
                }
                return e;
              default:
                return e;
            }
          }
        } else if (t === "input" && e.type === "hidden") {
          gt(u.name, "name");
          var d = u.name == null ? null : "" + u.name;
          if (u.type === "hidden" && e.getAttribute("name") === d) {
            return e;
          }
        } else {
          return e;
        }
        e = ls(e.nextSibling);
        if (e === null) {
          break;
        }
      }
      return null;
    }
    function r6(e, t, n) {
      if (t === "") {
        return null;
      }
      while (e.nodeType !== 3) {
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = ls(e.nextSibling), e === null)) {
          return null;
        }
      }
      return e;
    }
    function T2(e, t) {
      while (e.nodeType !== 8) {
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ls(e.nextSibling), e === null)) {
          return null;
        }
      }
      return e;
    }
    function wv(e) {
      return e.data === vc || e.data === Cd;
    }
    function Nv(e) {
      return e.data === Df || e.data === vc && e.ownerDocument.readyState !== xE;
    }
    function a6(e, t) {
      var n = e.ownerDocument;
      if (e.data === Cd) {
        e._reactRetry = t;
      } else if (e.data !== vc || n.readyState !== xE) {
        t();
      } else {
        let s = function() {
          t();
          n.removeEventListener("DOMContentLoaded", s);
        };
        n.addEventListener("DOMContentLoaded", s);
        e._reactRetry = s;
      }
    }
    function ls(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) {
          break;
        }
        if (t === 8) {
          t = e.data;
          if (t === Ip || t === Df || t === vc || t === Cd || t === Ld || t === oy || t === yE) {
            break;
          }
          if (t === Hp || t === o1) {
            return null;
          }
        }
      }
      return e;
    }
    function z2(e) {
      if (e.nodeType === 1) {
        var t = e.nodeName.toLowerCase();
        var n = {};
        for (var s = e.attributes, u = 0; u < s.length; u++) {
          var d = s[u];
          n[s2(d.name)] = d.name.toLowerCase() === "style" ? mv(e) : d.value;
        }
        return {
          type: t,
          props: n
        };
      }
      if (e.nodeType === 8) {
        if (e.data === Ld) {
          return {
            type: "Activity",
            props: {}
          };
        } else {
          return {
            type: "Suspense",
            props: {}
          };
        }
      } else {
        return e.nodeValue;
      }
    }
    function R2(e, t, n) {
      if (n === null || n[cR] !== true) {
        if (e.nodeValue === t) {
          e = null;
        } else {
          t = Yu(t);
          e = Yu(e.nodeValue) === t ? null : e.nodeValue;
        }
        return e;
      } else {
        return null;
      }
    }
    function kv(e) {
      e = e.nextSibling;
      var t = 0;
      for (; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === Hp || n === o1) {
            if (t === 0) {
              return ls(e.nextSibling);
            }
            t--;
          } else if (n === Ip || n === Df || n === vc || n === Cd || n === Ld) {
            t++;
          }
        }
        e = e.nextSibling;
      }
      return null;
    }
    function L2(e) {
      e = e.previousSibling;
      var t = 0;
      for (; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === Ip || n === Df || n === vc || n === Cd || n === Ld) {
            if (t === 0) {
              return e;
            }
            t--;
          } else if (n === Hp || n === o1) {
            t++;
          }
        }
        e = e.previousSibling;
      }
      return null;
    }
    function s6(e) {
      Ih(e);
    }
    function o6(e) {
      Ih(e);
    }
    function l6(e) {
      Ih(e);
    }
    function u6(e, t) {
      function n() {
        s = true;
      }
      if (e.ownerDocument.activeElement === e) {
        return true;
      }
      var s = false;
      try {
        e.ownerDocument.addEventListener("focus", n, true);
        (e.focus || HTMLElement.prototype.focus).call(e, t);
      } finally {
        e.ownerDocument.removeEventListener("focus", n, true);
      }
      return s;
    }
    function c6(e) {
      EE(function() {
        EE(function(t) {
          return e(t);
        });
      });
    }
    function C2(e, t, n, s, u) {
      if (u) {
        xs(e, s.ancestorInfo);
      }
      t = Hm(n);
      switch (e) {
        case "html":
          e = t.documentElement;
          if (!e) {
            throw Error("React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.");
          }
          return e;
        case "head":
          e = t.head;
          if (!e) {
            throw Error("React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.");
          }
          return e;
        case "body":
          e = t.body;
          if (!e) {
            throw Error("React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.");
          }
          return e;
        default:
          throw Error("resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.");
      }
    }
    function d6(e, t, n, s) {
      if (!n[Qu] && oi(n)) {
        var u = n.tagName.toLowerCase();
        console.error("You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.", u, u, u);
      }
      switch (e) {
        case "html":
        case "head":
        case "body":
          break;
        default:
          console.error("acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.");
      }
      for (u = n.attributes; u.length; ) {
        n.removeAttributeNode(u[0]);
      }
      Ur(n, e, t);
      n[Wr] = s;
      n[xa] = t;
    }
    function _2(e, t, n) {
      for (var s in n) {
        var u = n[s];
        if (n.hasOwnProperty(s) && u != null) {
          Pn(e, t, s, null, lR, u);
        }
      }
      if (n.dangerouslySetInnerHTML != null) {
        e.textContent = "";
      }
      if (e.onclick === La) {
        e.onclick = null;
      }
      ji(e);
    }
    function Sv(e) {
      for (var t = e.attributes; t.length; ) {
        e.removeAttributeNode(t[0]);
      }
      ji(e);
    }
    function Wm(e) {
      if (typeof e.getRootNode == "function") {
        var t = e.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11) {
          return t;
        }
      }
      if (e.nodeType === 9) {
        return e;
      } else {
        return e.ownerDocument;
      }
    }
    function V2(e, t, n) {
      var s = Tf;
      if (s && typeof t == "string" && t) {
        var u = jr(t);
        u = 'link[rel="' + e + '"][href="' + u + '"]';
        if (typeof n == "string") {
          u += '[crossorigin="' + n + '"]';
        }
        if (!TE.has(u)) {
          TE.add(u);
          e = {
            rel: e,
            crossOrigin: n,
            href: t
          };
          if (s.querySelector(u) === null) {
            t = s.createElement("link");
            Ur(t, "link", e);
            vn(t);
            s.head.appendChild(t);
          }
        }
      }
    }
    function j2(e, t, n, s) {
      var u = (u = Ju.current) ? Wm(u) : null;
      if (!u) {
        throw Error('"resourceRoot" was expected to exist. This is a bug in React.');
      }
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          if (typeof n.precedence == "string" && typeof n.href == "string") {
            n = Oh(n.href);
            t = li(u).hoistableStyles;
            s = t.get(n);
            if (!s) {
              s = {
                type: "style",
                instance: null,
                count: 0,
                state: null
              };
              t.set(n, s);
            }
            return s;
          } else {
            return {
              type: "void",
              instance: null,
              count: 0,
              state: null
            };
          }
        case "link":
          if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
            e = Oh(n.href);
            var d = li(u).hoistableStyles;
            var w = d.get(e);
            if (!w) {
              u = u.ownerDocument || u;
              w = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: {
                  loading: Vd,
                  preload: null
                }
              };
              d.set(e, w);
              if (d = u.querySelector(qm(e))) {
                if (!d._p) {
                  w.instance = d;
                  w.state.loading = Up | Ws;
                }
              } else {
                d = qs.get(e);
                if (!d) {
                  d = {
                    rel: "preload",
                    as: "style",
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy
                  };
                  qs.set(e, d);
                }
                h6(u, e, d, w.state);
              }
            }
            if (t && s === null) {
              n = `

  - ${$g(t)}
  + ${$g(n)}`;
              throw Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
            }
            return w;
          }
          if (t && s !== null) {
            n = `

  - ${$g(t)}
  + ${$g(n)}`;
            throw Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
          }
          return null;
        case "script":
          t = n.async;
          n = n.src;
          if (typeof n == "string" && t && typeof t != "function" && typeof t != "symbol") {
            n = Fh(n);
            t = li(u).hoistableScripts;
            s = t.get(n);
            if (!s) {
              s = {
                type: "script",
                instance: null,
                count: 0,
                state: null
              };
              t.set(n, s);
            }
            return s;
          } else {
            return {
              type: "void",
              instance: null,
              count: 0,
              state: null
            };
          }
        default:
          throw Error('getResource encountered a type it did not expect: "' + e + '". this is a bug in React.');
      }
    }
    function $g(e) {
      var t = 0;
      var n = "<link";
      if (typeof e.rel == "string") {
        t++;
        n += ' rel="' + e.rel + '"';
      } else if (Ms.call(e, "rel")) {
        t++;
        n += ' rel="' + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + '"';
      }
      if (typeof e.href == "string") {
        t++;
        n += ' href="' + e.href + '"';
      } else if (Ms.call(e, "href")) {
        t++;
        n += ' href="' + (e.href === null ? "null" : "invalid type " + typeof e.href) + '"';
      }
      if (typeof e.precedence == "string") {
        t++;
        n += ' precedence="' + e.precedence + '"';
      } else if (Ms.call(e, "precedence")) {
        t++;
        n += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}";
      }
      if (Object.getOwnPropertyNames(e).length > t) {
        n += " ...";
      }
      return n + " />";
    }
    function Oh(e) {
      return 'href="' + jr(e) + '"';
    }
    function qm(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function M2(e) {
      return nn({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function h6(e, t, n, s) {
      if (t = e.querySelector('link[rel="preload"][as="style"][' + t + "]")) {
        if (t[cb] !== true) {
          s.loading = Up;
          return;
        }
      } else {
        t = e.createElement("link");
        t[cb] = true;
        t.onload = t.onerror = Bo.bind(null, t);
        Ur(t, "link", n);
        vn(t);
        e.head.appendChild(t);
      }
      s.preload = t;
      t.addEventListener("load", function() {
        return s.loading |= Up;
      });
      t.addEventListener("error", function() {
        return s.loading |= DE;
      });
    }
    function Fh(e) {
      return '[src="' + jr(e) + '"]';
    }
    function Km(e) {
      return "script[async]" + e;
    }
    function B2(e, t, n) {
      t.count++;
      if (t.instance === null) {
        switch (t.type) {
          case "style":
            var s = e.querySelector('style[data-href~="' + jr(n.href) + '"]');
            if (s) {
              t.instance = s;
              vn(s);
              return s;
            }
            var u = nn({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null
            });
            s = (e.ownerDocument || e).createElement("style");
            vn(s);
            Ur(s, "style", u);
            Xg(s, n.precedence, e);
            return t.instance = s;
          case "stylesheet":
            u = Oh(n.href);
            var d = e.querySelector(qm(u));
            if (d) {
              t.state.loading |= Ws;
              t.instance = d;
              vn(d);
              return d;
            }
            s = M2(n);
            if (u = qs.get(u)) {
              Ev(s, u);
            }
            d = (e.ownerDocument || e).createElement("link");
            vn(d);
            var w = d;
            w._p = new Promise(function(N, L) {
              w.onload = N;
              w.onerror = L;
            });
            Ur(d, "link", s);
            t.state.loading |= Ws;
            Xg(d, n.precedence, e);
            return t.instance = d;
          case "script":
            d = Fh(n.src);
            if (u = e.querySelector(Km(d))) {
              t.instance = u;
              vn(u);
              return u;
            } else {
              s = n;
              if (u = qs.get(d)) {
                s = nn({}, n);
                Dv(s, u);
              }
              e = e.ownerDocument || e;
              u = e.createElement("script");
              vn(u);
              Ur(u, "link", s);
              e.head.appendChild(u);
              return t.instance = u;
            }
          case "void":
            return null;
          default:
            throw Error('acquireResource encountered a resource type it did not expect: "' + t.type + '". this is a bug in React.');
        }
      } else if (t.type === "stylesheet" && (t.state.loading & Ws) === Vd) {
        s = t.instance;
        t.state.loading |= Ws;
        Xg(s, n.precedence, e);
      }
      return t.instance;
    }
    function Xg(e, t, n) {
      for (var s = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), u = s.length ? s[s.length - 1] : null, d = u, w = 0; w < s.length; w++) {
        var N = s[w];
        if (N.dataset.precedence === t) {
          d = N;
        } else if (d !== u) {
          break;
        }
      }
      if (d) {
        d.parentNode.insertBefore(e, d.nextSibling);
      } else {
        t = n.nodeType === 9 ? n.head : n;
        t.insertBefore(e, t.firstChild);
      }
    }
    function Ev(e, t) {
      if (e.crossOrigin == null) {
        e.crossOrigin = t.crossOrigin;
      }
      if (e.referrerPolicy == null) {
        e.referrerPolicy = t.referrerPolicy;
      }
      if (e.title == null) {
        e.title = t.title;
      }
    }
    function Dv(e, t) {
      if (e.crossOrigin == null) {
        e.crossOrigin = t.crossOrigin;
      }
      if (e.referrerPolicy == null) {
        e.referrerPolicy = t.referrerPolicy;
      }
      if (e.integrity == null) {
        e.integrity = t.integrity;
      }
    }
    function P2(e, t, n) {
      if (u1 === null) {
        var s = /* @__PURE__ */ new Map();
        var u = u1 = /* @__PURE__ */ new Map();
        u.set(n, s);
      } else {
        u = u1;
        s = u.get(n);
        if (!s) {
          s = /* @__PURE__ */ new Map();
          u.set(n, s);
        }
      }
      if (s.has(e)) {
        return s;
      }
      s.set(e, null);
      n = n.getElementsByTagName(e);
      u = 0;
      for (; u < n.length; u++) {
        var d = n[u];
        if (!d[Jm] && !d[Wr] && (e !== "link" || d.getAttribute("rel") !== "stylesheet") && d.namespaceURI !== Zh) {
          var w = d.getAttribute(t) || "";
          w = e + w;
          var N = s.get(w);
          if (N) {
            N.push(d);
          } else {
            s.set(w, [d]);
          }
        }
      }
      return s;
    }
    function Av(e, t, n) {
      e = e.ownerDocument || e;
      e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
    }
    function f6(e, t, n) {
      var s = !n.ancestorInfo.containerTagInScope;
      if (n.context === Af || t.itemProp != null) {
        if (!!s && t.itemProp != null && (e === "meta" || e === "title" || e === "style" || e === "link" || e === "script")) {
          console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.", e, e);
        }
        return false;
      }
      switch (e) {
        case "meta":
        case "title":
          return true;
        case "style":
          if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") {
            if (s) {
              console.error('Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel="stylesheet" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence="default"` and `href="some unique resource identifier"`.');
            }
            break;
          }
          return true;
        case "link":
          if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) {
            if (t.rel === "stylesheet" && typeof t.precedence == "string") {
              e = t.href;
              var u = t.onError;
              var d = t.disabled;
              n = [];
              if (t.onLoad) {
                n.push("`onLoad`");
              }
              if (u) {
                n.push("`onError`");
              }
              if (d != null) {
                n.push("`disabled`");
              }
              u = Sz(n, "and");
              u += n.length === 1 ? " prop" : " props";
              d = n.length === 1 ? "an " + u : "the " + u;
              if (n.length) {
                console.error('React encountered a <link rel="stylesheet" href="%s" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.', e, d, u);
              }
            }
            if (s) {
              if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "") {
                console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag");
              } else if (t.onError || t.onLoad) {
                console.error("Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.");
              }
            }
            break;
          }
          switch (t.rel) {
            case "stylesheet":
              e = t.precedence;
              t = t.disabled;
              if (typeof e != "string" && s) {
                console.error('Cannot render a <link rel="stylesheet" /> outside the main document without knowing its precedence. Consider adding precedence="default" or moving it into the root <head> tag.');
              }
              return typeof e == "string" && t == null;
            default:
              return true;
          }
        case "script":
          e = t.async && typeof t.async != "function" && typeof t.async != "symbol";
          if (!e || t.onLoad || t.onError || !t.src || typeof t.src != "string") {
            if (s) {
              if (e) {
                if (t.onLoad || t.onError) {
                  console.error("Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.");
                } else {
                  console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>.");
                }
              } else {
                console.error('Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async="" or moving it into the root <head> tag.');
              }
            }
            break;
          }
          return true;
        case "noscript":
        case "template":
          if (s) {
            console.error("Cannot render <%s> outside the main document. Try moving it into the root <head> tag.", e);
          }
      }
      return false;
    }
    function O2(e, t) {
      return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
    }
    function F2(e) {
      return e.type !== "stylesheet" || (e.state.loading & AE) !== Vd;
    }
    function I2(e) {
      return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
    }
    function H2(e, t) {
      if (typeof t.decode == "function") {
        e.imgCount++;
        if (!t.complete) {
          e.imgBytes += I2(t);
          e.suspenseyImages.push(t);
        }
        e = g6.bind(e);
        t.decode().then(e, e);
      }
    }
    function m6(e, t, n, s) {
      if (n.type === "stylesheet" && (typeof s.media != "string" || matchMedia(s.media).matches !== false) && (n.state.loading & Ws) === Vd) {
        if (n.instance === null) {
          var u = Oh(s.href);
          var d = t.querySelector(qm(u));
          if (d) {
            t = d._p;
            if (t !== null && typeof t == "object" && typeof t.then == "function") {
              e.count++;
              e = Zm.bind(e);
              t.then(e, e);
            }
            n.state.loading |= Ws;
            n.instance = d;
            vn(d);
            return;
          }
          d = t.ownerDocument || t;
          s = M2(s);
          if (u = qs.get(u)) {
            Ev(s, u);
          }
          d = d.createElement("link");
          vn(d);
          var w = d;
          w._p = new Promise(function(N, L) {
            w.onload = N;
            w.onerror = L;
          });
          Ur(d, "link", s);
          n.instance = d;
        }
        if (e.stylesheets === null) {
          e.stylesheets = /* @__PURE__ */ new Map();
        }
        e.stylesheets.set(n, t);
        if ((t = n.state.preload) && (n.state.loading & AE) === Vd) {
          e.count++;
          n = Zm.bind(e);
          t.addEventListener("load", n);
          t.addEventListener("error", n);
        }
      }
    }
    function p6(e, t) {
      if (e.stylesheets && e.count === 0) {
        Jg(e, e.stylesheets);
      }
      if (e.count > 0 || e.imgCount > 0) {
        return function(n) {
          var s = setTimeout(function() {
            if (e.stylesheets) {
              Jg(e, e.stylesheets);
            }
            if (e.unsuspend) {
              var d = e.unsuspend;
              e.unsuspend = null;
              d();
            }
          }, bR + t);
          if (e.imgBytes > 0 && c1 === 0) {
            c1 = Ez() * 125 * yR;
          }
          var u = setTimeout(function() {
            e.waitingForImages = false;
            if (e.count === 0 && (e.stylesheets && Jg(e, e.stylesheets), e.unsuspend)) {
              var d = e.unsuspend;
              e.unsuspend = null;
              d();
            }
          }, (e.imgBytes > c1 ? 50 : vR) + t);
          e.unsuspend = n;
          return function() {
            e.unsuspend = null;
            clearTimeout(s);
            clearTimeout(u);
          };
        };
      } else {
        return null;
      }
    }
    function G2(e) {
      if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
        if (e.stylesheets) {
          Jg(e, e.stylesheets);
        } else if (e.unsuspend) {
          var t = e.unsuspend;
          e.unsuspend = null;
          t();
        }
      }
    }
    function Zm() {
      this.count--;
      G2(this);
    }
    function g6() {
      this.imgCount--;
      G2(this);
    }
    function Jg(e, t) {
      e.stylesheets = null;
      if (e.unsuspend !== null) {
        e.count++;
        d1 = /* @__PURE__ */ new Map();
        t.forEach(b6, e);
        d1 = null;
        Zm.call(e);
      }
    }
    function b6(e, t) {
      if (!(t.state.loading & Ws)) {
        var n = d1.get(e);
        if (n) {
          var s = n.get(my);
        } else {
          n = /* @__PURE__ */ new Map();
          d1.set(e, n);
          for (var u = e.querySelectorAll("link[data-precedence],style[data-precedence]"), d = 0; d < u.length; d++) {
            var w = u[d];
            if (w.nodeName === "LINK" || w.getAttribute("media") !== "not all") {
              n.set(w.dataset.precedence, w);
              s = w;
            }
          }
          if (s) {
            n.set(my, s);
          }
        }
        u = t.instance;
        w = u.getAttribute("data-precedence");
        d = n.get(w) || s;
        if (d === s) {
          n.set(my, u);
        }
        n.set(w, u);
        this.count++;
        s = Zm.bind(this);
        u.addEventListener("load", s);
        u.addEventListener("error", s);
        if (d) {
          d.parentNode.insertBefore(u, d.nextSibling);
        } else {
          e = e.nodeType === 9 ? e.head : e;
          e.insertBefore(u, e.firstChild);
        }
        t.state.loading |= Ws;
      }
    }
    function v6(e, t, n, s, u, d, w, N, L) {
      this.tag = 1;
      this.containerInfo = e;
      this.pingCache = this.current = this.pendingChildren = null;
      this.timeoutHandle = _d;
      this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null;
      this.callbackPriority = 0;
      this.expirationTimes = zt(-1);
      this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
      this.entanglements = zt(0);
      this.hiddenUpdates = zt(null);
      this.identifierPrefix = s;
      this.onUncaughtError = u;
      this.onCaughtError = d;
      this.onRecoverableError = w;
      this.pooledCache = null;
      this.pooledCacheLanes = 0;
      this.formState = L;
      this.transitionTypes = null;
      this.incompleteTransitions = /* @__PURE__ */ new Map();
      this.passiveEffectDuration = this.effectDuration = -0;
      this.memoizedUpdaters = /* @__PURE__ */ new Set();
      e = this.pendingUpdatersLaneMap = [];
      t = 0;
      for (; t < 31; t++) {
        e.push(/* @__PURE__ */ new Set());
      }
      this._debugRootType = n ? "hydrateRoot()" : "createRoot()";
    }
    function U2(e, t, n, s, u, d, w, N, L, V, ae, fe) {
      e = new v6(e, t, n, w, L, V, ae, fe, N);
      t = G8;
      if (d === true) {
        t |= aa | wo;
      }
      t |= rn;
      d = A(3, null, null, t);
      e.current = d;
      d.stateNode = e;
      t = ju();
      Fi(t);
      e.pooledCache = t;
      Fi(t);
      d.memoizedState = {
        element: s,
        isDehydrated: n,
        cache: t
      };
      bm(d);
      return e;
    }
    function W2(e) {
      if (e) {
        e = rc;
        return e;
      } else {
        return rc;
      }
    }
    function Tv(e, t, n, s, u, d) {
      if (ra && typeof ra.onScheduleFiberRoot == "function") {
        try {
          ra.onScheduleFiberRoot(qh, s, n);
        } catch (w) {
          if (!al) {
            al = true;
            console.error("React instrumentation encountered an error: %o", w);
          }
        }
      }
      u = W2(u);
      if (s.context === null) {
        s.context = u;
      } else {
        s.pendingContext = u;
      }
      if (rl && us !== null && !CE) {
        CE = true;
        console.error(`Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`, Se(us) || "Unknown");
      }
      s = Ko(t);
      s.payload = {
        element: n
      };
      d = d === void 0 ? null : d;
      if (d !== null) {
        if (typeof d != "function") {
          console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", d);
        }
        s.callback = d;
      }
      n = Zo(e, s, t);
      if (n !== null) {
        ns(t, "root.render()", null);
        Ei(n, e, t);
        ed(n, e, t);
      }
    }
    function q2(e, t) {
      e = e.memoizedState;
      if (e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function zv(e, t) {
      q2(e, t);
      if (e = e.alternate) {
        q2(e, t);
      }
    }
    function K2(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = mi(e, 67108864);
        if (t !== null) {
          Ei(t, e, 67108864);
        }
        zv(e, 67108864);
      }
    }
    function Z2(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = ss(e);
        t = it(t);
        var n = mi(e, t);
        if (n !== null) {
          Ei(n, e, t);
        }
        zv(e, t);
      }
    }
    function y6() {
      return us;
    }
    function x6(e, t, n, s) {
      var u = Pe.T;
      Pe.T = null;
      var d = Ln.p;
      try {
        Ln.p = Fa;
        Rv(e, t, n, s);
      } finally {
        Ln.p = d;
        Pe.T = u;
      }
    }
    function w6(e, t, n, s) {
      var u = Pe.T;
      Pe.T = null;
      var d = Ln.p;
      try {
        Ln.p = ol;
        Rv(e, t, n, s);
      } finally {
        Ln.p = d;
        Pe.T = u;
      }
    }
    function Rv(e, t, n, s) {
      if (Rf) {
        var u = Lv(s);
        if (u === null) {
          dv(e, t, s, f1, n);
          $2(e, s);
        } else if (N6(u, e, t, n, s)) {
          s.stopPropagation();
        } else {
          $2(e, s);
          if (t & 4 && wR.indexOf(e) > -1) {
            while (u !== null) {
              var d = oi(u);
              if (d !== null) {
                switch (d.tag) {
                  case 3:
                    d = d.stateNode;
                    if (d.current.memoizedState.isDehydrated) {
                      var w = Xt(d.pendingLanes);
                      if (w !== 0) {
                        var N = d;
                        N.pendingLanes |= 2;
                        N.entangledLanes |= 2;
                        while (w) {
                          var L = 1 << 31 - ya(w);
                          N.entanglements[1] |= L;
                          w &= ~L;
                        }
                        tl(d);
                        if ((wn & (fr | fs)) === Rr) {
                          Kb = Ii() + oE;
                          Fm(0);
                        }
                      }
                    }
                    break;
                  case 31:
                  case 13:
                    N = mi(d, 2);
                    if (N !== null) {
                      Ei(N, d, 2);
                    }
                    jh();
                    zv(d, 2);
                }
              }
              d = Lv(s);
              if (d === null) {
                dv(e, t, s, f1, n);
              }
              if (d === u) {
                break;
              }
              u = d;
            }
            if (u !== null) {
              s.stopPropagation();
            }
          } else {
            dv(e, t, s, null, n);
          }
        }
      }
    }
    function Lv(e) {
      e = Oc(e);
      return Cv(e);
    }
    function Cv(e) {
      f1 = null;
      e = zi(e);
      if (e !== null) {
        var t = R(e);
        if (t === null) {
          e = null;
        } else {
          var n = t.tag;
          if (n === 13) {
            e = M(t);
            if (e !== null) {
              return e;
            }
            e = null;
          } else if (n === 31) {
            e = W(t);
            if (e !== null) {
              return e;
            }
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) {
              if (t.tag === 3) {
                return t.stateNode.containerInfo;
              } else {
                return null;
              }
            }
            e = null;
          } else if (t !== e) {
            e = null;
          }
        }
      }
      f1 = e;
      return null;
    }
    function Y22(e) {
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
          return Fa;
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
          return ol;
        case "message":
          switch (V6()) {
            case Zv:
              return Fa;
            case Yv:
              return ol;
            case Wh:
            case j6:
              return Yl;
            case $v:
              return ub;
            default:
              return Yl;
          }
        default:
          return Yl;
      }
    }
    function $2(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          yc = null;
          break;
        case "dragenter":
        case "dragleave":
          xc = null;
          break;
        case "mouseover":
        case "mouseout":
          wc = null;
          break;
        case "pointerover":
        case "pointerout":
          Wp.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          qp.delete(t.pointerId);
      }
    }
    function Ym(e, t, n, s, u, d) {
      if (e === null || e.nativeEvent !== d) {
        e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: s,
          nativeEvent: d,
          targetContainers: [u]
        };
        if (t !== null) {
          t = oi(t);
          if (t !== null) {
            K2(t);
          }
        }
        return e;
      } else {
        e.eventSystemFlags |= s;
        t = e.targetContainers;
        if (u !== null && t.indexOf(u) === -1) {
          t.push(u);
        }
        return e;
      }
    }
    function N6(e, t, n, s, u) {
      switch (t) {
        case "focusin":
          yc = Ym(yc, e, t, n, s, u);
          return true;
        case "dragenter":
          xc = Ym(xc, e, t, n, s, u);
          return true;
        case "mouseover":
          wc = Ym(wc, e, t, n, s, u);
          return true;
        case "pointerover":
          var d = u.pointerId;
          Wp.set(d, Ym(Wp.get(d) || null, e, t, n, s, u));
          return true;
        case "gotpointercapture":
          d = u.pointerId;
          qp.set(d, Ym(qp.get(d) || null, e, t, n, s, u));
          return true;
      }
      return false;
    }
    function X2(e) {
      var t = zi(e.target);
      if (t !== null) {
        var n = R(t);
        if (n !== null) {
          t = n.tag;
          if (t === 13) {
            t = M(n);
            if (t !== null) {
              e.blockedOn = t;
              Vi(e.priority, function() {
                Z2(n);
              });
              return;
            }
          } else if (t === 31) {
            t = W(n);
            if (t !== null) {
              e.blockedOn = t;
              Vi(e.priority, function() {
                Z2(n);
              });
              return;
            }
          } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Qg(e) {
      if (e.blockedOn !== null) {
        return false;
      }
      for (var t = e.targetContainers; t.length > 0; ) {
        var n = Lv(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var s = new n.constructor(n.type, n);
          var u = s;
          if (Qm !== null) {
            console.error("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue.");
          }
          Qm = u;
          n.target.dispatchEvent(s);
          if (Qm === null) {
            console.error("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue.");
          }
          Qm = null;
        } else {
          t = oi(n);
          if (t !== null) {
            K2(t);
          }
          e.blockedOn = n;
          return false;
        }
        t.shift();
      }
      return true;
    }
    function J2(e, t, n) {
      if (Qg(e)) {
        n.delete(t);
      }
    }
    function k6() {
      py = false;
      if (yc !== null && Qg(yc)) {
        yc = null;
      }
      if (xc !== null && Qg(xc)) {
        xc = null;
      }
      if (wc !== null && Qg(wc)) {
        wc = null;
      }
      Wp.forEach(J2);
      qp.forEach(J2);
    }
    function eb(e, t) {
      if (e.blockedOn === t) {
        e.blockedOn = null;
        if (!py) {
          py = true;
          Ji.unstable_scheduleCallback(Ji.unstable_NormalPriority, k6);
        }
      }
    }
    function Q2(e) {
      if (m1 !== e) {
        m1 = e;
        Ji.unstable_scheduleCallback(Ji.unstable_NormalPriority, function() {
          if (m1 === e) {
            m1 = null;
          }
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t];
            var s = e[t + 1];
            var u = e[t + 2];
            if (typeof s != "function") {
              if (Cv(s || n) === null) {
                continue;
              }
              break;
            }
            var d = oi(n);
            if (d !== null) {
              e.splice(t, 3);
              t -= 3;
              n = {
                pending: true,
                data: u,
                method: n.method,
                action: s
              };
              Object.freeze(n);
              Dm(d, n, s, u);
            }
          }
        });
      }
    }
    function Ih(e) {
      function t(L) {
        return eb(L, e);
      }
      if (yc !== null) {
        eb(yc, e);
      }
      if (xc !== null) {
        eb(xc, e);
      }
      if (wc !== null) {
        eb(wc, e);
      }
      Wp.forEach(t);
      qp.forEach(t);
      for (var n = 0; n < Nc.length; n++) {
        var s = Nc[n];
        if (s.blockedOn === e) {
          s.blockedOn = null;
        }
      }
      while (Nc.length > 0 && (n = Nc[0], n.blockedOn === null)) {
        X2(n);
        if (n.blockedOn === null) {
          Nc.shift();
        }
      }
      n = (e.ownerDocument || e).$$reactFormReplay;
      if (n != null) {
        for (s = 0; s < n.length; s += 3) {
          var u = n[s];
          var d = n[s + 1];
          var w = u[xa] || null;
          if (typeof d == "function") {
            if (!w) {
              Q2(n);
            }
          } else if (w) {
            var N = null;
            if (d && d.hasAttribute("formAction")) {
              u = d;
              if (w = d[xa] || null) {
                N = w.formAction;
              } else if (Cv(u) !== null) {
                continue;
              }
            } else {
              N = w.action;
            }
            if (typeof N == "function") {
              n[s + 1] = N;
            } else {
              n.splice(s, 3);
              s -= 3;
            }
            Q2(n);
          }
        }
      }
    }
    function ek() {
      function e(d) {
        if (d.canIntercept && d.info === "react-transition") {
          d.intercept({
            handler: function() {
              return new Promise(function(w) {
                return u = w;
              });
            },
            focusReset: "manual",
            scroll: "manual"
          });
        }
      }
      function t() {
        if (u !== null) {
          u();
          u = null;
        }
        if (!s) {
          setTimeout(n, 20);
        }
      }
      function n() {
        if (!s && !navigation.transition) {
          var d = navigation.currentEntry;
          if (d && d.url != null) {
            navigation.navigate(d.url, {
              state: d.getState(),
              info: "react-transition",
              history: "replace"
            });
          }
        }
      }
      if (typeof navigation == "object") {
        var s = false;
        var u = null;
        navigation.addEventListener("navigate", e);
        navigation.addEventListener("navigatesuccess", t);
        navigation.addEventListener("navigateerror", t);
        setTimeout(n, 100);
        return function() {
          s = true;
          navigation.removeEventListener("navigate", e);
          navigation.removeEventListener("navigatesuccess", t);
          navigation.removeEventListener("navigateerror", t);
          if (u !== null) {
            u();
            u = null;
          }
        };
      }
    }
    function _v(e) {
      this._internalRoot = e;
    }
    function tb(e) {
      this._internalRoot = e;
    }
    function tk(e) {
      if (e[Qu]) {
        if (e._reactRootContainer) {
          console.error("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.");
        } else {
          console.error("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it.");
        }
      }
    }
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function") {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    }
    var Ji = zR();
    var Vv = gg();
    var S6 = LR();
    var Hh = null;
    var jv = null;
    var nn = Object.assign;
    var E6 = /* @__PURE__ */ Symbol.for("react.element");
    var il = /* @__PURE__ */ Symbol.for("react.transitional.element");
    var Gh = /* @__PURE__ */ Symbol.for("react.portal");
    var Uh = /* @__PURE__ */ Symbol.for("react.fragment");
    var nb = /* @__PURE__ */ Symbol.for("react.strict_mode");
    var Mv = /* @__PURE__ */ Symbol.for("react.profiler");
    var Bv = /* @__PURE__ */ Symbol.for("react.consumer");
    var xo = /* @__PURE__ */ Symbol.for("react.context");
    var ib = /* @__PURE__ */ Symbol.for("react.forward_ref");
    var Pv = /* @__PURE__ */ Symbol.for("react.suspense");
    var Ov = /* @__PURE__ */ Symbol.for("react.suspense_list");
    var rb = /* @__PURE__ */ Symbol.for("react.memo");
    var Oa = /* @__PURE__ */ Symbol.for("react.lazy");
    var Fv = /* @__PURE__ */ Symbol.for("react.activity");
    var D6 = /* @__PURE__ */ Symbol.for("react.legacy_hidden");
    var A6 = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel");
    var Iv = /* @__PURE__ */ Symbol.for("react.view_transition");
    var T6 = /* @__PURE__ */ Symbol.for("react.recoverable");
    var nk = Symbol.iterator;
    var z6 = /* @__PURE__ */ Symbol.for("react.client.reference");
    var dr = Array.isArray;
    var Pe = Vv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    var Ln = S6.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    var R6 = Object.freeze({
      pending: false,
      data: null,
      method: null,
      action: null
    });
    var Hv = [];
    var Gv = [];
    var Zl = -1;
    var Xu = T(null);
    var $m = T(null);
    var Ju = T(null);
    var ab = T(null);
    var Xm = 0;
    var ik;
    var rk;
    var ak;
    var sk;
    var ok;
    var lk;
    var uk;
    $e.__reactDisabledLog = true;
    var Uv;
    var ck;
    var Wv = false;
    var qv = new (typeof WeakMap == "function" ? WeakMap : Map)();
    var us = null;
    var rl = false;
    var Ms = Object.prototype.hasOwnProperty;
    var Kv = Ji.unstable_scheduleCallback;
    var L6 = Ji.unstable_cancelCallback;
    var C6 = Ji.unstable_shouldYield;
    var _6 = Ji.unstable_requestPaint;
    var Ii = Ji.unstable_now;
    var V6 = Ji.unstable_getCurrentPriorityLevel;
    var Zv = Ji.unstable_ImmediatePriority;
    var Yv = Ji.unstable_UserBlockingPriority;
    var Wh = Ji.unstable_NormalPriority;
    var j6 = Ji.unstable_LowPriority;
    var $v = Ji.unstable_IdlePriority;
    var M6 = Ji.log;
    var B6 = Ji.unstable_setDisableYieldValue;
    var qh = null;
    var ra = null;
    var al = false;
    var sl = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined";
    var ya = Math.clz32 ? Math.clz32 : ti;
    var P6 = Math.log;
    var O6 = Math.LN2;
    var sb = 256;
    var ob = 262144;
    var lb = 4194304;
    var Fa = 2;
    var ol = 8;
    var Yl = 32;
    var ub = 268435456;
    var $l = Math.random().toString(36).slice(2);
    var Wr = "__reactFiber$" + $l;
    var xa = "__reactProps$" + $l;
    var Qu = "__reactContainer$" + $l;
    var dk = "__reactEvents$" + $l;
    var F6 = "__reactListeners$" + $l;
    var I6 = "__reactHandles$" + $l;
    var hk = "__reactResources$" + $l;
    var Jm = "__reactMarker$" + $l;
    var cb = "__reactLoad$" + $l;
    var fk = /* @__PURE__ */ new Set();
    var dd = {};
    var Xv = {};
    var H6 = {
      button: true,
      checkbox: true,
      image: true,
      hidden: true,
      radio: true,
      reset: true,
      submit: true
    };
    var G6 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
    var mk = {};
    var pk = {};
    var zn = false;
    var U6 = /[\n"\\]/g;
    var gk = false;
    var bk = false;
    var vk = false;
    var yk = false;
    var xk = false;
    var wk = false;
    var Nk = ["value", "defaultValue"];
    var kk = false;
    var Sk = /["'&<>\n\t]|^\s|\s$/;
    var W6 = "address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(" ");
    var Ek = "applet caption html table td th marquee object select template foreignObject desc title".split(" ");
    var q6 = Ek.concat(["button"]);
    var K6 = "dd dt li option optgroup p rp rt".split(" ");
    var Dk = {
      current: null,
      formTag: null,
      aTagInScope: null,
      buttonTagInScope: null,
      nobrTagInScope: null,
      pTagInButtonScope: null,
      listItemTagAutoclosing: null,
      dlItemTagAutoclosing: null,
      containerTagInScope: null,
      implicitRootScope: false
    };
    var db = {};
    var Jv = {
      animation: "animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(" "),
      background: "backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(" "),
      backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
      border: "borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(" "),
      borderBlock: "borderBlockEndColor borderBlockEndStyle borderBlockEndWidth borderBlockStartColor borderBlockStartStyle borderBlockStartWidth".split(" "),
      borderBlockColor: ["borderBlockEndColor", "borderBlockStartColor"],
      borderBlockEnd: ["borderBlockEndColor", "borderBlockEndStyle", "borderBlockEndWidth"],
      borderBlockStart: ["borderBlockStartColor", "borderBlockStartStyle", "borderBlockStartWidth"],
      borderBlockStyle: ["borderBlockEndStyle", "borderBlockStartStyle"],
      borderBlockWidth: ["borderBlockEndWidth", "borderBlockStartWidth"],
      borderBottom: ["borderBottomColor", "borderBottomStyle", "borderBottomWidth"],
      borderColor: ["borderBottomColor", "borderLeftColor", "borderRightColor", "borderTopColor"],
      borderImage: ["borderImageOutset", "borderImageRepeat", "borderImageSlice", "borderImageSource", "borderImageWidth"],
      borderInline: "borderInlineEndColor borderInlineEndStyle borderInlineEndWidth borderInlineStartColor borderInlineStartStyle borderInlineStartWidth".split(" "),
      borderInlineColor: ["borderInlineEndColor", "borderInlineStartColor"],
      borderInlineEnd: ["borderInlineEndColor", "borderInlineEndStyle", "borderInlineEndWidth"],
      borderInlineStart: ["borderInlineStartColor", "borderInlineStartStyle", "borderInlineStartWidth"],
      borderInlineStyle: ["borderInlineEndStyle", "borderInlineStartStyle"],
      borderInlineWidth: ["borderInlineEndWidth", "borderInlineStartWidth"],
      borderLeft: ["borderLeftColor", "borderLeftStyle", "borderLeftWidth"],
      borderRadius: ["borderBottomLeftRadius", "borderBottomRightRadius", "borderTopLeftRadius", "borderTopRightRadius"],
      borderRight: ["borderRightColor", "borderRightStyle", "borderRightWidth"],
      borderStyle: ["borderBottomStyle", "borderLeftStyle", "borderRightStyle", "borderTopStyle"],
      borderTop: ["borderTopColor", "borderTopStyle", "borderTopWidth"],
      borderWidth: ["borderBottomWidth", "borderLeftWidth", "borderRightWidth", "borderTopWidth"],
      colorAdjust: ["printColorAdjust"],
      columnRule: ["columnRuleColor", "columnRuleStyle", "columnRuleWidth"],
      columns: ["columnCount", "columnWidth"],
      containIntrinsicSize: ["containIntrinsicHeight", "containIntrinsicWidth"],
      container: ["containerName", "containerType"],
      flex: ["flexBasis", "flexGrow", "flexShrink"],
      flexFlow: ["flexDirection", "flexWrap"],
      font: "fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(" "),
      fontSynthesis: ["fontSynthesisPosition", "fontSynthesisSmallCaps", "fontSynthesisStyle", "fontSynthesisWeight"],
      fontVariant: "fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(" "),
      gap: ["columnGap", "rowGap"],
      grid: "gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(" "),
      gridArea: ["gridColumnEnd", "gridColumnStart", "gridRowEnd", "gridRowStart"],
      gridColumn: ["gridColumnEnd", "gridColumnStart"],
      gridColumnGap: ["columnGap"],
      gridGap: ["columnGap", "rowGap"],
      gridRow: ["gridRowEnd", "gridRowStart"],
      gridRowGap: ["rowGap"],
      gridTemplate: ["gridTemplateAreas", "gridTemplateColumns", "gridTemplateRows"],
      inset: ["bottom", "left", "right", "top"],
      insetBlock: ["insetBlockEnd", "insetBlockStart"],
      insetInline: ["insetInlineEnd", "insetInlineStart"],
      listStyle: ["listStyleImage", "listStylePosition", "listStyleType"],
      margin: ["marginBottom", "marginLeft", "marginRight", "marginTop"],
      marginBlock: ["marginBlockEnd", "marginBlockStart"],
      marginInline: ["marginInlineEnd", "marginInlineStart"],
      marker: ["markerEnd", "markerMid", "markerStart"],
      mask: "maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(" "),
      maskPosition: ["maskPositionX", "maskPositionY"],
      offset: ["offsetAnchor", "offsetDistance", "offsetPath", "offsetPosition", "offsetRotate"],
      outline: ["outlineColor", "outlineStyle", "outlineWidth"],
      overflow: ["overflowX", "overflowY"],
      overscrollBehavior: ["overscrollBehaviorX", "overscrollBehaviorY"],
      padding: ["paddingBottom", "paddingLeft", "paddingRight", "paddingTop"],
      paddingBlock: ["paddingBlockEnd", "paddingBlockStart"],
      paddingInline: ["paddingInlineEnd", "paddingInlineStart"],
      pageBreakAfter: ["breakAfter"],
      pageBreakBefore: ["breakBefore"],
      pageBreakInside: ["breakInside"],
      placeContent: ["alignContent", "justifyContent"],
      placeItems: ["alignItems", "justifyItems"],
      placeSelf: ["alignSelf", "justifySelf"],
      scrollMargin: ["scrollMarginBottom", "scrollMarginLeft", "scrollMarginRight", "scrollMarginTop"],
      scrollMarginBlock: ["scrollMarginBlockEnd", "scrollMarginBlockStart"],
      scrollMarginInline: ["scrollMarginInlineEnd", "scrollMarginInlineStart"],
      scrollPadding: ["scrollPaddingBottom", "scrollPaddingLeft", "scrollPaddingRight", "scrollPaddingTop"],
      scrollPaddingBlock: ["scrollPaddingBlockEnd", "scrollPaddingBlockStart"],
      scrollPaddingInline: ["scrollPaddingInlineEnd", "scrollPaddingInlineStart"],
      textDecoration: ["textDecorationColor", "textDecorationLine", "textDecorationStyle", "textDecorationThickness"],
      textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
      textWrap: ["textWrapMode", "textWrapStyle"],
      transition: ["transitionBehavior", "transitionDelay", "transitionDuration", "transitionProperty", "transitionTimingFunction"],
      verticalAlign: ["alignmentBaseline", "baselineShift", "baselineSource"],
      whiteSpace: ["textWrapMode", "whiteSpaceCollapse"],
      wordWrap: ["overflowWrap"]
    };
    var Ak = /([A-Z])/g;
    var Tk = /^ms-/;
    var Z6 = /^(?:webkit|moz|o)[A-Z]/;
    var Y6 = /^-ms-/;
    var $6 = /-(.)/g;
    var zk = /;\s*$/;
    var Kh = {};
    var Qv = {};
    var Rk = false;
    var Lk = false;
    var Ck = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    var hb = "http://www.w3.org/1998/Math/MathML";
    var Zh = "http://www.w3.org/2000/svg";
    var X6 = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["maskType", "mask-type"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]);
    var fb = {
      accept: "accept",
      acceptcharset: "acceptCharset",
      "accept-charset": "acceptCharset",
      accesskey: "accessKey",
      action: "action",
      allowfullscreen: "allowFullScreen",
      alt: "alt",
      as: "as",
      async: "async",
      autocapitalize: "autoCapitalize",
      autocomplete: "autoComplete",
      autocorrect: "autoCorrect",
      autofocus: "autoFocus",
      autoplay: "autoPlay",
      autosave: "autoSave",
      capture: "capture",
      cellpadding: "cellPadding",
      cellspacing: "cellSpacing",
      challenge: "challenge",
      charset: "charSet",
      checked: "checked",
      children: "children",
      cite: "cite",
      class: "className",
      classid: "classID",
      classname: "className",
      cols: "cols",
      colspan: "colSpan",
      content: "content",
      contenteditable: "contentEditable",
      contextmenu: "contextMenu",
      controls: "controls",
      controlslist: "controlsList",
      coords: "coords",
      credentialless: "credentialless",
      crossorigin: "crossOrigin",
      dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
      data: "data",
      datetime: "dateTime",
      default: "default",
      defaultchecked: "defaultChecked",
      defaultvalue: "defaultValue",
      defer: "defer",
      dir: "dir",
      disabled: "disabled",
      disablepictureinpicture: "disablePictureInPicture",
      disableremoteplayback: "disableRemotePlayback",
      download: "download",
      draggable: "draggable",
      enctype: "encType",
      enterkeyhint: "enterKeyHint",
      fetchpriority: "fetchPriority",
      for: "htmlFor",
      form: "form",
      formmethod: "formMethod",
      formaction: "formAction",
      formenctype: "formEncType",
      formnovalidate: "formNoValidate",
      formtarget: "formTarget",
      frameborder: "frameBorder",
      headers: "headers",
      height: "height",
      hidden: "hidden",
      high: "high",
      href: "href",
      hreflang: "hrefLang",
      htmlfor: "htmlFor",
      httpequiv: "httpEquiv",
      "http-equiv": "httpEquiv",
      icon: "icon",
      id: "id",
      imagesizes: "imageSizes",
      imagesrcset: "imageSrcSet",
      inert: "inert",
      innerhtml: "innerHTML",
      inputmode: "inputMode",
      integrity: "integrity",
      is: "is",
      itemid: "itemID",
      itemprop: "itemProp",
      itemref: "itemRef",
      itemscope: "itemScope",
      itemtype: "itemType",
      keyparams: "keyParams",
      keytype: "keyType",
      kind: "kind",
      label: "label",
      lang: "lang",
      list: "list",
      loop: "loop",
      low: "low",
      manifest: "manifest",
      marginwidth: "marginWidth",
      marginheight: "marginHeight",
      max: "max",
      maxlength: "maxLength",
      media: "media",
      mediagroup: "mediaGroup",
      method: "method",
      min: "min",
      minlength: "minLength",
      multiple: "multiple",
      muted: "muted",
      name: "name",
      nomodule: "noModule",
      nonce: "nonce",
      novalidate: "noValidate",
      open: "open",
      optimum: "optimum",
      pattern: "pattern",
      placeholder: "placeholder",
      playsinline: "playsInline",
      poster: "poster",
      preload: "preload",
      profile: "profile",
      radiogroup: "radioGroup",
      readonly: "readOnly",
      referrerpolicy: "referrerPolicy",
      rel: "rel",
      required: "required",
      reversed: "reversed",
      role: "role",
      rows: "rows",
      rowspan: "rowSpan",
      sandbox: "sandbox",
      scope: "scope",
      scoped: "scoped",
      scrolling: "scrolling",
      seamless: "seamless",
      selected: "selected",
      shape: "shape",
      size: "size",
      sizes: "sizes",
      span: "span",
      spellcheck: "spellCheck",
      src: "src",
      srcdoc: "srcDoc",
      srclang: "srcLang",
      srcset: "srcSet",
      start: "start",
      step: "step",
      style: "style",
      summary: "summary",
      tabindex: "tabIndex",
      target: "target",
      title: "title",
      type: "type",
      usemap: "useMap",
      value: "value",
      width: "width",
      wmode: "wmode",
      wrap: "wrap",
      about: "about",
      accentheight: "accentHeight",
      "accent-height": "accentHeight",
      accumulate: "accumulate",
      additive: "additive",
      alignmentbaseline: "alignmentBaseline",
      "alignment-baseline": "alignmentBaseline",
      allowreorder: "allowReorder",
      alphabetic: "alphabetic",
      amplitude: "amplitude",
      arabicform: "arabicForm",
      "arabic-form": "arabicForm",
      ascent: "ascent",
      attributename: "attributeName",
      attributetype: "attributeType",
      autoreverse: "autoReverse",
      azimuth: "azimuth",
      basefrequency: "baseFrequency",
      baselineshift: "baselineShift",
      "baseline-shift": "baselineShift",
      baseprofile: "baseProfile",
      bbox: "bbox",
      begin: "begin",
      bias: "bias",
      by: "by",
      calcmode: "calcMode",
      capheight: "capHeight",
      "cap-height": "capHeight",
      clip: "clip",
      clippath: "clipPath",
      "clip-path": "clipPath",
      clippathunits: "clipPathUnits",
      cliprule: "clipRule",
      "clip-rule": "clipRule",
      color: "color",
      colorinterpolation: "colorInterpolation",
      "color-interpolation": "colorInterpolation",
      colorinterpolationfilters: "colorInterpolationFilters",
      "color-interpolation-filters": "colorInterpolationFilters",
      colorprofile: "colorProfile",
      "color-profile": "colorProfile",
      colorrendering: "colorRendering",
      "color-rendering": "colorRendering",
      contentscripttype: "contentScriptType",
      contentstyletype: "contentStyleType",
      cursor: "cursor",
      cx: "cx",
      cy: "cy",
      d: "d",
      datatype: "datatype",
      decelerate: "decelerate",
      descent: "descent",
      diffuseconstant: "diffuseConstant",
      direction: "direction",
      display: "display",
      divisor: "divisor",
      dominantbaseline: "dominantBaseline",
      "dominant-baseline": "dominantBaseline",
      dur: "dur",
      dx: "dx",
      dy: "dy",
      edgemode: "edgeMode",
      elevation: "elevation",
      enablebackground: "enableBackground",
      "enable-background": "enableBackground",
      end: "end",
      exponent: "exponent",
      externalresourcesrequired: "externalResourcesRequired",
      fill: "fill",
      fillopacity: "fillOpacity",
      "fill-opacity": "fillOpacity",
      fillrule: "fillRule",
      "fill-rule": "fillRule",
      filter: "filter",
      filterres: "filterRes",
      filterunits: "filterUnits",
      floodopacity: "floodOpacity",
      "flood-opacity": "floodOpacity",
      floodcolor: "floodColor",
      "flood-color": "floodColor",
      focusable: "focusable",
      fontfamily: "fontFamily",
      "font-family": "fontFamily",
      fontsize: "fontSize",
      "font-size": "fontSize",
      fontsizeadjust: "fontSizeAdjust",
      "font-size-adjust": "fontSizeAdjust",
      fontstretch: "fontStretch",
      "font-stretch": "fontStretch",
      fontstyle: "fontStyle",
      "font-style": "fontStyle",
      fontvariant: "fontVariant",
      "font-variant": "fontVariant",
      fontweight: "fontWeight",
      "font-weight": "fontWeight",
      format: "format",
      from: "from",
      fx: "fx",
      fy: "fy",
      g1: "g1",
      g2: "g2",
      glyphname: "glyphName",
      "glyph-name": "glyphName",
      glyphorientationhorizontal: "glyphOrientationHorizontal",
      "glyph-orientation-horizontal": "glyphOrientationHorizontal",
      glyphorientationvertical: "glyphOrientationVertical",
      "glyph-orientation-vertical": "glyphOrientationVertical",
      glyphref: "glyphRef",
      gradienttransform: "gradientTransform",
      gradientunits: "gradientUnits",
      hanging: "hanging",
      horizadvx: "horizAdvX",
      "horiz-adv-x": "horizAdvX",
      horizoriginx: "horizOriginX",
      "horiz-origin-x": "horizOriginX",
      ideographic: "ideographic",
      imagerendering: "imageRendering",
      "image-rendering": "imageRendering",
      in2: "in2",
      in: "in",
      inlist: "inlist",
      intercept: "intercept",
      k1: "k1",
      k2: "k2",
      k3: "k3",
      k4: "k4",
      k: "k",
      kernelmatrix: "kernelMatrix",
      kernelunitlength: "kernelUnitLength",
      kerning: "kerning",
      keypoints: "keyPoints",
      keysplines: "keySplines",
      keytimes: "keyTimes",
      lengthadjust: "lengthAdjust",
      letterspacing: "letterSpacing",
      "letter-spacing": "letterSpacing",
      lightingcolor: "lightingColor",
      "lighting-color": "lightingColor",
      limitingconeangle: "limitingConeAngle",
      local: "local",
      markerend: "markerEnd",
      "marker-end": "markerEnd",
      markerheight: "markerHeight",
      markermid: "markerMid",
      "marker-mid": "markerMid",
      markerstart: "markerStart",
      "marker-start": "markerStart",
      markerunits: "markerUnits",
      markerwidth: "markerWidth",
      mask: "mask",
      maskcontentunits: "maskContentUnits",
      masktype: "maskType",
      maskunits: "maskUnits",
      mathematical: "mathematical",
      mode: "mode",
      numoctaves: "numOctaves",
      offset: "offset",
      opacity: "opacity",
      operator: "operator",
      order: "order",
      orient: "orient",
      orientation: "orientation",
      origin: "origin",
      overflow: "overflow",
      overlineposition: "overlinePosition",
      "overline-position": "overlinePosition",
      overlinethickness: "overlineThickness",
      "overline-thickness": "overlineThickness",
      paintorder: "paintOrder",
      "paint-order": "paintOrder",
      panose1: "panose1",
      "panose-1": "panose1",
      pathlength: "pathLength",
      patterncontentunits: "patternContentUnits",
      patterntransform: "patternTransform",
      patternunits: "patternUnits",
      pointerevents: "pointerEvents",
      "pointer-events": "pointerEvents",
      points: "points",
      pointsatx: "pointsAtX",
      pointsaty: "pointsAtY",
      pointsatz: "pointsAtZ",
      popover: "popover",
      popovertarget: "popoverTarget",
      popovertargetaction: "popoverTargetAction",
      prefix: "prefix",
      preservealpha: "preserveAlpha",
      preserveaspectratio: "preserveAspectRatio",
      primitiveunits: "primitiveUnits",
      property: "property",
      r: "r",
      radius: "radius",
      refx: "refX",
      refy: "refY",
      renderingintent: "renderingIntent",
      "rendering-intent": "renderingIntent",
      repeatcount: "repeatCount",
      repeatdur: "repeatDur",
      requiredextensions: "requiredExtensions",
      requiredfeatures: "requiredFeatures",
      resource: "resource",
      restart: "restart",
      result: "result",
      results: "results",
      rotate: "rotate",
      rx: "rx",
      ry: "ry",
      scale: "scale",
      security: "security",
      seed: "seed",
      shaperendering: "shapeRendering",
      "shape-rendering": "shapeRendering",
      slope: "slope",
      spacing: "spacing",
      specularconstant: "specularConstant",
      specularexponent: "specularExponent",
      speed: "speed",
      spreadmethod: "spreadMethod",
      startoffset: "startOffset",
      stddeviation: "stdDeviation",
      stemh: "stemh",
      stemv: "stemv",
      stitchtiles: "stitchTiles",
      stopcolor: "stopColor",
      "stop-color": "stopColor",
      stopopacity: "stopOpacity",
      "stop-opacity": "stopOpacity",
      strikethroughposition: "strikethroughPosition",
      "strikethrough-position": "strikethroughPosition",
      strikethroughthickness: "strikethroughThickness",
      "strikethrough-thickness": "strikethroughThickness",
      string: "string",
      stroke: "stroke",
      strokedasharray: "strokeDasharray",
      "stroke-dasharray": "strokeDasharray",
      strokedashoffset: "strokeDashoffset",
      "stroke-dashoffset": "strokeDashoffset",
      strokelinecap: "strokeLinecap",
      "stroke-linecap": "strokeLinecap",
      strokelinejoin: "strokeLinejoin",
      "stroke-linejoin": "strokeLinejoin",
      strokemiterlimit: "strokeMiterlimit",
      "stroke-miterlimit": "strokeMiterlimit",
      strokewidth: "strokeWidth",
      "stroke-width": "strokeWidth",
      strokeopacity: "strokeOpacity",
      "stroke-opacity": "strokeOpacity",
      suppresscontenteditablewarning: "suppressContentEditableWarning",
      suppresshydrationwarning: "suppressHydrationWarning",
      surfacescale: "surfaceScale",
      systemlanguage: "systemLanguage",
      tablevalues: "tableValues",
      targetx: "targetX",
      targety: "targetY",
      textanchor: "textAnchor",
      "text-anchor": "textAnchor",
      textdecoration: "textDecoration",
      "text-decoration": "textDecoration",
      textlength: "textLength",
      textrendering: "textRendering",
      "text-rendering": "textRendering",
      to: "to",
      transform: "transform",
      transformorigin: "transformOrigin",
      "transform-origin": "transformOrigin",
      typeof: "typeof",
      u1: "u1",
      u2: "u2",
      underlineposition: "underlinePosition",
      "underline-position": "underlinePosition",
      underlinethickness: "underlineThickness",
      "underline-thickness": "underlineThickness",
      unicode: "unicode",
      unicodebidi: "unicodeBidi",
      "unicode-bidi": "unicodeBidi",
      unicoderange: "unicodeRange",
      "unicode-range": "unicodeRange",
      unitsperem: "unitsPerEm",
      "units-per-em": "unitsPerEm",
      unselectable: "unselectable",
      valphabetic: "vAlphabetic",
      "v-alphabetic": "vAlphabetic",
      values: "values",
      vectoreffect: "vectorEffect",
      "vector-effect": "vectorEffect",
      version: "version",
      vertadvy: "vertAdvY",
      "vert-adv-y": "vertAdvY",
      vertoriginx: "vertOriginX",
      "vert-origin-x": "vertOriginX",
      vertoriginy: "vertOriginY",
      "vert-origin-y": "vertOriginY",
      vhanging: "vHanging",
      "v-hanging": "vHanging",
      videographic: "vIdeographic",
      "v-ideographic": "vIdeographic",
      viewbox: "viewBox",
      viewtarget: "viewTarget",
      visibility: "visibility",
      vmathematical: "vMathematical",
      "v-mathematical": "vMathematical",
      vocab: "vocab",
      widths: "widths",
      wordspacing: "wordSpacing",
      "word-spacing": "wordSpacing",
      writingmode: "writingMode",
      "writing-mode": "writingMode",
      x1: "x1",
      x2: "x2",
      x: "x",
      xchannelselector: "xChannelSelector",
      xheight: "xHeight",
      "x-height": "xHeight",
      xlinkactuate: "xlinkActuate",
      "xlink:actuate": "xlinkActuate",
      xlinkarcrole: "xlinkArcrole",
      "xlink:arcrole": "xlinkArcrole",
      xlinkhref: "xlinkHref",
      "xlink:href": "xlinkHref",
      xlinkrole: "xlinkRole",
      "xlink:role": "xlinkRole",
      xlinkshow: "xlinkShow",
      "xlink:show": "xlinkShow",
      xlinktitle: "xlinkTitle",
      "xlink:title": "xlinkTitle",
      xlinktype: "xlinkType",
      "xlink:type": "xlinkType",
      xmlbase: "xmlBase",
      "xml:base": "xmlBase",
      xmllang: "xmlLang",
      "xml:lang": "xmlLang",
      xmlns: "xmlns",
      "xml:space": "xmlSpace",
      xmlnsxlink: "xmlnsXlink",
      "xmlns:xlink": "xmlnsXlink",
      xmlspace: "xmlSpace",
      y1: "y1",
      y2: "y2",
      y: "y",
      ychannelselector: "yChannelSelector",
      z: "z",
      zoomandpan: "zoomAndPan"
    };
    var _k = {
      "aria-current": 0,
      "aria-description": 0,
      "aria-details": 0,
      "aria-disabled": 0,
      "aria-hidden": 0,
      "aria-invalid": 0,
      "aria-keyshortcuts": 0,
      "aria-label": 0,
      "aria-roledescription": 0,
      "aria-autocomplete": 0,
      "aria-checked": 0,
      "aria-expanded": 0,
      "aria-haspopup": 0,
      "aria-level": 0,
      "aria-modal": 0,
      "aria-multiline": 0,
      "aria-multiselectable": 0,
      "aria-orientation": 0,
      "aria-placeholder": 0,
      "aria-pressed": 0,
      "aria-readonly": 0,
      "aria-required": 0,
      "aria-selected": 0,
      "aria-sort": 0,
      "aria-valuemax": 0,
      "aria-valuemin": 0,
      "aria-valuenow": 0,
      "aria-valuetext": 0,
      "aria-atomic": 0,
      "aria-busy": 0,
      "aria-live": 0,
      "aria-relevant": 0,
      "aria-dropeffect": 0,
      "aria-grabbed": 0,
      "aria-activedescendant": 0,
      "aria-colcount": 0,
      "aria-colindex": 0,
      "aria-colspan": 0,
      "aria-controls": 0,
      "aria-describedby": 0,
      "aria-errormessage": 0,
      "aria-flowto": 0,
      "aria-labelledby": 0,
      "aria-owns": 0,
      "aria-posinset": 0,
      "aria-rowcount": 0,
      "aria-rowindex": 0,
      "aria-rowspan": 0,
      "aria-setsize": 0,
      "aria-braillelabel": 0,
      "aria-brailleroledescription": 0,
      "aria-colindextext": 0,
      "aria-rowindextext": 0
    };
    var Yh = {};
    var J6 = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
    var Q6 = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
    var Vk = false;
    var wa = {};
    var jk = /^on./;
    var e8 = /^on[^A-Z]/;
    var t8 = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
    var n8 = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
    var i8 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    var Qm = null;
    var $h = null;
    var Xh = null;
    var e5 = false;
    var ll = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
    var t5 = false;
    if (ll) {
      try {
        var ep = {};
        Object.defineProperty(ep, "passive", {
          get: function() {
            t5 = true;
          }
        });
        window.addEventListener("test", ep, ep);
        window.removeEventListener("test", ep, ep);
      } catch {
        t5 = false;
      }
    }
    var ec = null;
    var n5 = null;
    var mb = null;
    var tc = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    };
    var pb = hi(tc);
    var tp = nn({}, tc, {
      view: 0,
      detail: 0
    });
    var r8 = hi(tp);
    var i5;
    var r5;
    var np;
    var gb = nn({}, tp, {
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
      getModifierState: to,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        if (e.relatedTarget === void 0) {
          if (e.fromElement === e.srcElement) {
            return e.toElement;
          } else {
            return e.fromElement;
          }
        } else {
          return e.relatedTarget;
        }
      },
      movementX: function(e) {
        if ("movementX" in e) {
          return e.movementX;
        } else {
          if (e !== np) {
            if (np && e.type === "mousemove") {
              i5 = e.screenX - np.screenX;
              r5 = e.screenY - np.screenY;
            } else {
              r5 = i5 = 0;
            }
            np = e;
          }
          return i5;
        }
      },
      movementY: function(e) {
        if ("movementY" in e) {
          return e.movementY;
        } else {
          return r5;
        }
      }
    });
    var Mk = hi(gb);
    var a8 = nn({}, gb, {
      dataTransfer: 0
    });
    var s8 = hi(a8);
    var o8 = nn({}, tp, {
      relatedTarget: 0
    });
    var a5 = hi(o8);
    var l8 = nn({}, tc, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    });
    var u8 = hi(l8);
    var c8 = nn({}, tc, {
      clipboardData: function(e) {
        if ("clipboardData" in e) {
          return e.clipboardData;
        } else {
          return window.clipboardData;
        }
      }
    });
    var d8 = hi(c8);
    var h8 = nn({}, tc, {
      data: 0
    });
    var Bk = hi(h8);
    var f8 = Bk;
    var m8 = {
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
    };
    var p8 = {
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
    };
    var g8 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    var b8 = nn({}, tp, {
      key: function(e) {
        if (e.key) {
          var t = m8[e.key] || e.key;
          if (t !== "Unidentified") {
            return t;
          }
        }
        if (e.type === "keypress") {
          e = eo(e);
          if (e === 13) {
            return "Enter";
          } else {
            return String.fromCharCode(e);
          }
        } else if (e.type === "keydown" || e.type === "keyup") {
          return p8[e.keyCode] || "Unidentified";
        } else {
          return "";
        }
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: to,
      charCode: function(e) {
        if (e.type === "keypress") {
          return eo(e);
        } else {
          return 0;
        }
      },
      keyCode: function(e) {
        if (e.type === "keydown" || e.type === "keyup") {
          return e.keyCode;
        } else {
          return 0;
        }
      },
      which: function(e) {
        if (e.type === "keypress") {
          return eo(e);
        } else if (e.type === "keydown" || e.type === "keyup") {
          return e.keyCode;
        } else {
          return 0;
        }
      }
    });
    var v8 = hi(b8);
    var y8 = nn({}, gb, {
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
    });
    var Pk = hi(y8);
    var x8 = nn({}, tc, {
      submitter: 0
    });
    var w8 = hi(x8);
    var N8 = nn({}, tp, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: to
    });
    var k8 = hi(N8);
    var S8 = nn({}, tc, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    });
    var E8 = hi(S8);
    var D8 = nn({}, gb, {
      deltaX: function(e) {
        if ("deltaX" in e) {
          return e.deltaX;
        } else if ("wheelDeltaX" in e) {
          return -e.wheelDeltaX;
        } else {
          return 0;
        }
      },
      deltaY: function(e) {
        if ("deltaY" in e) {
          return e.deltaY;
        } else if ("wheelDeltaY" in e) {
          return -e.wheelDeltaY;
        } else if ("wheelDelta" in e) {
          return -e.wheelDelta;
        } else {
          return 0;
        }
      },
      deltaZ: 0,
      deltaMode: 0
    });
    var A8 = hi(D8);
    var T8 = nn({}, tc, {
      newState: 0,
      oldState: 0,
      source: 0
    });
    var z8 = hi(T8);
    var R8 = [9, 13, 27, 32];
    var Ok = 229;
    var s5 = ll && "CompositionEvent" in window;
    var ip = null;
    if (ll && "documentMode" in document) {
      ip = document.documentMode;
    }
    var L8 = ll && "TextEvent" in window && !ip;
    var Fk = ll && (!s5 || ip && ip > 8 && ip <= 11);
    var Ik = 32;
    var Hk = String.fromCharCode(Ik);
    var Gk = false;
    var Jh = false;
    var C8 = {
      color: true,
      date: true,
      datetime: true,
      "datetime-local": true,
      email: true,
      month: true,
      number: true,
      password: true,
      range: true,
      search: true,
      tel: true,
      text: true,
      time: true,
      url: true,
      week: true
    };
    var rp = null;
    var ap = null;
    var Uk = false;
    if (ll) {
      Uk = no("input") && (!document.documentMode || document.documentMode > 9);
    }
    var Na = typeof Object.is == "function" ? Object.is : Te;
    var _8 = ll && "documentMode" in document && document.documentMode <= 11;
    var Qh = null;
    var o5 = null;
    var sp = null;
    var l5 = false;
    var ef = {
      animationend: xn("Animation", "AnimationEnd"),
      animationiteration: xn("Animation", "AnimationIteration"),
      animationstart: xn("Animation", "AnimationStart"),
      transitionrun: xn("Transition", "TransitionRun"),
      transitionstart: xn("Transition", "TransitionStart"),
      transitioncancel: xn("Transition", "TransitionCancel"),
      transitionend: xn("Transition", "TransitionEnd")
    };
    var u5 = {};
    var Wk = {};
    if (ll) {
      Wk = document.createElement("div").style;
      if (!("AnimationEvent" in window)) {
        delete ef.animationend.animation;
        delete ef.animationiteration.animation;
        delete ef.animationstart.animation;
      }
      if (!("TransitionEvent" in window)) {
        delete ef.transitionend.transition;
      }
    }
    var qk = yn("animationend");
    var Kk = yn("animationiteration");
    var Zk = yn("animationstart");
    var V8 = yn("transitionrun");
    var j8 = yn("transitionstart");
    var M8 = yn("transitioncancel");
    var Yk = yn("transitionend");
    var $k = /* @__PURE__ */ new Map();
    var c5 = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    c5.push("scrollEnd");
    var B8 = 0;
    var Xk = 0;
    var Jk;
    if (typeof performance == "object" && typeof performance.now == "function") {
      var P8 = performance;
      Jk = function() {
        return P8.now();
      };
    } else {
      var O8 = Date;
      Jk = function() {
        return O8.now();
      };
    }
    var d5 = typeof reportError == "function" ? reportError : function(e) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var t = new window.ErrorEvent("error", {
          bubbles: true,
          cancelable: true,
          message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
          error: e
        });
        if (!window.dispatchEvent(t)) {
          return;
        }
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", e);
        return;
      }
      console.error(e);
    };
    var F8 = "This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.";
    var bb = 0;
    var h5 = 1;
    var f5 = 2;
    var m5 = 3;
    var Bs = 100;
    var vb = "-\xA0";
    var yb = "+\xA0";
    var Qk = "\u2007\xA0";
    var si = typeof console !== "undefined" && typeof console.timeStamp == "function" && typeof performance !== "undefined" && typeof performance.measure == "function";
    var Ia = "Components \u269B";
    var dn = "Scheduler \u269B";
    var fn = "Blocking";
    var nc = false;
    var Xl = {
      color: "primary",
      properties: null,
      tooltipText: "",
      track: Ia
    };
    var ic = {
      start: -0,
      end: -0,
      detail: {
        devtools: Xl
      }
    };
    var I8 = ["Changed Props", ""];
    var eS = "This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.";
    var H8 = ["Changed Props", eS];
    var op = 1;
    var Jl = 2;
    var Ps = [];
    var tf = 0;
    var p5 = 0;
    var rc = {};
    Object.freeze(rc);
    var Ql = null;
    var nf = null;
    var Ot = 0;
    var G8 = 1;
    var rn = 2;
    var aa = 8;
    var wo = 16;
    var tS = 32;
    var nS = false;
    try {
      var iS = Object.preventExtensions({});
    } catch {
      nS = true;
    }
    var g5 = /* @__PURE__ */ new WeakMap();
    var rf = [];
    var af = 0;
    var xb = null;
    var lp = 0;
    var Os = [];
    var Fs = 0;
    var hd = null;
    var eu = 1;
    var tu = "";
    var Dr = null;
    var Xn = null;
    var an = false;
    var ul = false;
    var cs = null;
    var ac = null;
    var Is = false;
    var b5 = Error("Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React.");
    var v5 = T(null);
    var y5 = T(null);
    var rS = {};
    var wb = null;
    var sf = null;
    var of = false;
    var U8 = typeof AbortController !== "undefined" ? AbortController : function() {
      var e = [];
      var t = this.signal = {
        aborted: false,
        addEventListener: function(n, s) {
          e.push(s);
        }
      };
      this.abort = function() {
        t.aborted = true;
        e.forEach(function(n) {
          return n();
        });
      };
    };
    var W8 = Ji.unstable_scheduleCallback;
    var q8 = Ji.unstable_NormalPriority;
    var Qi = {
      $$typeof: xo,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
      _currentRenderer: null,
      _currentRenderer2: null
    };
    var up = null;
    var Hi = Ji.unstable_now;
    var Nb = console.createTask ? console.createTask : function() {
      return null;
    };
    var cp = 1;
    var kb = 2;
    var Ar = -0;
    var nu = -0;
    var No = -0;
    var iu = null;
    var ka = -1.1;
    var fd = -0;
    var gi = -0;
    var Lt = -1.1;
    var Vt = -1.1;
    var ci = null;
    var Di = false;
    var sc = -0;
    var cl = -1.1;
    var dp = null;
    var oc = 0;
    var x5 = null;
    var w5 = null;
    var md = -1.1;
    var hp = null;
    var lf = -1.1;
    var Sb = -1.1;
    var ko = -0;
    var ru = -1.1;
    var Hs = -1.1;
    var N5 = 0;
    var fp = null;
    var aS = null;
    var sS = null;
    var lc = -1.1;
    var pd = null;
    var uc = -1.1;
    var Eb = -1.1;
    var k5 = -0;
    var S5 = -0;
    var gd = 0;
    var Ha = null;
    var oS = 0;
    var mp = -1.1;
    var Db = false;
    var Ab = false;
    var pp = null;
    var E5 = 0;
    var cc = 0;
    var uf = null;
    var lS = Pe.S;
    Pe.S = function(e, t) {
      aE = Ii();
      if (typeof t == "object" && t !== null && typeof t.then == "function") {
        if (ru < 0 && Hs < 0) {
          ru = Hi();
          var n = Um();
          var s = Gm();
          if (n !== uc || s !== pd) {
            uc = -1.1;
          }
          lc = n;
          pd = s;
        }
        Xc(e, t);
      }
      if (up !== null) {
        for (n = Sf; n !== null; ) {
          $c(n, up);
          n = n.next;
        }
      }
      n = e.types;
      if (n !== null) {
        for (s = Sf; s !== null; ) {
          $c(s, n);
          s = s.next;
        }
        if (cc !== 0) {
          s = up;
          if (s === null) {
            s = up = [];
          }
          for (var u = 0; u < n.length; u++) {
            var d = n[u];
            if (s.indexOf(d) === -1) {
              s.push(d);
            }
          }
        }
      }
      if (lS !== null) {
        lS(e, t);
      }
    };
    var bd = T(null);
    var So = {
      recordUnsafeLifecycleWarnings: function() {
      },
      flushPendingUnsafeLifecycleWarnings: function() {
      },
      recordLegacyContextWarning: function() {
      },
      flushLegacyContextWarning: function() {
      },
      discardPendingWarnings: function() {
      }
    };
    var gp = [];
    var bp = [];
    var vp = [];
    var yp = [];
    var xp = [];
    var wp = [];
    var vd = /* @__PURE__ */ new Set();
    So.recordUnsafeLifecycleWarnings = function(e, t) {
      if (!vd.has(e.type)) {
        if (typeof t.componentWillMount == "function" && t.componentWillMount.__suppressDeprecationWarning !== true) {
          gp.push(e);
        }
        if (e.mode & aa && typeof t.UNSAFE_componentWillMount == "function") {
          bp.push(e);
        }
        if (typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps.__suppressDeprecationWarning !== true) {
          vp.push(e);
        }
        if (e.mode & aa && typeof t.UNSAFE_componentWillReceiveProps == "function") {
          yp.push(e);
        }
        if (typeof t.componentWillUpdate == "function" && t.componentWillUpdate.__suppressDeprecationWarning !== true) {
          xp.push(e);
        }
        if (e.mode & aa && typeof t.UNSAFE_componentWillUpdate == "function") {
          wp.push(e);
        }
      }
    };
    So.flushPendingUnsafeLifecycleWarnings = function() {
      var e = /* @__PURE__ */ new Set();
      if (gp.length > 0) {
        gp.forEach(function(N) {
          e.add(Se(N) || "Component");
          vd.add(N.type);
        });
        gp = [];
      }
      var t = /* @__PURE__ */ new Set();
      if (bp.length > 0) {
        bp.forEach(function(N) {
          t.add(Se(N) || "Component");
          vd.add(N.type);
        });
        bp = [];
      }
      var n = /* @__PURE__ */ new Set();
      if (vp.length > 0) {
        vp.forEach(function(N) {
          n.add(Se(N) || "Component");
          vd.add(N.type);
        });
        vp = [];
      }
      var s = /* @__PURE__ */ new Set();
      if (yp.length > 0) {
        yp.forEach(function(N) {
          s.add(Se(N) || "Component");
          vd.add(N.type);
        });
        yp = [];
      }
      var u = /* @__PURE__ */ new Set();
      if (xp.length > 0) {
        xp.forEach(function(N) {
          u.add(Se(N) || "Component");
          vd.add(N.type);
        });
        xp = [];
      }
      var d = /* @__PURE__ */ new Set();
      if (wp.length > 0) {
        wp.forEach(function(N) {
          d.add(Se(N) || "Component");
          vd.add(N.type);
        });
        wp = [];
      }
      if (t.size > 0) {
        var w = S(t);
        console.error(`Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`, w);
      }
      if (s.size > 0) {
        w = S(s);
        console.error(`Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state

Please update the following components: %s`, w);
      }
      if (d.size > 0) {
        w = S(d);
        console.error(`Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`, w);
      }
      if (e.size > 0) {
        w = S(e);
        console.warn(`componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, w);
      }
      if (n.size > 0) {
        w = S(n);
        console.warn(`componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, w);
      }
      if (u.size > 0) {
        w = S(u);
        console.warn(`componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, w);
      }
    };
    var Tb = /* @__PURE__ */ new Map();
    var uS = /* @__PURE__ */ new Set();
    So.recordLegacyContextWarning = function(e, t) {
      var n = null;
      for (var s = e; s !== null; ) {
        if (s.mode & aa) {
          n = s;
        }
        s = s.return;
      }
      if (n === null) {
        console.error("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.");
      } else if (!uS.has(e.type) && (s = Tb.get(n), e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function")) {
        if (s === void 0) {
          s = [];
          Tb.set(n, s);
        }
        s.push(e);
      }
    };
    So.flushLegacyContextWarning = function() {
      Tb.forEach(function(e) {
        if (e.length !== 0) {
          var t = e[0];
          var n = /* @__PURE__ */ new Set();
          e.forEach(function(u) {
            n.add(Se(u) || "Component");
            uS.add(u.type);
          });
          var s = S(n);
          Ge(t, function() {
            console.error(`Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://react.dev/link/legacy-context`, s);
          });
        }
      });
    };
    So.discardPendingWarnings = function() {
      gp = [];
      bp = [];
      vp = [];
      yp = [];
      xp = [];
      wp = [];
      Tb = /* @__PURE__ */ new Map();
    };
    var K8 = "";
    var cS = {
      react_stack_bottom_frame: function(e, t, n) {
        var s = rl;
        rl = true;
        try {
          return e(t, n);
        } finally {
          rl = s;
        }
      }
    };
    var D5 = cS.react_stack_bottom_frame.bind(cS);
    var dS = {
      react_stack_bottom_frame: function(e) {
        var t = rl;
        rl = true;
        try {
          return e.render();
        } finally {
          rl = t;
        }
      }
    };
    var hS = dS.react_stack_bottom_frame.bind(dS);
    var fS = {
      react_stack_bottom_frame: function(e, t) {
        try {
          t.componentDidMount();
        } catch (n) {
          Rn(e, e.return, n);
        }
      }
    };
    var A5 = fS.react_stack_bottom_frame.bind(fS);
    var mS = {
      react_stack_bottom_frame: function(e, t, n, s, u) {
        try {
          t.componentDidUpdate(n, s, u);
        } catch (d) {
          Rn(e, e.return, d);
        }
      }
    };
    var pS = mS.react_stack_bottom_frame.bind(mS);
    var gS = {
      react_stack_bottom_frame: function(e, t) {
        var n = t.stack;
        e.componentDidCatch(t.value, {
          componentStack: n !== null ? n : ""
        });
      }
    };
    var Z8 = gS.react_stack_bottom_frame.bind(gS);
    var bS = {
      react_stack_bottom_frame: function(e, t, n) {
        try {
          n.componentWillUnmount();
        } catch (s) {
          Rn(e, t, s);
        }
      }
    };
    var vS = bS.react_stack_bottom_frame.bind(bS);
    var yS = {
      react_stack_bottom_frame: function(e) {
        var t = e.create;
        e = e.inst;
        t = t();
        return e.destroy = t;
      }
    };
    var Y8 = yS.react_stack_bottom_frame.bind(yS);
    var xS = {
      react_stack_bottom_frame: function(e, t, n) {
        try {
          n();
        } catch (s) {
          Rn(e, t, s);
        }
      }
    };
    var $8 = xS.react_stack_bottom_frame.bind(xS);
    var wS = {
      react_stack_bottom_frame: function(e) {
        var t = e._init;
        return t(e._payload);
      }
    };
    var X8 = wS.react_stack_bottom_frame.bind(wS);
    var cf = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`.");
    var T5 = Error("Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React.");
    var zb = Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary.");
    var Rb = {
      then: function() {
        console.error('Internal React error: A listener was unexpectedly attached to a "noop" thenable. This is a bug in React. Please file an issue.');
      }
    };
    var yd = null;
    var Lb = null;
    var z5 = false;
    var xd = null;
    var Np = false;
    var df = null;
    var kp = 0;
    var hn = null;
    var R5;
    var NS = R5 = false;
    var kS = {};
    var SS = {};
    var ES = {};
    v = function(e, t, n) {
      if (n !== null && typeof n == "object" && n._store && (!n._store.validated && n.key == null || n._store.validated === 2)) {
        if (typeof n._store != "object") {
          throw Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
        }
        n._store.validated = 1;
        var s = Se(e);
        var u = s || "null";
        if (!kS[u]) {
          kS[u] = true;
          n = n._owner;
          e = e._debugOwner;
          var d = "";
          if (e && typeof e.tag == "number" && (u = Se(e))) {
            d = `

Check the render method of \`${u}\`.`;
          }
          if (!d) {
            if (s) {
              d = `

Check the top-level render call using <${s}>.`;
            }
          }
          var w = "";
          if (n != null && e !== n) {
            s = null;
            if (typeof n.tag == "number") {
              s = Se(n);
            } else if (typeof n.name == "string") {
              s = n.name;
            }
            if (s) {
              w = " It was passed a child from " + s + ".";
            }
          }
          Ge(t, function() {
            console.error('Each child in a list should have a unique "key" prop.%s%s See https://react.dev/link/warning-keys for more information.', d, w);
          });
        }
      }
    };
    var wd = Ou(true);
    var DS = Ou(false);
    var AS = 0;
    var TS = 1;
    var zS = 2;
    var L5 = 3;
    var dc = false;
    var RS = false;
    var C5 = null;
    var _5 = false;
    var hc = T(null);
    var Cb = T(0);
    var qr = T(null);
    var sa = null;
    var hf = 1;
    var Sp = 2;
    var Kr = T(0);
    var Ep = 0;
    var Gs = 1;
    var Sa = 2;
    var ds = 4;
    var oa = 8;
    var ff;
    var LS = /* @__PURE__ */ new Set();
    var CS = /* @__PURE__ */ new Set();
    var V5 = /* @__PURE__ */ new Set();
    var _S = /* @__PURE__ */ new Set();
    var au = 0;
    var It = null;
    var Yn = null;
    var er = null;
    var _b = false;
    var mf = false;
    var Nd = false;
    var Vb = 0;
    var Dp = 0;
    var dl = null;
    var J8 = 0;
    var Q8 = 25;
    var _e = null;
    var Us = null;
    var su = -1;
    var Ap = false;
    var jb = {
      readContext: Un,
      use: Wn,
      useCallback: we,
      useContext: we,
      useEffect: we,
      useImperativeHandle: we,
      useLayoutEffect: we,
      useInsertionEffect: we,
      useMemo: we,
      useReducer: we,
      useRef: we,
      useState: we,
      useDebugValue: we,
      useDeferredValue: we,
      useTransition: we,
      useSyncExternalStore: we,
      useId: we,
      useHostTransitionStatus: we,
      useFormState: we,
      useActionState: we,
      useOptimistic: we,
      useMemoCache: we,
      useCacheRefresh: we,
      useEffectEvent: we
    };
    var j5 = null;
    var VS = null;
    var M5 = null;
    var jS = null;
    var hl = null;
    var Eo = null;
    var Mb = null;
    j5 = {
      readContext: function(e) {
        return Un(e);
      },
      use: Wn,
      useCallback: function(e, t) {
        _e = "useCallback";
        $();
        Re(t);
        return wm(e, t);
      },
      useContext: function(e) {
        _e = "useContext";
        $();
        return Un(e);
      },
      useEffect: function(e, t) {
        _e = "useEffect";
        $();
        Re(t);
        return Wl(e, t);
      },
      useImperativeHandle: function(e, t, n) {
        _e = "useImperativeHandle";
        $();
        Re(n);
        return id(e, t, n);
      },
      useInsertionEffect: function(e, t) {
        _e = "useInsertionEffect";
        $();
        Re(t);
        Hr(4, Sa, e, t);
      },
      useLayoutEffect: function(e, t) {
        _e = "useLayoutEffect";
        $();
        Re(t);
        return xm(e, t);
      },
      useMemo: function(e, t) {
        _e = "useMemo";
        $();
        Re(t);
        var n = Pe.H;
        Pe.H = hl;
        try {
          return Nm(e, t);
        } finally {
          Pe.H = n;
        }
      },
      useReducer: function(e, t, n) {
        _e = "useReducer";
        $();
        var s = Pe.H;
        Pe.H = hl;
        try {
          return nt(e, t, n);
        } finally {
          Pe.H = s;
        }
      },
      useRef: function(e) {
        _e = "useRef";
        $();
        return mo(e);
      },
      useState: function(e) {
        _e = "useState";
        $();
        var t = Pe.H;
        Pe.H = hl;
        try {
          return En(e);
        } finally {
          Pe.H = t;
        }
      },
      useDebugValue: function() {
        _e = "useDebugValue";
        $();
      },
      useDeferredValue: function(e, t) {
        _e = "useDeferredValue";
        $();
        return Iu(e, t);
      },
      useTransition: function() {
        _e = "useTransition";
        $();
        return sd();
      },
      useSyncExternalStore: function(e, t, n) {
        _e = "useSyncExternalStore";
        $();
        return Bn(e, t, n);
      },
      useId: function() {
        _e = "useId";
        $();
        return zm();
      },
      useFormState: function(e, t) {
        _e = "useFormState";
        $();
        ie();
        return Xi(e, t);
      },
      useActionState: function(e, t) {
        _e = "useActionState";
        $();
        return Xi(e, t);
      },
      useOptimistic: function(e) {
        _e = "useOptimistic";
        $();
        return ai(e);
      },
      useHostTransitionStatus: Xo,
      useMemoCache: Ft,
      useCacheRefresh: function() {
        _e = "useCacheRefresh";
        $();
        return kh();
      },
      useEffectEvent: function(e) {
        _e = "useEffectEvent";
        $();
        return Fu(e);
      }
    };
    VS = {
      readContext: function(e) {
        return Un(e);
      },
      use: Wn,
      useCallback: function(e, t) {
        _e = "useCallback";
        Q();
        return wm(e, t);
      },
      useContext: function(e) {
        _e = "useContext";
        Q();
        return Un(e);
      },
      useEffect: function(e, t) {
        _e = "useEffect";
        Q();
        return Wl(e, t);
      },
      useImperativeHandle: function(e, t, n) {
        _e = "useImperativeHandle";
        Q();
        return id(e, t, n);
      },
      useInsertionEffect: function(e, t) {
        _e = "useInsertionEffect";
        Q();
        Hr(4, Sa, e, t);
      },
      useLayoutEffect: function(e, t) {
        _e = "useLayoutEffect";
        Q();
        return xm(e, t);
      },
      useMemo: function(e, t) {
        _e = "useMemo";
        Q();
        var n = Pe.H;
        Pe.H = hl;
        try {
          return Nm(e, t);
        } finally {
          Pe.H = n;
        }
      },
      useReducer: function(e, t, n) {
        _e = "useReducer";
        Q();
        var s = Pe.H;
        Pe.H = hl;
        try {
          return nt(e, t, n);
        } finally {
          Pe.H = s;
        }
      },
      useRef: function(e) {
        _e = "useRef";
        Q();
        return mo(e);
      },
      useState: function(e) {
        _e = "useState";
        Q();
        var t = Pe.H;
        Pe.H = hl;
        try {
          return En(e);
        } finally {
          Pe.H = t;
        }
      },
      useDebugValue: function() {
        _e = "useDebugValue";
        Q();
      },
      useDeferredValue: function(e, t) {
        _e = "useDeferredValue";
        Q();
        return Iu(e, t);
      },
      useTransition: function() {
        _e = "useTransition";
        Q();
        return sd();
      },
      useSyncExternalStore: function(e, t, n) {
        _e = "useSyncExternalStore";
        Q();
        return Bn(e, t, n);
      },
      useId: function() {
        _e = "useId";
        Q();
        return zm();
      },
      useActionState: function(e, t) {
        _e = "useActionState";
        Q();
        return Xi(e, t);
      },
      useFormState: function(e, t) {
        _e = "useFormState";
        Q();
        ie();
        return Xi(e, t);
      },
      useOptimistic: function(e) {
        _e = "useOptimistic";
        Q();
        return ai(e);
      },
      useHostTransitionStatus: Xo,
      useMemoCache: Ft,
      useCacheRefresh: function() {
        _e = "useCacheRefresh";
        Q();
        return kh();
      },
      useEffectEvent: function(e) {
        _e = "useEffectEvent";
        Q();
        return Fu(e);
      }
    };
    M5 = {
      readContext: function(e) {
        return Un(e);
      },
      use: Wn,
      useCallback: function(e, t) {
        _e = "useCallback";
        Q();
        return wh(e, t);
      },
      useContext: function(e) {
        _e = "useContext";
        Q();
        return Un(e);
      },
      useEffect: function(e, t) {
        _e = "useEffect";
        Q();
        Tn(2048, oa, e, t);
      },
      useImperativeHandle: function(e, t, n) {
        _e = "useImperativeHandle";
        Q();
        return rs(e, t, n);
      },
      useInsertionEffect: function(e, t) {
        _e = "useInsertionEffect";
        Q();
        return Tn(4, Sa, e, t);
      },
      useLayoutEffect: function(e, t) {
        _e = "useLayoutEffect";
        Q();
        return Tn(4, ds, e, t);
      },
      useMemo: function(e, t) {
        _e = "useMemo";
        Q();
        var n = Pe.H;
        Pe.H = Eo;
        try {
          return rd(e, t);
        } finally {
          Pe.H = n;
        }
      },
      useReducer: function(e, t, n) {
        _e = "useReducer";
        Q();
        var s = Pe.H;
        Pe.H = Eo;
        try {
          return qn(e, t, n);
        } finally {
          Pe.H = s;
        }
      },
      useRef: function() {
        _e = "useRef";
        Q();
        return dt().memoizedState;
      },
      useState: function() {
        _e = "useState";
        Q();
        var e = Pe.H;
        Pe.H = Eo;
        try {
          return qn(ut);
        } finally {
          Pe.H = e;
        }
      },
      useDebugValue: function() {
        _e = "useDebugValue";
        Q();
      },
      useDeferredValue: function(e, t) {
        _e = "useDeferredValue";
        Q();
        return km(e, t);
      },
      useTransition: function() {
        _e = "useTransition";
        Q();
        return po();
      },
      useSyncExternalStore: function(e, t, n) {
        _e = "useSyncExternalStore";
        Q();
        return Ri(e, t, n);
      },
      useId: function() {
        _e = "useId";
        Q();
        return dt().memoizedState;
      },
      useFormState: function(e) {
        _e = "useFormState";
        Q();
        ie();
        return ur(e);
      },
      useActionState: function(e) {
        _e = "useActionState";
        Q();
        return ur(e);
      },
      useOptimistic: function(e, t) {
        _e = "useOptimistic";
        Q();
        return An(e, t);
      },
      useHostTransitionStatus: Xo,
      useMemoCache: Ft,
      useCacheRefresh: function() {
        _e = "useCacheRefresh";
        Q();
        return dt().memoizedState;
      },
      useEffectEvent: function(e) {
        _e = "useEffectEvent";
        Q();
        return Yo(e);
      }
    };
    jS = {
      readContext: function(e) {
        return Un(e);
      },
      use: Wn,
      useCallback: function(e, t) {
        _e = "useCallback";
        Q();
        return wh(e, t);
      },
      useContext: function(e) {
        _e = "useContext";
        Q();
        return Un(e);
      },
      useEffect: function(e, t) {
        _e = "useEffect";
        Q();
        Tn(2048, oa, e, t);
      },
      useImperativeHandle: function(e, t, n) {
        _e = "useImperativeHandle";
        Q();
        return rs(e, t, n);
      },
      useInsertionEffect: function(e, t) {
        _e = "useInsertionEffect";
        Q();
        return Tn(4, Sa, e, t);
      },
      useLayoutEffect: function(e, t) {
        _e = "useLayoutEffect";
        Q();
        return Tn(4, ds, e, t);
      },
      useMemo: function(e, t) {
        _e = "useMemo";
        Q();
        var n = Pe.H;
        Pe.H = Mb;
        try {
          return rd(e, t);
        } finally {
          Pe.H = n;
        }
      },
      useReducer: function(e, t, n) {
        _e = "useReducer";
        Q();
        var s = Pe.H;
        Pe.H = Mb;
        try {
          return cn(e, t, n);
        } finally {
          Pe.H = s;
        }
      },
      useRef: function() {
        _e = "useRef";
        Q();
        return dt().memoizedState;
      },
      useState: function() {
        _e = "useState";
        Q();
        var e = Pe.H;
        Pe.H = Mb;
        try {
          return cn(ut);
        } finally {
          Pe.H = e;
        }
      },
      useDebugValue: function() {
        _e = "useDebugValue";
        Q();
      },
      useDeferredValue: function(e, t) {
        _e = "useDeferredValue";
        Q();
        return Sm(e, t);
      },
      useTransition: function() {
        _e = "useTransition";
        Q();
        return Tm();
      },
      useSyncExternalStore: function(e, t, n) {
        _e = "useSyncExternalStore";
        Q();
        return Ri(e, t, n);
      },
      useId: function() {
        _e = "useId";
        Q();
        return dt().memoizedState;
      },
      useFormState: function(e) {
        _e = "useFormState";
        Q();
        ie();
        return kr(e);
      },
      useActionState: function(e) {
        _e = "useActionState";
        Q();
        return kr(e);
      },
      useOptimistic: function(e, t) {
        _e = "useOptimistic";
        Q();
        return Pa(e, t);
      },
      useHostTransitionStatus: Xo,
      useMemoCache: Ft,
      useCacheRefresh: function() {
        _e = "useCacheRefresh";
        Q();
        return dt().memoizedState;
      },
      useEffectEvent: function(e) {
        _e = "useEffectEvent";
        Q();
        return Yo(e);
      }
    };
    hl = {
      readContext: function(e) {
        g();
        return Un(e);
      },
      use: function(e) {
        h();
        return Wn(e);
      },
      useCallback: function(e, t) {
        _e = "useCallback";
        h();
        $();
        return wm(e, t);
      },
      useContext: function(e) {
        _e = "useContext";
        h();
        $();
        return Un(e);
      },
      useEffect: function(e, t) {
        _e = "useEffect";
        h();
        $();
        return Wl(e, t);
      },
      useImperativeHandle: function(e, t, n) {
        _e = "useImperativeHandle";
        h();
        $();
        return id(e, t, n);
      },
      useInsertionEffect: function(e, t) {
        _e = "useInsertionEffect";
        h();
        $();
        Hr(4, Sa, e, t);
      },
      useLayoutEffect: function(e, t) {
        _e = "useLayoutEffect";
        h();
        $();
        return xm(e, t);
      },
      useMemo: function(e, t) {
        _e = "useMemo";
        h();
        $();
        var n = Pe.H;
        Pe.H = hl;
        try {
          return Nm(e, t);
        } finally {
          Pe.H = n;
        }
      },
      useReducer: function(e, t, n) {
        _e = "useReducer";
        h();
        $();
        var s = Pe.H;
        Pe.H = hl;
        try {
          return nt(e, t, n);
        } finally {
          Pe.H = s;
        }
      },
      useRef: function(e) {
        _e = "useRef";
        h();
        $();
        return mo(e);
      },
      useState: function(e) {
        _e = "useState";
        h();
        $();
        var t = Pe.H;
        Pe.H = hl;
        try {
          return En(e);
        } finally {
          Pe.H = t;
        }
      },
      useDebugValue: function() {
        _e = "useDebugValue";
        h();
        $();
      },
      useDeferredValue: function(e, t) {
        _e = "useDeferredValue";
        h();
        $();
        return Iu(e, t);
      },
      useTransition: function() {
        _e = "useTransition";
        h();
        $();
        return sd();
      },
      useSyncExternalStore: function(e, t, n) {
        _e = "useSyncExternalStore";
        h();
        $();
        return Bn(e, t, n);
      },
      useId: function() {
        _e = "useId";
        h();
        $();
        return zm();
      },
      useFormState: function(e, t) {
        _e = "useFormState";
        h();
        $();
        return Xi(e, t);
      },
      useActionState: function(e, t) {
        _e = "useActionState";
        h();
        $();
        return Xi(e, t);
      },
      useOptimistic: function(e) {
        _e = "useOptimistic";
        h();
        $();
        return ai(e);
      },
      useMemoCache: function(e) {
        h();
        return Ft(e);
      },
      useHostTransitionStatus: Xo,
      useCacheRefresh: function() {
        _e = "useCacheRefresh";
        $();
        return kh();
      },
      useEffectEvent: function(e) {
        _e = "useEffectEvent";
        h();
        $();
        return Fu(e);
      }
    };
    Eo = {
      readContext: function(e) {
        g();
        return Un(e);
      },
      use: function(e) {
        h();
        return Wn(e);
      },
      useCallback: function(e, t) {
        _e = "useCallback";
        h();
        Q();
        return wh(e, t);
      },
      useContext: function(e) {
        _e = "useContext";
        h();
        Q();
        return Un(e);
      },
      useEffect: function(e, t) {
        _e = "useEffect";
        h();
        Q();
        Tn(2048, oa, e, t);
      },
      useImperativeHandle: function(e, t, n) {
        _e = "useImperativeHandle";
        h();
        Q();
        return rs(e, t, n);
      },
      useInsertionEffect: function(e, t) {
        _e = "useInsertionEffect";
        h();
        Q();
        return Tn(4, Sa, e, t);
      },
      useLayoutEffect: function(e, t) {
        _e = "useLayoutEffect";
        h();
        Q();
        return Tn(4, ds, e, t);
      },
      useMemo: function(e, t) {
        _e = "useMemo";
        h();
        Q();
        var n = Pe.H;
        Pe.H = Eo;
        try {
          return rd(e, t);
        } finally {
          Pe.H = n;
        }
      },
      useReducer: function(e, t, n) {
        _e = "useReducer";
        h();
        Q();
        var s = Pe.H;
        Pe.H = Eo;
        try {
          return qn(e, t, n);
        } finally {
          Pe.H = s;
        }
      },
      useRef: function() {
        _e = "useRef";
        h();
        Q();
        return dt().memoizedState;
      },
      useState: function() {
        _e = "useState";
        h();
        Q();
        var e = Pe.H;
        Pe.H = Eo;
        try {
          return qn(ut);
        } finally {
          Pe.H = e;
        }
      },
      useDebugValue: function() {
        _e = "useDebugValue";
        h();
        Q();
      },
      useDeferredValue: function(e, t) {
        _e = "useDeferredValue";
        h();
        Q();
        return km(e, t);
      },
      useTransition: function() {
        _e = "useTransition";
        h();
        Q();
        return po();
      },
      useSyncExternalStore: function(e, t, n) {
        _e = "useSyncExternalStore";
        h();
        Q();
        return Ri(e, t, n);
      },
      useId: function() {
        _e = "useId";
        h();
        Q();
        return dt().memoizedState;
      },
      useFormState: function(e) {
        _e = "useFormState";
        h();
        Q();
        return ur(e);
      },
      useActionState: function(e) {
        _e = "useActionState";
        h();
        Q();
        return ur(e);
      },
      useOptimistic: function(e, t) {
        _e = "useOptimistic";
        h();
        Q();
        return An(e, t);
      },
      useMemoCache: function(e) {
        h();
        return Ft(e);
      },
      useHostTransitionStatus: Xo,
      useCacheRefresh: function() {
        _e = "useCacheRefresh";
        Q();
        return dt().memoizedState;
      },
      useEffectEvent: function(e) {
        _e = "useEffectEvent";
        h();
        Q();
        return Yo(e);
      }
    };
    Mb = {
      readContext: function(e) {
        g();
        return Un(e);
      },
      use: function(e) {
        h();
        return Wn(e);
      },
      useCallback: function(e, t) {
        _e = "useCallback";
        h();
        Q();
        return wh(e, t);
      },
      useContext: function(e) {
        _e = "useContext";
        h();
        Q();
        return Un(e);
      },
      useEffect: function(e, t) {
        _e = "useEffect";
        h();
        Q();
        Tn(2048, oa, e, t);
      },
      useImperativeHandle: function(e, t, n) {
        _e = "useImperativeHandle";
        h();
        Q();
        return rs(e, t, n);
      },
      useInsertionEffect: function(e, t) {
        _e = "useInsertionEffect";
        h();
        Q();
        return Tn(4, Sa, e, t);
      },
      useLayoutEffect: function(e, t) {
        _e = "useLayoutEffect";
        h();
        Q();
        return Tn(4, ds, e, t);
      },
      useMemo: function(e, t) {
        _e = "useMemo";
        h();
        Q();
        var n = Pe.H;
        Pe.H = Eo;
        try {
          return rd(e, t);
        } finally {
          Pe.H = n;
        }
      },
      useReducer: function(e, t, n) {
        _e = "useReducer";
        h();
        Q();
        var s = Pe.H;
        Pe.H = Eo;
        try {
          return cn(e, t, n);
        } finally {
          Pe.H = s;
        }
      },
      useRef: function() {
        _e = "useRef";
        h();
        Q();
        return dt().memoizedState;
      },
      useState: function() {
        _e = "useState";
        h();
        Q();
        var e = Pe.H;
        Pe.H = Eo;
        try {
          return cn(ut);
        } finally {
          Pe.H = e;
        }
      },
      useDebugValue: function() {
        _e = "useDebugValue";
        h();
        Q();
      },
      useDeferredValue: function(e, t) {
        _e = "useDeferredValue";
        h();
        Q();
        return Sm(e, t);
      },
      useTransition: function() {
        _e = "useTransition";
        h();
        Q();
        return Tm();
      },
      useSyncExternalStore: function(e, t, n) {
        _e = "useSyncExternalStore";
        h();
        Q();
        return Ri(e, t, n);
      },
      useId: function() {
        _e = "useId";
        h();
        Q();
        return dt().memoizedState;
      },
      useFormState: function(e) {
        _e = "useFormState";
        h();
        Q();
        return kr(e);
      },
      useActionState: function(e) {
        _e = "useActionState";
        h();
        Q();
        return kr(e);
      },
      useOptimistic: function(e, t) {
        _e = "useOptimistic";
        h();
        Q();
        return Pa(e, t);
      },
      useMemoCache: function(e) {
        h();
        return Ft(e);
      },
      useHostTransitionStatus: Xo,
      useCacheRefresh: function() {
        _e = "useCacheRefresh";
        Q();
        return dt().memoizedState;
      },
      useEffectEvent: function(e) {
        _e = "useEffectEvent";
        h();
        Q();
        return Yo(e);
      }
    };
    var MS = {};
    var BS = /* @__PURE__ */ new Set();
    var PS = /* @__PURE__ */ new Set();
    var OS = /* @__PURE__ */ new Set();
    var FS = /* @__PURE__ */ new Set();
    var IS = /* @__PURE__ */ new Set();
    var HS = /* @__PURE__ */ new Set();
    var GS = /* @__PURE__ */ new Set();
    var US = /* @__PURE__ */ new Set();
    var WS = /* @__PURE__ */ new Set();
    var qS = /* @__PURE__ */ new Set();
    Object.freeze(MS);
    var B5 = {
      enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var s = ss(e);
        var u = Ko(s);
        u.payload = t;
        if (n != null) {
          Wu(n);
          u.callback = n;
        }
        t = Zo(e, u, s);
        if (t !== null) {
          ns(s, "this.setState()", e);
          Ei(t, e, s);
          ed(t, e, s);
        }
      },
      enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var s = ss(e);
        var u = Ko(s);
        u.tag = TS;
        u.payload = t;
        if (n != null) {
          Wu(n);
          u.callback = n;
        }
        t = Zo(e, u, s);
        if (t !== null) {
          ns(s, "this.replaceState()", e);
          Ei(t, e, s);
          ed(t, e, s);
        }
      },
      enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = ss(e);
        var s = Ko(n);
        s.tag = zS;
        if (t != null) {
          Wu(t);
          s.callback = t;
        }
        t = Zo(e, s, n);
        if (t !== null) {
          ns(n, "this.forceUpdate()", e);
          Ei(t, e, n);
          ed(t, e, n);
        }
      }
    };
    var pf = null;
    var P5 = null;
    var O5 = Error("This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue.");
    var Gi = false;
    var KS = {};
    var ZS = {};
    var YS = {};
    var $S = {};
    var gf = false;
    var XS = {};
    var F5 = {};
    var JS = {};
    var I5 = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    var QS = false;
    var eE = null;
    eE = /* @__PURE__ */ new Set();
    var Bb = false;
    var hs = null;
    var fl = null;
    var Ga = 0;
    var Pb = /* @__PURE__ */ new Map();
    var tE = {};
    var Tp = 0;
    var H5 = 1;
    var Ob = 2;
    var Tr = false;
    var Vn = false;
    var ml = false;
    var G5 = false;
    var nE = typeof WeakSet == "function" ? WeakSet : Set;
    var zr = null;
    var bf = null;
    var vf = null;
    var pl = false;
    var zp = false;
    var Fb = false;
    var U5 = false;
    var tr = null;
    var Ua = false;
    var Do = null;
    var hr = false;
    var kd = 8192;
    var eR = {
      getCacheForType: function(e) {
        var t = Un(Qi);
        var n = t.data.get(e);
        if (n === void 0) {
          n = e();
          t.data.set(e, n);
        }
        return n;
      },
      cacheSignal: function() {
        return Un(Qi).controller.signal;
      },
      getOwner: function() {
        return us;
      }
    };
    if (typeof Symbol == "function" && Symbol.for) {
      var Rp = Symbol.for;
      Rp("selector.component");
      Rp("selector.has_pseudo_class");
      Rp("selector.role");
      Rp("selector.test_id");
      Rp("selector.text");
    }
    var tR = [];
    var nR = typeof WeakMap == "function" ? WeakMap : Map;
    var Rr = 0;
    var fr = 2;
    var fs = 4;
    var ou = 0;
    var Lp = 1;
    var Sd = 2;
    var Ib = 3;
    var fc = 4;
    var Cp = 6;
    var iE = 5;
    var wn = Rr;
    var $n = null;
    var on = null;
    var Yt = 0;
    var Wa = 0;
    var Hb = 1;
    var Ed = 2;
    var _p = 3;
    var rE = 4;
    var W5 = 5;
    var Vp = 6;
    var Gb = 7;
    var q5 = 8;
    var Dd = 9;
    var jn = Wa;
    var ms = null;
    var lu = false;
    var yf = false;
    var K5 = false;
    var gl = 0;
    var bi = ou;
    var mc = 0;
    var pc = 0;
    var Ub = 0;
    var qa = 0;
    var Ad = 0;
    var jp = null;
    var Ea = null;
    var Wb = false;
    var qb = 0;
    var aE = 0;
    var sE = 300;
    var Kb = Infinity;
    var oE = 500;
    var Mp = null;
    var Ai = null;
    var gc = null;
    var Zb = 0;
    var Bp = 1;
    var Z5 = 2;
    var lE = 3;
    var bl = 0;
    var uE = 1;
    var cE = 2;
    var Y5 = 3;
    var $5 = 4;
    var Yb = 5;
    var vi = 0;
    var Ao = null;
    var Td = null;
    var Ka = 0;
    var X5 = 0;
    var $b = -0;
    var J5 = null;
    var dE = null;
    var xf = null;
    var wf = null;
    var Nf = null;
    var Xb = null;
    var ps = Zb;
    var Q5 = null;
    var iR = 50;
    var Pp = 0;
    var Jb = null;
    var ey = false;
    var Qb = false;
    var rR = 50;
    var zd = 0;
    var Op = null;
    var kf = false;
    var hE = false;
    var e1 = null;
    var fE = false;
    var mE = /* @__PURE__ */ new Set();
    var aR = {};
    var Sf = null;
    var Ef = null;
    var ty = false;
    var ny = false;
    var t1 = false;
    var iy = false;
    var bc = 0;
    var ry = {};
    (function() {
      for (var e = 0; e < c5.length; e++) {
        var t = c5[e];
        var n = t.toLowerCase();
        t = t[0].toUpperCase() + t.slice(1);
        pn(n, "on" + t);
      }
      pn(qk, "onAnimationEnd");
      pn(Kk, "onAnimationIteration");
      pn(Zk, "onAnimationStart");
      pn("dblclick", "onDoubleClick");
      pn("focusin", "onFocus");
      pn("focusout", "onBlur");
      pn(V8, "onTransitionRun");
      pn(j8, "onTransitionStart");
      pn(M8, "onTransitionCancel");
      pn(Yk, "onTransitionEnd");
    })();
    pr("onMouseEnter", ["mouseout", "mouseover"]);
    pr("onMouseLeave", ["mouseout", "mouseover"]);
    pr("onPointerEnter", ["pointerout", "pointerover"]);
    pr("onPointerLeave", ["pointerout", "pointerover"]);
    Xr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
    Xr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
    Xr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    Xr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
    Xr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
    Xr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Fp = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
    var ay = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fp));
    var n1 = "_reactListening" + Math.random().toString(36).slice(2);
    var pE = false;
    var gE = false;
    var i1 = false;
    var bE = false;
    var r1 = false;
    var a1 = false;
    var vE = false;
    var s1 = {};
    var sR = /\r\n?/g;
    var oR = /\u0000|\uFFFD/g;
    var Rd = "http://www.w3.org/1999/xlink";
    var sy = "http://www.w3.org/XML/1998/namespace";
    var lR = {};
    var uR = "javascript:throw new Error('React form unexpectedly submitted.')";
    var cR = "suppressHydrationWarning";
    var Ld = "&";
    var o1 = "/&";
    var Ip = "$";
    var Hp = "/$";
    var vc = "$?";
    var Cd = "$~";
    var Df = "$!";
    var dR = "html";
    var hR = "body";
    var fR = "head";
    var oy = "F!";
    var yE = "F";
    var xE = "loading";
    var wE = "style";
    var uu = 0;
    var Af = 1;
    var l1 = 2;
    var ly = null;
    var uy = null;
    var NE = false;
    var kE = {
      dialog: true,
      webview: true
    };
    var cy = null;
    var Gp = void 0;
    var dy = typeof setTimeout == "function" ? setTimeout : void 0;
    var mR = typeof clearTimeout == "function" ? clearTimeout : void 0;
    var _d = -1;
    var SE = typeof Promise == "function" ? Promise : void 0;
    var EE = typeof requestAnimationFrame == "function" ? requestAnimationFrame : dy;
    var pR = typeof queueMicrotask == "function" ? queueMicrotask : typeof SE !== "undefined" ? function(e) {
      return SE.resolve(null).then(e).catch(Tz);
    } : dy;
    var gR = 500;
    cd.prototype.animate = function(e, t) {
      t = typeof t == "number" ? {
        duration: t
      } : nn({}, t);
      t.pseudoElement = this._selector;
      return this._scope.animate(e, t);
    };
    cd.prototype.getAnimations = function() {
      var e = this._scope;
      var t = this._selector;
      for (var n = e.getAnimations({
        subtree: true
      }), s = [], u = 0; u < n.length; u++) {
        var d = n[u].effect;
        if (d !== null && d.target === e && d.pseudoElement === t) {
          s.push(n[u]);
        }
      }
      return s;
    };
    cd.prototype.getComputedStyle = function() {
      return getComputedStyle(this._scope, this._selector);
    };
    os.prototype.addEventListener = function(e, t, n) {
      var s = null;
      var u = null;
      if (n == null || typeof n == "boolean" || !(s = n.signal || null, s !== null && s.aborted)) {
        if (this._eventListeners === null) {
          this._eventListeners = [];
        }
        var d = this._eventListeners;
        if (k2(d, e, t, n) === -1) {
          var w = this;
          var N = t;
          if (n != null && typeof n != "boolean" && n.once === true) {
            N = function(L) {
              w.removeEventListener(e, t, n);
              if (typeof t == "function") {
                t.call(this, L);
              } else {
                t.handleEvent(L);
              }
            };
          }
          if (s !== null) {
            u = w.removeEventListener.bind(w, e, t, n);
            s.addEventListener("abort", u, {
              once: true
            });
            u = s.removeEventListener.bind(s, "abort", u);
          }
          s = Ph(n);
          d.push({
            type: e,
            listener: t,
            optionsOrUseCapture: n,
            attachedListener: N,
            cleanup: u
          });
          ve(this._fragmentFiber, Kz, e, N, s);
        }
        this._eventListeners = d;
      }
    };
    os.prototype.removeEventListener = function(e, t, n) {
      var s = this._eventListeners;
      if (s !== null && (t = k2(s, e, t, n), t !== -1)) {
        var u = s[t];
        n = u.attachedListener;
        var d = u.cleanup;
        u = Ph(u.optionsOrUseCapture);
        ve(this._fragmentFiber, Zz, e, n, u);
        s.splice(t, 1);
        if (d !== null) {
          d();
        }
      }
    };
    os.prototype.dispatchEvent = function(e) {
      var t = H(this._fragmentFiber);
      if (t === null) {
        return true;
      }
      t = Y2(t);
      var n = this._eventListeners;
      if (n !== null && n.length > 0 || !e.bubbles) {
        var s = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
        if (n) {
          for (var u = 0; u < n.length; u++) {
            var d = n[u];
            s.addEventListener(d.type, d.attachedListener, Ph(d.optionsOrUseCapture));
          }
        }
        t.appendChild(s);
        e = s.dispatchEvent(e);
        if (n) {
          for (u = 0; u < n.length; u++) {
            d = n[u];
            s.removeEventListener(d.type, d.attachedListener, Ph(d.optionsOrUseCapture));
          }
        }
        t.removeChild(s);
        return e;
      }
      return t.dispatchEvent(e);
    };
    os.prototype.focus = function(e) {
      ne(this._fragmentFiber.child, true, S2, e, void 0, void 0);
    };
    os.prototype.focusLast = function(e) {
      var t = [];
      ne(this._fragmentFiber.child, true, yv, t, void 0, void 0);
      for (var n = t.length - 1; n >= 0 && !S2(t[n], e); n--) ;
    };
    os.prototype.blur = function() {
      var e = H(this._fragmentFiber);
      if (e !== null) {
        e = Y2(e);
        e = Hm(e).activeElement;
        if (e !== null) {
          ve(this._fragmentFiber, Yz, e);
        }
      }
    };
    os.prototype.observeUsing = function(e) {
      var t = false;
      var n = false;
      ve(this._fragmentFiber, function(s) {
        if (s.tag === 6) {
          t = true;
        } else {
          return n = true;
        }
        return false;
      });
      if (t && !n) {
        console.error("observeUsing() was called on a FragmentInstance with only text children. Observers do not work on text nodes.");
      }
      if (this._observers === null) {
        this._observers = /* @__PURE__ */ new Set();
      }
      this._observers.add(e);
      ve(this._fragmentFiber, $z, e);
    };
    os.prototype.unobserveUsing = function(e) {
      var t = this._observers;
      if (t !== null && t.has(e)) {
        t.delete(e);
        ve(this._fragmentFiber, Xz, e);
        for (var n = t = 0; n < To.length; n++) {
          var s = To[n];
          if (s.fragmentInstance === this && s.observer === e) {
            e.unobserve(s.instance);
          } else {
            To[t++] = s;
          }
        }
        To.length = t;
      } else {
        console.error("You are calling unobserveUsing() with an observer that is not being observed with this fragment instance. First attach the observer with observeUsing()");
      }
    };
    var To = [];
    var hy = false;
    os.prototype.getClientRects = function() {
      var e = [];
      ve(this._fragmentFiber, Qz, e);
      return e;
    };
    os.prototype.getRootNode = function(e) {
      var t = H(this._fragmentFiber);
      if (t === null) {
        return this;
      } else {
        return Y2(t).getRootNode(e);
      }
    };
    os.prototype.compareDocumentPosition = function(e) {
      var t = H(this._fragmentFiber);
      if (t === null) {
        return Node.DOCUMENT_POSITION_DISCONNECTED;
      }
      var n = [];
      ve(this._fragmentFiber, yv, n);
      var s = Y2(t);
      if (n.length === 0) {
        t = s;
        if (oe(this._fragmentFiber)) {
          e: {
            for (n = this._fragmentFiber.return; n !== null; ) {
              if (n.tag === 4) {
                n = n.stateNode.containerInfo;
                break e;
              }
              if (n.tag === 3 || n.tag === 5 || n.tag === 27) {
                break;
              }
              n = n.return;
            }
            n = null;
          }
          if (n != null) {
            t = n;
          }
        }
        n = this._fragmentFiber;
        var u = s = t.compareDocumentPosition(e);
        if (t === e) {
          u = Node.DOCUMENT_POSITION_CONTAINS;
        } else if (s & Node.DOCUMENT_POSITION_CONTAINED_BY) {
          n = F(n)[1];
          if (n === null) {
            u = Node.DOCUMENT_POSITION_PRECEDING;
          } else {
            e = Y2(n).compareDocumentPosition(e);
            u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING;
          }
        }
        return u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
      }
      t = Y2(n[0]);
      u = Y2(n[n.length - 1]);
      var d = oe(this._fragmentFiber) ? t.parentElement : s;
      if (d == null) {
        return Node.DOCUMENT_POSITION_DISCONNECTED;
      }
      s = d.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY;
      d = d.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
      var w = t.compareDocumentPosition(e);
      var N = u.compareDocumentPosition(e);
      var L = w & Node.DOCUMENT_POSITION_CONTAINED_BY || N & Node.DOCUMENT_POSITION_CONTAINED_BY;
      N = s && d && w & Node.DOCUMENT_POSITION_FOLLOWING && N & Node.DOCUMENT_POSITION_PRECEDING;
      t = s && t === e || d && u === e || L || N ? Node.DOCUMENT_POSITION_CONTAINED_BY : !s && t === e || !d && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : w;
      if (t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || e6(t, this._fragmentFiber, n[0], n[n.length - 1], e)) {
        return t;
      } else {
        return Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
      }
    };
    os.prototype.scrollIntoView = function(e) {
      if (typeof e == "object") {
        throw Error("FragmentInstance.scrollIntoView() does not support scrollIntoViewOptions. Use the alignToTop boolean instead.");
      }
      var t = [];
      ve(this._fragmentFiber, yv, t);
      var n = e !== false;
      if (t.length === 0) {
        var s = F(this._fragmentFiber);
        s = n ? s[1] || s[0] || H(this._fragmentFiber) : s[0] || s[1];
        if (s === null) {
          return;
        }
        if (s.tag === 6) {
          e = Y2(s);
          E2(e, n);
          return;
        }
        s = Y2(s);
        if (s.nodeType !== 9) {
          if (s.nodeType === 11) {
            n = "host" in s ? s.host : null;
            if (n !== null) {
              n.scrollIntoView(e);
            } else {
              console.warn("You are attempting to scroll a FragmentInstance that is only mounted inside a detached DocumentFragment. No scroll was performed.");
            }
            return;
          }
          s.scrollIntoView(e);
        }
      }
      for (s = n ? t.length - 1 : 0; s !== (n ? -1 : t.length); ) {
        var u = t[s];
        if (u.tag === 6) {
          u = Y2(u);
          E2(u, n);
        } else {
          Y2(u).scrollIntoView(e);
        }
        s += n ? -1 : 1;
      }
    };
    var fy = null;
    var Vd = 0;
    var Up = 1;
    var DE = 2;
    var AE = 3;
    var Ws = 4;
    var qs = /* @__PURE__ */ new Map();
    var TE = /* @__PURE__ */ new Set();
    var cu = Ln.d;
    Ln.d = {
      f: function() {
        var e = cu.f();
        var t = jh();
        return e || t;
      },
      r: function(e) {
        var t = oi(e);
        if (t !== null && t.tag === 5 && t.type === "form") {
          Am(t);
        } else {
          cu.r(e);
        }
      },
      D: function(e) {
        cu.D(e);
        V2("dns-prefetch", e, null);
      },
      C: function(e, t) {
        cu.C(e, t);
        V2("preconnect", e, t);
      },
      L: function(e, t, n) {
        cu.L(e, t, n);
        var s = Tf;
        if (s && e && t) {
          var u = 'link[rel="preload"][as="' + jr(t) + '"]';
          if (t === "image" && n && n.imageSrcSet) {
            u += '[imagesrcset="' + jr(n.imageSrcSet) + '"]';
            if (typeof n.imageSizes == "string") {
              u += '[imagesizes="' + jr(n.imageSizes) + '"]';
            }
          } else {
            u += '[href="' + jr(e) + '"]';
          }
          var d = u;
          switch (t) {
            case "style":
              d = Oh(e);
              break;
            case "script":
              d = Fh(e);
          }
          if (!qs.has(d) && !(e = nn({
            rel: "preload",
            href: t === "image" && n && n.imageSrcSet ? void 0 : e,
            as: t
          }, n), qs.set(d, e), s.querySelector(u) !== null || t === "style" && s.querySelector(qm(d)) || t === "script" && s.querySelector(Km(d)))) {
            var w = s.createElement("link");
            Ur(w, "link", e);
            if (t === "style") {
              w[cb] = true;
              w.onload = w.onerror = function() {
                Bo(w);
              };
            }
            vn(w);
            s.head.appendChild(w);
          }
        }
      },
      m: function(e, t) {
        cu.m(e, t);
        var n = Tf;
        if (n && e) {
          var s = t && typeof t.as == "string" ? t.as : "script";
          var u = 'link[rel="modulepreload"][as="' + jr(s) + '"][href="' + jr(e) + '"]';
          var d = u;
          switch (s) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              d = Fh(e);
          }
          if (!qs.has(d) && (e = nn({
            rel: "modulepreload",
            href: e
          }, t), qs.set(d, e), n.querySelector(u) === null)) {
            switch (s) {
              case "audioworklet":
              case "paintworklet":
              case "serviceworker":
              case "sharedworker":
              case "worker":
              case "script":
                if (n.querySelector(Km(d))) {
                  return;
                }
            }
            s = n.createElement("link");
            Ur(s, "link", e);
            vn(s);
            n.head.appendChild(s);
          }
        }
      },
      X: function(e, t) {
        cu.X(e, t);
        var n = Tf;
        if (n && e) {
          var s = li(n).hoistableScripts;
          var u = Fh(e);
          var d = s.get(u);
          if (!d) {
            d = n.querySelector(Km(u));
            if (!d) {
              e = nn({
                src: e,
                async: true
              }, t);
              if (t = qs.get(u)) {
                Dv(e, t);
              }
              d = n.createElement("script");
              vn(d);
              Ur(d, "link", e);
              n.head.appendChild(d);
            }
            d = {
              type: "script",
              instance: d,
              count: 1,
              state: null
            };
            s.set(u, d);
          }
        }
      },
      S: function(e, t, n) {
        cu.S(e, t, n);
        var s = Tf;
        if (s && e) {
          var u = li(s).hoistableStyles;
          var d = Oh(e);
          t = t || "default";
          var w = u.get(d);
          if (!w) {
            var N = {
              loading: Vd,
              preload: null
            };
            if (w = s.querySelector(qm(d))) {
              N.loading = Up | Ws;
            } else {
              e = nn({
                rel: "stylesheet",
                href: e,
                "data-precedence": t
              }, n);
              if (n = qs.get(d)) {
                Ev(e, n);
              }
              var L = w = s.createElement("link");
              vn(L);
              Ur(L, "link", e);
              L._p = new Promise(function(V, ae) {
                L.onload = V;
                L.onerror = ae;
              });
              L.addEventListener("load", function() {
                N.loading |= Up;
              });
              L.addEventListener("error", function() {
                N.loading |= DE;
              });
              N.loading |= Ws;
              Xg(w, t, s);
            }
            w = {
              type: "stylesheet",
              instance: w,
              count: 1,
              state: N
            };
            u.set(d, w);
          }
        }
      },
      M: function(e, t) {
        cu.M(e, t);
        var n = Tf;
        if (n && e) {
          var s = li(n).hoistableScripts;
          var u = Fh(e);
          var d = s.get(u);
          if (!d) {
            d = n.querySelector(Km(u));
            if (!d) {
              e = nn({
                src: e,
                async: true,
                type: "module"
              }, t);
              if (t = qs.get(u)) {
                Dv(e, t);
              }
              d = n.createElement("script");
              vn(d);
              Ur(d, "link", e);
              n.head.appendChild(d);
            }
            d = {
              type: "script",
              instance: d,
              count: 1,
              state: null
            };
            s.set(u, d);
          }
        }
      }
    };
    var Tf = typeof document === "undefined" ? null : document;
    var u1 = null;
    var bR = 6e4;
    var vR = 800;
    var yR = 500;
    var c1 = 0;
    var my = null;
    var d1 = null;
    var jd = R6;
    var zf = {
      $$typeof: xo,
      Provider: null,
      Consumer: null,
      _currentValue: jd,
      _currentValue2: jd,
      _threadCount: 0
    };
    var zE = "%c%s%c";
    var RE = "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px";
    var LE = "";
    var h1 = " ";
    var xR = Function.prototype.bind;
    var CE = false;
    var _E = null;
    var VE = null;
    var jE = null;
    var ME = null;
    var BE = null;
    var PE = null;
    var OE = null;
    var FE = null;
    var IE = null;
    var HE = null;
    _E = function(e, t, n, s) {
      t = r2(e, t);
      if (t !== null) {
        n = i(t.memoizedState, n, 0, s);
        t.memoizedState = n;
        t.baseState = n;
        e.memoizedProps = nn({}, e.memoizedProps);
        n = mi(e, 2);
        if (n !== null) {
          Ei(n, e, 2);
        }
      }
    };
    VE = function(e, t, n) {
      t = r2(e, t);
      if (t !== null) {
        n = l(t.memoizedState, n, 0);
        t.memoizedState = n;
        t.baseState = n;
        e.memoizedProps = nn({}, e.memoizedProps);
        n = mi(e, 2);
        if (n !== null) {
          Ei(n, e, 2);
        }
      }
    };
    jE = function(e, t, n, s) {
      t = r2(e, t);
      if (t !== null) {
        n = a(t.memoizedState, n, s);
        t.memoizedState = n;
        t.baseState = n;
        e.memoizedProps = nn({}, e.memoizedProps);
        n = mi(e, 2);
        if (n !== null) {
          Ei(n, e, 2);
        }
      }
    };
    ME = function(e, t, n) {
      e.pendingProps = i(e.memoizedProps, t, 0, n);
      if (e.alternate) {
        e.alternate.pendingProps = e.pendingProps;
      }
      t = mi(e, 2);
      if (t !== null) {
        Ei(t, e, 2);
      }
    };
    BE = function(e, t) {
      e.pendingProps = l(e.memoizedProps, t, 0);
      if (e.alternate) {
        e.alternate.pendingProps = e.pendingProps;
      }
      t = mi(e, 2);
      if (t !== null) {
        Ei(t, e, 2);
      }
    };
    PE = function(e, t, n) {
      e.pendingProps = a(e.memoizedProps, t, n);
      if (e.alternate) {
        e.alternate.pendingProps = e.pendingProps;
      }
      t = mi(e, 2);
      if (t !== null) {
        Ei(t, e, 2);
      }
    };
    OE = function(e) {
      var t = mi(e, 2);
      if (t !== null) {
        Ei(t, e, 2);
      }
    };
    FE = function(e) {
      var t = Nn();
      var n = mi(e, t);
      if (n !== null) {
        Ei(n, e, t);
      }
    };
    IE = function(e) {
      f = e;
    };
    HE = function(e) {
      c = e;
    };
    var Rf = true;
    var f1 = null;
    var py = false;
    var yc = null;
    var xc = null;
    var wc = null;
    var Wp = /* @__PURE__ */ new Map();
    var qp = /* @__PURE__ */ new Map();
    var Nc = [];
    var wR = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    var m1 = null;
    tb.prototype.render = _v.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null) {
        throw Error("Cannot update an unmounted root.");
      }
      var n = arguments;
      if (typeof n[1] == "function") {
        console.error("does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().");
      } else if (C(n[1])) {
        console.error("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.");
      } else if (typeof n[1] !== "undefined") {
        console.error("You passed a second argument to root.render(...) but it only accepts one argument.");
      }
      n = e;
      var s = t.current;
      var u = ss(s);
      Tv(s, u, n, t, null, null);
    };
    tb.prototype.unmount = _v.prototype.unmount = function() {
      var e = arguments;
      if (typeof e[0] == "function") {
        console.error("does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().");
      }
      e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        if ((wn & (fr | fs)) !== Rr) {
          console.error("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition.");
        }
        Tv(e.current, 2, null, e, null, null);
        jh();
        t[Qu] = null;
      }
    };
    tb.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var t = et();
        e = {
          blockedOn: null,
          target: e,
          priority: t
        };
        for (var n = 0; n < Nc.length && t !== 0 && t < Nc[n].priority; n++) ;
        Nc.splice(n, 0, e);
        if (n === 0) {
          X2(e);
        }
      }
    };
    (function() {
      var e = Vv.version;
      if (e !== "19.3.1") {
        throw Error(`Incompatible React versions: The "react" and "react-dom" packages must have the exact same version. Instead got:
  - react:      ${e}
  - react-dom:  19.3.1
Learn more: https://react.dev/warnings/version-mismatch`);
      }
    })();
    if (typeof Map != "function" || Map.prototype == null || typeof Map.prototype.forEach != "function" || typeof Set != "function" || Set.prototype == null || typeof Set.prototype.clear != "function" || typeof Set.prototype.forEach != "function") {
      console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills");
    }
    Ln.findDOMNode = function(e) {
      var t = e._reactInternals;
      if (t === void 0) {
        throw typeof e.render == "function" ? Error("Unable to find node on an unmounted component.") : (e = Object.keys(e).join(","), Error("Argument appears to not be a ReactComponent. Keys: " + e));
      }
      e = le(t);
      e = e !== null ? be(e) : null;
      e = e === null ? null : e.stateNode;
      return e;
    };
    if (!(function() {
      var e = {
        bundleType: 1,
        version: "19.3.1",
        rendererPackageName: "react-dom",
        currentDispatcherRef: Pe,
        reconcilerVersion: "19.3.1"
      };
      e.overrideHookState = _E;
      e.overrideHookStateDeletePath = VE;
      e.overrideHookStateRenamePath = jE;
      e.overrideProps = ME;
      e.overridePropsDeletePath = BE;
      e.overridePropsRenamePath = PE;
      e.scheduleUpdate = OE;
      e.scheduleRetry = FE;
      e.setErrorHandler = IE;
      e.setSuspenseHandler = HE;
      e.scheduleRefresh = E;
      e.scheduleRoot = x;
      e.setRefreshHandler = _;
      e.getCurrentFiber = y6;
      return qt(e);
    })() && ll && window.top === window.self && (navigator.userAgent.indexOf("Chrome") > -1 && navigator.userAgent.indexOf("Edge") === -1 || navigator.userAgent.indexOf("Firefox") > -1)) {
      var GE = window.location.protocol;
      if (/^(https?|file):$/.test(GE)) {
        console.info("%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (GE === "file:" ? `
You might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq` : ""), "font-weight:bold");
      }
    }
    Kp.createRoot = function(e, t) {
      if (!C(e)) {
        throw Error("Target container is not a DOM element.");
      }
      tk(e);
      var n = false;
      var s = "";
      var u = Ah;
      var d = Lm;
      var w = Cg;
      if (t != null) {
        if (t.hydrate) {
          console.warn("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.");
        } else if (typeof t == "object" && t !== null && t.$$typeof === il) {
          console.error(`You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`);
        }
        if (t.unstable_strictMode === true) {
          n = true;
        }
        if (t.identifierPrefix !== void 0) {
          s = t.identifierPrefix;
        }
        if (t.onUncaughtError !== void 0) {
          u = t.onUncaughtError;
        }
        if (t.onCaughtError !== void 0) {
          d = t.onCaughtError;
        }
        if (t.onRecoverableError !== void 0) {
          w = t.onRecoverableError;
        }
      }
      t = U2(e, 1, false, null, null, n, s, null, u, d, w, ek);
      e[Qu] = t.current;
      cv(e);
      return new _v(t);
    };
    Kp.hydrateRoot = function(e, t, n) {
      if (!C(e)) {
        throw Error("Target container is not a DOM element.");
      }
      tk(e);
      if (t === void 0) {
        console.error("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
      }
      var s = false;
      var u = "";
      var d = Ah;
      var w = Lm;
      var N = Cg;
      var L = null;
      if (n != null) {
        if (n.unstable_strictMode === true) {
          s = true;
        }
        if (n.identifierPrefix !== void 0) {
          u = n.identifierPrefix;
        }
        if (n.onUncaughtError !== void 0) {
          d = n.onUncaughtError;
        }
        if (n.onCaughtError !== void 0) {
          w = n.onCaughtError;
        }
        if (n.onRecoverableError !== void 0) {
          N = n.onRecoverableError;
        }
        if (n.formState !== void 0) {
          L = n.formState;
        }
      }
      t = U2(e, 1, true, t, n ?? null, s, u, L, d, w, N, ek);
      t.context = W2(null);
      n = t.current;
      s = ss(n);
      s = it(s);
      u = Ko(s);
      u.callback = null;
      Zo(n, u, s);
      ns(s, "hydrateRoot()", null);
      n = s;
      t.current.lanes = n;
      Ct(t, n);
      tl(t);
      e[Qu] = t.current;
      cv(e);
      return new tb(t);
    };
    Kp.version = "19.3.1";
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function") {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    }
  })();
  return Kp;
}
var QE;
function _R() {
  if (!QE) {
    QE = 1;
    vy.exports = CR();
  }
  return vy.exports;
}
var VR = _R();
export { $E, AR, CR, DR, ER, Fn, JE, Jp, KE, Kp, LR, QE, RR, SR, TR, UE, VR, WE, XE, YE, ZE, Zr, _R, by, gg, gy, je, kR, m, p1, qE, vy, wy, xy, yy, zR };
