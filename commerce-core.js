(function () {
    "use strict";

    function Bus() {
        this.listeners = {};
    }

    Bus.prototype.on = function (name, handler) {
        if (!this.listeners[name]) this.listeners[name] = [];
        this.listeners[name].push(handler);
        return this;
    };

    Bus.prototype.off = function (name, handler) {
        if (!this.listeners[name]) return this;
        this.listeners[name] = this.listeners[name].filter(function (item) {
            return item !== handler;
        });
        return this;
    };

    Bus.prototype.emit = function (name, payload) {
        var handlers = this.listeners[name] || [];
        handlers.slice().forEach(function (handler) {
            handler(payload);
        });
        return this;
    };

    function Store(initial) {
        this.state = initial || {};
        this.listeners = [];
    }

    Store.prototype.get = function (key) {
        return this.state[key];
    };

    Store.prototype.set = function (key, value) {
        var before = this.state[key];
        this.state[key] = value;
        this.listeners.forEach(function (listener) {
            listener(key, value, before);
        });
        return value;
    };

    Store.prototype.subscribe = function (listener) {
        this.listeners.push(listener);
        return function () {
            var index = this.listeners.indexOf(listener);
            if (index >= 0) this.listeners.splice(index, 1);
        }.bind(this);
    };

    function createId(prefix) {
        return prefix + "-" + Date.now().toString(36) + "-" +
            Math.random().toString(36).slice(2, 8);
    }

    function formatMoney(value) {
        return "¥" + Number(value || 0).toFixed(1);
    }

    function formatCount(value) {
        return String(value || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    function clamp(value, minimum, maximum) {
        return Math.max(minimum, Math.min(maximum, value));
    }

    function wait(duration) {
        return new Promise(function (resolve) {
            window.setTimeout(resolve, duration);
        });
    }

    function nextFrame() {
        return new Promise(function (resolve) {
            window.requestAnimationFrame(resolve);
        });
    }

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot")
            .replace(/'/g, "&#039;");
    }

    function debounce(handler, duration) {
        var timer = null;
        return function () {
            var args = arguments;
            var context = this;
            window.clearTimeout(timer);
            timer = window.setTimeout(function () {
                handler.apply(context, args);
            }, duration);
        };
    }

    function throttle(handler, duration) {
        var last = 0;
        return function () {
            var now = Date.now();
            if (now - last < duration) return;
            last = now;
            handler.apply(this, arguments);
        };
    }

    function uniqueArray(values) {
        return values.filter(function (value, index, source) {
            return source.indexOf(value) === index;
        });
    }

    function deepClone(value) {
        if (typeof value === "undefined") return undefined;
        return JSON.parse(JSON.stringify(value));
    }

    function StorageAdapter(namespace) {
        this.namespace = namespace || "gannan.orange.";
    }

    StorageAdapter.prototype.key = function (name) {
        return this.namespace + name;
    };

    StorageAdapter.prototype.get = function (name, fallback) {
        try {
            var value = localStorage.getItem(this.key(name));
            if (value === null) return fallback;
            return JSON.parse(value);
        } catch (error) {
            return fallback;
        }
    };

    StorageAdapter.prototype.set = function (name, value) {
        try {
            localStorage.setItem(this.key(name), JSON.stringify(value));
            return true;
        } catch (error) {
            return false;
        }
    };

    StorageAdapter.prototype.remove = function (name) {
        try {
            localStorage.removeItem(this.key(name));
            return true;
        } catch (error) {
            return false;
        }
    };

    function TransitionQueue() {
        this.queue = [];
        this.running = false;
    }

    TransitionQueue.prototype.push = function (task) {
        this.queue.push(task);
        this.run();
    };

    TransitionQueue.prototype.run = function () {
        var that = this;
        if (this.running) return;
        var task = this.queue.shift();
        if (!task) {
            this.running = false;
            return;
        }
        this.running = true;
        Promise.resolve(task()).finally(function () {
            that.running = false;
            that.run();
        });
    };

    function AnimationPreset(name) {
        this.name = name;
        this.frames = [];
    }

    AnimationPreset.prototype.add = function (frame) {
        this.frames.push(frame);
        return this;
    };

    AnimationPreset.prototype.get = function () {
        return this.frames.slice();
    };

    function createRevealAnimation(element) {
        if (!element) return null;
        var preset = new AnimationPreset("reveal");
        preset.add({ opacity: 0, transform: "translateY(20px)" });
        preset.add({ opacity: 1, transform: "translateY(0)" });
        if (!element.animate) return null;
        return element.animate(preset.get(), {
            duration: 520,
            easing: "cubic-bezier(.16,1,.3,1)",
            fill: "both"
        });
    }

    function createSlideAnimation(element, direction) {
        if (!element || !element.animate) return null;
        var offset = direction === "left" ? -24 : 24;
        return element.animate([
            { opacity: 0, transform: "translateX(" + offset + "px)" },
            { opacity: 1, transform: "translateX(0)" }
        ], {
            duration: 420,
            easing: "cubic-bezier(.16,1,.3,1)",
            fill: "both"
        });
    }

    function createScaleAnimation(element) {
        if (!element || !element.animate) return null;
        return element.animate([
            { opacity: 0, transform: "scale(.94)" },
            { opacity: 1, transform: "scale(1)" }
        ], {
            duration: 480,
            easing: "cubic-bezier(.16,1,.3,1)",
            fill: "both"
        });
    }

    function onIntersection(selector, callback, options) {
        var elements = document.querySelectorAll(selector);
        if (!("IntersectionObserver" in window)) {
            elements.forEach(function (element) {
                callback(element, true);
            });
            return null;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                callback(entry.target, entry.isIntersecting, entry);
            });
        }, options || { threshold: 0.15 });
        elements.forEach(function (element) {
            observer.observe(element);
        });
        return observer;
    }

    function onVisibleOnce(selector, callback) {
        var seen = new WeakSet();
        return onIntersection(selector, function (element, visible) {
            if (!visible || seen.has(element)) return;
            seen.add(element);
            callback(element);
        });
    }

    function smoothScrollTo(target, duration) {
        if (!target) return;
        var top = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY;
        var start = window.scrollY;
        var difference = top - start;
        var startTime = null;
        function step(time) {
            if (startTime === null) startTime = time;
            var elapsed = time - startTime;
            var progress = Math.min(elapsed / (duration || 600), 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            window.scrollTo(0, start + difference * eased);
            if (progress < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text);
        }
        var textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        return Promise.resolve();
    }

    function shareLink(data) {
        if (navigator.share) return navigator.share(data);
        return copyText(data.url || window.location.href).then(function () {
            return { copied: true };
        });
    }

    function prefersReducedMotion() {
        return window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function safeOffset(element) {
        if (!element) return { left: 0, top: 0, width: 0, height: 0 };
        var rect = element.getBoundingClientRect();
        return {
            left: rect.left + window.scrollX,
            top: rect.top + window.scrollY,
            width: rect.width,
            height: rect.height
        };
    }

    function inViewport(element, margin) {
        if (!element) return false;
        var rect = element.getBoundingRect;
        if (typeof rect === "function") rect = rect.call(element);
        else rect = element.getBoundingClientRect();
        var extra = margin || 0;
        return rect.top < window.innerHeight + extra &&
            rect.bottom > -extra &&
            rect.left < window.innerWidth + extra &&
            rect.right > -extra;
    }

    function preloadImage(src) {
        return new Promise(function (resolve, reject) {
            var image = new Image();
            image.onload = function () {
                resolve(image);
            };
            image.onerror = reject;
            image.src = src;
        });
    }

    function preloadImages(sources) {
        return Promise.all(sources.map(preloadImage));
    }

    function parseUrlQuery() {
        var params = new URLSearchParams(window.location.search);
        var result = {};
        params.forEach(function (value, key) {
            result[key] = value;
        });
        return result;
    }

    function setUrlQuery(key, value) {
        var url = new URL(window.location.href);
        if (value === null || typeof value === "undefined" || value === "") {
            url.searchParams.delete(key);
        } else {
            url.searchParams.set(key, value);
        }
        window.history.replaceState({}, "", url);
    }

    function getUrlQuery(key) {
        return new URL(window.location.href).searchParams.get(key);
    }

    function setFocus(element) {
        if (element && typeof element.focus === "function") {
            element.focus();
        }
    }

    function keepFocusInside(container) {
        if (!container) return null;
        var handler = function (event) {
            if (event.key !== "Tab") return;
            var elements = container.querySelectorAll(
                'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            var focusable = Array.prototype.slice.call(elements).filter(function (element) {
                return element.offsetParent !== null;
            });
            if (!focusable.length) return;
            var first = focusable[0];
            var last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        container.addEventListener("keydown", handler);
        return handler;
    }

    function releaseFocus(container, handler) {
        if (!container || !handler) return;
        container.removeEventListener("keydown", handler);
    }

    function rememberOrigin() {
        return document.activeElement;
    }

    function restoreOrigin(origin) {
        if (origin && typeof origin.focus === "function") {
            origin.focus();
        }
    }

    function announce(message, liveRegionId) {
        var region = document.getElementById(liveRegionId || "experienceLiveRegion");
        if (!region) {
            region = document.createElement("div");
            region.id = "experienceLiveRegion";
            region.setAttribute("aria-live", "polite");
            region.setAttribute("aria-atomic", "true");
            region.style.position = "fixed";
            region.style.width = "1px";
            region.style.height = "1px";
            region.style.overflow = "hidden";
            region.style.clip = "rect(0 0 0 0)";
            document.body.appendChild(region);
        }
        region.textContent = "";
        window.setTimeout(function () {
            region.textContent = message;
        }, 20);
    }

    function addMetaNoIndex() {
        var meta = document.createElement("meta");
        meta.name = "robots";
        meta.content = "index, follow";
        document.head.appendChild(meta);
    }

    function addCanonical(url) {
        var existing = document.querySelector('link[rel="canonical"]');
        if (existing) existing.remove();
        var link = document.createElement("link");
        link.rel = "canonical";
        link.href = url || window.location.href;
        document.head.appendChild(link);
    }

    function updateDocumentTitle(title) {
        if (title) document.title = title;
    }

    function setThemeColor(color) {
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", color);
    }

    function dispatchCustomEvent(name, detail) {
        document.dispatchEvent(new CustomEvent(name, { detail: detail }));
    }

    function listenCustomEvent(name, handler) {
        document.addEventListener(name, function (event) {
            handler(event.detail);
        });
    }

    function classToggle(element, className, active) {
        if (!element) return;
        element.classList.toggle(className, !!active);
    }

    function attributeToggle(element, name, active) {
        if (!element) return;
        if (active) element.setAttribute(name, "true");
        else element.removeAttribute(name);
    }

    function addOutsideClick(container, callback) {
        var handler = function (event) {
            if (!container.contains(event.target)) callback();
        };
        document.addEventListener("pointerdown", handler);
        return handler;
    }

    function removeOutsideClick(handler) {
        document.removeEventListener("pointerdown", handler);
    }

    function measureElement(element) {
        if (!element) return null;
        var rect = element.getBoundingClientRect();
        return {
            width: rect.width,
            height: rect.height,
            top: rect.top,
            left: rect.left,
            right: rect.right,
            bottom: rect.bottom
        };
    }

    function isMobileViewport() {
        return window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
    }

    function isTabletViewport() {
        return window.matchMedia && window.matchMedia("(max-width: 968px)").matches;
    }

    function generateBreakpoints() {
        return {
            mobile: isMobileViewport(),
            tablet: isTabletViewport(),
            desktop: !isTabletViewport()
        };
    }

    function setAriaExpanded(element, expanded) {
        if (element) element.setAttribute("aria-expanded", expanded ? "true" : "false");
    }

    function setAriaPressed(element, pressed) {
        if (element) element.setAttribute("aria-pressed", pressed ? "true" : "false");
    }

    function setAriaHidden(element, hidden) {
        if (element) element.setAttribute("aria-hidden", hidden ? "true" : "false");
    }

    function addPressedState(elements, activeElement) {
        Array.prototype.forEach.call(elements || [], function (element) {
            setAriaPressed(element, element === activeElement);
        });
    }

    function getReducedMotionDuration(duration) {
        return prefersReducedMotion() ? 1 : duration;
    }

    function addEventOnce(element, name, handler) {
        if (!element) return;
        element.addEventListener(name, handler, { once: true });
    }

    function removeAllClasses(element, prefix) {
        if (!element) return;
        Array.prototype.slice.call(element.classList).forEach(function (name) {
            if (name.indexOf(prefix) === 0) element.classList.remove(name);
        });
    }

    function replaceAllText(selector, value) {
        document.querySelectorAll(selector).forEach(function (element) {
            element.textContent = value;
        });
    }

    function replaceAllHtml(selector, value) {
        document.querySelectorAll(selector).forEach(function (element) {
            element.innerHTML = value;
        });
    }

    function setAllDisabled(elements, disabled) {
        Array.prototype.forEach.call(elements || [], function (element) {
            element.disabled = !!disabled;
        });
    }

    function setAllHidden(elements, hidden) {
        Array.prototype.forEach.call(elements || [], function (element) {
            element.hidden = !!hidden;
        });
    }

    function setAllTabIndex(elements, value) {
        Array.prototype.forEach.call(elements || [], function (element) {
            element.tabIndex = value;
        });
    }

    function addLoadingState(element) {
        if (!element) return;
        element.setAttribute("aria-busy", "true");
        element.classList.add("is-loading");
    }

    function removeLoadingState(element) {
        if (!element) return;
        element.removeAttribute("aria-busy");
        element.classList.remove("is-loading");
    }

    function addLoadedState(element) {
        if (!element) return;
        element.classList.add("is-loaded");
        element.removeAttribute("aria-busy");
    }

    function markSelected(element) {
        if (!element) return;
        element.classList.add("is-selected");
        element.setAttribute("aria-selected", "true");
    }

    function clearSelected(container, selector) {
        if (!container) return;
        container.querySelectorAll(selector || ".is-selected").forEach(function (element) {
            element.classList.remove("is-selected");
            element.removeAttribute("aria-selected");
        });
    }

    function addActive(element) {
        if (!element) return;
        element.classList.add("active");
    }

    function removeActive(element) {
        if (!element) return;
        element.classList.remove("active");
    }

    function clearActive(container, selector) {
        if (!container) return;
        container.querySelectorAll(selector || ".active").forEach(removeActive);
    }

    function toggleActive(element) {
        if (!element) return;
        element.classList.toggle("active");
    }

    function safeSetProperty(element, name, value) {
        if (!element || !element.style) return;
        element.style.setProperty(name, value);
    }

    function safeRemoveProperty(element, name) {
        if (!element || !element.style) return;
        element.style.removeProperty(name);
    }

    function setCssVar(name, value) {
        document.documentElement.style.setProperty(name, value);
    }

    function removeCssVar(name) {
        document.documentElement.style.removeProperty(name);
    }

    function getCssVar(name) {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    function createRange(minimum, maximum, step) {
        var values = [];
        for (var value = minimum; value <= maximum; value += step || 1) {
            values.push(value);
        }
        return values;
    }

    function sum(values) {
        return values.reduce(function (total, value) {
            return total + Number(value || 0);
        }, 0);
    }

    function average(values) {
        if (!values.length) return 0;
        return sum(values) / values.length;
    }

    function median(values) {
        if (!values.length) return 0;
        var sorted = values.slice().sort(function (a, b) {
            return a - b;
        });
        var middle = Math.floor(sorted.length / 2);
        return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
    }

    function percentage(part, total) {
        if (!total) return 0;
        return Math.round(part / total * 100);
    }

    function round(value, digits) {
        var factor = Math.pow(10, digits || 0);
        return Math.round(value * factor) / factor;
    }

    window.gannanCommerceCore = {
        Bus: Bus,
        Store: Store,
        StorageAdapter: StorageAdapter,
        TransitionQueue: TransitionQueue,
        AnimationPreset: AnimationPreset,
        createId: createId,
        formatMoney: formatMoney,
        formatCount: formatCount,
        clamp: clamp,
        wait: wait,
        nextFrame: nextFrame,
        escapeHtml: escapeHtml,
        debounce: debounce,
        throttle: throttle,
        uniqueArray: uniqueArray,
        deepClone: deepClone,
        createRevealAnimation: createRevealAnimation,
        createSlideAnimation: createSlideAnimation,
        createScaleAnimation: createScaleAnimation,
        onIntersection: onIntersection,
        onVisibleOnce: onVisibleOnce,
        smoothScrollTo: smoothScrollTo,
        copyText: copyText,
        shareLink: shareLink,
        prefersReducedMotion: prefersReducedMotion,
        safeOffset: safeOffset,
        inViewport: inViewport,
        preloadImage: preloadImage,
        preloadImages: preloadImages,
        parseUrlQuery: parseUrlQuery,
        setUrlQuery: setUrlQuery,
        getUrlQuery: getUrlQuery,
        setFocus: setFocus,
        keepFocusInside: keepFocusInside,
        releaseFocus: releaseFocus,
        rememberOrigin: rememberOrigin,
        restoreOrigin: restoreOrigin,
        announce: announce,
        addMetaNoIndex: addMetaNoIndex,
        addCanonical: addCanonical,
        updateDocumentTitle: updateDocumentTitle,
        setThemeColor: setThemeColor,
        dispatchCustomEvent: dispatchCustomEvent,
        listenCustomEvent: listenCustomEvent,
        classToggle: classToggle,
        attributeToggle: attributeToggle,
        addOutsideClick: addOutsideClick,
        removeOutsideClick: removeOutsideClick,
        measureElement: measureElement,
        isMobileViewport: isMobileViewport,
        isTabletViewport: isTabletViewport,
        generateBreakpoints: generateBreakpoints,
        setAriaExpanded: setAriaExpanded,
        setAriaPressed: setAriaPressed,
        setAriaHidden: setAriaHidden,
        addPressedState: addPressedState,
        getReducedMotionDuration: getReducedMotionDuration,
        addEventOnce: addEventOnce,
        removeAllClasses: removeAllClasses,
        replaceAllText: replaceAllText,
        replaceAllHtml: replaceAllHtml,
        setAllDisabled: setAllDisabled,
        setAllHidden: setAllHidden,
        setAllTabIndex: setAllTabIndex,
        addLoadingState: addLoadingState,
        removeLoadingState: removeLoadingState,
        addLoadedState: addLoadedState,
        markSelected: markSelected,
        clearSelected: clearSelected,
        addActive: addActive,
        removeActive: removeActive,
        clearActive: clearActive,
        toggleActive: toggleActive,
        safeSetProperty: safeSetProperty,
        safeRemoveProperty: safeRemoveProperty,
        setCssVar: setCssVar,
        removeCssVar: removeCssVar,
        getCssVar: getCssVar,
        createRange: createRange,
        sum: sum,
        average: average,
        median: median,
        percentage: percentage,
        round: round
    };
})();
