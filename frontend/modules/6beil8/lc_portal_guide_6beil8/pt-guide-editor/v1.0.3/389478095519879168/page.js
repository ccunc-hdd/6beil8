const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, withKeys, withModifiers, unref, createTextVNode, toDisplayString, createCommentVNode, normalizeClass, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};

/**!
 * Sortable 1.15.7
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o,
    r,
    i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}

var version = "1.15.7";

function userAgent(pattern) {
  if (typeof window !== 'undefined' && window.navigator) {
    return !! /*@__PURE__*/navigator.userAgent.match(pattern);
  }
}
var IE11OrLess = userAgent(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i);
var Edge = userAgent(/Edge/i);
var FireFox = userAgent(/firefox/i);
var Safari = userAgent(/safari/i) && !userAgent(/chrome/i) && !userAgent(/android/i);
var IOS = userAgent(/iP(ad|od|hone)/i);
var ChromeForAndroid = userAgent(/chrome/i) && userAgent(/android/i);

var captureMode = {
  capture: false,
  passive: false
};
function on(el, event, fn) {
  el.addEventListener(event, fn, !IE11OrLess && captureMode);
}
function off(el, event, fn) {
  el.removeEventListener(event, fn, !IE11OrLess && captureMode);
}
function matches( /**HTMLElement*/el, /**String*/selector) {
  if (!selector) return;
  selector[0] === '>' && (selector = selector.substring(1));
  if (el) {
    try {
      if (el.matches) {
        return el.matches(selector);
      } else if (el.msMatchesSelector) {
        return el.msMatchesSelector(selector);
      } else if (el.webkitMatchesSelector) {
        return el.webkitMatchesSelector(selector);
      }
    } catch (_) {
      return false;
    }
  }
  return false;
}
function getParentOrHost(el) {
  return el.host && el !== document && el.host.nodeType && el.host !== el ? el.host : el.parentNode;
}
function closest( /**HTMLElement*/el, /**String*/selector, /**HTMLElement*/ctx, includeCTX) {
  if (el) {
    ctx = ctx || document;
    do {
      if (selector != null && (selector[0] === '>' ? el.parentNode === ctx && matches(el, selector) : matches(el, selector)) || includeCTX && el === ctx) {
        return el;
      }
      if (el === ctx) break;
      /* jshint boss:true */
    } while (el = getParentOrHost(el));
  }
  return null;
}
var R_SPACE = /\s+/g;
function toggleClass(el, name, state) {
  if (el && name) {
    if (el.classList) {
      el.classList[state ? 'add' : 'remove'](name);
    } else {
      var className = (' ' + el.className + ' ').replace(R_SPACE, ' ').replace(' ' + name + ' ', ' ');
      el.className = (className + (state ? ' ' + name : '')).replace(R_SPACE, ' ');
    }
  }
}
function css(el, prop, val) {
  var style = el && el.style;
  if (style) {
    if (val === void 0) {
      if (document.defaultView && document.defaultView.getComputedStyle) {
        val = document.defaultView.getComputedStyle(el, '');
      } else if (el.currentStyle) {
        val = el.currentStyle;
      }
      return prop === void 0 ? val : val[prop];
    } else {
      if (!(prop in style) && prop.indexOf('webkit') === -1) {
        prop = '-webkit-' + prop;
      }
      style[prop] = val + (typeof val === 'string' ? '' : 'px');
    }
  }
}
function matrix(el, selfOnly) {
  var appliedTransforms = '';
  if (typeof el === 'string') {
    appliedTransforms = el;
  } else {
    do {
      var transform = css(el, 'transform');
      if (transform && transform !== 'none') {
        appliedTransforms = transform + ' ' + appliedTransforms;
      }
      /* jshint boss:true */
    } while (!selfOnly && (el = el.parentNode));
  }
  var matrixFn = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  /*jshint -W056 */
  return matrixFn && new matrixFn(appliedTransforms);
}
function find(ctx, tagName, iterator) {
  if (ctx) {
    var list = ctx.getElementsByTagName(tagName),
      i = 0,
      n = list.length;
    if (iterator) {
      for (; i < n; i++) {
        iterator(list[i], i);
      }
    }
    return list;
  }
  return [];
}
function getWindowScrollingElement() {
  var scrollingElement = document.scrollingElement;
  if (scrollingElement) {
    return scrollingElement;
  } else {
    return document.documentElement;
  }
}

/**
 * Returns the "bounding client rect" of given element
 * @param  {HTMLElement} el                       The element whose boundingClientRect is wanted
 * @param  {[Boolean]} relativeToContainingBlock  Whether the rect should be relative to the containing block of (including) the container
 * @param  {[Boolean]} relativeToNonStaticParent  Whether the rect should be relative to the relative parent of (including) the contaienr
 * @param  {[Boolean]} undoScale                  Whether the container's scale() should be undone
 * @param  {[HTMLElement]} container              The parent the element will be placed in
 * @return {Object}                               The boundingClientRect of el, with specified adjustments
 */
function getRect(el, relativeToContainingBlock, relativeToNonStaticParent, undoScale, container) {
  if (!el.getBoundingClientRect && el !== window) return;
  var elRect, top, left, bottom, right, height, width;
  if (el !== window && el.parentNode && el !== getWindowScrollingElement()) {
    elRect = el.getBoundingClientRect();
    top = elRect.top;
    left = elRect.left;
    bottom = elRect.bottom;
    right = elRect.right;
    height = elRect.height;
    width = elRect.width;
  } else {
    top = 0;
    left = 0;
    bottom = window.innerHeight;
    right = window.innerWidth;
    height = window.innerHeight;
    width = window.innerWidth;
  }
  if ((relativeToContainingBlock || relativeToNonStaticParent) && el !== window) {
    // Adjust for translate()
    container = container || el.parentNode;

    // solves #1123 (see: https://stackoverflow.com/a/37953806/6088312)
    // Not needed on <= IE11
    if (!IE11OrLess) {
      do {
        if (container && container.getBoundingClientRect && (css(container, 'transform') !== 'none' || relativeToNonStaticParent && css(container, 'position') !== 'static')) {
          var containerRect = container.getBoundingClientRect();

          // Set relative to edges of padding box of container
          top -= containerRect.top + parseInt(css(container, 'border-top-width'));
          left -= containerRect.left + parseInt(css(container, 'border-left-width'));
          bottom = top + elRect.height;
          right = left + elRect.width;
          break;
        }
        /* jshint boss:true */
      } while (container = container.parentNode);
    }
  }
  if (undoScale && el !== window) {
    // Adjust for scale()
    var elMatrix = matrix(container || el),
      scaleX = elMatrix && elMatrix.a,
      scaleY = elMatrix && elMatrix.d;
    if (elMatrix) {
      top /= scaleY;
      left /= scaleX;
      width /= scaleX;
      height /= scaleY;
      bottom = top + height;
      right = left + width;
    }
  }
  return {
    top: top,
    left: left,
    bottom: bottom,
    right: right,
    width: width,
    height: height
  };
}

/**
 * Checks if a side of an element is scrolled past a side of its parents
 * @param  {HTMLElement}  el           The element who's side being scrolled out of view is in question
 * @param  {String}       elSide       Side of the element in question ('top', 'left', 'right', 'bottom')
 * @param  {String}       parentSide   Side of the parent in question ('top', 'left', 'right', 'bottom')
 * @return {HTMLElement}               The parent scroll element that the el's side is scrolled past, or null if there is no such element
 */
function isScrolledPast(el, elSide, parentSide) {
  var parent = getParentAutoScrollElement(el, true),
    elSideVal = getRect(el)[elSide];

  /* jshint boss:true */
  while (parent) {
    var parentSideVal = getRect(parent)[parentSide],
      visible = void 0;
    {
      visible = elSideVal >= parentSideVal;
    }
    if (!visible) return parent;
    if (parent === getWindowScrollingElement()) break;
    parent = getParentAutoScrollElement(parent, false);
  }
  return false;
}

/**
 * Gets nth child of el, ignoring hidden children, sortable's elements (does not ignore clone if it's visible)
 * and non-draggable elements
 * @param  {HTMLElement} el       The parent element
 * @param  {Number} childNum      The index of the child
 * @param  {Object} options       Parent Sortable's options
 * @return {HTMLElement}          The child at index childNum, or null if not found
 */
function getChild(el, childNum, options, includeDragEl) {
  var currentChild = 0,
    i = 0,
    children = el.children;
  while (i < children.length) {
    if (children[i].style.display !== 'none' && children[i] !== Sortable.ghost && (includeDragEl || children[i] !== Sortable.dragged) && closest(children[i], options.draggable, el, false)) {
      if (currentChild === childNum) {
        return children[i];
      }
      currentChild++;
    }
    i++;
  }
  return null;
}

/**
 * Gets the last child in the el, ignoring ghostEl or invisible elements (clones)
 * @param  {HTMLElement} el       Parent element
 * @param  {selector} selector    Any other elements that should be ignored
 * @return {HTMLElement}          The last child, ignoring ghostEl
 */
function lastChild(el, selector) {
  var last = el.lastElementChild;
  while (last && (last === Sortable.ghost || css(last, 'display') === 'none' || selector && !matches(last, selector))) {
    last = last.previousElementSibling;
  }
  return last || null;
}

/**
 * Returns the index of an element within its parent for a selected set of
 * elements
 * @param  {HTMLElement} el
 * @param  {selector} selector
 * @return {number}
 */
function index(el, selector) {
  var index = 0;
  if (!el || !el.parentNode) {
    return -1;
  }

  /* jshint boss:true */
  while (el = el.previousElementSibling) {
    if (el.nodeName.toUpperCase() !== 'TEMPLATE' && el !== Sortable.clone && (!selector || matches(el, selector))) {
      index++;
    }
  }
  return index;
}

/**
 * Returns the scroll offset of the given element, added with all the scroll offsets of parent elements.
 * The value is returned in real pixels.
 * @param  {HTMLElement} el
 * @return {Array}             Offsets in the format of [left, top]
 */
function getRelativeScrollOffset(el) {
  var offsetLeft = 0,
    offsetTop = 0,
    winScroller = getWindowScrollingElement();
  if (el) {
    do {
      var elMatrix = matrix(el),
        scaleX = elMatrix.a,
        scaleY = elMatrix.d;
      offsetLeft += el.scrollLeft * scaleX;
      offsetTop += el.scrollTop * scaleY;
    } while (el !== winScroller && (el = el.parentNode));
  }
  return [offsetLeft, offsetTop];
}

/**
 * Returns the index of the object within the given array
 * @param  {Array} arr   Array that may or may not hold the object
 * @param  {Object} obj  An object that has a key-value pair unique to and identical to a key-value pair in the object you want to find
 * @return {Number}      The index of the object in the array, or -1
 */
function indexOfObject(arr, obj) {
  for (var i in arr) {
    if (!arr.hasOwnProperty(i)) continue;
    for (var key in obj) {
      if (obj.hasOwnProperty(key) && obj[key] === arr[i][key]) return Number(i);
    }
  }
  return -1;
}
function getParentAutoScrollElement(el, includeSelf) {
  // skip to window
  if (!el || !el.getBoundingClientRect) return getWindowScrollingElement();
  var elem = el;
  var gotSelf = false;
  do {
    // we don't need to get elem css if it isn't even overflowing in the first place (performance)
    if (elem.clientWidth < elem.scrollWidth || elem.clientHeight < elem.scrollHeight) {
      var elemCSS = css(elem);
      if (elem.clientWidth < elem.scrollWidth && (elemCSS.overflowX == 'auto' || elemCSS.overflowX == 'scroll') || elem.clientHeight < elem.scrollHeight && (elemCSS.overflowY == 'auto' || elemCSS.overflowY == 'scroll')) {
        if (!elem.getBoundingClientRect || elem === document.body) return getWindowScrollingElement();
        if (gotSelf || includeSelf) return elem;
        gotSelf = true;
      }
    }
    /* jshint boss:true */
  } while (elem = elem.parentNode);
  return getWindowScrollingElement();
}
function extend(dst, src) {
  if (dst && src) {
    for (var key in src) {
      if (src.hasOwnProperty(key)) {
        dst[key] = src[key];
      }
    }
  }
  return dst;
}
function isRectEqual(rect1, rect2) {
  return Math.round(rect1.top) === Math.round(rect2.top) && Math.round(rect1.left) === Math.round(rect2.left) && Math.round(rect1.height) === Math.round(rect2.height) && Math.round(rect1.width) === Math.round(rect2.width);
}
var _throttleTimeout;
function throttle(callback, ms) {
  return function () {
    if (!_throttleTimeout) {
      var args = arguments,
        _this = this;
      if (args.length === 1) {
        callback.call(_this, args[0]);
      } else {
        callback.apply(_this, args);
      }
      _throttleTimeout = setTimeout(function () {
        _throttleTimeout = void 0;
      }, ms);
    }
  };
}
function cancelThrottle() {
  clearTimeout(_throttleTimeout);
  _throttleTimeout = void 0;
}
function scrollBy(el, x, y) {
  el.scrollLeft += x;
  el.scrollTop += y;
}
function clone(el) {
  var Polymer = window.Polymer;
  var $ = window.jQuery || window.Zepto;
  if (Polymer && Polymer.dom) {
    return Polymer.dom(el).cloneNode(true);
  } else if ($) {
    return $(el).clone(true)[0];
  } else {
    return el.cloneNode(true);
  }
}
function getChildContainingRectFromElement(container, options, ghostEl) {
  var rect = {};
  Array.from(container.children).forEach(function (child) {
    var _rect$left, _rect$top, _rect$right, _rect$bottom;
    if (!closest(child, options.draggable, container, false) || child.animated || child === ghostEl) return;
    var childRect = getRect(child);
    rect.left = Math.min((_rect$left = rect.left) !== null && _rect$left !== void 0 ? _rect$left : Infinity, childRect.left);
    rect.top = Math.min((_rect$top = rect.top) !== null && _rect$top !== void 0 ? _rect$top : Infinity, childRect.top);
    rect.right = Math.max((_rect$right = rect.right) !== null && _rect$right !== void 0 ? _rect$right : -Infinity, childRect.right);
    rect.bottom = Math.max((_rect$bottom = rect.bottom) !== null && _rect$bottom !== void 0 ? _rect$bottom : -Infinity, childRect.bottom);
  });
  rect.width = rect.right - rect.left;
  rect.height = rect.bottom - rect.top;
  rect.x = rect.left;
  rect.y = rect.top;
  return rect;
}
var expando = 'Sortable' + new Date().getTime();

function AnimationStateManager() {
  var animationStates = [],
    animationCallbackId;
  return {
    captureAnimationState: function captureAnimationState() {
      animationStates = [];
      if (!this.options.animation) return;
      var children = [].slice.call(this.el.children);
      children.forEach(function (child) {
        if (css(child, 'display') === 'none' || child === Sortable.ghost) return;
        animationStates.push({
          target: child,
          rect: getRect(child)
        });
        var fromRect = _objectSpread2({}, animationStates[animationStates.length - 1].rect);

        // If animating: compensate for current animation
        if (child.thisAnimationDuration) {
          var childMatrix = matrix(child, true);
          if (childMatrix) {
            fromRect.top -= childMatrix.f;
            fromRect.left -= childMatrix.e;
          }
        }
        child.fromRect = fromRect;
      });
    },
    addAnimationState: function addAnimationState(state) {
      animationStates.push(state);
    },
    removeAnimationState: function removeAnimationState(target) {
      animationStates.splice(indexOfObject(animationStates, {
        target: target
      }), 1);
    },
    animateAll: function animateAll(callback) {
      var _this = this;
      if (!this.options.animation) {
        clearTimeout(animationCallbackId);
        if (typeof callback === 'function') callback();
        return;
      }
      var animating = false,
        animationTime = 0;
      animationStates.forEach(function (state) {
        var time = 0,
          target = state.target,
          fromRect = target.fromRect,
          toRect = getRect(target),
          prevFromRect = target.prevFromRect,
          prevToRect = target.prevToRect,
          animatingRect = state.rect,
          targetMatrix = matrix(target, true);
        if (targetMatrix) {
          // Compensate for current animation
          toRect.top -= targetMatrix.f;
          toRect.left -= targetMatrix.e;
        }
        target.toRect = toRect;
        if (target.thisAnimationDuration) {
          // Could also check if animatingRect is between fromRect and toRect
          if (isRectEqual(prevFromRect, toRect) && !isRectEqual(fromRect, toRect) &&
          // Make sure animatingRect is on line between toRect & fromRect
          (animatingRect.top - toRect.top) / (animatingRect.left - toRect.left) === (fromRect.top - toRect.top) / (fromRect.left - toRect.left)) {
            // If returning to same place as started from animation and on same axis
            time = calculateRealTime(animatingRect, prevFromRect, prevToRect, _this.options);
          }
        }

        // if fromRect != toRect: animate
        if (!isRectEqual(toRect, fromRect)) {
          target.prevFromRect = fromRect;
          target.prevToRect = toRect;
          if (!time) {
            time = _this.options.animation;
          }
          _this.animate(target, animatingRect, toRect, time);
        }
        if (time) {
          animating = true;
          animationTime = Math.max(animationTime, time);
          clearTimeout(target.animationResetTimer);
          target.animationResetTimer = setTimeout(function () {
            target.animationTime = 0;
            target.prevFromRect = null;
            target.fromRect = null;
            target.prevToRect = null;
            target.thisAnimationDuration = null;
          }, time);
          target.thisAnimationDuration = time;
        }
      });
      clearTimeout(animationCallbackId);
      if (!animating) {
        if (typeof callback === 'function') callback();
      } else {
        animationCallbackId = setTimeout(function () {
          if (typeof callback === 'function') callback();
        }, animationTime);
      }
      animationStates = [];
    },
    animate: function animate(target, currentRect, toRect, duration) {
      if (duration) {
        css(target, 'transition', '');
        css(target, 'transform', '');
        var elMatrix = matrix(this.el),
          scaleX = elMatrix && elMatrix.a,
          scaleY = elMatrix && elMatrix.d,
          translateX = (currentRect.left - toRect.left) / (scaleX || 1),
          translateY = (currentRect.top - toRect.top) / (scaleY || 1);
        target.animatingX = !!translateX;
        target.animatingY = !!translateY;
        css(target, 'transform', 'translate3d(' + translateX + 'px,' + translateY + 'px,0)');
        this.forRepaintDummy = repaint(target); // repaint

        css(target, 'transition', 'transform ' + duration + 'ms' + (this.options.easing ? ' ' + this.options.easing : ''));
        css(target, 'transform', 'translate3d(0,0,0)');
        typeof target.animated === 'number' && clearTimeout(target.animated);
        target.animated = setTimeout(function () {
          css(target, 'transition', '');
          css(target, 'transform', '');
          target.animated = false;
          target.animatingX = false;
          target.animatingY = false;
        }, duration);
      }
    }
  };
}
function repaint(target) {
  return target.offsetWidth;
}
function calculateRealTime(animatingRect, fromRect, toRect, options) {
  return Math.sqrt(Math.pow(fromRect.top - animatingRect.top, 2) + Math.pow(fromRect.left - animatingRect.left, 2)) / Math.sqrt(Math.pow(fromRect.top - toRect.top, 2) + Math.pow(fromRect.left - toRect.left, 2)) * options.animation;
}

var plugins = [];
var defaults = {
  initializeByDefault: true
};
var PluginManager = {
  mount: function mount(plugin) {
    // Set default static properties
    for (var option in defaults) {
      if (defaults.hasOwnProperty(option) && !(option in plugin)) {
        plugin[option] = defaults[option];
      }
    }
    plugins.forEach(function (p) {
      if (p.pluginName === plugin.pluginName) {
        throw "Sortable: Cannot mount plugin ".concat(plugin.pluginName, " more than once");
      }
    });
    plugins.push(plugin);
  },
  pluginEvent: function pluginEvent(eventName, sortable, evt) {
    var _this = this;
    this.eventCanceled = false;
    evt.cancel = function () {
      _this.eventCanceled = true;
    };
    var eventNameGlobal = eventName + 'Global';
    plugins.forEach(function (plugin) {
      if (!sortable[plugin.pluginName]) return;
      // Fire global events if it exists in this sortable
      if (sortable[plugin.pluginName][eventNameGlobal]) {
        sortable[plugin.pluginName][eventNameGlobal](_objectSpread2({
          sortable: sortable
        }, evt));
      }

      // Only fire plugin event if plugin is enabled in this sortable,
      // and plugin has event defined
      if (sortable.options[plugin.pluginName] && sortable[plugin.pluginName][eventName]) {
        sortable[plugin.pluginName][eventName](_objectSpread2({
          sortable: sortable
        }, evt));
      }
    });
  },
  initializePlugins: function initializePlugins(sortable, el, defaults, options) {
    plugins.forEach(function (plugin) {
      var pluginName = plugin.pluginName;
      if (!sortable.options[pluginName] && !plugin.initializeByDefault) return;
      var initialized = new plugin(sortable, el, sortable.options);
      initialized.sortable = sortable;
      initialized.options = sortable.options;
      sortable[pluginName] = initialized;

      // Add default options from plugin
      _extends(defaults, initialized.defaults);
    });
    for (var option in sortable.options) {
      if (!sortable.options.hasOwnProperty(option)) continue;
      var modified = this.modifyOption(sortable, option, sortable.options[option]);
      if (typeof modified !== 'undefined') {
        sortable.options[option] = modified;
      }
    }
  },
  getEventProperties: function getEventProperties(name, sortable) {
    var eventProperties = {};
    plugins.forEach(function (plugin) {
      if (typeof plugin.eventProperties !== 'function') return;
      _extends(eventProperties, plugin.eventProperties.call(sortable[plugin.pluginName], name));
    });
    return eventProperties;
  },
  modifyOption: function modifyOption(sortable, name, value) {
    var modifiedValue;
    plugins.forEach(function (plugin) {
      // Plugin must exist on the Sortable
      if (!sortable[plugin.pluginName]) return;

      // If static option listener exists for this option, call in the context of the Sortable's instance of this plugin
      if (plugin.optionListeners && typeof plugin.optionListeners[name] === 'function') {
        modifiedValue = plugin.optionListeners[name].call(sortable[plugin.pluginName], value);
      }
    });
    return modifiedValue;
  }
};

function dispatchEvent(_ref) {
  var sortable = _ref.sortable,
    rootEl = _ref.rootEl,
    name = _ref.name,
    targetEl = _ref.targetEl,
    cloneEl = _ref.cloneEl,
    toEl = _ref.toEl,
    fromEl = _ref.fromEl,
    oldIndex = _ref.oldIndex,
    newIndex = _ref.newIndex,
    oldDraggableIndex = _ref.oldDraggableIndex,
    newDraggableIndex = _ref.newDraggableIndex,
    originalEvent = _ref.originalEvent,
    putSortable = _ref.putSortable,
    extraEventProperties = _ref.extraEventProperties;
  sortable = sortable || rootEl && rootEl[expando];
  if (!sortable) return;
  var evt,
    options = sortable.options,
    onName = 'on' + name.charAt(0).toUpperCase() + name.substr(1);
  // Support for new CustomEvent feature
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent(name, {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent('Event');
    evt.initEvent(name, true, true);
  }
  evt.to = toEl || rootEl;
  evt.from = fromEl || rootEl;
  evt.item = targetEl || rootEl;
  evt.clone = cloneEl;
  evt.oldIndex = oldIndex;
  evt.newIndex = newIndex;
  evt.oldDraggableIndex = oldDraggableIndex;
  evt.newDraggableIndex = newDraggableIndex;
  evt.originalEvent = originalEvent;
  evt.pullMode = putSortable ? putSortable.lastPutMode : undefined;
  var allEventProperties = _objectSpread2(_objectSpread2({}, extraEventProperties), PluginManager.getEventProperties(name, sortable));
  for (var option in allEventProperties) {
    evt[option] = allEventProperties[option];
  }
  if (rootEl) {
    rootEl.dispatchEvent(evt);
  }
  if (options[onName]) {
    options[onName].call(sortable, evt);
  }
}

var _excluded = ["evt"];
var pluginEvent = function pluginEvent(eventName, sortable) {
  var _ref = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
    originalEvent = _ref.evt,
    data = _objectWithoutProperties(_ref, _excluded);
  PluginManager.pluginEvent.bind(Sortable)(eventName, sortable, _objectSpread2({
    dragEl: dragEl,
    parentEl: parentEl,
    ghostEl: ghostEl,
    rootEl: rootEl,
    nextEl: nextEl,
    lastDownEl: lastDownEl,
    cloneEl: cloneEl,
    cloneHidden: cloneHidden,
    dragStarted: moved,
    putSortable: putSortable,
    activeSortable: Sortable.active,
    originalEvent: originalEvent,
    oldIndex: oldIndex,
    oldDraggableIndex: oldDraggableIndex,
    newIndex: newIndex,
    newDraggableIndex: newDraggableIndex,
    hideGhostForTarget: _hideGhostForTarget,
    unhideGhostForTarget: _unhideGhostForTarget,
    cloneNowHidden: function cloneNowHidden() {
      cloneHidden = true;
    },
    cloneNowShown: function cloneNowShown() {
      cloneHidden = false;
    },
    dispatchSortableEvent: function dispatchSortableEvent(name) {
      _dispatchEvent({
        sortable: sortable,
        name: name,
        originalEvent: originalEvent
      });
    }
  }, data));
};
function _dispatchEvent(info) {
  dispatchEvent(_objectSpread2({
    putSortable: putSortable,
    cloneEl: cloneEl,
    targetEl: dragEl,
    rootEl: rootEl,
    oldIndex: oldIndex,
    oldDraggableIndex: oldDraggableIndex,
    newIndex: newIndex,
    newDraggableIndex: newDraggableIndex
  }, info));
}
var dragEl,
  parentEl,
  ghostEl,
  rootEl,
  nextEl,
  lastDownEl,
  cloneEl,
  cloneHidden,
  oldIndex,
  newIndex,
  oldDraggableIndex,
  newDraggableIndex,
  activeGroup,
  putSortable,
  awaitingDragStarted = false,
  ignoreNextClick = false,
  sortables = [],
  tapEvt,
  touchEvt,
  lastDx,
  lastDy,
  tapDistanceLeft,
  tapDistanceTop,
  moved,
  lastTarget,
  lastDirection,
  pastFirstInvertThresh = false,
  isCircumstantialInvert = false,
  targetMoveDistance,
  // For positioning ghost absolutely
  ghostRelativeParent,
  ghostRelativeParentInitialScroll = [],
  // (left, top)

  _silent = false,
  savedInputChecked = [];

/** @const */
var documentExists = typeof document !== 'undefined',
  PositionGhostAbsolutely = IOS,
  CSSFloatProperty = Edge || IE11OrLess ? 'cssFloat' : 'float',
  // This will not pass for IE9, because IE9 DnD only works on anchors
  supportDraggable = documentExists && !ChromeForAndroid && !IOS && 'draggable' in document.createElement('div'),
  supportCssPointerEvents = function () {
    if (!documentExists) return;
    // false when <= IE11
    if (IE11OrLess) {
      return false;
    }
    var el = document.createElement('x');
    el.style.cssText = 'pointer-events:auto';
    return el.style.pointerEvents === 'auto';
  }(),
  _detectDirection = function _detectDirection(el, options) {
    var elCSS = css(el),
      elWidth = parseInt(elCSS.width) - parseInt(elCSS.paddingLeft) - parseInt(elCSS.paddingRight) - parseInt(elCSS.borderLeftWidth) - parseInt(elCSS.borderRightWidth),
      child1 = getChild(el, 0, options),
      child2 = getChild(el, 1, options),
      firstChildCSS = child1 && css(child1),
      secondChildCSS = child2 && css(child2),
      firstChildWidth = firstChildCSS && parseInt(firstChildCSS.marginLeft) + parseInt(firstChildCSS.marginRight) + getRect(child1).width,
      secondChildWidth = secondChildCSS && parseInt(secondChildCSS.marginLeft) + parseInt(secondChildCSS.marginRight) + getRect(child2).width;
    if (elCSS.display === 'flex') {
      return elCSS.flexDirection === 'column' || elCSS.flexDirection === 'column-reverse' ? 'vertical' : 'horizontal';
    }
    if (elCSS.display === 'grid') {
      return elCSS.gridTemplateColumns.split(' ').length <= 1 ? 'vertical' : 'horizontal';
    }
    if (child1 && firstChildCSS["float"] && firstChildCSS["float"] !== 'none') {
      var touchingSideChild2 = firstChildCSS["float"] === 'left' ? 'left' : 'right';
      return child2 && (secondChildCSS.clear === 'both' || secondChildCSS.clear === touchingSideChild2) ? 'vertical' : 'horizontal';
    }
    return child1 && (firstChildCSS.display === 'block' || firstChildCSS.display === 'flex' || firstChildCSS.display === 'table' || firstChildCSS.display === 'grid' || firstChildWidth >= elWidth && elCSS[CSSFloatProperty] === 'none' || child2 && elCSS[CSSFloatProperty] === 'none' && firstChildWidth + secondChildWidth > elWidth) ? 'vertical' : 'horizontal';
  },
  _dragElInRowColumn = function _dragElInRowColumn(dragRect, targetRect, vertical) {
    var dragElS1Opp = vertical ? dragRect.left : dragRect.top,
      dragElS2Opp = vertical ? dragRect.right : dragRect.bottom,
      dragElOppLength = vertical ? dragRect.width : dragRect.height,
      targetS1Opp = vertical ? targetRect.left : targetRect.top,
      targetS2Opp = vertical ? targetRect.right : targetRect.bottom,
      targetOppLength = vertical ? targetRect.width : targetRect.height;
    return dragElS1Opp === targetS1Opp || dragElS2Opp === targetS2Opp || dragElS1Opp + dragElOppLength / 2 === targetS1Opp + targetOppLength / 2;
  },
  /**
   * Detects first nearest empty sortable to X and Y position using emptyInsertThreshold.
   * @param  {Number} x      X position
   * @param  {Number} y      Y position
   * @return {HTMLElement}   Element of the first found nearest Sortable
   */
  _detectNearestEmptySortable = function _detectNearestEmptySortable(x, y) {
    var ret;
    sortables.some(function (sortable) {
      var threshold = sortable[expando].options.emptyInsertThreshold;
      if (!threshold || lastChild(sortable)) return;
      var rect = getRect(sortable),
        insideHorizontally = x >= rect.left - threshold && x <= rect.right + threshold,
        insideVertically = y >= rect.top - threshold && y <= rect.bottom + threshold;
      if (insideHorizontally && insideVertically) {
        return ret = sortable;
      }
    });
    return ret;
  },
  _prepareGroup = function _prepareGroup(options) {
    function toFn(value, pull) {
      return function (to, from, dragEl, evt) {
        var sameGroup = to.options.group.name && from.options.group.name && to.options.group.name === from.options.group.name;
        if (value == null && (pull || sameGroup)) {
          // Default pull value
          // Default pull and put value if same group
          return true;
        } else if (value == null || value === false) {
          return false;
        } else if (pull && value === 'clone') {
          return value;
        } else if (typeof value === 'function') {
          return toFn(value(to, from, dragEl, evt), pull)(to, from, dragEl, evt);
        } else {
          var otherGroup = (pull ? to : from).options.group.name;
          return value === true || typeof value === 'string' && value === otherGroup || value.join && value.indexOf(otherGroup) > -1;
        }
      };
    }
    var group = {};
    var originalGroup = options.group;
    if (!originalGroup || _typeof(originalGroup) != 'object') {
      originalGroup = {
        name: originalGroup
      };
    }
    group.name = originalGroup.name;
    group.checkPull = toFn(originalGroup.pull, true);
    group.checkPut = toFn(originalGroup.put);
    group.revertClone = originalGroup.revertClone;
    options.group = group;
  },
  _hideGhostForTarget = function _hideGhostForTarget() {
    if (!supportCssPointerEvents && ghostEl) {
      css(ghostEl, 'display', 'none');
    }
  },
  _unhideGhostForTarget = function _unhideGhostForTarget() {
    if (!supportCssPointerEvents && ghostEl) {
      css(ghostEl, 'display', '');
    }
  };

// #1184 fix - Prevent click event on fallback if dragged but item not changed position
if (documentExists && !ChromeForAndroid) {
  document.addEventListener('click', function (evt) {
    if (ignoreNextClick) {
      evt.preventDefault();
      evt.stopPropagation && evt.stopPropagation();
      evt.stopImmediatePropagation && evt.stopImmediatePropagation();
      ignoreNextClick = false;
      return false;
    }
  }, true);
}
var nearestEmptyInsertDetectEvent = function nearestEmptyInsertDetectEvent(evt) {
  if (dragEl) {
    evt = evt.touches ? evt.touches[0] : evt;
    var nearest = _detectNearestEmptySortable(evt.clientX, evt.clientY);
    if (nearest) {
      // Create imitation event
      var event = {};
      for (var i in evt) {
        if (evt.hasOwnProperty(i)) {
          event[i] = evt[i];
        }
      }
      event.target = event.rootEl = nearest;
      event.preventDefault = void 0;
      event.stopPropagation = void 0;
      nearest[expando]._onDragOver(event);
    }
  }
};
var _checkOutsideTargetEl = function _checkOutsideTargetEl(evt) {
  if (dragEl) {
    dragEl.parentNode[expando]._isOutsideThisEl(evt.target);
  }
};

/**
 * @class  Sortable
 * @param  {HTMLElement}  el
 * @param  {Object}       [options]
 */
function Sortable(el, options) {
  if (!(el && el.nodeType && el.nodeType === 1)) {
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(el));
  }
  this.el = el; // root element
  this.options = options = _extends({}, options);

  // Export instance
  el[expando] = this;
  var defaults = {
    group: null,
    sort: true,
    disabled: false,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(el.nodeName) ? '>li' : '>*',
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: false,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: true,
    direction: function direction() {
      return _detectDirection(el, this.options);
    },
    ghostClass: 'sortable-ghost',
    chosenClass: 'sortable-chosen',
    dragClass: 'sortable-drag',
    ignore: 'a, img',
    filter: null,
    preventOnFilter: true,
    animation: 0,
    easing: null,
    setData: function setData(dataTransfer, dragEl) {
      dataTransfer.setData('Text', dragEl.textContent);
    },
    dropBubble: false,
    dragoverBubble: false,
    dataIdAttr: 'data-id',
    delay: 0,
    delayOnTouchOnly: false,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: false,
    fallbackClass: 'sortable-fallback',
    fallbackOnBody: false,
    fallbackTolerance: 0,
    fallbackOffset: {
      x: 0,
      y: 0
    },
    // Disabled on Safari: #1571; Enabled on Safari IOS: #2244
    supportPointer: Sortable.supportPointer !== false && 'PointerEvent' in window && (!Safari || IOS),
    emptyInsertThreshold: 5
  };
  PluginManager.initializePlugins(this, el, defaults);

  // Set default options
  for (var name in defaults) {
    !(name in options) && (options[name] = defaults[name]);
  }
  _prepareGroup(options);

  // Bind all private methods
  for (var fn in this) {
    if (fn.charAt(0) === '_' && typeof this[fn] === 'function') {
      this[fn] = this[fn].bind(this);
    }
  }

  // Setup drag mode
  this.nativeDraggable = options.forceFallback ? false : supportDraggable;
  if (this.nativeDraggable) {
    // Touch start threshold cannot be greater than the native dragstart threshold
    this.options.touchStartThreshold = 1;
  }

  // Bind events
  if (options.supportPointer) {
    on(el, 'pointerdown', this._onTapStart);
  } else {
    on(el, 'mousedown', this._onTapStart);
    on(el, 'touchstart', this._onTapStart);
  }
  if (this.nativeDraggable) {
    on(el, 'dragover', this);
    on(el, 'dragenter', this);
  }
  sortables.push(this.el);

  // Restore sorting
  options.store && options.store.get && this.sort(options.store.get(this) || []);

  // Add animation state manager
  _extends(this, AnimationStateManager());
}
Sortable.prototype = /** @lends Sortable.prototype */{
  constructor: Sortable,
  _isOutsideThisEl: function _isOutsideThisEl(target) {
    if (!this.el.contains(target) && target !== this.el) {
      lastTarget = null;
    }
  },
  _getDirection: function _getDirection(evt, target) {
    return typeof this.options.direction === 'function' ? this.options.direction.call(this, evt, target, dragEl) : this.options.direction;
  },
  _onTapStart: function _onTapStart( /** Event|TouchEvent */evt) {
    if (!evt.cancelable) return;
    var _this = this,
      el = this.el,
      options = this.options,
      preventOnFilter = options.preventOnFilter,
      type = evt.type,
      touch = evt.touches && evt.touches[0] || evt.pointerType && evt.pointerType === 'touch' && evt,
      target = (touch || evt).target,
      originalTarget = evt.target.shadowRoot && (evt.path && evt.path[0] || evt.composedPath && evt.composedPath()[0]) || target,
      filter = options.filter;
    _saveInputCheckedState(el);

    // Don't trigger start event when an element is been dragged, otherwise the evt.oldindex always wrong when set option.group.
    if (dragEl) {
      return;
    }
    if (/mousedown|pointerdown/.test(type) && evt.button !== 0 || options.disabled) {
      return; // only left button and enabled
    }

    // cancel dnd if original target is content editable
    if (originalTarget.isContentEditable) {
      return;
    }

    // Safari ignores further event handling after mousedown
    if (!this.nativeDraggable && Safari && target && target.tagName.toUpperCase() === 'SELECT') {
      return;
    }
    target = closest(target, options.draggable, el, false);
    if (target && target.animated) {
      return;
    }
    if (lastDownEl === target) {
      // Ignoring duplicate `down`
      return;
    }

    // Get the index of the dragged element within its parent
    oldIndex = index(target);
    oldDraggableIndex = index(target, options.draggable);

    // Check filter
    if (typeof filter === 'function') {
      if (filter.call(this, evt, target, this)) {
        _dispatchEvent({
          sortable: _this,
          rootEl: originalTarget,
          name: 'filter',
          targetEl: target,
          toEl: el,
          fromEl: el
        });
        pluginEvent('filter', _this, {
          evt: evt
        });
        preventOnFilter && evt.preventDefault();
        return; // cancel dnd
      }
    } else if (filter) {
      filter = filter.split(',').some(function (criteria) {
        criteria = closest(originalTarget, criteria.trim(), el, false);
        if (criteria) {
          _dispatchEvent({
            sortable: _this,
            rootEl: criteria,
            name: 'filter',
            targetEl: target,
            fromEl: el,
            toEl: el
          });
          pluginEvent('filter', _this, {
            evt: evt
          });
          return true;
        }
      });
      if (filter) {
        preventOnFilter && evt.preventDefault();
        return; // cancel dnd
      }
    }
    if (options.handle && !closest(originalTarget, options.handle, el, false)) {
      return;
    }

    // Prepare `dragstart`
    this._prepareDragStart(evt, touch, target);
  },
  _prepareDragStart: function _prepareDragStart( /** Event */evt, /** Touch */touch, /** HTMLElement */target) {
    var _this = this,
      el = _this.el,
      options = _this.options,
      ownerDocument = el.ownerDocument,
      dragStartFn;
    if (target && !dragEl && target.parentNode === el) {
      var dragRect = getRect(target);
      rootEl = el;
      dragEl = target;
      parentEl = dragEl.parentNode;
      nextEl = dragEl.nextSibling;
      lastDownEl = target;
      activeGroup = options.group;
      Sortable.dragged = dragEl;
      tapEvt = {
        target: dragEl,
        clientX: (touch || evt).clientX,
        clientY: (touch || evt).clientY
      };
      tapDistanceLeft = tapEvt.clientX - dragRect.left;
      tapDistanceTop = tapEvt.clientY - dragRect.top;
      this._lastX = (touch || evt).clientX;
      this._lastY = (touch || evt).clientY;
      dragEl.style['will-change'] = 'all';
      dragStartFn = function dragStartFn() {
        pluginEvent('delayEnded', _this, {
          evt: evt
        });
        if (Sortable.eventCanceled) {
          _this._onDrop();
          return;
        }
        // Delayed drag has been triggered
        // we can re-enable the events: touchmove/mousemove
        _this._disableDelayedDragEvents();
        if (!FireFox && _this.nativeDraggable) {
          dragEl.draggable = true;
        }

        // Bind the events: dragstart/dragend
        _this._triggerDragStart(evt, touch);

        // Drag start event
        _dispatchEvent({
          sortable: _this,
          name: 'choose',
          originalEvent: evt
        });

        // Chosen item
        toggleClass(dragEl, options.chosenClass, true);
      };

      // Disable "draggable"
      options.ignore.split(',').forEach(function (criteria) {
        find(dragEl, criteria.trim(), _disableDraggable);
      });
      on(ownerDocument, 'dragover', nearestEmptyInsertDetectEvent);
      on(ownerDocument, 'mousemove', nearestEmptyInsertDetectEvent);
      on(ownerDocument, 'touchmove', nearestEmptyInsertDetectEvent);
      if (options.supportPointer) {
        on(ownerDocument, 'pointerup', _this._onDrop);
        // Native D&D triggers pointercancel
        !this.nativeDraggable && on(ownerDocument, 'pointercancel', _this._onDrop);
      } else {
        on(ownerDocument, 'mouseup', _this._onDrop);
        on(ownerDocument, 'touchend', _this._onDrop);
        on(ownerDocument, 'touchcancel', _this._onDrop);
      }

      // Make dragEl draggable (must be before delay for FireFox)
      if (FireFox && this.nativeDraggable) {
        this.options.touchStartThreshold = 4;
        dragEl.draggable = true;
      }
      pluginEvent('delayStart', this, {
        evt: evt
      });

      // Delay is impossible for native DnD in Edge or IE
      if (options.delay && (!options.delayOnTouchOnly || touch) && (!this.nativeDraggable || !(Edge || IE11OrLess))) {
        if (Sortable.eventCanceled) {
          this._onDrop();
          return;
        }
        // If the user moves the pointer or let go the click or touch
        // before the delay has been reached:
        // disable the delayed drag
        if (options.supportPointer) {
          on(ownerDocument, 'pointerup', _this._disableDelayedDrag);
          on(ownerDocument, 'pointercancel', _this._disableDelayedDrag);
        } else {
          on(ownerDocument, 'mouseup', _this._disableDelayedDrag);
          on(ownerDocument, 'touchend', _this._disableDelayedDrag);
          on(ownerDocument, 'touchcancel', _this._disableDelayedDrag);
        }
        on(ownerDocument, 'mousemove', _this._delayedDragTouchMoveHandler);
        on(ownerDocument, 'touchmove', _this._delayedDragTouchMoveHandler);
        options.supportPointer && on(ownerDocument, 'pointermove', _this._delayedDragTouchMoveHandler);
        _this._dragStartTimer = setTimeout(dragStartFn, options.delay);
      } else {
        dragStartFn();
      }
    }
  },
  _delayedDragTouchMoveHandler: function _delayedDragTouchMoveHandler( /** TouchEvent|PointerEvent **/e) {
    var touch = e.touches ? e.touches[0] : e;
    if (Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1))) {
      this._disableDelayedDrag();
    }
  },
  _disableDelayedDrag: function _disableDelayedDrag() {
    dragEl && _disableDraggable(dragEl);
    clearTimeout(this._dragStartTimer);
    this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function _disableDelayedDragEvents() {
    var ownerDocument = this.el.ownerDocument;
    off(ownerDocument, 'mouseup', this._disableDelayedDrag);
    off(ownerDocument, 'touchend', this._disableDelayedDrag);
    off(ownerDocument, 'touchcancel', this._disableDelayedDrag);
    off(ownerDocument, 'pointerup', this._disableDelayedDrag);
    off(ownerDocument, 'pointercancel', this._disableDelayedDrag);
    off(ownerDocument, 'mousemove', this._delayedDragTouchMoveHandler);
    off(ownerDocument, 'touchmove', this._delayedDragTouchMoveHandler);
    off(ownerDocument, 'pointermove', this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function _triggerDragStart( /** Event */evt, /** Touch */touch) {
    touch = touch || evt.pointerType == 'touch' && evt;
    if (!this.nativeDraggable || touch) {
      if (this.options.supportPointer) {
        on(document, 'pointermove', this._onTouchMove);
      } else if (touch) {
        on(document, 'touchmove', this._onTouchMove);
      } else {
        on(document, 'mousemove', this._onTouchMove);
      }
    } else {
      on(dragEl, 'dragend', this);
      on(rootEl, 'dragstart', this._onDragStart);
    }
    try {
      if (document.selection) {
        _nextTick(function () {
          document.selection.empty();
        });
      } else {
        window.getSelection().removeAllRanges();
      }
    } catch (err) {}
  },
  _dragStarted: function _dragStarted(fallback, evt) {
    awaitingDragStarted = false;
    if (rootEl && dragEl) {
      pluginEvent('dragStarted', this, {
        evt: evt
      });
      if (this.nativeDraggable) {
        on(document, 'dragover', _checkOutsideTargetEl);
      }
      var options = this.options;

      // Apply effect
      !fallback && toggleClass(dragEl, options.dragClass, false);
      toggleClass(dragEl, options.ghostClass, true);
      Sortable.active = this;
      fallback && this._appendGhost();

      // Drag start event
      _dispatchEvent({
        sortable: this,
        name: 'start',
        originalEvent: evt
      });
    } else {
      this._nulling();
    }
  },
  _emulateDragOver: function _emulateDragOver() {
    if (touchEvt) {
      this._lastX = touchEvt.clientX;
      this._lastY = touchEvt.clientY;
      _hideGhostForTarget();
      var target = document.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
      var parent = target;
      while (target && target.shadowRoot) {
        target = target.shadowRoot.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
        if (target === parent) break;
        parent = target;
      }
      dragEl.parentNode[expando]._isOutsideThisEl(target);
      if (parent) {
        do {
          if (parent[expando]) {
            var inserted = void 0;
            inserted = parent[expando]._onDragOver({
              clientX: touchEvt.clientX,
              clientY: touchEvt.clientY,
              target: target,
              rootEl: parent
            });
            if (inserted && !this.options.dragoverBubble) {
              break;
            }
          }
          target = parent; // store last element
        }
        /* jshint boss:true */ while (parent = getParentOrHost(parent));
      }
      _unhideGhostForTarget();
    }
  },
  _onTouchMove: function _onTouchMove( /**TouchEvent*/evt) {
    if (tapEvt) {
      var options = this.options,
        fallbackTolerance = options.fallbackTolerance,
        fallbackOffset = options.fallbackOffset,
        touch = evt.touches ? evt.touches[0] : evt,
        ghostMatrix = ghostEl && matrix(ghostEl, true),
        scaleX = ghostEl && ghostMatrix && ghostMatrix.a,
        scaleY = ghostEl && ghostMatrix && ghostMatrix.d,
        relativeScrollOffset = PositionGhostAbsolutely && ghostRelativeParent && getRelativeScrollOffset(ghostRelativeParent),
        dx = (touch.clientX - tapEvt.clientX + fallbackOffset.x) / (scaleX || 1) + (relativeScrollOffset ? relativeScrollOffset[0] - ghostRelativeParentInitialScroll[0] : 0) / (scaleX || 1),
        dy = (touch.clientY - tapEvt.clientY + fallbackOffset.y) / (scaleY || 1) + (relativeScrollOffset ? relativeScrollOffset[1] - ghostRelativeParentInitialScroll[1] : 0) / (scaleY || 1);

      // only set the status to dragging, when we are actually dragging
      if (!Sortable.active && !awaitingDragStarted) {
        if (fallbackTolerance && Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) < fallbackTolerance) {
          return;
        }
        this._onDragStart(evt, true);
      }
      if (ghostEl) {
        if (ghostMatrix) {
          ghostMatrix.e += dx - (lastDx || 0);
          ghostMatrix.f += dy - (lastDy || 0);
        } else {
          ghostMatrix = {
            a: 1,
            b: 0,
            c: 0,
            d: 1,
            e: dx,
            f: dy
          };
        }
        var cssMatrix = "matrix(".concat(ghostMatrix.a, ",").concat(ghostMatrix.b, ",").concat(ghostMatrix.c, ",").concat(ghostMatrix.d, ",").concat(ghostMatrix.e, ",").concat(ghostMatrix.f, ")");
        css(ghostEl, 'webkitTransform', cssMatrix);
        css(ghostEl, 'mozTransform', cssMatrix);
        css(ghostEl, 'msTransform', cssMatrix);
        css(ghostEl, 'transform', cssMatrix);
        lastDx = dx;
        lastDy = dy;
        touchEvt = touch;
      }
      evt.cancelable && evt.preventDefault();
    }
  },
  _appendGhost: function _appendGhost() {
    // Bug if using scale(): https://stackoverflow.com/questions/2637058
    // Not being adjusted for
    if (!ghostEl) {
      var container = this.options.fallbackOnBody ? document.body : rootEl,
        rect = getRect(dragEl, true, PositionGhostAbsolutely, true, container),
        options = this.options;

      // Position absolutely
      if (PositionGhostAbsolutely) {
        // Get relatively positioned parent
        ghostRelativeParent = container;
        while (css(ghostRelativeParent, 'position') === 'static' && css(ghostRelativeParent, 'transform') === 'none' && ghostRelativeParent !== document) {
          ghostRelativeParent = ghostRelativeParent.parentNode;
        }
        if (ghostRelativeParent !== document.body && ghostRelativeParent !== document.documentElement) {
          if (ghostRelativeParent === document) ghostRelativeParent = getWindowScrollingElement();
          rect.top += ghostRelativeParent.scrollTop;
          rect.left += ghostRelativeParent.scrollLeft;
        } else {
          ghostRelativeParent = getWindowScrollingElement();
        }
        ghostRelativeParentInitialScroll = getRelativeScrollOffset(ghostRelativeParent);
      }
      ghostEl = dragEl.cloneNode(true);
      toggleClass(ghostEl, options.ghostClass, false);
      toggleClass(ghostEl, options.fallbackClass, true);
      toggleClass(ghostEl, options.dragClass, true);
      css(ghostEl, 'transition', '');
      css(ghostEl, 'transform', '');
      css(ghostEl, 'box-sizing', 'border-box');
      css(ghostEl, 'margin', 0);
      css(ghostEl, 'top', rect.top);
      css(ghostEl, 'left', rect.left);
      css(ghostEl, 'width', rect.width);
      css(ghostEl, 'height', rect.height);
      css(ghostEl, 'opacity', '0.8');
      css(ghostEl, 'position', PositionGhostAbsolutely ? 'absolute' : 'fixed');
      css(ghostEl, 'zIndex', '100000');
      css(ghostEl, 'pointerEvents', 'none');
      Sortable.ghost = ghostEl;
      container.appendChild(ghostEl);

      // Set transform-origin
      css(ghostEl, 'transform-origin', tapDistanceLeft / parseInt(ghostEl.style.width) * 100 + '% ' + tapDistanceTop / parseInt(ghostEl.style.height) * 100 + '%');
    }
  },
  _onDragStart: function _onDragStart( /**Event*/evt, /**boolean*/fallback) {
    var _this = this;
    var dataTransfer = evt.dataTransfer;
    var options = _this.options;
    pluginEvent('dragStart', this, {
      evt: evt
    });
    if (Sortable.eventCanceled) {
      this._onDrop();
      return;
    }
    pluginEvent('setupClone', this);
    if (!Sortable.eventCanceled) {
      cloneEl = clone(dragEl);
      cloneEl.removeAttribute("id");
      cloneEl.draggable = false;
      cloneEl.style['will-change'] = '';
      this._hideClone();
      toggleClass(cloneEl, this.options.chosenClass, false);
      Sortable.clone = cloneEl;
    }

    // #1143: IFrame support workaround
    _this.cloneId = _nextTick(function () {
      pluginEvent('clone', _this);
      if (Sortable.eventCanceled) return;
      if (!_this.options.removeCloneOnHide) {
        rootEl.insertBefore(cloneEl, dragEl);
      }
      _this._hideClone();
      _dispatchEvent({
        sortable: _this,
        name: 'clone'
      });
    });
    !fallback && toggleClass(dragEl, options.dragClass, true);

    // Set proper drop events
    if (fallback) {
      ignoreNextClick = true;
      _this._loopId = setInterval(_this._emulateDragOver, 50);
    } else {
      // Undo what was set in _prepareDragStart before drag started
      off(document, 'mouseup', _this._onDrop);
      off(document, 'touchend', _this._onDrop);
      off(document, 'touchcancel', _this._onDrop);
      if (dataTransfer) {
        dataTransfer.effectAllowed = 'move';
        options.setData && options.setData.call(_this, dataTransfer, dragEl);
      }
      on(document, 'drop', _this);

      // #1276 fix:
      css(dragEl, 'transform', 'translateZ(0)');
    }
    awaitingDragStarted = true;
    _this._dragStartId = _nextTick(_this._dragStarted.bind(_this, fallback, evt));
    on(document, 'selectstart', _this);
    moved = true;
    window.getSelection().removeAllRanges();
    if (Safari) {
      css(document.body, 'user-select', 'none');
    }
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function _onDragOver( /**Event*/evt) {
    var el = this.el,
      target = evt.target,
      dragRect,
      targetRect,
      revert,
      options = this.options,
      group = options.group,
      activeSortable = Sortable.active,
      isOwner = activeGroup === group,
      canSort = options.sort,
      fromSortable = putSortable || activeSortable,
      vertical,
      _this = this,
      completedFired = false;
    if (_silent) return;
    function dragOverEvent(name, extra) {
      pluginEvent(name, _this, _objectSpread2({
        evt: evt,
        isOwner: isOwner,
        axis: vertical ? 'vertical' : 'horizontal',
        revert: revert,
        dragRect: dragRect,
        targetRect: targetRect,
        canSort: canSort,
        fromSortable: fromSortable,
        target: target,
        completed: completed,
        onMove: function onMove(target, after) {
          return _onMove(rootEl, el, dragEl, dragRect, target, getRect(target), evt, after);
        },
        changed: changed
      }, extra));
    }

    // Capture animation state
    function capture() {
      dragOverEvent('dragOverAnimationCapture');
      _this.captureAnimationState();
      if (_this !== fromSortable) {
        fromSortable.captureAnimationState();
      }
    }

    // Return invocation when dragEl is inserted (or completed)
    function completed(insertion) {
      dragOverEvent('dragOverCompleted', {
        insertion: insertion
      });
      if (insertion) {
        // Clones must be hidden before folding animation to capture dragRectAbsolute properly
        if (isOwner) {
          activeSortable._hideClone();
        } else {
          activeSortable._showClone(_this);
        }
        if (_this !== fromSortable) {
          // Set ghost class to new sortable's ghost class
          toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : activeSortable.options.ghostClass, false);
          toggleClass(dragEl, options.ghostClass, true);
        }
        if (putSortable !== _this && _this !== Sortable.active) {
          putSortable = _this;
        } else if (_this === Sortable.active && putSortable) {
          putSortable = null;
        }

        // Animation
        if (fromSortable === _this) {
          _this._ignoreWhileAnimating = target;
        }
        _this.animateAll(function () {
          dragOverEvent('dragOverAnimationComplete');
          _this._ignoreWhileAnimating = null;
        });
        if (_this !== fromSortable) {
          fromSortable.animateAll();
          fromSortable._ignoreWhileAnimating = null;
        }
      }

      // Null lastTarget if it is not inside a previously swapped element
      if (target === dragEl && !dragEl.animated || target === el && !target.animated) {
        lastTarget = null;
      }

      // no bubbling and not fallback
      if (!options.dragoverBubble && !evt.rootEl && target !== document) {
        dragEl.parentNode[expando]._isOutsideThisEl(evt.target);

        // Do not detect for empty insert if already inserted
        !insertion && nearestEmptyInsertDetectEvent(evt);
      }
      !options.dragoverBubble && evt.stopPropagation && evt.stopPropagation();
      return completedFired = true;
    }

    // Call when dragEl has been inserted
    function changed() {
      newIndex = index(dragEl);
      newDraggableIndex = index(dragEl, options.draggable);
      _dispatchEvent({
        sortable: _this,
        name: 'change',
        toEl: el,
        newIndex: newIndex,
        newDraggableIndex: newDraggableIndex,
        originalEvent: evt
      });
    }
    if (evt.preventDefault !== void 0) {
      evt.cancelable && evt.preventDefault();
    }
    target = closest(target, options.draggable, el, true);
    dragOverEvent('dragOver');
    if (Sortable.eventCanceled) return completedFired;
    if (dragEl.contains(evt.target) || target.animated && target.animatingX && target.animatingY || _this._ignoreWhileAnimating === target) {
      return completed(false);
    }
    ignoreNextClick = false;
    if (activeSortable && !options.disabled && (isOwner ? canSort || (revert = parentEl !== rootEl) // Reverting item into the original list
    : putSortable === this || (this.lastPutMode = activeGroup.checkPull(this, activeSortable, dragEl, evt)) && group.checkPut(this, activeSortable, dragEl, evt))) {
      vertical = this._getDirection(evt, target) === 'vertical';
      dragRect = getRect(dragEl);
      dragOverEvent('dragOverValid');
      if (Sortable.eventCanceled) return completedFired;
      if (revert) {
        parentEl = rootEl; // actualization
        capture();
        this._hideClone();
        dragOverEvent('revert');
        if (!Sortable.eventCanceled) {
          if (nextEl) {
            rootEl.insertBefore(dragEl, nextEl);
          } else {
            rootEl.appendChild(dragEl);
          }
        }
        return completed(true);
      }
      var elLastChild = lastChild(el, options.draggable);
      if (!elLastChild || _ghostIsLast(evt, vertical, this) && !elLastChild.animated) {
        // Insert to end of list

        // If already at end of list: Do not insert
        if (elLastChild === dragEl) {
          return completed(false);
        }

        // if there is a last element, it is the target
        if (elLastChild && el === evt.target) {
          target = elLastChild;
        }
        if (target) {
          targetRect = getRect(target);
        }
        if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, !!target) !== false) {
          capture();
          if (elLastChild && elLastChild.nextSibling) {
            // the last draggable element is not the last node
            el.insertBefore(dragEl, elLastChild.nextSibling);
          } else {
            el.appendChild(dragEl);
          }
          parentEl = el; // actualization

          changed();
          return completed(true);
        }
      } else if (elLastChild && _ghostIsFirst(evt, vertical, this)) {
        // Insert to start of list
        var firstChild = getChild(el, 0, options, true);
        if (firstChild === dragEl) {
          return completed(false);
        }
        target = firstChild;
        targetRect = getRect(target);
        if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, false) !== false) {
          capture();
          el.insertBefore(dragEl, firstChild);
          parentEl = el; // actualization

          changed();
          return completed(true);
        }
      } else if (target.parentNode === el) {
        targetRect = getRect(target);
        var direction = 0,
          targetBeforeFirstSwap,
          differentLevel = dragEl.parentNode !== el,
          differentRowCol = !_dragElInRowColumn(dragEl.animated && dragEl.toRect || dragRect, target.animated && target.toRect || targetRect, vertical),
          side1 = vertical ? 'top' : 'left',
          scrolledPastTop = isScrolledPast(target, 'top', 'top') || isScrolledPast(dragEl, 'top', 'top'),
          scrollBefore = scrolledPastTop ? scrolledPastTop.scrollTop : void 0;
        if (lastTarget !== target) {
          targetBeforeFirstSwap = targetRect[side1];
          pastFirstInvertThresh = false;
          isCircumstantialInvert = !differentRowCol && options.invertSwap || differentLevel;
        }
        direction = _getSwapDirection(evt, target, targetRect, vertical, differentRowCol ? 1 : options.swapThreshold, options.invertedSwapThreshold == null ? options.swapThreshold : options.invertedSwapThreshold, isCircumstantialInvert, lastTarget === target);
        var sibling;
        if (direction !== 0) {
          // Check if target is beside dragEl in respective direction (ignoring hidden elements)
          var dragIndex = index(dragEl);
          do {
            dragIndex -= direction;
            sibling = parentEl.children[dragIndex];
          } while (sibling && (css(sibling, 'display') === 'none' || sibling === ghostEl));
        }
        // If dragEl is already beside target: Do not insert
        if (direction === 0 || sibling === target) {
          return completed(false);
        }
        lastTarget = target;
        lastDirection = direction;
        var nextSibling = target.nextElementSibling,
          after = false;
        after = direction === 1;
        var moveVector = _onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, after);
        if (moveVector !== false) {
          if (moveVector === 1 || moveVector === -1) {
            after = moveVector === 1;
          }
          _silent = true;
          setTimeout(_unsilent, 30);
          capture();
          if (after && !nextSibling) {
            el.appendChild(dragEl);
          } else {
            target.parentNode.insertBefore(dragEl, after ? nextSibling : target);
          }

          // Undo chrome's scroll adjustment (has no effect on other browsers)
          if (scrolledPastTop) {
            scrollBy(scrolledPastTop, 0, scrollBefore - scrolledPastTop.scrollTop);
          }
          parentEl = dragEl.parentNode; // actualization

          // must be done before animation
          if (targetBeforeFirstSwap !== undefined && !isCircumstantialInvert) {
            targetMoveDistance = Math.abs(targetBeforeFirstSwap - getRect(target)[side1]);
          }
          changed();
          return completed(true);
        }
      }
      if (el.contains(dragEl)) {
        return completed(false);
      }
    }
    return false;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function _offMoveEvents() {
    off(document, 'mousemove', this._onTouchMove);
    off(document, 'touchmove', this._onTouchMove);
    off(document, 'pointermove', this._onTouchMove);
    off(document, 'dragover', nearestEmptyInsertDetectEvent);
    off(document, 'mousemove', nearestEmptyInsertDetectEvent);
    off(document, 'touchmove', nearestEmptyInsertDetectEvent);
  },
  _offUpEvents: function _offUpEvents() {
    var ownerDocument = this.el.ownerDocument;
    off(ownerDocument, 'mouseup', this._onDrop);
    off(ownerDocument, 'touchend', this._onDrop);
    off(ownerDocument, 'pointerup', this._onDrop);
    off(ownerDocument, 'pointercancel', this._onDrop);
    off(ownerDocument, 'touchcancel', this._onDrop);
    off(document, 'selectstart', this);
  },
  _onDrop: function _onDrop( /**Event*/evt) {
    var el = this.el,
      options = this.options;

    // Get the index of the dragged element within its parent
    newIndex = index(dragEl);
    newDraggableIndex = index(dragEl, options.draggable);
    pluginEvent('drop', this, {
      evt: evt
    });
    parentEl = dragEl && dragEl.parentNode;

    // Get again after plugin event
    newIndex = index(dragEl);
    newDraggableIndex = index(dragEl, options.draggable);
    if (Sortable.eventCanceled) {
      this._nulling();
      return;
    }
    awaitingDragStarted = false;
    isCircumstantialInvert = false;
    pastFirstInvertThresh = false;
    clearInterval(this._loopId);
    clearTimeout(this._dragStartTimer);
    _cancelNextTick(this.cloneId);
    _cancelNextTick(this._dragStartId);

    // Unbind events
    if (this.nativeDraggable) {
      off(document, 'drop', this);
      off(el, 'dragstart', this._onDragStart);
    }
    this._offMoveEvents();
    this._offUpEvents();
    if (Safari) {
      css(document.body, 'user-select', '');
    }
    css(dragEl, 'transform', '');
    if (evt) {
      if (moved) {
        evt.cancelable && evt.preventDefault();
        !options.dropBubble && evt.stopPropagation();
      }
      ghostEl && ghostEl.parentNode && ghostEl.parentNode.removeChild(ghostEl);
      if (rootEl === parentEl || putSortable && putSortable.lastPutMode !== 'clone') {
        // Remove clone(s)
        cloneEl && cloneEl.parentNode && cloneEl.parentNode.removeChild(cloneEl);
      }
      if (dragEl) {
        if (this.nativeDraggable) {
          off(dragEl, 'dragend', this);
        }
        _disableDraggable(dragEl);
        dragEl.style['will-change'] = '';

        // Remove classes
        // ghostClass is added in dragStarted
        if (moved && !awaitingDragStarted) {
          toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : this.options.ghostClass, false);
        }
        toggleClass(dragEl, this.options.chosenClass, false);

        // Drag stop event
        _dispatchEvent({
          sortable: this,
          name: 'unchoose',
          toEl: parentEl,
          newIndex: null,
          newDraggableIndex: null,
          originalEvent: evt
        });
        if (rootEl !== parentEl) {
          if (newIndex >= 0) {
            // Add event
            _dispatchEvent({
              rootEl: parentEl,
              name: 'add',
              toEl: parentEl,
              fromEl: rootEl,
              originalEvent: evt
            });

            // Remove event
            _dispatchEvent({
              sortable: this,
              name: 'remove',
              toEl: parentEl,
              originalEvent: evt
            });

            // drag from one list and drop into another
            _dispatchEvent({
              rootEl: parentEl,
              name: 'sort',
              toEl: parentEl,
              fromEl: rootEl,
              originalEvent: evt
            });
            _dispatchEvent({
              sortable: this,
              name: 'sort',
              toEl: parentEl,
              originalEvent: evt
            });
          }
          putSortable && putSortable.save();
        } else {
          if (newIndex !== oldIndex) {
            if (newIndex >= 0) {
              // drag & drop within the same list
              _dispatchEvent({
                sortable: this,
                name: 'update',
                toEl: parentEl,
                originalEvent: evt
              });
              _dispatchEvent({
                sortable: this,
                name: 'sort',
                toEl: parentEl,
                originalEvent: evt
              });
            }
          }
        }
        if (Sortable.active) {
          /* jshint eqnull:true */
          if (newIndex == null || newIndex === -1) {
            newIndex = oldIndex;
            newDraggableIndex = oldDraggableIndex;
          }
          _dispatchEvent({
            sortable: this,
            name: 'end',
            toEl: parentEl,
            originalEvent: evt
          });

          // Save sorting
          this.save();
        }
      }
    }
    this._nulling();
  },
  _nulling: function _nulling() {
    pluginEvent('nulling', this);
    rootEl = dragEl = parentEl = ghostEl = nextEl = cloneEl = lastDownEl = cloneHidden = tapEvt = touchEvt = moved = newIndex = newDraggableIndex = oldIndex = oldDraggableIndex = lastTarget = lastDirection = putSortable = activeGroup = Sortable.dragged = Sortable.ghost = Sortable.clone = Sortable.active = null;
    var el = this.el;
    savedInputChecked.forEach(function (checkEl) {
      if (el.contains(checkEl)) {
        checkEl.checked = true;
      }
    });
    savedInputChecked.length = lastDx = lastDy = 0;
  },
  handleEvent: function handleEvent( /**Event*/evt) {
    switch (evt.type) {
      case 'drop':
      case 'dragend':
        this._onDrop(evt);
        break;
      case 'dragenter':
      case 'dragover':
        if (dragEl) {
          this._onDragOver(evt);
          _globalDragOver(evt);
        }
        break;
      case 'selectstart':
        evt.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function toArray() {
    var order = [],
      el,
      children = this.el.children,
      i = 0,
      n = children.length,
      options = this.options;
    for (; i < n; i++) {
      el = children[i];
      if (closest(el, options.draggable, this.el, false)) {
        order.push(el.getAttribute(options.dataIdAttr) || _generateId(el));
      }
    }
    return order;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function sort(order, useAnimation) {
    var items = {},
      rootEl = this.el;
    this.toArray().forEach(function (id, i) {
      var el = rootEl.children[i];
      if (closest(el, this.options.draggable, rootEl, false)) {
        items[id] = el;
      }
    }, this);
    useAnimation && this.captureAnimationState();
    order.forEach(function (id) {
      if (items[id]) {
        rootEl.removeChild(items[id]);
        rootEl.appendChild(items[id]);
      }
    });
    useAnimation && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function save() {
    var store = this.options.store;
    store && store.set && store.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function closest$1(el, selector) {
    return closest(el, selector || this.options.draggable, this.el, false);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function option(name, value) {
    var options = this.options;
    if (value === void 0) {
      return options[name];
    } else {
      var modifiedValue = PluginManager.modifyOption(this, name, value);
      if (typeof modifiedValue !== 'undefined') {
        options[name] = modifiedValue;
      } else {
        options[name] = value;
      }
      if (name === 'group') {
        _prepareGroup(options);
      }
    }
  },
  /**
   * Destroy
   */
  destroy: function destroy() {
    pluginEvent('destroy', this);
    var el = this.el;
    el[expando] = null;
    off(el, 'mousedown', this._onTapStart);
    off(el, 'touchstart', this._onTapStart);
    off(el, 'pointerdown', this._onTapStart);
    if (this.nativeDraggable) {
      off(el, 'dragover', this);
      off(el, 'dragenter', this);
    }
    // Remove draggable attributes
    Array.prototype.forEach.call(el.querySelectorAll('[draggable]'), function (el) {
      el.removeAttribute('draggable');
    });
    this._onDrop();
    this._disableDelayedDragEvents();
    sortables.splice(sortables.indexOf(this.el), 1);
    this.el = el = null;
  },
  _hideClone: function _hideClone() {
    if (!cloneHidden) {
      pluginEvent('hideClone', this);
      if (Sortable.eventCanceled) return;
      css(cloneEl, 'display', 'none');
      if (this.options.removeCloneOnHide && cloneEl.parentNode) {
        cloneEl.parentNode.removeChild(cloneEl);
      }
      cloneHidden = true;
    }
  },
  _showClone: function _showClone(putSortable) {
    if (putSortable.lastPutMode !== 'clone') {
      this._hideClone();
      return;
    }
    if (cloneHidden) {
      pluginEvent('showClone', this);
      if (Sortable.eventCanceled) return;

      // show clone at dragEl or original position
      if (dragEl.parentNode == rootEl && !this.options.group.revertClone) {
        rootEl.insertBefore(cloneEl, dragEl);
      } else if (nextEl) {
        rootEl.insertBefore(cloneEl, nextEl);
      } else {
        rootEl.appendChild(cloneEl);
      }
      if (this.options.group.revertClone) {
        this.animate(dragEl, cloneEl);
      }
      css(cloneEl, 'display', '');
      cloneHidden = false;
    }
  }
};
function _globalDragOver( /**Event*/evt) {
  if (evt.dataTransfer) {
    evt.dataTransfer.dropEffect = 'move';
  }
  evt.cancelable && evt.preventDefault();
}
function _onMove(fromEl, toEl, dragEl, dragRect, targetEl, targetRect, originalEvent, willInsertAfter) {
  var evt,
    sortable = fromEl[expando],
    onMoveFn = sortable.options.onMove,
    retVal;
  // Support for new CustomEvent feature
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent('move', {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent('Event');
    evt.initEvent('move', true, true);
  }
  evt.to = toEl;
  evt.from = fromEl;
  evt.dragged = dragEl;
  evt.draggedRect = dragRect;
  evt.related = targetEl || toEl;
  evt.relatedRect = targetRect || getRect(toEl);
  evt.willInsertAfter = willInsertAfter;
  evt.originalEvent = originalEvent;
  fromEl.dispatchEvent(evt);
  if (onMoveFn) {
    retVal = onMoveFn.call(sortable, evt, originalEvent);
  }
  return retVal;
}
function _disableDraggable(el) {
  el.draggable = false;
}
function _unsilent() {
  _silent = false;
}
function _ghostIsFirst(evt, vertical, sortable) {
  var firstElRect = getRect(getChild(sortable.el, 0, sortable.options, true));
  var childContainingRect = getChildContainingRectFromElement(sortable.el, sortable.options, ghostEl);
  var spacer = 10;
  return vertical ? evt.clientX < childContainingRect.left - spacer || evt.clientY < firstElRect.top && evt.clientX < firstElRect.right : evt.clientY < childContainingRect.top - spacer || evt.clientY < firstElRect.bottom && evt.clientX < firstElRect.left;
}
function _ghostIsLast(evt, vertical, sortable) {
  var lastElRect = getRect(lastChild(sortable.el, sortable.options.draggable));
  var childContainingRect = getChildContainingRectFromElement(sortable.el, sortable.options, ghostEl);
  var spacer = 10;
  return vertical ? evt.clientX > childContainingRect.right + spacer || evt.clientY > lastElRect.bottom && evt.clientX > lastElRect.left : evt.clientY > childContainingRect.bottom + spacer || evt.clientX > lastElRect.right && evt.clientY > lastElRect.top;
}
function _getSwapDirection(evt, target, targetRect, vertical, swapThreshold, invertedSwapThreshold, invertSwap, isLastTarget) {
  var mouseOnAxis = vertical ? evt.clientY : evt.clientX,
    targetLength = vertical ? targetRect.height : targetRect.width,
    targetS1 = vertical ? targetRect.top : targetRect.left,
    targetS2 = vertical ? targetRect.bottom : targetRect.right,
    invert = false;
  if (!invertSwap) {
    // Never invert or create dragEl shadow when target movemenet causes mouse to move past the end of regular swapThreshold
    if (isLastTarget && targetMoveDistance < targetLength * swapThreshold) {
      // multiplied only by swapThreshold because mouse will already be inside target by (1 - threshold) * targetLength / 2
      // check if past first invert threshold on side opposite of lastDirection
      if (!pastFirstInvertThresh && (lastDirection === 1 ? mouseOnAxis > targetS1 + targetLength * invertedSwapThreshold / 2 : mouseOnAxis < targetS2 - targetLength * invertedSwapThreshold / 2)) {
        // past first invert threshold, do not restrict inverted threshold to dragEl shadow
        pastFirstInvertThresh = true;
      }
      if (!pastFirstInvertThresh) {
        // dragEl shadow (target move distance shadow)
        if (lastDirection === 1 ? mouseOnAxis < targetS1 + targetMoveDistance // over dragEl shadow
        : mouseOnAxis > targetS2 - targetMoveDistance) {
          return -lastDirection;
        }
      } else {
        invert = true;
      }
    } else {
      // Regular
      if (mouseOnAxis > targetS1 + targetLength * (1 - swapThreshold) / 2 && mouseOnAxis < targetS2 - targetLength * (1 - swapThreshold) / 2) {
        return _getInsertDirection(target);
      }
    }
  }
  invert = invert || invertSwap;
  if (invert) {
    // Invert of regular
    if (mouseOnAxis < targetS1 + targetLength * invertedSwapThreshold / 2 || mouseOnAxis > targetS2 - targetLength * invertedSwapThreshold / 2) {
      return mouseOnAxis > targetS1 + targetLength / 2 ? 1 : -1;
    }
  }
  return 0;
}

/**
 * Gets the direction dragEl must be swapped relative to target in order to make it
 * seem that dragEl has been "inserted" into that element's position
 * @param  {HTMLElement} target       The target whose position dragEl is being inserted at
 * @return {Number}                   Direction dragEl must be swapped
 */
function _getInsertDirection(target) {
  if (index(dragEl) < index(target)) {
    return 1;
  } else {
    return -1;
  }
}

/**
 * Generate id
 * @param   {HTMLElement} el
 * @returns {String}
 * @private
 */
function _generateId(el) {
  var str = el.tagName + el.className + el.src + el.href + el.textContent,
    i = str.length,
    sum = 0;
  while (i--) {
    sum += str.charCodeAt(i);
  }
  return sum.toString(36);
}
function _saveInputCheckedState(root) {
  savedInputChecked.length = 0;
  var inputs = root.getElementsByTagName('input');
  var idx = inputs.length;
  while (idx--) {
    var el = inputs[idx];
    el.checked && savedInputChecked.push(el);
  }
}
function _nextTick(fn) {
  return setTimeout(fn, 0);
}
function _cancelNextTick(id) {
  return clearTimeout(id);
}

// Fixed #973:
if (documentExists) {
  on(document, 'touchmove', function (evt) {
    if ((Sortable.active || awaitingDragStarted) && evt.cancelable) {
      evt.preventDefault();
    }
  });
}

// Export utils
Sortable.utils = {
  on: on,
  off: off,
  css: css,
  find: find,
  is: function is(el, selector) {
    return !!closest(el, selector, el, false);
  },
  extend: extend,
  throttle: throttle,
  closest: closest,
  toggleClass: toggleClass,
  clone: clone,
  index: index,
  nextTick: _nextTick,
  cancelNextTick: _cancelNextTick,
  detectDirection: _detectDirection,
  getChild: getChild,
  expando: expando
};

/**
 * Get the Sortable instance of an element
 * @param  {HTMLElement} element The element
 * @return {Sortable|undefined}         The instance of Sortable
 */
Sortable.get = function (element) {
  return element[expando];
};

/**
 * Mount a plugin to Sortable
 * @param  {...SortablePlugin|SortablePlugin[]} plugins       Plugins being mounted
 */
Sortable.mount = function () {
  for (var _len = arguments.length, plugins = new Array(_len), _key = 0; _key < _len; _key++) {
    plugins[_key] = arguments[_key];
  }
  if (plugins[0].constructor === Array) plugins = plugins[0];
  plugins.forEach(function (plugin) {
    if (!plugin.prototype || !plugin.prototype.constructor) {
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(plugin));
    }
    if (plugin.utils) Sortable.utils = _objectSpread2(_objectSpread2({}, Sortable.utils), plugin.utils);
    PluginManager.mount(plugin);
  });
};

/**
 * Create sortable instance
 * @param {HTMLElement}  el
 * @param {Object}      [options]
 */
Sortable.create = function (el, options) {
  return new Sortable(el, options);
};

// Export
Sortable.version = version;

var autoScrolls = [],
  scrollEl,
  scrollRootEl,
  scrolling = false,
  lastAutoScrollX,
  lastAutoScrollY,
  touchEvt$1,
  pointerElemChangedInterval;
function AutoScrollPlugin() {
  function AutoScroll() {
    this.defaults = {
      scroll: true,
      forceAutoScrollFallback: false,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: true
    };

    // Bind all private methods
    for (var fn in this) {
      if (fn.charAt(0) === '_' && typeof this[fn] === 'function') {
        this[fn] = this[fn].bind(this);
      }
    }
  }
  AutoScroll.prototype = {
    dragStarted: function dragStarted(_ref) {
      var originalEvent = _ref.originalEvent;
      if (this.sortable.nativeDraggable) {
        on(document, 'dragover', this._handleAutoScroll);
      } else {
        if (this.options.supportPointer) {
          on(document, 'pointermove', this._handleFallbackAutoScroll);
        } else if (originalEvent.touches) {
          on(document, 'touchmove', this._handleFallbackAutoScroll);
        } else {
          on(document, 'mousemove', this._handleFallbackAutoScroll);
        }
      }
    },
    dragOverCompleted: function dragOverCompleted(_ref2) {
      var originalEvent = _ref2.originalEvent;
      // For when bubbling is canceled and using fallback (fallback 'touchmove' always reached)
      if (!this.options.dragOverBubble && !originalEvent.rootEl) {
        this._handleAutoScroll(originalEvent);
      }
    },
    drop: function drop() {
      if (this.sortable.nativeDraggable) {
        off(document, 'dragover', this._handleAutoScroll);
      } else {
        off(document, 'pointermove', this._handleFallbackAutoScroll);
        off(document, 'touchmove', this._handleFallbackAutoScroll);
        off(document, 'mousemove', this._handleFallbackAutoScroll);
      }
      clearPointerElemChangedInterval();
      clearAutoScrolls();
      cancelThrottle();
    },
    nulling: function nulling() {
      touchEvt$1 = scrollRootEl = scrollEl = scrolling = pointerElemChangedInterval = lastAutoScrollX = lastAutoScrollY = null;
      autoScrolls.length = 0;
    },
    _handleFallbackAutoScroll: function _handleFallbackAutoScroll(evt) {
      this._handleAutoScroll(evt, true);
    },
    _handleAutoScroll: function _handleAutoScroll(evt, fallback) {
      var _this = this;
      var x = (evt.touches ? evt.touches[0] : evt).clientX,
        y = (evt.touches ? evt.touches[0] : evt).clientY,
        elem = document.elementFromPoint(x, y);
      touchEvt$1 = evt;

      // IE does not seem to have native autoscroll,
      // Edge's autoscroll seems too conditional,
      // MACOS Safari does not have autoscroll,
      // Firefox and Chrome are good
      if (fallback || this.options.forceAutoScrollFallback || Edge || IE11OrLess || Safari) {
        autoScroll(evt, this.options, elem, fallback);

        // Listener for pointer element change
        var ogElemScroller = getParentAutoScrollElement(elem, true);
        if (scrolling && (!pointerElemChangedInterval || x !== lastAutoScrollX || y !== lastAutoScrollY)) {
          pointerElemChangedInterval && clearPointerElemChangedInterval();
          // Detect for pointer elem change, emulating native DnD behaviour
          pointerElemChangedInterval = setInterval(function () {
            var newElem = getParentAutoScrollElement(document.elementFromPoint(x, y), true);
            if (newElem !== ogElemScroller) {
              ogElemScroller = newElem;
              clearAutoScrolls();
            }
            autoScroll(evt, _this.options, newElem, fallback);
          }, 10);
          lastAutoScrollX = x;
          lastAutoScrollY = y;
        }
      } else {
        // if DnD is enabled (and browser has good autoscrolling), first autoscroll will already scroll, so get parent autoscroll of first autoscroll
        if (!this.options.bubbleScroll || getParentAutoScrollElement(elem, true) === getWindowScrollingElement()) {
          clearAutoScrolls();
          return;
        }
        autoScroll(evt, this.options, getParentAutoScrollElement(elem, false), false);
      }
    }
  };
  return _extends(AutoScroll, {
    pluginName: 'scroll',
    initializeByDefault: true
  });
}
function clearAutoScrolls() {
  autoScrolls.forEach(function (autoScroll) {
    clearInterval(autoScroll.pid);
  });
  autoScrolls = [];
}
function clearPointerElemChangedInterval() {
  clearInterval(pointerElemChangedInterval);
}
var autoScroll = throttle(function (evt, options, rootEl, isFallback) {
  // Bug: https://bugzilla.mozilla.org/show_bug.cgi?id=505521
  if (!options.scroll) return;
  var x = (evt.touches ? evt.touches[0] : evt).clientX,
    y = (evt.touches ? evt.touches[0] : evt).clientY,
    sens = options.scrollSensitivity,
    speed = options.scrollSpeed,
    winScroller = getWindowScrollingElement();
  var scrollThisInstance = false,
    scrollCustomFn;

  // New scroll root, set scrollEl
  if (scrollRootEl !== rootEl) {
    scrollRootEl = rootEl;
    clearAutoScrolls();
    scrollEl = options.scroll;
    scrollCustomFn = options.scrollFn;
    if (scrollEl === true) {
      scrollEl = getParentAutoScrollElement(rootEl, true);
    }
  }
  var layersOut = 0;
  var currentParent = scrollEl;
  do {
    var el = currentParent,
      rect = getRect(el),
      top = rect.top,
      bottom = rect.bottom,
      left = rect.left,
      right = rect.right,
      width = rect.width,
      height = rect.height,
      canScrollX = void 0,
      canScrollY = void 0,
      scrollWidth = el.scrollWidth,
      scrollHeight = el.scrollHeight,
      elCSS = css(el),
      scrollPosX = el.scrollLeft,
      scrollPosY = el.scrollTop;
    if (el === winScroller) {
      canScrollX = width < scrollWidth && (elCSS.overflowX === 'auto' || elCSS.overflowX === 'scroll' || elCSS.overflowX === 'visible');
      canScrollY = height < scrollHeight && (elCSS.overflowY === 'auto' || elCSS.overflowY === 'scroll' || elCSS.overflowY === 'visible');
    } else {
      canScrollX = width < scrollWidth && (elCSS.overflowX === 'auto' || elCSS.overflowX === 'scroll');
      canScrollY = height < scrollHeight && (elCSS.overflowY === 'auto' || elCSS.overflowY === 'scroll');
    }
    var vx = canScrollX && (Math.abs(right - x) <= sens && scrollPosX + width < scrollWidth) - (Math.abs(left - x) <= sens && !!scrollPosX);
    var vy = canScrollY && (Math.abs(bottom - y) <= sens && scrollPosY + height < scrollHeight) - (Math.abs(top - y) <= sens && !!scrollPosY);
    if (!autoScrolls[layersOut]) {
      for (var i = 0; i <= layersOut; i++) {
        if (!autoScrolls[i]) {
          autoScrolls[i] = {};
        }
      }
    }
    if (autoScrolls[layersOut].vx != vx || autoScrolls[layersOut].vy != vy || autoScrolls[layersOut].el !== el) {
      autoScrolls[layersOut].el = el;
      autoScrolls[layersOut].vx = vx;
      autoScrolls[layersOut].vy = vy;
      clearInterval(autoScrolls[layersOut].pid);
      if (vx != 0 || vy != 0) {
        scrollThisInstance = true;
        /* jshint loopfunc:true */
        autoScrolls[layersOut].pid = setInterval(function () {
          // emulate drag over during autoscroll (fallback), emulating native DnD behaviour
          if (isFallback && this.layer === 0) {
            Sortable.active._onTouchMove(touchEvt$1); // To move ghost if it is positioned absolutely
          }
          var scrollOffsetY = autoScrolls[this.layer].vy ? autoScrolls[this.layer].vy * speed : 0;
          var scrollOffsetX = autoScrolls[this.layer].vx ? autoScrolls[this.layer].vx * speed : 0;
          if (typeof scrollCustomFn === 'function') {
            if (scrollCustomFn.call(Sortable.dragged.parentNode[expando], scrollOffsetX, scrollOffsetY, evt, touchEvt$1, autoScrolls[this.layer].el) !== 'continue') {
              return;
            }
          }
          scrollBy(autoScrolls[this.layer].el, scrollOffsetX, scrollOffsetY);
        }.bind({
          layer: layersOut
        }), 24);
      }
    }
    layersOut++;
  } while (options.bubbleScroll && currentParent !== winScroller && (currentParent = getParentAutoScrollElement(currentParent, false)));
  scrolling = scrollThisInstance; // in case another function catches scrolling as false in between when it is not
}, 30);

var drop = function drop(_ref) {
  var originalEvent = _ref.originalEvent,
    putSortable = _ref.putSortable,
    dragEl = _ref.dragEl,
    activeSortable = _ref.activeSortable,
    dispatchSortableEvent = _ref.dispatchSortableEvent,
    hideGhostForTarget = _ref.hideGhostForTarget,
    unhideGhostForTarget = _ref.unhideGhostForTarget;
  if (!originalEvent) return;
  var toSortable = putSortable || activeSortable;
  hideGhostForTarget();
  var touch = originalEvent.changedTouches && originalEvent.changedTouches.length ? originalEvent.changedTouches[0] : originalEvent;
  var target = document.elementFromPoint(touch.clientX, touch.clientY);
  unhideGhostForTarget();
  if (toSortable && !toSortable.el.contains(target)) {
    dispatchSortableEvent('spill');
    this.onSpill({
      dragEl: dragEl,
      putSortable: putSortable
    });
  }
};
function Revert() {}
Revert.prototype = {
  startIndex: null,
  dragStart: function dragStart(_ref2) {
    var oldDraggableIndex = _ref2.oldDraggableIndex;
    this.startIndex = oldDraggableIndex;
  },
  onSpill: function onSpill(_ref3) {
    var dragEl = _ref3.dragEl,
      putSortable = _ref3.putSortable;
    this.sortable.captureAnimationState();
    if (putSortable) {
      putSortable.captureAnimationState();
    }
    var nextSibling = getChild(this.sortable.el, this.startIndex, this.options);
    if (nextSibling) {
      this.sortable.el.insertBefore(dragEl, nextSibling);
    } else {
      this.sortable.el.appendChild(dragEl);
    }
    this.sortable.animateAll();
    if (putSortable) {
      putSortable.animateAll();
    }
  },
  drop: drop
};
_extends(Revert, {
  pluginName: 'revertOnSpill'
});
function Remove() {}
Remove.prototype = {
  onSpill: function onSpill(_ref4) {
    var dragEl = _ref4.dragEl,
      putSortable = _ref4.putSortable;
    var parentSortable = putSortable || this.sortable;
    parentSortable.captureAnimationState();
    dragEl.parentNode && dragEl.parentNode.removeChild(dragEl);
    parentSortable.animateAll();
  },
  drop: drop
};
_extends(Remove, {
  pluginName: 'removeOnSpill'
});

Sortable.mount(new AutoScrollPlugin());
Sortable.mount(Remove, Revert);

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "pge",
  "data-page-archetype": "A3"
};
const _hoisted_2 = {
  class: "pge-col pge-col--left",
  "aria-label": "栏目筛选与栏目卡"
};
const _hoisted_3 = { class: "pge-head pge-head--left" };
const _hoisted_4 = { class: "pge-filter" };
const _hoisted_5 = { class: "pge-head__meta" };
const _hoisted_6 = {
  key: 0,
  class: "pge-head__time"
};
const _hoisted_7 = { class: "pge-body" };
const _hoisted_8 = {
  key: 0,
  class: "pge-skeleton"
};
const _hoisted_9 = {
  key: 1,
  class: "pge-state is-error"
};
const _hoisted_10 = {
  key: 2,
  class: "pge-state is-empty"
};
const _hoisted_11 = {
  key: 3,
  class: "pge-cards"
};
const _hoisted_12 = ["aria-selected", "title", "onClick", "onKeydown"];
const _hoisted_13 = { class: "pge-card__main" };
const _hoisted_14 = { class: "pge-card__name" };
const _hoisted_15 = { class: "pge-card__no" };
const _hoisted_16 = { class: "pge-card__tags" };
const _hoisted_17 = { class: "pge-card__count" };
const _hoisted_18 = { class: "pge-card__range" };
const _hoisted_19 = { class: "pge-foot" };
const _hoisted_20 = {
  class: "pge-col pge-col--right",
  "aria-label": "条款与专题编排"
};
const _hoisted_21 = { class: "pge-head pge-head--right" };
const _hoisted_22 = { class: "pge-head__row" };
const _hoisted_23 = ["title"];
const _hoisted_24 = {
  key: 1,
  class: "pge-head__no"
};
const _hoisted_25 = { class: "pge-head__me" };
const _hoisted_26 = { class: "pge-body pge-body--right" };
const _hoisted_27 = {
  key: 0,
  class: "pge-state is-empty"
};
const _hoisted_28 = { class: "pge-toolbar" };
const _hoisted_29 = { class: "pge-toolbar__count" };
const _hoisted_30 = { class: "pge-toolbar__hint" };
const _hoisted_31 = {
  key: 0,
  class: "pge-skeleton"
};
const _hoisted_32 = {
  key: 1,
  class: "pge-state is-error"
};
const _hoisted_33 = {
  key: 2,
  class: "pge-state is-empty"
};
const _hoisted_34 = {
  class: "pge-clause__handle",
  title: "拖拽调整顺序",
  "aria-label": "拖拽调整顺序"
};
const _hoisted_35 = ["title"];
const _hoisted_36 = { class: "pge-clause__main" };
const _hoisted_37 = { class: "pge-clause__line" };
const _hoisted_38 = { class: "pge-clause__foot" };
const _hoisted_39 = { class: "pge-clause__switch" };
const _hoisted_40 = { class: "pge-clause__switch" };
const _hoisted_41 = {
  key: 0,
  class: "pge-clause__err"
};
const _hoisted_42 = { class: "pge-foot pge-foot--right" };
const _hoisted_43 = { class: "pge-toolbar" };
const _hoisted_44 = { class: "pge-toolbar__count" };
const _hoisted_45 = {
  key: 0,
  class: "pge-skeleton"
};
const _hoisted_46 = {
  key: 1,
  class: "pge-state is-error"
};
const _hoisted_47 = {
  key: 2,
  class: "pge-state is-empty"
};
const _hoisted_48 = { class: "pge-topics" };
const _hoisted_49 = {
  key: 0,
  class: "pge-topic is-new"
};
const _hoisted_50 = { class: "pge-topic__head" };
const _hoisted_51 = { class: "pge-topic__grid" };
const _hoisted_52 = { class: "pge-topic__field" };
const _hoisted_53 = { class: "pge-topic__field" };
const _hoisted_54 = { class: "pge-topic__field pge-topic__field--wide" };
const _hoisted_55 = { class: "pge-topic__field pge-topic__field--wide" };
const _hoisted_56 = { class: "pge-topic__ro" };
const _hoisted_57 = { class: "pge-topic__head" };
const _hoisted_58 = { class: "pge-topic__no" };
const _hoisted_59 = { class: "pge-topic__grid" };
const _hoisted_60 = { class: "pge-topic__field" };
const _hoisted_61 = { class: "pge-topic__field" };
const _hoisted_62 = { class: "pge-topic__field pge-topic__field--wide" };
const _hoisted_63 = { class: "pge-topic__field pge-topic__field--wide" };
const _hoisted_64 = { class: "pge-topic__ro" };
const _hoisted_65 = { class: "pge-foot pge-foot--right" };
const _hoisted_66 = { class: "pge-preview__body" };
const _hoisted_67 = { class: "pge-preview__label" };
const _hoisted_68 = {
  key: 0,
  class: "pge-preview__line is-empty"
};

// --- Browser Console & Prototype Safeguards ---
const BIND = '/lowCode/data/relations/bind';
const UNBIND = '/lowCode/data/relations/unbind';
const SEC_TABLE = 'lc_portal_section_6beil8';
const TOPIC_TABLE = 'lc_course_topic_6beil8';
const COURSE_TABLE = 'lc_course_6beil8';
const PER_SECTION = 8;
const PER_CLAUSE = 10;
const PER_TOPIC = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search, Refresh, Rank, View, Plus, CircleClose, Lock  } = window.ElementPlusIconsVue || {};
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const API = {
  sections: '/api/lc/data-service/svc_pt_guide_editor_sections',
  options: '/api/lc/data-service/svc_pt_guide_editor_options',
  clauses: '/api/lc/data-service/svc_pt_guide_editor_clauses',
  clauseSave: '/api/lc/data-service/svc_pt_guide_editor_clause_save',
  guestFlag: '/api/lc/data-service/svc_pt_guide_editor_guest_flag',
  reorder: '/api/lc/data-service/svc_pt_guide_editor_reorder',
  publish: '/api/lc/data-service/svc_pt_guide_editor_publish',
  topics: '/api/lc/data-service/svc_pt_guide_editor_topics',
  topicSave: '/api/lc/data-service/svc_pt_guide_editor_topic_save'
};
const TONE = {
  success: '#2E9E5B',
  warning: '#D98A1F',
  muted: '#5B6B82'};
const STATUS_TONE = {
  草稿: TONE.muted,
  已发布: TONE.success,
  已上架: TONE.success,
  已下架: TONE.warning
};

const filters = reactive({ sectionType: '', visibleScope: '', keyword: '' });
const options = reactive({ sectionType: [], visibleScope: [], openBatch: [], college: [], course: [] });
const me = reactive({ id: '', nickName: '' });

const sections = ref([]);
const sectionTotal = ref(0);
const sectionPage = ref(1);
const current = ref(null);
const dataTime = ref('');

const tab = ref('clause');
const clauses = ref([]);
const clauseTotal = ref(0);
const clausePage = ref(1);
const topics = ref([]);
const topicTotal = ref(0);
const topicPage = ref(1);
const newTopic = ref(null);
const selectedIds = ref([]);
const batchGuest = ref('1');
const reorderBusy = ref(false);
const orderBefore = ref([]);
const clauseListEl = ref(null);
let sortable = null;

const loading = reactive({ sections: false, clauses: false, topics: false });
const errors = reactive({ sections: '', clauses: '', topics: '' });
const saving = reactive({ batch: false });
const preview = reactive({ open: false, kind: 'clause', title: '', statusText: '', guestText: '', lines: [] });

let seq1 = 0;
let seq2 = 0;
let seq3 = 0;
let keywordTimer = null;

function statusColor(name) {
  return STATUS_TONE[name] || TONE.muted
}
function tagStyle(color) {
  return { color: color, borderColor: color + '55', background: color + '12' }
}
function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}
function callService(url, payload) {
  return request({ url: url, method: 'post', data: payload || {} }).then((res) => {
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
    return res.data
  })
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}
function totalOf(data) {
  if (data && typeof data.total !== 'undefined') return num(data.total)
  return rowsOf(data).length
}

const allSelected = computed(() => clauses.value.length > 0 && selectedIds.value.length === clauses.value.length);
const someSelected = computed(() => selectedIds.value.length > 0 && selectedIds.value.length < clauses.value.length);

async function loadOptions() {
  try {
    const data = await callService(API.options, {});
    const list = rowsOf(data);
    const pick = (kind) =>
      list
        .filter((x) => x && x.kind === kind)
        .map((x) => ({ value: String(x.value), label: x.label, extra: x.extra || '' }));
    options.sectionType = pick('sectionType');
    options.visibleScope = pick('visibleScope');
    options.openBatch = pick('openBatch');
    options.college = pick('college');
    options.course = pick('course');
  } catch (e) {
    ElMessage.error('筛选项读取失败：' + (e.message || '未知错误'));
  }
}

async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const payload = (res && res.data) || res || {};
    const user = payload.user || (payload.data && payload.data.user) || (res && res.user) || {};
    me.id = String(user.id || user.userId || '');
    me.nickName = user.nickName || user.nick_name || user.userName || '管理员';
  } catch (e) {
    me.nickName = '管理员';
  }
}

async function loadSections(keepId, page, quiet) {
  const mine = ++seq1;
  loading.sections = true;
  errors.sections = '';
  const target = page || sectionPage.value;
  try {
    const data = await callService(API.sections, {
      sectionType: filters.sectionType,
      visibleScope: filters.visibleScope,
      keyword: filters.keyword,
      page: target,
      perPage: PER_SECTION
    });
    if (mine !== seq1) return
    sectionPage.value = target;
    sections.value = rowsOf(data).map((r) => Object.assign({}, r, { id: String(r.id) }));
    sectionTotal.value = totalOf(data);
    dataTime.value = new Date().toLocaleTimeString('zh-CN', { hour12: false });
    if (!sections.value.length) {
      current.value = null;
      clearRight();
      return
    }
    const want = keepId || (current.value && current.value.id);
    const hit = sections.value.find((r) => r.id === String(want)) || sections.value[0];
    if (quiet) {
      current.value = hit;
      return
    }
    await selectSection(hit);
  } catch (e) {
    if (mine !== seq1) return
    sections.value = [];
    errors.sections = e.message || '栏目读取失败';
  } finally {
    if (mine === seq1) loading.sections = false;
  }
}

function clearRight() {
  clauses.value = [];
  clauseTotal.value = 0;
  topics.value = [];
  topicTotal.value = 0;
  selectedIds.value = [];
  newTopic.value = null;
}

async function selectSection(row) {
  if (!row) return
  current.value = row;
  selectedIds.value = [];
  newTopic.value = null;
  clausePage.value = 1;
  topicPage.value = 1;
  await Promise.all([loadClauses(1), loadTopics(1)]);
}

function normalizeClause(r) {
  return Object.assign({}, r, {
    id: String(r.id),
    clause_no: num(r.clause_no),
    clause_title: String(r.clause_title == null ? '' : r.clause_title),
    clause_content: String(r.clause_content == null ? '' : r.clause_content),
    faq_flag: String(r.faq_flag == null ? '0' : r.faq_flag),
    visible_guest: String(r.visible_guest == null ? '0' : r.visible_guest),
    invalidTitle: false,
    invalidContent: false,
    saving: false
  })
}

async function loadClauses(page) {
  if (!current.value) return
  const mine = ++seq2;
  const secId = current.value.id;
  loading.clauses = true;
  errors.clauses = '';
  const target = page || clausePage.value;
  try {
    const data = await callService(API.clauses, { sectionId: secId, page: target, perPage: PER_CLAUSE });
    if (mine !== seq2 || !current.value || current.value.id !== secId) return
    clausePage.value = target;
    clauses.value = rowsOf(data).map(normalizeClause);
    clauseTotal.value = totalOf(data);
    orderBefore.value = clauses.value.map((r) => r.id);
    selectedIds.value = selectedIds.value.filter((id) => clauses.value.some((r) => r.id === id));
    ensureSortable();
  } catch (e) {
    if (mine !== seq2) return
    clauses.value = [];
    errors.clauses = e.message || '条款读取失败';
  } finally {
    if (mine === seq2) loading.clauses = false;
  }
}

function normalizeTopic(r) {
  const ids = String(r.course_ids == null ? '' : r.course_ids)
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
  return Object.assign({}, r, {
    id: String(r.id),
    topic_name: String(r.topic_name == null ? '' : r.topic_name),
    apply_college: String(r.apply_college == null ? '' : r.apply_college),
    open_batch: String(r.open_batch == null ? '' : r.open_batch),
    topic_intro: String(r.topic_intro == null ? '' : r.topic_intro),
    courseIds: ids,
    originCourseIds: ids.slice(),
    invalidName: false,
    saving: false
  })
}

async function loadTopics(page) {
  if (!current.value) return
  const mine = ++seq3;
  const secId = current.value.id;
  loading.topics = true;
  errors.topics = '';
  const target = page || topicPage.value;
  try {
    const data = await callService(API.topics, { sectionId: secId, page: target, perPage: PER_TOPIC });
    if (mine !== seq3 || !current.value || current.value.id !== secId) return
    topicPage.value = target;
    topics.value = rowsOf(data).map(normalizeTopic);
    topicTotal.value = totalOf(data);
  } catch (e) {
    if (mine !== seq3) return
    topics.value = [];
    errors.topics = e.message || '专题读取失败';
  } finally {
    if (mine === seq3) loading.topics = false;
  }
}

function onFilter() {
  sectionPage.value = 1;
  current.value = null;
  clearRight();
  loadSections('', 1);
}
function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    keywordTimer = null;
    onFilter();
  }, 300);
}
function clearFilters() {
  filters.sectionType = '';
  filters.visibleScope = '';
  filters.keyword = '';
  onFilter();
}
function refreshAll() {
  loadOptions();
  loadSections(current.value && current.value.id, sectionPage.value);
}
function onSectionPage(page) {
  sectionPage.value = page;
  loadSections('', page);
}
function onClausePage(page) {
  clausePage.value = page;
  selectedIds.value = [];
  loadClauses(page);
}
function onTopicPage(page) {
  topicPage.value = page;
  loadTopics(page);
}
function onTab() {
  if (tab.value === 'clause' && !clauses.value.length) loadClauses(1);
  if (tab.value === 'topic' && !topics.value.length) loadTopics(1);
}

function toggleSelect(row) {
  const idx = selectedIds.value.indexOf(row.id);
  if (idx >= 0) selectedIds.value.splice(idx, 1);
  else selectedIds.value.push(row.id);
}
function toggleAll(checked) {
  selectedIds.value = checked ? clauses.value.map((r) => r.id) : [];
}

async function reloadCurrentCard() {
  if (!current.value) return
  await loadSections(current.value.id, sectionPage.value, true);
}

async function saveClause(row) {
  row.invalidTitle = !String(row.clause_title || '').trim();
  row.invalidContent = !String(row.clause_content || '').trim();
  if (row.invalidTitle || row.invalidContent) {
    ElMessage.warning('标题必填、正文不能为空，已标红阻断');
    return
  }
  row.saving = true;
  try {
    const data = await callService(API.clauseSave, {
      id: row.id,
      clauseTitle: String(row.clause_title).trim(),
      clauseContent: String(row.clause_content),
      faqFlag: row.faq_flag,
      visibleGuest: row.visible_guest
    });
    if (num(data) === 0) ElMessage.warning('条款未更新（可能已被改动），已重新读取');
    else ElMessage.success('条款已保存');
    await loadClauses(clausePage.value);
    await reloadCurrentCard();
  } catch (e) {
    ElMessage.error(e.message || '保存失败，未写入');
  } finally {
    row.saving = false;
  }
}

async function toggleGuest(row) {
  const value = row.visible_guest;
  try {
    const data = await callService(API.guestFlag, { ids: row.id, visibleGuest: value });
    if (num(data) === 0) ElMessage.warning('游客可见未变更（可能已是该值）');
    else ElMessage.success(value === '1' ? '已设为对游客展示' : '已取消对游客展示');
    await reloadCurrentCard();
  } catch (e) {
    row.visible_guest = value === '1' ? '0' : '1';
    ElMessage.error(e.message || '游客可见保存失败，开关已回弹');
  }
}

async function batchSetGuest() {
  if (!selectedIds.value.length) return
  try {
    const data = await callService(API.guestFlag, { ids: selectedIds.value.join(','), visibleGuest: batchGuest.value });
    if (num(data) === 0) ElMessage.warning('所选条款游客可见已是该值');
    else ElMessage.success('已更新 ' + selectedIds.value.length + ' 条条款的游客可见');
    await loadClauses(clausePage.value);
    await reloadCurrentCard();
  } catch (e) {
    ElMessage.error(e.message || '批量设置失败');
  }
}

async function doPublish(ids) {
  if (!ids.length) return
  const sectionName = current.value ? current.value.section_name : '';
  const guestText = batchGuest.value === '1' ? '对游客展示' : '不对游客展示';
  try {
    await ElMessageBox.confirm(
      '将发布「' + sectionName + '」下 ' + ids.length + ' 条条款，并' + guestText + '。发布后游客端按此口径可见。',
      '批量发布确认',
      { confirmButtonText: '确认发布', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return
  }
  saving.batch = true;
  try {
    const data = await callService(API.publish, { ids: ids.join(','), visibleGuest: batchGuest.value });
    if (num(data) === 0) ElMessage.warning('所选项已是已发布状态，未变更');
    else ElMessage.success('已发布 ' + ids.length + ' 条条款');
    selectedIds.value = [];
    await loadClauses(clausePage.value);
    await loadTopics(topicPage.value);
    await reloadCurrentCard();
  } catch (e) {
    ElMessage.error(e.message || '发布失败，未写入');
  } finally {
    saving.batch = false;
  }
}

function batchPublish() {
  doPublish(selectedIds.value.slice());
}
function publishOne(row) {
  doPublish([row.id]);
}

async function submitOrder(pageIds) {
  if (!current.value) return
  const secId = current.value.id;
  const snapshot = orderBefore.value.slice();
  if (JSON.stringify(pageIds) === JSON.stringify(snapshot)) {
    return
  }
  reorderBusy.value = true;
  try {
    const all = await callService(API.clauses, { sectionId: secId, page: 1, perPage: 500 });
    const allIds = rowsOf(all).map((r) => String(r.id));
    let startIdx = -1;
    if (snapshot.length) startIdx = allIds.indexOf(snapshot[0]);
    let next = allIds.slice();
    if (startIdx >= 0 && pageIds.length) {
      next.splice(startIdx, pageIds.length, ...pageIds);
    } else if (pageIds.length) {
      next = pageIds.slice();
    }
    const data = await callService(API.reorder, { sectionId: secId, ids: next.join(',') });
    if (num(data) === 0) throw new Error('顺序未保存（条数与栏目不匹配），已恢复')
    ElMessage.success('顺序已保存，序号按 1..n 重排');
    orderBefore.value = pageIds.slice();
    await loadClauses(clausePage.value);
  } catch (e) {
    const byId = new Map(clauses.value.map((r) => [r.id, r]));
    clauses.value = snapshot.map((id) => byId.get(id)).filter(Boolean);
    ElMessage.error((e.message || '顺序保存失败') + '，已整栏回滚');
  } finally {
    reorderBusy.value = false;
    syncSortable();
  }
}

function ensureSortable() {
  nextTick(() => {
    const el = clauseListEl.value;
    if (!el) return
    if (sortable) {
      sortable.destroy();
      sortable = null;
    }
    sortable = Sortable.create(el, {
      handle: '.pge-clause__handle',
      animation: 160,
      ghostClass: 'is-ghost',
      disabled: reorderBusy.value,
      onEnd: function (evt) {
        const from = evt.oldIndex;
        const to = evt.newIndex;
        if (from === to) return
        const parent = evt.from;
        const nodes = Array.prototype.slice.call(parent.children);
        if (nodes[from] && evt.item) {
          if (from < to) parent.insertBefore(evt.item, nodes[from].nextSibling || null);
          else parent.insertBefore(evt.item, nodes[from]);
        }
        const list = clauses.value.slice();
        const moved = list.splice(from, 1)[0];
        if (!moved) return
        list.splice(to, 0, moved);
        clauses.value = list;
        submitOrder(list.map(function (r) { return r.id }));
      }
    });
  });
}

function syncSortable() {
  if (sortable) sortable.option('disabled', reorderBusy.value);
}

function studyText(topic) {
  const fromService = String((topic && topic.study_require) || '').trim();
  if (fromService) return fromService
  const ids = (topic && topic.courseIds) || [];
  const hits = options.course.filter((o) => ids.indexOf(o.value) >= 0);
  if (!hits.length) return '未选择课程，暂无学习要求'
  return hits.map((o) => o.label + '：' + (o.extra || '未配置学习要求')).join('；')
}

function addTopic() {
  if (!current.value) return
  newTopic.value = {
    id: '',
    topic_no: '',
    topic_name: '',
    apply_college: options.college.length ? options.college[0].value : '',
    open_batch: options.openBatch.length ? options.openBatch[0].value : '',
    topic_intro: '',
    courseIds: [],
    originCourseIds: [],
    topic_status_name: '草稿',
    status_key: 'draft',
    invalidName: false,
    saving: false
  };
}

async function bindRelation(mainId, fieldName, relateTable, relateIds) {
  const res = await request({
    url: BIND,
    method: 'post',
    data: {
      mainTable: TOPIC_TABLE,
      mainId: mainId,
      fieldName: fieldName,
      relateTable: relateTable,
      relateIds: relateIds
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '关系绑定失败')
}
async function unbindRelation(mainId, fieldName, relateTable, relateIds) {
  const res = await request({
    url: UNBIND,
    method: 'post',
    data: {
      mainTable: TOPIC_TABLE,
      mainId: mainId,
      fieldName: fieldName,
      relateTable: relateTable,
      relateIds: relateIds
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '关系解绑失败')
}

async function syncCourses(topicId, row) {
  const origin = row.originCourseIds || [];
  const next = row.courseIds || [];
  const removed = origin.filter((id) => next.indexOf(id) < 0);
  const added = next.filter((id) => origin.indexOf(id) < 0);
  if (removed.length) await unbindRelation(topicId, 'courses', COURSE_TABLE, removed);
  if (added.length) await bindRelation(topicId, 'courses', COURSE_TABLE, added);
  row.originCourseIds = next.slice();
}

async function locateNewTopic(name) {
  const data = await callService(API.topics, { page: 1, perPage: 200 });
  const list = rowsOf(data).filter((r) => String(r.topic_name || '') === name);
  if (!list.length) return ''
  list.sort((a, b) => String(b.create_time || '').localeCompare(String(a.create_time || '')));
  return String(list[0].id)
}

async function saveTopic(row) {
  if (!current.value) return
  row.invalidName = !String(row.topic_name || '').trim();
  if (row.invalidName) {
    ElMessage.warning('专题名称必填，已标红阻断');
    return
  }
  const isNew = !row.id;
  row.saving = true;
  try {
    const data = await callService(API.topicSave, {
      id: row.id || '',
      topicName: String(row.topic_name).trim(),
      applyCollege: row.apply_college || '',
      openBatch: row.open_batch || '',
      topicIntro: row.topic_intro || ''
    });
    if (num(data) === 0) throw new Error('专题未写入（名称为空或记录不存在）')
    if (isNew) {
      const newId = await locateNewTopic(String(row.topic_name).trim());
      if (!newId) throw new Error('专题已创建，但未定位到新记录，请刷新后重试')
      await bindRelation(newId, 'section_ref', SEC_TABLE, [current.value.id]);
      if (row.courseIds.length) await bindRelation(newId, 'courses', COURSE_TABLE, row.courseIds);
      newTopic.value = null;
    } else {
      await syncCourses(row.id, row);
    }
    ElMessage.success('专题已保存（状态草稿）；上架请在迎新门户管理台办理');
    await loadTopics(topicPage.value);
    await reloadCurrentCard();
  } catch (e) {
    ElMessage.error(e.message || '专题保存失败');
  } finally {
    row.saving = false;
  }
}

function previewClause(row) {
  const content = String(row.clause_content || '').trim();
  preview.open = true;
  preview.kind = 'clause';
  preview.title = '条款预览 · 第 ' + row.clause_no + ' 条';
  preview.statusText = row.clause_status_name || '草稿';
  preview.guestText = row.visible_guest === '1' ? '是' : '否';
  preview.lines = content ? [String(row.clause_title || ''), content] : [];
}

function previewTopic(row) {
  preview.open = true;
  preview.kind = 'topic';
  preview.title = '专题预览 · ' + (row.topic_no || '新专题');
  preview.statusText = row.topic_status_name || '草稿';
  preview.guestText = row.status_key === 'online' ? '已上架栏目可见' : '未上架';
  preview.lines = [
    '专题名称：' + (row.topic_name || '—'),
    '适用学院：' + (collegeLabel(row.apply_college) || '—'),
    '开放批次：' + (row.open_batch || '—'),
    '陈列课程：' + (courseText(row) || '—'),
    '学习要求：' + studyText(row),
    '专题说明：' + (row.topic_intro || '—')
  ];
}

function courseOptionsFor(topic) {
  const ids = (topic && topic.courseIds) || [];
  const names = String((topic && topic.course_names) || '')
    .split('、')
    .map((s) => s.trim());
  const merged = options.course.slice();
  ids.forEach((id, i) => {
    if (!merged.some((o) => o.value === id)) {
      merged.push({ value: id, label: (names[i] || '课程 ' + id) + '（非已上架）', off: true });
    }
  });
  return merged
}

function collegeLabel(value) {
  const hit = options.college.find((o) => o.value === String(value));
  return hit ? hit.label : ''
}
function courseText(row) {
  const fromService = String((row && row.course_names) || '').trim();
  if (fromService) return fromService
  const ids = (row && row.courseIds) || [];
  const hits = options.course.filter((o) => ids.indexOf(o.value) >= 0);
  return hits.map((o) => o.label).join('、')
}

onMounted(async () => {
  loadMe();
  await loadOptions();
  await loadSections('', 1);
});

onBeforeUnmount(() => {
  if (keywordTimer) clearTimeout(keywordTimer);
  if (sortable) {
    sortable.destroy();
    sortable = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("aside", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createVNode(_component_el_select, {
            modelValue: filters.sectionType,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.sectionType) = $event)),
            size: "small",
            clearable: "",
            placeholder: "栏目类型",
            class: "pge-filter__sel",
            onChange: onFilter
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(options.sectionType, (o) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: o.value,
                  label: o.label,
                  value: o.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: filters.visibleScope,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.visibleScope) = $event)),
            size: "small",
            clearable: "",
            placeholder: "可见范围",
            class: "pge-filter__sel",
            onChange: onFilter
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(options.visibleScope, (o) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: o.value,
                  label: o.label,
                  value: o.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: filters.keyword,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.keyword) = $event)),
            size: "small",
            clearable: "",
            placeholder: "栏目名称 / 编号",
            class: "pge-filter__kw",
            "prefix-icon": unref(Search),
            onInput: onKeyword,
            onKeydown: withKeys(withModifiers(onFilter, ["prevent"]), ["enter"])
          }, null, 8, ["modelValue", "prefix-icon", "onKeydown"]),
          createVNode(_component_el_button, {
            size: "small",
            loading: loading.sections,
            icon: unref(Refresh),
            onClick: refreshAll
          }, {
            default: withCtx(() => [...(_cache[19] || (_cache[19] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["loading", "icon"])
        ]),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("span", null, [
            _cache[20] || (_cache[20] = createTextVNode("共 ", -1)),
            createElementVNode("b", null, toDisplayString(sectionTotal.value), 1),
            _cache[21] || (_cache[21] = createTextVNode(" 个栏目", -1))
          ]),
          (dataTime.value)
            ? (openBlock(), createElementBlock("span", _hoisted_6, "数据截止 " + toDisplayString(dataTime.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        (loading.sections)
          ? (openBlock(), createElementBlock("div", _hoisted_8, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "pge-skeleton__row"
                })
              }), 64)),
              _cache[22] || (_cache[22] = createElementVNode("span", { class: "pge-skeleton__tip" }, "加载中…", -1))
            ]))
          : (errors.sections)
            ? (openBlock(), createElementBlock("p", _hoisted_9, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(errors.sections), 1),
                createVNode(_component_el_button, {
                  link: "",
                  size: "small",
                  onClick: _cache[3] || (_cache[3] = $event => (loadSections()))
                }, {
                  default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!sections.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_10, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Lock))
                    ]),
                    _: 1
                  }),
                  _cache[25] || (_cache[25] = createElementVNode("span", null, "该筛选下没有栏目", -1)),
                  createVNode(_component_el_button, {
                    link: "",
                    size: "small",
                    onClick: clearFilters
                  }, {
                    default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_11, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(sections.value, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.id,
                      type: "button",
                      class: normalizeClass(["pge-card", { 'is-active': current.value && current.value.id === row.id }]),
                      "aria-selected": current.value && current.value.id === row.id ? 'true' : 'false',
                      title: row.section_name,
                      onClick: $event => (selectSection(row)),
                      onKeydown: withKeys(withModifiers($event => (selectSection(row)), ["prevent"]), ["enter"])
                    }, [
                      createElementVNode("span", {
                        class: "pge-card__bar",
                        style: normalizeStyle({ background: statusColor(row.section_status_name) })
                      }, null, 4),
                      createElementVNode("span", _hoisted_13, [
                        createElementVNode("span", _hoisted_14, toDisplayString(row.section_name), 1),
                        createElementVNode("span", _hoisted_15, toDisplayString(row.section_no), 1),
                        createElementVNode("span", _hoisted_16, [
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            style: normalizeStyle(tagStyle('#1B5FA8'))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.section_type_name || '未分类'), 1)
                            ]),
                            _: 2
                          }, 1032, ["style"]),
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            style: normalizeStyle(tagStyle('#5B6B82'))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.visible_scope_name || '范围未定'), 1)
                            ]),
                            _: 2
                          }, 1032, ["style"]),
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            style: normalizeStyle(tagStyle(statusColor(row.section_status_name)))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.section_status_name || '状态未定'), 1)
                            ]),
                            _: 2
                          }, 1032, ["style"])
                        ]),
                        createElementVNode("span", _hoisted_17, [
                          _cache[26] || (_cache[26] = createTextVNode(" 条款 ", -1)),
                          createElementVNode("b", null, toDisplayString(row.guide_pub), 1),
                          createTextVNode(" / " + toDisplayString(row.guide_all) + " ", 1),
                          createElementVNode("em", _hoisted_18, "排序 " + toDisplayString(row.sort_no), 1)
                        ])
                      ])
                    ], 42, _hoisted_12))
                  }), 128))
                ]))
      ]),
      createElementVNode("div", _hoisted_19, [
        createVNode(_component_el_pagination, {
          small: "",
          layout: "total, prev, pager, next",
          total: sectionTotal.value,
          "page-size": PER_SECTION,
          "current-page": sectionPage.value,
          onCurrentChange: onSectionPage
        }, null, 8, ["total", "current-page"])
      ])
    ]),
    createElementVNode("section", _hoisted_20, [
      createElementVNode("div", _hoisted_21, [
        createElementVNode("div", _hoisted_22, [
          createElementVNode("span", {
            class: "pge-head__title",
            title: current.value ? current.value.section_name : ''
          }, toDisplayString(current.value ? current.value.section_name : '从左侧选择栏目'), 9, _hoisted_23),
          (current.value)
            ? (openBlock(), createBlock(_component_el_tag, {
                key: 0,
                size: "small",
                effect: "plain",
                style: normalizeStyle(tagStyle(statusColor(current.value.section_status_name)))
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(current.value.section_status_name), 1)
                ]),
                _: 1
              }, 8, ["style"]))
            : createCommentVNode("", true),
          (current.value)
            ? (openBlock(), createElementBlock("span", _hoisted_24, toDisplayString(current.value.section_no), 1))
            : createCommentVNode("", true),
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "pge-head__spacer" }, null, -1)),
          createElementVNode("span", _hoisted_25, "编排人 " + toDisplayString(me.nickName || '—'), 1)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: tab.value,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((tab).value = $event)),
          class: "pge-tabs",
          onTabChange: onTab
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              name: "clause",
              label: '条款编排(' + clauseTotal.value + ')'
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              name: "topic",
              label: '专题陈列(' + topicTotal.value + ')'
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("div", _hoisted_26, [
        (!current.value)
          ? (openBlock(), createElementBlock("p", _hoisted_27, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Lock))
                ]),
                _: 1
              }),
              _cache[28] || (_cache[28] = createElementVNode("span", null, "在左侧选一个栏目后开始编排", -1))
            ]))
          : (tab.value === 'clause')
            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_28, [
                  createVNode(_component_el_checkbox, {
                    "model-value": allSelected.value,
                    indeterminate: someSelected.value,
                    disabled: !clauses.value.length,
                    onChange: toggleAll
                  }, {
                    default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                      createTextVNode(" 全选本页 ", -1)
                    ]))]),
                    _: 1
                  }, 8, ["model-value", "indeterminate", "disabled"]),
                  createElementVNode("span", _hoisted_29, [
                    _cache[30] || (_cache[30] = createTextVNode("已选 ", -1)),
                    createElementVNode("b", null, toDisplayString(selectedIds.value.length), 1),
                    _cache[31] || (_cache[31] = createTextVNode(" 条", -1))
                  ]),
                  createVNode(_component_el_select, {
                    modelValue: batchGuest.value,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((batchGuest).value = $event)),
                    size: "small",
                    class: "pge-toolbar__guest",
                    disabled: !selectedIds.value.length
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "对游客展示",
                        value: "1"
                      }),
                      createVNode(_component_el_option, {
                        label: "不对游客展示",
                        value: "0"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    disabled: !selectedIds.value.length,
                    onClick: batchSetGuest
                  }, {
                    default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                      createTextVNode("批量设置游客可见", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    loading: saving.batch,
                    disabled: !selectedIds.value.length,
                    onClick: batchPublish
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode(" 批量发布 ", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading", "disabled"]),
                  _cache[35] || (_cache[35] = createElementVNode("span", { class: "pge-toolbar__spacer" }, null, -1)),
                  createElementVNode("span", _hoisted_30, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Rank))
                      ]),
                      _: 1
                    }),
                    _cache[34] || (_cache[34] = createTextVNode("拖动左侧手柄调整顺序，释放即按新序重编号 1..n ", -1))
                  ])
                ]),
                (loading.clauses)
                  ? (openBlock(), createElementBlock("div", _hoisted_31, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                        return createElementVNode("div", {
                          key: n,
                          class: "pge-skeleton__row"
                        })
                      }), 64)),
                      _cache[36] || (_cache[36] = createElementVNode("span", { class: "pge-skeleton__tip" }, "加载中…", -1))
                    ]))
                  : (errors.clauses)
                    ? (openBlock(), createElementBlock("p", _hoisted_32, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        createElementVNode("span", null, toDisplayString(errors.clauses), 1),
                        createVNode(_component_el_button, {
                          link: "",
                          size: "small",
                          onClick: _cache[6] || (_cache[6] = $event => (loadClauses(clausePage.value)))
                        }, {
                          default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!clauses.value.length)
                      ? (openBlock(), createElementBlock("p", _hoisted_33, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Lock))
                            ]),
                            _: 1
                          }),
                          _cache[39] || (_cache[39] = createElementVNode("span", null, "该栏目还没有条款", -1)),
                          createVNode(_component_el_button, {
                            link: "",
                            size: "small",
                            onClick: _cache[7] || (_cache[7] = $event => (loadClauses(1)))
                          }, {
                            default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createElementBlock("div", {
                          key: 3,
                          ref_key: "clauseListEl",
                          ref: clauseListEl,
                          class: normalizeClass(["pge-clauses", { 'is-busy': reorderBusy.value }])
                        }, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(clauses.value, (row) => {
                            return (openBlock(), createElementBlock("div", {
                              key: row.id,
                              class: normalizeClass(["pge-clause", { 'is-published': row.status_key === 'published', 'is-invalid': row.invalidTitle || row.invalidContent }])
                            }, [
                              createElementVNode("span", _hoisted_34, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(Rank))
                                  ]),
                                  _: 1
                                })
                              ]),
                              createElementVNode("span", {
                                class: "pge-clause__no",
                                title: '序号 ' + row.clause_no
                              }, toDisplayString(row.clause_no), 9, _hoisted_35),
                              createElementVNode("div", _hoisted_36, [
                                createElementVNode("div", _hoisted_37, [
                                  createVNode(_component_el_checkbox, {
                                    class: "pge-clause__check",
                                    "model-value": selectedIds.value.includes(row.id),
                                    onChange: $event => (toggleSelect(row))
                                  }, null, 8, ["model-value", "onChange"]),
                                  createVNode(_component_el_input, {
                                    modelValue: row.clause_title,
                                    "onUpdate:modelValue": $event => ((row.clause_title) = $event),
                                    size: "small",
                                    class: normalizeClass(["pge-clause__title", { 'is-error': row.invalidTitle }]),
                                    maxlength: "120",
                                    placeholder: "条款标题（必填）",
                                    onInput: $event => (row.invalidTitle = false)
                                  }, null, 8, ["modelValue", "onUpdate:modelValue", "class", "onInput"]),
                                  createVNode(_component_el_tag, {
                                    size: "small",
                                    effect: "plain",
                                    style: normalizeStyle(tagStyle(row.faq_flag === '1' ? '#D98A1F' : '#5B6B82'))
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(row.faq_flag === '1' ? '常见问题' : '普通条款'), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["style"]),
                                  createVNode(_component_el_tag, {
                                    size: "small",
                                    effect: "plain",
                                    style: normalizeStyle(tagStyle(statusColor(row.clause_status_name)))
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(row.clause_status_name), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["style"])
                                ]),
                                createVNode(_component_el_input, {
                                  modelValue: row.clause_content,
                                  "onUpdate:modelValue": $event => ((row.clause_content) = $event),
                                  type: "textarea",
                                  autosize: { minRows: 2, maxRows: 5 },
                                  class: normalizeClass(["pge-clause__body", { 'is-error': row.invalidContent }]),
                                  maxlength: "2000",
                                  placeholder: "条款正文（必填，游客端按此展示）",
                                  onInput: $event => (row.invalidContent = false)
                                }, null, 8, ["modelValue", "onUpdate:modelValue", "class", "onInput"]),
                                createElementVNode("div", _hoisted_38, [
                                  createElementVNode("label", _hoisted_39, [
                                    _cache[40] || (_cache[40] = createElementVNode("span", null, "常见问题", -1)),
                                    createVNode(_component_el_switch, {
                                      modelValue: row.faq_flag,
                                      "onUpdate:modelValue": $event => ((row.faq_flag) = $event),
                                      "active-value": "1",
                                      "inactive-value": "0",
                                      size: "small"
                                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                  ]),
                                  createElementVNode("label", _hoisted_40, [
                                    _cache[41] || (_cache[41] = createElementVNode("span", null, "对游客展示", -1)),
                                    createVNode(_component_el_switch, {
                                      modelValue: row.visible_guest,
                                      "onUpdate:modelValue": $event => ((row.visible_guest) = $event),
                                      "active-value": "1",
                                      "inactive-value": "0",
                                      size: "small",
                                      onChange: $event => (toggleGuest(row))
                                    }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                  ]),
                                  (row.invalidTitle || row.invalidContent)
                                    ? (openBlock(), createElementBlock("span", _hoisted_41, [
                                        createVNode(_component_el_icon, null, {
                                          default: withCtx(() => [
                                            createVNode(unref(CircleClose))
                                          ]),
                                          _: 1
                                        }),
                                        createTextVNode(toDisplayString(row.invalidTitle ? '标题必填' : '正文不能为空'), 1)
                                      ]))
                                    : createCommentVNode("", true),
                                  _cache[45] || (_cache[45] = createElementVNode("span", { class: "pge-clause__spacer" }, null, -1)),
                                  createVNode(_component_el_button, {
                                    link: "",
                                    size: "small",
                                    onClick: $event => (previewClause(row))
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_icon, null, {
                                        default: withCtx(() => [
                                          createVNode(unref(View))
                                        ]),
                                        _: 1
                                      }),
                                      _cache[42] || (_cache[42] = createTextVNode("预览 ", -1))
                                    ]),
                                    _: 1
                                  }, 8, ["onClick"]),
                                  (row.status_key !== 'published')
                                    ? (openBlock(), createBlock(_component_el_button, {
                                        key: 1,
                                        size: "small",
                                        type: "primary",
                                        plain: "",
                                        disabled: saving.batch,
                                        onClick: $event => (publishOne(row))
                                      }, {
                                        default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                                          createTextVNode(" 发布 ", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["disabled", "onClick"]))
                                    : createCommentVNode("", true),
                                  createVNode(_component_el_button, {
                                    size: "small",
                                    type: "primary",
                                    loading: row.saving,
                                    onClick: $event => (saveClause(row))
                                  }, {
                                    default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                      createTextVNode("保存", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["loading", "onClick"])
                                ])
                              ])
                            ], 2))
                          }), 128))
                        ], 2)),
                createElementVNode("div", _hoisted_42, [
                  createElementVNode("span", { class: "pge-foot__tip" }, "每页 " + toDisplayString(PER_CLAUSE) + " 条 · 按序号升序"),
                  createVNode(_component_el_pagination, {
                    small: "",
                    layout: "total, prev, pager, next",
                    total: clauseTotal.value,
                    "page-size": PER_CLAUSE,
                    "current-page": clausePage.value,
                    onCurrentChange: onClausePage
                  }, null, 8, ["total", "current-page"])
                ])
              ], 64))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                createElementVNode("div", _hoisted_43, [
                  createElementVNode("span", _hoisted_44, [
                    _cache[46] || (_cache[46] = createTextVNode("该栏目专题 ", -1)),
                    createElementVNode("b", null, toDisplayString(topicTotal.value), 1),
                    _cache[47] || (_cache[47] = createTextVNode(" 个", -1))
                  ]),
                  _cache[49] || (_cache[49] = createElementVNode("span", { class: "pge-toolbar__hint" }, "学习要求只读取自课程；保存后状态为草稿，上架请在迎新门户管理台办理", -1)),
                  _cache[50] || (_cache[50] = createElementVNode("span", { class: "pge-toolbar__spacer" }, null, -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    icon: unref(Plus),
                    disabled: !!newTopic.value,
                    onClick: addTopic
                  }, {
                    default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                      createTextVNode("新增专题", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon", "disabled"])
                ]),
                (loading.topics)
                  ? (openBlock(), createElementBlock("div", _hoisted_45, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                        return createElementVNode("div", {
                          key: n,
                          class: "pge-skeleton__row"
                        })
                      }), 64)),
                      _cache[51] || (_cache[51] = createElementVNode("span", { class: "pge-skeleton__tip" }, "加载中…", -1))
                    ]))
                  : (errors.topics)
                    ? (openBlock(), createElementBlock("p", _hoisted_46, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        createElementVNode("span", null, toDisplayString(errors.topics), 1),
                        createVNode(_component_el_button, {
                          link: "",
                          size: "small",
                          onClick: _cache[8] || (_cache[8] = $event => (loadTopics(topicPage.value)))
                        }, {
                          default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!topics.value.length && !newTopic.value)
                      ? (openBlock(), createElementBlock("p", _hoisted_47, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Lock))
                            ]),
                            _: 1
                          }),
                          _cache[54] || (_cache[54] = createElementVNode("span", null, "该栏目还没有专题", -1)),
                          createVNode(_component_el_button, {
                            link: "",
                            size: "small",
                            onClick: addTopic
                          }, {
                            default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                              createTextVNode("新增专题", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : createCommentVNode("", true),
                createElementVNode("div", _hoisted_48, [
                  (newTopic.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_49, [
                        createElementVNode("header", _hoisted_50, [
                          _cache[58] || (_cache[58] = createElementVNode("span", { class: "pge-topic__no" }, "新专题", -1)),
                          createVNode(_component_el_input, {
                            modelValue: newTopic.value.topic_name,
                            "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((newTopic.value.topic_name) = $event)),
                            size: "small",
                            class: normalizeClass(["pge-topic__name", { 'is-error': newTopic.value.invalidName }]),
                            placeholder: "专题名称（必填）",
                            maxlength: "80",
                            onInput: _cache[10] || (_cache[10] = $event => (newTopic.value.invalidName = false))
                          }, null, 8, ["modelValue", "class"]),
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            style: normalizeStyle(tagStyle('#5B6B82'))
                          }, {
                            default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                              createTextVNode("草稿", -1)
                            ]))]),
                            _: 1
                          }, 8, ["style"]),
                          _cache[59] || (_cache[59] = createElementVNode("span", { class: "pge-topic__spacer" }, null, -1)),
                          createVNode(_component_el_button, {
                            link: "",
                            size: "small",
                            onClick: _cache[11] || (_cache[11] = $event => (newTopic.value = null))
                          }, {
                            default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          createVNode(_component_el_button, {
                            size: "small",
                            type: "primary",
                            loading: newTopic.value.saving,
                            onClick: _cache[12] || (_cache[12] = $event => (saveTopic(newTopic.value)))
                          }, {
                            default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                              createTextVNode("保存", -1)
                            ]))]),
                            _: 1
                          }, 8, ["loading"])
                        ]),
                        createElementVNode("div", _hoisted_51, [
                          createElementVNode("label", _hoisted_52, [
                            _cache[60] || (_cache[60] = createElementVNode("span", null, "适用学院", -1)),
                            createVNode(_component_el_select, {
                              modelValue: newTopic.value.apply_college,
                              "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((newTopic.value.apply_college) = $event)),
                              size: "small",
                              filterable: "",
                              placeholder: "选择学院"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(options.college, (o) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: o.value,
                                    label: o.label,
                                    value: o.value
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          createElementVNode("label", _hoisted_53, [
                            _cache[61] || (_cache[61] = createElementVNode("span", null, "开放批次", -1)),
                            createVNode(_component_el_select, {
                              modelValue: newTopic.value.open_batch,
                              "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((newTopic.value.open_batch) = $event)),
                              size: "small",
                              filterable: "",
                              "allow-create": "",
                              "default-first-option": "",
                              placeholder: "选择或输入批次"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(options.openBatch, (o) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: o.value,
                                    label: o.label,
                                    value: o.value
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          createElementVNode("label", _hoisted_54, [
                            _cache[62] || (_cache[62] = createElementVNode("span", null, "陈列课程（只列已上架）", -1)),
                            createVNode(_component_el_select, {
                              modelValue: newTopic.value.courseIds,
                              "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((newTopic.value.courseIds) = $event)),
                              size: "small",
                              multiple: "",
                              "collapse-tags": "",
                              filterable: "",
                              placeholder: "选择已上架课程"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(courseOptionsFor(newTopic.value), (o) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: o.value,
                                    label: o.label,
                                    value: o.value,
                                    disabled: !!o.off
                                  }, null, 8, ["label", "value", "disabled"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          createElementVNode("div", _hoisted_55, [
                            _cache[63] || (_cache[63] = createElementVNode("span", null, "学习要求（只读，取自课程）", -1)),
                            createElementVNode("p", _hoisted_56, toDisplayString(studyText(newTopic.value)), 1)
                          ])
                        ]),
                        createVNode(_component_el_input, {
                          modelValue: newTopic.value.topic_intro,
                          "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((newTopic.value.topic_intro) = $event)),
                          type: "textarea",
                          autosize: { minRows: 2, maxRows: 4 },
                          maxlength: "500",
                          "show-word-limit": "",
                          placeholder: "专题说明（写入 M17 topic_intro）"
                        }, null, 8, ["modelValue"])
                      ]))
                    : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(topics.value, (t) => {
                    return (openBlock(), createElementBlock("div", {
                      key: t.id,
                      class: "pge-topic"
                    }, [
                      createElementVNode("header", _hoisted_57, [
                        createElementVNode("span", _hoisted_58, toDisplayString(t.topic_no), 1),
                        createVNode(_component_el_input, {
                          modelValue: t.topic_name,
                          "onUpdate:modelValue": $event => ((t.topic_name) = $event),
                          size: "small",
                          class: normalizeClass(["pge-topic__name", { 'is-error': t.invalidName }]),
                          placeholder: "专题名称（必填）",
                          maxlength: "80",
                          onInput: $event => (t.invalidName = false)
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "class", "onInput"]),
                        createVNode(_component_el_tag, {
                          size: "small",
                          effect: "plain",
                          style: normalizeStyle(tagStyle(statusColor(t.topic_status_name)))
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(t.topic_status_name), 1)
                          ]),
                          _: 2
                        }, 1032, ["style"]),
                        _cache[66] || (_cache[66] = createElementVNode("span", { class: "pge-topic__spacer" }, null, -1)),
                        createVNode(_component_el_button, {
                          link: "",
                          size: "small",
                          onClick: $event => (previewTopic(t))
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(View))
                              ]),
                              _: 1
                            }),
                            _cache[64] || (_cache[64] = createTextVNode("预览 ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_component_el_button, {
                          size: "small",
                          type: "primary",
                          loading: t.saving,
                          onClick: $event => (saveTopic(t))
                        }, {
                          default: withCtx(() => [...(_cache[65] || (_cache[65] = [
                            createTextVNode("保存", -1)
                          ]))]),
                          _: 1
                        }, 8, ["loading", "onClick"])
                      ]),
                      createElementVNode("div", _hoisted_59, [
                        createElementVNode("label", _hoisted_60, [
                          _cache[67] || (_cache[67] = createElementVNode("span", null, "适用学院", -1)),
                          createVNode(_component_el_select, {
                            modelValue: t.apply_college,
                            "onUpdate:modelValue": $event => ((t.apply_college) = $event),
                            size: "small",
                            filterable: "",
                            placeholder: "选择学院"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(options.college, (o) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: o.value,
                                  label: o.label,
                                  value: o.value
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        createElementVNode("label", _hoisted_61, [
                          _cache[68] || (_cache[68] = createElementVNode("span", null, "开放批次", -1)),
                          createVNode(_component_el_select, {
                            modelValue: t.open_batch,
                            "onUpdate:modelValue": $event => ((t.open_batch) = $event),
                            size: "small",
                            filterable: "",
                            "allow-create": "",
                            "default-first-option": "",
                            placeholder: "选择或输入批次"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(options.openBatch, (o) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: o.value,
                                  label: o.label,
                                  value: o.value
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        createElementVNode("label", _hoisted_62, [
                          _cache[69] || (_cache[69] = createElementVNode("span", null, "陈列课程（只列已上架）", -1)),
                          createVNode(_component_el_select, {
                            modelValue: t.courseIds,
                            "onUpdate:modelValue": $event => ((t.courseIds) = $event),
                            size: "small",
                            multiple: "",
                            "collapse-tags": "",
                            filterable: "",
                            placeholder: "选择已上架课程"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(courseOptionsFor(t), (o) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: o.value,
                                  label: o.label,
                                  value: o.value,
                                  disabled: !!o.off
                                }, null, 8, ["label", "value", "disabled"]))
                              }), 128))
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        createElementVNode("div", _hoisted_63, [
                          _cache[70] || (_cache[70] = createElementVNode("span", null, "学习要求（只读，取自课程）", -1)),
                          createElementVNode("p", _hoisted_64, toDisplayString(studyText(t)), 1)
                        ])
                      ]),
                      createVNode(_component_el_input, {
                        modelValue: t.topic_intro,
                        "onUpdate:modelValue": $event => ((t.topic_intro) = $event),
                        type: "textarea",
                        autosize: { minRows: 2, maxRows: 4 },
                        maxlength: "500",
                        "show-word-limit": "",
                        placeholder: "专题说明（写入 M17 topic_intro）"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_65, [
                  createElementVNode("span", { class: "pge-foot__tip" }, "每页 " + toDisplayString(PER_TOPIC) + " 条 · 按专题编号升序"),
                  createVNode(_component_el_pagination, {
                    small: "",
                    layout: "total, prev, pager, next",
                    total: topicTotal.value,
                    "page-size": PER_TOPIC,
                    "current-page": topicPage.value,
                    onCurrentChange: onTopicPage
                  }, null, 8, ["total", "current-page"])
                ])
              ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: preview.open,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((preview.open) = $event)),
      title: preview.title,
      width: "640px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[17] || (_cache[17] = $event => (preview.open = false))
        }, {
          default: withCtx(() => [...(_cache[71] || (_cache[71] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "pge-preview"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "对象类型" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(preview.kind === 'clause' ? '条款' : '专题'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(preview.statusText), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "对游客展示" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(preview.guestText), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "所属栏目" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(current.value ? current.value.section_name : '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_66, [
          createElementVNode("p", _hoisted_67, toDisplayString(preview.kind === 'clause' ? '游客端正文' : '专题说明与陈列课程'), 1),
          (openBlock(true), createElementBlock(Fragment, null, renderList(preview.lines, (line, i) => {
            return (openBlock(), createElementBlock("p", {
              key: i,
              class: "pge-preview__line"
            }, toDisplayString(line), 1))
          }), 128)),
          (!preview.lines.length)
            ? (openBlock(), createElementBlock("p", _hoisted_68, "暂无内容，请先填写后再预览"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ec105781"]]);

export { Page, Page as default };
