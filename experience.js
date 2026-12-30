(function () {
    "use strict";

    var STORAGE_PREFIX = "gannan.orange.";
    var state = {
        favorites: loadList("favorites"),
        compare: loadList("compare"),
        history: loadList("history"),
        theme: loadValue("theme") || "day",
        sort: loadValue("sort") || "match",
        selectedCategory: loadValue("category") || "all",
        deferredPrompt: null
    };

    function loadValue(key) {
        try {
            return localStorage.getItem(STORAGE_PREFIX + key);
        } catch (error) {
            return null;
        }
    }

    function saveValue(key, value) {
        try {
            localStorage.setItem(STORAGE_PREFIX + key, value);
        } catch (error) {}
    }

    function loadList(key) {
        try {
            var value = JSON.parse(localStorage.getItem(STORAGE_PREFIX + key) || "[]");
            return Array.isArray(value) ? value : [];
        } catch (error) {
            return [];
        }
    }

    function saveList(key, value) {
        try {
            localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
        } catch (error) {}
    }

    function byId(id) {
        return document.getElementById(id);
    }

    function createElement(tag, className, text) {
        var element = document.createElement(tag);
        if (className) element.className = className;
        if (typeof text !== "undefined") element.textContent = text;
        return element;
    }

    function getCatalog() {
        if (Array.isArray(window.products)) return window.products;
        return [
            { name: "赣南脐橙 · 精选大果", img: "图片/R-C.jpg", price: 39.9, old: 58.0, unit: "/ 5斤装", tag: "精选" },
            { name: "赣南脐橙 · 特级礼盒", img: "图片/OIP-C.webp", price: 68.0, old: 98.0, unit: "/ 10斤装", tag: "礼盒" },
            { name: "赣南脐橙 · 家庭实惠装", img: "图片/橙子.webp", price: 29.9, old: 45.0, unit: "/ 5斤装", tag: "热销" },
            { name: "赣南脐橙 · 尊享礼袋", img: "图片/jic.webp", price: 88.0, old: 128.0, unit: "/ 10斤装", tag: "新品" }
        ];
    }

    function initTheme() {
        if (state.theme === "night") {
            document.body.classList.add("night-mode");
        }
    }

    function toggleTheme() {
        document.body.classList.toggle("night-mode");
        state.theme = document.body.classList.contains("night-mode") ? "night" : "day";
        saveValue("theme", state.theme);
        updateThemeButton();
    }

    function updateThemeButton() {
        var button = byId("themeTool");
        if (!button) return;
        button.setAttribute("aria-label", state.theme === "night" ? "切换为日间模式" : "切换为夜间模式");
        button.textContent = state.theme === "night" ? "日" : "夜";
    }

    function ensureToolLauncher() {
        if (byId("toolLauncher")) return;
        var launcher = createElement("div", "tool-launcher");
        launcher.id = "toolLauncher";
        launcher.setAttribute("aria-label", "站点快捷工具");

        var favorite = createElement("button", "", "♡");
        favorite.id = "favoriteTool";
        favorite.type = "button";
        favorite.setAttribute("aria-label", "打开收藏夹");
        favorite.addEventListener("click", function () {
            openUtilityPanel("favorites");
        });
        var favoriteCount = createElement("span", "tool-count", "0");
        favoriteCount.id = "favoriteCount";
        favorite.appendChild(favoriteCount);

        var history = createElement("button", "", "阅");
        history.type = "button";
        history.setAttribute("aria-label", "打开最近浏览");
        history.addEventListener("click", function () {
            openUtilityPanel("history");
        });

        var theme = createElement("button", "", "夜");
        theme.id = "themeTool";
        theme.type = "button";
        theme.addEventListener("click", toggleTheme);

        var shortcuts = createElement("button", "", "?");
        shortcuts.type = "button";
        shortcuts.setAttribute("aria-label", "打开快捷键帮助");
        shortcuts.addEventListener("click", openKeyboardSheet);

        launcher.appendChild(favorite);
        launcher.appendChild(history);
        launcher.appendChild(theme);
        launcher.appendChild(shortcuts);
        document.body.appendChild(launcher);
        updateThemeButton();
        updateFavoriteCount();
    }

    function ensureUtilityPanel() {
        if (byId("utilityPanel")) return;
        var panel = createElement("aside", "utility-panel");
        panel.id = "utilityPanel";
        panel.setAttribute("role", "dialog");
        panel.setAttribute("aria-modal", "true");
        panel.setAttribute("aria-label", "站点工具面板");

        var header = createElement("div", "utility-panel-header");
        var title = createElement("h2", "", "收藏夹");
        title.id = "utilityPanelTitle";
        var close = createElement("button", "utility-panel-close", "×");
        close.type = "button";
        close.setAttribute("aria-label", "关闭面板");
        close.addEventListener("click", closeUtilityPanel);
        header.appendChild(title);
        header.appendChild(close);

        var body = createElement("div", "utility-panel-body");
        body.id = "utilityPanelBody";
        panel.appendChild(header);
        panel.appendChild(body);
        document.body.appendChild(panel);
    }

    function openUtilityPanel(mode) {
        ensureUtilityPanel();
        var panel = byId("utilityPanel");
        var title = byId("utilityPanelTitle");
        var body = byId("utilityPanelBody");
        title.textContent = mode === "history" ? "最近浏览" : "收藏夹";
        body.innerHTML = "";

        var indexes = mode === "history" ? state.history : state.favorites;
        indexes = indexes.filter(function (value, position, source) {
            return source.indexOf(value) === position;
        });

        if (!indexes.length) {
            body.appendChild(createElement("div", "utility-empty",
                mode === "history" ? "还没有浏览记录，点击商品即可开始记录。" : "还没有收藏商品，点击商品卡片的心形按钮即可收藏。"));
            panel.classList.add("open");
            return;
        }

        var catalog = getCatalog();
        indexes.slice().reverse().forEach(function (index) {
            var product = catalog[index];
            if (!product) return;
            var row = createElement("div", "utility-product");
            var image = document.createElement("img");
            image.src = product.img;
            image.alt = product.name;
            var info = createElement("div", "");
            info.appendChild(createElement("h3", "", product.name));
            info.appendChild(createElement("strong", "", "¥" + product.price.toFixed(1)));
            var open = createElement("button", "", "›");
            open.type = "button";
            open.setAttribute("aria-label", "查看 " + product.name);
            open.addEventListener("click", function () {
                if (typeof openModal === "function") openModal(index);
            });
            row.appendChild(image);
            row.appendChild(info);
            row.appendChild(open);
            body.appendChild(row);
        });

        panel.classList.add("open");
    }

    function closeUtilityPanel() {
        var panel = byId("utilityPanel");
        if (panel) panel.classList.remove("open");
    }

    function updateFavoriteCount() {
        var count = byId("favoriteCount");
        if (count) count.textContent = state.favorites.length;
    }

    function toggleFavorite(index, button) {
        var position = state.favorites.indexOf(index);
        if (position >= 0) {
            state.favorites.splice(position, 1);
        } else {
            state.favorites.unshift(index);
        }
        saveList("favorites", state.favorites);
        updateFavoriteCount();
        if (button) {
            button.classList.toggle("active", position < 0);
            button.textContent = position < 0 ? "♥" : "♡";
            button.setAttribute("aria-label", position < 0 ? "取消收藏" : "加入收藏");
        }
    }

    function recordHistory(index) {
        state.history = state.history.filter(function (item) {
            return item !== index;
        });
        state.history.unshift(index);
        state.history = state.history.slice(0, 12);
        saveList("history", state.history);
    }

    function addProductEnhancements() {
        var cards = document.querySelectorAll(".product-card");
        cards.forEach(function (card, index) {
            var imageWrap = card.querySelector(".product-img-wrap");
            if (!imageWrap || imageWrap.querySelector(".favorite-button")) return;

            var favorite = createElement("button", "favorite-button",
                state.favorites.indexOf(index) >= 0 ? "♥" : "♡");
            favorite.type = "button";
            favorite.setAttribute("aria-label", state.favorites.indexOf(index) >= 0 ? "取消收藏" : "加入收藏");
            favorite.classList.toggle("active", state.favorites.indexOf(index) >= 0);
            favorite.addEventListener("click", function (event) {
                event.stopPropagation();
                toggleFavorite(index, favorite);
            });
            imageWrap.appendChild(favorite);

            var compare = createElement("button", "compare-action",
                state.compare.indexOf(index) >= 0 ? "已加入对比" : "加入对比");
            compare.type = "button";
            compare.classList.toggle("active", state.compare.indexOf(index) >= 0);
            compare.addEventListener("click", function (event) {
                event.stopPropagation();
                toggleCompare(index, compare);
            });
            imageWrap.appendChild(compare);
        });
    }

    function toggleCompare(index, button) {
        var position = state.compare.indexOf(index);
        if (position >= 0) {
            state.compare.splice(position, 1);
        } else {
            if (state.compare.length >= 3) {
                showExperienceToast("最多同时对比 3 款商品");
                return;
            }
            state.compare.push(index);
        }
        saveList("compare", state.compare);
        if (button) {
            button.classList.toggle("active", position < 0);
            button.textContent = position < 0 ? "已加入对比" : "加入对比";
        }
        renderCompareTray();
    }

    function ensureCompareTray() {
        if (byId("compareTray")) return;
        var tray = createElement("aside", "compare-tray");
        tray.id = "compareTray";
        tray.setAttribute("aria-label", "商品对比栏");

        var items = createElement("div", "compare-items");
        items.id = "compareItems";
        var open = createElement("button", "compare-open", "开始对比");
        open.type = "button";
        open.addEventListener("click", openCompareModal);
        tray.appendChild(items);
        tray.appendChild(open);
        document.body.appendChild(tray);
    }

    function renderCompareTray() {
        ensureCompareTray();
        var tray = byId("compareTray");
        var items = byId("compareItems");
        items.innerHTML = "";
        var catalog = getCatalog();
        state.compare.forEach(function (index) {
            var product = catalog[index];
            if (!product) return;
            var chip = createElement("div", "compare-chip");
            var image = document.createElement("img");
            image.src = product.img;
            image.alt = product.name;
            chip.appendChild(image);
            chip.appendChild(createElement("span", "", product.name));
            items.appendChild(chip);
        });
        tray.classList.toggle("open", state.compare.length > 0);
    }

    function ensureCompareModal() {
        if (byId("compareModal")) return;
        var modal = createElement("div", "compare-modal");
        modal.id = "compareModal";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");

        var box = createElement("div", "compare-modal-box");
        var header = createElement("div", "compare-modal-header");
        header.appendChild(createElement("h2", "", "商品对比"));
        var close = createElement("button", "", "×");
        close.type = "button";
        close.setAttribute("aria-label", "关闭对比");
        close.addEventListener("click", closeCompareModal);
        header.appendChild(close);

        var grid = createElement("div", "compare-grid");
        grid.id = "compareGrid";
        box.appendChild(header);
        box.appendChild(grid);
        modal.appendChild(box);
        modal.addEventListener("click", function (event) {
            if (event.target === modal) closeCompareModal();
        });
        document.body.appendChild(modal);
    }

    function openCompareModal() {
        ensureCompareModal();
        var modal = byId("compareModal");
        var grid = byId("compareGrid");
        var catalog = getCatalog();
        grid.innerHTML = "";
        grid.style.setProperty("--compare-columns", Math.max(1, state.compare.length));

        state.compare.forEach(function (index) {
            var product = catalog[index];
            if (!product) return;
            var column = createElement("section", "compare-column");
            var image = document.createElement("img");
            image.src = product.img;
            image.alt = product.name;
            column.appendChild(image);
            column.appendChild(createElement("h3", "", product.name));

            var list = document.createElement("dl");
            var attributes = [
                ["价格", "¥" + product.price.toFixed(1)],
                ["规格", product.unit.replace("/", "")],
                ["标签", product.tag],
                ["原价", "¥" + product.old.toFixed(1)]
            ];
            attributes.forEach(function (attribute) {
                list.appendChild(createElement("dt", "", attribute[0]));
                list.appendChild(createElement("dd", "", attribute[1]));
            });
            column.appendChild(list);
            grid.appendChild(column);
        });
        modal.classList.add("open");
    }

    function closeCompareModal() {
        var modal = byId("compareModal");
        if (modal) modal.classList.remove("open");
    }

    function ensureKeyboardSheet() {
        if (byId("keyboardSheet")) return;
        var sheet = createElement("div", "keyboard-sheet");
        sheet.id = "keyboardSheet";
        sheet.setAttribute("role", "dialog");
        sheet.setAttribute("aria-modal", "true");

        var header = createElement("div", "keyboard-sheet-header");
        header.appendChild(createElement("h2", "", "快捷键"));
        var close = createElement("button", "", "×");
        close.type = "button";
        close.setAttribute("aria-label", "关闭快捷键帮助");
        close.addEventListener("click", closeKeyboardSheet);
        header.appendChild(close);

        var list = createElement("div", "shortcut-list");
        var shortcuts = [
            ["搜索商品", "/", "S"],
            ["打开收藏夹", "F"],
            ["切换夜间模式", "T"],
            ["关闭弹层", "Esc"],
            ["快捷键帮助", "?"]
        ];
        shortcuts.forEach(function (item) {
            var row = createElement("div", "shortcut-row");
            row.appendChild(createElement("span", "", item[0]));
            var keys = createElement("div", "");
            for (var i = 1; i < item.length; i++) {
                keys.appendChild(createElement("kbd", "", item[i]));
            }
            row.appendChild(keys);
            list.appendChild(row);
        });

        sheet.appendChild(header);
        sheet.appendChild(list);
        sheet.addEventListener("click", function (event) {
            if (event.target === sheet) closeKeyboardSheet();
        });
        document.body.appendChild(sheet);
    }

    function openKeyboardSheet() {
        ensureKeyboardSheet();
        byId("keyboardSheet").classList.add("open");
    }

    function closeKeyboardSheet() {
        var sheet = byId("keyboardSheet");
        if (sheet) sheet.classList.remove("open");
    }

    function ensureInstallBanner() {
        if (byId("installBanner")) return;
        var banner = createElement("aside", "install-banner");
        banner.id = "installBanner";
        banner.innerHTML =
            '<div><strong>将赣南脐橙加入桌面</strong><span>随时访问，支持离线打开。</span></div>' +
            '<button id="installButton" type="button">立即安装</button>';
        document.body.appendChild(banner);
        var button = byId("installButton");
        button.addEventListener("click", installApplication);
    }

    function installApplication() {
        if (!state.deferredPrompt) {
            showExperienceToast("当前浏览器不支持一键安装");
            return;
        }
        state.deferredPrompt.prompt();
        state.deferredPrompt.userChoice.finally(function () {
            state.deferredPrompt = null;
            var banner = byId("installBanner");
            if (banner) banner.classList.remove("show");
        });
    }

    function showExperienceToast(message) {
        var existing = byId("experienceToast");
        if (existing) existing.remove();
        var toast = createElement("div", "toast", message);
        toast.id = "experienceToast";
        document.body.appendChild(toast);
        window.requestAnimationFrame(function () {
            toast.classList.add("show");
        });
        window.setTimeout(function () {
            toast.classList.remove("show");
            window.setTimeout(function () {
                if (toast.parentNode) toast.parentNode.removeChild(toast);
            }, 320);
        }, 2200);
    }

    function wrapExistingProductOpening() {
        var cards = document.querySelectorAll(".product-card");
        cards.forEach(function (card, index) {
            var imageWrap = card.querySelector(".product-img-wrap");
            if (!imageWrap) return;
            imageWrap.addEventListener("click", function () {
                recordHistory(index);
            });
        });
    }

    function initSearchHistory() {
        var input = byId("productSearch");
        if (!input) return;
        input.addEventListener("keydown", function (event) {
            if (event.key !== "Enter") return;
            var value = input.value.trim();
            if (!value) return;
            var history = loadList("search");
            history = history.filter(function (item) {
                return item !== value;
            });
            history.unshift(value);
            saveList("search", history.slice(0, 8));
        });
    }

    function ensureSearchHistoryStrip() {
        var filterTabs = document.querySelector(".filter-tabs");
        if (!filterTabs) return;
        var history = loadList("search");
        if (!history.length) return;
        var strip = createElement("div", "history-strip");
        strip.setAttribute("aria-label", "最近搜索");
        history.forEach(function (term) {
            var button = createElement("button", "history-chip", term);
            button.type = "button";
            button.addEventListener("click", function () {
                var input = byId("productSearch");
                if (!input) return;
                input.value = term;
                input.dispatchEvent(new Event("input", { bubbles: true }));
                input.focus();
            });
            strip.appendChild(button);
        });
        filterTabs.parentNode.insertBefore(strip, filterTabs.nextSibling);
    }

    function initKeyboardShortcuts() {
        document.addEventListener("keydown", function (event) {
            if (event.defaultPrevented) return;
            var tag = document.activeElement && document.activeElement.tagName;
            var isTyping = tag === "INPUT" || tag === "TEXTAREA";

            if (event.key === "/" && !isTyping) {
                event.preventDefault();
                var search = byId("productSearch");
                if (search) search.focus();
            }
            var key = typeof event.key === "string" ? event.key.toLowerCase() : "";
            if (key === "f" && !isTyping) {
                event.preventDefault();
                openUtilityPanel("favorites");
            }
            if (key === "t" && !isTyping) {
                event.preventDefault();
                toggleTheme();
            }
            if (event.key === "?" && !isTyping) {
                event.preventDefault();
                openKeyboardSheet();
            }
            if (event.key === "Escape") {
                closeUtilityPanel();
                closeCompareModal();
                closeKeyboardSheet();
            }
        });
    }

    function initPwa() {
        ensureInstallBanner();
        window.addEventListener("beforeinstallprompt", function (event) {
            event.preventDefault();
            state.deferredPrompt = event;
            var banner = byId("installBanner");
            if (banner) banner.classList.add("show");
        });
        window.addEventListener("appinstalled", function () {
            var banner = byId("installBanner");
            if (banner) banner.classList.remove("show");
            showExperienceToast("已安装到桌面");
        });
        if ("serviceWorker" in navigator) {
            window.addEventListener("load", function () {
                navigator.serviceWorker.register("service-worker.js").catch(function () {});
            });
        }
    }

    function initShareControls() {
        var featureHeader = document.querySelector(".feature-detail-header");
        if (!featureHeader) return;
        var share = createElement("button", "feature-detail-back", "↗");
        share.type = "button";
        share.setAttribute("aria-label", "分享当前卖点");
        share.addEventListener("click", function () {
            var data = {
                title: document.getElementById("featureDetailTitle").textContent,
                text: document.getElementById("featureDetailLead").textContent,
                url: window.location.href
            };
            if (navigator.share) {
                navigator.share(data).catch(function () {});
            } else if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href).then(function () {
                    showExperienceToast("链接已复制");
                }).catch(function () {});
            }
        });
        featureHeader.insertBefore(share, featureHeader.firstChild.nextSibling);
    }

    function initPageVisibility() {
        document.addEventListener("visibilitychange", function () {
            if (document.hidden) {
                document.body.dataset.pageHiddenAt = String(Date.now());
            } else {
                var hiddenAt = Number(document.body.dataset.pageHiddenAt || 0);
                if (hiddenAt && Date.now() - hiddenAt > 10000) {
                    showExperienceToast("欢迎回来，继续甄选赣南佳果");
                }
            }
        });
    }

    function init() {
        initTheme();
        ensureToolLauncher();
        ensureUtilityPanel();
        ensureCompareTray();
        ensureCompareModal();
        ensureKeyboardSheet();
        addProductEnhancements();
        wrapExistingProductOpening();
        initSearchHistory();
        ensureSearchHistoryStrip();
        initKeyboardShortcuts();
        initPwa();
        initShareControls();
        initPageVisibility();
        renderCompareTray();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

    window.gannanExperience = {
        toggleTheme: toggleTheme,
        openUtilityPanel: openUtilityPanel,
        openCompareModal: openCompareModal,
        openKeyboardSheet: openKeyboardSheet,
        toggleFavorite: toggleFavorite,
        toggleCompare: toggleCompare,
        recordHistory: recordHistory,
        getState: function () {
            return JSON.parse(JSON.stringify(state));
        }
    };
})();

