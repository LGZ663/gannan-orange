(function () {
    "use strict";

    var sessionProfile = {
        preferredTags: {},
        preferredScenes: {},
        viewedIndexes: [],
        cartIndexes: [],
        searchTerms: [],
        lastSort: "match"
    };

    function loadKey(key) {
        try {
            return JSON.parse(localStorage.getItem("gannan.orange." + key) || "[]");
        } catch (error) {
            return [];
        }
    }

    function saveKey(key, value) {
        try {
            localStorage.setItem("gannan.orange." + key, JSON.stringify(value));
        } catch (error) {}
    }

    function addViewedIndex(index) {
        if (!Number.isInteger(index)) return;
        sessionProfile.viewedIndexes = sessionProfile.viewedIndexes.filter(function (item) {
            return item !== index;
        });
        sessionProfile.viewedIndexes.unshift(index);
        sessionProfile.viewedIndexes = sessionProfile.viewedIndexes.slice(0, 20);
        saveKey("viewed", sessionProfile.viewedIndexes);
        reinforceFromProduct(index);
    }

    function reinforceFromProduct(index) {
        var catalog = window.products || [];
        var product = catalog[index];
        if (!product) return;
        sessionProfile.preferredTags[product.tag] =
            (sessionProfile.preferredTags[product.tag] || 0) + 2;
    }

    function addCartIndex(index) {
        if (!Number.isInteger(index)) return;
        if (sessionProfile.cartIndexes.indexOf(index) < 0) {
            sessionProfile.cartIndexes.push(index);
        }
        reinforceFromProduct(index);
        saveKey("cartIndexes", sessionProfile.cartIndexes);
    }

    function addSearchTerm(term) {
        term = String(term || "").trim();
        if (!term) return;
        sessionProfile.searchTerms = sessionProfile.searchTerms.filter(function (item) {
            return item !== term;
        });
        sessionProfile.searchTerms.unshift(term);
        sessionProfile.searchTerms = sessionProfile.searchTerms.slice(0, 20);
        saveKey("searchTerms", sessionProfile.searchTerms);
    }

    function scoreProduct(index) {
        var catalog = window.products || [];
        var product = catalog[index];
        if (!product) return 0;
        var tagScore = sessionProfile.preferredTags[product.tag] || 0;
        var viewedScore = sessionProfile.viewedIndexes.indexOf(index) >= 0 ? 8 : 0;
        var cartScore = sessionProfile.cartIndexes.indexOf(index) >= 0 ? 12 : 0;
        var qualityScore = [98, 96, 94, 95][index] || 90;
        var valueScore = [92, 88, 98, 86][index] || 90;
        var noveltyScore = [88, 84, 82, 99][index] || 80;
        return qualityScore * 0.38 + valueScore * 0.26 + noveltyScore * 0.16 +
            viewedScore + cartScore + tagScore * 3;
    }

    function rankByProfile(profileId) {
        var catalog = window.products || [];
        var result = catalog.map(function (product, index) {
            return { product: product, index: index, score: scoreProduct(index) };
        });
        if (profileId === "price") {
            result.sort(function (a, b) {
                return a.product.price - b.product.price;
            });
        } else if (profileId === "new") {
            var order = [3, 0, 1, 2];
            result.sort(function (a, b) {
                return order.indexOf(a.index) - order.indexOf(b.index);
            });
        } else {
            result.sort(function (a, b) {
                return b.score - a.score;
            });
        }
        return result;
    }

    function getTopRecommendations(limit) {
        return rankByProfile("match").slice(0, limit || 4);
    }

    function getAlternateProduct(index) {
        var catalog = window.products || [];
        var product = catalog[index];
        if (!product) return null;
        var ranked = rankByProfile("match").filter(function (item) {
            return item.index !== index;
        });
        return ranked[0] || null;
    }

    function initialize() {
        sessionProfile.viewedIndexes = loadKey("viewed");
        sessionProfile.cartIndexes = loadKey("cartIndexes");
        sessionProfile.searchTerms = loadKey("searchTerms");
        sessionProfile.viewedIndexes.forEach(reinforceFromProduct);
    }

    window.gannanRecommendation = {
        addViewedIndex: addViewedIndex,
        addCartIndex: addCartIndex,
        addSearchTerm: addSearchTerm,
        scoreProduct: scoreProduct,
        rankByProfile: rankByProfile,
        getTopRecommendations: getTopRecommendations,
        getAlternateProduct: getAlternateProduct,
        initialize: initialize,
        getProfile: function () {
            return JSON.parse(JSON.stringify(sessionProfile));
        }
    };

    initialize();
})();
