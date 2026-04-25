// apparatusMass (g): typical mass of the empty vessel as it would sit on a balance.
// Used so the balance reading includes apparatus + contents, matching real lab practice.
// group: "vessels" | "measuring" | "tools" — controls which palette section it appears in.
export const EQUIPMENT = {
    "conical_flask":            { label: "Bình nón (250 cm³)",           icon: "⚗️", group: "vessels",   apparatusMass: 89.46 },
    "beaker_100":               { label: "Bình thủy tinh (100 cm³)",     icon: "🫙", group: "vessels",   apparatusMass: 63.82 },
    "beaker_250":               { label: "Bình thủy tinh (250 cm³)",     icon: "🫗", group: "vessels",   apparatusMass: 94.17 },
    "volumetric_flask_250":     { label: "Bình định mức (250 cm³)",      icon: "⚱️", group: "vessels",   apparatusMass: 132.67 },
    "polystyrene_cup":          { label: "Ly polystyrene (125 cm³)",     icon: "🥤", group: "vessels",   apparatusMass:  2.84 },
    "test_tube":                { label: "Ống nghiệm",                   icon: "🧫", group: "vessels",   apparatusMass: 16.23 },
    "boiling_tube":             { label: "Ống đun sôi",                  icon: "🔬", group: "vessels",   apparatusMass: 22.68 },
    "crucible":                 { label: "Chén nung + Nắp",              icon: "🏺", group: "vessels",   apparatusMass: 24.11 },
    "burette":                  { label: "Burette (50 cm³)",             icon: "🧪", group: "measuring", apparatusMass: 80.52 },
    "pipette_25":               { label: "Ống pipet (25.0 cm³)",         icon: "💉", group: "measuring", apparatusMass: 14.83 },
    "measuring_cylinder_10":    { label: "Ống đo (10 cm³)",              icon: "📏", group: "measuring", apparatusMass: 34.57 },
    "measuring_cylinder_25":    { label: "Ống đo (25 cm³)",              icon: "📐", group: "measuring", apparatusMass: 54.91 },
    "measuring_cylinder_50":    { label: "Ống đo (50 cm³)",              icon: "📐", group: "measuring", apparatusMass: 65.34 },
    "thermometer":              { label: "Nhiệt kế",                     icon: "🌡️", group: "measuring" },
    "stop_clock":               { label: "Đồng hồ bấm giờ",              icon: "⏱️", group: "measuring" },
    "balance":                  { label: "Cân (2 chữ số thập phân)",     icon: "⚖️", group: "measuring" },
    "bunsen":                   { label: "Đèn Bunsen",                   icon: "🔥", group: "tools" },
    "stirring_rod":             { label: "Que khuấy",                    icon: "🥢", group: "tools" },
    "filter_paper":             { label: "Giấy lọc + Phễu",              icon: "🫧", group: "tools" },
    "dropper":                  { label: "Ống nhỏ giọt / Pipet cao su",   icon: "💧", group: "tools" },
    "splint":                   { label: "Que mồi lửa",                  icon: "🕯️", group: "tools" },
    "litmus_red":               { label: "Giấy quỳ tím đỏ ẩm",           icon: "📄", group: "tools" },
};
