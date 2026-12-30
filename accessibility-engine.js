(function () {
    "use strict";

    var liveRegion = null;
    var skipLink = null;
    var routeAnnouncer = null;

    function ensureLiveRegion() {
        if (liveRegion) return liveRegion;
        liveRegion = document.createElement("div");
        liveRegion.id = "a11yLiveRegion";
        liveRegion.setAttribute("aria-live", "polite");
        liveRegion.setAttribute("aria-atomic", "true");
        liveRegion.style.position = "fixed";
        liveRegion.style.width = "1px";
        liveRegion.style.height = "1px";
        liveRegion.style.overflow = "hidden";
        liveRegion.style.clip = "rect(0 0 0 0)";
        document.body.appendChild(liveRegion);
        return liveRegion;
    }

    function announce(message) {
        var region = ensureLiveRegion();
        region.textContent = "";
        window.setTimeout(function () {
            region.textContent = String(message || "");
        }, 30);
    }

    function ensureSkipLink() {
        if (skipLink) return skipLink;
        skipLink = document.createElement("a");
        skipLink.href = "#home";
        skipLink.textContent = "跳到主要内容";
        skipLink.style.position = "fixed";
        skipLink.style.left = "12px";
        skipLink.style.top = "12px";
        skipLink.style.zIndex = "9999";
        skipLink.style.padding = "10px 14px";
        skipLink.style.borderRadius = "6px";
        skipLink.style.background = "#1a3b70";
        skipLink.style.color = "#fff";
        skipLink.style.transform = "translateY(-150%)";
        skipLink.style.transition = "transform .2s";
        skipLink.addEventListener("focus", function () {
            skipLink.style.transform = "translateY(0)";
        });
        skipLink.addEventListener("blur", function () {
            skipLink.style.transform = "translateY(-150%)";
        });
        document.body.insertBefore(skipLink, document.body.firstChild);
        return skipLink;
    }

    function markMain() {
        var banner = document.getElementById("home");
        if (banner) {
            banner.setAttribute("role", "main");
        }
    }

    function addLandmarkNames() {
        var navigation = document.querySelector(".topbar nav");
        if (navigation) navigation.setAttribute("aria-label", "主导航");
        var search = document.querySelector(".search-box");
        if (search) search.setAttribute("role", "search");
        var footer = document.querySelector("footer");
        if (footer) footer.setAttribute("aria-label", "页脚");
    }

    function enhanceButtons() {
        var buttons = document.querySelectorAll("button");
        buttons.forEach(function (button) {
            if (!button.hasAttribute("type")) button.setAttribute("type", "button");
            if (!button.getAttribute("aria-label") && !button.textContent.trim()) {
                button.setAttribute("aria-label", "操作按钮");
            }
        });
    }

    function enhanceImages() {
        var images = document.querySelectorAll("img");
        images.forEach(function (image) {
            if (!image.hasAttribute("alt")) image.setAttribute("alt", "");
            if (!image.hasAttribute("loading") &&
                !image.closest(".banner") &&
                !image.closest(".japan-opening-scene")) {
                image.setAttribute("loading", "lazy");
            }
        });
    }

    function enhanceCardKeyboard() {
        var cards = document.querySelectorAll(".product-card");
        cards.forEach(function (card) {
            var imageWrap = card.querySelector(".product-img-wrap");
            if (!imageWrap) return;
            if (!imageWrap.hasAttribute("tabindex")) imageWrap.setAttribute("tabindex", "0");
            if (!imageWrap.hasAttribute("role")) imageWrap.setAttribute("role", "button");
        });
    }

    function enhanceTabButtons() {
        var groups = document.querySelectorAll(".filter-tabs, .atlas-tags, .feature-detail-tabs");
        groups.forEach(function (group) {
            group.setAttribute("role", "tablist");
            var tabs = group.querySelectorAll("button");
            tabs.forEach(function (tab, index) {
                tab.setAttribute("role", "tab");
                tab.setAttribute("aria-selected", tab.classList.contains("active") ? "true" : "false");
                tab.tabIndex = tab.classList.contains("active") ? 0 : -1;
                tab.addEventListener("keydown", function (event) {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault();
                    var direction = event.key === "ArrowRight" ? 1 : -1;
                    var nextIndex = (index + direction + tabs.length) % tabs.length;
                    tabs[nextIndex].focus();
                    tabs[nextIndex].click();
                });
            });
        });
    }

    function setDialogState(element, open) {
        if (!element) return;
        element.setAttribute("aria-hidden", open ? "false" : "true");
        if (open) {
            element.removeAttribute("hidden");
        } else {
            element.setAttribute("aria-hidden", "true");
        }
    }

    function ensureFocusTarget(element) {
        if (!element) return null;
        if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", "-1");
        element.focus();
        return element;
    }

    function restoreFocus(origin) {
        if (origin && typeof origin.focus === "function") {
            origin.focus();
        }
    }

    function getFocusableElements(container) {
        if (!container) return [];
        var selector =
            'a[href], button:not([disabled]), input:not([disabled]), ' +
            'textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
        return Array.prototype.slice.call(container.querySelectorAll(selector)).filter(function (element) {
            return element.offsetParent !== null &&
                element.getAttribute("aria-hidden") !== "true";
        });
    }

    function trapFocus(event, container) {
        if (!container || event.key !== "Tab") return;
        var elements = getFocusableElements(container);
        if (!elements.length) return;
        var first = elements[0];
        var last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    function watchColorScheme() {
        var media = window.matchMedia("(prefers-color-scheme: dark)");
        if (!media || !media.addEventListener) return;
        media.addEventListener("change", function (event) {
            announce(event.matches ? "已切换到深色设备偏好" : "已切换到浅色设备偏好");
        });
    }

    function watchReducedMotion() {
        var media = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (!media || !media.addEventListener) return;
        media.addEventListener("change", function (event) {
            announce(event.matches ? "已降低动画效果" : "已恢复动画效果");
        });
    }

    function init() {
        ensureSkipLink();
        ensureLiveRegion();
        markMain();
        addLandmarkNames();
        enhanceButtons();
        enhanceImages();
        enhanceCardKeyboard();
        enhanceTabButtons();
        watchColorScheme();
        watchReducedMotion();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

    window.gannanAccessibility = {
        announce: announce,
        ensureSkipLink: ensureSkipLink,
        markMain: markMain,
        addLandmarkNames: addLandmarkNames,
        enhanceButtons: enhanceButtons,
        enhanceImages: enhanceImages,
        enhanceCardKeyboard: enhanceCardKeyboard,
        enhanceTabButtons: enhanceTabButtons,
        setDialogState: setDialogState,
        ensureFocusTarget: ensureFocusTarget,
        restoreFocus: restoreFocus,
        getFocusableElements: getFocusableElements,
        trapFocus: trapFocus
    };
})();
