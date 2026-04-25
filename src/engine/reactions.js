import { REACTION_RULES } from "./reaction-rules.js";

function baseResult(vessel) {
    return {
        observation: null,
        colorChange: null,
        precipitate: null,
        gas: null,
        newColor: vessel.color,
        hasPrecipitate: false,
    };
}

function ruleMatches(rule, chemicals, vessel, action) {
    if (rule.actionFilter && rule.actionFilter !== action) return false;
    if (rule.matches) return rule.matches(chemicals, vessel, action);
    if (rule.requires) return rule.requires.every(id => chemicals.includes(id));
    return true;
}

export function simulateReaction(vessel, action, params = {}) {
    const chemicals = (vessel.contents || []).map(c => c.chemical);
    // Bất kỳ nội dung nào được thêm như FA không biết → quan sát không được tiết lộ danh tính
    const hasUnknown = (vessel.contents || []).some(c => c.unknown);
    const base = baseResult(vessel);
    for (const rule of REACTION_RULES) {
        if (ruleMatches(rule, chemicals, vessel, action)) {
            const result = { ...base, ...rule.produce(vessel, action, params) };
            // Hợp nhất ghi đè mù trên đỉnh — chỉ trường văn bản/nhãn; màu/nhiệt độ/kết tủa
            // boolean được giữ từ produce() để mô phỏng trực quan vẫn hoạt động.
            if (hasUnknown && rule.blind) {
                return { ...result, ...rule.blind(vessel, action, params) };
            }
            return result;
        }
    }
    return {
        ...base,
        observation: (vessel.contents || []).length === 0
            ? "Bình chứa trống."
            : "Không quan sát thấy phản ứng.",
    };
}
