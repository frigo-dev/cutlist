const $runtime = (() => {
  function binding(name, initialize) {
    let state = 0;
    let value;
    return () => {
      if (state === 2) return value;
      if (state === 1) {
        throw new ReferenceError(`${name} was needed before it finished initializing`);
      }
      state = 1;
      value = initialize();
      state = 2;
      return value;
    };
  }

  function intDiv(x, y) {
    if (y === 0) return 0;
    return (y > 0 ? Math.floor(x / y) : -Math.floor(x / -y)) | 0;
  }

  function fail() {
    throw new Error("Failed pattern match");
  }

  return { binding, fail, intDiv };
})();

const $m$Control_Semigroupoid = (() => {
  const compose = (dict) => dict.compose;
  const semigroupoidFn = { compose: (f) => (g) => (x) => f(g(x)) };
  const composeFlipped$u = (dict_0, f, g) => dict_0.compose(g)(f);
  const composeFlipped = ($a0) => ($a1) => ($a2) => composeFlipped$u($a0, $a1, $a2);
  return { compose: compose, semigroupoidFn: semigroupoidFn, composeFlipped: composeFlipped, composeFlipped$u: composeFlipped$u };
})();

const $m$Control_Category = (() => {
  const identity = (dict) => dict.identity;
  const categoryFn = { identity: (x) => x, Semigroupoid0: ($__unused) => $m$Control_Semigroupoid.semigroupoidFn };
  return { identity: identity, categoryFn: categoryFn, compose: $m$Control_Semigroupoid.compose };
})();

const $m$Data_$$Boolean = (() => {
  const otherwise = true;
  return { otherwise: otherwise };
})();

const $m$Type_$$Proxy = (() => {
  const $$Proxy = {};
  return { $$Proxy: $$Proxy };
})();

const $m$Data_$$Symbol = (() => {
  const $foreign = (() => {
    // module Data.Symbol

    const unsafeCoerce = function (arg) {
      return arg;
    };


    return { unsafeCoerce: unsafeCoerce };
  })();
  const reflectSymbol = (dict) => dict.reflectSymbol;
  const reifySymbol$u = (s, f) => $foreign.unsafeCoerce(f)({ reflectSymbol: (_unused3) => s })($m$Type_$$Proxy.$$Proxy);
  const reifySymbol = ($a0) => ($a1) => reifySymbol$u($a0, $a1);
  return { reflectSymbol: reflectSymbol, reifySymbol: reifySymbol, reifySymbol$u: reifySymbol$u, unsafeCoerce: $foreign.unsafeCoerce };
})();

const $m$Data_Unit = (() => {
  const $foreign = (() => {
    const unit = undefined;

    return { unit: unit };
  })();
  return { unit: $foreign.unit };
})();

const $m$Record_Unsafe = (() => {
  const $foreign = (() => {
    const unsafeHas = function (label) {
      return function (rec) {
        return {}.hasOwnProperty.call(rec, label);
      };
    };

    const unsafeGet = function (label) {
      return function (rec) {
        return rec[label];
      };
    };

    const unsafeSet = function (label) {
      return function (value) {
        return function (rec) {
          var copy = {};
          for (var key in rec) {
            if ({}.hasOwnProperty.call(rec, key)) {
              copy[key] = rec[key];
            }
          }
          copy[label] = value;
          return copy;
        };
      };
    };

    const unsafeDelete = function (label) {
      return function (rec) {
        var copy = {};
        for (var key in rec) {
          if (key !== label && {}.hasOwnProperty.call(rec, key)) {
            copy[key] = rec[key];
          }
        }
        return copy;
      };
    };

    return { unsafeHas: unsafeHas, unsafeGet: unsafeGet, unsafeSet: unsafeSet, unsafeDelete: unsafeDelete };
  })();
  return { unsafeDelete: $foreign.unsafeDelete, unsafeGet: $foreign.unsafeGet, unsafeHas: $foreign.unsafeHas, unsafeSet: $foreign.unsafeSet };
})();

const $m$Data_HeytingAlgebra = (() => {
  const $foreign = (() => {
    const boolConj = function (b1) {
      return function (b2) {
        return b1 && b2;
      };
    };

    const boolDisj = function (b1) {
      return function (b2) {
        return b1 || b2;
      };
    };

    const boolNot = function (b) {
      return !b;
    };

    return { boolConj: boolConj, boolDisj: boolDisj, boolNot: boolNot };
  })();
  const ff = (dict) => dict.ff;
  const tt = (dict) => dict.tt;
  const implies = (dict) => dict.implies;
  const conj = (dict) => dict.conj;
  const disj = (dict) => dict.disj;
  const not = (dict) => dict.not;
  const ffRecord = (dict) => dict.ffRecord;
  const ttRecord = (dict) => dict.ttRecord;
  const impliesRecord = (dict) => dict.impliesRecord;
  const disjRecord = (dict) => dict.disjRecord;
  const conjRecord = (dict) => dict.conjRecord;
  const notRecord = (dict) => dict.notRecord;
  const heytingAlgebraBoolean = { ff: false, tt: true, implies: (a) => (b) => disj(heytingAlgebraBoolean)(not(heytingAlgebraBoolean)(a))(b), conj: $foreign.boolConj, disj: $foreign.boolDisj, not: $foreign.boolNot };
  const heytingAlgebraUnit = { ff: undefined, tt: undefined, implies: (_unused0) => (_unused1) => undefined, conj: (_unused0) => (_unused1) => undefined, disj: (_unused0) => (_unused1) => undefined, not: (_unused0) => undefined };
  const heytingAlgebraFunction = (dict_0) => {
    const $cse_0 = dict_0.ff;
    const $cse_1 = dict_0.tt;
    return { ff: (_unused0) => $cse_0, tt: (_unused0) => $cse_1, implies: (f) => (g) => (a) => dict_0.implies(f(a))(g(a)), conj: (f) => (g) => (a) => dict_0.conj(f(a))(g(a)), disj: (f) => (g) => (a) => dict_0.disj(f(a))(g(a)), not: (f) => (a) => dict_0.not(f(a)) };
  };
  const heytingAlgebraProxy = { ff: $m$Type_$$Proxy.$$Proxy, tt: $m$Type_$$Proxy.$$Proxy, implies: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy, conj: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy, disj: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy, not: (_unused0) => $m$Type_$$Proxy.$$Proxy };
  const heytingAlgebraRecord$u = (dict_0, dict_1) => ({ ff: dict_1.ffRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy), tt: dict_1.ttRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy), implies: dict_1.impliesRecord($m$Type_$$Proxy.$$Proxy), conj: dict_1.conjRecord($m$Type_$$Proxy.$$Proxy), disj: dict_1.disjRecord($m$Type_$$Proxy.$$Proxy), not: dict_1.notRecord($m$Type_$$Proxy.$$Proxy) });
  const heytingAlgebraRecord = ($a0) => ($a1) => heytingAlgebraRecord$u($a0, $a1);
  const heytingAlgebraRecordNil = { ffRecord: (_unused0) => (_unused1) => ({}), ttRecord: (_unused0) => (_unused1) => ({}), impliesRecord: (_unused0) => (_unused1) => (_unused2) => ({}), disjRecord: (_unused0) => (_unused1) => (_unused2) => ({}), conjRecord: (_unused0) => (_unused1) => (_unused2) => ({}), notRecord: (_unused0) => (_unused1) => ({}) };
  const heytingAlgebraRecordCons$u = (dict_0, dict_1, dict_2, dict_3) => {
    const $cse_2 = dict_3.ff;
    const $cse_3 = dict_3.tt;
    return { ffRecord: (_unused0) => (row) => $m$Record_Unsafe.unsafeSet(dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy))($cse_2)(dict_2.ffRecord($m$Type_$$Proxy.$$Proxy)(row)), ttRecord: (_unused0) => (row) => $m$Record_Unsafe.unsafeSet(dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy))($cse_3)(dict_2.ttRecord($m$Type_$$Proxy.$$Proxy)(row)), impliesRecord: (_unused0) => (ra) => (rb) => {
      const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
      const $$get = $m$Record_Unsafe.unsafeGet(key);
      return $m$Record_Unsafe.unsafeSet(key)(dict_3.implies($$get(ra))($$get(rb)))(dict_2.impliesRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb));
    }, disjRecord: (_unused0) => (ra) => (rb) => {
      const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
      const $$get = $m$Record_Unsafe.unsafeGet(key);
      return $m$Record_Unsafe.unsafeSet(key)(dict_3.disj($$get(ra))($$get(rb)))(dict_2.disjRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb));
    }, conjRecord: (_unused0) => (ra) => (rb) => {
      const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
      const $$get = $m$Record_Unsafe.unsafeGet(key);
      return $m$Record_Unsafe.unsafeSet(key)(dict_3.conj($$get(ra))($$get(rb)))(dict_2.conjRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb));
    }, notRecord: (_unused0) => (row) => {
      const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
      return $m$Record_Unsafe.unsafeSet(key)(dict_3.not($m$Record_Unsafe.unsafeGet(key)(row)))(dict_2.notRecord($m$Type_$$Proxy.$$Proxy)(row));
    } };
  };
  const heytingAlgebraRecordCons = ($a0) => ($a1) => ($a2) => ($a3) => heytingAlgebraRecordCons$u($a0, $a1, $a2, $a3);
  return { ff: ff, tt: tt, implies: implies, conj: conj, disj: disj, not: not, ffRecord: ffRecord, ttRecord: ttRecord, impliesRecord: impliesRecord, disjRecord: disjRecord, conjRecord: conjRecord, notRecord: notRecord, heytingAlgebraBoolean: heytingAlgebraBoolean, heytingAlgebraUnit: heytingAlgebraUnit, heytingAlgebraFunction: heytingAlgebraFunction, heytingAlgebraProxy: heytingAlgebraProxy, heytingAlgebraRecord: heytingAlgebraRecord, heytingAlgebraRecordNil: heytingAlgebraRecordNil, heytingAlgebraRecordCons: heytingAlgebraRecordCons, heytingAlgebraRecord$u: heytingAlgebraRecord$u, heytingAlgebraRecordCons$u: heytingAlgebraRecordCons$u, boolConj: $foreign.boolConj, boolDisj: $foreign.boolDisj, boolNot: $foreign.boolNot };
})();

const $m$Data_Void = (() => {
  const absurd = (a) => {
    const spin$a0$copy = a;
    let spin$a0 = spin$a0$copy;
    while (true) {
      const _arg2 = spin$a0;
      spin$a0 = _arg2;
    }
  };
  return { absurd: absurd };
})();

const $m$Data_Eq = (() => {
  const $foreign = (() => {
    var refEq = function (r1) {
      return function (r2) {
        return r1 === r2;
      };
    };

    const eqBooleanImpl = refEq;
    const eqIntImpl = refEq;
    const eqNumberImpl = refEq;
    const eqCharImpl = refEq;
    const eqStringImpl = refEq;

    const eqArrayImpl = function (f) {
      return function (xs) {
        return function (ys) {
          if (xs.length !== ys.length) return false;
          for (var i = 0; i < xs.length; i++) {
            if (!f(xs[i])(ys[i])) return false;
          }
          return true;
        };
      };
    };

    return { eqBooleanImpl: eqBooleanImpl, eqIntImpl: eqIntImpl, eqNumberImpl: eqNumberImpl, eqCharImpl: eqCharImpl, eqStringImpl: eqStringImpl, eqArrayImpl: eqArrayImpl };
  })();
  const eq = (dict) => dict.eq;
  const eq1 = (dict) => dict.eq1;
  const eqRecord = (dict) => dict.eqRecord;
  const eqBoolean = { eq: $foreign.eqBooleanImpl };
  const eqInt = { eq: $foreign.eqIntImpl };
  const eqNumber = { eq: $foreign.eqNumberImpl };
  const eqChar = { eq: $foreign.eqCharImpl };
  const eqString = { eq: $foreign.eqStringImpl };
  const eqUnit = { eq: (_unused0) => (_unused1) => true };
  const eqVoid = { eq: (_unused0) => (_unused1) => true };
  const eqArray = (dict_0) => ({ eq: $foreign.eqArrayImpl(dict_0.eq) });
  const eqRec$u = (dict_0, dict_1) => ({ eq: dict_1.eqRecord($m$Type_$$Proxy.$$Proxy) });
  const eqRec = ($a0) => ($a1) => eqRec$u($a0, $a1);
  const eqProxy = { eq: (_unused0) => (_unused1) => true };
  const eq1Array = { eq1: (mdict_0) => $foreign.eqArrayImpl(mdict_0.eq) };
  const eqRowNil = { eqRecord: (_unused0) => (_unused1) => (_unused2) => true };
  const eqRowCons$u = (dict_0, dict_1, dict_2, dict_3) => ({ eqRecord: (_unused0) => (ra) => (rb) => {
    const $$get = $m$Record_Unsafe.unsafeGet(dict_2.reflectSymbol($m$Type_$$Proxy.$$Proxy));
    return dict_3.eq($$get(ra))($$get(rb)) && dict_0.eqRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb);
  } });
  const eqRowCons = ($a0) => ($a1) => ($a2) => ($a3) => eqRowCons$u($a0, $a1, $a2, $a3);
  const notEq$u = (dict_0, x, y) => !dict_0.eq(x)(y);
  const notEq = ($a0) => ($a1) => ($a2) => notEq$u($a0, $a1, $a2);
  const notEq1$u = (dict_0, dict_1, x, y) => !dict_0.eq1(dict_1)(x)(y);
  const notEq1 = ($a0) => ($a1) => ($a2) => ($a3) => notEq1$u($a0, $a1, $a2, $a3);
  return { eq: eq, eq1: eq1, eqRecord: eqRecord, eqBoolean: eqBoolean, eqInt: eqInt, eqNumber: eqNumber, eqChar: eqChar, eqString: eqString, eqUnit: eqUnit, eqVoid: eqVoid, eqArray: eqArray, eqRec: eqRec, eqProxy: eqProxy, eq1Array: eq1Array, eqRowNil: eqRowNil, eqRowCons: eqRowCons, notEq: notEq, notEq1: notEq1, eqRec$u: eqRec$u, eqRowCons$u: eqRowCons$u, notEq$u: notEq$u, notEq1$u: notEq1$u, eqArrayImpl: $foreign.eqArrayImpl, eqBooleanImpl: $foreign.eqBooleanImpl, eqCharImpl: $foreign.eqCharImpl, eqIntImpl: $foreign.eqIntImpl, eqNumberImpl: $foreign.eqNumberImpl, eqStringImpl: $foreign.eqStringImpl };
})();

const $m$Data_Semigroup = (() => {
  const $foreign = (() => {
    const concatString = function (s1) {
      return function (s2) {
        return s1 + s2;
      };
    };

    const concatArray = function (xs) {
      return function (ys) {
        if (xs.length === 0) return ys;
        if (ys.length === 0) return xs;
        return xs.concat(ys);
      };
    };

    return { concatString: concatString, concatArray: concatArray };
  })();
  const append = (dict) => dict.append;
  const appendRecord = (dict) => dict.appendRecord;
  const semigroupString = { append: $foreign.concatString };
  const semigroupUnit = { append: (_unused0) => (_unused1) => undefined };
  const semigroupVoid = { append: (_unused0) => $m$Data_Void.absurd };
  const semigroupFn = (dict_0) => ({ append: (f) => (g) => (x) => dict_0.append(f(x))(g(x)) });
  const semigroupArray = { append: $foreign.concatArray };
  const semigroupProxy = { append: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy };
  const semigroupRecord$u = (dict_0, dict_1) => ({ append: dict_1.appendRecord($m$Type_$$Proxy.$$Proxy) });
  const semigroupRecord = ($a0) => ($a1) => semigroupRecord$u($a0, $a1);
  const semigroupRecordNil = { appendRecord: (_unused0) => (_unused1) => (_unused2) => ({}) };
  const semigroupRecordCons$u = (dict_0, dict_1, dict_2, dict_3) => ({ appendRecord: (_unused0) => (ra) => (rb) => {
    const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
    const $$get = $m$Record_Unsafe.unsafeGet(key);
    return $m$Record_Unsafe.unsafeSet(key)(dict_3.append($$get(ra))($$get(rb)))(dict_2.appendRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb));
  } });
  const semigroupRecordCons = ($a0) => ($a1) => ($a2) => ($a3) => semigroupRecordCons$u($a0, $a1, $a2, $a3);
  return { append: append, appendRecord: appendRecord, semigroupString: semigroupString, semigroupUnit: semigroupUnit, semigroupVoid: semigroupVoid, semigroupFn: semigroupFn, semigroupArray: semigroupArray, semigroupProxy: semigroupProxy, semigroupRecord: semigroupRecord, semigroupRecordNil: semigroupRecordNil, semigroupRecordCons: semigroupRecordCons, semigroupRecord$u: semigroupRecord$u, semigroupRecordCons$u: semigroupRecordCons$u, concatArray: $foreign.concatArray, concatString: $foreign.concatString };
})();

const $m$Data_Show = (() => {
  const $foreign = (() => {
    const showIntImpl = function (n) {
      return n.toString();
    };

    const showNumberImpl = function (n) {
      var str = n.toString();
      return isNaN(str + ".0") ? str : str + ".0";
    };

    const showCharImpl = function (c) {
      var code = c.charCodeAt(0);
      if (code < 0x20 || code === 0x7F) {
        switch (c) {
          case "\x07": return "'\\a'";
          case "\b": return "'\\b'";
          case "\f": return "'\\f'";
          case "\n": return "'\\n'";
          case "\r": return "'\\r'";
          case "\t": return "'\\t'";
          case "\v": return "'\\v'";
        }
        return "'\\" + code.toString(10) + "'";
      }
      return c === "'" || c === "\\" ? "'\\" + c + "'" : "'" + c + "'";
    };

    const showStringImpl = function (s) {
      var l = s.length;
      return "\"" + s.replace(
        /[\0-\x1F\x7F"\\]/g, // eslint-disable-line no-control-regex
        function (c, i) {
          switch (c) {
            case "\"":
            case "\\":
              return "\\" + c;
            case "\x07": return "\\a";
            case "\b": return "\\b";
            case "\f": return "\\f";
            case "\n": return "\\n";
            case "\r": return "\\r";
            case "\t": return "\\t";
            case "\v": return "\\v";
          }
          var k = i + 1;
          var empty = k < l && s[k] >= "0" && s[k] <= "9" ? "\\&" : "";
          return "\\" + c.charCodeAt(0).toString(10) + empty;
        }
      ) + "\"";
    };

    const showArrayImpl = function (f) {
      return function (xs) {
        var ss = [];
        for (var i = 0, l = xs.length; i < l; i++) {
          ss[i] = f(xs[i]);
        }
        return "[" + ss.join(",") + "]";
      };
    };

    return { showIntImpl: showIntImpl, showNumberImpl: showNumberImpl, showCharImpl: showCharImpl, showStringImpl: showStringImpl, showArrayImpl: showArrayImpl };
  })();
  const show = (dict) => dict.show;
  const showRecordFields = (dict) => dict.showRecordFields;
  const showUnit = { show: (_unused0) => "unit" };
  const showBoolean = { show: ($clause0) => {
    if ($clause0) {
      return "true";
    }
    return "false";
  } };
  const showInt = { show: $foreign.showIntImpl };
  const showNumber = { show: $foreign.showNumberImpl };
  const showChar = { show: $foreign.showCharImpl };
  const showString = { show: $foreign.showStringImpl };
  const showArray = (dict_0) => ({ show: $foreign.showArrayImpl(dict_0.show) });
  const showProxy = { show: (_unused0) => "Proxy" };
  const showVoid = { show: $m$Data_Void.absurd };
  const showRecord$u = (dict_0, dict_1, dict_2) => ({ show: (record) => "{" + dict_2.showRecordFields($m$Type_$$Proxy.$$Proxy)(record) + "}" });
  const showRecord = ($a0) => ($a1) => ($a2) => showRecord$u($a0, $a1, $a2);
  const showRecordFieldsNil = { showRecordFields: (_unused0) => (_unused1) => "" };
  const showRecordFieldsConsNil$u = (dict_0, dict_1) => ({ showRecordFields: (_unused0) => (record) => {
    const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
    return " " + key + ": " + dict_1.show($m$Record_Unsafe.unsafeGet(key)(record)) + " ";
  } });
  const showRecordFieldsConsNil = ($a0) => ($a1) => showRecordFieldsConsNil$u($a0, $a1);
  const showRecordFieldsCons$u = (dict_0, dict_1, dict_2) => ({ showRecordFields: (_unused0) => (record) => {
    const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
    return " " + key + ": " + dict_2.show($m$Record_Unsafe.unsafeGet(key)(record)) + "," + dict_1.showRecordFields($m$Type_$$Proxy.$$Proxy)(record);
  } });
  const showRecordFieldsCons = ($a0) => ($a1) => ($a2) => showRecordFieldsCons$u($a0, $a1, $a2);
  return { show: show, showRecordFields: showRecordFields, showUnit: showUnit, showBoolean: showBoolean, showInt: showInt, showNumber: showNumber, showChar: showChar, showString: showString, showArray: showArray, showProxy: showProxy, showVoid: showVoid, showRecord: showRecord, showRecordFieldsNil: showRecordFieldsNil, showRecordFieldsConsNil: showRecordFieldsConsNil, showRecordFieldsCons: showRecordFieldsCons, showRecord$u: showRecord$u, showRecordFieldsConsNil$u: showRecordFieldsConsNil$u, showRecordFieldsCons$u: showRecordFieldsCons$u, showArrayImpl: $foreign.showArrayImpl, showCharImpl: $foreign.showCharImpl, showIntImpl: $foreign.showIntImpl, showNumberImpl: $foreign.showNumberImpl, showStringImpl: $foreign.showStringImpl };
})();

const $m$Data_Ordering = (() => {
  const LT = 0 /* LT */;
  const GT = 1 /* GT */;
  const EQ = 2 /* EQ */;
  const eqOrdering = { eq: ($clause0) => ($clause1) => {
    if ($clause0 === 0 /* LT */) {
      return $clause1 === 0 /* LT */;
    }
    if ($clause0 === 1 /* GT */) {
      return $clause1 === 1 /* GT */;
    }
    return $clause0 === 2 /* EQ */ && $clause1 === 2 /* EQ */;
  } };
  const semigroupOrdering = { append: ($clause0) => ($clause1) => {
    if ($clause0 === 0 /* LT */) {
      return LT;
    }
    if ($clause0 === 1 /* GT */) {
      return GT;
    }
    if ($clause0 === 2 /* EQ */) {
      return $clause1;
    }
    $runtime.fail();
  } };
  const showOrdering = { show: ($clause0) => {
    if ($clause0 === 0 /* LT */) {
      return "LT";
    }
    if ($clause0 === 1 /* GT */) {
      return "GT";
    }
    if ($clause0 === 2 /* EQ */) {
      return "EQ";
    }
    $runtime.fail();
  } };
  const invert = ($clause0) => {
    if ($clause0 === 1 /* GT */) {
      return LT;
    }
    if ($clause0 === 2 /* EQ */) {
      return EQ;
    }
    if ($clause0 === 0 /* LT */) {
      return GT;
    }
    $runtime.fail();
  };
  return { LT: LT, GT: GT, EQ: EQ, eqOrdering: eqOrdering, semigroupOrdering: semigroupOrdering, showOrdering: showOrdering, invert: invert };
})();

const $m$Data_Semiring = (() => {
  const $foreign = (() => {
    const intAdd = function (x) {
      return function (y) {
        /* jshint bitwise: false */
        return x + y | 0;
      };
    };

    const intMul = function (x) {
      return function (y) {
        /* jshint bitwise: false */
        return x * y | 0;
      };
    };

    const numAdd = function (n1) {
      return function (n2) {
        return n1 + n2;
      };
    };

    const numMul = function (n1) {
      return function (n2) {
        return n1 * n2;
      };
    };

    return { intAdd: intAdd, intMul: intMul, numAdd: numAdd, numMul: numMul };
  })();
  const add = (dict) => dict.add;
  const zero = (dict) => dict.zero;
  const mul = (dict) => dict.mul;
  const one = (dict) => dict.one;
  const addRecord = (dict) => dict.addRecord;
  const mulRecord = (dict) => dict.mulRecord;
  const oneRecord = (dict) => dict.oneRecord;
  const zeroRecord = (dict) => dict.zeroRecord;
  const semiringInt = { add: $foreign.intAdd, zero: 0, mul: $foreign.intMul, one: 1 };
  const semiringNumber = { add: $foreign.numAdd, zero: 0.0, mul: $foreign.numMul, one: 1.0 };
  const semiringFn = (dict_0) => {
    const $cse_0 = dict_0.zero;
    const $cse_1 = dict_0.one;
    return { add: (f) => (g) => (x) => dict_0.add(f(x))(g(x)), zero: (_unused0) => $cse_0, mul: (f) => (g) => (x) => dict_0.mul(f(x))(g(x)), one: (_unused0) => $cse_1 };
  };
  const semiringUnit = { add: (_unused0) => (_unused1) => undefined, zero: undefined, mul: (_unused0) => (_unused1) => undefined, one: undefined };
  const semiringProxy = { add: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy, zero: $m$Type_$$Proxy.$$Proxy, mul: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy, one: $m$Type_$$Proxy.$$Proxy };
  const semiringRecord$u = (dict_0, dict_1) => ({ add: dict_1.addRecord($m$Type_$$Proxy.$$Proxy), zero: dict_1.zeroRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy), mul: dict_1.mulRecord($m$Type_$$Proxy.$$Proxy), one: dict_1.oneRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy) });
  const semiringRecord = ($a0) => ($a1) => semiringRecord$u($a0, $a1);
  const semiringRecordNil = { addRecord: (_unused0) => (_unused1) => (_unused2) => ({}), mulRecord: (_unused0) => (_unused1) => (_unused2) => ({}), oneRecord: (_unused0) => (_unused1) => ({}), zeroRecord: (_unused0) => (_unused1) => ({}) };
  const semiringRecordCons$u = (dict_0, dict_1, dict_2, dict_3) => {
    const $cse_2 = dict_3.one;
    const $cse_3 = dict_3.zero;
    return { addRecord: (_unused0) => (ra) => (rb) => {
      const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
      const $$get = $m$Record_Unsafe.unsafeGet(key);
      return $m$Record_Unsafe.unsafeSet(key)(dict_3.add($$get(ra))($$get(rb)))(dict_2.addRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb));
    }, mulRecord: (_unused0) => (ra) => (rb) => {
      const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
      const $$get = $m$Record_Unsafe.unsafeGet(key);
      return $m$Record_Unsafe.unsafeSet(key)(dict_3.mul($$get(ra))($$get(rb)))(dict_2.mulRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb));
    }, oneRecord: (_unused0) => (_unused1) => $m$Record_Unsafe.unsafeSet(dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy))($cse_2)(dict_2.oneRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy)), zeroRecord: (_unused0) => (_unused1) => $m$Record_Unsafe.unsafeSet(dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy))($cse_3)(dict_2.zeroRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy)) };
  };
  const semiringRecordCons = ($a0) => ($a1) => ($a2) => ($a3) => semiringRecordCons$u($a0, $a1, $a2, $a3);
  return { add: add, zero: zero, mul: mul, one: one, addRecord: addRecord, mulRecord: mulRecord, oneRecord: oneRecord, zeroRecord: zeroRecord, semiringInt: semiringInt, semiringNumber: semiringNumber, semiringFn: semiringFn, semiringUnit: semiringUnit, semiringProxy: semiringProxy, semiringRecord: semiringRecord, semiringRecordNil: semiringRecordNil, semiringRecordCons: semiringRecordCons, semiringRecord$u: semiringRecord$u, semiringRecordCons$u: semiringRecordCons$u, intAdd: $foreign.intAdd, intMul: $foreign.intMul, numAdd: $foreign.numAdd, numMul: $foreign.numMul };
})();

const $m$Data_Ring = (() => {
  const $foreign = (() => {
    const intSub = function (x) {
      return function (y) {
        /* jshint bitwise: false */
        return x - y | 0;
      };
    };

    const numSub = function (n1) {
      return function (n2) {
        return n1 - n2;
      };
    };

    return { intSub: intSub, numSub: numSub };
  })();
  const sub = (dict) => dict.sub;
  const subRecord = (dict) => dict.subRecord;
  const ringInt = { sub: $foreign.intSub, Semiring0: ($__unused) => $m$Data_Semiring.semiringInt };
  const ringNumber = { sub: $foreign.numSub, Semiring0: ($__unused) => $m$Data_Semiring.semiringNumber };
  const ringUnit = { sub: (_unused0) => (_unused1) => undefined, Semiring0: ($__unused) => $m$Data_Semiring.semiringUnit };
  const ringFn = (dict_0) => {
    const $0 = dict_0.Semiring0();
    const $cse_0 = $0.zero;
    const $cse_1 = $0.one;
    const $cse_1$1 = { add: (f) => (g) => (x) => $0.add(f(x))(g(x)), zero: (_unused0) => $cse_0, mul: (f) => (g) => (x) => $0.mul(f(x))(g(x)), one: (_unused0) => $cse_1 };
    return { sub: (f) => (g) => (x) => dict_0.sub(f(x))(g(x)), Semiring0: ($__unused) => $cse_1$1 };
  };
  const ringProxy = { sub: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy, Semiring0: ($__unused) => $m$Data_Semiring.semiringProxy };
  const ringRecord$u = (dict_0, dict_1) => {
    const $0 = dict_1.SemiringRecord0();
    const $cse_4 = { add: $0.addRecord($m$Type_$$Proxy.$$Proxy), zero: $0.zeroRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy), mul: $0.mulRecord($m$Type_$$Proxy.$$Proxy), one: $0.oneRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy) };
    return { sub: dict_1.subRecord($m$Type_$$Proxy.$$Proxy), Semiring0: ($__unused) => $cse_4 };
  };
  const ringRecord = ($a0) => ($a1) => ringRecord$u($a0, $a1);
  const ringRecordNil = { subRecord: (_unused0) => (_unused1) => (_unused2) => ({}), SemiringRecord0: ($__unused) => $m$Data_Semiring.semiringRecordNil };
  const ringRecordCons$u = (dict_0, dict_1, dict_2) => {
    const $cse_8 = $m$Data_Semiring.semiringRecordCons(dict_0)(dict_1)(dict_2.SemiringRecord0());
    return (dict_3) => {
      const $cse_10 = $cse_8(dict_3.Semiring0());
      return { subRecord: (_unused0) => (ra) => (rb) => {
        const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
        const $$get = $m$Record_Unsafe.unsafeGet(key);
        return $m$Record_Unsafe.unsafeSet(key)(dict_3.sub($$get(ra))($$get(rb)))(dict_2.subRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb));
      }, SemiringRecord0: ($__unused) => $cse_10 };
    };
  };
  const ringRecordCons = ($a0) => ($a1) => ($a2) => ringRecordCons$u($a0, $a1, $a2);
  const negate = (dict_0) => {
    const $cse_12 = dict_0.Semiring0().zero;
    return (a) => dict_0.sub($cse_12)(a);
  };
  return { sub: sub, subRecord: subRecord, ringInt: ringInt, ringNumber: ringNumber, ringUnit: ringUnit, ringFn: ringFn, ringProxy: ringProxy, ringRecord: ringRecord, ringRecordNil: ringRecordNil, ringRecordCons: ringRecordCons, negate: negate, ringRecord$u: ringRecord$u, ringRecordCons$u: ringRecordCons$u, intSub: $foreign.intSub, numSub: $foreign.numSub, add: $m$Data_Semiring.add, mul: $m$Data_Semiring.mul, one: $m$Data_Semiring.one, zero: $m$Data_Semiring.zero };
})();

const $m$Data_Ord = (() => {
  const $foreign = (() => {
    var unsafeCompareImpl = function (lt) {
      return function (eq) {
        return function (gt) {
          return function (x) {
            return function (y) {
              return x < y ? lt : x === y ? eq : gt;
            };
          };
        };
      };
    };

    const ordBooleanImpl = unsafeCompareImpl;
    const ordIntImpl = unsafeCompareImpl;
    const ordNumberImpl = unsafeCompareImpl;
    const ordStringImpl = unsafeCompareImpl;
    const ordCharImpl = unsafeCompareImpl;

    const ordArrayImpl = function (f) {
      return function (xs) {
        return function (ys) {
          var i = 0;
          var xlen = xs.length;
          var ylen = ys.length;
          while (i < xlen && i < ylen) {
            var x = xs[i];
            var y = ys[i];
            var o = f(x)(y);
            if (o !== 0) {
              return o;
            }
            i++;
          }
          if (xlen === ylen) {
            return 0;
          } else if (xlen > ylen) {
            return -1;
          } else {
            return 1;
          }
        };
      };
    };

    return { ordBooleanImpl: ordBooleanImpl, ordIntImpl: ordIntImpl, ordNumberImpl: ordNumberImpl, ordStringImpl: ordStringImpl, ordCharImpl: ordCharImpl, ordArrayImpl: ordArrayImpl };
  })();
  const compare = (dict) => dict.compare;
  const compare1 = (dict) => dict.compare1;
  const compareRecord = (dict) => dict.compareRecord;
  const ordBoolean = { compare: ($x) => ($y) => $x < $y ? $m$Data_Ordering.LT : $x === $y ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT, Eq0: ($__unused) => $m$Data_Eq.eqBoolean };
  const ordInt = { compare: ($x) => ($y) => $x < $y ? $m$Data_Ordering.LT : $x === $y ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT, Eq0: ($__unused) => $m$Data_Eq.eqInt };
  const ordNumber = { compare: ($x) => ($y) => $x < $y ? $m$Data_Ordering.LT : $x === $y ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT, Eq0: ($__unused) => $m$Data_Eq.eqNumber };
  const ordString = { compare: ($x) => ($y) => $x < $y ? $m$Data_Ordering.LT : $x === $y ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT, Eq0: ($__unused) => $m$Data_Eq.eqString };
  const ordChar = { compare: ($x) => ($y) => $x < $y ? $m$Data_Ordering.LT : $x === $y ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT, Eq0: ($__unused) => $m$Data_Eq.eqChar };
  const ordUnit = { compare: (_unused0) => (_unused1) => $m$Data_Ordering.EQ, Eq0: ($__unused) => $m$Data_Eq.eqUnit };
  const ordVoid = { compare: (_unused0) => (_unused1) => $m$Data_Ordering.EQ, Eq0: ($__unused) => $m$Data_Eq.eqVoid };
  const ordProxy = { compare: (_unused0) => (_unused1) => $m$Data_Ordering.EQ, Eq0: ($__unused) => $m$Data_Eq.eqProxy };
  const ordArray = (dict_0) => {
    const $0 = dict_0.Eq0();
    return { compare: (xs) => (ys) => {
      const $1 = $foreign.ordArrayImpl((x) => (y) => {
        const $1 = dict_0.compare(x)(y);
        if ($1 === 2 /* EQ */) {
          return 0;
        }
        if ($1 === 0 /* LT */) {
          return 1;
        }
        if ($1 === 1 /* GT */) {
          return -1;
        }
        $runtime.fail();
      })(xs)(ys);
      if (0 < $1) {
        return $m$Data_Ordering.LT;
      }
      if (0 === $1) {
        return $m$Data_Ordering.EQ;
      }
      return $m$Data_Ordering.GT;
    }, Eq0: ($__unused) => ({ eq: $m$Data_Eq.eqArrayImpl($0.eq) }) };
  };
  const ordOrdering = { compare: ($clause0) => ($clause1) => {
    if ($clause0 === 0 /* LT */) {
      if ($clause1 === 0 /* LT */) {
        return $m$Data_Ordering.EQ;
      }
      return $m$Data_Ordering.LT;
    }
    if ($clause0 === 2 /* EQ */) {
      if ($clause1 === 2 /* EQ */) {
        return $m$Data_Ordering.EQ;
      }
      if ($clause1 === 0 /* LT */) {
        return $m$Data_Ordering.GT;
      }
      if ($clause1 === 1 /* GT */) {
        return $m$Data_Ordering.LT;
      }
      $runtime.fail();
    }
    if ($clause0 === 1 /* GT */) {
      if ($clause1 === 1 /* GT */) {
        return $m$Data_Ordering.EQ;
      }
      return $m$Data_Ordering.GT;
    }
    $runtime.fail();
  }, Eq0: ($__unused) => $m$Data_Ordering.eqOrdering };
  const ord1Array = { compare1: (mdict_0) => (xs) => (ys) => {
    const $0 = $foreign.ordArrayImpl((x) => (y) => {
      const $0 = mdict_0.compare(x)(y);
      if ($0 === 2 /* EQ */) {
        return 0;
      }
      if ($0 === 0 /* LT */) {
        return 1;
      }
      if ($0 === 1 /* GT */) {
        return -1;
      }
      $runtime.fail();
    })(xs)(ys);
    if (0 < $0) {
      return $m$Data_Ordering.LT;
    }
    if (0 === $0) {
      return $m$Data_Ordering.EQ;
    }
    return $m$Data_Ordering.GT;
  }, Eq10: ($__unused) => $m$Data_Eq.eq1Array };
  const ordRecordNil = { compareRecord: (_unused0) => (_unused1) => (_unused2) => $m$Data_Ordering.EQ, EqRecord0: ($__unused) => $m$Data_Eq.eqRowNil };
  const ordRecordCons = (dict_0) => {
    const $cse_4 = $m$Data_Eq.eqRowCons(dict_0.EqRecord0());
    return (dict_1) => {
      const $cse_5 = $cse_4(dict_1);
      return (dict_2) => {
        const $cse_6 = $cse_5(dict_2);
        return (dict_3) => {
          const $cse_8 = $cse_6(dict_3.Eq0());
          return { compareRecord: (_unused0) => (ra) => (rb) => {
            const key = dict_2.reflectSymbol($m$Type_$$Proxy.$$Proxy);
            const left = dict_3.compare($m$Record_Unsafe.unsafeGet(key)(ra))($m$Record_Unsafe.unsafeGet(key)(rb));
            if (!(left === 2 /* EQ */)) {
              return left;
            }
            return dict_0.compareRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb);
          }, EqRecord0: ($__unused) => $cse_8 };
        };
      };
    };
  };
  const ordRecord$u = (dict_0, dict_1) => {
    const $cse_11 = { eq: dict_1.EqRecord0().eqRecord($m$Type_$$Proxy.$$Proxy) };
    return { compare: dict_1.compareRecord($m$Type_$$Proxy.$$Proxy), Eq0: ($__unused) => $cse_11 };
  };
  const ordRecord = ($a0) => ($a1) => ordRecord$u($a0, $a1);
  const lessThan$u = (dict_0, a1, a2) => dict_0.compare(a1)(a2) === 0 /* LT */;
  const lessThan = ($a0) => ($a1) => ($a2) => lessThan$u($a0, $a1, $a2);
  const greaterThan$u = (dict_0, a1, a2) => dict_0.compare(a1)(a2) === 1 /* GT */;
  const greaterThan = ($a0) => ($a1) => ($a2) => greaterThan$u($a0, $a1, $a2);
  const lessThanOrEq$u = (dict_0, a1, a2) => !(dict_0.compare(a1)(a2) === 1 /* GT */);
  const lessThanOrEq = ($a0) => ($a1) => ($a2) => lessThanOrEq$u($a0, $a1, $a2);
  const greaterThanOrEq$u = (dict_0, a1, a2) => !(dict_0.compare(a1)(a2) === 0 /* LT */);
  const greaterThanOrEq = ($a0) => ($a1) => ($a2) => greaterThanOrEq$u($a0, $a1, $a2);
  const comparing$u = (dict_0, f, x, y) => dict_0.compare(f(x))(f(y));
  const comparing = ($a0) => ($a1) => ($a2) => ($a3) => comparing$u($a0, $a1, $a2, $a3);
  const min$u = (dict_0, x, y) => {
    const $0 = dict_0.compare(x)(y);
    if ($0 === 0 /* LT */) {
      return x;
    }
    if ($0 === 2 /* EQ */) {
      return x;
    }
    if ($0 === 1 /* GT */) {
      return y;
    }
    $runtime.fail();
  };
  const min = ($a0) => ($a1) => ($a2) => min$u($a0, $a1, $a2);
  const max$u = (dict_0, x, y) => {
    const $0 = dict_0.compare(x)(y);
    if ($0 === 0 /* LT */) {
      return y;
    }
    if ($0 === 2 /* EQ */) {
      return x;
    }
    if ($0 === 1 /* GT */) {
      return x;
    }
    $runtime.fail();
  };
  const max = ($a0) => ($a1) => ($a2) => max$u($a0, $a1, $a2);
  const clamp$u = (dict_0, low, hi, x) => {
    const $0 = dict_0.compare(low)(x);
    const $1 = (() => {
      if ($0 === 0 /* LT */) {
        return x;
      }
      if ($0 === 2 /* EQ */) {
        return low;
      }
      if ($0 === 1 /* GT */) {
        return low;
      }
      $runtime.fail();
    })();
    const $2 = dict_0.compare(hi)($1);
    if ($2 === 0 /* LT */) {
      return hi;
    }
    if ($2 === 2 /* EQ */) {
      return hi;
    }
    if ($2 === 1 /* GT */) {
      return $1;
    }
    $runtime.fail();
  };
  const clamp = ($a0) => ($a1) => ($a2) => ($a3) => clamp$u($a0, $a1, $a2, $a3);
  const between$u = (dict_0, low, hi, x) => {
    if (dict_0.compare(x)(low) === 0 /* LT */) {
      return false;
    }
    return !(dict_0.compare(x)(hi) === 1 /* GT */);
  };
  const between = ($a0) => ($a1) => ($a2) => ($a3) => between$u($a0, $a1, $a2, $a3);
  const abs$u = (dict_0, dict_1) => {
    const $cse_13 = dict_1.Semiring0().zero;
    return (x) => {
      if (!(dict_0.compare(x)($cse_13) === 0 /* LT */)) {
        return x;
      }
      return dict_1.sub(dict_1.Semiring0().zero)(x);
    };
  };
  const abs = ($a0) => ($a1) => abs$u($a0, $a1);
  const signum$u = (dict_0, dict_1) => {
    const $cse_14 = dict_1.Semiring0();
    const $cse_15 = $cse_14.zero;
    const $cse_16 = $cse_14.one;
    return (x) => {
      if (dict_0.compare(x)($cse_15) === 0 /* LT */) {
        return dict_1.sub(dict_1.Semiring0().zero)($cse_16);
      }
      if (dict_0.compare(x)($cse_15) === 1 /* GT */) {
        return $cse_16;
      }
      return x;
    };
  };
  const signum = ($a0) => ($a1) => signum$u($a0, $a1);
  return { compare: compare, compare1: compare1, compareRecord: compareRecord, ordBoolean: ordBoolean, ordInt: ordInt, ordNumber: ordNumber, ordString: ordString, ordChar: ordChar, ordUnit: ordUnit, ordVoid: ordVoid, ordProxy: ordProxy, ordArray: ordArray, ordOrdering: ordOrdering, ord1Array: ord1Array, ordRecordNil: ordRecordNil, ordRecordCons: ordRecordCons, ordRecord: ordRecord, lessThan: lessThan, greaterThan: greaterThan, lessThanOrEq: lessThanOrEq, greaterThanOrEq: greaterThanOrEq, comparing: comparing, min: min, max: max, clamp: clamp, between: between, abs: abs, signum: signum, ordRecord$u: ordRecord$u, lessThan$u: lessThan$u, greaterThan$u: greaterThan$u, lessThanOrEq$u: lessThanOrEq$u, greaterThanOrEq$u: greaterThanOrEq$u, comparing$u: comparing$u, min$u: min$u, max$u: max$u, clamp$u: clamp$u, between$u: between$u, abs$u: abs$u, signum$u: signum$u, ordArrayImpl: $foreign.ordArrayImpl, ordBooleanImpl: $foreign.ordBooleanImpl, ordCharImpl: $foreign.ordCharImpl, ordIntImpl: $foreign.ordIntImpl, ordNumberImpl: $foreign.ordNumberImpl, ordStringImpl: $foreign.ordStringImpl, EQ: $m$Data_Ordering.EQ, GT: $m$Data_Ordering.GT, LT: $m$Data_Ordering.LT };
})();

const $m$Data_$$Function = (() => {
  const flip$u = (f, b, a) => f(a)(b);
  const flip = ($a0) => ($a1) => ($a2) => flip$u($a0, $a1, $a2);
  const const$u = (a, _unused0) => a;
  const $$const = ($a0) => ($a1) => const$u($a0, $a1);
  const apply$u = (f, x) => f(x);
  const apply = ($a0) => ($a1) => apply$u($a0, $a1);
  const applyFlipped$u = (x, f) => f(x);
  const applyFlipped = ($a0) => ($a1) => applyFlipped$u($a0, $a1);
  const applyN = (f) => {
    const go$u = (go$a0$copy, go$a1$copy) => {
      let go$a0 = go$a0$copy, go$a1 = go$a1$copy;
      while (true) {
        const n = go$a0, acc = go$a1;
        if (n <= 0) {
          return acc;
        }
        go$a0 = n - 1 | 0;
        go$a1 = f(acc);
      }
    };
    const go = ($a0) => ($a1) => go$u($a0, $a1);
    return go;
  };
  const on$u = (f, g, x, y) => f(g(x))(g(y));
  const on = ($a0) => ($a1) => ($a2) => ($a3) => on$u($a0, $a1, $a2, $a3);
  return { flip: flip, $$const: $$const, apply: apply, applyFlipped: applyFlipped, applyN: applyN, on: on, flip$u: flip$u, const$u: const$u, apply$u: apply$u, applyFlipped$u: applyFlipped$u, on$u: on$u, compose: $m$Control_Category.compose, identity: $m$Control_Category.identity };
})();

const $m$Data_Functor = (() => {
  const $foreign = (() => {
    const arrayMap = function (f) {
      return function (arr) {
        var l = arr.length;
        var result = new Array(l);
        for (var i = 0; i < l; i++) {
          result[i] = f(arr[i]);
        }
        return result;
      };
    };

    return { arrayMap: arrayMap };
  })();
  const map = (dict) => dict.map;
  const functorFn = { map: (f) => (g) => (x) => f(g(x)) };
  const functorArray = { map: $foreign.arrayMap };
  const functorProxy = { map: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy };
  const mapFlipped$u = (dict_0, fa, f) => dict_0.map(f)(fa);
  const mapFlipped = ($a0) => ($a1) => ($a2) => mapFlipped$u($a0, $a1, $a2);
  const $$void = (dict_0) => dict_0.map((_unused0) => undefined);
  const voidRight$u = (dict_0, x) => dict_0.map((_unused0) => x);
  const voidRight = ($a0) => ($a1) => voidRight$u($a0, $a1);
  const voidLeft$u = (dict_0, f, x) => dict_0.map((_unused0) => x)(f);
  const voidLeft = ($a0) => ($a1) => ($a2) => voidLeft$u($a0, $a1, $a2);
  const flap$u = (dict_0, ff, x) => dict_0.map((f) => f(x))(ff);
  const flap = ($a0) => ($a1) => ($a2) => flap$u($a0, $a1, $a2);
  return { map: map, functorFn: functorFn, functorArray: functorArray, functorProxy: functorProxy, mapFlipped: mapFlipped, $$void: $$void, voidRight: voidRight, voidLeft: voidLeft, flap: flap, mapFlipped$u: mapFlipped$u, voidRight$u: voidRight$u, voidLeft$u: voidLeft$u, flap$u: flap$u, arrayMap: $foreign.arrayMap };
})();

const $m$Control_Alt = (() => {
  const alt = (dict) => dict.alt;
  const altArray = { alt: $m$Data_Semigroup.concatArray, Functor0: ($__unused) => $m$Data_Functor.functorArray };
  return { alt: alt, altArray: altArray, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Control_Apply = (() => {
  const $foreign = (() => {
    const arrayApply = function (fs) {
      return function (xs) {
        var l = fs.length;
        var k = xs.length;
        var result = new Array(l*k);
        var n = 0;
        for (var i = 0; i < l; i++) {
          var f = fs[i];
          for (var j = 0; j < k; j++) {
            result[n++] = f(xs[j]);
          }
        }
        return result;
      };
    };

    return { arrayApply: arrayApply };
  })();
  const apply = (dict) => dict.apply;
  const applyFn = { apply: (f) => (g) => (x) => f(x)(g(x)), Functor0: ($__unused) => $m$Data_Functor.functorFn };
  const applyArray = { apply: $foreign.arrayApply, Functor0: ($__unused) => $m$Data_Functor.functorArray };
  const applyProxy = { apply: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy, Functor0: ($__unused) => $m$Data_Functor.functorProxy };
  const applyFirst = (dict_0) => {
    const $cse_0 = dict_0.Functor0();
    return (a) => (b) => dict_0.apply($cse_0.map($m$Data_$$Function.$$const)(a))(b);
  };
  const applySecond = (dict_0) => {
    const $cse_1 = dict_0.Functor0();
    return (a) => (b) => dict_0.apply($cse_1.map((_unused0) => (x) => x)(a))(b);
  };
  const lift2 = (dict_0) => {
    const $cse_2 = dict_0.Functor0();
    return (f) => (a) => (b) => dict_0.apply($cse_2.map(f)(a))(b);
  };
  const lift3 = (dict_0) => {
    const $cse_3 = dict_0.Functor0();
    return (f) => (a) => (b) => (c) => dict_0.apply(dict_0.apply($cse_3.map(f)(a))(b))(c);
  };
  const lift4 = (dict_0) => {
    const $cse_4 = dict_0.Functor0();
    return (f) => (a) => (b) => (c) => (d) => dict_0.apply(dict_0.apply(dict_0.apply($cse_4.map(f)(a))(b))(c))(d);
  };
  const lift5 = (dict_0) => {
    const $cse_5 = dict_0.Functor0();
    return (f) => (a) => (b) => (c) => (d) => (e) => dict_0.apply(dict_0.apply(dict_0.apply(dict_0.apply($cse_5.map(f)(a))(b))(c))(d))(e);
  };
  return { apply: apply, applyFn: applyFn, applyArray: applyArray, applyProxy: applyProxy, applyFirst: applyFirst, applySecond: applySecond, lift2: lift2, lift3: lift3, lift4: lift4, lift5: lift5, arrayApply: $foreign.arrayApply, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Control_Applicative = (() => {
  const pure = (dict) => dict.pure;
  const applicativeFn = { pure: (x) => (_unused0) => x, Apply0: ($__unused) => $m$Control_Apply.applyFn };
  const applicativeArray = { pure: (x) => [x], Apply0: ($__unused) => $m$Control_Apply.applyArray };
  const applicativeProxy = { pure: (_unused0) => $m$Type_$$Proxy.$$Proxy, Apply0: ($__unused) => $m$Control_Apply.applyProxy };
  const liftA1 = (dict_0) => {
    const $cse_0 = dict_0.Apply0();
    return (f) => (a) => $cse_0.apply(dict_0.pure(f))(a);
  };
  const when$u = (dict_0, $clause0, $clause1) => {
    if ($clause0) {
      return $clause1;
    }
    return dict_0.pure();
  };
  const when = ($a0) => ($a1) => ($a2) => when$u($a0, $a1, $a2);
  const unless$u = (dict_0, $clause0, $clause1) => {
    if (!$clause0) {
      return $clause1;
    }
    if ($clause0) {
      return dict_0.pure();
    }
    $runtime.fail();
  };
  const unless = ($a0) => ($a1) => ($a2) => unless$u($a0, $a1, $a2);
  return { pure: pure, applicativeFn: applicativeFn, applicativeArray: applicativeArray, applicativeProxy: applicativeProxy, liftA1: liftA1, when: when, unless: unless, when$u: when$u, unless$u: unless$u, apply: $m$Control_Apply.apply, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Control_Plus = (() => {
  const empty = (dict) => dict.empty;
  const plusArray = { empty: [], Alt0: ($__unused) => $m$Control_Alt.altArray };
  return { empty: empty, plusArray: plusArray, alt: $m$Control_Alt.alt, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Control_Alternative = (() => {
  const alternativeArray = { Applicative0: ($__unused) => $m$Control_Applicative.applicativeArray, Plus1: ($__unused) => $m$Control_Plus.plusArray };
  const guard = (dict_0) => {
    const $cse_0 = dict_0.Applicative0();
    const $cse_2 = dict_0.Plus1().empty;
    return ($clause0) => {
      if ($clause0) {
        return $cse_0.pure();
      }
      return $cse_2;
    };
  };
  return { alternativeArray: alternativeArray, guard: guard, alt: $m$Control_Alt.alt, liftA1: $m$Control_Applicative.liftA1, pure: $m$Control_Applicative.pure, unless: $m$Control_Applicative.unless, when: $m$Control_Applicative.when, apply: $m$Control_Apply.apply, empty: $m$Control_Plus.empty, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Control_Bind = (() => {
  const $foreign = (() => {
    const arrayBind =
      typeof Array.prototype.flatMap === "function"
        ? function (arr) {
          return function (f) {
            return arr.flatMap(f);
          };
        }
        : function (arr) {
          return function (f) {
            var result = [];
            var l = arr.length;
            for (var i = 0; i < l; i++) {
              var xs = f(arr[i]);
              var k = xs.length;
              for (var j = 0; j < k; j++) {
                result.push(xs[j]);
              }
            }
            return result;
          };
        };

    return { arrayBind: arrayBind };
  })();
  const bind = (dict) => dict.bind;
  const discard = (dict) => dict.discard;
  const bindFn = { bind: (m) => (f) => (x) => f(m(x))(x), Apply0: ($__unused) => $m$Control_Apply.applyFn };
  const bindArray = { bind: $foreign.arrayBind, Apply0: ($__unused) => $m$Control_Apply.applyArray };
  const bindProxy = { bind: (_unused0) => (_unused1) => $m$Type_$$Proxy.$$Proxy, Apply0: ($__unused) => $m$Control_Apply.applyProxy };
  const discardUnit = { discard: (mdict_0) => mdict_0.bind };
  const discardProxy = { discard: (mdict_0) => mdict_0.bind };
  const bindFlipped$u = (dict_0, b, a) => dict_0.bind(a)(b);
  const bindFlipped = ($a0) => ($a1) => ($a2) => bindFlipped$u($a0, $a1, $a2);
  const join$u = (dict_0, m) => dict_0.bind(m)((x) => x);
  const join = ($a0) => ($a1) => join$u($a0, $a1);
  const composeKleisli$u = (dict_0, f, g, a) => dict_0.bind(f(a))(g);
  const composeKleisli = ($a0) => ($a1) => ($a2) => ($a3) => composeKleisli$u($a0, $a1, $a2, $a3);
  const composeKleisliFlipped$u = (dict_0, f, g, a) => dict_0.bind(g(a))(f);
  const composeKleisliFlipped = ($a0) => ($a1) => ($a2) => ($a3) => composeKleisliFlipped$u($a0, $a1, $a2, $a3);
  const ifM$u = (dict_0, cond, t, f) => dict_0.bind(cond)((cond$p) => {
    if (cond$p) {
      return t;
    }
    return f;
  });
  const ifM = ($a0) => ($a1) => ($a2) => ($a3) => ifM$u($a0, $a1, $a2, $a3);
  return { bind: bind, discard: discard, bindFn: bindFn, bindArray: bindArray, bindProxy: bindProxy, discardUnit: discardUnit, discardProxy: discardProxy, bindFlipped: bindFlipped, join: join, composeKleisli: composeKleisli, composeKleisliFlipped: composeKleisliFlipped, ifM: ifM, bindFlipped$u: bindFlipped$u, join$u: join$u, composeKleisli$u: composeKleisli$u, composeKleisliFlipped$u: composeKleisliFlipped$u, ifM$u: ifM$u, arrayBind: $foreign.arrayBind, liftA1: $m$Control_Applicative.liftA1, pure: $m$Control_Applicative.pure, unless: $m$Control_Applicative.unless, when: $m$Control_Applicative.when, apply: $m$Control_Apply.apply, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Control_Extend = (() => {
  const $foreign = (() => {
    const arrayExtend = function(f) {
      return function(xs) {
        return xs.map(function (_, i, xs) {
          return f(xs.slice(i));
        });
      };
    };

    return { arrayExtend: arrayExtend };
  })();
  const extend = (dict) => dict.extend;
  const extendFn = (dict_0) => ({ extend: (f) => (g) => (w) => f((w$p) => g(dict_0.append(w)(w$p))), Functor0: ($__unused) => $m$Data_Functor.functorFn });
  const extendArray = { extend: $foreign.arrayExtend, Functor0: ($__unused) => $m$Data_Functor.functorArray };
  const extendFlipped$u = (dict_0, w, f) => dict_0.extend(f)(w);
  const extendFlipped = ($a0) => ($a1) => ($a2) => extendFlipped$u($a0, $a1, $a2);
  const composeCoKleisli$u = (dict_0, f, g, w) => g(dict_0.extend(f)(w));
  const composeCoKleisli = ($a0) => ($a1) => ($a2) => ($a3) => composeCoKleisli$u($a0, $a1, $a2, $a3);
  const composeCoKleisliFlipped$u = (dict_0, f, g, w) => f(dict_0.extend(g)(w));
  const composeCoKleisliFlipped = ($a0) => ($a1) => ($a2) => ($a3) => composeCoKleisliFlipped$u($a0, $a1, $a2, $a3);
  const duplicate = (dict_0) => dict_0.extend((x) => x);
  return { extend: extend, extendFn: extendFn, extendArray: extendArray, extendFlipped: extendFlipped, composeCoKleisli: composeCoKleisli, composeCoKleisliFlipped: composeCoKleisliFlipped, duplicate: duplicate, extendFlipped$u: extendFlipped$u, composeCoKleisli$u: composeCoKleisli$u, composeCoKleisliFlipped$u: composeCoKleisliFlipped$u, arrayExtend: $foreign.arrayExtend, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Control_Comonad = (() => {
  const extract = (dict) => dict.extract;
  return { extract: extract, duplicate: $m$Control_Extend.duplicate, extend: $m$Control_Extend.extend, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Control_Lazy = (() => {
  const defer = (dict) => dict.defer;
  const lazyFn = { defer: (f) => (x) => f()(x) };
  const lazyUnit = { defer: (_unused0) => undefined };
  const fix$u = (dict_0, f) => {
    const go$lazy = $runtime.binding("go", () => dict_0.defer((_unused2) => f(go$lazy())));
    const go = go$lazy();
    return go;
  };
  const fix = ($a0) => ($a1) => fix$u($a0, $a1);
  return { defer: defer, lazyFn: lazyFn, lazyUnit: lazyUnit, fix: fix, fix$u: fix$u };
})();

const $m$Control_Monad = (() => {
  const monadFn = { Applicative0: ($__unused) => $m$Control_Applicative.applicativeFn, Bind1: ($__unused) => $m$Control_Bind.bindFn };
  const monadArray = { Applicative0: ($__unused) => $m$Control_Applicative.applicativeArray, Bind1: ($__unused) => $m$Control_Bind.bindArray };
  const monadProxy = { Applicative0: ($__unused) => $m$Control_Applicative.applicativeProxy, Bind1: ($__unused) => $m$Control_Bind.bindProxy };
  const liftM1 = (dict_0) => {
    const $cse_0 = dict_0.Bind1();
    const $cse_1 = dict_0.Applicative0();
    return (f) => (a) => $cse_0.bind(a)((a$p) => $cse_1.pure(f(a$p)));
  };
  const whenM = (dict_0) => {
    const $cse_2 = dict_0.Bind1();
    const $cse_3 = dict_0.Applicative0();
    return (mb) => (m) => $cse_2.bind(mb)((b) => {
      if (b) {
        return m;
      }
      return $cse_3.pure();
    });
  };
  const unlessM = (dict_0) => {
    const $cse_4 = dict_0.Bind1();
    const $cse_5 = dict_0.Applicative0();
    return (mb) => (m) => $cse_4.bind(mb)((b) => {
      if (!b) {
        return m;
      }
      if (b) {
        return $cse_5.pure();
      }
      $runtime.fail();
    });
  };
  const ap = (dict_0) => {
    const $cse_6 = dict_0.Bind1();
    const $cse_7 = dict_0.Applicative0();
    return (f) => (a) => $cse_6.bind(f)((f$p) => $cse_6.bind(a)((a$p) => $cse_7.pure(f$p(a$p))));
  };
  return { monadFn: monadFn, monadArray: monadArray, monadProxy: monadProxy, liftM1: liftM1, whenM: whenM, unlessM: unlessM, ap: ap, liftA1: $m$Control_Applicative.liftA1, pure: $m$Control_Applicative.pure, unless: $m$Control_Applicative.unless, when: $m$Control_Applicative.when, apply: $m$Control_Apply.apply, bind: $m$Control_Bind.bind, ifM: $m$Control_Bind.ifM, join: $m$Control_Bind.join, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Data_BooleanAlgebra = (() => {
  const booleanAlgebraBoolean = { HeytingAlgebra0: ($__unused) => $m$Data_HeytingAlgebra.heytingAlgebraBoolean };
  const booleanAlgebraUnit = { HeytingAlgebra0: ($__unused) => $m$Data_HeytingAlgebra.heytingAlgebraUnit };
  const booleanAlgebraFn = (dict_0) => {
    const $0 = dict_0.HeytingAlgebra0();
    const $cse_0 = $0.ff;
    const $cse_1 = $0.tt;
    const $cse_1$1 = { ff: (_unused0) => $cse_0, tt: (_unused0) => $cse_1, implies: (f) => (g) => (a) => $0.implies(f(a))(g(a)), conj: (f) => (g) => (a) => $0.conj(f(a))(g(a)), disj: (f) => (g) => (a) => $0.disj(f(a))(g(a)), not: (f) => (a) => $0.not(f(a)) };
    return { HeytingAlgebra0: ($__unused) => $cse_1$1 };
  };
  const booleanAlgebraRecord$u = (dict_0, dict_1) => {
    const $0 = dict_1.HeytingAlgebraRecord0();
    const $cse_4 = { ff: $0.ffRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy), tt: $0.ttRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy), implies: $0.impliesRecord($m$Type_$$Proxy.$$Proxy), conj: $0.conjRecord($m$Type_$$Proxy.$$Proxy), disj: $0.disjRecord($m$Type_$$Proxy.$$Proxy), not: $0.notRecord($m$Type_$$Proxy.$$Proxy) };
    return { HeytingAlgebra0: ($__unused) => $cse_4 };
  };
  const booleanAlgebraRecord = ($a0) => ($a1) => booleanAlgebraRecord$u($a0, $a1);
  const booleanAlgebraProxy = { HeytingAlgebra0: ($__unused) => $m$Data_HeytingAlgebra.heytingAlgebraProxy };
  const booleanAlgebraRecordNil = { HeytingAlgebraRecord0: ($__unused) => $m$Data_HeytingAlgebra.heytingAlgebraRecordNil };
  const booleanAlgebraRecordCons$u = (dict_0, dict_1, dict_2) => {
    const $cse_8 = $m$Data_HeytingAlgebra.heytingAlgebraRecordCons(dict_0)(dict_1)(dict_2.HeytingAlgebraRecord0());
    return (dict_3) => {
      const $cse_10 = $cse_8(dict_3.HeytingAlgebra0());
      return { HeytingAlgebraRecord0: ($__unused) => $cse_10 };
    };
  };
  const booleanAlgebraRecordCons = ($a0) => ($a1) => ($a2) => booleanAlgebraRecordCons$u($a0, $a1, $a2);
  return { booleanAlgebraBoolean: booleanAlgebraBoolean, booleanAlgebraUnit: booleanAlgebraUnit, booleanAlgebraFn: booleanAlgebraFn, booleanAlgebraRecord: booleanAlgebraRecord, booleanAlgebraProxy: booleanAlgebraProxy, booleanAlgebraRecordNil: booleanAlgebraRecordNil, booleanAlgebraRecordCons: booleanAlgebraRecordCons, booleanAlgebraRecord$u: booleanAlgebraRecord$u, booleanAlgebraRecordCons$u: booleanAlgebraRecordCons$u, conj: $m$Data_HeytingAlgebra.conj, disj: $m$Data_HeytingAlgebra.disj, ff: $m$Data_HeytingAlgebra.ff, implies: $m$Data_HeytingAlgebra.implies, not: $m$Data_HeytingAlgebra.not, tt: $m$Data_HeytingAlgebra.tt };
})();

const $m$Data_Bounded = (() => {
  const $foreign = (() => {
    const topInt = 2147483647;
    const bottomInt = -2147483648;

    const topChar = String.fromCharCode(65535);
    const bottomChar = String.fromCharCode(0);

    const topNumber = Number.POSITIVE_INFINITY;
    const bottomNumber = Number.NEGATIVE_INFINITY;

    return { topInt: topInt, bottomInt: bottomInt, topChar: topChar, bottomChar: bottomChar, topNumber: topNumber, bottomNumber: bottomNumber };
  })();
  const top = (dict) => dict.top;
  const bottom = (dict) => dict.bottom;
  const topRecord = (dict) => dict.topRecord;
  const bottomRecord = (dict) => dict.bottomRecord;
  const boundedBoolean = { top: true, bottom: false, Ord0: ($__unused) => $m$Data_Ord.ordBoolean };
  const boundedInt = { top: 2147483647, bottom: -2147483648, Ord0: ($__unused) => $m$Data_Ord.ordInt };
  const boundedChar = { top: "￿", bottom: "\u0000", Ord0: ($__unused) => $m$Data_Ord.ordChar };
  const boundedOrdering = { top: $m$Data_Ordering.GT, bottom: $m$Data_Ordering.LT, Ord0: ($__unused) => $m$Data_Ord.ordOrdering };
  const boundedUnit = { top: undefined, bottom: undefined, Ord0: ($__unused) => $m$Data_Ord.ordUnit };
  const boundedNumber = { top: Infinity, bottom: -Infinity, Ord0: ($__unused) => $m$Data_Ord.ordNumber };
  const boundedProxy = { top: $m$Type_$$Proxy.$$Proxy, bottom: $m$Type_$$Proxy.$$Proxy, Ord0: ($__unused) => $m$Data_Ord.ordProxy };
  const boundedRecordNil = { topRecord: (_unused0) => (_unused1) => ({}), bottomRecord: (_unused0) => (_unused1) => ({}), OrdRecord0: ($__unused) => $m$Data_Ord.ordRecordNil };
  const boundedRecordCons$u = (dict_0, dict_1) => {
    const $cse_0 = dict_1.top;
    const $cse_1 = dict_1.bottom;
    const $cse_6 = dict_1.Ord0();
    return (dict_2) => (dict_3) => (dict_4) => {
      const $0 = dict_4.OrdRecord0();
      const $1 = $0.EqRecord0();
      const $2 = $cse_6.Eq0();
      const $cse_8 = { eqRecord: (_unused0) => (ra) => (rb) => {
        const $$get = $m$Record_Unsafe.unsafeGet(dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy));
        return $2.eq($$get(ra))($$get(rb)) && $1.eqRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb);
      } };
      const $cse_7 = { compareRecord: (_unused0) => (ra) => (rb) => {
        const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
        const left = $cse_6.compare($m$Record_Unsafe.unsafeGet(key)(ra))($m$Record_Unsafe.unsafeGet(key)(rb));
        if (!(left === 2 /* EQ */)) {
          return left;
        }
        return $0.compareRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb);
      }, EqRecord0: ($__unused) => $cse_8 };
      return { topRecord: (_unused0) => (rowProxy) => $m$Record_Unsafe.unsafeSet(dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy))($cse_0)(dict_4.topRecord($m$Type_$$Proxy.$$Proxy)(rowProxy)), bottomRecord: (_unused0) => (rowProxy) => $m$Record_Unsafe.unsafeSet(dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy))($cse_1)(dict_4.bottomRecord($m$Type_$$Proxy.$$Proxy)(rowProxy)), OrdRecord0: ($__unused) => $cse_7 };
    };
  };
  const boundedRecordCons = ($a0) => ($a1) => boundedRecordCons$u($a0, $a1);
  const boundedRecord$u = (dict_0, dict_1) => {
    const $0 = dict_1.OrdRecord0();
    const $cse_11 = { eq: $0.EqRecord0().eqRecord($m$Type_$$Proxy.$$Proxy) };
    const $cse_10 = { compare: $0.compareRecord($m$Type_$$Proxy.$$Proxy), Eq0: ($__unused) => $cse_11 };
    return { top: dict_1.topRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy), bottom: dict_1.bottomRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy), Ord0: ($__unused) => $cse_10 };
  };
  const boundedRecord = ($a0) => ($a1) => boundedRecord$u($a0, $a1);
  return { top: top, bottom: bottom, topRecord: topRecord, bottomRecord: bottomRecord, boundedBoolean: boundedBoolean, boundedInt: boundedInt, boundedChar: boundedChar, boundedOrdering: boundedOrdering, boundedUnit: boundedUnit, boundedNumber: boundedNumber, boundedProxy: boundedProxy, boundedRecordNil: boundedRecordNil, boundedRecordCons: boundedRecordCons, boundedRecord: boundedRecord, boundedRecordCons$u: boundedRecordCons$u, boundedRecord$u: boundedRecord$u, bottomChar: $foreign.bottomChar, bottomInt: $foreign.bottomInt, bottomNumber: $foreign.bottomNumber, topChar: $foreign.topChar, topInt: $foreign.topInt, topNumber: $foreign.topNumber, EQ: $m$Data_Ord.EQ, GT: $m$Data_Ord.GT, LT: $m$Data_Ord.LT, compare: $m$Data_Ord.compare };
})();

const $m$Data_CommutativeRing = (() => {
  const commutativeRingInt = { Ring0: ($__unused) => $m$Data_Ring.ringInt };
  const commutativeRingNumber = { Ring0: ($__unused) => $m$Data_Ring.ringNumber };
  const commutativeRingUnit = { Ring0: ($__unused) => $m$Data_Ring.ringUnit };
  const commutativeRingFn = (dict_0) => {
    const $cse_1 = $m$Data_Ring.ringFn(dict_0.Ring0());
    return { Ring0: ($__unused) => $cse_1 };
  };
  const commutativeRingRecord$u = (dict_0, dict_1) => {
    const $0 = dict_1.RingRecord0();
    const $1 = $0.SemiringRecord0();
    const $cse_4 = { add: $1.addRecord($m$Type_$$Proxy.$$Proxy), zero: $1.zeroRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy), mul: $1.mulRecord($m$Type_$$Proxy.$$Proxy), one: $1.oneRecord($m$Type_$$Proxy.$$Proxy)($m$Type_$$Proxy.$$Proxy) };
    const $cse_4$1 = { sub: $0.subRecord($m$Type_$$Proxy.$$Proxy), Semiring0: ($__unused) => $cse_4 };
    return { Ring0: ($__unused) => $cse_4$1 };
  };
  const commutativeRingRecord = ($a0) => ($a1) => commutativeRingRecord$u($a0, $a1);
  const commutativeRingProxy = { Ring0: ($__unused) => $m$Data_Ring.ringProxy };
  const commutativeRingRecordNil = { RingRecord0: ($__unused) => $m$Data_Ring.ringRecordNil };
  const commutativeRingRecordCons$u = (dict_0, dict_1, dict_2) => {
    const $cse_8 = $m$Data_Ring.ringRecordCons$u(dict_0, dict_1, dict_2.RingRecord0());
    return (dict_3) => {
      const $cse_10 = $cse_8(dict_3.Ring0());
      return { RingRecord0: ($__unused) => $cse_10 };
    };
  };
  const commutativeRingRecordCons = ($a0) => ($a1) => ($a2) => commutativeRingRecordCons$u($a0, $a1, $a2);
  return { commutativeRingInt: commutativeRingInt, commutativeRingNumber: commutativeRingNumber, commutativeRingUnit: commutativeRingUnit, commutativeRingFn: commutativeRingFn, commutativeRingRecord: commutativeRingRecord, commutativeRingProxy: commutativeRingProxy, commutativeRingRecordNil: commutativeRingRecordNil, commutativeRingRecordCons: commutativeRingRecordCons, commutativeRingRecord$u: commutativeRingRecord$u, commutativeRingRecordCons$u: commutativeRingRecordCons$u, add: $m$Data_Semiring.add, mul: $m$Data_Semiring.mul, one: $m$Data_Semiring.one, zero: $m$Data_Semiring.zero };
})();

const $m$Data_EuclideanRing = (() => {
  const $foreign = (() => {
    const intDegree = function (x) {
      return Math.min(Math.abs(x), 2147483647);
    };

    // See the Euclidean definition in
    // https://en.m.wikipedia.org/wiki/Modulo_operation.
    const intDiv = function (x) {
      return function (y) {
        if (y === 0) return 0;
        return y > 0 ? Math.floor(x / y) : -Math.floor(x / -y);
      };
    };

    const intMod = function (x) {
      return function (y) {
        if (y === 0) return 0;
        var yy = Math.abs(y);
        return ((x % yy) + yy) % yy;
      };
    };

    const numDiv = function (n1) {
      return function (n2) {
        return n1 / n2;
      };
    };

    return { intDegree: intDegree, intDiv: intDiv, intMod: intMod, numDiv: numDiv };
  })();
  const degree = (dict) => dict.degree;
  const div = (dict) => dict.div;
  const mod = (dict) => dict.mod;
  const euclideanRingInt = { degree: $foreign.intDegree, div: $foreign.intDiv, mod: $foreign.intMod, CommutativeRing0: ($__unused) => $m$Data_CommutativeRing.commutativeRingInt };
  const euclideanRingNumber = { degree: (_unused0) => 1, div: $foreign.numDiv, mod: (_unused0) => (_unused1) => 0.0, CommutativeRing0: ($__unused) => $m$Data_CommutativeRing.commutativeRingNumber };
  const gcd$u = (dict_0, dict_1) => {
    const $cse_3 = dict_1.CommutativeRing0().Ring0().Semiring0().zero;
    return (a) => (b) => {
      if (dict_0.eq(b)($cse_3)) {
        return a;
      }
      return gcd$u(dict_0, dict_1)(b)(dict_1.mod(a)(b));
    };
  };
  const gcd = ($a0) => ($a1) => gcd$u($a0, $a1);
  const lcm$u = (dict_0, dict_1) => {
    const $cse_6 = dict_1.CommutativeRing0().Ring0().Semiring0();
    const $cse_7 = $cse_6.zero;
    return (a) => (b) => {
      if (dict_0.eq(a)($cse_7) || dict_0.eq(b)($cse_7)) {
        return $cse_7;
      }
      return dict_1.div($cse_6.mul(a)(b))(dict_0.eq(b)(dict_1.CommutativeRing0().Ring0().Semiring0().zero) ? a : gcd$u(dict_0, dict_1)(b)(dict_1.mod(a)(b)));
    };
  };
  const lcm = ($a0) => ($a1) => lcm$u($a0, $a1);
  return { degree: degree, div: div, mod: mod, euclideanRingInt: euclideanRingInt, euclideanRingNumber: euclideanRingNumber, gcd: gcd, lcm: lcm, gcd$u: gcd$u, lcm$u: lcm$u, intDegree: $foreign.intDegree, intDiv: $foreign.intDiv, intMod: $foreign.intMod, numDiv: $foreign.numDiv, sub: $m$Data_Ring.sub, add: $m$Data_Semiring.add, mul: $m$Data_Semiring.mul, one: $m$Data_Semiring.one, zero: $m$Data_Semiring.zero };
})();

const $m$Data_DivisionRing = (() => {
  const recip = (dict) => dict.recip;
  const divisionringNumber = { recip: (x) => 1.0 / x, Ring0: ($__unused) => $m$Data_Ring.ringNumber };
  const leftDiv = (dict_0) => {
    const $cse_1 = dict_0.Ring0().Semiring0();
    return (a) => (b) => $cse_1.mul(dict_0.recip(b))(a);
  };
  const rightDiv = (dict_0) => {
    const $cse_3 = dict_0.Ring0().Semiring0();
    return (a) => (b) => $cse_3.mul(a)(dict_0.recip(b));
  };
  return { recip: recip, divisionringNumber: divisionringNumber, leftDiv: leftDiv, rightDiv: rightDiv, negate: $m$Data_Ring.negate, sub: $m$Data_Ring.sub, add: $m$Data_Semiring.add, mul: $m$Data_Semiring.mul, one: $m$Data_Semiring.one, zero: $m$Data_Semiring.zero };
})();

const $m$Data_Field = (() => {
  const field$u = (dict_0, dict_1) => ({ EuclideanRing0: ($__unused) => dict_0, DivisionRing1: ($__unused) => dict_1 });
  const field = ($a0) => ($a1) => field$u($a0, $a1);
  return { field: field, field$u: field$u, recip: $m$Data_DivisionRing.recip, degree: $m$Data_EuclideanRing.degree, div: $m$Data_EuclideanRing.div, gcd: $m$Data_EuclideanRing.gcd, lcm: $m$Data_EuclideanRing.lcm, mod: $m$Data_EuclideanRing.mod, negate: $m$Data_Ring.negate, sub: $m$Data_Ring.sub, add: $m$Data_Semiring.add, mul: $m$Data_Semiring.mul, one: $m$Data_Semiring.one, zero: $m$Data_Semiring.zero };
})();

const $m$Data_Monoid = (() => {
  const mempty = (dict) => dict.mempty;
  const memptyRecord = (dict) => dict.memptyRecord;
  const monoidUnit = { mempty: undefined, Semigroup0: ($__unused) => $m$Data_Semigroup.semigroupUnit };
  const monoidOrdering = { mempty: $m$Data_Ordering.EQ, Semigroup0: ($__unused) => $m$Data_Ordering.semigroupOrdering };
  const monoidFn = (dict_0) => {
    const $cse_0 = dict_0.mempty;
    const $0 = dict_0.Semigroup0();
    const $cse_2 = { append: (f) => (g) => (x) => $0.append(f(x))(g(x)) };
    return { mempty: (_unused0) => $cse_0, Semigroup0: ($__unused) => $cse_2 };
  };
  const monoidString = { mempty: "", Semigroup0: ($__unused) => $m$Data_Semigroup.semigroupString };
  const monoidArray = { mempty: [], Semigroup0: ($__unused) => $m$Data_Semigroup.semigroupArray };
  const monoidRecord$u = (dict_0, dict_1) => {
    const $cse_5 = { append: dict_1.SemigroupRecord0().appendRecord($m$Type_$$Proxy.$$Proxy) };
    return { mempty: dict_1.memptyRecord($m$Type_$$Proxy.$$Proxy), Semigroup0: ($__unused) => $cse_5 };
  };
  const monoidRecord = ($a0) => ($a1) => monoidRecord$u($a0, $a1);
  const monoidRecordNil = { memptyRecord: (_unused0) => ({}), SemigroupRecord0: ($__unused) => $m$Data_Semigroup.semigroupRecordNil };
  const monoidRecordCons$u = (dict_0, dict_1) => {
    const $cse_6 = dict_1.mempty;
    const $cse_11 = dict_1.Semigroup0();
    return (dict_2) => (dict_3) => {
      const $0 = dict_3.SemigroupRecord0();
      const $cse_12 = { appendRecord: (_unused0) => (ra) => (rb) => {
        const key = dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy);
        const $$get = $m$Record_Unsafe.unsafeGet(key);
        return $m$Record_Unsafe.unsafeSet(key)($cse_11.append($$get(ra))($$get(rb)))($0.appendRecord($m$Type_$$Proxy.$$Proxy)(ra)(rb));
      } };
      return { memptyRecord: (_unused0) => $m$Record_Unsafe.unsafeSet(dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy))($cse_6)(dict_3.memptyRecord($m$Type_$$Proxy.$$Proxy)), SemigroupRecord0: ($__unused) => $cse_12 };
    };
  };
  const monoidRecordCons = ($a0) => ($a1) => monoidRecordCons$u($a0, $a1);
  const power = (dict_0) => {
    const $cse_13 = dict_0.mempty;
    const $cse_14 = dict_0.Semigroup0();
    return (x) => {
      const go = (p) => {
        if (p <= 0) {
          return $cse_13;
        }
        if (p === 1) {
          return x;
        }
        if ((p & 1) === 0) {
          const x$p = go(p >> 1);
          return $cse_14.append(x$p)(x$p);
        }
        const x$p = go(p >> 1);
        return $cse_14.append(x$p)($cse_14.append(x$p)(x));
      };
      return go;
    };
  };
  const guard = (dict_0) => {
    const $cse_15 = dict_0.mempty;
    return ($clause0) => ($clause1) => {
      if ($clause0) {
        return $clause1;
      }
      return $cse_15;
    };
  };
  return { mempty: mempty, memptyRecord: memptyRecord, monoidUnit: monoidUnit, monoidOrdering: monoidOrdering, monoidFn: monoidFn, monoidString: monoidString, monoidArray: monoidArray, monoidRecord: monoidRecord, monoidRecordNil: monoidRecordNil, monoidRecordCons: monoidRecordCons, power: power, guard: guard, monoidRecord$u: monoidRecord$u, monoidRecordCons$u: monoidRecordCons$u };
})();

const $m$Data_NaturalTransformation = (() => {
  return {  };
})();

const $m$Prelude = (() => {
  return { liftA1: $m$Control_Applicative.liftA1, pure: $m$Control_Applicative.pure, unless: $m$Control_Applicative.unless, when: $m$Control_Applicative.when, apply: $m$Control_Apply.apply, bind: $m$Control_Bind.bind, discard: $m$Control_Bind.discard, ifM: $m$Control_Bind.ifM, join: $m$Control_Bind.join, identity: $m$Control_Category.identity, ap: $m$Control_Monad.ap, liftM1: $m$Control_Monad.liftM1, unlessM: $m$Control_Monad.unlessM, whenM: $m$Control_Monad.whenM, compose: $m$Control_Semigroupoid.compose, otherwise: $m$Data_$$Boolean.otherwise, bottom: $m$Data_Bounded.bottom, top: $m$Data_Bounded.top, recip: $m$Data_DivisionRing.recip, eq: $m$Data_Eq.eq, notEq: $m$Data_Eq.notEq, degree: $m$Data_EuclideanRing.degree, div: $m$Data_EuclideanRing.div, gcd: $m$Data_EuclideanRing.gcd, lcm: $m$Data_EuclideanRing.lcm, mod: $m$Data_EuclideanRing.mod, $$const: $m$Data_$$Function.$$const, flip: $m$Data_$$Function.flip, flap: $m$Data_Functor.flap, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void, conj: $m$Data_HeytingAlgebra.conj, disj: $m$Data_HeytingAlgebra.disj, not: $m$Data_HeytingAlgebra.not, mempty: $m$Data_Monoid.mempty, between: $m$Data_Ord.between, clamp: $m$Data_Ord.clamp, compare: $m$Data_Ord.compare, comparing: $m$Data_Ord.comparing, max: $m$Data_Ord.max, min: $m$Data_Ord.min, EQ: $m$Data_Ordering.EQ, GT: $m$Data_Ordering.GT, LT: $m$Data_Ordering.LT, negate: $m$Data_Ring.negate, sub: $m$Data_Ring.sub, append: $m$Data_Semigroup.append, add: $m$Data_Semiring.add, mul: $m$Data_Semiring.mul, one: $m$Data_Semiring.one, zero: $m$Data_Semiring.zero, show: $m$Data_Show.show, unit: $m$Data_Unit.unit, absurd: $m$Data_Void.absurd };
})();

const $m$Data_Monoid_Additive = (() => {
  const Additive = (x) => x;
  const showAdditive = (dict_0) => ({ show: (_arg0) => "(Additive " + dict_0.show(_arg0) + ")" });
  const functorAdditive = { map: ($f) => ($m) => $f($m) };
  const applyAdditive = { apply: (_arg0) => (_arg2) => _arg0(_arg2), Functor0: ($__unused) => functorAdditive };
  const applicativeAdditive = { pure: (x) => x, Apply0: ($__unused) => applyAdditive };
  const bindAdditive = { bind: (_arg0) => (f) => f(_arg0), Apply0: ($__unused) => applyAdditive };
  const monadAdditive = { Applicative0: ($__unused) => applicativeAdditive, Bind1: ($__unused) => bindAdditive };
  const semigroupAdditive = (dict_0) => ({ append: (_arg0) => (_arg2) => dict_0.add(_arg0)(_arg2) });
  const monoidAdditive = (dict_0) => {
    const $cse_1 = { append: (_arg0) => (_arg2) => dict_0.add(_arg0)(_arg2) };
    return { mempty: dict_0.zero, Semigroup0: ($__unused) => $cse_1 };
  };
  const eqAdditive = (dict_0) => dict_0;
  const eq1Additive = { eq1: (mdict_0) => mdict_0.eq };
  const ordAdditive = (dict_0) => dict_0;
  const ord1Additive = { compare1: (mdict_0) => mdict_0.compare, Eq10: ($__unused) => eq1Additive };
  const boundedAdditive = (dict_0) => dict_0;
  return { Additive: Additive, showAdditive: showAdditive, functorAdditive: functorAdditive, applyAdditive: applyAdditive, applicativeAdditive: applicativeAdditive, bindAdditive: bindAdditive, monadAdditive: monadAdditive, semigroupAdditive: semigroupAdditive, monoidAdditive: monoidAdditive, eqAdditive: eqAdditive, eq1Additive: eq1Additive, ordAdditive: ordAdditive, ord1Additive: ord1Additive, boundedAdditive: boundedAdditive };
})();

const $m$Data_Monoid_Conj = (() => {
  const Conj = (x) => x;
  const showConj = (dict_0) => ({ show: (_arg0) => "(Conj " + dict_0.show(_arg0) + ")" });
  const functorConj = { map: ($f) => ($m) => $f($m) };
  const applyConj = { apply: (_arg0) => (_arg2) => _arg0(_arg2), Functor0: ($__unused) => functorConj };
  const applicativeConj = { pure: (x) => x, Apply0: ($__unused) => applyConj };
  const bindConj = { bind: (_arg0) => (f) => f(_arg0), Apply0: ($__unused) => applyConj };
  const monadConj = { Applicative0: ($__unused) => applicativeConj, Bind1: ($__unused) => bindConj };
  const semigroupConj = (dict_0) => ({ append: (_arg0) => (_arg2) => dict_0.conj(_arg0)(_arg2) });
  const monoidConj = (dict_0) => {
    const $cse_1 = { append: (_arg0) => (_arg2) => dict_0.conj(_arg0)(_arg2) };
    return { mempty: dict_0.tt, Semigroup0: ($__unused) => $cse_1 };
  };
  const semiringConj = (dict_0) => ({ add: (_arg0) => (_arg2) => dict_0.conj(_arg0)(_arg2), zero: dict_0.tt, mul: (_arg0) => (_arg2) => dict_0.disj(_arg0)(_arg2), one: dict_0.ff });
  const eqConj = (dict_0) => dict_0;
  const eq1Conj = { eq1: (mdict_0) => mdict_0.eq };
  const ordConj = (dict_0) => dict_0;
  const ord1Conj = { compare1: (mdict_0) => mdict_0.compare, Eq10: ($__unused) => eq1Conj };
  const boundedConj = (dict_0) => dict_0;
  return { Conj: Conj, showConj: showConj, functorConj: functorConj, applyConj: applyConj, applicativeConj: applicativeConj, bindConj: bindConj, monadConj: monadConj, semigroupConj: semigroupConj, monoidConj: monoidConj, semiringConj: semiringConj, eqConj: eqConj, eq1Conj: eq1Conj, ordConj: ordConj, ord1Conj: ord1Conj, boundedConj: boundedConj };
})();

const $m$Data_Monoid_Disj = (() => {
  const Disj = (x) => x;
  const showDisj = (dict_0) => ({ show: (_arg0) => "(Disj " + dict_0.show(_arg0) + ")" });
  const functorDisj = { map: ($f) => ($m) => $f($m) };
  const applyDisj = { apply: (_arg0) => (_arg2) => _arg0(_arg2), Functor0: ($__unused) => functorDisj };
  const applicativeDisj = { pure: (x) => x, Apply0: ($__unused) => applyDisj };
  const bindDisj = { bind: (_arg0) => (f) => f(_arg0), Apply0: ($__unused) => applyDisj };
  const monadDisj = { Applicative0: ($__unused) => applicativeDisj, Bind1: ($__unused) => bindDisj };
  const semigroupDisj = (dict_0) => ({ append: (_arg0) => (_arg2) => dict_0.disj(_arg0)(_arg2) });
  const monoidDisj = (dict_0) => {
    const $cse_1 = { append: (_arg0) => (_arg2) => dict_0.disj(_arg0)(_arg2) };
    return { mempty: dict_0.ff, Semigroup0: ($__unused) => $cse_1 };
  };
  const semiringDisj = (dict_0) => ({ add: (_arg0) => (_arg2) => dict_0.disj(_arg0)(_arg2), zero: dict_0.ff, mul: (_arg0) => (_arg2) => dict_0.conj(_arg0)(_arg2), one: dict_0.tt });
  const eqDisj = (dict_0) => dict_0;
  const eq1Disj = { eq1: (mdict_0) => mdict_0.eq };
  const ordDisj = (dict_0) => dict_0;
  const ord1Disj = { compare1: (mdict_0) => mdict_0.compare, Eq10: ($__unused) => eq1Disj };
  const boundedDisj = (dict_0) => dict_0;
  return { Disj: Disj, showDisj: showDisj, functorDisj: functorDisj, applyDisj: applyDisj, applicativeDisj: applicativeDisj, bindDisj: bindDisj, monadDisj: monadDisj, semigroupDisj: semigroupDisj, monoidDisj: monoidDisj, semiringDisj: semiringDisj, eqDisj: eqDisj, eq1Disj: eq1Disj, ordDisj: ordDisj, ord1Disj: ord1Disj, boundedDisj: boundedDisj };
})();

const $m$Data_Monoid_Dual = (() => {
  const Dual = (x) => x;
  const showDual = (dict_0) => ({ show: (_arg0) => "(Dual " + dict_0.show(_arg0) + ")" });
  const functorDual = { map: ($f) => ($m) => $f($m) };
  const applyDual = { apply: (_arg0) => (_arg2) => _arg0(_arg2), Functor0: ($__unused) => functorDual };
  const applicativeDual = { pure: (x) => x, Apply0: ($__unused) => applyDual };
  const bindDual = { bind: (_arg0) => (f) => f(_arg0), Apply0: ($__unused) => applyDual };
  const monadDual = { Applicative0: ($__unused) => applicativeDual, Bind1: ($__unused) => bindDual };
  const semigroupDual = (dict_0) => ({ append: (_arg0) => (_arg2) => dict_0.append(_arg2)(_arg0) });
  const monoidDual = (dict_0) => {
    const $0 = dict_0.Semigroup0();
    const $cse_2 = { append: (_arg0) => (_arg2) => $0.append(_arg2)(_arg0) };
    return { mempty: dict_0.mempty, Semigroup0: ($__unused) => $cse_2 };
  };
  const eqDual = (dict_0) => dict_0;
  const eq1Dual = { eq1: (mdict_0) => mdict_0.eq };
  const ordDual = (dict_0) => dict_0;
  const ord1Dual = { compare1: (mdict_0) => mdict_0.compare, Eq10: ($__unused) => eq1Dual };
  const boundedDual = (dict_0) => dict_0;
  return { Dual: Dual, showDual: showDual, functorDual: functorDual, applyDual: applyDual, applicativeDual: applicativeDual, bindDual: bindDual, monadDual: monadDual, semigroupDual: semigroupDual, monoidDual: monoidDual, eqDual: eqDual, eq1Dual: eq1Dual, ordDual: ordDual, ord1Dual: ord1Dual, boundedDual: boundedDual };
})();

const $m$Data_Monoid_Endo = (() => {
  const Endo = (x) => x;
  const showEndo = (dict_0) => ({ show: (_arg0) => "(Endo " + dict_0.show(_arg0) + ")" });
  const semigroupEndo = (dict_0) => ({ append: (_arg0) => (_arg3) => dict_0.compose(_arg0)(_arg3) });
  const monoidEndo = (dict_0) => {
    const $0 = dict_0.Semigroupoid0();
    const $cse_2 = { append: (_arg0) => (_arg3) => $0.compose(_arg0)(_arg3) };
    return { mempty: dict_0.identity, Semigroup0: ($__unused) => $cse_2 };
  };
  const eqEndo = (dict_0) => dict_0;
  const ordEndo = (dict_0) => dict_0;
  const boundedEndo = (dict_0) => dict_0;
  return { Endo: Endo, showEndo: showEndo, semigroupEndo: semigroupEndo, monoidEndo: monoidEndo, eqEndo: eqEndo, ordEndo: ordEndo, boundedEndo: boundedEndo };
})();

const $m$Data_Monoid_Multiplicative = (() => {
  const Multiplicative = (x) => x;
  const showMultiplicative = (dict_0) => ({ show: (_arg0) => "(Multiplicative " + dict_0.show(_arg0) + ")" });
  const functorMultiplicative = { map: ($f) => ($m) => $f($m) };
  const applyMultiplicative = { apply: (_arg0) => (_arg2) => _arg0(_arg2), Functor0: ($__unused) => functorMultiplicative };
  const applicativeMultiplicative = { pure: (x) => x, Apply0: ($__unused) => applyMultiplicative };
  const bindMultiplicative = { bind: (_arg0) => (f) => f(_arg0), Apply0: ($__unused) => applyMultiplicative };
  const monadMultiplicative = { Applicative0: ($__unused) => applicativeMultiplicative, Bind1: ($__unused) => bindMultiplicative };
  const semigroupMultiplicative = (dict_0) => ({ append: (_arg0) => (_arg2) => dict_0.mul(_arg0)(_arg2) });
  const monoidMultiplicative = (dict_0) => {
    const $cse_1 = { append: (_arg0) => (_arg2) => dict_0.mul(_arg0)(_arg2) };
    return { mempty: dict_0.one, Semigroup0: ($__unused) => $cse_1 };
  };
  const eqMultiplicative = (dict_0) => dict_0;
  const eq1Multiplicative = { eq1: (mdict_0) => mdict_0.eq };
  const ordMultiplicative = (dict_0) => dict_0;
  const ord1Multiplicative = { compare1: (mdict_0) => mdict_0.compare, Eq10: ($__unused) => eq1Multiplicative };
  const boundedMultiplicative = (dict_0) => dict_0;
  return { Multiplicative: Multiplicative, showMultiplicative: showMultiplicative, functorMultiplicative: functorMultiplicative, applyMultiplicative: applyMultiplicative, applicativeMultiplicative: applicativeMultiplicative, bindMultiplicative: bindMultiplicative, monadMultiplicative: monadMultiplicative, semigroupMultiplicative: semigroupMultiplicative, monoidMultiplicative: monoidMultiplicative, eqMultiplicative: eqMultiplicative, eq1Multiplicative: eq1Multiplicative, ordMultiplicative: ordMultiplicative, ord1Multiplicative: ord1Multiplicative, boundedMultiplicative: boundedMultiplicative };
})();

const $m$Data_Semigroup_First = (() => {
  const First = (x) => x;
  const showFirst = (dict_0) => ({ show: (_arg0) => "(First " + dict_0.show(_arg0) + ")" });
  const functorFirst = { map: ($f) => ($m) => $f($m) };
  const applyFirst = { apply: (_arg0) => (_arg2) => _arg0(_arg2), Functor0: ($__unused) => functorFirst };
  const applicativeFirst = { pure: (x) => x, Apply0: ($__unused) => applyFirst };
  const bindFirst = { bind: (_arg0) => (f) => f(_arg0), Apply0: ($__unused) => applyFirst };
  const monadFirst = { Applicative0: ($__unused) => applicativeFirst, Bind1: ($__unused) => bindFirst };
  const semigroupFirst = { append: (x) => (_unused0) => x };
  const eqFirst = (dict_0) => dict_0;
  const eq1First = { eq1: (mdict_0) => mdict_0.eq };
  const ordFirst = (dict_0) => dict_0;
  const ord1First = { compare1: (mdict_0) => mdict_0.compare, Eq10: ($__unused) => eq1First };
  const boundedFirst = (dict_0) => dict_0;
  return { First: First, showFirst: showFirst, functorFirst: functorFirst, applyFirst: applyFirst, applicativeFirst: applicativeFirst, bindFirst: bindFirst, monadFirst: monadFirst, semigroupFirst: semigroupFirst, eqFirst: eqFirst, eq1First: eq1First, ordFirst: ordFirst, ord1First: ord1First, boundedFirst: boundedFirst };
})();

const $m$Data_Semigroup_Last = (() => {
  const Last = (x) => x;
  const showLast = (dict_0) => ({ show: (_arg0) => "(Last " + dict_0.show(_arg0) + ")" });
  const functorLast = { map: ($f) => ($m) => $f($m) };
  const applyLast = { apply: (_arg0) => (_arg2) => _arg0(_arg2), Functor0: ($__unused) => functorLast };
  const applicativeLast = { pure: (x) => x, Apply0: ($__unused) => applyLast };
  const bindLast = { bind: (_arg0) => (f) => f(_arg0), Apply0: ($__unused) => applyLast };
  const monadLast = { Applicative0: ($__unused) => applicativeLast, Bind1: ($__unused) => bindLast };
  const semigroupLast = { append: (_unused0) => (x) => x };
  const eqLast = (dict_0) => dict_0;
  const eq1Last = { eq1: (mdict_0) => mdict_0.eq };
  const ordLast = (dict_0) => dict_0;
  const ord1Last = { compare1: (mdict_0) => mdict_0.compare, Eq10: ($__unused) => eq1Last };
  const boundedLast = (dict_0) => dict_0;
  return { Last: Last, showLast: showLast, functorLast: functorLast, applyLast: applyLast, applicativeLast: applicativeLast, bindLast: bindLast, monadLast: monadLast, semigroupLast: semigroupLast, eqLast: eqLast, eq1Last: eq1Last, ordLast: ordLast, ord1Last: ord1Last, boundedLast: boundedLast };
})();

const $m$Unsafe_Coerce = (() => {
  const $foreign = (() => {
    // module Unsafe.Coerce

    const unsafeCoerce = function (x) {
      return x;
    };

    return { unsafeCoerce: unsafeCoerce };
  })();
  return { unsafeCoerce: $foreign.unsafeCoerce };
})();

const $m$Safe_Coerce = (() => {
  const coerce = (dict_0) => $m$Unsafe_Coerce.unsafeCoerce;
  return { coerce: coerce };
})();

const $m$Data_Newtype = (() => {
  const newtypeAdditive = { Coercible0: ($__unused) => undefined };
  const newtypeMultiplicative = { Coercible0: ($__unused) => undefined };
  const newtypeConj = { Coercible0: ($__unused) => undefined };
  const newtypeDisj = { Coercible0: ($__unused) => undefined };
  const newtypeDual = { Coercible0: ($__unused) => undefined };
  const newtypeEndo = { Coercible0: ($__unused) => undefined };
  const newtypeFirst = { Coercible0: ($__unused) => undefined };
  const newtypeLast = { Coercible0: ($__unused) => undefined };
  const wrap = (dict_0) => $m$Unsafe_Coerce.unsafeCoerce;
  const unwrap = (dict_0) => $m$Unsafe_Coerce.unsafeCoerce;
  const un$u = (dict_0, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const un = ($a0) => ($a1) => un$u($a0, $a1);
  const modify$u = (dict_0, fn, t) => fn(t);
  const modify = ($a0) => ($a1) => ($a2) => modify$u($a0, $a1, $a2);
  const ala$u = (dict_0, dict_1, dict_2, _unused0, f) => f($m$Unsafe_Coerce.unsafeCoerce);
  const ala = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ala$u($a0, $a1, $a2, $a3, $a4);
  const alaF$u = (dict_0, dict_1, dict_2, dict_3, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const alaF = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => alaF$u($a0, $a1, $a2, $a3, $a4);
  const over$u = (dict_0, dict_1, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const over = ($a0) => ($a1) => ($a2) => over$u($a0, $a1, $a2);
  const overF$u = (dict_0, dict_1, dict_2, dict_3, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const overF = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => overF$u($a0, $a1, $a2, $a3, $a4);
  const under$u = (dict_0, dict_1, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const under = ($a0) => ($a1) => ($a2) => under$u($a0, $a1, $a2);
  const underF$u = (dict_0, dict_1, dict_2, dict_3, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const underF = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => underF$u($a0, $a1, $a2, $a3, $a4);
  const over2$u = (dict_0, dict_1, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const over2 = ($a0) => ($a1) => ($a2) => over2$u($a0, $a1, $a2);
  const overF2$u = (dict_0, dict_1, dict_2, dict_3, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const overF2 = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => overF2$u($a0, $a1, $a2, $a3, $a4);
  const under2$u = (dict_0, dict_1, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const under2 = ($a0) => ($a1) => ($a2) => under2$u($a0, $a1, $a2);
  const underF2$u = (dict_0, dict_1, dict_2, dict_3, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const underF2 = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => underF2$u($a0, $a1, $a2, $a3, $a4);
  const traverse$u = (dict_0, dict_1, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const traverse = ($a0) => ($a1) => ($a2) => traverse$u($a0, $a1, $a2);
  const collect$u = (dict_0, dict_1, _unused0) => $m$Unsafe_Coerce.unsafeCoerce;
  const collect = ($a0) => ($a1) => ($a2) => collect$u($a0, $a1, $a2);
  return { newtypeAdditive: newtypeAdditive, newtypeMultiplicative: newtypeMultiplicative, newtypeConj: newtypeConj, newtypeDisj: newtypeDisj, newtypeDual: newtypeDual, newtypeEndo: newtypeEndo, newtypeFirst: newtypeFirst, newtypeLast: newtypeLast, wrap: wrap, unwrap: unwrap, un: un, modify: modify, ala: ala, alaF: alaF, over: over, overF: overF, under: under, underF: underF, over2: over2, overF2: overF2, under2: under2, underF2: underF2, traverse: traverse, collect: collect, un$u: un$u, modify$u: modify$u, ala$u: ala$u, alaF$u: alaF$u, over$u: over$u, overF$u: overF$u, under$u: under$u, underF$u: underF$u, over2$u: over2$u, overF2$u: overF2$u, under2$u: under2$u, underF2$u: underF2$u, traverse$u: traverse$u, collect$u: collect$u };
})();

const $m$Data_Monoid_Alternate = (() => {
  const Alternate = (x) => x;
  const showAlternate = (dict_0) => ({ show: (_arg0) => "(Alternate " + dict_0.show(_arg0) + ")" });
  const semigroupAlternate = (dict_0) => ({ append: (_arg0) => (_arg3) => dict_0.alt(_arg0)(_arg3) });
  const monoidAlternate = (dict_0) => {
    const $0 = dict_0.Alt0();
    const $cse_2 = { append: (_arg0) => (_arg3) => $0.alt(_arg0)(_arg3) };
    return { mempty: dict_0.empty, Semigroup0: ($__unused) => $cse_2 };
  };
  const newtypeAlternate = { Coercible0: ($__unused) => undefined };
  const eqAlternate = (dict_0) => dict_0;
  const eq1Alternate = (dict_0) => dict_0;
  const ordAlternate = (dict_0) => dict_0;
  const ord1Alternate = (dict_0) => dict_0;
  const boundedAlternate = (dict_0) => dict_0;
  const functorAlternate = (dict_0) => dict_0;
  const applyAlternate = (dict_0) => dict_0;
  const applicativeAlternate = (dict_0) => dict_0;
  const altAlternate = (dict_0) => dict_0;
  const plusAlternate = (dict_0) => dict_0;
  const alternativeAlternate = (dict_0) => dict_0;
  const bindAlternate = (dict_0) => dict_0;
  const monadAlternate = (dict_0) => dict_0;
  const extendAlternate = (dict_0) => dict_0;
  const comonadAlternate = (dict_0) => dict_0;
  return { Alternate: Alternate, showAlternate: showAlternate, semigroupAlternate: semigroupAlternate, monoidAlternate: monoidAlternate, newtypeAlternate: newtypeAlternate, eqAlternate: eqAlternate, eq1Alternate: eq1Alternate, ordAlternate: ordAlternate, ord1Alternate: ord1Alternate, boundedAlternate: boundedAlternate, functorAlternate: functorAlternate, applyAlternate: applyAlternate, applicativeAlternate: applicativeAlternate, altAlternate: altAlternate, plusAlternate: plusAlternate, alternativeAlternate: alternativeAlternate, bindAlternate: bindAlternate, monadAlternate: monadAlternate, extendAlternate: extendAlternate, comonadAlternate: comonadAlternate };
})();

const $m$Data_Functor_Invariant = (() => {
  const imap = (dict) => dict.imap;
  const imapF$u = (dict_0, f, _unused0) => dict_0.map(f);
  const imapF = ($a0) => ($a1) => ($a2) => imapF$u($a0, $a1, $a2);
  const invariantFn = { imap: (f) => (_unused0) => (g) => (x) => f(g(x)) };
  const invariantArray = { imap: (f) => (_unused0) => $m$Data_Functor.arrayMap(f) };
  const invariantAdditive = { imap: (f) => (_unused0) => (_arg1) => f(_arg1) };
  const invariantConj = { imap: (f) => (_unused0) => (_arg1) => f(_arg1) };
  const invariantDisj = { imap: (f) => (_unused0) => (_arg1) => f(_arg1) };
  const invariantDual = { imap: (f) => (_unused0) => (_arg1) => f(_arg1) };
  const invariantEndo = { imap: (ab) => (ba) => (_arg0) => (x) => ab(_arg0(ba(x))) };
  const invariantMultiplicative = { imap: (f) => (_unused0) => (_arg1) => f(_arg1) };
  const invariantAlternate = (dict_0) => ({ imap: (f) => (g) => (_arg0) => dict_0.imap(f)(g)(_arg0) });
  return { imap: imap, imapF: imapF, invariantFn: invariantFn, invariantArray: invariantArray, invariantAdditive: invariantAdditive, invariantConj: invariantConj, invariantDisj: invariantDisj, invariantDual: invariantDual, invariantEndo: invariantEndo, invariantMultiplicative: invariantMultiplicative, invariantAlternate: invariantAlternate, imapF$u: imapF$u };
})();

const $m$Data_Const = (() => {
  const Const = (x) => x;
  const showConst = (dict_0) => ({ show: (_arg0) => "(Const " + dict_0.show(_arg0) + ")" });
  const semigroupoidConst = { compose: (_unused0) => (_arg1) => _arg1 };
  const functorConst = { map: ($f) => ($m) => $m };
  const invariantConst = { imap: (f) => (_unused0) => ($m) => $m };
  const applyConst = (dict_0) => ({ apply: (_arg0) => (_arg3) => dict_0.append(_arg0)(_arg3), Functor0: ($__unused) => functorConst });
  const applicativeConst = (dict_0) => {
    const $cse_0 = dict_0.mempty;
    const $0 = dict_0.Semigroup0();
    const $cse_2 = { apply: (_arg0) => (_arg3) => $0.append(_arg0)(_arg3), Functor0: ($__unused) => functorConst };
    return { pure: (_unused0) => $cse_0, Apply0: ($__unused) => $cse_2 };
  };
  const newtypeConst = { Coercible0: ($__unused) => undefined };
  const eqConst = (dict_0) => dict_0;
  const eq1Const = (dict_0) => ({ eq1: (mdict_0) => dict_0.eq });
  const ordConst = (dict_0) => dict_0;
  const ord1Const = (dict_0) => {
    const $0 = dict_0.Eq0();
    return { compare1: (mdict_0) => dict_0.compare, Eq10: ($__unused) => ({ eq1: (mdict_0) => $0.eq }) };
  };
  const boundedConst = (dict_0) => dict_0;
  const semigroupConst = (dict_0) => dict_0;
  const monoidConst = (dict_0) => dict_0;
  const semiringConst = (dict_0) => dict_0;
  const ringConst = (dict_0) => dict_0;
  const euclideanRingConst = (dict_0) => dict_0;
  const commutativeRingConst = (dict_0) => dict_0;
  const heytingAlgebraConst = (dict_0) => dict_0;
  const booleanAlgebraConst = (dict_0) => dict_0;
  return { Const: Const, showConst: showConst, semigroupoidConst: semigroupoidConst, functorConst: functorConst, invariantConst: invariantConst, applyConst: applyConst, applicativeConst: applicativeConst, newtypeConst: newtypeConst, eqConst: eqConst, eq1Const: eq1Const, ordConst: ordConst, ord1Const: ord1Const, boundedConst: boundedConst, semigroupConst: semigroupConst, monoidConst: monoidConst, semiringConst: semiringConst, ringConst: ringConst, euclideanRingConst: euclideanRingConst, commutativeRingConst: commutativeRingConst, heytingAlgebraConst: heytingAlgebraConst, booleanAlgebraConst: booleanAlgebraConst };
})();

const $m$Data_Generic_Rep = (() => {
  const to = (dict) => dict.to;
  const from = (dict) => dict.from;
  const NoArguments = {};
  const Inl = (value0) => ({ tag: 0 /* Inl */, _1: value0 });
  const Inr = (value0) => ({ tag: 1 /* Inr */, _1: value0 });
  const Product = (value0) => (value1) => ({ _1: value0, _2: value1 });
  const Constructor = (x) => x;
  const Argument = (x) => x;
  const showNoArguments = { show: (_unused0) => "NoArguments" };
  const showSum$u = (dict_0, dict_1) => ({ show: ($clause0) => {
    if ($clause0.tag === 0 /* Inl */) {
      return "(Inl " + dict_0.show($clause0._1) + ")";
    }
    if ($clause0.tag === 1 /* Inr */) {
      return "(Inr " + dict_1.show($clause0._1) + ")";
    }
    $runtime.fail();
  } });
  const showSum = ($a0) => ($a1) => showSum$u($a0, $a1);
  const showProduct$u = (dict_0, dict_1) => ({ show: (_arg0) => "(Product " + dict_0.show(_arg0._1) + " " + dict_1.show(_arg0._2) + ")" });
  const showProduct = ($a0) => ($a1) => showProduct$u($a0, $a1);
  const showConstructor$u = (dict_0, dict_1) => ({ show: (_arg0) => "(Constructor @" + $m$Data_Show.showStringImpl(dict_0.reflectSymbol($m$Type_$$Proxy.$$Proxy)) + " " + dict_1.show(_arg0) + ")" });
  const showConstructor = ($a0) => ($a1) => showConstructor$u($a0, $a1);
  const showArgument = (dict_0) => ({ show: (_arg0) => "(Argument " + dict_0.show(_arg0) + ")" });
  const repOf$u = (dict_0, _unused0) => $m$Type_$$Proxy.$$Proxy;
  const repOf = ($a0) => ($a1) => repOf$u($a0, $a1);
  return { to: to, from: from, NoArguments: NoArguments, Inl: Inl, Inr: Inr, Product: Product, Constructor: Constructor, Argument: Argument, showNoArguments: showNoArguments, showSum: showSum, showProduct: showProduct, showConstructor: showConstructor, showArgument: showArgument, repOf: repOf, showSum$u: showSum$u, showProduct$u: showProduct$u, showConstructor$u: showConstructor$u, repOf$u: repOf$u };
})();

const $m$Data_Maybe = (() => {
  const Nothing = {};
  const Just = (value0) => ({ _1: value0 });
  const functorMaybe = { map: ($clause0) => ($clause1) => {
    if ($clause1 !== Nothing) {
      return { _1: $clause0($clause1._1) };
    }
    return Nothing;
  } };
  const applyMaybe = { apply: ($clause0) => ($clause1) => {
    if ($clause0 !== Nothing) {
      if ($clause1 !== Nothing) {
        return { _1: $clause0._1($clause1._1) };
      }
      return Nothing;
    }
    return Nothing;
  }, Functor0: ($__unused) => functorMaybe };
  const applicativeMaybe = { pure: Just, Apply0: ($__unused) => applyMaybe };
  const altMaybe = { alt: ($clause0) => ($clause1) => {
    if ($clause0 === Nothing) {
      return $clause1;
    }
    return $clause0;
  }, Functor0: ($__unused) => functorMaybe };
  const plusMaybe = { empty: Nothing, Alt0: ($__unused) => altMaybe };
  const alternativeMaybe = { Applicative0: ($__unused) => applicativeMaybe, Plus1: ($__unused) => plusMaybe };
  const bindMaybe = { bind: ($clause0) => ($clause1) => {
    if ($clause0 !== Nothing) {
      return $clause1($clause0._1);
    }
    return Nothing;
  }, Apply0: ($__unused) => applyMaybe };
  const monadMaybe = { Applicative0: ($__unused) => applicativeMaybe, Bind1: ($__unused) => bindMaybe };
  const extendMaybe = { extend: ($clause0) => ($clause1) => {
    if ($clause1 === Nothing) {
      return Nothing;
    }
    return { _1: $clause0($clause1) };
  }, Functor0: ($__unused) => functorMaybe };
  const invariantMaybe = { imap: (f) => (_unused0) => ($clause1) => {
    if ($clause1 !== Nothing) {
      return { _1: f($clause1._1) };
    }
    return Nothing;
  } };
  const semigroupMaybe = (dict_0) => ({ append: ($clause0) => ($clause1) => {
    if ($clause0 === Nothing) {
      return $clause1;
    }
    if ($clause1 === Nothing) {
      return $clause0;
    }
    if ($clause0 !== Nothing && $clause1 !== Nothing) {
      return { _1: dict_0.append($clause0._1)($clause1._1) };
    }
    $runtime.fail();
  } });
  const monoidMaybe = (dict_0) => {
    const $cse_0 = { append: ($clause0) => ($clause1) => {
      if ($clause0 === Nothing) {
        return $clause1;
      }
      if ($clause1 === Nothing) {
        return $clause0;
      }
      if ($clause0 !== Nothing && $clause1 !== Nothing) {
        return { _1: dict_0.append($clause0._1)($clause1._1) };
      }
      $runtime.fail();
    } };
    return { mempty: Nothing, Semigroup0: ($__unused) => $cse_0 };
  };
  const semiringMaybe = (dict_0) => ({ add: ($clause0) => ($clause1) => {
    if ($clause0 === Nothing) {
      return $clause1;
    }
    if ($clause1 === Nothing) {
      return $clause0;
    }
    if ($clause0 !== Nothing && $clause1 !== Nothing) {
      return { _1: dict_0.add($clause0._1)($clause1._1) };
    }
    $runtime.fail();
  }, zero: Nothing, mul: (x) => (y) => {
    if (x !== Nothing) {
      const $0 = dict_0.mul(x._1);
      if (y !== Nothing) {
        return { _1: $0(y._1) };
      }
      return Nothing;
    }
    return Nothing;
  }, one: { _1: dict_0.one } });
  const eqMaybe = (dict_0) => ({ eq: ($x) => ($y) => {
    if ($x === Nothing) {
      return $y === Nothing;
    }
    return $x !== Nothing && ($y !== Nothing && dict_0.eq($x._1)($y._1));
  } });
  const eq1Maybe = { eq1: (mdict_0) => ($x) => ($y) => {
    if ($x === Nothing) {
      return $y === Nothing;
    }
    return $x !== Nothing && ($y !== Nothing && mdict_0.eq($x._1)($y._1));
  } };
  const ordMaybe = (dict_0) => {
    const $0 = dict_0.Eq0();
    const $cse_4 = { eq: ($x) => ($y) => {
      if ($x === Nothing) {
        return $y === Nothing;
      }
      return $x !== Nothing && ($y !== Nothing && $0.eq($x._1)($y._1));
    } };
    return { compare: ($x) => ($y) => {
      if ($x === Nothing) {
        if ($y === Nothing) {
          return $m$Data_Ordering.EQ;
        }
        return $m$Data_Ordering.LT;
      }
      if ($y === Nothing) {
        return $m$Data_Ordering.GT;
      }
      if ($x !== Nothing && $y !== Nothing) {
        const $1 = dict_0.compare($x._1)($y._1);
        if ($1 === 2 /* EQ */) {
          return $m$Data_Ordering.EQ;
        }
        return $1;
      }
      $runtime.fail();
    }, Eq0: ($__unused) => $cse_4 };
  };
  const ord1Maybe = { compare1: (mdict_0) => ($x) => ($y) => {
    if ($x === Nothing) {
      if ($y === Nothing) {
        return $m$Data_Ordering.EQ;
      }
      return $m$Data_Ordering.LT;
    }
    if ($y === Nothing) {
      return $m$Data_Ordering.GT;
    }
    if ($x !== Nothing && $y !== Nothing) {
      const $0 = mdict_0.compare($x._1)($y._1);
      if ($0 === 2 /* EQ */) {
        return $m$Data_Ordering.EQ;
      }
      return $0;
    }
    $runtime.fail();
  }, Eq10: ($__unused) => eq1Maybe };
  const boundedMaybe = (dict_0) => {
    const $0 = dict_0.Ord0();
    const $1 = $0.Eq0();
    const $cse_4 = { eq: ($x) => ($y) => {
      if ($x === Nothing) {
        return $y === Nothing;
      }
      return $x !== Nothing && ($y !== Nothing && $1.eq($x._1)($y._1));
    } };
    const $cse_8 = { compare: ($x) => ($y) => {
      if ($x === Nothing) {
        if ($y === Nothing) {
          return $m$Data_Ordering.EQ;
        }
        return $m$Data_Ordering.LT;
      }
      if ($y === Nothing) {
        return $m$Data_Ordering.GT;
      }
      if ($x !== Nothing && $y !== Nothing) {
        const $2 = $0.compare($x._1)($y._1);
        if ($2 === 2 /* EQ */) {
          return $m$Data_Ordering.EQ;
        }
        return $2;
      }
      $runtime.fail();
    }, Eq0: ($__unused) => $cse_4 };
    return { top: { _1: dict_0.top }, bottom: Nothing, Ord0: ($__unused) => $cse_8 };
  };
  const showMaybe = (dict_0) => ({ show: ($clause0) => {
    if ($clause0 !== Nothing) {
      return "(Just " + dict_0.show($clause0._1) + ")";
    }
    return "Nothing";
  } });
  const genericMaybe = { to: ($x) => {
    if ($x.tag === 0 /* Inl */) {
      return Nothing;
    }
    if ($x.tag === 1 /* Inr */) {
      return { _1: $x._1 };
    }
    $runtime.fail();
  }, from: ($x) => {
    if ($x === Nothing) {
      return { tag: 0 /* Inl */, _1: $m$Data_Generic_Rep.NoArguments };
    }
    return { tag: 1 /* Inr */, _1: $x._1 };
  } };
  const maybe$u = ($clause0, $clause1, $clause2) => {
    if ($clause2 === Nothing) {
      return $clause0;
    }
    return $clause1($clause2._1);
  };
  const maybe = ($a0) => ($a1) => ($a2) => maybe$u($a0, $a1, $a2);
  const maybe$p$u = ($clause0, $clause1, $clause2) => {
    if ($clause2 === Nothing) {
      return $clause0();
    }
    return $clause1($clause2._1);
  };
  const maybe$p = ($a0) => ($a1) => ($a2) => maybe$p$u($a0, $a1, $a2);
  const fromMaybe$u = (a, $clause2) => {
    if ($clause2 === Nothing) {
      return a;
    }
    return $clause2._1;
  };
  const fromMaybe = ($a0) => ($a1) => fromMaybe$u($a0, $a1);
  const fromMaybe$p$u = (a, $clause2) => {
    if ($clause2 === Nothing) {
      return a();
    }
    return $clause2._1;
  };
  const fromMaybe$p = ($a0) => ($a1) => fromMaybe$p$u($a0, $a1);
  const isJust = ($clause2) => {
    if ($clause2 === Nothing) {
      return false;
    }
    return true;
  };
  const isNothing = ($clause2) => {
    if ($clause2 === Nothing) {
      return true;
    }
    return false;
  };
  const fromJust$u = (dict_0, _arg0) => {
    if (_arg0 !== Nothing) {
      return _arg0._1;
    }
    $runtime.fail();
  };
  const fromJust = ($a0) => ($a1) => fromJust$u($a0, $a1);
  const optional = (dict_0) => {
    const $cse_9 = dict_0.Functor0();
    return (dict_1) => (a) => dict_0.alt($cse_9.map(Just)(a))(dict_1.pure(Nothing));
  };
  return { Nothing: Nothing, Just: Just, functorMaybe: functorMaybe, applyMaybe: applyMaybe, applicativeMaybe: applicativeMaybe, altMaybe: altMaybe, plusMaybe: plusMaybe, alternativeMaybe: alternativeMaybe, bindMaybe: bindMaybe, monadMaybe: monadMaybe, extendMaybe: extendMaybe, invariantMaybe: invariantMaybe, semigroupMaybe: semigroupMaybe, monoidMaybe: monoidMaybe, semiringMaybe: semiringMaybe, eqMaybe: eqMaybe, eq1Maybe: eq1Maybe, ordMaybe: ordMaybe, ord1Maybe: ord1Maybe, boundedMaybe: boundedMaybe, showMaybe: showMaybe, genericMaybe: genericMaybe, maybe: maybe, maybe$p: maybe$p, fromMaybe: fromMaybe, fromMaybe$p: fromMaybe$p, isJust: isJust, isNothing: isNothing, fromJust: fromJust, optional: optional, maybe$u: maybe$u, maybe$p$u: maybe$p$u, fromMaybe$u: fromMaybe$u, fromMaybe$p$u: fromMaybe$p$u, fromJust$u: fromJust$u };
})();

const $m$Data_Either = (() => {
  const Left = (value0) => ({ tag: 0 /* Left */, _1: value0 });
  const Right = (value0) => ({ tag: 1 /* Right */, _1: value0 });
  const functorEither = { map: ($f) => ($m) => {
    if ($m.tag === 0 /* Left */) {
      return $m;
    }
    if ($m.tag === 1 /* Right */) {
      return { tag: 1 /* Right */, _1: $f($m._1) };
    }
    $runtime.fail();
  } };
  const invariantEither = { imap: (f) => (_unused0) => ($m) => {
    if ($m.tag === 0 /* Left */) {
      return $m;
    }
    if ($m.tag === 1 /* Right */) {
      return { tag: 1 /* Right */, _1: f($m._1) };
    }
    $runtime.fail();
  } };
  const applyEither = { apply: ($clause0) => ($clause1) => {
    if ($clause0.tag === 0 /* Left */) {
      return $clause0;
    }
    if ($clause0.tag === 1 /* Right */) {
      if ($clause1.tag === 0 /* Left */) {
        return $clause1;
      }
      if ($clause1.tag === 1 /* Right */) {
        return { tag: 1 /* Right */, _1: $clause0._1($clause1._1) };
      }
      $runtime.fail();
    }
    $runtime.fail();
  }, Functor0: ($__unused) => functorEither };
  const applicativeEither = { pure: Right, Apply0: ($__unused) => applyEither };
  const altEither = { alt: ($clause0) => ($clause1) => {
    if ($clause0.tag === 0 /* Left */) {
      return $clause1;
    }
    return $clause0;
  }, Functor0: ($__unused) => functorEither };
  const either$u = ($clause0, $clause1, $clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return $clause0($clause2._1);
    }
    if ($clause2.tag === 1 /* Right */) {
      return $clause1($clause2._1);
    }
    $runtime.fail();
  };
  const either = ($a0) => ($a1) => ($a2) => either$u($a0, $a1, $a2);
  const bindEither = { bind: ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return (_unused4) => $clause2;
    }
    if ($clause2.tag === 1 /* Right */) {
      const $0 = $clause2._1;
      return (f) => f($0);
    }
    $runtime.fail();
  }, Apply0: ($__unused) => applyEither };
  const monadEither = { Applicative0: ($__unused) => applicativeEither, Bind1: ($__unused) => bindEither };
  const extendEither = { extend: ($clause0) => ($clause1) => {
    if ($clause1.tag === 0 /* Left */) {
      return $clause1;
    }
    return { tag: 1 /* Right */, _1: $clause0($clause1) };
  }, Functor0: ($__unused) => functorEither };
  const showEither$u = (dict_0, dict_1) => ({ show: ($clause0) => {
    if ($clause0.tag === 0 /* Left */) {
      return "(Left " + dict_0.show($clause0._1) + ")";
    }
    if ($clause0.tag === 1 /* Right */) {
      return "(Right " + dict_1.show($clause0._1) + ")";
    }
    $runtime.fail();
  } });
  const showEither = ($a0) => ($a1) => showEither$u($a0, $a1);
  const eqEither$u = (dict_0, dict_1) => ({ eq: ($x) => ($y) => {
    if ($x.tag === 0 /* Left */) {
      return $y.tag === 0 /* Left */ && dict_0.eq($x._1)($y._1);
    }
    return $x.tag === 1 /* Right */ && ($y.tag === 1 /* Right */ && dict_1.eq($x._1)($y._1));
  } });
  const eqEither = ($a0) => ($a1) => eqEither$u($a0, $a1);
  const ordEither = (dict_0) => {
    const $0 = dict_0.Eq0();
    return (dict_1) => {
      const $1 = dict_1.Eq0();
      const $cse_3 = { eq: ($x) => ($y) => {
        if ($x.tag === 0 /* Left */) {
          return $y.tag === 0 /* Left */ && $0.eq($x._1)($y._1);
        }
        return $x.tag === 1 /* Right */ && ($y.tag === 1 /* Right */ && $1.eq($x._1)($y._1));
      } };
      return { compare: ($x) => ($y) => {
        if ($x.tag === 0 /* Left */) {
          if ($y.tag === 0 /* Left */) {
            const $2 = dict_0.compare($x._1)($y._1);
            if ($2 === 2 /* EQ */) {
              return $m$Data_Ordering.EQ;
            }
            return $2;
          }
          return $m$Data_Ordering.LT;
        }
        if ($y.tag === 0 /* Left */) {
          return $m$Data_Ordering.GT;
        }
        if ($x.tag === 1 /* Right */ && $y.tag === 1 /* Right */) {
          const $2 = dict_1.compare($x._1)($y._1);
          if ($2 === 2 /* EQ */) {
            return $m$Data_Ordering.EQ;
          }
          return $2;
        }
        $runtime.fail();
      }, Eq0: ($__unused) => $cse_3 };
    };
  };
  const boundedEither = (dict_0) => {
    const $cse_5 = dict_0.bottom;
    const $cse_7 = ordEither(dict_0.Ord0());
    return (dict_1) => {
      const $cse_9 = $cse_7(dict_1.Ord0());
      return { top: { tag: 1 /* Right */, _1: dict_1.top }, bottom: { tag: 0 /* Left */, _1: $cse_5 }, Ord0: ($__unused) => $cse_9 };
    };
  };
  const semigroupEither = (dict_0) => ({ append: (x) => (y) => {
    if (x.tag === 0 /* Left */) {
      return x;
    }
    if (x.tag === 1 /* Right */) {
      const $0 = dict_0.append(x._1);
      if (y.tag === 0 /* Left */) {
        return y;
      }
      if (y.tag === 1 /* Right */) {
        return { tag: 1 /* Right */, _1: $0(y._1) };
      }
      $runtime.fail();
    }
    $runtime.fail();
  } });
  const genericEither = { to: ($x) => {
    if ($x.tag === 0 /* Inl */) {
      return { tag: 0 /* Left */, _1: $x._1 };
    }
    if ($x.tag === 1 /* Inr */) {
      return { tag: 1 /* Right */, _1: $x._1 };
    }
    $runtime.fail();
  }, from: ($x) => {
    if ($x.tag === 0 /* Left */) {
      return { tag: 0 /* Inl */, _1: $x._1 };
    }
    if ($x.tag === 1 /* Right */) {
      return { tag: 1 /* Inr */, _1: $x._1 };
    }
    $runtime.fail();
  } };
  const eq1Either = (dict_0) => ({ eq1: (mdict_0) => ($x) => ($y) => {
    if ($x.tag === 0 /* Left */) {
      return $y.tag === 0 /* Left */ && dict_0.eq($x._1)($y._1);
    }
    return $x.tag === 1 /* Right */ && ($y.tag === 1 /* Right */ && mdict_0.eq($x._1)($y._1));
  } });
  const ord1Either = (dict_0) => {
    const $0 = dict_0.Eq0();
    const $cse_15 = { eq1: (mdict_0) => ($x) => ($y) => {
      if ($x.tag === 0 /* Left */) {
        return $y.tag === 0 /* Left */ && $0.eq($x._1)($y._1);
      }
      return $x.tag === 1 /* Right */ && ($y.tag === 1 /* Right */ && mdict_0.eq($x._1)($y._1));
    } };
    return { compare1: (mdict_0) => ($x) => ($y) => {
      if ($x.tag === 0 /* Left */) {
        if ($y.tag === 0 /* Left */) {
          const $1 = dict_0.compare($x._1)($y._1);
          if ($1 === 2 /* EQ */) {
            return $m$Data_Ordering.EQ;
          }
          return $1;
        }
        return $m$Data_Ordering.LT;
      }
      if ($y.tag === 0 /* Left */) {
        return $m$Data_Ordering.GT;
      }
      if ($x.tag === 1 /* Right */ && $y.tag === 1 /* Right */) {
        const $1 = mdict_0.compare($x._1)($y._1);
        if ($1 === 2 /* EQ */) {
          return $m$Data_Ordering.EQ;
        }
        return $1;
      }
      $runtime.fail();
    }, Eq10: ($__unused) => $cse_15 };
  };
  const choose = (dict_0) => {
    const $cse_16 = dict_0.Functor0();
    return (a) => (b) => dict_0.alt($cse_16.map(Left)(a))($cse_16.map(Right)(b));
  };
  const isLeft = ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return true;
    }
    if ($clause2.tag === 1 /* Right */) {
      return false;
    }
    $runtime.fail();
  };
  const isRight = ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return false;
    }
    if ($clause2.tag === 1 /* Right */) {
      return true;
    }
    $runtime.fail();
  };
  const fromLeft$u = ($clause0, $clause1) => {
    if ($clause1.tag === 0 /* Left */) {
      return $clause1._1;
    }
    return $clause0;
  };
  const fromLeft = ($a0) => ($a1) => fromLeft$u($a0, $a1);
  const fromLeft$p$u = ($clause0, $clause1) => {
    if ($clause1.tag === 0 /* Left */) {
      return $clause1._1;
    }
    return $clause0();
  };
  const fromLeft$p = ($a0) => ($a1) => fromLeft$p$u($a0, $a1);
  const fromRight$u = ($clause0, $clause1) => {
    if ($clause1.tag === 1 /* Right */) {
      return $clause1._1;
    }
    return $clause0;
  };
  const fromRight = ($a0) => ($a1) => fromRight$u($a0, $a1);
  const fromRight$p$u = ($clause0, $clause1) => {
    if ($clause1.tag === 1 /* Right */) {
      return $clause1._1;
    }
    return $clause0();
  };
  const fromRight$p = ($a0) => ($a1) => fromRight$p$u($a0, $a1);
  const note$u = (a, $clause2) => {
    if ($clause2 === $m$Data_Maybe.Nothing) {
      return { tag: 0 /* Left */, _1: a };
    }
    return { tag: 1 /* Right */, _1: $clause2._1 };
  };
  const note = ($a0) => ($a1) => note$u($a0, $a1);
  const note$p$u = (f, $clause2) => {
    if ($clause2 === $m$Data_Maybe.Nothing) {
      return { tag: 0 /* Left */, _1: f() };
    }
    return { tag: 1 /* Right */, _1: $clause2._1 };
  };
  const note$p = ($a0) => ($a1) => note$p$u($a0, $a1);
  const hush = ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return $m$Data_Maybe.Nothing;
    }
    if ($clause2.tag === 1 /* Right */) {
      return { _1: $clause2._1 };
    }
    $runtime.fail();
  };
  const blush = ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return { _1: $clause2._1 };
    }
    if ($clause2.tag === 1 /* Right */) {
      return $m$Data_Maybe.Nothing;
    }
    $runtime.fail();
  };
  return { Left: Left, Right: Right, functorEither: functorEither, invariantEither: invariantEither, applyEither: applyEither, applicativeEither: applicativeEither, altEither: altEither, either: either, bindEither: bindEither, monadEither: monadEither, extendEither: extendEither, showEither: showEither, eqEither: eqEither, ordEither: ordEither, boundedEither: boundedEither, semigroupEither: semigroupEither, genericEither: genericEither, eq1Either: eq1Either, ord1Either: ord1Either, choose: choose, isLeft: isLeft, isRight: isRight, fromLeft: fromLeft, fromLeft$p: fromLeft$p, fromRight: fromRight, fromRight$p: fromRight$p, note: note, note$p: note$p, hush: hush, blush: blush, either$u: either$u, showEither$u: showEither$u, eqEither$u: eqEither$u, fromLeft$u: fromLeft$u, fromLeft$p$u: fromLeft$p$u, fromRight$u: fromRight$u, fromRight$p$u: fromRight$p$u, note$u: note$u, note$p$u: note$p$u };
})();

const $m$Data_Tuple = (() => {
  const Tuple = (value0) => (value1) => ({ _1: value0, _2: value1 });
  const showTuple$u = (dict_0, dict_1) => ({ show: (_arg0) => "(Tuple " + dict_0.show(_arg0._1) + " " + dict_1.show(_arg0._2) + ")" });
  const showTuple = ($a0) => ($a1) => showTuple$u($a0, $a1);
  const eqTuple$u = (dict_0, dict_1) => ({ eq: ($x) => ($y) => dict_0.eq($x._1)($y._1) && dict_1.eq($x._2)($y._2) });
  const eqTuple = ($a0) => ($a1) => eqTuple$u($a0, $a1);
  const ordTuple = (dict_0) => {
    const $0 = dict_0.Eq0();
    return (dict_1) => {
      const $1 = dict_1.Eq0();
      const $cse_3 = { eq: ($x) => ($y) => $0.eq($x._1)($y._1) && $1.eq($x._2)($y._2) };
      return { compare: ($x) => ($y) => {
        const $2 = dict_0.compare($x._1)($y._1);
        if ($2 === 2 /* EQ */) {
          const $3 = dict_1.compare($x._2)($y._2);
          if ($3 === 2 /* EQ */) {
            return $m$Data_Ordering.EQ;
          }
          return $3;
        }
        return $2;
      }, Eq0: ($__unused) => $cse_3 };
    };
  };
  const boundedTuple = (dict_0) => {
    const $cse_4 = dict_0.top;
    const $cse_6 = dict_0.bottom;
    const $cse_9 = ordTuple(dict_0.Ord0());
    return (dict_1) => {
      const $cse_11 = $cse_9(dict_1.Ord0());
      return { top: { _1: $cse_4, _2: dict_1.top }, bottom: { _1: $cse_6, _2: dict_1.bottom }, Ord0: ($__unused) => $cse_11 };
    };
  };
  const semigroupoidTuple = { compose: (_arg0) => (_arg3) => ({ _1: _arg3._1, _2: _arg0._2 }) };
  const semigroupTuple$u = (dict_0, dict_1) => ({ append: (_arg0) => (_arg3) => ({ _1: dict_0.append(_arg0._1)(_arg3._1), _2: dict_1.append(_arg0._2)(_arg3._2) }) });
  const semigroupTuple = ($a0) => ($a1) => semigroupTuple$u($a0, $a1);
  const monoidTuple = (dict_0) => {
    const $cse_12 = dict_0.mempty;
    const $0 = dict_0.Semigroup0();
    return (dict_1) => {
      const $1 = dict_1.Semigroup0();
      const $cse_17 = { append: (_arg0) => (_arg3) => ({ _1: $0.append(_arg0._1)(_arg3._1), _2: $1.append(_arg0._2)(_arg3._2) }) };
      return { mempty: { _1: $cse_12, _2: dict_1.mempty }, Semigroup0: ($__unused) => $cse_17 };
    };
  };
  const semiringTuple = (dict_0) => {
    const $cse_18 = dict_0.zero;
    const $cse_20 = dict_0.one;
    return (dict_1) => ({ add: (_arg0) => (_arg3) => ({ _1: dict_0.add(_arg0._1)(_arg3._1), _2: dict_1.add(_arg0._2)(_arg3._2) }), zero: { _1: $cse_18, _2: dict_1.zero }, mul: (_arg0) => (_arg3) => ({ _1: dict_0.mul(_arg0._1)(_arg3._1), _2: dict_1.mul(_arg0._2)(_arg3._2) }), one: { _1: $cse_20, _2: dict_1.one } });
  };
  const ringTuple = (dict_0) => {
    const $0 = dict_0.Semiring0();
    const $cse_18 = $0.zero;
    const $cse_20 = $0.one;
    return (dict_1) => {
      const $1 = dict_1.Semiring0();
      const $cse_25 = { add: (_arg0) => (_arg3) => ({ _1: $0.add(_arg0._1)(_arg3._1), _2: $1.add(_arg0._2)(_arg3._2) }), zero: { _1: $cse_18, _2: $1.zero }, mul: (_arg0) => (_arg3) => ({ _1: $0.mul(_arg0._1)(_arg3._1), _2: $1.mul(_arg0._2)(_arg3._2) }), one: { _1: $cse_20, _2: $1.one } };
      return { sub: (_arg0) => (_arg3) => ({ _1: dict_0.sub(_arg0._1)(_arg3._1), _2: dict_1.sub(_arg0._2)(_arg3._2) }), Semiring0: ($__unused) => $cse_25 };
    };
  };
  const commutativeRingTuple = (dict_0) => {
    const $cse_27 = ringTuple(dict_0.Ring0());
    return (dict_1) => {
      const $cse_29 = $cse_27(dict_1.Ring0());
      return { Ring0: ($__unused) => $cse_29 };
    };
  };
  const heytingAlgebraTuple = (dict_0) => {
    const $cse_30 = dict_0.ff;
    const $cse_32 = dict_0.tt;
    return (dict_1) => ({ ff: { _1: $cse_30, _2: dict_1.ff }, tt: { _1: $cse_32, _2: dict_1.tt }, implies: (_arg0) => (_arg3) => ({ _1: dict_0.implies(_arg0._1)(_arg3._1), _2: dict_1.implies(_arg0._2)(_arg3._2) }), conj: (_arg0) => (_arg3) => ({ _1: dict_0.conj(_arg0._1)(_arg3._1), _2: dict_1.conj(_arg0._2)(_arg3._2) }), disj: (_arg0) => (_arg3) => ({ _1: dict_0.disj(_arg0._1)(_arg3._1), _2: dict_1.disj(_arg0._2)(_arg3._2) }), not: (_arg0) => ({ _1: dict_0.not(_arg0._1), _2: dict_1.not(_arg0._2) }) });
  };
  const booleanAlgebraTuple = (dict_0) => {
    const $cse_35 = heytingAlgebraTuple(dict_0.HeytingAlgebra0());
    return (dict_1) => {
      const $cse_37 = $cse_35(dict_1.HeytingAlgebra0());
      return { HeytingAlgebra0: ($__unused) => $cse_37 };
    };
  };
  const functorTuple = { map: ($f) => ($m) => ({ _1: $m._1, _2: $f($m._2) }) };
  const invariantTuple = { imap: (f) => (_unused0) => ($m) => ({ _1: $m._1, _2: f($m._2) }) };
  const applyTuple = (dict_0) => ({ apply: (_arg0) => (_arg3) => ({ _1: dict_0.append(_arg0._1)(_arg3._1), _2: _arg0._2(_arg3._2) }), Functor0: ($__unused) => functorTuple });
  const applicativeTuple = (dict_0) => {
    const $0 = dict_0.Semigroup0();
    const $cse_40 = { apply: (_arg0) => (_arg3) => ({ _1: $0.append(_arg0._1)(_arg3._1), _2: _arg0._2(_arg3._2) }), Functor0: ($__unused) => functorTuple };
    return { pure: Tuple(dict_0.mempty), Apply0: ($__unused) => $cse_40 };
  };
  const bindTuple = (dict_0) => {
    const $cse_41 = { apply: (_arg0) => (_arg3) => ({ _1: dict_0.append(_arg0._1)(_arg3._1), _2: _arg0._2(_arg3._2) }), Functor0: ($__unused) => functorTuple };
    return { bind: (_arg0) => (f) => {
      const $0 = f(_arg0._2);
      return { _1: dict_0.append(_arg0._1)($0._1), _2: $0._2 };
    }, Apply0: ($__unused) => $cse_41 };
  };
  const monadTuple = (dict_0) => {
    const $0 = dict_0.Semigroup0();
    const $cse_40 = { apply: (_arg0) => (_arg3) => ({ _1: $0.append(_arg0._1)(_arg3._1), _2: _arg0._2(_arg3._2) }), Functor0: ($__unused) => functorTuple };
    const $cse_42 = { pure: Tuple(dict_0.mempty), Apply0: ($__unused) => $cse_40 };
    const $1 = dict_0.Semigroup0();
    const $cse_41 = { apply: (_arg0) => (_arg3) => ({ _1: $1.append(_arg0._1)(_arg3._1), _2: _arg0._2(_arg3._2) }), Functor0: ($__unused) => functorTuple };
    const $cse_44 = { bind: (_arg0) => (f) => {
      const $2 = f(_arg0._2);
      return { _1: $1.append(_arg0._1)($2._1), _2: $2._2 };
    }, Apply0: ($__unused) => $cse_41 };
    return { Applicative0: ($__unused) => $cse_42, Bind1: ($__unused) => $cse_44 };
  };
  const extendTuple = { extend: (f) => (_arg0) => ({ _1: _arg0._1, _2: f(_arg0) }), Functor0: ($__unused) => functorTuple };
  const snd = (_arg0) => _arg0._2;
  const comonadTuple = { extract: snd, Extend0: ($__unused) => extendTuple };
  const fst = (_arg0) => _arg0._1;
  const lazyTuple$u = (dict_0, dict_1) => ({ defer: (f) => ({ _1: dict_0.defer((_unused5) => f()._1), _2: dict_1.defer((_unused11) => f()._2) }) });
  const lazyTuple = ($a0) => ($a1) => lazyTuple$u($a0, $a1);
  const eq1Tuple = (dict_0) => ({ eq1: (mdict_0) => ($x) => ($y) => dict_0.eq($x._1)($y._1) && mdict_0.eq($x._2)($y._2) });
  const ord1Tuple = (dict_0) => {
    const $0 = dict_0.Eq0();
    const $cse_50 = { eq1: (mdict_0) => ($x) => ($y) => $0.eq($x._1)($y._1) && mdict_0.eq($x._2)($y._2) };
    return { compare1: (mdict_0) => ($x) => ($y) => {
      const $1 = dict_0.compare($x._1)($y._1);
      if ($1 === 2 /* EQ */) {
        const $2 = mdict_0.compare($x._2)($y._2);
        if ($2 === 2 /* EQ */) {
          return $m$Data_Ordering.EQ;
        }
        return $2;
      }
      return $1;
    }, Eq10: ($__unused) => $cse_50 };
  };
  const genericTuple = { to: ($x) => ({ _1: $x._1, _2: $x._2 }), from: ($x) => ({ _1: $x._1, _2: $x._2 }) };
  const curry$u = (f, a, b) => f({ _1: a, _2: b });
  const curry = ($a0) => ($a1) => ($a2) => curry$u($a0, $a1, $a2);
  const uncurry$u = (f, _arg0) => f(_arg0._1)(_arg0._2);
  const uncurry = ($a0) => ($a1) => uncurry$u($a0, $a1);
  const swap = (_arg0) => ({ _1: _arg0._2, _2: _arg0._1 });
  return { Tuple: Tuple, showTuple: showTuple, eqTuple: eqTuple, ordTuple: ordTuple, boundedTuple: boundedTuple, semigroupoidTuple: semigroupoidTuple, semigroupTuple: semigroupTuple, monoidTuple: monoidTuple, semiringTuple: semiringTuple, ringTuple: ringTuple, commutativeRingTuple: commutativeRingTuple, heytingAlgebraTuple: heytingAlgebraTuple, booleanAlgebraTuple: booleanAlgebraTuple, functorTuple: functorTuple, invariantTuple: invariantTuple, applyTuple: applyTuple, applicativeTuple: applicativeTuple, bindTuple: bindTuple, monadTuple: monadTuple, extendTuple: extendTuple, snd: snd, comonadTuple: comonadTuple, fst: fst, lazyTuple: lazyTuple, eq1Tuple: eq1Tuple, ord1Tuple: ord1Tuple, genericTuple: genericTuple, curry: curry, uncurry: uncurry, swap: swap, showTuple$u: showTuple$u, eqTuple$u: eqTuple$u, semigroupTuple$u: semigroupTuple$u, lazyTuple$u: lazyTuple$u, curry$u: curry$u, uncurry$u: uncurry$u };
})();

const $m$Data_Bifunctor = (() => {
  const bimap = (dict) => dict.bimap;
  const bifunctorEither = { bimap: ($clause0) => ($clause1) => ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return { tag: 0 /* Left */, _1: $clause0($clause2._1) };
    }
    if ($clause2.tag === 1 /* Right */) {
      return { tag: 1 /* Right */, _1: $clause1($clause2._1) };
    }
    $runtime.fail();
  } };
  const bifunctorTuple = { bimap: (f) => (g) => (_arg0) => ({ _1: f(_arg0._1), _2: g(_arg0._2) }) };
  const bifunctorConst = { bimap: (f) => (_unused0) => (_arg1) => f(_arg1) };
  const lmap$u = (dict_0, f) => dict_0.bimap(f)((x) => x);
  const lmap = ($a0) => ($a1) => lmap$u($a0, $a1);
  const rmap = (dict_0) => dict_0.bimap((x) => x);
  const bivoid = (dict_0) => dict_0.bimap((_unused0) => undefined)((_unused0) => undefined);
  return { bimap: bimap, bifunctorEither: bifunctorEither, bifunctorTuple: bifunctorTuple, bifunctorConst: bifunctorConst, lmap: lmap, rmap: rmap, bivoid: bivoid, lmap$u: lmap$u };
})();

const $m$Data_Identity = (() => {
  const Identity = (x) => x;
  const showIdentity = (dict_0) => ({ show: (_arg0) => "(Identity " + dict_0.show(_arg0) + ")" });
  const functorIdentity = { map: ($f) => ($m) => $f($m) };
  const invariantIdentity = { imap: (f) => (_unused0) => ($m) => f($m) };
  const altIdentity = { alt: (x) => (_unused0) => x, Functor0: ($__unused) => functorIdentity };
  const applyIdentity = { apply: (_arg0) => (_arg2) => _arg0(_arg2), Functor0: ($__unused) => functorIdentity };
  const applicativeIdentity = { pure: (x) => x, Apply0: ($__unused) => applyIdentity };
  const bindIdentity = { bind: (_arg0) => (f) => f(_arg0), Apply0: ($__unused) => applyIdentity };
  const monadIdentity = { Applicative0: ($__unused) => applicativeIdentity, Bind1: ($__unused) => bindIdentity };
  const extendIdentity = { extend: (f) => (m) => f(m), Functor0: ($__unused) => functorIdentity };
  const comonadIdentity = { extract: (_arg0) => _arg0, Extend0: ($__unused) => extendIdentity };
  const newtypeIdentity = { Coercible0: ($__unused) => undefined };
  const eqIdentity = (dict_0) => dict_0;
  const ordIdentity = (dict_0) => dict_0;
  const boundedIdentity = (dict_0) => dict_0;
  const heytingAlgebraIdentity = (dict_0) => dict_0;
  const booleanAlgebraIdentity = (dict_0) => dict_0;
  const semigroupIdentity = (dict_0) => dict_0;
  const monoidIdentity = (dict_0) => dict_0;
  const semiringIdentity = (dict_0) => dict_0;
  const euclideanRingIdentity = (dict_0) => dict_0;
  const ringIdentity = (dict_0) => dict_0;
  const commutativeRingIdentity = (dict_0) => dict_0;
  const lazyIdentity = (dict_0) => dict_0;
  const eq1Identity = { eq1: (mdict_0) => mdict_0.eq };
  const ord1Identity = { compare1: (mdict_0) => mdict_0.compare, Eq10: ($__unused) => eq1Identity };
  return { Identity: Identity, showIdentity: showIdentity, functorIdentity: functorIdentity, invariantIdentity: invariantIdentity, altIdentity: altIdentity, applyIdentity: applyIdentity, applicativeIdentity: applicativeIdentity, bindIdentity: bindIdentity, monadIdentity: monadIdentity, extendIdentity: extendIdentity, comonadIdentity: comonadIdentity, newtypeIdentity: newtypeIdentity, eqIdentity: eqIdentity, ordIdentity: ordIdentity, boundedIdentity: boundedIdentity, heytingAlgebraIdentity: heytingAlgebraIdentity, booleanAlgebraIdentity: booleanAlgebraIdentity, semigroupIdentity: semigroupIdentity, monoidIdentity: monoidIdentity, semiringIdentity: semiringIdentity, euclideanRingIdentity: euclideanRingIdentity, ringIdentity: ringIdentity, commutativeRingIdentity: commutativeRingIdentity, lazyIdentity: lazyIdentity, eq1Identity: eq1Identity, ord1Identity: ord1Identity };
})();

const $m$Effect = (() => {
  const $foreign = (() => {
    const pureE = function (a) {
      return function () {
        return a;
      };
    };

    const bindE = function (a) {
      return function (f) {
        return function () {
          return f(a())();
        };
      };
    };

    const untilE = function (f) {
      return function () {
        while (!f());
      };
    };

    const whileE = function (f) {
      return function (a) {
        return function () {
          while (f()) {
            a();
          }
        };
      };
    };

    const forE = function (lo) {
      return function (hi) {
        return function (f) {
          return function () {
            for (var i = lo; i < hi; i++) {
              f(i)();
            }
          };
        };
      };
    };

    const foreachE = function (as) {
      return function (f) {
        return function () {
          for (var i = 0, l = as.length; i < l; i++) {
            f(as[i])();
          }
        };
      };
    };

    return { pureE: pureE, bindE: bindE, untilE: untilE, whileE: whileE, forE: forE, foreachE: foreachE };
  })();
  const bindEffect = { bind: $foreign.bindE, Apply0: ($__unused) => applyEffect$lazy() };
  const monadEffect = { Applicative0: ($__unused) => applicativeEffect, Bind1: ($__unused) => bindEffect };
  const applicativeEffect = { pure: $foreign.pureE, Apply0: ($__unused) => applyEffect$lazy() };
  const applyEffect$lazy = $runtime.binding("applyEffect", () => ({ apply: (() => {
    const $cse_6 = monadEffect.Bind1();
    const $cse_7 = monadEffect.Applicative0();
    return (f) => (a) => $cse_6.bind(f)((f$p) => $cse_6.bind(a)((a$p) => $cse_7.pure(f$p(a$p))));
  })(), Functor0: ($__unused) => functorEffect$lazy() }));
  const functorEffect$lazy = $runtime.binding("functorEffect", () => {
    const $cse_0 = applicativeEffect.Apply0();
    return { map: (f) => (a) => $cse_0.apply(applicativeEffect.pure(f))(a) };
  });
  const applyEffect = applyEffect$lazy();
  const functorEffect = functorEffect$lazy();
  const semigroupEffect = (dict_0) => ({ append: (a) => (b) => () => {
    const a$p$i0 = a();
    const f$p = dict_0.append(a$p$i0);
    const a$p = b();
    return f$p(a$p);
  } });
  const monoidEffect = (dict_0) => {
    const $0 = dict_0.Semigroup0();
    const $cse_2 = { append: (a) => (b) => () => {
      const a$p$i0 = a();
      const f$p = $0.append(a$p$i0);
      const a$p = b();
      return f$p(a$p);
    } };
    return { mempty: () => dict_0.mempty, Semigroup0: ($__unused) => $cse_2 };
  };
  return { bindEffect: bindEffect, monadEffect: monadEffect, applyEffect: applyEffect, applicativeEffect: applicativeEffect, functorEffect: functorEffect, semigroupEffect: semigroupEffect, monoidEffect: monoidEffect, bindE: $foreign.bindE, forE: $foreign.forE, foreachE: $foreign.foreachE, pureE: $foreign.pureE, untilE: $foreign.untilE, whileE: $foreign.whileE };
})();

const $m$Effect_Ref = (() => {
  const $foreign = (() => {
    const _new = function (val) {
      return function () {
        return { value: val };
      };
    };

    const newWithSelf = function (f) {
      return function () {
        var ref = { value: null };
        ref.value = f(ref);
        return ref;
      };
    };

    const read = function (ref) {
      return function () {
        return ref.value;
      };
    };

    const modifyImpl = function (f) {
      return function (ref) {
        return function () {
          var t = f(ref.value);
          ref.value = t.state;
          return t.value;
        };
      };
    };

    const write = function (val) {
      return function (ref) {
        return function () {
          ref.value = val;
        };
      };
    };

    return { _new: _new, newWithSelf: newWithSelf, read: read, modifyImpl: modifyImpl, write: write };
  })();
  const $$new = $foreign._new;
  const modify$p = $foreign.modifyImpl;
  const modify = (f) => modify$p((s) => {
    const s$p = f(s);
    return { state: s$p, value: s$p };
  });
  const modify_$e = (f, s) => {
    const $0 = s.value;
    s.value = f($0);
    return undefined;
  };
  const modify_ = ($a0) => ($a1) => () => modify_$e($a0, $a1);
  return { $$new: $$new, modify$p: modify$p, modify: modify, modify_: modify_, modify_$e: modify_$e, _new: $foreign._new, modifyImpl: $foreign.modifyImpl, newWithSelf: $foreign.newWithSelf, read: $foreign.read, write: $foreign.write };
})();

const $m$Partial = (() => {
  const $foreign = (() => {
    // module Partial

    const _crashWith = function (msg) {
      throw new Error(msg);
    };

    return { _crashWith: _crashWith };
  })();
  const crashWith = (dict_0) => $foreign._crashWith;
  const crash = (dict_0) => $foreign._crashWith("Partial.crash: partial function");
  return { crashWith: crashWith, crash: crash, _crashWith: $foreign._crashWith };
})();

const $m$Partial_Unsafe = (() => {
  const $foreign = (() => {
    // module Partial.Unsafe

    const _unsafePartial = function (f) {
      return f();
    };

    return { _unsafePartial: _unsafePartial };
  })();
  const unsafePartial = $foreign._unsafePartial;
  const unsafeCrashWith = (msg) => $m$Partial._crashWith(msg);
  return { unsafePartial: unsafePartial, unsafeCrashWith: unsafeCrashWith, _unsafePartial: $foreign._unsafePartial };
})();

const $m$Control_Monad_Rec_Class = (() => {
  const tailRecM = (dict) => dict.tailRecM;
  const Loop = (value0) => ({ tag: 0 /* Loop */, _1: value0 });
  const Done = (value0) => ({ tag: 1 /* Done */, _1: value0 });
  const bifunctorStep = { bimap: ($clause0) => ($clause1) => ($clause2) => {
    if ($clause2.tag === 0 /* Loop */) {
      return { tag: 0 /* Loop */, _1: $clause0($clause2._1) };
    }
    if ($clause2.tag === 1 /* Done */) {
      return { tag: 1 /* Done */, _1: $clause1($clause2._1) };
    }
    $runtime.fail();
  } };
  const tailRec = (f) => {
    const go = (go$a0$copy) => {
      let go$a0 = go$a0$copy;
      while (true) {
        const $clause0 = go$a0;
        if ($clause0.tag === 0 /* Loop */) {
          go$a0 = f($clause0._1);
          continue;
        }
        if ($clause0.tag === 1 /* Done */) {
          return $clause0._1;
        }
        $runtime.fail();
      }
    };
    return (x) => go(f(x));
  };
  const monadRecIdentity = { tailRecM: (f) => (x) => {
    let $trm = x;
    while (true) {
      const x$1 = $trm;
      const $step = f(x$1);
      if ($step.tag === 0 /* Loop */) {
        $trm = $step._1;
        continue;
      }
      return $step._1;
    }
  }, Monad0: ($__unused) => $m$Data_Identity.monadIdentity };
  const monadRecEffect = { tailRecM: (f) => (a) => {
    const $0 = f(a);
    return () => {
      const $1 = $0();
      const r = { value: $1 };
      while (true) {
        const $case_arg_0 = r.value;
        if ($case_arg_0.tag === 0 /* Loop */) {
          const e = f($case_arg_0._1)();
          r.value = e;
          continue;
        }
        if ($case_arg_0.tag === 1 /* Done */) {
          break;
        }
        $runtime.fail();
      }
      const a$p = r.value;
      if (a$p.tag === 1 /* Done */) {
        return a$p._1;
      }
      $runtime.fail();
    };
  }, Monad0: ($__unused) => $m$Effect.monadEffect };
  const monadRecFunction = { tailRecM: (f) => (a0) => (e) => {
    let $trm = a0;
    while (true) {
      const a = $trm;
      const $step = f(a)(e);
      if ($step.tag === 0 /* Loop */) {
        $trm = $step._1;
        continue;
      }
      return $step._1;
    }
  }, Monad0: ($__unused) => $m$Control_Monad.monadFn };
  const monadRecEither = { tailRecM: (f) => (a0) => {
    let $trm = f(a0);
    while (true) {
      const $clause0 = $trm;
      if ($clause0.tag === 0 /* Left */) {
        return $clause0;
      }
      if ($clause0.tag === 1 /* Right */) {
        if ($clause0._1.tag === 0 /* Loop */) {
          $trm = f($clause0._1._1);
          continue;
        }
        if ($clause0._1.tag === 1 /* Done */) {
          return { tag: 1 /* Right */, _1: $clause0._1._1 };
        }
        $runtime.fail();
      }
      $runtime.fail();
    }
  }, Monad0: ($__unused) => $m$Data_Either.monadEither };
  const monadRecMaybe = { tailRecM: (f) => (a0) => {
    let $trm = f(a0);
    while (true) {
      const $clause0 = $trm;
      if ($clause0 === $m$Data_Maybe.Nothing) {
        return $m$Data_Maybe.Nothing;
      }
      if ($clause0._1.tag === 0 /* Loop */) {
        $trm = f($clause0._1._1);
        continue;
      }
      if ($clause0._1.tag === 1 /* Done */) {
        return { _1: $clause0._1._1 };
      }
      $runtime.fail();
    }
  }, Monad0: ($__unused) => $m$Data_Maybe.monadMaybe };
  const functorStep = { map: ($f) => ($m) => {
    if ($m.tag === 0 /* Loop */) {
      return $m;
    }
    if ($m.tag === 1 /* Done */) {
      return { tag: 1 /* Done */, _1: $f($m._1) };
    }
    $runtime.fail();
  } };
  const tailRecM2$u = (dict_0, f, a, b) => dict_0.tailRecM((o) => f(o.a)(o.b))({ a, b });
  const tailRecM2 = ($a0) => ($a1) => ($a2) => ($a3) => tailRecM2$u($a0, $a1, $a2, $a3);
  const tailRecM3$u = (dict_0, f, a, b, c) => dict_0.tailRecM((o) => f(o.a)(o.b)(o.c))({ a, b, c });
  const tailRecM3 = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => tailRecM3$u($a0, $a1, $a2, $a3, $a4);
  const tailRec2$u = (f, a, b) => {
    let $trm = { a, b };
    while (true) {
      const o = $trm;
      const $step = f(o.a)(o.b);
      if ($step.tag === 0 /* Loop */) {
        $trm = $step._1;
        continue;
      }
      return $step._1;
    }
  };
  const tailRec2 = ($a0) => ($a1) => ($a2) => tailRec2$u($a0, $a1, $a2);
  const tailRec3$u = (f, a, b, c) => {
    let $trm = { a, b, c };
    while (true) {
      const o = $trm;
      const $step = f(o.a)(o.b)(o.c);
      if ($step.tag === 0 /* Loop */) {
        $trm = $step._1;
        continue;
      }
      return $step._1;
    }
  };
  const tailRec3 = ($a0) => ($a1) => ($a2) => ($a3) => tailRec3$u($a0, $a1, $a2, $a3);
  const forever = (dict_0) => {
    const $cse_3 = dict_0.Monad0().Applicative0().Apply0().Functor0();
    return (ma) => dict_0.tailRecM((u) => $cse_3.map((_unused0) => ({ tag: 0 /* Loop */, _1: u }))(ma))();
  };
  const whileJust = (dict_0) => {
    const $cse_8 = dict_0.Semigroup0();
    const $cse_9 = dict_0.mempty;
    return (dict_1) => {
      const $cse_7 = dict_1.Monad0().Applicative0().Apply0().Functor0();
      return (m) => dict_1.tailRecM((v) => $cse_7.map(($case_arg_0) => {
        if ($case_arg_0 === $m$Data_Maybe.Nothing) {
          return { tag: 1 /* Done */, _1: v };
        }
        return { tag: 0 /* Loop */, _1: $cse_8.append(v)($case_arg_0._1) };
      })(m))($cse_9);
    };
  };
  const untilJust = (dict_0) => {
    const $cse_13 = dict_0.Monad0().Applicative0().Apply0().Functor0();
    return (m) => dict_0.tailRecM((_unused5) => $cse_13.map(($case_arg_0) => {
      if ($case_arg_0 === $m$Data_Maybe.Nothing) {
        return { tag: 0 /* Loop */, _1: undefined };
      }
      return { tag: 1 /* Done */, _1: $case_arg_0._1 };
    })(m))();
  };
  const loop2$u = (a, b) => ({ tag: 0 /* Loop */, _1: { a, b } });
  const loop2 = ($a0) => ($a1) => loop2$u($a0, $a1);
  const loop3$u = (a, b, c) => ({ tag: 0 /* Loop */, _1: { a, b, c } });
  const loop3 = ($a0) => ($a1) => ($a2) => loop3$u($a0, $a1, $a2);
  return { tailRecM: tailRecM, Loop: Loop, Done: Done, bifunctorStep: bifunctorStep, tailRec: tailRec, monadRecIdentity: monadRecIdentity, monadRecEffect: monadRecEffect, monadRecFunction: monadRecFunction, monadRecEither: monadRecEither, monadRecMaybe: monadRecMaybe, functorStep: functorStep, tailRecM2: tailRecM2, tailRecM3: tailRecM3, tailRec2: tailRec2, tailRec3: tailRec3, forever: forever, whileJust: whileJust, untilJust: untilJust, loop2: loop2, loop3: loop3, tailRecM2$u: tailRecM2$u, tailRecM3$u: tailRecM3$u, tailRec2$u: tailRec2$u, tailRec3$u: tailRec3$u, loop2$u: loop2$u, loop3$u: loop3$u };
})();

const $m$Control_Monad_ST_Internal = (() => {
  const $foreign = (() => {
    const map_ = function (f) {
      return function (a) {
        return function () {
          return f(a());
        };
      };
    };

    const pure_ = function (a) {
      return function () {
        return a;
      };
    };

    const bind_ = function (a) {
      return function (f) {
        return function () {
          return f(a())();
        };
      };
    };

    const run = function (f) {
      return f();
    };

    function whileST(f) {
      return function (a) {
        return function () {
          while (f()) {
            a();
          }
        };
      };
    }

    function forST(lo) {
      return function (hi) {
        return function (f) {
          return function () {
            for (var i = lo; i < hi; i++) {
              f(i)();
            }
          };
        };
      };
    }

    const foreach = function (as) {
      return function (f) {
        return function () {
          for (var i = 0, l = as.length; i < l; i++) {
            f(as[i])();
          }
        };
      };
    };

    function newSTRef(val) {
      return function () {
        return { value: val };
      };
    }

    const read = function (ref) {
      return function () {
        return ref.value;
      };
    };

    const modifyImpl = function (f) {
      return function (ref) {
        return function () {
          var t = f(ref.value);
          ref.value = t.state;
          return t.value;
        };
      };
    };

    const write = function (a) {
      return function (ref) {
        return function () {
          return ref.value = a; // eslint-disable-line no-return-assign
        };
      };
    };

    return { map_: map_, pure_: pure_, bind_: bind_, run: run, while: whileST, for: forST, foreach: foreach, new: newSTRef, read: read, modifyImpl: modifyImpl, write: write };
  })();
  const functorST = { map: $foreign.map_ };
  const bindST = { bind: $foreign.bind_, Apply0: ($__unused) => applyST$lazy() };
  const applicativeST = { pure: $foreign.pure_, Apply0: ($__unused) => applyST$lazy() };
  const monadST = { Applicative0: ($__unused) => applicativeST, Bind1: ($__unused) => bindST };
  const applyST$lazy = $runtime.binding("applyST", () => ({ apply: (() => {
    const $cse_6 = monadST.Bind1();
    const $cse_7 = monadST.Applicative0();
    return (f) => (a) => $cse_6.bind(f)((f$p) => $cse_6.bind(a)((a$p) => $cse_7.pure(f$p(a$p))));
  })(), Functor0: ($__unused) => functorST }));
  const applyST = applyST$lazy();
  const monadRecST = { tailRecM: (f) => (a) => {
    const $0 = f(a);
    return () => {
      const $1$i0 = $0();
      const r = { value: $1$i0 };
      while (r.value.tag === 0 /* Loop */) {
        const $case_arg_0 = r.value;
        if ($case_arg_0.tag === 0 /* Loop */) {
          const e = f($case_arg_0._1)();
          r.value = e;
          continue;
        }
        if ($case_arg_0.tag === 1 /* Done */) {
          continue;
        }
        $runtime.fail();
      }
      const $1 = r.value;
      if ($1.tag === 1 /* Done */) {
        return $1._1;
      }
      $runtime.fail();
    };
  }, Monad0: ($__unused) => monadST };
  const semigroupST = (dict_0) => ({ append: (a) => (b) => () => {
    const $0 = a();
    const a$p = b();
    return dict_0.append($0)(a$p);
  } });
  const monoidST = (dict_0) => {
    const $0 = dict_0.Semigroup0();
    const $cse_2 = { append: (a) => (b) => () => {
      const $1 = a();
      const a$p = b();
      return $0.append($1)(a$p);
    } };
    return { mempty: () => dict_0.mempty, Semigroup0: ($__unused) => $cse_2 };
  };
  const modify$p = $foreign.modifyImpl;
  const modify = (f) => $foreign.modifyImpl((s) => {
    const s$p = f(s);
    return { state: s$p, value: s$p };
  });
  return { functorST: functorST, bindST: bindST, applicativeST: applicativeST, monadST: monadST, applyST: applyST, monadRecST: monadRecST, semigroupST: semigroupST, monoidST: monoidST, modify$p: modify$p, modify: modify, bind_: $foreign.bind_, for: $foreign.for, $$for: $foreign.for, foreach: $foreign.foreach, map_: $foreign.map_, modifyImpl: $foreign.modifyImpl, new: $foreign.new, $$new: $foreign.new, pure_: $foreign.pure_, read: $foreign.read, run: $foreign.run, while: $foreign.while, $$while: $foreign.while, write: $foreign.write };
})();

const $m$Control_Monad_ST = (() => {
  return { $$for: $m$Control_Monad_ST_Internal.$$for, foreach: $m$Control_Monad_ST_Internal.foreach, run: $m$Control_Monad_ST_Internal.run, $$while: $m$Control_Monad_ST_Internal.$$while };
})();

const $m$Control_Monad_ST_Ref = (() => {
  return { modify: $m$Control_Monad_ST_Internal.modify, modify$p: $m$Control_Monad_ST_Internal.modify$p, $$new: $m$Control_Monad_ST_Internal.$$new, read: $m$Control_Monad_ST_Internal.read, write: $m$Control_Monad_ST_Internal.write };
})();

const $m$Control_Monad_ST_Uncurried = (() => {
  const $foreign = (() => {
    const mkSTFn1 = function mkSTFn1(fn) {
      return function(x) {
        return fn(x)();
      };
    };
      
    const mkSTFn2 = function mkSTFn2(fn) {
      return function(a, b) {
        return fn(a)(b)();
      };
    };
      
    const mkSTFn3 = function mkSTFn3(fn) {
      return function(a, b, c) {
        return fn(a)(b)(c)();
      };
    };
      
    const mkSTFn4 = function mkSTFn4(fn) {
      return function(a, b, c, d) {
        return fn(a)(b)(c)(d)();
      };
    };
      
    const mkSTFn5 = function mkSTFn5(fn) {
      return function(a, b, c, d, e) {
        return fn(a)(b)(c)(d)(e)();
      };
    };
      
    const mkSTFn6 = function mkSTFn6(fn) {
      return function(a, b, c, d, e, f) {
        return fn(a)(b)(c)(d)(e)(f)();
      };
    };
      
    const mkSTFn7 = function mkSTFn7(fn) {
      return function(a, b, c, d, e, f, g) {
        return fn(a)(b)(c)(d)(e)(f)(g)();
      };
    };
      
    const mkSTFn8 = function mkSTFn8(fn) {
      return function(a, b, c, d, e, f, g, h) {
        return fn(a)(b)(c)(d)(e)(f)(g)(h)();
      };
    };
      
    const mkSTFn9 = function mkSTFn9(fn) {
      return function(a, b, c, d, e, f, g, h, i) {
        return fn(a)(b)(c)(d)(e)(f)(g)(h)(i)();
      };
    };
      
    const mkSTFn10 = function mkSTFn10(fn) {
      return function(a, b, c, d, e, f, g, h, i, j) {
        return fn(a)(b)(c)(d)(e)(f)(g)(h)(i)(j)();
      };
    };
      
    const runSTFn1 = function runSTFn1(fn) {
      return function(a) {
        return function() {
          return fn(a);
        };
      };
    };
      
    const runSTFn2 = function runSTFn2(fn) {
      return function(a) {
        return function(b) {
          return function() {
            return fn(a, b);
          };
        };
      };
    };
      
    const runSTFn3 = function runSTFn3(fn) {
      return function(a) {
        return function(b) {
          return function(c) {
            return function() {
              return fn(a, b, c);
            };
          };
        };
      };
    };
      
    const runSTFn4 = function runSTFn4(fn) {
      return function(a) {
        return function(b) {
          return function(c) {
            return function(d) {
              return function() {
                return fn(a, b, c, d);
              };
            };
          };
        };
      };
    };
      
    const runSTFn5 = function runSTFn5(fn) {
      return function(a) {
        return function(b) {
          return function(c) {
            return function(d) {
              return function(e) {
                return function() {
                  return fn(a, b, c, d, e);
                };
              };
            };
          };
        };
      };
    };
      
    const runSTFn6 = function runSTFn6(fn) {
      return function(a) {
        return function(b) {
          return function(c) {
            return function(d) {
              return function(e) {
                return function(f) {
                  return function() {
                    return fn(a, b, c, d, e, f);
                  };
                };
              };
            };
          };
        };
      };
    };
      
    const runSTFn7 = function runSTFn7(fn) {
      return function(a) {
        return function(b) {
          return function(c) {
            return function(d) {
              return function(e) {
                return function(f) {
                  return function(g) {
                    return function() {
                      return fn(a, b, c, d, e, f, g);
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
      
    const runSTFn8 = function runSTFn8(fn) {
      return function(a) {
        return function(b) {
          return function(c) {
            return function(d) {
              return function(e) {
                return function(f) {
                  return function(g) {
                    return function(h) {
                      return function() {
                        return fn(a, b, c, d, e, f, g, h);
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
      
    const runSTFn9 = function runSTFn9(fn) {
      return function(a) {
        return function(b) {
          return function(c) {
            return function(d) {
              return function(e) {
                return function(f) {
                  return function(g) {
                    return function(h) {
                      return function(i) {
                        return function() {
                          return fn(a, b, c, d, e, f, g, h, i);
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
      
    const runSTFn10 = function runSTFn10(fn) {
      return function(a) {
        return function(b) {
          return function(c) {
            return function(d) {
              return function(e) {
                return function(f) {
                  return function(g) {
                    return function(h) {
                      return function(i) {
                        return function(j) {
                          return function() {
                            return fn(a, b, c, d, e, f, g, h, i, j);
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
    return { mkSTFn1: mkSTFn1, mkSTFn2: mkSTFn2, mkSTFn3: mkSTFn3, mkSTFn4: mkSTFn4, mkSTFn5: mkSTFn5, mkSTFn6: mkSTFn6, mkSTFn7: mkSTFn7, mkSTFn8: mkSTFn8, mkSTFn9: mkSTFn9, mkSTFn10: mkSTFn10, runSTFn1: runSTFn1, runSTFn2: runSTFn2, runSTFn3: runSTFn3, runSTFn4: runSTFn4, runSTFn5: runSTFn5, runSTFn6: runSTFn6, runSTFn7: runSTFn7, runSTFn8: runSTFn8, runSTFn9: runSTFn9, runSTFn10: runSTFn10 };
  })();
  return { mkSTFn1: $foreign.mkSTFn1, mkSTFn10: $foreign.mkSTFn10, mkSTFn2: $foreign.mkSTFn2, mkSTFn3: $foreign.mkSTFn3, mkSTFn4: $foreign.mkSTFn4, mkSTFn5: $foreign.mkSTFn5, mkSTFn6: $foreign.mkSTFn6, mkSTFn7: $foreign.mkSTFn7, mkSTFn8: $foreign.mkSTFn8, mkSTFn9: $foreign.mkSTFn9, runSTFn1: $foreign.runSTFn1, runSTFn10: $foreign.runSTFn10, runSTFn2: $foreign.runSTFn2, runSTFn3: $foreign.runSTFn3, runSTFn4: $foreign.runSTFn4, runSTFn5: $foreign.runSTFn5, runSTFn6: $foreign.runSTFn6, runSTFn7: $foreign.runSTFn7, runSTFn8: $foreign.runSTFn8, runSTFn9: $foreign.runSTFn9 };
})();

const $m$Control_MonadPlus = (() => {
  const monadPlusArray = { Monad0: ($__unused) => $m$Control_Monad.monadArray, Alternative1: ($__unused) => $m$Control_Alternative.alternativeArray };
  return { monadPlusArray: monadPlusArray, alt: $m$Control_Alt.alt, guard: $m$Control_Alternative.guard, liftA1: $m$Control_Applicative.liftA1, pure: $m$Control_Applicative.pure, unless: $m$Control_Applicative.unless, when: $m$Control_Applicative.when, apply: $m$Control_Apply.apply, bind: $m$Control_Bind.bind, ifM: $m$Control_Bind.ifM, join: $m$Control_Bind.join, ap: $m$Control_Monad.ap, liftM1: $m$Control_Monad.liftM1, empty: $m$Control_Plus.empty, map: $m$Data_Functor.map, $$void: $m$Data_Functor.$$void };
})();

const $m$Data_Int_Bits = (() => {
  const $foreign = (() => {
    // module Data.Int.Bits

    const and = function (n1) {
      return function (n2) {
        /* jshint bitwise: false */
        return n1 & n2;
      };
    };

    const or = function (n1) {
      return function (n2) {
        /* jshint bitwise: false */
        return n1 | n2;
      };
    };

    const xor = function (n1) {
      return function (n2) {
        /* jshint bitwise: false */
        return n1 ^ n2;
      };
    };

    const shl = function (n1) {
      return function (n2) {
        /* jshint bitwise: false */
        return n1 << n2;
      };
    };

    const shr = function (n1) {
      return function (n2) {
        /* jshint bitwise: false */
        return n1 >> n2;
      };
    };

    const zshr = function (n1) {
      return function (n2) {
        /* jshint bitwise: false */
        return n1 >>> n2;
      };
    };

    const complement = function (n) {
      /* jshint bitwise: false */
      return ~n;
    };

    return { and: and, or: or, xor: xor, shl: shl, shr: shr, zshr: zshr, complement: complement };
  })();
  return { and: $foreign.and, complement: $foreign.complement, or: $foreign.or, shl: $foreign.shl, shr: $foreign.shr, xor: $foreign.xor, zshr: $foreign.zshr };
})();

const $m$Data_$$Function_Uncurried = (() => {
  const $foreign = (() => {
    // module Data.Function.Uncurried

    const mkFn0 = function (fn) {
      return function () {
        return fn();
      };
    };

    const mkFn2 = function (fn) {
      /* jshint maxparams: 2 */
      return function (a, b) {
        return fn(a)(b);
      };
    };

    const mkFn3 = function (fn) {
      /* jshint maxparams: 3 */
      return function (a, b, c) {
        return fn(a)(b)(c);
      };
    };

    const mkFn4 = function (fn) {
      /* jshint maxparams: 4 */
      return function (a, b, c, d) {
        return fn(a)(b)(c)(d);
      };
    };

    const mkFn5 = function (fn) {
      /* jshint maxparams: 5 */
      return function (a, b, c, d, e) {
        return fn(a)(b)(c)(d)(e);
      };
    };

    const mkFn6 = function (fn) {
      /* jshint maxparams: 6 */
      return function (a, b, c, d, e, f) {
        return fn(a)(b)(c)(d)(e)(f);
      };
    };

    const mkFn7 = function (fn) {
      /* jshint maxparams: 7 */
      return function (a, b, c, d, e, f, g) {
        return fn(a)(b)(c)(d)(e)(f)(g);
      };
    };

    const mkFn8 = function (fn) {
      /* jshint maxparams: 8 */
      return function (a, b, c, d, e, f, g, h) {
        return fn(a)(b)(c)(d)(e)(f)(g)(h);
      };
    };

    const mkFn9 = function (fn) {
      /* jshint maxparams: 9 */
      return function (a, b, c, d, e, f, g, h, i) {
        return fn(a)(b)(c)(d)(e)(f)(g)(h)(i);
      };
    };

    const mkFn10 = function (fn) {
      /* jshint maxparams: 10 */
      return function (a, b, c, d, e, f, g, h, i, j) {
        return fn(a)(b)(c)(d)(e)(f)(g)(h)(i)(j);
      };
    };

    const runFn0 = function (fn) {
      return fn();
    };

    const runFn2 = function (fn) {
      return function (a) {
        return function (b) {
          return fn(a, b);
        };
      };
    };

    const runFn3 = function (fn) {
      return function (a) {
        return function (b) {
          return function (c) {
            return fn(a, b, c);
          };
        };
      };
    };

    const runFn4 = function (fn) {
      return function (a) {
        return function (b) {
          return function (c) {
            return function (d) {
              return fn(a, b, c, d);
            };
          };
        };
      };
    };

    const runFn5 = function (fn) {
      return function (a) {
        return function (b) {
          return function (c) {
            return function (d) {
              return function (e) {
                return fn(a, b, c, d, e);
              };
            };
          };
        };
      };
    };

    const runFn6 = function (fn) {
      return function (a) {
        return function (b) {
          return function (c) {
            return function (d) {
              return function (e) {
                return function (f) {
                  return fn(a, b, c, d, e, f);
                };
              };
            };
          };
        };
      };
    };

    const runFn7 = function (fn) {
      return function (a) {
        return function (b) {
          return function (c) {
            return function (d) {
              return function (e) {
                return function (f) {
                  return function (g) {
                    return fn(a, b, c, d, e, f, g);
                  };
                };
              };
            };
          };
        };
      };
    };

    const runFn8 = function (fn) {
      return function (a) {
        return function (b) {
          return function (c) {
            return function (d) {
              return function (e) {
                return function (f) {
                  return function (g) {
                    return function (h) {
                      return fn(a, b, c, d, e, f, g, h);
                    };
                  };
                };
              };
            };
          };
        };
      };
    };

    const runFn9 = function (fn) {
      return function (a) {
        return function (b) {
          return function (c) {
            return function (d) {
              return function (e) {
                return function (f) {
                  return function (g) {
                    return function (h) {
                      return function (i) {
                        return fn(a, b, c, d, e, f, g, h, i);
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };

    const runFn10 = function (fn) {
      return function (a) {
        return function (b) {
          return function (c) {
            return function (d) {
              return function (e) {
                return function (f) {
                  return function (g) {
                    return function (h) {
                      return function (i) {
                        return function (j) {
                          return fn(a, b, c, d, e, f, g, h, i, j);
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };

    return { mkFn0: mkFn0, mkFn2: mkFn2, mkFn3: mkFn3, mkFn4: mkFn4, mkFn5: mkFn5, mkFn6: mkFn6, mkFn7: mkFn7, mkFn8: mkFn8, mkFn9: mkFn9, mkFn10: mkFn10, runFn0: runFn0, runFn2: runFn2, runFn3: runFn3, runFn4: runFn4, runFn5: runFn5, runFn6: runFn6, runFn7: runFn7, runFn8: runFn8, runFn9: runFn9, runFn10: runFn10 };
  })();
  const mkFn1 = (f) => f;
  const runFn1 = (f) => f;
  return { mkFn1: mkFn1, runFn1: runFn1, mkFn0: $foreign.mkFn0, mkFn10: $foreign.mkFn10, mkFn2: $foreign.mkFn2, mkFn3: $foreign.mkFn3, mkFn4: $foreign.mkFn4, mkFn5: $foreign.mkFn5, mkFn6: $foreign.mkFn6, mkFn7: $foreign.mkFn7, mkFn8: $foreign.mkFn8, mkFn9: $foreign.mkFn9, runFn0: $foreign.runFn0, runFn10: $foreign.runFn10, runFn2: $foreign.runFn2, runFn3: $foreign.runFn3, runFn4: $foreign.runFn4, runFn5: $foreign.runFn5, runFn6: $foreign.runFn6, runFn7: $foreign.runFn7, runFn8: $foreign.runFn8, runFn9: $foreign.runFn9 };
})();

const $m$Data_$$Number = (() => {
  const $foreign = (() => {
    /* globals exports */
    const nan = NaN;
    const isNaNImpl = isNaN;
    const infinity = Infinity;
    const isFiniteImpl = isFinite;

    function fromStringImpl(str, isFinite, just, nothing) {
      var num = parseFloat(str);
      if (isFinite(num)) {
        return just(num);
      } else {
        return nothing;
      }
    }

    const abs = Math.abs;

    const acos = Math.acos;

    const asin = Math.asin;

    const atan = Math.atan;

    const atan2 = function (y) {
      return function (x) {
        return Math.atan2(y, x);
      };
    };

    const ceil = Math.ceil;

    const cos = Math.cos;

    const exp = Math.exp;

    const floor = Math.floor;

    const log = Math.log;

    const max = function (n1) {
      return function (n2) {
        return Math.max(n1, n2);
      };
    };

    const min = function (n1) {
      return function (n2) {
        return Math.min(n1, n2);
      };
    };

    const pow = function (n) {
      return function (p) {
        return Math.pow(n, p);
      };
    };

    const remainder = function (n) {
      return function (m) {
        return n % m;
      };
    };

    const round = Math.round;

    const sign = Math.sign ? Math.sign : function(x) {
      return x === 0 || x !== x ? x : (x < 0 ? -1 : 1);
    };

    const sin = Math.sin;

    const sqrt = Math.sqrt;

    const tan = Math.tan;

    const trunc = Math.trunc ? Math.trunc : function(x) {
      return x < 0 ? Math.ceil(x) : Math.floor(x);
    }

    return { nan: nan, isNaN: isNaNImpl, infinity: infinity, isFinite: isFiniteImpl, fromStringImpl: fromStringImpl, abs: abs, acos: acos, asin: asin, atan: atan, atan2: atan2, ceil: ceil, cos: cos, exp: exp, floor: floor, log: log, max: max, min: min, pow: pow, remainder: remainder, round: round, sign: sign, sin: sin, sqrt: sqrt, tan: tan, trunc: trunc };
  })();
  const fromString = (str) => $foreign.fromStringImpl(str, $foreign.isFinite, $m$Data_Maybe.Just, $m$Data_Maybe.Nothing);
  const e = 2.718281828459045;
  const ln2 = 0.6931471805599453;
  const ln10 = 2.302585092994046;
  const log10e = 0.4342944819032518;
  const log2e = 1.4426950408889634;
  const pi = 3.141592653589793;
  const sqrt1_2 = 0.7071067811865476;
  const sqrt2 = 1.4142135623730951;
  const tau = 6.283185307179586;
  return { fromString: fromString, e: e, ln2: ln2, ln10: ln10, log10e: log10e, log2e: log2e, pi: pi, sqrt1_2: sqrt1_2, sqrt2: sqrt2, tau: tau, abs: $foreign.abs, acos: $foreign.acos, asin: $foreign.asin, atan: $foreign.atan, atan2: $foreign.atan2, ceil: $foreign.ceil, cos: $foreign.cos, exp: $foreign.exp, floor: $foreign.floor, fromStringImpl: $foreign.fromStringImpl, infinity: $foreign.infinity, isFinite: $foreign.isFinite, isNaN: $foreign.isNaN, log: $foreign.log, max: $foreign.max, min: $foreign.min, nan: $foreign.nan, pow: $foreign.pow, remainder: $foreign.remainder, round: $foreign.round, sign: $foreign.sign, sin: $foreign.sin, sqrt: $foreign.sqrt, tan: $foreign.tan, trunc: $foreign.trunc };
})();

const $m$Data_Int = (() => {
  const $foreign = (() => {
    const fromNumberImpl = function (just) {
      return function (nothing) {
        return function (n) {
          /* jshint bitwise: false */
          return (n | 0) === n ? just(n) : nothing;
        };
      };
    };

    const toNumber = function (n) {
      return n;
    };

    const fromStringAsImpl = function (just) {
      return function (nothing) {
        return function (radix) {
          var digits;
          if (radix < 11) {
            digits = "[0-" + (radix - 1).toString() + "]";
          } else if (radix === 11) {
            digits = "[0-9a]";
          } else {
            digits = "[0-9a-" + String.fromCharCode(86 + radix) + "]";
          }
          var pattern = new RegExp("^[\\+\\-]?" + digits + "+$", "i");

          return function (s) {
            /* jshint bitwise: false */
            if (pattern.test(s)) {
              var i = parseInt(s, radix);
              return (i | 0) === i ? just(i) : nothing;
            } else {
              return nothing;
            }
          };
        };
      };
    };

    const toStringAs = function (radix) {
      return function (i) {
        return i.toString(radix);
      };
    };


    const quot = function (x) {
      return function (y) {
        /* jshint bitwise: false */
        return x / y | 0;
      };
    };

    const rem = function (x) {
      return function (y) {
        return x % y;
      };
    };

    const pow = function (x) {
      return function (y) {
        /* jshint bitwise: false */
        return Math.pow(x,y) | 0;
      };
    };

    return { fromNumberImpl: fromNumberImpl, toNumber: toNumber, fromStringAsImpl: fromStringAsImpl, toStringAs: toStringAs, quot: quot, rem: rem, pow: pow };
  })();
  const Even = 0 /* Even */;
  const Odd = 1 /* Odd */;
  const showParity = { show: ($clause0) => {
    if ($clause0 === 0 /* Even */) {
      return "Even";
    }
    if ($clause0 === 1 /* Odd */) {
      return "Odd";
    }
    $runtime.fail();
  } };
  const eqParity = { eq: ($x) => ($y) => {
    if ($x === 0 /* Even */) {
      return $y === 0 /* Even */;
    }
    return $x === 1 /* Odd */ && $y === 1 /* Odd */;
  } };
  const ordParity = { compare: ($x) => ($y) => {
    if ($x === 0 /* Even */) {
      if ($y === 0 /* Even */) {
        return $m$Data_Ordering.EQ;
      }
      return $m$Data_Ordering.LT;
    }
    if ($y === 0 /* Even */) {
      return $m$Data_Ordering.GT;
    }
    if ($x === 1 /* Odd */ && $y === 1 /* Odd */) {
      return $m$Data_Ordering.EQ;
    }
    $runtime.fail();
  }, Eq0: ($__unused) => eqParity };
  const boundedParity = { top: Odd, bottom: Even, Ord0: ($__unused) => ordParity };
  const semiringParity = { add: (x) => (y) => {
    if (x === 0 /* Even */ ? y === 0 /* Even */ : x === 1 /* Odd */ && y === 1 /* Odd */) {
      return Even;
    }
    return Odd;
  }, zero: Even, mul: ($clause0) => ($clause1) => {
    if ($clause0 === 1 /* Odd */ && $clause1 === 1 /* Odd */) {
      return Odd;
    }
    return Even;
  }, one: Odd };
  const ringParity = { sub: (x) => (y) => {
    if (x === 0 /* Even */ ? y === 0 /* Even */ : x === 1 /* Odd */ && y === 1 /* Odd */) {
      return Even;
    }
    return Odd;
  }, Semiring0: ($__unused) => semiringParity };
  const commutativeRingParity = { Ring0: ($__unused) => ringParity };
  const euclideanRingParity = { degree: ($clause0) => {
    if ($clause0 === 0 /* Even */) {
      return 0;
    }
    if ($clause0 === 1 /* Odd */) {
      return 1;
    }
    $runtime.fail();
  }, div: (x) => (_unused0) => x, mod: (_unused0) => (_unused1) => Even, CommutativeRing0: ($__unused) => commutativeRingParity };
  const divisionRingParity = { recip: (x) => x, Ring0: ($__unused) => ringParity };
  const fromNumber = /*#__PURE__*/ $foreign.fromNumberImpl($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const unsafeClamp = (x) => {
    if (!$m$Data_$$Number.isFinite(x)) {
      return 0;
    }
    if (x >= 2147483647) {
      return 2147483647;
    }
    if (x <= -2147483648) {
      return -2147483648;
    }
    if ((x | 0) !== x) {
      return 0;
    }
    return x;
  };
  const floor = (x) => {
    const x$1 = $m$Data_$$Number.floor(x);
    if (!$m$Data_$$Number.isFinite(x$1)) {
      return 0;
    }
    if (x$1 >= 2147483647) {
      return 2147483647;
    }
    if (x$1 <= -2147483648) {
      return -2147483648;
    }
    if ((x$1 | 0) !== x$1) {
      return 0;
    }
    return x$1;
  };
  const ceil = (x) => {
    const x$1 = $m$Data_$$Number.ceil(x);
    if (!$m$Data_$$Number.isFinite(x$1)) {
      return 0;
    }
    if (x$1 >= 2147483647) {
      return 2147483647;
    }
    if (x$1 <= -2147483648) {
      return -2147483648;
    }
    if ((x$1 | 0) !== x$1) {
      return 0;
    }
    return x$1;
  };
  const trunc = (x) => {
    const x$1 = $m$Data_$$Number.trunc(x);
    if (!$m$Data_$$Number.isFinite(x$1)) {
      return 0;
    }
    if (x$1 >= 2147483647) {
      return 2147483647;
    }
    if (x$1 <= -2147483648) {
      return -2147483648;
    }
    if ((x$1 | 0) !== x$1) {
      return 0;
    }
    return x$1;
  };
  const round = (x) => {
    const x$1 = $m$Data_$$Number.round(x);
    if (!$m$Data_$$Number.isFinite(x$1)) {
      return 0;
    }
    if (x$1 >= 2147483647) {
      return 2147483647;
    }
    if (x$1 <= -2147483648) {
      return -2147483648;
    }
    if ((x$1 | 0) !== x$1) {
      return 0;
    }
    return x$1;
  };
  const fromStringAs = /*#__PURE__*/ $foreign.fromStringAsImpl($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const fromString = /*#__PURE__*/ fromStringAs(10);
  const even = (x) => (x & 1) === 0;
  const parity = (n) => {
    if ((n & 1) === 0) {
      return Even;
    }
    return Odd;
  };
  const odd = (x) => !((x & 1) === 0);
  const binary = 2;
  const octal = 8;
  const decimal = 10;
  const hexadecimal = 16;
  const base36 = 36;
  const radix = (n) => {
    if (n >= 2 && n <= 36) {
      return { _1: n };
    }
    return $m$Data_Maybe.Nothing;
  };
  return { Even: Even, Odd: Odd, showParity: showParity, eqParity: eqParity, ordParity: ordParity, boundedParity: boundedParity, semiringParity: semiringParity, ringParity: ringParity, commutativeRingParity: commutativeRingParity, euclideanRingParity: euclideanRingParity, divisionRingParity: divisionRingParity, fromNumber: fromNumber, unsafeClamp: unsafeClamp, floor: floor, ceil: ceil, trunc: trunc, round: round, fromStringAs: fromStringAs, fromString: fromString, even: even, parity: parity, odd: odd, binary: binary, octal: octal, decimal: decimal, hexadecimal: hexadecimal, base36: base36, radix: radix, fromNumberImpl: $foreign.fromNumberImpl, fromStringAsImpl: $foreign.fromStringAsImpl, pow: $foreign.pow, quot: $foreign.quot, rem: $foreign.rem, toNumber: $foreign.toNumber, toStringAs: $foreign.toStringAs };
})();

const $m$Cutlist_Types = (() => {
  const Metric = 0 /* Metric */;
  const Centimeters = 1 /* Centimeters */;
  const Imperial = 2 /* Imperial */;
  const Horizontal = 0 /* Horizontal */;
  const Vertical = 1 /* Vertical */;
  const GrainFree = 0 /* GrainFree */;
  const GrainLength = 1 /* GrainLength */;
  const GrainWidth = 2 /* GrainWidth */;
  const EmptyLeaf = (value0) => (value1) => ({ tag: 0 /* EmptyLeaf */, _1: value0, _2: value1 });
  const PlacedLeaf = (value0) => ({ tag: 1 /* PlacedLeaf */, _1: value0 });
  const SplitNode = (value0) => ({ tag: 2 /* SplitNode */, _1: value0 });
  const StrategyId = (value0) => ({ _1: value0 });
  const showCutOrientation = { show: ($clause0) => {
    if ($clause0 === 0 /* Horizontal */) {
      return "Horizontal";
    }
    if ($clause0 === 1 /* Vertical */) {
      return "Vertical";
    }
    $runtime.fail();
  } };
  const showGrainDirection = { show: ($clause0) => {
    if ($clause0 === 0 /* GrainFree */) {
      return "free";
    }
    if ($clause0 === 1 /* GrainLength */) {
      return "length";
    }
    if ($clause0 === 2 /* GrainWidth */) {
      return "width";
    }
    $runtime.fail();
  } };
  const showStrategyId = { show: (_arg0) => _arg0._1 };
  const eqUnitSystem = { eq: ($x) => ($y) => {
    if ($x === 0 /* Metric */) {
      return $y === 0 /* Metric */;
    }
    if ($x === 1 /* Centimeters */) {
      return $y === 1 /* Centimeters */;
    }
    return $x === 2 /* Imperial */ && $y === 2 /* Imperial */;
  } };
  const eqCutOrientation = { eq: ($x) => ($y) => {
    if ($x === 0 /* Horizontal */) {
      return $y === 0 /* Horizontal */;
    }
    return $x === 1 /* Vertical */ && $y === 1 /* Vertical */;
  } };
  const eqGrainDirection = { eq: ($x) => ($y) => {
    if ($x === 0 /* GrainFree */) {
      return $y === 0 /* GrainFree */;
    }
    if ($x === 1 /* GrainLength */) {
      return $y === 1 /* GrainLength */;
    }
    return $x === 2 /* GrainWidth */ && $y === 2 /* GrainWidth */;
  } };
  const eqStrategyId = { eq: ($x) => ($y) => $x._1 === $y._1 };
  const noBanding = { top: false, bottom: false, left: false, right: false };
  const allBanding = { top: true, bottom: true, left: true, right: true };
  const rectArea = (r) => r.w * r.h;
  const defaultSettings = { kerf: 32, trim: 0, trimOffcuts: false, minOffcutDim: 1500, prioritizeCutSimplicity: false };
  const mmToDim = (mm) => $m$Data_Int.unsafeClamp($m$Data_$$Number.round(mm * 10.0));
  const dimToMm = (d) => d / 10.0;
  const cmToDim = (cm) => $m$Data_Int.unsafeClamp($m$Data_$$Number.round(cm * 100.0));
  const dimToCm = (d) => d / 100.0;
  const inToDim = (inches) => $m$Data_Int.unsafeClamp($m$Data_$$Number.round(inches * 254.0));
  const dimToIn = (d) => d / 254.0;
  const bandingLengthForPart = (p) => (((p.banding.top ? p.origLength : 0) + (p.banding.bottom ? p.origLength : 0) | 0) + (p.banding.left ? p.origWidth : 0) | 0) + (p.banding.right ? p.origWidth : 0) | 0;
  const effectiveBanding = (p) => {
    if (p.rotated) {
      return { top: p.banding.left, right: p.banding.top, bottom: p.banding.right, left: p.banding.bottom };
    }
    return p.banding;
  };
  return { Metric: Metric, Centimeters: Centimeters, Imperial: Imperial, Horizontal: Horizontal, Vertical: Vertical, GrainFree: GrainFree, GrainLength: GrainLength, GrainWidth: GrainWidth, EmptyLeaf: EmptyLeaf, PlacedLeaf: PlacedLeaf, SplitNode: SplitNode, StrategyId: StrategyId, showCutOrientation: showCutOrientation, showGrainDirection: showGrainDirection, showStrategyId: showStrategyId, eqUnitSystem: eqUnitSystem, eqCutOrientation: eqCutOrientation, eqGrainDirection: eqGrainDirection, eqStrategyId: eqStrategyId, noBanding: noBanding, allBanding: allBanding, rectArea: rectArea, defaultSettings: defaultSettings, mmToDim: mmToDim, dimToMm: dimToMm, cmToDim: cmToDim, dimToCm: dimToCm, inToDim: inToDim, dimToIn: dimToIn, bandingLengthForPart: bandingLengthForPart, effectiveBanding: effectiveBanding };
})();

const $m$Data_Functor_App = (() => {
  const App = (x) => x;
  const showApp = (dict_0) => ({ show: (_arg0) => "(App " + dict_0.show(_arg0) + ")" });
  const semigroupApp$u = (dict_0, dict_1) => ({ append: (_arg0) => (_arg3) => dict_0.apply(dict_0.Functor0().map(dict_1.append)(_arg0))(_arg3) });
  const semigroupApp = ($a0) => ($a1) => semigroupApp$u($a0, $a1);
  const monoidApp = (dict_0) => {
    const $0 = dict_0.Apply0();
    return (dict_1) => {
      const $1 = dict_1.Semigroup0();
      const $cse_4 = { append: (_arg0) => (_arg3) => $0.apply($0.Functor0().map($1.append)(_arg0))(_arg3) };
      return { mempty: dict_0.pure(dict_1.mempty), Semigroup0: ($__unused) => $cse_4 };
    };
  };
  const newtypeApp = { Coercible0: ($__unused) => undefined };
  const eqApp$u = (dict_0, dict_1) => ({ eq: ($x) => ($y) => dict_0.eq1(dict_1)($x)($y) });
  const eqApp = ($a0) => ($a1) => eqApp$u($a0, $a1);
  const eq1App = (dict_0) => ({ eq1: (mdict_0) => ($x) => ($y) => dict_0.eq1(mdict_0)($x)($y) });
  const ordApp = (dict_0) => {
    const $cse_7 = dict_0.Eq10();
    return (dict_1) => {
      const $cse_8 = dict_1.Eq0();
      const $cse_10 = { eq: ($x) => ($y) => $cse_7.eq1($cse_8)($x)($y) };
      return { compare: ($x) => ($y) => {
        const $0 = dict_0.compare1(dict_1)($x)($y);
        if ($0 === 2 /* EQ */) {
          return $m$Data_Ordering.EQ;
        }
        return $0;
      }, Eq0: ($__unused) => $cse_10 };
    };
  };
  const ord1App = (dict_0) => {
    const $0 = dict_0.Eq10();
    const $cse_14 = { eq1: (mdict_0) => ($x) => ($y) => $0.eq1(mdict_0)($x)($y) };
    return { compare1: (mdict_0) => ($x) => ($y) => {
      const $1 = dict_0.compare1(mdict_0)($x)($y);
      if ($1 === 2 /* EQ */) {
        return $m$Data_Ordering.EQ;
      }
      return $1;
    }, Eq10: ($__unused) => $cse_14 };
  };
  const functorApp = (dict_0) => dict_0;
  const applyApp = (dict_0) => dict_0;
  const applicativeApp = (dict_0) => dict_0;
  const bindApp = (dict_0) => dict_0;
  const monadApp = (dict_0) => dict_0;
  const altApp = (dict_0) => dict_0;
  const plusApp = (dict_0) => dict_0;
  const alternativeApp = (dict_0) => dict_0;
  const monadPlusApp = (dict_0) => dict_0;
  const lazyApp = (dict_0) => dict_0;
  const extendApp = (dict_0) => dict_0;
  const comonadApp = (dict_0) => dict_0;
  const hoistApp$u = (f, _arg1) => f(_arg1);
  const hoistApp = ($a0) => ($a1) => hoistApp$u($a0, $a1);
  const hoistLiftApp = $m$Unsafe_Coerce.unsafeCoerce;
  const hoistLowerApp = $m$Unsafe_Coerce.unsafeCoerce;
  return { App: App, showApp: showApp, semigroupApp: semigroupApp, monoidApp: monoidApp, newtypeApp: newtypeApp, eqApp: eqApp, eq1App: eq1App, ordApp: ordApp, ord1App: ord1App, functorApp: functorApp, applyApp: applyApp, applicativeApp: applicativeApp, bindApp: bindApp, monadApp: monadApp, altApp: altApp, plusApp: plusApp, alternativeApp: alternativeApp, monadPlusApp: monadPlusApp, lazyApp: lazyApp, extendApp: extendApp, comonadApp: comonadApp, hoistApp: hoistApp, hoistLiftApp: hoistLiftApp, hoistLowerApp: hoistLowerApp, semigroupApp$u: semigroupApp$u, eqApp$u: eqApp$u, hoistApp$u: hoistApp$u };
})();

const $m$Data_Functor_Compose = (() => {
  const Compose = (x) => x;
  const eqCompose$u = (dict_0, dict_1, dict_2) => {
    const $cse_1 = { eq: ($x) => ($y) => dict_1.eq1(dict_2)($x)($y) };
    return { eq: (_arg0) => (_arg4) => dict_0.eq1($cse_1)(_arg0)(_arg4) };
  };
  const eqCompose = ($a0) => ($a1) => ($a2) => eqCompose$u($a0, $a1, $a2);
  const ordCompose = (dict_0) => {
    const $0 = dict_0.Eq10();
    return (dict_1) => {
      const $cse_7 = dict_1.Eq10();
      const $1 = dict_1.Eq10();
      return (dict_2) => {
        const $cse_8 = dict_2.Eq0();
        const $cse_10 = { eq: ($x) => ($y) => $cse_7.eq1($cse_8)($x)($y) };
        const $cse_3 = { compare: ($x) => ($y) => {
          const $2 = dict_1.compare1(dict_2)($x)($y);
          if ($2 === 2 /* EQ */) {
            return $m$Data_Ordering.EQ;
          }
          return $2;
        }, Eq0: ($__unused) => $cse_10 };
        const $2 = dict_2.Eq0();
        const $cse_1 = { eq: ($x) => ($y) => $1.eq1($2)($x)($y) };
        const $cse_9 = { eq: (_arg0) => (_arg4) => $0.eq1($cse_1)(_arg0)(_arg4) };
        return { compare: (_arg0) => (_arg4) => dict_0.compare1($cse_3)(_arg0)(_arg4), Eq0: ($__unused) => $cse_9 };
      };
    };
  };
  const showCompose = (dict_0) => ({ show: (_arg0) => "(Compose " + dict_0.show(_arg0) + ")" });
  const functorCompose$u = (dict_0, dict_1) => ({ map: (f) => (_arg0) => dict_0.map(dict_1.map(f))(_arg0) });
  const functorCompose = ($a0) => ($a1) => functorCompose$u($a0, $a1);
  const applyCompose = (dict_0) => {
    const $cse_10 = dict_0.Functor0();
    return (dict_1) => {
      const $0 = dict_1.Functor0();
      const $cse_13 = { map: (f) => (_arg0) => $cse_10.map($0.map(f))(_arg0) };
      return { apply: (_arg0) => (_arg4) => dict_0.apply($cse_10.map(dict_1.apply)(_arg0))(_arg4), Functor0: ($__unused) => $cse_13 };
    };
  };
  const applicativeCompose = (dict_0) => {
    const $0 = dict_0.Apply0();
    const $cse_10 = $0.Functor0();
    return (dict_1) => {
      const $1 = dict_1.Apply0();
      const $2 = $1.Functor0();
      const $cse_13 = { map: (f) => (_arg0) => $cse_10.map($2.map(f))(_arg0) };
      const $cse_17 = { apply: (_arg0) => (_arg4) => $0.apply($cse_10.map($1.apply)(_arg0))(_arg4), Functor0: ($__unused) => $cse_13 };
      return { pure: (x) => dict_0.pure(dict_1.pure(x)), Apply0: ($__unused) => $cse_17 };
    };
  };
  const altCompose = (dict_0) => {
    const $0 = dict_0.Functor0();
    return (dict_1) => {
      const $cse_20 = { map: (f) => (_arg0) => $0.map(dict_1.map(f))(_arg0) };
      return { alt: (_arg0) => (_arg4) => dict_0.alt(_arg0)(_arg4), Functor0: ($__unused) => $cse_20 };
    };
  };
  const plusCompose = (dict_0) => {
    const $cse_21 = dict_0.empty;
    const $0 = dict_0.Alt0();
    const $1 = $0.Functor0();
    return (dict_1) => {
      const $cse_20 = { map: (f) => (_arg0) => $1.map(dict_1.map(f))(_arg0) };
      const $cse_24 = { alt: (_arg0) => (_arg4) => $0.alt(_arg0)(_arg4), Functor0: ($__unused) => $cse_20 };
      return { empty: $cse_21, Alt0: ($__unused) => $cse_24 };
    };
  };
  const alternativeCompose = (dict_0) => {
    const $cse_26 = applicativeCompose(dict_0.Applicative0());
    const $0 = dict_0.Plus1();
    const $cse_21 = $0.empty;
    const $1 = $0.Alt0();
    const $2 = $1.Functor0();
    return (dict_1) => {
      const $cse_27 = $cse_26(dict_1);
      const $3 = dict_1.Apply0().Functor0();
      const $cse_20 = { map: (f) => (_arg0) => $2.map($3.map(f))(_arg0) };
      const $cse_24 = { alt: (_arg0) => (_arg4) => $1.alt(_arg0)(_arg4), Functor0: ($__unused) => $cse_20 };
      return { Applicative0: ($__unused) => $cse_27, Plus1: ($__unused) => ({ empty: $cse_21, Alt0: ($__unused$1) => $cse_24 }) };
    };
  };
  const newtypeCompose = { Coercible0: ($__unused) => undefined };
  const eq1Compose$u = (dict_0, dict_1) => ({ eq1: (mdict_0) => {
    const $cse_1 = { eq: ($x) => ($y) => dict_1.eq1(mdict_0)($x)($y) };
    return (_arg0) => (_arg4) => dict_0.eq1($cse_1)(_arg0)(_arg4);
  } });
  const eq1Compose = ($a0) => ($a1) => eq1Compose$u($a0, $a1);
  const ord1Compose = (dict_0) => {
    const $0 = dict_0.Eq10();
    return (dict_1) => {
      const $1 = dict_1.Eq10();
      const $cse_42 = { eq1: (mdict_0) => {
        const $cse_1 = { eq: ($x) => ($y) => $1.eq1(mdict_0)($x)($y) };
        return (_arg0) => (_arg4) => $0.eq1($cse_1)(_arg0)(_arg4);
      } };
      return { compare1: (mdict_0) => {
        const $cse_7 = dict_1.Eq10();
        const $cse_8 = mdict_0.Eq0();
        const $cse_10 = { eq: ($x) => ($y) => $cse_7.eq1($cse_8)($x)($y) };
        const $cse_3 = { compare: ($x) => ($y) => {
          const $2 = dict_1.compare1(mdict_0)($x)($y);
          if ($2 === 2 /* EQ */) {
            return $m$Data_Ordering.EQ;
          }
          return $2;
        }, Eq0: ($__unused) => $cse_10 };
        return (_arg0) => (_arg4) => dict_0.compare1($cse_3)(_arg0)(_arg4);
      }, Eq10: ($__unused) => $cse_42 };
    };
  };
  const bihoistCompose$u = (dict_0, natF, natG, _arg1) => natF(dict_0.map(natG)(_arg1));
  const bihoistCompose = ($a0) => ($a1) => ($a2) => ($a3) => bihoistCompose$u($a0, $a1, $a2, $a3);
  return { Compose: Compose, eqCompose: eqCompose, ordCompose: ordCompose, showCompose: showCompose, functorCompose: functorCompose, applyCompose: applyCompose, applicativeCompose: applicativeCompose, altCompose: altCompose, plusCompose: plusCompose, alternativeCompose: alternativeCompose, newtypeCompose: newtypeCompose, eq1Compose: eq1Compose, ord1Compose: ord1Compose, bihoistCompose: bihoistCompose, eqCompose$u: eqCompose$u, functorCompose$u: functorCompose$u, eq1Compose$u: eq1Compose$u, bihoistCompose$u: bihoistCompose$u };
})();

const $m$Data_Functor_Coproduct = (() => {
  const Coproduct = (x) => x;
  const eq1Coproduct$u = (dict_0, dict_1) => ({ eq1: (mdict_0) => (_arg0) => (_arg4) => {
    if (_arg0.tag === 0 /* Left */) {
      return _arg4.tag === 0 /* Left */ && dict_0.eq1(mdict_0)(_arg0._1)(_arg4._1);
    }
    return _arg0.tag === 1 /* Right */ && (_arg4.tag === 1 /* Right */ && dict_1.eq1(mdict_0)(_arg0._1)(_arg4._1));
  } });
  const eq1Coproduct = ($a0) => ($a1) => eq1Coproduct$u($a0, $a1);
  const eqCoproduct$u = (dict_0, dict_1, dict_2) => ({ eq: (_arg0) => (_arg4) => {
    if (_arg0.tag === 0 /* Left */) {
      return _arg4.tag === 0 /* Left */ && dict_0.eq1(dict_2)(_arg0._1)(_arg4._1);
    }
    return _arg0.tag === 1 /* Right */ && (_arg4.tag === 1 /* Right */ && dict_1.eq1(dict_2)(_arg0._1)(_arg4._1));
  } });
  const eqCoproduct = ($a0) => ($a1) => ($a2) => eqCoproduct$u($a0, $a1, $a2);
  const ord1Coproduct = (dict_0) => {
    const $0 = dict_0.Eq10();
    return (dict_1) => {
      const $1 = dict_1.Eq10();
      const $cse_5 = { eq1: (mdict_0) => (_arg0) => (_arg4) => {
        if (_arg0.tag === 0 /* Left */) {
          return _arg4.tag === 0 /* Left */ && $0.eq1(mdict_0)(_arg0._1)(_arg4._1);
        }
        return _arg0.tag === 1 /* Right */ && (_arg4.tag === 1 /* Right */ && $1.eq1(mdict_0)(_arg0._1)(_arg4._1));
      } };
      return { compare1: (mdict_0) => (_arg0) => (_arg4) => {
        if (_arg0.tag === 0 /* Left */) {
          if (_arg4.tag === 0 /* Left */) {
            return dict_0.compare1(mdict_0)(_arg0._1)(_arg4._1);
          }
          return $m$Data_Ordering.LT;
        }
        if (_arg4.tag === 0 /* Left */) {
          return $m$Data_Ordering.GT;
        }
        if (_arg0.tag === 1 /* Right */ && _arg4.tag === 1 /* Right */) {
          return dict_1.compare1(mdict_0)(_arg0._1)(_arg4._1);
        }
        $runtime.fail();
      }, Eq10: ($__unused) => $cse_5 };
    };
  };
  const ordCoproduct = (dict_0) => {
    const $0 = dict_0.Eq10();
    return (dict_1) => {
      const $1 = dict_1.Eq10();
      return (dict_2) => {
        const $2 = dict_2.Eq0();
        const $cse_13 = { eq: (_arg0) => (_arg4) => {
          if (_arg0.tag === 0 /* Left */) {
            return _arg4.tag === 0 /* Left */ && $0.eq1($2)(_arg0._1)(_arg4._1);
          }
          return _arg0.tag === 1 /* Right */ && (_arg4.tag === 1 /* Right */ && $1.eq1($2)(_arg0._1)(_arg4._1));
        } };
        return { compare: (_arg0) => (_arg4) => {
          if (_arg0.tag === 0 /* Left */) {
            if (_arg4.tag === 0 /* Left */) {
              return dict_0.compare1(dict_2)(_arg0._1)(_arg4._1);
            }
            return $m$Data_Ordering.LT;
          }
          if (_arg4.tag === 0 /* Left */) {
            return $m$Data_Ordering.GT;
          }
          if (_arg0.tag === 1 /* Right */ && _arg4.tag === 1 /* Right */) {
            return dict_1.compare1(dict_2)(_arg0._1)(_arg4._1);
          }
          $runtime.fail();
        }, Eq0: ($__unused) => $cse_13 };
      };
    };
  };
  const showCoproduct$u = (dict_0, dict_1) => ({ show: ($clause0) => {
    if ($clause0.tag === 0 /* Left */) {
      return "(left " + dict_0.show($clause0._1) + ")";
    }
    if ($clause0.tag === 1 /* Right */) {
      return "(right " + dict_1.show($clause0._1) + ")";
    }
    $runtime.fail();
  } });
  const showCoproduct = ($a0) => ($a1) => showCoproduct$u($a0, $a1);
  const functorCoproduct$u = (dict_0, dict_1) => ({ map: (f) => (_arg0) => {
    const $0 = dict_0.map(f);
    const $1 = dict_1.map(f);
    if (_arg0.tag === 0 /* Left */) {
      return { tag: 0 /* Left */, _1: $0(_arg0._1) };
    }
    if (_arg0.tag === 1 /* Right */) {
      return { tag: 1 /* Right */, _1: $1(_arg0._1) };
    }
    $runtime.fail();
  } });
  const functorCoproduct = ($a0) => ($a1) => functorCoproduct$u($a0, $a1);
  const coproduct$u = ($clause0, $clause1, $clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return $clause0($clause2._1);
    }
    if ($clause2.tag === 1 /* Right */) {
      return $clause1($clause2._1);
    }
    $runtime.fail();
  };
  const coproduct = ($a0) => ($a1) => ($a2) => coproduct$u($a0, $a1, $a2);
  const extendCoproduct = (dict_0) => {
    const $0 = dict_0.Functor0();
    return (dict_1) => {
      const $1 = dict_1.Functor0();
      const $cse_17 = { map: (f) => (_arg0) => {
        const $2 = $0.map(f);
        const $3 = $1.map(f);
        if (_arg0.tag === 0 /* Left */) {
          return { tag: 0 /* Left */, _1: $2(_arg0._1) };
        }
        if (_arg0.tag === 1 /* Right */) {
          return { tag: 1 /* Right */, _1: $3(_arg0._1) };
        }
        $runtime.fail();
      } };
      return { extend: (f) => {
        const $2 = dict_0.extend((x) => f({ tag: 0 /* Left */, _1: x }));
        const $3 = dict_1.extend((x) => f({ tag: 1 /* Right */, _1: x }));
        return (x) => {
          if (x.tag === 0 /* Left */) {
            return { tag: 0 /* Left */, _1: $2(x._1) };
          }
          if (x.tag === 1 /* Right */) {
            return { tag: 1 /* Right */, _1: $3(x._1) };
          }
          $runtime.fail();
        };
      }, Functor0: ($__unused) => $cse_17 };
    };
  };
  const comonadCoproduct = (dict_0) => {
    const $cse_19 = extendCoproduct(dict_0.Extend0());
    return (dict_1) => {
      const $cse_21 = $cse_19(dict_1.Extend0());
      return { extract: ($clause2) => {
        if ($clause2.tag === 0 /* Left */) {
          return dict_0.extract($clause2._1);
        }
        if ($clause2.tag === 1 /* Right */) {
          return dict_1.extract($clause2._1);
        }
        $runtime.fail();
      }, Extend0: ($__unused) => $cse_21 };
    };
  };
  const newtypeCoproduct = { Coercible0: ($__unused) => undefined };
  const left = (fa) => ({ tag: 0 /* Left */, _1: fa });
  const right = (ga) => ({ tag: 1 /* Right */, _1: ga });
  const bihoistCoproduct$u = (natF, natG, _arg1) => {
    if (_arg1.tag === 0 /* Left */) {
      return { tag: 0 /* Left */, _1: natF(_arg1._1) };
    }
    if (_arg1.tag === 1 /* Right */) {
      return { tag: 1 /* Right */, _1: natG(_arg1._1) };
    }
    $runtime.fail();
  };
  const bihoistCoproduct = ($a0) => ($a1) => ($a2) => bihoistCoproduct$u($a0, $a1, $a2);
  return { Coproduct: Coproduct, eq1Coproduct: eq1Coproduct, eqCoproduct: eqCoproduct, ord1Coproduct: ord1Coproduct, ordCoproduct: ordCoproduct, showCoproduct: showCoproduct, functorCoproduct: functorCoproduct, coproduct: coproduct, extendCoproduct: extendCoproduct, comonadCoproduct: comonadCoproduct, newtypeCoproduct: newtypeCoproduct, left: left, right: right, bihoistCoproduct: bihoistCoproduct, eq1Coproduct$u: eq1Coproduct$u, eqCoproduct$u: eqCoproduct$u, showCoproduct$u: showCoproduct$u, functorCoproduct$u: functorCoproduct$u, coproduct$u: coproduct$u, bihoistCoproduct$u: bihoistCoproduct$u };
})();

const $m$Data_Functor_Product = (() => {
  const Product = (x) => x;
  const eq1Product$u = (dict_0, dict_1) => ({ eq1: (mdict_0) => (_arg0) => (_arg6) => dict_0.eq1(mdict_0)(_arg0._1)(_arg6._1) && dict_1.eq1(mdict_0)(_arg0._2)(_arg6._2) });
  const eq1Product = ($a0) => ($a1) => eq1Product$u($a0, $a1);
  const eqProduct$u = (dict_0, dict_1, dict_2) => ({ eq: (_arg0) => (_arg6) => dict_0.eq1(dict_2)(_arg0._1)(_arg6._1) && dict_1.eq1(dict_2)(_arg0._2)(_arg6._2) });
  const eqProduct = ($a0) => ($a1) => ($a2) => eqProduct$u($a0, $a1, $a2);
  const ord1Product = (dict_0) => {
    const $0 = dict_0.Eq10();
    return (dict_1) => {
      const $1 = dict_1.Eq10();
      const $cse_5 = { eq1: (mdict_0) => (_arg0) => (_arg6) => $0.eq1(mdict_0)(_arg0._1)(_arg6._1) && $1.eq1(mdict_0)(_arg0._2)(_arg6._2) };
      return { compare1: (mdict_0) => (_arg0) => (_arg6) => {
        const $2 = dict_0.compare1(mdict_0)(_arg0._1)(_arg6._1);
        if ($2 === 2 /* EQ */) {
          return dict_1.compare1(mdict_0)(_arg0._2)(_arg6._2);
        }
        return $2;
      }, Eq10: ($__unused) => $cse_5 };
    };
  };
  const ordProduct = (dict_0) => {
    const $0 = dict_0.Eq10();
    return (dict_1) => {
      const $1 = dict_1.Eq10();
      return (dict_2) => {
        const $2 = dict_2.Eq0();
        const $cse_13 = { eq: (_arg0) => (_arg6) => $0.eq1($2)(_arg0._1)(_arg6._1) && $1.eq1($2)(_arg0._2)(_arg6._2) };
        return { compare: (_arg0) => (_arg6) => {
          const $3 = dict_0.compare1(dict_2)(_arg0._1)(_arg6._1);
          if ($3 === 2 /* EQ */) {
            return dict_1.compare1(dict_2)(_arg0._2)(_arg6._2);
          }
          return $3;
        }, Eq0: ($__unused) => $cse_13 };
      };
    };
  };
  const showProduct$u = (dict_0, dict_1) => ({ show: (_arg0) => "(product " + dict_0.show(_arg0._1) + " " + dict_1.show(_arg0._2) + ")" });
  const showProduct = ($a0) => ($a1) => showProduct$u($a0, $a1);
  const functorProduct$u = (dict_0, dict_1) => ({ map: (f) => (_arg0) => ({ _1: dict_0.map(f)(_arg0._1), _2: dict_1.map(f)(_arg0._2) }) });
  const functorProduct = ($a0) => ($a1) => functorProduct$u($a0, $a1);
  const product$u = (fa, ga) => ({ _1: fa, _2: ga });
  const product = ($a0) => ($a1) => product$u($a0, $a1);
  const applyProduct = (dict_0) => {
    const $0 = dict_0.Functor0();
    return (dict_1) => {
      const $1 = dict_1.Functor0();
      const $cse_17 = { map: (f) => (_arg0) => ({ _1: $0.map(f)(_arg0._1), _2: $1.map(f)(_arg0._2) }) };
      return { apply: (_arg0) => (_arg6) => ({ _1: dict_0.apply(_arg0._1)(_arg6._1), _2: dict_1.apply(_arg0._2)(_arg6._2) }), Functor0: ($__unused) => $cse_17 };
    };
  };
  const applicativeProduct = (dict_0) => {
    const $0 = dict_0.Apply0();
    const $1 = $0.Functor0();
    return (dict_1) => {
      const $2 = dict_1.Apply0();
      const $3 = $2.Functor0();
      const $cse_17 = { map: (f) => (_arg0) => ({ _1: $1.map(f)(_arg0._1), _2: $3.map(f)(_arg0._2) }) };
      const $cse_21 = { apply: (_arg0) => (_arg6) => ({ _1: $0.apply(_arg0._1)(_arg6._1), _2: $2.apply(_arg0._2)(_arg6._2) }), Functor0: ($__unused) => $cse_17 };
      return { pure: (a) => ({ _1: dict_0.pure(a), _2: dict_1.pure(a) }), Apply0: ($__unused) => $cse_21 };
    };
  };
  const newtypeProduct = { Coercible0: ($__unused) => undefined };
  const bindProduct = (dict_0) => {
    const $0 = dict_0.Apply0();
    const $1 = $0.Functor0();
    return (dict_1) => {
      const $2 = dict_1.Apply0();
      const $3 = $2.Functor0();
      const $cse_17 = { map: (f) => (_arg0) => ({ _1: $1.map(f)(_arg0._1), _2: $3.map(f)(_arg0._2) }) };
      const $cse_25 = { apply: (_arg0) => (_arg6) => ({ _1: $0.apply(_arg0._1)(_arg6._1), _2: $2.apply(_arg0._2)(_arg6._2) }), Functor0: ($__unused) => $cse_17 };
      return { bind: (_arg0) => (f) => ({ _1: dict_0.bind(_arg0._1)((x) => f(x)._1), _2: dict_1.bind(_arg0._2)((x) => f(x)._2) }), Apply0: ($__unused) => $cse_25 };
    };
  };
  const monadProduct = (dict_0) => {
    const $cse_27 = applicativeProduct(dict_0.Applicative0());
    const $cse_31 = bindProduct(dict_0.Bind1());
    return (dict_1) => {
      const $cse_29 = $cse_27(dict_1.Applicative0());
      const $cse_33 = $cse_31(dict_1.Bind1());
      return { Applicative0: ($__unused) => $cse_29, Bind1: ($__unused) => $cse_33 };
    };
  };
  const bihoistProduct$u = (natF, natG, _arg1) => ({ _1: natF(_arg1._1), _2: natG(_arg1._2) });
  const bihoistProduct = ($a0) => ($a1) => ($a2) => bihoistProduct$u($a0, $a1, $a2);
  return { Product: Product, eq1Product: eq1Product, eqProduct: eqProduct, ord1Product: ord1Product, ordProduct: ordProduct, showProduct: showProduct, functorProduct: functorProduct, product: product, applyProduct: applyProduct, applicativeProduct: applicativeProduct, newtypeProduct: newtypeProduct, bindProduct: bindProduct, monadProduct: monadProduct, bihoistProduct: bihoistProduct, eq1Product$u: eq1Product$u, eqProduct$u: eqProduct$u, showProduct$u: showProduct$u, functorProduct$u: functorProduct$u, product$u: product$u, bihoistProduct$u: bihoistProduct$u };
})();

const $m$Data_Maybe_First = (() => {
  const First = (x) => x;
  const showFirst = (dict_0) => ({ show: (_arg0) => {
    if (_arg0 !== $m$Data_Maybe.Nothing) {
      return "First ((Just " + dict_0.show(_arg0._1) + "))";
    }
    return "First (Nothing)";
  } });
  const semigroupFirst = { append: ($clause0) => ($clause1) => {
    if ($clause0 !== $m$Data_Maybe.Nothing) {
      return $clause0;
    }
    return $clause1;
  } };
  const monoidFirst = { mempty: $m$Data_Maybe.Nothing, Semigroup0: ($__unused) => semigroupFirst };
  const functorFirst = $m$Data_Maybe.functorMaybe;
  const altFirst = { alt: ($clause0) => ($clause1) => {
    if ($clause0 !== $m$Data_Maybe.Nothing) {
      return $clause0;
    }
    return $clause1;
  }, Functor0: ($__unused) => $m$Data_Maybe.functorMaybe };
  const plusFirst = { empty: $m$Data_Maybe.Nothing, Alt0: ($__unused) => altFirst };
  const applicativeFirst = $m$Data_Maybe.applicativeMaybe;
  const alternativeFirst = { Applicative0: ($__unused) => $m$Data_Maybe.applicativeMaybe, Plus1: ($__unused) => plusFirst };
  const newtypeFirst = { Coercible0: ($__unused) => undefined };
  const eqFirst = (dict_0) => ({ eq: ($x) => ($y) => {
    if ($x === $m$Data_Maybe.Nothing) {
      return $y === $m$Data_Maybe.Nothing;
    }
    return $x !== $m$Data_Maybe.Nothing && ($y !== $m$Data_Maybe.Nothing && dict_0.eq($x._1)($y._1));
  } });
  const eq1First = $m$Data_Maybe.eq1Maybe;
  const ordFirst = (dict_0) => {
    const $0 = dict_0.Eq0();
    const $cse_4 = { eq: ($x) => ($y) => {
      if ($x === $m$Data_Maybe.Nothing) {
        return $y === $m$Data_Maybe.Nothing;
      }
      return $x !== $m$Data_Maybe.Nothing && ($y !== $m$Data_Maybe.Nothing && $0.eq($x._1)($y._1));
    } };
    return { compare: ($x) => ($y) => {
      if ($x === $m$Data_Maybe.Nothing) {
        if ($y === $m$Data_Maybe.Nothing) {
          return $m$Data_Ordering.EQ;
        }
        return $m$Data_Ordering.LT;
      }
      if ($y === $m$Data_Maybe.Nothing) {
        return $m$Data_Ordering.GT;
      }
      if ($x !== $m$Data_Maybe.Nothing && $y !== $m$Data_Maybe.Nothing) {
        const $1 = dict_0.compare($x._1)($y._1);
        if ($1 === 2 /* EQ */) {
          return $m$Data_Ordering.EQ;
        }
        return $1;
      }
      $runtime.fail();
    }, Eq0: ($__unused) => $cse_4 };
  };
  const ord1First = $m$Data_Maybe.ord1Maybe;
  const boundedFirst = (dict_0) => $m$Data_Maybe.boundedMaybe(dict_0);
  const invariantFirst = $m$Data_Maybe.invariantMaybe;
  const applyFirst = $m$Data_Maybe.applyMaybe;
  const bindFirst = $m$Data_Maybe.bindMaybe;
  const monadFirst = $m$Data_Maybe.monadMaybe;
  const extendFirst = $m$Data_Maybe.extendMaybe;
  return { First: First, showFirst: showFirst, semigroupFirst: semigroupFirst, monoidFirst: monoidFirst, functorFirst: functorFirst, altFirst: altFirst, plusFirst: plusFirst, applicativeFirst: applicativeFirst, alternativeFirst: alternativeFirst, newtypeFirst: newtypeFirst, eqFirst: eqFirst, eq1First: eq1First, ordFirst: ordFirst, ord1First: ord1First, boundedFirst: boundedFirst, invariantFirst: invariantFirst, applyFirst: applyFirst, bindFirst: bindFirst, monadFirst: monadFirst, extendFirst: extendFirst };
})();

const $m$Data_Maybe_Last = (() => {
  const Last = (x) => x;
  const showLast = (dict_0) => ({ show: (_arg0) => {
    if (_arg0 !== $m$Data_Maybe.Nothing) {
      return "(Last (Just " + dict_0.show(_arg0._1) + "))";
    }
    return "(Last Nothing)";
  } });
  const semigroupLast = { append: ($clause0) => ($clause1) => {
    if ($clause1 !== $m$Data_Maybe.Nothing) {
      return $clause1;
    }
    return $clause0;
  } };
  const monoidLast = { mempty: $m$Data_Maybe.Nothing, Semigroup0: ($__unused) => semigroupLast };
  const functorLast = $m$Data_Maybe.functorMaybe;
  const altLast = { alt: ($clause0) => ($clause1) => {
    if ($clause1 !== $m$Data_Maybe.Nothing) {
      return $clause1;
    }
    return $clause0;
  }, Functor0: ($__unused) => $m$Data_Maybe.functorMaybe };
  const plusLast = { empty: $m$Data_Maybe.Nothing, Alt0: ($__unused) => altLast };
  const applicativeLast = $m$Data_Maybe.applicativeMaybe;
  const alternativeLast = { Applicative0: ($__unused) => $m$Data_Maybe.applicativeMaybe, Plus1: ($__unused) => plusLast };
  const newtypeLast = { Coercible0: ($__unused) => undefined };
  const eqLast = (dict_0) => ({ eq: ($x) => ($y) => {
    if ($x === $m$Data_Maybe.Nothing) {
      return $y === $m$Data_Maybe.Nothing;
    }
    return $x !== $m$Data_Maybe.Nothing && ($y !== $m$Data_Maybe.Nothing && dict_0.eq($x._1)($y._1));
  } });
  const eq1Last = $m$Data_Maybe.eq1Maybe;
  const ordLast = (dict_0) => {
    const $0 = dict_0.Eq0();
    const $cse_4 = { eq: ($x) => ($y) => {
      if ($x === $m$Data_Maybe.Nothing) {
        return $y === $m$Data_Maybe.Nothing;
      }
      return $x !== $m$Data_Maybe.Nothing && ($y !== $m$Data_Maybe.Nothing && $0.eq($x._1)($y._1));
    } };
    return { compare: ($x) => ($y) => {
      if ($x === $m$Data_Maybe.Nothing) {
        if ($y === $m$Data_Maybe.Nothing) {
          return $m$Data_Ordering.EQ;
        }
        return $m$Data_Ordering.LT;
      }
      if ($y === $m$Data_Maybe.Nothing) {
        return $m$Data_Ordering.GT;
      }
      if ($x !== $m$Data_Maybe.Nothing && $y !== $m$Data_Maybe.Nothing) {
        const $1 = dict_0.compare($x._1)($y._1);
        if ($1 === 2 /* EQ */) {
          return $m$Data_Ordering.EQ;
        }
        return $1;
      }
      $runtime.fail();
    }, Eq0: ($__unused) => $cse_4 };
  };
  const ord1Last = $m$Data_Maybe.ord1Maybe;
  const boundedLast = (dict_0) => $m$Data_Maybe.boundedMaybe(dict_0);
  const invariantLast = $m$Data_Maybe.invariantMaybe;
  const applyLast = $m$Data_Maybe.applyMaybe;
  const bindLast = $m$Data_Maybe.bindMaybe;
  const monadLast = $m$Data_Maybe.monadMaybe;
  const extendLast = $m$Data_Maybe.extendMaybe;
  return { Last: Last, showLast: showLast, semigroupLast: semigroupLast, monoidLast: monoidLast, functorLast: functorLast, altLast: altLast, plusLast: plusLast, applicativeLast: applicativeLast, alternativeLast: alternativeLast, newtypeLast: newtypeLast, eqLast: eqLast, eq1Last: eq1Last, ordLast: ordLast, ord1Last: ord1Last, boundedLast: boundedLast, invariantLast: invariantLast, applyLast: applyLast, bindLast: bindLast, monadLast: monadLast, extendLast: extendLast };
})();

const $m$Data_Foldable = (() => {
  const $foreign = (() => {
    const foldrArray = function (f) {
      return function (init) {
        return function (xs) {
          var acc = init;
          var len = xs.length;
          for (var i = len - 1; i >= 0; i--) {
            acc = f(xs[i])(acc);
          }
          return acc;
        };
      };
    };

    const foldlArray = function (f) {
      return function (init) {
        return function (xs) {
          var acc = init;
          var len = xs.length;
          for (var i = 0; i < len; i++) {
            acc = f(acc)(xs[i]);
          }
          return acc;
        };
      };
    };

    return { foldrArray: foldrArray, foldlArray: foldlArray };
  })();
  const foldr = (dict) => dict.foldr;
  const foldl = (dict) => dict.foldl;
  const foldMap = (dict) => dict.foldMap;
  const foldMapDefaultR$u = (dict_0, dict_1) => {
    const $cse_0 = dict_1.Semigroup0();
    const $cse_1 = dict_1.mempty;
    return (f) => dict_0.foldr((x) => (acc) => $cse_0.append(f(x))(acc))($cse_1);
  };
  const foldMapDefaultR = ($a0) => ($a1) => foldMapDefaultR$u($a0, $a1);
  const foldableArray = { foldr: $foreign.foldrArray, foldl: $foreign.foldlArray, foldMap: (mdict_0) => {
    const $cse_0 = mdict_0.Semigroup0();
    const $cse_1 = mdict_0.mempty;
    return (f) => foldableArray.foldr((x) => (acc) => $cse_0.append(f(x))(acc))($cse_1);
  } };
  const foldableMaybe = { foldr: ($clause0) => ($clause1) => ($clause2) => {
    if ($clause2 === $m$Data_Maybe.Nothing) {
      return $clause1;
    }
    return $clause0($clause2._1)($clause1);
  }, foldl: ($clause0) => ($clause1) => ($clause2) => {
    if ($clause2 === $m$Data_Maybe.Nothing) {
      return $clause1;
    }
    return $clause0($clause1)($clause2._1);
  }, foldMap: (mdict_0) => {
    const $cse_2 = mdict_0.mempty;
    return ($clause0) => ($clause1) => {
      if ($clause1 === $m$Data_Maybe.Nothing) {
        return $cse_2;
      }
      return $clause0($clause1._1);
    };
  } };
  const foldableFirst = { foldr: (f) => (z) => (_arg0) => {
    if (_arg0 === $m$Data_Maybe.Nothing) {
      return z;
    }
    return f(_arg0._1)(z);
  }, foldl: (f) => (z) => (_arg0) => {
    if (_arg0 === $m$Data_Maybe.Nothing) {
      return z;
    }
    return f(z)(_arg0._1);
  }, foldMap: (mdict_0) => (f) => (_arg0) => {
    if (_arg0 === $m$Data_Maybe.Nothing) {
      return mdict_0.mempty;
    }
    return f(_arg0._1);
  } };
  const foldableLast = { foldr: (f) => (z) => (_arg0) => {
    if (_arg0 === $m$Data_Maybe.Nothing) {
      return z;
    }
    return f(_arg0._1)(z);
  }, foldl: (f) => (z) => (_arg0) => {
    if (_arg0 === $m$Data_Maybe.Nothing) {
      return z;
    }
    return f(z)(_arg0._1);
  }, foldMap: (mdict_0) => (f) => (_arg0) => {
    if (_arg0 === $m$Data_Maybe.Nothing) {
      return mdict_0.mempty;
    }
    return f(_arg0._1);
  } };
  const foldableAdditive = { foldr: (f) => (z) => (_arg0) => f(_arg0)(z), foldl: (f) => (z) => (_arg0) => f(z)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => f(_arg0) };
  const foldableDual = { foldr: (f) => (z) => (_arg0) => f(_arg0)(z), foldl: (f) => (z) => (_arg0) => f(z)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => f(_arg0) };
  const foldableDisj = { foldr: (f) => (z) => (_arg0) => f(_arg0)(z), foldl: (f) => (z) => (_arg0) => f(z)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => f(_arg0) };
  const foldableConj = { foldr: (f) => (z) => (_arg0) => f(_arg0)(z), foldl: (f) => (z) => (_arg0) => f(z)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => f(_arg0) };
  const foldableMultiplicative = { foldr: (f) => (z) => (_arg0) => f(_arg0)(z), foldl: (f) => (z) => (_arg0) => f(z)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => f(_arg0) };
  const foldableEither = { foldr: ($clause0) => ($clause1) => ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return $clause1;
    }
    if ($clause2.tag === 1 /* Right */) {
      return $clause0($clause2._1)($clause1);
    }
    $runtime.fail();
  }, foldl: ($clause0) => ($clause1) => ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return $clause1;
    }
    if ($clause2.tag === 1 /* Right */) {
      return $clause0($clause1)($clause2._1);
    }
    $runtime.fail();
  }, foldMap: (mdict_0) => {
    const $cse_3 = mdict_0.mempty;
    return ($clause0) => ($clause1) => {
      if ($clause1.tag === 0 /* Left */) {
        return $cse_3;
      }
      if ($clause1.tag === 1 /* Right */) {
        return $clause0($clause1._1);
      }
      $runtime.fail();
    };
  } };
  const foldableTuple = { foldr: (f) => (z) => (_arg0) => f(_arg0._2)(z), foldl: (f) => (z) => (_arg0) => f(z)(_arg0._2), foldMap: (mdict_0) => (f) => (_arg0) => f(_arg0._2) };
  const foldableIdentity = { foldr: (f) => (z) => (_arg0) => f(_arg0)(z), foldl: (f) => (z) => (_arg0) => f(z)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => f(_arg0) };
  const foldableConst = { foldr: (_unused0) => (z) => (_unused1) => z, foldl: (_unused0) => (z) => (_unused1) => z, foldMap: (mdict_0) => {
    const $cse_4 = mdict_0.mempty;
    return (_unused0) => (_unused1) => $cse_4;
  } };
  const foldableProduct$u = (dict_0, dict_1) => ({ foldr: (f) => (z) => (_arg0) => dict_0.foldr(f)(dict_1.foldr(f)(z)(_arg0._2))(_arg0._1), foldl: (f) => (z) => (_arg0) => dict_1.foldl(f)(dict_0.foldl(f)(z)(_arg0._1))(_arg0._2), foldMap: (mdict_0) => {
    const $cse_5 = mdict_0.Semigroup0();
    return (f) => (_arg0) => $cse_5.append(dict_0.foldMap(mdict_0)(f)(_arg0._1))(dict_1.foldMap(mdict_0)(f)(_arg0._2));
  } });
  const foldableProduct = ($a0) => ($a1) => foldableProduct$u($a0, $a1);
  const foldableCoproduct$u = (dict_0, dict_1) => ({ foldr: (f) => (z) => {
    const $0 = dict_0.foldr(f)(z);
    const $1 = dict_1.foldr(f)(z);
    return ($clause2) => {
      if ($clause2.tag === 0 /* Left */) {
        return $0($clause2._1);
      }
      if ($clause2.tag === 1 /* Right */) {
        return $1($clause2._1);
      }
      $runtime.fail();
    };
  }, foldl: (f) => (z) => {
    const $0 = dict_0.foldl(f)(z);
    const $1 = dict_1.foldl(f)(z);
    return ($clause2) => {
      if ($clause2.tag === 0 /* Left */) {
        return $0($clause2._1);
      }
      if ($clause2.tag === 1 /* Right */) {
        return $1($clause2._1);
      }
      $runtime.fail();
    };
  }, foldMap: (mdict_0) => (f) => {
    const $0 = dict_0.foldMap(mdict_0)(f);
    const $1 = dict_1.foldMap(mdict_0)(f);
    return ($clause2) => {
      if ($clause2.tag === 0 /* Left */) {
        return $0($clause2._1);
      }
      if ($clause2.tag === 1 /* Right */) {
        return $1($clause2._1);
      }
      $runtime.fail();
    };
  } });
  const foldableCoproduct = ($a0) => ($a1) => foldableCoproduct$u($a0, $a1);
  const foldableCompose$u = (dict_0, dict_1) => ({ foldr: (f) => (i) => (_arg0) => dict_0.foldr((() => {
    const $0 = dict_1.foldr(f);
    return (b) => (a) => $0(a)(b);
  })())(i)(_arg0), foldl: (f) => (i) => (_arg0) => dict_0.foldl(dict_1.foldl(f))(i)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => dict_0.foldMap(mdict_0)(dict_1.foldMap(mdict_0)(f))(_arg0) });
  const foldableCompose = ($a0) => ($a1) => foldableCompose$u($a0, $a1);
  const foldableApp = (dict_0) => ({ foldr: (f) => (i) => (_arg0) => dict_0.foldr(f)(i)(_arg0), foldl: (f) => (i) => (_arg0) => dict_0.foldl(f)(i)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => dict_0.foldMap(mdict_0)(f)(_arg0) });
  const foldrDefault$u = (dict_0, c, u, xs) => dict_0.foldMap({ mempty: (x) => x, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg3) => (x) => _arg0(_arg3(x)) }) })((x) => c(x))(xs)(u);
  const foldrDefault = ($a0) => ($a1) => ($a2) => ($a3) => foldrDefault$u($a0, $a1, $a2, $a3);
  const foldlDefault$u = (dict_0, c, u, xs) => dict_0.foldMap({ mempty: (x) => x, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg2) => (x) => _arg2(_arg0(x)) }) })((x) => (a) => c(a)(x))(xs)(u);
  const foldlDefault = ($a0) => ($a1) => ($a2) => ($a3) => foldlDefault$u($a0, $a1, $a2, $a3);
  const foldMapDefaultL$u = (dict_0, dict_1) => {
    const $cse_8 = dict_1.Semigroup0();
    const $cse_9 = dict_1.mempty;
    return (f) => dict_0.foldl((acc) => (x) => $cse_8.append(acc)(f(x)))($cse_9);
  };
  const foldMapDefaultL = ($a0) => ($a1) => foldMapDefaultL$u($a0, $a1);
  const fold$u = (dict_0, dict_1) => dict_0.foldMap(dict_1)((x) => x);
  const fold = ($a0) => ($a1) => fold$u($a0, $a1);
  const foldM$u = (dict_0, dict_1) => {
    const $cse_10 = dict_1.Bind1();
    const $cse_11 = dict_1.Applicative0();
    return (f) => (b0) => dict_0.foldl((b) => (a) => $cse_10.bind(b)((a$1) => f(a$1)(a)))($cse_11.pure(b0));
  };
  const foldM = ($a0) => ($a1) => foldM$u($a0, $a1);
  const traverse_ = (dict_0) => {
    const $cse_12 = dict_0.Apply0();
    return (dict_1) => (f) => dict_1.foldr((() => {
      const $cse_1 = $cse_12.Functor0();
      return (x) => {
        const $0 = f(x);
        return (b) => $cse_12.apply($cse_1.map((_unused0) => (x$1) => x$1)($0))(b);
      };
    })())(dict_0.pure());
  };
  const for_$u = (dict_0, dict_1) => {
    const $cse_12 = dict_0.Apply0();
    return (b) => (a) => dict_1.foldr((() => {
      const $cse_1 = $cse_12.Functor0();
      return (x) => {
        const $0 = a(x);
        return (b$1) => $cse_12.apply($cse_1.map((_unused0) => (x$1) => x$1)($0))(b$1);
      };
    })())(dict_0.pure())(b);
  };
  const for_ = ($a0) => ($a1) => for_$u($a0, $a1);
  const sequence_$u = (dict_0, dict_1) => {
    const $cse_12 = dict_0.Apply0();
    return dict_1.foldr((() => {
      const $cse_1 = $cse_12.Functor0();
      return (x) => (b) => $cse_12.apply($cse_1.map((_unused0) => (x$1) => x$1)(x))(b);
    })())(dict_0.pure());
  };
  const sequence_ = ($a0) => ($a1) => sequence_$u($a0, $a1);
  const oneOf$u = (dict_0, dict_1) => dict_0.foldr(dict_1.Alt0().alt)(dict_1.empty);
  const oneOf = ($a0) => ($a1) => oneOf$u($a0, $a1);
  const oneOfMap$u = (dict_0, dict_1) => {
    const $cse_15 = dict_1.Alt0();
    const $cse_16 = dict_1.empty;
    return (f) => dict_0.foldr((x) => $cse_15.alt(f(x)))($cse_16);
  };
  const oneOfMap = ($a0) => ($a1) => oneOfMap$u($a0, $a1);
  const intercalate$u = (dict_0, dict_1) => {
    const $cse_17 = dict_1.Semigroup0();
    const $cse_18 = dict_1.mempty;
    return (sep) => (xs) => dict_0.foldl(($clause0) => ($clause1) => {
      if ($clause0.init) {
        return { init: false, acc: $clause1 };
      }
      return { init: false, acc: $cse_17.append($clause0.acc)($cse_17.append(sep)($clause1)) };
    })({ init: true, acc: $cse_18 })(xs).acc;
  };
  const intercalate = ($a0) => ($a1) => intercalate$u($a0, $a1);
  const surroundMap$u = (dict_0, dict_1, d, t, f) => dict_0.foldMap({ mempty: (x) => x, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg3) => (x) => _arg0(_arg3(x)) }) })((a) => (m) => dict_1.append(d)(dict_1.append(t(a))(m)))(f)(d);
  const surroundMap = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => surroundMap$u($a0, $a1, $a2, $a3, $a4);
  const surround$u = (dict_0, dict_1, d, f) => dict_0.foldMap({ mempty: (x) => x, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg3) => (x) => _arg0(_arg3(x)) }) })((a) => (m) => dict_1.append(d)(dict_1.append(a)(m)))(f)(d);
  const surround = ($a0) => ($a1) => ($a2) => ($a3) => surround$u($a0, $a1, $a2, $a3);
  const all$u = (dict_0, dict_1) => dict_0.foldMap({ mempty: dict_1.tt, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg2) => dict_1.conj(_arg0)(_arg2) }) });
  const all = ($a0) => ($a1) => all$u($a0, $a1);
  const and$u = (dict_0, dict_1) => dict_0.foldMap({ mempty: dict_1.tt, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg2) => dict_1.conj(_arg0)(_arg2) }) })((x) => x);
  const and = ($a0) => ($a1) => and$u($a0, $a1);
  const any$u = (dict_0, dict_1) => dict_0.foldMap({ mempty: dict_1.ff, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg2) => dict_1.disj(_arg0)(_arg2) }) });
  const any = ($a0) => ($a1) => any$u($a0, $a1);
  const or$u = (dict_0, dict_1) => dict_0.foldMap({ mempty: dict_1.ff, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg2) => dict_1.disj(_arg0)(_arg2) }) })((x) => x);
  const or = ($a0) => ($a1) => or$u($a0, $a1);
  const sum$u = (dict_0, dict_1) => dict_0.foldl(dict_1.add)(dict_1.zero);
  const sum = ($a0) => ($a1) => sum$u($a0, $a1);
  const product$u = (dict_0, dict_1) => dict_0.foldl(dict_1.mul)(dict_1.one);
  const product = ($a0) => ($a1) => product$u($a0, $a1);
  const elem$u = (dict_0, dict_1) => {
    const $0 = dict_0.foldMap({ mempty: false, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg2) => _arg0 || _arg2 }) });
    return (x) => $0(dict_1.eq(x));
  };
  const elem = ($a0) => ($a1) => elem$u($a0, $a1);
  const notElem$u = (dict_0, dict_1, x) => {
    const $0 = dict_0.foldMap({ mempty: false, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg2) => _arg0 || _arg2 }) })(dict_1.eq(x));
    return (x$1) => !$0(x$1);
  };
  const notElem = ($a0) => ($a1) => ($a2) => notElem$u($a0, $a1, $a2);
  const indexl$u = (dict_0, idx) => {
    const $0 = dict_0.foldl((cursor) => (a) => {
      if (cursor.elem !== $m$Data_Maybe.Nothing) {
        return cursor;
      }
      if (cursor.pos === idx) {
        return { elem: { _1: a }, pos: cursor.pos };
      }
      return { pos: cursor.pos + 1 | 0, elem: cursor.elem };
    })({ elem: $m$Data_Maybe.Nothing, pos: 0 });
    return (x) => $0(x).elem;
  };
  const indexl = ($a0) => ($a1) => indexl$u($a0, $a1);
  const indexr$u = (dict_0, idx) => {
    const $0 = dict_0.foldr((a) => (cursor) => {
      if (cursor.elem !== $m$Data_Maybe.Nothing) {
        return cursor;
      }
      if (cursor.pos === idx) {
        return { elem: { _1: a }, pos: cursor.pos };
      }
      return { pos: cursor.pos + 1 | 0, elem: cursor.elem };
    })({ elem: $m$Data_Maybe.Nothing, pos: 0 });
    return (x) => $0(x).elem;
  };
  const indexr = ($a0) => ($a1) => indexr$u($a0, $a1);
  const find$u = (dict_0, p) => dict_0.foldl(($clause0) => ($clause1) => {
    if ($clause0 === $m$Data_Maybe.Nothing && p($clause1)) {
      return { _1: $clause1 };
    }
    return $clause0;
  })($m$Data_Maybe.Nothing);
  const find = ($a0) => ($a1) => find$u($a0, $a1);
  const findMap$u = (dict_0, p) => dict_0.foldl(($clause0) => ($clause1) => {
    if ($clause0 === $m$Data_Maybe.Nothing) {
      return p($clause1);
    }
    return $clause0;
  })($m$Data_Maybe.Nothing);
  const findMap = ($a0) => ($a1) => findMap$u($a0, $a1);
  const maximumBy$u = (dict_0, cmp) => dict_0.foldl(($clause0) => ($clause1) => {
    if ($clause0 === $m$Data_Maybe.Nothing) {
      return { _1: $clause1 };
    }
    if (cmp($clause0._1)($clause1) === 1 /* GT */) {
      return { _1: $clause0._1 };
    }
    return { _1: $clause1 };
  })($m$Data_Maybe.Nothing);
  const maximumBy = ($a0) => ($a1) => maximumBy$u($a0, $a1);
  const maximum$u = (dict_0, dict_1) => dict_1.foldl(($clause0) => ($clause1) => {
    if ($clause0 === $m$Data_Maybe.Nothing) {
      return { _1: $clause1 };
    }
    if (dict_0.compare($clause0._1)($clause1) === 1 /* GT */) {
      return { _1: $clause0._1 };
    }
    return { _1: $clause1 };
  })($m$Data_Maybe.Nothing);
  const maximum = ($a0) => ($a1) => maximum$u($a0, $a1);
  const minimumBy$u = (dict_0, cmp) => dict_0.foldl(($clause0) => ($clause1) => {
    if ($clause0 === $m$Data_Maybe.Nothing) {
      return { _1: $clause1 };
    }
    if (cmp($clause0._1)($clause1) === 0 /* LT */) {
      return { _1: $clause0._1 };
    }
    return { _1: $clause1 };
  })($m$Data_Maybe.Nothing);
  const minimumBy = ($a0) => ($a1) => minimumBy$u($a0, $a1);
  const minimum$u = (dict_0, dict_1) => dict_1.foldl(($clause0) => ($clause1) => {
    if ($clause0 === $m$Data_Maybe.Nothing) {
      return { _1: $clause1 };
    }
    if (dict_0.compare($clause0._1)($clause1) === 0 /* LT */) {
      return { _1: $clause0._1 };
    }
    return { _1: $clause1 };
  })($m$Data_Maybe.Nothing);
  const minimum = ($a0) => ($a1) => minimum$u($a0, $a1);
  const $$null = (dict_0) => dict_0.foldr((_unused3) => (_unused4) => false)(true);
  const length$u = (dict_0, dict_1) => {
    const $cse_24 = dict_1.one;
    return dict_0.foldl((c) => (_unused3) => dict_1.add($cse_24)(c))(dict_1.zero);
  };
  const length = ($a0) => ($a1) => length$u($a0, $a1);
  const lookup$u = (dict_0, dict_1, a) => dict_0.foldMap($m$Data_Maybe_First.monoidFirst)((_arg9) => {
    if (dict_1.eq(a)(_arg9._1)) {
      return { _1: _arg9._2 };
    }
    return $m$Data_Maybe.Nothing;
  });
  const lookup = ($a0) => ($a1) => ($a2) => lookup$u($a0, $a1, $a2);
  return { foldr: foldr, foldl: foldl, foldMap: foldMap, foldMapDefaultR: foldMapDefaultR, foldableArray: foldableArray, foldableMaybe: foldableMaybe, foldableFirst: foldableFirst, foldableLast: foldableLast, foldableAdditive: foldableAdditive, foldableDual: foldableDual, foldableDisj: foldableDisj, foldableConj: foldableConj, foldableMultiplicative: foldableMultiplicative, foldableEither: foldableEither, foldableTuple: foldableTuple, foldableIdentity: foldableIdentity, foldableConst: foldableConst, foldableProduct: foldableProduct, foldableCoproduct: foldableCoproduct, foldableCompose: foldableCompose, foldableApp: foldableApp, foldrDefault: foldrDefault, foldlDefault: foldlDefault, foldMapDefaultL: foldMapDefaultL, fold: fold, foldM: foldM, traverse_: traverse_, for_: for_, sequence_: sequence_, oneOf: oneOf, oneOfMap: oneOfMap, intercalate: intercalate, surroundMap: surroundMap, surround: surround, all: all, and: and, any: any, or: or, sum: sum, product: product, elem: elem, notElem: notElem, indexl: indexl, indexr: indexr, find: find, findMap: findMap, maximumBy: maximumBy, maximum: maximum, minimumBy: minimumBy, minimum: minimum, $$null: $$null, length: length, lookup: lookup, foldMapDefaultR$u: foldMapDefaultR$u, foldableProduct$u: foldableProduct$u, foldableCoproduct$u: foldableCoproduct$u, foldableCompose$u: foldableCompose$u, foldrDefault$u: foldrDefault$u, foldlDefault$u: foldlDefault$u, foldMapDefaultL$u: foldMapDefaultL$u, fold$u: fold$u, foldM$u: foldM$u, for_$u: for_$u, sequence_$u: sequence_$u, oneOf$u: oneOf$u, oneOfMap$u: oneOfMap$u, intercalate$u: intercalate$u, surroundMap$u: surroundMap$u, surround$u: surround$u, all$u: all$u, and$u: and$u, any$u: any$u, or$u: or$u, sum$u: sum$u, product$u: product$u, elem$u: elem$u, notElem$u: notElem$u, indexl$u: indexl$u, indexr$u: indexr$u, find$u: find$u, findMap$u: findMap$u, maximumBy$u: maximumBy$u, maximum$u: maximum$u, minimumBy$u: minimumBy$u, minimum$u: minimum$u, length$u: length$u, lookup$u: lookup$u, foldlArray: $foreign.foldlArray, foldrArray: $foreign.foldrArray };
})();

const $m$Data_FunctorWithIndex = (() => {
  const $foreign = (() => {
    const mapWithIndexArray = function (f) {
      return function (xs) {
        var l = xs.length;
        var result = Array(l);
        for (var i = 0; i < l; i++) {
          result[i] = f(i)(xs[i]);
        }
        return result;
      };
    };

    return { mapWithIndexArray: mapWithIndexArray };
  })();
  const mapWithIndex = (dict) => dict.mapWithIndex;
  const functorWithIndexArray = { mapWithIndex: $foreign.mapWithIndexArray, Functor0: ($__unused) => $m$Data_Functor.functorArray };
  const functorWithIndexMaybe = { mapWithIndex: (f) => {
    const $0 = f();
    return ($clause1) => {
      if ($clause1 !== $m$Data_Maybe.Nothing) {
        return { _1: $0($clause1._1) };
      }
      return $m$Data_Maybe.Nothing;
    };
  }, Functor0: ($__unused) => $m$Data_Maybe.functorMaybe };
  const functorWithIndexFirst = { mapWithIndex: (f) => {
    const $0 = f();
    return ($clause1) => {
      if ($clause1 !== $m$Data_Maybe.Nothing) {
        return { _1: $0($clause1._1) };
      }
      return $m$Data_Maybe.Nothing;
    };
  }, Functor0: ($__unused) => $m$Data_Maybe.functorMaybe };
  const functorWithIndexLast = { mapWithIndex: (f) => {
    const $0 = f();
    return ($clause1) => {
      if ($clause1 !== $m$Data_Maybe.Nothing) {
        return { _1: $0($clause1._1) };
      }
      return $m$Data_Maybe.Nothing;
    };
  }, Functor0: ($__unused) => $m$Data_Maybe.functorMaybe };
  const functorWithIndexAdditive = { mapWithIndex: (f) => f(), Functor0: ($__unused) => $m$Data_Monoid_Additive.functorAdditive };
  const functorWithIndexDual = { mapWithIndex: (f) => f(), Functor0: ($__unused) => $m$Data_Monoid_Dual.functorDual };
  const functorWithIndexConj = { mapWithIndex: (f) => f(), Functor0: ($__unused) => $m$Data_Monoid_Conj.functorConj };
  const functorWithIndexDisj = { mapWithIndex: (f) => f(), Functor0: ($__unused) => $m$Data_Monoid_Disj.functorDisj };
  const functorWithIndexMultiplicative = { mapWithIndex: (f) => f(), Functor0: ($__unused) => $m$Data_Monoid_Multiplicative.functorMultiplicative };
  const functorWithIndexEither = { mapWithIndex: (f) => {
    const $0 = f();
    return ($m) => {
      if ($m.tag === 0 /* Left */) {
        return $m;
      }
      if ($m.tag === 1 /* Right */) {
        return { tag: 1 /* Right */, _1: $0($m._1) };
      }
      $runtime.fail();
    };
  }, Functor0: ($__unused) => $m$Data_Either.functorEither };
  const functorWithIndexTuple = { mapWithIndex: (f) => {
    const $0 = f();
    return ($m) => ({ _1: $m._1, _2: $0($m._2) });
  }, Functor0: ($__unused) => $m$Data_Tuple.functorTuple };
  const functorWithIndexIdentity = { mapWithIndex: (f) => (_arg0) => f()(_arg0), Functor0: ($__unused) => $m$Data_Identity.functorIdentity };
  const functorWithIndexConst = { mapWithIndex: (_unused0) => (_arg1) => _arg1, Functor0: ($__unused) => $m$Data_Const.functorConst };
  const functorWithIndexProduct = (dict_0) => {
    const $0 = dict_0.Functor0();
    return (dict_1) => {
      const $1 = dict_1.Functor0();
      const $cse_3 = { map: (f) => (_arg0) => ({ _1: $0.map(f)(_arg0._1), _2: $1.map(f)(_arg0._2) }) };
      return { mapWithIndex: (f) => (_arg0) => ({ _1: dict_0.mapWithIndex((x) => f({ tag: 0 /* Left */, _1: x }))(_arg0._1), _2: dict_1.mapWithIndex((x) => f({ tag: 1 /* Right */, _1: x }))(_arg0._2) }), Functor0: ($__unused) => $cse_3 };
    };
  };
  const functorWithIndexCoproduct = (dict_0) => {
    const $0 = dict_0.Functor0();
    return (dict_1) => {
      const $1 = dict_1.Functor0();
      const $cse_7 = { map: (f) => (_arg0) => {
        const $2 = $0.map(f);
        const $3 = $1.map(f);
        if (_arg0.tag === 0 /* Left */) {
          return { tag: 0 /* Left */, _1: $2(_arg0._1) };
        }
        if (_arg0.tag === 1 /* Right */) {
          return { tag: 1 /* Right */, _1: $3(_arg0._1) };
        }
        $runtime.fail();
      } };
      return { mapWithIndex: (f) => (_arg0) => {
        const $2 = dict_0.mapWithIndex((x) => f({ tag: 0 /* Left */, _1: x }));
        const $3 = dict_1.mapWithIndex((x) => f({ tag: 1 /* Right */, _1: x }));
        if (_arg0.tag === 0 /* Left */) {
          return { tag: 0 /* Left */, _1: $2(_arg0._1) };
        }
        if (_arg0.tag === 1 /* Right */) {
          return { tag: 1 /* Right */, _1: $3(_arg0._1) };
        }
        $runtime.fail();
      }, Functor0: ($__unused) => $cse_7 };
    };
  };
  const functorWithIndexCompose = (dict_0) => {
    const $0 = dict_0.Functor0();
    return (dict_1) => {
      const $1 = dict_1.Functor0();
      const $cse_11 = { map: (f) => (_arg0) => $0.map($1.map(f))(_arg0) };
      return { mapWithIndex: (f) => (_arg0) => dict_0.mapWithIndex((x) => dict_1.mapWithIndex((b) => f({ _1: x, _2: b })))(_arg0), Functor0: ($__unused) => $cse_11 };
    };
  };
  const functorWithIndexApp = (dict_0) => {
    const $cse_13 = dict_0.Functor0();
    return { mapWithIndex: (f) => (_arg0) => dict_0.mapWithIndex(f)(_arg0), Functor0: ($__unused) => $cse_13 };
  };
  const mapDefault$u = (dict_0, f) => dict_0.mapWithIndex((_unused0) => f);
  const mapDefault = ($a0) => ($a1) => mapDefault$u($a0, $a1);
  return { mapWithIndex: mapWithIndex, functorWithIndexArray: functorWithIndexArray, functorWithIndexMaybe: functorWithIndexMaybe, functorWithIndexFirst: functorWithIndexFirst, functorWithIndexLast: functorWithIndexLast, functorWithIndexAdditive: functorWithIndexAdditive, functorWithIndexDual: functorWithIndexDual, functorWithIndexConj: functorWithIndexConj, functorWithIndexDisj: functorWithIndexDisj, functorWithIndexMultiplicative: functorWithIndexMultiplicative, functorWithIndexEither: functorWithIndexEither, functorWithIndexTuple: functorWithIndexTuple, functorWithIndexIdentity: functorWithIndexIdentity, functorWithIndexConst: functorWithIndexConst, functorWithIndexProduct: functorWithIndexProduct, functorWithIndexCoproduct: functorWithIndexCoproduct, functorWithIndexCompose: functorWithIndexCompose, functorWithIndexApp: functorWithIndexApp, mapDefault: mapDefault, mapDefault$u: mapDefault$u, mapWithIndexArray: $foreign.mapWithIndexArray };
})();

const $m$Data_FoldableWithIndex = (() => {
  const foldrWithIndex = (dict) => dict.foldrWithIndex;
  const foldlWithIndex = (dict) => dict.foldlWithIndex;
  const foldMapWithIndex = (dict) => dict.foldMapWithIndex;
  const foldMapWithIndexDefaultR$u = (dict_0, dict_1) => {
    const $cse_0 = dict_1.Semigroup0();
    const $cse_1 = dict_1.mempty;
    return (f) => dict_0.foldrWithIndex((i) => (x) => (acc) => $cse_0.append(f(i)(x))(acc))($cse_1);
  };
  const foldMapWithIndexDefaultR = ($a0) => ($a1) => foldMapWithIndexDefaultR$u($a0, $a1);
  const foldableWithIndexArray = { foldrWithIndex: (f) => (z) => (x) => $m$Data_Foldable.foldrArray((_arg7) => (y) => f(_arg7._1)(_arg7._2)(y))(z)((() => {
    const $arr = x;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      $res[$i] = { _1: $i, _2: $arr[$i] };
    }
    return $res;
  })()), foldlWithIndex: (f) => (z) => (x) => {
    const $arr = x;
    const $len = $arr.length;
    let $acc = z;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const y = $acc;
      const _arg7$p0 = $arr[$i];
      $acc = f($i)(y)(_arg7$p0);
    }
    return $acc;
  }, foldMapWithIndex: (mdict_0) => {
    const $cse_0 = mdict_0.Semigroup0();
    const $cse_1 = mdict_0.mempty;
    return (f) => foldableWithIndexArray.foldrWithIndex((i) => (x) => (acc) => $cse_0.append(f(i)(x))(acc))($cse_1);
  }, Foldable0: ($__unused) => $m$Data_Foldable.foldableArray };
  const foldableWithIndexMaybe = { foldrWithIndex: (f) => {
    const $0 = f();
    return ($clause1) => ($clause2) => {
      if ($clause2 === $m$Data_Maybe.Nothing) {
        return $clause1;
      }
      return $0($clause2._1)($clause1);
    };
  }, foldlWithIndex: (f) => {
    const $0 = f();
    return ($clause1) => ($clause2) => {
      if ($clause2 === $m$Data_Maybe.Nothing) {
        return $clause1;
      }
      return $0($clause1)($clause2._1);
    };
  }, foldMapWithIndex: (mdict_0) => (f) => {
    const $cse_2 = mdict_0.mempty;
    const $0 = f();
    return ($clause1) => {
      if ($clause1 === $m$Data_Maybe.Nothing) {
        return $cse_2;
      }
      return $0($clause1._1);
    };
  }, Foldable0: ($__unused) => $m$Data_Foldable.foldableMaybe };
  const foldableWithIndexFirst = { foldrWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => {
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return z;
      }
      return $0(_arg0._1)(z);
    };
  }, foldlWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => {
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return z;
      }
      return $0(z)(_arg0._1);
    };
  }, foldMapWithIndex: (mdict_0) => (f) => {
    const $0 = f();
    return (_arg0) => {
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return mdict_0.mempty;
      }
      return $0(_arg0._1);
    };
  }, Foldable0: ($__unused) => $m$Data_Foldable.foldableFirst };
  const foldableWithIndexLast = { foldrWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => {
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return z;
      }
      return $0(_arg0._1)(z);
    };
  }, foldlWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => {
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return z;
      }
      return $0(z)(_arg0._1);
    };
  }, foldMapWithIndex: (mdict_0) => (f) => {
    const $0 = f();
    return (_arg0) => {
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return mdict_0.mempty;
      }
      return $0(_arg0._1);
    };
  }, Foldable0: ($__unused) => $m$Data_Foldable.foldableLast };
  const foldableWithIndexAdditive = { foldrWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(_arg0)(z);
  }, foldlWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(z)(_arg0);
  }, foldMapWithIndex: (mdict_0) => (f) => f(), Foldable0: ($__unused) => $m$Data_Foldable.foldableAdditive };
  const foldableWithIndexDual = { foldrWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(_arg0)(z);
  }, foldlWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(z)(_arg0);
  }, foldMapWithIndex: (mdict_0) => (f) => f(), Foldable0: ($__unused) => $m$Data_Foldable.foldableDual };
  const foldableWithIndexDisj = { foldrWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(_arg0)(z);
  }, foldlWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(z)(_arg0);
  }, foldMapWithIndex: (mdict_0) => (f) => f(), Foldable0: ($__unused) => $m$Data_Foldable.foldableDisj };
  const foldableWithIndexConj = { foldrWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(_arg0)(z);
  }, foldlWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(z)(_arg0);
  }, foldMapWithIndex: (mdict_0) => (f) => f(), Foldable0: ($__unused) => $m$Data_Foldable.foldableConj };
  const foldableWithIndexMultiplicative = { foldrWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(_arg0)(z);
  }, foldlWithIndex: (f) => {
    const $0 = f();
    return (z) => (_arg0) => $0(z)(_arg0);
  }, foldMapWithIndex: (mdict_0) => (f) => f(), Foldable0: ($__unused) => $m$Data_Foldable.foldableMultiplicative };
  const foldableWithIndexEither = { foldrWithIndex: ($clause0) => ($clause1) => ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return $clause1;
    }
    if ($clause2.tag === 1 /* Right */) {
      return $clause0()($clause2._1)($clause1);
    }
    $runtime.fail();
  }, foldlWithIndex: ($clause0) => ($clause1) => ($clause2) => {
    if ($clause2.tag === 0 /* Left */) {
      return $clause1;
    }
    if ($clause2.tag === 1 /* Right */) {
      return $clause0()($clause1)($clause2._1);
    }
    $runtime.fail();
  }, foldMapWithIndex: (mdict_0) => {
    const $cse_2 = mdict_0.mempty;
    return ($clause0) => ($clause1) => {
      if ($clause1.tag === 0 /* Left */) {
        return $cse_2;
      }
      if ($clause1.tag === 1 /* Right */) {
        return $clause0()($clause1._1);
      }
      $runtime.fail();
    };
  }, Foldable0: ($__unused) => $m$Data_Foldable.foldableEither };
  const foldableWithIndexTuple = { foldrWithIndex: (f) => (z) => (_arg0) => f()(_arg0._2)(z), foldlWithIndex: (f) => (z) => (_arg0) => f()(z)(_arg0._2), foldMapWithIndex: (mdict_0) => (f) => (_arg0) => f()(_arg0._2), Foldable0: ($__unused) => $m$Data_Foldable.foldableTuple };
  const foldableWithIndexIdentity = { foldrWithIndex: (f) => (z) => (_arg0) => f()(_arg0)(z), foldlWithIndex: (f) => (z) => (_arg0) => f()(z)(_arg0), foldMapWithIndex: (mdict_0) => (f) => (_arg0) => f()(_arg0), Foldable0: ($__unused) => $m$Data_Foldable.foldableIdentity };
  const foldableWithIndexConst = { foldrWithIndex: (_unused0) => (z) => (_unused1) => z, foldlWithIndex: (_unused0) => (z) => (_unused1) => z, foldMapWithIndex: (mdict_0) => {
    const $cse_3 = mdict_0.mempty;
    return (_unused0) => (_unused1) => $cse_3;
  }, Foldable0: ($__unused) => $m$Data_Foldable.foldableConst };
  const foldableWithIndexProduct = (dict_0) => {
    const $cse_6 = $m$Data_Foldable.foldableProduct(dict_0.Foldable0());
    return (dict_1) => {
      const $cse_8 = $cse_6(dict_1.Foldable0());
      return { foldrWithIndex: (f) => (z) => (_arg0) => dict_0.foldrWithIndex((x) => f({ tag: 0 /* Left */, _1: x }))(dict_1.foldrWithIndex((x) => f({ tag: 1 /* Right */, _1: x }))(z)(_arg0._2))(_arg0._1), foldlWithIndex: (f) => (z) => (_arg0) => dict_1.foldlWithIndex((x) => f({ tag: 1 /* Right */, _1: x }))(dict_0.foldlWithIndex((x) => f({ tag: 0 /* Left */, _1: x }))(z)(_arg0._1))(_arg0._2), foldMapWithIndex: (mdict_0) => {
        const $cse_4 = mdict_0.Semigroup0();
        return (f) => (_arg0) => $cse_4.append(dict_0.foldMapWithIndex(mdict_0)((x) => f({ tag: 0 /* Left */, _1: x }))(_arg0._1))(dict_1.foldMapWithIndex(mdict_0)((x) => f({ tag: 1 /* Right */, _1: x }))(_arg0._2));
      }, Foldable0: ($__unused) => $cse_8 };
    };
  };
  const foldableWithIndexCoproduct = (dict_0) => {
    const $cse_10 = $m$Data_Foldable.foldableCoproduct(dict_0.Foldable0());
    return (dict_1) => {
      const $cse_12 = $cse_10(dict_1.Foldable0());
      return { foldrWithIndex: (f) => (z) => {
        const $0 = dict_0.foldrWithIndex((x) => f({ tag: 0 /* Left */, _1: x }))(z);
        const $1 = dict_1.foldrWithIndex((x) => f({ tag: 1 /* Right */, _1: x }))(z);
        return ($clause2) => {
          if ($clause2.tag === 0 /* Left */) {
            return $0($clause2._1);
          }
          if ($clause2.tag === 1 /* Right */) {
            return $1($clause2._1);
          }
          $runtime.fail();
        };
      }, foldlWithIndex: (f) => (z) => {
        const $0 = dict_0.foldlWithIndex((x) => f({ tag: 0 /* Left */, _1: x }))(z);
        const $1 = dict_1.foldlWithIndex((x) => f({ tag: 1 /* Right */, _1: x }))(z);
        return ($clause2) => {
          if ($clause2.tag === 0 /* Left */) {
            return $0($clause2._1);
          }
          if ($clause2.tag === 1 /* Right */) {
            return $1($clause2._1);
          }
          $runtime.fail();
        };
      }, foldMapWithIndex: (mdict_0) => (f) => {
        const $0 = dict_0.foldMapWithIndex(mdict_0)((x) => f({ tag: 0 /* Left */, _1: x }));
        const $1 = dict_1.foldMapWithIndex(mdict_0)((x) => f({ tag: 1 /* Right */, _1: x }));
        return ($clause2) => {
          if ($clause2.tag === 0 /* Left */) {
            return $0($clause2._1);
          }
          if ($clause2.tag === 1 /* Right */) {
            return $1($clause2._1);
          }
          $runtime.fail();
        };
      }, Foldable0: ($__unused) => $cse_12 };
    };
  };
  const foldableWithIndexCompose = (dict_0) => {
    const $0 = dict_0.Foldable0();
    return (dict_1) => {
      const $1 = dict_1.Foldable0();
      const $cse_16 = { foldr: (f) => (i) => (_arg0) => $0.foldr((() => {
        const $2 = $1.foldr(f);
        return (b) => (a) => $2(a)(b);
      })())(i)(_arg0), foldl: (f) => (i) => (_arg0) => $0.foldl($1.foldl(f))(i)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => $0.foldMap(mdict_0)($1.foldMap(mdict_0)(f))(_arg0) };
      return { foldrWithIndex: (f) => (i) => (_arg0) => dict_0.foldrWithIndex((a) => {
        const $2 = dict_1.foldrWithIndex((b) => f({ _1: a, _2: b }));
        return (b) => (a$1) => $2(a$1)(b);
      })(i)(_arg0), foldlWithIndex: (f) => (i) => (_arg0) => dict_0.foldlWithIndex((x) => dict_1.foldlWithIndex((b) => f({ _1: x, _2: b })))(i)(_arg0), foldMapWithIndex: (mdict_0) => (f) => (_arg0) => dict_0.foldMapWithIndex(mdict_0)((() => {
        const $2 = dict_1.foldMapWithIndex(mdict_0);
        return (x) => $2((b) => f({ _1: x, _2: b }));
      })())(_arg0), Foldable0: ($__unused) => $cse_16 };
    };
  };
  const foldableWithIndexApp = (dict_0) => {
    const $0 = dict_0.Foldable0();
    const $cse_18 = { foldr: (f) => (i) => (_arg0) => $0.foldr(f)(i)(_arg0), foldl: (f) => (i) => (_arg0) => $0.foldl(f)(i)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => $0.foldMap(mdict_0)(f)(_arg0) };
    return { foldrWithIndex: (f) => (z) => (_arg0) => dict_0.foldrWithIndex(f)(z)(_arg0), foldlWithIndex: (f) => (z) => (_arg0) => dict_0.foldlWithIndex(f)(z)(_arg0), foldMapWithIndex: (mdict_0) => (f) => (_arg0) => dict_0.foldMapWithIndex(mdict_0)(f)(_arg0), Foldable0: ($__unused) => $cse_18 };
  };
  const foldrWithIndexDefault$u = (dict_0, c, u, xs) => dict_0.foldMapWithIndex({ mempty: (x) => x, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg3) => (x) => _arg0(_arg3(x)) }) })((i) => c(i))(xs)(u);
  const foldrWithIndexDefault = ($a0) => ($a1) => ($a2) => ($a3) => foldrWithIndexDefault$u($a0, $a1, $a2, $a3);
  const foldlWithIndexDefault$u = (dict_0, c, u, xs) => dict_0.foldMapWithIndex({ mempty: (x) => x, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg2) => (x) => _arg2(_arg0(x)) }) })((i) => {
    const $0 = c(i);
    return (x) => (a) => $0(a)(x);
  })(xs)(u);
  const foldlWithIndexDefault = ($a0) => ($a1) => ($a2) => ($a3) => foldlWithIndexDefault$u($a0, $a1, $a2, $a3);
  const foldMapWithIndexDefaultL$u = (dict_0, dict_1) => {
    const $cse_21 = dict_1.Semigroup0();
    const $cse_22 = dict_1.mempty;
    return (f) => dict_0.foldlWithIndex((i) => (acc) => (x) => $cse_21.append(acc)(f(i)(x)))($cse_22);
  };
  const foldMapWithIndexDefaultL = ($a0) => ($a1) => foldMapWithIndexDefaultL$u($a0, $a1);
  const foldWithIndexM$u = (dict_0, dict_1) => {
    const $cse_23 = dict_1.Bind1();
    const $cse_24 = dict_1.Applicative0();
    return (f) => (a0) => dict_0.foldlWithIndex((i) => (ma) => (b) => $cse_23.bind(ma)((() => {
      const $0 = f(i);
      return (a) => $0(a)(b);
    })()))($cse_24.pure(a0));
  };
  const foldWithIndexM = ($a0) => ($a1) => foldWithIndexM$u($a0, $a1);
  const traverseWithIndex_ = (dict_0) => {
    const $cse_25 = dict_0.Apply0();
    return (dict_1) => (f) => dict_1.foldrWithIndex((i) => {
      const $cse_1 = $cse_25.Functor0();
      const $0 = f(i);
      return (x) => {
        const $1 = $0(x);
        return (b) => $cse_25.apply($cse_1.map((_unused0) => (x$1) => x$1)($1))(b);
      };
    })(dict_0.pure());
  };
  const forWithIndex_$u = (dict_0, dict_1) => {
    const $cse_25 = dict_0.Apply0();
    return (b) => (a) => dict_1.foldrWithIndex((i) => {
      const $cse_1 = $cse_25.Functor0();
      const $0 = a(i);
      return (x) => {
        const $1 = $0(x);
        return (b$1) => $cse_25.apply($cse_1.map((_unused0) => (x$1) => x$1)($1))(b$1);
      };
    })(dict_0.pure())(b);
  };
  const forWithIndex_ = ($a0) => ($a1) => forWithIndex_$u($a0, $a1);
  const surroundMapWithIndex$u = (dict_0, dict_1, d, t, f) => dict_0.foldMapWithIndex({ mempty: (x) => x, Semigroup0: ($__unused) => ({ append: (_arg0) => (_arg3) => (x) => _arg0(_arg3(x)) }) })((i) => (a) => (m) => dict_1.append(d)(dict_1.append(t(i)(a))(m)))(f)(d);
  const surroundMapWithIndex = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => surroundMapWithIndex$u($a0, $a1, $a2, $a3, $a4);
  const allWithIndex$u = (dict_0, dict_1) => {
    const $cse_1 = { append: (_arg0) => (_arg2) => dict_1.conj(_arg0)(_arg2) };
    return (t) => dict_0.foldMapWithIndex({ mempty: dict_1.tt, Semigroup0: ($__unused) => $cse_1 })((i) => t(i));
  };
  const allWithIndex = ($a0) => ($a1) => allWithIndex$u($a0, $a1);
  const anyWithIndex$u = (dict_0, dict_1) => {
    const $cse_1 = { append: (_arg0) => (_arg2) => dict_1.disj(_arg0)(_arg2) };
    return (t) => dict_0.foldMapWithIndex({ mempty: dict_1.ff, Semigroup0: ($__unused) => $cse_1 })((i) => t(i));
  };
  const anyWithIndex = ($a0) => ($a1) => anyWithIndex$u($a0, $a1);
  const findWithIndex$u = (dict_0, p) => dict_0.foldlWithIndex(($clause0) => ($clause1) => ($clause2) => {
    if ($clause1 === $m$Data_Maybe.Nothing && p($clause0)($clause2)) {
      return { _1: { index: $clause0, value: $clause2 } };
    }
    return $clause1;
  })($m$Data_Maybe.Nothing);
  const findWithIndex = ($a0) => ($a1) => findWithIndex$u($a0, $a1);
  const findMapWithIndex$u = (dict_0, f) => dict_0.foldlWithIndex(($clause0) => ($clause1) => ($clause2) => {
    if ($clause1 === $m$Data_Maybe.Nothing) {
      return f($clause0)($clause2);
    }
    return $clause1;
  })($m$Data_Maybe.Nothing);
  const findMapWithIndex = ($a0) => ($a1) => findMapWithIndex$u($a0, $a1);
  const foldrDefault$u = (dict_0, f) => dict_0.foldrWithIndex((_unused0) => f);
  const foldrDefault = ($a0) => ($a1) => foldrDefault$u($a0, $a1);
  const foldlDefault$u = (dict_0, f) => dict_0.foldlWithIndex((_unused0) => f);
  const foldlDefault = ($a0) => ($a1) => foldlDefault$u($a0, $a1);
  const foldMapDefault$u = (dict_0, dict_1, f) => dict_0.foldMapWithIndex(dict_1)((_unused0) => f);
  const foldMapDefault = ($a0) => ($a1) => ($a2) => foldMapDefault$u($a0, $a1, $a2);
  return { foldrWithIndex: foldrWithIndex, foldlWithIndex: foldlWithIndex, foldMapWithIndex: foldMapWithIndex, foldMapWithIndexDefaultR: foldMapWithIndexDefaultR, foldableWithIndexArray: foldableWithIndexArray, foldableWithIndexMaybe: foldableWithIndexMaybe, foldableWithIndexFirst: foldableWithIndexFirst, foldableWithIndexLast: foldableWithIndexLast, foldableWithIndexAdditive: foldableWithIndexAdditive, foldableWithIndexDual: foldableWithIndexDual, foldableWithIndexDisj: foldableWithIndexDisj, foldableWithIndexConj: foldableWithIndexConj, foldableWithIndexMultiplicative: foldableWithIndexMultiplicative, foldableWithIndexEither: foldableWithIndexEither, foldableWithIndexTuple: foldableWithIndexTuple, foldableWithIndexIdentity: foldableWithIndexIdentity, foldableWithIndexConst: foldableWithIndexConst, foldableWithIndexProduct: foldableWithIndexProduct, foldableWithIndexCoproduct: foldableWithIndexCoproduct, foldableWithIndexCompose: foldableWithIndexCompose, foldableWithIndexApp: foldableWithIndexApp, foldrWithIndexDefault: foldrWithIndexDefault, foldlWithIndexDefault: foldlWithIndexDefault, foldMapWithIndexDefaultL: foldMapWithIndexDefaultL, foldWithIndexM: foldWithIndexM, traverseWithIndex_: traverseWithIndex_, forWithIndex_: forWithIndex_, surroundMapWithIndex: surroundMapWithIndex, allWithIndex: allWithIndex, anyWithIndex: anyWithIndex, findWithIndex: findWithIndex, findMapWithIndex: findMapWithIndex, foldrDefault: foldrDefault, foldlDefault: foldlDefault, foldMapDefault: foldMapDefault, foldMapWithIndexDefaultR$u: foldMapWithIndexDefaultR$u, foldrWithIndexDefault$u: foldrWithIndexDefault$u, foldlWithIndexDefault$u: foldlWithIndexDefault$u, foldMapWithIndexDefaultL$u: foldMapWithIndexDefaultL$u, foldWithIndexM$u: foldWithIndexM$u, forWithIndex_$u: forWithIndex_$u, surroundMapWithIndex$u: surroundMapWithIndex$u, allWithIndex$u: allWithIndex$u, anyWithIndex$u: anyWithIndex$u, findWithIndex$u: findWithIndex$u, findMapWithIndex$u: findMapWithIndex$u, foldrDefault$u: foldrDefault$u, foldlDefault$u: foldlDefault$u, foldMapDefault$u: foldMapDefault$u };
})();

const $m$Data_Ord_Max = (() => {
  const Max = (x) => x;
  const eqMax = (dict_0) => dict_0;
  const ordMax = (dict_0) => {
    const $cse_1 = dict_0.Eq0();
    return { compare: (_arg0) => (_arg2) => dict_0.compare(_arg0)(_arg2), Eq0: ($__unused) => $cse_1 };
  };
  const semigroupMax = (dict_0) => ({ append: (_arg0) => (_arg2) => {
    const $0 = dict_0.compare(_arg0)(_arg2);
    if ($0 === 0 /* LT */) {
      return _arg2;
    }
    if ($0 === 2 /* EQ */) {
      return _arg0;
    }
    if ($0 === 1 /* GT */) {
      return _arg0;
    }
    $runtime.fail();
  } });
  const monoidMax = (dict_0) => {
    const $0 = dict_0.Ord0();
    const $cse_4 = { append: (_arg0) => (_arg2) => {
      const $1 = $0.compare(_arg0)(_arg2);
      if ($1 === 0 /* LT */) {
        return _arg2;
      }
      if ($1 === 2 /* EQ */) {
        return _arg0;
      }
      if ($1 === 1 /* GT */) {
        return _arg0;
      }
      $runtime.fail();
    } };
    return { mempty: dict_0.bottom, Semigroup0: ($__unused) => $cse_4 };
  };
  const showMax = (dict_0) => ({ show: (_arg0) => "(Max " + dict_0.show(_arg0) + ")" });
  const newtypeMax = { Coercible0: ($__unused) => undefined };
  return { Max: Max, eqMax: eqMax, ordMax: ordMax, semigroupMax: semigroupMax, monoidMax: monoidMax, showMax: showMax, newtypeMax: newtypeMax };
})();

const $m$Data_Ord_Min = (() => {
  const Min = (x) => x;
  const eqMin = (dict_0) => dict_0;
  const ordMin = (dict_0) => {
    const $cse_1 = dict_0.Eq0();
    return { compare: (_arg0) => (_arg2) => dict_0.compare(_arg0)(_arg2), Eq0: ($__unused) => $cse_1 };
  };
  const semigroupMin = (dict_0) => ({ append: (_arg0) => (_arg2) => {
    const $0 = dict_0.compare(_arg0)(_arg2);
    if ($0 === 0 /* LT */) {
      return _arg0;
    }
    if ($0 === 2 /* EQ */) {
      return _arg0;
    }
    if ($0 === 1 /* GT */) {
      return _arg2;
    }
    $runtime.fail();
  } });
  const monoidMin = (dict_0) => {
    const $0 = dict_0.Ord0();
    const $cse_4 = { append: (_arg0) => (_arg2) => {
      const $1 = $0.compare(_arg0)(_arg2);
      if ($1 === 0 /* LT */) {
        return _arg0;
      }
      if ($1 === 2 /* EQ */) {
        return _arg0;
      }
      if ($1 === 1 /* GT */) {
        return _arg2;
      }
      $runtime.fail();
    } };
    return { mempty: dict_0.top, Semigroup0: ($__unused) => $cse_4 };
  };
  const showMin = (dict_0) => ({ show: (_arg0) => "(Min " + dict_0.show(_arg0) + ")" });
  const newtypeMin = { Coercible0: ($__unused) => undefined };
  return { Min: Min, eqMin: eqMin, ordMin: ordMin, semigroupMin: semigroupMin, monoidMin: monoidMin, showMin: showMin, newtypeMin: newtypeMin };
})();

const $m$Data_Semigroup_Foldable = (() => {
  const foldr1 = (dict) => dict.foldr1;
  const foldl1 = (dict) => dict.foldl1;
  const foldMap1 = (dict) => dict.foldMap1;
  const FoldRight1 = (value0) => (value1) => ({ _1: value0, _2: value1 });
  const foldableDual = { foldr1: (_unused0) => (_arg1) => _arg1, foldl1: (_unused0) => (_arg1) => _arg1, foldMap1: (mdict_0) => (f) => (_arg0) => f(_arg0), Foldable0: ($__unused) => $m$Data_Foldable.foldableDual };
  const foldableMultiplicative = { foldr1: (_unused0) => (_arg1) => _arg1, foldl1: (_unused0) => (_arg1) => _arg1, foldMap1: (mdict_0) => (f) => (_arg0) => f(_arg0), Foldable0: ($__unused) => $m$Data_Foldable.foldableMultiplicative };
  const foldableTuple = { foldr1: (_unused0) => (_arg1) => _arg1._2, foldl1: (_unused0) => (_arg1) => _arg1._2, foldMap1: (mdict_0) => (f) => (_arg0) => f(_arg0._2), Foldable0: ($__unused) => $m$Data_Foldable.foldableTuple };
  const foldableIdentity = { foldr1: (_unused0) => (_arg1) => _arg1, foldl1: (_unused0) => (_arg1) => _arg1, foldMap1: (mdict_0) => (f) => (_arg0) => f(_arg0), Foldable0: ($__unused) => $m$Data_Foldable.foldableIdentity };
  const semigroupAct = (dict_0) => ({ append: (_arg0) => (_arg3) => dict_0.apply(dict_0.Functor0().map((_unused0) => (x) => x)(_arg0))(_arg3) });
  const semigroupJoinWith = (dict_0) => ({ append: (_arg0) => (_arg2) => (j) => dict_0.append(_arg0(j))(dict_0.append(j)(_arg2(j))) });
  const foldRight1Semigroup = { append: (_arg0) => (_arg2) => {
    const $0 = _arg0._2;
    return { _1: (a) => (f) => _arg0._1(f($0)(_arg2._1(a)(f)))(f), _2: _arg2._2 };
  } };
  const $cse_0 = { append: (_arg0) => (_arg2) => {
    const $0 = _arg2._2;
    return { _1: (a) => (f) => _arg2._1(f($0)(_arg0._1(a)(f)))(f), _2: _arg0._2 };
  } };
  const mkFoldRight1 = /*#__PURE__*/ FoldRight1($m$Data_$$Function.$$const);
  const foldr1Default = (dict_0) => {
    const $0 = dict_0.foldMap1(foldRight1Semigroup)(mkFoldRight1);
    return (b) => (a) => {
      const $1 = $0(a);
      return $1._1($1._2)(b);
    };
  };
  const foldl1Default = (dict_0) => {
    const $0 = dict_0.foldMap1($cse_0)(mkFoldRight1);
    return (x) => (a) => {
      const $1 = $0(a);
      return $1._1($1._2)((b) => (a$1) => x(a$1)(b));
    };
  };
  const foldMap1DefaultR$u = (dict_0, dict_1, dict_2, f) => {
    const $0 = dict_1.map(f);
    const $1 = dict_0.foldr1(dict_2.append);
    return (x) => $1($0(x));
  };
  const foldMap1DefaultR = ($a0) => ($a1) => ($a2) => ($a3) => foldMap1DefaultR$u($a0, $a1, $a2, $a3);
  const foldMap1DefaultL$u = (dict_0, dict_1, dict_2, f) => {
    const $0 = dict_1.map(f);
    const $1 = dict_0.foldl1(dict_2.append);
    return (x) => $1($0(x));
  };
  const foldMap1DefaultL = ($a0) => ($a1) => ($a2) => ($a3) => foldMap1DefaultL$u($a0, $a1, $a2, $a3);
  const fold1$u = (dict_0, dict_1) => dict_0.foldMap1(dict_1)((x) => x);
  const fold1 = ($a0) => ($a1) => fold1$u($a0, $a1);
  const traverse1_$u = (dict_0, dict_1) => {
    const $cse_1 = dict_1.Functor0();
    const $cse_2 = { append: (_arg0) => (_arg3) => dict_1.apply(dict_1.Functor0().map((_unused0) => (x) => x)(_arg0))(_arg3) };
    return (f) => (t) => $cse_1.map((_unused0) => undefined)(dict_0.foldMap1($cse_2)((x) => f(x))(t));
  };
  const traverse1_ = ($a0) => ($a1) => traverse1_$u($a0, $a1);
  const for1_$u = (dict_0, dict_1) => {
    const $cse_1 = dict_1.Functor0();
    const $cse_2 = { append: (_arg0) => (_arg3) => dict_1.apply(dict_1.Functor0().map((_unused0) => (x) => x)(_arg0))(_arg3) };
    return (b) => (a) => $cse_1.map((_unused0) => undefined)(dict_0.foldMap1($cse_2)((x) => a(x))(b));
  };
  const for1_ = ($a0) => ($a1) => for1_$u($a0, $a1);
  const sequence1_$u = (dict_0, dict_1) => {
    const $cse_1 = dict_1.Functor0();
    const $cse_2 = { append: (_arg0) => (_arg3) => dict_1.apply(dict_1.Functor0().map((_unused0) => (x) => x)(_arg0))(_arg3) };
    return (t) => $cse_1.map((_unused0) => undefined)(dict_0.foldMap1($cse_2)((x) => x)(t));
  };
  const sequence1_ = ($a0) => ($a1) => sequence1_$u($a0, $a1);
  const maximum = (dict_0) => {
    const $cse_3 = { append: (_arg0) => (_arg2) => {
      const $0 = dict_0.compare(_arg0)(_arg2);
      if ($0 === 0 /* LT */) {
        return _arg2;
      }
      if ($0 === 2 /* EQ */) {
        return _arg0;
      }
      if ($0 === 1 /* GT */) {
        return _arg0;
      }
      $runtime.fail();
    } };
    return (dict_1) => dict_1.foldMap1($cse_3)($m$Unsafe_Coerce.unsafeCoerce);
  };
  const maximumBy$u = (dict_0, cmp) => dict_0.foldl1((x) => (y) => {
    if (cmp(x)(y) === 1 /* GT */) {
      return x;
    }
    return y;
  });
  const maximumBy = ($a0) => ($a1) => maximumBy$u($a0, $a1);
  const minimum = (dict_0) => {
    const $cse_4 = { append: (_arg0) => (_arg2) => {
      const $0 = dict_0.compare(_arg0)(_arg2);
      if ($0 === 0 /* LT */) {
        return _arg0;
      }
      if ($0 === 2 /* EQ */) {
        return _arg0;
      }
      if ($0 === 1 /* GT */) {
        return _arg2;
      }
      $runtime.fail();
    } };
    return (dict_1) => dict_1.foldMap1($cse_4)($m$Unsafe_Coerce.unsafeCoerce);
  };
  const minimumBy$u = (dict_0, cmp) => dict_0.foldl1((x) => (y) => {
    if (cmp(x)(y) === 0 /* LT */) {
      return x;
    }
    return y;
  });
  const minimumBy = ($a0) => ($a1) => minimumBy$u($a0, $a1);
  const intercalateMap$u = (dict_0, dict_1) => {
    const $cse_5 = { append: (_arg0) => (_arg2) => (j) => dict_1.append(_arg0(j))(dict_1.append(j)(_arg2(j))) };
    return (j) => (f) => (foldable) => dict_0.foldMap1($cse_5)((x) => {
      const $0 = f(x);
      return (_unused0) => $0;
    })(foldable)(j);
  };
  const intercalateMap = ($a0) => ($a1) => intercalateMap$u($a0, $a1);
  const intercalate$u = (dict_0, dict_1) => {
    const $cse_5 = { append: (_arg0) => (_arg2) => (j) => dict_1.append(_arg0(j))(dict_1.append(j)(_arg2(j))) };
    return (a) => (foldable) => dict_0.foldMap1($cse_5)((x) => (_unused0) => x)(foldable)(a);
  };
  const intercalate = ($a0) => ($a1) => intercalate$u($a0, $a1);
  return { foldr1: foldr1, foldl1: foldl1, foldMap1: foldMap1, FoldRight1: FoldRight1, foldableDual: foldableDual, foldableMultiplicative: foldableMultiplicative, foldableTuple: foldableTuple, foldableIdentity: foldableIdentity, semigroupAct: semigroupAct, semigroupJoinWith: semigroupJoinWith, foldRight1Semigroup: foldRight1Semigroup, $cse_0: $cse_0, mkFoldRight1: mkFoldRight1, foldr1Default: foldr1Default, foldl1Default: foldl1Default, foldMap1DefaultR: foldMap1DefaultR, foldMap1DefaultL: foldMap1DefaultL, fold1: fold1, traverse1_: traverse1_, for1_: for1_, sequence1_: sequence1_, maximum: maximum, maximumBy: maximumBy, minimum: minimum, minimumBy: minimumBy, intercalateMap: intercalateMap, intercalate: intercalate, foldMap1DefaultR$u: foldMap1DefaultR$u, foldMap1DefaultL$u: foldMap1DefaultL$u, fold1$u: fold1$u, traverse1_$u: traverse1_$u, for1_$u: for1_$u, sequence1_$u: sequence1_$u, maximumBy$u: maximumBy$u, minimumBy$u: minimumBy$u, intercalateMap$u: intercalateMap$u, intercalate$u: intercalate$u };
})();

const $m$Data_Traversable_Accum = (() => {
  return {  };
})();

const $m$Data_Traversable_Accum_Internal = (() => {
  const StateL = (x) => x;
  const StateR = (x) => x;
  const stateL = (_arg0) => _arg0;
  const functorStateL = { map: (f) => (k) => (s) => {
    const $0 = k(s);
    return { accum: $0.accum, value: f($0.value) };
  } };
  const applyStateL = { apply: (f) => (x) => (s) => {
    const $0 = f(s);
    const $1 = x($0.accum);
    return { accum: $1.accum, value: $0.value($1.value) };
  }, Functor0: ($__unused) => functorStateL };
  const applicativeStateL = { pure: (a) => (s) => ({ accum: s, value: a }), Apply0: ($__unused) => applyStateL };
  const stateR = (_arg0) => _arg0;
  const functorStateR = { map: (f) => (k) => (s) => {
    const $0 = k(s);
    return { accum: $0.accum, value: f($0.value) };
  } };
  const applyStateR = { apply: (f) => (x) => (s) => {
    const $0 = x(s);
    const $1 = f($0.accum);
    return { accum: $1.accum, value: $1.value($0.value) };
  }, Functor0: ($__unused) => functorStateR };
  const applicativeStateR = { pure: (a) => (s) => ({ accum: s, value: a }), Apply0: ($__unused) => applyStateR };
  return { StateL: StateL, StateR: StateR, stateL: stateL, functorStateL: functorStateL, applyStateL: applyStateL, applicativeStateL: applicativeStateL, stateR: stateR, functorStateR: functorStateR, applyStateR: applyStateR, applicativeStateR: applicativeStateR };
})();

const $m$Data_Traversable = (() => {
  const $foreign = (() => {
    // jshint maxparams: 3

    const traverseArrayImpl = (function () {
      function array1(a) {
        return [a];
      }

      function array2(a) {
        return function (b) {
          return [a, b];
        };
      }

      function array3(a) {
        return function (b) {
          return function (c) {
            return [a, b, c];
          };
        };
      }

      function concat2(xs) {
        return function (ys) {
          return xs.concat(ys);
        };
      }

      return function (apply) {
        return function (map) {
          return function (pure) {
            return function (f) {
              return function (array) {
                function go(bot, top) {
                  switch (top - bot) {
                  case 0: return pure([]);
                  case 1: return map(array1)(f(array[bot]));
                  case 2: return apply(map(array2)(f(array[bot])))(f(array[bot + 1]));
                  case 3: return apply(apply(map(array3)(f(array[bot])))(f(array[bot + 1])))(f(array[bot + 2]));
                  default:
                    // This slightly tricky pivot selection aims to produce two
                    // even-length partitions where possible.
                    var pivot = bot + Math.floor((top - bot) / 4) * 2;
                    return apply(map(concat2)(go(bot, pivot)))(go(pivot, top));
                  }
                }
                return go(0, array.length);
              };
            };
          };
        };
      };
    })();

    return { traverseArrayImpl: traverseArrayImpl };
  })();
  const traverse = (dict) => dict.traverse;
  const sequence = (dict) => dict.sequence;
  const sequenceDefault$u = (dict_0, dict_1) => dict_0.traverse(dict_1)((x) => x);
  const sequenceDefault = ($a0) => ($a1) => sequenceDefault$u($a0, $a1);
  const traversableArray = { traverse: (mdict_0) => {
    const $cse_0 = mdict_0.Apply0();
    return $foreign.traverseArrayImpl($cse_0.apply)($cse_0.Functor0().map)(mdict_0.pure);
  }, sequence: (mdict_0) => traversableArray.traverse(mdict_0)((x) => x), Functor0: ($__unused) => $m$Data_Functor.functorArray, Foldable1: ($__unused) => $m$Data_Foldable.foldableArray };
  const traversableMaybe = { traverse: (mdict_0) => {
    const $cse_3 = mdict_0.Apply0().Functor0();
    return ($clause0) => ($clause1) => {
      if ($clause1 === $m$Data_Maybe.Nothing) {
        return mdict_0.pure($m$Data_Maybe.Nothing);
      }
      return $cse_3.map($m$Data_Maybe.Just)($clause0($clause1._1));
    };
  }, sequence: (mdict_0) => {
    const $cse_5 = mdict_0.Apply0().Functor0();
    return ($clause0) => {
      if ($clause0 === $m$Data_Maybe.Nothing) {
        return mdict_0.pure($m$Data_Maybe.Nothing);
      }
      return $cse_5.map($m$Data_Maybe.Just)($clause0._1);
    };
  }, Functor0: ($__unused) => $m$Data_Maybe.functorMaybe, Foldable1: ($__unused) => $m$Data_Foldable.foldableMaybe };
  const traversableFirst = { traverse: (mdict_0) => {
    const $cse_7 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_7.map((x) => x)((() => {
      const $cse_3 = mdict_0.Apply0().Functor0();
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return mdict_0.pure($m$Data_Maybe.Nothing);
      }
      return $cse_3.map($m$Data_Maybe.Just)(f(_arg0._1));
    })());
  }, sequence: (mdict_0) => {
    const $cse_9 = mdict_0.Apply0().Functor0();
    return (_arg0) => $cse_9.map((x) => x)((() => {
      const $cse_5 = mdict_0.Apply0().Functor0();
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return mdict_0.pure($m$Data_Maybe.Nothing);
      }
      return $cse_5.map($m$Data_Maybe.Just)(_arg0._1);
    })());
  }, Functor0: ($__unused) => $m$Data_Maybe.functorMaybe, Foldable1: ($__unused) => $m$Data_Foldable.foldableFirst };
  const traversableLast = { traverse: (mdict_0) => {
    const $cse_11 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_11.map((x) => x)((() => {
      const $cse_3 = mdict_0.Apply0().Functor0();
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return mdict_0.pure($m$Data_Maybe.Nothing);
      }
      return $cse_3.map($m$Data_Maybe.Just)(f(_arg0._1));
    })());
  }, sequence: (mdict_0) => {
    const $cse_13 = mdict_0.Apply0().Functor0();
    return (_arg0) => $cse_13.map((x) => x)((() => {
      const $cse_5 = mdict_0.Apply0().Functor0();
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return mdict_0.pure($m$Data_Maybe.Nothing);
      }
      return $cse_5.map($m$Data_Maybe.Just)(_arg0._1);
    })());
  }, Functor0: ($__unused) => $m$Data_Maybe.functorMaybe, Foldable1: ($__unused) => $m$Data_Foldable.foldableLast };
  const traversableAdditive = { traverse: (mdict_0) => {
    const $cse_15 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_15.map((x) => x)(f(_arg0));
  }, sequence: (mdict_0) => {
    const $cse_17 = mdict_0.Apply0().Functor0();
    return (_arg0) => $cse_17.map((x) => x)(_arg0);
  }, Functor0: ($__unused) => $m$Data_Monoid_Additive.functorAdditive, Foldable1: ($__unused) => $m$Data_Foldable.foldableAdditive };
  const traversableDual = { traverse: (mdict_0) => {
    const $cse_19 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_19.map((x) => x)(f(_arg0));
  }, sequence: (mdict_0) => {
    const $cse_21 = mdict_0.Apply0().Functor0();
    return (_arg0) => $cse_21.map((x) => x)(_arg0);
  }, Functor0: ($__unused) => $m$Data_Monoid_Dual.functorDual, Foldable1: ($__unused) => $m$Data_Foldable.foldableDual };
  const traversableConj = { traverse: (mdict_0) => {
    const $cse_23 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_23.map((x) => x)(f(_arg0));
  }, sequence: (mdict_0) => {
    const $cse_25 = mdict_0.Apply0().Functor0();
    return (_arg0) => $cse_25.map((x) => x)(_arg0);
  }, Functor0: ($__unused) => $m$Data_Monoid_Conj.functorConj, Foldable1: ($__unused) => $m$Data_Foldable.foldableConj };
  const traversableDisj = { traverse: (mdict_0) => {
    const $cse_27 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_27.map((x) => x)(f(_arg0));
  }, sequence: (mdict_0) => {
    const $cse_29 = mdict_0.Apply0().Functor0();
    return (_arg0) => $cse_29.map((x) => x)(_arg0);
  }, Functor0: ($__unused) => $m$Data_Monoid_Disj.functorDisj, Foldable1: ($__unused) => $m$Data_Foldable.foldableDisj };
  const traversableMultiplicative = { traverse: (mdict_0) => {
    const $cse_31 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_31.map((x) => x)(f(_arg0));
  }, sequence: (mdict_0) => {
    const $cse_33 = mdict_0.Apply0().Functor0();
    return (_arg0) => $cse_33.map((x) => x)(_arg0);
  }, Functor0: ($__unused) => $m$Data_Monoid_Multiplicative.functorMultiplicative, Foldable1: ($__unused) => $m$Data_Foldable.foldableMultiplicative };
  const traversableEither = { traverse: (mdict_0) => {
    const $cse_35 = mdict_0.Apply0().Functor0();
    return ($clause0) => ($clause1) => {
      if ($clause1.tag === 0 /* Left */) {
        return mdict_0.pure($clause1);
      }
      if ($clause1.tag === 1 /* Right */) {
        return $cse_35.map($m$Data_Either.Right)($clause0($clause1._1));
      }
      $runtime.fail();
    };
  }, sequence: (mdict_0) => {
    const $cse_37 = mdict_0.Apply0().Functor0();
    return ($clause0) => {
      if ($clause0.tag === 0 /* Left */) {
        return mdict_0.pure($clause0);
      }
      if ($clause0.tag === 1 /* Right */) {
        return $cse_37.map($m$Data_Either.Right)($clause0._1);
      }
      $runtime.fail();
    };
  }, Functor0: ($__unused) => $m$Data_Either.functorEither, Foldable1: ($__unused) => $m$Data_Foldable.foldableEither };
  const traversableTuple = { traverse: (mdict_0) => {
    const $cse_39 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_39.map($m$Data_Tuple.Tuple(_arg0._1))(f(_arg0._2));
  }, sequence: (mdict_0) => {
    const $cse_41 = mdict_0.Apply0().Functor0();
    return (_arg0) => $cse_41.map($m$Data_Tuple.Tuple(_arg0._1))(_arg0._2);
  }, Functor0: ($__unused) => $m$Data_Tuple.functorTuple, Foldable1: ($__unused) => $m$Data_Foldable.foldableTuple };
  const traversableIdentity = { traverse: (mdict_0) => {
    const $cse_43 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_43.map((x) => x)(f(_arg0));
  }, sequence: (mdict_0) => {
    const $cse_45 = mdict_0.Apply0().Functor0();
    return (_arg0) => $cse_45.map((x) => x)(_arg0);
  }, Functor0: ($__unused) => $m$Data_Identity.functorIdentity, Foldable1: ($__unused) => $m$Data_Foldable.foldableIdentity };
  const traversableConst = { traverse: (mdict_0) => (_unused0) => (_arg1) => mdict_0.pure(_arg1), sequence: (mdict_0) => (_arg0) => mdict_0.pure(_arg0), Functor0: ($__unused) => $m$Data_Const.functorConst, Foldable1: ($__unused) => $m$Data_Foldable.foldableConst };
  const traversableProduct = (dict_0) => {
    const $0 = dict_0.Functor0();
    const $cse_53 = $m$Data_Foldable.foldableProduct(dict_0.Foldable1());
    return (dict_1) => {
      const $1 = dict_1.Functor0();
      const $cse_51 = { map: (f) => (_arg0) => ({ _1: $0.map(f)(_arg0._1), _2: $1.map(f)(_arg0._2) }) };
      const $cse_55 = $cse_53(dict_1.Foldable1());
      return { traverse: (mdict_0) => {
        const $cse_46 = mdict_0.Apply0();
        return (f) => (_arg0) => $cse_46.apply($cse_46.Functor0().map((fa) => (ga) => ({ _1: fa, _2: ga }))(dict_0.traverse(mdict_0)(f)(_arg0._1)))(dict_1.traverse(mdict_0)(f)(_arg0._2));
      }, sequence: (mdict_0) => {
        const $cse_47 = mdict_0.Apply0();
        return (_arg0) => $cse_47.apply($cse_47.Functor0().map((fa) => (ga) => ({ _1: fa, _2: ga }))(dict_0.sequence(mdict_0)(_arg0._1)))(dict_1.sequence(mdict_0)(_arg0._2));
      }, Functor0: ($__unused) => $cse_51, Foldable1: ($__unused) => $cse_55 };
    };
  };
  const traversableCoproduct = (dict_0) => {
    const $0 = dict_0.Functor0();
    const $cse_65 = $m$Data_Foldable.foldableCoproduct(dict_0.Foldable1());
    return (dict_1) => {
      const $1 = dict_1.Functor0();
      const $cse_63 = { map: (f) => (_arg0) => {
        const $2 = $0.map(f);
        const $3 = $1.map(f);
        if (_arg0.tag === 0 /* Left */) {
          return { tag: 0 /* Left */, _1: $2(_arg0._1) };
        }
        if (_arg0.tag === 1 /* Right */) {
          return { tag: 1 /* Right */, _1: $3(_arg0._1) };
        }
        $runtime.fail();
      } };
      const $cse_67 = $cse_65(dict_1.Foldable1());
      return { traverse: (mdict_0) => {
        const $cse_57 = mdict_0.Apply0().Functor0();
        return (f) => {
          const $2 = $cse_57.map((x) => ({ tag: 0 /* Left */, _1: x }));
          const $3 = dict_0.traverse(mdict_0)(f);
          const $4 = $cse_57.map((x) => ({ tag: 1 /* Right */, _1: x }));
          const $5 = dict_1.traverse(mdict_0)(f);
          return ($clause2) => {
            if ($clause2.tag === 0 /* Left */) {
              return $2($3($clause2._1));
            }
            if ($clause2.tag === 1 /* Right */) {
              return $4($5($clause2._1));
            }
            $runtime.fail();
          };
        };
      }, sequence: (mdict_0) => {
        const $cse_59 = mdict_0.Apply0().Functor0();
        const $2 = $cse_59.map((x) => ({ tag: 0 /* Left */, _1: x }));
        const $3 = dict_0.sequence(mdict_0);
        const $4 = $cse_59.map((x) => ({ tag: 1 /* Right */, _1: x }));
        const $5 = dict_1.sequence(mdict_0);
        return ($clause2) => {
          if ($clause2.tag === 0 /* Left */) {
            return $2($3($clause2._1));
          }
          if ($clause2.tag === 1 /* Right */) {
            return $4($5($clause2._1));
          }
          $runtime.fail();
        };
      }, Functor0: ($__unused) => $cse_63, Foldable1: ($__unused) => $cse_67 };
    };
  };
  const traversableCompose = (dict_0) => {
    const $0 = dict_0.Functor0();
    const $1 = dict_0.Foldable1();
    return (dict_1) => {
      const $2 = dict_1.Functor0();
      const $cse_73 = { map: (f) => (_arg0) => $0.map($2.map(f))(_arg0) };
      const $3 = dict_1.Foldable1();
      const $cse_77 = { foldr: (f) => (i) => (_arg0) => $1.foldr((() => {
        const $4 = $3.foldr(f);
        return (b) => (a) => $4(a)(b);
      })())(i)(_arg0), foldl: (f) => (i) => (_arg0) => $1.foldl($3.foldl(f))(i)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => $1.foldMap(mdict_0)($3.foldMap(mdict_0)(f))(_arg0) };
      return { traverse: (mdict_0) => {
        const $cse_69 = mdict_0.Apply0().Functor0();
        return (f) => (_arg0) => $cse_69.map((x) => x)(dict_0.traverse(mdict_0)(dict_1.traverse(mdict_0)(f))(_arg0));
      }, sequence: (mdict_0) => traversableCompose(dict_0)(dict_1).traverse(mdict_0)((x) => x), Functor0: ($__unused) => $cse_73, Foldable1: ($__unused) => $cse_77 };
    };
  };
  const traversableApp = (dict_0) => {
    const $cse_83 = dict_0.Functor0();
    const $0 = dict_0.Foldable1();
    const $cse_85 = { foldr: (f) => (i) => (_arg0) => $0.foldr(f)(i)(_arg0), foldl: (f) => (i) => (_arg0) => $0.foldl(f)(i)(_arg0), foldMap: (mdict_0) => (f) => (_arg0) => $0.foldMap(mdict_0)(f)(_arg0) };
    return { traverse: (mdict_0) => {
      const $cse_79 = mdict_0.Apply0().Functor0();
      return (f) => (_arg0) => $cse_79.map((x) => x)(dict_0.traverse(mdict_0)(f)(_arg0));
    }, sequence: (mdict_0) => {
      const $cse_81 = mdict_0.Apply0().Functor0();
      return (_arg0) => $cse_81.map((x) => x)(dict_0.sequence(mdict_0)(_arg0));
    }, Functor0: ($__unused) => $cse_83, Foldable1: ($__unused) => $cse_85 };
  };
  const traverseDefault = (dict_0) => {
    const $cse_86 = dict_0.Functor0();
    return (dict_1) => (f) => (ta) => dict_0.sequence(dict_1)($cse_86.map(f)(ta));
  };
  const for$u = (dict_0, dict_1, x, f) => dict_1.traverse(dict_0)(f)(x);
  const $$for = ($a0) => ($a1) => ($a2) => ($a3) => for$u($a0, $a1, $a2, $a3);
  const mapAccumL$u = (dict_0, f, s0, xs) => dict_0.traverse($m$Data_Traversable_Accum_Internal.applicativeStateL)((a) => (s) => f(s)(a))(xs)(s0);
  const mapAccumL = ($a0) => ($a1) => ($a2) => ($a3) => mapAccumL$u($a0, $a1, $a2, $a3);
  const scanl$u = (dict_0, f, b0, xs) => dict_0.traverse($m$Data_Traversable_Accum_Internal.applicativeStateL)((a) => (s) => {
    const b$p = f(s)(a);
    return { accum: b$p, value: b$p };
  })(xs)(b0).value;
  const scanl = ($a0) => ($a1) => ($a2) => ($a3) => scanl$u($a0, $a1, $a2, $a3);
  const mapAccumR$u = (dict_0, f, s0, xs) => dict_0.traverse($m$Data_Traversable_Accum_Internal.applicativeStateR)((a) => (s) => f(s)(a))(xs)(s0);
  const mapAccumR = ($a0) => ($a1) => ($a2) => ($a3) => mapAccumR$u($a0, $a1, $a2, $a3);
  const scanr$u = (dict_0, f, b0, xs) => dict_0.traverse($m$Data_Traversable_Accum_Internal.applicativeStateR)((a) => (s) => {
    const b$p = f(a)(s);
    return { accum: b$p, value: b$p };
  })(xs)(b0).value;
  const scanr = ($a0) => ($a1) => ($a2) => ($a3) => scanr$u($a0, $a1, $a2, $a3);
  return { traverse: traverse, sequence: sequence, sequenceDefault: sequenceDefault, traversableArray: traversableArray, traversableMaybe: traversableMaybe, traversableFirst: traversableFirst, traversableLast: traversableLast, traversableAdditive: traversableAdditive, traversableDual: traversableDual, traversableConj: traversableConj, traversableDisj: traversableDisj, traversableMultiplicative: traversableMultiplicative, traversableEither: traversableEither, traversableTuple: traversableTuple, traversableIdentity: traversableIdentity, traversableConst: traversableConst, traversableProduct: traversableProduct, traversableCoproduct: traversableCoproduct, traversableCompose: traversableCompose, traversableApp: traversableApp, traverseDefault: traverseDefault, $$for: $$for, mapAccumL: mapAccumL, scanl: scanl, mapAccumR: mapAccumR, scanr: scanr, sequenceDefault$u: sequenceDefault$u, for$u: for$u, mapAccumL$u: mapAccumL$u, scanl$u: scanl$u, mapAccumR$u: mapAccumR$u, scanr$u: scanr$u, traverseArrayImpl: $foreign.traverseArrayImpl, all: $m$Data_Foldable.all, and: $m$Data_Foldable.and, any: $m$Data_Foldable.any, elem: $m$Data_Foldable.elem, find: $m$Data_Foldable.find, fold: $m$Data_Foldable.fold, foldMap: $m$Data_Foldable.foldMap, foldMapDefaultL: $m$Data_Foldable.foldMapDefaultL, foldMapDefaultR: $m$Data_Foldable.foldMapDefaultR, foldl: $m$Data_Foldable.foldl, foldlDefault: $m$Data_Foldable.foldlDefault, foldr: $m$Data_Foldable.foldr, foldrDefault: $m$Data_Foldable.foldrDefault, for_: $m$Data_Foldable.for_, intercalate: $m$Data_Foldable.intercalate, maximum: $m$Data_Foldable.maximum, maximumBy: $m$Data_Foldable.maximumBy, minimum: $m$Data_Foldable.minimum, minimumBy: $m$Data_Foldable.minimumBy, notElem: $m$Data_Foldable.notElem, oneOf: $m$Data_Foldable.oneOf, or: $m$Data_Foldable.or, sequence_: $m$Data_Foldable.sequence_, sum: $m$Data_Foldable.sum, traverse_: $m$Data_Foldable.traverse_ };
})();

const $m$Data_Semigroup_Traversable = (() => {
  const traverse1 = (dict) => dict.traverse1;
  const sequence1 = (dict) => dict.sequence1;
  const sequence1Default$u = (dict_0, dict_1) => dict_0.traverse1(dict_1)((x) => x);
  const sequence1Default = ($a0) => ($a1) => sequence1Default$u($a0, $a1);
  const traversableDual = { traverse1: (mdict_0) => {
    const $cse_0 = mdict_0.Functor0();
    return (f) => (_arg0) => $cse_0.map((x) => x)(f(_arg0));
  }, sequence1: (mdict_0) => traversableDual.traverse1(mdict_0)((x) => x), Foldable10: ($__unused) => $m$Data_Semigroup_Foldable.foldableDual, Traversable1: ($__unused) => $m$Data_Traversable.traversableDual };
  const traversableMultiplicative = { traverse1: (mdict_0) => {
    const $cse_1 = mdict_0.Functor0();
    return (f) => (_arg0) => $cse_1.map((x) => x)(f(_arg0));
  }, sequence1: (mdict_0) => traversableMultiplicative.traverse1(mdict_0)((x) => x), Foldable10: ($__unused) => $m$Data_Semigroup_Foldable.foldableMultiplicative, Traversable1: ($__unused) => $m$Data_Traversable.traversableMultiplicative };
  const traversableTuple = { traverse1: (mdict_0) => {
    const $cse_2 = mdict_0.Functor0();
    return (f) => (_arg0) => $cse_2.map($m$Data_Tuple.Tuple(_arg0._1))(f(_arg0._2));
  }, sequence1: (mdict_0) => {
    const $cse_3 = mdict_0.Functor0();
    return (_arg0) => $cse_3.map($m$Data_Tuple.Tuple(_arg0._1))(_arg0._2);
  }, Foldable10: ($__unused) => $m$Data_Semigroup_Foldable.foldableTuple, Traversable1: ($__unused) => $m$Data_Traversable.traversableTuple };
  const traversableIdentity = { traverse1: (mdict_0) => {
    const $cse_4 = mdict_0.Functor0();
    return (f) => (_arg0) => $cse_4.map((x) => x)(f(_arg0));
  }, sequence1: (mdict_0) => {
    const $cse_5 = mdict_0.Functor0();
    return (_arg0) => $cse_5.map((x) => x)(_arg0);
  }, Foldable10: ($__unused) => $m$Data_Semigroup_Foldable.foldableIdentity, Traversable1: ($__unused) => $m$Data_Traversable.traversableIdentity };
  const traverse1Default = (dict_0) => {
    const $cse_7 = dict_0.Traversable1().Functor0();
    return (dict_1) => (f) => (ta) => dict_0.sequence1(dict_1)($cse_7.map(f)(ta));
  };
  return { traverse1: traverse1, sequence1: sequence1, sequence1Default: sequence1Default, traversableDual: traversableDual, traversableMultiplicative: traversableMultiplicative, traversableTuple: traversableTuple, traversableIdentity: traversableIdentity, traverse1Default: traverse1Default, sequence1Default$u: sequence1Default$u };
})();

const $m$Data_TraversableWithIndex = (() => {
  const traverseWithIndex = (dict) => dict.traverseWithIndex;
  const traverseWithIndexDefault = (dict_0) => {
    const $cse_0 = dict_0.Traversable2();
    const $cse_1 = dict_0.FunctorWithIndex0();
    return (dict_1) => (f) => {
      const $0 = $cse_0.sequence(dict_1);
      const $1 = $cse_1.mapWithIndex(f);
      return (x) => $0($1(x));
    };
  };
  const traversableWithIndexArray = { traverseWithIndex: (mdict_0) => {
    const $cse_0 = traversableWithIndexArray.Traversable2();
    const $cse_1 = traversableWithIndexArray.FunctorWithIndex0();
    return (f) => {
      const $0 = $cse_0.sequence(mdict_0);
      const $1 = $cse_1.mapWithIndex(f);
      return (x) => $0($1(x));
    };
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexArray, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexArray, Traversable2: ($__unused) => $m$Data_Traversable.traversableArray };
  const traversableWithIndexMaybe = { traverseWithIndex: (mdict_0) => (f) => {
    const $cse_3 = mdict_0.Apply0().Functor0();
    const $0 = f();
    return ($clause1) => {
      if ($clause1 === $m$Data_Maybe.Nothing) {
        return mdict_0.pure($m$Data_Maybe.Nothing);
      }
      return $cse_3.map($m$Data_Maybe.Just)($0($clause1._1));
    };
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexMaybe, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexMaybe, Traversable2: ($__unused) => $m$Data_Traversable.traversableMaybe };
  const traversableWithIndexFirst = { traverseWithIndex: (mdict_0) => (f) => {
    const $cse_7 = mdict_0.Apply0().Functor0();
    const $0 = f();
    return (_arg0) => $cse_7.map((x) => x)((() => {
      const $cse_3 = mdict_0.Apply0().Functor0();
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return mdict_0.pure($m$Data_Maybe.Nothing);
      }
      return $cse_3.map($m$Data_Maybe.Just)($0(_arg0._1));
    })());
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexFirst, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexFirst, Traversable2: ($__unused) => $m$Data_Traversable.traversableFirst };
  const traversableWithIndexLast = { traverseWithIndex: (mdict_0) => (f) => {
    const $cse_11 = mdict_0.Apply0().Functor0();
    const $0 = f();
    return (_arg0) => $cse_11.map((x) => x)((() => {
      const $cse_3 = mdict_0.Apply0().Functor0();
      if (_arg0 === $m$Data_Maybe.Nothing) {
        return mdict_0.pure($m$Data_Maybe.Nothing);
      }
      return $cse_3.map($m$Data_Maybe.Just)($0(_arg0._1));
    })());
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexLast, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexLast, Traversable2: ($__unused) => $m$Data_Traversable.traversableLast };
  const traversableWithIndexAdditive = { traverseWithIndex: (mdict_0) => (f) => {
    const $cse_15 = mdict_0.Apply0().Functor0();
    const $0 = f();
    return (_arg0) => $cse_15.map((x) => x)($0(_arg0));
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexAdditive, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexAdditive, Traversable2: ($__unused) => $m$Data_Traversable.traversableAdditive };
  const traversableWithIndexDual = { traverseWithIndex: (mdict_0) => (f) => {
    const $cse_19 = mdict_0.Apply0().Functor0();
    const $0 = f();
    return (_arg0) => $cse_19.map((x) => x)($0(_arg0));
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexDual, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexDual, Traversable2: ($__unused) => $m$Data_Traversable.traversableDual };
  const traversableWithIndexConj = { traverseWithIndex: (mdict_0) => (f) => {
    const $cse_23 = mdict_0.Apply0().Functor0();
    const $0 = f();
    return (_arg0) => $cse_23.map((x) => x)($0(_arg0));
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexConj, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexConj, Traversable2: ($__unused) => $m$Data_Traversable.traversableConj };
  const traversableWithIndexDisj = { traverseWithIndex: (mdict_0) => (f) => {
    const $cse_27 = mdict_0.Apply0().Functor0();
    const $0 = f();
    return (_arg0) => $cse_27.map((x) => x)($0(_arg0));
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexDisj, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexDisj, Traversable2: ($__unused) => $m$Data_Traversable.traversableDisj };
  const traversableWithIndexMultiplicative = { traverseWithIndex: (mdict_0) => (f) => {
    const $cse_31 = mdict_0.Apply0().Functor0();
    const $0 = f();
    return (_arg0) => $cse_31.map((x) => x)($0(_arg0));
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexMultiplicative, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexMultiplicative, Traversable2: ($__unused) => $m$Data_Traversable.traversableMultiplicative };
  const traversableWithIndexEither = { traverseWithIndex: (mdict_0) => {
    const $cse_3 = mdict_0.Apply0().Functor0();
    return ($clause0) => ($clause1) => {
      if ($clause1.tag === 0 /* Left */) {
        return mdict_0.pure($clause1);
      }
      if ($clause1.tag === 1 /* Right */) {
        return $cse_3.map($m$Data_Either.Right)($clause0()($clause1._1));
      }
      $runtime.fail();
    };
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexEither, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexEither, Traversable2: ($__unused) => $m$Data_Traversable.traversableEither };
  const traversableWithIndexTuple = { traverseWithIndex: (mdict_0) => {
    const $cse_5 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_5.map($m$Data_Tuple.Tuple(_arg0._1))(f()(_arg0._2));
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexTuple, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexTuple, Traversable2: ($__unused) => $m$Data_Traversable.traversableTuple };
  const traversableWithIndexIdentity = { traverseWithIndex: (mdict_0) => {
    const $cse_7 = mdict_0.Apply0().Functor0();
    return (f) => (_arg0) => $cse_7.map((x) => x)(f()(_arg0));
  }, FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexIdentity, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexIdentity, Traversable2: ($__unused) => $m$Data_Traversable.traversableIdentity };
  const traversableWithIndexConst = { traverseWithIndex: (mdict_0) => (_unused0) => (_arg1) => mdict_0.pure(_arg1), FunctorWithIndex0: ($__unused) => $m$Data_FunctorWithIndex.functorWithIndexConst, FoldableWithIndex1: ($__unused) => $m$Data_FoldableWithIndex.foldableWithIndexConst, Traversable2: ($__unused) => $m$Data_Traversable.traversableConst };
  const traversableWithIndexProduct = (dict_0) => {
    const $0 = dict_0.FunctorWithIndex0();
    const $1 = $0.Functor0();
    const $cse_14 = $m$Data_FoldableWithIndex.foldableWithIndexProduct(dict_0.FoldableWithIndex1());
    const $cse_18 = $m$Data_Traversable.traversableProduct(dict_0.Traversable2());
    return (dict_1) => {
      const $2 = dict_1.FunctorWithIndex0();
      const $3 = $2.Functor0();
      const $cse_3 = { map: (f) => (_arg0) => ({ _1: $1.map(f)(_arg0._1), _2: $3.map(f)(_arg0._2) }) };
      const $cse_12 = { mapWithIndex: (f) => (_arg0) => ({ _1: $0.mapWithIndex((x) => f({ tag: 0 /* Left */, _1: x }))(_arg0._1), _2: $2.mapWithIndex((x) => f({ tag: 1 /* Right */, _1: x }))(_arg0._2) }), Functor0: ($__unused) => $cse_3 };
      const $cse_16 = $cse_14(dict_1.FoldableWithIndex1());
      const $cse_20 = $cse_18(dict_1.Traversable2());
      return { traverseWithIndex: (mdict_0) => {
        const $cse_8 = mdict_0.Apply0();
        return (f) => (_arg0) => $cse_8.apply($cse_8.Functor0().map((fa) => (ga) => ({ _1: fa, _2: ga }))(dict_0.traverseWithIndex(mdict_0)((x) => f({ tag: 0 /* Left */, _1: x }))(_arg0._1)))(dict_1.traverseWithIndex(mdict_0)((x) => f({ tag: 1 /* Right */, _1: x }))(_arg0._2));
      }, FunctorWithIndex0: ($__unused) => $cse_12, FoldableWithIndex1: ($__unused) => $cse_16, Traversable2: ($__unused) => $cse_20 };
    };
  };
  const traversableWithIndexCoproduct = (dict_0) => {
    const $cse_24 = $m$Data_FunctorWithIndex.functorWithIndexCoproduct(dict_0.FunctorWithIndex0());
    const $cse_28 = $m$Data_FoldableWithIndex.foldableWithIndexCoproduct(dict_0.FoldableWithIndex1());
    const $cse_32 = $m$Data_Traversable.traversableCoproduct(dict_0.Traversable2());
    return (dict_1) => {
      const $cse_26 = $cse_24(dict_1.FunctorWithIndex0());
      const $cse_30 = $cse_28(dict_1.FoldableWithIndex1());
      const $cse_34 = $cse_32(dict_1.Traversable2());
      return { traverseWithIndex: (mdict_0) => {
        const $cse_22 = mdict_0.Apply0().Functor0();
        return (f) => {
          const $0 = $cse_22.map((x) => ({ tag: 0 /* Left */, _1: x }));
          const $1 = dict_0.traverseWithIndex(mdict_0)((x) => f({ tag: 0 /* Left */, _1: x }));
          const $2 = $cse_22.map((x) => ({ tag: 1 /* Right */, _1: x }));
          const $3 = dict_1.traverseWithIndex(mdict_0)((x) => f({ tag: 1 /* Right */, _1: x }));
          return ($clause2) => {
            if ($clause2.tag === 0 /* Left */) {
              return $0($1($clause2._1));
            }
            if ($clause2.tag === 1 /* Right */) {
              return $2($3($clause2._1));
            }
            $runtime.fail();
          };
        };
      }, FunctorWithIndex0: ($__unused) => $cse_26, FoldableWithIndex1: ($__unused) => $cse_30, Traversable2: ($__unused) => $cse_34 };
    };
  };
  const traversableWithIndexCompose = (dict_0) => {
    const $0 = dict_0.FunctorWithIndex0();
    const $1 = $0.Functor0();
    const $cse_42 = $m$Data_FoldableWithIndex.foldableWithIndexCompose(dict_0.FoldableWithIndex1());
    const $cse_46 = $m$Data_Traversable.traversableCompose(dict_0.Traversable2());
    return (dict_1) => {
      const $2 = dict_1.FunctorWithIndex0();
      const $3 = $2.Functor0();
      const $cse_11 = { map: (f) => (_arg0) => $1.map($3.map(f))(_arg0) };
      const $cse_40 = { mapWithIndex: (f) => (_arg0) => $0.mapWithIndex((x) => $2.mapWithIndex((b) => f({ _1: x, _2: b })))(_arg0), Functor0: ($__unused) => $cse_11 };
      const $cse_44 = $cse_42(dict_1.FoldableWithIndex1());
      const $cse_48 = $cse_46(dict_1.Traversable2());
      return { traverseWithIndex: (mdict_0) => {
        const $cse_36 = mdict_0.Apply0().Functor0();
        return (f) => (_arg0) => $cse_36.map((x) => x)(dict_0.traverseWithIndex(mdict_0)((() => {
          const $4 = dict_1.traverseWithIndex(mdict_0);
          return (x) => $4((b) => f({ _1: x, _2: b }));
        })())(_arg0));
      }, FunctorWithIndex0: ($__unused) => $cse_40, FoldableWithIndex1: ($__unused) => $cse_44, Traversable2: ($__unused) => $cse_48 };
    };
  };
  const traversableWithIndexApp = (dict_0) => {
    const $0 = dict_0.FunctorWithIndex0();
    const $cse_13 = $0.Functor0();
    const $cse_52 = { mapWithIndex: (f) => (_arg0) => $0.mapWithIndex(f)(_arg0), Functor0: ($__unused) => $cse_13 };
    const $cse_54 = $m$Data_FoldableWithIndex.foldableWithIndexApp(dict_0.FoldableWithIndex1());
    const $cse_56 = $m$Data_Traversable.traversableApp(dict_0.Traversable2());
    return { traverseWithIndex: (mdict_0) => {
      const $cse_50 = mdict_0.Apply0().Functor0();
      return (f) => (_arg0) => $cse_50.map((x) => x)(dict_0.traverseWithIndex(mdict_0)(f)(_arg0));
    }, FunctorWithIndex0: ($__unused) => $cse_52, FoldableWithIndex1: ($__unused) => $cse_54, Traversable2: ($__unused) => $cse_56 };
  };
  const forWithIndex$u = (dict_0, dict_1) => {
    const $0 = dict_1.traverseWithIndex(dict_0);
    return (b) => (a) => $0(a)(b);
  };
  const forWithIndex = ($a0) => ($a1) => forWithIndex$u($a0, $a1);
  const mapAccumLWithIndex$u = (dict_0, f, s0, xs) => dict_0.traverseWithIndex($m$Data_Traversable_Accum_Internal.applicativeStateL)((i) => (a) => (s) => f(i)(s)(a))(xs)(s0);
  const mapAccumLWithIndex = ($a0) => ($a1) => ($a2) => ($a3) => mapAccumLWithIndex$u($a0, $a1, $a2, $a3);
  const scanlWithIndex$u = (dict_0, f, b0, xs) => dict_0.traverseWithIndex($m$Data_Traversable_Accum_Internal.applicativeStateL)((i) => (a) => (s) => {
    const b$p = f(i)(s)(a);
    return { accum: b$p, value: b$p };
  })(xs)(b0).value;
  const scanlWithIndex = ($a0) => ($a1) => ($a2) => ($a3) => scanlWithIndex$u($a0, $a1, $a2, $a3);
  const mapAccumRWithIndex$u = (dict_0, f, s0, xs) => dict_0.traverseWithIndex($m$Data_Traversable_Accum_Internal.applicativeStateR)((i) => (a) => (s) => f(i)(s)(a))(xs)(s0);
  const mapAccumRWithIndex = ($a0) => ($a1) => ($a2) => ($a3) => mapAccumRWithIndex$u($a0, $a1, $a2, $a3);
  const scanrWithIndex$u = (dict_0, f, b0, xs) => dict_0.traverseWithIndex($m$Data_Traversable_Accum_Internal.applicativeStateR)((i) => (a) => (s) => {
    const b$p = f(i)(a)(s);
    return { accum: b$p, value: b$p };
  })(xs)(b0).value;
  const scanrWithIndex = ($a0) => ($a1) => ($a2) => ($a3) => scanrWithIndex$u($a0, $a1, $a2, $a3);
  const traverseDefault$u = (dict_0, dict_1, f) => dict_0.traverseWithIndex(dict_1)((_unused0) => f);
  const traverseDefault = ($a0) => ($a1) => ($a2) => traverseDefault$u($a0, $a1, $a2);
  return { traverseWithIndex: traverseWithIndex, traverseWithIndexDefault: traverseWithIndexDefault, traversableWithIndexArray: traversableWithIndexArray, traversableWithIndexMaybe: traversableWithIndexMaybe, traversableWithIndexFirst: traversableWithIndexFirst, traversableWithIndexLast: traversableWithIndexLast, traversableWithIndexAdditive: traversableWithIndexAdditive, traversableWithIndexDual: traversableWithIndexDual, traversableWithIndexConj: traversableWithIndexConj, traversableWithIndexDisj: traversableWithIndexDisj, traversableWithIndexMultiplicative: traversableWithIndexMultiplicative, traversableWithIndexEither: traversableWithIndexEither, traversableWithIndexTuple: traversableWithIndexTuple, traversableWithIndexIdentity: traversableWithIndexIdentity, traversableWithIndexConst: traversableWithIndexConst, traversableWithIndexProduct: traversableWithIndexProduct, traversableWithIndexCoproduct: traversableWithIndexCoproduct, traversableWithIndexCompose: traversableWithIndexCompose, traversableWithIndexApp: traversableWithIndexApp, forWithIndex: forWithIndex, mapAccumLWithIndex: mapAccumLWithIndex, scanlWithIndex: scanlWithIndex, mapAccumRWithIndex: mapAccumRWithIndex, scanrWithIndex: scanrWithIndex, traverseDefault: traverseDefault, forWithIndex$u: forWithIndex$u, mapAccumLWithIndex$u: mapAccumLWithIndex$u, scanlWithIndex$u: scanlWithIndex$u, mapAccumRWithIndex$u: mapAccumRWithIndex$u, scanrWithIndex$u: scanrWithIndex$u, traverseDefault$u: traverseDefault$u };
})();

const $m$Data_Unfoldable1 = (() => {
  const $foreign = (() => {
    const unfoldr1ArrayImpl = function (isNothing) {
      return function (fromJust) {
        return function (fst) {
          return function (snd) {
            return function (f) {
              return function (b) {
                var result = [];
                var value = b;
                while (true) { // eslint-disable-line no-constant-condition
                  var tuple = f(value);
                  result.push(fst(tuple));
                  var maybe = snd(tuple);
                  if (isNothing(maybe)) return result;
                  value = fromJust(maybe);
                }
              };
            };
          };
        };
      };
    };

    return { unfoldr1ArrayImpl: unfoldr1ArrayImpl };
  })();
  const unfoldr1 = (dict) => dict.unfoldr1;
  const unfoldable1Array = { unfoldr1: $foreign.unfoldr1ArrayImpl($m$Data_Maybe.isNothing)((_arg0) => {
    if (_arg0 !== $m$Data_Maybe.Nothing) {
      return _arg0._1;
    }
    $runtime.fail();
  })($m$Data_Tuple.fst)($m$Data_Tuple.snd) };
  const unfoldable1Maybe = { unfoldr1: (f) => (b) => ({ _1: f(b)._1 }) };
  const replicate1$u = (dict_0, n, v) => dict_0.unfoldr1((i) => {
    if (i <= 0) {
      return { _1: v, _2: $m$Data_Maybe.Nothing };
    }
    return { _1: v, _2: { _1: i - 1 | 0 } };
  })(n - 1 | 0);
  const replicate1 = ($a0) => ($a1) => ($a2) => replicate1$u($a0, $a1, $a2);
  const replicate1A$u = (dict_0, dict_1, dict_2, n, m) => dict_2.sequence1(dict_0)(dict_1.unfoldr1((i) => {
    if (i <= 0) {
      return { _1: m, _2: $m$Data_Maybe.Nothing };
    }
    return { _1: m, _2: { _1: i - 1 | 0 } };
  })(n - 1 | 0));
  const replicate1A = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => replicate1A$u($a0, $a1, $a2, $a3, $a4);
  const singleton$u = (dict_0, v) => dict_0.unfoldr1((i) => {
    if (i <= 0) {
      return { _1: v, _2: $m$Data_Maybe.Nothing };
    }
    return { _1: v, _2: { _1: i - 1 | 0 } };
  })(0);
  const singleton = ($a0) => ($a1) => singleton$u($a0, $a1);
  const range$u = (dict_0, start, end) => dict_0.unfoldr1((i) => {
    const i$p = i + (end >= start ? 1 : -1) | 0;
    return { _1: i, _2: i === end ? $m$Data_Maybe.Nothing : { _1: i$p } };
  })(start);
  const range = ($a0) => ($a1) => ($a2) => range$u($a0, $a1, $a2);
  const iterateN$u = (dict_0, n, f, s) => dict_0.unfoldr1((_arg2) => ({ _1: _arg2._1, _2: _arg2._2 > 0 ? { _1: { _1: f(_arg2._1), _2: _arg2._2 - 1 | 0 } } : $m$Data_Maybe.Nothing }))({ _1: s, _2: n - 1 | 0 });
  const iterateN = ($a0) => ($a1) => ($a2) => ($a3) => iterateN$u($a0, $a1, $a2, $a3);
  return { unfoldr1: unfoldr1, unfoldable1Array: unfoldable1Array, unfoldable1Maybe: unfoldable1Maybe, replicate1: replicate1, replicate1A: replicate1A, singleton: singleton, range: range, iterateN: iterateN, replicate1$u: replicate1$u, replicate1A$u: replicate1A$u, singleton$u: singleton$u, range$u: range$u, iterateN$u: iterateN$u, unfoldr1ArrayImpl: $foreign.unfoldr1ArrayImpl };
})();

const $m$Data_$$Array_NonEmpty_Internal = (() => {
  const $foreign = (() => {
    const foldr1Impl = function (f, xs) {
      var acc = xs[xs.length - 1];
      for (var i = xs.length - 2; i >= 0; i--) {
        acc = f(xs[i])(acc);
      }
      return acc;
    };

    const foldl1Impl = function (f, xs) {
      var acc = xs[0];
      var len = xs.length;
      for (var i = 1; i < len; i++) {
        acc = f(acc)(xs[i]);
      }
      return acc;
    };

    const traverse1Impl = function () {
      function Cont(fn) {
        this.fn = fn;
      }

      var emptyList = {};

      var ConsCell = function (head, tail) {
        this.head = head;
        this.tail = tail;
      };

      function finalCell(head) {
        return new ConsCell(head, emptyList);
      }

      function consList(x) {
        return function (xs) {
          return new ConsCell(x, xs);
        };
      }

      function listToArray(list) {
        var arr = [];
        var xs = list;
        while (xs !== emptyList) {
          arr.push(xs.head);
          xs = xs.tail;
        }
        return arr;
      }

      return function (apply, map, f) {
        var buildFrom = function (x, ys) {
          return apply(map(consList)(f(x)))(ys);
        };

        var go = function (acc, currentLen, xs) {
          if (currentLen === 0) {
            return acc;
          } else {
            var last = xs[currentLen - 1];
            return new Cont(function () {
              var built = go(buildFrom(last, acc), currentLen - 1, xs);
              return built;
            });
          }
        };

        return function (array) {
          var acc = map(finalCell)(f(array[array.length - 1]));
          var result = go(acc, array.length - 1, array);
          while (result instanceof Cont) {
            result = result.fn();
          }

          return map(listToArray)(result);
        };
      };
    }();

    return { foldr1Impl: foldr1Impl, foldl1Impl: foldl1Impl, traverse1Impl: traverse1Impl };
  })();
  const NonEmptyArray = (x) => x;
  const showNonEmptyArray = (dict_0) => ({ show: (_arg0) => "(NonEmptyArray " + $m$Data_Show.showArrayImpl(dict_0.show)(_arg0) + ")" });
  const foldableNonEmptyArray = $m$Data_Foldable.foldableArray;
  const functorNonEmptyArray = $m$Data_Functor.functorArray;
  const foldable1NonEmptyArray = { foldr1: ($0) => ($1) => $foreign.foldr1Impl($0, $1), foldl1: ($0) => ($1) => $foreign.foldl1Impl($0, $1), foldMap1: (mdict_0) => (f) => {
    const $0 = foldable1NonEmptyArray.foldl1(mdict_0.append);
    return (x) => $0((() => {
      const $arr = x;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = f($arr[$i]);
      }
      return $res;
    })());
  }, Foldable0: ($__unused) => $m$Data_Foldable.foldableArray };
  const traversableNonEmptyArray = $m$Data_Traversable.traversableArray;
  const traversable1NonEmptyArray = { traverse1: (mdict_0) => {
    const $cse_1 = mdict_0.Functor0();
    return (f) => $foreign.traverse1Impl(mdict_0.apply, $cse_1.map, f);
  }, sequence1: (mdict_0) => traversable1NonEmptyArray.traverse1(mdict_0)((x) => x), Foldable10: ($__unused) => foldable1NonEmptyArray, Traversable1: ($__unused) => $m$Data_Traversable.traversableArray };
  const eqNonEmptyArray = (dict_0) => ({ eq: $m$Data_Eq.eqArrayImpl(dict_0.eq) });
  const eq1NonEmptyArray = $m$Data_Eq.eq1Array;
  const ordNonEmptyArray = (dict_0) => {
    const $0 = dict_0.Eq0();
    return { compare: (xs) => (ys) => $m$Data_Ord.ordInt.compare(0)($m$Data_Ord.ordArrayImpl((x) => (y) => {
      const $1 = dict_0.compare(x)(y);
      if ($1 === 2 /* EQ */) {
        return 0;
      }
      if ($1 === 0 /* LT */) {
        return 1;
      }
      if ($1 === 1 /* GT */) {
        return -1;
      }
      $runtime.fail();
    })(xs)(ys)), Eq0: ($__unused) => ({ eq: $m$Data_Eq.eqArrayImpl($0.eq) }) };
  };
  const ord1NonEmptyArray = $m$Data_Ord.ord1Array;
  const semigroupNonEmptyArray = $m$Data_Semigroup.semigroupArray;
  const functorWithIndexNonEmptyArray = $m$Data_FunctorWithIndex.functorWithIndexArray;
  const foldableWithIndexNonEmptyArray = $m$Data_FoldableWithIndex.foldableWithIndexArray;
  const unfoldable1NonEmptyArray = $m$Data_Unfoldable1.unfoldable1Array;
  const traversableWithIndexNonEmptyArray = $m$Data_TraversableWithIndex.traversableWithIndexArray;
  const applyNonEmptyArray = $m$Control_Apply.applyArray;
  const applicativeNonEmptyArray = $m$Control_Applicative.applicativeArray;
  const bindNonEmptyArray = $m$Control_Bind.bindArray;
  const monadNonEmptyArray = $m$Control_Monad.monadArray;
  const altNonEmptyArray = $m$Control_Alt.altArray;
  return { NonEmptyArray: NonEmptyArray, showNonEmptyArray: showNonEmptyArray, foldableNonEmptyArray: foldableNonEmptyArray, functorNonEmptyArray: functorNonEmptyArray, foldable1NonEmptyArray: foldable1NonEmptyArray, traversableNonEmptyArray: traversableNonEmptyArray, traversable1NonEmptyArray: traversable1NonEmptyArray, eqNonEmptyArray: eqNonEmptyArray, eq1NonEmptyArray: eq1NonEmptyArray, ordNonEmptyArray: ordNonEmptyArray, ord1NonEmptyArray: ord1NonEmptyArray, semigroupNonEmptyArray: semigroupNonEmptyArray, functorWithIndexNonEmptyArray: functorWithIndexNonEmptyArray, foldableWithIndexNonEmptyArray: foldableWithIndexNonEmptyArray, unfoldable1NonEmptyArray: unfoldable1NonEmptyArray, traversableWithIndexNonEmptyArray: traversableWithIndexNonEmptyArray, applyNonEmptyArray: applyNonEmptyArray, applicativeNonEmptyArray: applicativeNonEmptyArray, bindNonEmptyArray: bindNonEmptyArray, monadNonEmptyArray: monadNonEmptyArray, altNonEmptyArray: altNonEmptyArray, foldl1Impl: $foreign.foldl1Impl, foldr1Impl: $foreign.foldr1Impl, traverse1Impl: $foreign.traverse1Impl };
})();

const $m$Data_$$Array_ST = (() => {
  const $foreign = (() => {
    function newSTArray() {
      return [];
    }

    const peekImpl = function (just, nothing, i, xs) {
      return i >= 0 && i < xs.length ? just(xs[i]) : nothing;
    };

    const pokeImpl = function (i, a, xs) {
      var ret = i >= 0 && i < xs.length;
      if (ret) xs[i] = a;
      return ret;
    };

    const lengthImpl = function (xs) {
      return xs.length;
    };

    const popImpl = function (just, nothing, xs) {
      return xs.length > 0 ? just(xs.pop()) : nothing;
    };

    const pushAllImpl = function (as, xs) {
      return xs.push.apply(xs, as);
    };

    const shiftImpl = function (just, nothing, xs) {
      return xs.length > 0 ? just(xs.shift()) : nothing;
    };

    const unshiftAllImpl = function (as, xs) {
      return xs.unshift.apply(xs, as);
    };

    const spliceImpl = function (i, howMany, bs, xs) {
      return xs.splice.apply(xs, [i, howMany].concat(bs));
    };

    function unsafeFreezeThawImpl(xs) {
      return xs;
    }

    const unsafeFreezeImpl = unsafeFreezeThawImpl;

    const unsafeThawImpl = unsafeFreezeThawImpl;

    function copyImpl(xs) {
      return xs.slice();
    }

    const freezeImpl = copyImpl;

    const thawImpl = copyImpl;

    const cloneImpl = copyImpl;

    const sortByImpl = (function () {
      function mergeFromTo(compare, fromOrdering, xs1, xs2, from, to) {
        var mid;
        var i;
        var j;
        var k;
        var x;
        var y;
        var c;

        mid = from + ((to - from) >> 1);
        if (mid - from > 1) mergeFromTo(compare, fromOrdering, xs2, xs1, from, mid);
        if (to - mid > 1) mergeFromTo(compare, fromOrdering, xs2, xs1, mid, to);

        i = from;
        j = mid;
        k = from;
        while (i < mid && j < to) {
          x = xs2[i];
          y = xs2[j];
          c = fromOrdering(compare(x)(y));
          if (c > 0) {
            xs1[k++] = y;
            ++j;
          } else {
            xs1[k++] = x;
            ++i;
          }
        }
        while (i < mid) {
          xs1[k++] = xs2[i++];
        }
        while (j < to) {
          xs1[k++] = xs2[j++];
        }
      }

      return function (compare, fromOrdering, xs) {
        if (xs.length < 2) return xs;

        mergeFromTo(compare, fromOrdering, xs, xs.slice(0), 0, xs.length);

        return xs;
      };
    })();

    const toAssocArrayImpl = function (xs) {
      var n = xs.length;
      var as = new Array(n);
      for (var i = 0; i < n; i++) as[i] = { value: xs[i], index: i };
      return as;
    };

    const pushImpl = function (a, xs) {
      return xs.push(a);
    };

    return { new: newSTArray, peekImpl: peekImpl, pokeImpl: pokeImpl, lengthImpl: lengthImpl, popImpl: popImpl, pushAllImpl: pushAllImpl, shiftImpl: shiftImpl, unshiftAllImpl: unshiftAllImpl, spliceImpl: spliceImpl, unsafeFreezeImpl: unsafeFreezeImpl, unsafeThawImpl: unsafeThawImpl, freezeImpl: freezeImpl, thawImpl: thawImpl, cloneImpl: cloneImpl, sortByImpl: sortByImpl, toAssocArrayImpl: toAssocArrayImpl, pushImpl: pushImpl };
  })();
  const unsafeFreeze = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn1($foreign.unsafeFreezeImpl);
  const run = (st) => st();
  const thaw = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn1($foreign.thawImpl);
  const withArray$e = (f, xs) => {
    const result = xs.slice();
    f(result)();
    return result;
  };
  const withArray = ($a0) => ($a1) => () => withArray$e($a0, $a1);
  const unsafeThaw = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn1($foreign.unsafeThawImpl);
  const clone = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn1($foreign.cloneImpl);
  const sortBy = (comp) => $m$Control_Monad_ST_Uncurried.runSTFn3($foreign.sortByImpl)(comp)(($case_arg_0) => {
    if ($case_arg_0 === 1 /* GT */) {
      return 1;
    }
    if ($case_arg_0 === 2 /* EQ */) {
      return 0;
    }
    if ($case_arg_0 === 0 /* LT */) {
      return -1;
    }
    $runtime.fail();
  });
  const sort = (dict_0) => {
    const comp = dict_0.compare;
    return $m$Control_Monad_ST_Uncurried.runSTFn3($foreign.sortByImpl)(comp)(($case_arg_0) => {
      if ($case_arg_0 === 1 /* GT */) {
        return 1;
      }
      if ($case_arg_0 === 2 /* EQ */) {
        return 0;
      }
      if ($case_arg_0 === 0 /* LT */) {
        return -1;
      }
      $runtime.fail();
    });
  };
  const shift = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn3($foreign.shiftImpl)($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const sortWith$u = (dict_0, f) => $m$Control_Monad_ST_Uncurried.runSTFn3($foreign.sortByImpl)((x) => (y) => dict_0.compare(f(x))(f(y)))(($case_arg_0) => {
    if ($case_arg_0 === 1 /* GT */) {
      return 1;
    }
    if ($case_arg_0 === 2 /* EQ */) {
      return 0;
    }
    if ($case_arg_0 === 0 /* LT */) {
      return -1;
    }
    $runtime.fail();
  });
  const sortWith = ($a0) => ($a1) => sortWith$u($a0, $a1);
  const freeze = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn1($foreign.freezeImpl);
  const peek = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn4($foreign.peekImpl)($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const poke = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn3($foreign.pokeImpl);
  const length = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn1($foreign.lengthImpl);
  const pop = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn3($foreign.popImpl)($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const push = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn2($foreign.pushImpl);
  const pushAll = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn2($foreign.pushAllImpl);
  const unshift = (a) => $m$Control_Monad_ST_Uncurried.runSTFn2($foreign.unshiftAllImpl)([a]);
  const unshiftAll = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn2($foreign.unshiftAllImpl);
  const modify$e = (i, f, xs) => {
    if (i >= 0 && i < xs.length) {
      return i >= 0 && i < xs.length ? (xs[i] = f(xs[i]), true) : false;
    }
    return false;
  };
  const modify = ($a0) => ($a1) => ($a2) => () => modify$e($a0, $a1, $a2);
  const splice = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn4($foreign.spliceImpl);
  const toAssocArray = /*#__PURE__*/ $m$Control_Monad_ST_Uncurried.runSTFn1($foreign.toAssocArrayImpl);
  return { unsafeFreeze: unsafeFreeze, run: run, thaw: thaw, withArray: withArray, unsafeThaw: unsafeThaw, clone: clone, sortBy: sortBy, sort: sort, shift: shift, sortWith: sortWith, freeze: freeze, peek: peek, poke: poke, length: length, pop: pop, push: push, pushAll: pushAll, unshift: unshift, unshiftAll: unshiftAll, modify: modify, splice: splice, toAssocArray: toAssocArray, withArray$e: withArray$e, sortWith$u: sortWith$u, modify$e: modify$e, cloneImpl: $foreign.cloneImpl, freezeImpl: $foreign.freezeImpl, lengthImpl: $foreign.lengthImpl, new: $foreign.new, $$new: $foreign.new, peekImpl: $foreign.peekImpl, pokeImpl: $foreign.pokeImpl, popImpl: $foreign.popImpl, pushAllImpl: $foreign.pushAllImpl, pushImpl: $foreign.pushImpl, shiftImpl: $foreign.shiftImpl, sortByImpl: $foreign.sortByImpl, spliceImpl: $foreign.spliceImpl, thawImpl: $foreign.thawImpl, toAssocArrayImpl: $foreign.toAssocArrayImpl, unsafeFreezeImpl: $foreign.unsafeFreezeImpl, unsafeThawImpl: $foreign.unsafeThawImpl, unshiftAllImpl: $foreign.unshiftAllImpl };
})();

const $m$Data_$$Array_ST_Iterator = (() => {
  const Iterator = (value0) => (value1) => ({ _1: value0, _2: value1 });
  const iterator$e = (f) => {
    const $0 = { value: 0 };
    return { _1: f, _2: $0 };
  };
  const iterator = ($a0) => () => iterator$e($a0);
  const next$e = (_arg0) => {
    const $0 = _arg0._2;
    const i = $0.value;
    const $1 = $0.value;
    $0.value = $1 + 1 | 0;
    return _arg0._1(i);
  };
  const next = (_arg0) => {
    const $0 = _arg0._2;
    return () => {
      const i = $0.value;
      const $1 = $0.value;
      $0.value = $1 + 1 | 0;
      return _arg0._1(i);
    };
  };
  const iterate$e = (iter, f) => {
    let $$break = false;
    const $0 = iter._2;
    while (!$$break) {
      const i = $0.value;
      const $1 = $0.value;
      $0.value = $1 + 1 | 0;
      const mx = iter._1(i);
      if (mx !== $m$Data_Maybe.Nothing) {
        f(mx._1)();
        continue;
      }
      $$break = true;
    }
  };
  const iterate = ($a0) => ($a1) => () => iterate$e($a0, $a1);
  const peek$e = (_arg0) => {
    const $0 = _arg0._2;
    const i = $0.value;
    return _arg0._1(i);
  };
  const peek = (_arg0) => {
    const $0 = _arg0._2;
    return () => {
      const i = $0.value;
      return _arg0._1(i);
    };
  };
  const exhausted = /*#__PURE__*/ (() => {
    const $0 = $m$Data_Functor.map($m$Control_Monad_ST_Internal.functorST)($m$Data_Maybe.isNothing);
    return (x) => $0(() => {
      const i = x._2.value;
      return x._1(i);
    });
  })();
  const pushWhile$e = (p, iter, array) => {
    let $$break = false;
    const $0 = iter._2;
    while (!$$break) {
      const i$i0 = $0.value;
      const mx = iter._1(i$i0);
      if (mx !== $m$Data_Maybe.Nothing && p(mx._1)) {
        array.push(mx._1);
        const i = iter._2.value;
        const $1 = iter._2.value;
        iter._2.value = $1 + 1 | 0;
        iter._1(i);
        continue;
      }
      $$break = true;
    }
  };
  const pushWhile = ($a0) => ($a1) => ($a2) => () => pushWhile$e($a0, $a1, $a2);
  const pushAll = /*#__PURE__*/ pushWhile((_unused0) => true);
  return { Iterator: Iterator, iterator: iterator, next: next, iterate: iterate, peek: peek, exhausted: exhausted, pushWhile: pushWhile, pushAll: pushAll, iterator$e: iterator$e, next$e: next$e, iterate$e: iterate$e, peek$e: peek$e, pushWhile$e: pushWhile$e };
})();

const $m$Data_Unfoldable = (() => {
  const $foreign = (() => {
    const unfoldrArrayImpl = function (isNothing) {
      return function (fromJust) {
        return function (fst) {
          return function (snd) {
            return function (f) {
              return function (b) {
                var result = [];
                var value = b;
                while (true) { // eslint-disable-line no-constant-condition
                  var maybe = f(value);
                  if (isNothing(maybe)) return result;
                  var tuple = fromJust(maybe);
                  result.push(fst(tuple));
                  value = snd(tuple);
                }
              };
            };
          };
        };
      };
    };

    return { unfoldrArrayImpl: unfoldrArrayImpl };
  })();
  const unfoldr = (dict) => dict.unfoldr;
  const unfoldableArray = { unfoldr: $foreign.unfoldrArrayImpl($m$Data_Maybe.isNothing)((_arg0) => {
    if (_arg0 !== $m$Data_Maybe.Nothing) {
      return _arg0._1;
    }
    $runtime.fail();
  })($m$Data_Tuple.fst)($m$Data_Tuple.snd), Unfoldable10: ($__unused) => $m$Data_Unfoldable1.unfoldable1Array };
  const unfoldableMaybe = { unfoldr: (f) => (b) => {
    const $0 = f(b);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { _1: $0._1._1 };
    }
    return $m$Data_Maybe.Nothing;
  }, Unfoldable10: ($__unused) => $m$Data_Unfoldable1.unfoldable1Maybe };
  const replicate$u = (dict_0, n, v) => dict_0.unfoldr((i) => {
    if (i <= 0) {
      return $m$Data_Maybe.Nothing;
    }
    return { _1: { _1: v, _2: i - 1 | 0 } };
  })(n);
  const replicate = ($a0) => ($a1) => ($a2) => replicate$u($a0, $a1, $a2);
  const replicateA$u = (dict_0, dict_1, dict_2, n, m) => dict_2.sequence(dict_0)(dict_1.unfoldr((i) => {
    if (i <= 0) {
      return $m$Data_Maybe.Nothing;
    }
    return { _1: { _1: m, _2: i - 1 | 0 } };
  })(n));
  const replicateA = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => replicateA$u($a0, $a1, $a2, $a3, $a4);
  const none = (dict_0) => dict_0.unfoldr((_unused0) => $m$Data_Maybe.Nothing)();
  const fromMaybe = (dict_0) => dict_0.unfoldr((b) => {
    if (b !== $m$Data_Maybe.Nothing) {
      return { _1: { _1: b._1, _2: $m$Data_Maybe.Nothing } };
    }
    return $m$Data_Maybe.Nothing;
  });
  return { unfoldr: unfoldr, unfoldableArray: unfoldableArray, unfoldableMaybe: unfoldableMaybe, replicate: replicate, replicateA: replicateA, none: none, fromMaybe: fromMaybe, replicate$u: replicate$u, replicateA$u: replicateA$u, unfoldrArrayImpl: $foreign.unfoldrArrayImpl, iterateN: $m$Data_Unfoldable1.iterateN, range: $m$Data_Unfoldable1.range, replicate1: $m$Data_Unfoldable1.replicate1, replicate1A: $m$Data_Unfoldable1.replicate1A, singleton: $m$Data_Unfoldable1.singleton, unfoldr1: $m$Data_Unfoldable1.unfoldr1 };
})();

const $m$Data_$$Array = (() => {
  const $foreign = (() => {
    //------------------------------------------------------------------------------
    // Array creation --------------------------------------------------------------
    //------------------------------------------------------------------------------

    const rangeImpl = function (start, end) {
      var step = start > end ? -1 : 1;
      var result = new Array(step * (end - start) + 1);
      var i = start, n = 0;
      while (i !== end) {
        result[n++] = i;
        i += step;
      }
      result[n] = i;
      return result;
    };

    var replicateFill = function (count, value) {
      if (count < 1) {
        return [];
      }
      var result = new Array(count);
      return result.fill(value);
    };

    var replicatePolyfill = function (count, value) {
      var result = [];
      var n = 0;
      for (var i = 0; i < count; i++) {
        result[n++] = value;
      }
      return result;
    };

    // In browsers that have Array.prototype.fill we use it, as it's faster.
    const replicateImpl = typeof Array.prototype.fill === "function" ? replicateFill : replicatePolyfill;

    const fromFoldableImpl = (function () {
      function Cons(head, tail) {
        this.head = head;
        this.tail = tail;
      }
      var emptyList = {};

      function curryCons(head) {
        return function (tail) {
          return new Cons(head, tail);
        };
      }

      function listToArray(list) {
        var result = [];
        var count = 0;
        var xs = list;
        while (xs !== emptyList) {
          result[count++] = xs.head;
          xs = xs.tail;
        }
        return result;
      }

      return function (foldr, xs) {
        return listToArray(foldr(curryCons)(emptyList)(xs));
      };
    })();

    //------------------------------------------------------------------------------
    // Array size ------------------------------------------------------------------
    //------------------------------------------------------------------------------

    const length = function (xs) {
      return xs.length;
    };

    //------------------------------------------------------------------------------
    // Non-indexed reads -----------------------------------------------------------
    //------------------------------------------------------------------------------

    const unconsImpl = function (empty, next, xs) {
      return xs.length === 0 ? empty({}) : next(xs[0])(xs.slice(1));
    };

    //------------------------------------------------------------------------------
    // Indexed operations ----------------------------------------------------------
    //------------------------------------------------------------------------------

    const indexImpl = function (just, nothing, xs, i) {
      return i < 0 || i >= xs.length ? nothing :  just(xs[i]);
    };

    const findMapImpl = function (nothing, isJust, f, xs) {
      for (var i = 0; i < xs.length; i++) {
        var result = f(xs[i]);
        if (isJust(result)) return result;
      }
      return nothing;
    };

    const findIndexImpl = function (just, nothing, f, xs) {
      for (var i = 0, l = xs.length; i < l; i++) {
        if (f(xs[i])) return just(i);
      }
      return nothing;
    };

    const findLastIndexImpl = function (just, nothing, f, xs) {
      for (var i = xs.length - 1; i >= 0; i--) {
        if (f(xs[i])) return just(i);
      }
      return nothing;
    };

    const _insertAt = function (just, nothing, i, a, l) {
      if (i < 0 || i > l.length) return nothing;
      var l1 = l.slice();
      l1.splice(i, 0, a);
      return just(l1);
    };

    const _deleteAt = function (just, nothing, i, l) {
      if (i < 0 || i >= l.length) return nothing;
      var l1 = l.slice();
      l1.splice(i, 1);
      return just(l1);
    };

    const _updateAt = function (just, nothing, i, a, l) {
      if (i < 0 || i >= l.length) return nothing;
      var l1 = l.slice();
      l1[i] = a;
      return just(l1);
    };

    //------------------------------------------------------------------------------
    // Transformations -------------------------------------------------------------
    //------------------------------------------------------------------------------

    const reverse = function (l) {
      return l.slice().reverse();
    };

    const concat = function (xss) {
      if (xss.length <= 10000) {
        // This method is faster, but it crashes on big arrays.
        // So we use it when can and fallback to simple variant otherwise.
        return Array.prototype.concat.apply([], xss);
      }

      var result = [];
      for (var i = 0, l = xss.length; i < l; i++) {
        var xs = xss[i];
        for (var j = 0, m = xs.length; j < m; j++) {
          result.push(xs[j]);
        }
      }
      return result;
    };

    const filterImpl = function (f, xs) {
      return xs.filter(f);
    };

    const partitionImpl = function (f, xs) {
      var yes = [];
      var no  = [];
      for (var i = 0; i < xs.length; i++) {
        var x = xs[i];
        if (f(x))
          yes.push(x);
        else
          no.push(x);
      }
      return { yes: yes, no: no };
    };

    const scanlImpl = function (f, b, xs) {
      var len = xs.length;
      var acc = b;
      var out = new Array(len);
      for (var i = 0; i < len; i++) {
        acc = f(acc)(xs[i]);
        out[i] = acc;
      }
      return out;
    };

    const scanrImpl = function (f, b, xs) {
      var len = xs.length;
      var acc = b;
      var out = new Array(len);
      for (var i = len - 1; i >= 0; i--) {
        acc = f(xs[i])(acc);
        out[i] = acc;
      }
      return out;
    };

    //------------------------------------------------------------------------------
    // Sorting ---------------------------------------------------------------------
    //------------------------------------------------------------------------------

    const sortByImpl = (function () {
      function mergeFromTo(compare, fromOrdering, xs1, xs2, from, to) {
        var mid;
        var i;
        var j;
        var k;
        var x;
        var y;
        var c;

        mid = from + ((to - from) >> 1);
        if (mid - from > 1) mergeFromTo(compare, fromOrdering, xs2, xs1, from, mid);
        if (to - mid > 1) mergeFromTo(compare, fromOrdering, xs2, xs1, mid, to);

        i = from;
        j = mid;
        k = from;
        while (i < mid && j < to) {
          x = xs2[i];
          y = xs2[j];
          c = fromOrdering(compare(x)(y));
          if (c > 0) {
            xs1[k++] = y;
            ++j;
          }
          else {
            xs1[k++] = x;
            ++i;
          }
        }
        while (i < mid) {
          xs1[k++] = xs2[i++];
        }
        while (j < to) {
          xs1[k++] = xs2[j++];
        }
      }

      return function (compare, fromOrdering, xs) {
        var out;

        if (xs.length < 2) return xs;

        out = xs.slice(0);
        mergeFromTo(compare, fromOrdering, out, xs.slice(0), 0, xs.length);

        return out;
      };
    })();

    //------------------------------------------------------------------------------
    // Subarrays -------------------------------------------------------------------
    //------------------------------------------------------------------------------

    const sliceImpl = function (s, e, l) {
      return l.slice(s, e);
    };

    //------------------------------------------------------------------------------
    // Zipping ---------------------------------------------------------------------
    //------------------------------------------------------------------------------

    const zipWithImpl = function (f, xs, ys) {
      var l = xs.length < ys.length ? xs.length : ys.length;
      var result = new Array(l);
      for (var i = 0; i < l; i++) {
        result[i] = f(xs[i])(ys[i]);
      }
      return result;
    };

    //------------------------------------------------------------------------------
    // Folding ---------------------------------------------------------------------
    //------------------------------------------------------------------------------

    const anyImpl = function (p, xs) {
      var len = xs.length;
      for (var i = 0; i < len; i++) {
        if (p(xs[i])) return true;
      }
      return false;
    };

    const allImpl = function (p, xs) {
      var len = xs.length;
      for (var i = 0; i < len; i++) {
        if (!p(xs[i])) return false;
      }
      return true;
    };

    //------------------------------------------------------------------------------
    // Partial ---------------------------------------------------------------------
    //------------------------------------------------------------------------------

    const unsafeIndexImpl = function (xs, n) {
      return xs[n];
    };

    return { rangeImpl: rangeImpl, replicateImpl: replicateImpl, fromFoldableImpl: fromFoldableImpl, length: length, unconsImpl: unconsImpl, indexImpl: indexImpl, findMapImpl: findMapImpl, findIndexImpl: findIndexImpl, findLastIndexImpl: findLastIndexImpl, _insertAt: _insertAt, _deleteAt: _deleteAt, _updateAt: _updateAt, reverse: reverse, concat: concat, filterImpl: filterImpl, partitionImpl: partitionImpl, scanlImpl: scanlImpl, scanrImpl: scanrImpl, sortByImpl: sortByImpl, sliceImpl: sliceImpl, zipWithImpl: zipWithImpl, anyImpl: anyImpl, allImpl: allImpl, unsafeIndexImpl: unsafeIndexImpl };
  })();
  const unsafeIndex$u = (dict_0, $0, $1) => $0[$1];
  const unsafeIndex = ($a0) => ($a1) => ($a2) => unsafeIndex$u($a0, $a1, $a2);
  const toUnfoldable$u = (dict_0, xs) => {
    const len = xs.length;
    return dict_0.unfoldr((i) => {
      if (i < len) {
        return { _1: { _1: xs[i], _2: i + 1 | 0 } };
      }
      return $m$Data_Maybe.Nothing;
    })(0);
  };
  const toUnfoldable = ($a0) => ($a1) => toUnfoldable$u($a0, $a1);
  const fromFoldable = (dict_0) => {
    const $0 = dict_0.foldr;
    return ($1) => $foreign.fromFoldableImpl($0, $1);
  };
  const singleton = (a) => [a];
  const range$u = ($0, $1) => $foreign.rangeImpl($0, $1);
  const range = ($a0) => ($a1) => range$u($a0, $a1);
  const replicate$u = ($0, $1) => $foreign.replicateImpl($0, $1);
  const replicate = ($a0) => ($a1) => replicate$u($a0, $a1);
  const cons$u = (x, xs) => [x].concat(xs);
  const cons = ($a0) => ($a1) => cons$u($a0, $a1);
  const some = (dict_0) => {
    const $cse_1 = dict_0.Applicative0().Apply0();
    const $cse_2 = $cse_1.Functor0();
    return (dict_1) => (v) => $cse_1.apply($cse_2.map(cons)(v))(dict_1.defer((_unused15) => many(dict_0)(dict_1)(v)));
  };
  const many = (dict_0) => {
    const $cse_4 = dict_0.Plus1().Alt0();
    const $cse_5 = dict_0.Applicative0();
    return (dict_1) => (v) => $cse_4.alt(some(dict_0)(dict_1)(v))($cse_5.pure([]));
  };
  const $$null = (xs) => xs.length === 0;
  const snoc$u = (xs, x) => {
    const result = xs.slice();
    result.push(x);
    return result;
  };
  const snoc = ($a0) => ($a1) => snoc$u($a0, $a1);
  const findLastIndex$u = ($0, $1) => $foreign.findLastIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0, $1);
  const findLastIndex = ($a0) => ($a1) => findLastIndex$u($a0, $a1);
  const insertAt$u = ($0, $1, $2) => $foreign._insertAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0, $1, $2);
  const insertAt = ($a0) => ($a1) => ($a2) => insertAt$u($a0, $a1, $a2);
  const insertBy$u = (cmp, x, ys) => {
    const $0 = $foreign.findLastIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, (y) => cmp(x)(y) === 1 /* GT */, ys);
    const $1 = $foreign._insertAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0 === $m$Data_Maybe.Nothing ? 0 : $0._1 + 1 | 0, x, ys);
    if ($1 !== $m$Data_Maybe.Nothing) {
      return $1._1;
    }
    $runtime.fail();
  };
  const insertBy = ($a0) => ($a1) => ($a2) => insertBy$u($a0, $a1, $a2);
  const insert = (dict_0) => insertBy(dict_0.compare);
  const index$u = ($0, $1) => {
    if ($1 >= 0 && $1 < $0.length) {
      return { _1: $0[$1] };
    }
    return $m$Data_Maybe.Nothing;
  };
  const index = ($a0) => ($a1) => index$u($a0, $a1);
  const head = (xs) => {
    if (0 < xs.length) {
      return { _1: xs[0] };
    }
    return $m$Data_Maybe.Nothing;
  };
  const last = (xs) => {
    const $0 = xs.length - 1 | 0;
    if ($0 >= 0 && $0 < xs.length) {
      return { _1: xs[$0] };
    }
    return $m$Data_Maybe.Nothing;
  };
  const tail = ($0) => $foreign.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (_unused9) => (xs) => ({ _1: xs }), $0);
  const slice$u = ($0, $1, $2) => $2.slice($0, $1);
  const slice = ($a0) => ($a1) => ($a2) => slice$u($a0, $a1, $a2);
  const init = (xs) => {
    if (xs.length === 0) {
      return $m$Data_Maybe.Nothing;
    }
    return { _1: xs.slice(0, xs.length - 1 | 0) };
  };
  const uncons = ($0) => $foreign.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (x) => (xs) => ({ _1: { head: x, tail: xs } }), $0);
  const unsnoc = (xs) => {
    if (xs.length === 0) {
      const $0 = xs.length - 1 | 0;
      if ($0 >= 0 && $0 < xs.length) {
        return $m$Data_Maybe.Nothing;
      }
      return $m$Data_Maybe.Nothing;
    }
    const $0 = xs.slice(0, xs.length - 1 | 0);
    const $1 = xs.length - 1 | 0;
    if ($1 >= 0 && $1 < xs.length) {
      return { _1: { init: $0, last: xs[$1] } };
    }
    return $m$Data_Maybe.Nothing;
  };
  const findIndex$u = ($0, $1) => $foreign.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0, $1);
  const findIndex = ($a0) => ($a1) => findIndex$u($a0, $a1);
  const elemIndex$u = (dict_0, x) => findIndex(($w0) => dict_0.eq($w0)(x));
  const elemIndex = ($a0) => ($a1) => elemIndex$u($a0, $a1);
  const elem$u = (dict_0, a, arr) => {
    const $0 = $foreign.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, ($w0) => dict_0.eq($w0)(a), arr);
    if ($0 === $m$Data_Maybe.Nothing) {
      return false;
    }
    return true;
  };
  const elem = ($a0) => ($a1) => ($a2) => elem$u($a0, $a1, $a2);
  const notElem$u = (dict_0, a, arr) => {
    const $0 = $foreign.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, ($w0) => dict_0.eq($w0)(a), arr);
    if ($0 === $m$Data_Maybe.Nothing) {
      return true;
    }
    return false;
  };
  const notElem = ($a0) => ($a1) => ($a2) => notElem$u($a0, $a1, $a2);
  const elemLastIndex$u = (dict_0, x) => findLastIndex(($w0) => dict_0.eq($w0)(x));
  const elemLastIndex = ($a0) => ($a1) => elemLastIndex$u($a0, $a1);
  const find$u = (f, xs) => {
    const $0 = $foreign.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, f, xs);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { _1: xs[$0._1] };
    }
    return $m$Data_Maybe.Nothing;
  };
  const find = ($a0) => ($a1) => find$u($a0, $a1);
  const findMap$u = ($0, $1) => $foreign.findMapImpl($m$Data_Maybe.Nothing, $m$Data_Maybe.isJust, $0, $1);
  const findMap = ($a0) => ($a1) => findMap$u($a0, $a1);
  const deleteAt$u = ($0, $1) => $foreign._deleteAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0, $1);
  const deleteAt = ($a0) => ($a1) => deleteAt$u($a0, $a1);
  const updateAt$u = ($0, $1, $2) => $foreign._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0, $1, $2);
  const updateAt = ($a0) => ($a1) => ($a2) => updateAt$u($a0, $a1, $a2);
  const modifyAt$u = (i, f, xs) => {
    if (i >= 0 && i < xs.length) {
      return $foreign._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, i, f(xs[i]), xs);
    }
    return $m$Data_Maybe.Nothing;
  };
  const modifyAt = ($a0) => ($a1) => ($a2) => modifyAt$u($a0, $a1, $a2);
  const alterAt$u = (i, f, xs) => {
    if (i >= 0 && i < xs.length) {
      const $0 = f(xs[i]);
      if ($0 === $m$Data_Maybe.Nothing) {
        return $foreign._deleteAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, i, xs);
      }
      return $foreign._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, i, $0._1, xs);
    }
    return $m$Data_Maybe.Nothing;
  };
  const alterAt = ($a0) => ($a1) => ($a2) => alterAt$u($a0, $a1, $a2);
  const intersperse$u = (a, arr) => {
    const $0 = arr.length;
    if ($0 < 2) {
      return arr;
    }
    const out = [];
    out.push(arr[0]);
    for (let idx = 1, $end = $0; idx < $end; idx = idx + 1 | 0) {
      out.push(a);
      out.push(arr[idx]);
    }
    return out;
  };
  const intersperse = ($a0) => ($a1) => intersperse$u($a0, $a1);
  const concatMap$u = (b, a) => $m$Control_Bind.arrayBind(a)(b);
  const concatMap = ($a0) => ($a1) => concatMap$u($a0, $a1);
  const filter$u = ($0, $1) => {
    const $arr = $1;
    const $len = $arr.length;
    const $res = [];
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const $fe = $arr[$i];
      if ($0($fe)) {
        $res.push($fe);
      }
    }
    return $res;
  };
  const filter = ($a0) => ($a1) => filter$u($a0, $a1);
  const partition$u = ($0, $1) => $foreign.partitionImpl($0, $1);
  const partition = ($a0) => ($a1) => partition$u($a0, $a1);
  const splitAt$u = ($clause0, $clause1) => {
    if ($clause0 <= 0) {
      return { before: [], after: $clause1 };
    }
    return { before: $clause1.slice(0, $clause0), after: $clause1.slice($clause0, $clause1.length) };
  };
  const splitAt = ($a0) => ($a1) => splitAt$u($a0, $a1);
  const mapMaybe$u = (f, a) => $m$Control_Bind.arrayBind(a)((x) => {
    const $0 = f(x);
    if ($0 === $m$Data_Maybe.Nothing) {
      return [];
    }
    return [$0._1];
  });
  const mapMaybe = ($a0) => ($a1) => mapMaybe$u($a0, $a1);
  const filterA = (dict_0) => {
    const $cse_9 = dict_0.Apply0().Functor0();
    return (p) => {
      const $cse_0 = dict_0.Apply0();
      const $0 = $cse_9.map(mapMaybe((_arg18) => {
        if (_arg18._2) {
          return { _1: _arg18._1 };
        }
        if (!_arg18._2) {
          return $m$Data_Maybe.Nothing;
        }
        $runtime.fail();
      }));
      return (x) => $0($m$Data_Traversable.traverseArrayImpl($cse_0.apply)($cse_0.Functor0().map)(dict_0.pure)((x$1) => $cse_9.map($m$Data_Tuple.Tuple(x$1))(p(x$1)))(x));
    };
  };
  const catMaybes = /*#__PURE__*/ mapMaybe((x) => x);
  const mapWithIndex = $m$Data_FunctorWithIndex.mapWithIndexArray;
  const updateAtIndices$u = (dict_0, us, xs) => {
    const result = xs.slice();
    dict_0.foldr((x) => {
      const $0 = x._2;
      const $1 = x._1;
      return (b) => () => {
        if ($1 >= 0 && $1 < result.length) {
          result[$1] = $0;
        }
        const f$p = (x$1) => x$1;
        const a$p = b();
        return f$p(a$p);
      };
    })(() => undefined)(us)();
    return result;
  };
  const updateAtIndices = ($a0) => ($a1) => ($a2) => updateAtIndices$u($a0, $a1, $a2);
  const modifyAtIndices$u = (dict_0, is, f, xs) => {
    const result = xs.slice();
    dict_0.foldr((x) => {
      const $0 = $m$Data_$$Array_ST.modify(x)(f)(result);
      return (b) => () => {
        $0();
        const f$p = (x$1) => x$1;
        const a$p = b();
        return f$p(a$p);
      };
    })(() => undefined)(is)();
    return result;
  };
  const modifyAtIndices = ($a0) => ($a1) => ($a2) => ($a3) => modifyAtIndices$u($a0, $a1, $a2, $a3);
  const foldl = $m$Data_Foldable.foldlArray;
  const foldr = $m$Data_Foldable.foldrArray;
  const foldMap = (dict_0) => {
    const $cse_0 = dict_0.Semigroup0();
    const $cse_1 = dict_0.mempty;
    return (f) => $m$Data_Foldable.foldrArray((x) => (acc) => $cse_0.append(f(x))(acc))($cse_1);
  };
  const fold = (dict_0) => {
    const $cse_0 = dict_0.Semigroup0();
    return $m$Data_Foldable.foldrArray((x) => (acc) => $cse_0.append(x)(acc))(dict_0.mempty);
  };
  const intercalate = (dict_0) => {
    const $cse_17 = dict_0.Semigroup0();
    const $cse_18 = dict_0.mempty;
    return (sep) => (xs) => (() => {
      const $arr = xs;
      const $len = $arr.length;
      let $acc = { init: true, acc: $cse_18 };
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const $clause0 = $acc;
        const $clause1 = $arr[$i];
        if ($clause0.init) {
          $acc = { init: false, acc: $clause1 };
        } else {
          $acc = { init: false, acc: $cse_17.append($clause0.acc)($cse_17.append(sep)($clause1)) };
        }
      }
      return $acc;
    })().acc;
  };
  const transpose = (xs) => {
    const go$a0$copy = 0;
    const go$a1$copy = [];
    let go$a0 = go$a0$copy, go$a1 = go$a1$copy;
    while (true) {
      const idx = go$a0, allArrays = go$a1;
      const $arr = xs;
      const $len = $arr.length;
      let $acc = $m$Data_Maybe.Nothing;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const nextArr = $arr[$i];
        if (idx >= 0 && idx < nextArr.length) {
          const $0 = nextArr[idx];
          if (acc$1 === $m$Data_Maybe.Nothing) {
            $acc = { _1: [$0] };
          } else {
            $acc = { _1: snoc$u(acc$1._1, $0) };
          }
        } else {
          $acc = acc$1;
        }
      }
      const $0 = $acc;
      if ($0 === $m$Data_Maybe.Nothing) {
        return allArrays;
      }
      go$a0 = idx + 1 | 0;
      go$a1 = snoc$u(allArrays, $0._1);
    }
  };
  const scanl$u = ($0, $1, $2) => $foreign.scanlImpl($0, $1, $2);
  const scanl = ($a0) => ($a1) => ($a2) => scanl$u($a0, $a1, $a2);
  const scanr$u = ($0, $1, $2) => $foreign.scanrImpl($0, $1, $2);
  const scanr = ($a0) => ($a1) => ($a2) => scanr$u($a0, $a1, $a2);
  const sortBy$u = (comp, $0) => {
    const $xs = $0;
    if ($xs.length < 2) {
      return $xs;
    }
    const $cmpFn = ($sa, $sb) => {
      const $sc = comp($sa)($sb);
      return $sc === 0 ? -1 : $sc === 2 ? 0 : 1;
    };
    if ($xs.includes(undefined)) {
      return $xs.map(($sv) => [$sv]).sort(($sa1, $sb1) => $cmpFn($sa1[0], $sb1[0])).map(($sv1) => $sv1[0]);
    }
    return $xs.slice().sort($cmpFn);
  };
  const sortBy = ($a0) => ($a1) => sortBy$u($a0, $a1);
  const sort$u = (dict_0, xs) => {
    const $xs1 = xs;
    if ($xs1.length < 2) {
      return $xs1;
    }
    const $cmp = dict_0.compare;
    const $cmpFn = ($sa, $sb) => {
      const $sc = $cmp($sa)($sb);
      return $sc === 0 ? -1 : $sc === 2 ? 0 : 1;
    };
    if ($xs1.includes(undefined)) {
      return $xs1.map(($sv) => [$sv]).sort(($sa1, $sb1) => $cmpFn($sa1[0], $sb1[0])).map(($sv1) => $sv1[0]);
    }
    return $xs1.slice().sort($cmpFn);
  };
  const sort = ($a0) => ($a1) => sort$u($a0, $a1);
  const sortWith$u = (dict_0, f) => sortBy((x) => (y) => dict_0.compare(f(x))(f(y)));
  const sortWith = ($a0) => ($a1) => sortWith$u($a0, $a1);
  const take$u = (n, xs) => {
    if (n < 1) {
      return [];
    }
    return xs.slice(0, n);
  };
  const take = ($a0) => ($a1) => take$u($a0, $a1);
  const drop$u = (n, xs) => {
    if (n < 1) {
      return xs;
    }
    return xs.slice(n, xs.length);
  };
  const drop = ($a0) => ($a1) => drop$u($a0, $a1);
  const takeEnd$u = (n, xs) => {
    const $0 = xs.length - n | 0;
    if ($0 < 1) {
      return xs;
    }
    return xs.slice($0, xs.length);
  };
  const takeEnd = ($a0) => ($a1) => takeEnd$u($a0, $a1);
  const span$u = (p, arr) => {
    const go = (go$a0$copy) => {
      let go$a0 = go$a0$copy;
      while (true) {
        const i = go$a0;
        if (i >= 0 && i < arr.length) {
          if (p(arr[i])) {
            go$a0 = i + 1 | 0;
            continue;
          }
          return { _1: i };
        }
        return $m$Data_Maybe.Nothing;
      }
    };
    const breakIndex = go(0);
    if (breakIndex !== $m$Data_Maybe.Nothing) {
      if (breakIndex._1 === 0) {
        return { init: [], rest: arr };
      }
      return { init: arr.slice(0, breakIndex._1), rest: arr.slice(breakIndex._1, arr.length) };
    }
    return { init: arr, rest: [] };
  };
  const span = ($a0) => ($a1) => span$u($a0, $a1);
  const takeWhile$u = (p, xs) => span$u(p, xs).init;
  const takeWhile = ($a0) => ($a1) => takeWhile$u($a0, $a1);
  const dropEnd$u = (n, xs) => {
    const $0 = xs.length - n | 0;
    if ($0 < 1) {
      return [];
    }
    return xs.slice(0, $0);
  };
  const dropEnd = ($a0) => ($a1) => dropEnd$u($a0, $a1);
  const dropWhile$u = (p, xs) => span$u(p, xs).rest;
  const dropWhile = ($a0) => ($a1) => dropWhile$u($a0, $a1);
  const groupBy$u = (op, xs) => {
    const result = [];
    const $0$i0 = { value: 0 };
    const iter = { _1: ($w0) => {
      if ($w0 >= 0 && $w0 < xs.length) {
        return { _1: xs[$w0] };
      }
      return $m$Data_Maybe.Nothing;
    }, _2: $0$i0 };
    let $$break = false;
    while (!$$break) {
      const i = iter._2.value;
      const $0 = iter._2.value;
      iter._2.value = $0 + 1 | 0;
      const mx = iter._1(i);
      if (mx !== $m$Data_Maybe.Nothing) {
        const sub = [];
        sub.push(mx._1);
        $m$Data_$$Array_ST_Iterator.pushWhile$e(op(mx._1), iter, sub);
        result.push(sub);
        continue;
      }
      $$break = true;
    }
    return result;
  };
  const groupBy = ($a0) => ($a1) => groupBy$u($a0, $a1);
  const group$u = (dict_0, xs) => groupBy$u(dict_0.eq, xs);
  const group = ($a0) => ($a1) => group$u($a0, $a1);
  const groupAllBy$u = (cmp, x) => {
    const $0 = (() => {
      const $xs = x;
      if ($xs.length < 2) {
        return $xs;
      }
      const $cmpFn = ($sa, $sb) => {
        const $sc = cmp($sa)($sb);
        return $sc === 0 ? -1 : $sc === 2 ? 0 : 1;
      };
      if ($xs.includes(undefined)) {
        return $xs.map(($sv) => [$sv]).sort(($sa1, $sb1) => $cmpFn($sa1[0], $sb1[0])).map(($sv1) => $sv1[0]);
      }
      return $xs.slice().sort($cmpFn);
    })();
    const result = [];
    const $1$i1 = { value: 0 };
    const iter = { _1: ($w0) => {
      if ($w0 >= 0 && $w0 < $0.length) {
        return { _1: $0[$w0] };
      }
      return $m$Data_Maybe.Nothing;
    }, _2: $1$i1 };
    let $$break = false;
    while (!$$break) {
      const i = iter._2.value;
      const $1$i0 = iter._2.value;
      iter._2.value = $1$i0 + 1 | 0;
      const mx = iter._1(i);
      if (mx !== $m$Data_Maybe.Nothing) {
        const sub = [];
        sub.push(mx._1);
        $m$Data_$$Array_ST_Iterator.pushWhile$e((y) => cmp(mx._1)(y) === 2 /* EQ */, iter, sub);
        result.push(sub);
        continue;
      }
      $$break = true;
    }
    return result;
  };
  const groupAllBy = ($a0) => ($a1) => groupAllBy$u($a0, $a1);
  const groupAll = (dict_0) => groupAllBy(dict_0.compare);
  const nubBy$u = (comp, xs) => {
    const indexedAndSorted = (() => {
      const $arr = xs;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = { _1: $i, _2: $arr[$i] };
      }
      const $xs1 = $res;
      if ($xs1.length < 2) {
        return $xs1;
      }
      const $cmpFn = ($sa, $sb) => {
        const x = $sa;
        const y = $sb;
        const $sc = comp(x._2)(y._2);
        return $sc === 0 ? -1 : $sc === 2 ? 0 : 1;
      };
      if ($xs1.includes(undefined)) {
        return $xs1.map(($sv) => [$sv]).sort(($sa1, $sb1) => $cmpFn($sa1[0], $sb1[0])).map(($sv1) => $sv1[0]);
      }
      return $xs1.slice().sort($cmpFn);
    })();
    if (0 < indexedAndSorted.length) {
      const $0 = indexedAndSorted[0];
      const $arr = (() => {
        const result = [$0];
        const $arr = indexedAndSorted;
        for (let $i = 0, $len = $arr.length; $i < $len; $i = $i + 1) {
          const _arg41 = $arr[$i];
          if (!(comp((() => {
            const $1 = result.length - 1 | 0;
            if ($1 >= 0 && $1 < result.length) {
              return result[$1]._2;
            }
            $runtime.fail();
          })())(_arg41._2) === 2 /* EQ */)) {
            result.push(_arg41);
          }
        }
        const $xs1 = result;
        if ($xs1.length < 2) {
          return $xs1;
        }
        const $cmpFn = ($sa, $sb) => {
          const x = $sa;
          const y = $sb;
          const $sc = (() => {
            const $1 = x._1;
            const $2 = y._1;
            if ($1 < $2) {
              return $m$Data_Ordering.LT;
            }
            if ($1 === $2) {
              return $m$Data_Ordering.EQ;
            }
            return $m$Data_Ordering.GT;
          })();
          return $sc === 0 ? -1 : $sc === 2 ? 0 : 1;
        };
        if ($xs1.includes(undefined)) {
          return $xs1.map(($sv) => [$sv]).sort(($sa1, $sb1) => $cmpFn($sa1[0], $sb1[0])).map(($sv1) => $sv1[0]);
        }
        return $xs1.slice().sort($cmpFn);
      })();
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $m$Data_Tuple.snd($arr[$i]);
      }
      return $res;
    }
    return [];
  };
  const nubBy = ($a0) => ($a1) => nubBy$u($a0, $a1);
  const nub = (dict_0) => nubBy(dict_0.compare);
  const any$u = ($0, $1) => {
    const $arr = $1;
    const $len = $arr.length;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      if ($0($arr[$i])) {
        return true;
      }
    }
    return false;
  };
  const any = ($a0) => ($a1) => any$u($a0, $a1);
  const nubByEq$u = (eq, xs) => {
    const arr = [];
    const $arr1 = xs;
    for (let $i = 0, $len = $arr1.length; $i < $len; $i = $i + 1) {
      const x = $arr1[$i];
      if (!(() => {
        const $arr2 = arr;
        const $len1 = $arr2.length;
        for (let $i1 = 0; $i1 < $len1; $i1 = $i1 + 1) {
          const $w0 = $arr2[$i1];
          if (eq($w0)(x)) {
            return true;
          }
        }
        return false;
      })()) {
        arr.push(x);
      }
    }
    return arr;
  };
  const nubByEq = ($a0) => ($a1) => nubByEq$u($a0, $a1);
  const nubEq = (dict_0) => nubByEq(dict_0.eq);
  const deleteBy$u = ($clause0, $clause1, $clause2) => {
    if ($clause2.length === 0) {
      return [];
    }
    const $0 = $foreign.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $clause0($clause1), $clause2);
    if ($0 === $m$Data_Maybe.Nothing) {
      return $clause2;
    }
    const $1 = $foreign._deleteAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0._1, $clause2);
    if ($1 !== $m$Data_Maybe.Nothing) {
      return $1._1;
    }
    $runtime.fail();
  };
  const deleteBy = ($a0) => ($a1) => ($a2) => deleteBy$u($a0, $a1, $a2);
  const unionBy$u = (eq, xs, ys) => xs.concat((() => {
    const $arr = xs;
    const $len = $arr.length;
    let $acc = nubByEq$u(eq, ys);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const b = $acc;
      const a = $arr[$i];
      $acc = deleteBy$u(eq, a, b);
    }
    return $acc;
  })());
  const unionBy = ($a0) => ($a1) => ($a2) => unionBy$u($a0, $a1, $a2);
  const union = (dict_0) => unionBy(dict_0.eq);
  const $$delete = (dict_0) => deleteBy(dict_0.eq);
  const difference = (dict_0) => $m$Data_Foldable.foldrArray($$delete(dict_0));
  const intersectBy$u = (eq, xs, ys) => {
    const $arr = xs;
    const $len = $arr.length;
    const $res = [];
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const $fe = $arr[$i];
      const x = $fe;
      if ((() => {
        const $0 = $foreign.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, eq(x), ys);
        if ($0 === $m$Data_Maybe.Nothing) {
          return false;
        }
        return true;
      })()) {
        $res.push($fe);
      }
    }
    return $res;
  };
  const intersectBy = ($a0) => ($a1) => ($a2) => intersectBy$u($a0, $a1, $a2);
  const intersect = (dict_0) => intersectBy(dict_0.eq);
  const zipWith$u = ($0, $1, $2) => {
    const $xs = $1;
    const $ys = $2;
    const $len = $xs.length < $ys.length ? $xs.length : $ys.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      $res[$i] = $0($xs[$i])($ys[$i]);
    }
    return $res;
  };
  const zipWith = ($a0) => ($a1) => ($a2) => zipWith$u($a0, $a1, $a2);
  const zipWithA$u = (dict_0, f, xs, ys) => {
    const $cse_0 = dict_0.Apply0();
    return $m$Data_Traversable.traverseArrayImpl($cse_0.apply)($cse_0.Functor0().map)(dict_0.pure)((x) => x)((() => {
      const $xs1 = xs;
      const $ys1 = ys;
      const $len = $xs1.length < $ys1.length ? $xs1.length : $ys1.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = f($xs1[$i])($ys1[$i]);
      }
      return $res;
    })());
  };
  const zipWithA = ($a0) => ($a1) => ($a2) => ($a3) => zipWithA$u($a0, $a1, $a2, $a3);
  const zip = /*#__PURE__*/ zipWith($m$Data_Tuple.Tuple);
  const unzip = (xs) => {
    const fsts = [];
    const snds = [];
    const $0$i0 = { value: 0 };
    const iter$p0 = $0$i0;
    let $$break = false;
    while (!$$break) {
      const i = iter$p0.value;
      const $0 = iter$p0.value;
      iter$p0.value = $0 + 1 | 0;
      const mx = (($w0) => {
        if ($w0 >= 0 && $w0 < xs.length) {
          return { _1: xs[$w0] };
        }
        return $m$Data_Maybe.Nothing;
      })(i);
      if (mx !== $m$Data_Maybe.Nothing) {
        fsts.push(mx._1._1);
        snds.push(mx._1._2);
        continue;
      }
      $$break = true;
    }
    return { _1: fsts, _2: snds };
  };
  const all$u = ($0, $1) => {
    const $arr = $1;
    const $len = $arr.length;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      if (!$0($arr[$i])) {
        return false;
      }
    }
    return true;
  };
  const all = ($a0) => ($a1) => all$u($a0, $a1);
  const foldM = (dict_0) => {
    const $cse_10 = dict_0.Applicative0();
    const $cse_11 = dict_0.Bind1();
    return (f) => (b) => ($0) => $foreign.unconsImpl((_unused6) => $cse_10.pure(b), (a) => (as) => $cse_11.bind(f(b)(a))((b$p) => foldM(dict_0)(f)(b$p)(as)), $0);
  };
  const foldRecM = (dict_0) => {
    const $cse_12 = dict_0.Monad0();
    const $cse_13 = $cse_12.Applicative0();
    const $cse_14 = $cse_12.Bind1();
    return (f) => (b) => (array) => dict_0.tailRecM((o) => {
      const $0 = o.b;
      if ($0 >= array.length) {
        return $cse_13.pure({ tag: 1 /* Done */, _1: o.a });
      }
      return $cse_14.bind(f(o.a)(array[$0]))((res$p) => $cse_13.pure({ tag: 0 /* Loop */, _1: { a: res$p, b: $0 + 1 | 0 } }));
    })({ a: b, b: 0 });
  };
  return { unsafeIndex: unsafeIndex, toUnfoldable: toUnfoldable, fromFoldable: fromFoldable, singleton: singleton, range: range, replicate: replicate, cons: cons, some: some, many: many, $$null: $$null, snoc: snoc, findLastIndex: findLastIndex, insertAt: insertAt, insertBy: insertBy, insert: insert, index: index, head: head, last: last, tail: tail, slice: slice, init: init, uncons: uncons, unsnoc: unsnoc, findIndex: findIndex, elemIndex: elemIndex, elem: elem, notElem: notElem, elemLastIndex: elemLastIndex, find: find, findMap: findMap, deleteAt: deleteAt, updateAt: updateAt, modifyAt: modifyAt, alterAt: alterAt, intersperse: intersperse, concatMap: concatMap, filter: filter, partition: partition, splitAt: splitAt, mapMaybe: mapMaybe, filterA: filterA, catMaybes: catMaybes, mapWithIndex: mapWithIndex, updateAtIndices: updateAtIndices, modifyAtIndices: modifyAtIndices, foldl: foldl, foldr: foldr, foldMap: foldMap, fold: fold, intercalate: intercalate, transpose: transpose, scanl: scanl, scanr: scanr, sortBy: sortBy, sort: sort, sortWith: sortWith, take: take, drop: drop, takeEnd: takeEnd, span: span, takeWhile: takeWhile, dropEnd: dropEnd, dropWhile: dropWhile, groupBy: groupBy, group: group, groupAllBy: groupAllBy, groupAll: groupAll, nubBy: nubBy, nub: nub, any: any, nubByEq: nubByEq, nubEq: nubEq, deleteBy: deleteBy, unionBy: unionBy, union: union, $$delete: $$delete, difference: difference, intersectBy: intersectBy, intersect: intersect, zipWith: zipWith, zipWithA: zipWithA, zip: zip, unzip: unzip, all: all, foldM: foldM, foldRecM: foldRecM, unsafeIndex$u: unsafeIndex$u, toUnfoldable$u: toUnfoldable$u, range$u: range$u, replicate$u: replicate$u, cons$u: cons$u, snoc$u: snoc$u, findLastIndex$u: findLastIndex$u, insertAt$u: insertAt$u, insertBy$u: insertBy$u, index$u: index$u, slice$u: slice$u, findIndex$u: findIndex$u, elemIndex$u: elemIndex$u, elem$u: elem$u, notElem$u: notElem$u, elemLastIndex$u: elemLastIndex$u, find$u: find$u, findMap$u: findMap$u, deleteAt$u: deleteAt$u, updateAt$u: updateAt$u, modifyAt$u: modifyAt$u, alterAt$u: alterAt$u, intersperse$u: intersperse$u, concatMap$u: concatMap$u, filter$u: filter$u, partition$u: partition$u, splitAt$u: splitAt$u, mapMaybe$u: mapMaybe$u, updateAtIndices$u: updateAtIndices$u, modifyAtIndices$u: modifyAtIndices$u, scanl$u: scanl$u, scanr$u: scanr$u, sortBy$u: sortBy$u, sort$u: sort$u, sortWith$u: sortWith$u, take$u: take$u, drop$u: drop$u, takeEnd$u: takeEnd$u, span$u: span$u, takeWhile$u: takeWhile$u, dropEnd$u: dropEnd$u, dropWhile$u: dropWhile$u, groupBy$u: groupBy$u, group$u: group$u, groupAllBy$u: groupAllBy$u, nubBy$u: nubBy$u, any$u: any$u, nubByEq$u: nubByEq$u, deleteBy$u: deleteBy$u, unionBy$u: unionBy$u, intersectBy$u: intersectBy$u, zipWith$u: zipWith$u, zipWithA$u: zipWithA$u, all$u: all$u, _deleteAt: $foreign._deleteAt, _insertAt: $foreign._insertAt, _updateAt: $foreign._updateAt, allImpl: $foreign.allImpl, anyImpl: $foreign.anyImpl, concat: $foreign.concat, filterImpl: $foreign.filterImpl, findIndexImpl: $foreign.findIndexImpl, findLastIndexImpl: $foreign.findLastIndexImpl, findMapImpl: $foreign.findMapImpl, fromFoldableImpl: $foreign.fromFoldableImpl, indexImpl: $foreign.indexImpl, length: $foreign.length, partitionImpl: $foreign.partitionImpl, rangeImpl: $foreign.rangeImpl, replicateImpl: $foreign.replicateImpl, reverse: $foreign.reverse, scanlImpl: $foreign.scanlImpl, scanrImpl: $foreign.scanrImpl, sliceImpl: $foreign.sliceImpl, sortByImpl: $foreign.sortByImpl, unconsImpl: $foreign.unconsImpl, unsafeIndexImpl: $foreign.unsafeIndexImpl, zipWithImpl: $foreign.zipWithImpl };
})();

const $m$Data_Enum = (() => {
  const $foreign = (() => {
    function toCharCode(c) {
      return c.charCodeAt(0);
    }

    function fromCharCode(c) {
      return String.fromCharCode(c);
    }

    return { toCharCode: toCharCode, fromCharCode: fromCharCode };
  })();
  const succ = (dict) => dict.succ;
  const pred = (dict) => dict.pred;
  const cardinality = (dict) => dict.cardinality;
  const toEnum = (dict) => dict.toEnum;
  const fromEnum = (dict) => dict.fromEnum;
  const Cardinality = (x) => x;
  const enumBoolean = { succ: ($clause0) => {
    if (!$clause0) {
      return { _1: true };
    }
    return $m$Data_Maybe.Nothing;
  }, pred: ($clause0) => {
    if ($clause0) {
      return { _1: false };
    }
    return $m$Data_Maybe.Nothing;
  }, Ord0: ($__unused) => $m$Data_Ord.ordBoolean };
  const enumInt = { succ: (n) => {
    if (n < 2147483647) {
      return { _1: n + 1 | 0 };
    }
    return $m$Data_Maybe.Nothing;
  }, pred: (n) => {
    if (n > -2147483648) {
      return { _1: n - 1 | 0 };
    }
    return $m$Data_Maybe.Nothing;
  }, Ord0: ($__unused) => $m$Data_Ord.ordInt };
  const charToEnum = ($clause0) => {
    if ($clause0 >= 0 && $clause0 <= 65535) {
      return { _1: String.fromCharCode($clause0) };
    }
    return $m$Data_Maybe.Nothing;
  };
  const defaultPred$u = (toEnum$p, fromEnum$p, a) => toEnum$p(fromEnum$p(a) - 1 | 0);
  const defaultPred = ($a0) => ($a1) => ($a2) => defaultPred$u($a0, $a1, $a2);
  const defaultSucc$u = (toEnum$p, fromEnum$p, a) => toEnum$p(fromEnum$p(a) + 1 | 0);
  const defaultSucc = ($a0) => ($a1) => ($a2) => defaultSucc$u($a0, $a1, $a2);
  const enumChar = { succ: (a) => {
    const $0 = a.charCodeAt(0) + 1 | 0;
    if ($0 >= 0 && $0 <= 65535) {
      return { _1: String.fromCharCode($0) };
    }
    return $m$Data_Maybe.Nothing;
  }, pred: (a) => {
    const $0 = a.charCodeAt(0) - 1 | 0;
    if ($0 >= 0 && $0 <= 65535) {
      return { _1: String.fromCharCode($0) };
    }
    return $m$Data_Maybe.Nothing;
  }, Ord0: ($__unused) => $m$Data_Ord.ordChar };
  const enumUnit = { succ: (_unused0) => $m$Data_Maybe.Nothing, pred: (_unused0) => $m$Data_Maybe.Nothing, Ord0: ($__unused) => $m$Data_Ord.ordUnit };
  const enumOrdering = { succ: ($clause0) => {
    if ($clause0 === 0 /* LT */) {
      return { _1: $m$Data_Ordering.EQ };
    }
    if ($clause0 === 2 /* EQ */) {
      return { _1: $m$Data_Ordering.GT };
    }
    if ($clause0 === 1 /* GT */) {
      return $m$Data_Maybe.Nothing;
    }
    $runtime.fail();
  }, pred: ($clause0) => {
    if ($clause0 === 0 /* LT */) {
      return $m$Data_Maybe.Nothing;
    }
    if ($clause0 === 2 /* EQ */) {
      return { _1: $m$Data_Ordering.LT };
    }
    if ($clause0 === 1 /* GT */) {
      return { _1: $m$Data_Ordering.EQ };
    }
    $runtime.fail();
  }, Ord0: ($__unused) => $m$Data_Ord.ordOrdering };
  const enumMaybe = (dict_0) => {
    const $cse_4 = dict_0.Bounded0();
    const $cse_5 = $cse_4.bottom;
    const $cse_6 = dict_0.Enum1();
    const $0 = $cse_4.Ord0();
    const $1 = $0.Eq0();
    const $cse_4$1 = { eq: ($x) => ($y) => {
      if ($x === $m$Data_Maybe.Nothing) {
        return $y === $m$Data_Maybe.Nothing;
      }
      return $x !== $m$Data_Maybe.Nothing && ($y !== $m$Data_Maybe.Nothing && $1.eq($x._1)($y._1));
    } };
    const $cse_8 = { compare: ($x) => ($y) => {
      if ($x === $m$Data_Maybe.Nothing) {
        if ($y === $m$Data_Maybe.Nothing) {
          return $m$Data_Ordering.EQ;
        }
        return $m$Data_Ordering.LT;
      }
      if ($y === $m$Data_Maybe.Nothing) {
        return $m$Data_Ordering.GT;
      }
      if ($x !== $m$Data_Maybe.Nothing && $y !== $m$Data_Maybe.Nothing) {
        const $2 = $0.compare($x._1)($y._1);
        if ($2 === 2 /* EQ */) {
          return $m$Data_Ordering.EQ;
        }
        return $2;
      }
      $runtime.fail();
    }, Eq0: ($__unused) => $cse_4$1 };
    return { succ: ($clause0) => {
      if ($clause0 === $m$Data_Maybe.Nothing) {
        return { _1: { _1: $cse_5 } };
      }
      const $2 = $cse_6.succ($clause0._1);
      if ($2 !== $m$Data_Maybe.Nothing) {
        return { _1: $2 };
      }
      return $m$Data_Maybe.Nothing;
    }, pred: ($clause0) => {
      if ($clause0 === $m$Data_Maybe.Nothing) {
        return $m$Data_Maybe.Nothing;
      }
      return { _1: $cse_6.pred($clause0._1) };
    }, Ord0: ($__unused) => $cse_8 };
  };
  const enumEither = (dict_0) => {
    const $cse_11 = dict_0.Enum1();
    const $cse_13 = dict_0.Bounded0();
    const $cse_14 = $cse_13.top;
    const $cse_16 = $m$Data_Either.ordEither($cse_13.Ord0());
    return (dict_1) => {
      const $cse_9 = dict_1.Bounded0();
      const $cse_10 = $cse_9.bottom;
      const $cse_12 = dict_1.Enum1();
      const $cse_18 = $cse_16($cse_9.Ord0());
      return { succ: ($clause0) => {
        if ($clause0.tag === 0 /* Left */) {
          const $0 = $cse_11.succ($clause0._1);
          if ($0 === $m$Data_Maybe.Nothing) {
            return { _1: { tag: 1 /* Right */, _1: $cse_10 } };
          }
          return { _1: { tag: 0 /* Left */, _1: $0._1 } };
        }
        if ($clause0.tag === 1 /* Right */) {
          const $0 = $cse_12.succ($clause0._1);
          if ($0 === $m$Data_Maybe.Nothing) {
            return $m$Data_Maybe.Nothing;
          }
          return { _1: { tag: 1 /* Right */, _1: $0._1 } };
        }
        $runtime.fail();
      }, pred: ($clause0) => {
        if ($clause0.tag === 0 /* Left */) {
          const $0 = $cse_11.pred($clause0._1);
          if ($0 === $m$Data_Maybe.Nothing) {
            return $m$Data_Maybe.Nothing;
          }
          return { _1: { tag: 0 /* Left */, _1: $0._1 } };
        }
        if ($clause0.tag === 1 /* Right */) {
          const $0 = $cse_12.pred($clause0._1);
          if ($0 === $m$Data_Maybe.Nothing) {
            return { _1: { tag: 0 /* Left */, _1: $cse_14 } };
          }
          return { _1: { tag: 1 /* Right */, _1: $0._1 } };
        }
        $runtime.fail();
      }, Ord0: ($__unused) => $cse_18 };
    };
  };
  const enumTuple = (dict_0) => {
    const $cse_24 = $m$Data_Tuple.ordTuple(dict_0.Ord0());
    return (dict_1) => {
      const $cse_19 = dict_1.Bounded0();
      const $cse_20 = $cse_19.bottom;
      const $cse_21 = dict_1.Enum1();
      const $cse_22 = $cse_19.top;
      const $cse_26 = $cse_24($cse_19.Ord0());
      return { succ: (_arg0) => {
        const $0 = dict_0.succ(_arg0._1);
        const $1 = $0 !== $m$Data_Maybe.Nothing ? { _1: { _1: $0._1, _2: $cse_20 } } : $m$Data_Maybe.Nothing;
        const $2 = $cse_21.succ(_arg0._2);
        if ($2 === $m$Data_Maybe.Nothing) {
          return $1;
        }
        return { _1: { _1: _arg0._1, _2: $2._1 } };
      }, pred: (_arg0) => {
        const $0 = dict_0.pred(_arg0._1);
        const $1 = $0 !== $m$Data_Maybe.Nothing ? { _1: { _1: $0._1, _2: $cse_22 } } : $m$Data_Maybe.Nothing;
        const $2 = $cse_21.pred(_arg0._2);
        if ($2 === $m$Data_Maybe.Nothing) {
          return $1;
        }
        return { _1: { _1: _arg0._1, _2: $2._1 } };
      }, Ord0: ($__unused) => $cse_26 };
    };
  };
  const boundedEnumBoolean = { cardinality: 2, toEnum: ($clause0) => {
    if ($clause0 === 0) {
      return { _1: false };
    }
    if ($clause0 === 1) {
      return { _1: true };
    }
    return $m$Data_Maybe.Nothing;
  }, fromEnum: ($clause0) => {
    if (!$clause0) {
      return 0;
    }
    if ($clause0) {
      return 1;
    }
    $runtime.fail();
  }, Bounded0: ($__unused) => $m$Data_Bounded.boundedBoolean, Enum1: ($__unused) => enumBoolean };
  const boundedEnumChar = { cardinality: 65535, toEnum: charToEnum, fromEnum: $foreign.toCharCode, Bounded0: ($__unused) => $m$Data_Bounded.boundedChar, Enum1: ($__unused) => enumChar };
  const boundedEnumUnit = { cardinality: 1, toEnum: ($clause0) => {
    if ($clause0 === 0) {
      return { _1: undefined };
    }
    return $m$Data_Maybe.Nothing;
  }, fromEnum: (_unused0) => 0, Bounded0: ($__unused) => $m$Data_Bounded.boundedUnit, Enum1: ($__unused) => enumUnit };
  const boundedEnumOrdering = { cardinality: 3, toEnum: ($clause0) => {
    if ($clause0 === 0) {
      return { _1: $m$Data_Ordering.LT };
    }
    if ($clause0 === 1) {
      return { _1: $m$Data_Ordering.EQ };
    }
    if ($clause0 === 2) {
      return { _1: $m$Data_Ordering.GT };
    }
    return $m$Data_Maybe.Nothing;
  }, fromEnum: ($clause0) => {
    if ($clause0 === 0 /* LT */) {
      return 0;
    }
    if ($clause0 === 2 /* EQ */) {
      return 1;
    }
    if ($clause0 === 1 /* GT */) {
      return 2;
    }
    $runtime.fail();
  }, Bounded0: ($__unused) => $m$Data_Bounded.boundedOrdering, Enum1: ($__unused) => enumOrdering };
  const showCardinality = { show: (_arg0) => "(Cardinality " + _arg0 + ")" };
  const newtypeCardinality = { Coercible0: ($__unused) => undefined };
  const eqCardinality = $m$Data_Eq.eqInt;
  const ordCardinality = $m$Data_Ord.ordInt;
  const toEnumWithDefaults = (dict_0) => {
    const $cse_28 = dict_0.Bounded0().bottom;
    return (low) => (high) => (x) => {
      const $0 = dict_0.toEnum(x);
      if ($0 !== $m$Data_Maybe.Nothing) {
        return $0._1;
      }
      if (x < dict_0.fromEnum($cse_28)) {
        return low;
      }
      return high;
    };
  };
  const enumFromTo = (dict_0) => {
    const $cse_29 = dict_0.Ord0();
    const $cse_30 = $cse_29.Eq0();
    return (dict_1) => ($case_arg_0) => ($case_arg_1) => {
      if ($cse_30.eq($case_arg_0)($case_arg_1)) {
        return dict_1.unfoldr1((i) => {
          if (i <= 0) {
            return { _1: $case_arg_0, _2: $m$Data_Maybe.Nothing };
          }
          return { _1: $case_arg_0, _2: { _1: i - 1 | 0 } };
        })(0);
      }
      if ($cse_29.compare($case_arg_0)($case_arg_1) === 0 /* LT */) {
        return dict_1.unfoldr1((a) => ({ _1: a, _2: (() => {
          const $0 = dict_0.succ(a);
          if ($0 !== $m$Data_Maybe.Nothing) {
            if (!($cse_29.compare($0._1)($case_arg_1) === 1 /* GT */)) {
              return $0;
            }
            return $m$Data_Maybe.Nothing;
          }
          return $m$Data_Maybe.Nothing;
        })() }))($case_arg_0);
      }
      return dict_1.unfoldr1((a) => ({ _1: a, _2: (() => {
        const $0 = dict_0.pred(a);
        if ($0 !== $m$Data_Maybe.Nothing) {
          if (!($cse_29.compare($0._1)($case_arg_1) === 0 /* LT */)) {
            return $0;
          }
          return $m$Data_Maybe.Nothing;
        }
        return $m$Data_Maybe.Nothing;
      })() }))($case_arg_0);
    };
  };
  const enumFromThenTo$u = (dict_0, dict_1, dict_2, a, b, c) => {
    const a$p = dict_2.fromEnum(a);
    return dict_1.map((x) => {
      const $0 = dict_2.toEnum(x);
      if ($0 !== $m$Data_Maybe.Nothing) {
        return $0._1;
      }
      $runtime.fail();
    })(dict_0.unfoldr((() => {
      const $0 = dict_2.fromEnum(b) - a$p | 0;
      const $1 = dict_2.fromEnum(c);
      return (e) => {
        if (e <= $1) {
          return { _1: { _1: e, _2: e + $0 | 0 } };
        }
        return $m$Data_Maybe.Nothing;
      };
    })())(a$p));
  };
  const enumFromThenTo = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => enumFromThenTo$u($a0, $a1, $a2, $a3, $a4, $a5);
  const upFrom$u = (dict_0, dict_1) => dict_1.unfoldr((x) => {
    const $0 = dict_0.succ(x);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { _1: { _1: $0._1, _2: $0._1 } };
    }
    return $m$Data_Maybe.Nothing;
  });
  const upFrom = ($a0) => ($a1) => upFrom$u($a0, $a1);
  const upFromIncluding$u = (dict_0, dict_1) => dict_1.unfoldr1((x) => ({ _1: x, _2: dict_0.succ(x) }));
  const upFromIncluding = ($a0) => ($a1) => upFromIncluding$u($a0, $a1);
  const downFrom$u = (dict_0, dict_1) => dict_1.unfoldr((x) => {
    const $0 = dict_0.pred(x);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { _1: { _1: $0._1, _2: $0._1 } };
    }
    return $m$Data_Maybe.Nothing;
  });
  const downFrom = ($a0) => ($a1) => downFrom$u($a0, $a1);
  const downFromIncluding$u = (dict_0, dict_1) => dict_1.unfoldr1((x) => ({ _1: x, _2: dict_0.pred(x) }));
  const downFromIncluding = ($a0) => ($a1) => downFromIncluding$u($a0, $a1);
  const defaultCardinality = (dict_0) => {
    const $cse_31 = dict_0.bottom;
    return (dict_1) => {
      const go$a0$copy = 1;
      const go$a1$copy = $cse_31;
      let go$a0 = go$a0$copy, go$a1 = go$a1$copy;
      while (true) {
        const i = go$a0, x = go$a1;
        const $0 = dict_1.succ(x);
        if ($0 !== $m$Data_Maybe.Nothing) {
          go$a0 = i + 1 | 0;
          go$a1 = $0._1;
          continue;
        }
        return i;
      }
    };
  };
  const defaultToEnum = (dict_0) => {
    const $cse_32 = dict_0.bottom;
    return (dict_1) => (i$p) => {
      const go = (go$a0$copy, go$a1$copy) => {
        let go$a0 = go$a0$copy, go$a1 = go$a1$copy;
        while (true) {
          const i = go$a0, x = go$a1;
          if (i === 0) {
            return { _1: x };
          }
          const $0 = dict_1.succ(x);
          if ($0 !== $m$Data_Maybe.Nothing) {
            go$a0 = i - 1 | 0;
            go$a1 = $0._1;
            continue;
          }
          return $m$Data_Maybe.Nothing;
        }
      };
      if (i$p < 0) {
        return $m$Data_Maybe.Nothing;
      }
      return go(i$p, $cse_32);
    };
  };
  const defaultFromEnum = (dict_0) => {
    const go$u = (go$a0$copy, go$a1$copy) => {
      let go$a0 = go$a0$copy, go$a1 = go$a1$copy;
      while (true) {
        const i = go$a0, x = go$a1;
        const $0 = dict_0.pred(x);
        if ($0 !== $m$Data_Maybe.Nothing) {
          go$a0 = i + 1 | 0;
          go$a1 = $0._1;
          continue;
        }
        return i;
      }
    };
    const $a0 = 0;
    return ($a1) => go$u($a0, $a1);
  };
  return { succ: succ, pred: pred, cardinality: cardinality, toEnum: toEnum, fromEnum: fromEnum, Cardinality: Cardinality, enumBoolean: enumBoolean, enumInt: enumInt, charToEnum: charToEnum, defaultPred: defaultPred, defaultSucc: defaultSucc, enumChar: enumChar, enumUnit: enumUnit, enumOrdering: enumOrdering, enumMaybe: enumMaybe, enumEither: enumEither, enumTuple: enumTuple, boundedEnumBoolean: boundedEnumBoolean, boundedEnumChar: boundedEnumChar, boundedEnumUnit: boundedEnumUnit, boundedEnumOrdering: boundedEnumOrdering, showCardinality: showCardinality, newtypeCardinality: newtypeCardinality, eqCardinality: eqCardinality, ordCardinality: ordCardinality, toEnumWithDefaults: toEnumWithDefaults, enumFromTo: enumFromTo, enumFromThenTo: enumFromThenTo, upFrom: upFrom, upFromIncluding: upFromIncluding, downFrom: downFrom, downFromIncluding: downFromIncluding, defaultCardinality: defaultCardinality, defaultToEnum: defaultToEnum, defaultFromEnum: defaultFromEnum, defaultPred$u: defaultPred$u, defaultSucc$u: defaultSucc$u, enumFromThenTo$u: enumFromThenTo$u, upFrom$u: upFrom$u, upFromIncluding$u: upFromIncluding$u, downFrom$u: downFrom$u, downFromIncluding$u: downFromIncluding$u, fromCharCode: $foreign.fromCharCode, toCharCode: $foreign.toCharCode };
})();

const $m$Data_$$String_Pattern = (() => {
  const Pattern = (x) => x;
  const Replacement = (x) => x;
  const showPattern = { show: (_arg0) => "(Pattern " + $m$Data_Show.showStringImpl(_arg0) + ")" };
  const showReplacement = { show: (_arg0) => "(Replacement " + $m$Data_Show.showStringImpl(_arg0) + ")" };
  const eqPattern = { eq: ($x) => ($y) => $x === $y };
  const ordPattern = { compare: ($x) => ($y) => {
    const $0 = $m$Data_Ord.ordString.compare($x)($y);
    if ($0 === 2 /* EQ */) {
      return $m$Data_Ordering.EQ;
    }
    return $0;
  }, Eq0: ($__unused) => eqPattern };
  const newtypePattern = { Coercible0: ($__unused) => undefined };
  const eqReplacement = { eq: ($x) => ($y) => $x === $y };
  const ordReplacement = { compare: ($x) => ($y) => {
    const $0 = $m$Data_Ord.ordString.compare($x)($y);
    if ($0 === 2 /* EQ */) {
      return $m$Data_Ordering.EQ;
    }
    return $0;
  }, Eq0: ($__unused) => eqReplacement };
  const newtypeReplacement = { Coercible0: ($__unused) => undefined };
  return { Pattern: Pattern, Replacement: Replacement, showPattern: showPattern, showReplacement: showReplacement, eqPattern: eqPattern, ordPattern: ordPattern, newtypePattern: newtypePattern, eqReplacement: eqReplacement, ordReplacement: ordReplacement, newtypeReplacement: newtypeReplacement };
})();

const $m$Data_$$String_Unsafe = (() => {
  const $foreign = (() => {
    const charAt = function (i) {
      return function (s) {
        if (i >= 0 && i < s.length) return s.charAt(i);
        throw new Error("Data.String.Unsafe.charAt: Invalid index.");
      };
    };

    const char = function (s) {
      if (s.length === 1) return s.charAt(0);
      throw new Error("Data.String.Unsafe.char: Expected string of length 1.");
    };

    return { charAt: charAt, char: char };
  })();
  return { char: $foreign.char, $$char: $foreign.char, charAt: $foreign.charAt };
})();

const $m$Data_$$String_CodeUnits = (() => {
  const $foreign = (() => {
    const fromCharArray = function (a) {
      return a.join("");
    };

    const toCharArray = function (s) {
      return s.split("");
    };

    const singleton = function (c) {
      return c;
    };

    const _charAt = function (just) {
      return function (nothing) {
        return function (i) {
          return function (s) {
            return i >= 0 && i < s.length ? just(s.charAt(i)) : nothing;
          };
        };
      };
    };

    const _toChar = function (just) {
      return function (nothing) {
        return function (s) {
          return s.length === 1 ? just(s) : nothing;
        };
      };
    };

    const length = function (s) {
      return s.length;
    };

    const countPrefix = function (p) {
      return function (s) {
        var i = 0;
        while (i < s.length && p(s.charAt(i))) i++;
        return i;
      };
    };

    const _indexOf = function (just) {
      return function (nothing) {
        return function (x) {
          return function (s) {
            var i = s.indexOf(x);
            return i === -1 ? nothing : just(i);
          };
        };
      };
    };

    const _indexOfStartingAt = function (just) {
      return function (nothing) {
        return function (x) {
          return function (startAt) {
            return function (s) {
              if (startAt < 0 || startAt > s.length) return nothing;
              var i = s.indexOf(x, startAt);
              return i === -1 ? nothing : just(i);
            };
          };
        };
      };
    };

    const _lastIndexOf = function (just) {
      return function (nothing) {
        return function (x) {
          return function (s) {
            var i = s.lastIndexOf(x);
            return i === -1 ? nothing : just(i);
          };
        };
      };
    };

    const _lastIndexOfStartingAt = function (just) {
      return function (nothing) {
        return function (x) {
          return function (startAt) {
            return function (s) {
              var i = s.lastIndexOf(x, startAt);
              return i === -1 ? nothing : just(i);
            };
          };
        };
      };
    };

    const take = function (n) {
      return function (s) {
        return s.substr(0, n);
      };
    };

    const drop = function (n) {
      return function (s) {
        return s.substring(n);
      };
    };

    const slice = function (b) {
      return function (e) {
        return function (s) {
          return s.slice(b,e);
        };
      };
    };

    const splitAt = function (i) {
      return function (s) {
        return { before: s.substring(0, i), after: s.substring(i) };
      };
    };

    return { fromCharArray: fromCharArray, toCharArray: toCharArray, singleton: singleton, _charAt: _charAt, _toChar: _toChar, length: length, countPrefix: countPrefix, _indexOf: _indexOf, _indexOfStartingAt: _indexOfStartingAt, _lastIndexOf: _lastIndexOf, _lastIndexOfStartingAt: _lastIndexOfStartingAt, take: take, drop: drop, slice: slice, splitAt: splitAt };
  })();
  const stripPrefix$u = (_arg0, str) => {
    const $0 = $foreign.splitAt(_arg0.length)(str);
    if ($0.before === _arg0) {
      return { _1: $0.after };
    }
    return $m$Data_Maybe.Nothing;
  };
  const stripPrefix = ($a0) => ($a1) => stripPrefix$u($a0, $a1);
  const stripSuffix$u = (_arg0, str) => {
    const $0 = $foreign.splitAt(str.length - _arg0.length | 0)(str);
    if ($0.after === _arg0) {
      return { _1: $0.before };
    }
    return $m$Data_Maybe.Nothing;
  };
  const stripSuffix = ($a0) => ($a1) => stripSuffix$u($a0, $a1);
  const indexOf = /*#__PURE__*/ $foreign._indexOf($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const contains = (pat) => {
    const $0 = indexOf(pat);
    return (x) => {
      const $1 = $0(x);
      if ($1 === $m$Data_Maybe.Nothing) {
        return false;
      }
      return true;
    };
  };
  const charAt = /*#__PURE__*/ $foreign._charAt($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const toChar = /*#__PURE__*/ $foreign._toChar($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const uncons = ($clause0) => {
    if ($clause0 === "") {
      return $m$Data_Maybe.Nothing;
    }
    return { _1: { head: $m$Data_$$String_Unsafe.charAt(0)($clause0), tail: $clause0.substring(1) } };
  };
  const indexOf$p = /*#__PURE__*/ $foreign._indexOfStartingAt($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const lastIndexOf = /*#__PURE__*/ $foreign._lastIndexOf($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const lastIndexOf$p = /*#__PURE__*/ $foreign._lastIndexOfStartingAt($m$Data_Maybe.Just)($m$Data_Maybe.Nothing);
  const takeRight$u = (i, s) => s.substring(s.length - i | 0);
  const takeRight = ($a0) => ($a1) => takeRight$u($a0, $a1);
  const takeWhile$u = (p, s) => s.substr(0, $foreign.countPrefix(p)(s));
  const takeWhile = ($a0) => ($a1) => takeWhile$u($a0, $a1);
  const dropRight$u = (i, s) => s.substr(0, s.length - i | 0);
  const dropRight = ($a0) => ($a1) => dropRight$u($a0, $a1);
  const dropWhile$u = (p, s) => s.substring($foreign.countPrefix(p)(s));
  const dropWhile = ($a0) => ($a1) => dropWhile$u($a0, $a1);
  return { stripPrefix: stripPrefix, stripSuffix: stripSuffix, indexOf: indexOf, contains: contains, charAt: charAt, toChar: toChar, uncons: uncons, indexOf$p: indexOf$p, lastIndexOf: lastIndexOf, lastIndexOf$p: lastIndexOf$p, takeRight: takeRight, takeWhile: takeWhile, dropRight: dropRight, dropWhile: dropWhile, stripPrefix$u: stripPrefix$u, stripSuffix$u: stripSuffix$u, takeRight$u: takeRight$u, takeWhile$u: takeWhile$u, dropRight$u: dropRight$u, dropWhile$u: dropWhile$u, _charAt: $foreign._charAt, _indexOf: $foreign._indexOf, _indexOfStartingAt: $foreign._indexOfStartingAt, _lastIndexOf: $foreign._lastIndexOf, _lastIndexOfStartingAt: $foreign._lastIndexOfStartingAt, _toChar: $foreign._toChar, countPrefix: $foreign.countPrefix, drop: $foreign.drop, fromCharArray: $foreign.fromCharArray, length: $foreign.length, singleton: $foreign.singleton, slice: $foreign.slice, splitAt: $foreign.splitAt, take: $foreign.take, toCharArray: $foreign.toCharArray };
})();

const $m$Data_$$String_Common = (() => {
  const $foreign = (() => {
    const _localeCompare = function (lt) {
      return function (eq) {
        return function (gt) {
          return function (s1) {
            return function (s2) {
              var result = s1.localeCompare(s2);
              return result < 0 ? lt : result > 0 ? gt : eq;
            };
          };
        };
      };
    };

    const replace = function (s1) {
      return function (s2) {
        return function (s3) {
          return s3.replace(s1, s2);
        };
      };
    };

    const replaceAll = function (s1) {
      return function (s2) {
        return function (s3) {
          return s3.replace(new RegExp(s1.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "g"), s2); // eslint-disable-line no-useless-escape
        };
      };
    };

    const split = function (sep) {
      return function (s) {
        return s.split(sep);
      };
    };

    const toLower = function (s) {
      return s.toLowerCase();
    };

    const toUpper = function (s) {
      return s.toUpperCase();
    };

    const trim = function (s) {
      return s.trim();
    };

    const joinWith = function (s) {
      return function (xs) {
        return xs.join(s);
      };
    };

    return { _localeCompare: _localeCompare, replace: replace, replaceAll: replaceAll, split: split, toLower: toLower, toUpper: toUpper, trim: trim, joinWith: joinWith };
  })();
  const $$null = (s) => s === "";
  const localeCompare = /*#__PURE__*/ $foreign._localeCompare($m$Data_Ordering.LT)($m$Data_Ordering.EQ)($m$Data_Ordering.GT);
  return { $$null: $$null, localeCompare: localeCompare, _localeCompare: $foreign._localeCompare, joinWith: $foreign.joinWith, replace: $foreign.replace, replaceAll: $foreign.replaceAll, split: $foreign.split, toLower: $foreign.toLower, toUpper: $foreign.toUpper, trim: $foreign.trim };
})();

const $m$Data_$$String_CodePoints = (() => {
  const $foreign = (() => {
    /* global Symbol */

    var hasArrayFrom = typeof Array.from === "function";
    var hasStringIterator =
      typeof Symbol !== "undefined" &&
      Symbol != null &&
      typeof Symbol.iterator !== "undefined" &&
      typeof String.prototype[Symbol.iterator] === "function";
    var hasFromCodePoint = typeof String.prototype.fromCodePoint === "function";
    var hasCodePointAt = typeof String.prototype.codePointAt === "function";

    const _unsafeCodePointAt0 = function (fallback) {
      return hasCodePointAt
        ? function (str) { return str.codePointAt(0); }
        : fallback;
    };

    const _codePointAt = function (fallback) {
      return function (Just) {
        return function (Nothing) {
          return function (unsafeCodePointAt0) {
            return function (index) {
              return function (str) {
                var length = str.length;
                if (index < 0 || index >= length) return Nothing;
                if (hasStringIterator) {
                  var iter = str[Symbol.iterator]();
                  for (var i = index;; --i) {
                    var o = iter.next();
                    if (o.done) return Nothing;
                    if (i === 0) return Just(unsafeCodePointAt0(o.value));
                  }
                }
                return fallback(index)(str);
              };
            };
          };
        };
      };
    };

    const _countPrefix = function (fallback) {
      return function (unsafeCodePointAt0) {
        if (hasStringIterator) {
          return function (pred) {
            return function (str) {
              var iter = str[Symbol.iterator]();
              for (var cpCount = 0; ; ++cpCount) {
                var o = iter.next();
                if (o.done) return cpCount;
                var cp = unsafeCodePointAt0(o.value);
                if (!pred(cp)) return cpCount;
              }
            };
          };
        }
        return fallback;
      };
    };

    const _fromCodePointArray = function (singleton) {
      return hasFromCodePoint
        ? function (cps) {
          // Function.prototype.apply will fail for very large second parameters,
          // so we don't use it for arrays with 10,000 or more entries.
          if (cps.length < 10e3) {
            return String.fromCodePoint.apply(String, cps);
          }
          return cps.map(singleton).join("");
        }
        : function (cps) {
          return cps.map(singleton).join("");
        };
    };

    const _singleton = function (fallback) {
      return hasFromCodePoint ? String.fromCodePoint : fallback;
    };

    const _take = function (fallback) {
      return function (n) {
        if (hasStringIterator) {
          return function (str) {
            var accum = "";
            var iter = str[Symbol.iterator]();
            for (var i = 0; i < n; ++i) {
              var o = iter.next();
              if (o.done) return accum;
              accum += o.value;
            }
            return accum;
          };
        }
        return fallback(n);
      };
    };

    const _toCodePointArray = function (fallback) {
      return function (unsafeCodePointAt0) {
        if (hasArrayFrom) {
          return function (str) {
            return Array.from(str, unsafeCodePointAt0);
          };
        }
        return fallback;
      };
    };

    return { _unsafeCodePointAt0: _unsafeCodePointAt0, _codePointAt: _codePointAt, _countPrefix: _countPrefix, _fromCodePointArray: _fromCodePointArray, _singleton: _singleton, _take: _take, _toCodePointArray: _toCodePointArray };
  })();
  const showCodePoint = { show: (_arg0) => "(CodePoint 0x" + $m$Data_Int.toStringAs(16)(_arg0).toUpperCase() + ")" };
  const eqCodePoint = { eq: ($x) => ($y) => $x === $y };
  const ordCodePoint = { compare: ($x) => ($y) => {
    if ($x < $y) {
      return $m$Data_Ordering.LT;
    }
    if ($x === $y) {
      return $m$Data_Ordering.EQ;
    }
    return $m$Data_Ordering.GT;
  }, Eq0: ($__unused) => eqCodePoint };
  const boundedCodePoint = { top: 1114111, bottom: 0, Ord0: ($__unused) => ordCodePoint };
  const boundedEnumCodePoint = { cardinality: 1114112, toEnum: (n) => {
    if (n >= 0 && n <= 1114111) {
      return { _1: n };
    }
    return $m$Data_Maybe.Nothing;
  }, fromEnum: (_arg0) => _arg0, Bounded0: ($__unused) => boundedCodePoint, Enum1: ($__unused) => enumCodePoint$lazy() };
  const enumCodePoint$lazy = $runtime.binding("enumCodePoint", () => ({ succ: (() => {
    const $0 = $m$Data_Enum.toEnum(boundedEnumCodePoint);
    const $1 = $m$Data_Enum.fromEnum(boundedEnumCodePoint);
    return (a) => $0($1(a) + 1 | 0);
  })(), pred: (() => {
    const $0 = $m$Data_Enum.toEnum(boundedEnumCodePoint);
    const $1 = $m$Data_Enum.fromEnum(boundedEnumCodePoint);
    return (a) => $0($1(a) - 1 | 0);
  })(), Ord0: ($__unused) => ordCodePoint }));
  const enumCodePoint = enumCodePoint$lazy();
  const codePointFromChar = (x) => x.charCodeAt(0);
  const fromCharCode = (x) => {
    if (x >= 0 && x <= 65535) {
      return String.fromCharCode(x);
    }
    if (x < 0) {
      return "\u0000";
    }
    return "￿";
  };
  const singletonFallback = ($clause0) => {
    if ($clause0 <= 65535) {
      if ($clause0 >= 0 && $clause0 <= 65535) {
        return String.fromCharCode($clause0);
      }
      if ($clause0 < 0) {
        return "\u0000";
      }
      return "￿";
    }
    return (() => {
      const x = (($clause0 - 65536 | 0) >> 10) + 55296 | 0;
      if (x >= 0 && x <= 65535) {
        return String.fromCharCode(x);
      }
      if (x < 0) {
        return "\u0000";
      }
      return "￿";
    })() + (() => {
      const x = (($clause0 - 65536 | 0) & 1023) + 56320 | 0;
      if (x >= 0 && x <= 65535) {
        return String.fromCharCode(x);
      }
      if (x < 0) {
        return "\u0000";
      }
      return "￿";
    })();
  };
  const singleton = /*#__PURE__*/ $foreign._singleton(singletonFallback);
  const fromCodePointArray = /*#__PURE__*/ $foreign._fromCodePointArray(singletonFallback);
  const uncons = (s) => {
    const $0 = s.length;
    if ($0 === 0) {
      return $m$Data_Maybe.Nothing;
    }
    if ($0 === 1) {
      return { _1: { head: $m$Data_$$String_Unsafe.charAt(0)(s).charCodeAt(0), tail: "" } };
    }
    const cu0 = $m$Data_$$String_Unsafe.charAt(0)(s).charCodeAt(0);
    const cu1 = $m$Data_$$String_Unsafe.charAt(1)(s).charCodeAt(0);
    if (55296 <= cu0 && cu0 <= 56319 && (56320 <= cu1 && cu1 <= 57343)) {
      return { _1: { head: (Math.imul(cu0 - 55296 | 0, 1024) + (cu1 - 56320 | 0) | 0) + 65536 | 0, tail: s.substring(2) } };
    }
    return { _1: { head: cu0, tail: s.substring(1) } };
  };
  const unconsButWithTuple = (s) => {
    const $0 = uncons(s);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { _1: { _1: $0._1.head, _2: $0._1.tail } };
    }
    return $m$Data_Maybe.Nothing;
  };
  const toCodePointArrayFallback = (s) => $m$Data_Unfoldable.unfoldrArrayImpl($m$Data_Maybe.isNothing)((_arg0) => {
    if (_arg0 !== $m$Data_Maybe.Nothing) {
      return _arg0._1;
    }
    $runtime.fail();
  })($m$Data_Tuple.fst)($m$Data_Tuple.snd)(unconsButWithTuple)(s);
  const unsafeCodePointAt0Fallback = (s) => {
    const cu0 = $m$Data_$$String_Unsafe.charAt(0)(s).charCodeAt(0);
    if (55296 <= cu0 && cu0 <= 56319 && s.length > 1) {
      const cu1 = $m$Data_$$String_Unsafe.charAt(1)(s).charCodeAt(0);
      if (56320 <= cu1 && cu1 <= 57343) {
        return (Math.imul(cu0 - 55296 | 0, 1024) + (cu1 - 56320 | 0) | 0) + 65536 | 0;
      }
      return cu0;
    }
    return cu0;
  };
  const unsafeCodePointAt0 = /*#__PURE__*/ $foreign._unsafeCodePointAt0(unsafeCodePointAt0Fallback);
  const toCodePointArray = /*#__PURE__*/ $foreign._toCodePointArray(toCodePointArrayFallback)(unsafeCodePointAt0);
  const codePointAtFallback$u = (codePointAtFallback$a0$copy, codePointAtFallback$a1$copy) => {
    let codePointAtFallback$a0 = codePointAtFallback$a0$copy, codePointAtFallback$a1 = codePointAtFallback$a1$copy;
    while (true) {
      const n = codePointAtFallback$a0, s = codePointAtFallback$a1;
      const $0 = uncons(s);
      if ($0 !== $m$Data_Maybe.Nothing) {
        if (n === 0) {
          return { _1: $0._1.head };
        }
        codePointAtFallback$a0 = n - 1 | 0;
        codePointAtFallback$a1 = $0._1.tail;
        continue;
      }
      return $m$Data_Maybe.Nothing;
    }
  };
  const codePointAtFallback = ($a0) => ($a1) => codePointAtFallback$u($a0, $a1);
  const codePointAt$u = ($clause0, $clause1) => {
    if ($clause0 < 0) {
      return $m$Data_Maybe.Nothing;
    }
    if ($clause0 === 0) {
      if ($clause1 === "") {
        return $m$Data_Maybe.Nothing;
      }
      return { _1: $clause1.codePointAt(0) };
    }
    return $foreign._codePointAt(codePointAtFallback)($m$Data_Maybe.Just)($m$Data_Maybe.Nothing)(unsafeCodePointAt0)($clause0)($clause1);
  };
  const codePointAt = ($a0) => ($a1) => codePointAt$u($a0, $a1);
  const length = (x) => {
    const $cps = x;
    let $cpn = 0;
    for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
      $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
    }
    return $cpn;
  };
  const countTail$u = (countTail$a0$copy, countTail$a1$copy, countTail$a2$copy) => {
    let countTail$a0 = countTail$a0$copy, countTail$a1 = countTail$a1$copy, countTail$a2 = countTail$a2$copy;
    while (true) {
      const p = countTail$a0, s = countTail$a1, accum = countTail$a2;
      const $0 = uncons(s);
      if ($0 !== $m$Data_Maybe.Nothing && p($0._1.head)) {
        countTail$a0 = p;
        countTail$a1 = $0._1.tail;
        countTail$a2 = accum + 1 | 0;
        continue;
      }
      return accum;
    }
  };
  const countTail = ($a0) => ($a1) => ($a2) => countTail$u($a0, $a1, $a2);
  const countFallback$u = (p, s) => countTail$u(p, s, 0);
  const countFallback = ($a0) => ($a1) => countFallback$u($a0, $a1);
  const countPrefix = /*#__PURE__*/ $foreign._countPrefix(countFallback)(unsafeCodePointAt0);
  const indexOf$u = (p, s) => {
    const $0 = $m$Data_$$String_CodeUnits.indexOf(p)(s);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { _1: (() => {
        const $cps = s.substr(0, $0._1);
        let $cpn = 0;
        for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
          $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
        }
        return $cpn;
      })() };
    }
    return $m$Data_Maybe.Nothing;
  };
  const indexOf = ($a0) => ($a1) => indexOf$u($a0, $a1);
  const takeFallback$u = ($clause0, $clause1) => {
    if ($clause0 < 1) {
      return "";
    }
    const $0 = uncons($clause1);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return String.fromCodePoint($0._1.head) + takeFallback$u($clause0 - 1 | 0, $0._1.tail);
    }
    return $clause1;
  };
  const takeFallback = ($a0) => ($a1) => takeFallback$u($a0, $a1);
  const take = /*#__PURE__*/ $foreign._take(takeFallback);
  const drop$u = (n, s) => s.substring((() => {
    const $cpn = n;
    const $cps = s;
    if ($cpn <= 0) {
      return "";
    }
    let $cpi = 0, $cpc = 0;
    const $cpl = $cps.length;
    while ($cpi < $cpl && $cpc < $cpn) {
      $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
      $cpc = $cpc + 1 | 0;
    }
    return $cpi >= $cpl ? $cps : $cps.slice(0, $cpi);
  })().length);
  const drop = ($a0) => ($a1) => drop$u($a0, $a1);
  const indexOf$p$u = (p, i, s) => {
    const s$p = s.substring((() => {
      const $cpn = i;
      const $cps = s;
      if ($cpn <= 0) {
        return "";
      }
      let $cpi = 0, $cpc = 0;
      const $cpl = $cps.length;
      while ($cpi < $cpl && $cpc < $cpn) {
        $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
        $cpc = $cpc + 1 | 0;
      }
      return $cpi >= $cpl ? $cps : $cps.slice(0, $cpi);
    })().length);
    const $0 = $m$Data_$$String_CodeUnits.indexOf(p)(s$p);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { _1: i + (() => {
        const $cps = s$p.substr(0, $0._1);
        let $cpn = 0;
        for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
          $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
        }
        return $cpn;
      })() | 0 };
    }
    return $m$Data_Maybe.Nothing;
  };
  const indexOf$p = ($a0) => ($a1) => ($a2) => indexOf$p$u($a0, $a1, $a2);
  const lastIndexOf$u = (p, s) => {
    const $0 = $m$Data_$$String_CodeUnits.lastIndexOf(p)(s);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { _1: (() => {
        const $cps = s.substr(0, $0._1);
        let $cpn = 0;
        for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
          $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
        }
        return $cpn;
      })() };
    }
    return $m$Data_Maybe.Nothing;
  };
  const lastIndexOf = ($a0) => ($a1) => lastIndexOf$u($a0, $a1);
  const lastIndexOf$p$u = (p, i, s) => {
    const $0 = $m$Data_$$String_CodeUnits.lastIndexOf$p(p)((() => {
      const $cpn = i;
      const $cps = s;
      if ($cpn <= 0) {
        return "";
      }
      let $cpi = 0, $cpc = 0;
      const $cpl = $cps.length;
      while ($cpi < $cpl && $cpc < $cpn) {
        $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
        $cpc = $cpc + 1 | 0;
      }
      return $cpi >= $cpl ? $cps : $cps.slice(0, $cpi);
    })().length)(s);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { _1: (() => {
        const $cps = s.substr(0, $0._1);
        let $cpn = 0;
        for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
          $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
        }
        return $cpn;
      })() };
    }
    return $m$Data_Maybe.Nothing;
  };
  const lastIndexOf$p = ($a0) => ($a1) => ($a2) => lastIndexOf$p$u($a0, $a1, $a2);
  const takeWhile$u = (p, s) => {
    const $cpn = (() => {
      const $cps = s;
      let $cpc = 0;
      for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpc = $cpc + 1 | 0) {
        const $cp = $cps.codePointAt($cpi);
        if (p($cp)) {
          $cpi = $cpi + ($cp > 65535 ? 2 : 1) | 0;
        } else {
          return $cpc;
        }
      }
      return $cpc;
    })();
    const $cps = s;
    if ($cpn <= 0) {
      return "";
    }
    let $cpi = 0, $cpc = 0;
    const $cpl = $cps.length;
    while ($cpi < $cpl && $cpc < $cpn) {
      $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
      $cpc = $cpc + 1 | 0;
    }
    return $cpi >= $cpl ? $cps : $cps.slice(0, $cpi);
  };
  const takeWhile = ($a0) => ($a1) => takeWhile$u($a0, $a1);
  const dropWhile$u = (p, s) => s.substring((() => {
    const $cpn = (() => {
      const $cps = s;
      let $cpc = 0;
      for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpc = $cpc + 1 | 0) {
        const $cp = $cps.codePointAt($cpi);
        if (p($cp)) {
          $cpi = $cpi + ($cp > 65535 ? 2 : 1) | 0;
        } else {
          return $cpc;
        }
      }
      return $cpc;
    })();
    const $cps = s;
    if ($cpn <= 0) {
      return "";
    }
    let $cpi = 0, $cpc = 0;
    const $cpl = $cps.length;
    while ($cpi < $cpl && $cpc < $cpn) {
      $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
      $cpc = $cpc + 1 | 0;
    }
    return $cpi >= $cpl ? $cps : $cps.slice(0, $cpi);
  })().length);
  const dropWhile = ($a0) => ($a1) => dropWhile$u($a0, $a1);
  const splitAt$u = (i, s) => {
    const before = (() => {
      const $cpn = i;
      const $cps = s;
      if ($cpn <= 0) {
        return "";
      }
      let $cpi = 0, $cpc = 0;
      const $cpl = $cps.length;
      while ($cpi < $cpl && $cpc < $cpn) {
        $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
        $cpc = $cpc + 1 | 0;
      }
      return $cpi >= $cpl ? $cps : $cps.slice(0, $cpi);
    })();
    return { before, after: s.substring(before.length) };
  };
  const splitAt = ($a0) => ($a1) => splitAt$u($a0, $a1);
  return { showCodePoint: showCodePoint, eqCodePoint: eqCodePoint, ordCodePoint: ordCodePoint, boundedCodePoint: boundedCodePoint, boundedEnumCodePoint: boundedEnumCodePoint, enumCodePoint: enumCodePoint, codePointFromChar: codePointFromChar, fromCharCode: fromCharCode, singletonFallback: singletonFallback, singleton: singleton, fromCodePointArray: fromCodePointArray, uncons: uncons, unconsButWithTuple: unconsButWithTuple, toCodePointArrayFallback: toCodePointArrayFallback, unsafeCodePointAt0Fallback: unsafeCodePointAt0Fallback, unsafeCodePointAt0: unsafeCodePointAt0, toCodePointArray: toCodePointArray, codePointAtFallback: codePointAtFallback, codePointAt: codePointAt, length: length, countTail: countTail, countFallback: countFallback, countPrefix: countPrefix, indexOf: indexOf, takeFallback: takeFallback, take: take, drop: drop, indexOf$p: indexOf$p, lastIndexOf: lastIndexOf, lastIndexOf$p: lastIndexOf$p, takeWhile: takeWhile, dropWhile: dropWhile, splitAt: splitAt, codePointAtFallback$u: codePointAtFallback$u, codePointAt$u: codePointAt$u, countTail$u: countTail$u, countFallback$u: countFallback$u, indexOf$u: indexOf$u, takeFallback$u: takeFallback$u, drop$u: drop$u, indexOf$p$u: indexOf$p$u, lastIndexOf$u: lastIndexOf$u, lastIndexOf$p$u: lastIndexOf$p$u, takeWhile$u: takeWhile$u, dropWhile$u: dropWhile$u, splitAt$u: splitAt$u, _codePointAt: $foreign._codePointAt, _countPrefix: $foreign._countPrefix, _fromCodePointArray: $foreign._fromCodePointArray, _singleton: $foreign._singleton, _take: $foreign._take, _toCodePointArray: $foreign._toCodePointArray, _unsafeCodePointAt0: $foreign._unsafeCodePointAt0, contains: $m$Data_$$String_CodeUnits.contains, stripPrefix: $m$Data_$$String_CodeUnits.stripPrefix, stripSuffix: $m$Data_$$String_CodeUnits.stripSuffix };
})();

const $m$Data_$$String = (() => {
  return { codePointAt: $m$Data_$$String_CodePoints.codePointAt, codePointFromChar: $m$Data_$$String_CodePoints.codePointFromChar, contains: $m$Data_$$String_CodePoints.contains, countPrefix: $m$Data_$$String_CodePoints.countPrefix, drop: $m$Data_$$String_CodePoints.drop, dropWhile: $m$Data_$$String_CodePoints.dropWhile, fromCodePointArray: $m$Data_$$String_CodePoints.fromCodePointArray, indexOf: $m$Data_$$String_CodePoints.indexOf, indexOf$p: $m$Data_$$String_CodePoints.indexOf$p, lastIndexOf: $m$Data_$$String_CodePoints.lastIndexOf, lastIndexOf$p: $m$Data_$$String_CodePoints.lastIndexOf$p, length: $m$Data_$$String_CodePoints.length, singleton: $m$Data_$$String_CodePoints.singleton, splitAt: $m$Data_$$String_CodePoints.splitAt, stripPrefix: $m$Data_$$String_CodePoints.stripPrefix, stripSuffix: $m$Data_$$String_CodePoints.stripSuffix, take: $m$Data_$$String_CodePoints.take, takeWhile: $m$Data_$$String_CodePoints.takeWhile, toCodePointArray: $m$Data_$$String_CodePoints.toCodePointArray, uncons: $m$Data_$$String_CodePoints.uncons, joinWith: $m$Data_$$String_Common.joinWith, localeCompare: $m$Data_$$String_Common.localeCompare, $$null: $m$Data_$$String_Common.$$null, replace: $m$Data_$$String_Common.replace, replaceAll: $m$Data_$$String_Common.replaceAll, split: $m$Data_$$String_Common.split, toLower: $m$Data_$$String_Common.toLower, toUpper: $m$Data_$$String_Common.toUpper, trim: $m$Data_$$String_Common.trim, Pattern: $m$Data_$$String_Pattern.Pattern, Replacement: $m$Data_$$String_Pattern.Replacement };
})();

const $m$Cutlist_Format = (() => {
  const TokNum = (value0) => (value1) => ({ tag: 0 /* TokNum */, _1: value0, _2: value1 });
  const TokPlus = { tag: 1 /* TokPlus */ };
  const TokMinus = { tag: 2 /* TokMinus */ };
  const TokStar = { tag: 3 /* TokStar */ };
  const TokSlash = { tag: 4 /* TokSlash */ };
  const TokLParen = { tag: 5 /* TokLParen */ };
  const TokRParen = { tag: 6 /* TokRParen */ };
  const gcdInt$u = (gcdInt$a0$copy, gcdInt$a1$copy) => {
    let gcdInt$a0 = gcdInt$a0$copy, gcdInt$a1 = gcdInt$a1$copy;
    while (true) {
      const $clause0 = gcdInt$a0, $clause1 = gcdInt$a1;
      if ($clause1 === 0) {
        return $clause0;
      }
      gcdInt$a0 = $clause1;
      gcdInt$a1 = $clause0 % $clause1;
    }
  };
  const gcdInt = ($a0) => ($a1) => gcdInt$u($a0, $a1);
  const reduceFraction$u = (n, d) => {
    const g = d === 0 ? n : gcdInt$u(d, n % d);
    return { num: $runtime.intDiv(n, g), den: $runtime.intDiv(d, g) };
  };
  const reduceFraction = ($a0) => ($a1) => reduceFraction$u($a0, $a1);
  const formatDimBare$u = ($clause0, $clause1) => {
    if ($clause0 === 0 /* Metric */) {
      const whole = Math.floor($clause1 / 10) | 0;
      const frac = ($clause1 < 0 ? -$clause1 | 0 : $clause1) % 10;
      if (frac === 0) {
        return "" + whole;
      }
      return "" + whole + "." + ("" + frac);
    }
    if ($clause0 === 1 /* Centimeters */) {
      const neg = $clause1 < 0;
      const absD = (() => {
        if (neg) {
          return -$clause1 | 0;
        }
        if (!neg) {
          return $clause1;
        }
        $runtime.fail();
      })();
      const whole = Math.floor(absD / 100) | 0;
      const remH = absD % 100;
      const prefix = (() => {
        if (neg) {
          return "-";
        }
        if (!neg) {
          return "";
        }
        $runtime.fail();
      })();
      if (remH === 0) {
        return prefix + ("" + whole);
      }
      if (remH % 10 === 0) {
        return prefix + ("" + whole) + "." + ("" + (Math.floor(remH / 10) | 0));
      }
      return prefix + ("" + whole) + "." + (remH < 10 ? "0" + remH : "" + remH);
    }
    if ($clause0 === 2 /* Imperial */) {
      const sixteenths = $m$Data_Int.unsafeClamp($m$Data_$$Number.round($clause1 / 254.0 * 16.0));
      const neg = sixteenths < 0;
      const absSix = (() => {
        if (neg) {
          return -sixteenths | 0;
        }
        if (!neg) {
          return sixteenths;
        }
        $runtime.fail();
      })();
      const whole = absSix >> 4;
      const remSix = absSix % 16;
      const prefix = (() => {
        if (neg) {
          return "-";
        }
        if (!neg) {
          return "";
        }
        $runtime.fail();
      })();
      if (remSix === 0) {
        return prefix + ("" + whole);
      }
      const g = 16 === 0 ? remSix : gcdInt$u(16, remSix % 16);
      const fracStr = "" + $runtime.intDiv(remSix, g) + "/" + ("" + $runtime.intDiv(16, g));
      if (whole === 0) {
        return prefix + fracStr;
      }
      return prefix + ("" + whole) + " " + fracStr;
    }
    $runtime.fail();
  };
  const formatDimBare = ($a0) => ($a1) => formatDimBare$u($a0, $a1);
  const formatDim$u = ($clause0, $clause1) => {
    if ($clause0 === 0 /* Metric */) {
      return formatDimBare$u($m$Cutlist_Types.Metric, $clause1) + " mm";
    }
    if ($clause0 === 1 /* Centimeters */) {
      return formatDimBare$u($m$Cutlist_Types.Centimeters, $clause1) + " cm";
    }
    if ($clause0 === 2 /* Imperial */) {
      return formatDimBare$u($m$Cutlist_Types.Imperial, $clause1) + "\"";
    }
    $runtime.fail();
  };
  const formatDim = ($a0) => ($a1) => formatDim$u($a0, $a1);
  const mergeMixedFractions = (toks) => {
    const len = toks.length;
    const go$a0$copy = 0;
    const go$a1$copy = [];
    let go$a0 = go$a0$copy, go$a1 = go$a1$copy;
    while (true) {
      const i = go$a0, acc = go$a1;
      if (i >= len) {
        return acc;
      }
      const $0 = i >= 0 && i < toks.length ? { _1: toks[i] } : $m$Data_Maybe.Nothing;
      const $1 = i + 1 | 0;
      if ($1 >= 0 && $1 < toks.length) {
        const $2 = toks[$1];
        const $3 = i + 2 | 0;
        if ($3 >= 0 && $3 < toks.length) {
          const $4 = toks[$3];
          const $5 = i + 3 | 0;
          if ($5 >= 0 && $5 < toks.length) {
            const $6 = toks[$5];
            if ($0 !== $m$Data_Maybe.Nothing) {
              if ($0._1.tag === 0 /* TokNum */ && ($0._1._2 && ($2.tag === 0 /* TokNum */ && ($2._2 && ($4.tag === 4 /* TokSlash */ && ($6.tag === 0 /* TokNum */ && ($6._2 && !($6._1 === 0.0)))))))) {
                go$a0 = i + 4 | 0;
                go$a1 = $m$Data_$$Array.snoc$u(acc, { tag: 0 /* TokNum */, _1: $0._1._1 + $2._1 / $6._1, _2: false });
                continue;
              }
              go$a0 = i + 1 | 0;
              go$a1 = $m$Data_$$Array.snoc$u(acc, $0._1);
              continue;
            }
            return acc;
          }
          if ($0 !== $m$Data_Maybe.Nothing) {
            go$a0 = i + 1 | 0;
            go$a1 = $m$Data_$$Array.snoc$u(acc, $0._1);
            continue;
          }
          return acc;
        }
        const $4 = i + 3 | 0;
        if ($4 >= 0 && $4 < toks.length) {
          if ($0 !== $m$Data_Maybe.Nothing) {
            go$a0 = i + 1 | 0;
            go$a1 = $m$Data_$$Array.snoc$u(acc, $0._1);
            continue;
          }
          return acc;
        }
        if ($0 !== $m$Data_Maybe.Nothing) {
          go$a0 = i + 1 | 0;
          go$a1 = $m$Data_$$Array.snoc$u(acc, $0._1);
          continue;
        }
        return acc;
      }
      const $2 = i + 2 | 0;
      if ($2 >= 0 && $2 < toks.length) {
        const $3 = i + 3 | 0;
        if ($3 >= 0 && $3 < toks.length) {
          if ($0 !== $m$Data_Maybe.Nothing) {
            go$a0 = i + 1 | 0;
            go$a1 = $m$Data_$$Array.snoc$u(acc, $0._1);
            continue;
          }
          return acc;
        }
        if ($0 !== $m$Data_Maybe.Nothing) {
          go$a0 = i + 1 | 0;
          go$a1 = $m$Data_$$Array.snoc$u(acc, $0._1);
          continue;
        }
        return acc;
      }
      const $3 = i + 3 | 0;
      if ($3 >= 0 && $3 < toks.length) {
        if ($0 !== $m$Data_Maybe.Nothing) {
          go$a0 = i + 1 | 0;
          go$a1 = $m$Data_$$Array.snoc$u(acc, $0._1);
          continue;
        }
        return acc;
      }
      if ($0 !== $m$Data_Maybe.Nothing) {
        go$a0 = i + 1 | 0;
        go$a1 = $m$Data_$$Array.snoc$u(acc, $0._1);
        continue;
      }
      return acc;
    }
  };
  const parsePrimary = (toks) => {
    const $0 = $m$Data_$$Array.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (x) => (xs) => ({ _1: { head: x, tail: xs } }), toks);
    if ($0 !== $m$Data_Maybe.Nothing) {
      if ($0._1.head.tag === 0 /* TokNum */) {
        return { _1: { _1: $0._1.head._1, _2: $0._1.tail } };
      }
      if ($0._1.head.tag === 5 /* TokLParen */) {
        const $1 = parseAddSub($0._1.tail);
        if ($1 !== $m$Data_Maybe.Nothing) {
          const $2 = $m$Data_$$Array.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (x) => (xs) => ({ _1: { head: x, tail: xs } }), $1._1._2);
          if ($2 !== $m$Data_Maybe.Nothing && $2._1.head.tag === 6 /* TokRParen */) {
            return { _1: { _1: $1._1._1, _2: $2._1.tail } };
          }
          return $m$Data_Maybe.Nothing;
        }
        return $m$Data_Maybe.Nothing;
      }
      return $m$Data_Maybe.Nothing;
    }
    return $m$Data_Maybe.Nothing;
  };
  const parseUnary = (toks) => {
    const $0 = $m$Data_$$Array.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (x) => (xs) => ({ _1: { head: x, tail: xs } }), toks);
    if ($0 !== $m$Data_Maybe.Nothing) {
      if ($0._1.head.tag === 1 /* TokPlus */) {
        return parseUnary($0._1.tail);
      }
      if ($0._1.head.tag === 2 /* TokMinus */) {
        const $1 = parseUnary($0._1.tail);
        if ($1 !== $m$Data_Maybe.Nothing) {
          return { _1: { _1: -$1._1._1, _2: $1._1._2 } };
        }
        return $m$Data_Maybe.Nothing;
      }
      return parsePrimary(toks);
    }
    return parsePrimary(toks);
  };
  const parseMulDiv = (toks) => {
    const loopMulDiv = (loopMulDiv$a0$copy, loopMulDiv$a1$copy) => {
      let loopMulDiv$a0 = loopMulDiv$a0$copy, loopMulDiv$a1 = loopMulDiv$a1$copy;
      while (true) {
        const acc = loopMulDiv$a0, rem = loopMulDiv$a1;
        const $0 = $m$Data_$$Array.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (x) => (xs) => ({ _1: { head: x, tail: xs } }), rem);
        if ($0 !== $m$Data_Maybe.Nothing) {
          if ($0._1.head.tag === 3 /* TokStar */) {
            const $1 = parseUnary($0._1.tail);
            if ($1 !== $m$Data_Maybe.Nothing) {
              loopMulDiv$a0 = acc * $1._1._1;
              loopMulDiv$a1 = $1._1._2;
              continue;
            }
            return $m$Data_Maybe.Nothing;
          }
          if ($0._1.head.tag === 4 /* TokSlash */) {
            const $1 = parseUnary($0._1.tail);
            if ($1 !== $m$Data_Maybe.Nothing) {
              if ($1._1._1 === 0.0) {
                return $m$Data_Maybe.Nothing;
              }
              loopMulDiv$a0 = acc / $1._1._1;
              loopMulDiv$a1 = $1._1._2;
              continue;
            }
            return $m$Data_Maybe.Nothing;
          }
          return { _1: { _1: acc, _2: rem } };
        }
        return { _1: { _1: acc, _2: rem } };
      }
    };
    const $0 = parseUnary(toks);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return loopMulDiv($0._1._1, $0._1._2);
    }
    return $m$Data_Maybe.Nothing;
  };
  const parseAddSub = (toks) => {
    const loopAddSub = (loopAddSub$a0$copy, loopAddSub$a1$copy) => {
      let loopAddSub$a0 = loopAddSub$a0$copy, loopAddSub$a1 = loopAddSub$a1$copy;
      while (true) {
        const acc = loopAddSub$a0, rem = loopAddSub$a1;
        const $0 = $m$Data_$$Array.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (x) => (xs) => ({ _1: { head: x, tail: xs } }), rem);
        if ($0 !== $m$Data_Maybe.Nothing) {
          if ($0._1.head.tag === 1 /* TokPlus */) {
            const $1 = parseMulDiv($0._1.tail);
            if ($1 !== $m$Data_Maybe.Nothing) {
              loopAddSub$a0 = acc + $1._1._1;
              loopAddSub$a1 = $1._1._2;
              continue;
            }
            return $m$Data_Maybe.Nothing;
          }
          if ($0._1.head.tag === 2 /* TokMinus */) {
            const $1 = parseMulDiv($0._1.tail);
            if ($1 !== $m$Data_Maybe.Nothing) {
              loopAddSub$a0 = acc - $1._1._1;
              loopAddSub$a1 = $1._1._2;
              continue;
            }
            return $m$Data_Maybe.Nothing;
          }
          return { _1: { _1: acc, _2: rem } };
        }
        return { _1: { _1: acc, _2: rem } };
      }
    };
    const $0 = parseMulDiv(toks);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return loopAddSub($0._1._1, $0._1._2);
    }
    return $m$Data_Maybe.Nothing;
  };
  const isNumChar = (c) => c >= "0" && c <= "9" || c === ".";
  const tokenizeExpr$u = (tokenizeExpr$a0$copy, tokenizeExpr$a1$copy) => {
    let tokenizeExpr$a0 = tokenizeExpr$a0$copy, tokenizeExpr$a1 = tokenizeExpr$a1$copy;
    while (true) {
      const chars = tokenizeExpr$a0, acc = tokenizeExpr$a1;
      const $0 = $m$Data_$$Array.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (x) => (xs) => ({ _1: { head: x, tail: xs } }), chars);
      if ($0 === $m$Data_Maybe.Nothing) {
        return { _1: acc };
      }
      if ($0._1.head === " " || $0._1.head === "\t") {
        tokenizeExpr$a0 = $0._1.tail;
        tokenizeExpr$a1 = acc;
        continue;
      }
      if ($0._1.head === "+") {
        tokenizeExpr$a0 = $0._1.tail;
        tokenizeExpr$a1 = $m$Data_$$Array.snoc$u(acc, TokPlus);
        continue;
      }
      if ($0._1.head === "-") {
        tokenizeExpr$a0 = $0._1.tail;
        tokenizeExpr$a1 = $m$Data_$$Array.snoc$u(acc, TokMinus);
        continue;
      }
      if ($0._1.head === "*" || $0._1.head === "×") {
        tokenizeExpr$a0 = $0._1.tail;
        tokenizeExpr$a1 = $m$Data_$$Array.snoc$u(acc, TokStar);
        continue;
      }
      if ($0._1.head === "/" || $0._1.head === "÷") {
        tokenizeExpr$a0 = $0._1.tail;
        tokenizeExpr$a1 = $m$Data_$$Array.snoc$u(acc, TokSlash);
        continue;
      }
      if ($0._1.head === "(") {
        tokenizeExpr$a0 = $0._1.tail;
        tokenizeExpr$a1 = $m$Data_$$Array.snoc$u(acc, TokLParen);
        continue;
      }
      if ($0._1.head === ")") {
        tokenizeExpr$a0 = $0._1.tail;
        tokenizeExpr$a1 = $m$Data_$$Array.snoc$u(acc, TokRParen);
        continue;
      }
      if ($0._1.head >= "0" && $0._1.head <= "9" || $0._1.head === ".") {
        const spanRes = $m$Data_$$Array.span$u(isNumChar, chars);
        const numStr = spanRes.init.join("");
        const isPlainInt = !$m$Data_$$String_CodeUnits.contains(".")(numStr);
        const $1 = $m$Data_$$Number.fromStringImpl(numStr, $m$Data_$$Number.isFinite, $m$Data_Maybe.Just, $m$Data_Maybe.Nothing);
        if ($1 === $m$Data_Maybe.Nothing) {
          return $m$Data_Maybe.Nothing;
        }
        tokenizeExpr$a0 = spanRes.rest;
        tokenizeExpr$a1 = $m$Data_$$Array.snoc$u(acc, { tag: 0 /* TokNum */, _1: $1._1, _2: isPlainInt });
        continue;
      }
      return $m$Data_Maybe.Nothing;
    }
  };
  const tokenizeExpr = ($a0) => ($a1) => tokenizeExpr$u($a0, $a1);
  const evalMathExpr$u = (allowMixedFractions, input) => {
    const $0 = tokenizeExpr$u(input.split(""), []);
    if ($0 !== $m$Data_Maybe.Nothing) {
      const $1 = parseAddSub(allowMixedFractions ? mergeMixedFractions($0._1) : $0._1);
      if ($1 !== $m$Data_Maybe.Nothing) {
        if ($1._1._2.length === 0) {
          return { _1: $1._1._1 };
        }
        return $m$Data_Maybe.Nothing;
      }
      return $m$Data_Maybe.Nothing;
    }
    return $m$Data_Maybe.Nothing;
  };
  const evalMathExpr = ($a0) => ($a1) => evalMathExpr$u($a0, $a1);
  const parseDim$u = (unit, raw) => {
    const cleaned = raw.trim().replaceAll(",", ".").replaceAll("\"", "").replaceAll("mm", "").replaceAll("cm", "").replaceAll("in", "").trim();
    if (cleaned === "") {
      return $m$Data_Maybe.Nothing;
    }
    const $0 = evalMathExpr$u(unit === 2 /* Imperial */, cleaned);
    if ($0 !== $m$Data_Maybe.Nothing) {
      if ($m$Data_$$Number.isFinite($0._1)) {
        if (unit === 0 /* Metric */) {
          return { _1: $m$Data_Int.unsafeClamp($m$Data_$$Number.round($0._1 * 10.0)) };
        }
        if (unit === 1 /* Centimeters */) {
          return { _1: $m$Data_Int.unsafeClamp($m$Data_$$Number.round($0._1 * 100.0)) };
        }
        if (unit === 2 /* Imperial */) {
          return { _1: $m$Data_Int.unsafeClamp($m$Data_$$Number.round($0._1 * 254.0)) };
        }
        $runtime.fail();
      }
      return $m$Data_Maybe.Nothing;
    }
    return $m$Data_Maybe.Nothing;
  };
  const parseDim = ($a0) => ($a1) => parseDim$u($a0, $a1);
  const formatFixed2 = (n) => {
    const hundredths = $m$Data_Int.unsafeClamp($m$Data_$$Number.round(n * 100.0));
    const neg = hundredths < 0;
    const absH = (() => {
      if (neg) {
        return -hundredths | 0;
      }
      if (!neg) {
        return hundredths;
      }
      $runtime.fail();
    })();
    const frac = absH % 100;
    return (() => {
      if (neg) {
        return "-";
      }
      if (!neg) {
        return "";
      }
      $runtime.fail();
    })() + ("" + (Math.floor(absH / 100) | 0)) + "." + (frac < 10 ? "0" + frac : "" + frac);
  };
  const formatArea$u = ($clause0, $clause1) => {
    if ($clause0 === 2 /* Imperial */) {
      return formatFixed2($clause1 / 92903.04) + " sq ft";
    }
    return formatFixed2($clause1 / 1000000.0) + " m²";
  };
  const formatArea = ($a0) => ($a1) => formatArea$u($a0, $a1);
  const formatLinear$u = ($clause0, $clause1) => {
    if ($clause0 === 2 /* Imperial */) {
      return formatFixed2($clause1 / 304.8) + " ft";
    }
    return formatFixed2($clause1 / 1000.0) + " m";
  };
  const formatLinear = ($a0) => ($a1) => formatLinear$u($a0, $a1);
  const formatFixed1 = (n) => {
    const tenths = $m$Data_Int.unsafeClamp($m$Data_$$Number.round(n * 10.0));
    const neg = tenths < 0;
    const absT = (() => {
      if (neg) {
        return -tenths | 0;
      }
      if (!neg) {
        return tenths;
      }
      $runtime.fail();
    })();
    return (() => {
      if (neg) {
        return "-";
      }
      if (!neg) {
        return "";
      }
      $runtime.fail();
    })() + ("" + (Math.floor(absT / 10) | 0)) + "." + ("" + absT % 10);
  };
  const formatPercent = (pct) => formatFixed1(pct) + "%";
  const formatMoney = (amt) => formatFixed2(amt);
  const escapeXml = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
  return { TokNum: TokNum, TokPlus: TokPlus, TokMinus: TokMinus, TokStar: TokStar, TokSlash: TokSlash, TokLParen: TokLParen, TokRParen: TokRParen, gcdInt: gcdInt, reduceFraction: reduceFraction, formatDimBare: formatDimBare, formatDim: formatDim, mergeMixedFractions: mergeMixedFractions, parsePrimary: parsePrimary, parseUnary: parseUnary, parseMulDiv: parseMulDiv, parseAddSub: parseAddSub, isNumChar: isNumChar, tokenizeExpr: tokenizeExpr, evalMathExpr: evalMathExpr, parseDim: parseDim, formatFixed2: formatFixed2, formatArea: formatArea, formatLinear: formatLinear, formatFixed1: formatFixed1, formatPercent: formatPercent, formatMoney: formatMoney, escapeXml: escapeXml, gcdInt$u: gcdInt$u, reduceFraction$u: reduceFraction$u, formatDimBare$u: formatDimBare$u, formatDim$u: formatDim$u, tokenizeExpr$u: tokenizeExpr$u, evalMathExpr$u: evalMathExpr$u, parseDim$u: parseDim$u, formatArea$u: formatArea$u, formatLinear$u: formatLinear$u };
})();

const $m$Cutlist_Export = (() => {
  const fmtNum = (n) => {
    const scaled = $m$Data_Int.unsafeClamp($m$Data_$$Number.round(n * 100.0));
    const neg = scaled < 0;
    const absS = (() => {
      if (neg) {
        return -scaled | 0;
      }
      if (!neg) {
        return scaled;
      }
      $runtime.fail();
    })();
    const frac = absS % 100;
    return (() => {
      if (neg) {
        return "-";
      }
      if (!neg) {
        return "";
      }
      $runtime.fail();
    })() + ("" + (Math.floor(absS / 100) | 0)) + "." + (frac < 10 ? "0" + frac : "" + frac);
  };
  const dxfLine$u = (layer, x1, y1, x2, y2) => ["0", "LINE", "8", layer, "10", fmtNum(x1), "20", fmtNum(y1), "11", fmtNum(x2), "21", fmtNum(y2)].join("\n");
  const dxfLine = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => dxfLine$u($a0, $a1, $a2, $a3, $a4);
  const dxfRect$u = (layer, x, y, w, h) => [["0", "LINE", "8", layer, "10", fmtNum(x), "20", fmtNum(y), "11", fmtNum(x + w), "21", fmtNum(y)].join("\n"), ["0", "LINE", "8", layer, "10", fmtNum(x + w), "20", fmtNum(y), "11", fmtNum(x + w), "21", fmtNum(y + h)].join("\n"), ["0", "LINE", "8", layer, "10", fmtNum(x + w), "20", fmtNum(y + h), "11", fmtNum(x), "21", fmtNum(y + h)].join("\n"), ["0", "LINE", "8", layer, "10", fmtNum(x), "20", fmtNum(y + h), "11", fmtNum(x), "21", fmtNum(y)].join("\n")].join("\n");
  const dxfRect = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => dxfRect$u($a0, $a1, $a2, $a3, $a4);
  const dxfText$u = (layer, x, y, height, txt) => ["0", "TEXT", "8", layer, "10", fmtNum(x), "20", fmtNum(y), "40", fmtNum(height), "1", txt.replaceAll("\n", " ")].join("\n");
  const dxfText = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => dxfText$u($a0, $a1, $a2, $a3, $a4);
  const exportSheetDxf$u = (unit, sheet) => {
    const toUnit = (d) => {
      if (unit === 0 /* Metric */) {
        return d / 10.0;
      }
      if (unit === 1 /* Centimeters */) {
        return d / 100.0;
      }
      if (unit === 2 /* Imperial */) {
        return d / 254.0;
      }
      $runtime.fail();
    };
    const sheetH = toUnit(sheet.width);
    const sheetW = toUnit(sheet.length);
    return (() => {
      const $arr = [["0", "SECTION", "2", "HEADER", "9", "$INSUNITS", "70", (() => {
        if (unit === 0 /* Metric */) {
          return "4";
        }
        if (unit === 1 /* Centimeters */) {
          return "5";
        }
        if (unit === 2 /* Imperial */) {
          return "1";
        }
        $runtime.fail();
      })(), "0", "ENDSEC", "0", "SECTION", "2", "ENTITIES"].join("\n"), dxfRect$u("SHEET", 0.0, 0.0, sheetW, sheetH), (() => {
        if (sheet.trim > 0) {
          const t = toUnit(sheet.trim);
          return dxfRect$u("TRIM", t, t, sheetW - 2.0 * t, sheetH - 2.0 * t);
        }
        return "";
      })(), (() => {
        const $arr = sheet.parts;
        const $len = $arr.length;
        const $res1 = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const p = $arr[$i];
          $res1[$i] = (() => {
            const x = toUnit(p.x);
            const w = toUnit(p.w);
            const h = toUnit(p.h);
            const yBottom = sheetH - (toUnit(p.y) + h);
            return dxfRect$u("PARTS", x, yBottom, w, h) + "\n" + (() => {
              const x$1 = x + w / 2.0;
              const y = yBottom + h / 2.0;
              const height = (() => {
                if (w < h) {
                  const $0 = w * 0.16;
                  const $1 = toUnit(180);
                  if ($0 < $1) {
                    if (1.0 < $0) {
                      return $0;
                    }
                    if (1.0 === $0) {
                      return 1.0;
                    }
                    return 1.0;
                  }
                  if ($0 === $1) {
                    if (1.0 < $0) {
                      return $0;
                    }
                    if (1.0 === $0) {
                      return 1.0;
                    }
                    return 1.0;
                  }
                  if (1.0 < $1) {
                    return $1;
                  }
                  if (1.0 === $1) {
                    return 1.0;
                  }
                  return 1.0;
                }
                if (w === h) {
                  const $0 = w * 0.16;
                  const $1 = toUnit(180);
                  if ($0 < $1) {
                    if (1.0 < $0) {
                      return $0;
                    }
                    if (1.0 === $0) {
                      return 1.0;
                    }
                    return 1.0;
                  }
                  if ($0 === $1) {
                    if (1.0 < $0) {
                      return $0;
                    }
                    if (1.0 === $0) {
                      return 1.0;
                    }
                    return 1.0;
                  }
                  if (1.0 < $1) {
                    return $1;
                  }
                  if (1.0 === $1) {
                    return 1.0;
                  }
                  return 1.0;
                }
                const $0 = h * 0.16;
                const $1 = toUnit(180);
                if ($0 < $1) {
                  if (1.0 < $0) {
                    return $0;
                  }
                  if (1.0 === $0) {
                    return 1.0;
                  }
                  return 1.0;
                }
                if ($0 === $1) {
                  if (1.0 < $0) {
                    return $0;
                  }
                  if (1.0 === $0) {
                    return 1.0;
                  }
                  return 1.0;
                }
                if (1.0 < $1) {
                  return $1;
                }
                if (1.0 === $1) {
                  return 1.0;
                }
                return 1.0;
              })();
              const txt = p.label;
              return ["0", "TEXT", "8", "LABELS", "10", fmtNum(x$1), "20", fmtNum(y), "40", fmtNum(height), "1", txt.replaceAll("\n", " ")].join("\n");
            })();
          })();
        }
        return $res1;
      })().join("\n"), (() => {
        const $arr = sheet.cuts;
        const $len = $arr.length;
        const $res1 = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const c = $arr[$i];
          $res1[$i] = (() => {
            if (c.orientation === 0 /* Horizontal */) {
              const y = sheetH - toUnit(c.position);
              const x1 = toUnit(c.start);
              const x2 = toUnit(c.end);
              return ["0", "LINE", "8", "CUTS", "10", fmtNum(x1), "20", fmtNum(y), "11", fmtNum(x2), "21", fmtNum(y)].join("\n");
            }
            if (c.orientation === 1 /* Vertical */) {
              const x = toUnit(c.position);
              const y1 = sheetH - toUnit(c.start);
              const y2 = sheetH - toUnit(c.end);
              return ["0", "LINE", "8", "CUTS", "10", fmtNum(x), "20", fmtNum(y1), "11", fmtNum(x), "21", fmtNum(y2)].join("\n");
            }
            $runtime.fail();
          })();
        }
        return $res1;
      })().join("\n"), ["0", "ENDSEC", "0", "EOF", ""].join("\n")];
      const $len = $arr.length;
      const $res = [];
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const $fe = $arr[$i];
        const s = $fe;
        if (!(s === "")) {
          $res.push($fe);
        }
      }
      return $res;
    })().join("\n");
  };
  const exportSheetDxf = ($a0) => ($a1) => exportSheetDxf$u($a0, $a1);
  const stripQuotes = (s) => {
    const $0 = $m$Data_$$String_CodeUnits.stripPrefix$u("\"", s);
    const s1 = $0 === $m$Data_Maybe.Nothing ? s : $0._1;
    const $1 = $m$Data_$$String_CodeUnits.stripSuffix$u("\"", s1);
    if ($1 === $m$Data_Maybe.Nothing) {
      return s1;
    }
    return $1._1;
  };
  const parseLine$u = (unit, startIndex, idx, line) => {
    const $arr = line.split($m$Data_$$String_CodeUnits.contains("\t")(line) ? "\t" : $m$Data_$$String_CodeUnits.contains(";")(line) ? ";" : ",");
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const x = $arr[$i];
      $res[$i] = (() => {
        const $0 = $m$Data_$$String_CodeUnits.stripPrefix$u("\"", x);
        const s1 = $0 === $m$Data_Maybe.Nothing ? x : $0._1;
        const $1 = $m$Data_$$String_CodeUnits.stripSuffix$u("\"", s1);
        if ($1 === $m$Data_Maybe.Nothing) {
          return s1;
        }
        return $1._1;
      })().trim();
    }
    const cols = $res;
    const partId = "csv-" + ((startIndex + idx | 0) + 1 | 0);
    if (cols.length === 2) {
      const $0 = $m$Cutlist_Format.parseDim$u(unit, cols[0]);
      if ($0 !== $m$Data_Maybe.Nothing) {
        const $1 = $m$Cutlist_Format.parseDim$u(unit, cols[1]);
        if ($1 !== $m$Data_Maybe.Nothing) {
          if ($0._1 > 0 && $1._1 > 0) {
            return { _1: { id: partId, label: "Part " + ((startIndex + idx | 0) + 1 | 0), length: $0._1, width: $1._1, qty: 1, grain: $m$Cutlist_Types.GrainFree, banding: $m$Cutlist_Types.noBanding } };
          }
          return $m$Data_Maybe.Nothing;
        }
        return $m$Data_Maybe.Nothing;
      }
      return $m$Data_Maybe.Nothing;
    }
    if (cols.length === 3) {
      const $0 = $m$Cutlist_Format.parseDim$u(unit, cols[0]);
      const $1 = $m$Cutlist_Format.parseDim$u(unit, cols[1]);
      const $2 = $m$Data_Int.fromString(cols[2]);
      if ($0 !== $m$Data_Maybe.Nothing && ($1 !== $m$Data_Maybe.Nothing && ($2 !== $m$Data_Maybe.Nothing && ($0._1 > 0 && ($1._1 > 0 && $2._1 > 0))))) {
        return { _1: { id: partId, label: "Part " + ((startIndex + idx | 0) + 1 | 0), length: $0._1, width: $1._1, qty: $2._1, grain: $m$Cutlist_Types.GrainFree, banding: $m$Cutlist_Types.noBanding } };
      }
      const $3 = $m$Cutlist_Format.parseDim$u(unit, cols[1]);
      if ($3 !== $m$Data_Maybe.Nothing) {
        const $4 = $m$Cutlist_Format.parseDim$u(unit, cols[2]);
        if ($4 !== $m$Data_Maybe.Nothing) {
          if ($3._1 > 0 && $4._1 > 0) {
            return { _1: { id: partId, label: cols[0] === "" ? "Part " + ((startIndex + idx | 0) + 1 | 0) : cols[0], length: $3._1, width: $4._1, qty: 1, grain: $m$Cutlist_Types.GrainFree, banding: $m$Cutlist_Types.noBanding } };
          }
          return $m$Data_Maybe.Nothing;
        }
        return $m$Data_Maybe.Nothing;
      }
      return $m$Data_Maybe.Nothing;
    }
    const $0 = 0 < cols.length ? { _1: cols[0] } : $m$Data_Maybe.Nothing;
    const $1 = 1 < cols.length ? { _1: cols[1] } : $m$Data_Maybe.Nothing;
    const $2 = 2 < cols.length ? { _1: cols[2] } : $m$Data_Maybe.Nothing;
    const $3 = 3 < cols.length ? { _1: cols[3] } : $m$Data_Maybe.Nothing;
    if ($0 !== $m$Data_Maybe.Nothing && ($1 !== $m$Data_Maybe.Nothing && ($2 !== $m$Data_Maybe.Nothing && $3 !== $m$Data_Maybe.Nothing))) {
      const $4 = $m$Cutlist_Format.parseDim$u(unit, $1._1);
      if ($4 !== $m$Data_Maybe.Nothing) {
        const $5 = $m$Cutlist_Format.parseDim$u(unit, $2._1);
        if ($5 !== $m$Data_Maybe.Nothing) {
          const $6 = $m$Data_Int.fromString($3._1);
          const $7 = $6 === $m$Data_Maybe.Nothing ? 1 : $6._1;
          if (1 < $7) {
            const grainDir = (() => {
              if (4 < cols.length) {
                const low = cols[4].toLowerCase();
                if (low === "w" || (low === "width" || (low === "larg" || low === "largeur"))) {
                  return $m$Cutlist_Types.GrainWidth;
                }
                if (low === "l" || (low === "length" || (low === "long" || (low === "longueur" || (low === "false" || (low === "no" || (low === "non" || (low === "0" || low === "lock")))))))) {
                  return $m$Cutlist_Types.GrainLength;
                }
                return $m$Cutlist_Types.GrainFree;
              }
              return $m$Cutlist_Types.GrainFree;
            })();
            if ($4._1 > 0 && $5._1 > 0) {
              return { _1: { id: partId, label: $0._1 === "" ? "Part " + ((startIndex + idx | 0) + 1 | 0) : $0._1, length: $4._1, width: $5._1, qty: $7, grain: grainDir, banding: $m$Cutlist_Types.noBanding } };
            }
            return $m$Data_Maybe.Nothing;
          }
          if (1 === $7) {
            const grainDir = (() => {
              if (4 < cols.length) {
                const low = cols[4].toLowerCase();
                if (low === "w" || (low === "width" || (low === "larg" || low === "largeur"))) {
                  return $m$Cutlist_Types.GrainWidth;
                }
                if (low === "l" || (low === "length" || (low === "long" || (low === "longueur" || (low === "false" || (low === "no" || (low === "non" || (low === "0" || low === "lock")))))))) {
                  return $m$Cutlist_Types.GrainLength;
                }
                return $m$Cutlist_Types.GrainFree;
              }
              return $m$Cutlist_Types.GrainFree;
            })();
            if ($4._1 > 0 && $5._1 > 0) {
              return { _1: { id: partId, label: $0._1 === "" ? "Part " + ((startIndex + idx | 0) + 1 | 0) : $0._1, length: $4._1, width: $5._1, qty: 1, grain: grainDir, banding: $m$Cutlist_Types.noBanding } };
            }
            return $m$Data_Maybe.Nothing;
          }
          const grainDir = (() => {
            if (4 < cols.length) {
              const low = cols[4].toLowerCase();
              if (low === "w" || (low === "width" || (low === "larg" || low === "largeur"))) {
                return $m$Cutlist_Types.GrainWidth;
              }
              if (low === "l" || (low === "length" || (low === "long" || (low === "longueur" || (low === "false" || (low === "no" || (low === "non" || (low === "0" || low === "lock")))))))) {
                return $m$Cutlist_Types.GrainLength;
              }
              return $m$Cutlist_Types.GrainFree;
            }
            return $m$Cutlist_Types.GrainFree;
          })();
          if ($4._1 > 0 && $5._1 > 0) {
            return { _1: { id: partId, label: $0._1 === "" ? "Part " + ((startIndex + idx | 0) + 1 | 0) : $0._1, length: $4._1, width: $5._1, qty: 1, grain: grainDir, banding: $m$Cutlist_Types.noBanding } };
          }
          return $m$Data_Maybe.Nothing;
        }
        return $m$Data_Maybe.Nothing;
      }
      return $m$Data_Maybe.Nothing;
    }
    return $m$Data_Maybe.Nothing;
  };
  const parseLine = ($a0) => ($a1) => ($a2) => ($a3) => parseLine$u($a0, $a1, $a2, $a3);
  const parsePartsCsv$u = (unit, startIndex, raw) => $m$Control_Bind.arrayBind((() => {
    const $mwif = parseLine(unit)(startIndex);
    const $arr = raw.replaceAll("\r\n", "\n").replaceAll("\r", "\n").split("\n");
    const $len = $arr.length;
    let $mwi = 0;
    const $res = [];
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const $fe = $m$Data_$$String_Common.trim($arr[$i]);
      const l = $fe;
      if (!(l === "")) {
        $mwi = $mwi + 1;
        $res.push($mwif($mwi)($fe));
      }
    }
    return $res;
  })())((x) => {
    if (x === $m$Data_Maybe.Nothing) {
      return [];
    }
    return [x._1];
  });
  const parsePartsCsv = ($a0) => ($a1) => ($a2) => parsePartsCsv$u($a0, $a1, $a2);
  return { fmtNum: fmtNum, dxfLine: dxfLine, dxfRect: dxfRect, dxfText: dxfText, exportSheetDxf: exportSheetDxf, stripQuotes: stripQuotes, parseLine: parseLine, parsePartsCsv: parsePartsCsv, dxfLine$u: dxfLine$u, dxfRect$u: dxfRect$u, dxfText$u: dxfText$u, exportSheetDxf$u: exportSheetDxf$u, parseLine$u: parseLine$u, parsePartsCsv$u: parsePartsCsv$u };
})();

const $m$Cutlist_Solver1D = (() => {
  const sanitizeSettings1D = (s) => ({ kerf: (() => {
    const $0 = s.kerf;
    if (0 < $0) {
      return s.kerf;
    }
    if (0 === $0) {
      return 0;
    }
    return 0;
  })(), trim: (() => {
    const $0 = s.trim;
    if (0 < $0) {
      return s.trim;
    }
    if (0 === $0) {
      return 0;
    }
    return 0;
  })(), trimOffcuts: s.trimOffcuts, minOffcutDim: (() => {
    const $0 = s.minOffcutDim;
    if (1 < $0) {
      return s.minOffcutDim;
    }
    if (1 === $0) {
      return 1;
    }
    return 1;
  })() });
  const expandParts1D = (specs) => {
    const $xs = $m$Control_Bind.arrayBind(specs)((p) => {
      if (p.qty <= 0 || p.length <= 0) {
        return [];
      }
      const $rs = 1;
      const $re = p.qty;
      const $rstep = $rs > $re ? -1 : 1;
      const $len = ($rstep * ($re - $rs) | 0) + 1 | 0;
      let $rv = $rs;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const idx = $rv;
        $res[$i] = { partId: p.id, instanceIndex: idx, label: p.label, length: p.length };
        $rv = $rv + $rstep | 0;
      }
      return $res;
    });
    if ($xs.length < 2) {
      return $xs;
    }
    const $cmpFn = ($sa, $sb) => {
      const a = $sa;
      const b = $sb;
      const $sc = (() => {
        const $0 = b.length;
        const $1 = a.length;
        if ($0 < $1) {
          return $m$Data_Ordering.LT;
        }
        if ($0 === $1) {
          const $2 = a.partId;
          const $3 = b.partId;
          if ($2 < $3) {
            return $m$Data_Ordering.LT;
          }
          if ($2 === $3) {
            return $m$Data_Ordering.EQ;
          }
          return $m$Data_Ordering.GT;
        }
        return $m$Data_Ordering.GT;
      })();
      return $sc === 0 ? -1 : $sc === 2 ? 0 : 1;
    };
    if ($xs.includes(undefined)) {
      return $xs.map(($sv) => [$sv]).sort(($sa1, $sb1) => $cmpFn($sa1[0], $sb1[0])).map(($sv1) => $sv1[0]);
    }
    return $xs.slice().sort($cmpFn);
  };
  const pickBetter1D$u = (a, b) => {
    if (b.metrics.totalPartsUnplaced < a.metrics.totalPartsUnplaced) {
      return b;
    }
    if (a.metrics.totalPartsUnplaced < b.metrics.totalPartsUnplaced) {
      return a;
    }
    if (b.metrics.barsUsed < a.metrics.barsUsed) {
      return b;
    }
    if (a.metrics.barsUsed < b.metrics.barsUsed) {
      return a;
    }
    if (b.metrics.totalCost + 0.001 < a.metrics.totalCost) {
      return b;
    }
    if (a.metrics.totalCost + 0.001 < b.metrics.totalCost) {
      return a;
    }
    if (b.metrics.freshBarsUsed < a.metrics.freshBarsUsed) {
      return b;
    }
    if (a.metrics.freshBarsUsed < b.metrics.freshBarsUsed) {
      return a;
    }
    if (b.metrics.totalReusableOffcutMm > a.metrics.totalReusableOffcutMm + 1.0) {
      return b;
    }
    if (a.metrics.totalReusableOffcutMm > b.metrics.totalReusableOffcutMm + 1.0) {
      return a;
    }
    if (b.metrics.overallEfficiencyPct > a.metrics.overallEfficiencyPct) {
      return b;
    }
    return a;
  };
  const pickBetter1D = ($a0) => ($a1) => pickBetter1D$u($a0, $a1);
  const addPartToBar$u = (kerf, bar, p) => ({ parts: $m$Data_$$Array.snoc$u(bar.parts, p), stock: bar.stock, trim: bar.trim, usable: bar.usable, usedWithKerf: bar.parts.length === 0 ? p.length : (bar.usedWithKerf + kerf | 0) + p.length | 0 });
  const addPartToBar = ($a0) => ($a1) => ($a2) => addPartToBar$u($a0, $a1, $a2);
  const computeMetrics1D$u = (rawParts, bars, unplaced) => {
    const barsUsed = bars.length;
    const offcutsUsed = (() => {
      const $arr = bars;
      const $len = $arr.length;
      const $res = [];
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const $fe = $arr[$i];
        const $w0 = $fe;
        if ($w0.isOffcut) {
          $res.push($fe);
        }
      }
      return $res;
    })().length;
    const $arr$i0 = bars;
    const $len$i0 = $arr$i0.length;
    let $acc$i0 = 0;
    for (let $i = 0; $i < $len$i0; $i = $i + 1) {
      const acc$1 = $acc$i0;
      const b = $arr$i0[$i];
      $acc$i0 = acc$1 + b.length | 0;
    }
    const totalStockMm = $acc$i0 / 10.0;
    const $arr$i1 = bars;
    const $len$i1 = $arr$i1.length;
    let $acc$i1 = 0;
    for (let $i = 0; $i < $len$i1; $i = $i + 1) {
      const acc$1 = $acc$i1;
      const b = $arr$i1[$i];
      $acc$i1 = acc$1 + (() => {
        const $arr1 = b.parts;
        const $len1 = $arr1.length;
        let $acc2 = 0;
        for (let $i1 = 0; $i1 < $len1; $i1 = $i1 + 1) {
          const s = $acc2;
          const p = $arr1[$i1];
          $acc2 = s + p.length | 0;
        }
        return $acc2;
      })() | 0;
    }
    const totalUsedMm = $acc$i1 / 10.0;
    return { barsUsed, freshBarsUsed: barsUsed - offcutsUsed | 0, offcutsUsed, totalPartsRequested: (() => {
      const $arr = rawParts;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const p = $arr[$i];
        const $0 = p.qty;
        if (0 < $0) {
          $acc = acc$1 + p.qty | 0;
        } else if (0 === $0) {
          $acc = acc$1 + 0 | 0;
        } else {
          $acc = acc$1 + 0 | 0;
        }
      }
      return $acc;
    })(), totalPartsPlaced: (() => {
      const $arr = bars;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const b = $arr[$i];
        $acc = acc$1 + b.parts.length | 0;
      }
      return $acc;
    })(), totalPartsUnplaced: (() => {
      const $arr = unplaced;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const u = $arr[$i];
        $acc = acc$1 + u.qty | 0;
      }
      return $acc;
    })(), totalStockLengthMm: totalStockMm, totalUsedLengthMm: totalUsedMm, totalWasteLengthMm: (() => {
      const $0 = totalStockMm - totalUsedMm;
      if (0.0 < $0) {
        return $0;
      }
      if (0.0 === $0) {
        return 0.0;
      }
      return 0.0;
    })(), totalReusableOffcutMm: (() => {
      const $arr = bars;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const b = $arr[$i];
        if (b.reusable) {
          $acc = acc$1 + b.leftover | 0;
        } else {
          $acc = acc$1 + 0 | 0;
        }
      }
      return $acc;
    })() / 10.0, overallEfficiencyPct: totalStockMm <= 0.0 ? 0.0 : totalUsedMm / totalStockMm * 100.0, totalCutCount: (() => {
      const $arr = bars;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const b = $arr[$i];
        $acc = acc$1 + b.cuts.length | 0;
      }
      return $acc;
    })(), totalCost: (() => {
      const $arr = bars;
      const $len = $arr.length;
      let $acc = 0.0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const $w0 = $arr[$i];
        $acc = $m$Data_Semiring.numAdd($acc)($w0.cost);
      }
      return $acc;
    })() };
  };
  const computeMetrics1D = ($a0) => ($a1) => ($a2) => computeMetrics1D$u($a0, $a1, $a2);
  const finalizeBar1D$u = (settings, idx, bar) => {
    const $arr$i2 = bar.parts;
    const $len$i2 = $arr$i2.length;
    let $acc$i1 = { cursor: bar.trim, placed: [], cuts: [], cutSeq: 1 };
    for (let $i = 0; $i < $len$i2; $i = $i + 1) {
      const acc$1 = $acc$i1;
      const _arg3 = { _1: $i, _2: $arr$i2[$i] };
      const $0 = _arg3._2;
      const placed = { partId: $0.partId, instanceIndex: $0.instanceIndex, label: $0.label, start: acc$1.cursor, length: $0.length };
      const endPos = acc$1.cursor + $0.length | 0;
      const isLast = _arg3._1 === (bar.parts.length - 1 | 0);
      if (isLast) {
        $acc$i1 = { cursor: endPos, cutSeq: acc$1.cutSeq, cuts: acc$1.cuts, placed: (() => {
          const $1 = acc$1.placed;
          const result = $1.slice();
          result.push(placed);
          return result;
        })() };
      } else if (!isLast) {
        $acc$i1 = { cursor: endPos + settings.kerf | 0, placed: (() => {
          const $1 = acc$1.placed;
          const result = $1.slice();
          result.push(placed);
          return result;
        })(), cuts: (() => {
          const $1 = acc$1.cuts;
          const result = $1.slice();
          result.push({ index: 0, seqNum: acc$1.cutSeq, position: endPos, measure: $0.length, label: $0.label, isTrim: false });
          return result;
        })(), cutSeq: acc$1.cutSeq + 1 | 0 };
      } else {
        $runtime.fail();
      }
    }
    const placedRes = $acc$i1;
    const $0 = (bar.stock.length - bar.trim | 0) - placedRes.cursor | 0;
    const $1 = 0 < $0 ? $m$Data_Ordering.LT : 0 === $0 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const remAfterLast = (() => {
      if ($1 === 0 /* LT */) {
        return $0;
      }
      if ($1 === 2 /* EQ */) {
        return 0;
      }
      if ($1 === 1 /* GT */) {
        return 0;
      }
      $runtime.fail();
    })();
    if (bar.parts.length === 0) {
      const $arr$i0 = placedRes.placed;
      const $len$i0 = $arr$i0.length;
      let $acc = 0;
      for (let $i = 0; $i < $len$i0; $i = $i + 1) {
        const acc$1 = $acc;
        const p = $arr$i0[$i];
        $acc = acc$1 + p.length | 0;
      }
      const usedLen = $acc;
      return { barIndex: idx + 1 | 0, stockId: bar.stock.id, stockLabel: bar.stock.label, length: bar.stock.length, trim: bar.trim, cost: bar.stock.cost, isOffcut: bar.stock.isOffcut, parts: placedRes.placed, cuts: (() => {
        const $arr = (bar.trim > 0 ? [{ index: 0, seqNum: 1, position: bar.trim, measure: bar.trim, label: "Trim start", isTrim: true }, { index: 0, seqNum: 2, position: bar.stock.length - bar.trim | 0, measure: bar.trim, label: "Trim end", isTrim: true }] : []).concat([]);
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const i$1 = $i;
          const c = $arr[$i];
          $res[$i] = { index: i$1 + 1 | 0, isTrim: c.isTrim, label: c.label, measure: c.measure, position: c.position, seqNum: c.seqNum };
        }
        return $res;
      })(), leftover: bar.usable, reusable: bar.usable >= settings.minOffcutDim, efficiencyPct: bar.stock.length <= 0 ? 0.0 : usedLen / bar.stock.length * 100.0 };
    }
    if (remAfterLast > 0) {
      const $2 = placedRes.cuts;
      const $3 = { index: 0, seqNum: placedRes.cutSeq, position: placedRes.cursor, measure: (() => {
        const $3 = placedRes.placed.length - 1 | 0;
        if ($3 >= 0 && $3 < placedRes.placed.length) {
          return placedRes.placed[$3].length;
        }
        return 0;
      })(), label: (() => {
        const $3 = placedRes.placed.length - 1 | 0;
        if ($3 >= 0 && $3 < placedRes.placed.length) {
          return placedRes.placed[$3].label;
        }
        return "";
      })(), isTrim: false };
      const $4 = remAfterLast - settings.kerf | 0;
      if (0 < $4) {
        const $arr$i0 = placedRes.placed;
        const $len$i0 = $arr$i0.length;
        let $acc = 0;
        for (let $i = 0; $i < $len$i0; $i = $i + 1) {
          const acc$1 = $acc;
          const p = $arr$i0[$i];
          $acc = acc$1 + p.length | 0;
        }
        const usedLen = $acc;
        return { barIndex: idx + 1 | 0, stockId: bar.stock.id, stockLabel: bar.stock.label, length: bar.stock.length, trim: bar.trim, cost: bar.stock.cost, isOffcut: bar.stock.isOffcut, parts: placedRes.placed, cuts: (() => {
          const $arr = (bar.trim > 0 ? [{ index: 0, seqNum: 1, position: bar.trim, measure: bar.trim, label: "Trim start", isTrim: true }, { index: 0, seqNum: 2, position: bar.stock.length - bar.trim | 0, measure: bar.trim, label: "Trim end", isTrim: true }] : []).concat((() => {
            const result = $2.slice();
            result.push($3);
            return result;
          })());
          const $len = $arr.length;
          const $res = new Array($len);
          for (let $i = 0; $i < $len; $i = $i + 1) {
            const i$1 = $i;
            const c = $arr[$i];
            $res[$i] = { index: i$1 + 1 | 0, isTrim: c.isTrim, label: c.label, measure: c.measure, position: c.position, seqNum: c.seqNum };
          }
          return $res;
        })(), leftover: $4, reusable: $4 >= settings.minOffcutDim, efficiencyPct: bar.stock.length <= 0 ? 0.0 : usedLen / bar.stock.length * 100.0 };
      }
      if (0 === $4) {
        const $arr$i0 = placedRes.placed;
        const $len$i0 = $arr$i0.length;
        let $acc = 0;
        for (let $i = 0; $i < $len$i0; $i = $i + 1) {
          const acc$1 = $acc;
          const p = $arr$i0[$i];
          $acc = acc$1 + p.length | 0;
        }
        const usedLen = $acc;
        return { barIndex: idx + 1 | 0, stockId: bar.stock.id, stockLabel: bar.stock.label, length: bar.stock.length, trim: bar.trim, cost: bar.stock.cost, isOffcut: bar.stock.isOffcut, parts: placedRes.placed, cuts: (() => {
          const $arr = (bar.trim > 0 ? [{ index: 0, seqNum: 1, position: bar.trim, measure: bar.trim, label: "Trim start", isTrim: true }, { index: 0, seqNum: 2, position: bar.stock.length - bar.trim | 0, measure: bar.trim, label: "Trim end", isTrim: true }] : []).concat((() => {
            const result = $2.slice();
            result.push($3);
            return result;
          })());
          const $len = $arr.length;
          const $res = new Array($len);
          for (let $i = 0; $i < $len; $i = $i + 1) {
            const i$1 = $i;
            const c = $arr[$i];
            $res[$i] = { index: i$1 + 1 | 0, isTrim: c.isTrim, label: c.label, measure: c.measure, position: c.position, seqNum: c.seqNum };
          }
          return $res;
        })(), leftover: 0, reusable: 0 >= settings.minOffcutDim, efficiencyPct: bar.stock.length <= 0 ? 0.0 : usedLen / bar.stock.length * 100.0 };
      }
      const $arr$i1 = placedRes.placed;
      const $len$i1 = $arr$i1.length;
      let $acc$i0 = 0;
      for (let $i = 0; $i < $len$i1; $i = $i + 1) {
        const acc$1 = $acc$i0;
        const p = $arr$i1[$i];
        $acc$i0 = acc$1 + p.length | 0;
      }
      const usedLen = $acc$i0;
      return { barIndex: idx + 1 | 0, stockId: bar.stock.id, stockLabel: bar.stock.label, length: bar.stock.length, trim: bar.trim, cost: bar.stock.cost, isOffcut: bar.stock.isOffcut, parts: placedRes.placed, cuts: (() => {
        const $arr = (bar.trim > 0 ? [{ index: 0, seqNum: 1, position: bar.trim, measure: bar.trim, label: "Trim start", isTrim: true }, { index: 0, seqNum: 2, position: bar.stock.length - bar.trim | 0, measure: bar.trim, label: "Trim end", isTrim: true }] : []).concat((() => {
          const result = $2.slice();
          result.push($3);
          return result;
        })());
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const i$1 = $i;
          const c = $arr[$i];
          $res[$i] = { index: i$1 + 1 | 0, isTrim: c.isTrim, label: c.label, measure: c.measure, position: c.position, seqNum: c.seqNum };
        }
        return $res;
      })(), leftover: 0, reusable: 0 >= settings.minOffcutDim, efficiencyPct: bar.stock.length <= 0 ? 0.0 : usedLen / bar.stock.length * 100.0 };
    }
    const $arr$i3 = placedRes.placed;
    const $len$i3 = $arr$i3.length;
    let $acc$i2 = 0;
    for (let $i = 0; $i < $len$i3; $i = $i + 1) {
      const acc$1 = $acc$i2;
      const p = $arr$i3[$i];
      $acc$i2 = acc$1 + p.length | 0;
    }
    const usedLen = $acc$i2;
    return { barIndex: idx + 1 | 0, stockId: bar.stock.id, stockLabel: bar.stock.label, length: bar.stock.length, trim: bar.trim, cost: bar.stock.cost, isOffcut: bar.stock.isOffcut, parts: placedRes.placed, cuts: (() => {
      const $arr = (bar.trim > 0 ? [{ index: 0, seqNum: 1, position: bar.trim, measure: bar.trim, label: "Trim start", isTrim: true }, { index: 0, seqNum: 2, position: bar.stock.length - bar.trim | 0, measure: bar.trim, label: "Trim end", isTrim: true }] : []).concat(placedRes.cuts);
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const i$1 = $i;
        const c = $arr[$i];
        $res[$i] = { index: i$1 + 1 | 0, isTrim: c.isTrim, label: c.label, measure: c.measure, position: c.position, seqNum: c.seqNum };
      }
      return $res;
    })(), leftover: 0, reusable: 0 >= settings.minOffcutDim, efficiencyPct: bar.stock.length <= 0 ? 0.0 : usedLen / bar.stock.length * 100.0 };
  };
  const finalizeBar1D = ($a0) => ($a1) => ($a2) => finalizeBar1D$u($a0, $a1, $a2);
  const groupUnplaced1D = /*#__PURE__*/ $m$Data_Foldable.foldlArray((acc) => (item) => {
    const $0 = $m$Data_$$Array.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, (u) => u.partId === item.part.partId && u.reason === item.reason, acc);
    if ($0 === $m$Data_Maybe.Nothing) {
      const result = acc.slice();
      result.push({ partId: item.part.partId, label: item.part.label, length: item.part.length, qty: 1, reason: item.reason });
      return result;
    }
    if ($0._1 >= 0 && $0._1 < acc.length) {
      const $1 = $m$Data_$$Array._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0._1, (() => {
        const $1 = acc[$0._1];
        return { label: $1.label, length: $1.length, partId: $1.partId, qty: $1.qty + 1 | 0, reason: $1.reason };
      })(), acc);
      if ($1 === $m$Data_Maybe.Nothing) {
        return acc;
      }
      return $1._1;
    }
    return acc;
  })([]);
  const buildPlan1D$u = (strategy, settings, rawParts, openBars, rawUnplaced) => {
    const $mwif = finalizeBar1D(settings);
    const $arr = openBars;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      $res[$i] = $mwif($i)($arr[$i]);
    }
    const bars = $res;
    const unplaced = groupUnplaced1D(rawUnplaced);
    return { strategy, settings, bars, unplaced, metrics: computeMetrics1D$u(rawParts, bars, unplaced) };
  };
  const buildPlan1D = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => buildPlan1D$u($a0, $a1, $a2, $a3, $a4);
  const diagnoseUnplaced1D$u = (settings, trackers, len) => {
    if (trackers.length === 0) {
      return "No stock bars configured";
    }
    if (!(() => {
      const $arr = trackers;
      const $len1 = $arr.length;
      for (let $i = 0; $i < $len1; $i = $i + 1) {
        const tr = $arr[$i];
        if (tr.remaining === $m$Data_Maybe.Nothing ? true : tr.remaining._1 > 0) {
          return true;
        }
      }
      return false;
    })()) {
      return "Stock bar quantity exhausted";
    }
    const anyFitsIgnoringQty = (() => {
      const $arr = trackers;
      const $len1 = $arr.length;
      for (let $i = 0; $i < $len1; $i = $i + 1) {
        const tr = $arr[$i];
        if (tr.stock.isOffcut && !settings.trimOffcuts ? len <= (tr.stock.length - Math.imul(2, 0) | 0) : len <= (tr.stock.length - Math.imul(2, settings.trim) | 0)) {
          return true;
        }
      }
      return false;
    })();
    if (anyFitsIgnoringQty) {
      return "Stock bar quantity exhausted";
    }
    if (!anyFitsIgnoringQty) {
      return "Exceeds usable length of all available stock bars";
    }
    $runtime.fail();
  };
  const diagnoseUnplaced1D = ($a0) => ($a1) => ($a2) => diagnoseUnplaced1D$u($a0, $a1, $a2);
  const findBestSubset$u = (kerf, cap, candidates) => {
    const go = (go$a0$copy, go$a1$copy, go$a2$copy) => {
      let go$a0 = go$a0$copy, go$a1 = go$a1$copy, go$a2 = go$a2$copy;
      while (true) {
        const i = go$a0, acc = go$a1, arr = go$a2;
        if (i < 0) {
          return arr;
        }
        if (i >= 0 && i < candidates.length) {
          const acc$p = (acc + candidates[i].length | 0) + kerf | 0;
          go$a0 = i - 1 | 0;
          go$a1 = acc$p;
          go$a2 = [acc$p].concat(arr);
          continue;
        }
        const acc$p = acc + 0 | 0;
        go$a0 = i - 1 | 0;
        go$a1 = acc$p;
        go$a2 = [acc$p].concat(arr);
      }
    };
    const suffixSums = go(candidates.length - 1 | 0, 0, [0]);
    const skipSameLength = (skipSameLength$a0$copy, skipSameLength$a1$copy) => {
      let skipSameLength$a0 = skipSameLength$a0$copy, skipSameLength$a1 = skipSameLength$a1$copy;
      while (true) {
        const i = skipSameLength$a0, len = skipSameLength$a1;
        if (i >= 0 && i < candidates.length && candidates[i].length === len) {
          skipSameLength$a0 = i + 1 | 0;
          skipSameLength$a1 = len;
          continue;
        }
        return i;
      }
    };
    const dfs$u = (idx, curUsed, curIdx, best) => {
      if (best.nodes >= 400) {
        return best;
      }
      if (curUsed === cap) {
        return { used: curUsed, indices: curIdx, nodes: best.nodes + 1 | 0 };
      }
      if (idx >= candidates.length) {
        if (curUsed > best.used) {
          return { used: curUsed, indices: curIdx, nodes: best.nodes + 1 | 0 };
        }
        return { indices: best.indices, nodes: best.nodes + 1 | 0, used: best.used };
      }
      if (idx >= 0 && idx < suffixSums.length ? (curUsed + suffixSums[idx] | 0) <= best.used : (curUsed + 0 | 0) <= best.used) {
        return { indices: best.indices, nodes: best.nodes + 1 | 0, used: best.used };
      }
      const best0 = { indices: best.indices, nodes: best.nodes + 1 | 0, used: best.used };
      if (idx >= 0 && idx < candidates.length) {
        const $0 = candidates[idx];
        const cost = $0.length + kerf | 0;
        const best1 = (() => {
          if ((curUsed + cost | 0) <= cap) {
            const u$p = curUsed + cost | 0;
            const idx$p = $m$Data_$$Array.snoc$u(curIdx, idx);
            return dfs$u(idx + 1 | 0, u$p, idx$p, u$p > best0.used ? { used: u$p, indices: idx$p, nodes: best0.nodes } : best0);
          }
          return best0;
        })();
        const nextDiff = skipSameLength(idx + 1 | 0, $0.length);
        if (best1.used === cap || best1.nodes >= 400) {
          return best1;
        }
        return dfs$u(nextDiff, curUsed, curIdx, best1);
      }
      return best0;
    };
    return dfs$u(0, 0, [], { used: 0, indices: [], nodes: 0 }).indices;
  };
  const findBestSubset = ($a0) => ($a1) => ($a2) => findBestSubset$u($a0, $a1, $a2);
  const pickStockBar1D$u = (settings, trackers, len) => {
    const $arr = trackers;
    const $len1 = $arr.length;
    let $acc = $m$Data_Maybe.Nothing;
    for (let $i = 0; $i < $len1; $i = $i + 1) {
      const $fe = { _1: $i, _2: $arr[$i] };
      const _arg89 = $fe;
      if ((() => {
        const u = _arg89._2.stock.isOffcut && !settings.trimOffcuts ? _arg89._2.stock.length - Math.imul(2, 0) | 0 : _arg89._2.stock.length - Math.imul(2, settings.trim) | 0;
        return (_arg89._2.remaining === $m$Data_Maybe.Nothing ? true : _arg89._2.remaining._1 > 0) && (u > 0 && len <= u);
      })()) {
        const $clause0 = $acc;
        const $clause1 = $fe;
        if ($clause0 === $m$Data_Maybe.Nothing) {
          $acc = { _1: $clause1 };
        } else if ($clause0._1._2.stock.isOffcut) {
          if (!$clause1._2.stock.isOffcut) {
            $acc = { _1: $clause0._1 };
          } else if ($clause1._2.stock.isOffcut) {
            if ($clause1._2.stock.length < $clause0._1._2.stock.length) {
              $acc = { _1: $clause1 };
            } else {
              $acc = { _1: $clause0._1 };
            }
          } else {
            $runtime.fail();
          }
        } else if ($clause1._2.stock.isOffcut) {
          $acc = { _1: $clause1 };
        } else if ($clause1._2.stock.cost < $clause0._1._2.stock.cost) {
          $acc = { _1: $clause1 };
        } else if ($clause0._1._2.stock.cost < $clause1._2.stock.cost) {
          $acc = { _1: $clause0._1 };
        } else if ($clause1._2.stock.length > $clause0._1._2.stock.length) {
          $acc = { _1: $clause1 };
        } else {
          $acc = { _1: $clause0._1 };
        }
      }
    }
    const best = $acc;
    if (best === $m$Data_Maybe.Nothing) {
      return $m$Data_Maybe.Nothing;
    }
    const t = best._1._2.stock.isOffcut && !settings.trimOffcuts ? 0 : settings.trim;
    return { _1: { bar: { stock: best._1._2.stock, trim: t, usable: best._1._2.stock.length - Math.imul(2, t) | 0, usedWithKerf: 0, parts: [] }, trackers: (() => {
      if (best._1._1 >= 0 && best._1._1 < trackers.length) {
        const $0 = $m$Data_$$Array._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, best._1._1, (() => {
          const $0 = trackers[best._1._1];
          return { remaining: $0.remaining !== $m$Data_Maybe.Nothing ? { _1: $0.remaining._1 - 1 | 0 } : $m$Data_Maybe.Nothing, stock: $0.stock };
        })(), trackers);
        if ($0 === $m$Data_Maybe.Nothing) {
          return trackers;
        }
        return $0._1;
      }
      return trackers;
    })() } };
  };
  const pickStockBar1D = ($a0) => ($a1) => ($a2) => pickStockBar1D$u($a0, $a1, $a2);
  const runExactFill$u = (settings, stocks, rawParts, insts) => {
    const loop = (loop$a0$copy, loop$a1$copy, loop$a2$copy, loop$a3$copy) => {
      let loop$a0 = loop$a0$copy, loop$a1 = loop$a1$copy, loop$a2 = loop$a2$copy, loop$a3 = loop$a3$copy;
      while (true) {
        const remaining = loop$a0, trackers = loop$a1, bars = loop$a2, unplaced = loop$a3;
        const $0 = $m$Data_$$Array.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (x) => (xs) => ({ _1: { head: x, tail: xs } }), remaining);
        if ($0 === $m$Data_Maybe.Nothing) {
          return { bars, unplaced };
        }
        const $1 = $0._1.tail;
        const $2 = pickStockBar1D$u(settings, trackers, $0._1.head.length);
        if ($2 === $m$Data_Maybe.Nothing) {
          loop$a0 = $1;
          loop$a1 = trackers;
          loop$a2 = bars;
          const $3 = { part: $0._1.head, reason: diagnoseUnplaced1D$u(settings, trackers, $0._1.head.length) };
          const result = unplaced.slice();
          result.push($3);
          loop$a3 = result;
          continue;
        }
        const pickedIndices = findBestSubset$u(settings.kerf, $2._1.bar.usable - $0._1.head.length | 0, $1);
        loop$a0 = $m$Control_Bind.arrayBind((() => {
          const $arr = $1;
          const $len = $arr.length;
          const $res = new Array($len);
          for (let $i = 0; $i < $len; $i = $i + 1) {
            $res[$i] = { _1: $i, _2: $arr[$i] };
          }
          return $res;
        })())((x) => {
          const $3 = x._1;
          const $4 = $m$Data_$$Array.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, ($w0) => $w0 === $3, pickedIndices);
          if ($4 === $m$Data_Maybe.Nothing ? false : true) {
            return [];
          }
          return [x._2];
        });
        loop$a1 = $2._1.trackers;
        loop$a2 = $m$Data_$$Array.snoc$u(bars, (() => {
          const $fl = addPartToBar(settings.kerf);
          const $arr = $m$Control_Bind.arrayBind(pickedIndices)((x) => {
            if (x >= 0 && x < $1.length) {
              return [$1[x]];
            }
            return [];
          });
          const $len = $arr.length;
          let $acc = addPartToBar$u(settings.kerf, $2._1.bar, $0._1.head);
          for (let $i = 0; $i < $len; $i = $i + 1) {
            $acc = $fl($acc)($arr[$i]);
          }
          return $acc;
        })());
        loop$a3 = unplaced;
      }
    };
    const res = loop(insts, (() => {
      const $arr = stocks;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const s = $arr[$i];
        $res[$i] = { stock: s, remaining: s.qty <= 0 ? $m$Data_Maybe.Nothing : { _1: s.qty } };
      }
      return $res;
    })(), [], []);
    const openBars = res.bars;
    const rawUnplaced = res.unplaced;
    const $mwif = finalizeBar1D(settings);
    const $arr$i0 = openBars;
    const $len$i0 = $arr$i0.length;
    const $res1 = new Array($len$i0);
    for (let $i = 0; $i < $len$i0; $i = $i + 1) {
      $res1[$i] = $mwif($i)($arr$i0[$i]);
    }
    const bars = $res1;
    const unplaced = groupUnplaced1D(rawUnplaced);
    return { strategy: "1D/ExactFill", settings, bars, unplaced, metrics: computeMetrics1D$u(rawParts, bars, unplaced) };
  };
  const runExactFill = ($a0) => ($a1) => ($a2) => ($a3) => runExactFill$u($a0, $a1, $a2, $a3);
  const runGreedy1D$u = (stratName, useBestFit, settings, stocks, rawParts, insts) => {
    const $arr$i0 = insts;
    const $len$i0 = $arr$i0.length;
    let $acc = { bars: [], trackers: (() => {
      const $arr = stocks;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const s = $arr[$i];
        $res[$i] = { stock: s, remaining: s.qty <= 0 ? $m$Data_Maybe.Nothing : { _1: s.qty } };
      }
      return $res;
    })(), unplaced: [] };
    for (let $i = 0; $i < $len$i0; $i = $i + 1) {
      const st = $acc;
      const p = $arr$i0[$i];
      const $arr1$i0 = st.bars;
      const $len1$i0 = $arr1$i0.length;
      const $res = [];
      for (let $i1 = 0; $i1 < $len1$i0; $i1 = $i1 + 1) {
        const $fe = { _1: $i1, _2: $arr1$i0[$i1] };
        const _arg12 = $fe;
        if (_arg12._2.parts.length === 0 ? p.length <= _arg12._2.usable : ((_arg12._2.usedWithKerf + settings.kerf | 0) + p.length | 0) <= _arg12._2.usable) {
          $res.push($fe);
        }
      }
      const fitting = $res;
      if (useBestFit) {
        const $arr1 = fitting;
        const $len1 = $arr1.length;
        let $acc1 = $m$Data_Maybe.Nothing;
        for (let $i1 = 0; $i1 < $len1; $i1 = $i1 + 1) {
          const acc$2 = $acc1;
          const _arg31 = $arr1[$i1];
          if (acc$2 === $m$Data_Maybe.Nothing) {
            $acc1 = { _1: _arg31 };
          } else if ((_arg31._2.parts.length === 0 ? _arg31._2.usable - p.length | 0 : _arg31._2.usable - ((_arg31._2.usedWithKerf + settings.kerf | 0) + p.length | 0) | 0) < (acc$2._1._2.parts.length === 0 ? acc$2._1._2.usable - p.length | 0 : acc$2._1._2.usable - ((acc$2._1._2.usedWithKerf + settings.kerf | 0) + p.length | 0) | 0)) {
            $acc1 = { _1: _arg31 };
          } else {
            $acc1 = { _1: acc$2._1 };
          }
        }
        const $0 = $acc1;
        if ($0 !== $m$Data_Maybe.Nothing) {
          $acc = { bars: (() => {
            if ($0._1._1 >= 0 && $0._1._1 < st.bars.length) {
              const $1 = $m$Data_$$Array._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0._1._1, addPartToBar$u(settings.kerf, st.bars[$0._1._1], p), st.bars);
              if ($1 === $m$Data_Maybe.Nothing) {
                return st.bars;
              }
              return $1._1;
            }
            return st.bars;
          })(), trackers: st.trackers, unplaced: st.unplaced };
        } else {
          const $1 = pickStockBar1D$u(settings, st.trackers, p.length);
          if ($1 === $m$Data_Maybe.Nothing) {
            $acc = { bars: st.bars, trackers: st.trackers, unplaced: (() => {
              const $2 = st.unplaced;
              const $3 = { part: p, reason: diagnoseUnplaced1D$u(settings, st.trackers, p.length) };
              const result = $2.slice();
              result.push($3);
              return result;
            })() };
          } else {
            $acc = { bars: $m$Data_$$Array.snoc$u(st.bars, addPartToBar$u(settings.kerf, $1._1.bar, p)), trackers: $1._1.trackers, unplaced: st.unplaced };
          }
        }
      } else if (0 < fitting.length) {
        const $0 = fitting[0]._1;
        $acc = { bars: (() => {
          if ($0 >= 0 && $0 < st.bars.length) {
            const $1 = $m$Data_$$Array._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0, addPartToBar$u(settings.kerf, st.bars[$0], p), st.bars);
            if ($1 === $m$Data_Maybe.Nothing) {
              return st.bars;
            }
            return $1._1;
          }
          return st.bars;
        })(), trackers: st.trackers, unplaced: st.unplaced };
      } else {
        const $0 = pickStockBar1D$u(settings, st.trackers, p.length);
        if ($0 === $m$Data_Maybe.Nothing) {
          $acc = { bars: st.bars, trackers: st.trackers, unplaced: (() => {
            const $1 = st.unplaced;
            const $2 = { part: p, reason: diagnoseUnplaced1D$u(settings, st.trackers, p.length) };
            const result = $1.slice();
            result.push($2);
            return result;
          })() };
        } else {
          $acc = { bars: $m$Data_$$Array.snoc$u(st.bars, addPartToBar$u(settings.kerf, $0._1.bar, p)), trackers: $0._1.trackers, unplaced: st.unplaced };
        }
      }
    }
    const finalSt = $acc;
    const openBars = finalSt.bars;
    const rawUnplaced = finalSt.unplaced;
    const $mwif = finalizeBar1D(settings);
    const $arr$i1 = openBars;
    const $len$i1 = $arr$i1.length;
    const $res$i0 = new Array($len$i1);
    for (let $i = 0; $i < $len$i1; $i = $i + 1) {
      $res$i0[$i] = $mwif($i)($arr$i1[$i]);
    }
    const bars = $res$i0;
    const unplaced = groupUnplaced1D(rawUnplaced);
    return { strategy: stratName, settings, bars, unplaced, metrics: computeMetrics1D$u(rawParts, bars, unplaced) };
  };
  const runGreedy1D = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => runGreedy1D$u($a0, $a1, $a2, $a3, $a4, $a5);
  const solve1D$u = (rawSettings, rawStocks, rawParts) => {
    const settings = sanitizeSettings1D(rawSettings);
    const $arr = rawStocks;
    const $len = $arr.length;
    const $res = [];
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const $fe = $arr[$i];
      const s = $fe;
      if (s.length > 0) {
        $res.push($fe);
      }
    }
    const validStocks = $res;
    const insts = expandParts1D(rawParts);
    return pickBetter1D$u(pickBetter1D$u(runExactFill$u(settings, validStocks, rawParts, insts), runGreedy1D$u("1D/BFD", true, settings, validStocks, rawParts, insts)), runGreedy1D$u("1D/FFD", false, settings, validStocks, rawParts, insts));
  };
  const solve1D = ($a0) => ($a1) => ($a2) => solve1D$u($a0, $a1, $a2);
  const parseParts1DCsv$u = (unit, startIndex, raw) => $m$Control_Bind.arrayBind((() => {
    const $arr = raw.replaceAll("\r\n", "\n").replaceAll("\r", "\n").split("\n");
    const $len = $arr.length;
    let $mwi = 0;
    const $res = [];
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const $fe = $m$Data_$$String_Common.trim($arr[$i]);
      const $w0 = $fe;
      if (!($w0 === "")) {
        const idx = $mwi;
        const line = $fe;
        $mwi = $mwi + 1;
        $res.push((() => {
          const $arr1 = line.split($m$Data_$$String_CodeUnits.contains("\t")(line) ? "\t" : $m$Data_$$String_CodeUnits.contains(";")(line) ? ";" : ",");
          const $len1 = $arr1.length;
          const $res1 = new Array($len1);
          for (let $i1 = 0; $i1 < $len1; $i1 = $i1 + 1) {
            const x = $arr1[$i1];
            $res1[$i1] = (() => {
              const $0 = $m$Data_$$String_CodeUnits.stripPrefix$u("\"", x);
              const s1 = $0 === $m$Data_Maybe.Nothing ? x : $0._1;
              const $1 = $m$Data_$$String_CodeUnits.stripSuffix$u("\"", s1);
              if ($1 === $m$Data_Maybe.Nothing) {
                return s1;
              }
              return $1._1;
            })().trim();
          }
          const cols = $res1;
          const pid = "csv1d-" + ((startIndex + idx | 0) + 1 | 0);
          const defLbl = "Bar " + ((startIndex + idx | 0) + 1 | 0);
          if (cols.length === 1) {
            const $0 = $m$Cutlist_Format.parseDim$u(unit, cols[0]);
            if ($0 !== $m$Data_Maybe.Nothing) {
              if ($0._1 > 0) {
                return { _1: { id: pid, label: defLbl, length: $0._1, qty: 1 } };
              }
              return $m$Data_Maybe.Nothing;
            }
            return $m$Data_Maybe.Nothing;
          }
          if (cols.length === 2) {
            const $0 = $m$Cutlist_Format.parseDim$u(unit, cols[0]);
            const $1 = $m$Data_Int.fromString(cols[1]);
            if ($0 !== $m$Data_Maybe.Nothing && ($1 !== $m$Data_Maybe.Nothing && ($0._1 > 0 && $1._1 > 0))) {
              return { _1: { id: pid, label: defLbl, length: $0._1, qty: $1._1 } };
            }
            const $2 = $m$Cutlist_Format.parseDim$u(unit, cols[1]);
            if ($2 !== $m$Data_Maybe.Nothing) {
              if ($2._1 > 0) {
                return { _1: { id: pid, label: cols[0] === "" ? defLbl : cols[0], length: $2._1, qty: 1 } };
              }
              return $m$Data_Maybe.Nothing;
            }
            return $m$Data_Maybe.Nothing;
          }
          if (0 < cols.length) {
            const $0 = cols[0];
            if (1 < cols.length) {
              const $1 = cols[1];
              if (2 < cols.length) {
                const $2 = cols[2];
                const $3 = $m$Cutlist_Format.parseDim$u(unit, $1);
                if ($3 !== $m$Data_Maybe.Nothing) {
                  const $4 = $m$Data_Int.fromString($2);
                  const $5 = $4 === $m$Data_Maybe.Nothing ? 1 : $4._1;
                  if (1 < $5) {
                    if ($3._1 > 0) {
                      return { _1: { id: pid, label: $0 === "" ? defLbl : $0, length: $3._1, qty: $5 } };
                    }
                    return $m$Data_Maybe.Nothing;
                  }
                  if (1 === $5) {
                    if ($3._1 > 0) {
                      return { _1: { id: pid, label: $0 === "" ? defLbl : $0, length: $3._1, qty: 1 } };
                    }
                    return $m$Data_Maybe.Nothing;
                  }
                  if ($3._1 > 0) {
                    return { _1: { id: pid, label: $0 === "" ? defLbl : $0, length: $3._1, qty: 1 } };
                  }
                  return $m$Data_Maybe.Nothing;
                }
                return $m$Data_Maybe.Nothing;
              }
              return $m$Data_Maybe.Nothing;
            }
            if (2 < cols.length) {
              return $m$Data_Maybe.Nothing;
            }
            return $m$Data_Maybe.Nothing;
          }
          if (1 < cols.length) {
            if (2 < cols.length) {
              return $m$Data_Maybe.Nothing;
            }
            return $m$Data_Maybe.Nothing;
          }
          if (2 < cols.length) {
            return $m$Data_Maybe.Nothing;
          }
          return $m$Data_Maybe.Nothing;
        })());
      }
    }
    return $res;
  })())((x) => {
    if (x === $m$Data_Maybe.Nothing) {
      return [];
    }
    return [x._1];
  });
  const parseParts1DCsv = ($a0) => ($a1) => ($a2) => parseParts1DCsv$u($a0, $a1, $a2);
  const allPresets1D = [{ id: "framing-1d", nameEn: "Battens 45x45 (1D)", nameFr: "Tasseaux 45x45 (1D)", descEn: "Timber framing battens (2400 mm stock + 1150 mm offcut), 3 mm kerf, 10 mm end trim.", descFr: "Ossature en tasseaux 45x45 (longueurs 2400 mm + chute 1150 mm), trait 3 mm, affranchissement 10 mm.", unit: $m$Cutlist_Types.Metric, settings: { kerf: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(30.0)), trim: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(100.0)), trimOffcuts: false, minOffcutDim: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(2500.0)) }, stocks: [{ id: "offcut-1d-1", label: "Chute tasseau 45x45", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(11500.0)), qty: 1, cost: 0.0, isOffcut: true }, { id: "bar-2400", label: "Tasseau sapin 45x45 (2.4m)", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(24000.0)), qty: 0, cost: 4.8, isOffcut: false }], parts: [{ id: "montant", label: "Montant", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(11200.0)), qty: 4 }, { id: "traverse", label: "Traverse", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(6400.0)), qty: 6 }, { id: "entretoise", label: "Entretoise", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(3800.0)), qty: 6 }] }, { id: "moldings-1d", nameEn: "Oak Moldings (1D)", nameFr: "Plinthes / moulures (1D)", descEn: "Solid oak skirting boards & trim from 2500 mm bars with minimal waste.", descFr: "Plinthes et moulures chêne massif en barres de 2500 mm avec chutes minimales.", unit: $m$Cutlist_Types.Metric, settings: { kerf: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(32.0)), trim: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(50.0)), trimOffcuts: false, minOffcutDim: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(3000.0)) }, stocks: [{ id: "oak-2500", label: "Plinthe chêne (2.5m)", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(25000.0)), qty: 0, cost: 16.5, isOffcut: false }], parts: [{ id: "mur-nord", label: "Mur nord", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(18400.0)), qty: 2 }, { id: "mur-est", label: "Mur est", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(12600.0)), qty: 2 }, { id: "retour", label: "Retour porte", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(6100.0)), qty: 4 }, { id: "encadrement", label: "Encadrement", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(4200.0)), qty: 4 }] }];
  return { sanitizeSettings1D: sanitizeSettings1D, expandParts1D: expandParts1D, pickBetter1D: pickBetter1D, addPartToBar: addPartToBar, computeMetrics1D: computeMetrics1D, finalizeBar1D: finalizeBar1D, groupUnplaced1D: groupUnplaced1D, buildPlan1D: buildPlan1D, diagnoseUnplaced1D: diagnoseUnplaced1D, findBestSubset: findBestSubset, pickStockBar1D: pickStockBar1D, runExactFill: runExactFill, runGreedy1D: runGreedy1D, solve1D: solve1D, parseParts1DCsv: parseParts1DCsv, allPresets1D: allPresets1D, pickBetter1D$u: pickBetter1D$u, addPartToBar$u: addPartToBar$u, computeMetrics1D$u: computeMetrics1D$u, finalizeBar1D$u: finalizeBar1D$u, buildPlan1D$u: buildPlan1D$u, diagnoseUnplaced1D$u: diagnoseUnplaced1D$u, findBestSubset$u: findBestSubset$u, pickStockBar1D$u: pickStockBar1D$u, runExactFill$u: runExactFill$u, runGreedy1D$u: runGreedy1D$u, solve1D$u: solve1D$u, parseParts1DCsv$u: parseParts1DCsv$u };
})();

const $m$Cutlist_Pdf = (() => {
  const rgb$u = (r, g, b) => ({ r: r / 255.0, g: g / 255.0, b: b / 255.0 });
  const rgb = ($a0) => ($a1) => ($a2) => rgb$u($a0, $a1, $a2);
  const palette = [{ fill: { r: 220 / 255.0, g: 232 / 255.0, b: 245 / 255.0 }, stroke: { r: 58 / 255.0, g: 110 / 255.0, b: 165 / 255.0 }, text: { r: 21 / 255.0, g: 50 / 255.0, b: 82 / 255.0 } }, { fill: { r: 246 / 255.0, g: 226 / 255.0, b: 200 / 255.0 }, stroke: { r: 181 / 255.0, g: 110 / 255.0, b: 39 / 255.0 }, text: { r: 84 / 255.0, g: 48 / 255.0, b: 11 / 255.0 } }, { fill: { r: 217 / 255.0, g: 239 / 255.0, b: 226 / 255.0 }, stroke: { r: 46 / 255.0, g: 125 / 255.0, b: 84 / 255.0 }, text: { r: 19 / 255.0, g: 66 / 255.0, b: 42 / 255.0 } }, { fill: { r: 243 / 255.0, g: 220 / 255.0, b: 239 / 255.0 }, stroke: { r: 154 / 255.0, g: 74 / 255.0, b: 138 / 255.0 }, text: { r: 76 / 255.0, g: 29 / 255.0, b: 67 / 255.0 } }, { fill: { r: 251 / 255.0, g: 240 / 255.0, b: 196 / 255.0 }, stroke: { r: 173 / 255.0, g: 134 / 255.0, b: 26 / 255.0 }, text: { r: 82 / 255.0, g: 61 / 255.0, b: 6 / 255.0 } }, { fill: { r: 217 / 255.0, g: 240 / 255.0, b: 240 / 255.0 }, stroke: { r: 38 / 255.0, g: 123 / 255.0, b: 130 / 255.0 }, text: { r: 16 / 255.0, g: 61 / 255.0, b: 64 / 255.0 } }, { fill: { r: 250 / 255.0, g: 219 / 255.0, b: 214 / 255.0 }, stroke: { r: 184 / 255.0, g: 74 / 255.0, b: 57 / 255.0 }, text: { r: 87 / 255.0, g: 30 / 255.0, b: 21 / 255.0 } }, { fill: { r: 229 / 255.0, g: 224 / 255.0, b: 247 / 255.0 }, stroke: { r: 98 / 255.0, g: 82 / 255.0, b: 168 / 255.0 }, text: { r: 43 / 255.0, g: 34 / 255.0, b: 82 / 255.0 } }, { fill: { r: 231 / 255.0, g: 238 / 255.0, b: 213 / 255.0 }, stroke: { r: 99 / 255.0, g: 128 / 255.0, b: 40 / 255.0 }, text: { r: 46 / 255.0, g: 61 / 255.0, b: 16 / 255.0 } }, { fill: { r: 235 / 255.0, g: 220 / 255.0, b: 210 / 255.0 }, stroke: { r: 140 / 255.0, g: 93 / 255.0, b: 66 / 255.0 }, text: { r: 66 / 255.0, g: 39 / 255.0, b: 23 / 255.0 } }];
  const n = (v) => {
    const tenths = $m$Data_Int.unsafeClamp($m$Data_$$Number.round(v * 10.0));
    const neg = tenths < 0;
    const absT = (() => {
      if (neg) {
        return -tenths | 0;
      }
      if (!neg) {
        return tenths;
      }
      $runtime.fail();
    })();
    const whole = Math.floor(absT / 10) | 0;
    const frac = absT % 10;
    const p = (() => {
      if (neg) {
        return "-";
      }
      if (!neg) {
        return "";
      }
      $runtime.fail();
    })();
    if (frac === 0) {
      return p + ("" + whole);
    }
    return p + ("" + whole) + "." + ("" + frac);
  };
  const toOctalEscape = (code) => {
    const rem1 = code % 64;
    return "\\" + (code >> 6) + ("" + (rem1 >> 3)) + ("" + rem1 % 8);
  };
  const pdfStr = (s) => (() => {
    const $arr = s.split("");
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const c = $arr[$i];
      $res[$i] = (() => {
        const code = c.charCodeAt(0);
        if (code === 40) {
          return "\\(";
        }
        if (code === 41) {
          return "\\)";
        }
        if (code === 92) {
          return "\\\\";
        }
        if (code === 8364) {
          return "\\200";
        }
        if (code === 8230) {
          return "\\205";
        }
        if (code === 8216) {
          return "'";
        }
        if (code === 8217) {
          return "'";
        }
        if (code === 8220) {
          return "\"";
        }
        if (code === 8221) {
          return "\"";
        }
        if (code === 8226) {
          return "\\225";
        }
        if (code === 338) {
          return "\\214";
        }
        if (code === 339) {
          return "\\234";
        }
        if (code === 8594) {
          return "->";
        }
        if (code === 8592) {
          return "<-";
        }
        if (code === 8596) {
          return "<->";
        }
        if (code === 8597) {
          return "^v";
        }
        if (code === 8805) {
          return ">=";
        }
        if (code === 8635) {
          return "(R)";
        }
        if (code >= 32 && code <= 126) {
          return c;
        }
        if (code >= 160 && code <= 255) {
          const rem1 = code % 64;
          return "\\" + (code >> 6) + ("" + (rem1 >> 3)) + ("" + rem1 % 8);
        }
        return " ";
      })();
    }
    return $res;
  })().join("");
  const n3 = (v) => {
    if (1.0 < v) {
      const $0 = 0.0 < 1.0 ? $m$Data_Ordering.LT : 0.0 === 1.0 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
      const th = $m$Data_Int.unsafeClamp($m$Data_$$Number.round((() => {
        if ($0 === 0 /* LT */) {
          return 1.0 * 1000.0;
        }
        if ($0 === 2 /* EQ */) {
          return 0.0;
        }
        if ($0 === 1 /* GT */) {
          return 0.0;
        }
        $runtime.fail();
      })()));
      const frac = th % 1000;
      return "" + (Math.floor(th / 1000) | 0) + "." + (frac < 10 ? "00" + frac : frac < 100 ? "0" + frac : "" + frac);
    }
    if (1.0 === v) {
      const $0 = 0.0 < 1.0 ? $m$Data_Ordering.LT : 0.0 === 1.0 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
      const th = $m$Data_Int.unsafeClamp($m$Data_$$Number.round((() => {
        if ($0 === 0 /* LT */) {
          return 1.0 * 1000.0;
        }
        if ($0 === 2 /* EQ */) {
          return 0.0;
        }
        if ($0 === 1 /* GT */) {
          return 0.0;
        }
        $runtime.fail();
      })()));
      const frac = th % 1000;
      return "" + (Math.floor(th / 1000) | 0) + "." + (frac < 10 ? "00" + frac : frac < 100 ? "0" + frac : "" + frac);
    }
    const $0 = 0.0 < v ? $m$Data_Ordering.LT : 0.0 === v ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const th = $m$Data_Int.unsafeClamp($m$Data_$$Number.round((() => {
      if ($0 === 0 /* LT */) {
        return v * 1000.0;
      }
      if ($0 === 2 /* EQ */) {
        return 0.0;
      }
      if ($0 === 1 /* GT */) {
        return 0.0;
      }
      $runtime.fail();
    })()));
    const frac = th % 1000;
    return "" + (Math.floor(th / 1000) | 0) + "." + (frac < 10 ? "00" + frac : frac < 100 ? "0" + frac : "" + frac);
  };
  const rgbFill = (c) => n3(c.r) + " " + n3(c.g) + " " + n3(c.b) + " rg ";
  const drawText$u = (font, size, col, x, y, txt) => "BT " + rgbFill(col) + "/" + font + " " + n(size) + " Tf " + n(x) + " " + n(y) + " Td (" + pdfStr(txt) + ") Tj ET\n";
  const drawText = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => drawText$u($a0, $a1, $a2, $a3, $a4, $a5);
  const fillRect$u = (x, y, w, h, col) => rgbFill(col) + n(x) + " " + n(y) + " " + n(w) + " " + n(h) + " re f\n";
  const fillRect = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => fillRect$u($a0, $a1, $a2, $a3, $a4);
  const truncateText$u = (maxLen, s) => {
    if (s.length <= maxLen) {
      return s;
    }
    if (maxLen <= 3) {
      return s.substr(0, maxLen);
    }
    return s.substr(0, maxLen - 3 | 0) + "...";
  };
  const truncateText = ($a0) => ($a1) => truncateText$u($a0, $a1);
  const drawHeaderBar$u = (title, subtitle) => rgbFill({ r: 31 / 255.0, g: 28 / 255.0, b: 24 / 255.0 }) + n(28.0) + " " + n(536.0) + " " + n(786.0) + " " + n(34.0) + " re f\n" + drawText$u("F2", 10.5, { r: 255 / 255.0, g: 255 / 255.0, b: 255 / 255.0 }, 38.0, 555.0, title.length <= 110 ? title : 110 <= 3 ? title.substr(0, 110) : title.substr(0, 110 - 3 | 0) + "...") + drawText$u("F1", 8.0, { r: 225 / 255.0, g: 220 / 255.0, b: 212 / 255.0 }, 38.0, 542.5, subtitle.length <= 140 ? subtitle : 140 <= 3 ? subtitle.substr(0, 140) : subtitle.substr(0, 140 - 3 | 0) + "...");
  const drawHeaderBar = ($a0) => ($a1) => drawHeaderBar$u($a0, $a1);
  const renderEmptyPage$u = (isFr, projectName) => drawHeaderBar$u(isFr ? "CutList - Fiche atelier : " + projectName : "CutList - Workshop Sheet: " + projectName, "") + drawText$u("F1", 12.0, { r: 80 / 255.0, g: 76 / 255.0, b: 70 / 255.0 }, 32.0, 500.0, isFr ? "Aucun panneau dans ce plan de coupe." : "No sheets in this cut plan.");
  const renderEmptyPage = ($a0) => ($a1) => renderEmptyPage$u($a0, $a1);
  const drawCenteredText$u = (font, size, col, cx, y, txt) => drawText$u(font, size, col, cx - txt.length * size * (font === "F3" ? 0.6 : 0.52) / 2.0, y, txt);
  const drawCenteredText = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => drawCenteredText$u($a0, $a1, $a2, $a3, $a4, $a5);
  const rgbStroke = (c) => n3(c.r) + " " + n3(c.g) + " " + n3(c.b) + " RG ";
  const strokeDashedRect$u = (x, y, w, h, col, lw, dash) => "q [" + dash + "] 0 d " + n(lw) + " w " + rgbStroke(col) + n(x) + " " + n(y) + " " + n(w) + " " + n(h) + " re S Q\n";
  const strokeDashedRect = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => ($a6) => strokeDashedRect$u($a0, $a1, $a2, $a3, $a4, $a5, $a6);
  const drawLine$u = (x1, y1, x2, y2, col, lw, dash) => (dash === "" ? "q [] 0 d " : "q [" + dash + "] 0 d ") + n(lw) + " w " + rgbStroke(col) + n(x1) + " " + n(y1) + " m " + n(x2) + " " + n(y2) + " l S Q\n";
  const drawLine = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => ($a6) => drawLine$u($a0, $a1, $a2, $a3, $a4, $a5, $a6);
  const drawCutRow$u = (unit, isFr, xBase, y, c) => {
    const ink = c.isTrim ? { r: 115 / 255.0, g: 104 / 255.0, b: 88 / 255.0 } : { r: 31 / 255.0, g: 28 / 255.0, b: 24 / 255.0 };
    return drawText$u("F3", 7.5, ink, xBase + 4.0, y, c.isTrim ? (isFr ? "D" : "T") + ("" + c.seqNum) : "#" + c.seqNum) + drawText$u("F1", 7.5, ink, xBase + 34.0, y, (() => {
      if (c.isTrim) {
        if (isFr) {
          if (c.seqNum === 1) {
            return "Délign. haut";
          }
          if (c.seqNum === 2) {
            return "Délign. bas";
          }
          if (c.seqNum === 3) {
            return "Délign. gauche";
          }
          if (c.seqNum === 4) {
            return "Délign. droit";
          }
          return "Délignage";
        }
        if (c.seqNum === 1) {
          return "Trim top";
        }
        if (c.seqNum === 2) {
          return "Trim bottom";
        }
        if (c.seqNum === 3) {
          return "Trim left";
        }
        if (c.seqNum === 4) {
          return "Trim right";
        }
        return "Trim";
      }
      if (c.orientation === 0 /* Horizontal */) {
        if (isFr) {
          return "Long. (H)";
        }
        return "Rip (H)";
      }
      if (c.orientation === 1 /* Vertical */) {
        if (isFr) {
          return "Trans. (V)";
        }
        return "Crosscut (V)";
      }
      $runtime.fail();
    })()) + drawText$u("F2", 7.5, ink, xBase + 112.0, y, $m$Cutlist_Format.formatDim$u(unit, c.measureFromEdge)) + drawText$u("F3", 7.5, { r: 75 / 255.0, g: 70 / 255.0, b: 64 / 255.0 }, xBase + 180.0, y, $m$Cutlist_Format.formatDim$u(unit, c.span)) + drawText$u("F3", 7.0, { r: 110 / 255.0, g: 104 / 255.0, b: 96 / 255.0 }, xBase + 250.0, y, $m$Cutlist_Format.formatDimBare$u(unit, c.region.w) + " x " + $m$Cutlist_Format.formatDim$u(unit, c.region.h)) + drawLine$u(xBase, y - 3.0, xBase + 386.0, y - 3.0, { r: 232 / 255.0, g: 227 / 255.0, b: 218 / 255.0 }, 0.4, "");
  };
  const drawCutRow = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => drawCutRow$u($a0, $a1, $a2, $a3, $a4);
  const fillStrokeRect$u = (x, y, w, h, fillCol, strokeCol, lw) => "q [] 0 d " + n(lw) + " w " + rgbFill(fillCol) + rgbStroke(strokeCol) + n(x) + " " + n(y) + " " + n(w) + " " + n(h) + " re B Q\n";
  const fillStrokeRect = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => ($a6) => fillStrokeRect$u($a0, $a1, $a2, $a3, $a4, $a5, $a6);
  const swatchFor = (partId) => {
    const $arr = partId.split("");
    const $len = $arr.length;
    let $acc = 7;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const acc$1 = $acc;
      const ch = $arr[$i];
      $acc = (Math.imul(acc$1, 31) + ch.charCodeAt(0) | 0) % 997;
    }
    const hash = $acc;
    const $0 = { fill: { r: 220 / 255.0, g: 232 / 255.0, b: 245 / 255.0 }, stroke: { r: 58 / 255.0, g: 110 / 255.0, b: 165 / 255.0 }, text: { r: 21 / 255.0, g: 50 / 255.0, b: 82 / 255.0 } };
    const $1 = (hash < 0 ? -hash | 0 : hash) % palette.length;
    if ($1 >= 0 && $1 < palette.length) {
      return palette[$1];
    }
    return $0;
  };
  const repeatChar$u = (count, ch) => {
    if (count <= 0) {
      return "";
    }
    return ch + repeatChar$u(count - 1 | 0, ch);
  };
  const repeatChar = ($a0) => ($a1) => repeatChar$u($a0, $a1);
  const pad10 = (v) => {
    const s = "" + v;
    const $0 = 10 - s.length | 0;
    if (0 < $0) {
      if ($0 <= 0) {
        return "" + s;
      }
      return "0" + repeatChar$u($0 - 1 | 0, "0") + s;
    }
    if (0 === $0) {
      if (0 <= 0) {
        return "" + s;
      }
      return "0" + repeatChar$u(0 - 1 | 0, "0") + s;
    }
    if (0 <= 0) {
      return "" + s;
    }
    return "0" + repeatChar$u(0 - 1 | 0, "0") + s;
  };
  const chunkArray$u = (size, xs) => {
    if (xs.length === 0 || size <= 0) {
      return [];
    }
    return [size < 1 ? [] : xs.slice(0, size)].concat(chunkArray$u(size, size < 1 ? xs : xs.slice(size, xs.length)));
  };
  const chunkArray = ($a0) => ($a1) => chunkArray$u($a0, $a1);
  const drawCuts2ColTable$u = (unit, isFr, cuts, startY) => {
    const half = (cuts.length + 1 | 0) >> 1;
    const rightCuts = half < 1 ? cuts : cuts.slice(half, cuts.length);
    const drawHdr = (xBase) => rgbFill({ r: 242 / 255.0, g: 238 / 255.0, b: 230 / 255.0 }) + n(xBase) + " " + n(startY - 2.0) + " " + n(386.0) + " " + n(13.0) + " re f\n" + drawText$u("F2", 7.5, { r: 60 / 255.0, g: 56 / 255.0, b: 50 / 255.0 }, xBase + 4.0, startY + 1.5, "#") + drawText$u("F2", 7.5, { r: 60 / 255.0, g: 56 / 255.0, b: 50 / 255.0 }, xBase + 34.0, startY + 1.5, isFr ? "Coupe" : "Cut") + drawText$u("F2", 7.5, { r: 60 / 255.0, g: 56 / 255.0, b: 50 / 255.0 }, xBase + 112.0, startY + 1.5, isFr ? "Guide" : "Fence") + drawText$u("F2", 7.5, { r: 60 / 255.0, g: 56 / 255.0, b: 50 / 255.0 }, xBase + 180.0, startY + 1.5, isFr ? "Longueur" : "Length") + drawText$u("F2", 7.5, { r: 60 / 255.0, g: 56 / 255.0, b: 50 / 255.0 }, xBase + 250.0, startY + 1.5, isFr ? "Sous-panneau" : "Sub-panel");
    return drawHdr(28.0) + (rightCuts.length === 0 ? "" : drawHdr(428.0)) + (() => {
      const xs = half < 1 ? [] : cuts.slice(0, half);
      return (() => {
        const $arr = xs;
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const i$1 = $i;
          const c = $arr[$i];
          $res[$i] = drawCutRow$u(unit, isFr, 28.0, startY - 14.0 - i$1 * 13.5, c);
        }
        return $res;
      })().join("");
    })() + (() => {
      const $arr = rightCuts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const i$1 = $i;
        const c = $arr[$i];
        $res[$i] = drawCutRow$u(unit, isFr, 428.0, startY - 14.0 - i$1 * 13.5, c);
      }
      return $res;
    })().join("");
  };
  const drawCuts2ColTable = ($a0) => ($a1) => ($a2) => ($a3) => drawCuts2ColTable$u($a0, $a1, $a2, $a3);
  const drawPdfPart$u = (unit, sheetHasGrain, px, py, sw, sh, p) => {
    const x = px(p.x);
    const y = py(p.y + p.h | 0);
    const w = sw(p.w);
    const h = sh(p.h);
    const swatch = swatchFor(p.partId);
    const eb = p.rotated ? { top: p.banding.left, right: p.banding.top, bottom: p.banding.right, left: p.banding.bottom } : p.banding;
    const $0 = w / 5.0;
    const $1 = h / 5.0;
    const $2 = $0 < $1 ? $m$Data_Ordering.LT : $0 === $1 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const $3 = (() => {
      if ($2 === 0 /* LT */) {
        return $0;
      }
      if ($2 === 2 /* EQ */) {
        return $0;
      }
      if ($2 === 1 /* GT */) {
        return $1;
      }
      $runtime.fail();
    })();
    const $4 = 3.0 < $3 ? $m$Data_Ordering.LT : 3.0 === $3 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const bt = (() => {
      if ($4 === 0 /* LT */) {
        return 3.0;
      }
      if ($4 === 2 /* EQ */) {
        return 3.0;
      }
      if ($4 === 1 /* GT */) {
        return $3;
      }
      $runtime.fail();
    })();
    const redCol = { r: 200 / 255.0, g: 75 / 255.0, b: 49 / 255.0 };
    const rawDimStr = $m$Cutlist_Format.formatDimBare$u(unit, p.w) + " x " + $m$Cutlist_Format.formatDimBare$u(unit, p.h);
    const fullDimStr = p.rotated ? rawDimStr + " (R)" : rawDimStr + "";
    const chosenDim = (() => {
      const $5 = w >= 90.0 && h >= 32.0 ? 7.5 : 6.5;
      const $cps = fullDimStr;
      let $cpn = 0;
      for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
        $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
      }
      const $6 = $cpn;
      const $7 = 1.0 < $6 ? $m$Data_Ordering.LT : 1.0 === $6 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
      const $8 = (w - 6.0) / (() => {
        if ($7 === 0 /* LT */) {
          return 0.62 * $6;
        }
        if ($7 === 2 /* EQ */) {
          return 0.62;
        }
        if ($7 === 1 /* GT */) {
          return 0.62;
        }
        $runtime.fail();
      })();
      if ($5 < $8) {
        return $5;
      }
      if ($5 === $8) {
        return $5;
      }
      return $8;
    })() >= 4.6 ? { str: fullDimStr, size: (() => {
      const $5 = w >= 90.0 && h >= 32.0 ? 7.5 : 6.5;
      const $cps = fullDimStr;
      let $cpn = 0;
      for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
        $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
      }
      const $6 = $cpn;
      const $7 = 1.0 < $6 ? $m$Data_Ordering.LT : 1.0 === $6 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
      const $8 = (w - 6.0) / (() => {
        if ($7 === 0 /* LT */) {
          return 0.62 * $6;
        }
        if ($7 === 2 /* EQ */) {
          return 0.62;
        }
        if ($7 === 1 /* GT */) {
          return 0.62;
        }
        $runtime.fail();
      })();
      if ($5 < $8) {
        return $5;
      }
      if ($5 === $8) {
        return $5;
      }
      return $8;
    })() } : { str: rawDimStr, size: (() => {
      const $5 = w >= 90.0 && h >= 32.0 ? 7.5 : 6.5;
      const $cps = rawDimStr;
      let $cpn = 0;
      for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
        $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
      }
      const $6 = $cpn;
      const $7 = 1.0 < $6 ? $m$Data_Ordering.LT : 1.0 === $6 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
      const $8 = (w - 6.0) / (() => {
        if ($7 === 0 /* LT */) {
          return 0.62 * $6;
        }
        if ($7 === 2 /* EQ */) {
          return 0.62;
        }
        if ($7 === 1 /* GT */) {
          return 0.62;
        }
        $runtime.fail();
      })();
      if ($5 < $8) {
        return $5;
      }
      if ($5 === $8) {
        return $5;
      }
      return $8;
    })() };
    const titleSize = w >= 90.0 && h >= 32.0 ? 8.5 : 7.0;
    const $5 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((w - 6.0) / (titleSize * 0.56)));
    const maxLen = 4 < $5 ? $5 : 4 === $5 ? 4 : 4;
    const s = p.label;
    const shortLbl = s.length <= maxLen ? s : maxLen <= 3 ? s.substr(0, maxLen) : s.substr(0, maxLen - 3 | 0) + "...";
    return fillStrokeRect$u(x, y, w, h, swatch.fill, swatch.stroke, 0.9) + (() => {
      if (eb.top) {
        const x$1 = x + 0.5;
        const y$1 = y + h - bt - 0.5;
        const $6 = w - 1.0;
        const w$1 = 0.0 < $6 ? $6 : 0.0 === $6 ? 0.0 : 0.0;
        return rgbFill(redCol) + n(x$1) + " " + n(y$1) + " " + n(w$1) + " " + n(bt) + " re f\n";
      }
      if (!eb.top) {
        return "";
      }
      $runtime.fail();
    })() + (() => {
      if (eb.bottom) {
        const x$1 = x + 0.5;
        const y$1 = y + 0.5;
        const $6 = w - 1.0;
        const w$1 = 0.0 < $6 ? $6 : 0.0 === $6 ? 0.0 : 0.0;
        return rgbFill(redCol) + n(x$1) + " " + n(y$1) + " " + n(w$1) + " " + n(bt) + " re f\n";
      }
      if (!eb.bottom) {
        return "";
      }
      $runtime.fail();
    })() + (() => {
      if (eb.left) {
        const x$1 = x + 0.5;
        const y$1 = y + 0.5;
        const $6 = h - 1.0;
        const h$1 = 0.0 < $6 ? $6 : 0.0 === $6 ? 0.0 : 0.0;
        return rgbFill(redCol) + n(x$1) + " " + n(y$1) + " " + n(bt) + " " + n(h$1) + " re f\n";
      }
      if (!eb.left) {
        return "";
      }
      $runtime.fail();
    })() + (() => {
      if (eb.right) {
        const x$1 = x + w - bt - 0.5;
        const y$1 = y + 0.5;
        const $6 = h - 1.0;
        const h$1 = 0.0 < $6 ? $6 : 0.0 === $6 ? 0.0 : 0.0;
        return rgbFill(redCol) + n(x$1) + " " + n(y$1) + " " + n(bt) + " " + n(h$1) + " re f\n";
      }
      if (!eb.right) {
        return "";
      }
      $runtime.fail();
    })() + (sheetHasGrain && (w >= 30.0 && h >= 18.0) ? drawLine$u(x + 4.0, y + 3.5, (() => {
      const $6 = w - 6.0;
      if (16.0 < $6) {
        return x + 16.0;
      }
      if (16.0 === $6) {
        return x + 16.0;
      }
      return x + $6;
    })(), y + 3.5, swatch.stroke, 0.7, "") : "") + (() => {
      if (w >= 40.0 && (h >= 22.0 && chosenDim.size >= 4.2)) {
        return drawText$u("F2", titleSize, swatch.text, x + w / 2.0 - shortLbl.length * titleSize * ("F2" === "F3" ? 0.6 : 0.52) / 2.0, y + h / 2.0 + 1.5, shortLbl) + (() => {
          const size = chosenDim.size;
          const col = swatch.text;
          const cx = x + w / 2.0;
          const y$1 = y + h / 2.0 - chosenDim.size - 1.0;
          const txt = chosenDim.str;
          return drawText$u("F3", size, col, cx - txt.length * size * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y$1, txt);
        })();
      }
      if (w >= 24.0 && (h >= 11.0 && chosenDim.size >= 4.0)) {
        const size = chosenDim.size;
        const col = swatch.text;
        const cx = x + w / 2.0;
        const y$1 = y + h / 2.0 - chosenDim.size * 0.35;
        const txt = chosenDim.str;
        return drawText$u("F3", size, col, cx - txt.length * size * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y$1, txt);
      }
      return "";
    })();
  };
  const drawPdfPart = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => ($a6) => drawPdfPart$u($a0, $a1, $a2, $a3, $a4, $a5, $a6);
  const drawSheetDiagram$u = (unit, isFr, sheet) => {
    const $0 = sheet.length;
    const $1 = 1.0 < $0 ? $m$Data_Ordering.LT : 1.0 === $0 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const lenN = (() => {
      if ($1 === 0 /* LT */) {
        return $0;
      }
      if ($1 === 2 /* EQ */) {
        return 1.0;
      }
      if ($1 === 1 /* GT */) {
        return 1.0;
      }
      $runtime.fail();
    })();
    const $2 = sheet.width;
    const $3 = 1.0 < $2 ? $m$Data_Ordering.LT : 1.0 === $2 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const widN = (() => {
      if ($3 === 0 /* LT */) {
        return $2;
      }
      if ($3 === 2 /* EQ */) {
        return 1.0;
      }
      if ($3 === 1 /* GT */) {
        return 1.0;
      }
      $runtime.fail();
    })();
    const $4 = 754.0 / lenN;
    const $5 = 266.0 / widN;
    const $6 = $4 < $5 ? $m$Data_Ordering.LT : $4 === $5 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const scale = (() => {
      if ($6 === 0 /* LT */) {
        return $4;
      }
      if ($6 === 2 /* EQ */) {
        return $4;
      }
      if ($6 === 1 /* GT */) {
        return $5;
      }
      $runtime.fail();
    })();
    const drawW = lenN * scale;
    const drawH = widN * scale;
    const origX = 56.0 + (754.0 - drawW) / 2.0;
    const origY = 238.0 + (266.0 - drawH) / 2.0;
    const topY = origY + drawH;
    return fillStrokeRect$u(origX, origY, drawW, drawH, { r: 239 / 255.0, g: 236 / 255.0, b: 228 / 255.0 }, { r: 45 / 255.0, g: 42 / 255.0, b: 38 / 255.0 }, 1.2) + (sheet.trim > 0 ? strokeDashedRect$u(origX + sheet.trim * scale, topY - (sheet.width - sheet.trim | 0) * scale, (sheet.length - Math.imul(2, sheet.trim) | 0) * scale, (sheet.width - Math.imul(2, sheet.trim) | 0) * scale, { r: 154 / 255.0, g: 123 / 255.0, b: 79 / 255.0 }, 0.7, "4 3") : "") + (() => {
      const $arr = sheet.offcuts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const off = $arr[$i];
        $res[$i] = (() => {
          const x = origX + off.rect.x * scale;
          const y = topY - (off.rect.y + off.rect.h | 0) * scale;
          const w = off.rect.w * scale;
          const h = off.rect.h * scale;
          const dimTxt = $m$Cutlist_Format.formatDimBare$u(unit, off.rect.w) + " x " + $m$Cutlist_Format.formatDimBare$u(unit, off.rect.h);
          const $cps = dimTxt;
          let $cpn = 0;
          for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
            $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
          }
          const $7 = $cpn;
          const $8 = 1.0 < $7 ? $m$Data_Ordering.LT : 1.0 === $7 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
          const $9 = (w - 6.0) / (() => {
            if ($8 === 0 /* LT */) {
              return 0.62 * $7;
            }
            if ($8 === 2 /* EQ */) {
              return 0.62;
            }
            if ($8 === 1 /* GT */) {
              return 0.62;
            }
            $runtime.fail();
          })();
          if (7.0 < $9) {
            return (off.reusable ? rgbFill({ r: 232 / 255.0, g: 244 / 255.0, b: 236 / 255.0 }) + n(x) + " " + n(y) + " " + n(w) + " " + n(h) + " re f\n" + strokeDashedRect$u(x, y, w, h, { r: 75 / 255.0, g: 150 / 255.0, b: 105 / 255.0 }, 0.8, "4 2") : strokeDashedRect$u(x, y, w, h, { r: 190 / 255.0, g: 183 / 255.0, b: 170 / 255.0 }, 0.5, "2 2")) + (() => {
              if (w >= 28.0 && (h >= 12.0 && 7.0 >= 4.4)) {
                const col = off.reusable ? { r: 43 / 255.0, g: 102 / 255.0, b: 68 / 255.0 } : { r: 126 / 255.0, g: 120 / 255.0, b: 110 / 255.0 };
                const cx = x + w / 2.0;
                const y$1 = y + h / 2.0 - 7.0 * 0.35;
                return drawText$u("F3", 7.0, col, cx - dimTxt.length * 7.0 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y$1, dimTxt);
              }
              return "";
            })();
          }
          if (7.0 === $9) {
            return (off.reusable ? rgbFill({ r: 232 / 255.0, g: 244 / 255.0, b: 236 / 255.0 }) + n(x) + " " + n(y) + " " + n(w) + " " + n(h) + " re f\n" + strokeDashedRect$u(x, y, w, h, { r: 75 / 255.0, g: 150 / 255.0, b: 105 / 255.0 }, 0.8, "4 2") : strokeDashedRect$u(x, y, w, h, { r: 190 / 255.0, g: 183 / 255.0, b: 170 / 255.0 }, 0.5, "2 2")) + (() => {
              if (w >= 28.0 && (h >= 12.0 && 7.0 >= 4.4)) {
                const col = off.reusable ? { r: 43 / 255.0, g: 102 / 255.0, b: 68 / 255.0 } : { r: 126 / 255.0, g: 120 / 255.0, b: 110 / 255.0 };
                const cx = x + w / 2.0;
                const y$1 = y + h / 2.0 - 7.0 * 0.35;
                return drawText$u("F3", 7.0, col, cx - dimTxt.length * 7.0 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y$1, dimTxt);
              }
              return "";
            })();
          }
          return (off.reusable ? rgbFill({ r: 232 / 255.0, g: 244 / 255.0, b: 236 / 255.0 }) + n(x) + " " + n(y) + " " + n(w) + " " + n(h) + " re f\n" + strokeDashedRect$u(x, y, w, h, { r: 75 / 255.0, g: 150 / 255.0, b: 105 / 255.0 }, 0.8, "4 2") : strokeDashedRect$u(x, y, w, h, { r: 190 / 255.0, g: 183 / 255.0, b: 170 / 255.0 }, 0.5, "2 2")) + (() => {
            if (w >= 28.0 && (h >= 12.0 && $9 >= 4.4)) {
              const col = off.reusable ? { r: 43 / 255.0, g: 102 / 255.0, b: 68 / 255.0 } : { r: 126 / 255.0, g: 120 / 255.0, b: 110 / 255.0 };
              const cx = x + w / 2.0;
              const y$1 = y + h / 2.0 - $9 * 0.35;
              return drawText$u("F3", $9, col, cx - dimTxt.length * $9 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y$1, dimTxt);
            }
            return "";
          })();
        })();
      }
      return $res;
    })().join("") + (() => {
      const sheetHasGrain = sheet.hasGrain;
      const $mf = (p) => {
        const d = p.x;
        const x = origX + d * scale;
        const d$1 = p.y + p.h | 0;
        const y = topY - d$1 * scale;
        const d$2 = p.w;
        const w = d$2 * scale;
        const d$3 = p.h;
        const h = d$3 * scale;
        const swatch = swatchFor(p.partId);
        const eb = p.rotated ? { top: p.banding.left, right: p.banding.top, bottom: p.banding.right, left: p.banding.bottom } : p.banding;
        const $7 = w / 5.0;
        const $8 = h / 5.0;
        const $9 = $7 < $8 ? $m$Data_Ordering.LT : $7 === $8 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
        const $10 = (() => {
          if ($9 === 0 /* LT */) {
            return $7;
          }
          if ($9 === 2 /* EQ */) {
            return $7;
          }
          if ($9 === 1 /* GT */) {
            return $8;
          }
          $runtime.fail();
        })();
        const $11 = 3.0 < $10 ? $m$Data_Ordering.LT : 3.0 === $10 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
        const bt = (() => {
          if ($11 === 0 /* LT */) {
            return 3.0;
          }
          if ($11 === 2 /* EQ */) {
            return 3.0;
          }
          if ($11 === 1 /* GT */) {
            return $10;
          }
          $runtime.fail();
        })();
        const redCol = { r: 200 / 255.0, g: 75 / 255.0, b: 49 / 255.0 };
        const rawDimStr = $m$Cutlist_Format.formatDimBare$u(unit, p.w) + " x " + $m$Cutlist_Format.formatDimBare$u(unit, p.h);
        const fullDimStr = p.rotated ? rawDimStr + " (R)" : rawDimStr + "";
        const chosenDim = (() => {
          const $12 = w >= 90.0 && h >= 32.0 ? 7.5 : 6.5;
          const $cps = fullDimStr;
          let $cpn = 0;
          for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
            $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
          }
          const $13 = $cpn;
          const $14 = 1.0 < $13 ? $m$Data_Ordering.LT : 1.0 === $13 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
          const $15 = (w - 6.0) / (() => {
            if ($14 === 0 /* LT */) {
              return 0.62 * $13;
            }
            if ($14 === 2 /* EQ */) {
              return 0.62;
            }
            if ($14 === 1 /* GT */) {
              return 0.62;
            }
            $runtime.fail();
          })();
          if ($12 < $15) {
            return $12;
          }
          if ($12 === $15) {
            return $12;
          }
          return $15;
        })() >= 4.6 ? { str: fullDimStr, size: (() => {
          const $12 = w >= 90.0 && h >= 32.0 ? 7.5 : 6.5;
          const $cps = fullDimStr;
          let $cpn = 0;
          for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
            $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
          }
          const $13 = $cpn;
          const $14 = 1.0 < $13 ? $m$Data_Ordering.LT : 1.0 === $13 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
          const $15 = (w - 6.0) / (() => {
            if ($14 === 0 /* LT */) {
              return 0.62 * $13;
            }
            if ($14 === 2 /* EQ */) {
              return 0.62;
            }
            if ($14 === 1 /* GT */) {
              return 0.62;
            }
            $runtime.fail();
          })();
          if ($12 < $15) {
            return $12;
          }
          if ($12 === $15) {
            return $12;
          }
          return $15;
        })() } : { str: rawDimStr, size: (() => {
          const $12 = w >= 90.0 && h >= 32.0 ? 7.5 : 6.5;
          const $cps = rawDimStr;
          let $cpn = 0;
          for (let $cpi = 0, $cpl = $cps.length; $cpi < $cpl; $cpn = $cpn + 1 | 0) {
            $cpi = $cpi + ($cps.codePointAt($cpi) > 65535 ? 2 : 1) | 0;
          }
          const $13 = $cpn;
          const $14 = 1.0 < $13 ? $m$Data_Ordering.LT : 1.0 === $13 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
          const $15 = (w - 6.0) / (() => {
            if ($14 === 0 /* LT */) {
              return 0.62 * $13;
            }
            if ($14 === 2 /* EQ */) {
              return 0.62;
            }
            if ($14 === 1 /* GT */) {
              return 0.62;
            }
            $runtime.fail();
          })();
          if ($12 < $15) {
            return $12;
          }
          if ($12 === $15) {
            return $12;
          }
          return $15;
        })() };
        const titleSize = w >= 90.0 && h >= 32.0 ? 8.5 : 7.0;
        const $12 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((w - 6.0) / (titleSize * 0.56)));
        const maxLen = 4 < $12 ? $12 : 4 === $12 ? 4 : 4;
        const s = p.label;
        const shortLbl = s.length <= maxLen ? s : maxLen <= 3 ? s.substr(0, maxLen) : s.substr(0, maxLen - 3 | 0) + "...";
        return fillStrokeRect$u(x, y, w, h, swatch.fill, swatch.stroke, 0.9) + (() => {
          if (eb.top) {
            const x$1 = x + 0.5;
            const y$1 = y + h - bt - 0.5;
            const $13 = w - 1.0;
            const w$1 = 0.0 < $13 ? $13 : 0.0 === $13 ? 0.0 : 0.0;
            return rgbFill(redCol) + n(x$1) + " " + n(y$1) + " " + n(w$1) + " " + n(bt) + " re f\n";
          }
          if (!eb.top) {
            return "";
          }
          $runtime.fail();
        })() + (() => {
          if (eb.bottom) {
            const x$1 = x + 0.5;
            const y$1 = y + 0.5;
            const $13 = w - 1.0;
            const w$1 = 0.0 < $13 ? $13 : 0.0 === $13 ? 0.0 : 0.0;
            return rgbFill(redCol) + n(x$1) + " " + n(y$1) + " " + n(w$1) + " " + n(bt) + " re f\n";
          }
          if (!eb.bottom) {
            return "";
          }
          $runtime.fail();
        })() + (() => {
          if (eb.left) {
            const x$1 = x + 0.5;
            const y$1 = y + 0.5;
            const $13 = h - 1.0;
            const h$1 = 0.0 < $13 ? $13 : 0.0 === $13 ? 0.0 : 0.0;
            return rgbFill(redCol) + n(x$1) + " " + n(y$1) + " " + n(bt) + " " + n(h$1) + " re f\n";
          }
          if (!eb.left) {
            return "";
          }
          $runtime.fail();
        })() + (() => {
          if (eb.right) {
            const x$1 = x + w - bt - 0.5;
            const y$1 = y + 0.5;
            const $13 = h - 1.0;
            const h$1 = 0.0 < $13 ? $13 : 0.0 === $13 ? 0.0 : 0.0;
            return rgbFill(redCol) + n(x$1) + " " + n(y$1) + " " + n(bt) + " " + n(h$1) + " re f\n";
          }
          if (!eb.right) {
            return "";
          }
          $runtime.fail();
        })() + (sheetHasGrain && (w >= 30.0 && h >= 18.0) ? drawLine$u(x + 4.0, y + 3.5, (() => {
          const $13 = w - 6.0;
          if (16.0 < $13) {
            return x + 16.0;
          }
          if (16.0 === $13) {
            return x + 16.0;
          }
          return x + $13;
        })(), y + 3.5, swatch.stroke, 0.7, "") : "") + (() => {
          if (w >= 40.0 && (h >= 22.0 && chosenDim.size >= 4.2)) {
            return drawText$u("F2", titleSize, swatch.text, x + w / 2.0 - shortLbl.length * titleSize * ("F2" === "F3" ? 0.6 : 0.52) / 2.0, y + h / 2.0 + 1.5, shortLbl) + (() => {
              const size = chosenDim.size;
              const col = swatch.text;
              const cx = x + w / 2.0;
              const y$1 = y + h / 2.0 - chosenDim.size - 1.0;
              const txt = chosenDim.str;
              return drawText$u("F3", size, col, cx - txt.length * size * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y$1, txt);
            })();
          }
          if (w >= 24.0 && (h >= 11.0 && chosenDim.size >= 4.0)) {
            const size = chosenDim.size;
            const col = swatch.text;
            const cx = x + w / 2.0;
            const y$1 = y + h / 2.0 - chosenDim.size * 0.35;
            const txt = chosenDim.str;
            return drawText$u("F3", size, col, cx - txt.length * size * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y$1, txt);
          }
          return "";
        })();
      };
      const $arr = sheet.parts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $mf($arr[$i]);
      }
      return $res;
    })().join("") + (() => {
      const $7 = isFr ? "D" : "T";
      const $mf = (c) => {
        if (c.orientation === 0 /* Horizontal */) {
          const $8 = origX + c.start * scale;
          const $9 = topY - c.position * scale;
          const $10 = origX + c.end * scale;
          const $11 = topY - c.position * scale;
          const badge = c.isTrim ? $7 + ("" + c.seqNum) : "" + c.seqNum;
          const mx = ($8 + $10) / 2.0;
          const my = ($9 + $11) / 2.0;
          return drawLine$u($8, $9, $10, $11, c.isTrim ? { r: 154 / 255.0, g: 123 / 255.0, b: 79 / 255.0 } : { r: 180 / 255.0, g: 83 / 255.0, b: 9 / 255.0 }, 0.9, "4 2") + (c.isTrim ? "" : rgbFill({ r: 180 / 255.0, g: 83 / 255.0, b: 9 / 255.0 }) + n(mx - 6.5) + " " + n(my - 4.5) + " " + n(13.0) + " " + n(9.0) + " re f\n" + drawText$u("F2", 6.5, { r: 255 / 255.0, g: 255 / 255.0, b: 255 / 255.0 }, mx - badge.length * 6.5 * ("F2" === "F3" ? 0.6 : 0.52) / 2.0, my - 2.2, badge));
        }
        if (c.orientation === 1 /* Vertical */) {
          const $8 = origX + c.position * scale;
          const $9 = topY - c.start * scale;
          const $10 = origX + c.position * scale;
          const $11 = topY - c.end * scale;
          const badge = c.isTrim ? $7 + ("" + c.seqNum) : "" + c.seqNum;
          const mx = ($8 + $10) / 2.0;
          const my = ($9 + $11) / 2.0;
          return drawLine$u($8, $9, $10, $11, c.isTrim ? { r: 154 / 255.0, g: 123 / 255.0, b: 79 / 255.0 } : { r: 180 / 255.0, g: 83 / 255.0, b: 9 / 255.0 }, 0.9, "4 2") + (c.isTrim ? "" : rgbFill({ r: 180 / 255.0, g: 83 / 255.0, b: 9 / 255.0 }) + n(mx - 6.5) + " " + n(my - 4.5) + " " + n(13.0) + " " + n(9.0) + " re f\n" + drawText$u("F2", 6.5, { r: 255 / 255.0, g: 255 / 255.0, b: 255 / 255.0 }, mx - badge.length * 6.5 * ("F2" === "F3" ? 0.6 : 0.52) / 2.0, my - 2.2, badge));
        }
        $runtime.fail();
      };
      const $arr = sheet.cuts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $mf($arr[$i]);
      }
      return $res;
    })().join("") + drawLine$u(origX, topY + 10.0, origX + drawW, topY + 10.0, { r: 100 / 255.0, g: 95 / 255.0, b: 88 / 255.0 }, 0.6, "") + (() => {
      const col = { r: 45 / 255.0, g: 42 / 255.0, b: 38 / 255.0 };
      const cx = origX + drawW / 2.0;
      const y = topY + 14.0;
      const txt = $m$Cutlist_Format.formatDim$u(unit, sheet.length) + (() => {
        if (sheet.hasGrain) {
          if (isFr) {
            return " (fil ->)";
          }
          return " (grain ->)";
        }
        return "";
      })();
      return drawText$u("F3", 8.5, col, cx - txt.length * 8.5 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y, txt);
    })() + drawLine$u(origX - 10.0, origY, origX - 10.0, topY, { r: 100 / 255.0, g: 95 / 255.0, b: 88 / 255.0 }, 0.6, "") + drawText$u("F3", 8.0, { r: 45 / 255.0, g: 42 / 255.0, b: 38 / 255.0 }, (() => {
      const $7 = origX - 48.0;
      if (16.0 < $7) {
        return $7;
      }
      if (16.0 === $7) {
        return 16.0;
      }
      return 16.0;
    })(), origY + drawH / 2.0 - 3.0, $m$Cutlist_Format.formatDim$u(unit, sheet.width));
  };
  const drawSheetDiagram = ($a0) => ($a1) => ($a2) => drawSheetDiagram$u($a0, $a1, $a2);
  const renderOverflowCutPages$u = (unit, isFr, title, cuts) => {
    if (cuts.length === 0) {
      return [];
    }
    return [drawHeaderBar$u(title, isFr ? "Suite de l'ordre de coupe" : "Cut sequence (continued)") + drawCuts2ColTable$u(unit, isFr, cuts.slice(0, 56), 515.0)].concat(renderOverflowCutPages$u(unit, isFr, title, cuts.slice(56, cuts.length)));
  };
  const renderOverflowCutPages = ($a0) => ($a1) => ($a2) => ($a3) => renderOverflowCutPages$u($a0, $a1, $a2, $a3);
  const renderSheetPages$u = (unit, isFr, projectName, plan, sheet) => {
    const title = (isFr ? "CutList : " + projectName + "  |  " : "CutList: " + projectName + "  |  ") + (isFr ? "Panneau #" : "Sheet #") + ("" + sheet.sheetIndex) + " : " + sheet.stockLabel + " (" + $m$Cutlist_Format.formatDimBare$u(unit, sheet.length) + " x " + $m$Cutlist_Format.formatDim$u(unit, sheet.width) + ")";
    return [drawHeaderBar$u(title, (isFr ? "Rendement : " : "Yield: ") + $m$Cutlist_Format.formatFixed1(sheet.efficiencyPct) + "%  |  " + ("" + sheet.parts.length) + (isFr ? " pièces  |  " : " parts  |  ") + ("" + sheet.cuts.length) + (isFr ? " coupes  |  Chants projet : " : " cuts  |  Project banding: ") + $m$Cutlist_Format.formatLinear$u(unit, plan.metrics.totalEdgeBandingMm) + (isFr ? "  |  Coût projet : " : "  |  Project cost: ") + $m$Cutlist_Format.formatFixed2(plan.metrics.totalCost)) + drawSheetDiagram$u(unit, isFr, sheet) + drawCuts2ColTable$u(unit, isFr, sheet.cuts.slice(0, 24), 212.0)].concat(renderOverflowCutPages$u(unit, isFr, title, sheet.cuts.slice(24, sheet.cuts.length)));
  };
  const renderSheetPages = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => renderSheetPages$u($a0, $a1, $a2, $a3, $a4);
  const assemblePdf = (pageStreams) => {
    const nPages = pageStreams.length;
    const allObjs = ["1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n", "2 0 obj\n<< /Type /Pages /Kids [ " + (() => {
      const $rs = 0;
      const $re = nPages - 1 | 0;
      const $rstep = $rs > $re ? -1 : 1;
      const $len = ($rstep * ($re - $rs) | 0) + 1 | 0;
      let $rv = $rs;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const k = $rv;
        const id = 7 + Math.imul(2, k) | 0;
        $res[$i] = "" + id + " 0 R";
        $rv = $rv + $rstep | 0;
      }
      return $res;
    })().join(" ") + " ] /Count " + ("" + nPages) + " >>\nendobj\n", "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n", "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n", "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>\nendobj\n"].concat($m$Data_$$Array.concat((() => {
      const $arr = pageStreams;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const k = $i;
        const content = $arr[$i];
        $res[$i] = (() => {
          const cId = 6 + Math.imul(2, k) | 0;
          return ["" + cId + " 0 obj\n<< /Length " + ("" + content.length) + " >>\nstream\n" + content + "endstream\nendobj\n", "" + (7 + Math.imul(2, k) | 0) + " 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents " + ("" + cId) + " 0 R >>\nendobj\n"];
        })();
      }
      return $res;
    })()));
    const $arr$i0 = allObjs;
    const $len$i0 = $arr$i0.length;
    let $acc = { body: "%PDF-1.4\n%CutList Vector\n", offsets: [], cursor: 25 };
    for (let $i = 0; $i < $len$i0; $i = $i + 1) {
      const acc$1 = $acc;
      const obj = $arr$i0[$i];
      $acc = { body: acc$1.body + obj, offsets: $m$Data_$$Array.snoc$u(acc$1.offsets, acc$1.cursor), cursor: acc$1.cursor + obj.length | 0 };
    }
    const built = $acc;
    const totalObjs = allObjs.length + 1 | 0;
    return built.body + "xref\n0 " + ("" + totalObjs) + "\n0000000000 65535 f \n" + (() => {
      const $arr = built.offsets;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const off = $arr[$i];
        $res[$i] = pad10(off) + " 00000 n \n";
      }
      return $res;
    })().join("") + "trailer\n<< /Size " + ("" + totalObjs) + " /Root 1 0 R >>\nstartxref\n" + ("" + built.cursor) + "\n%%EOF\n";
  };
  const drawFooter$u = (isFr, pageNum, totalPages) => drawLine$u(28.0, 24.0, 814.0, 24.0, { r: 215 / 255.0, g: 210 / 255.0, b: 200 / 255.0 }, 0.5, "") + drawText$u("F1", 7.5, { r: 120 / 255.0, g: 114 / 255.0, b: 106 / 255.0 }, 28.0, 13.0, isFr ? "Généré par CutList (100 % local, vectoriel)" : "Generated by CutList (100% local vector PDF)") + drawText$u("F3", 7.5, { r: 120 / 255.0, g: 114 / 255.0, b: 106 / 255.0 }, 760.0, 13.0, (isFr ? "Page " : "Page ") + ("" + pageNum) + " / " + ("" + totalPages));
  const drawFooter = ($a0) => ($a1) => ($a2) => drawFooter$u($a0, $a1, $a2);
  const drawOneBarPdf$u = (unit, isFr, topY, bar) => {
    const barY = topY - 34.0;
    const $0 = bar.length;
    const $1 = 1.0 < $0 ? $m$Data_Ordering.LT : 1.0 === $0 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const scale = (() => {
      if ($1 === 0 /* LT */) {
        return 778.0 / $0;
      }
      if ($1 === 2 /* EQ */) {
        return 778.0;
      }
      if ($1 === 1 /* GT */) {
        return 778.0;
      }
      $runtime.fail();
    })();
    const trimPref = isFr ? "D" : "T";
    return drawText$u("F2", 8.5, { r: 31 / 255.0, g: 28 / 255.0, b: 24 / 255.0 }, 32.0, topY + 6.0, (isFr ? "Barre #" : "Bar #") + ("" + bar.barIndex) + " : " + bar.stockLabel + " (" + $m$Cutlist_Format.formatDim$u(unit, bar.length) + ")  |  " + $m$Cutlist_Format.formatFixed1(bar.efficiencyPct) + "%" + (bar.leftover > 0 ? (isFr ? "  |  Reste : " : "  |  Leftover: ") + $m$Cutlist_Format.formatDim$u(unit, bar.leftover) : "")) + fillStrokeRect$u(32.0, barY, 778.0, 34.0, { r: 239 / 255.0, g: 236 / 255.0, b: 228 / 255.0 }, { r: 45 / 255.0, g: 42 / 255.0, b: 38 / 255.0 }, 1.0) + (() => {
      if (bar.leftover > 0) {
        const ox = 32.0 + ((bar.length - bar.trim | 0) - bar.leftover | 0) * scale;
        const ow = bar.leftover * scale;
        return (bar.reusable ? rgbFill({ r: 232 / 255.0, g: 244 / 255.0, b: 236 / 255.0 }) + n(ox) + " " + n(barY) + " " + n(ow) + " " + n(34.0) + " re f\n" + strokeDashedRect$u(ox, barY, ow, 34.0, { r: 75 / 255.0, g: 150 / 255.0, b: 105 / 255.0 }, 0.8, "4 2") : strokeDashedRect$u(ox, barY, ow, 34.0, { r: 190 / 255.0, g: 183 / 255.0, b: 170 / 255.0 }, 0.5, "2 2")) + (() => {
          if (ow >= 36.0) {
            const col = bar.reusable ? { r: 43 / 255.0, g: 102 / 255.0, b: 68 / 255.0 } : { r: 120 / 255.0, g: 114 / 255.0, b: 106 / 255.0 };
            const cx = ox + ow / 2.0;
            const y = barY + 17.0 - 2.5;
            const txt = $m$Cutlist_Format.formatDimBare$u(unit, bar.leftover);
            return drawText$u("F3", 7.0, col, cx - txt.length * 7.0 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y, txt);
          }
          return "";
        })();
      }
      return "";
    })() + (() => {
      const $arr = bar.parts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const p = $arr[$i];
        $res[$i] = (() => {
          const x = 32.0 + p.start * scale;
          const $2 = p.length * scale;
          const $3 = 1.0 < $2 ? $m$Data_Ordering.LT : 1.0 === $2 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
          const w = (() => {
            if ($3 === 0 /* LT */) {
              return $2;
            }
            if ($3 === 2 /* EQ */) {
              return 1.0;
            }
            if ($3 === 1 /* GT */) {
              return 1.0;
            }
            $runtime.fail();
          })();
          const swatch = swatchFor(p.partId);
          const dimTxt = $m$Cutlist_Format.formatDimBare$u(unit, p.length);
          const $4 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((w - 5.0) / 4.4));
          if (3 < $4) {
            return fillStrokeRect$u(x, barY, w, 34.0, swatch.fill, swatch.stroke, 0.85) + (() => {
              if (w >= 42.0) {
                return (() => {
                  const col = swatch.text;
                  const cx = x + w / 2.0;
                  const y = barY + 17.0 + 1.5;
                  const s = p.label;
                  const txt = s.length <= $4 ? s : $4 <= 3 ? s.substr(0, $4) : s.substr(0, $4 - 3 | 0) + "...";
                  return drawText$u("F2", 7.5, col, cx - txt.length * 7.5 * ("F2" === "F3" ? 0.6 : 0.52) / 2.0, y, txt);
                })() + drawText$u("F3", 7.0, swatch.text, x + w / 2.0 - dimTxt.length * 7.0 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, barY + 17.0 - 8.5, dimTxt);
              }
              if (w >= 22.0) {
                const col = swatch.text;
                const cx = x + w / 2.0;
                const y = barY + 17.0 - 2.2;
                return drawText$u("F3", 6.2, col, cx - dimTxt.length * 6.2 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y, dimTxt);
              }
              return "";
            })();
          }
          if (3 === $4) {
            return fillStrokeRect$u(x, barY, w, 34.0, swatch.fill, swatch.stroke, 0.85) + (() => {
              if (w >= 42.0) {
                return (() => {
                  const col = swatch.text;
                  const cx = x + w / 2.0;
                  const y = barY + 17.0 + 1.5;
                  const s = p.label;
                  const txt = s.length <= 3 ? s : 3 <= 3 ? s.substr(0, 3) : s.substr(0, 3 - 3 | 0) + "...";
                  return drawText$u("F2", 7.5, col, cx - txt.length * 7.5 * ("F2" === "F3" ? 0.6 : 0.52) / 2.0, y, txt);
                })() + drawText$u("F3", 7.0, swatch.text, x + w / 2.0 - dimTxt.length * 7.0 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, barY + 17.0 - 8.5, dimTxt);
              }
              if (w >= 22.0) {
                const col = swatch.text;
                const cx = x + w / 2.0;
                const y = barY + 17.0 - 2.2;
                return drawText$u("F3", 6.2, col, cx - dimTxt.length * 6.2 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y, dimTxt);
              }
              return "";
            })();
          }
          return fillStrokeRect$u(x, barY, w, 34.0, swatch.fill, swatch.stroke, 0.85) + (() => {
            if (w >= 42.0) {
              return (() => {
                const col = swatch.text;
                const cx = x + w / 2.0;
                const y = barY + 17.0 + 1.5;
                const s = p.label;
                const txt = s.length <= 3 ? s : 3 <= 3 ? s.substr(0, 3) : s.substr(0, 3 - 3 | 0) + "...";
                return drawText$u("F2", 7.5, col, cx - txt.length * 7.5 * ("F2" === "F3" ? 0.6 : 0.52) / 2.0, y, txt);
              })() + drawText$u("F3", 7.0, swatch.text, x + w / 2.0 - dimTxt.length * 7.0 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, barY + 17.0 - 8.5, dimTxt);
            }
            if (w >= 22.0) {
              const col = swatch.text;
              const cx = x + w / 2.0;
              const y = barY + 17.0 - 2.2;
              return drawText$u("F3", 6.2, col, cx - dimTxt.length * 6.2 * ("F3" === "F3" ? 0.6 : 0.52) / 2.0, y, dimTxt);
            }
            return "";
          })();
        })();
      }
      return $res;
    })().join("") + drawText$u("F3", 7.2, { r: 80 / 255.0, g: 74 / 255.0, b: 66 / 255.0 }, 32.0, barY - 12.0, (() => {
      const s = (isFr ? "Coupes : " : "Cuts: ") + (() => {
        const $arr = bar.cuts;
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const c = $arr[$i];
          $res[$i] = (c.isTrim ? trimPref + ("" + c.seqNum) + ": " : "#" + c.seqNum + ": ") + $m$Cutlist_Format.formatDim$u(unit, c.measure);
        }
        return $res;
      })().join("  |  ");
      if (s.length <= 135) {
        return s;
      }
      if (135 <= 3) {
        return s.substr(0, 135);
      }
      return s.substr(0, 135 - 3 | 0) + "...";
    })());
  };
  const drawOneBarPdf = ($a0) => ($a1) => ($a2) => ($a3) => drawOneBarPdf$u($a0, $a1, $a2, $a3);
  const renderBarsPage$u = (unit, isFr, projectName, plan, totalPages, pageIdx, bars) => drawHeaderBar$u((isFr ? "CutList 1D : " + projectName + "  |  " : "CutList 1D: " + projectName + "  |  ") + ("" + plan.metrics.barsUsed) + (isFr ? " barres" : " bars"), (isFr ? "Rendement : " : "Yield: ") + $m$Cutlist_Format.formatFixed1(plan.metrics.overallEfficiencyPct) + "%  |  " + ("" + plan.metrics.totalPartsPlaced) + "/" + ("" + plan.metrics.totalPartsRequested) + (isFr ? " pièces  |  Longueur utile : " : " parts  |  Used length: ") + $m$Cutlist_Format.formatLinear$u(unit, plan.metrics.totalUsedLengthMm) + (isFr ? "  |  Chutes réutilisables : " : "  |  Reusable offcuts: ") + $m$Cutlist_Format.formatLinear$u(unit, plan.metrics.totalReusableOffcutMm) + (isFr ? "  |  Coût : " : "  |  Cost: ") + $m$Cutlist_Format.formatFixed2(plan.metrics.totalCost)) + (() => {
    const $arr = bars;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const i$1 = $i;
      const b = $arr[$i];
      $res[$i] = drawOneBarPdf$u(unit, isFr, 480.0 - i$1 * 88.0, b);
    }
    return $res;
  })().join("") + drawFooter$u(isFr, pageIdx + 1 | 0, totalPages);
  const renderBarsPage = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => ($a6) => renderBarsPage$u($a0, $a1, $a2, $a3, $a4, $a5, $a6);
  const exportPlan1DPdf$u = (unit, lang, projectName, plan) => {
    const isFr = lang === "fr";
    const chunks = chunkArray$u(5, plan.bars);
    const $0 = chunks.length;
    if (1 < $0) {
      return assemblePdf((() => {
        if (chunks.length === 0) {
          return [drawHeaderBar$u(isFr ? "CutList - Fiche atelier : " + projectName : "CutList - Workshop Sheet: " + projectName, "") + drawText$u("F1", 12.0, { r: 80 / 255.0, g: 76 / 255.0, b: 70 / 255.0 }, 32.0, 500.0, isFr ? "Aucun panneau dans ce plan de coupe." : "No sheets in this cut plan.")];
        }
        const $mwif = renderBarsPage(unit)(isFr)(projectName)(plan)($0);
        const $arr = chunks;
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          $res[$i] = $mwif($i)($arr[$i]);
        }
        return $res;
      })());
    }
    if (1 === $0) {
      return assemblePdf((() => {
        if (chunks.length === 0) {
          return [drawHeaderBar$u(isFr ? "CutList - Fiche atelier : " + projectName : "CutList - Workshop Sheet: " + projectName, "") + drawText$u("F1", 12.0, { r: 80 / 255.0, g: 76 / 255.0, b: 70 / 255.0 }, 32.0, 500.0, isFr ? "Aucun panneau dans ce plan de coupe." : "No sheets in this cut plan.")];
        }
        const $mwif = renderBarsPage(unit)(isFr)(projectName)(plan)(1);
        const $arr = chunks;
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          $res[$i] = $mwif($i)($arr[$i]);
        }
        return $res;
      })());
    }
    return assemblePdf((() => {
      if (chunks.length === 0) {
        return [drawHeaderBar$u(isFr ? "CutList - Fiche atelier : " + projectName : "CutList - Workshop Sheet: " + projectName, "") + drawText$u("F1", 12.0, { r: 80 / 255.0, g: 76 / 255.0, b: 70 / 255.0 }, 32.0, 500.0, isFr ? "Aucun panneau dans ce plan de coupe." : "No sheets in this cut plan.")];
      }
      const $mwif = renderBarsPage(unit)(isFr)(projectName)(plan)(1);
      const $arr = chunks;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $mwif($i)($arr[$i]);
      }
      return $res;
    })());
  };
  const exportPlan1DPdf = ($a0) => ($a1) => ($a2) => ($a3) => exportPlan1DPdf$u($a0, $a1, $a2, $a3);
  const exportPlan2DPdf$u = (unit, lang, projectName, plan) => {
    const isFr = lang === "fr";
    const bodies = plan.sheets.length === 0 ? [drawHeaderBar$u(isFr ? "CutList - Fiche atelier : " + projectName : "CutList - Workshop Sheet: " + projectName, "") + drawText$u("F1", 12.0, { r: 80 / 255.0, g: 76 / 255.0, b: 70 / 255.0 }, 32.0, 500.0, isFr ? "Aucun panneau dans ce plan de coupe." : "No sheets in this cut plan.")] : $m$Control_Bind.arrayBind(plan.sheets)(renderSheetPages(unit)(isFr)(projectName)(plan));
    const $0 = bodies.length;
    if (1 < $0) {
      return assemblePdf((() => {
        const $arr = bodies;
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const i$1 = $i;
          const body = $arr[$i];
          $res[$i] = body + drawFooter$u(isFr, i$1 + 1 | 0, $0);
        }
        return $res;
      })());
    }
    if (1 === $0) {
      return assemblePdf((() => {
        const $arr = bodies;
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const i$1 = $i;
          const body = $arr[$i];
          $res[$i] = body + drawFooter$u(isFr, i$1 + 1 | 0, 1);
        }
        return $res;
      })());
    }
    return assemblePdf((() => {
      const $arr = bodies;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const i$1 = $i;
        const body = $arr[$i];
        $res[$i] = body + drawFooter$u(isFr, i$1 + 1 | 0, 1);
      }
      return $res;
    })());
  };
  const exportPlan2DPdf = ($a0) => ($a1) => ($a2) => ($a3) => exportPlan2DPdf$u($a0, $a1, $a2, $a3);
  return { rgb: rgb, palette: palette, n: n, toOctalEscape: toOctalEscape, pdfStr: pdfStr, n3: n3, rgbFill: rgbFill, drawText: drawText, fillRect: fillRect, truncateText: truncateText, drawHeaderBar: drawHeaderBar, renderEmptyPage: renderEmptyPage, drawCenteredText: drawCenteredText, rgbStroke: rgbStroke, strokeDashedRect: strokeDashedRect, drawLine: drawLine, drawCutRow: drawCutRow, fillStrokeRect: fillStrokeRect, swatchFor: swatchFor, repeatChar: repeatChar, pad10: pad10, chunkArray: chunkArray, drawCuts2ColTable: drawCuts2ColTable, drawPdfPart: drawPdfPart, drawSheetDiagram: drawSheetDiagram, renderOverflowCutPages: renderOverflowCutPages, renderSheetPages: renderSheetPages, assemblePdf: assemblePdf, drawFooter: drawFooter, drawOneBarPdf: drawOneBarPdf, renderBarsPage: renderBarsPage, exportPlan1DPdf: exportPlan1DPdf, exportPlan2DPdf: exportPlan2DPdf, rgb$u: rgb$u, drawText$u: drawText$u, fillRect$u: fillRect$u, truncateText$u: truncateText$u, drawHeaderBar$u: drawHeaderBar$u, renderEmptyPage$u: renderEmptyPage$u, drawCenteredText$u: drawCenteredText$u, strokeDashedRect$u: strokeDashedRect$u, drawLine$u: drawLine$u, drawCutRow$u: drawCutRow$u, fillStrokeRect$u: fillStrokeRect$u, repeatChar$u: repeatChar$u, chunkArray$u: chunkArray$u, drawCuts2ColTable$u: drawCuts2ColTable$u, drawPdfPart$u: drawPdfPart$u, drawSheetDiagram$u: drawSheetDiagram$u, renderOverflowCutPages$u: renderOverflowCutPages$u, renderSheetPages$u: renderSheetPages$u, drawFooter$u: drawFooter$u, drawOneBarPdf$u: drawOneBarPdf$u, renderBarsPage$u: renderBarsPage$u, exportPlan1DPdf$u: exportPlan1DPdf$u, exportPlan2DPdf$u: exportPlan2DPdf$u };
})();

const $m$Cutlist_Presets = (() => {
  const bookshelfPreset = { id: "bookshelf", nameEn: "Bookshelf (1 sheet)", nameFr: "Bibliothèque (1 panneau)", descEn: "1600 mm birch plywood bookcase, grain-locked, front edge banding, 10 mm trim.", descFr: "Bibliothèque 1600 mm en contreplaqué bouleau, fil verrouillé, chants en façade, délignage 10 mm.", unit: $m$Cutlist_Types.Metric, settings: { kerf: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(32.0)), minOffcutDim: $m$Cutlist_Types.defaultSettings.minOffcutDim, prioritizeCutSimplicity: $m$Cutlist_Types.defaultSettings.prioritizeCutSimplicity, trim: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(100.0)), trimOffcuts: $m$Cutlist_Types.defaultSettings.trimOffcuts }, stocks: [{ id: "ply-18", label: "Birch Plywood 18mm", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(24400.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(12200.0)), qty: $m$Data_Maybe.Nothing, cost: 68.0, hasGrain: true, isOffcut: false }], parts: [{ id: "side", label: "Side Panel", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(16000.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(3000.0)), qty: 2, grain: $m$Cutlist_Types.GrainLength, banding: { top: true, bottom: false, left: false, right: false } }, { id: "shelf", label: "Shelf", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(7640.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(2850.0)), qty: 5, grain: $m$Cutlist_Types.GrainLength, banding: { top: true, bottom: false, left: false, right: false } }, { id: "topbot", label: "Top / Bottom", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(7640.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(3000.0)), qty: 2, grain: $m$Cutlist_Types.GrainLength, banding: { top: true, bottom: false, left: false, right: false } }, { id: "plinth", label: "Plinth", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(7640.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(800.0)), qty: 2, grain: $m$Cutlist_Types.GrainLength, banding: $m$Cutlist_Types.noBanding }] };
  const kitchenCabinetPreset = { id: "kitchen", nameEn: "Kitchen Run + Offcut", nameFr: "Caissons cuisine + chute", descEn: "Three 600 mm base cabinets reusing a shop offcut before opening fresh melamine sheets.", descFr: "Trois caissons bas de 600 mm avec réutilisation d'une chute d'atelier avant d'entamer des panneaux neufs.", unit: $m$Cutlist_Types.Metric, settings: { kerf: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(32.0)), minOffcutDim: $m$Cutlist_Types.defaultSettings.minOffcutDim, prioritizeCutSimplicity: $m$Cutlist_Types.defaultSettings.prioritizeCutSimplicity, trim: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(50.0)), trimOffcuts: $m$Cutlist_Types.defaultSettings.trimOffcuts }, stocks: [{ id: "offcut-1", label: "Shop Offcut 18mm", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(11800.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(6200.0)), qty: { _1: 1 }, cost: 0.0, hasGrain: false, isOffcut: true }, { id: "mel-18", label: "White Melamine 18mm", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(24400.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(12200.0)), qty: $m$Data_Maybe.Nothing, cost: 46.0, hasGrain: false, isOffcut: false }], parts: [{ id: "side", label: "Cabinet Side", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(7200.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5600.0)), qty: 6, grain: $m$Cutlist_Types.GrainFree, banding: { top: true, bottom: false, left: false, right: false } }, { id: "bot", label: "Bottom Panel", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5640.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5600.0)), qty: 3, grain: $m$Cutlist_Types.GrainFree, banding: { top: true, bottom: false, left: false, right: false } }, { id: "rail", label: "Top Stretcher", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5640.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(1000.0)), qty: 6, grain: $m$Cutlist_Types.GrainFree, banding: $m$Cutlist_Types.noBanding }, { id: "shelf", label: "Interior Shelf", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5620.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5200.0)), qty: 3, grain: $m$Cutlist_Types.GrainFree, banding: { top: true, bottom: false, left: false, right: false } }, { id: "door", label: "Door Front", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(7160.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(2970.0)), qty: 6, grain: $m$Cutlist_Types.GrainFree, banding: $m$Cutlist_Types.allBanding }] };
  const workshopStoragePreset = { id: "us-shop", nameEn: "Shop Cabinet (Imperial)", nameFr: "Meuble d'atelier (pouces)", descEn: "4x8 ft Baltic birch cabinet with drawers in inches and 1/8\" table-saw kerf.", descFr: "Meuble d'atelier en panneaux 4x8 pieds (pouces) avec lame de 1/8 de pouce.", unit: $m$Cutlist_Types.Imperial, settings: { kerf: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(32.0)), minOffcutDim: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(1524.0)), prioritizeCutSimplicity: $m$Cutlist_Types.defaultSettings.prioritizeCutSimplicity, trim: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(0.0)), trimOffcuts: $m$Cutlist_Types.defaultSettings.trimOffcuts }, stocks: [{ id: "ply-4x8", label: "Plywood 3/4\" (4x8 ft)", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(24384.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(12192.0)), qty: $m$Data_Maybe.Nothing, cost: 74.0, hasGrain: true, isOffcut: false }], parts: [{ id: "side", label: "Carcass Side", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(8636.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5842.0)), qty: 2, grain: $m$Cutlist_Types.GrainLength, banding: { top: true, bottom: false, left: false, right: false } }, { id: "top", label: "Top / Bottom", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(11811.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5842.0)), qty: 2, grain: $m$Cutlist_Types.GrainLength, banding: { top: true, bottom: false, left: false, right: false } }, { id: "div", label: "Center Divider", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(8255.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5651.5)), qty: 1, grain: $m$Cutlist_Types.GrainLength, banding: { top: true, bottom: false, left: false, right: false } }, { id: "dside", label: "Drawer Side", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5334.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(1524.0)), qty: 8, grain: $m$Cutlist_Types.GrainFree, banding: $m$Cutlist_Types.noBanding }, { id: "dfb", label: "Drawer Front/Back", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5270.5)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(1524.0)), qty: 8, grain: $m$Cutlist_Types.GrainFree, banding: $m$Cutlist_Types.noBanding }, { id: "dface", label: "Drawer Face", length: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(5842.0)), width: $m$Data_Int.unsafeClamp($m$Data_$$Number.round(1968.5)), qty: 4, grain: $m$Cutlist_Types.GrainLength, banding: $m$Cutlist_Types.allBanding }] };
  const allPresets = [bookshelfPreset, kitchenCabinetPreset, workshopStoragePreset];
  return { bookshelfPreset: bookshelfPreset, kitchenCabinetPreset: kitchenCabinetPreset, workshopStoragePreset: workshopStoragePreset, allPresets: allPresets };
})();

const $m$Cutlist_Render = (() => {
  const defaultRenderOptions = (unit) => ({ unit, showCuts: true, showOffcuts: true, showBanding: true, showGrain: true, highlightCutIndex: 0, trimPrefix: "T" });
  const palette = [{ fill: "#DCE8F5", stroke: "#3A6EA5", text: "#153252" }, { fill: "#F6E2C8", stroke: "#B56E27", text: "#54300B" }, { fill: "#D9EFE2", stroke: "#2E7D54", text: "#13422A" }, { fill: "#F3DCEF", stroke: "#9A4A8A", text: "#4C1D43" }, { fill: "#FBF0C4", stroke: "#AD861A", text: "#523D06" }, { fill: "#D9F0F0", stroke: "#267B82", text: "#103D40" }, { fill: "#FADBD6", stroke: "#B84A39", text: "#571E15" }, { fill: "#E5E0F7", stroke: "#6252A8", text: "#2B2252" }, { fill: "#E7EED5", stroke: "#638028", text: "#2E3D10" }, { fill: "#EBDCD2", stroke: "#8C5D42", text: "#422717" }];
  const swatchForPart = (partId) => {
    const $arr = partId.split("");
    const $len = $arr.length;
    let $acc = 7;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const acc$1 = $acc;
      const ch = $arr[$i];
      $acc = (Math.imul(acc$1, 31) + ch.charCodeAt(0) | 0) % 997;
    }
    const hash = $acc;
    const $0 = (hash < 0 ? -hash | 0 : hash) % palette.length;
    if ($0 >= 0 && $0 < palette.length) {
      return palette[$0];
    }
    return { fill: "#DCE8F5", stroke: "#3A6EA5", text: "#153252" };
  };
  const num = (n) => {
    const tenths = $m$Data_Int.unsafeClamp($m$Data_$$Number.round(n * 10.0));
    const whole = Math.floor(tenths / 10) | 0;
    const frac = (tenths < 0 ? -tenths | 0 : tenths) % 10;
    if (frac === 0) {
      return "" + whole;
    }
    return "" + whole + "." + ("" + frac);
  };
  const renderCutHighlighted$u = (opts, sx, sy, sw, sh, cut) => {
    const lineCoords = (() => {
      if (cut.orientation === 0 /* Horizontal */) {
        return { x1: sx(cut.start), y1: sy(cut.position), x2: sx(cut.end), y2: sy(cut.position) };
      }
      if (cut.orientation === 1 /* Vertical */) {
        return { x1: sx(cut.position), y1: sy(cut.start), x2: sx(cut.position), y2: sy(cut.end) };
      }
      $runtime.fail();
    })();
    const midX = (lineCoords.x1 + lineCoords.x2) / 2.0;
    const midY = (lineCoords.y1 + lineCoords.y2) / 2.0;
    return "<g class=\"cut-line cut-highlighted\" data-cut-index=\"" + cut.index + "\"><rect x=\"" + num(sx(cut.region.x)) + "\" y=\"" + num(sy(cut.region.y)) + "\" width=\"" + num(sw(cut.region.w)) + "\" height=\"" + num(sh(cut.region.h)) + "\" fill=\"#DC2626\" fill-opacity=\"0.08\" stroke=\"#DC2626\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\" /><line x1=\"" + num(lineCoords.x1) + "\" y1=\"" + num(lineCoords.y1) + "\" x2=\"" + num(lineCoords.x2) + "\" y2=\"" + num(lineCoords.y2) + "\" stroke=\"#DC2626\" stroke-width=\"3.2\" stroke-opacity=\"1\" stroke-dasharray=\"6 3\" /><circle cx=\"" + num(midX) + "\" cy=\"" + num(midY) + "\" r=\"11\" fill=\"#DC2626\" /><text x=\"" + num(midX) + "\" y=\"" + num(midY + 3.5) + "\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" fill=\"#FFFFFF\">" + $m$Cutlist_Format.escapeXml(cut.isTrim ? opts.trimPrefix + ("" + cut.seqNum) : "" + cut.seqNum) + "</text></g>";
  };
  const renderCutHighlighted = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => renderCutHighlighted$u($a0, $a1, $a2, $a3, $a4, $a5);
  const renderDimensionCallouts$u = (unit, sheet, padLeft, padTop, drawW, drawH) => {
    const topY = padTop - 16.0;
    const leftX = padLeft - 18.0;
    return "<g class=\"sheet-dimensions\" stroke=\"#57534E\" fill=\"#292524\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" font-size=\"11.5\"><line x1=\"" + num(padLeft) + "\" y1=\"" + num(topY) + "\" x2=\"" + num(padLeft + drawW) + "\" y2=\"" + num(topY) + "\" stroke-width=\"1\" /><line x1=\"" + num(padLeft) + "\" y1=\"" + num(topY - 4.0) + "\" x2=\"" + num(padLeft) + "\" y2=\"" + num(topY + 4.0) + "\" stroke-width=\"1\" /><line x1=\"" + num(padLeft + drawW) + "\" y1=\"" + num(topY - 4.0) + "\" x2=\"" + num(padLeft + drawW) + "\" y2=\"" + num(topY + 4.0) + "\" stroke-width=\"1\" /><rect x=\"" + num(padLeft + drawW / 2.0 - 44.0) + "\" y=\"" + num(topY - 9.0) + "\" width=\"88\" height=\"16\" fill=\"#FAF8F4\" stroke=\"none\" /><text x=\"" + num(padLeft + drawW / 2.0) + "\" y=\"" + num(topY + 3.5) + "\" text-anchor=\"middle\" stroke=\"none\">" + $m$Cutlist_Format.escapeXml($m$Cutlist_Format.formatDimBare$u(unit, sheet.length) + (sheet.hasGrain ? "  →" : "")) + "</text><line x1=\"" + num(leftX) + "\" y1=\"" + num(padTop) + "\" x2=\"" + num(leftX) + "\" y2=\"" + num(padTop + drawH) + "\" stroke-width=\"1\" /><line x1=\"" + num(leftX - 4.0) + "\" y1=\"" + num(padTop) + "\" x2=\"" + num(leftX + 4.0) + "\" y2=\"" + num(padTop) + "\" stroke-width=\"1\" /><line x1=\"" + num(leftX - 4.0) + "\" y1=\"" + num(padTop + drawH) + "\" x2=\"" + num(leftX + 4.0) + "\" y2=\"" + num(padTop + drawH) + "\" stroke-width=\"1\" /><text x=\"" + num(leftX - 6.0) + "\" y=\"" + num(padTop + drawH / 2.0) + "\" text-anchor=\"middle\" stroke=\"none\" transform=\"rotate(-90 " + num(leftX - 6.0) + " " + num(padTop + drawH / 2.0) + ")\">" + $m$Cutlist_Format.escapeXml($m$Cutlist_Format.formatDimBare$u(unit, sheet.width)) + "</text></g>";
  };
  const renderDimensionCallouts = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => renderDimensionCallouts$u($a0, $a1, $a2, $a3, $a4, $a5);
  const renderBandingStripes$u = (x, y, w, h, b) => {
    const $0 = w / 5.0;
    const $1 = h / 5.0;
    const $2 = $0 < $1 ? $m$Data_Ordering.LT : $0 === $1 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const $3 = (() => {
      if ($2 === 0 /* LT */) {
        return $0;
      }
      if ($2 === 2 /* EQ */) {
        return $0;
      }
      if ($2 === 1 /* GT */) {
        return $1;
      }
      $runtime.fail();
    })();
    if (4.0 < $3) {
      return (b.top ? "<rect x=\"" + num(x + 1.0) + "\" y=\"" + num(y + 1.0) + "\" width=\"" + num((() => {
        const $4 = w - 2.0;
        if (0.0 < $4) {
          return $4;
        }
        if (0.0 === $4) {
          return 0.0;
        }
        return 0.0;
      })()) + "\" height=\"" + num(4.0) + "\" fill=\"#C84B31\" />" : "") + (b.bottom ? "<rect x=\"" + num(x + 1.0) + "\" y=\"" + num(y + h - 4.0 - 1.0) + "\" width=\"" + num((() => {
        const $4 = w - 2.0;
        if (0.0 < $4) {
          return $4;
        }
        if (0.0 === $4) {
          return 0.0;
        }
        return 0.0;
      })()) + "\" height=\"" + num(4.0) + "\" fill=\"#C84B31\" />" : "") + (b.left ? "<rect x=\"" + num(x + 1.0) + "\" y=\"" + num(y + 1.0) + "\" width=\"" + num(4.0) + "\" height=\"" + num((() => {
        const $4 = h - 2.0;
        if (0.0 < $4) {
          return $4;
        }
        if (0.0 === $4) {
          return 0.0;
        }
        return 0.0;
      })()) + "\" fill=\"#C84B31\" />" : "") + (b.right ? "<rect x=\"" + num(x + w - 4.0 - 1.0) + "\" y=\"" + num(y + 1.0) + "\" width=\"" + num(4.0) + "\" height=\"" + num((() => {
        const $4 = h - 2.0;
        if (0.0 < $4) {
          return $4;
        }
        if (0.0 === $4) {
          return 0.0;
        }
        return 0.0;
      })()) + "\" fill=\"#C84B31\" />" : "");
    }
    if (4.0 === $3) {
      return (b.top ? "<rect x=\"" + num(x + 1.0) + "\" y=\"" + num(y + 1.0) + "\" width=\"" + num((() => {
        const $4 = w - 2.0;
        if (0.0 < $4) {
          return $4;
        }
        if (0.0 === $4) {
          return 0.0;
        }
        return 0.0;
      })()) + "\" height=\"" + num(4.0) + "\" fill=\"#C84B31\" />" : "") + (b.bottom ? "<rect x=\"" + num(x + 1.0) + "\" y=\"" + num(y + h - 4.0 - 1.0) + "\" width=\"" + num((() => {
        const $4 = w - 2.0;
        if (0.0 < $4) {
          return $4;
        }
        if (0.0 === $4) {
          return 0.0;
        }
        return 0.0;
      })()) + "\" height=\"" + num(4.0) + "\" fill=\"#C84B31\" />" : "") + (b.left ? "<rect x=\"" + num(x + 1.0) + "\" y=\"" + num(y + 1.0) + "\" width=\"" + num(4.0) + "\" height=\"" + num((() => {
        const $4 = h - 2.0;
        if (0.0 < $4) {
          return $4;
        }
        if (0.0 === $4) {
          return 0.0;
        }
        return 0.0;
      })()) + "\" fill=\"#C84B31\" />" : "") + (b.right ? "<rect x=\"" + num(x + w - 4.0 - 1.0) + "\" y=\"" + num(y + 1.0) + "\" width=\"" + num(4.0) + "\" height=\"" + num((() => {
        const $4 = h - 2.0;
        if (0.0 < $4) {
          return $4;
        }
        if (0.0 === $4) {
          return 0.0;
        }
        return 0.0;
      })()) + "\" fill=\"#C84B31\" />" : "");
    }
    return (b.top ? "<rect x=\"" + num(x + 1.0) + "\" y=\"" + num(y + 1.0) + "\" width=\"" + num((() => {
      const $4 = w - 2.0;
      if (0.0 < $4) {
        return $4;
      }
      if (0.0 === $4) {
        return 0.0;
      }
      return 0.0;
    })()) + "\" height=\"" + num($3) + "\" fill=\"#C84B31\" />" : "") + (b.bottom ? "<rect x=\"" + num(x + 1.0) + "\" y=\"" + num(y + h - $3 - 1.0) + "\" width=\"" + num((() => {
      const $4 = w - 2.0;
      if (0.0 < $4) {
        return $4;
      }
      if (0.0 === $4) {
        return 0.0;
      }
      return 0.0;
    })()) + "\" height=\"" + num($3) + "\" fill=\"#C84B31\" />" : "") + (b.left ? "<rect x=\"" + num(x + 1.0) + "\" y=\"" + num(y + 1.0) + "\" width=\"" + num($3) + "\" height=\"" + num((() => {
      const $4 = h - 2.0;
      if (0.0 < $4) {
        return $4;
      }
      if (0.0 === $4) {
        return 0.0;
      }
      return 0.0;
    })()) + "\" fill=\"#C84B31\" />" : "") + (b.right ? "<rect x=\"" + num(x + w - $3 - 1.0) + "\" y=\"" + num(y + 1.0) + "\" width=\"" + num($3) + "\" height=\"" + num((() => {
      const $4 = h - 2.0;
      if (0.0 < $4) {
        return $4;
      }
      if (0.0 === $4) {
        return 0.0;
      }
      return 0.0;
    })()) + "\" fill=\"#C84B31\" />" : "");
  };
  const renderBandingStripes = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => renderBandingStripes$u($a0, $a1, $a2, $a3, $a4);
  const truncateText$u = (maxLen, s) => {
    if (s.length <= maxLen) {
      return s;
    }
    if (maxLen <= 2) {
      return s.substr(0, maxLen);
    }
    return s.substr(0, maxLen - 1 | 0) + "…";
  };
  const truncateText = ($a0) => ($a1) => truncateText$u($a0, $a1);
  const renderPart$u = (opts, sheetHasGrain, sx, sy, sw, sh, p) => {
    const x = sx(p.x);
    const y = sy(p.y);
    const w = sw(p.w);
    const h = sh(p.h);
    const swatch = swatchForPart(p.partId);
    const dimStr = $m$Cutlist_Format.formatDimBare$u(opts.unit, p.w) + " × " + $m$Cutlist_Format.formatDimBare$u(opts.unit, p.h) + (p.rotated ? " ↻" : "");
    const canTwoLines = w >= 66.0 && h >= 34.0;
    const canOneLine = w >= 42.0 && h >= 18.0;
    const titleSize = w >= 120.0 && h >= 50.0 ? 12.0 : w >= 80.0 ? 10.5 : 9.0;
    const dimSize = w >= 120.0 && h >= 50.0 ? 10.5 : 9.0;
    const $0 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((w - 10.0) / (titleSize * 0.6)));
    const maxLen = 4 < $0 ? $0 : 4 === $0 ? 4 : 4;
    const s = p.label;
    const shortLabel = s.length <= maxLen ? s : maxLen <= 2 ? s.substr(0, maxLen) : s.substr(0, maxLen - 1 | 0) + "…";
    return "<g class=\"placed-part\" data-part-id=\"" + $m$Cutlist_Format.escapeXml(p.partId) + "\"><title>" + $m$Cutlist_Format.escapeXml(p.label) + " (" + $m$Cutlist_Format.escapeXml(dimStr) + ")</title><rect x=\"" + num(x) + "\" y=\"" + num(y) + "\" width=\"" + num(w) + "\" height=\"" + num(h) + "\" fill=\"" + swatch.fill + "\" stroke=\"" + swatch.stroke + "\" stroke-width=\"1.4\" />" + (opts.showBanding ? renderBandingStripes$u(x, y, w, h, p.rotated ? { top: p.banding.left, right: p.banding.top, bottom: p.banding.right, left: p.banding.bottom } : p.banding) : "") + (opts.showGrain && (sheetHasGrain && (w >= 46.0 && h >= 26.0)) ? "<line x1=\"" + num(x + 6.0) + "\" y1=\"" + num(y + h - 5.0) + "\" x2=\"" + num((() => {
      const $1 = w - 10.0;
      if (22.0 < $1) {
        return x + 22.0;
      }
      if (22.0 === $1) {
        return x + 22.0;
      }
      return x + $1;
    })()) + "\" y2=\"" + num(y + h - 5.0) + "\" stroke=\"" + swatch.stroke + "\" stroke-opacity=\"0.55\" stroke-width=\"1.1\" />" : "") + (() => {
      if (canTwoLines) {
        return "<text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 - 2.5) + "\" text-anchor=\"middle\" font-size=\"" + num(titleSize) + "\" font-weight=\"600\" font-family=\"system-ui, -apple-system, sans-serif\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml(shortLabel) + "</text><text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 + dimSize + 1.5) + "\" text-anchor=\"middle\" font-size=\"" + num(dimSize) + "\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\" fill-opacity=\"0.82\">" + $m$Cutlist_Format.escapeXml(dimStr) + "</text>";
      }
      if (!canTwoLines) {
        if (canOneLine) {
          return "<text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 + 3.0) + "\" text-anchor=\"middle\" font-size=\"8.5\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml((() => {
            const $1 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((w - 6.0) / 5.4));
            const maxLen$1 = 4 < $1 ? $1 : 4 === $1 ? 4 : 4;
            if (w >= 55.0) {
              if (dimStr.length <= maxLen$1) {
                return dimStr;
              }
              if (maxLen$1 <= 2) {
                return dimStr.substr(0, maxLen$1);
              }
              return dimStr.substr(0, maxLen$1 - 1 | 0) + "…";
            }
            const s$1 = p.label;
            if (s$1.length <= maxLen$1) {
              return s$1;
            }
            if (maxLen$1 <= 2) {
              return s$1.substr(0, maxLen$1);
            }
            return s$1.substr(0, maxLen$1 - 1 | 0) + "…";
          })()) + "</text>";
        }
        if (!canOneLine) {
          return "";
        }
        $runtime.fail();
      }
      $runtime.fail();
    })() + "</g>";
  };
  const renderPart = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => ($a5) => ($a6) => renderPart$u($a0, $a1, $a2, $a3, $a4, $a5, $a6);
  const renderSheetSvg$u = (opts, sheet) => {
    const $0 = sheet.length;
    const $1 = 1.0 < $0 ? $m$Data_Ordering.LT : 1.0 === $0 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const lenN = (() => {
      if ($1 === 0 /* LT */) {
        return $0;
      }
      if ($1 === 2 /* EQ */) {
        return 1.0;
      }
      if ($1 === 1 /* GT */) {
        return 1.0;
      }
      $runtime.fail();
    })();
    const scale = 920.0 / lenN;
    const drawW = lenN * scale;
    const $2 = sheet.width;
    const $3 = 1.0 < $2 ? $m$Data_Ordering.LT : 1.0 === $2 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const drawH = (() => {
      if ($3 === 0 /* LT */) {
        return $2 * scale;
      }
      if ($3 === 2 /* EQ */) {
        return 1.0 * scale;
      }
      if ($3 === 1 /* GT */) {
        return 1.0 * scale;
      }
      $runtime.fail();
    })();
    const patternId = "waste-hatch-" + sheet.sheetIndex;
    const grainId = "grain-pat-" + sheet.sheetIndex;
    const $4 = $m$Data_$$Array.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, (c) => c.index === opts.highlightCutIndex, sheet.cuts);
    if ($4 !== $m$Data_Maybe.Nothing) {
      return "<svg class=\"cutlist-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 " + num(drawW + 58.0 + 24.0) + " " + num(drawH + 44.0 + 26.0) + "\" data-sheet-index=\"" + ("" + sheet.sheetIndex) + "\"><defs><pattern id=\"" + patternId + "\" width=\"10\" height=\"10\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"10\" stroke=\"#D6D0C4\" stroke-width=\"1.2\" /></pattern><pattern id=\"" + grainId + "\" width=\"48\" height=\"14\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 7 Q12 5 24 7 T48 7\" fill=\"none\" stroke=\"#C9B99B\" stroke-opacity=\"0.28\" stroke-width=\"0.9\" /></pattern></defs><rect x=\"" + num(58.0) + "\" y=\"" + num(44.0) + "\" width=\"" + num(drawW) + "\" height=\"" + num(drawH) + "\" fill=\"#EFECE4\" stroke=\"#2D2A26\" stroke-width=\"1.8\" rx=\"2\" /><rect x=\"" + num(58.0) + "\" y=\"" + num(44.0) + "\" width=\"" + num(drawW) + "\" height=\"" + num(drawH) + "\" fill=\"url(#" + patternId + ")\" />" + (opts.showGrain && sheet.hasGrain ? "<rect x=\"" + num(58.0) + "\" y=\"" + num(44.0) + "\" width=\"" + num(drawW) + "\" height=\"" + num(drawH) + "\" fill=\"url(#" + grainId + ")\" />" : "") + (sheet.trim > 0 ? "<rect x=\"" + num(58.0 + sheet.trim * scale) + "\" y=\"" + num(44.0 + sheet.trim * scale) + "\" width=\"" + num((sheet.length - Math.imul(2, sheet.trim) | 0) * scale) + "\" height=\"" + num((sheet.width - Math.imul(2, sheet.trim) | 0) * scale) + "\" fill=\"none\" stroke=\"#9A7B4F\" stroke-width=\"1\" stroke-dasharray=\"5 4\" />" : "") + (opts.showOffcuts ? (() => {
        const $arr = sheet.offcuts;
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const off = $arr[$i];
          $res[$i] = (() => {
            const x = 58.0 + off.rect.x * scale;
            const y = 44.0 + off.rect.y * scale;
            const w = off.rect.w * scale;
            const h = off.rect.h * scale;
            const dimText = $m$Cutlist_Format.formatDimBare$u(opts.unit, off.rect.w) + " × " + $m$Cutlist_Format.formatDimBare$u(opts.unit, off.rect.h);
            return (off.reusable ? "<g class=\"offcut-rect offcut-reusable\"><rect x=\"" : "<g class=\"offcut-rect\"><rect x=\"") + num(x) + "\" y=\"" + num(y) + "\" width=\"" + num(w) + "\" height=\"" + num(h) + "\" fill=\"" + (off.reusable ? "#E8F4EC" : "none") + "\" fill-opacity=\"0.78\" stroke=\"" + (off.reusable ? "#4B9669" : "#BEB7AA") + "\" stroke-width=\"1\" stroke-dasharray=\"" + (off.reusable ? "5 3" : "2 3") + "\" />" + (w >= 58.0 && h >= 26.0 ? "<text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 + 3.5) + "\" text-anchor=\"middle\" font-size=\"" + (w >= 90.0 ? "10.5" : "8.5") + "\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + (off.reusable ? "#2B6644" : "#7E786E") + "\">" + $m$Cutlist_Format.escapeXml(dimText) + "</text>" : "") + "</g>";
          })();
        }
        return $res;
      })().join("") : "") + (() => {
        const sheetHasGrain = sheet.hasGrain;
        const $mf = (p) => {
          const d = p.x;
          const x = 58.0 + d * scale;
          const d$1 = p.y;
          const y = 44.0 + d$1 * scale;
          const d$2 = p.w;
          const w = d$2 * scale;
          const d$3 = p.h;
          const h = d$3 * scale;
          const swatch = swatchForPart(p.partId);
          const dimStr = $m$Cutlist_Format.formatDimBare$u(opts.unit, p.w) + " × " + $m$Cutlist_Format.formatDimBare$u(opts.unit, p.h) + (p.rotated ? " ↻" : "");
          const canTwoLines = w >= 66.0 && h >= 34.0;
          const canOneLine = w >= 42.0 && h >= 18.0;
          const titleSize = w >= 120.0 && h >= 50.0 ? 12.0 : w >= 80.0 ? 10.5 : 9.0;
          const dimSize = w >= 120.0 && h >= 50.0 ? 10.5 : 9.0;
          const $5 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((w - 10.0) / (titleSize * 0.6)));
          const maxLen = 4 < $5 ? $5 : 4 === $5 ? 4 : 4;
          const s = p.label;
          const shortLabel = s.length <= maxLen ? s : maxLen <= 2 ? s.substr(0, maxLen) : s.substr(0, maxLen - 1 | 0) + "…";
          return "<g class=\"placed-part\" data-part-id=\"" + $m$Cutlist_Format.escapeXml(p.partId) + "\"><title>" + $m$Cutlist_Format.escapeXml(p.label) + " (" + $m$Cutlist_Format.escapeXml(dimStr) + ")</title><rect x=\"" + num(x) + "\" y=\"" + num(y) + "\" width=\"" + num(w) + "\" height=\"" + num(h) + "\" fill=\"" + swatch.fill + "\" stroke=\"" + swatch.stroke + "\" stroke-width=\"1.4\" />" + (opts.showBanding ? renderBandingStripes$u(x, y, w, h, p.rotated ? { top: p.banding.left, right: p.banding.top, bottom: p.banding.right, left: p.banding.bottom } : p.banding) : "") + (opts.showGrain && (sheetHasGrain && (w >= 46.0 && h >= 26.0)) ? "<line x1=\"" + num(x + 6.0) + "\" y1=\"" + num(y + h - 5.0) + "\" x2=\"" + num((() => {
            const $6 = w - 10.0;
            if (22.0 < $6) {
              return x + 22.0;
            }
            if (22.0 === $6) {
              return x + 22.0;
            }
            return x + $6;
          })()) + "\" y2=\"" + num(y + h - 5.0) + "\" stroke=\"" + swatch.stroke + "\" stroke-opacity=\"0.55\" stroke-width=\"1.1\" />" : "") + (() => {
            if (canTwoLines) {
              return "<text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 - 2.5) + "\" text-anchor=\"middle\" font-size=\"" + num(titleSize) + "\" font-weight=\"600\" font-family=\"system-ui, -apple-system, sans-serif\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml(shortLabel) + "</text><text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 + dimSize + 1.5) + "\" text-anchor=\"middle\" font-size=\"" + num(dimSize) + "\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\" fill-opacity=\"0.82\">" + $m$Cutlist_Format.escapeXml(dimStr) + "</text>";
            }
            if (!canTwoLines) {
              if (canOneLine) {
                return "<text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 + 3.0) + "\" text-anchor=\"middle\" font-size=\"8.5\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml((() => {
                  const $6 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((w - 6.0) / 5.4));
                  const maxLen$1 = 4 < $6 ? $6 : 4 === $6 ? 4 : 4;
                  if (w >= 55.0) {
                    if (dimStr.length <= maxLen$1) {
                      return dimStr;
                    }
                    if (maxLen$1 <= 2) {
                      return dimStr.substr(0, maxLen$1);
                    }
                    return dimStr.substr(0, maxLen$1 - 1 | 0) + "…";
                  }
                  const s$1 = p.label;
                  if (s$1.length <= maxLen$1) {
                    return s$1;
                  }
                  if (maxLen$1 <= 2) {
                    return s$1.substr(0, maxLen$1);
                  }
                  return s$1.substr(0, maxLen$1 - 1 | 0) + "…";
                })()) + "</text>";
              }
              if (!canOneLine) {
                return "";
              }
              $runtime.fail();
            }
            $runtime.fail();
          })() + "</g>";
        };
        const $arr = sheet.parts;
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          $res[$i] = $mf($arr[$i]);
        }
        return $res;
      })().join("") + (opts.showCuts ? (() => {
        const $arr = sheet.cuts;
        const $len = $arr.length;
        const $res = new Array($len);
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const cut = $arr[$i];
          $res[$i] = (() => {
            if (cut.orientation === 0 /* Horizontal */) {
              return "<g class=\"cut-line\" data-cut-index=\"" + cut.index + "\"><line x1=\"" + num(58.0 + cut.start * scale) + "\" y1=\"" + num(44.0 + cut.position * scale) + "\" x2=\"" + num(58.0 + cut.end * scale) + "\" y2=\"" + num(44.0 + cut.position * scale) + "\" stroke=\"" + (cut.isTrim ? "#9A7B4F" : "#B45309") + "\" stroke-width=\"1.1\" stroke-opacity=\"0.55\" stroke-dasharray=\"6 3\" /></g>";
            }
            if (cut.orientation === 1 /* Vertical */) {
              return "<g class=\"cut-line\" data-cut-index=\"" + cut.index + "\"><line x1=\"" + num(58.0 + cut.position * scale) + "\" y1=\"" + num(44.0 + cut.start * scale) + "\" x2=\"" + num(58.0 + cut.position * scale) + "\" y2=\"" + num(44.0 + cut.end * scale) + "\" stroke=\"" + (cut.isTrim ? "#9A7B4F" : "#B45309") + "\" stroke-width=\"1.1\" stroke-opacity=\"0.55\" stroke-dasharray=\"6 3\" /></g>";
            }
            $runtime.fail();
          })();
        }
        return $res;
      })().join("") : "") + "<g class=\"cut-highlight-layer\">" + (() => {
        const cut = sheet.cuts[$4._1];
        const lineCoords = (() => {
          if (cut.orientation === 0 /* Horizontal */) {
            return { x1: 58.0 + cut.start * scale, y1: 44.0 + cut.position * scale, x2: 58.0 + cut.end * scale, y2: 44.0 + cut.position * scale };
          }
          if (cut.orientation === 1 /* Vertical */) {
            return { x1: 58.0 + cut.position * scale, y1: 44.0 + cut.start * scale, x2: 58.0 + cut.position * scale, y2: 44.0 + cut.end * scale };
          }
          $runtime.fail();
        })();
        const midX = (lineCoords.x1 + lineCoords.x2) / 2.0;
        const midY = (lineCoords.y1 + lineCoords.y2) / 2.0;
        return "<g class=\"cut-line cut-highlighted\" data-cut-index=\"" + cut.index + "\"><rect x=\"" + num(58.0 + cut.region.x * scale) + "\" y=\"" + num(44.0 + cut.region.y * scale) + "\" width=\"" + num(cut.region.w * scale) + "\" height=\"" + num(cut.region.h * scale) + "\" fill=\"#DC2626\" fill-opacity=\"0.08\" stroke=\"#DC2626\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\" /><line x1=\"" + num(lineCoords.x1) + "\" y1=\"" + num(lineCoords.y1) + "\" x2=\"" + num(lineCoords.x2) + "\" y2=\"" + num(lineCoords.y2) + "\" stroke=\"#DC2626\" stroke-width=\"3.2\" stroke-opacity=\"1\" stroke-dasharray=\"6 3\" /><circle cx=\"" + num(midX) + "\" cy=\"" + num(midY) + "\" r=\"11\" fill=\"#DC2626\" /><text x=\"" + num(midX) + "\" y=\"" + num(midY + 3.5) + "\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" fill=\"#FFFFFF\">" + $m$Cutlist_Format.escapeXml(cut.isTrim ? opts.trimPrefix + ("" + cut.seqNum) : "" + cut.seqNum) + "</text></g>";
      })() + "</g>" + renderDimensionCallouts$u(opts.unit, sheet, 58.0, 44.0, drawW, drawH) + "</svg>";
    }
    return "<svg class=\"cutlist-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 " + num(drawW + 58.0 + 24.0) + " " + num(drawH + 44.0 + 26.0) + "\" data-sheet-index=\"" + ("" + sheet.sheetIndex) + "\"><defs><pattern id=\"" + patternId + "\" width=\"10\" height=\"10\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"10\" stroke=\"#D6D0C4\" stroke-width=\"1.2\" /></pattern><pattern id=\"" + grainId + "\" width=\"48\" height=\"14\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 7 Q12 5 24 7 T48 7\" fill=\"none\" stroke=\"#C9B99B\" stroke-opacity=\"0.28\" stroke-width=\"0.9\" /></pattern></defs><rect x=\"" + num(58.0) + "\" y=\"" + num(44.0) + "\" width=\"" + num(drawW) + "\" height=\"" + num(drawH) + "\" fill=\"#EFECE4\" stroke=\"#2D2A26\" stroke-width=\"1.8\" rx=\"2\" /><rect x=\"" + num(58.0) + "\" y=\"" + num(44.0) + "\" width=\"" + num(drawW) + "\" height=\"" + num(drawH) + "\" fill=\"url(#" + patternId + ")\" />" + (opts.showGrain && sheet.hasGrain ? "<rect x=\"" + num(58.0) + "\" y=\"" + num(44.0) + "\" width=\"" + num(drawW) + "\" height=\"" + num(drawH) + "\" fill=\"url(#" + grainId + ")\" />" : "") + (sheet.trim > 0 ? "<rect x=\"" + num(58.0 + sheet.trim * scale) + "\" y=\"" + num(44.0 + sheet.trim * scale) + "\" width=\"" + num((sheet.length - Math.imul(2, sheet.trim) | 0) * scale) + "\" height=\"" + num((sheet.width - Math.imul(2, sheet.trim) | 0) * scale) + "\" fill=\"none\" stroke=\"#9A7B4F\" stroke-width=\"1\" stroke-dasharray=\"5 4\" />" : "") + (opts.showOffcuts ? (() => {
      const $arr = sheet.offcuts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const off = $arr[$i];
        $res[$i] = (() => {
          const x = 58.0 + off.rect.x * scale;
          const y = 44.0 + off.rect.y * scale;
          const w = off.rect.w * scale;
          const h = off.rect.h * scale;
          const dimText = $m$Cutlist_Format.formatDimBare$u(opts.unit, off.rect.w) + " × " + $m$Cutlist_Format.formatDimBare$u(opts.unit, off.rect.h);
          return (off.reusable ? "<g class=\"offcut-rect offcut-reusable\"><rect x=\"" : "<g class=\"offcut-rect\"><rect x=\"") + num(x) + "\" y=\"" + num(y) + "\" width=\"" + num(w) + "\" height=\"" + num(h) + "\" fill=\"" + (off.reusable ? "#E8F4EC" : "none") + "\" fill-opacity=\"0.78\" stroke=\"" + (off.reusable ? "#4B9669" : "#BEB7AA") + "\" stroke-width=\"1\" stroke-dasharray=\"" + (off.reusable ? "5 3" : "2 3") + "\" />" + (w >= 58.0 && h >= 26.0 ? "<text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 + 3.5) + "\" text-anchor=\"middle\" font-size=\"" + (w >= 90.0 ? "10.5" : "8.5") + "\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + (off.reusable ? "#2B6644" : "#7E786E") + "\">" + $m$Cutlist_Format.escapeXml(dimText) + "</text>" : "") + "</g>";
        })();
      }
      return $res;
    })().join("") : "") + (() => {
      const sheetHasGrain = sheet.hasGrain;
      const $mf = (p) => {
        const d = p.x;
        const x = 58.0 + d * scale;
        const d$1 = p.y;
        const y = 44.0 + d$1 * scale;
        const d$2 = p.w;
        const w = d$2 * scale;
        const d$3 = p.h;
        const h = d$3 * scale;
        const swatch = swatchForPart(p.partId);
        const dimStr = $m$Cutlist_Format.formatDimBare$u(opts.unit, p.w) + " × " + $m$Cutlist_Format.formatDimBare$u(opts.unit, p.h) + (p.rotated ? " ↻" : "");
        const canTwoLines = w >= 66.0 && h >= 34.0;
        const canOneLine = w >= 42.0 && h >= 18.0;
        const titleSize = w >= 120.0 && h >= 50.0 ? 12.0 : w >= 80.0 ? 10.5 : 9.0;
        const dimSize = w >= 120.0 && h >= 50.0 ? 10.5 : 9.0;
        const $5 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((w - 10.0) / (titleSize * 0.6)));
        const maxLen = 4 < $5 ? $5 : 4 === $5 ? 4 : 4;
        const s = p.label;
        const shortLabel = s.length <= maxLen ? s : maxLen <= 2 ? s.substr(0, maxLen) : s.substr(0, maxLen - 1 | 0) + "…";
        return "<g class=\"placed-part\" data-part-id=\"" + $m$Cutlist_Format.escapeXml(p.partId) + "\"><title>" + $m$Cutlist_Format.escapeXml(p.label) + " (" + $m$Cutlist_Format.escapeXml(dimStr) + ")</title><rect x=\"" + num(x) + "\" y=\"" + num(y) + "\" width=\"" + num(w) + "\" height=\"" + num(h) + "\" fill=\"" + swatch.fill + "\" stroke=\"" + swatch.stroke + "\" stroke-width=\"1.4\" />" + (opts.showBanding ? renderBandingStripes$u(x, y, w, h, p.rotated ? { top: p.banding.left, right: p.banding.top, bottom: p.banding.right, left: p.banding.bottom } : p.banding) : "") + (opts.showGrain && (sheetHasGrain && (w >= 46.0 && h >= 26.0)) ? "<line x1=\"" + num(x + 6.0) + "\" y1=\"" + num(y + h - 5.0) + "\" x2=\"" + num((() => {
          const $6 = w - 10.0;
          if (22.0 < $6) {
            return x + 22.0;
          }
          if (22.0 === $6) {
            return x + 22.0;
          }
          return x + $6;
        })()) + "\" y2=\"" + num(y + h - 5.0) + "\" stroke=\"" + swatch.stroke + "\" stroke-opacity=\"0.55\" stroke-width=\"1.1\" />" : "") + (() => {
          if (canTwoLines) {
            return "<text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 - 2.5) + "\" text-anchor=\"middle\" font-size=\"" + num(titleSize) + "\" font-weight=\"600\" font-family=\"system-ui, -apple-system, sans-serif\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml(shortLabel) + "</text><text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 + dimSize + 1.5) + "\" text-anchor=\"middle\" font-size=\"" + num(dimSize) + "\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\" fill-opacity=\"0.82\">" + $m$Cutlist_Format.escapeXml(dimStr) + "</text>";
          }
          if (!canTwoLines) {
            if (canOneLine) {
              return "<text x=\"" + num(x + w / 2.0) + "\" y=\"" + num(y + h / 2.0 + 3.0) + "\" text-anchor=\"middle\" font-size=\"8.5\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml((() => {
                const $6 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((w - 6.0) / 5.4));
                const maxLen$1 = 4 < $6 ? $6 : 4 === $6 ? 4 : 4;
                if (w >= 55.0) {
                  if (dimStr.length <= maxLen$1) {
                    return dimStr;
                  }
                  if (maxLen$1 <= 2) {
                    return dimStr.substr(0, maxLen$1);
                  }
                  return dimStr.substr(0, maxLen$1 - 1 | 0) + "…";
                }
                const s$1 = p.label;
                if (s$1.length <= maxLen$1) {
                  return s$1;
                }
                if (maxLen$1 <= 2) {
                  return s$1.substr(0, maxLen$1);
                }
                return s$1.substr(0, maxLen$1 - 1 | 0) + "…";
              })()) + "</text>";
            }
            if (!canOneLine) {
              return "";
            }
            $runtime.fail();
          }
          $runtime.fail();
        })() + "</g>";
      };
      const $arr = sheet.parts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $mf($arr[$i]);
      }
      return $res;
    })().join("") + (opts.showCuts ? (() => {
      const $arr = sheet.cuts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const cut = $arr[$i];
        $res[$i] = (() => {
          if (cut.orientation === 0 /* Horizontal */) {
            return "<g class=\"cut-line\" data-cut-index=\"" + cut.index + "\"><line x1=\"" + num(58.0 + cut.start * scale) + "\" y1=\"" + num(44.0 + cut.position * scale) + "\" x2=\"" + num(58.0 + cut.end * scale) + "\" y2=\"" + num(44.0 + cut.position * scale) + "\" stroke=\"" + (cut.isTrim ? "#9A7B4F" : "#B45309") + "\" stroke-width=\"1.1\" stroke-opacity=\"0.55\" stroke-dasharray=\"6 3\" /></g>";
          }
          if (cut.orientation === 1 /* Vertical */) {
            return "<g class=\"cut-line\" data-cut-index=\"" + cut.index + "\"><line x1=\"" + num(58.0 + cut.position * scale) + "\" y1=\"" + num(44.0 + cut.start * scale) + "\" x2=\"" + num(58.0 + cut.position * scale) + "\" y2=\"" + num(44.0 + cut.end * scale) + "\" stroke=\"" + (cut.isTrim ? "#9A7B4F" : "#B45309") + "\" stroke-width=\"1.1\" stroke-opacity=\"0.55\" stroke-dasharray=\"6 3\" /></g>";
          }
          $runtime.fail();
        })();
      }
      return $res;
    })().join("") : "") + "<g class=\"cut-highlight-layer\"></g>" + renderDimensionCallouts$u(opts.unit, sheet, 58.0, 44.0, drawW, drawH) + "</svg>";
  };
  const renderSheetSvg = ($a0) => ($a1) => renderSheetSvg$u($a0, $a1);
  const renderCutHighlightOverlay$u = (opts, sheet, cut) => {
    const $0 = sheet.length;
    const $1 = 1.0 < $0 ? $m$Data_Ordering.LT : 1.0 === $0 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const scale = (() => {
      if ($1 === 0 /* LT */) {
        return 920.0 / $0;
      }
      if ($1 === 2 /* EQ */) {
        return 920.0;
      }
      if ($1 === 1 /* GT */) {
        return 920.0;
      }
      $runtime.fail();
    })();
    const lineCoords = (() => {
      if (cut.orientation === 0 /* Horizontal */) {
        return { x1: 58.0 + cut.start * scale, y1: 44.0 + cut.position * scale, x2: 58.0 + cut.end * scale, y2: 44.0 + cut.position * scale };
      }
      if (cut.orientation === 1 /* Vertical */) {
        return { x1: 58.0 + cut.position * scale, y1: 44.0 + cut.start * scale, x2: 58.0 + cut.position * scale, y2: 44.0 + cut.end * scale };
      }
      $runtime.fail();
    })();
    const midX = (lineCoords.x1 + lineCoords.x2) / 2.0;
    const midY = (lineCoords.y1 + lineCoords.y2) / 2.0;
    return "<g class=\"cut-line cut-highlighted\" data-cut-index=\"" + cut.index + "\"><rect x=\"" + num(58.0 + cut.region.x * scale) + "\" y=\"" + num(44.0 + cut.region.y * scale) + "\" width=\"" + num(cut.region.w * scale) + "\" height=\"" + num(cut.region.h * scale) + "\" fill=\"#DC2626\" fill-opacity=\"0.08\" stroke=\"#DC2626\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\" /><line x1=\"" + num(lineCoords.x1) + "\" y1=\"" + num(lineCoords.y1) + "\" x2=\"" + num(lineCoords.x2) + "\" y2=\"" + num(lineCoords.y2) + "\" stroke=\"#DC2626\" stroke-width=\"3.2\" stroke-opacity=\"1\" stroke-dasharray=\"6 3\" /><circle cx=\"" + num(midX) + "\" cy=\"" + num(midY) + "\" r=\"11\" fill=\"#DC2626\" /><text x=\"" + num(midX) + "\" y=\"" + num(midY + 3.5) + "\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" fill=\"#FFFFFF\">" + $m$Cutlist_Format.escapeXml(cut.isTrim ? opts.trimPrefix + ("" + cut.seqNum) : "" + cut.seqNum) + "</text></g>";
  };
  const renderCutHighlightOverlay = ($a0) => ($a1) => ($a2) => renderCutHighlightOverlay$u($a0, $a1, $a2);
  return { defaultRenderOptions: defaultRenderOptions, palette: palette, swatchForPart: swatchForPart, num: num, renderCutHighlighted: renderCutHighlighted, renderDimensionCallouts: renderDimensionCallouts, renderBandingStripes: renderBandingStripes, truncateText: truncateText, renderPart: renderPart, renderSheetSvg: renderSheetSvg, renderCutHighlightOverlay: renderCutHighlightOverlay, renderCutHighlighted$u: renderCutHighlighted$u, renderDimensionCallouts$u: renderDimensionCallouts$u, renderBandingStripes$u: renderBandingStripes$u, truncateText$u: truncateText$u, renderPart$u: renderPart$u, renderSheetSvg$u: renderSheetSvg$u, renderCutHighlightOverlay$u: renderCutHighlightOverlay$u };
})();

const $m$Cutlist_Render1D = (() => {
  const palette = [{ fill: "#DCE8F5", stroke: "#3A6EA5", text: "#153252" }, { fill: "#F6E2C8", stroke: "#B56E27", text: "#54300B" }, { fill: "#D9EFE2", stroke: "#2E7D54", text: "#13422A" }, { fill: "#F3DCEF", stroke: "#9A4A8A", text: "#4C1D43" }, { fill: "#FBF0C4", stroke: "#AD861A", text: "#523D06" }, { fill: "#D9F0F0", stroke: "#267B82", text: "#103D40" }, { fill: "#FADBD6", stroke: "#B84A39", text: "#571E15" }, { fill: "#E5E0F7", stroke: "#6252A8", text: "#2B2252" }];
  const swatchFor = (partId) => {
    const $arr = partId.split("");
    const $len = $arr.length;
    let $acc = 7;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const acc$1 = $acc;
      const ch = $arr[$i];
      $acc = (Math.imul(acc$1, 31) + ch.charCodeAt(0) | 0) % 997;
    }
    const hash = $acc;
    const $0 = (hash < 0 ? -hash | 0 : hash) % palette.length;
    if ($0 >= 0 && $0 < palette.length) {
      return palette[$0];
    }
    return { fill: "#DCE8F5", stroke: "#3A6EA5", text: "#153252" };
  };
  const num = (n) => {
    const tenths = $m$Data_Int.unsafeClamp($m$Data_$$Number.round(n * 10.0));
    const whole = Math.floor(tenths / 10) | 0;
    const frac = (tenths < 0 ? -tenths | 0 : tenths) % 10;
    if (frac === 0) {
      return "" + whole;
    }
    return "" + whole + "." + ("" + frac);
  };
  const truncateText$u = (maxLen, s) => {
    if (s.length <= maxLen) {
      return s;
    }
    if (maxLen <= 2) {
      return s.substr(0, maxLen);
    }
    return s.substr(0, maxLen - 1 | 0) + "…";
  };
  const truncateText = ($a0) => ($a1) => truncateText$u($a0, $a1);
  const renderBar1DSvg$u = (unit, trimPrefix, bar) => {
    const $0 = bar.length;
    const $1 = 1.0 < $0 ? $m$Data_Ordering.LT : 1.0 === $0 ? $m$Data_Ordering.EQ : $m$Data_Ordering.GT;
    const scale = (() => {
      if ($1 === 0 /* LT */) {
        return 872.0 / $0;
      }
      if ($1 === 2 /* EQ */) {
        return 872.0;
      }
      if ($1 === 1 /* GT */) {
        return 872.0;
      }
      $runtime.fail();
    })();
    const patId = "waste1d-" + bar.barIndex;
    return "<svg class=\"bar1d-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 " + num(920.0) + " " + num(112.0) + "\"><defs><pattern id=\"" + patId + "\" width=\"8\" height=\"8\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"8\" stroke=\"#D6D0C4\" stroke-width=\"1.2\" /></pattern></defs><rect x=\"" + num(24.0) + "\" y=\"" + num(30.0) + "\" width=\"" + num(872.0) + "\" height=\"" + num(54.0) + "\" fill=\"#EFECE4\" stroke=\"#2D2A26\" stroke-width=\"1.6\" rx=\"3\" /><rect x=\"" + num(24.0) + "\" y=\"" + num(30.0) + "\" width=\"" + num(872.0) + "\" height=\"" + num(54.0) + "\" fill=\"url(#" + patId + ")\" />" + (() => {
      if (bar.trim > 0) {
        const $2 = bar.trim * scale;
        if (2.0 < $2) {
          return "<rect x=\"" + num(24.0) + "\" y=\"" + num(30.0) + "\" width=\"" + num($2) + "\" height=\"" + num(54.0) + "\" fill=\"#9A7B4F\" fill-opacity=\"0.22\" /><rect x=\"" + num(896.0 - $2) + "\" y=\"" + num(30.0) + "\" width=\"" + num($2) + "\" height=\"" + num(54.0) + "\" fill=\"#9A7B4F\" fill-opacity=\"0.22\" />";
        }
        if (2.0 === $2) {
          return "<rect x=\"" + num(24.0) + "\" y=\"" + num(30.0) + "\" width=\"" + num(2.0) + "\" height=\"" + num(54.0) + "\" fill=\"#9A7B4F\" fill-opacity=\"0.22\" /><rect x=\"" + num(896.0 - 2.0) + "\" y=\"" + num(30.0) + "\" width=\"" + num(2.0) + "\" height=\"" + num(54.0) + "\" fill=\"#9A7B4F\" fill-opacity=\"0.22\" />";
        }
        return "<rect x=\"" + num(24.0) + "\" y=\"" + num(30.0) + "\" width=\"" + num(2.0) + "\" height=\"" + num(54.0) + "\" fill=\"#9A7B4F\" fill-opacity=\"0.22\" /><rect x=\"" + num(896.0 - 2.0) + "\" y=\"" + num(30.0) + "\" width=\"" + num(2.0) + "\" height=\"" + num(54.0) + "\" fill=\"#9A7B4F\" fill-opacity=\"0.22\" />";
      }
      return "";
    })() + (() => {
      if (bar.leftover > 0) {
        const ox = 24.0 + ((bar.length - bar.trim | 0) - bar.leftover | 0) * scale;
        const ow = bar.leftover * scale;
        const dimTxt = $m$Cutlist_Format.formatDimBare$u(unit, bar.leftover);
        return "<rect x=\"" + num(ox) + "\" y=\"" + num(30.0) + "\" width=\"" + num(ow) + "\" height=\"" + num(54.0) + "\" fill=\"" + (bar.reusable ? "#E8F4EC" : "none") + "\" fill-opacity=\"0.85\" stroke=\"" + (bar.reusable ? "#4B9669" : "#BEB7AA") + "\" stroke-width=\"1.1\" stroke-dasharray=\"5 3\" />" + (ow >= 48.0 ? "<text x=\"" + num(ox + ow / 2.0) + "\" y=\"" + num(61.0) + "\" text-anchor=\"middle\" font-size=\"10\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + (bar.reusable ? "#2B6644" : "#7E786E") + "\">" + $m$Cutlist_Format.escapeXml(dimTxt) + "</text>" : "");
      }
      return "";
    })() + (() => {
      const $arr = bar.parts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const p = $arr[$i];
        $res[$i] = (() => {
          const x = 24.0 + p.start * scale;
          const $2 = p.length * scale;
          if (1.0 < $2) {
            const swatch = swatchFor(p.partId);
            const dimStr = $m$Cutlist_Format.formatDimBare$u(unit, p.length);
            const $3 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor(($2 - 8.0) / 6.4));
            const maxLen = 4 < $3 ? $3 : 4 === $3 ? 4 : 4;
            const s = p.label;
            const shortLbl = s.length <= maxLen ? s : maxLen <= 2 ? s.substr(0, maxLen) : s.substr(0, maxLen - 1 | 0) + "…";
            return "<g><title>" + $m$Cutlist_Format.escapeXml(p.label) + " (" + $m$Cutlist_Format.escapeXml(dimStr) + ")</title><rect x=\"" + num(x) + "\" y=\"" + num(30.0) + "\" width=\"" + num($2) + "\" height=\"" + num(54.0) + "\" fill=\"" + swatch.fill + "\" stroke=\"" + swatch.stroke + "\" stroke-width=\"1.4\" />" + ($2 >= 60.0 ? "<text x=\"" + num(x + $2 / 2.0) + "\" y=\"" + num(54.0) + "\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml(shortLbl) + "</text><text x=\"" + num(x + $2 / 2.0) + "\" y=\"" + num(68.0) + "\" text-anchor=\"middle\" font-size=\"10\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\" fill-opacity=\"0.85\">" + $m$Cutlist_Format.escapeXml(dimStr) + "</text>" : $2 >= 28.0 ? "<text x=\"" + num(x + $2 / 2.0) + "\" y=\"" + num(60.5) + "\" text-anchor=\"middle\" font-size=\"8.5\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml(dimStr) + "</text>" : "") + "</g>";
          }
          if (1.0 === $2) {
            const swatch = swatchFor(p.partId);
            const dimStr = $m$Cutlist_Format.formatDimBare$u(unit, p.length);
            const $3 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((1.0 - 8.0) / 6.4));
            const maxLen = 4 < $3 ? $3 : 4 === $3 ? 4 : 4;
            const s = p.label;
            const shortLbl = s.length <= maxLen ? s : maxLen <= 2 ? s.substr(0, maxLen) : s.substr(0, maxLen - 1 | 0) + "…";
            return "<g><title>" + $m$Cutlist_Format.escapeXml(p.label) + " (" + $m$Cutlist_Format.escapeXml(dimStr) + ")</title><rect x=\"" + num(x) + "\" y=\"" + num(30.0) + "\" width=\"" + num(1.0) + "\" height=\"" + num(54.0) + "\" fill=\"" + swatch.fill + "\" stroke=\"" + swatch.stroke + "\" stroke-width=\"1.4\" />" + (1.0 >= 60.0 ? "<text x=\"" + num(x + 1.0 / 2.0) + "\" y=\"" + num(54.0) + "\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml(shortLbl) + "</text><text x=\"" + num(x + 1.0 / 2.0) + "\" y=\"" + num(68.0) + "\" text-anchor=\"middle\" font-size=\"10\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\" fill-opacity=\"0.85\">" + $m$Cutlist_Format.escapeXml(dimStr) + "</text>" : 1.0 >= 28.0 ? "<text x=\"" + num(x + 1.0 / 2.0) + "\" y=\"" + num(60.5) + "\" text-anchor=\"middle\" font-size=\"8.5\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml(dimStr) + "</text>" : "") + "</g>";
          }
          const swatch = swatchFor(p.partId);
          const dimStr = $m$Cutlist_Format.formatDimBare$u(unit, p.length);
          const $3 = $m$Data_Int.unsafeClamp($m$Data_$$Number.floor((1.0 - 8.0) / 6.4));
          const maxLen = 4 < $3 ? $3 : 4 === $3 ? 4 : 4;
          const s = p.label;
          const shortLbl = s.length <= maxLen ? s : maxLen <= 2 ? s.substr(0, maxLen) : s.substr(0, maxLen - 1 | 0) + "…";
          return "<g><title>" + $m$Cutlist_Format.escapeXml(p.label) + " (" + $m$Cutlist_Format.escapeXml(dimStr) + ")</title><rect x=\"" + num(x) + "\" y=\"" + num(30.0) + "\" width=\"" + num(1.0) + "\" height=\"" + num(54.0) + "\" fill=\"" + swatch.fill + "\" stroke=\"" + swatch.stroke + "\" stroke-width=\"1.4\" />" + (1.0 >= 60.0 ? "<text x=\"" + num(x + 1.0 / 2.0) + "\" y=\"" + num(54.0) + "\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml(shortLbl) + "</text><text x=\"" + num(x + 1.0 / 2.0) + "\" y=\"" + num(68.0) + "\" text-anchor=\"middle\" font-size=\"10\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\" fill-opacity=\"0.85\">" + $m$Cutlist_Format.escapeXml(dimStr) + "</text>" : 1.0 >= 28.0 ? "<text x=\"" + num(x + 1.0 / 2.0) + "\" y=\"" + num(60.5) + "\" text-anchor=\"middle\" font-size=\"8.5\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + swatch.text + "\">" + $m$Cutlist_Format.escapeXml(dimStr) + "</text>" : "") + "</g>";
        })();
      }
      return $res;
    })().join("") + (() => {
      const $arr = bar.cuts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const c = $arr[$i];
        $res[$i] = (() => {
          const cx = 24.0 + c.position * scale;
          const col = c.isTrim ? "#9A7B4F" : "#B45309";
          return "<g><line x1=\"" + num(cx) + "\" y1=\"" + num(27.0) + "\" x2=\"" + num(cx) + "\" y2=\"" + num(90.0) + "\" stroke=\"" + col + "\" stroke-width=\"1.4\" stroke-dasharray=\"4 2\" /><text x=\"" + num(cx) + "\" y=\"" + num(102.0) + "\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" + col + "\">" + $m$Cutlist_Format.escapeXml(c.isTrim ? trimPrefix + ("" + c.seqNum) : "#" + c.seqNum) + "</text></g>";
        })();
      }
      return $res;
    })().join("") + "<g stroke=\"#57534E\" fill=\"#292524\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" font-size=\"11\"><line x1=\"" + num(24.0) + "\" y1=\"" + num(14.0) + "\" x2=\"" + num(896.0) + "\" y2=\"" + num(14.0) + "\" stroke-width=\"1\" /><line x1=\"" + num(24.0) + "\" y1=\"" + num(10.0) + "\" x2=\"" + num(24.0) + "\" y2=\"" + num(18.0) + "\" stroke-width=\"1\" /><line x1=\"" + num(896.0) + "\" y1=\"" + num(10.0) + "\" x2=\"" + num(896.0) + "\" y2=\"" + num(18.0) + "\" stroke-width=\"1\" /><rect x=\"" + num(420.0) + "\" y=\"" + num(6.0) + "\" width=\"80\" height=\"15\" fill=\"#FAF8F4\" stroke=\"none\" /><text x=\"" + num(460.0) + "\" y=\"" + num(17.5) + "\" text-anchor=\"middle\" stroke=\"none\">" + $m$Cutlist_Format.escapeXml($m$Cutlist_Format.formatDimBare$u(unit, bar.length)) + "</text></g></svg>";
  };
  const renderBar1DSvg = ($a0) => ($a1) => ($a2) => renderBar1DSvg$u($a0, $a1, $a2);
  return { palette: palette, swatchFor: swatchFor, num: num, truncateText: truncateText, renderBar1DSvg: renderBar1DSvg, truncateText$u: truncateText$u, renderBar1DSvg$u: renderBar1DSvg$u };
})();

const $m$Cutlist_Solver = (() => {
  const SortAreaDesc = 0 /* SortAreaDesc */;
  const SortMaxSideDesc = 1 /* SortMaxSideDesc */;
  const SortLengthDesc = 2 /* SortLengthDesc */;
  const SortWidthDesc = 3 /* SortWidthDesc */;
  const SortPerimeterDesc = 4 /* SortPerimeterDesc */;
  const SortMinSideDesc = 5 /* SortMinSideDesc */;
  const BestAreaFit = 0 /* BestAreaFit */;
  const BestShortSideFit = 1 /* BestShortSideFit */;
  const BestLongSideFit = 2 /* BestLongSideFit */;
  const TopLeftFit = 3 /* TopLeftFit */;
  const SplitShorterLeftover = 0 /* SplitShorterLeftover */;
  const SplitLongerLeftover = 1 /* SplitLongerLeftover */;
  const SplitHorizontalFirst = 2 /* SplitHorizontalFirst */;
  const SplitVerticalFirst = 3 /* SplitVerticalFirst */;
  const fastPortfolio = /*#__PURE__*/ $m$Control_Bind.arrayBind([SortAreaDesc, SortMaxSideDesc, SortLengthDesc, SortWidthDesc])((sortOrder) => $m$Control_Bind.arrayBind([BestShortSideFit, BestAreaFit])((fitHeuristic) => $m$Control_Bind.arrayBind([SplitShorterLeftover, SplitHorizontalFirst, SplitVerticalFirst])((splitRule) => [{ name: (() => {
    if (sortOrder === 0 /* SortAreaDesc */) {
      return "Area/";
    }
    if (sortOrder === 1 /* SortMaxSideDesc */) {
      return "MaxSide/";
    }
    if (sortOrder === 2 /* SortLengthDesc */) {
      return "Len/";
    }
    if (sortOrder === 3 /* SortWidthDesc */) {
      return "Wid/";
    }
    if (sortOrder === 4 /* SortPerimeterDesc */) {
      return "Perim/";
    }
    if (sortOrder === 5 /* SortMinSideDesc */) {
      return "MinSide/";
    }
    $runtime.fail();
  })() + (() => {
    if (fitHeuristic === 0 /* BestAreaFit */) {
      return "BAF";
    }
    if (fitHeuristic === 1 /* BestShortSideFit */) {
      return "BSSF";
    }
    if (fitHeuristic === 2 /* BestLongSideFit */) {
      return "BLSF";
    }
    if (fitHeuristic === 3 /* TopLeftFit */) {
      return "TL";
    }
    $runtime.fail();
  })() + "/" + (() => {
    if (splitRule === 0 /* SplitShorterLeftover */) {
      return "SAS";
    }
    if (splitRule === 1 /* SplitLongerLeftover */) {
      return "LAS";
    }
    if (splitRule === 2 /* SplitHorizontalFirst */) {
      return "Horiz";
    }
    if (splitRule === 3 /* SplitVerticalFirst */) {
      return "Vert";
    }
    $runtime.fail();
  })(), sortOrder, fitHeuristic, splitRule }])));
  const fullPortfolio = /*#__PURE__*/ $m$Control_Bind.arrayBind([SortAreaDesc, SortMaxSideDesc, SortLengthDesc, SortWidthDesc, SortPerimeterDesc, SortMinSideDesc])((sortOrder) => $m$Control_Bind.arrayBind([BestShortSideFit, BestAreaFit, BestLongSideFit, TopLeftFit])((fitHeuristic) => $m$Control_Bind.arrayBind([SplitShorterLeftover, SplitLongerLeftover, SplitHorizontalFirst, SplitVerticalFirst])((splitRule) => [{ name: (() => {
    if (sortOrder === 0 /* SortAreaDesc */) {
      return "Area/";
    }
    if (sortOrder === 1 /* SortMaxSideDesc */) {
      return "MaxSide/";
    }
    if (sortOrder === 2 /* SortLengthDesc */) {
      return "Len/";
    }
    if (sortOrder === 3 /* SortWidthDesc */) {
      return "Wid/";
    }
    if (sortOrder === 4 /* SortPerimeterDesc */) {
      return "Perim/";
    }
    if (sortOrder === 5 /* SortMinSideDesc */) {
      return "MinSide/";
    }
    $runtime.fail();
  })() + (() => {
    if (fitHeuristic === 0 /* BestAreaFit */) {
      return "BAF";
    }
    if (fitHeuristic === 1 /* BestShortSideFit */) {
      return "BSSF";
    }
    if (fitHeuristic === 2 /* BestLongSideFit */) {
      return "BLSF";
    }
    if (fitHeuristic === 3 /* TopLeftFit */) {
      return "TL";
    }
    $runtime.fail();
  })() + "/" + (() => {
    if (splitRule === 0 /* SplitShorterLeftover */) {
      return "SAS";
    }
    if (splitRule === 1 /* SplitLongerLeftover */) {
      return "LAS";
    }
    if (splitRule === 2 /* SplitHorizontalFirst */) {
      return "Horiz";
    }
    if (splitRule === 3 /* SplitVerticalFirst */) {
      return "Vert";
    }
    $runtime.fail();
  })(), sortOrder, fitHeuristic, splitRule }])));
  const pickBetter$u = (settings, best, cand) => {
    if ((() => {
      const $0 = $m$Data_Ord.ordInt.compare(cand.metrics.totalPartsUnplaced)(best.metrics.totalPartsUnplaced);
      const $1 = $m$Data_Ord.ordNumber.compare(cand.metrics.totalCost)(best.metrics.totalCost);
      const $2 = $m$Data_Ord.ordNumber.compare((() => {
        const $arr = cand.sheets;
        const $len = $arr.length;
        let $acc = 0.0;
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const acc$1 = $acc;
          const s = $arr[$i];
          if (s.isOffcut) {
            $acc = acc$1;
          } else {
            $acc = acc$1 + s.grossArea;
          }
        }
        return $acc;
      })())((() => {
        const $arr = best.sheets;
        const $len = $arr.length;
        let $acc = 0.0;
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const acc$1 = $acc;
          const s = $arr[$i];
          if (s.isOffcut) {
            $acc = acc$1;
          } else {
            $acc = acc$1 + s.grossArea;
          }
        }
        return $acc;
      })());
      const $3 = $m$Data_Ord.ordInt.compare(cand.metrics.sheetsUsed)(best.metrics.sheetsUsed);
      if (settings.prioritizeCutSimplicity) {
        const $4 = $m$Data_Ord.ordInt.compare(cand.metrics.totalCutCount)(best.metrics.totalCutCount);
        const $5 = $m$Data_Ord.ordNumber.compare(best.metrics.totalReusableOffcutAreaMm2)(cand.metrics.totalReusableOffcutAreaMm2);
        if ($4 === 0 /* LT */) {
          if ($3 === 0 /* LT */) {
            if ($2 === 0 /* LT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 1 /* GT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 2 /* EQ */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($3 === 1 /* GT */) {
            if ($2 === 0 /* LT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 1 /* GT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 2 /* EQ */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($3 === 2 /* EQ */) {
            if ($2 === 0 /* LT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 1 /* GT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 2 /* EQ */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        if ($4 === 1 /* GT */) {
          if ($3 === 0 /* LT */) {
            if ($2 === 0 /* LT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 1 /* GT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 2 /* EQ */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($3 === 1 /* GT */) {
            if ($2 === 0 /* LT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 1 /* GT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 2 /* EQ */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($3 === 2 /* EQ */) {
            if ($2 === 0 /* LT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 1 /* GT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 2 /* EQ */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        if ($4 === 2 /* EQ */) {
          const $6 = $m$Data_Ord.ordNumber.compare(cand.metrics.totalCutLengthMm)(best.metrics.totalCutLengthMm);
          const $7 = (() => {
            if ($5 === 0 /* LT */) {
              return $m$Data_Ordering.LT;
            }
            if ($5 === 1 /* GT */) {
              return $m$Data_Ordering.GT;
            }
            if ($5 === 2 /* EQ */) {
              return $6;
            }
            $runtime.fail();
          })();
          if ($3 === 0 /* LT */) {
            if ($2 === 0 /* LT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 1 /* GT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 2 /* EQ */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($3 === 1 /* GT */) {
            if ($2 === 0 /* LT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 1 /* GT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 2 /* EQ */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($3 === 2 /* EQ */) {
            if ($2 === 0 /* LT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 1 /* GT */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            if ($2 === 2 /* EQ */) {
              if ($1 === 0 /* LT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return true;
                }
                $runtime.fail();
              }
              if ($1 === 1 /* GT */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return false;
                }
                $runtime.fail();
              }
              if ($1 === 2 /* EQ */) {
                if ($0 === 0 /* LT */) {
                  return true;
                }
                if ($0 === 1 /* GT */) {
                  return false;
                }
                if ($0 === 2 /* EQ */) {
                  return $7 === 0 /* LT */;
                }
                $runtime.fail();
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        $runtime.fail();
      }
      const $4 = $m$Data_Ord.ordNumber.compare(best.metrics.totalReusableOffcutAreaMm2)(cand.metrics.totalReusableOffcutAreaMm2);
      const $5 = $m$Data_Ord.ordInt.compare(cand.metrics.totalCutCount)(best.metrics.totalCutCount);
      if ($4 === 0 /* LT */) {
        if ($3 === 0 /* LT */) {
          if ($2 === 0 /* LT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 1 /* GT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 2 /* EQ */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        if ($3 === 1 /* GT */) {
          if ($2 === 0 /* LT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 1 /* GT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 2 /* EQ */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        if ($3 === 2 /* EQ */) {
          if ($2 === 0 /* LT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 1 /* GT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 2 /* EQ */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        $runtime.fail();
      }
      if ($4 === 1 /* GT */) {
        if ($3 === 0 /* LT */) {
          if ($2 === 0 /* LT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 1 /* GT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 2 /* EQ */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        if ($3 === 1 /* GT */) {
          if ($2 === 0 /* LT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 1 /* GT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 2 /* EQ */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        if ($3 === 2 /* EQ */) {
          if ($2 === 0 /* LT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 1 /* GT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 2 /* EQ */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        $runtime.fail();
      }
      if ($4 === 2 /* EQ */) {
        const $6 = $m$Data_Ord.ordNumber.compare(cand.metrics.totalCutLengthMm)(best.metrics.totalCutLengthMm);
        const $7 = (() => {
          if ($5 === 0 /* LT */) {
            return $m$Data_Ordering.LT;
          }
          if ($5 === 1 /* GT */) {
            return $m$Data_Ordering.GT;
          }
          if ($5 === 2 /* EQ */) {
            return $6;
          }
          $runtime.fail();
        })();
        if ($3 === 0 /* LT */) {
          if ($2 === 0 /* LT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 1 /* GT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 2 /* EQ */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        if ($3 === 1 /* GT */) {
          if ($2 === 0 /* LT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 1 /* GT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 2 /* EQ */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        if ($3 === 2 /* EQ */) {
          if ($2 === 0 /* LT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 1 /* GT */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          if ($2 === 2 /* EQ */) {
            if ($1 === 0 /* LT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return true;
              }
              $runtime.fail();
            }
            if ($1 === 1 /* GT */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return false;
              }
              $runtime.fail();
            }
            if ($1 === 2 /* EQ */) {
              if ($0 === 0 /* LT */) {
                return true;
              }
              if ($0 === 1 /* GT */) {
                return false;
              }
              if ($0 === 2 /* EQ */) {
                return $7 === 0 /* LT */;
              }
              $runtime.fail();
            }
            $runtime.fail();
          }
          $runtime.fail();
        }
        $runtime.fail();
      }
      $runtime.fail();
    })()) {
      return cand;
    }
    return best;
  };
  const pickBetter = ($a0) => ($a1) => ($a2) => pickBetter$u($a0, $a1, $a2);
  const sanitizeSettings = (s) => ({ kerf: (() => {
    const $0$r = s.kerf;
    if (0 < $0$r) {
      return s.kerf;
    } else if (0 === $0$r) {
      return 0;
    } else {
      return 0;
    }
  })(), trim: (() => {
    const $0$r = s.trim;
    if (0 < $0$r) {
      return s.trim;
    } else if (0 === $0$r) {
      return 0;
    } else {
      return 0;
    }
  })(), trimOffcuts: s.trimOffcuts, minOffcutDim: (() => {
    const $0$r = s.minOffcutDim;
    if (1 < $0$r) {
      return s.minOffcutDim;
    } else if (1 === $0$r) {
      return 1;
    } else {
      return 1;
    }
  })(), prioritizeCutSimplicity: s.prioritizeCutSimplicity });
  const computeMetrics$u = (rawParts, sheets, unplaced) => {
    const sheetsUsed = sheets.length;
    const offcutsUsed = (() => {
      const $arr = sheets;
      const $len = $arr.length;
      const $res = [];
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const $fe = $arr[$i];
        const $w0 = $fe;
        if ($w0.isOffcut) {
          $res.push($fe);
        }
      }
      return $res;
    })().length;
    const $arr$i0 = sheets;
    const $len$i0 = $arr$i0.length;
    let $acc$i0 = 0.0;
    for (let $i = 0; $i < $len$i0; $i = $i + 1) {
      const acc$1 = $acc$i0;
      const s = $arr$i0[$i];
      $acc$i0 = acc$1 + s.grossArea;
    }
    const totalGrossAreaMm2 = $acc$i0 / 100.0;
    const $arr$i1 = sheets;
    const $len$i1 = $arr$i1.length;
    let $acc$i1 = 0.0;
    for (let $i = 0; $i < $len$i1; $i = $i + 1) {
      const acc$1 = $acc$i1;
      const s = $arr$i1[$i];
      $acc$i1 = acc$1 + s.usedArea;
    }
    const totalUsedAreaMm2 = $acc$i1 / 100.0;
    return { sheetsUsed, freshSheetsUsed: sheetsUsed - offcutsUsed | 0, offcutsUsed, totalPartsRequested: (() => {
      const $arr = rawParts;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const p = $arr[$i];
        const $0 = $m$Data_Ord.ordInt.compare(0)(p.qty);
        if ($0 === 0 /* LT */) {
          $acc = acc$1 + p.qty | 0;
        } else if ($0 === 2 /* EQ */) {
          $acc = acc$1 + 0 | 0;
        } else if ($0 === 1 /* GT */) {
          $acc = acc$1 + 0 | 0;
        } else {
          $runtime.fail();
        }
      }
      return $acc;
    })(), totalPartsPlaced: (() => {
      const $arr = sheets;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const s = $arr[$i];
        $acc = acc$1 + s.parts.length | 0;
      }
      return $acc;
    })(), totalPartsUnplaced: (() => {
      const $arr = unplaced;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const u = $arr[$i];
        $acc = acc$1 + u.qty | 0;
      }
      return $acc;
    })(), totalGrossAreaMm2, totalUsedAreaMm2, totalWasteAreaMm2: (() => {
      const $0 = totalGrossAreaMm2 - totalUsedAreaMm2;
      if (0.0 < $0) {
        return $0;
      } else if (0.0 === $0) {
        return 0.0;
      } else {
        return 0.0;
      }
    })(), totalReusableOffcutAreaMm2: (() => {
      const $arr = sheets;
      const $len = $arr.length;
      let $acc = 0.0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const s = $arr[$i];
        $acc = acc$1 + (() => {
          const $arr1 = s.offcuts;
          const $len1 = $arr1.length;
          let $acc2 = 0.0;
          for (let $i1 = 0; $i1 < $len1; $i1 = $i1 + 1) {
            const a = $acc2;
            const o = $arr1[$i1];
            if (o.reusable) {
              $acc2 = a + o.rect.w * o.rect.h;
            } else {
              $acc2 = a;
            }
          }
          return $acc2;
        })();
      }
      return $acc;
    })() / 100.0, overallEfficiencyPct: totalGrossAreaMm2 > 0.0 ? totalUsedAreaMm2 / totalGrossAreaMm2 * 100.0 : 0.0, totalCutCount: (() => {
      const $arr = sheets;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const s = $arr[$i];
        $acc = acc$1 + s.cuts.length | 0;
      }
      return $acc;
    })(), totalCutLengthMm: (() => {
      const $arr = sheets;
      const $len = $arr.length;
      let $acc = 0.0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const s = $arr[$i];
        $acc = acc$1 + s.cutLength;
      }
      return $acc;
    })() / 10.0, totalEdgeBandingMm: (() => {
      const $arr = sheets;
      const $len = $arr.length;
      let $acc = 0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const s = $arr[$i];
        $acc = acc$1 + (() => {
          const $arr1 = s.parts;
          const $len1 = $arr1.length;
          let $acc2 = 0;
          for (let $i1 = 0; $i1 < $len1; $i1 = $i1 + 1) {
            $acc2 = $m$Data_Semiring.intAdd($acc2)($m$Cutlist_Types.bandingLengthForPart($arr1[$i1]));
          }
          return $acc2;
        })() | 0;
      }
      return $acc;
    })() / 10.0, totalCost: (() => {
      const $arr = sheets;
      const $len = $arr.length;
      let $acc = 0.0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const s = $arr[$i];
        $acc = acc$1 + s.cost;
      }
      return $acc;
    })() };
  };
  const computeMetrics = ($a0) => ($a1) => ($a2) => computeMetrics$u($a0, $a1, $a2);
  const comparePart$u = (order, a, b) => {
    const primary = (() => {
      if (order === 0 /* SortAreaDesc */) {
        return $m$Data_Ord.ordNumber.compare(b.length * b.width)(a.length * a.width);
      }
      if (order === 1 /* SortMaxSideDesc */) {
        return $m$Data_Ord.ordInt.compare((() => {
          const $0$l = b.length;
          const $0$r = b.width;
          if ($0$l < $0$r) {
            return b.width;
          } else if ($0$l === $0$r) {
            return b.length;
          } else {
            return b.length;
          }
        })())((() => {
          const $0$l = a.length;
          const $0$r = a.width;
          if ($0$l < $0$r) {
            return a.width;
          } else if ($0$l === $0$r) {
            return a.length;
          } else {
            return a.length;
          }
        })());
      }
      if (order === 2 /* SortLengthDesc */) {
        return $m$Data_Ord.ordInt.compare(b.length)(a.length);
      }
      if (order === 3 /* SortWidthDesc */) {
        return $m$Data_Ord.ordInt.compare(b.width)(a.width);
      }
      if (order === 4 /* SortPerimeterDesc */) {
        return $m$Data_Ord.ordInt.compare(b.length + b.width | 0)(a.length + a.width | 0);
      }
      if (order === 5 /* SortMinSideDesc */) {
        return $m$Data_Ord.ordInt.compare((() => {
          const $0$l = b.length;
          const $0$r = b.width;
          if ($0$l < $0$r) {
            return b.length;
          } else if ($0$l === $0$r) {
            return b.length;
          } else {
            return b.width;
          }
        })())((() => {
          const $0$l = a.length;
          const $0$r = a.width;
          if ($0$l < $0$r) {
            return a.length;
          } else if ($0$l === $0$r) {
            return a.length;
          } else {
            return a.width;
          }
        })());
      }
      $runtime.fail();
    })();
    if (primary === 2 /* EQ */) {
      const $0 = $m$Data_Ord.ordInt.compare((() => {
        const $0$l = b.length;
        const $0$r = b.width;
        if ($0$l < $0$r) {
          return b.width;
        } else if ($0$l === $0$r) {
          return b.length;
        } else {
          return b.length;
        }
      })())((() => {
        const $0$l = a.length;
        const $0$r = a.width;
        if ($0$l < $0$r) {
          return a.width;
        } else if ($0$l === $0$r) {
          return a.length;
        } else {
          return a.length;
        }
      })());
      if ($0 === 2 /* EQ */) {
        return $m$Data_Ord.ordString.compare(a.partId)(b.partId);
      }
      return $0;
    }
    return primary;
  };
  const comparePart = ($a0) => ($a1) => ($a2) => comparePart$u($a0, $a1, $a2);
  const expandAndSortParts$u = (order, specs) => {
    const $xs = $m$Control_Bind.arrayBind(specs)((p) => {
      if (p.qty <= 0 || (p.length <= 0 || p.width <= 0)) {
        return [];
      }
      const $rs = 1;
      const $re = p.qty;
      const $rstep = $rs > $re ? -1 : 1;
      const $len = ($rstep * ($re - $rs) | 0) + 1 | 0;
      let $rv = $rs;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const idx = $rv;
        $res[$i] = { partId: p.id, instanceIndex: idx, label: p.label, length: p.length, width: p.width, grain: p.grain, banding: p.banding };
        $rv = $rv + $rstep | 0;
      }
      return $res;
    });
    if ($xs.length < 2) {
      return $xs;
    }
    const $cmp = comparePart(order);
    const $cmpFn = ($sa, $sb) => {
      const $sc = $cmp($sa)($sb);
      return $sc === 0 ? -1 : $sc === 2 ? 0 : 1;
    };
    if ($xs.includes(undefined)) {
      return $xs.map(($sv) => [$sv]).sort(($sa1, $sb1) => $cmpFn($sa1[0], $sb1[0])).map(($sv1) => $sv1[0]);
    }
    return $xs.slice().sort($cmpFn);
  };
  const expandAndSortParts = ($a0) => ($a1) => expandAndSortParts$u($a0, $a1);
  const buildTrimCuts$u = (len, wid, trim) => {
    if (trim <= 0) {
      return [];
    }
    return [{ index: 0, seqNum: 1, orientation: $m$Cutlist_Types.Horizontal, position: trim, start: 0, end: len, span: len, region: { x: 0, y: 0, w: len, h: wid }, measureFromEdge: trim, isTrim: true }, { index: 0, seqNum: 2, orientation: $m$Cutlist_Types.Horizontal, position: wid - trim | 0, start: 0, end: len, span: len, region: { x: 0, y: trim, w: len, h: wid - trim | 0 }, measureFromEdge: wid - Math.imul(2, trim) | 0, isTrim: true }, { index: 0, seqNum: 3, orientation: $m$Cutlist_Types.Vertical, position: trim, start: trim, end: wid - trim | 0, span: wid - Math.imul(2, trim) | 0, region: { x: 0, y: trim, w: len, h: wid - Math.imul(2, trim) | 0 }, measureFromEdge: trim, isTrim: true }, { index: 0, seqNum: 4, orientation: $m$Cutlist_Types.Vertical, position: len - trim | 0, start: trim, end: wid - trim | 0, span: wid - Math.imul(2, trim) | 0, region: { x: trim, y: trim, w: len - trim | 0, h: wid - Math.imul(2, trim) | 0 }, measureFromEdge: len - Math.imul(2, trim) | 0, isTrim: true }];
  };
  const buildTrimCuts = ($a0) => ($a1) => ($a2) => buildTrimCuts$u($a0, $a1, $a2);
  const extractGuillotineCuts = ($case_arg_0) => {
    if ($case_arg_0.tag === 0 /* EmptyLeaf */) {
      return [];
    }
    if ($case_arg_0.tag === 1 /* PlacedLeaf */) {
      return [];
    }
    if ($case_arg_0.tag === 2 /* SplitNode */) {
      return [(() => {
        if ($case_arg_0._1.orientation === 0 /* Horizontal */) {
          return { index: 0, seqNum: 0, orientation: $m$Cutlist_Types.Horizontal, position: $case_arg_0._1.cutPos, start: $case_arg_0._1.bounds.x, end: $case_arg_0._1.bounds.x + $case_arg_0._1.bounds.w | 0, span: $case_arg_0._1.bounds.w, region: $case_arg_0._1.bounds, measureFromEdge: $case_arg_0._1.cutPos - $case_arg_0._1.bounds.y | 0, isTrim: false };
        }
        if ($case_arg_0._1.orientation === 1 /* Vertical */) {
          return { index: 0, seqNum: 0, orientation: $m$Cutlist_Types.Vertical, position: $case_arg_0._1.cutPos, start: $case_arg_0._1.bounds.y, end: $case_arg_0._1.bounds.y + $case_arg_0._1.bounds.h | 0, span: $case_arg_0._1.bounds.h, region: $case_arg_0._1.bounds, measureFromEdge: $case_arg_0._1.cutPos - $case_arg_0._1.bounds.x | 0, isTrim: false };
        }
        $runtime.fail();
      })()].concat(extractGuillotineCuts($case_arg_0._1.first)).concat(extractGuillotineCuts($case_arg_0._1.second));
    }
    $runtime.fail();
  };
  const extractOffcuts$u = (minDim, $case_arg_0) => {
    if ($case_arg_0.tag === 0 /* EmptyLeaf */) {
      if ($case_arg_0._2.w > 0 && $case_arg_0._2.h > 0) {
        return [{ rect: $case_arg_0._2, reusable: $case_arg_0._2.w >= minDim && $case_arg_0._2.h >= minDim }];
      }
      return [];
    }
    if ($case_arg_0.tag === 1 /* PlacedLeaf */) {
      return [];
    }
    if ($case_arg_0.tag === 2 /* SplitNode */) {
      return extractOffcuts$u(minDim, $case_arg_0._1.first).concat(extractOffcuts$u(minDim, $case_arg_0._1.second));
    }
    $runtime.fail();
  };
  const extractOffcuts = ($a0) => ($a1) => extractOffcuts$u($a0, $a1);
  const finalizeSheet$u = (settings, idx, sheet) => {
    const $arr$i0 = buildTrimCuts$u(sheet.stock.length, sheet.stock.width, sheet.trim).concat((() => {
      const $arr = extractGuillotineCuts(sheet.tree);
      const $len = $arr.length;
      const $res1 = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const i$1 = $i;
        const c = $arr[$i];
        $res1[$i] = { end: c.end, index: c.index, isTrim: c.isTrim, measureFromEdge: c.measureFromEdge, orientation: c.orientation, position: c.position, region: c.region, seqNum: i$1 + 1 | 0, span: c.span, start: c.start };
      }
      return $res1;
    })());
    const $len$i0 = $arr$i0.length;
    const $res = new Array($len$i0);
    for (let $i = 0; $i < $len$i0; $i = $i + 1) {
      const i$1 = $i;
      const c = $arr$i0[$i];
      $res[$i] = { end: c.end, index: i$1 + 1 | 0, isTrim: c.isTrim, measureFromEdge: c.measureFromEdge, orientation: c.orientation, position: c.position, region: c.region, seqNum: c.seqNum, span: c.span, start: c.start };
    }
    const allCuts = $res;
    const grossArea = sheet.stock.length * sheet.stock.width;
    const $arr$i1 = sheet.parts;
    const $len$i1 = $arr$i1.length;
    let $acc$i0 = 0.0;
    for (let $i = 0; $i < $len$i1; $i = $i + 1) {
      const acc$1 = $acc$i0;
      const p = $arr$i1[$i];
      $acc$i0 = acc$1 + p.w * p.h;
    }
    const usedArea = $acc$i0;
    return { sheetIndex: idx + 1 | 0, stockId: sheet.stock.id, stockLabel: sheet.stock.label, length: sheet.stock.length, width: sheet.stock.width, trim: sheet.trim, cost: sheet.stock.cost, hasGrain: sheet.stock.hasGrain, isOffcut: sheet.stock.isOffcut, parts: sheet.parts, offcuts: extractOffcuts$u(settings.minOffcutDim, sheet.tree), cuts: allCuts, tree: sheet.tree, usedArea, usableArea: (() => {
      const $0 = sheet.stock.length - Math.imul(2, sheet.trim) | 0;
      if (0 < $0) {
        return $0;
      } else if (0 === $0) {
        return 0;
      } else {
        return 0;
      }
    })() * (() => {
      const $0 = sheet.stock.width - Math.imul(2, sheet.trim) | 0;
      if (0 < $0) {
        return $0;
      } else if (0 === $0) {
        return 0;
      } else {
        return 0;
      }
    })(), grossArea, efficiencyPct: grossArea > 0.0 ? usedArea / grossArea * 100.0 : 0.0, cutLength: (() => {
      const $arr = allCuts;
      const $len = $arr.length;
      let $acc = 0.0;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const acc$1 = $acc;
        const c = $arr[$i];
        $acc = acc$1 + c.span;
      }
      return $acc;
    })() };
  };
  const finalizeSheet = ($a0) => ($a1) => ($a2) => finalizeSheet$u($a0, $a1, $a2);
  const groupUnplaced = (items) => {
    const $arr = items;
    const $len = $arr.length;
    let $acc = [];
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const acc$1 = $acc;
      const item = $arr[$i];
      const $0 = $m$Data_$$Array.findIndexImpl($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, (u) => u.partId === item.part.partId && u.reason === item.reason, acc$1);
      if ($0 !== $m$Data_Maybe.Nothing) {
        const $1 = $0._1 >= 0 && $0._1 < acc$1.length ? $m$Data_$$Array._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, $0._1, (() => {
          const $1 = acc$1[$0._1];
          return { label: $1.label, length: $1.length, partId: $1.partId, qty: $1.qty + 1 | 0, reason: $1.reason, width: $1.width };
        })(), acc$1) : $m$Data_Maybe.Nothing;
        if ($1 === $m$Data_Maybe.Nothing) {
          $acc = acc$1;
        } else {
          $acc = $1._1;
        }
      } else {
        const result = acc$1.slice();
        result.push({ partId: item.part.partId, label: item.part.label, length: item.part.length, width: item.part.width, qty: 1, reason: item.reason });
        $acc = result;
      }
    }
    return $acc;
  };
  const buildGuillotineSubtree$u = (splitRule, kerf, startId, r, placed) => {
    const remW = r.w - placed.w | 0;
    const remH = r.h - placed.h | 0;
    if (remW === 0 && remH === 0) {
      return { subtree: { tag: 1 /* PlacedLeaf */, _1: placed }, newFreeNodes: [], nextNodeId: startId };
    }
    if (remW === 0) {
      const $0 = remH - kerf | 0;
      const $1 = $m$Data_Ord.ordInt.compare(0)($0);
      const availH = (() => {
        if ($1 === 0 /* LT */) {
          return $0;
        }
        if ($1 === 2 /* EQ */) {
          return 0;
        }
        if ($1 === 1 /* GT */) {
          return 0;
        }
        $runtime.fail();
      })();
      const bottomRect = { x: r.x, y: (r.y + placed.h | 0) + kerf | 0, w: r.w, h: availH };
      return { subtree: { tag: 2 /* SplitNode */, _1: { bounds: r, orientation: $m$Cutlist_Types.Horizontal, cutPos: r.y + placed.h | 0, first: { tag: 1 /* PlacedLeaf */, _1: placed }, second: { tag: 0 /* EmptyLeaf */, _1: startId, _2: bottomRect } } }, newFreeNodes: availH > 0 ? [{ nodeId: startId, rect: bottomRect }] : [], nextNodeId: startId + 1 | 0 };
    }
    if (remH === 0) {
      const $0 = remW - kerf | 0;
      const $1 = $m$Data_Ord.ordInt.compare(0)($0);
      const availW = (() => {
        if ($1 === 0 /* LT */) {
          return $0;
        }
        if ($1 === 2 /* EQ */) {
          return 0;
        }
        if ($1 === 1 /* GT */) {
          return 0;
        }
        $runtime.fail();
      })();
      const rightRect = { x: (r.x + placed.w | 0) + kerf | 0, y: r.y, w: availW, h: r.h };
      return { subtree: { tag: 2 /* SplitNode */, _1: { bounds: r, orientation: $m$Cutlist_Types.Vertical, cutPos: r.x + placed.w | 0, first: { tag: 1 /* PlacedLeaf */, _1: placed }, second: { tag: 0 /* EmptyLeaf */, _1: startId, _2: rightRect } } }, newFreeNodes: availW > 0 ? [{ nodeId: startId, rect: rightRect }] : [], nextNodeId: startId + 1 | 0 };
    }
    const horizFirst = (() => {
      if (splitRule === 2 /* SplitHorizontalFirst */) {
        return true;
      }
      if (splitRule === 3 /* SplitVerticalFirst */) {
        return false;
      }
      if (splitRule === 0 /* SplitShorterLeftover */) {
        return remW <= remH;
      }
      if (splitRule === 1 /* SplitLongerLeftover */) {
        return remW > remH;
      }
      $runtime.fail();
    })();
    if (horizFirst) {
      const $0 = remW - kerf | 0;
      const $1 = $m$Data_Ord.ordInt.compare(0)($0);
      const availW = (() => {
        if ($1 === 0 /* LT */) {
          return $0;
        }
        if ($1 === 2 /* EQ */) {
          return 0;
        }
        if ($1 === 1 /* GT */) {
          return 0;
        }
        $runtime.fail();
      })();
      const $2 = remH - kerf | 0;
      const $3 = $m$Data_Ord.ordInt.compare(0)($2);
      const availH = (() => {
        if ($3 === 0 /* LT */) {
          return $2;
        }
        if ($3 === 2 /* EQ */) {
          return 0;
        }
        if ($3 === 1 /* GT */) {
          return 0;
        }
        $runtime.fail();
      })();
      const rightRect = { x: (r.x + placed.w | 0) + kerf | 0, y: r.y, w: availW, h: placed.h };
      const bottomRect = { x: r.x, y: (r.y + placed.h | 0) + kerf | 0, w: r.w, h: availH };
      const bottomId = startId + 1 | 0;
      return { subtree: { tag: 2 /* SplitNode */, _1: { bounds: r, orientation: $m$Cutlist_Types.Horizontal, cutPos: r.y + placed.h | 0, first: { tag: 2 /* SplitNode */, _1: { bounds: { x: r.x, y: r.y, w: r.w, h: placed.h }, orientation: $m$Cutlist_Types.Vertical, cutPos: r.x + placed.w | 0, first: { tag: 1 /* PlacedLeaf */, _1: placed }, second: { tag: 0 /* EmptyLeaf */, _1: startId, _2: rightRect } } }, second: { tag: 0 /* EmptyLeaf */, _1: bottomId, _2: bottomRect } } }, newFreeNodes: (availW > 0 ? [{ nodeId: startId, rect: rightRect }] : []).concat(availH > 0 ? [{ nodeId: bottomId, rect: bottomRect }] : []), nextNodeId: startId + 2 | 0 };
    }
    if (!horizFirst) {
      const $0 = remW - kerf | 0;
      const $1 = $m$Data_Ord.ordInt.compare(0)($0);
      const availW = (() => {
        if ($1 === 0 /* LT */) {
          return $0;
        }
        if ($1 === 2 /* EQ */) {
          return 0;
        }
        if ($1 === 1 /* GT */) {
          return 0;
        }
        $runtime.fail();
      })();
      const $2 = remH - kerf | 0;
      const $3 = $m$Data_Ord.ordInt.compare(0)($2);
      const availH = (() => {
        if ($3 === 0 /* LT */) {
          return $2;
        }
        if ($3 === 2 /* EQ */) {
          return 0;
        }
        if ($3 === 1 /* GT */) {
          return 0;
        }
        $runtime.fail();
      })();
      const bottomRect = { x: r.x, y: (r.y + placed.h | 0) + kerf | 0, w: placed.w, h: availH };
      const rightRect = { x: (r.x + placed.w | 0) + kerf | 0, y: r.y, w: availW, h: r.h };
      const rightId = startId + 1 | 0;
      return { subtree: { tag: 2 /* SplitNode */, _1: { bounds: r, orientation: $m$Cutlist_Types.Vertical, cutPos: r.x + placed.w | 0, first: { tag: 2 /* SplitNode */, _1: { bounds: { x: r.x, y: r.y, w: placed.w, h: r.h }, orientation: $m$Cutlist_Types.Horizontal, cutPos: r.y + placed.h | 0, first: { tag: 1 /* PlacedLeaf */, _1: placed }, second: { tag: 0 /* EmptyLeaf */, _1: startId, _2: bottomRect } } }, second: { tag: 0 /* EmptyLeaf */, _1: rightId, _2: rightRect } } }, newFreeNodes: (availH > 0 ? [{ nodeId: startId, rect: bottomRect }] : []).concat(availW > 0 ? [{ nodeId: rightId, rect: rightRect }] : []), nextNodeId: startId + 2 | 0 };
    }
    $runtime.fail();
  };
  const buildGuillotineSubtree = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => buildGuillotineSubtree$u($a0, $a1, $a2, $a3, $a4);
  const replaceEmptyLeaf$u = (targetId, replacement, node) => {
    if (node.tag === 0 /* EmptyLeaf */) {
      if (node._1 === targetId) {
        return replacement;
      }
      return node;
    }
    if (node.tag === 1 /* PlacedLeaf */) {
      return node;
    }
    if (node.tag === 2 /* SplitNode */) {
      return { tag: 2 /* SplitNode */, _1: { ...node._1, first: replaceEmptyLeaf$u(targetId, replacement, node._1.first), second: replaceEmptyLeaf$u(targetId, replacement, node._1.second) } };
    }
    $runtime.fail();
  };
  const replaceEmptyLeaf = ($a0) => ($a1) => ($a2) => replaceEmptyLeaf$u($a0, $a1, $a2);
  const applyChoice$u = (splitRule, settings, choice, part, sheets) => {
    const $0 = choice.sheetIdx >= 0 && choice.sheetIdx < sheets.length ? $m$Data_$$Array._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, choice.sheetIdx, (() => {
      const $0 = sheets[choice.sheetIdx];
      const placed = { partId: part.partId, instanceIndex: part.instanceIndex, label: part.label, x: choice.rect.x, y: choice.rect.y, w: choice.pw, h: choice.ph, origLength: part.length, origWidth: part.width, rotated: choice.rotated, banding: part.banding };
      const res = buildGuillotineSubtree$u(splitRule, settings.kerf, $0.nextNodeId, choice.rect, placed);
      return { freeNodes: (() => {
        const $arr = $0.freeNodes;
        const $len = $arr.length;
        const $res1 = [];
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const $fe = $arr[$i];
          const fn = $fe;
          if (!(fn.nodeId === choice.freeNodeId)) {
            $res1.push($fe);
          }
        }
        return $res1;
      })().concat(res.newFreeNodes), nextNodeId: res.nextNodeId, parts: (() => {
        const $1 = $0.parts;
        const result = $1.slice();
        result.push(placed);
        return result;
      })(), stock: $0.stock, tree: replaceEmptyLeaf$u(choice.freeNodeId, res.subtree, $0.tree), trim: $0.trim };
    })(), sheets) : $m$Data_Maybe.Nothing;
    if ($0 === $m$Data_Maybe.Nothing) {
      return sheets;
    }
    return $0._1;
  };
  const applyChoice = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => applyChoice$u($a0, $a1, $a2, $a3, $a4);
  const diagnoseUnplaced$u = (settings, trackers, part) => {
    if (trackers.length === 0) {
      return "No stock sheets configured";
    }
    const fitsIfUnconstrained = (() => {
      const $arr = trackers;
      const $len = $arr.length;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const tr = $arr[$i];
        if ((() => {
          const t = tr.stock.isOffcut && !settings.trimOffcuts ? 0 : settings.trim;
          const uw = tr.stock.length - Math.imul(2, t) | 0;
          const uh = tr.stock.width - Math.imul(2, t) | 0;
          return part.length <= uw && part.width <= uh || part.width <= uw && part.length <= uh;
        })()) {
          return true;
        }
      }
      return false;
    })();
    if (!(() => {
      const $arr = trackers;
      const $len = $arr.length;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const tr = $arr[$i];
        if (tr.remaining === $m$Data_Maybe.Nothing ? true : tr.remaining._1 > 0) {
          return true;
        }
      }
      return false;
    })()) {
      return "Stock sheet quantity exhausted";
    }
    if (fitsIfUnconstrained && !(part.grain === 0 /* GrainFree */)) {
      return "Exceeds sheet length along locked grain direction";
    }
    return "Larger than usable area of all available stock sheets";
  };
  const diagnoseUnplaced = ($a0) => ($a1) => ($a2) => diagnoseUnplaced$u($a0, $a1, $a2);
  const scoreFit$u = (heuristic, splitRule, rect, pw, ph) => {
    const remW = rect.w - pw | 0;
    const remH = rect.h - ph | 0;
    const leftoverArea = rect.w * rect.h - pw * ph;
    return (() => {
      if (heuristic === 0 /* BestAreaFit */) {
        return leftoverArea;
      }
      if (heuristic === 1 /* BestShortSideFit */) {
        return (() => {
          if (remW < remH) {
            return remW;
          } else if (remW === remH) {
            return remW;
          } else {
            return remH;
          }
        })() * 1000000.0 + (() => {
          if (remW < remH) {
            return remH;
          } else if (remW === remH) {
            return remW;
          } else {
            return remW;
          }
        })();
      }
      if (heuristic === 2 /* BestLongSideFit */) {
        return (() => {
          if (remW < remH) {
            return remH;
          } else if (remW === remH) {
            return remW;
          } else {
            return remW;
          }
        })() * 1000000.0 + (() => {
          if (remW < remH) {
            return remW;
          } else if (remW === remH) {
            return remW;
          } else {
            return remH;
          }
        })();
      }
      if (heuristic === 3 /* TopLeftFit */) {
        return rect.y * 1000000.0 + rect.x;
      }
      $runtime.fail();
    })() + (() => {
      if (splitRule === 2 /* SplitHorizontalFirst */) {
        if (remH === 0) {
          return -500.0;
        }
        return 0.0;
      }
      if (splitRule === 3 /* SplitVerticalFirst */ && remW === 0) {
        return -500.0;
      }
      return 0.0;
    })();
  };
  const scoreFit = ($a0) => ($a1) => ($a2) => ($a3) => ($a4) => scoreFit$u($a0, $a1, $a2, $a3, $a4);
  const findBestOpenPlacement$u = (cfg, sheets, part) => {
    const $arr = sheets;
    const $len = $arr.length;
    let $acc = $m$Data_Maybe.Nothing;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const bestSoFar = $acc;
      const _arg72 = { _1: $i, _2: $arr[$i] };
      const $0 = _arg72._1;
      const normal = { pw: part.length, ph: part.width, rotated: false };
      const rot = { pw: part.width, ph: part.length, rotated: true };
      const $1 = (() => {
        if (!_arg72._2.stock.hasGrain || part.grain === 0 /* GrainFree */) {
          if (!(part.length === part.width)) {
            return [normal, rot];
          }
          return [normal];
        }
        if (part.grain === 1 /* GrainLength */) {
          return [normal];
        }
        if (part.grain === 2 /* GrainWidth */) {
          return [rot];
        }
        if (part.grain === 0 /* GrainFree */) {
          if (!(part.length === part.width)) {
            return [normal, rot];
          }
          return [normal];
        }
        $runtime.fail();
      })();
      const $fl = (bestSoFar$1) => (fn) => {
        const $arr1 = $1;
        const $len1 = $arr1.length;
        let $acc1 = bestSoFar$1;
        for (let $i1 = 0; $i1 < $len1; $i1 = $i1 + 1) {
          const bestSoFar$2 = $acc1;
          const ori = $arr1[$i1];
          if (ori.pw <= fn.rect.w && ori.ph <= fn.rect.h) {
            const cand = { sheetIdx: $0, freeNodeId: fn.nodeId, rect: fn.rect, pw: ori.pw, ph: ori.ph, rotated: ori.rotated, score: scoreFit$u(cfg.fitHeuristic, cfg.splitRule, fn.rect, ori.pw, ori.ph) + ((ori.pw === fn.rect.w ? -1000.0 : 0.0) + (ori.ph === fn.rect.h ? -1000.0 : 0.0)) + $0 * 0.001 };
            if (bestSoFar$2 === $m$Data_Maybe.Nothing) {
              $acc1 = { _1: cand };
            } else if (cand.score < bestSoFar$2._1.score) {
              $acc1 = { _1: cand };
            } else {
              $acc1 = { _1: bestSoFar$2._1 };
            }
          } else {
            $acc1 = bestSoFar$2;
          }
        }
        return $acc1;
      };
      const $arr1 = _arg72._2.freeNodes;
      const $len1 = $arr1.length;
      let $acc1 = bestSoFar;
      for (let $i1 = 0; $i1 < $len1; $i1 = $i1 + 1) {
        $acc1 = $fl($acc1)($arr1[$i1]);
      }
      $acc = $acc1;
    }
    return $acc;
  };
  const findBestOpenPlacement = ($a0) => ($a1) => ($a2) => findBestOpenPlacement$u($a0, $a1, $a2);
  const canFitTracker$u = (settings, part, _arg0) => {
    const t = _arg0._2.stock.isOffcut && !settings.trimOffcuts ? 0 : settings.trim;
    const uw = _arg0._2.stock.length - Math.imul(2, t) | 0;
    const uh = _arg0._2.stock.width - Math.imul(2, t) | 0;
    const normal = { pw: part.length, ph: part.width, rotated: false };
    const rot = { pw: part.width, ph: part.length, rotated: true };
    return (_arg0._2.remaining === $m$Data_Maybe.Nothing ? true : _arg0._2.remaining._1 > 0) && (uw > 0 && (uh > 0 && (() => {
      const $arr = (() => {
        if (!_arg0._2.stock.hasGrain || part.grain === 0 /* GrainFree */) {
          if (!(part.length === part.width)) {
            return [normal, rot];
          }
          return [normal];
        }
        if (part.grain === 1 /* GrainLength */) {
          return [normal];
        }
        if (part.grain === 2 /* GrainWidth */) {
          return [rot];
        }
        if (part.grain === 0 /* GrainFree */) {
          if (!(part.length === part.width)) {
            return [normal, rot];
          }
          return [normal];
        }
        $runtime.fail();
      })();
      const $len = $arr.length;
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const o = $arr[$i];
        if (o.pw <= uw && o.ph <= uh) {
          return true;
        }
      }
      return false;
    })()));
  };
  const canFitTracker = ($a0) => ($a1) => ($a2) => canFitTracker$u($a0, $a1, $a2);
  const pickBestTracker$u = ($clause0, $clause1) => {
    if ($clause0 === $m$Data_Maybe.Nothing) {
      return { _1: $clause1 };
    }
    if ($clause0._1._2.stock.isOffcut) {
      if (!$clause1._2.stock.isOffcut) {
        return { _1: $clause0._1 };
      }
      if ($clause1._2.stock.isOffcut) {
        if ($clause1._2.stock.length * $clause1._2.stock.width < $clause0._1._2.stock.length * $clause0._1._2.stock.width) {
          return { _1: $clause1 };
        }
        return { _1: $clause0._1 };
      }
      $runtime.fail();
    }
    if ($clause1._2.stock.isOffcut) {
      return { _1: $clause1 };
    }
    const areaB = $clause0._1._2.stock.length * $clause0._1._2.stock.width;
    const areaC = $clause1._2.stock.length * $clause1._2.stock.width;
    if ($clause1._2.stock.cost < $clause0._1._2.stock.cost) {
      return { _1: $clause1 };
    }
    if ($clause0._1._2.stock.cost < $clause1._2.stock.cost) {
      return { _1: $clause0._1 };
    }
    if (areaC > areaB) {
      return { _1: $clause1 };
    }
    return { _1: $clause0._1 };
  };
  const pickBestTracker = ($a0) => ($a1) => pickBestTracker$u($a0, $a1);
  const openNewSheetForPart$u = (settings, trackers, part) => {
    const $fp = canFitTracker(settings)(part);
    const $arr = trackers;
    const $len = $arr.length;
    let $acc = $m$Data_Maybe.Nothing;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const $fe = { _1: $i, _2: $arr[$i] };
      if ($fp($fe)) {
        $acc = pickBestTracker$u($acc, $fe);
      }
    }
    const best = $acc;
    if (best === $m$Data_Maybe.Nothing) {
      return $m$Data_Maybe.Nothing;
    }
    const t = best._1._2.stock.isOffcut && !settings.trimOffcuts ? 0 : settings.trim;
    const usableRect = { x: t, y: t, w: best._1._2.stock.length - Math.imul(2, t) | 0, h: best._1._2.stock.width - Math.imul(2, t) | 0 };
    return { _1: { newSheet: { stock: best._1._2.stock, trim: t, nextNodeId: 1, freeNodes: [{ nodeId: 0, rect: usableRect }], tree: { tag: 0 /* EmptyLeaf */, _1: 0, _2: usableRect }, parts: [] }, updatedTrackers: (() => {
      const $0 = best._1._1 >= 0 && best._1._1 < trackers.length ? $m$Data_$$Array._updateAt($m$Data_Maybe.Just, $m$Data_Maybe.Nothing, best._1._1, (() => {
        const $0 = trackers[best._1._1];
        return { remaining: $0.remaining !== $m$Data_Maybe.Nothing ? { _1: $0.remaining._1 - 1 | 0 } : $m$Data_Maybe.Nothing, stock: $0.stock };
      })(), trackers) : $m$Data_Maybe.Nothing;
      if ($0 === $m$Data_Maybe.Nothing) {
        return trackers;
      }
      return $0._1;
    })() } };
  };
  const openNewSheetForPart = ($a0) => ($a1) => ($a2) => openNewSheetForPart$u($a0, $a1, $a2);
  const placeOnePart$u = (cfg, settings, st, part) => {
    const $0 = findBestOpenPlacement$u(cfg, st.openSheets, part);
    if ($0 !== $m$Data_Maybe.Nothing) {
      return { openSheets: applyChoice$u(cfg.splitRule, settings, $0._1, part, st.openSheets), trackers: st.trackers, unplaced: st.unplaced };
    }
    const $1 = openNewSheetForPart$u(settings, st.trackers, part);
    if ($1 === $m$Data_Maybe.Nothing) {
      return { openSheets: st.openSheets, trackers: st.trackers, unplaced: (() => {
        const $2 = st.unplaced;
        const $3 = { part, reason: diagnoseUnplaced$u(settings, st.trackers, part) };
        const result = $2.slice();
        result.push($3);
        return result;
      })() };
    }
    const sheetsWithNew = $m$Data_$$Array.snoc$u(st.openSheets, $1._1.newSheet);
    const $2 = findBestOpenPlacement$u(cfg, sheetsWithNew, part);
    if ($2 !== $m$Data_Maybe.Nothing) {
      return { openSheets: applyChoice$u(cfg.splitRule, settings, $2._1, part, sheetsWithNew), trackers: $1._1.updatedTrackers, unplaced: st.unplaced };
    }
    return { openSheets: st.openSheets, trackers: st.trackers, unplaced: (() => {
      const $3 = st.unplaced;
      const result = $3.slice();
      result.push({ part, reason: "Does not fit usable sheet bounds" });
      return result;
    })() };
  };
  const placeOnePart = ($a0) => ($a1) => ($a2) => ($a3) => placeOnePart$u($a0, $a1, $a2, $a3);
  const solveWithStrategy$u = (cfg, settings, stocks, rawParts) => {
    const $fl = placeOnePart(cfg)(settings);
    const $arr$i0 = expandAndSortParts$u(cfg.sortOrder, rawParts);
    const $len$i0 = $arr$i0.length;
    let $acc = { openSheets: [], trackers: (() => {
      const $arr = stocks;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const s = $arr[$i];
        $res[$i] = { stock: s, remaining: s.qty };
      }
      return $res;
    })(), unplaced: [] };
    for (let $i = 0; $i < $len$i0; $i = $i + 1) {
      $acc = $fl($acc)($arr$i0[$i]);
    }
    const finalState = $acc;
    const $mwif = finalizeSheet(settings);
    const $arr$i1 = finalState.openSheets;
    const $len$i1 = $arr$i1.length;
    const $res$i0 = new Array($len$i1);
    for (let $i = 0; $i < $len$i1; $i = $i + 1) {
      $res$i0[$i] = $mwif($i)($arr$i1[$i]);
    }
    const sheetPlans = $res$i0;
    const unplacedGrouped = groupUnplaced(finalState.unplaced);
    return { strategy: { _1: cfg.name }, settings, sheets: sheetPlans, unplaced: unplacedGrouped, metrics: computeMetrics$u(rawParts, sheetPlans, unplacedGrouped) };
  };
  const solveWithStrategy = ($a0) => ($a1) => ($a2) => ($a3) => solveWithStrategy$u($a0, $a1, $a2, $a3);
  const solve$u = (rawSettings, stocks, rawParts) => {
    const settings = sanitizeSettings(rawSettings);
    const $arr$i0 = stocks;
    const $len$i0 = $arr$i0.length;
    const $res$i0 = [];
    for (let $i = 0; $i < $len$i0; $i = $i + 1) {
      const $fe = $arr$i0[$i];
      const s = $fe;
      if (s.length > 0 && (s.width > 0 && (s.qty === $m$Data_Maybe.Nothing ? true : s.qty._1 > 0))) {
        $res$i0.push($fe);
      }
    }
    const validStocks = $res$i0;
    const $0 = $m$Data_$$Array.unconsImpl((_unused0) => $m$Data_Maybe.Nothing, (x) => (xs) => ({ _1: { head: x, tail: xs } }), (() => {
      const $arr = (() => {
        const $arr = rawParts;
        const $len = $arr.length;
        let $acc = 0;
        for (let $i = 0; $i < $len; $i = $i + 1) {
          const acc$1 = $acc;
          const p = $arr[$i];
          const $0 = $m$Data_Ord.ordInt.compare(0)(p.qty);
          if ($0 === 0 /* LT */) {
            $acc = acc$1 + p.qty | 0;
          } else if ($0 === 2 /* EQ */) {
            $acc = acc$1 + 0 | 0;
          } else if ($0 === 1 /* GT */) {
            $acc = acc$1 + 0 | 0;
          } else {
            $runtime.fail();
          }
        }
        return $acc;
      })() > 180 ? fastPortfolio : fullPortfolio;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const cfg = $arr[$i];
        $res[$i] = solveWithStrategy$u(cfg, settings, validStocks, rawParts);
      }
      return $res;
    })());
    if ($0 === $m$Data_Maybe.Nothing) {
      return { strategy: { _1: "None" }, settings, sheets: [], unplaced: [], metrics: { sheetsUsed: 0, freshSheetsUsed: 0, offcutsUsed: 0, totalPartsRequested: 0, totalPartsPlaced: 0, totalPartsUnplaced: 0, totalGrossAreaMm2: 0.0, totalUsedAreaMm2: 0.0, totalWasteAreaMm2: 0.0, totalReusableOffcutAreaMm2: 0.0, overallEfficiencyPct: 0.0, totalCutCount: 0, totalCutLengthMm: 0.0, totalEdgeBandingMm: 0.0, totalCost: 0.0 } };
    }
    const $fl = pickBetter(settings);
    const $arr$i1 = $0._1.tail;
    const $len$i1 = $arr$i1.length;
    let $acc$i0 = $0._1.head;
    for (let $i = 0; $i < $len$i1; $i = $i + 1) {
      $acc$i0 = $fl($acc$i0)($arr$i1[$i]);
    }
    return $acc$i0;
  };
  const solve = ($a0) => ($a1) => ($a2) => solve$u($a0, $a1, $a2);
  return { SortAreaDesc: SortAreaDesc, SortMaxSideDesc: SortMaxSideDesc, SortLengthDesc: SortLengthDesc, SortWidthDesc: SortWidthDesc, SortPerimeterDesc: SortPerimeterDesc, SortMinSideDesc: SortMinSideDesc, BestAreaFit: BestAreaFit, BestShortSideFit: BestShortSideFit, BestLongSideFit: BestLongSideFit, TopLeftFit: TopLeftFit, SplitShorterLeftover: SplitShorterLeftover, SplitLongerLeftover: SplitLongerLeftover, SplitHorizontalFirst: SplitHorizontalFirst, SplitVerticalFirst: SplitVerticalFirst, fastPortfolio: fastPortfolio, fullPortfolio: fullPortfolio, pickBetter: pickBetter, sanitizeSettings: sanitizeSettings, computeMetrics: computeMetrics, comparePart: comparePart, expandAndSortParts: expandAndSortParts, buildTrimCuts: buildTrimCuts, extractGuillotineCuts: extractGuillotineCuts, extractOffcuts: extractOffcuts, finalizeSheet: finalizeSheet, groupUnplaced: groupUnplaced, buildGuillotineSubtree: buildGuillotineSubtree, replaceEmptyLeaf: replaceEmptyLeaf, applyChoice: applyChoice, diagnoseUnplaced: diagnoseUnplaced, scoreFit: scoreFit, findBestOpenPlacement: findBestOpenPlacement, canFitTracker: canFitTracker, pickBestTracker: pickBestTracker, openNewSheetForPart: openNewSheetForPart, placeOnePart: placeOnePart, solveWithStrategy: solveWithStrategy, solve: solve, pickBetter$u: pickBetter$u, computeMetrics$u: computeMetrics$u, comparePart$u: comparePart$u, expandAndSortParts$u: expandAndSortParts$u, buildTrimCuts$u: buildTrimCuts$u, extractOffcuts$u: extractOffcuts$u, finalizeSheet$u: finalizeSheet$u, buildGuillotineSubtree$u: buildGuillotineSubtree$u, replaceEmptyLeaf$u: replaceEmptyLeaf$u, applyChoice$u: applyChoice$u, diagnoseUnplaced$u: diagnoseUnplaced$u, scoreFit$u: scoreFit$u, findBestOpenPlacement$u: findBestOpenPlacement$u, canFitTracker$u: canFitTracker$u, pickBestTracker$u: pickBestTracker$u, openNewSheetForPart$u: openNewSheetForPart$u, placeOnePart$u: placeOnePart$u, solveWithStrategy$u: solveWithStrategy$u, solve$u: solve$u };
})();

const $m$Cutlist_Engine = (() => {
  const parseUnit = ($clause0) => {
    if ($clause0 === "imperial") {
      return $m$Cutlist_Types.Imperial;
    }
    if ($clause0 === "cm") {
      return $m$Cutlist_Types.Centimeters;
    }
    return $m$Cutlist_Types.Metric;
  };
  const showUnit = ($clause0) => {
    if ($clause0 === 0 /* Metric */) {
      return "metric";
    }
    if ($clause0 === 1 /* Centimeters */) {
      return "cm";
    }
    if ($clause0 === 2 /* Imperial */) {
      return "imperial";
    }
    $runtime.fail();
  };
  const toStockSheet = (s) => ({ id: s.id, label: s.label, length: s.length, width: s.width, qty: s.qty <= 0 ? $m$Data_Maybe.Nothing : { _1: s.qty }, cost: s.cost, hasGrain: s.hasGrain, isOffcut: s.isOffcut });
  const fromStockSheet = (s) => ({ id: s.id, label: s.label, length: s.length, width: s.width, qty: s.qty === $m$Data_Maybe.Nothing ? 0 : s.qty._1, cost: s.cost, hasGrain: s.hasGrain, isOffcut: s.isOffcut });
  const toPartSpec = (p) => ({ id: p.id, label: p.label, length: p.length, width: p.width, qty: p.qty, grain: p.grain === "width" ? $m$Cutlist_Types.GrainWidth : p.grain === "length" ? $m$Cutlist_Types.GrainLength : p.grain === "free" ? $m$Cutlist_Types.GrainFree : p.canRotate ? $m$Cutlist_Types.GrainFree : $m$Cutlist_Types.GrainLength, banding: p.banding });
  const fromPartSpec = (p) => ({ id: p.id, label: p.label, length: p.length, width: p.width, qty: p.qty, canRotate: p.grain === 0 /* GrainFree */, grain: (() => {
    if (p.grain === 0 /* GrainFree */) {
      return "free";
    }
    if (p.grain === 1 /* GrainLength */) {
      return "length";
    }
    if (p.grain === 2 /* GrainWidth */) {
      return "width";
    }
    $runtime.fail();
  })(), banding: p.banding });
  const toSettings = (s) => ({ kerf: s.kerf, trim: s.trim, trimOffcuts: s.trimOffcuts, minOffcutDim: s.minOffcutDim, prioritizeCutSimplicity: s.prioritizeCutSimplicity });
  const fromPreset = (pr) => ({ id: pr.id, nameEn: pr.nameEn, nameFr: pr.nameFr, descEn: pr.descEn, descFr: pr.descFr, unit: (() => {
    if (pr.unit === 0 /* Metric */) {
      return "metric";
    }
    if (pr.unit === 1 /* Centimeters */) {
      return "cm";
    }
    if (pr.unit === 2 /* Imperial */) {
      return "imperial";
    }
    $runtime.fail();
  })(), settings: pr.settings, stocks: (() => {
    const $arr = pr.stocks;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      $res[$i] = fromStockSheet($arr[$i]);
    }
    return $res;
  })(), parts: (() => {
    const $arr = pr.parts;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      $res[$i] = fromPartSpec($arr[$i]);
    }
    return $res;
  })() });
  const fromPreset1D = (pr) => ({ id: pr.id, nameEn: pr.nameEn, nameFr: pr.nameFr, descEn: pr.descEn, descFr: pr.descFr, unit: (() => {
    if (pr.unit === 0 /* Metric */) {
      return "metric";
    }
    if (pr.unit === 1 /* Centimeters */) {
      return "cm";
    }
    if (pr.unit === 2 /* Imperial */) {
      return "imperial";
    }
    $runtime.fail();
  })(), settings: pr.settings, stocks: pr.stocks, parts: pr.parts });
  const toJsOffcut$u = (unit, o) => ({ x: o.rect.x, y: o.rect.y, w: o.rect.w, h: o.rect.h, dimText: $m$Cutlist_Format.formatDimBare$u(unit, o.rect.w) + " × " + $m$Cutlist_Format.formatDim$u(unit, o.rect.h), reusable: o.reusable });
  const toJsOffcut = ($a0) => ($a1) => toJsOffcut$u($a0, $a1);
  const toJsPlaced$u = (unit, p) => ({ partId: p.partId, instanceIndex: p.instanceIndex, label: p.label, w: p.w, h: p.h, dimText: $m$Cutlist_Format.formatDimBare$u(unit, p.w) + " × " + $m$Cutlist_Format.formatDim$u(unit, p.h), rotated: p.rotated });
  const toJsPlaced = ($a0) => ($a1) => toJsPlaced$u($a0, $a1);
  const toJsSheet$u = (unit, flags, sheet) => {
    const opts = { highlightCutIndex: 0, showBanding: flags.showBanding, showCuts: flags.showCuts, showGrain: flags.showGrain, showOffcuts: flags.showOffcuts, trimPrefix: flags.trimPrefix, unit };
    const $mf$i0 = toJsOffcut(unit);
    const $arr$i0 = sheet.offcuts;
    const $len$i0 = $arr$i0.length;
    const $res$i0 = new Array($len$i0);
    for (let $i = 0; $i < $len$i0; $i = $i + 1) {
      $res$i0[$i] = $mf$i0($arr$i0[$i]);
    }
    const jsOffcuts = $res$i0;
    return { sheetIndex: sheet.sheetIndex, stockId: sheet.stockId, stockLabel: sheet.stockLabel, length: sheet.length, width: sheet.width, dimText: $m$Cutlist_Format.formatDimBare$u(unit, sheet.length) + " × " + $m$Cutlist_Format.formatDim$u(unit, sheet.width), trim: sheet.trim, cost: sheet.cost, hasGrain: sheet.hasGrain, isOffcut: sheet.isOffcut, efficiencyPct: sheet.efficiencyPct, efficiencyText: $m$Cutlist_Format.formatFixed1(sheet.efficiencyPct) + "%", cutLengthText: $m$Cutlist_Format.formatLinear$u(unit, sheet.cutLength / 10.0), partCount: sheet.parts.length, cutCount: sheet.cuts.length, svg: $m$Cutlist_Render.renderSheetSvg$u(opts, sheet), dxf: $m$Cutlist_Export.exportSheetDxf$u(unit, sheet), parts: (() => {
      const $mf = toJsPlaced(unit);
      const $arr = sheet.parts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $mf($arr[$i]);
      }
      return $res;
    })(), cuts: (() => {
      const $arr = sheet.cuts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const c = $arr[$i];
        $res[$i] = { index: c.index, seqNum: c.seqNum, orientation: (() => {
          if (c.orientation === 0 /* Horizontal */) {
            return "horizontal";
          }
          if (c.orientation === 1 /* Vertical */) {
            return "vertical";
          }
          $runtime.fail();
        })(), position: c.position, positionText: $m$Cutlist_Format.formatDim$u(unit, c.position), measureFromEdge: c.measureFromEdge, fenceText: $m$Cutlist_Format.formatDim$u(unit, c.measureFromEdge), span: c.span, spanText: $m$Cutlist_Format.formatDim$u(unit, c.span), regionText: $m$Cutlist_Format.formatDimBare$u(unit, c.region.w) + " × " + $m$Cutlist_Format.formatDim$u(unit, c.region.h), isTrim: c.isTrim, highlightOverlay: $m$Cutlist_Render.renderCutHighlightOverlay$u(opts, sheet, c) };
      }
      return $res;
    })(), offcuts: jsOffcuts, reusableOffcuts: (() => {
      const $arr = jsOffcuts;
      const $len = $arr.length;
      const $res = [];
      for (let $i = 0; $i < $len; $i = $i + 1) {
        const $fe = $arr[$i];
        const $w0 = $fe;
        if ($w0.reusable) {
          $res.push($fe);
        }
      }
      return $res;
    })() };
  };
  const toJsSheet = ($a0) => ($a1) => ($a2) => toJsSheet$u($a0, $a1, $a2);
  const computePlanJs = (inp) => {
    const unit = inp.unit === "imperial" ? $m$Cutlist_Types.Imperial : inp.unit === "cm" ? $m$Cutlist_Types.Centimeters : $m$Cutlist_Types.Metric;
    const plan = $m$Cutlist_Solver.solve$u({ kerf: inp.settings.kerf, trim: inp.settings.trim, trimOffcuts: inp.settings.trimOffcuts, minOffcutDim: inp.settings.minOffcutDim, prioritizeCutSimplicity: inp.settings.prioritizeCutSimplicity }, (() => {
      const $arr = inp.stocks;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = toStockSheet($arr[$i]);
      }
      return $res;
    })(), (() => {
      const $arr = inp.parts;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = toPartSpec($arr[$i]);
      }
      return $res;
    })());
    return { strategy: plan.strategy._1, metrics: { sheetsUsed: plan.metrics.sheetsUsed, freshSheetsUsed: plan.metrics.freshSheetsUsed, offcutsUsed: plan.metrics.offcutsUsed, totalPartsRequested: plan.metrics.totalPartsRequested, totalPartsPlaced: plan.metrics.totalPartsPlaced, totalPartsUnplaced: plan.metrics.totalPartsUnplaced, efficiencyPct: plan.metrics.overallEfficiencyPct, efficiencyText: $m$Cutlist_Format.formatFixed1(plan.metrics.overallEfficiencyPct) + "%", usedAreaText: $m$Cutlist_Format.formatArea$u(unit, plan.metrics.totalUsedAreaMm2), wasteAreaText: $m$Cutlist_Format.formatArea$u(unit, plan.metrics.totalWasteAreaMm2), reusableOffcutAreaText: $m$Cutlist_Format.formatArea$u(unit, plan.metrics.totalReusableOffcutAreaMm2), totalCutCount: plan.metrics.totalCutCount, totalCutLengthText: $m$Cutlist_Format.formatLinear$u(unit, plan.metrics.totalCutLengthMm), totalEdgeBandingText: $m$Cutlist_Format.formatLinear$u(unit, plan.metrics.totalEdgeBandingMm), totalCost: plan.metrics.totalCost, totalCostText: $m$Cutlist_Format.formatFixed2(plan.metrics.totalCost) }, sheets: (() => {
      const $mf = toJsSheet(unit)(inp.render);
      const $arr = plan.sheets;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $mf($arr[$i]);
      }
      return $res;
    })(), unplaced: plan.unplaced };
  };
  const toJsCut1D$u = (unit, c) => ({ index: c.index, seqNum: c.seqNum, position: c.position, positionText: $m$Cutlist_Format.formatDim$u(unit, c.position), measure: c.measure, measureText: $m$Cutlist_Format.formatDim$u(unit, c.measure), label: c.label, isTrim: c.isTrim });
  const toJsCut1D = ($a0) => ($a1) => toJsCut1D$u($a0, $a1);
  const toJsPlaced1D$u = (unit, p) => ({ partId: p.partId, instanceIndex: p.instanceIndex, label: p.label, start: p.start, length: p.length, dimText: $m$Cutlist_Format.formatDim$u(unit, p.length) });
  const toJsPlaced1D = ($a0) => ($a1) => toJsPlaced1D$u($a0, $a1);
  const toJsBar1D$u = (unit, trimPref, b) => ({ barIndex: b.barIndex, stockId: b.stockId, stockLabel: b.stockLabel, length: b.length, dimText: $m$Cutlist_Format.formatDim$u(unit, b.length), trim: b.trim, cost: b.cost, isOffcut: b.isOffcut, leftover: b.leftover, leftoverText: $m$Cutlist_Format.formatDim$u(unit, b.leftover), reusable: b.reusable, efficiencyPct: b.efficiencyPct, efficiencyText: $m$Cutlist_Format.formatFixed1(b.efficiencyPct) + "%", partCount: b.parts.length, cutCount: b.cuts.length, svg: $m$Cutlist_Render1D.renderBar1DSvg$u(unit, trimPref, b), parts: (() => {
    const $mf = toJsPlaced1D(unit);
    const $arr = b.parts;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      $res[$i] = $mf($arr[$i]);
    }
    return $res;
  })(), cuts: (() => {
    const $mf = toJsCut1D(unit);
    const $arr = b.cuts;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      $res[$i] = $mf($arr[$i]);
    }
    return $res;
  })() });
  const toJsBar1D = ($a0) => ($a1) => ($a2) => toJsBar1D$u($a0, $a1, $a2);
  const computePlan1DJs = (inp) => {
    const unit = inp.unit === "imperial" ? $m$Cutlist_Types.Imperial : inp.unit === "cm" ? $m$Cutlist_Types.Centimeters : $m$Cutlist_Types.Metric;
    const plan = $m$Cutlist_Solver1D.solve1D$u(inp.settings, inp.stocks, inp.parts);
    return { strategy: plan.strategy, metrics: { barsUsed: plan.metrics.barsUsed, freshBarsUsed: plan.metrics.freshBarsUsed, offcutsUsed: plan.metrics.offcutsUsed, totalPartsRequested: plan.metrics.totalPartsRequested, totalPartsPlaced: plan.metrics.totalPartsPlaced, totalPartsUnplaced: plan.metrics.totalPartsUnplaced, efficiencyPct: plan.metrics.overallEfficiencyPct, efficiencyText: $m$Cutlist_Format.formatFixed1(plan.metrics.overallEfficiencyPct) + "%", usedLengthText: $m$Cutlist_Format.formatLinear$u(unit, plan.metrics.totalUsedLengthMm), wasteLengthText: $m$Cutlist_Format.formatLinear$u(unit, plan.metrics.totalWasteLengthMm), reusableOffcutText: $m$Cutlist_Format.formatLinear$u(unit, plan.metrics.totalReusableOffcutMm), totalCutCount: plan.metrics.totalCutCount, totalCost: plan.metrics.totalCost, totalCostText: $m$Cutlist_Format.formatFixed2(plan.metrics.totalCost) }, bars: (() => {
      const $mf = toJsBar1D(unit)(inp.trimPrefix);
      const $arr = plan.bars;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $mf($arr[$i]);
      }
      return $res;
    })(), unplaced: plan.unplaced };
  };
  const exportPdf2DJs$u = (inp, lang, projectName) => $m$Cutlist_Pdf.exportPlan2DPdf$u(inp.unit === "imperial" ? $m$Cutlist_Types.Imperial : inp.unit === "cm" ? $m$Cutlist_Types.Centimeters : $m$Cutlist_Types.Metric, lang, projectName, $m$Cutlist_Solver.solve$u({ kerf: inp.settings.kerf, trim: inp.settings.trim, trimOffcuts: inp.settings.trimOffcuts, minOffcutDim: inp.settings.minOffcutDim, prioritizeCutSimplicity: inp.settings.prioritizeCutSimplicity }, (() => {
    const $arr = inp.stocks;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      $res[$i] = toStockSheet($arr[$i]);
    }
    return $res;
  })(), (() => {
    const $arr = inp.parts;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      $res[$i] = toPartSpec($arr[$i]);
    }
    return $res;
  })()));
  const exportPdf2DJs = ($a0) => ($a1) => ($a2) => exportPdf2DJs$u($a0, $a1, $a2);
  const exportPdf1DJs$u = (inp, lang, projectName) => $m$Cutlist_Pdf.exportPlan1DPdf$u(inp.unit === "imperial" ? $m$Cutlist_Types.Imperial : inp.unit === "cm" ? $m$Cutlist_Types.Centimeters : $m$Cutlist_Types.Metric, lang, projectName, $m$Cutlist_Solver1D.solve1D$u(inp.settings, inp.stocks, inp.parts));
  const exportPdf1DJs = ($a0) => ($a1) => ($a2) => exportPdf1DJs$u($a0, $a1, $a2);
  const applyCutToStock2D$u = (addOffcuts, offcutWord, stocks, sheets) => (addOffcuts ? $m$Control_Bind.arrayBind(sheets)((sh) => {
    const $arr = sh.reusableOffcuts;
    const $len = $arr.length;
    const $res = new Array($len);
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const i$1 = $i;
      const o = $arr[$i];
      $res[$i] = { id: "offcut-" + sh.sheetIndex + "-" + ("" + (i$1 + 1 | 0)), label: sh.stockLabel + " (" + offcutWord + " " + ("" + (i$1 + 1 | 0)) + ")", length: o.w, width: o.h, qty: 1, cost: 0.0, hasGrain: sh.hasGrain, isOffcut: true };
    }
    return $res;
  }) : []).concat($m$Control_Bind.arrayBind(stocks)((x) => {
    const $0 = x.id;
    const $arr = sheets;
    const $len = $arr.length;
    let $acc = 0;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const acc$1 = $acc;
      const item = $arr[$i];
      if (item.stockId === $0) {
        $acc = acc$1 + 1 | 0;
      } else {
        $acc = acc$1;
      }
    }
    const used = $acc;
    if (used > 0 && x.qty > 0) {
      const rem = x.qty - used | 0;
      if (rem > 0) {
        return [{ cost: x.cost, hasGrain: x.hasGrain, id: x.id, isOffcut: x.isOffcut, label: x.label, length: x.length, qty: rem, width: x.width }];
      }
      return [];
    }
    return [x];
  }));
  const applyCutToStock2D = ($a0) => ($a1) => ($a2) => ($a3) => applyCutToStock2D$u($a0, $a1, $a2, $a3);
  const applyCutToStock1D$u = (addOffcuts, offcutWord, stocks, bars) => (addOffcuts ? $m$Control_Bind.arrayBind(bars)((x) => {
    if (x.reusable && x.leftover > 0) {
      return [{ id: "offcut1d-" + x.barIndex, label: x.stockLabel + " (" + offcutWord + ")", length: x.leftover, qty: 1, cost: 0.0, isOffcut: true }];
    }
    return [];
  }) : []).concat($m$Control_Bind.arrayBind(stocks)((x) => {
    const $0 = x.id;
    const $arr = bars;
    const $len = $arr.length;
    let $acc = 0;
    for (let $i = 0; $i < $len; $i = $i + 1) {
      const acc$1 = $acc;
      const item = $arr[$i];
      if (item.stockId === $0) {
        $acc = acc$1 + 1 | 0;
      } else {
        $acc = acc$1;
      }
    }
    const used = $acc;
    if (used > 0 && x.qty > 0) {
      const rem = x.qty - used | 0;
      if (rem > 0) {
        return [{ cost: x.cost, id: x.id, isOffcut: x.isOffcut, label: x.label, length: x.length, qty: rem }];
      }
      return [];
    }
    return [x];
  }));
  const applyCutToStock1D = ($a0) => ($a1) => ($a2) => ($a3) => applyCutToStock1D$u($a0, $a1, $a2, $a3);
  return { parseUnit: parseUnit, showUnit: showUnit, toStockSheet: toStockSheet, fromStockSheet: fromStockSheet, toPartSpec: toPartSpec, fromPartSpec: fromPartSpec, toSettings: toSettings, fromPreset: fromPreset, fromPreset1D: fromPreset1D, toJsOffcut: toJsOffcut, toJsPlaced: toJsPlaced, toJsSheet: toJsSheet, computePlanJs: computePlanJs, toJsCut1D: toJsCut1D, toJsPlaced1D: toJsPlaced1D, toJsBar1D: toJsBar1D, computePlan1DJs: computePlan1DJs, exportPdf2DJs: exportPdf2DJs, exportPdf1DJs: exportPdf1DJs, applyCutToStock2D: applyCutToStock2D, applyCutToStock1D: applyCutToStock1D, toJsOffcut$u: toJsOffcut$u, toJsPlaced$u: toJsPlaced$u, toJsSheet$u: toJsSheet$u, toJsCut1D$u: toJsCut1D$u, toJsPlaced1D$u: toJsPlaced1D$u, toJsBar1D$u: toJsBar1D$u, exportPdf2DJs$u: exportPdf2DJs$u, exportPdf1DJs$u: exportPdf1DJs$u, applyCutToStock2D$u: applyCutToStock2D$u, applyCutToStock1D$u: applyCutToStock1D$u };
})();

const $m$Cutlist_App = (() => {
  const $foreign = (() => {
    // Shared browser DOM adapter for CutList (used by both Web `purjs` and Desktop `octopurs` + `purust --lib`).
    // All 2D guillotine & 1D linear solving, unit math, SVG drafting, Vector PDF 1.4, DXF generation,
    // CSV parsing, and presets are executed by compiled PureScript.

    const STORAGE_KEY = "frigo.cutlist.v1";
    const PROJECTS_KEY = "frigo.cutlist.projects.v1";
    const STOCKS_KEY = "frigo.cutlist.stocks.v1";
    const SUPPORTER_KEY = "frigo.cutlist.supporter.v1";
    const KOFI_URL = "https://ko-fi.com/frigodev";
    const DESKTOP_RELEASES_URL = "https://github.com/frigo-dev/cutlist-releases/releases/latest";
    const SUPPORTER_CODES = new Set([
      "FRIGO-MERCI",
      "FRIGO-THANKS",
      "ATELIER-MERCI",
      "MERCI-ATELIER",
      "CUTLIST-MERCI",
      "WORKSHOP-THANKS",
    ]);

    const I18N = {
      en: {
        subtitle: "100% local 2D panel & 1D linear optimizer",
        noAccount: "No account · No subscription",
        desktopBadge: "100% offline · Native Rust engine",
        mode2d: "2D Panels",
        mode1d: "1D Linear",
        presets: "Presets",
        newProject: "New",
        projectPlaceholder: "Project name",
        saveProject: "Save",
        projectsBtn: "Projects",
        saveJson: "Export .json",
        loadJson: "Import .json",
        exportPdf: "Export PDF",
        printBtn: "Print",
        pdfExportedToast: "Vector PDF exported",
        pdfSavedToast: "Vector PDF saved",
        pdfExportErrPrefix: "PDF export error:",
        feedbackBtn: "Feedback",
        updatesBtn: "Updates",
        proBtn: "Desktop app",
        supportBtn: "Support",
        supportBtnTip: "CutList is free with no ads or subscription. Support the project on Ko-fi.",
        supportModalTitle: "Support CutList",
        supportModalIntro:
          "CutList is 100% free, local, and built independently with no account, no ads, and no subscription. If it saves you time and material in the shop, a one-time tip on Ko-fi (no account needed) helps fund updates and Windows/macOS code-signing certificates.",
        supportOpenKofi: "Open Ko-fi (ko-fi.com/frigodev)",
        supportCopyLink: "Copy link",
        supportOfflineNote: "Working offline in the shop? Copy or note ko-fi.com/frigodev to visit from your phone or another device.",
        supportAlreadyTitle: "Already supported CutList?",
        supportAlreadyHint: "Enter the thank-you code from your Ko-fi confirmation message to hide this button:",
        supportCodePlaceholder: "e.g. FRIGO-THANKS",
        supportUnlockBtn: "Hide button",
        supportCodeInvalid: "Code not recognized. You receive it in the Ko-fi thank-you message right after tipping.",
        supportThankYouToast: "Thank you so much for your support! The support button is now hidden.",
        proDownloadBtn: "Download Desktop app",
        updatesModalTitle: "Software updates",
        updatesModalIntro: "CutList never checks the internet automatically at startup so your workshop stays 100% offline. Click below whenever you want to check for a new version.",
        updatesInstalledLabel: "Installed version:",
        updatesCheckBtn: "Check for updates",
        updatesChecking: "Checking GitHub Releases...",
        updatesUpToDate: "You are already running the latest version",
        updatesOffline: "Offline or update server unreachable. You can keep working normally offline.",
        updatesAvailablePrefix: "New version available:",
        updatesInstallBtn: "Download & install (restarts app)",
        updatesInstalling: "Downloading and verifying cryptographic signature...",
        updatesManualHint: "Manual downloads (all OS):",
        updatesCopyLink: "Copy link",
        updatesInstallErrPrefix: "Automatic install could not complete:",
        shopSettings: "Workshop settings",
        shopSettings1D: "Linear workshop settings (1D)",
        kerf: "Blade kerf",
        trim: "Edge trim",
        trim1d: "End trim (each end)",
        minOffcut: "Keep offcuts ≥",
        minOffcutTip: "Minimum length and width for a leftover piece to be highlighted green as reusable. Does not add any cutting margin.",
        minOffcut1dTip: "Minimum length for a leftover piece of bar to be kept as reusable. Does not add any cutting margin.",
        priority: "Goal",
        minWaste: "Min waste",
        simplerCuts: "Fewer cuts",
        stockTitle: "Wood stock (sheets, lumber, offcuts)",
        stockTitle1D: "Linear stock (bars, battens, offcuts)",
        addSheet: "+ Sheet / board",
        addBar1D: "+ Bar / batten",
        addOffcut: "+ Offcut",
        stockLibEmpty: "No saved stock yet",
        stockLibPlaceholder: "Saved stocks",
        stockLoad: "Load",
        stockLoadTip: "Replace current project stock with selected saved stock",
        stockAppendTip: "Add selected saved stock items to current project stock",
        stockSaveBtn: "Save stock",
        stockResetBtn: "Clear (0)",
        stockResetTip: "Reset current project stock to zero (saved stocks stay safe)",
        stockManageBtn: "Manage",
        stockModeMismatchWarn: "This saved stock is a 1D linear stock (no width). Switch to 1D Linear mode to load it.",
        applyCutBtn: "Apply cut to stock",
        applyCutTitle: "Update stock after cutting",
        applyCutIntro: "Review how this cut plan affects your current stock before applying:",
        applyCutNoFinite: "All used stock items are set to unlimited quantity (∞), so no stock rows will be deducted.",
        applyCutDeductTitle: "Consumed stock (finite quantities)",
        applyCutRemain: "left",
        applyCutExhausted: "exhausted",
        applyCutAddOffcuts: "Add reusable offcuts to stock",
        applyCutSaveLibLabel: "Also save updated stock to library:",
        applyCutSaveLibNone: "Current project only (do not overwrite library)",
        applyCutConfirm: "Apply update",
        applyCutDoneToast: "Stock updated after cutting",
        stockSaveModalTitle: "Save wood stock to library",
        stockSaveNameLabel: "Stock name",
        stockSavePlaceholder: "e.g. Shop plywood, Planed pine boards, 18mm offcuts",
        stockSavePlaceholder1D: "e.g. 45x45 battens 2400mm, Oak moldings",
        stockSaveUpdate: "Update selected stock",
        stockSaveAsNew: "Save as new stock",
        stockSavedToast: "Stock saved to library",
        stockLoadedToast: "Saved stock loaded into project",
        stockAppendedToast: "Saved stock items added to project",
        stockClearedToast: "Project stock reset to zero (saved stocks kept)",
        stockDeletedToast: "Saved stock deleted",
        stockRenamedToast: "Saved stock renamed",
        stockEmptyWarn: "Add at least one stock item before saving a stock.",
        stockNameReqWarn: "Please enter a name for this stock.",
        stocksModalTitle: "Saved wood stocks",
        stocksModalEmpty: "No saved stocks yet. Build your shop inventory (plywood sheets, solid lumber boards, battens, offcuts) and click Save stock to reuse it across projects.",
        projectsModalTitle: "Saved projects",
        projectsModalEmpty: "No saved projects yet. Click Save (Ctrl/Cmd+S) to keep the current project on disk and reopen or duplicate it anytime.",
        projectsSaveAs: "Save as copy...",
        projectsSaveAsPlaceholder: "New project name",
        projectsSearchPlaceholder: "Filter projects...",
        projectsOpen: "Open",
        projectsDuplicate: "Use as base",
        projectsRename: "Rename",
        projectsDelete: "Delete",
        projectsConfirmDelete: "Confirm?",
        projectsActiveTag: "Active",
        projectsSavedToast: "Project saved",
        projectsOpenedToast: "Project opened",
        projectsDuplicatedToast: "Opened as a new copy (original untouched)",
        projectsDeletedToast: "Project deleted",
        projectsRenamedToast: "Project renamed",
        projectsDirLabel: "Local folder:",
        projectsBrowserHint: "Stored locally in this browser. Export .json for portable backups.",
        partsTitle: "Parts to cut",
        partsTitle1D: "Linear pieces to cut",
        addPart: "+ Part",
        pasteCsv: "Paste CSV",
        colName: "Label",
        colLen: "Length",
        colWid: "Width",
        colQty: "Qty",
        colPrice: "Cost",
        colGrain: "Grain",
        colFlags: "Options",
        colBanding: "Banding",
        grainFreeLabel: "↻ Free",
        grainLengthLabel: "↔ Grain L",
        grainWidthLabel: "↕ Grain W",
        grainFreeTip: "Free grain: part may rotate 90 deg for better yield (click to lock grain)",
        grainLengthTip: "Grain locked along Length: part Length follows sheet grain (click to switch to Width)",
        grainWidthTip: "Grain locked along Width: part rotated 90 deg so its Width follows sheet grain (click to unlock)",
        grainTip: "Sheet or board has wood grain along Length",
        offcutTip: "Existing workshop offcut (prioritized first)",
        dupTip: "Duplicate row",
        delTip: "Delete row",
        qtyTip: "0 or blank = unlimited stock",
        mathTip: "Math expressions supported: e.g. 800 - 36 or (1200 - 3*18) / 2",
        unlimited: "∞",
        kpiSheets: "Sheets used",
        kpiBars: "Bars used",
        kpiEff: "Yield",
        kpiCost: "Material cost",
        kpiBanding: "Edge banding",
        kpiCuts: "Through-cuts",
        kpiCuts1D: "Crosscuts",
        kpiOffcuts: "Reusable offcuts",
        freshLabel: "fresh",
        offcutLabel: "offcut",
        viewOverlays: "Display",
        showCuts: "Cut lines",
        showOffcuts: "Offcuts",
        showBanding: "Edge banding",
        showGrain: "Grain",
        unplacedTitle: "Some parts could not be placed",
        emptyState: "Add at least one stock sheet or board and one part to generate a cut plan.",
        emptyState1D: "Add at least one stock bar and one linear piece to generate a 1D cut plan.",
        sheetLabel: "Sheet",
        barLabel: "Bar",
        downloadDxf: "DXF",
        addOffcutsBtn: "+ Save offcuts to stock",
        addOffcut1DBtn: "+ Save offcut to stock",
        cutSeqTab: "Cut sequence",
        partsTab: "Parts on sheet",
        partsTab1D: "Pieces on bar",
        offcutsTab: "Offcuts",
        cutColIdx: "#",
        cutColDir: "Cut",
        cutColFence: "Fence setting",
        cutColStop1D: "Stop / Length",
        cutColPos1D: "Position on bar",
        cutColSpan: "Length",
        cutColPanel: "Sub-panel",
        cutHoriz: "Rip (H)",
        cutVert: "Crosscut (V)",
        cutTrim: "Trim",
        cutTrimTop: "Trim top",
        cutTrimBottom: "Trim bottom",
        cutTrimLeft: "Trim left",
        cutTrimRight: "Trim right",
        cutTrimStart1D: "End trim (left)",
        cutTrimEnd1D: "End trim (right)",
        hoverHint: "Click any cut to lock it on the diagram, or use ← / → right below the sheet.",
        stepperIdle: "Step through cuts:",
        stepperCut: "Cut",
        stepperFence: "Fence",
        stepperPrev: "Previous cut",
        stepperNext: "Next cut",
        stepperClear: "Clear",
        reusableTag: "Reusable",
        scrapTag: "Scrap",
        rotatedTag: "Rotated",
        csvModalTitle: "Paste parts from CSV or spreadsheet",
        csvModalHint: "One part per line: Label, Length, Width, Qty[, Grain: free/L/W] (comma, semicolon, or tab separated).",
        csvPlaceholder: "Side Panel, 1600, 300, 2, L\nShelf, 764, 285, 5\nTop, 764, 300, 2, W",
        csvModalHint1D: "One piece per line: Label, Length, Qty (or Length, Qty; comma, semicolon, or tab separated).",
        csvPlaceholder1D: "Upright, 1180, 4\nRail, 760, 6\nBrace, 520, 4",
        csvCancel: "Cancel",
        csvImport: "Import parts",
        csvEmptyWarn: "No valid rows found. Check dimensions and format.",
        savedToast: "Exported .cutlist.json",
        fileSavedToast: "File saved",
        newProjectToast: "New blank project created",
        offcutsAddedToast: "Reusable offcuts added to stock",
        invalidJsonToast: "Invalid project file",
        copiedToast: "Copied to clipboard",
        printTitle: "Workshop Cut List",
        printSummary: "Project summary",
        partsCount: "parts",
        cutsCount: "cuts",
        stocksCount: "items",
        offcutBadge: "OFFCUT",
        grainBadge: "GRAIN",
        proModalTitle: "CutList Pro (One-Time License, No Subscription)",
        proModalIntro:
          "The core 2D and 1D optimizer stays free, fast, and 100% local in your browser. A standalone offline Desktop app (Windows / Linux / macOS) is available with:",
        proItems: [
          "100% offline workshop desktop app (Windows, Linux, macOS) with native Rust solver",
          "Local disk project files and reusable named wood stocks (sheets, solid lumber, battens, offcuts)",
          "Lightweight direct vector PDF export, step-by-step cut sequence, and DXF export",
          "No account, no subscription, your files stay readable .json on your computer",
        ],
        proModalCta: "Missing something specific for your shop? Share feedback directly from the button next door.",
        feedbackModalTitle: "Workshop feedback",
        feedbackModalBody:
          "CutList is built independently for real shops. What frustrated you, or what single feature is missing for your next project?",
        copySummaryBtn: "Copy project summary",
        closeBtn: "Close",
        okBtn: "OK",
        cancelBtn: "Cancel",
        defaultNewName: "Untitled Project",
        defaultNewName1D: "Untitled 1D Project",
        defaultNewSheet: "Plywood 18mm",
        defaultNewBar1D: "Batten 45x45 (2.4m)",
        defaultNewPart: "Part 1",
        defaultNewPart1D: "Piece 1",
        copySuffix: "(copy)",
        storageErrPrefix: "Storage error:",
        solverErrPrefix: "Solver error:",
      },
      fr: {
        subtitle: "Optimiseur de découpe 2D panneaux & 1D barres, 100 % local",
        noAccount: "Sans compte · Sans abonnement",
        desktopBadge: "100 % hors ligne · Moteur natif Rust",
        mode2d: "2D Panneaux",
        mode1d: "1D Barres",
        presets: "Exemples",
        newProject: "Nouveau",
        projectPlaceholder: "Nom du projet",
        saveProject: "Enregistrer",
        projectsBtn: "Projets",
        saveJson: "Exporter .json",
        loadJson: "Importer .json",
        exportPdf: "Exporter PDF",
        printBtn: "Imprimer",
        pdfExportedToast: "PDF vectoriel exporté",
        pdfSavedToast: "PDF vectoriel enregistré",
        pdfExportErrPrefix: "Erreur d'export PDF :",
        feedbackBtn: "Avis",
        updatesBtn: "Mises à jour",
        proBtn: "Version bureau",
        supportBtn: "Soutenir",
        supportBtnTip: "CutList est gratuit, sans pub et sans abonnement. Soutenir le projet sur Ko-fi.",
        supportModalTitle: "Soutenir CutList",
        supportModalIntro:
          "CutList est 100 % gratuit, local et développé de façon indépendante (sans compte, sans pub, sans abonnement). S'il vous fait gagner du temps et du bois à l'atelier, un petit coup de pouce ponctuel sur Ko-fi (sans créer de compte) aide à financer les mises à jour et les certificats de signature Windows/macOS.",
        supportOpenKofi: "Soutenir sur Ko-fi (ko-fi.com/frigodev)",
        supportCopyLink: "Copier le lien",
        supportOfflineNote: "Hors connexion à l'atelier ? Notez ou copiez ko-fi.com/frigodev pour y accéder depuis votre téléphone.",
        supportAlreadyTitle: "Vous avez déjà soutenu CutList ?",
        supportAlreadyHint: "Entrez le code de remerciement reçu dans le message Ko-fi pour masquer ce bouton :",
        supportCodePlaceholder: "ex. FRIGO-MERCI",
        supportUnlockBtn: "Masquer le bouton",
        supportCodeInvalid: "Code non reconnu : il s'affiche dans le message de remerciement Ko-fi juste après votre soutien.",
        supportThankYouToast: "Merci beaucoup pour votre soutien ! Le bouton est maintenant masqué.",
        proDownloadBtn: "Télécharger la version bureau",
        updatesModalTitle: "Mises à jour",
        updatesModalIntro: "CutList ne fait aucune requête réseau au démarrage afin de rester 100 % hors ligne à l'atelier. Cliquez ci-dessous uniquement lorsque vous souhaitez vérifier s'il existe une nouvelle version.",
        updatesInstalledLabel: "Version installée :",
        updatesCheckBtn: "Vérifier les mises à jour",
        updatesChecking: "Vérification en cours...",
        updatesUpToDate: "Vous utilisez déjà la dernière version",
        updatesOffline: "Hors connexion ou serveur de mises à jour inaccessible. Vous pouvez continuer à travailler normalement hors ligne.",
        updatesAvailablePrefix: "Nouvelle version disponible :",
        updatesInstallBtn: "Télécharger et installer (redémarrage auto)",
        updatesInstalling: "Téléchargement et vérification de la signature en cours...",
        updatesManualHint: "Téléchargement manuel (Windows / Linux / macOS) :",
        updatesCopyLink: "Copier le lien",
        updatesInstallErrPrefix: "L'installation automatique n'a pas pu aboutir :",
        shopSettings: "Réglages atelier",
        shopSettings1D: "Réglages débit linéaire (1D)",
        kerf: "Trait de scie",
        trim: "Délignage",
        trim1d: "Affranch. bouts (×2)",
        minOffcut: "Chute réutilisable ≥",
        minOffcutTip: "Dimension minimale (longueur et largeur) pour qu'un reste soit marqué en vert comme chute à conserver. N'ajoute aucune marge de coupe.",
        minOffcut1dTip: "Longueur minimale pour qu'un reste de barre soit marqué en vert comme chute à conserver. N'ajoute aucune marge de coupe.",
        priority: "Priorité",
        minWaste: "Moins de chutes",
        simplerCuts: "Moins de coupes",
        stockTitle: "Stock bois (panneaux, massif, chutes)",
        stockTitle1D: "Stock linéaire (barres, tasseaux, chutes)",
        addSheet: "+ Panneau / planche",
        addBar1D: "+ Barre / tasseau",
        addOffcut: "+ Chute",
        stockLibEmpty: "Aucun stock enregistré",
        stockLibPlaceholder: "Stocks enregistrés",
        stockLoad: "Charger",
        stockLoadTip: "Remplacer le stock du projet par ce stock enregistré",
        stockAppendTip: "Ajouter les éléments de ce stock au projet en cours",
        stockSaveBtn: "Sauver stock",
        stockResetBtn: "Vider (0)",
        stockResetTip: "Remettre le stock du projet à zéro (les stocks enregistrés sont conservés)",
        stockManageBtn: "Gérer",
        stockModeMismatchWarn: "Ce stock enregistré est un stock linéaire 1D (sans largeur). Passez en mode 1D Barres pour le charger.",
        applyCutBtn: "Appliquer au stock",
        applyCutTitle: "Mettre à jour le stock après découpe",
        applyCutIntro: "Vérifiez les modifications sur votre stock avant d'appliquer :",
        applyCutNoFinite: "Tous les éléments utilisés sont en quantité illimitée (∞), aucune ligne ne sera déduite.",
        applyCutDeductTitle: "Matière consommée (quantités finies)",
        applyCutRemain: "restant",
        applyCutExhausted: "épuisé",
        applyCutAddOffcuts: "Réinjecter les chutes réutilisables dans le stock",
        applyCutSaveLibLabel: "Mettre aussi à jour un stock enregistré :",
        applyCutSaveLibNone: "Projet courant uniquement (ne pas modifier la bibliothèque)",
        applyCutConfirm: "Appliquer",
        applyCutDoneToast: "Stock mis à jour après découpe",
        stockSaveModalTitle: "Enregistrer un stock de bois",
        stockSaveNameLabel: "Nom du stock",
        stockSavePlaceholder: "Ex. Panneaux atelier, Pin massif raboté, Chutes CP 18 mm",
        stockSavePlaceholder1D: "Ex. Tasseaux 45×45 2,40 m, Plinthes chêne",
        stockSaveUpdate: "Mettre à jour le stock sélectionné",
        stockSaveAsNew: "Enregistrer comme nouveau stock",
        stockSavedToast: "Stock enregistré dans la bibliothèque",
        stockLoadedToast: "Stock enregistré chargé dans le projet",
        stockAppendedToast: "Stock ajouté au projet en cours",
        stockClearedToast: "Stock du projet remis à zéro (vos stocks enregistrés sont conservés)",
        stockDeletedToast: "Stock supprimé",
        stockRenamedToast: "Stock renommé",
        stockEmptyWarn: "Ajoutez au moins un élément en stock avant d'enregistrer.",
        stockNameReqWarn: "Veuillez saisir un nom pour ce stock.",
        stocksModalTitle: "Bibliothèque de stocks bois",
        stocksModalEmpty: "Aucun stock enregistré pour le moment. Saisissez vos panneaux, planches massif, tasseaux ou chutes puis cliquez sur « Sauver stock » pour les rappeler sur vos prochains projets.",
        projectsModalTitle: "Projets enregistrés",
        projectsModalEmpty: "Aucun projet enregistré pour le moment. Cliquez sur « Enregistrer » (Ctrl/Cmd+S) pour conserver vos projets et les rouvrir ou les dupliquer comme base.",
        projectsSaveAs: "Enregistrer sous...",
        projectsSaveAsPlaceholder: "Nom de la copie du projet",
        projectsSearchPlaceholder: "Filtrer les projets...",
        projectsOpen: "Ouvrir",
        projectsDuplicate: "Dupliquer comme base",
        projectsRename: "Renommer",
        projectsDelete: "Supprimer",
        projectsConfirmDelete: "Confirmer ?",
        projectsActiveTag: "Ouvert",
        projectsSavedToast: "Projet enregistré",
        projectsOpenedToast: "Projet ouvert",
        projectsDuplicatedToast: "Copie ouverte comme nouveau projet (original intact)",
        projectsDeletedToast: "Projet supprimé",
        projectsRenamedToast: "Projet renommé",
        projectsDirLabel: "Dossier local :",
        projectsBrowserHint: "Stockés localement dans votre navigateur. Exportez en .json pour sauvegarder un fichier.",
        partsTitle: "Pièces à découper",
        partsTitle1D: "Pièces linéaires à débiter",
        addPart: "+ Pièce",
        pasteCsv: "Coller CSV",
        colName: "Nom",
        colLen: "Longueur",
        colWid: "Largeur",
        colQty: "Qté",
        colPrice: "Prix",
        colGrain: "Fil",
        colFlags: "Options",
        colBanding: "Chants",
        grainFreeLabel: "↻ Libre",
        grainLengthLabel: "↔ Fil L",
        grainWidthLabel: "↕ Fil l",
        grainFreeTip: "Fil libre : rotation 90° autorisée pour optimiser la découpe (cliquer pour verrouiller le fil)",
        grainLengthTip: "Fil dans la Longueur : la longueur de la pièce suit le fil du panneau (cliquer pour basculer sur Largeur)",
        grainWidthTip: "Fil dans la Largeur : la pièce est pivotée à 90° pour que sa largeur suive le fil du panneau (cliquer pour libérer)",
        grainTip: "Panneau ou planche avec sens du fil (le long de la longueur)",
        offcutTip: "Chute existante en stock (utilisée en priorité)",
        dupTip: "Dupliquer",
        delTip: "Supprimer",
        qtyTip: "0 ou vide = stock illimité",
        mathTip: "Calculs directs acceptés : ex. 800 - 36 ou (1200 - 3*18) / 2",
        unlimited: "∞",
        kpiSheets: "Panneaux",
        kpiBars: "Barres",
        kpiEff: "Rendement",
        kpiCost: "Coût matière",
        kpiBanding: "Chants à plaquer",
        kpiCuts: "Coupes traversantes",
        kpiCuts1D: "Coupes",
        kpiOffcuts: "Chutes exploitables",
        freshLabel: "neuf",
        offcutLabel: "chute",
        viewOverlays: "Affichage",
        showCuts: "Traits de coupe",
        showOffcuts: "Chutes",
        showBanding: "Chants",
        showGrain: "Sens du fil",
        unplacedTitle: "Certaines pièces n'ont pas pu être placées",
        emptyState: "Ajoutez au moins un panneau ou une planche en stock et une pièce pour générer un plan.",
        emptyState1D: "Ajoutez au moins une barre ou un tasseau en stock et une pièce pour générer un plan 1D.",
        sheetLabel: "Panneau",
        barLabel: "Barre",
        downloadDxf: "DXF",
        addOffcutsBtn: "+ Ajouter les chutes au stock",
        addOffcut1DBtn: "+ Ajouter la chute au stock",
        cutSeqTab: "Ordre de coupe",
        partsTab: "Pièces",
        partsTab1D: "Pièces sur barre",
        offcutsTab: "Chutes",
        cutColIdx: "#",
        cutColDir: "Coupe",
        cutColFence: "Réglage guide",
        cutColStop1D: "Butée / Longueur",
        cutColPos1D: "Position sur barre",
        cutColSpan: "Longueur",
        cutColPanel: "Sous-panneau",
        cutHoriz: "Long. (H)",
        cutVert: "Trans. (V)",
        cutTrim: "Délign.",
        cutTrimTop: "Délign. haut",
        cutTrimBottom: "Délign. bas",
        cutTrimLeft: "Délign. gauche",
        cutTrimRight: "Délign. droit",
        cutTrimStart1D: "Affranch. gauche",
        cutTrimEnd1D: "Affranch. droit",
        hoverHint: "Cliquez sur une coupe pour la verrouiller sur le plan, ou utilisez ← / → juste sous le panneau.",
        stepperIdle: "Parcourir les coupes :",
        stepperCut: "Coupe",
        stepperFence: "Guide",
        stepperPrev: "Coupe précédente",
        stepperNext: "Coupe suivante",
        stepperClear: "Effacer",
        reusableTag: "Réutilisable",
        scrapTag: "Perte",
        rotatedTag: "Pivotée",
        csvModalTitle: "Coller des pièces (CSV ou tableur)",
        csvModalHint: "Une pièce par ligne : Nom, Longueur, Largeur, Quantité[, Fil : libre/L/l] (virgule, point-virgule ou tabulation).",
        csvPlaceholder: "Côté, 1600, 300, 2, L\nÉtagère, 764, 285, 5\nDessus, 764, 300, 2, l",
        csvModalHint1D: "Une pièce par ligne : Nom, Longueur, Quantité (ou Longueur, Quantité ; virgule, point-virgule ou tabulation).",
        csvPlaceholder1D: "Montant, 1180, 4\nTraverse, 760, 6\nRenfort, 520, 4",
        csvCancel: "Annuler",
        csvImport: "Importer les pièces",
        csvEmptyWarn: "Aucune ligne valide détectée. Vérifiez les dimensions et le format.",
        savedToast: "Fichier .cutlist.json exporté",
        fileSavedToast: "Fichier enregistré",
        newProjectToast: "Nouveau projet vierge créé",
        offcutsAddedToast: "Chutes réutilisables ajoutées au stock",
        invalidJsonToast: "Fichier projet invalide",
        copiedToast: "Résumé copié dans le presse-papiers",
        printTitle: "Fiche de découpe atelier",
        printSummary: "Récapitulatif du projet",
        partsCount: "pièces",
        cutsCount: "coupes",
        stocksCount: "lignes",
        offcutBadge: "CHUTE",
        grainBadge: "FIL",
        proModalTitle: "CutList Bureau hors ligne (sans abonnement)",
        proModalIntro:
          "Le cœur de CutList (2D et 1D) reste gratuit, rapide et 100 % local dans votre navigateur. Une version bureau hors ligne autonome (Windows, Linux, macOS) inclut :",
        proItems: [
          "Application bureau 100 % hors ligne (Windows, Linux, macOS) avec moteur natif Rust",
          "Enregistrement local sur disque de vos projets et de vos stocks bois nommés (panneaux, massif, tasseaux, chutes)",
          "Export PDF vectoriel direct très léger, ordre de coupe pas-à-pas et export DXF",
          "Sans compte et sans abonnement, vos fichiers restent en .json lisible sur votre ordinateur",
        ],
        proModalCta: "Il vous manque une fonction précise à l'atelier ? Partagez votre retour via le bouton Avis.",
        feedbackModalTitle: "Votre avis compte",
        feedbackModalBody:
          "CutList est développé de façon indépendante pour de vrais ateliers. Qu'est-ce qui vous a gêné ou quelle fonction manque pour votre prochain meuble ?",
        copySummaryBtn: "Copier le résumé du projet",
        closeBtn: "Fermer",
        okBtn: "Valider",
        cancelBtn: "Annuler",
        defaultNewName: "Nouveau projet",
        defaultNewName1D: "Nouveau débit 1D",
        defaultNewSheet: "Contreplaqué 18 mm",
        defaultNewBar1D: "Tasseau 45×45 (2,40 m)",
        defaultNewPart: "Pièce 1",
        defaultNewPart1D: "Montant 1",
        copySuffix: "(copie)",
        storageErrPrefix: "Erreur de stockage :",
        solverErrPrefix: "Erreur du solveur :",
      },
    };

    const UNPLACED_FR = {
      "No stock sheets configured": "Aucun panneau ou planche en stock configuré",
      "Stock sheet quantity exhausted": "Quantité de panneaux ou planches en stock épuisée",
      "Exceeds sheet length along locked grain direction": "Dépasse la longueur du panneau dans le sens du fil verrouillé",
      "Exceeds sheet dimensions along locked grain direction": "Dépasse les dimensions utiles du panneau dans le sens du fil verrouillé",
      "Larger than usable area of all available stock sheets": "Plus grande que la zone utile de tous les panneaux disponibles",
      "Does not fit usable sheet bounds": "Ne rentre pas dans la zone utile du panneau",
      "No stock bars configured": "Aucune barre ou tasseau en stock configuré",
      "Stock bar quantity exhausted": "Quantité de barres ou tasseaux en stock épuisée",
      "Exceeds usable length of all available stock bars": "Dépasse la longueur utile de toutes les barres disponibles",
    };

    function uid(prefix) {
      return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    }

    function esc(s) {
      return String(s ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
    }

    function unitSuffixFor(unit) {
      if (unit === "imperial") return '"';
      if (unit === "cm") return "cm";
      return "mm";
    }

    function normalizeUnit(u) {
      if (u === "imperial") return "imperial";
      if (u === "cm") return "cm";
      return "metric";
    }

    function normalizeMode(m) {
      return m === "1d" ? "1d" : "2d";
    }

    function normalizeGrain(grain, canRotate) {
      if (grain === "width" || grain === "length" || grain === "free") return grain;
      return canRotate === false ? "length" : "free";
    }

    function normalizePart2D(p) {
      const grain = normalizeGrain(p.grain, p.canRotate);
      return {
        id: String(p.id || uid("part")),
        label: String(p.label || ""),
        length: Number(p.length) || 0,
        width: Number(p.width) || 0,
        qty: Math.max(1, Number(p.qty) || 1),
        canRotate: grain === "free",
        grain,
        banding: p.banding
          ? {
              top: Boolean(p.banding.top),
              bottom: Boolean(p.banding.bottom),
              left: Boolean(p.banding.left),
              right: Boolean(p.banding.right),
            }
          : { top: false, bottom: false, left: false, right: false },
      };
    }

    function normalizeStock2D(s) {
      return {
        id: String(s.id || uid(s.isOffcut ? "offcut" : "sheet")),
        label: String(s.label || ""),
        length: Number(s.length) || 0,
        width: Number(s.width) || 0,
        qty: Math.max(0, Number(s.qty) || 0),
        cost: Number(s.cost) || 0,
        hasGrain: Boolean(s.hasGrain),
        isOffcut: Boolean(s.isOffcut),
      };
    }

    function normalizeStock1D(s) {
      return {
        id: String(s.id || uid(s.isOffcut ? "offcut1d" : "bar")),
        label: String(s.label || ""),
        length: Number(s.length) || 0,
        qty: Math.max(0, Number(s.qty) || 0),
        cost: Number(s.cost) || 0,
        isOffcut: Boolean(s.isOffcut),
      };
    }

    function normalizePart1D(p) {
      return {
        id: String(p.id || uid("p1d")),
        label: String(p.label || ""),
        length: Number(p.length) || 0,
        qty: Math.max(1, Number(p.qty) || 1),
      };
    }

    function slugifyName(name) {
      return (
        String(name || "cutlist")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "cutlist"
      );
    }

    function formatByteSize(bytes, lang) {
      const kb = Math.max(1, Math.round(bytes / 1024));
      return lang === "fr" ? `${kb} Ko` : `${kb} KB`;
    }

    function formatIsoDate(iso, lang) {
      if (!iso) return "";
      try {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return iso;
        return d.toLocaleString(lang === "fr" ? "fr-FR" : "en-US", {
          year: "numeric",
          month: "short",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        });
      } catch (_) {
        return iso;
      }
    }

    async function downloadText(filename, content, mime) {
      if (globalThis.__CUTLIST_EXPORT__ && typeof globalThis.__CUTLIST_EXPORT__.saveTextFile === "function") {
        const savedPath = await globalThis.__CUTLIST_EXPORT__.saveTextFile(filename, content);
        return { desktop: true, path: String(savedPath || filename) };
      }
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return { desktop: false, path: filename };
    }

    // =============================================================================
    // Default browser `localStorage` persistence backend (used by Web `Main.purs`)
    // =============================================================================

    function readBucket(storageKey) {
      try {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === "object" ? parsed : {};
      } catch (_) {
        return {};
      }
    }

    function writeBucket(storageKey, mapObj) {
      localStorage.setItem(storageKey, JSON.stringify(mapObj));
    }

    function listBucketEntries(storageKey) {
      const bucket = readBucket(storageKey);
      return Object.values(bucket)
        .map((item) => ({
          id: String(item.id || ""),
          name: String(item.name || ""),
          updatedAt: String(item.updatedAt || ""),
          summary: String(item.summary || ""),
        }))
        .filter((e) => e.id.length > 0)
        .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
    }

    function loadBucketEntry(storageKey, id) {
      const bucket = readBucket(storageKey);
      const item = bucket[id];
      if (!item) {
        return {
          found: false,
          entry: { id: "", name: "", updatedAt: "", summary: "" },
          payload: "",
        };
      }
      return {
        found: true,
        entry: {
          id: String(item.id || id),
          name: String(item.name || ""),
          updatedAt: String(item.updatedAt || ""),
          summary: String(item.summary || ""),
        },
        payload: String(item.payload || ""),
      };
    }

    function saveBucketEntry(storageKey, prefix, inp) {
      const bucket = readBucket(storageKey);
      const id = inp.id && inp.id.trim().length > 0 ? inp.id.trim() : uid(prefix);
      const updatedAt = new Date().toISOString();
      const entry = {
        id,
        name: String(inp.name || "").trim() || id,
        updatedAt,
        summary: String(inp.summary || ""),
      };
      bucket[id] = { ...entry, payload: String(inp.payload || "") };
      writeBucket(storageKey, bucket);
      return entry;
    }

    function deleteBucketEntry(storageKey, id) {
      const bucket = readBucket(storageKey);
      if (!(id in bucket)) return false;
      delete bucket[id];
      writeBucket(storageKey, bucket);
      return true;
    }

    const makeBrowserStorage = () => ({
      listProjects: (onOk) => (onErr) => () => {
        try {
          onOk(listBucketEntries(PROJECTS_KEY))();
        } catch (e) {
          onErr(String(e))();
        }
      },
      loadProject: (id) => (onOk) => (onErr) => () => {
        try {
          onOk(loadBucketEntry(PROJECTS_KEY, id))();
        } catch (e) {
          onErr(String(e))();
        }
      },
      saveProject: (inp) => (onOk) => (onErr) => () => {
        try {
          onOk(saveBucketEntry(PROJECTS_KEY, "proj", inp))();
        } catch (e) {
          onErr(String(e))();
        }
      },
      deleteProject: (id) => (onOk) => (onErr) => () => {
        try {
          onOk(deleteBucketEntry(PROJECTS_KEY, id))();
        } catch (e) {
          onErr(String(e))();
        }
      },
      listStocks: (onOk) => (onErr) => () => {
        try {
          onOk(listBucketEntries(STOCKS_KEY))();
        } catch (e) {
          onErr(String(e))();
        }
      },
      loadStock: (id) => (onOk) => (onErr) => () => {
        try {
          onOk(loadBucketEntry(STOCKS_KEY, id))();
        } catch (e) {
          onErr(String(e))();
        }
      },
      saveStock: (inp) => (onOk) => (onErr) => () => {
        try {
          onOk(saveBucketEntry(STOCKS_KEY, "stk", inp))();
        } catch (e) {
          onErr(String(e))();
        }
      },
      deleteStock: (id) => (onOk) => (onErr) => () => {
        try {
          onOk(deleteBucketEntry(STOCKS_KEY, id))();
        } catch (e) {
          onErr(String(e))();
        }
      },
      getDataDir: (onOk) => (_onErr) => () => {
        onOk("")();
      },
    });

    // =============================================================================
    // Shared CutList UI (mounts identically on Web and Desktop)
    // =============================================================================

    const mountApp = (api) => () => {
      if (typeof document === "undefined") {
        return;
      }

      const callCompute = (inp) =>
        new Promise((resolve, reject) => {
          api.computePlanAsync(inp)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
        });

      const callCompute1D = (inp) =>
        new Promise((resolve, reject) => {
          api.computePlan1DAsync(inp)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
        });

      const callExportPdf2D = (inp, lang, projectName) =>
        new Promise((resolve, reject) => {
          api.exportPdf2DAsync(inp)(lang)(projectName)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
        });

      const callExportPdf1D = (inp, lang, projectName) =>
        new Promise((resolve, reject) => {
          api.exportPdf1DAsync(inp)(lang)(projectName)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
        });

      const store = {
        listProjects: () =>
          new Promise((resolve, reject) => {
            api.storage.listProjects((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
          }),
        loadProject: (id) =>
          new Promise((resolve, reject) => {
            api.storage.loadProject(id)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
          }),
        saveProject: (inp) =>
          new Promise((resolve, reject) => {
            api.storage.saveProject(inp)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
          }),
        deleteProject: (id) =>
          new Promise((resolve, reject) => {
            api.storage.deleteProject(id)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
          }),
        listStocks: () =>
          new Promise((resolve, reject) => {
            api.storage.listStocks((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
          }),
        loadStock: (id) =>
          new Promise((resolve, reject) => {
            api.storage.loadStock(id)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
          }),
        saveStock: (inp) =>
          new Promise((resolve, reject) => {
            api.storage.saveStock(inp)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
          }),
        deleteStock: (id) =>
          new Promise((resolve, reject) => {
            api.storage.deleteStock(id)((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
          }),
        getDataDir: () =>
          new Promise((resolve, reject) => {
            api.storage.getDataDir((res) => () => resolve(res))((err) => () => reject(new Error(err)))();
          }),
      };

      const presets = api.getPresets(undefined);
      const presets1d = api.getPresets1D(undefined);

      function default1DBlock(unit) {
        const base = presets1d[0];
        if (base) {
          return {
            settings1d: { ...base.settings },
            stocks1d: base.stocks.map(normalizeStock1D),
            parts1d: base.parts.map(normalizePart1D),
          };
        }
        const isImp = unit === "imperial";
        return {
          settings1d: {
            kerf: 32,
            trim: 0,
            trimOffcuts: false,
            minOffcutDim: isImp ? 3048 : 3000,
          },
          stocks1d: [
            {
              id: uid("bar"),
              label: isImp ? '2x4 Stud 8ft' : "Tasseau 45×45 (2,40 m)",
              length: isImp ? 24384 : 24000,
              qty: 0,
              cost: 6,
              isOffcut: false,
            },
          ],
          parts1d: [
            {
              id: uid("p1d"),
              label: "Piece 1",
              length: isImp ? 9144 : 11800,
              qty: 4,
            },
          ],
        };
      }

      function presetToState(preset, lang, prev1d) {
        const d1 = prev1d || default1DBlock(normalizeUnit(preset.unit));
        return {
          mode: "2d",
          lang: lang || "en",
          unit: normalizeUnit(preset.unit),
          projectName: lang === "fr" ? preset.nameFr : preset.nameEn,
          activeProjectId: "",
          activeStockId: "",
          dirty: false,
          settings: { ...preset.settings },
          stocks: preset.stocks.map(normalizeStock2D),
          parts: preset.parts.map(normalizePart2D),
          settings1d: { ...d1.settings1d },
          stocks1d: d1.stocks1d.map(normalizeStock1D),
          parts1d: d1.parts1d.map(normalizePart1D),
          render: {
            showCuts: true,
            showOffcuts: true,
            showBanding: true,
            showGrain: true,
          },
          activeTabs: {},
          activeTabs1d: {},
          selectedCuts: {},
        };
      }

      function preset1DToState(preset, lang, prevState) {
        const unit = normalizeUnit(preset.unit);
        return {
          mode: "1d",
          lang: lang || "en",
          unit,
          projectName: lang === "fr" ? preset.nameFr : preset.nameEn,
          activeProjectId: "",
          activeStockId: "",
          dirty: false,
          settings: prevState?.settings ? { ...prevState.settings } : { ...presets[0].settings },
          stocks: prevState?.stocks ? prevState.stocks.map(normalizeStock2D) : presets[0].stocks.map(normalizeStock2D),
          parts: prevState?.parts ? prevState.parts.map(normalizePart2D) : presets[0].parts.map(normalizePart2D),
          settings1d: { ...preset.settings },
          stocks1d: preset.stocks.map(normalizeStock1D),
          parts1d: preset.parts.map(normalizePart1D),
          render: prevState?.render || {
            showCuts: true,
            showOffcuts: true,
            showBanding: true,
            showGrain: true,
          },
          activeTabs: {},
          activeTabs1d: {},
          selectedCuts: {},
        };
      }

      function blankProjectState(lang, unit, mode) {
        const isImp = unit === "imperial";
        const dict = I18N[lang] || I18N.en;
        const m = normalizeMode(mode);
        return {
          mode: m,
          lang,
          unit,
          projectName: m === "1d" ? dict.defaultNewName1D : dict.defaultNewName,
          activeProjectId: "",
          activeStockId: "",
          dirty: true,
          settings: {
            kerf: 32,
            trim: 0,
            trimOffcuts: false,
            minOffcutDim: isImp ? 1524 : 1500,
            prioritizeCutSimplicity: false,
          },
          stocks: [
            {
              id: uid("sheet"),
              label: isImp ? 'Plywood 3/4" (4x8)' : dict.defaultNewSheet,
              length: isImp ? 24384 : 24400,
              width: isImp ? 12192 : 12200,
              qty: 0,
              cost: 60,
              hasGrain: true,
              isOffcut: false,
            },
          ],
          parts: [
            {
              id: uid("part"),
              label: dict.defaultNewPart,
              length: isImp ? 6096 : 8000,
              width: isImp ? 3048 : 4000,
              qty: 2,
              canRotate: true,
              grain: "free",
              banding: { top: false, bottom: false, left: false, right: false },
            },
          ],
          settings1d: {
            kerf: 32,
            trim: 0,
            trimOffcuts: false,
            minOffcutDim: isImp ? 3048 : 3000,
          },
          stocks1d: [
            {
              id: uid("bar"),
              label: isImp ? '2x4 Stud 8ft' : dict.defaultNewBar1D,
              length: isImp ? 24384 : 24000,
              qty: 0,
              cost: 6,
              isOffcut: false,
            },
          ],
          parts1d: [
            {
              id: uid("p1d"),
              label: dict.defaultNewPart1D,
              length: isImp ? 9144 : 10000,
              qty: 4,
            },
          ],
          render: {
            showCuts: true,
            showOffcuts: true,
            showBanding: true,
            showGrain: true,
          },
          activeTabs: {},
          activeTabs1d: {},
          selectedCuts: {},
        };
      }

      function loadInitialState() {
        const defaultLang = (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.stocks) && Array.isArray(parsed.parts) && parsed.settings) {
              const unit = normalizeUnit(parsed.unit);
              const d1 = default1DBlock(unit);
              return {
                mode: normalizeMode(parsed.mode),
                lang: parsed.lang === "fr" ? "fr" : "en",
                unit,
                projectName: parsed.projectName || (parsed.lang === "fr" ? "Mon projet" : "My Cutlist"),
                activeProjectId: typeof parsed.activeProjectId === "string" ? parsed.activeProjectId : "",
                activeStockId: typeof parsed.activeStockId === "string" ? parsed.activeStockId : "",
                dirty: false,
                settings: parsed.settings,
                stocks: parsed.stocks.map(normalizeStock2D),
                parts: parsed.parts.map(normalizePart2D),
                settings1d: parsed.settings1d ? { ...d1.settings1d, ...parsed.settings1d } : d1.settings1d,
                stocks1d: Array.isArray(parsed.stocks1d) ? parsed.stocks1d.map(normalizeStock1D) : d1.stocks1d,
                parts1d: Array.isArray(parsed.parts1d) ? parsed.parts1d.map(normalizePart1D) : d1.parts1d,
                render: parsed.render || { showCuts: true, showOffcuts: true, showBanding: true, showGrain: true },
                activeTabs: {},
                activeTabs1d: {},
                selectedCuts: {},
              };
            }
          }
        } catch (_) {
          // Ignore corrupt storage
        }
        return presetToState(presets[0], defaultLang);
      }

      let state = loadInitialState();
      let lastResult = null;
      let lastResult1D = null;
      let lastSolveMs = 0;
      let solveSeq = 0;
      let savedProjects = [];
      let savedStocks = [];
      let dataDir = "";

      const t = (key) => (I18N[state.lang] || I18N.en)[key] || key;

      function translateReason(reason) {
        if (state.lang === "fr" && UNPLACED_FR[reason]) {
          return UNPLACED_FR[reason];
        }
        return reason;
      }

      function markDirty() {
        if (!state.dirty) {
          state.dirty = true;
          updateSaveButtonBadge();
        }
      }

      function updateSaveButtonBadge() {
        const btn = document.getElementById("btn-save-project");
        if (btn) {
          btn.textContent = `${t("saveProject")}${state.dirty ? " •" : ""}`;
          btn.classList.toggle("is-dirty", Boolean(state.dirty));
        }
        const projBtn = document.getElementById("btn-open-projects");
        if (projBtn) {
          projBtn.textContent = `${t("projectsBtn")} (${savedProjects.length})`;
        }
      }

      function persistState() {
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              mode: state.mode,
              lang: state.lang,
              unit: state.unit,
              projectName: state.projectName,
              activeProjectId: state.activeProjectId,
              activeStockId: state.activeStockId,
              settings: state.settings,
              stocks: state.stocks,
              parts: state.parts,
              settings1d: state.settings1d,
              stocks1d: state.stocks1d,
              parts1d: state.parts1d,
              render: state.render,
            })
          );
        } catch (_) {
          // Ignore storage quota errors
        }
      }

      function showToast(msg) {
        const el = document.getElementById("toast");
        if (!el) return;
        el.textContent = msg;
        el.classList.add("visible");
        clearTimeout(el._timer);
        el._timer = setTimeout(() => el.classList.remove("visible"), 3000);
      }

      function currentSolveInput() {
        return {
          unit: state.unit,
          settings: state.settings,
          stocks: state.stocks.map(normalizeStock2D),
          parts: state.parts.map(normalizePart2D),
          render: {
            ...state.render,
            trimPrefix: state.lang === "fr" ? "D" : "T",
          },
        };
      }

      function currentSolve1DInput() {
        return {
          unit: state.unit,
          trimPrefix: state.lang === "fr" ? "D" : "T",
          settings: state.settings1d,
          stocks: state.stocks1d.map(normalizeStock1D),
          parts: state.parts1d.map(normalizePart1D),
        };
      }

      function buildProjectSummary() {
        if (state.mode === "1d") {
          const totalParts = state.parts1d.reduce((acc, p) => acc + Math.max(0, Number(p.qty) || 0), 0);
          return `1D · ${totalParts} ${t("partsCount")} · ${state.stocks1d.length} ${t("stocksCount")}`;
        }
        const totalParts = state.parts.reduce((acc, p) => acc + Math.max(0, Number(p.qty) || 0), 0);
        const totalStocks = state.stocks.length;
        return `${totalParts} ${t("partsCount")} · ${totalStocks} ${t("stocksCount")}`;
      }

      function buildStockSummary(stocks, mode) {
        const offcuts = stocks.filter((s) => s.isOffcut).length;
        const sheets = stocks.length - offcuts;
        const prefix = mode === "1d" ? "1D · " : "";
        if (offcuts > 0 && sheets > 0) {
          return `${prefix}${sheets} + ${offcuts} ${t("offcutLabel")}`;
        }
        if (offcuts > 0) {
          return `${prefix}${offcuts} ${t("offcutLabel")}`;
        }
        return `${prefix}${sheets} ${t("stocksCount")}`;
      }

      function serializeProjectPayload() {
        return JSON.stringify(
          {
            version: 1,
            mode: state.mode,
            projectName: state.projectName,
            unit: state.unit,
            settings: state.settings,
            stocks: state.stocks,
            parts: state.parts,
            settings1d: state.settings1d,
            stocks1d: state.stocks1d,
            parts1d: state.parts1d,
          },
          null,
          2
        );
      }

      function serializeStockPayload(name, stocks, mode) {
        return JSON.stringify(
          {
            version: 1,
            mode: normalizeMode(mode),
            name,
            unit: state.unit,
            stocks,
          },
          null,
          2
        );
      }

      function cloneStocksFreshIds(stocks) {
        return stocks.map((s) => ({
          id: uid(s.isOffcut ? "offcut" : "sheet"),
          label: String(s.label || ""),
          length: Number(s.length) || 0,
          width: Number(s.width) || 0,
          qty: Number(s.qty) || 0,
          cost: Number(s.cost) || 0,
          hasGrain: Boolean(s.hasGrain),
          isOffcut: Boolean(s.isOffcut),
        }));
      }

      function cloneStocks1DFreshIds(stocks) {
        return stocks.map((s) => ({
          id: uid(s.isOffcut ? "offcut1d" : "bar"),
          label: String(s.label || ""),
          length: Number(s.length) || 0,
          qty: Number(s.qty) || 0,
          cost: Number(s.cost) || 0,
          isOffcut: Boolean(s.isOffcut),
        }));
      }

      function grainVisual(grain) {
        if (grain === "length") {
          return { cls: "grain-btn grain-len", label: t("grainLengthLabel"), tip: t("grainLengthTip") };
        }
        if (grain === "width") {
          return { cls: "grain-btn grain-wid", label: t("grainWidthLabel"), tip: t("grainWidthTip") };
        }
        return { cls: "grain-btn", label: t("grainFreeLabel"), tip: t("grainFreeTip") };
      }

      function nextGrainState(cur) {
        if (cur === "free") return "length";
        if (cur === "length") return "width";
        return "free";
      }

      function cutStepBadge(c) {
        if (c.isTrim) {
          return `${state.lang === "fr" ? "D" : "T"}${c.seqNum}`;
        }
        return `#${c.seqNum}`;
      }

      function cutKindLabel(c) {
        if (c.isTrim) {
          if (c.seqNum === 1) return t("cutTrimTop");
          if (c.seqNum === 2) return t("cutTrimBottom");
          if (c.seqNum === 3) return t("cutTrimLeft");
          if (c.seqNum === 4) return t("cutTrimRight");
          return t("cutTrim");
        }
        return c.orientation === "horizontal" ? t("cutHoriz") : t("cutVert");
      }

      async function refreshLibraries() {
        try {
          const [projs, stks, dir] = await Promise.all([
            store.listProjects(),
            store.listStocks(),
            store.getDataDir(),
          ]);
          savedProjects = Array.isArray(projs) ? projs : [];
          savedStocks = Array.isArray(stks) ? stks : [];
          dataDir = typeof dir === "string" ? dir : "";
          if (state.activeStockId && !savedStocks.some((s) => s.id === state.activeStockId)) {
            state.activeStockId = "";
          }
          if (state.activeProjectId && !savedProjects.some((p) => p.id === state.activeProjectId)) {
            state.activeProjectId = "";
          }
          updateSaveButtonBadge();
          renderStockLibraryBar();
        } catch (err) {
          showToast(`${t("storageErrPrefix")} ${err.message}`);
        }
      }

      async function saveCurrentProject(asNewName) {
        const targetName =
          typeof asNewName === "string" && asNewName.trim().length > 0
            ? asNewName.trim()
            : (state.projectName || "").trim() || t("defaultNewName");
        const targetId = typeof asNewName === "string" ? "" : state.activeProjectId || "";
        state.projectName = targetName;
        try {
          const saved = await store.saveProject({
            id: targetId,
            name: targetName,
            summary: buildProjectSummary(),
            payload: serializeProjectPayload(),
          });
          state.activeProjectId = saved.id;
          state.dirty = false;
          persistState();
          savedProjects = await store.listProjects();
          renderHeader();
          showToast(`${t("projectsSavedToast")} : ${saved.name}`);
          return saved;
        } catch (err) {
          showToast(`${t("storageErrPrefix")} ${err.message}`);
          return null;
        }
      }

      async function openSavedProject(id, asCopy) {
        try {
          const loaded = await store.loadProject(id);
          if (!loaded || !loaded.found) {
            showToast(t("invalidJsonToast"));
            return false;
          }
          const data = JSON.parse(loaded.payload);
          const has2d = Array.isArray(data.stocks) && Array.isArray(data.parts);
          const has1d = Array.isArray(data.stocks1d) && Array.isArray(data.parts1d);
          if (!has2d && !has1d) {
            throw new Error("Invalid project payload");
          }
          const baseName = loaded.entry.name || data.projectName || t("defaultNewName");
          state.mode = normalizeMode(data.mode || (has1d && !has2d ? "1d" : "2d"));
          state.unit = normalizeUnit(data.unit);
          state.projectName = asCopy ? `${baseName} ${t("copySuffix")}` : baseName;
          state.activeProjectId = asCopy ? "" : loaded.entry.id;
          state.activeStockId = "";
          state.dirty = Boolean(asCopy);
          if (data.settings) {
            state.settings = { ...state.settings, ...data.settings };
          }
          if (has2d) {
            state.stocks = data.stocks.map(normalizeStock2D);
            state.parts = data.parts.map(normalizePart2D);
          }
          if (data.settings1d) {
            state.settings1d = { ...state.settings1d, ...data.settings1d };
          }
          if (has1d) {
            state.stocks1d = data.stocks1d.map(normalizeStock1D);
            state.parts1d = data.parts1d.map(normalizePart1D);
          }
          state.selectedCuts = {};
          state.activeTabs = {};
          state.activeTabs1d = {};
          renderAll();
          showToast(asCopy ? t("projectsDuplicatedToast") : `${t("projectsOpenedToast")} : ${state.projectName}`);
          return true;
        } catch (_) {
          showToast(t("invalidJsonToast"));
          return false;
        }
      }

      async function loadSavedStockIntoProject(stockId, mode) {
        if (!stockId) return false;
        try {
          const loaded = await store.loadStock(stockId);
          if (!loaded || !loaded.found) return false;
          const data = JSON.parse(loaded.payload);
          if (!Array.isArray(data.stocks)) return false;
          const savedMode = normalizeMode(data.mode);
          if (state.mode === "2d" && savedMode === "1d") {
            showToast(t("stockModeMismatchWarn"));
            return false;
          }
          if (state.mode === "1d") {
            const cloned = cloneStocks1DFreshIds(data.stocks);
            if (mode === "append") {
              state.stocks1d.push(...cloned);
              showToast(`${t("stockAppendedToast")} (${loaded.entry.name})`);
            } else {
              state.stocks1d = cloned;
              state.activeStockId = loaded.entry.id;
              showToast(`${t("stockLoadedToast")} (${loaded.entry.name})`);
            }
          } else {
            const cloned = cloneStocksFreshIds(data.stocks);
            if (mode === "append") {
              state.stocks.push(...cloned);
              showToast(`${t("stockAppendedToast")} (${loaded.entry.name})`);
            } else {
              state.stocks = cloned;
              state.activeStockId = loaded.entry.id;
              showToast(`${t("stockLoadedToast")} (${loaded.entry.name})`);
            }
          }
          markDirty();
          renderSidebar();
          recomputeAndRenderOutput();
          return true;
        } catch (err) {
          showToast(`${t("storageErrPrefix")} ${err.message}`);
          return false;
        }
      }

      function recomputeAndRenderOutput() {
        persistState();
        const mySeq = ++solveSeq;
        const t0 = performance.now();
        if (state.mode === "1d") {
          callCompute1D(currentSolve1DInput())
            .then((res) => {
              if (mySeq !== solveSeq) return;
              lastResult1D = res;
              lastSolveMs = Math.max(0.1, performance.now() - t0);
              renderOutputPane();
            })
            .catch((err) => {
              if (mySeq !== solveSeq) return;
              showToast(`${t("solverErrPrefix")} ${err.message}`);
            });
          return;
        }
        callCompute(currentSolveInput())
          .then((res) => {
            if (mySeq !== solveSeq) return;
            lastResult = res;
            lastSolveMs = Math.max(0.1, performance.now() - t0);
            renderOutputPane();
          })
          .catch((err) => {
            if (mySeq !== solveSeq) return;
            showToast(`${t("solverErrPrefix")} ${err.message}`);
          });
      }

      async function exportCurrentProjectJson() {
        const filename = `${slugifyName(state.projectName)}.cutlist.json`;
        try {
          const res = await downloadText(filename, serializeProjectPayload(), "application/json");
          showToast(res.desktop ? `${t("fileSavedToast")} : ${res.path}` : t("savedToast"));
        } catch (err) {
          showToast(`${t("storageErrPrefix")} ${err.message}`);
        }
      }

      async function exportCurrentPdf() {
        const suffix = state.mode === "1d" ? "-1d" : "";
        const filename = `${slugifyName(state.projectName)}${suffix}.pdf`;
        try {
          const pdfBytes =
            state.mode === "1d"
              ? await callExportPdf1D(currentSolve1DInput(), state.lang, state.projectName)
              : await callExportPdf2D(currentSolveInput(), state.lang, state.projectName);
          const sizeStr = formatByteSize(pdfBytes.length, state.lang);
          const res = await downloadText(filename, pdfBytes, "application/pdf");
          showToast(
            res.desktop
              ? `${t("pdfSavedToast")} (${sizeStr}) : ${res.path}`
              : `${t("pdfExportedToast")} (${sizeStr}) : ${filename}`
          );
        } catch (err) {
          showToast(`${t("pdfExportErrPrefix")} ${err.message}`);
        }
      }

      function triggerImportJsonFile() {
        const fileInput = document.getElementById("input-load-json");
        if (fileInput) {
          fileInput.value = "";
          fileInput.click();
        }
      }

      function renderHeader() {
        const el = document.getElementById("app-header");
        if (!el) return;
        const activePresets = state.mode === "1d" ? presets1d : presets;
        const presetButtons = activePresets
          .map(
            (pr) =>
              `<button class="chip-btn" data-preset="${esc(pr.id)}" title="${esc(state.lang === "fr" ? pr.descFr : pr.descEn)}">${esc(
                state.lang === "fr" ? pr.nameFr : pr.nameEn
              )}</button>`
          )
          .join("");

        const badgeText = api.isDesktop ? t("desktopBadge") : t("noAccount");

        el.innerHTML = `
          <div class="header-left">
            <div class="brand">
              <img class="brand-logo" src="./icon.svg" alt="" aria-hidden="true" width="38" height="38" />
              <div>
                <div class="brand-row">
                  <h1>CutList</h1>
                  <div class="mode-switch" role="group" aria-label="Optimization mode">
                    <button class="${state.mode === "2d" ? "active" : ""}" data-mode="2d">${esc(t("mode2d"))}</button>
                    <button class="${state.mode === "1d" ? "active" : ""}" data-mode="1d">${esc(t("mode1d"))}</button>
                  </div>
                  <input class="project-name-input" id="project-name-input" type="text" value="${esc(state.projectName)}" placeholder="${esc(
          t("projectPlaceholder")
        )}" aria-label="${esc(t("projectPlaceholder"))}" />
                </div>
                <p class="brand-sub">${esc(t("subtitle"))} · <span class="badge-soft">${esc(badgeText)}</span></p>
              </div>
            </div>
          </div>
          <div class="header-right">
            <div class="preset-group">
              <button class="chip-btn chip-new" id="btn-new-project">+ ${esc(t("newProject"))}</button>
              <span class="group-label">${esc(t("presets"))}:</span>
              ${presetButtons}
            </div>
            <div class="segmented" role="group" aria-label="Unit system">
              <button class="${state.unit === "metric" ? "active" : ""}" data-unit="metric">mm</button>
              <button class="${state.unit === "cm" ? "active" : ""}" data-unit="cm">cm</button>
              <button class="${state.unit === "imperial" ? "active" : ""}" data-unit="imperial">in</button>
            </div>
            <div class="segmented" role="group" aria-label="Language">
              <button class="${state.lang === "en" ? "active" : ""}" data-lang="en">EN</button>
              <button class="${state.lang === "fr" ? "active" : ""}" data-lang="fr">FR</button>
            </div>
            <div class="header-actions">
              <button class="btn-secondary ${state.dirty ? "is-dirty" : ""}" id="btn-save-project" title="Ctrl/Cmd+S">${esc(t("saveProject"))}${
          state.dirty ? " •" : ""
        }</button>
              <button class="btn-secondary" id="btn-open-projects">${esc(t("projectsBtn"))} (${savedProjects.length})</button>
              <button class="btn-primary" id="btn-export-pdf">${esc(t("exportPdf"))}</button>
              <button class="btn-secondary" id="btn-print">${esc(t("printBtn"))}</button>
              <button class="btn-ghost" id="btn-feedback">${esc(t("feedbackBtn"))}</button>
              ${
                api.isDesktop && globalThis.__CUTLIST_UPDATER__
                  ? `<button class="btn-ghost" id="btn-updates">${esc(t("updatesBtn"))}</button>`
                  : api.isDesktop
                  ? ""
                  : `<button class="btn-pro" id="btn-pro">${esc(t("proBtn"))}</button>`
              }
              ${isSupporter() ? "" : `<button class="btn-support" id="btn-support" title="${esc(t("supportBtnTip"))}">♥ ${esc(t("supportBtn"))}</button>`}
              <input type="file" id="input-load-json" accept=".json,application/json" hidden />
            </div>
          </div>
        `;

        el.querySelectorAll("[data-mode]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const nextMode = normalizeMode(btn.dataset.mode);
            if (nextMode === state.mode) return;
            state.mode = nextMode;
            state.activeStockId = "";
            renderAll();
          });
        });

        el.querySelector("#project-name-input")?.addEventListener("input", (ev) => {
          state.projectName = ev.target.value;
          const printHeading = document.querySelector(".print-header h1");
          if (printHeading) {
            printHeading.textContent = `${t("printTitle")} · ${state.projectName}`;
          }
          markDirty();
          persistState();
        });

        el.querySelector("#btn-new-project")?.addEventListener("click", () => {
          state = blankProjectState(state.lang, state.unit, state.mode);
          renderAll();
          showToast(t("newProjectToast"));
        });

        el.querySelectorAll("[data-preset]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (state.mode === "1d") {
              const found = presets1d.find((p) => p.id === btn.dataset.preset);
              if (found) {
                state = preset1DToState(found, state.lang, state);
                renderAll();
              }
            } else {
              const found = presets.find((p) => p.id === btn.dataset.preset);
              if (found) {
                state = presetToState(found, state.lang, {
                  settings1d: state.settings1d,
                  stocks1d: state.stocks1d,
                  parts1d: state.parts1d,
                });
                renderAll();
              }
            }
          });
        });

        el.querySelectorAll("[data-unit]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.unit = normalizeUnit(btn.dataset.unit);
            markDirty();
            renderAll();
          });
        });

        el.querySelectorAll("[data-lang]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.lang = btn.dataset.lang;
            renderAll();
          });
        });

        el.querySelector("#btn-save-project")?.addEventListener("click", () => {
          saveCurrentProject();
        });

        el.querySelector("#btn-open-projects")?.addEventListener("click", openProjectsModal);

        const fileInput = el.querySelector("#input-load-json");
        fileInput?.addEventListener("change", (ev) => {
          const file = ev.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const data = JSON.parse(String(reader.result));
              const has2d = Array.isArray(data.stocks) && Array.isArray(data.parts);
              const has1d = Array.isArray(data.stocks1d) && Array.isArray(data.parts1d);
              if (!has2d && !has1d) {
                throw new Error("Invalid");
              }
              state.mode = normalizeMode(data.mode || (has1d && !has2d ? "1d" : "2d"));
              state.unit = normalizeUnit(data.unit);
              state.projectName = data.projectName || file.name.replace(/\.cutlist\.json$/i, "").replace(/\.json$/i, "");
              state.activeProjectId = "";
              state.activeStockId = "";
              state.dirty = true;
              if (data.settings) state.settings = { ...state.settings, ...data.settings };
              if (has2d) {
                state.stocks = data.stocks.map(normalizeStock2D);
                state.parts = data.parts.map(normalizePart2D);
              }
              if (data.settings1d) state.settings1d = { ...state.settings1d, ...data.settings1d };
              if (has1d) {
                state.stocks1d = data.stocks1d.map(normalizeStock1D);
                state.parts1d = data.parts1d.map(normalizePart1D);
              }
              renderAll();
            } catch (_) {
              showToast(t("invalidJsonToast"));
            }
          };
          reader.readAsText(file);
        });

        el.querySelector("#btn-export-pdf")?.addEventListener("click", exportCurrentPdf);
        el.querySelector("#btn-print")?.addEventListener("click", () => window.print());
        el.querySelector("#btn-feedback")?.addEventListener("click", openFeedbackModal);
        el.querySelector("#btn-updates")?.addEventListener("click", openUpdatesModal);
        el.querySelector("#btn-pro")?.addEventListener("click", openProModal);
        el.querySelector("#btn-support")?.addEventListener("click", openSupportModal);
      }

      function isSupporter() {
        try {
          return localStorage.getItem(SUPPORTER_KEY) === "1";
        } catch (_) {
          return false;
        }
      }

      function markSupporter() {
        try {
          localStorage.setItem(SUPPORTER_KEY, "1");
        } catch (_) {
          // ignore storage errors
        }
      }

      function openExternalLink(url) {
        if (globalThis.__CUTLIST_EXTERNAL__ && typeof globalThis.__CUTLIST_EXTERNAL__.openUrl === "function") {
          globalThis.__CUTLIST_EXTERNAL__.openUrl(url).catch(() => {
            navigator.clipboard?.writeText(url).then(() => showToast(t("copiedToast"))).catch(() => {});
          });
          return;
        }
        if (typeof window.open === "function") {
          window.open(url, "_blank", "noopener,noreferrer");
        }
      }

      function renderStockLibraryBar() {
        const bar = document.getElementById("stock-lib-bar");
        if (!bar) return;

        const optionsHtml =
          savedStocks.length === 0
            ? `<option value="">${esc(t("stockLibEmpty"))}</option>`
            : `<option value="">${esc(t("stockLibPlaceholder"))} (${savedStocks.length})</option>` +
              savedStocks
                .map(
                  (s) =>
                    `<option value="${esc(s.id)}" ${state.activeStockId === s.id ? "selected" : ""}>${esc(s.name)}${
                      s.summary ? ` (${esc(s.summary)})` : ""
                    }</option>`
                )
                .join("");

        bar.innerHTML = `
          <div class="stock-lib-row">
            <select class="stock-lib-select" id="stock-lib-select" ${savedStocks.length === 0 ? "disabled" : ""}>
              ${optionsHtml}
            </select>
            <button class="btn-mini" id="btn-stock-load" title="${esc(t("stockLoadTip"))}" ${savedStocks.length === 0 ? "disabled" : ""}>${esc(
          t("stockLoad")
        )}</button>
            <button class="btn-mini" id="btn-stock-append" title="${esc(t("stockAppendTip"))}" ${savedStocks.length === 0 ? "disabled" : ""}>+</button>
          </div>
          <div class="stock-lib-actions">
            <button class="btn-mini btn-mini-accent" id="btn-stock-save">${esc(t("stockSaveBtn"))}</button>
            <button class="btn-mini" id="btn-stock-reset" title="${esc(t("stockResetTip"))}">${esc(t("stockResetBtn"))}</button>
            <button class="btn-mini" id="btn-stock-manage">${esc(t("stockManageBtn"))} (${savedStocks.length})</button>
          </div>
        `;

        const sel = bar.querySelector("#stock-lib-select");
        const getSelectedId = () => sel?.value || "";

        bar.querySelector("#btn-stock-load")?.addEventListener("click", () => {
          const id = getSelectedId();
          if (id) loadSavedStockIntoProject(id, "replace");
        });

        bar.querySelector("#btn-stock-append")?.addEventListener("click", () => {
          const id = getSelectedId();
          if (id) loadSavedStockIntoProject(id, "append");
        });

        bar.querySelector("#btn-stock-save")?.addEventListener("click", openSaveStockModal);

        bar.querySelector("#btn-stock-reset")?.addEventListener("click", () => {
          if (state.mode === "1d") {
            state.stocks1d = [];
          } else {
            state.stocks = [];
          }
          state.activeStockId = "";
          markDirty();
          renderSidebar();
          recomputeAndRenderOutput();
          showToast(t("stockClearedToast"));
        });

        bar.querySelector("#btn-stock-manage")?.addEventListener("click", openManageStocksModal);
      }

      function renderSidebar1D(el) {
        const unitSuffix = unitSuffixFor(state.unit);
        const fBare = (d) => api.formatDimBare(state.unit)(d);

        const stockRows = state.stocks1d
          .map(
            (s, idx) => `
          <tr data-stock1d-idx="${idx}" class="${s.isOffcut ? "row-offcut" : ""}">
            <td><input class="in-text" type="text" data-sf1d="label" value="${esc(s.label)}" /></td>
            <td><input class="in-dim" type="text" data-sf1d="length" value="${esc(fBare(s.length))}" title="${esc(t("mathTip"))}" /></td>
            <td><input class="in-qty" type="number" min="0" data-sf1d="qty" value="${s.qty > 0 ? s.qty : ""}" placeholder="${esc(t("unlimited"))}" title="${esc(
              t("qtyTip")
            )}" /></td>
            <td><input class="in-cost" type="number" min="0" step="0.5" data-sf1d="cost" value="${s.cost}" /></td>
            <td class="cell-actions">
              <button class="icon-toggle ${s.isOffcut ? "on-green" : ""}" data-s1dtoggle="isOffcut" title="${esc(t("offcutTip"))}">♻</button>
              <button class="icon-del" data-s1ddel="${idx}" title="${esc(t("delTip"))}">×</button>
            </td>
          </tr>
        `
          )
          .join("");

        const partRows = state.parts1d
          .map(
            (p, idx) => `
          <tr data-part1d-idx="${idx}">
            <td><input class="in-text" type="text" data-pf1d="label" value="${esc(p.label)}" /></td>
            <td><input class="in-dim" type="text" data-pf1d="length" value="${esc(fBare(p.length))}" title="${esc(t("mathTip"))}" /></td>
            <td><input class="in-qty" type="number" min="1" data-pf1d="qty" value="${p.qty}" /></td>
            <td class="cell-actions">
              <button class="icon-dup" data-p1ddup="${idx}" title="${esc(t("dupTip"))}">⧉</button>
              <button class="icon-del" data-p1ddel="${idx}" title="${esc(t("delTip"))}">×</button>
            </td>
          </tr>
        `
          )
          .join("");

        el.innerHTML = `
          <section class="panel-card">
            <div class="card-head">
              <h2>${esc(t("shopSettings1D"))}</h2>
            </div>
            <div class="settings-grid">
              <label>
                <span>${esc(t("kerf"))} (${unitSuffix})</span>
                <input class="in-dim" type="text" id="set1d-kerf" value="${esc(fBare(state.settings1d.kerf))}" />
              </label>
              <label>
                <span>${esc(t("trim1d"))} (${unitSuffix})</span>
                <input class="in-dim" type="text" id="set1d-trim" value="${esc(fBare(state.settings1d.trim))}" />
              </label>
              <label title="${esc(t("minOffcut1dTip"))}">
                <span>${esc(t("minOffcut"))} (${unitSuffix})</span>
                <input class="in-dim" type="text" id="set1d-min-offcut" value="${esc(fBare(state.settings1d.minOffcutDim))}" title="${esc(
          t("minOffcut1dTip")
        )}" />
              </label>
            </div>
          </section>

          <section class="panel-card">
            <div class="card-head">
              <h2>${esc(t("stockTitle1D"))}</h2>
              <div class="head-btns">
                <button class="btn-mini" id="btn-add-bar1d">${esc(t("addBar1D"))}</button>
                <button class="btn-mini btn-mini-green" id="btn-add-offcut1d">${esc(t("addOffcut"))}</button>
              </div>
            </div>
            <div class="stock-lib-bar" id="stock-lib-bar"></div>
            <div class="table-wrap">
              <table class="edit-table">
                <thead>
                  <tr>
                    <th>${esc(t("colName"))}</th>
                    <th>${esc(t("colLen"))}</th>
                    <th>${esc(t("colQty"))}</th>
                    <th>${esc(t("colPrice"))}</th>
                    <th>${esc(t("colFlags"))}</th>
                  </tr>
                </thead>
                <tbody>${stockRows}</tbody>
              </table>
            </div>
          </section>

          <section class="panel-card">
            <div class="card-head">
              <h2>${esc(t("partsTitle1D"))}</h2>
              <div class="head-btns">
                <button class="btn-mini" id="btn-paste-csv">${esc(t("pasteCsv"))}</button>
                <button class="btn-mini btn-mini-accent" id="btn-add-part1d">${esc(t("addPart"))}</button>
              </div>
            </div>
            <div class="table-wrap">
              <table class="edit-table">
                <thead>
                  <tr>
                    <th>${esc(t("colName"))}</th>
                    <th>${esc(t("colLen"))}</th>
                    <th>${esc(t("colQty"))}</th>
                    <th>${esc(t("colFlags"))}</th>
                  </tr>
                </thead>
                <tbody>${partRows}</tbody>
              </table>
            </div>
          </section>
        `;

        renderStockLibraryBar();

        const bindDim1D = (selector, field) => {
          const inp = el.querySelector(selector);
          inp?.addEventListener("input", () => {
            const parsed = api.parseDim(state.unit)(inp.value);
            if (parsed >= 0) {
              inp.classList.remove("invalid");
              state.settings1d[field] = parsed;
              markDirty();
              recomputeAndRenderOutput();
            } else {
              inp.classList.add("invalid");
            }
          });
          inp?.addEventListener("blur", () => {
            if (!inp.classList.contains("invalid")) {
              inp.value = api.formatDimBare(state.unit)(state.settings1d[field]);
            }
          });
        };
        bindDim1D("#set1d-kerf", "kerf");
        bindDim1D("#set1d-trim", "trim");
        bindDim1D("#set1d-min-offcut", "minOffcutDim");

        el.querySelector("#btn-add-bar1d")?.addEventListener("click", () => {
          const isImp = state.unit === "imperial";
          state.stocks1d.push({
            id: uid("bar"),
            label: isImp ? '2x4 Stud 8ft' : t("defaultNewBar1D"),
            length: isImp ? 24384 : 24000,
            qty: 0,
            cost: 6,
            isOffcut: false,
          });
          markDirty();
          renderSidebar();
          recomputeAndRenderOutput();
        });

        el.querySelector("#btn-add-offcut1d")?.addEventListener("click", () => {
          const isImp = state.unit === "imperial";
          state.stocks1d.push({
            id: uid("offcut1d"),
            label: state.lang === "fr" ? "Chute barre" : "Linear Offcut",
            length: isImp ? 12192 : 12000,
            qty: 1,
            cost: 0,
            isOffcut: true,
          });
          markDirty();
          renderSidebar();
          recomputeAndRenderOutput();
        });

        el.querySelector("#btn-add-part1d")?.addEventListener("click", () => {
          const isImp = state.unit === "imperial";
          state.parts1d.push({
            id: uid("p1d"),
            label: `${state.lang === "fr" ? "Pièce" : "Piece"} ${state.parts1d.length + 1}`,
            length: isImp ? 6096 : 8000,
            qty: 2,
          });
          markDirty();
          renderSidebar();
          recomputeAndRenderOutput();
        });

        el.querySelector("#btn-paste-csv")?.addEventListener("click", openCsvModal);

        el.querySelectorAll("tr[data-stock1d-idx]").forEach((tr) => {
          const idx = Number(tr.dataset.stock1dIdx);
          tr.querySelectorAll("[data-sf1d]").forEach((inp) => {
            const field = inp.dataset.sf1d;
            inp.addEventListener("input", () => {
              const stock = state.stocks1d[idx];
              if (!stock) return;
              if (field === "label") {
                stock.label = inp.value;
              } else if (field === "length") {
                const parsed = api.parseDim(state.unit)(inp.value);
                if (parsed > 0) {
                  inp.classList.remove("invalid");
                  stock.length = parsed;
                } else {
                  inp.classList.add("invalid");
                  return;
                }
              } else if (field === "qty") {
                const n = parseInt(inp.value, 10);
                stock.qty = Number.isFinite(n) && n > 0 ? n : 0;
              } else if (field === "cost") {
                const c = parseFloat(inp.value);
                stock.cost = Number.isFinite(c) && c >= 0 ? c : 0;
              }
              markDirty();
              recomputeAndRenderOutput();
            });
            if (field === "length") {
              inp.addEventListener("blur", () => {
                const stock = state.stocks1d[idx];
                if (stock && !inp.classList.contains("invalid")) {
                  inp.value = api.formatDimBare(state.unit)(stock.length);
                }
              });
            }
          });

          tr.querySelector("[data-s1dtoggle]")?.addEventListener("click", () => {
            state.stocks1d[idx].isOffcut = !state.stocks1d[idx].isOffcut;
            markDirty();
            renderSidebar();
            recomputeAndRenderOutput();
          });

          tr.querySelector("[data-s1ddel]")?.addEventListener("click", () => {
            state.stocks1d.splice(idx, 1);
            markDirty();
            renderSidebar();
            recomputeAndRenderOutput();
          });
        });

        el.querySelectorAll("tr[data-part1d-idx]").forEach((tr) => {
          const idx = Number(tr.dataset.part1dIdx);
          tr.querySelectorAll("[data-pf1d]").forEach((inp) => {
            const field = inp.dataset.pf1d;
            inp.addEventListener("input", () => {
              const part = state.parts1d[idx];
              if (!part) return;
              if (field === "label") {
                part.label = inp.value;
              } else if (field === "length") {
                const parsed = api.parseDim(state.unit)(inp.value);
                if (parsed > 0) {
                  inp.classList.remove("invalid");
                  part.length = parsed;
                } else {
                  inp.classList.add("invalid");
                  return;
                }
              } else if (field === "qty") {
                const n = parseInt(inp.value, 10);
                part.qty = Number.isFinite(n) && n >= 1 ? n : 1;
              }
              markDirty();
              recomputeAndRenderOutput();
            });
            if (field === "length") {
              inp.addEventListener("blur", () => {
                const part = state.parts1d[idx];
                if (part && !inp.classList.contains("invalid")) {
                  inp.value = api.formatDimBare(state.unit)(part.length);
                }
              });
            }
          });

          tr.querySelector("[data-p1ddup]")?.addEventListener("click", () => {
            const orig = state.parts1d[idx];
            state.parts1d.splice(idx + 1, 0, { ...orig, id: uid("p1d") });
            markDirty();
            renderSidebar();
            recomputeAndRenderOutput();
          });

          tr.querySelector("[data-p1ddel]")?.addEventListener("click", () => {
            state.parts1d.splice(idx, 1);
            markDirty();
            renderSidebar();
            recomputeAndRenderOutput();
          });
        });
      }

      function renderSidebar() {
        const el = document.getElementById("sidebar");
        if (!el) return;
        if (state.mode === "1d") {
          renderSidebar1D(el);
          return;
        }
        const unitSuffix = unitSuffixFor(state.unit);
        const fBare = (d) => api.formatDimBare(state.unit)(d);

        const stockRows = state.stocks
          .map(
            (s, idx) => `
          <tr data-stock-idx="${idx}" class="${s.isOffcut ? "row-offcut" : ""}">
            <td>
              <input class="in-text" type="text" data-sf="label" value="${esc(s.label)}" />
            </td>
            <td><input class="in-dim" type="text" data-sf="length" value="${esc(fBare(s.length))}" title="${esc(t("mathTip"))}" /></td>
            <td><input class="in-dim" type="text" data-sf="width" value="${esc(fBare(s.width))}" title="${esc(t("mathTip"))}" /></td>
            <td><input class="in-qty" type="number" min="0" data-sf="qty" value="${s.qty > 0 ? s.qty : ""}" placeholder="${esc(t("unlimited"))}" title="${esc(
              t("qtyTip")
            )}" /></td>
            <td><input class="in-cost" type="number" min="0" step="0.5" data-sf="cost" value="${s.cost}" /></td>
            <td class="cell-actions">
              <button class="icon-toggle ${s.hasGrain ? "on" : ""}" data-stoggle="hasGrain" title="${esc(t("grainTip"))}">▤</button>
              <button class="icon-toggle ${s.isOffcut ? "on-green" : ""}" data-stoggle="isOffcut" title="${esc(t("offcutTip"))}">♻</button>
              <button class="icon-del" data-sdel="${idx}" title="${esc(t("delTip"))}">×</button>
            </td>
          </tr>
        `
          )
          .join("");

        const partRows = state.parts
          .map((p, idx) => {
            const g = normalizeGrain(p.grain, p.canRotate);
            const gv = grainVisual(g);
            return `
          <tr data-part-idx="${idx}">
            <td><input class="in-text" type="text" data-pf="label" value="${esc(p.label)}" /></td>
            <td><input class="in-dim" type="text" data-pf="length" value="${esc(fBare(p.length))}" title="${esc(t("mathTip"))}" /></td>
            <td><input class="in-dim" type="text" data-pf="width" value="${esc(fBare(p.width))}" title="${esc(t("mathTip"))}" /></td>
            <td><input class="in-qty" type="number" min="1" data-pf="qty" value="${p.qty}" /></td>
            <td>
              <button class="${gv.cls}" data-pgrain="${idx}" title="${esc(gv.tip)}">${esc(gv.label)}</button>
            </td>
            <td class="cell-banding">
              <div class="band-box" title="${esc(t("colBanding"))}">
                <button class="band-edge band-top ${p.banding.top ? "on" : ""}" data-band="top" aria-label="Top edge"></button>
                <button class="band-edge band-right ${p.banding.right ? "on" : ""}" data-band="right" aria-label="Right edge"></button>
                <button class="band-edge band-bottom ${p.banding.bottom ? "on" : ""}" data-band="bottom" aria-label="Bottom edge"></button>
                <button class="band-edge band-left ${p.banding.left ? "on" : ""}" data-band="left" aria-label="Left edge"></button>
              </div>
            </td>
            <td class="cell-actions">
              <button class="icon-dup" data-pdup="${idx}" title="${esc(t("dupTip"))}">⧉</button>
              <button class="icon-del" data-pdel="${idx}" title="${esc(t("delTip"))}">×</button>
            </td>
          </tr>
        `;
          })
          .join("");

        el.innerHTML = `
          <section class="panel-card">
            <div class="card-head">
              <h2>${esc(t("shopSettings"))}</h2>
            </div>
            <div class="settings-grid">
              <label>
                <span>${esc(t("kerf"))} (${unitSuffix})</span>
                <input class="in-dim" type="text" id="set-kerf" value="${esc(fBare(state.settings.kerf))}" />
              </label>
              <label>
                <span>${esc(t("trim"))} (${unitSuffix})</span>
                <input class="in-dim" type="text" id="set-trim" value="${esc(fBare(state.settings.trim))}" />
              </label>
              <label title="${esc(t("minOffcutTip"))}">
                <span>${esc(t("minOffcut"))} (${unitSuffix})</span>
                <input class="in-dim" type="text" id="set-min-offcut" value="${esc(fBare(state.settings.minOffcutDim))}" title="${esc(t("minOffcutTip"))}" />
              </label>
              <label>
                <span>${esc(t("priority"))}</span>
                <select id="set-priority">
                  <option value="waste" ${!state.settings.prioritizeCutSimplicity ? "selected" : ""}>${esc(t("minWaste"))}</option>
                  <option value="cuts" ${state.settings.prioritizeCutSimplicity ? "selected" : ""}>${esc(t("simplerCuts"))}</option>
                </select>
              </label>
            </div>
          </section>

          <section class="panel-card">
            <div class="card-head">
              <h2>${esc(t("stockTitle"))}</h2>
              <div class="head-btns">
                <button class="btn-mini" id="btn-add-sheet">${esc(t("addSheet"))}</button>
                <button class="btn-mini btn-mini-green" id="btn-add-offcut">${esc(t("addOffcut"))}</button>
              </div>
            </div>
            <div class="stock-lib-bar" id="stock-lib-bar"></div>
            <div class="table-wrap">
              <table class="edit-table">
                <thead>
                  <tr>
                    <th>${esc(t("colName"))}</th>
                    <th>${esc(t("colLen"))}</th>
                    <th>${esc(t("colWid"))}</th>
                    <th>${esc(t("colQty"))}</th>
                    <th>${esc(t("colPrice"))}</th>
                    <th>${esc(t("colFlags"))}</th>
                  </tr>
                </thead>
                <tbody>${stockRows}</tbody>
              </table>
            </div>
          </section>

          <section class="panel-card">
            <div class="card-head">
              <h2>${esc(t("partsTitle"))}</h2>
              <div class="head-btns">
                <button class="btn-mini" id="btn-paste-csv">${esc(t("pasteCsv"))}</button>
                <button class="btn-mini btn-mini-accent" id="btn-add-part">${esc(t("addPart"))}</button>
              </div>
            </div>
            <div class="table-wrap">
              <table class="edit-table">
                <thead>
                  <tr>
                    <th>${esc(t("colName"))}</th>
                    <th>${esc(t("colLen"))}</th>
                    <th>${esc(t("colWid"))}</th>
                    <th>${esc(t("colQty"))}</th>
                    <th>${esc(t("colGrain"))}</th>
                    <th>${esc(t("colBanding"))}</th>
                    <th>${esc(t("colFlags"))}</th>
                  </tr>
                </thead>
                <tbody>${partRows}</tbody>
              </table>
            </div>
          </section>
        `;

        renderStockLibraryBar();

        // Bind shop settings (live recompute without re-rendering sidebar so focus stays intact)
        const bindDimSetting = (selector, field) => {
          const inp = el.querySelector(selector);
          inp?.addEventListener("input", () => {
            const parsed = api.parseDim(state.unit)(inp.value);
            if (parsed >= 0) {
              inp.classList.remove("invalid");
              state.settings[field] = parsed;
              markDirty();
              recomputeAndRenderOutput();
            } else {
              inp.classList.add("invalid");
            }
          });
          inp?.addEventListener("blur", () => {
            if (!inp.classList.contains("invalid")) {
              inp.value = api.formatDimBare(state.unit)(state.settings[field]);
            }
          });
        };
        bindDimSetting("#set-kerf", "kerf");
        bindDimSetting("#set-trim", "trim");
        bindDimSetting("#set-min-offcut", "minOffcutDim");

        el.querySelector("#set-priority")?.addEventListener("change", (ev) => {
          state.settings.prioritizeCutSimplicity = ev.target.value === "cuts";
          markDirty();
          recomputeAndRenderOutput();
        });

        // Add stock / offcut
        el.querySelector("#btn-add-sheet")?.addEventListener("click", () => {
          const isImp = state.unit === "imperial";
          state.stocks.push({
            id: uid("sheet"),
            label: isImp ? 'Plywood 3/4" (4x8)' : state.lang === "fr" ? "Contreplaqué 18 mm" : "Plywood 18mm",
            length: isImp ? 24384 : 24400,
            width: isImp ? 12192 : 12200,
            qty: 0,
            cost: 60,
            hasGrain: true,
            isOffcut: false,
          });
          markDirty();
          renderSidebar();
          recomputeAndRenderOutput();
        });

        el.querySelector("#btn-add-offcut")?.addEventListener("click", () => {
          const isImp = state.unit === "imperial";
          state.stocks.push({
            id: uid("offcut"),
            label: state.lang === "fr" ? "Chute atelier" : "Shop Offcut",
            length: isImp ? 12192 : 10000,
            width: isImp ? 6096 : 6000,
            qty: 1,
            cost: 0,
            hasGrain: false,
            isOffcut: true,
          });
          markDirty();
          renderSidebar();
          recomputeAndRenderOutput();
        });

        // Add part / CSV modal
        el.querySelector("#btn-add-part")?.addEventListener("click", () => {
          const isImp = state.unit === "imperial";
          state.parts.push({
            id: uid("part"),
            label: `${state.lang === "fr" ? "Pièce" : "Part"} ${state.parts.length + 1}`,
            length: isImp ? 6096 : 6000,
            width: isImp ? 3048 : 3000,
            qty: 1,
            canRotate: true,
            grain: "free",
            banding: { top: false, bottom: false, left: false, right: false },
          });
          markDirty();
          renderSidebar();
          recomputeAndRenderOutput();
        });

        el.querySelector("#btn-paste-csv")?.addEventListener("click", openCsvModal);

        // Stock row listeners
        el.querySelectorAll("tr[data-stock-idx]").forEach((tr) => {
          const idx = Number(tr.dataset.stockIdx);
          tr.querySelectorAll("[data-sf]").forEach((inp) => {
            const field = inp.dataset.sf;
            inp.addEventListener("input", () => {
              const stock = state.stocks[idx];
              if (!stock) return;
              if (field === "label") {
                stock.label = inp.value;
              } else if (field === "length" || field === "width") {
                const parsed = api.parseDim(state.unit)(inp.value);
                if (parsed > 0) {
                  inp.classList.remove("invalid");
                  stock[field] = parsed;
                } else {
                  inp.classList.add("invalid");
                  return;
                }
              } else if (field === "qty") {
                const n = parseInt(inp.value, 10);
                stock.qty = Number.isFinite(n) && n > 0 ? n : 0;
              } else if (field === "cost") {
                const c = parseFloat(inp.value);
                stock.cost = Number.isFinite(c) && c >= 0 ? c : 0;
              }
              markDirty();
              recomputeAndRenderOutput();
            });
            if (field === "length" || field === "width") {
              inp.addEventListener("blur", () => {
                const stock = state.stocks[idx];
                if (stock && !inp.classList.contains("invalid")) {
                  inp.value = api.formatDimBare(state.unit)(stock[field]);
                }
              });
            }
          });

          tr.querySelectorAll("[data-stoggle]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const field = btn.dataset.stoggle;
              state.stocks[idx][field] = !state.stocks[idx][field];
              markDirty();
              renderSidebar();
              recomputeAndRenderOutput();
            });
          });

          tr.querySelector("[data-sdel]")?.addEventListener("click", () => {
            state.stocks.splice(idx, 1);
            markDirty();
            renderSidebar();
            recomputeAndRenderOutput();
          });
        });

        // Part row listeners
        el.querySelectorAll("tr[data-part-idx]").forEach((tr) => {
          const idx = Number(tr.dataset.partIdx);
          tr.querySelectorAll("[data-pf]").forEach((inp) => {
            const field = inp.dataset.pf;
            inp.addEventListener("input", () => {
              const part = state.parts[idx];
              if (!part) return;
              if (field === "label") {
                part.label = inp.value;
              } else if (field === "length" || field === "width") {
                const parsed = api.parseDim(state.unit)(inp.value);
                if (parsed > 0) {
                  inp.classList.remove("invalid");
                  part[field] = parsed;
                } else {
                  inp.classList.add("invalid");
                  return;
                }
              } else if (field === "qty") {
                const n = parseInt(inp.value, 10);
                part.qty = Number.isFinite(n) && n >= 1 ? n : 1;
              }
              markDirty();
              recomputeAndRenderOutput();
            });
            if (field === "length" || field === "width") {
              inp.addEventListener("blur", () => {
                const part = state.parts[idx];
                if (part && !inp.classList.contains("invalid")) {
                  inp.value = api.formatDimBare(state.unit)(part[field]);
                }
              });
            }
          });

          tr.querySelectorAll("[data-band]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const edge = btn.dataset.band;
              state.parts[idx].banding[edge] = !state.parts[idx].banding[edge];
              btn.classList.toggle("on", state.parts[idx].banding[edge]);
              markDirty();
              recomputeAndRenderOutput();
            });
          });

          tr.querySelector("[data-pgrain]")?.addEventListener("click", (ev) => {
            const part = state.parts[idx];
            if (!part) return;
            const cur = normalizeGrain(part.grain, part.canRotate);
            const next = nextGrainState(cur);
            part.grain = next;
            part.canRotate = next === "free";
            const gv = grainVisual(next);
            ev.currentTarget.className = gv.cls;
            ev.currentTarget.textContent = gv.label;
            ev.currentTarget.title = gv.tip;
            markDirty();
            recomputeAndRenderOutput();
          });

          tr.querySelector("[data-pdup]")?.addEventListener("click", () => {
            const orig = state.parts[idx];
            state.parts.splice(idx + 1, 0, {
              ...orig,
              id: uid("part"),
              banding: { ...orig.banding },
            });
            markDirty();
            renderSidebar();
            recomputeAndRenderOutput();
          });

          tr.querySelector("[data-pdel]")?.addEventListener("click", () => {
            state.parts.splice(idx, 1);
            markDirty();
            renderSidebar();
            recomputeAndRenderOutput();
          });
        });
      }

      function showCutOverlayOnStage(rootEl, sIdx, cIdx) {
        const stage = rootEl.querySelector(`[data-svg-stage="${sIdx}"]`);
        const sheet = lastResult?.sheets.find((s) => s.sheetIndex === sIdx);
        if (!stage || !sheet) return;
        const layer = stage.querySelector(".cut-highlight-layer");
        if (!layer) return;
        if (cIdx > 0) {
          const cutObj = sheet.cuts.find((c) => c.index === cIdx);
          layer.innerHTML = cutObj ? cutObj.highlightOverlay : "";
        } else {
          layer.innerHTML = "";
        }
      }

      function stepSheetCut(sIdx, dir, scrollToDiagram) {
        const el = document.getElementById("output-pane");
        const sheet = lastResult?.sheets.find((s) => s.sheetIndex === sIdx);
        if (!el || !sheet || sheet.cutCount === 0) return;
        const cur = Number(state.selectedCuts?.[sIdx] || 0);
        let next = 0;
        if (dir === "next") {
          next = cur >= sheet.cutCount ? 1 : cur + 1;
        } else if (dir === "prev") {
          next = cur <= 1 ? sheet.cutCount : cur - 1;
        } else if (typeof dir === "number") {
          next = dir;
        } else {
          next = 0;
        }
        state.selectedCuts = state.selectedCuts || {};
        state.selectedCuts[sIdx] = next;
        renderOutputPane();
        if (next > 0) {
          const activeRow = el.querySelector(`.cut-step-row[data-sheet-idx="${sIdx}"][data-cut-idx="${next}"]`);
          activeRow?.scrollIntoView?.({ block: "nearest" });
          if (scrollToDiagram) {
            const card = el.querySelector(`[data-sheet-card="${sIdx}"]`);
            const rect = card?.getBoundingClientRect?.();
            if (rect && (rect.top < 56 || rect.top > window.innerHeight * 0.65)) {
              card.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }
        }
      }

      function renderOutputPane1D(el) {
        if (!lastResult1D) return;
        const m = lastResult1D.metrics;
        const effClass = m.efficiencyPct >= 80 ? "kpi-good" : m.efficiencyPct >= 60 ? "kpi-warn" : "kpi-low";

        const barsDetail =
          m.offcutsUsed > 0
            ? `${m.freshBarsUsed} ${t("freshLabel")} + ${m.offcutsUsed} ${t("offcutLabel")}`
            : `${m.totalPartsPlaced}/${m.totalPartsRequested} ${t("partsCount")}`;

        const unplacedBanner =
          lastResult1D.unplaced.length > 0
            ? `
          <div class="alert-banner">
            <strong>${esc(t("unplacedTitle"))} (${m.totalPartsUnplaced}) :</strong>
            <ul>
              ${lastResult1D.unplaced
                .map(
                  (u) =>
                    `<li><b>${esc(u.label)}</b> (${u.qty} × ${esc(api.formatDim(state.unit)(u.length))}) : ${esc(translateReason(u.reason))}</li>`
                )
                .join("")}
            </ul>
          </div>
        `
            : "";

        const barsHtml =
          lastResult1D.bars.length === 0
            ? `<div class="empty-state">${esc(t("emptyState1D"))}</div>`
            : lastResult1D.bars
                .map((b) => {
                  const tab = state.activeTabs1d[b.barIndex] || "cuts";
                  const cutRows = b.cuts
                    .map((c) => {
                      const badge = c.isTrim ? `${state.lang === "fr" ? "D" : "T"}${c.seqNum}` : `#${c.seqNum}`;
                      const kind = c.isTrim
                        ? c.seqNum === 1
                          ? t("cutTrimStart1D")
                          : t("cutTrimEnd1D")
                        : c.label;
                      return `
                    <tr class="${c.isTrim ? "cut-step-trim" : ""}">
                      <td class="mono">${esc(badge)}</td>
                      <td><span class="cut-pill ${c.isTrim ? "pill-trim" : "pill-v"}">${esc(kind)}</span></td>
                      <td class="mono bold">${esc(c.measureText)}</td>
                      <td class="mono muted">${esc(c.positionText)}</td>
                    </tr>
                  `;
                    })
                    .join("");

                  const partsSummary = b.parts
                    .map(
                      (p) =>
                        `<span class="part-pill">${esc(p.label)} <span class="mono">${esc(p.dimText)}</span></span>`
                    )
                    .join("");

                  return `
              <article class="sheet-card" data-bar1d-card="${b.barIndex}">
                <div class="sheet-head">
                  <div class="sheet-title">
                    <span class="sheet-num">${esc(t("barLabel"))} #${b.barIndex}</span>
                    <h3>${esc(b.stockLabel)}</h3>
                    <span class="mono muted">${esc(b.dimText)}</span>
                    ${b.isOffcut ? `<span class="tag-green">${esc(t("offcutBadge"))}</span>` : ""}
                  </div>
                  <div class="sheet-meta">
                    <span class="eff-badge">${esc(b.efficiencyText)}</span>
                    <span class="muted small">${b.partCount} ${esc(t("partsCount"))} · ${b.cutCount} ${esc(t("cutsCount"))}</span>
                    ${
                      b.reusable && b.leftover > 0
                        ? `<button class="btn-mini btn-mini-green no-print" data-save-offcut1d="${b.barIndex}">${esc(t("addOffcut1DBtn"))} (${esc(
                            b.leftoverText
                          )})</button>`
                        : ""
                    }
                  </div>
                </div>

                <div class="svg-stage">
                  ${b.svg}
                </div>

                <div class="sheet-details">
                  <div class="detail-tabs no-print">
                    <button class="${tab === "cuts" ? "active" : ""}" data-tab1d-bar="${b.barIndex}" data-tab1d="cuts">${esc(t("cutSeqTab"))} (${b.cutCount})</button>
                    <button class="${tab === "parts" ? "active" : ""}" data-tab1d-bar="${b.barIndex}" data-tab1d="parts">${esc(t("partsTab1D"))} (${b.partCount})</button>
                  </div>

                  <div class="tab-panel ${tab === "cuts" ? "open" : "print-show"}">
                    <div class="cuts-scroll-wrap">
                      <table class="cuts-table">
                        <thead>
                          <tr>
                            <th>${esc(t("cutColIdx"))}</th>
                            <th>${esc(t("cutColDir"))}</th>
                            <th>${esc(t("cutColStop1D"))}</th>
                            <th>${esc(t("cutColPos1D"))}</th>
                          </tr>
                        </thead>
                        <tbody>${cutRows}</tbody>
                      </table>
                    </div>
                  </div>

                  <div class="tab-panel ${tab === "parts" ? "open" : ""}">
                    <div class="pills-wrap">${partsSummary}</div>
                  </div>
                </div>
              </article>
            `;
                })
                .join("");

        el.innerHTML = `
          <div class="print-only print-header">
            <h1>${esc(t("printTitle"))} (1D) · ${esc(state.projectName)}</h1>
            <p>${esc(t("printSummary"))} : ${m.barsUsed} ${esc(t("kpiBars").toLowerCase())}, ${esc(m.efficiencyText)} ${esc(
          t("kpiEff").toLowerCase()
        )}, ${esc(t("kpiCuts1D"))} : ${m.totalCutCount}.</p>
          </div>

          <section class="kpi-grid kpi-grid-5">
            <div class="kpi-card">
              <span class="kpi-label">${esc(t("kpiBars"))}</span>
              <strong class="kpi-val">${m.barsUsed}</strong>
              <span class="kpi-sub">${esc(barsDetail)}</span>
            </div>
            <div class="kpi-card ${effClass}">
              <span class="kpi-label">${esc(t("kpiEff"))}</span>
              <strong class="kpi-val">${esc(m.efficiencyText)}</strong>
              <span class="kpi-sub">${esc(m.usedLengthText)} / ${esc(m.wasteLengthText)}</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-label">${esc(t("kpiCost"))}</span>
              <strong class="kpi-val">${esc(m.totalCostText)}</strong>
              <span class="kpi-sub">${m.freshBarsUsed} ${esc(t("freshLabel"))}</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-label">${esc(t("kpiCuts1D"))}</span>
              <strong class="kpi-val">${m.totalCutCount}</strong>
              <span class="kpi-sub">${m.totalPartsPlaced} ${esc(t("partsCount"))}</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-label">${esc(t("kpiOffcuts"))}</span>
              <strong class="kpi-val">${esc(m.reusableOffcutText)}</strong>
              <span class="kpi-sub">≥ ${esc(api.formatDim(state.unit)(state.settings1d.minOffcutDim))}</span>
            </div>
          </section>

          ${unplacedBanner}

          <div class="overlay-bar no-print">
            <div class="overlay-toggles">
              <span class="group-label">${esc(t("mode1d"))}</span>
            </div>
            <div class="overlay-right">
              ${
                lastResult1D.bars.length > 0
                  ? `<button class="btn-mini btn-mini-green" id="btn-apply-cut-stock">${esc(t("applyCutBtn"))}</button>`
                  : ""
              }
              <span class="perf-pill mono" title="${esc(api.engineLabel || "PureScript")}">${esc(lastResult1D.strategy)} · ${lastSolveMs.toFixed(1)} ms</span>
            </div>
          </div>

          <div class="sheets-stack">
            ${barsHtml}
          </div>
        `;

        el.querySelector("#btn-apply-cut-stock")?.addEventListener("click", openApplyCutModal);

        el.querySelectorAll("[data-tab1d-bar]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.activeTabs1d[Number(btn.dataset.tab1dBar)] = btn.dataset.tab1d;
            renderOutputPane();
          });
        });

        el.querySelectorAll("[data-save-offcut1d]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const bIdx = Number(btn.dataset.saveOffcut1d);
            const bar = lastResult1D.bars.find((b) => b.barIndex === bIdx);
            if (!bar || !bar.reusable || bar.leftover <= 0) return;
            state.stocks1d.unshift({
              id: uid("offcut1d"),
              label: `${bar.stockLabel} (${state.lang === "fr" ? "Chute" : "Offcut"})`,
              length: bar.leftover,
              qty: 1,
              cost: 0,
              isOffcut: true,
            });
            markDirty();
            renderSidebar();
            recomputeAndRenderOutput();
            showToast(t("offcutsAddedToast"));
          });
        });
      }

      function renderOutputPane() {
        const el = document.getElementById("output-pane");
        if (!el) return;
        if (state.mode === "1d") {
          renderOutputPane1D(el);
          return;
        }
        if (!lastResult) return;
        const m = lastResult.metrics;
        const effClass = m.efficiencyPct >= 75 ? "kpi-good" : m.efficiencyPct >= 55 ? "kpi-warn" : "kpi-low";

        const sheetsDetail =
          m.offcutsUsed > 0
            ? `${m.freshSheetsUsed} ${t("freshLabel")} + ${m.offcutsUsed} ${t("offcutLabel")}`
            : `${m.totalPartsPlaced}/${m.totalPartsRequested} ${t("partsCount")}`;

        const unplacedBanner =
          lastResult.unplaced.length > 0
            ? `
          <div class="alert-banner">
            <strong>${esc(t("unplacedTitle"))} (${m.totalPartsUnplaced}) :</strong>
            <ul>
              ${lastResult.unplaced
                .map(
                  (u) =>
                    `<li><b>${esc(u.label)}</b> (${u.qty} × ${esc(api.formatDimBare(state.unit)(u.length))} × ${esc(
                      api.formatDim(state.unit)(u.width)
                    )}) : ${esc(translateReason(u.reason))}</li>`
                )
                .join("")}
            </ul>
          </div>
        `
            : "";

        const sheetsHtml =
          lastResult.sheets.length === 0
            ? `<div class="empty-state">${esc(t("emptyState"))}</div>`
            : lastResult.sheets
                .map((sh) => {
                  const tab = state.activeTabs[sh.sheetIndex] || "cuts";
                  const rawSel = Number(state.selectedCuts?.[sh.sheetIndex] || 0);
                  const selCutIdx = rawSel >= 1 && rawSel <= sh.cutCount ? rawSel : 0;
                  if (state.selectedCuts && rawSel !== selCutIdx) {
                    state.selectedCuts[sh.sheetIndex] = selCutIdx;
                  }
                  const selCutObj = selCutIdx > 0 ? sh.cuts.find((c) => c.index === selCutIdx) : null;

                  const cutRows = sh.cuts
                    .map(
                      (c) => `
                    <tr class="cut-step-row ${c.isTrim ? "cut-step-trim" : ""} ${selCutIdx === c.index ? "is-selected" : ""}" data-sheet-idx="${sh.sheetIndex}" data-cut-idx="${c.index}">
                      <td class="mono">${esc(cutStepBadge(c))}</td>
                      <td><span class="cut-pill ${c.isTrim ? "pill-trim" : c.orientation === "horizontal" ? "pill-h" : "pill-v"}">${esc(
                        cutKindLabel(c)
                      )}</span></td>
                      <td class="mono bold">${esc(c.fenceText)}</td>
                      <td class="mono">${esc(c.spanText)}</td>
                      <td class="mono muted">${esc(c.regionText)}</td>
                    </tr>
                  `
                    )
                    .join("");

                  const realCutCount = sh.cuts.filter((c) => !c.isTrim).length;
                  const stepperStatusHtml = selCutObj
                    ? `<span class="stepper-badge">${esc(cutStepBadge(selCutObj))}${selCutObj.isTrim ? "" : ` / ${realCutCount}`}</span>
                       <span class="cut-pill ${selCutObj.isTrim ? "pill-trim" : selCutObj.orientation === "horizontal" ? "pill-h" : "pill-v"}">${esc(
                         cutKindLabel(selCutObj)
                       )}</span>
                       <span class="stepper-measure">${esc(t("stepperFence"))} : <strong class="mono">${esc(selCutObj.fenceText)}</strong></span>
                       <span class="mono muted small">(${esc(selCutObj.spanText)})</span>`
                    : `<span class="muted small">${esc(t("stepperIdle"))} ${realCutCount} ${esc(t("cutsCount"))}</span>`;

                  const partsSummary = sh.parts
                    .map(
                      (p) =>
                        `<span class="part-pill">${esc(p.label)} <span class="mono">${esc(p.dimText)}</span>${
                          p.rotated ? ` <em>(${esc(t("rotatedTag"))})</em>` : ""
                        }</span>`
                    )
                    .join("");

                  const offcutsSummary =
                    sh.offcuts.length === 0
                      ? `<p class="muted">-</p>`
                      : sh.offcuts
                          .map(
                            (o) =>
                              `<span class="offcut-pill ${o.reusable ? "is-reusable" : ""}">${esc(o.dimText)} <em>${esc(
                                o.reusable ? t("reusableTag") : t("scrapTag")
                              )}</em></span>`
                          )
                          .join("");

                  return `
              <article class="sheet-card" data-sheet-card="${sh.sheetIndex}">
                <div class="sheet-head">
                  <div class="sheet-title">
                    <span class="sheet-num">${esc(t("sheetLabel"))} #${sh.sheetIndex}</span>
                    <h3>${esc(sh.stockLabel)}</h3>
                    <span class="mono muted">${esc(sh.dimText)}</span>
                    ${sh.isOffcut ? `<span class="tag-green">${esc(t("offcutBadge"))}</span>` : ""}
                    ${sh.hasGrain ? `<span class="tag-wood">${esc(t("grainBadge"))}</span>` : ""}
                  </div>
                  <div class="sheet-meta">
                    <span class="eff-badge">${esc(sh.efficiencyText)}</span>
                    <span class="muted small">${sh.partCount} ${esc(t("partsCount"))} · ${sh.cutCount} ${esc(t("cutsCount"))}</span>
                    ${
                      sh.reusableOffcuts.length > 0
                        ? `<button class="btn-mini btn-mini-green no-print" data-save-offcuts="${sh.sheetIndex}">${esc(t("addOffcutsBtn"))}</button>`
                        : ""
                    }
                    <button class="btn-mini no-print" data-dl-dxf="${sh.sheetIndex}">${esc(t("downloadDxf"))}</button>
                  </div>
                </div>

                <div class="svg-stage" data-svg-stage="${sh.sheetIndex}">
                  ${sh.svg}
                </div>

                ${
                  sh.cutCount > 0
                    ? `<div class="cut-stepper no-print" data-stepper-sheet="${sh.sheetIndex}">
                        <div class="stepper-controls">
                          <button class="btn-mini" data-step-dir="prev" data-step-sheet="${sh.sheetIndex}" title="${esc(t("stepperPrev"))}">←</button>
                          <button class="btn-mini" data-step-dir="next" data-step-sheet="${sh.sheetIndex}" title="${esc(t("stepperNext"))}">→</button>
                        </div>
                        <div class="stepper-info" data-stepper-info="${sh.sheetIndex}">
                          ${stepperStatusHtml}
                        </div>
                        ${
                          selCutIdx > 0
                            ? `<button class="btn-mini" data-step-dir="clear" data-step-sheet="${sh.sheetIndex}">${esc(t("stepperClear"))}</button>`
                            : ""
                        }
                      </div>`
                    : ""
                }

                <div class="sheet-details">
                  <div class="detail-tabs no-print">
                    <button class="${tab === "cuts" ? "active" : ""}" data-tab-sheet="${sh.sheetIndex}" data-tab="cuts">${esc(t("cutSeqTab"))} (${sh.cutCount})</button>
                    <button class="${tab === "parts" ? "active" : ""}" data-tab-sheet="${sh.sheetIndex}" data-tab="parts">${esc(t("partsTab"))} (${sh.partCount})</button>
                    <button class="${tab === "offcuts" ? "active" : ""}" data-tab-sheet="${sh.sheetIndex}" data-tab="offcuts">${esc(t("offcutsTab"))} (${sh.reusableOffcuts.length}/${sh.offcuts.length})</button>
                  </div>

                  <div class="tab-panel ${tab === "cuts" ? "open" : "print-show"}">
                    <p class="hint-line no-print">${esc(t("hoverHint"))}</p>
                    <div class="cuts-scroll-wrap">
                      <table class="cuts-table">
                        <thead>
                          <tr>
                            <th>${esc(t("cutColIdx"))}</th>
                            <th>${esc(t("cutColDir"))}</th>
                            <th>${esc(t("cutColFence"))}</th>
                            <th>${esc(t("cutColSpan"))}</th>
                            <th>${esc(t("cutColPanel"))}</th>
                          </tr>
                        </thead>
                        <tbody>${cutRows}</tbody>
                      </table>
                    </div>
                  </div>

                  <div class="tab-panel ${tab === "parts" ? "open" : ""}">
                    <div class="pills-wrap">${partsSummary}</div>
                  </div>

                  <div class="tab-panel ${tab === "offcuts" ? "open" : ""}">
                    <div class="pills-wrap">${offcutsSummary}</div>
                  </div>
                </div>
              </article>
            `;
                })
                .join("");

        el.innerHTML = `
          <div class="print-only print-header">
            <h1>${esc(t("printTitle"))} · ${esc(state.projectName)}</h1>
            <p>${esc(t("printSummary"))} : ${m.sheetsUsed} ${esc(t("kpiSheets").toLowerCase())}, ${esc(m.efficiencyText)} ${esc(
          t("kpiEff").toLowerCase()
        )}, ${esc(t("kpiBanding"))} : ${esc(m.totalEdgeBandingText)}, ${esc(t("kpiCuts"))} : ${m.totalCutCount} (${esc(m.totalCutLengthText)}).</p>
          </div>

          <section class="kpi-grid">
            <div class="kpi-card">
              <span class="kpi-label">${esc(t("kpiSheets"))}</span>
              <strong class="kpi-val">${m.sheetsUsed}</strong>
              <span class="kpi-sub">${esc(sheetsDetail)}</span>
            </div>
            <div class="kpi-card ${effClass}">
              <span class="kpi-label">${esc(t("kpiEff"))}</span>
              <strong class="kpi-val">${esc(m.efficiencyText)}</strong>
              <span class="kpi-sub">${esc(m.usedAreaText)} / ${esc(m.wasteAreaText)}</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-label">${esc(t("kpiCost"))}</span>
              <strong class="kpi-val">${esc(m.totalCostText)}</strong>
              <span class="kpi-sub">${m.freshSheetsUsed} ${esc(t("freshLabel"))}</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-label">${esc(t("kpiBanding"))}</span>
              <strong class="kpi-val">${esc(m.totalEdgeBandingText)}</strong>
              <span class="kpi-sub">${esc(t("colBanding"))}</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-label">${esc(t("kpiCuts"))}</span>
              <strong class="kpi-val">${m.totalCutCount}</strong>
              <span class="kpi-sub">${esc(m.totalCutLengthText)}</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-label">${esc(t("kpiOffcuts"))}</span>
              <strong class="kpi-val">${esc(m.reusableOffcutAreaText)}</strong>
              <span class="kpi-sub">≥ ${esc(api.formatDim(state.unit)(state.settings.minOffcutDim))}</span>
            </div>
          </section>

          ${unplacedBanner}

          <div class="overlay-bar no-print">
            <div class="overlay-toggles">
              <span class="group-label">${esc(t("viewOverlays"))} :</span>
              <label class="chk-pill"><input type="checkbox" data-render="showCuts" ${state.render.showCuts ? "checked" : ""} /> ${esc(t("showCuts"))}</label>
              <label class="chk-pill"><input type="checkbox" data-render="showOffcuts" ${state.render.showOffcuts ? "checked" : ""} /> ${esc(t("showOffcuts"))}</label>
              <label class="chk-pill"><input type="checkbox" data-render="showBanding" ${state.render.showBanding ? "checked" : ""} /> ${esc(t("showBanding"))}</label>
              <label class="chk-pill"><input type="checkbox" data-render="showGrain" ${state.render.showGrain ? "checked" : ""} /> ${esc(t("showGrain"))}</label>
            </div>
            <div class="overlay-right">
              ${
                lastResult.sheets.length > 0
                  ? `<button class="btn-mini btn-mini-green" id="btn-apply-cut-stock">${esc(t("applyCutBtn"))}</button>`
                  : ""
              }
              <span class="perf-pill mono" title="${esc(api.engineLabel || "PureScript")}">${esc(lastResult.strategy)} · ${lastSolveMs.toFixed(1)} ms</span>
            </div>
          </div>

          <div class="sheets-stack">
            ${sheetsHtml}
          </div>
        `;

        // Re-apply currently pinned cut overlays cleanly inside each SVG's highlight layer
        lastResult.sheets.forEach((sh) => {
          const sel = Number(state.selectedCuts?.[sh.sheetIndex] || 0);
          if (sel > 0) {
            showCutOverlayOnStage(el, sh.sheetIndex, sel);
          }
        });

        // Apply cut plan to stock button
        el.querySelector("#btn-apply-cut-stock")?.addEventListener("click", openApplyCutModal);

        // Overlay toggles
        el.querySelectorAll("[data-render]").forEach((chk) => {
          chk.addEventListener("change", () => {
            state.render[chk.dataset.render] = chk.checked;
            recomputeAndRenderOutput();
          });
        });

        // Sheet detail tabs
        el.querySelectorAll("[data-tab-sheet]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.activeTabs[Number(btn.dataset.tabSheet)] = btn.dataset.tab;
            renderOutputPane();
          });
        });

        // DXF export
        el.querySelectorAll("[data-dl-dxf]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const sIdx = Number(btn.dataset.dlDxf);
            const sheet = lastResult.sheets.find((s) => s.sheetIndex === sIdx);
            if (sheet) {
              try {
                const res = await downloadText(`cutlist-sheet-${sIdx}.dxf`, sheet.dxf, "application/dxf");
                if (res.desktop) {
                  showToast(`${t("fileSavedToast")} : ${res.path}`);
                }
              } catch (err) {
                showToast(`${t("storageErrPrefix")} ${err.message}`);
              }
            }
          });
        });

        // Save reusable offcuts back into shop stock
        el.querySelectorAll("[data-save-offcuts]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const sIdx = Number(btn.dataset.saveOffcuts);
            const sheet = lastResult.sheets.find((s) => s.sheetIndex === sIdx);
            if (!sheet) return;
            sheet.reusableOffcuts.forEach((o, i) => {
              state.stocks.unshift({
                id: uid("offcut"),
                label: `${sheet.stockLabel} (${state.lang === "fr" ? "Chute" : "Offcut"} ${i + 1})`,
                length: o.w,
                width: o.h,
                qty: 1,
                cost: 0,
                hasGrain: sheet.hasGrain,
                isOffcut: true,
              });
            });
            markDirty();
            renderSidebar();
            recomputeAndRenderOutput();
            showToast(t("offcutsAddedToast"));
          });
        });

        // Stepper arrows
        el.querySelectorAll("[data-step-dir]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const sIdx = Number(btn.dataset.stepSheet);
            stepSheetCut(sIdx, btn.dataset.stepDir, false);
          });
        });

        // Click to pin & instant 0ms hover preview via pre-rendered PureScript highlightOverlay
        el.querySelectorAll(".cut-step-row").forEach((row) => {
          const sIdx = Number(row.dataset.sheetIdx);
          const cIdx = Number(row.dataset.cutIdx);
          row.addEventListener("click", () => {
            const cur = Number(state.selectedCuts?.[sIdx] || 0);
            const next = cur === cIdx ? 0 : cIdx;
            stepSheetCut(sIdx, next, true);
          });
          row.addEventListener("mouseenter", () => {
            showCutOverlayOnStage(el, sIdx, cIdx);
          });
          row.addEventListener("mouseleave", () => {
            const pinned = Number(state.selectedCuts?.[sIdx] || 0);
            showCutOverlayOnStage(el, sIdx, pinned);
          });
        });
      }

      // ===========================================================================
      // Modals (zero window.prompt / window.confirm for seamless Web & Tauri UX)
      // ===========================================================================

      function showModal(innerHtml, wireFn, extraClass) {
        const modal = document.getElementById("csv-modal");
        if (!modal) return;
        modal.innerHTML = `<div class="modal-backdrop"><div class="modal-box ${extraClass || ""}">${innerHtml}</div></div>`;
        modal.hidden = false;
        const close = () => {
          modal.hidden = true;
          modal.innerHTML = "";
        };
        modal.querySelector(".modal-backdrop")?.addEventListener("click", (ev) => {
          if (ev.target.classList.contains("modal-backdrop")) close();
        });
        wireFn(modal, close);
      }

      function openSaveStockModal() {
        const is1D = state.mode === "1d";
        const curStocks = is1D ? state.stocks1d : state.stocks;
        if (curStocks.length === 0) {
          showToast(t("stockEmptyWarn"));
          return;
        }
        const existing = savedStocks.find((s) => s.id === state.activeStockId);
        const defaultName = existing ? existing.name : `${state.projectName || "Stock"}`;
        showModal(
          `
            <h3>${esc(t("stockSaveModalTitle"))}</h3>
            <label class="modal-field">
              <span>${esc(t("stockSaveNameLabel"))}</span>
              <input type="text" id="stock-save-name" value="${esc(defaultName)}" placeholder="${esc(
            is1D ? t("stockSavePlaceholder1D") : t("stockSavePlaceholder")
          )}" />
            </label>
            <p class="muted small">${curStocks.length} ${esc(t("stocksCount"))} (${esc(buildStockSummary(curStocks, state.mode))})</p>
            <p class="modal-err" id="stock-save-err"></p>
            <div class="modal-actions">
              <button class="btn-secondary" id="stock-save-cancel">${esc(t("cancelBtn"))}</button>
              ${
                existing
                  ? `<button class="btn-secondary" id="stock-save-new">${esc(t("stockSaveAsNew"))}</button>
                     <button class="btn-primary" id="stock-save-update">${esc(t("stockSaveUpdate"))}</button>`
                  : `<button class="btn-primary" id="stock-save-new">${esc(t("stockSaveBtn"))}</button>`
              }
            </div>
          `,
          (modal, close) => {
            const nameInp = modal.querySelector("#stock-save-name");
            const errEl = modal.querySelector("#stock-save-err");
            nameInp?.focus();
            nameInp?.select();

            const doSave = async (targetId) => {
              const name = (nameInp?.value || "").trim();
              if (!name) {
                if (errEl) errEl.textContent = t("stockNameReqWarn");
                return;
              }
              try {
                const saved = await store.saveStock({
                  id: targetId,
                  name,
                  summary: buildStockSummary(curStocks, state.mode),
                  payload: serializeStockPayload(name, curStocks, state.mode),
                });
                state.activeStockId = saved.id;
                persistState();
                savedStocks = await store.listStocks();
                renderStockLibraryBar();
                close();
                showToast(`${t("stockSavedToast")} : ${saved.name}`);
              } catch (err) {
                if (errEl) errEl.textContent = `${t("storageErrPrefix")} ${err.message}`;
              }
            };

            modal.querySelector("#stock-save-cancel")?.addEventListener("click", close);
            modal.querySelector("#stock-save-update")?.addEventListener("click", () => doSave(existing.id));
            modal.querySelector("#stock-save-new")?.addEventListener("click", () => doSave(""));
          }
        );
      }

      function openManageStocksModal() {
        let renameId = "";
        let confirmDelId = "";

        const renderList = (modal, close) => {
          const listHtml =
            savedStocks.length === 0
              ? `<p class="muted small empty-list-msg">${esc(t("stocksModalEmpty"))}</p>`
              : `<div class="lib-list">
                  ${savedStocks
                    .map((s) => {
                      const isRenaming = renameId === s.id;
                      const isDelConfirm = confirmDelId === s.id;
                      return `
                      <div class="lib-row" data-stk-row="${esc(s.id)}">
                        <div class="lib-row-main">
                          ${
                            isRenaming
                              ? `<div class="inline-rename">
                                  <input type="text" class="in-text" data-rename-input="${esc(s.id)}" value="${esc(s.name)}" />
                                  <button class="btn-mini btn-mini-accent" data-rename-ok="${esc(s.id)}">${esc(t("okBtn"))}</button>
                                  <button class="btn-mini" data-rename-cancel>${esc(t("cancelBtn"))}</button>
                                </div>`
                              : `<div class="lib-row-title">
                                  <strong>${esc(s.name)}</strong>
                                  ${state.activeStockId === s.id ? `<span class="tag-green">${esc(t("projectsActiveTag"))}</span>` : ""}
                                </div>
                                <div class="lib-row-meta muted small">${esc(s.summary)}${s.updatedAt ? ` · ${esc(formatIsoDate(s.updatedAt, state.lang))}` : ""}</div>`
                          }
                        </div>
                        <div class="lib-row-actions">
                          <button class="btn-mini btn-mini-accent" data-stk-load="${esc(s.id)}">${esc(t("stockLoad"))}</button>
                          <button class="btn-mini" data-stk-append="${esc(s.id)}" title="${esc(t("stockAppendTip"))}">+</button>
                          <button class="btn-mini" data-stk-rename="${esc(s.id)}">${esc(t("projectsRename"))}</button>
                          <button class="btn-mini ${isDelConfirm ? "btn-mini-danger" : ""}" data-stk-del="${esc(s.id)}">${esc(
                        isDelConfirm ? t("projectsConfirmDelete") : t("projectsDelete")
                      )}</button>
                        </div>
                      </div>`;
                    })
                    .join("")}
                </div>`;

          const box = modal.querySelector(".modal-box");
          if (!box) return;
          box.innerHTML = `
            <div class="modal-head">
              <h3>${esc(t("stocksModalTitle"))} (${savedStocks.length})</h3>
              <button class="btn-mini btn-mini-accent" id="stk-modal-save-cur">${esc(t("stockSaveBtn"))}</button>
            </div>
            ${listHtml}
            <div class="modal-actions" style="margin-top: 14px;">
              <button class="btn-primary" id="stk-modal-close">${esc(t("closeBtn"))}</button>
            </div>
          `;

          box.querySelector("#stk-modal-close")?.addEventListener("click", close);
          box.querySelector("#stk-modal-save-cur")?.addEventListener("click", () => {
            close();
            openSaveStockModal();
          });

          box.querySelectorAll("[data-stk-load]").forEach((btn) => {
            btn.addEventListener("click", async () => {
              await loadSavedStockIntoProject(btn.dataset.stkLoad, "replace");
              close();
            });
          });

          box.querySelectorAll("[data-stk-append]").forEach((btn) => {
            btn.addEventListener("click", async () => {
              await loadSavedStockIntoProject(btn.dataset.stkAppend, "append");
              close();
            });
          });

          box.querySelectorAll("[data-stk-rename]").forEach((btn) => {
            btn.addEventListener("click", () => {
              renameId = btn.dataset.stkRename;
              confirmDelId = "";
              renderList(modal, close);
              const inp = modal.querySelector(`[data-rename-input="${renameId}"]`);
              inp?.focus();
              inp?.select();
            });
          });

          box.querySelector("[data-rename-cancel]")?.addEventListener("click", () => {
            renameId = "";
            renderList(modal, close);
          });

          box.querySelectorAll("[data-rename-ok]").forEach((btn) => {
            btn.addEventListener("click", async () => {
              const id = btn.dataset.renameOk;
              const inp = modal.querySelector(`[data-rename-input="${id}"]`);
              const newName = (inp?.value || "").trim();
              if (!newName) return;
              try {
                const loaded = await store.loadStock(id);
                if (loaded && loaded.found) {
                  const data = JSON.parse(loaded.payload);
                  data.name = newName;
                  await store.saveStock({
                    id,
                    name: newName,
                    summary: loaded.entry.summary,
                    payload: JSON.stringify(data, null, 2),
                  });
                  savedStocks = await store.listStocks();
                  renderStockLibraryBar();
                  showToast(t("stockRenamedToast"));
                }
              } catch (err) {
                showToast(`${t("storageErrPrefix")} ${err.message}`);
              }
              renameId = "";
              renderList(modal, close);
            });
          });

          box.querySelectorAll("[data-stk-del]").forEach((btn) => {
            btn.addEventListener("click", async () => {
              const id = btn.dataset.stkDel;
              if (confirmDelId !== id) {
                confirmDelId = id;
                renameId = "";
                renderList(modal, close);
                return;
              }
              try {
                await store.deleteStock(id);
                if (state.activeStockId === id) {
                  state.activeStockId = "";
                  persistState();
                }
                savedStocks = await store.listStocks();
                renderStockLibraryBar();
                showToast(t("stockDeletedToast"));
              } catch (err) {
                showToast(`${t("storageErrPrefix")} ${err.message}`);
              }
              confirmDelId = "";
              renderList(modal, close);
            });
          });
        };

        showModal("", renderList, "modal-wide");
      }

      function openApplyCutModal() {
        const is1D = state.mode === "1d";
        const usedUnits = is1D ? lastResult1D?.bars || [] : lastResult?.sheets || [];
        if (usedUnits.length === 0) return;
        const curStocks = is1D ? state.stocks1d : state.stocks;

        const usedByStockId = new Map();
        usedUnits.forEach((u) => {
          usedByStockId.set(u.stockId, (usedByStockId.get(u.stockId) || 0) + 1);
        });

        const finiteChanges = [];
        curStocks.forEach((s) => {
          const used = usedByStockId.get(s.id) || 0;
          if (used > 0 && s.qty > 0) {
            const remaining = Math.max(0, s.qty - used);
            finiteChanges.push({ stock: s, used, remaining });
          }
        });

        const allReusableOffcuts = [];
        if (is1D) {
          usedUnits.forEach((b) => {
            if (b.reusable && b.leftover > 0) {
              allReusableOffcuts.push({
                label: `${b.stockLabel} (${state.lang === "fr" ? "Chute" : "Offcut"})`,
                length: b.leftover,
              });
            }
          });
        } else {
          usedUnits.forEach((sh) => {
            sh.reusableOffcuts.forEach((o, i) => {
              allReusableOffcuts.push({
                label: `${sh.stockLabel} (${state.lang === "fr" ? "Chute" : "Offcut"} ${i + 1})`,
                length: o.w,
                width: o.h,
                dimText: o.dimText,
                hasGrain: sh.hasGrain,
              });
            });
          });
        }

        const changesHtml =
          finiteChanges.length === 0
            ? `<p class="muted small">${esc(t("applyCutNoFinite"))}</p>`
            : `<p class="small bold" style="margin: 8px 0 4px;">${esc(t("applyCutDeductTitle"))} :</p>
               <ul class="pro-list">
                 ${finiteChanges
                   .map(
                     (ch) =>
                       `<li><strong>−${ch.used}</strong> × ${esc(ch.stock.label)} (${
                         ch.remaining > 0 ? `${ch.remaining} ${esc(t("applyCutRemain"))}` : `<em>${esc(t("applyCutExhausted"))}</em>`
                       })</li>`
                   )
                   .join("")}
               </ul>`;

        const libOptionsHtml =
          savedStocks.length > 0
            ? `<label class="modal-field" style="margin-top: 10px;">
                 <span>${esc(t("applyCutSaveLibLabel"))}</span>
                 <select id="apply-cut-lib-target">
                   <option value="">${esc(t("applyCutSaveLibNone"))}</option>
                   ${savedStocks
                     .map(
                       (s) =>
                         `<option value="${esc(s.id)}" ${state.activeStockId === s.id ? "selected" : ""}>${esc(s.name)}</option>`
                     )
                     .join("")}
                 </select>
               </label>`
            : "";

        showModal(
          `
            <h3>${esc(t("applyCutTitle"))}</h3>
            <p class="muted small">${esc(t("applyCutIntro"))}</p>
            ${changesHtml}
            ${
              allReusableOffcuts.length > 0
                ? `<label class="chk-pill" style="margin-top: 10px;">
                     <input type="checkbox" id="apply-cut-add-offcuts" checked />
                     <span>${esc(t("applyCutAddOffcuts"))} (${allReusableOffcuts.length})</span>
                   </label>`
                : ""
            }
            ${libOptionsHtml}
            <div class="modal-actions" style="margin-top: 14px;">
              <button class="btn-secondary" id="apply-cut-cancel">${esc(t("cancelBtn"))}</button>
              <button class="btn-primary" id="apply-cut-confirm">${esc(t("applyCutConfirm"))}</button>
            </div>
          `,
          (modal, close) => {
            modal.querySelector("#apply-cut-cancel")?.addEventListener("click", close);
            modal.querySelector("#apply-cut-confirm")?.addEventListener("click", async () => {
              const addOffcuts = Boolean(modal.querySelector("#apply-cut-add-offcuts")?.checked);
              const libTargetId = modal.querySelector("#apply-cut-lib-target")?.value || "";
              const offcutWord = state.lang === "fr" ? "Chute" : "Offcut";

              const existingIds = new Set(curStocks.map((s) => s.id));
              const computed = is1D
                ? api.applyCutToStock1D(addOffcuts)(offcutWord)(curStocks)(usedUnits)
                : api.applyCutToStock2D(addOffcuts)(offcutWord)(curStocks)(usedUnits);
              const nextStocks = computed.map((s) =>
                existingIds.has(s.id) ? { ...s } : { ...s, id: uid(is1D ? "offcut1d" : "offcut") }
              );

              if (is1D) {
                state.stocks1d = nextStocks;
              } else {
                state.stocks = nextStocks;
              }
              markDirty();

              if (libTargetId) {
                const targetEntry = savedStocks.find((s) => s.id === libTargetId);
                if (targetEntry) {
                  try {
                    await store.saveStock({
                      id: targetEntry.id,
                      name: targetEntry.name,
                      summary: buildStockSummary(nextStocks, state.mode),
                      payload: serializeStockPayload(targetEntry.name, nextStocks, state.mode),
                    });
                    savedStocks = await store.listStocks();
                  } catch (err) {
                    showToast(`${t("storageErrPrefix")} ${err.message}`);
                  }
                }
              }

              close();
              renderSidebar();
              recomputeAndRenderOutput();
              showToast(t("applyCutDoneToast"));
            });
          }
        );
      }

      function openProjectsModal() {
        let filterText = "";
        let renameId = "";
        let confirmDelId = "";
        let showSaveAs = false;

        const renderBody = (modal, close) => {
          const box = modal.querySelector(".modal-box");
          if (!box) return;

          const q = filterText.trim().toLowerCase();
          const filtered = q
            ? savedProjects.filter((p) => p.name.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q))
            : savedProjects;

          const dirBanner = dataDir
            ? `<p class="dir-banner mono small"><strong>${esc(t("projectsDirLabel"))}</strong> ${esc(dataDir)}</p>`
            : `<p class="muted small" style="margin: 0 0 10px;">${esc(t("projectsBrowserHint"))}</p>`;

          const saveAsBar = showSaveAs
            ? `<div class="save-as-bar">
                 <input type="text" class="in-text" id="proj-save-as-input" value="${esc(state.projectName)} ${esc(t("copySuffix"))}" placeholder="${esc(
                t("projectsSaveAsPlaceholder")
              )}" />
                 <button class="btn-mini btn-mini-accent" id="proj-save-as-ok">${esc(t("okBtn"))}</button>
                 <button class="btn-mini" id="proj-save-as-cancel">${esc(t("cancelBtn"))}</button>
               </div>`
            : "";

          const listHtml =
            filtered.length === 0
              ? `<p class="muted small empty-list-msg">${esc(t("projectsModalEmpty"))}</p>`
              : `<div class="lib-list">
                  ${filtered
                    .map((p) => {
                      const isRenaming = renameId === p.id;
                      const isDelConfirm = confirmDelId === p.id;
                      const isActive = state.activeProjectId === p.id;
                      return `
                      <div class="lib-row ${isActive ? "is-active" : ""}">
                        <div class="lib-row-main">
                          ${
                            isRenaming
                              ? `<div class="inline-rename">
                                  <input type="text" class="in-text" data-proj-rename-input="${esc(p.id)}" value="${esc(p.name)}" />
                                  <button class="btn-mini btn-mini-accent" data-proj-rename-ok="${esc(p.id)}">${esc(t("okBtn"))}</button>
                                  <button class="btn-mini" data-proj-rename-cancel>${esc(t("cancelBtn"))}</button>
                                </div>`
                              : `<div class="lib-row-title">
                                  <strong>${esc(p.name)}</strong>
                                  ${isActive ? `<span class="tag-green">${esc(t("projectsActiveTag"))}</span>` : ""}
                                </div>
                                <div class="lib-row-meta muted small">${esc(p.summary)}${p.updatedAt ? ` · ${esc(formatIsoDate(p.updatedAt, state.lang))}` : ""}</div>`
                          }
                        </div>
                        <div class="lib-row-actions">
                          <button class="btn-mini btn-mini-accent" data-proj-open="${esc(p.id)}">${esc(t("projectsOpen"))}</button>
                          <button class="btn-mini" data-proj-dup="${esc(p.id)}">${esc(t("projectsDuplicate"))}</button>
                          <button class="btn-mini" data-proj-rename="${esc(p.id)}">${esc(t("projectsRename"))}</button>
                          <button class="btn-mini ${isDelConfirm ? "btn-mini-danger" : ""}" data-proj-del="${esc(p.id)}">${esc(
                        isDelConfirm ? t("projectsConfirmDelete") : t("projectsDelete")
                      )}</button>
                        </div>
                      </div>`;
                    })
                    .join("")}
                </div>`;

          box.innerHTML = `
            <div class="modal-head">
              <h3>${esc(t("projectsModalTitle"))} (${savedProjects.length})</h3>
              <div class="head-btns">
                <button class="btn-mini btn-mini-accent" id="proj-modal-save-as">${esc(t("projectsSaveAs"))}</button>
                <button class="btn-mini" id="proj-modal-export">${esc(t("saveJson"))}</button>
                <button class="btn-mini" id="proj-modal-import">${esc(t("loadJson"))}</button>
              </div>
            </div>
            ${dirBanner}
            ${saveAsBar}
            ${
              savedProjects.length >= 4
                ? `<input type="text" class="in-text proj-search-input" id="proj-search-input" value="${esc(filterText)}" placeholder="${esc(
                    t("projectsSearchPlaceholder")
                  )}" />`
                : ""
            }
            ${listHtml}
            <div class="modal-actions" style="margin-top: 14px;">
              <button class="btn-primary" id="proj-modal-close">${esc(t("closeBtn"))}</button>
            </div>
          `;

          box.querySelector("#proj-modal-close")?.addEventListener("click", close);
          box.querySelector("#proj-modal-export")?.addEventListener("click", exportCurrentProjectJson);
          box.querySelector("#proj-modal-import")?.addEventListener("click", () => {
            close();
            triggerImportJsonFile();
          });

          box.querySelector("#proj-modal-save-as")?.addEventListener("click", () => {
            showSaveAs = !showSaveAs;
            renderBody(modal, close);
            const inp = box.querySelector("#proj-save-as-input");
            inp?.focus();
            inp?.select();
          });

          box.querySelector("#proj-save-as-cancel")?.addEventListener("click", () => {
            showSaveAs = false;
            renderBody(modal, close);
          });

          box.querySelector("#proj-save-as-ok")?.addEventListener("click", async () => {
            const inp = box.querySelector("#proj-save-as-input");
            const val = (inp?.value || "").trim();
            if (!val) return;
            await saveCurrentProject(val);
            showSaveAs = false;
            renderBody(modal, close);
          });

          box.querySelector("#proj-search-input")?.addEventListener("input", (ev) => {
            filterText = ev.target.value;
            renderBody(modal, close);
            const inp = box.querySelector("#proj-search-input");
            if (inp) {
              inp.focus();
              inp.setSelectionRange(filterText.length, filterText.length);
            }
          });

          box.querySelectorAll("[data-proj-open]").forEach((btn) => {
            btn.addEventListener("click", async () => {
              const ok = await openSavedProject(btn.dataset.projOpen, false);
              if (ok) close();
            });
          });

          box.querySelectorAll("[data-proj-dup]").forEach((btn) => {
            btn.addEventListener("click", async () => {
              const ok = await openSavedProject(btn.dataset.projDup, true);
              if (ok) close();
            });
          });

          box.querySelectorAll("[data-proj-rename]").forEach((btn) => {
            btn.addEventListener("click", () => {
              renameId = btn.dataset.projRename;
              confirmDelId = "";
              renderBody(modal, close);
              const inp = box.querySelector(`[data-proj-rename-input="${renameId}"]`);
              inp?.focus();
              inp?.select();
            });
          });

          box.querySelector("[data-proj-rename-cancel]")?.addEventListener("click", () => {
            renameId = "";
            renderBody(modal, close);
          });

          box.querySelectorAll("[data-proj-rename-ok]").forEach((btn) => {
            btn.addEventListener("click", async () => {
              const id = btn.dataset.projRenameOk;
              const inp = box.querySelector(`[data-proj-rename-input="${id}"]`);
              const newName = (inp?.value || "").trim();
              if (!newName) return;
              try {
                const loaded = await store.loadProject(id);
                if (loaded && loaded.found) {
                  const data = JSON.parse(loaded.payload);
                  data.projectName = newName;
                  await store.saveProject({
                    id,
                    name: newName,
                    summary: loaded.entry.summary,
                    payload: JSON.stringify(data, null, 2),
                  });
                  if (state.activeProjectId === id) {
                    state.projectName = newName;
                    renderHeader();
                  }
                  savedProjects = await store.listProjects();
                  updateSaveButtonBadge();
                  showToast(t("projectsRenamedToast"));
                }
              } catch (err) {
                showToast(`${t("storageErrPrefix")} ${err.message}`);
              }
              renameId = "";
              renderBody(modal, close);
            });
          });

          box.querySelectorAll("[data-proj-del]").forEach((btn) => {
            btn.addEventListener("click", async () => {
              const id = btn.dataset.projDel;
              if (confirmDelId !== id) {
                confirmDelId = id;
                renameId = "";
                renderBody(modal, close);
                return;
              }
              try {
                await store.deleteProject(id);
                if (state.activeProjectId === id) {
                  state.activeProjectId = "";
                  persistState();
                }
                savedProjects = await store.listProjects();
                updateSaveButtonBadge();
                showToast(t("projectsDeletedToast"));
              } catch (err) {
                showToast(`${t("storageErrPrefix")} ${err.message}`);
              }
              confirmDelId = "";
              renderBody(modal, close);
            });
          });
        };

        showModal("", renderBody, "modal-wide");
      }

      function openCsvModal() {
        const is1D = state.mode === "1d";
        showModal(
          `
            <h3>${esc(t("csvModalTitle"))}</h3>
            <p class="muted small">${esc(is1D ? t("csvModalHint1D") : t("csvModalHint"))}</p>
            <textarea id="csv-textarea" rows="8" placeholder="${esc(is1D ? t("csvPlaceholder1D") : t("csvPlaceholder"))}"></textarea>
            <p class="modal-err" id="csv-err"></p>
            <div class="modal-actions">
              <button class="btn-secondary" id="csv-cancel">${esc(t("csvCancel"))}</button>
              <button class="btn-primary" id="csv-confirm">${esc(t("csvImport"))}</button>
            </div>
          `,
          (modal, close) => {
            modal.querySelector("#csv-cancel")?.addEventListener("click", close);
            modal.querySelector("#csv-confirm")?.addEventListener("click", () => {
              const raw = modal.querySelector("#csv-textarea")?.value || "";
              if (is1D) {
                const parsed = api.parseCsv1D(state.unit)(state.parts1d.length)(raw);
                if (parsed.length === 0) {
                  const err = modal.querySelector("#csv-err");
                  if (err) err.textContent = t("csvEmptyWarn");
                  return;
                }
                state.parts1d.push(...parsed.map(normalizePart1D));
              } else {
                const parsed = api.parseCsv(state.unit)(state.parts.length)(raw);
                if (parsed.length === 0) {
                  const err = modal.querySelector("#csv-err");
                  if (err) err.textContent = t("csvEmptyWarn");
                  return;
                }
                state.parts.push(...parsed.map(normalizePart2D));
              }
              markDirty();
              close();
              renderSidebar();
              recomputeAndRenderOutput();
            });
          }
        );
      }

      function openProModal() {
        const items = (I18N[state.lang] || I18N.en).proItems || [];
        showModal(
          `
            <h3>${esc(t("proModalTitle"))}</h3>
            <p class="small">${esc(t("proModalIntro"))}</p>
            <ul class="pro-list">
              ${items.map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>
            <p class="muted small">${esc(t("proModalCta"))}</p>
            <div class="modal-actions">
              <button class="btn-secondary" id="modal-close">${esc(t("closeBtn"))}</button>
              <button class="btn-primary" id="btn-download-desktop">${esc(t("proDownloadBtn"))}</button>
            </div>
          `,
          (modal, close) => {
            modal.querySelector("#modal-close")?.addEventListener("click", close);
            modal.querySelector("#btn-download-desktop")?.addEventListener("click", () => {
              openExternalLink(DESKTOP_RELEASES_URL);
            });
          }
        );
      }

      function openSupportModal() {
        showModal(
          `
            <h3>♥ ${esc(t("supportModalTitle"))}</h3>
            <p class="small">${esc(t("supportModalIntro"))}</p>
            <div class="support-cta-row">
              <button class="btn-kofi" id="btn-open-kofi">♥ ${esc(t("supportOpenKofi"))}</button>
              <button class="btn-secondary" id="btn-copy-kofi">${esc(t("supportCopyLink"))}</button>
            </div>
            <p class="muted small">${esc(t("supportOfflineNote"))}</p>
            <hr class="support-divider" />
            <p class="small bold" style="margin:0 0 4px;">${esc(t("supportAlreadyTitle"))}</p>
            <p class="muted small" style="margin:0;">${esc(t("supportAlreadyHint"))}</p>
            <div class="support-code-row">
              <input type="text" id="support-code-input" placeholder="${esc(t("supportCodePlaceholder"))}" autocomplete="off" />
              <button class="btn-secondary" id="btn-unlock-support">${esc(t("supportUnlockBtn"))}</button>
            </div>
            <p class="modal-err" id="support-code-err"></p>
            <div class="modal-actions" style="margin-top:12px;">
              <button class="btn-ghost" id="modal-close">${esc(t("closeBtn"))}</button>
            </div>
          `,
          (modal, close) => {
            modal.querySelector("#btn-open-kofi")?.addEventListener("click", () => {
              openExternalLink(KOFI_URL);
            });
            modal.querySelector("#btn-copy-kofi")?.addEventListener("click", () => {
              navigator.clipboard?.writeText(KOFI_URL).then(() => showToast(t("copiedToast"))).catch(() => {});
            });
            const tryUnlock = () => {
              const raw = (modal.querySelector("#support-code-input")?.value || "").trim().toUpperCase().replace(/\s+/g, "-");
              const errEl = modal.querySelector("#support-code-err");
              if (!SUPPORTER_CODES.has(raw)) {
                if (errEl) errEl.textContent = t("supportCodeInvalid");
                return;
              }
              markSupporter();
              close();
              renderHeader();
              showToast(t("supportThankYouToast"));
            };
            modal.querySelector("#btn-unlock-support")?.addEventListener("click", tryUnlock);
            modal.querySelector("#support-code-input")?.addEventListener("keydown", (ev) => {
              if (ev.key === "Enter") {
                ev.preventDefault();
                tryUnlock();
              }
            });
            modal.querySelector("#modal-close")?.addEventListener("click", close);
          }
        );
      }

      function openUpdatesModal() {
        const updater = globalThis.__CUTLIST_UPDATER__;
        if (!updater) return;
        const releaseUrl = "https://github.com/frigo-dev/cutlist-releases/releases/latest";
        let installedVer = "...";
        let phase = "idle"; // idle | checking | uptodate | offline | available | installing | error
        let statusData = null;
        let errText = "";

        const renderBody = (modal, close) => {
          const box = modal.querySelector(".modal-box");
          if (!box) return;

          let stateHtml = "";
          if (phase === "checking") {
            stateHtml = `<p class="small muted">${esc(t("updatesChecking"))}</p>`;
          } else if (phase === "uptodate") {
            stateHtml = `<div class="update-box update-ok"><strong>✓ ${esc(t("updatesUpToDate"))} (v${esc(installedVer)})</strong></div>`;
          } else if (phase === "offline") {
            stateHtml = `<div class="update-box update-muted">${esc(t("updatesOffline"))}</div>`;
          } else if (phase === "available" && statusData) {
            stateHtml = `
              <div class="update-box update-avail">
                <strong>${esc(t("updatesAvailablePrefix"))} v${esc(statusData.version)}</strong>
                ${statusData.body ? `<pre class="summary-pre" style="margin:8px 0 0;max-height:160px;overflow:auto;">${esc(statusData.body)}</pre>` : ""}
              </div>`;
          } else if (phase === "installing") {
            stateHtml = `<div class="update-box update-avail"><strong>${esc(t("updatesInstalling"))}</strong></div>`;
          } else if (phase === "error") {
            stateHtml = `<div class="update-box update-err">${esc(t("updatesInstallErrPrefix"))} ${esc(errText)}</div>`;
          }

          box.innerHTML = `
            <h3>${esc(t("updatesModalTitle"))}</h3>
            <p class="muted small">${esc(t("updatesModalIntro"))}</p>
            <p class="small"><strong>${esc(t("updatesInstalledLabel"))}</strong> <span class="mono">v${esc(installedVer)}</span></p>
            ${stateHtml}
            <p class="muted small" style="margin-top:10px;">
              ${esc(t("updatesManualHint"))} <span class="mono">${esc(releaseUrl)}</span>
              <button class="btn-mini" id="btn-upd-copy-url" style="margin-left:6px;">${esc(t("updatesCopyLink"))}</button>
            </p>
            <div class="modal-actions" style="margin-top:14px;">
              <button class="btn-secondary" id="btn-upd-close" ${phase === "installing" ? "disabled" : ""}>${esc(t("closeBtn"))}</button>
              ${
                phase === "available"
                  ? `<button class="btn-primary" id="btn-upd-install">${esc(t("updatesInstallBtn"))}</button>`
                  : `<button class="btn-primary" id="btn-upd-check" ${phase === "checking" || phase === "installing" ? "disabled" : ""}>${esc(t("updatesCheckBtn"))}</button>`
              }
            </div>
          `;

          box.querySelector("#btn-upd-close")?.addEventListener("click", close);
          box.querySelector("#btn-upd-copy-url")?.addEventListener("click", () => {
            navigator.clipboard?.writeText(releaseUrl).then(() => showToast(t("copiedToast"))).catch(() => {});
          });

          box.querySelector("#btn-upd-check")?.addEventListener("click", async () => {
            phase = "checking";
            errText = "";
            renderBody(modal, close);
            try {
              const res = await updater.checkUpdate();
              statusData = res;
              if (res && res.currentVersion) installedVer = res.currentVersion;
              if (res && res.available) {
                phase = "available";
              } else if (res && res.offline) {
                phase = "offline";
              } else {
                phase = "uptodate";
              }
            } catch (err) {
              phase = "offline";
              errText = err?.message || String(err);
            }
            renderBody(modal, close);
          });

          box.querySelector("#btn-upd-install")?.addEventListener("click", async () => {
            phase = "installing";
            errText = "";
            renderBody(modal, close);
            try {
              await updater.installUpdate();
            } catch (err) {
              phase = "error";
              errText = err?.message || String(err);
              renderBody(modal, close);
            }
          });
        };

        showModal("", (modal, close) => {
          renderBody(modal, close);
          updater
            .getVersion()
            .then((v) => {
              if (typeof v === "string" && v.length > 0) {
                installedVer = v;
                if (!modal.hidden) renderBody(modal, close);
              }
            })
            .catch(() => {});
        });
      }

      function openFeedbackModal() {
        let summaryText = state.projectName;
        if (state.mode === "1d" && lastResult1D?.metrics) {
          const m = lastResult1D.metrics;
          summaryText = `${state.projectName} (1D, ${state.unit}): ${m.barsUsed} bars, ${m.efficiencyText} yield, ${m.totalPartsPlaced}/${m.totalPartsRequested} parts, ${m.totalCutCount} cuts (${lastResult1D.strategy}).`;
        } else if (lastResult?.metrics) {
          const m = lastResult.metrics;
          summaryText = `${state.projectName} (2D, ${state.unit}): ${m.sheetsUsed} sheets, ${m.efficiencyText} yield, ${m.totalPartsPlaced}/${m.totalPartsRequested} parts, ${m.totalCutCount} cuts (${lastResult.strategy}).`;
        }
        showModal(
          `
            <h3>${esc(t("feedbackModalTitle"))}</h3>
            <p class="small">${esc(t("feedbackModalBody"))}</p>
            <pre class="summary-pre mono">${esc(summaryText)}</pre>
            <div class="modal-actions">
              <button class="btn-secondary" id="btn-copy-summary">${esc(t("copySummaryBtn"))}</button>
              <button class="btn-primary" id="modal-close">${esc(t("closeBtn"))}</button>
            </div>
          `,
          (modal, close) => {
            modal.querySelector("#btn-copy-summary")?.addEventListener("click", () => {
              navigator.clipboard?.writeText(summaryText).then(() => showToast(t("copiedToast"))).catch(() => {});
            });
            modal.querySelector("#modal-close")?.addEventListener("click", close);
          }
        );
      }

      // Global keyboard shortcuts (Ctrl/Cmd+S to save, Left/Right arrows to step cuts in 2D)
      window.addEventListener("keydown", (ev) => {
        if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "s") {
          ev.preventDefault();
          saveCurrentProject();
          return;
        }
        if (state.mode !== "2d") return;
        const tag = (ev.target?.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select") return;
        if (!document.getElementById("csv-modal")?.hidden) return;
        if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
          const firstSheet = lastResult?.sheets?.[0];
          if (firstSheet && firstSheet.cutCount > 0) {
            ev.preventDefault();
            stepSheetCut(firstSheet.sheetIndex, ev.key === "ArrowRight" ? "next" : "prev", false);
          }
        }
      });

      function renderAll() {
        renderHeader();
        renderSidebar();
        recomputeAndRenderOutput();
      }

      renderAll();
      refreshLibraries();
    };

    return { makeBrowserStorage: makeBrowserStorage, mountApp: mountApp };
  })();
  return { makeBrowserStorage: $foreign.makeBrowserStorage, mountApp: $foreign.mountApp };
})();

const $m$Main = (() => {
  const main = () => {
    const storage = $m$Cutlist_App.makeBrowserStorage();
    return $m$Cutlist_App.mountApp({ isDesktop: false, engineLabel: "PureScript / purjs", getPresets: (_unused4) => {
      const $arr = $m$Cutlist_Presets.allPresets;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $m$Cutlist_Engine.fromPreset($arr[$i]);
      }
      return $res;
    }, getPresets1D: (_unused9) => {
      const $arr = $m$Cutlist_Solver1D.allPresets1D;
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $m$Cutlist_Engine.fromPreset1D($arr[$i]);
      }
      return $res;
    }, formatDim: (u) => (d) => $m$Cutlist_Format.formatDim$u(u === "imperial" ? $m$Cutlist_Types.Imperial : u === "cm" ? $m$Cutlist_Types.Centimeters : $m$Cutlist_Types.Metric, d), formatDimBare: (u) => (d) => $m$Cutlist_Format.formatDimBare$u(u === "imperial" ? $m$Cutlist_Types.Imperial : u === "cm" ? $m$Cutlist_Types.Centimeters : $m$Cutlist_Types.Metric, d), parseDim: (u) => (s) => {
      const $0 = $m$Cutlist_Format.parseDim$u(u === "imperial" ? $m$Cutlist_Types.Imperial : u === "cm" ? $m$Cutlist_Types.Centimeters : $m$Cutlist_Types.Metric, s);
      if ($0 === $m$Data_Maybe.Nothing) {
        return -1;
      }
      return $0._1;
    }, parseCsv: (u) => (idx) => (raw) => {
      const $arr = $m$Cutlist_Export.parsePartsCsv$u(u === "imperial" ? $m$Cutlist_Types.Imperial : u === "cm" ? $m$Cutlist_Types.Centimeters : $m$Cutlist_Types.Metric, idx, raw);
      const $len = $arr.length;
      const $res = new Array($len);
      for (let $i = 0; $i < $len; $i = $i + 1) {
        $res[$i] = $m$Cutlist_Engine.fromPartSpec($arr[$i]);
      }
      return $res;
    }, parseCsv1D: (u) => (idx) => (raw) => $m$Cutlist_Solver1D.parseParts1DCsv$u(u === "imperial" ? $m$Cutlist_Types.Imperial : u === "cm" ? $m$Cutlist_Types.Centimeters : $m$Cutlist_Types.Metric, idx, raw), computePlanAsync: (inp) => (onOk) => (_unused32) => onOk($m$Cutlist_Engine.computePlanJs(inp)), computePlan1DAsync: (inp) => (onOk) => (_unused37) => onOk($m$Cutlist_Engine.computePlan1DJs(inp)), exportPdf2DAsync: (inp) => (lang) => (name) => (onOk) => (_unused44) => onOk($m$Cutlist_Engine.exportPdf2DJs$u(inp, lang, name)), exportPdf1DAsync: (inp) => (lang) => (name) => (onOk) => (_unused51) => onOk($m$Cutlist_Engine.exportPdf1DJs$u(inp, lang, name)), applyCutToStock2D: $m$Cutlist_Engine.applyCutToStock2D, applyCutToStock1D: $m$Cutlist_Engine.applyCutToStock1D, storage })();
  };
  return { main: main };
})();

$m$Main.main();
