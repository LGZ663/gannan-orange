(function () {
    "use strict";

    var resizeTimer = null;
    var scrollFrame = null;

    function getViewport() {
        return {
            width: window.innerWidth,
            height: window.innerHeight,
            ratio: window.devicePixelRatio || 1,
            landscape: window.innerWidth > window.innerHeight
        };
    }

    function getSafeAreas() {
        var root = getComputedStyle(document.documentElement);
        return {
            top: root.getPropertyValue("env(safe-area-inset-top)").trim(),
            right: root.getPropertyValue("env(safe-area-inset-right)").trim(),
            bottom: root.getPropertyValue("env(safe-area-inset-bottom)").trim(),
            left: root.getPropertyValue("env(safe-area-inset-left)").trim()
        };
    }

    function applyFeatureColumns() {
        var featureGrid = document.querySelector(".features");
        if (!featureGrid) return;
        var width = window.innerWidth;
        if (width <= 568) {
            featureGrid.style.gridTemplateColumns = "1fr";
        } else if (width <= 1200) {
            featureGrid.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
        } else {
            featureGrid.style.gridTemplateColumns = "repeat(4, minmax(0, 1fr))";
        }
    }

    function applyProductColumns() {
        var productGrid = document.querySelector(".product-grid");
        if (!productGrid) return;
        var width = window.innerWidth;
        if (width <= 568) {
            productGrid.style.gridTemplateColumns = "repeat(1, minmax(0, 1fr))";
        } else if (width <= 968) {
            productGrid.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
        } else if (width <= 1200) {
            productGrid.style.gridTemplateColumns = "repeat(3, minmax(0, 1fr))";
        } else {
            productGrid.style.gridTemplateColumns = "repeat(4, minmax(0, 1fr))";
        }
    }

    function applyAtlasColumns() {
        var layout = document.querySelector(".atlas-layout");
        if (!layout) return;
        if (window.innerWidth <= 968) {
            layout.style.gridTemplateColumns = "1fr";
        } else {
            layout.style.gridTemplateColumns =
                "minmax(0, 1.34fr) minmax(360px, .66fr)";
        }
    }

    function applyDetailColumns() {
        var body = document.querySelector(".feature-detail-body");
        if (!body) return;
        if (window.innerWidth <= 968) {
            body.style.gridTemplateColumns = "1fr";
        } else {
            body.style.gridTemplateColumns =
                "minmax(260px, .82fr) minmax(420px, 1.18fr)";
        }
    }

    function applyModalColumns() {
        var box = document.querySelector(".modal-box");
        if (!box) return;
        if (window.innerWidth <= 768) {
            box.style.gridTemplateColumns = "1fr";
        } else {
            box.style.gridTemplateColumns = "1fr 1fr";
        }
    }

    function applyTopbarMode() {
        var topbar = document.querySelector(".topbar");
        if (!topbar) return;
        if (window.innerWidth <= 768) {
            topbar.classList.add("compact");
        } else {
            topbar.classList.remove("compact");
        }
    }

    function applyUtilityPosition() {
        var panel = document.getElementById("utilityPanel");
        if (!panel) return;
        if (window.innerWidth <= 768) {
            panel.style.right = "12px";
            panel.style.top = "72px";
            panel.style.width = "calc(100vw - 24px)";
        } else {
            panel.style.right = "18px";
            panel.style.top = "82px";
            panel.style.width = "390px";
        }
    }

    function applyComparePosition() {
        var tray = document.getElementById("compareTray");
        if (!tray) return;
        tray.style.bottom = window.innerWidth <= 768 ? "12px" : "18px";
    }

    function applyCardHeights() {
        var cards = document.querySelectorAll(".feature-card");
        if (!cards.length) return;
        if (window.innerWidth <= 1200) {
            cards.forEach(function (card) {
                card.style.minHeight = "240px";
            });
        } else {
            cards.forEach(function (card) {
                card.style.minHeight = "260px";
            });
        }
    }

    function applyAtlasCardHeights() {
        var cards = document.querySelectorAll(".atlas-card");
        if (!cards.length) return;
        if (window.innerWidth <= 568) {
            cards.forEach(function (card) {
                card.style.minHeight = "210px";
            });
        } else {
            cards.forEach(function (card) {
                card.style.minHeight = "260px";
            });
        }
    }

    function applyImageLoading() {
        var images = document.querySelectorAll("img");
        var viewportHeight = window.innerHeight;
        images.forEach(function (image) {
            var rect = image.getBoundingClientRect();
            if (rect.top < viewportHeight * 1.5) {
                image.loading = "eager";
            } else {
                image.loading = "lazy";
            }
        });
    }

    function applyScrollProgress() {
        var topbar = document.querySelector(".topbar");
        if (!topbar) return;
        var pageHeight = document.documentElement.scrollHeight - window.innerHeight;
        var progress = pageHeight > 0 ? window.scrollY / pageHeight : 0;
        topbar.style.setProperty("--scroll-progress", Math.max(0, Math.min(1, progress)).toFixed(3));
    }

    function applyStickyStates() {
        var topbar = document.querySelector(".topbar");
        if (!topbar) return;
        topbar.classList.toggle("scrolled", window.scrollY > 80);
    }

    function applyScrollVisibility() {
        var backTop = document.getElementById("backTop");
        if (backTop) backTop.classList.toggle("show", window.scrollY > 400);
    }

    function applyActiveNavigation() {
        var sections = [
            { id: "home", element: document.getElementById("home") },
            { id: "products", element: document.getElementById("products") },
            { id: "story", element: document.getElementById("story") },
            { id: "contact", element: document.getElementById("contact") }
        ];
        var current = "home";
        sections.forEach(function (section) {
            if (section.element && section.element.getBoundingClientRect().top <= 180) {
                current = section.id;
            }
        });
        document.querySelectorAll(".topbar nav a").forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + current);
        });
    }

    function applyBannerTransform() {
        var banner = document.querySelector(".banner");
        if (!banner) return;
        banner.classList.toggle("scrolled", window.scrollY < 600);
    }

    function applyAllLayout() {
        applyFeatureColumns();
        applyProductColumns();
        applyAtlasColumns();
        applyDetailColumns();
        applyModalColumns();
        applyTopbarMode();
        applyUtilityPosition();
        applyComparePosition();
        applyCardHeights();
        applyAtlasCardHeights();
    }

    function applyAllScroll() {
        applyScrollProgress();
        applyStickyStates();
        applyScrollVisibility();
        applyActiveNavigation();
        applyBannerTransform();
    }

    function scheduleResize() {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(function () {
            applyAllLayout();
            applyImageLoading();
        }, 120);
    }

    function scheduleScroll() {
        if (scrollFrame) return;
        scrollFrame = window.requestAnimationFrame(function () {
            applyAllScroll();
            scrollFrame = null;
        });
    }

    function observeImages() {
        if (!("ResizeObserver" in window)) return null;
        var observer = new ResizeObserver(function () {
            applyImageLoading();
        });
        document.querySelectorAll(".product-img-wrap, .atlas-card, .feature-detail-visual").forEach(function (element) {
            observer.observe(element);
        });
        return observer;
    }

    function init() {
        applyAllLayout();
        applyAllScroll();
        applyImageLoading();
        observeImages();
        window.addEventListener("resize", scheduleResize);
        window.addEventListener("scroll", scheduleScroll, { passive: true });
    }

    window.gannanLayoutEngine = {
        getViewport: getViewport,
        getSafeAreas: getSafeAreas,
        applyAllLayout: applyAllLayout,
        applyAllScroll: applyAllScroll,
        applyFeatureColumns: applyFeatureColumns,
        applyProductColumns: applyProductColumns,
        applyAtlasColumns: applyAtlasColumns,
        applyDetailColumns: applyDetailColumns,
        applyModalColumns: applyModalColumns,
        applyTopbarMode: applyTopbarMode,
        applyUtilityPosition: applyUtilityPosition,
        applyComparePosition: applyComparePosition,
        applyCardHeights: applyCardHeights,
        applyAtlasCardHeights: applyAtlasCardHeights,
        applyImageLoading: applyImageLoading,
        observeImages: observeImages,
        init: init
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
