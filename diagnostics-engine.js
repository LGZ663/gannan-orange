(function () {
    "use strict";

    var diagnostics = {
        pageLoadedAt: Date.now(),
        errors: [],
        warnings: [],
        metrics: {},
        network: null,
        visibilityChanges: 0
    };

    function safeWriteLog(type, message, detail) {
        var item = {
            type: type,
            message: String(message || ""),
            detail: detail || null,
            time: new Date().toISOString()
        };
        if (type === "error") {
            diagnostics.errors.push(item);
            diagnostics.errors = diagnostics.errors.slice(-50);
        } else {
            diagnostics.warnings.push(item);
            diagnostics.warnings = diagnostics.warnings.slice(-50);
        }
    }

    function captureErrors() {
        window.addEventListener("error", function (event) {
            safeWriteLog("error", event.message, {
                filename: event.filename,
                line: event.lineno,
                column: event.colno
            });
        });
        window.addEventListener("unhandledrejection", function (event) {
            safeWriteLog("error", "Unhandled promise rejection", event.reason);
        });
    }

    function captureNetwork() {
        if (!navigator.connection) {
            diagnostics.network = { type: "unknown", effectiveType: "unknown" };
            return;
        }
        var connection = navigator.connection;
        diagnostics.network = {
            effectiveType: connection.effectiveType,
            downlink: connection.downlink,
            rtt: connection.rtt,
            saveData: connection.saveData
        };
        connection.addEventListener("change", function () {
            diagnostics.network = {
                effectiveType: connection.effectiveType,
                downlink: connection.downlink,
                rtt: connection.rtt,
                saveData: connection.saveData
            };
            window.dispatchEvent(new CustomEvent("gannan-network-change", {
                detail: diagnostics.network
            }));
        });
    }

    function captureVisibility() {
        document.addEventListener("visibilitychange", function () {
            diagnostics.visibilityChanges += 1;
            diagnostics.lastVisibility = {
                hidden: document.hidden,
                time: new Date().toISOString()
            };
        });
    }

    function capturePerformance() {
        if (!("performance" in window)) return;
        window.addEventListener("load", function () {
            window.setTimeout(function () {
                var navigation = performance.getEntriesByType("navigation")[0];
                if (navigation) {
                    diagnostics.metrics.domComplete = Math.round(navigation.domComplete);
                    diagnostics.metrics.domInteractive = Math.round(navigation.domInteractive);
                    diagnostics.metrics.loadEvent = Math.round(navigation.loadEventEnd);
                    diagnostics.metrics.transferSize = navigation.transferSize || 0;
                }
                if ("PaintTiming" in window) {
                    var paints = performance.getEntriesByType("paint");
                    paints.forEach(function (paint) {
                        diagnostics.metrics[paint.name] = Math.round(paint.startTime);
                    });
                }
            }, 0);
        });
    }

    function captureLargestContentfulPaint() {
        if (!("PerformanceObserver" in window)) return;
        try {
            var observer = new PerformanceObserver(function (list) {
                var entries = list.getEntries();
                var last = entries[entries.length - 1];
                if (last) diagnostics.metrics.lcp = Math.round(last.startTime);
            });
            observer.observe({ type: "largest-contentful-paint", buffered: true });
        } catch (error) {
            safeWriteLog("warning", "LCP observer unavailable", error);
        }
    }

    function captureLayoutShift() {
        if (!("PerformanceObserver" in window)) return;
        try {
            var value = 0;
            var observer = new PerformanceObserver(function (list) {
                list.getEntries().forEach(function (entry) {
                    if (!entry.hadRecentInput) value += entry.value;
                });
                diagnostics.metrics.cls = round(value, 4);
            });
            observer.observe({ type: "layout-shift", buffered: true });
        } catch (error) {
            safeWriteLog("warning", "CLS observer unavailable", error);
        }
    }

    function round(value, digits) {
        var factor = Math.pow(10, digits || 0);
        return Math.round(value * factor) / factor;
    }

    function captureResourceTiming() {
        if (!("performance" in window) || typeof performance.getEntriesByType !== "function") return;
        var resources = performance.getEntriesByType("resource");
        diagnostics.metrics.resourceCount = resources.length;
        diagnostics.metrics.resourceTransfer = resources.reduce(function (total, resource) {
            return total + (resource.transferSize || 0);
        }, 0);
    }

    function init() {
        captureErrors();
        captureNetwork();
        captureVisibility();
        capturePerformance();
        captureLargestContentfulPaint();
        captureLayoutShift();
        window.addEventListener("load", function () {
            window.setTimeout(captureResourceTiming, 500);
        });
    }

    window.gannanDiagnostics = {
        getDiagnostics: function () {
            return JSON.parse(JSON.stringify(diagnostics));
        },
        logWarning: function (message, detail) {
            safeWriteLog("warning", message, detail);
        },
        logError: function (message, detail) {
            safeWriteLog("error", message, detail);
        },
        init: init
    };

    init();
})();
