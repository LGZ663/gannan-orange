(function () {
    "use strict";

    var catalogKnowledge = {
        "精选": {
            displayName: "精选果",
            family: "精选鲜果",
            origin: "赣南山地",
            season: "秋冬主产",
            packing: "5斤装",
            flavor: "清甜微酸",
            texture: "果肉紧实",
            juice: "汁水充盈",
            bestScene: "家庭鲜食",
            giftScore: 82,
            dailyScore: 98,
            valueScore: 92,
            freshnessScore: 97,
            description: "果形匀称、果色透亮，适合追求鲜食体验的家庭选择。",
            keywords: ["精选", "鲜食", "多汁", "家用", "日常", "赣南"]
        },
        "礼盒": {
            displayName: "特级礼盒",
            family: "节庆礼盒",
            origin: "赣南核心产区",
            season: "全年可售",
            packing: "10斤礼盒",
            flavor: "浓郁甘甜",
            texture: "果形统一",
            juice: "橙香清透",
            bestScene: "节庆馈赠",
            giftScore: 98,
            dailyScore: 84,
            valueScore: 88,
            freshnessScore: 94,
            description: "果形统一、包装完整，兼顾果香与礼赠场景。",
            keywords: ["礼盒", "馈赠", "节庆", "精装", "特级", "赣南"]
        },
        "热销": {
            displayName: "家庭实惠装",
            family: "家庭分享",
            origin: "赣南产区",
            season: "常年供应",
            packing: "5斤装",
            flavor: "清甜多汁",
            texture: "果形饱满",
            juice: "榨汁友好",
            bestScene: "家庭分享",
            giftScore: 74,
            dailyScore: 96,
            valueScore: 99,
            freshnessScore: 92,
            description: "以性价比、日常分享和榨汁场景为核心的家庭选择。",
            keywords: ["热销", "家庭", "榨汁", "实惠", "分享", "赣南"]
        },
        "新品": {
            displayName: "尊享礼袋",
            family: "尊享礼袋",
            origin: "赣南优选果园",
            season: "本季新品",
            packing: "10斤礼袋",
            flavor: "均衡甘润",
            texture: "大果甄选",
            juice: "果香持久",
            bestScene: "礼遇场景",
            giftScore: 96,
            dailyScore: 88,
            valueScore: 86,
            freshnessScore: 95,
            description: "精选大果搭配和风礼袋，兼顾包装质感与自用馈赠。",
            keywords: ["新品", "尊享", "礼袋", "大果", "和风", "赣南"]
        }
    };

    var recommendationProfiles = [
        {
            id: "daily",
            name: "日常鲜食",
            tags: ["精选", "热销"],
            weight: { daily: 0.42, fresh: 0.28, value: 0.20, gift: 0.10 }
        },
        {
            id: "gift",
            name: "节庆馈赠",
            tags: ["礼盒", "新品"],
            weight: { gift: 0.45, daily: 0.10, fresh: 0.25, value: 0.20 }
        },
        {
            id: "family",
            name: "家庭分享",
            tags: ["热销", "精选"],
            weight: { value: 0.38, daily: 0.32, fresh: 0.20, gift: 0.10 }
        },
        {
            id: "premium",
            name: "品质尊享",
            tags: ["新品", "礼盒"],
            weight: { fresh: 0.36, gift: 0.34, daily: 0.16, value: 0.14 }
        }
    ];

    function getKnowledge(tag) {
        return catalogKnowledge[tag] || catalogKnowledge["精选"];
    }

    function getProfile(id) {
        for (var i = 0; i < recommendationProfiles.length; i++) {
            if (recommendationProfiles[i].id === id) return recommendationProfiles[i];
        }
        return recommendationProfiles[0];
    }

    function normalizeText(value) {
        return String(value || "").trim().toLowerCase();
    }

    function includesAny(value, terms) {
        var text = normalizeText(value);
        for (var i = 0; i < terms.length; i++) {
            if (text.indexOf(normalizeText(terms[i])) >= 0) return true;
        }
        return false;
    }

    function searchCatalog(query, catalog) {
        var text = normalizeText(query);
        if (!text) return catalog.slice();
        var terms = text.split(/\s+/).filter(Boolean);
        return catalog.filter(function (item) {
            var knowledge = getKnowledge(item.tag);
            var searchable = [
                item.name,
                item.desc,
                item.tag,
                item.unit,
                knowledge.displayName,
                knowledge.family,
                knowledge.origin,
                knowledge.flavor,
                knowledge.texture,
                knowledge.bestScene
            ].concat(knowledge.keywords).join(" ");
            for (var i = 0; i < terms.length; i++) {
                if (!includesAny(searchable, [terms[i]])) return false;
            }
            return true;
        });
    }

    function computeMatchScore(productIndex, profileId, engagement) {
        var catalog = window.products || [];
        var product = catalog[productIndex];
        if (!product) return 0;
        var knowledge = getKnowledge(product.tag);
        var profile = getProfile(profileId);
        var categoryViews = engagement[product.tag] || 0;
        var score =
            knowledge.dailyScore * profile.weight.daily +
            knowledge.giftScore * profile.weight.gift +
            knowledge.freshnessScore * profile.weight.fresh +
            knowledge.valueScore * profile.weight.value;
        score += Math.min(categoryViews * 2.5, 12);
        score -= Math.max(0, product.price - 60) * 0.05;
        return Math.round(Math.max(0, Math.min(100, score)));
    }

    function rankCatalog(profileId, catalog, engagement) {
        var source = catalog.slice();
        source.sort(function (left, right) {
            var leftIndex = left.__sourceIndex;
            var rightIndex = right.__sourceIndex;
            var leftScore = computeMatchScore(leftIndex, profileId, engagement || {});
            var rightScore = computeMatchScore(rightIndex, profileId, engagement || {});
            return rightScore - leftScore;
        });
        return source;
    }

    function createFacetSummary(tag) {
        var knowledge = getKnowledge(tag);
        return [
            knowledge.flavor,
            knowledge.texture,
            knowledge.juice,
            knowledge.bestScene
        ].join(" · ");
    }

    function getSceneRecommendation(scene) {
        var normalized = normalizeText(scene);
        if (normalized.indexOf("礼") >= 0 || normalized.indexOf("节") >= 0) return "礼盒";
        if (normalized.indexOf("榨") >= 0 || normalized.indexOf("家") >= 0) return "热销";
        if (normalized.indexOf("新") >= 0 || normalized.indexOf("尊") >= 0) return "新品";
        return "精选";
    }

    function describeComparison(leftIndex, rightIndex) {
        var catalog = window.products || [];
        var left = catalog[leftIndex];
        var right = catalog[rightIndex];
        if (!left || !right) return "";
        var difference = right.price - left.price;
        if (difference === 0) return left.name + " 与 " + right.name + " 当前价格一致。";
        if (difference > 0) {
            return left.name + " 比 " + right.name + " 低 ¥" + difference.toFixed(1) + "。";
        }
        return right.name + " 比 " + left.name + " 低 ¥" + Math.abs(difference).toFixed(1) + "。";
    }

    function getPriceBand(price) {
        if (price < 35) return "入门";
        if (price < 60) return "日常";
        if (price < 80) return "精选";
        return "尊享";
    }

    function getDiscountPercent(product) {
        if (!product || !product.old) return 0;
        return Math.round((1 - product.price / product.old) * 100);
    }

    window.gannanCatalogKnowledge = {
        getKnowledge: getKnowledge,
        getProfile: getProfile,
        searchCatalog: searchCatalog,
        computeMatchScore: computeMatchScore,
        rankCatalog: rankCatalog,
        createFacetSummary: createFacetSummary,
        getSceneRecommendation: getSceneRecommendation,
        describeComparison: describeComparison,
        getPriceBand: getPriceBand,
        getDiscountPercent: getDiscountPercent,
        catalogKnowledge: catalogKnowledge,
        recommendationProfiles: recommendationProfiles
    };
})();
