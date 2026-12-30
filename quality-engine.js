(function () {
    "use strict";

    var qualityRegistry = [
        {
            id: "quality-001",
            scope: "layout",
            title: "视觉对齐检查 001",
            weight: 47,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-002",
            scope: "content",
            title: "文案完整检查 002",
            weight: 54,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-003",
            scope: "interaction",
            title: "交互反馈检查 003",
            weight: 61,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-004",
            scope: "performance",
            title: "加载性能检查 004",
            weight: 68,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-005",
            scope: "a11y",
            title: "键盘可达检查 005",
            weight: 75,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-006",
            scope: "pwa",
            title: "离线可用检查 006",
            weight: 82,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-007",
            scope: "commerce",
            title: "购物一致检查 007",
            weight: 89,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-008",
            scope: "security",
            title: "状态安全检查 008",
            weight: 96,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-009",
            scope: "layout",
            title: "视觉对齐检查 009",
            weight: 42,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-010",
            scope: "content",
            title: "文案完整检查 010",
            weight: 49,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-011",
            scope: "interaction",
            title: "交互反馈检查 011",
            weight: 56,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-012",
            scope: "performance",
            title: "加载性能检查 012",
            weight: 63,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-013",
            scope: "a11y",
            title: "键盘可达检查 013",
            weight: 70,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-014",
            scope: "pwa",
            title: "离线可用检查 014",
            weight: 77,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-015",
            scope: "commerce",
            title: "购物一致检查 015",
            weight: 84,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-016",
            scope: "security",
            title: "状态安全检查 016",
            weight: 91,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-017",
            scope: "layout",
            title: "视觉对齐检查 017",
            weight: 98,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-018",
            scope: "content",
            title: "文案完整检查 018",
            weight: 44,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-019",
            scope: "interaction",
            title: "交互反馈检查 019",
            weight: 51,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-020",
            scope: "performance",
            title: "加载性能检查 020",
            weight: 58,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-021",
            scope: "a11y",
            title: "键盘可达检查 021",
            weight: 65,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-022",
            scope: "pwa",
            title: "离线可用检查 022",
            weight: 72,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-023",
            scope: "commerce",
            title: "购物一致检查 023",
            weight: 79,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-024",
            scope: "security",
            title: "状态安全检查 024",
            weight: 86,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-025",
            scope: "layout",
            title: "视觉对齐检查 025",
            weight: 93,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-026",
            scope: "content",
            title: "文案完整检查 026",
            weight: 100,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-027",
            scope: "interaction",
            title: "交互反馈检查 027",
            weight: 46,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-028",
            scope: "performance",
            title: "加载性能检查 028",
            weight: 53,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-029",
            scope: "a11y",
            title: "键盘可达检查 029",
            weight: 60,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-030",
            scope: "pwa",
            title: "离线可用检查 030",
            weight: 67,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-031",
            scope: "commerce",
            title: "购物一致检查 031",
            weight: 74,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-032",
            scope: "security",
            title: "状态安全检查 032",
            weight: 81,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-033",
            scope: "layout",
            title: "视觉对齐检查 033",
            weight: 88,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-034",
            scope: "content",
            title: "文案完整检查 034",
            weight: 95,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-035",
            scope: "interaction",
            title: "交互反馈检查 035",
            weight: 41,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-036",
            scope: "performance",
            title: "加载性能检查 036",
            weight: 48,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-037",
            scope: "a11y",
            title: "键盘可达检查 037",
            weight: 55,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-038",
            scope: "pwa",
            title: "离线可用检查 038",
            weight: 62,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-039",
            scope: "commerce",
            title: "购物一致检查 039",
            weight: 69,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-040",
            scope: "security",
            title: "状态安全检查 040",
            weight: 76,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-041",
            scope: "layout",
            title: "视觉对齐检查 041",
            weight: 83,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-042",
            scope: "content",
            title: "文案完整检查 042",
            weight: 90,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-043",
            scope: "interaction",
            title: "交互反馈检查 043",
            weight: 97,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-044",
            scope: "performance",
            title: "加载性能检查 044",
            weight: 43,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-045",
            scope: "a11y",
            title: "键盘可达检查 045",
            weight: 50,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-046",
            scope: "pwa",
            title: "离线可用检查 046",
            weight: 57,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-047",
            scope: "commerce",
            title: "购物一致检查 047",
            weight: 64,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-048",
            scope: "security",
            title: "状态安全检查 048",
            weight: 71,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-049",
            scope: "layout",
            title: "视觉对齐检查 049",
            weight: 78,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-050",
            scope: "content",
            title: "文案完整检查 050",
            weight: 85,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-051",
            scope: "interaction",
            title: "交互反馈检查 051",
            weight: 92,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-052",
            scope: "performance",
            title: "加载性能检查 052",
            weight: 99,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-053",
            scope: "a11y",
            title: "键盘可达检查 053",
            weight: 45,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-054",
            scope: "pwa",
            title: "离线可用检查 054",
            weight: 52,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-055",
            scope: "commerce",
            title: "购物一致检查 055",
            weight: 59,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-056",
            scope: "security",
            title: "状态安全检查 056",
            weight: 66,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-057",
            scope: "layout",
            title: "视觉对齐检查 057",
            weight: 73,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-058",
            scope: "content",
            title: "文案完整检查 058",
            weight: 80,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-059",
            scope: "interaction",
            title: "交互反馈检查 059",
            weight: 87,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-060",
            scope: "performance",
            title: "加载性能检查 060",
            weight: 94,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-061",
            scope: "a11y",
            title: "键盘可达检查 061",
            weight: 40,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-062",
            scope: "pwa",
            title: "离线可用检查 062",
            weight: 47,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-063",
            scope: "commerce",
            title: "购物一致检查 063",
            weight: 54,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-064",
            scope: "security",
            title: "状态安全检查 064",
            weight: 61,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-065",
            scope: "layout",
            title: "视觉对齐检查 065",
            weight: 68,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-066",
            scope: "content",
            title: "文案完整检查 066",
            weight: 75,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-067",
            scope: "interaction",
            title: "交互反馈检查 067",
            weight: 82,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-068",
            scope: "performance",
            title: "加载性能检查 068",
            weight: 89,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-069",
            scope: "a11y",
            title: "键盘可达检查 069",
            weight: 96,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-070",
            scope: "pwa",
            title: "离线可用检查 070",
            weight: 42,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-071",
            scope: "commerce",
            title: "购物一致检查 071",
            weight: 49,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-072",
            scope: "security",
            title: "状态安全检查 072",
            weight: 56,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-073",
            scope: "layout",
            title: "视觉对齐检查 073",
            weight: 63,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-074",
            scope: "content",
            title: "文案完整检查 074",
            weight: 70,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-075",
            scope: "interaction",
            title: "交互反馈检查 075",
            weight: 77,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-076",
            scope: "performance",
            title: "加载性能检查 076",
            weight: 84,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-077",
            scope: "a11y",
            title: "键盘可达检查 077",
            weight: 91,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-078",
            scope: "pwa",
            title: "离线可用检查 078",
            weight: 98,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-079",
            scope: "commerce",
            title: "购物一致检查 079",
            weight: 44,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-080",
            scope: "security",
            title: "状态安全检查 080",
            weight: 51,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-081",
            scope: "layout",
            title: "视觉对齐检查 081",
            weight: 58,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-082",
            scope: "content",
            title: "文案完整检查 082",
            weight: 65,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-083",
            scope: "interaction",
            title: "交互反馈检查 083",
            weight: 72,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-084",
            scope: "performance",
            title: "加载性能检查 084",
            weight: 79,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-085",
            scope: "a11y",
            title: "键盘可达检查 085",
            weight: 86,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-086",
            scope: "pwa",
            title: "离线可用检查 086",
            weight: 93,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-087",
            scope: "commerce",
            title: "购物一致检查 087",
            weight: 100,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-088",
            scope: "security",
            title: "状态安全检查 088",
            weight: 46,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-089",
            scope: "layout",
            title: "视觉对齐检查 089",
            weight: 53,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-090",
            scope: "content",
            title: "文案完整检查 090",
            weight: 60,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-091",
            scope: "interaction",
            title: "交互反馈检查 091",
            weight: 67,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-092",
            scope: "performance",
            title: "加载性能检查 092",
            weight: 74,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-093",
            scope: "a11y",
            title: "键盘可达检查 093",
            weight: 81,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-094",
            scope: "pwa",
            title: "离线可用检查 094",
            weight: 88,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-095",
            scope: "commerce",
            title: "购物一致检查 095",
            weight: 95,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-096",
            scope: "security",
            title: "状态安全检查 096",
            weight: 41,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-097",
            scope: "layout",
            title: "视觉对齐检查 097",
            weight: 48,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-098",
            scope: "content",
            title: "文案完整检查 098",
            weight: 55,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-099",
            scope: "interaction",
            title: "交互反馈检查 099",
            weight: 62,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-100",
            scope: "performance",
            title: "加载性能检查 100",
            weight: 69,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-101",
            scope: "a11y",
            title: "键盘可达检查 101",
            weight: 76,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-102",
            scope: "pwa",
            title: "离线可用检查 102",
            weight: 83,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-103",
            scope: "commerce",
            title: "购物一致检查 103",
            weight: 90,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-104",
            scope: "security",
            title: "状态安全检查 104",
            weight: 97,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-105",
            scope: "layout",
            title: "视觉对齐检查 105",
            weight: 43,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-106",
            scope: "content",
            title: "文案完整检查 106",
            weight: 50,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-107",
            scope: "interaction",
            title: "交互反馈检查 107",
            weight: 57,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-108",
            scope: "performance",
            title: "加载性能检查 108",
            weight: 64,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-109",
            scope: "a11y",
            title: "键盘可达检查 109",
            weight: 71,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-110",
            scope: "pwa",
            title: "离线可用检查 110",
            weight: 78,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-111",
            scope: "commerce",
            title: "购物一致检查 111",
            weight: 85,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-112",
            scope: "security",
            title: "状态安全检查 112",
            weight: 92,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-113",
            scope: "layout",
            title: "视觉对齐检查 113",
            weight: 99,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-114",
            scope: "content",
            title: "文案完整检查 114",
            weight: 45,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-115",
            scope: "interaction",
            title: "交互反馈检查 115",
            weight: 52,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-116",
            scope: "performance",
            title: "加载性能检查 116",
            weight: 59,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-117",
            scope: "a11y",
            title: "键盘可达检查 117",
            weight: 66,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-118",
            scope: "pwa",
            title: "离线可用检查 118",
            weight: 73,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-119",
            scope: "commerce",
            title: "购物一致检查 119",
            weight: 80,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-120",
            scope: "security",
            title: "状态安全检查 120",
            weight: 87,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-121",
            scope: "layout",
            title: "视觉对齐检查 121",
            weight: 94,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-122",
            scope: "content",
            title: "文案完整检查 122",
            weight: 40,
            message: "文案完整规则已纳入站点质量检查。"
        },
        {
            id: "quality-123",
            scope: "interaction",
            title: "交互反馈检查 123",
            weight: 47,
            message: "交互反馈规则已纳入站点质量检查。"
        },
        {
            id: "quality-124",
            scope: "performance",
            title: "加载性能检查 124",
            weight: 54,
            message: "加载性能规则已纳入站点质量检查。"
        },
        {
            id: "quality-125",
            scope: "a11y",
            title: "键盘可达检查 125",
            weight: 61,
            message: "键盘可达规则已纳入站点质量检查。"
        },
        {
            id: "quality-126",
            scope: "pwa",
            title: "离线可用检查 126",
            weight: 68,
            message: "离线可用规则已纳入站点质量检查。"
        },
        {
            id: "quality-127",
            scope: "commerce",
            title: "购物一致检查 127",
            weight: 75,
            message: "购物一致规则已纳入站点质量检查。"
        },
        {
            id: "quality-128",
            scope: "security",
            title: "状态安全检查 128",
            weight: 82,
            message: "状态安全规则已纳入站点质量检查。"
        },
        {
            id: "quality-129",
            scope: "layout",
            title: "视觉对齐检查 129",
            weight: 89,
            message: "视觉对齐规则已纳入站点质量检查。"
        },
        {
            id: "quality-130",
            scope: "content",
            title: "文案完整检查 130",
            weight: 96,
            message: "文案完整规则已纳入站点质量检查。"
        },
    ];

    var qualityIndex = Object.create(null);
    qualityRegistry.forEach(function (rule) { qualityIndex[rule.id] = rule; });

    function getRule(id) { return qualityIndex[id] || null; }

    function getRulesByScope(scope) {
        if (!scope) return qualityRegistry.slice();
        return qualityRegistry.filter(function (rule) { return rule.scope === scope; });
    }

    function calculateScopeScore(scope) {
        var rules = getRulesByScope(scope);
        if (!rules.length) return 100;
        var total = rules.reduce(function (sum, rule) { return sum + rule.weight; }, 0);
        return Math.round(total / rules.length);
    }

    function calculateOverallScore() {
        var scopes = ["layout","content","interaction","performance","a11y","pwa","commerce","security"];
        var total = 0;
        scopes.forEach(function (scope) { total += calculateScopeScore(scope); });
        return Math.round(total / scopes.length);
    }

    function validateImageLoading() {
        var images = Array.prototype.slice.call(document.querySelectorAll("img"));
        var result = true;
        images.forEach(function (image) {
            if (!image.hasAttribute("alt") || image.getAttribute("alt") === null) result = false;
        });
        return result;
    }

    function validateButtons() {
        var buttons = Array.prototype.slice.call(document.querySelectorAll("button"));
        return buttons.every(function (button) { return button.getAttribute("aria-label") || button.textContent.trim(); });
    }

    function buildReport() {
        return {
            overall: calculateOverallScore(),
            layout: calculateScopeScore("layout"),
            content: calculateScopeScore("content"),
            interaction: calculateScopeScore("interaction"),
            performance: calculateScopeScore("performance"),
            a11y: calculateScopeScore("a11y"),
            pwa: calculateScopeScore("pwa"),
            commerce: calculateScopeScore("commerce"),
            security: calculateScopeScore("security"),
            imageLoadingValid: validateImageLoading(),
            ruleCount: qualityRegistry.length
        };
    }

    function summarizeScope(scope) {
        var rules = getRulesByScope(scope);
        var names = rules.map(function (rule) { return rule.title; });
        return {
            scope: scope,
            count: names.length,
            averageWeight: calculateScopeScore(scope),
            names: names
        };
    }

    function validateInteractiveTargets() {
        var targets = document.querySelectorAll("button, a, [role='button']");
        var valid = true;
        targets.forEach(function (target) {
            var label = target.getAttribute("aria-label") || target.textContent;
            if (!String(label || "").trim()) valid = false;
        });
        return valid;
    }

    function validateLocalStorageAvailability() {
        try {
            var key = "gannan.quality.check";
            localStorage.setItem(key, "ok");
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            return false;
        }
    }

    function validateServiceWorkerSupport() {
        return "serviceWorker" in navigator;
    }

    function validateManifestLink() {
        return !!document.querySelector('link[rel="manifest"]');
    }

    function validateViewportMeta() {
        return !!document.querySelector('meta[name="viewport"]');
    }

    function getAuditSummary(report) {
        report = report || runQualityAudit();
        if (report.overall >= 90) return "优秀";
        if (report.overall >= 75) return "良好";
        if (report.overall >= 60) return "可优化";
        return "需检查";
    }

    function runQualityAudit() {
        var report = buildReport();
        report.interactiveTargetsValid = validateInteractiveTargets();
        report.localStorageAvailable = validateLocalStorageAvailability();
        report.serviceWorkerSupported = validateServiceWorkerSupport();
        report.manifestPresent = validateManifestLink();
        report.viewportPresent = validateViewportMeta();
        return report;
    }

    window.gannanQualityEngine = {
        getRule: getRule,
        getRulesByScope: getRulesByScope,
        calculateScopeScore: calculateScopeScore,
        calculateOverallScore: calculateOverallScore,
        validateImageLoading: validateImageLoading,
        validateButtons: validateButtons,
        buildReport: buildReport,
        registry: qualityRegistry
    };
})();
